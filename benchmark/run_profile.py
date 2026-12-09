#!/usr/bin/env python3
from __future__ import annotations
"""
Standardized stage-by-stage software renderer profiler for fastlottie.

3-Pass Scientific Protocol:
  Pass 1 — Uninstrumented Release AOT baseline (`bench_fastlottie.dart`,
           FASTLOTTIE_PROFILE=false): ground-truth Median / Mean / P95 / P99.
  Pass 2 — Timed Stage Breakdown (`profile_fastlottie.dart`,
           -DFASTLOTTIE_PROFILE=true -DFASTLOTTIE_TELEMETRY=true, --pass=timing):
           disjoint Dart + C nanosecond stage breakdown & instrumentation overhead check.
  Pass 3 — Structural, Raster Sparsity, Overdraw/Occlusion & Temporal Analysis
           (`profile_fastlottie.dart --pass=analyze`, non-timed):
           draw paths, primitives, FFI counts, 4x4 Sparse Strips simulation,
           overdraw & 16x16 opaque tile occlusion, and consecutive-frame f->f+1
           dirty tiles + style transform reuse.

Outputs:
  benchmark/results/profile.json
  benchmark/results/profile_report.md

Optional A/B diff mode:
  python3 benchmark/run_profile.py --compare benchmark/results/profile_before.json
"""

import argparse
import datetime
import gzip
import json
import math
import os
import platform
import shutil
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BENCH_DIR = ROOT / "benchmark"
RESULTS_DIR = BENCH_DIR / "results"
BUILD_DIR = ROOT / "build" / "profile"
CORPUS_DIR = BUILD_DIR / "corpus"

FIXTURES = [
    ("icon", "Simple UI", "test/fixtures/icon.json"),
    ("ui_loading2", "Simple UI", "example/assets/ui/loading2.json"),
    ("features", "Feature Stress", "test/fixtures/features.json"),
    ("android_wave", "Feature Stress", "example/assets/showcase/android_wave.json"),
    ("many_shapes", "High Shape Count", "test/fixtures/many_shapes.json"),
    ("morph", "Heavy Morphing", "test/fixtures/morph.json"),
    ("tg_croco_1", "Telegram TGS", "benchmark/fixtures/tgs/tg_croco_1.tgs"),
    ("tg_croco_2", "Telegram TGS", "benchmark/fixtures/tgs/tg_croco_2.tgs"),
    ("tg_cherry_1", "Telegram TGS", "benchmark/fixtures/tgs/tg_cherry_1.tgs"),
    ("tg_cherry_2", "Telegram TGS", "benchmark/fixtures/tgs/tg_cherry_2.tgs"),
    ("tg_hot_1", "Telegram TGS", "benchmark/fixtures/tgs/tg_hot_1.tgs"),
    ("tg_hot_2", "Telegram TGS", "benchmark/fixtures/tgs/tg_hot_2.tgs"),
    ("tg_topics_1", "Telegram TGS", "benchmark/fixtures/tgs/tg_topics_1.tgs"),
    ("tg_topics_2", "Telegram TGS", "benchmark/fixtures/tgs/tg_topics_2.tgs"),
    ("tg_vicat_1", "Telegram TGS", "benchmark/fixtures/tgs/tg_vicat_1.tgs"),
    ("tg_vicat_2", "Telegram TGS", "benchmark/fixtures/tgs/tg_vicat_2.tgs"),
]

DEFAULT_SIZES = [128, 256, 512]
SAMPLE_FRAMES = 24
WARMUP = 3
ROUNDS = 15

BUCKET_KEYS = [
    ("clear", "Clear"),
    ("scene_eval_dart", "Scene Eval (Dart)"),
    ("geometry_prep", "Geometry Prep"),
    ("raster_edge_c", "Raster Edge (C)"),
    ("composite_blend", "Composite/Blend"),
    ("ffi_wrapper_overhead", "FFI/Wrapper"),
]


def get_env() -> dict[str, str]:
    env = os.environ.copy()
    extra_paths = ["/opt/homebrew/bin", "/usr/local/bin"]
    cur = env.get("PATH", "")
    env["PATH"] = ":".join(extra_paths) + (":" + cur if cur else "")
    return env


def run(cmd, cwd=None, check=True, capture=False):
    print(f"  $ {' '.join(str(c) for c in cmd)}", flush=True)
    return subprocess.run(
        [str(c) for c in cmd],
        cwd=str(cwd) if cwd else str(ROOT),
        env=get_env(),
        check=check,
        text=True,
        capture_output=capture,
    )


def hw_info() -> dict:
    def sysctl(key: str) -> str:
        try:
            return subprocess.check_output(["sysctl", "-n", key], text=True).strip()
        except Exception:
            return "unknown"

    mem_bytes = int(sysctl("hw.memsize")) if sysctl("hw.memsize").isdigit() else 0
    git_commit = "unknown"
    try:
        git_commit = subprocess.check_output(
            ["git", "-C", str(ROOT), "rev-parse", "--short", "HEAD"], text=True
        ).strip()
    except Exception:
        pass
    return {
        "os": platform.platform(),
        "machine": platform.machine(),
        "cpu": sysctl("machdep.cpu.brand_string"),
        "cores": sysctl("hw.ncpu"),
        "ram_gb": round(mem_bytes / (1024 ** 3), 1) if mem_bytes else 0,
        "git_commit": git_commit,
        "timestamp": datetime.datetime.now().isoformat(timespec="seconds"),
    }


