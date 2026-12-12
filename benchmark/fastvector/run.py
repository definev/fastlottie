"""Build and measure FastVector CPU workloads with one Dart AOT process per row."""

import argparse
import datetime
import json
import os
import platform
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
BUILD = ROOT / "build/bench/fastvector_cpu"
TARGET = "benchmark/fastvector/bench.dart"
MODES = ("dart", "native")


def parse_args():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--sizes", nargs="+", type=int, default=[64, 256, 512],
                        help="square surface widths in pixels (32–2048)")
    parser.add_argument("--modes", nargs="+", choices=MODES, default=list(MODES))
    parser.add_argument("--cases", nargs="+", help="workload names (default: all)")
    parser.add_argument("--warmup", type=int, default=5, help="warmup batches")
    parser.add_argument("--rounds", type=int, default=31, help="measured batches")
    parser.add_argument("--target-us", type=int, default=2000, help="target batch time")
    parser.add_argument("--output", type=Path, default=BUILD / "results.json")
    args = parser.parse_args()
    if any(not 32 <= s <= 2048 for s in args.sizes):
        parser.error("each size must be between 32 and 2048")
    if args.warmup < 0 or args.rounds < 1 or args.target_us < 1:
        parser.error("warmup must be non-negative and rounds and target-us positive")
    for values in (args.sizes, args.modes, args.cases or []):
        if len(set(values)) != len(values):
            parser.error(f"duplicate entries in {values}")
    return args


def host_info():
    cpu = platform.processor()
    if platform.system() == "Darwin":
        proc = subprocess.run(
            ["sysctl", "-n", "machdep.cpu.brand_string"], capture_output=True, text=True
        )
        cpu = proc.stdout.strip() or cpu
    return {"platform": platform.platform(), "cpu": cpu, "cores": os.cpu_count()}


def engine_revision():
    # The initial benchmark itself can be uncommitted. Label just its engine.
    def git(*args):
        return subprocess.check_output(
            ["git", *args], cwd=ROOT, text=True, stderr=subprocess.DEVNULL
        ).strip()

    try:
        return {
            "commit": git("rev-parse", "HEAD"),
            "tree": git("rev-parse", "HEAD:packages/fastvector"),
            "dirty": bool(git("status", "--porcelain", "--", "packages/fastvector")),
        }
    except (OSError, subprocess.CalledProcessError):
        return None


def verify(rows):
    """Detect accidental changes in the workload, outside the measured code."""
    grids = {}
    blurs = {}
    outputs = {}
    for row in rows:
        key = row["mode"], row["size"]
        if row["case"] in ("direct", "record", "replay"):
            if grids.setdefault(key, row["checksum"]) != row["checksum"]:
                raise ValueError(f"direct, record and replay disagree for {key}")
        if row["case"] in ("blur", "blurBounds"):
            if blurs.setdefault(key, row["checksum"]) != row["checksum"]:
                raise ValueError(f"bounded and unbounded blur disagree for {key}")
        pair = row["case"], row["size"]
        if outputs.setdefault(pair, row["checksum"]) != row["checksum"]:
            print(f"Warning: Dart and native checksums differ for {pair}")
        if row["mode"] == "dart" and row["kernelCallsPerOp"]:
            raise ValueError(f"unexpected kernel call in Dart mode: {row['case']}")


def main():
    args = parse_args()
    flags = ["--root-package=fastvector", f"--target={TARGET}", "-DFASTLOTTIE_TELEMETRY=true"]
    # dart build cli replaces its entire output directory on each invocation.
    cli = BUILD / "cli"
    subprocess.run(["dart", "build", "cli", *flags, "-o", cli], cwd=ROOT, check=True)
    binary = cli / "bundle/bin" / ("bench.exe" if os.name == "nt" else "bench")

    def worker(*params):
        return json.loads(subprocess.check_output([binary, *map(str, params)], cwd=ROOT))

    info = worker("--list")
    available = info.pop("cases")
    cases = args.cases or available
    if not set(cases).issubset(available):
        raise SystemExit(f"Unknown case. Choose from {', '.join(available)}")
    if "native" in args.modes and not info["simdAvailable"]:
        raise SystemExit("FastVector kernels unavailable. Use --modes dart to measure Dart only.")
    if not info["telemetry"]:
        raise SystemExit("Kernel counters disabled in benchmark build")

    rows = []
    result = {
        "schema": 1,
        "utc": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds"),
        "host": {**host_info(), **info},
        "engine": engine_revision(),
        "config": {
            "aotFlags": flags,
            "cases": cases,
            "modes": args.modes,
            "sizes": args.sizes,
            "warmup": args.warmup,
            "rounds": args.rounds,
            "targetUs": args.target_us,
        },
        "results": rows,
    }
    print("case       mode    size  first µs    p50 µs    p95 µs   batch   RSS MiB  calls/op  copy B/op")
    for size in args.sizes:
        for case in cases:
            for mode in args.modes:
                row = worker(case, mode, size, args.warmup, args.rounds, args.target_us)
                if case == "solid":
                    row["outputGBps"] = 4 * size * size / (row["p50Us"] * 1000)
                rows.append(row)
                print(
                    f"{case:10} {mode:6} {size:5} {row['firstUs']:9.2f} "
                    f"{row['p50Us']:9.3f} {row['p95Us']:9.3f} {row['batch']:7} "
                    f"{row['maxRssBytes']/2**20:9.2f} {row['kernelCallsPerOp']:9g} "
                    f"{row['geometryCopyBytesPerOp']:10g}",
                    flush=True,
                )
    verify(rows)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
    print(f"Saved {len(rows)} measurements to {args.output}")


if __name__ == "__main__":
    main()
