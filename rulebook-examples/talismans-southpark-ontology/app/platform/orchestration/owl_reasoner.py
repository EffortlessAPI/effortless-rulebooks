#!/usr/bin/env python3
"""A description-logic reasoner's reading of an ontology-form rulebook, beside the rulebook's own.

``orchestration/ontology_owl.py`` writes a rulebook in the ontology form as real OWL 2 (a TBox and an ABox).
This module hands that file to HermiT and compares what HermiT entails with what the rulebook's own formulas
concluded, fact for fact:

* ``reason(turtle)``     what HermiT says of an OWL file: consistent or not, and every class and object-property
                         assertion it entails about the named individuals.
* ``compare(rulebook)``  the rulebook written as OWL with only the axioms of the rules that are switched on
                         (``to_owl(switched=True)``), reasoned over, and held against ``Statements.Holds``.

HermiT is run the way the conformance harness already runs it for a generated ontology: ROBOT in Docker
(``execution-substrates/owl/take-test.py``, whose runner is used here, not copied). It is the answer key, never
an engine: nothing it says goes into the rulebook.

Two things are not a disagreement, and both are counted in the result, never dropped in silence:

* A link from a thing to itself. The South Park model's reasoner (her page's own) refuses to conclude one;
  OWL concludes it, and whatever follows from it. Such links are listed under ``selfLinks``. When HermiT has
  concluded one, a further fact only HermiT has may follow from it, and is listed under ``afterSelfLinks``:
  this module applies no rule, so it cannot say which. Whoever needs to know states those self links in the
  rulebook and asks again (a stated self link is read by the rules here too): the two then agree exactly, or
  the difference is real. ``testing/app/owl-reasoner.test.mjs`` in the South Park project does exactly that.
* A conclusion the rulebook's rounds did not reach. The rulebook says so itself (``Graphs.IsComplete``,
  ``Statements.PendingUnit``): a fact HermiT entails and the rulebook marks as pending is listed under ``pending``.

Everything else HermiT entails and the rulebook does not, or the other way round, is a difference.

Usage:
    python3 orchestration/owl_reasoner.py reason  <file.ttl>
    python3 orchestration/owl_reasoner.py compare <ontology.json>      (a built rulebook: its computed values are read)
"""

from __future__ import annotations

import importlib.util
import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import ontology_owl  # noqa: E402  the ontology form as OWL
import ontology_form as of  # noqa: E402

RDF_TYPE = "http://www.w3.org/1999/02/22-rdf-syntax-ns#type"
OWL = "http://www.w3.org/2002/07/owl#"
# Seconds one HermiT run may take here. A teaching ontology answers in about a second; a file that does not is
# said to be unanswered, never passed.
TIMEOUT = 300


def _runner():
    """The harness's own ROBOT runner (owl/take-test.py), loaded as the effortless-owl substrate loads it."""
    for path in (HERE.parent / "execution-substrates" / "owl" / "take-test.py",):
        if path.is_file():
            spec = importlib.util.spec_from_file_location("owl_take_test", path)
            module = importlib.util.module_from_spec(spec)
            spec.loader.exec_module(module)
            return module
    raise RuntimeError(f"The conformance harness's OWL runner is not at {HERE.parent / 'execution-substrates/owl/take-test.py'}")


def available() -> tuple:
    """(True, None), or (False, why HermiT cannot be asked on this machine)."""
    if shutil.which("docker") is None:
        return False, "docker is not installed, and HermiT runs through ROBOT in Docker"
    runner = _runner()
    try:
        found = subprocess.run(["docker", "image", "inspect", runner.ROBOT_IMAGE], capture_output=True, timeout=30)
    except subprocess.TimeoutExpired:
        return False, "Docker did not answer within 30 seconds"
    if found.returncode != 0:
        return False, f"the Docker image {runner.ROBOT_IMAGE} is not here (docker pull {runner.ROBOT_IMAGE}), or Docker is not running"
    return True, None


