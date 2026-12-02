#!/usr/bin/env python3
"""A build step is graded as the tool it names, never as the name of the folder it writes into.

Until 2026-12-02 the harness took the last segment of a step's RelativePath for the substrate to grade
(orchestration/shared.py get_active_project_substrates). So `rulebook-to-owl` writing into /owl was graded by the
open-source `owl` substrate, which regenerates a copy of its own and never reads the project's output:
causal-autoimmune-architecture's owl 70.0 and xlsx 95.4 and job-search-rag's xlsx 77.8 were scores of engines the
projects never asked for (root findings cr-26-03 and cr-27-06), and talismans-southpark-ontology had to rename a
folder to get out of it. Owner, 2026-12-02: "use commercial tools, do not update the oss tools".

Now (scripts/erb_project.py, the one reader of a project's steps):
  - a step whose CommandLine names a commercial catalog tool is graded by that tool's grader
    (rulebook-to-owl -> effortless-owl, ...), which reads the folder the step writes;
  - a step that names a repo-local route (http://127.0.0.1:4242/oss-rulebook-to-<x>) is graded by the open-source
    substrate <x>, as before;
  - an -exec step, an editor, a documentation or explainer step names no graded tool;
  - when a project names one tool in several folders, the graded step is the one that reads the project's own
    rulebook and does not write inside another step's folder (South Park's explainer and its concept rulebook each
    carry TypeScript of their own); steps still several after that are refused by name.

    python3 scripts/tests/test_step_is_graded_as_its_tool.py        (or pytest)
"""
import importlib.util
import json
import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(REPO / "scripts"))
sys.path.insert(0, str(REPO / "orchestration"))
import erb_project  # noqa: E402
import shared  # noqa: E402

HUB = "../effortless-rulebook/fixture-project-rulebook.json"
STEPS = [
    ("rulebooktorulespeak", "/rulespeak", f"rulebook-to-rulespeak -i {HUB}"),
    ("rulebooktoowl", "/owl", f"rulebook-to-owl -i {HUB}"),
    ("rulebooktoxlsx", "/xlsx", f"rulebook-to-xlsx -i {HUB} -o book.xlsx"),
    ("rulebooktopython", "/python", f"rulebook-to-python -i {HUB}"),
    ("rulebooktopostgres", "/postgres-bootstrap", f"rulebook-to-postgres -i {HUB} -p database=erb_fixture_project"),
    ("init-db", "/postgres-bootstrap", "-exec ../../../scripts/reset-project-db.py"),
    ("osstogolang", "/golang", f"http://127.0.0.1:4242/oss-rulebook-to-golang -i {HUB}"),
    ("ontologytoowl", "/ontology", f"http://127.0.0.1:4242/oss-ontology-rulebook-to-owl -i {HUB}"),
    ("rulebooktocobol", "/cobol", f"rulebook-to-cobol -i {HUB}"),
    ("rulebooktotypescript", "/effortless-typescript", f"rulebook-to-typescript -i {HUB}"),
    ("rulebooktoexplainerdag", "/explainer", f"rulebook-to-explainer-dag -i {HUB}"),
    # The explainer's own copy of the TypeScript: the same tool on the same rulebook, inside another step's folder.
    ("explainertypescript", "/explainer/rulebook-explainer-dag/typescript", f"rulebook-to-typescript -i ../../{HUB}"),
    # The same tool on ANOTHER rulebook is not this project's substrate, wherever it writes.
    # (The hub is looked for only when a tool is named more than once: a project that names it once needs none.)
    ("concepttypescript", "/concept-typescript", "rulebook-to-typescript -i ../concept-rulebook/concepts.json"),
    ("effortlessrulebookeditor", "/effortless-rulebook", "effortless-rulebook-editor -i fixture-project-rulebook.json"),
]
DISABLED = ("rulebooktogo", "/effortless-golang", f"rulebook-to-go -i {HUB}")


def project(tmp: str, steps=STEPS, disabled=(DISABLED,)) -> Path:
    root = Path(tmp).resolve() / "fixture-project"
    (root / "effortless-rulebook").mkdir(parents=True)
    (root / "effortless-rulebook" / "fixture-project-rulebook.json").write_text('{"Name": "Fixture Project"}', encoding="utf-8")
    (root / "concept-rulebook").mkdir()
    (root / "concept-rulebook" / "concepts.json").write_text("{}", encoding="utf-8")
    entries = [{"Name": n, "RelativePath": p, "CommandLine": c, "IsDisabled": False} for n, p, c in steps]
    entries += [{"Name": n, "RelativePath": p, "CommandLine": c, "IsDisabled": True} for n, p, c in disabled]
    (root / "effortless.json").write_text(json.dumps({"Name": "fixture-project", "ProjectTranspilers": entries}), encoding="utf-8")
    return root


