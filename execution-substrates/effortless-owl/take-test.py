#!/usr/bin/env python3
"""take-test.py for the effortless-owl execution substrate.

Reasons over the COMMERCIAL rulebook-to-owl output for the active domain
(src/ in the folder the project's rulebook-to-owl step writes) and writes test-answers for grading.

The licensed counterpart to the open-source `owl` substrate, mirroring how
effortless-python relates to python. The open-source `owl` substrate grades
its own repo-local injector (execution-substrates/owl/inject-into-owl.py), NOT
a project's owl/ transpiler output — so a project that registers rulebook-to-owl
and runs only `owl` has never had that tool graded at all.

Both write SHACL-AF SPARQLRule shapes and a manifest.json naming each table's
class and each field's property, so the reasoning runner is shared rather than
copied: this file imports owl/take-test.py and hands it a different src dir and
substrate name. The runner rebuilds no IRI, so it does not matter that the
commercial tool can name a rulebook's terms after another vocabulary
(SemanticMappings) and the open-source one cannot. For this substrate the runner
also puts the build's ontology-with-individuals.ttl through ROBOT and HermiT. The ABox the commercial tool
emits carries raw fields only, so every derived value is computed by the SPARQL
engine, never read back from the compiled rulebook.
"""

import importlib.util
import os
import sys
from pathlib import Path

domain_dir = os.environ.get("ERB_DOMAIN_DIR")
if not domain_dir or not Path(domain_dir).is_dir():
    raise SystemExit(
        f"ERB_DOMAIN_DIR is not set or does not exist (ERB_DOMAIN_DIR={domain_dir!r}). "
        "Invoke this substrate via the orchestrator."
    )

owl_runner_path = Path(__file__).resolve().parent.parent / "owl" / "take-test.py"
spec = importlib.util.spec_from_file_location("owl_take_test", owl_runner_path)
owl_runner = importlib.util.module_from_spec(spec)
spec.loader.exec_module(owl_runner)

# The folder the project's rulebook-to-owl step writes, whatever it is called (/effortless-owl, /owl): read off its
# effortless.json by the one resolver every runner uses (scripts/tests/test_step_is_graded_as_its_tool.py).
sys.path.insert(0, str(Path(__file__).resolve().parent.parent.parent / "scripts"))
from erb_project import substrate_output_dir  # noqa: E402

owl_out_dir = substrate_output_dir(Path(domain_dir), "effortless-owl")
if owl_out_dir is None:
    raise SystemExit(f"{domain_dir} has no enabled rulebook-to-owl step that reads its rulebook, "
                     "so there is nothing for effortless-owl to grade.")
owl_runner.main(
    owl_out_dir / "src",
    "effortless-owl",
    "Run `effortless build` in the project: its rulebook-to-owl step writes src/.",
)