def reason(turtle_text: str) -> dict:
    """What HermiT says of an OWL file.

    Returns ``{"ran": False, "reason": ...}`` when HermiT could not be asked or did not finish, else
    ``{"ran": True, "reasoner": ..., "consistent": bool, "assertions": [[s, p, o], ...]}`` with every class and
    object-property assertion about a named individual that is stated or entailed (IRIs). An inconsistent
    ontology entails everything, so it has no assertions.
    """
    ok, why = available()
    if not ok:
        return {"ran": False, "reason": why}
    runner = _runner()
    runner.ROBOT_TIMEOUT = TIMEOUT
    try:
        import rdflib
    except ImportError:
        return {"ran": False, "reason": "rdflib is not installed (pip install rdflib): it reads what the reasoner wrote"}
    with tempfile.TemporaryDirectory(prefix="owl-reasoner-") as tmp:
        src, out = Path(tmp) / "in", Path(tmp) / "out"
        src.mkdir()
        out.mkdir()
        (src / "ontology.ttl").write_text(turtle_text, encoding="utf-8")
        try:
            # The OWL 2 DL profile first, in the same ROBOT run: HermiT does not check that the property hierarchy is
            # regular (a chain that feeds itself through an inverse), and over such a file it answers, incompletely
            # (2026-12-03: it entailed a parent of b and b a parent of c, and not the grandparent the chain says).
            done = runner._robot(src, out, "validate-profile", "--profile", "DL", "--input", "/work/ontology.ttl",
                                 "--output", "/out/profile.txt",
                                 "reason", "--reasoner", "hermit",
                                 "--axiom-generators", "ClassAssertion PropertyAssertion",
                                 "--output", "/out/reasoned.ttl")
        except runner._RobotCouldNotFinish as e:
            return {"ran": False, "reason": str(e)}
        log = done.stdout + done.stderr
        if "PROFILE VIOLATION" in log:
            report = (out / "profile.txt").read_text(encoding="utf-8") if (out / "profile.txt").is_file() else log
            found = sorted({line.split(" [")[0].strip() for line in report.splitlines()
                            if line.strip() and not line.startswith(("OWL 2 DL Profile Report", "PROFILE VIOLATION"))})
            return {"ran": False, "refused": True,
                    "reason": "The file is outside OWL 2 DL, so HermiT's answer would not be complete: " + "; ".join(found)[:600]}
        result = {"ran": True, "reasoner": "HermiT, through ROBOT"}
        if "inconsistent" in log.lower():
            return {**result, "consistent": False, "assertions": []}
        reasoned = out / "reasoned.ttl"
        if done.returncode != 0 or not reasoned.is_file():
            # HermiT refuses a file that is outside OWL 2 DL (a disjoint pair on a property that is transitive or
            # chained, a chain that feeds itself): that is its answer, in its own words.
            lines = [line.strip() for line in log.splitlines() if line.strip() and not line.startswith("Use the -")]
            return {"ran": False, "refused": True, "reason": "HermiT did not reason over the file: " + " ".join(lines[-3:])[:600]}
        graph = rdflib.Graph()
        graph.parse(str(reasoned), format="turtle")
        individuals = {str(s) for s in graph.subjects(rdflib.RDF.type, rdflib.OWL.NamedIndividual)}
        object_properties = {str(s) for s in graph.subjects(rdflib.RDF.type, rdflib.OWL.ObjectProperty)}
        classes = {str(s) for s in graph.subjects(rdflib.RDF.type, rdflib.OWL.Class)}
        assertions = set()
        for s, p, o in graph:
            s, p, o = str(s), str(p), str(o)
            if s not in individuals:
                continue
            if p == RDF_TYPE and o in classes and not o.startswith(OWL):
                assertions.add((s, p, o))
            elif p in object_properties and o in individuals:
                assertions.add((s, p, o))
        return {**result, "consistent": True, "assertions": sorted(map(list, assertions))}


