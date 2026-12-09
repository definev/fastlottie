#!/usr/bin/env python3
"""
Standardized Cross-Framework Memory Benchmark Orchestrator:
  fastlottie (Dart AOT + C/NEON: Session reuseDst=true & Workspace reuseDst=false)
  vs ThorVG 1.2 (1T None & 1T SmartRender)
  vs rlottie (Telegram C++, 1T, LOTTIE_CACHE=OFF)
  vs tlottie (Rust C-API, NEON)

Workloads:
  W1: Single Animation (1x) across representative fixtures @ 256px & 512px
  W2: Multi-Fixture Chat List (16x concurrent animations) @ 128px, 256px, 512px
  W3: Marginal Scale Slope (N = 1, 8, 16, 32 copies of tg_vicat_2 @ 256px)
"""

from __future__ import annotations

import datetime
import json
import os
import platform
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BENCH_DIR = ROOT / "benchmark"
RESULTS_DIR = BENCH_DIR / "results"
BUILD_BENCH = ROOT / "build" / "bench"
MEM_BUILD = ROOT / "build" / "mem_cross"
MANIFEST = BUILD_BENCH / "corpus" / "manifest.tsv"


def get_env():
    env = os.environ.copy()
    extra = ["/opt/homebrew/bin", "/usr/local/bin"]
    env["PATH"] = ":".join(extra) + ":" + env.get("PATH", "")
    return env


def run(cmd, cwd=ROOT, capture=True):
    return subprocess.run(
        [str(x) for x in cmd],
        cwd=str(cwd),
        env=get_env(),
        text=True,
        capture_output=capture,
        check=True,
    )


def parse_time_l(stderr_text: str) -> dict:
    rss_m = re.search(r"(\d+)\s+maximum resident set size", stderr_text)
    foot_m = re.search(r"(\d+)\s+peak memory footprint", stderr_text)
    return {
        "kernel_max_rss_bytes": int(rss_m.group(1)) if rss_m else 0,
        "kernel_peak_footprint_bytes": int(foot_m.group(1)) if foot_m else 0,
    }


def hw_info() -> dict:
    def sysctl(k):
        try:
            return subprocess.check_output(["sysctl", "-n", k], text=True).strip()
        except Exception:
            return "unknown"

    mem = int(sysctl("hw.memsize")) if sysctl("hw.memsize").isdigit() else 0
    return {
        "os": platform.platform(),
        "cpu": sysctl("machdep.cpu.brand_string"),
        "cores": sysctl("hw.ncpu"),
        "ram_gb": round(mem / (1024**3), 1) if mem else 0,
        "timestamp": datetime.datetime.now().isoformat(timespec="seconds"),
    }


def build_all() -> dict[str, Path]:
    MEM_BUILD.mkdir(parents=True, exist_ok=True)
    bins: dict[str, Path] = {}

    print("[1/4] Building mem_fastlottie (Dart AOT + C/NEON)...", flush=True)
    fl_dir = MEM_BUILD / "fastlottie_mem_cli"
    if fl_dir.exists():
        shutil.rmtree(fl_dir)
    run(["dart", "build", "cli", "--target=benchmark/mem_fastlottie.dart", "-o", fl_dir])
    bins["fastlottie"] = fl_dir / "bundle" / "bin" / "mem_fastlottie"

    print("[2/4] Building mem_thorvg (ThorVG 1.2 static)...", flush=True)
    tvg_bin = MEM_BUILD / "mem_thorvg"
    run(
        [
            "clang++", "-std=c++17", "-O3", "-DNDEBUG", "-DTVG_STATIC",
            f"-I{BUILD_BENCH / 'src' / 'thorvg' / 'inc'}",
            f"-I{BENCH_DIR}",
            BENCH_DIR / "mem_thorvg.cpp",
            BUILD_BENCH / "thorvg_build" / "src" / "libthorvg-1.a",
            "-pthread", "-o", tvg_bin,
        ]
    )
    bins["thorvg"] = tvg_bin

    print("[3/4] Building mem_rlottie_telegram (rlottie TG static)...", flush=True)
    rl_bin = MEM_BUILD / "mem_rlottie_telegram"
    run(
        [
            "clang++", "-std=c++17", "-O3", "-DNDEBUG",
            f"-I{BUILD_BENCH / 'src' / 'rlottie_telegram' / 'inc'}",
            f"-I{BENCH_DIR}",
            BENCH_DIR / "mem_rlottie_telegram.cpp",
            BUILD_BENCH / "rlottie_tg_build" / "librlottie.a",
            "-pthread", "-o", rl_bin,
        ]
    )
    bins["rlottie_tg"] = rl_bin

    print("[4/4] Building mem_tlottie (tlottie Rust static)...", flush=True)
    tl_bin = MEM_BUILD / "mem_tlottie"
    run(
        [
            "clang++", "-std=c++17", "-O3", "-DNDEBUG",
            f"-I{BUILD_BENCH / 'src' / 'tlottie' / 'include'}",
            f"-I{BENCH_DIR}",
            BENCH_DIR / "mem_tlottie.cpp",
            BUILD_BENCH / "tlottie_build" / "libtlottie.a",
            "-pthread", "-o", tl_bin,
        ]
    )
    bins["tlottie"] = tl_bin
    return bins


