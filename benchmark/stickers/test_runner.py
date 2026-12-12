"""Exercise grouping and playback with the repository's own TGS fixtures."""

import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

from run import ROOT, checks, select, walk_checks


class StickerRunnerTest(unittest.TestCase):
    def test_balanced_groups(self):
        rows = [{"path": f"pack/{i}", "commands": i, "visible": True} for i in range(6)]
        rows += [{"path": "small/one", "commands": 5, "visible": True},
                 {"path": "empty", "visible": False}, {"path": "bad", "unsupported": "x"}]
        self.assertEqual(select(reversed(rows), 4),
                         ["pack/1", "small/one", "pack/3", "pack/5"])
        self.assertEqual(len(set(select(rows, 7))), 7)
        with self.assertRaises(ValueError):
            select(rows, 8)

    def test_aot_smoke(self):
        with tempfile.TemporaryDirectory() as temp:
            output = Path(temp) / "report.json"
            subprocess.run([
                sys.executable, Path(__file__).with_name("run.py"),
                ROOT / "benchmark/fixtures/tgs", "--sizes", "64", "--counts", "2",
                "--ticks", "5", "--walk", "--verify-reuse", "--output", output,
            ], check=True)
            report = json.loads(output.read_text())

        rows = report["audit"][0]["assets"]
        self.assertGreaterEqual(len(rows), 2)
        for row in rows:
            self.assertFalse(Path(row["path"]).is_absolute())
            self.assertEqual(len(row["sha256"]), 64)
            if "unsupported" not in row:
                self.assertEqual(len(row["hashes"]), 5)
                self.assertEqual(row["hashes"][0], row["hashes"][-1])
        resident, shared = report["playback"]
        self.assertEqual(report["reuse"][0]["size"], 64)
        self.assertGreaterEqual(report["reuse"][0]["verifiedFrames"], 0)
        self.assertEqual(shared["reusedFrames"], 0)
        self.assertLessEqual(resident["reusedFrames"], 2 * 5)
        self.assertFalse(resident["shared"])
        self.assertTrue(shared["shared"])
        self.assertLessEqual(shared["strokeOutlineBytes"], 512 * 1024)
        self.assertLessEqual(resident["strokeOutlineBytes"], 2 * 512 * 1024)
        self.assertEqual(resident["files"], shared["files"])
        self.assertEqual(resident["checksum"], shared["checksum"])
        walk, = report["walk"]
        self.assertEqual(walk["files"], shared["files"])
        self.assertEqual(walk["ticks"], shared["ticks"])
        self.assertLessEqual(walk["p50Us"], walk["p95Us"])
        original_walk = walk_checks(report)
        walk["p50Us"] += 100
        self.assertEqual(walk_checks(report), original_walk)
        walk["checksum"] ^= 1
        self.assertNotEqual(walk_checks(report), original_walk)
        original = checks(report)
        resident["p50Us"] += 100
        self.assertEqual(checks(report), original)
        resident["checksum"] ^= 1
        self.assertNotEqual(checks(report), original)


if __name__ == "__main__":
    unittest.main()
