"""Exercise the AOT worker and the runner with short batches."""

import itertools
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

RUNNER = Path(__file__).with_name("run.py")
BASELINE = RUNNER.parent.parent / "results/fastvector_baseline.json"


class RunnerTest(unittest.TestCase):
    def test_rejects_invalid_config(self):
        for args in (["--rounds", "0"], ["--sizes", "-1"], ["--cases", "solid", "solid"]):
            with self.subTest(args=args):
                result = subprocess.run([sys.executable, RUNNER, *args], capture_output=True)
                self.assertEqual(result.returncode, 2)

    def test_aot_smoke(self):
        with tempfile.TemporaryDirectory() as temp:
            output = Path(temp) / "run.json"
            subprocess.run([
                sys.executable, RUNNER, "--sizes", "64", "--rounds", "3",
                "--warmup", "1", "--target-us", "100", "--output", output,
            ], check=True)
            run = json.loads(output.read_text())

        config = run["config"]
        self.assertEqual((config["sizes"], config["rounds"], config["warmup"]), ([64], 3, 1))
        self.assertTrue(run["host"]["telemetry"])
        cases = json.loads(BASELINE.read_text())["config"]["cases"] + [
            "blurBounds", "smallMask", "clipped", "horizontal", "vertical", "radialFade",
            "bezierBadge",
        ]
        self.assertCountEqual(
            [(r["case"], r["mode"]) for r in run["results"]],
            itertools.product(cases, ["dart", "native"]),
        )
        for row in run["results"]:
            with self.subTest(case=row["case"], mode=row["mode"]):
                self.assertGreater(row["p50Us"], 0)
                self.assertGreaterEqual(row["p95Us"], row["p50Us"])
                self.assertGreater(row["maxRssBytes"], 0)
                self.assertRegex(row["checksum"], r"^[0-9a-f]{8}$")
                if row["mode"] == "dart":
                    self.assertEqual(row["kernelCallsPerOp"], 0)
                elif row["case"] in ("flatten", "stroke", "scanline", "solid"):
                    self.assertGreater(row["kernelCallsPerOp"], 0)
                if row["case"] == "solid":
                    self.assertAlmostEqual(row["outputGBps"] * row["p50Us"], 64**2 * 4 / 1000)


if __name__ == "__main__":
    unittest.main()