def measure(bin_path: Path, args: list[str]) -> dict:
    p = run(["/usr/bin/time", "-l", str(bin_path), *args])
    line = p.stdout.strip().splitlines()[-1]
    d = json.loads(line)
    d.update(parse_time_l(p.stderr))
    d["net_peak_footprint_bytes"] = max(0, d["kernel_peak_footprint_bytes"] - d["t0_phys"])
    d["scene_graph_phys_bytes"] = d["t1_phys"] - d["t0_phys"]
    d["working_set_phys_bytes"] = d["t2_phys"] - d["t1_phys"]
    d["scene_graph_c_bytes"] = d["t1_c_in_use"] - d["t0_c_in_use"]
    d["working_set_c_bytes"] = d["t2_c_in_use"] - d["t1_c_in_use"]
    d["total_c_delta_bytes"] = d["t2_c_in_use"] - d["t0_c_in_use"]
    d["leak_c_bytes"] = d["t3_c_in_use"] - d["t0_c_in_use"]
    return d


def ols_slope(xs: list[float], ys: list[float]) -> float:
    n = len(xs)
    mx = sum(xs) / n
    my = sum(ys) / n
    num = sum((x - mx) * (y - my) for x, y in zip(xs, ys))
    den = sum((x - mx) ** 2 for x in xs)
    return num / den if den > 0 else 0.0


def fmt_mb(b: float) -> str:
    return f"{b / (1024 * 1024):.2f} MB"


def fmt_kb(b: float) -> str:
    return f"{b / 1024:,.1f} KB"


