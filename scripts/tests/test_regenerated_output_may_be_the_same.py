#!/usr/bin/env python3
"""A tool that ran and wrote the same file as last time has run. A tool that did not run is still refused.

The hosted graders (effortless-owl, -python, -golang, -cobol, -typescript) refuse to grade a file the build did not regenerate, and they
told that by its modification time. The CLI leaves a file alone when the tool answers with the same content and this version of the tool
has no record in the project yet, which is the first build after a tool is published. On 2026-12-31 rulebook-to-owl had been published
that day, and a1-effortless-init-sample and effortless-math were recorded at 0.0 on effortless-owl with their rules correct on disk.
What says the tool answered is the CLI's own record of it, .effortless/<step's folder>/<tool's address>.zfs, written at each answer.

    python3 scripts/tests/test_regenerated_output_may_be_the_same.py        (or pytest)
"""
import os
import subprocess
import tempfile
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
GRADERS = ("effortless-owl", "effortless-python", "effortless-golang", "effortless-cobol", "effortless-typescript")


class TheToolRan(unittest.TestCase):
    def build(self, cli, there=True):
        """regenerate.sh over a project whose `effortless` does ``cli``."""
        with tempfile.TemporaryDirectory() as tmp:
            project, bin_ = Path(tmp) / "p", Path(tmp) / "bin"
            (project / "owl" / "src").mkdir(parents=True)
            (project / ".effortless" / "owl").mkdir(parents=True)
            (project / ".effortless" / "owl" / "older-version.zfs").write_text("x")
            bin_.mkdir()
            out = project / "owl" / "src" / "rules.ttl"
            if there:
                out.write_text("rules")
            fake = bin_ / "effortless"
            fake.write_text("#!/bin/bash\nsleep 0.05\n" + cli + "\n")
            fake.chmod(0o755)
            script = f'set -e; source "{REPO}/execution-substrates/regenerate.sh"; cd "{project}/owl"; regenerate "{out}" rulebook-to-owl; echo GRADED'
            return subprocess.run(["bash", "-c", script], capture_output=True, text=True,
                                  env={**os.environ, "PATH": f"{bin_}:{os.environ['PATH']}", "ERB_DOMAIN_DIR": str(project)})

    def test_the_same_content_from_a_tool_that_answered_is_graded(self):
        done = self.build('echo record > "$ERB_DOMAIN_DIR/.effortless/owl/new-version.zfs"')
        self.assertEqual((done.returncode, done.stdout.strip()), (0, "GRADED"), done.stderr)

    def test_a_file_written_again_is_graded(self):
        self.assertEqual(self.build("echo rules > src/rules.ttl").returncode, 0)

    def test_a_tool_that_did_not_answer_is_refused(self):
        done = self.build("true")
        self.assertEqual((done.returncode, "GRADED" in done.stdout), (1, False))
        self.assertIn("rulebook-to-owl did not run", done.stderr)

    def test_a_tool_that_answered_without_the_file_is_refused(self):
        done = self.build('echo record > "$ERB_DOMAIN_DIR/.effortless/owl/new-version.zfs"', there=False)
        self.assertEqual((done.returncode, "GRADED" in done.stdout), (1, False))

    def test_a_build_that_fails_is_refused(self):
        self.assertNotEqual(self.build("exit 255").returncode, 0)

    def test_each_hosted_grader_asks_it_that_way(self):
        for name in GRADERS:
            text = (REPO / "execution-substrates" / name / "inject-substrate.sh").read_text(encoding="utf-8")
            self.assertTrue('source "$SCRIPT_DIR/../regenerate.sh"' in text and "MTIME" not in text, f"{name} tells it by the file's time alone")


if __name__ == "__main__":
    unittest.main()
