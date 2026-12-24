"""The OWL runner (execution-substrates/owl/take-test.py, which the conformance harness and live_substrates.py share) says
rulebook-to-owl's rules again in forms Oxigraph plans better, and runs the rules of one sh:order on threads (2026-12-20:
a world of 1,025 individuals took 13 s and takes 5; testing/scale/scale.test.mjs SCALE_BIG=1 holds the time). Every
form is the same rule: this holds that, on the world's tables (the build's world-tables/, whose rules have every pattern
the forms are for) and on acme-llc's open-source OWL output.

  - every rule, as the runner says it, constructs exactly the triples it constructs as rulebook-to-owl wrote it;
  - the rules run on threads leave the store holding exactly what they leave run one at a time;
  - the forms are used where they are meant to be (a count joined on a key Oxigraph knows is bound, its two criteria
    of one row read in one sub-select; a row's own values read row by row; the children of a row read first), so the
    check above is not passed by a runner that rewrites nothing.

Run: python3 scripts/tests/test_owl_runner_plans.py
"""
import importlib.util
import json
import os
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "orchestration"))
import live_substrates as live  # noqa: E402

spec = importlib.util.spec_from_file_location("owl_take_test", ROOT / "execution-substrates" / "owl" / "take-test.py")
runner = importlib.util.module_from_spec(spec)
spec.loader.exec_module(runner)
import pyoxigraph  # noqa: E402
from rdflib import Graph  # noqa: E402

TABLES = ROOT / "rulebook-examples" / "effortless-open-worlds" / "world-tables"
PROJECTS = [
    (TABLES, TABLES / "effortless-rulebook.rulebook.json", TABLES / "effortless-owl" / "src"),
    (ROOT / "toy-rulebooks" / "acme-llc", ROOT / "toy-rulebooks" / "acme-llc" / "effortless-rulebook" / "acme-llc-rulebook.json",
     ROOT / "toy-rulebooks" / "acme-llc" / "owl" / "src"),
]


# The rules that read the clock read one instant, so two readings of a rule are of the same moment.
os.environ["FORMULA_NOW"] = "2026-12-20T12:00:00Z"


def as_written(shacl, manifest):
    """The rules exactly as rulebook-to-owl wrote them: the runner's forms switched off for one reading."""
    forms = ("_focus_in_optionals", "_join_on_key_equality", "_path_once", "_lookup_once_per_value", "_children_first")
    kept = {name: getattr(runner, name) for name in forms}
    try:
        for name in forms:
            setattr(runner, name, lambda text: text)
        return {rule[1]: rule for rule in runner.load_sparql_rules(shacl, manifest)}
    finally:
        for name, function in kept.items():
            setattr(runner, name, function)


def store_of(rulebook, src):
    """The ontology and the rulebook's rows: written from the rows as the app writes live rows (rulebook-to-owl's output),
    or the individuals the build wrote (the open-source injector's, whose manifest names no namespace for live rows)."""
    manifest = runner.load_manifest(src)
    store = pyoxigraph.Store()
    store.load(path=str(src / "ontology.owl"), format=pyoxigraph.RdfFormat.TURTLE)
    if "dataNamespace" in manifest.get("ontology", {}):
        rows = {name: table["data"] for name, table in live.tables_of(rulebook).items()}
        store.load(live.individuals_from_rows(rulebook, rows, manifest).encode("utf-8"), format=pyoxigraph.RdfFormat.N_TRIPLES)
    else:
        store.load(path=str(src / "individuals.ttl"), format=pyoxigraph.RdfFormat.TURTLE)
    return store


def named(store):
    """The store's triples that name no blank node (the ontology's own blank nodes are new on every load)."""
    return {str(quad) for quad in store if not any(isinstance(term, pyoxigraph.BlankNode) for term in (quad.subject, quad.object))}


def triples(store, construct):
    out = store.query(runner.THIS_VAR.sub("?this", construct), custom_functions=runner.CUSTOM_FUNCTIONS)
    return set(out.serialize(format=pyoxigraph.RdfFormat.N_TRIPLES).decode("utf-8").splitlines())


class ThePlansAreTheRules(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.projects = []
        for project, rulebook_file, src in PROJECTS:
            if not (src / "rules.shacl.ttl").exists():
                raise unittest.SkipTest(f"{src}/rules.shacl.ttl is not there: build {project.name} first")
            rulebook = json.loads(rulebook_file.read_text(encoding="utf-8"))
            shacl = Graph()
            shacl.parse(src / "rules.shacl.ttl", format="turtle")
            manifest = runner.load_manifest(src)
            cls.projects.append((project, rulebook, src, runner.load_sparql_rules(shacl, manifest), as_written(shacl, manifest)))

    def test_threads_leave_what_one_at_a_time_leaves(self):
        for project, rulebook, src, rules, _ in self.projects:
            kept = runner.RULE_THREADS
            try:
                runner.RULE_THREADS = 8
                together = store_of(rulebook, src)
                runner.run_shacl_reasoning(together, rules)
                runner.RULE_THREADS = 1
                alone = store_of(rulebook, src)
                runner.run_shacl_reasoning(alone, rules)
            finally:
                runner.RULE_THREADS = kept
            self.assertEqual(named(together), named(alone), project.name)
            self.assertGreater(len(named(together)), 50, project.name)

    def test_every_rule_constructs_what_it_constructs_as_written(self):
        for project, rulebook, src, rules, written in self.projects:
            store = store_of(rulebook, src)
            runner.run_shacl_reasoning(store, rules)
            for order, label, target, construct, _, _ in rules:
                said, wrote = triples(store, construct), triples(store, written[label][3])
                self.assertEqual(said, wrote, f"{project.name}: {label} as the runner says it constructs other triples than as it was written")

    def test_the_forms_are_used(self):
        rules = {rule[1]: rule[3] for rule in self.projects[0][3]}
        count = rules["rule_IsAncestorOfLinks_IsAncestorOfFromIsParentOfLinksCount"]
        self.assertNotIn("FILTER(COALESCE(", count, "a count's key filters are joins")
        self.assertIn("?_joinkey0 ?_joinkey1 WHERE", count, "and the two criteria of one row are one sub-select")
        self.assertIn("COALESCE(?backpv__key, STR(?backpv), ?backpv)", count, "on a key Oxigraph knows is bound")
        self.assertIn("LATERAL { OPTIONAL { $this", rules["rule_IsAncestorOfLinks_Name"], "a row's own values are read row by row")
        self.assertIn("{ SELECT ?child $this WHERE { ?child a", rules["rule_Individuals_AttendsAsObjectCount"], "the children of a row are read first")


if __name__ == "__main__":
    unittest.main(verbosity=2)