def prepare_corpus() -> Path:
    CORPUS_DIR.mkdir(parents=True, exist_ok=True)
    manifest_path = CORPUS_DIR / "manifest.tsv"
    lines = ["# name\tcategory\tjson_path\ttotal_frames\tframes\tverify_frame"]

    for name, cat, rel_path in FIXTURES:
        src = ROOT / rel_path
        raw = src.read_bytes()
        if raw[:2] == b"\x1f\x8b":
            raw = gzip.decompress(raw)
        doc = json.loads(raw.decode("utf-8"))
        ip = float(doc.get("ip", 0))
        op = float(doc.get("op", 1))
        total_frames = max(1, int(round(op - ip)))

        if total_frames <= SAMPLE_FRAMES:
            frames = list(range(total_frames))
        else:
            seen = set()
            frames = []
            for i in range(SAMPLE_FRAMES):
                f = int((total_frames * i) / SAMPLE_FRAMES)
                if f not in seen:
                    seen.add(f)
                    frames.append(f)

        verify_frame = total_frames // 2
        out_json = CORPUS_DIR / f"{name}.json"
        out_json.write_bytes(raw)
        lines.append(
            f"{name}\t{cat}\t{out_json}\t{total_frames}\t{','.join(map(str, frames))}\t{verify_frame}"
        )

    manifest_path.write_text("\n".join(lines) + "\n", encoding="utf-8")
    return manifest_path


def build_cli(target: str, out_name: str, defines: list[str] | None = None) -> Path:
    out_dir = BUILD_DIR / out_name
    if out_dir.exists():
        shutil.rmtree(out_dir)
    cmd = ["dart", "build", "cli", f"--target={target}", "-o", str(out_dir)]
    for d in (defines or []):
        cmd.append(f"-D{d}")
    run(cmd)
    stem = Path(target).stem
    bin_path = out_dir / "bundle" / "bin" / stem
    if not bin_path.exists():
        raise RuntimeError(f"Expected binary not found: {bin_path}")
    return bin_path


def geomean(vals: list[float]) -> float:
    pos = [v for v in vals if v > 0]
    if not pos:
        return 0.0
    return math.exp(sum(math.log(v) for v in pos) / len(pos))


def avg(vals: list[float]) -> float:
    return sum(vals) / len(vals) if vals else 0.0


def fmt(v: float, digits: int = 1) -> str:
    return f"{v:.{digits}f}"


def pct(num: float, den: float) -> float:
    return (100.0 * num / den) if den > 0 else 0.0


def filter_names(fixtures_dict: dict, group: str) -> list[str]:
    names = [name for name, _, _ in FIXTURES if name in fixtures_dict]
    if group == "core":
        return [n for n in names if not n.startswith("tg_")]
    if group == "tgs":
        return [n for n in names if n.startswith("tg_")]
    return names


def get_base_size(baseline: dict, name: str, size: str) -> dict | None:
    sizes_map = baseline["fixtures"].get(name, {}).get("sizes", {})
    return sizes_map.get(f"{size}x{size}") or sizes_map.get(size)


def aggregate_timing(baseline: dict, timing: dict, names: list[str], size: str) -> dict:
    base_med = []
    base_mean = []
    base_p95 = []
    prof_p99 = []
    prof_mean = []
    prof_total = []
    bucket_sums = {k: 0.0 for k, _ in BUCKET_KEYS}
    sub_sums: dict[str, float] = {}

    for name in names:
        bf = get_base_size(baseline, name, size)
        tf = timing["fixtures"].get(name, {}).get("sizes", {}).get(size, {}).get("timing")
        if not bf or not tf:
            continue
        base_med.append(bf["median_us"])
        base_mean.append(bf["mean_us"])
        base_p95.append(bf["p95_us"])
        prof_p99.append(tf["p99_us"])
        prof_mean.append(tf["mean_us"])
        prof_total.append(tf["total_us"])
        for k, _ in BUCKET_KEYS:
            bucket_sums[k] += tf["buckets_us"][k]
        for sk, sv in tf["sub_buckets_us"].items():
            sub_sums[sk] = sub_sums.get(sk, 0.0) + sv

    sum_total = sum(prof_total)
    n = len(prof_total)
    return {
        "count": n,
        "base_geomean_median_us": geomean(base_med),
        "base_mean_avg_us": avg(base_mean),
        "base_p95_geomean_us": geomean(base_p95),
        "prof_p99_geomean_us": geomean(prof_p99),
        "prof_mean_avg_us": avg(prof_mean),
        "prof_total_avg_us": avg(prof_total),
        "overhead_pct": pct(avg(prof_mean) - avg(base_mean), avg(base_mean)),
        "bucket_avg_us": {k: bucket_sums[k] / n if n else 0.0 for k, _ in BUCKET_KEYS},
        "bucket_share_pct": {k: pct(bucket_sums[k], sum_total) for k, _ in BUCKET_KEYS},
        "sub_avg_us": {k: v / n if n else 0.0 for k, v in sub_sums.items()},
        "sub_share_pct": {k: pct(v, sum_total) for k, v in sub_sums.items()},
    }


