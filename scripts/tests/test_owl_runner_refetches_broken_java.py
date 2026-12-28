"""The OWL runner (execution-substrates/owl/take-test.py) fetches a private Java runtime for ROBOT when Docker has no
ROBOT image, and keeps it in the temporary folder. macOS empties that folder file by file, so a copy fetched days ago can
keep bin/java and lose lib/jvm.cfg: on 2026-12-27 every HermiT run failed with "could not open jvm.cfg" because the
runner took any java that existed. A java that cannot start is fetched again, never handed back.
(The open-worlds project's copy of the runner, app/platform/execution-substrates/owl/take-test.py, has the same fix and
its own test, testing/app/owl.test.mjs "left in pieces".)

Run: python3 scripts/tests/test_owl_runner_refetches_broken_java.py
"""
import importlib.util
import io
import os
import subprocess
import tarfile
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
RUNNER = ROOT / "execution-substrates" / "owl" / "take-test.py"


class BrokenJavaIsFetchedAgain(unittest.TestCase):
    def test_a_java_that_cannot_start_is_fetched_again(self):
        with tempfile.TemporaryDirectory(prefix="owl-robot-home-") as tmp:
            home = Path(tmp)
            os.environ["ROBOT_LOCAL_HOME"] = str(home)
            spec = importlib.util.spec_from_file_location("owl_take_test_java", RUNNER)
            take = importlib.util.module_from_spec(spec)
            spec.loader.exec_module(take)
            (home / f"robot-{take.ROBOT_VERSION}.jar").write_bytes(b"jar")
            broken = home / "jre" / "jdk-17" / "Contents" / "Home" / "bin" / "java"
            broken.parent.mkdir(parents=True)
            broken.write_text('#!/bin/sh\necho "Error: could not open jvm.cfg" >&2\nexit 1\n')
            broken.chmod(0o755)

            def download(url, to):  # a whole JRE, as the fetch would bring one (no network in a test)
                body = b'#!/bin/sh\necho "openjdk version 17" >&2\nexit 0\n'
                with tarfile.open(to, "w:gz") as archive:
                    info = tarfile.TarInfo("jdk-17-whole/bin/java")
                    info.size = len(body)
                    info.mode = 0o755
                    archive.addfile(info, io.BytesIO(body))

            take._download = download
            java, _jar = take._local_robot()
            self.assertTrue(str(java).endswith("jdk-17-whole/bin/java"), f"the runner handed back {java}, a java that cannot start")
            self.assertEqual(subprocess.run([str(java), "-version"], capture_output=True).returncode, 0)


if __name__ == "__main__":
    unittest.main()
