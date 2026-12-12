"""Audit local TGS files and time deterministic groups in fresh AOT processes."""

import argparse
import hashlib
import json
import os
import subprocess
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
BUILD = ROOT / "build/bench/stickers"


def select(rows, count):
    """Round-robin packs, sampling command-count quantiles within each pack."""
    packs = defaultdict(list)
    for row in rows:
        if row.get("visible"):
            packs[Path(row["path"]).parent].append(row)
    ordered = sorted(packs)
    for pack in ordered:
        packs[pack].sort(key=lambda r: (r["commands"], r["path"]))
    slots = []
    totals = Counter()
    while len(slots) < count:
        previous = len(slots)
        for pack in ordered:
            if totals[pack] < len(packs[pack]):
                totals[pack] += 1
                slots.append(pack)
                if len(slots) == count:
                    break
        if previous == len(slots):
            raise ValueError(f"Only {len(slots)} visible TGS files for {count} slots")
    selected = []
    used = Counter()
    for pack in slots:
        index = (2 * used[pack] + 1) * len(packs[pack]) // (2 * totals[pack])
        selected.append(packs[pack][index]["path"])
        used[pack] += 1
    return selected


def checks(data):
    return [(r["files"], r["shared"], r["size"], r["ticks"], r["native"], r["checksum"])
            for r in data["playback"]]


def walk_checks(data):
    return [(r["files"], r["size"], r["ticks"], r["checksum"]) for r in data["walk"]]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path)
    parser.add_argument("--sizes", type=int, nargs="+", default=[64, 128])
    parser.add_argument("--counts", type=int, nargs="+", default=[16, 30])
    parser.add_argument("--ticks", type=int, default=120)
    parser.add_argument("--verify-reuse", action="store_true",
                        help="Render every proposed source frame alias and compare all pixels")
    parser.add_argument("--walk", action="store_true",
                        help="Also time a flat scene walk without rasterization")
    parser.add_argument("--output", type=Path, default=BUILD / "results.json")
    parser.add_argument("--baseline", type=Path, help="Fail on changed audit or playback results")
    args = parser.parse_args()
    if min(args.counts + args.sizes + [args.ticks]) < 1 or max(args.sizes) > 2048:
        parser.error("Expected positive counts and ticks, sizes in 1..2048")
    if args.baseline and args.output.resolve() == args.baseline.resolve():
        parser.error("Use a separate output file for comparisons")
    directory = args.directory.resolve()
    if not directory.is_dir():
        parser.error(f"Missing directory: {directory}")
    subprocess.run(["dart", "build", "cli", "--root-package=fastlottie_core",
                    "--target=benchmark/stickers/bench.dart", "-o", BUILD / "cli"],
                   cwd=ROOT, check=True)
    binary = BUILD / "cli/bundle/bin" / ("bench.exe" if os.name == "nt" else "bench")

    def run(*params, audit=False):
        proc = subprocess.run([binary, *map(str, params)], cwd=directory,
                              stdout=subprocess.PIPE)
        if proc.returncode and not (audit and proc.returncode == 1 and proc.stdout):
            proc.check_returncode()
        return json.loads(proc.stdout)

    report = {"audit": [], "playback": []}
    if args.verify_reuse:
        report["reuse"] = []
    if args.walk:
        report["walk"] = []
    failures = []
    for size in args.sizes:
        audit = run("verify" if args.verify_reuse else "audit", size, ".", audit=True)
        if args.verify_reuse:
            checked = audit.pop("verifiedFrames")
            report["reuse"].append({"size": size, "verifiedFrames": checked})
            print(size, "px,", checked, "source frame aliases verified")
        rows = audit["assets"]
        for row in rows:
            row["sha256"] = hashlib.sha256((directory / row["path"]).read_bytes()).hexdigest()
        report["audit"].append(audit)
        print(size, "px,", len(rows), "files,", sum("unsupported" in r for r in rows),
              "unsupported,", sum(r.get("visible") is False for r in rows), "empty")
        failures.extend(r for r in rows if "error" in r)
        if failures:
            continue
        for count in args.counts:
            try:
                files = select(rows, count)
            except ValueError as error:
                failures.append(str(error))
                break
            for mode in ("resident", "shared"):
                row = run(mode, size, args.ticks, *files)
                report["playback"].append(row)
                print(f'{size:4} {count:3} {mode:8} p50 {row["p50Us"]:8.1f} µs '
                      f'p95 {row["p95Us"]:8.1f} µs reused {row["reusedFrames"]}/{args.ticks * count} '
                      f'peak RSS {row["maxRssBytes"]/2**20:5.1f} MiB')
            if report["playback"][-1]["checksum"] != report["playback"][-2]["checksum"]:
                failures.append(f"Playback mismatch at {size}px with {count} stickers")
            if args.walk:
                row = run("walk", size, args.ticks, *files)
                report["walk"].append(row)
                print(f'{size:4} {count:3} walk     p50 {row["p50Us"]:8.1f} µs '
                      f'p95 {row["p95Us"]:8.1f} µs')
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(report, indent=2) + "\n")
    if failures:
        raise SystemExit(f"See {args.output} for failures. First failure {failures[0]}")
    if args.baseline:
        baseline = json.loads(args.baseline.read_text())
        if baseline["audit"] != report["audit"]:
            raise SystemExit("Corpus or audit results changed")
        if checks(baseline) != checks(report):
            raise SystemExit("Playback groups or pixels changed")
        if args.walk and "walk" in baseline and walk_checks(baseline) != walk_checks(report):
            raise SystemExit("Scene walk groups or results changed")


if __name__ == "__main__":
    main()