def render_report(data: dict) -> str:
    hw = data["hardware"]
    engines = data["engine_order"]
    labels = data["engine_labels"]
    w2 = data["w2_multi_16"]
    w3 = data["w3_scale_slope"]
    w1 = data["w1_single"]

    out = []
    out.append("# Báo cáo Benchmark Memory Chuẩn: `fastlottie` vs `ThorVG 1.2` vs `rlottie (TG)` vs `tlottie (Rust)`\n")
    out.append("## 1. Giao thức đo & Công bằng đa ngôn ngữ (Cross-Language Fairness Protocol)\n")
    out.append(f"- **Thiết bị:** {hw['cpu']} ({hw['cores']} cores, {hw['ram_gb']} GB RAM) — `{hw['os']}`")
    out.append(f"- **Thời điểm đo:** `{hw['timestamp']}`")
    out.append("- **Corpus chuẩn:** 16 fixtures giống 100% bộ đo tốc độ `run_benchmark.py` (6 Core JSON + 10 Telegram TGS 42–64 KB), 25 frame liên tiếp `f → f+1`, 3 vòng render, 1 luồng (`1T`), BGRA8888/ARGB8888 32-bit.")
    out.append("- **3 lớp chỉ số đồng nhất OS syscall (process cô lập hoàn toàn cho từng cấu hình):**")
    out.append("  1. **Primary — `phys_footprint`** (`task_vm_info` + `/usr/bin/time -l` `peak memory footprint`): chỉ số iOS/macOS Jetsam thực tế.")
    out.append("  2. **Net Engine Memory (`Peak − T0`)**: trừ đi nền process/VM sau khi đọc JSON bytes (`T0`) để tách riêng RAM của Lottie engine khỏi Dart AOT VM.")
    out.append("  3. **Marginal Slope (`KB / animation`)**: hồi quy tuyến tính qua `N = 1, 8, 16, 32` instance sống đồng thời — triệt tiêu **100%** chi phí cố định của VM/binary.")
    out.append("  4. **Native C-Heap & Leak Audit (`malloc_zone_statistics`)**: đo trực tiếp heap C/C++/Rust trước/sau `compile`, `render`, và `dispose`.\n")

    out.append("## 2. Tóm tắt điều hành (Executive Summary)\n")
    out.append("### 2.1. W3 — Chi phí RAM biên trên mỗi Animation (`tg_vicat_2` @ `256×256`, `N = 1, 8, 16, 32`)\n")
    out.append("> Triệt tiêu 100% overhead cố định của Dart VM / binary. Nhỏ hơn = tiết kiệm RAM hơn khi nhiều animation cùng sống (chat list / sticker picker).\n")
    out.append("| Engine | Slope `phys_footprint` / anim | Slope Scene Graph (`T1`) / anim | `N = 1` Peak | `N = 16` Peak | `N = 32` Peak |")
    out.append("| :--- | ---: | ---: | ---: | ---: | ---: |")
    for eng in engines:
        r = w3[eng]
        out.append(
            f"| **{labels[eng]}** | **{fmt_kb(r['slope_peak_phys_bytes'])}** | {fmt_kb(r['slope_t1_phys_bytes'])} "
            f"| {fmt_mb(r['points']['1']['kernel_peak_footprint_bytes'])} "
            f"| {fmt_mb(r['points']['16']['kernel_peak_footprint_bytes'])} "
            f"| {fmt_mb(r['points']['32']['kernel_peak_footprint_bytes'])} |"
        )
    out.append("")

    out.append("### 2.2. W2 — Multi-Fixture Chat List (16 animation sống đồng thời trong RAM, 1 canvas/workspace dùng chung)\n")
    for sz in ["128", "256", "512"]:
        out.append(f"#### Độ phân giải `{sz}×{sz}`\n")
        out.append("| Engine | Peak Footprint (Total) | Baseline `T0` | **Net Engine Peak (`Peak − T0`)** | Scene Graph (`T1 − T0`) | Working Set (`T2 − T1`) | C-Heap (`T2 − T0`) | Post-Dispose Leak (`T3_c − T0_c`) |")
        out.append("| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |")
        for eng in engines:
            m = w2[sz][eng]
            out.append(
                f"| **{labels[eng]}** | {fmt_mb(m['kernel_peak_footprint_bytes'])} | {fmt_mb(m['t0_phys'])} "
                f"| **{fmt_mb(m['net_peak_footprint_bytes'])}** | {fmt_mb(m['scene_graph_phys_bytes'])} "
                f"| {fmt_mb(m['working_set_phys_bytes'])} | {fmt_kb(m['total_c_delta_bytes'])} | {fmt_kb(m['leak_c_bytes'])} |"
            )
        out.append("")

    out.append("## 3. W1 — Single Animation (`1×` cô lập cho từng nhóm tiêu biểu)\n")
    for sz in ["256", "512"]:
        out.append(f"### Độ phân giải `{sz}×{sz}` — Net Engine Peak (`Peak − T0`) & Total Footprint\n")
        hdr = "| Fixture | " + " | ".join(labels[e] for e in engines) + " |"
        sep = "| :--- | " + " | ".join("---:" for _ in engines) + " |"
        out.append(hdr)
        out.append(sep)
        for fx in data["w1_fixtures"]:
            cells = []
            for eng in engines:
                m = w1[sz][fx][eng]
                cells.append(f"**{fmt_mb(m['net_peak_footprint_bytes'])}** *(tot {fmt_mb(m['kernel_peak_footprint_bytes'])})*")
            out.append(f"| `{fx}` | " + " | ".join(cells) + " |")
        out.append("")

    return "\n".join(out) + "\n"