def compare(rulebook: dict, what: str = "the rulebook") -> dict:
    """The rulebook's own conclusions beside HermiT's, for the rules that are switched on.

    ``rulebook`` carries its computed values (``Statements.IsInEffect``, ``Holds`` and ``PendingUnit``;
    ``Graphs.IsConsistent`` and ``IsComplete``): a built rulebook file, or live rows with an engine's values.
    Nothing is computed here but the comparison of two sets of facts.
    """
    onto = ontology_owl._Ontology(rulebook, what)
    statements = rulebook["Statements"]["data"]
    graphs = rulebook["Graphs"]["data"]
    for name, rows, fields in (("Statements", statements, ("Holds", "PendingUnit")), ("Graphs", graphs, ("IsConsistent", "IsComplete"))):
        for field in fields:
            if any(field not in row for row in rows):
                raise of.OntologyFormError(f"{what}: {name} rows carry no {field} value: build the rulebook first, or hand over an engine's values")
    turtle = ontology_owl.to_owl(rulebook, switched=True)
    said = reason(turtle)
    here_consistent = all(g["IsConsistent"] is True for g in graphs)
    here_complete = all(g["IsComplete"] is True for g in graphs)
    result = {"ran": said["ran"], "reasoner": said.get("reasoner"), "here": {"consistent": here_consistent, "complete": here_complete}}
    if not said["ran"]:
        return {**result, "reason": said["reason"]}

    # The rulebook's facts that link two things, or say what a thing is: the ones a rule can conclude.
    kind = {p["PropertyId"]: p["PropertyKind"] for p in onto.properties}
    words = {}
    holds, pending = set(), set()
    for s in statements:
        if kind.get(s["Property"]) not in ("object", "type") or of._blank(s.get("ObjectThing")):
            continue
        fact = (s["Subject"], s["Property"], s["ObjectThing"])
        words[fact] = s.get("Name") or " ".join(fact)
        if s["Holds"] is True:
            holds.add(fact)
        if s["PendingUnit"] == 1:
            pending.add(fact)
    result["consistent"] = said["consistent"]
    result["here"]["facts"] = len(holds)
    if not said["consistent"]:
        # Everything follows from a contradiction, so there is nothing to hold fact against fact.
        return {**result, "agree": here_consistent is False, "exact": here_consistent is False, "facts": None, "onlyHere": [],
                "onlyReasoner": [], "pending": [], "selfLinks": [], "afterSelfLinks": []}

    theirs, outside = set(), 0
    for s, p, o in said["assertions"]:
        subject = onto.term_of_iri.get(s)
        if p == RDF_TYPE:
            target, prop = onto.term_of_iri.get(o), onto.type_pid
        else:
            found = onto.term_of_iri.get(p)
            target, prop = onto.term_of_iri.get(o), found[1] if found and found[0] == "property" else None
        if not subject or not target or prop is None or subject[0] != "thing" or target[0] != "thing":
            outside += 1          # a fact in another vocabulary's terms (schema:spouse...): for whoever reads the file
            continue
        theirs.add((subject[1], prop, target[1]))
    self_links = sorted(f for f in theirs if f[0] == f[2] and f not in holds)
    theirs -= set(self_links)
    only_reasoner = theirs - holds
    only_here = holds - theirs
    reached_later = sorted(only_reasoner & pending)
    further = sorted(only_reasoner - pending)
    # With a self link among HermiT's conclusions, a further fact of its own may follow from that link.
    after_self_links = further if self_links else []
    differences = [] if self_links else further
    say = lambda fact: words.get(fact) or " ".join(fact)
    return {
        **result,
        "facts": len(theirs),
        # Agreement: nothing the rulebook holds is missing from HermiT's answer, and what HermiT adds is a self link
        # (never concluded here, by her reasoner's rule), a fact that may follow from one, or a fact the rulebook
        # itself says is pending. `exact` is the plain case: the same facts, and no self link in play.
        "agree": here_consistent and not only_here and not differences,
        "exact": here_consistent and not only_here and not only_reasoner and not self_links,
        "onlyHere": [say(f) for f in sorted(only_here)],
        "onlyReasoner": [say(f) for f in differences],
        "pending": [say(f) for f in reached_later],
        "selfLinks": [list(f) for f in self_links],
        "afterSelfLinks": [say(f) for f in after_self_links],
        "outsideVocabularyFacts": outside,
    }


def main(argv: list) -> int:
    if len(argv) == 2 and argv[0] == "reason":
        print(json.dumps(reason(Path(argv[1]).read_text(encoding="utf-8")), indent=2))
        return 0
    if len(argv) == 2 and argv[0] == "compare":
        print(json.dumps(compare(json.loads(Path(argv[1]).read_text(encoding="utf-8")), Path(argv[1]).name), indent=2, ensure_ascii=False))
        return 0
    raise SystemExit(re.split(r"\nUsage:\n", __doc__)[1])


if __name__ == "__main__":
    try:
        raise SystemExit(main(sys.argv[1:]))
    except of.OntologyFormError as e:
        raise SystemExit(str(e))