def generate_markdown(report: dict, compare_report: dict | None = None) -> str:
    hw = report["hardware"]
    sizes = [str(s) for s in report["sizes"]]
    baseline = report["baseline"]
    timing = report["timing"]
    analysis = report["analysis"]
    all_names = filter_names(timing["fixtures"], "all")
    core_names = filter_names(timing["fixtures"], "core")
    tgs_names = filter_names(timing["fixtures"], "tgs")

    out: list[str] = []
    out.append("# Báo cáo Profiling Chuẩn (Stage Breakdown & Architecture Telemetry) — `fastlottie`")
    out.append("")
    out.append("## 1. Giao thức đo & Kiểm chứng sai số đo (3-Pass Protocol)")
    out.append("")
    out.append(f"- **Thiết bị:** {hw['cpu']} ({hw['cores']} cores, {hw['ram_gb']} GB RAM) — `{hw['os']}`")
    out.append(f"- **Commit:** `{hw['git_commit']}` · **Thời điểm:** `{hw['timestamp']}`")
    out.append(f"- **Dart SDK:** `{timing['dart_version']}` · **SIMD/NEON:** `{timing['is_simd_supported']}`")
    out.append(f"- **Cấu hình:** Pure 1T Uncached (`retainCoverage={report['retain_coverage']}`), {len(all_names)} fixtures (6 Core JSON + 10 Telegram TGS), {SAMPLE_FRAMES} sample frames/fixture, {WARMUP} warmup + {ROUNDS} rounds.")
    out.append("- **Pass 1 (Baseline):** `bench_fastlottie.dart` (biên dịch không bật `FASTLOTTIE_PROFILE`, zero instrumentation).")
    out.append("- **Pass 2 (Stage Timing):** `profile_fastlottie.dart` (`-DFASTLOTTIE_PROFILE=true -DFASTLOTTIE_TELEMETRY=true`, đo đồng hồ phân tách 6 bucket loại trừ nhau + C `clock_gettime_nsec_np`).")
    out.append("- **Pass 3 (Structural / Overdraw / Temporal):** chạy tách biệt không tính giờ để đo chính xác draw paths, primitives, FFI calls, `4×4` Sparse Strips, overdraw, `16×16` tile occlusion và temporal coherence `f → f+1`.")
    out.append("")

    # Table 1: Baseline vs Profiled overhead check
    out.append("### Độ tin cậy & Sai số đo (Baseline Uninstrumented vs Profiled)")
    out.append("")
    out.append("| Kích thước | Nhóm | Baseline Geomean Median (µs) | Baseline Mean Avg (µs) | Baseline P95 Geomean (µs) | Profiled Frame P99 Geomean (µs) | Profiled Mean Avg (µs) | Overhead đo (%) |")
    out.append("| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: |")
    for s in sizes:
        for label, names in [("Tất cả 16", all_names), ("6 Core JSON", core_names), ("10 TGS", tgs_names)]:
            if not names:
                continue
            agg = aggregate_timing(baseline, timing, names, s)
            out.append(
                f"| **{s}×{s}** | {label} | **{fmt(agg['base_geomean_median_us'])}** | {fmt(agg['base_mean_avg_us'])} | "
                f"{fmt(agg['base_p95_geomean_us'])} | {fmt(agg['prof_p99_geomean_us'])} | "
                f"{fmt(agg['prof_mean_avg_us'])} | {agg['overhead_pct']:+.1f}% |"
            )
    out.append("")

    # Section 2: Stage-by-Stage Breakdown
    out.append("## 2. Phân rã thời gian theo từng công đoạn (Time Breakdown — 6 Buckets = 100%)")
    out.append("")
    out.append("> **Lưu ý cách chia:** Tổng 6 bucket (`Clear` + `Scene Eval (Dart)` + `Geometry Prep` + `Raster Edge (C)` + `Composite/Blend` + `FFI/Wrapper`) cộng lại đúng bằng `100%` tổng thời gian frame. `FFI/Wrapper` = thời gian Dart đo xung quanh lời gọi C coverage trừ đi tổng thời gian C thực chạy (`c_edge + c_sweep`).")
    out.append("")
    out.append("### 2.1. Tổng hợp theo độ phân giải & nhóm fixture (% tổng thời gian và µs trung bình/frame)")
    out.append("")
    out.append("| Kích thước | Nhóm | Total (µs) | Clear | Scene Eval (Dart) | Geometry Prep | Raster Edge (C) | Composite/Blend | FFI/Wrapper |")
    out.append("| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |")
    for s in sizes:
        for label, names in [("Tất cả 16", all_names), ("6 Core JSON", core_names), ("10 TGS", tgs_names)]:
            if not names:
                continue
            agg = aggregate_timing(baseline, timing, names, s)
            cols = [
                f"{fmt(agg['bucket_share_pct'][k])}% ({fmt(agg['bucket_avg_us'][k])})"
                for k, _ in BUCKET_KEYS
            ]
            out.append(f"| **{s}×{s}** | {label} | **{fmt(agg['prof_total_avg_us'])}** | " + " | ".join(cols) + " |")
    out.append("")

    # Sub-bucket breakdown
    out.append("### 2.2. Chi tiết Sub-Buckets nóng nhất (Tất cả 16 fixture — µs trung bình/frame & %)")
    out.append("")
    sub_labels = [
        ("c_edge", "C Edge Accum (`fl_edge` + xform/bezier)"),
        ("c_sweep", "C Direct Sweep & Solid Fill"),
        ("geo_stroke", "Geometry: Stroke Expansion (`_expandStroke`)"),
        ("geo_flatten", "Geometry: Flatten & Source Local"),
        ("geo_xform_copy", "Geometry: Dart `appendTransformed`"),
        ("geo_dash", "Geometry: Dash"),
        ("grad_lut", "Gradient LUT Eval"),
        ("grad_blend", "Gradient Spans Blend"),
        ("solid_blend", "Solid Spans Blend (non-fused)"),
        ("rle_intersect", "Mask `RleSpans.intersect`"),
        ("complex_composite", "Matte / BlendMode Scratch Clear & Composite"),
    ]
    out.append("| Sub-Bucket | " + " | ".join(f"{s}×{s}" for s in sizes) + " |")
    out.append("| :--- | " + " | ".join("---:" for _ in sizes) + " |")
    aggs_all = {s: aggregate_timing(baseline, timing, all_names, s) for s in sizes}
    for sk, label in sub_labels:
        vals = [
            f"{fmt(aggs_all[s]['sub_avg_us'].get(sk, 0.0))} µs ({fmt(aggs_all[s]['sub_share_pct'].get(sk, 0.0))}%)"
            for s in sizes
        ]
        out.append(f"| {label} | " + " | ".join(vals) + " |")
    out.append("")

    # Per-fixture tables for 128 and 512 (and 256)
    for s in sizes:
        out.append(f"### 2.3. Chi tiết từng Fixture @ `{s}×{s}` (Baseline Median µs & Phân rã %)")
        out.append("")
        out.append("| Fixture | Base Med (µs) | Frame P99 (µs) | Clear | Scene Eval | Geometry | Raster Edge (C) | Composite | FFI/Wrap |")
        out.append("| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |")
        for name in all_names:
            bf = get_base_size(baseline, name, s)
            tf = timing["fixtures"][name]["sizes"][s]["timing"]
            tot = tf["total_us"]
            b = tf["buckets_us"]
            out.append(
                f"| `{name}` | **{fmt(bf['median_us'])}** | {fmt(tf['p99_us'])} | "
                f"{fmt(pct(b['clear'], tot))}% | {fmt(pct(b['scene_eval_dart'], tot))}% | "
                f"{fmt(pct(b['geometry_prep'], tot))}% | {fmt(pct(b['raster_edge_c'], tot))}% | "
                f"{fmt(pct(b['composite_blend'], tot))}% | {fmt(pct(b['ffi_wrapper_overhead'], tot))}% |"
            )
        out.append("")

    # Section 3: Draw Paths, Primitives & FFI calls
    rep_size = "256" if "256" in sizes else sizes[0]
    out.append(f"## 3. Cấu trúc Scene, Draw Paths, Primitives & Tần suất FFI (trung bình/frame @ `{rep_size}×{rep_size}`)")
    out.append("")
    out.append("| Fixture | Drawn / Visited | FFI Calls | StaticXform | DynBezier | SolidFused | SolidSpans | Grad (L/R) | Stroke | Matte/Blend | Prim: Bezier / RectAA / Ellipse / Trim |")
    out.append("| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | :--- |")
    for name in all_names:
        an = analysis["fixtures"][name]["sizes"][rep_size]["analysis"]
        st = an["styles_per_frame"]
        dp = an["draw_paths_per_frame"]
        pr = an["primitives_per_frame"]
        ff = an["ffi_per_frame"]
        grad_tot = dp["grad_linear"] + dp["grad_radial"] + dp["grad_focal"]
        mb_tot = dp["complex_matte_layers"] + dp["complex_blend_layers"]
        out.append(
            f"| `{name}` | {fmt(st['drawn'])} / {fmt(st['visited'])} | **{fmt(ff['total_calls'])}** | "
            f"{fmt(dp['static_xform_fused'])} | {fmt(dp['dyn_bezier_fused'])} | {fmt(dp['solid_fused'])} | "
            f"{fmt(dp['solid_spans'])} | {fmt(grad_tot)} ({fmt(dp['grad_linear'])}/{fmt(dp['grad_radial'])}) | "
            f"{fmt(dp['stroke'])} | {fmt(mb_tot)} | "
            f"{fmt(pr['bezier'])} / {fmt(pr['rect_axis_aligned'])} / {fmt(pr['ellipse'])} / {fmt(pr['trim'])} |"
        )
    out.append("")

    # Borrowed vs Copied fallback rate across resolutions
    out.append("### Tỉ lệ Borrowed Fast-Path vs Copied Fallback theo độ phân giải (Tổng 16 fixture, trung bình/frame)")
    out.append("")
    out.append("| Kích thước | FFI Calls/frame | Borrowed Draws | Copied (Fallback >384px/cap) | Dart Scanline Fallbacks | Opaque Solid Sweep (%) |")
    out.append("| :--- | ---: | ---: | ---: | ---: | ---: |")
    for s in sizes:
        ffi_tot = avg([analysis["fixtures"][n]["sizes"][s]["analysis"]["ffi_per_frame"]["total_calls"] for n in all_names])
        bor = avg([analysis["fixtures"][n]["sizes"][s]["analysis"]["ffi_per_frame"]["borrowed_draws"] for n in all_names])
        cop = avg([analysis["fixtures"][n]["sizes"][s]["analysis"]["ffi_per_frame"]["copied_draws"] for n in all_names])
        dsf = avg([analysis["fixtures"][n]["sizes"][s]["analysis"]["ffi_per_frame"]["dart_scanline_fallbacks"] for n in all_names])
        opq = avg([analysis["fixtures"][n]["sizes"][s]["analysis"]["raster_sparsity"]["opaque_sweep_pct"] for n in all_names])
        out.append(f"| **{s}×{s}** | {fmt(ffi_tot)} | {fmt(bor)} | {fmt(cop)} | {fmt(dsf)} | **{fmt(opq)}%** |")
    out.append("")

    # Section 4: Raster Sparsity & 4x4 Sparse Strips Simulation
    out.append(f"## 4. Độ thưa Raster (`FLDense`) & Mô phỏng Sparse Strips `4×4` (@ `{rep_size}×{rep_size}`)")
    out.append("")
    out.append("> So sánh diện tích cell `FLDense` phải quản lý (`bbox_cells`) với số edge cell thực sự chạm tới (`cell_density_pct`), chiều dài trung bình của interior span (`avg_interior_run_px`), và tỉ lệ tile `4×4` đặc hoàn toàn (`4×4 Solid %`) so với tile biên (`4×4 Edge`).")
    out.append("")
    out.append("| Fixture | BBox Cells/fr | Edge Cells/fr | Cell Density | Avg Interior Run (px) | Opaque Sweep % | 4×4 Edge Tiles | 4×4 Solid Tiles | 4×4 Solid Share |")
    out.append("| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |")
    for name in all_names:
        sp = analysis["fixtures"][name]["sizes"][rep_size]["analysis"]["raster_sparsity"]
        out.append(
            f"| `{name}` | {fmt(sp['bbox_cells_per_frame'], 0)} | {fmt(sp['touched_edge_cells_per_frame'], 0)} | "
            f"{fmt(sp['cell_density_pct'])}% | {fmt(sp['avg_interior_run_px'])} px | "
            f"{fmt(sp['opaque_sweep_pct'])}% | {fmt(sp['tiles_4x4_edge_per_frame'], 0)} | "
            f"{fmt(sp['tiles_4x4_solid_per_frame'], 0)} | **{fmt(sp['tiles_4x4_solid_pct'])}%** |"
        )
    out.append("")

    # Section 5: Overdraw & 16x16 Opaque Tile Occlusion
    out.append(f"## 5. Overdraw & Tiềm năng Tile Occlusion Culling `16×16` (@ `{rep_size}×{rep_size}`)")
    out.append("")
    out.append("> `Overdraw Ratio = tổng lượt ghi pixel / số pixel khác 0 cuối cùng`. `Occluded Pixel Writes %` là tỉ lệ lượt ghi pixel sau đó bị một pixel opaque (`alpha = 255`) đè hoàn toàn. `16×16 Tile Occluded %` là tỉ lệ lượt vẽ lên tile `16×16` có thể cắt bỏ hoàn toàn nhờ front-to-back opaque tile culling.")
    out.append("")
    out.append("| Fixture | Active Canvas % | Overdraw Ratio | Pixel Writes/fr | Occluded Pixel Writes % | 16×16 Tile Draws/fr | 16×16 Tile Occluded % |")
    out.append("| :--- | ---: | ---: | ---: | ---: | ---: | ---: |")
    for name in all_names:
        ov = analysis["fixtures"][name]["sizes"][rep_size]["analysis"]["overdraw_and_occlusion"]
        out.append(
            f"| `{name}` | {fmt(ov['active_canvas_pct'])}% | **{fmt(ov['overdraw_ratio'], 2)}×** | "
            f"{fmt(ov['pixel_writes_per_frame'], 0)} | **{fmt(ov['occluded_pixel_writes_pct'])}%** | "
            f"{fmt(ov['tile16_draw_events_per_frame'], 0)} | **{fmt(ov['tile16_occluded_draws_pct'])}%** |"
        )
    out.append("")

    # Section 6: Temporal Coherence (f -> f+1)
    out.append(f"## 6. Tính liên tục thời gian giữa 2 frame kế tiếp `f → f+1` (@ `{rep_size}×{rep_size}`)")
    out.append("")
    out.append("### 6.1. Dirty Tiles (`16×16` & `32×32`) & Pixel không đổi")
    out.append("")
    out.append("| Fixture | Frame Pairs | Unchanged Pixels % | 16×16 Empty | 16×16 Clean | 16×16 Dirty | 32×32 Dirty |")
    out.append("| :--- | ---: | ---: | ---: | ---: | ---: | ---: |")
    for name in all_names:
        tc = analysis["fixtures"][name]["sizes"][rep_size]["analysis"]["temporal_coherence"]
        out.append(
            f"| `{name}` | {tc['frame_pairs']} | **{fmt(tc['unchanged_pixels_pct'])}%** | "
            f"{fmt(tc['tiles16_empty_pct'])}% | {fmt(tc['tiles16_clean_pct'])}% | "
            f"**{fmt(tc['tiles16_dirty_pct'])}%** | {fmt(tc['tiles32_dirty_pct'])}% |"
        )
    out.append("")

    out.append("### 6.2. Mức độ tái sử dụng Style giữa `f → f+1` (Temporal Geometry & Coverage Cache)")
    out.append("")
    out.append("| Fixture | Exact Same | Color/Alpha Only | Int Translate | Frac Translate | Affine (Static Geom) | Dynamic Geom | New |")
    out.append("| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |")
    for name in all_names:
        tc = analysis["fixtures"][name]["sizes"][rep_size]["analysis"]["temporal_coherence"]
        out.append(
            f"| `{name}` | {fmt(tc['style_exact_same_pct'])}% | {fmt(tc['style_color_alpha_only_pct'])}% | "
            f"{fmt(tc['style_int_translate_pct'])}% | {fmt(tc['style_frac_translate_pct'])}% | "
            f"{fmt(tc['style_affine_static_geom_pct'])}% | {fmt(tc['style_dynamic_geom_pct'])}% | "
            f"{fmt(tc['style_new_pct'])}% |"
        )
    out.append("")

    # Section 7: Summary Decision Matrix
    out.append("## 7. Tóm tắt số liệu cho quyết định tối ưu (Data-Driven Summary)")
    out.append("")
    s128 = "128" if "128" in sizes else sizes[0]
    s512 = "512" if "512" in sizes else sizes[-1]
    a128 = aggs_all[s128]
    a256 = aggs_all[rep_size]
    a512 = aggs_all[s512]

    avg_ffi = avg([analysis["fixtures"][n]["sizes"][rep_size]["analysis"]["ffi_per_frame"]["total_calls"] for n in all_names])
    avg_overdraw = avg([analysis["fixtures"][n]["sizes"][rep_size]["analysis"]["overdraw_and_occlusion"]["overdraw_ratio"] for n in all_names])
    avg_occ_px = avg([analysis["fixtures"][n]["sizes"][rep_size]["analysis"]["overdraw_and_occlusion"]["occluded_pixel_writes_pct"] for n in all_names])
    avg_occ_tile = avg([analysis["fixtures"][n]["sizes"][rep_size]["analysis"]["overdraw_and_occlusion"]["tile16_occluded_draws_pct"] for n in all_names])
    avg_t16_dirty = avg([analysis["fixtures"][n]["sizes"][rep_size]["analysis"]["temporal_coherence"]["tiles16_dirty_pct"] for n in all_names])
    avg_t16_skip = 100.0 - avg_t16_dirty
    avg_cov_reuse = avg([
        analysis["fixtures"][n]["sizes"][rep_size]["analysis"]["temporal_coherence"]["style_exact_same_pct"]
        + analysis["fixtures"][n]["sizes"][rep_size]["analysis"]["temporal_coherence"]["style_color_alpha_only_pct"]
        + analysis["fixtures"][n]["sizes"][rep_size]["analysis"]["temporal_coherence"]["style_int_translate_pct"]
        for n in all_names
    ])
    avg_frac_trans = avg([analysis["fixtures"][n]["sizes"][rep_size]["analysis"]["temporal_coherence"]["style_frac_translate_pct"] for n in all_names])
    avg_4x4_solid = avg([analysis["fixtures"][n]["sizes"][rep_size]["analysis"]["raster_sparsity"]["tiles_4x4_solid_pct"] for n in all_names])
    avg_cell_dens = avg([analysis["fixtures"][n]["sizes"][rep_size]["analysis"]["raster_sparsity"]["cell_density_pct"] for n in all_names])
    avg_opaque = avg([analysis["fixtures"][n]["sizes"][rep_size]["analysis"]["raster_sparsity"]["opaque_sweep_pct"] for n in all_names])
    tot_prim_all = sum(
        analysis["fixtures"][n]["sizes"][rep_size]["analysis"]["primitives_per_frame"]["bezier"]
        + analysis["fixtures"][n]["sizes"][rep_size]["analysis"]["primitives_per_frame"]["rect_axis_aligned"]
        + analysis["fixtures"][n]["sizes"][rep_size]["analysis"]["primitives_per_frame"]["rect_rotated"]
        + analysis["fixtures"][n]["sizes"][rep_size]["analysis"]["primitives_per_frame"]["ellipse"]
        + analysis["fixtures"][n]["sizes"][rep_size]["analysis"]["primitives_per_frame"]["polystar"]
        for n in all_names
    )
    tot_prim_analytic = sum(
        analysis["fixtures"][n]["sizes"][rep_size]["analysis"]["primitives_per_frame"]["rect_axis_aligned"]
        + analysis["fixtures"][n]["sizes"][rep_size]["analysis"]["primitives_per_frame"]["ellipse"]
        for n in all_names
    )

    out.append("| Hướng tối ưu | Chỉ số đo trực tiếp từ bộ chuẩn (16 fixtures) |")
    out.append("| :--- | :--- |")
    out.append(f"| **Batched Native Draw Stream** | `Scene Eval (Dart) + FFI/Wrap` = **{fmt(a128['bucket_share_pct']['scene_eval_dart'] + a128['bucket_share_pct']['ffi_wrapper_overhead'])}%** @ 128px, **{fmt(a256['bucket_share_pct']['scene_eval_dart'] + a256['bucket_share_pct']['ffi_wrapper_overhead'])}%** @ 256px, **{fmt(a512['bucket_share_pct']['scene_eval_dart'] + a512['bucket_share_pct']['ffi_wrapper_overhead'])}%** @ 512px · TB **{fmt(avg_ffi)} FFI calls/frame** |")
    out.append(f"| **Sparse Strips `4×4`** | `Raster Edge (C) + Composite` = **{fmt(a256['bucket_share_pct']['raster_edge_c'] + a256['bucket_share_pct']['composite_blend'])}%** @ 256px, **{fmt(a512['bucket_share_pct']['raster_edge_c'] + a512['bucket_share_pct']['composite_blend'])}%** @ 512px · Mật độ cell `FLDense` chỉ **{fmt(avg_cell_dens)}%** · Tỉ lệ tile `4×4` đặc = **{fmt(avg_4x4_solid)}%** |")
    out.append(f"| **Tile Occlusion & Compositing Fusion** | Overdraw TB **{fmt(avg_overdraw, 2)}×** · Pixel bị opaque đè = **{fmt(avg_occ_px)}%** · Tile `16×16` cắt bỏ được = **{fmt(avg_occ_tile)}%** · Opaque sweep = **{fmt(avg_opaque)}%** |")
    out.append(f"| **Dirty-Tile Temporal (`f → f+1`)** | TB **{fmt(avg_t16_skip)}%** tile `16×16` không đổi (empty + clean), chỉ **{fmt(avg_t16_dirty)}%** tile bẩn cần vẽ lại |")
    out.append(f"| **Temporal Coverage Cache (Exact/Color/Shift)** | **{fmt(avg_cov_reuse)}%** style tái sử dụng nguyên coverage (Exact + ColorOnly + IntTranslate); thêm **{fmt(avg_frac_trans)}%** chỉ tịnh tiến fractional |")
    out.append(f"| **Fused Stroke & Gradient Direct Sweep** | `geo_stroke` = **{fmt(a256['sub_share_pct'].get('geo_stroke', 0.0))}%**, `grad_blend + grad_lut` = **{fmt(a256['sub_share_pct'].get('grad_blend', 0.0) + a256['sub_share_pct'].get('grad_lut', 0.0))}%** @ 256px |")
    out.append(f"| **Analytic RectAA / Ellipse Kernels** | `RectAA + Ellipse` chiếm **{fmt(pct(tot_prim_analytic, tot_prim_all))}%** tổng số primitive được vẽ |")
    out.append("")

    # Optional A/B Comparison section
    if compare_report is not None:
        out.append("## 8. So sánh A/B với Baseline trước đó (`--compare`)")
        out.append("")
        out.append("| Kích thước | Nhóm | Before Base Med (µs) | After Base Med (µs) | Speedup | Δ Scene+FFI (µs) | Δ Geometry (µs) | Δ RasterEdge (µs) | Δ Composite (µs) |")
        out.append("| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |")
        for s in sizes:
            for label, names in [("Tất cả 16", all_names), ("6 Core JSON", core_names), ("10 TGS", tgs_names)]:
                if not names:
                    continue
                old_agg = aggregate_timing(compare_report["baseline"], compare_report["timing"], names, s)
                new_agg = aggregate_timing(baseline, timing, names, s)
                sp = old_agg["base_geomean_median_us"] / new_agg["base_geomean_median_us"] if new_agg["base_geomean_median_us"] > 0 else 0.0
                d_sf = (new_agg["bucket_avg_us"]["scene_eval_dart"] + new_agg["bucket_avg_us"]["ffi_wrapper_overhead"]) - (
                    old_agg["bucket_avg_us"]["scene_eval_dart"] + old_agg["bucket_avg_us"]["ffi_wrapper_overhead"]
                )
                d_geo = new_agg["bucket_avg_us"]["geometry_prep"] - old_agg["bucket_avg_us"]["geometry_prep"]
                d_edge = new_agg["bucket_avg_us"]["raster_edge_c"] - old_agg["bucket_avg_us"]["raster_edge_c"]
                d_comp = new_agg["bucket_avg_us"]["composite_blend"] - old_agg["bucket_avg_us"]["composite_blend"]
                out.append(
                    f"| **{s}×{s}** | {label} | {fmt(old_agg['base_geomean_median_us'])} | **{fmt(new_agg['base_geomean_median_us'])}** | "
                    f"**{sp:.2f}×** | {d_sf:+.1f} | {d_geo:+.1f} | {d_edge:+.1f} | {d_comp:+.1f} |"
                )
        out.append("")

    return "\n".join(out) + "\n"