class AStepIsGradedAsTheToolItNames(unittest.TestCase):
    def test_a_commercial_tool_is_graded_by_its_own_grader_whatever_its_folder_is_called(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = project(tmp)
            graded = erb_project.graded_steps(root)
            self.assertEqual(
                [(g.substrate, g.tool, str(g.folder.relative_to(root))) for g in graded],
                [("effortless-owl", "rulebook-to-owl", "owl"),
                 ("effortless-xlsx", "rulebook-to-xlsx", "xlsx"),
                 ("effortless-python", "rulebook-to-python", "python"),
                 ("effortless-postgres", "rulebook-to-postgres", "postgres-bootstrap"),
                 ("golang", "oss-rulebook-to-golang", "golang"),
                 ("effortless-cobol", "rulebook-to-cobol", "cobol"),
                 ("effortless-typescript", "rulebook-to-typescript", "effortless-typescript")])

    def test_the_folder_a_grader_reads_is_the_folder_the_step_writes(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = project(tmp)
            for substrate, folder in (("effortless-owl", "owl"), ("effortless-xlsx", "xlsx"), ("effortless-python", "python"),
                                      ("effortless-postgres", "postgres-bootstrap"), ("effortless-typescript", "effortless-typescript")):
                self.assertEqual(erb_project.substrate_output_dir(root, substrate), root / folder)
            # The one resolver the Postgres grader always used is the same function.
            self.assertEqual(erb_project.postgres_output_dir(root), root / "postgres-bootstrap")
            # A grader the project names no step for has no folder: said, not guessed.
            self.assertIsNone(erb_project.substrate_output_dir(root, "effortless-golang"))
            self.assertIsNone(erb_project.substrate_output_dir(root, "effortless-entity-framework"))

    def test_the_harness_asks_the_same_reader(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = project(tmp)
            saved = os.environ.get("ERB_DOMAIN_DIR")
            os.environ["ERB_DOMAIN_DIR"] = str(root)
            try:
                self.assertEqual(shared.get_active_project_substrates("fixture-project"),
                                 ["effortless-owl", "effortless-xlsx", "effortless-python", "effortless-postgres", "golang",
                                  "effortless-cobol", "effortless-typescript"])
            finally:
                if saved is None:
                    os.environ.pop("ERB_DOMAIN_DIR", None)
                else:
                    os.environ["ERB_DOMAIN_DIR"] = saved

    def test_a_folder_name_decides_nothing(self):
        # A step that names no graded tool is not graded, though its folder has a substrate's name.
        with tempfile.TemporaryDirectory() as tmp:
            root = project(tmp, steps=[("docs", "/owl", f"rulebook-to-rulespeak -i {HUB}"),
                                       ("run", "/python", "-exec ./run.sh"),
                                       ("explainer", "/xlsx", f"rulebook-to-explainer-dag -i {HUB}")], disabled=())
            self.assertEqual(erb_project.graded_steps(root), [])

    def test_two_steps_of_one_tool_on_the_projects_rulebook_are_refused_by_name(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = project(tmp, steps=[("a", "/owl", f"rulebook-to-owl -i {HUB}"), ("b", "/effortless-owl", f"rulebook-to-owl -i {HUB}")], disabled=())
            with self.assertRaises(SystemExit) as refused:
                erb_project.graded_steps(root)
            said = str(refused.exception)
            self.assertIn("rulebook-to-owl", said)
            self.assertIn("/owl", said)
            self.assertIn("/effortless-owl", said)

    def test_the_command_line_prints_the_folder(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = project(tmp)
            env = dict(os.environ, ERB_DOMAIN_DIR=str(root))
            run = subprocess.run([sys.executable, str(REPO / "scripts" / "erb_project.py"), "fixture-project", "--output-dir", "effortless-xlsx"],
                                 capture_output=True, text=True, env=env)
            self.assertEqual((run.returncode, run.stdout.strip()), (0, str(root / "xlsx")), run.stderr)
            run = subprocess.run([sys.executable, str(REPO / "scripts" / "erb_project.py"), "fixture-project", "--output-dir", "effortless-golang"],
                                 capture_output=True, text=True, env=env)
            self.assertNotEqual(run.returncode, 0)
            self.assertIn("rulebook-to-go", run.stderr + run.stdout)


class TheGradersAskAndNameNoFolderOfTheirOwn(unittest.TestCase):
    """Each effortless-<tech> grader read $ERB_DOMAIN_DIR/effortless-<tech>: right only for a project that named its
    folder after the grader. Each now asks erb_project, as effortless-postgres has since 2026-11-27."""

    GRADERS = ("effortless-python", "effortless-golang", "effortless-typescript", "effortless-owl", "effortless-xlsx",
               "effortless-entity-framework", "effortless-cobol", "effortless-postgres")

    def test_no_grader_script_builds_its_folder_from_its_own_name(self):
        for grader in self.GRADERS:
            folder = REPO / "execution-substrates" / grader
            self.assertTrue(folder.is_dir(), f"no grader {grader}")
            scripts = [p for p in folder.iterdir() if p.name in ("inject-substrate.sh", "take-test.sh", "take-test.py")]
            self.assertTrue(scripts, f"{grader} has no scripts")
            text = "\n".join(p.read_text(encoding="utf-8") for p in scripts)
            for wrong in (f'$ERB_DOMAIN_DIR/{grader}', f'/ "{grader}"', "licensed-effortless-tools/"):
                code = "\n".join(line for line in text.splitlines() if not line.lstrip().startswith("#"))
                self.assertNotIn(wrong, code, f"{grader} still reads a folder it names itself ({wrong})")
            self.assertTrue("erb_project" in text, f"{grader} does not ask scripts/erb_project.py where the step writes")


class TheWorkbookGraderReadsTheStepsWorkbook(unittest.TestCase):
    """effortless-xlsx read the first *.xlsx of $ERB_DOMAIN_DIR/effortless-xlsx, by alphabet. job-search-rag's
    workbook folder is /xlsx and holds four ('Job Search RAG.xlsx' sorts first, and is years old), customer-crm's
    holds cell-by-cell-test.xlsx before rulebook.xlsx. The workbook is the one the step writes: its -o, or the
    rulebook's Name as the tool spells it."""

    def grade(self, command_line: str, workbooks: dict) -> tuple:
        import openpyxl
        with tempfile.TemporaryDirectory() as tmp:
            root = project(tmp, steps=[("rulebooktoxlsx", "/xlsx", command_line)], disabled=())
            (root / "xlsx").mkdir()
            for name, count in workbooks.items():
                book = openpyxl.Workbook()
                sheet = book.active
                sheet.title = "Orders"
                sheet.append(["OrderId", "LineCount"])
                sheet.append(["o-1", count])
                book.save(root / "xlsx" / name)
            testing = Path(tmp) / "testing"
            (testing / "blank-tests").mkdir(parents=True)
            (testing / "effortless-xlsx").mkdir()      # as the harness makes it before it runs a substrate
            (testing / "blank-tests" / "orders.json").write_text(json.dumps([{"order_id": "o-1", "line_count": None}]), encoding="utf-8")
            env = dict(os.environ, ERB_DOMAIN_DIR=str(root), ERB_TESTING_DIR=str(testing), ERB_DOMAIN="fixture-project")
            run = subprocess.run([sys.executable, str(REPO / "execution-substrates" / "effortless-xlsx" / "take-test.py")],
                                 env=env, capture_output=True, text=True)
            answers = testing / "effortless-xlsx" / "test-answers" / "orders.json"
            return run, (json.loads(answers.read_text(encoding="utf-8")) if answers.is_file() else None)

    def test_the_workbook_named_after_the_rulebook_not_the_first_by_alphabet(self):
        run, answers = self.grade(f"rulebook-to-xlsx -i {HUB}", {"Aaa Stale Copy.xlsx": 1, "fixture-project.xlsx": 7, "output.xlsx": 2})
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertEqual(answers, [{"order_id": "o-1", "line_count": 7}])

    def test_the_workbook_the_step_was_told_to_write(self):
        run, answers = self.grade(f"rulebook-to-xlsx -i {HUB} -o book.xlsx", {"another.xlsx": 1, "book.xlsx": 5, "fixture-project.xlsx": 3})
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertEqual(answers, [{"order_id": "o-1", "line_count": 5}])

    def test_a_workbook_that_was_never_built_is_said_and_no_other_is_read(self):
        run, answers = self.grade(f"rulebook-to-xlsx -i {HUB}", {"some-other.xlsx": 9})
        self.assertNotEqual(run.returncode, 0)
        self.assertIsNone(answers)
        self.assertIn("fixture-project.xlsx", run.stdout + run.stderr)


class TheCobolGraderRunsTheProjectsOwnProgram(unittest.TestCase):
    """effortless-cobol runs the runner the commercial tool wrote into the step's folder (erb_cobol.py) on the
    project's rulebook, and spells tables and fields as the harness does. The runner here is a stand-in with the
    tool's own interface, so the test needs no COBOL compiler."""

    RUNNER = '''
from pathlib import Path
HERE = Path(__file__).resolve().parent
class CobolError(RuntimeError):
    pass
def run(rulebook, now=""):
    if rulebook.get("Name") != "Fixture Project":
        raise CobolError("not the project's rulebook")
    return ({"faqs": [{"faqid": "faq-1", "resolutioncount": 3, "asked_at": now or None}]},
            {"compile": 0.1, "run": 0.1, "status": "ERBBATCH: 1 table", "errors": ["ERBERR|FAQs|IsUnused|overflow"], "compileErrors": []})
'''
    MANIFEST = {"tables": [{"name": "FAQs", "snake": "faqs", "fields": [
        {"name": "FAQId", "snake": "faqid"}, {"name": "ResolutionCount", "snake": "resolutioncount"}, {"name": "AskedAt", "snake": "asked_at"}]}],
        "compileErrors": []}

    def run_grader(self, now: str = ""):
        with tempfile.TemporaryDirectory() as tmp:
            root = project(tmp, steps=[("rulebooktocobol", "/programs", f"rulebook-to-cobol -i {HUB}")], disabled=())
            (root / "programs" / "src").mkdir(parents=True)
            (root / "programs" / "erb_cobol.py").write_text(self.RUNNER, encoding="utf-8")
            (root / "programs" / "src" / "erb_manifest.json").write_text(json.dumps(self.MANIFEST), encoding="utf-8")
            testing = Path(tmp) / "testing"
            testing.mkdir()
            env = {k: v for k, v in os.environ.items() if k not in ("FORMULA_NOW", "ERB_RULEBOOK_PATH")}
            env.update(ERB_DOMAIN_DIR=str(root), ERB_TESTING_DIR=str(testing), ERB_DOMAIN="fixture-project")
            if now:
                env["FORMULA_NOW"] = now
            run = subprocess.run([sys.executable, str(REPO / "execution-substrates" / "effortless-cobol" / "take-test.py")],
                                 env=env, capture_output=True, text=True)
            answers = testing / "effortless-cobol" / "test-answers"
            files = {p.name: json.loads(p.read_text(encoding="utf-8")) for p in answers.glob("*.json")} if answers.is_dir() else {}
            left_behind = sorted(p.name for p in (root / "programs").iterdir())
            return run, files, left_behind

    def test_it_runs_the_step_folders_program_and_names_things_as_the_harness_does(self):
        run, files, left_behind = self.run_grader()
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        # FAQs is fa_qs to the harness and FAQId is faq_id, whatever the tool called them.
        self.assertEqual(files, {"fa_qs.json": [{"faq_id": "faq-1", "resolution_count": 3, "asked_at": None}]})
        self.assertIn("field error: ERBERR|FAQs|IsUnused|overflow", run.stdout, "what the program could not compute is said")
        self.assertEqual(left_behind, ["erb_cobol.py", "src"], "nothing is written into the project")

    def test_the_clock_the_harness_pins_reaches_the_program(self):
        run, files, _ = self.run_grader(now="2026-05-07T12:00:00Z")
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertEqual(files["fa_qs.json"][0]["asked_at"], "2026-05-07T12:00:00Z")


class TheCorpus(unittest.TestCase):
    def substrates(self, area: str, slug: str) -> dict:
        return {g.substrate: str(g.folder.relative_to(REPO / area / slug)) for g in erb_project.graded_steps(REPO / area / slug)}

    def test_a_project_that_builds_with_the_commercial_tools_into_owl_and_xlsx(self):
        graded = self.substrates("rulebook-examples", "causal-autoimmune-architecture")
        self.assertEqual((graded.get("effortless-owl"), graded.get("effortless-xlsx")), ("owl", "xlsx"))
        self.assertNotIn("owl", graded)
        self.assertNotIn("xlsx", graded)

    def test_the_project_with_three_typescript_steps_is_graded_on_its_own_one(self):
        graded = self.substrates("rulebook-examples", "talismans-southpark-ontology")
        self.assertEqual(graded.get("effortless-typescript"), "effortless-typescript")
        self.assertEqual(sorted(graded), ["effortless-owl", "effortless-postgres", "effortless-python", "effortless-typescript", "effortless-xlsx"])

    def test_the_commercial_cobol_is_graded_by_its_own_grader(self):
        graded = self.substrates("rulebook-examples", "effortless-banking")
        self.assertEqual(graded.get("effortless-cobol"), "cobol")
        self.assertNotIn("cobol", graded)

    def test_an_open_source_route_is_graded_by_the_open_source_substrate(self):
        # acme-llc names every repo-local route, and the commercial workbook tool beside the open-source one.
        graded = self.substrates("toy-rulebooks", "acme-llc")
        for substrate in ("python", "golang", "owl", "xlsx", "cobol", "binary", "csv", "english", "uml", "explain-dag"):
            self.assertEqual(graded.get(substrate), substrate, f"acme-llc's {substrate}")
        self.assertEqual(graded.get("effortless-xlsx"), "effortless-xlsx")


if __name__ == "__main__":
    unittest.main(verbosity=2)