def main():
    if not MANIFEST.exists():
        print(f"ERROR: Missing corpus manifest at {MANIFEST}. Run benchmark/run_benchmark.py first.", file=sys.stderr)
        sys.exit(2)

    bins = build_all()

    engine_specs = [
        ("fl_session", "fastlottie (Session)", bins["fastlottie"], ["--retain-coverage=1", "--reuse-dst=1"]),
        ("fl_workspace", "fastlottie (Workspace)", bins["fastlottie"], ["--retain-coverage=1", "--reuse-dst=0"]),
        ("thorvg_1t", "ThorVG 1.2 (1T)", bins["thorvg"], ["--smart-render=0"]),
        ("thorvg_smart", "ThorVG 1.2 (Smart)", bins["thorvg"], ["--smart-render=1"]),
        ("rlottie_tg", "rlottie (TG 1T)", bins["rlottie_tg"], []),
        ("tlottie_rust", "tlottie (Rust 1T)", bins["tlottie"], []),
    ]

    results = {
        "hardware": hw_info(),
        "engine_order": [e[0] for e in engine_specs],
        "engine_labels": {e[0]: e[1] for e in engine_specs},
        "w2_multi_16": {},
        "w3_scale_slope": {},
        "w1_fixtures": ["icon", "many_shapes", "morph", "tg_croco_1", "tg_hot_1", "tg_vicat_2"],
        "w1_single": {},
    }

    print("\n=== Running W2: Multi-Fixture Chat List (16 concurrent animations) ===", flush=True)
    for sz in [128, 256, 512]:
        results["w2_multi_16"][str(sz)] = {}
        for key, label, bpath, extra in engine_specs:
            m = measure(bpath, [f"--manifest={MANIFEST}", f"--size={sz}", "--rounds=3", "--copies=1", *extra])
            results["w2_multi_16"][str(sz)][key] = m
            print(
                f"  [W2 {sz}px] {label:24s}: Total={fmt_mb(m['kernel_peak_footprint_bytes']):>8s} | "
                f"Net={fmt_mb(m['net_peak_footprint_bytes']):>8s} | Scene={fmt_mb(m['scene_graph_phys_bytes']):>8s} | "
                f"Work={fmt_mb(m['working_set_phys_bytes']):>8s} | C={fmt_kb(m['total_c_delta_bytes']):>10s} | "
                f"LeakC={fmt_kb(m['leak_c_bytes']):>8s}",
                flush=True,
            )

    print("\n=== Running W3: Marginal Scale Slope (N=1,8,16,32 of tg_vicat_2 @ 256px) ===", flush=True)
    ns = [1, 8, 16, 32]
    for key, label, bpath, extra in engine_specs:
        pts = {}
        xs, y_peak, y_t1 = [], [], []
        for n in ns:
            m = measure(
                bpath,
                [f"--manifest={MANIFEST}", "--size=256", "--rounds=2", f"--copies={n}", "--fixtures=tg_vicat_2", *extra],
            )
            pts[str(n)] = m
            xs.append(float(n))
            y_peak.append(float(m["kernel_peak_footprint_bytes"]))
            y_t1.append(float(m["t1_phys"]))
        slope_peak = ols_slope(xs, y_peak)
        slope_t1 = ols_slope(xs, y_t1)
        results["w3_scale_slope"][key] = {
            "slope_peak_phys_bytes": round(slope_peak, 1),
            "slope_t1_phys_bytes": round(slope_t1, 1),
            "points": pts,
        }
        print(
            f"  [W3 Slope] {label:24s}: {fmt_kb(slope_peak):>10s}/anim (SceneGraph {fmt_kb(slope_t1):>10s}/anim) "
            f"[N=1: {fmt_mb(y_peak[0])} -> N=32: {fmt_mb(y_peak[-1])}]",
            flush=True,
        )

    print("\n=== Running W1: Single Animation (6 representative fixtures @ 256px & 512px) ===", flush=True)
    for sz in [256, 512]:
        results["w1_single"][str(sz)] = {}
        for fx in results["w1_fixtures"]:
            results["w1_single"][str(sz)][fx] = {}
            for key, label, bpath, extra in engine_specs:
                m = measure(
                    bpath,
                    [f"--manifest={MANIFEST}", f"--size={sz}", "--rounds=3", "--copies=1", f"--fixtures={fx}", *extra],
                )
                results["w1_single"][str(sz)][fx][key] = m
            summary = " | ".join(
                f"{k}={fmt_mb(results['w1_single'][str(sz)][fx][k]['net_peak_footprint_bytes'])}"
                for k, _, _, _ in engine_specs
            )
            print(f"  [W1 {sz}px] {fx:12s}: {summary}", flush=True)

    RESULTS_DIR.mkdir(parents=True, exist_ok=True)
    out_json = RESULTS_DIR / "memory_results.json"
    out_md = RESULTS_DIR / "memory_report.md"
    out_json.write_text(json.dumps(results, indent=2) + "\n", encoding="utf-8")
    out_md.write_text(render_report(results), encoding="utf-8")
    print(f"\nDone! Saved:\n  JSON: {out_json}\n  Report: {out_md}", flush=True)


if __name__ == "__main__":
    main()