def main():
    parser = argparse.ArgumentParser(description="Standardized FastLottie Stage & Architecture Profiler")
    parser.add_argument("--sizes", default="128,256,512", help="Comma-separated resolutions")
    parser.add_argument("--warmup", type=int, default=WARMUP)
    parser.add_argument("--rounds", type=int, default=ROUNDS)
    parser.add_argument("--mode", default="ffi", choices=["ffi", "dart"])
    parser.add_argument("--retain-coverage", type=int, default=0, choices=[0, 1])
    parser.add_argument("--temporal-tiles", type=int, default=1, choices=[0, 1])
    parser.add_argument("--consecutive", type=int, default=0, choices=[0, 1])
    parser.add_argument("--dump-dir", default="", help="Optional 256x256 ARGB dump dir for visual parity")
    parser.add_argument("--fixtures", default="", help="Optional comma-separated fixture filter")
    parser.add_argument("--skip-build", action="store_true", help="Reuse previously built binaries")
    parser.add_argument("--compare", default="", help="Optional previous profile.json for A/B diff")
    parser.add_argument("--output-json", default=str(RESULTS_DIR / "profile.json"))
    parser.add_argument("--output-md", default=str(RESULTS_DIR / "profile_report.md"))
    args = parser.parse_args()

    sizes = [int(x.strip()) for x in args.sizes.split(",") if x.strip()]
    RESULTS_DIR.mkdir(parents=True, exist_ok=True)
    BUILD_DIR.mkdir(parents=True, exist_ok=True)

    print("[0/4] Preparing 16-fixture standardized corpus...", flush=True)
    manifest = prepare_corpus()

    base_bin = BUILD_DIR / "base_cli" / "bundle" / "bin" / "bench_fastlottie"
    prof_bin = BUILD_DIR / "prof_cli" / "bundle" / "bin" / "profile_fastlottie"

    if not args.skip_build or not base_bin.exists() or not prof_bin.exists():
        print("\n[1/4] Building Pass 1 (Uninstrumented Release AOT baseline)...", flush=True)
        base_bin = build_cli("benchmark/bench_fastlottie.dart", "base_cli")
        print("\n[2/4] Building Pass 2/3 (Profiled Release AOT: FASTLOTTIE_PROFILE=true)...", flush=True)
        prof_bin = build_cli(
            "benchmark/profile_fastlottie.dart",
            "prof_cli",
            defines=["FASTLOTTIE_PROFILE=true", "FASTLOTTIE_TELEMETRY=true"],
        )

    size_arg = ",".join(map(str, sizes))
    extra_common = [
        f"--temporal-tiles={args.temporal_tiles}",
        f"--consecutive={args.consecutive}",
    ]
    extra_dump = [f"--dump-dir={args.dump_dir}"] if args.dump_dir else []
    if args.dump_dir:
        Path(args.dump_dir).mkdir(parents=True, exist_ok=True)
    print("\n[3/4] Running Pass 1 (Uninstrumented Baseline)...", flush=True)
    p1 = run(
        [
            base_bin,
            f"--manifest={manifest}",
            f"--sizes={size_arg}",
            f"--warmup={args.warmup}",
            f"--rounds={args.rounds}",
            "--load-rounds=1",
            f"--mode={args.mode}",
            f"--retain-coverage={args.retain_coverage}",
            *extra_common,
            *extra_dump,
        ],
        capture=True,
    )
    baseline_data = json.loads(p1.stdout)

    extra_prof = [f"--fixtures={args.fixtures}"] if args.fixtures else []
    print("\n[4/4] Running Pass 2 (Stage Timing) & Pass 3 (Structure/Overdraw/Temporal Analysis)...", flush=True)
    p2 = run(
        [
            prof_bin,
            f"--manifest={manifest}",
            f"--sizes={size_arg}",
            f"--warmup={args.warmup}",
            f"--rounds={args.rounds}",
            f"--mode={args.mode}",
            f"--retain-coverage={args.retain_coverage}",
            "--pass=timing",
            *extra_common,
            *extra_prof,
        ],
        capture=True,
    )
    timing_data = json.loads(p2.stdout)

    p3 = run(
        [
            prof_bin,
            f"--manifest={manifest}",
            f"--sizes={size_arg}",
            f"--mode={args.mode}",
            f"--retain-coverage={args.retain_coverage}",
            "--pass=analyze",
            *extra_prof,
        ],
        capture=True,
    )
    analysis_data = json.loads(p3.stdout)

    report = {
        "hardware": hw_info(),
        "sizes": sizes,
        "mode": args.mode,
        "retain_coverage": bool(args.retain_coverage),
        "baseline": baseline_data,
        "timing": timing_data,
        "analysis": analysis_data,
    }

    compare_data = None
    if args.compare:
        compare_data = json.loads(Path(args.compare).read_text(encoding="utf-8"))

    out_json = Path(args.output_json)
    out_md = Path(args.output_md)
    out_json.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    md = generate_markdown(report, compare_data)
    out_md.write_text(md, encoding="utf-8")

    print(f"\nDone! Saved:\n  JSON: {out_json}\n  Report: {out_md}", flush=True)


if __name__ == "__main__":
    main()
