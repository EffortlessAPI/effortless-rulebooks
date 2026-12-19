#!/usr/bin/env python3
"""A description-logic reasoner's reading of an ontology-form rulebook, beside the rulebook's own.

``orchestration/ontology_owl.py`` writes a rulebook in the ontology form as real OWL 2 (a TBox and an ABox).
This module hands that file to HermiT and compares what HermiT entails with what the rulebook's own formulas
concluded, fact for fact:

* ``reason(turtle)``     what HermiT says of an OWL file: consistent or not, and every class and object-property
                         assertion it entails about the named individuals.
* ``compare(rulebook)``  the rulebook written as OWL with only the axioms of the rules that are switched on
                         (``to_owl(switched=True)``), reasoned over, and held against ``Statements.Holds``.
* ``ask(rulebook)``      the rulebook's competency questions (``CompetencyQuestions``: a fact, the answer an
                         ontologist expects, the rules it is asked with), answered by the engine's values, by HermiT
                         (holds, does-not-hold, not-known) and by pySHACL's closed world, each graded or reported.

HermiT is run the way the conformance harness already runs it for a generated ontology: ROBOT in Docker, or
as a Java process where there is no Docker (``execution-substrates/owl/take-test.py``, whose runner is used here, not copied). It is the answer key, never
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
    python3 orchestration/owl_reasoner.py ask     <ontology.json>      (its CompetencyQuestions, answered three ways)
"""

from __future__ import annotations

import importlib.util
import json
import re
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
    """(True, None), or (False, why HermiT cannot be asked on this machine). ROBOT runs in Docker where there is
    Docker, and otherwise as a Java process on a private runtime the runner fetches once (the first call can take a minute)."""
    return _runner().robot_available()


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
                                 # every class a thing is entailed to be in, not only the narrowest: ROBOT asserts the
                                 # direct types alone by default, so a Student who is a Person through rdfs:subClassOf
                                 # came back as a Student and "is a Person" was reported as a fact HermiT does not hold
                                 "--include-indirect", "true",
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


ANSWERS = ("holds", "does-not-hold", "not-known")


def _closed_world(graph, s: str, p: str, o: str, inference: str) -> str:
    """pySHACL's reading of one fact over a graph: a shape on the subject that needs that value. The closed world
    has no third answer: what is not in the data is absent."""
    from pyshacl import validate
    from rdflib import BNode, Graph, Namespace, RDF, URIRef
    sh = Namespace("http://www.w3.org/ns/shacl#")
    shapes, node, prop = Graph(), BNode(), BNode()
    shapes.add((node, RDF.type, sh.NodeShape))
    shapes.add((node, sh.targetNode, URIRef(s)))
    shapes.add((node, sh.property, prop))
    shapes.add((prop, sh.path, URIRef(p)))
    shapes.add((prop, sh.hasValue, URIRef(o)))
    conforms = validate(graph, shacl_graph=shapes, inference=inference)[0]
    return "present" if conforms else "absent"


def ask(rulebook: dict, what: str = "the rulebook") -> dict:
    """The rulebook's competency questions (its ``CompetencyQuestions`` table), each answered three ways.

    A question is a fact (``Subject``, ``Property``, ``Object``; the type property for "is a"), the answer an
    ontologist expects (``Expected``: holds, does-not-hold or not-known) and the rules it is asked with
    (``RulesOn``, rule ids, comma separated). It is asked when those rules are on in the rows handed over, and
    otherwise says which are off: the answers are the rows' own, never of a state made up here.

    * ``engine``: the rulebook's own answer, ``Statements.Holds`` as the engine computed it. The rulebook is open
      world (a fact is TRUE or not known, never FALSE), so it answers holds or not-known, and a question whose
      expected answer is does-not-hold is answered not-known by design: it is graded as "does not hold it".
    * ``hermit``: HermiT, the answer key, three-valued: entailed is holds; the fact added makes the ontology
      inconsistent is does-not-hold (its negation is entailed); neither is not-known.
    * ``closedWorld`` / ``afterRL``: pySHACL over the facts as stated, and over them after OWL 2 RL's rules: present
      or absent. Reported, never graded: the closed world has no "not known", which is the point of asking it.
    """
    if not of.is_table(rulebook.get("CompetencyQuestions")):
        raise of.OntologyFormError(f"{what} has no CompetencyQuestions table: there is nothing to ask")
    onto = ontology_owl._Ontology(rulebook, what)
    statements = rulebook["Statements"]["data"]
    if any("Holds" not in s for s in statements):
        raise of.OntologyFormError(f"{what}: Statements rows carry no Holds value: build the rulebook first, or hand over an engine's values")
    rules_on = {r["RuleId"] for r in rulebook["Rules"]["data"] if r.get("IsEnabled") is True}
    known_rules = {r["RuleId"] for r in rulebook["Rules"]["data"]}
    holds = {(s["Subject"], s["Property"], s.get("ObjectThing")): s.get("Holds") is True for s in statements}
    out_of_ontology = {p["PropertyId"]: p.get("Label") or p["PropertyId"] for p in onto.properties if p.get("IsOutOfOntology") is True}
    turtle = ontology_owl.to_owl(rulebook, switched=True)
    base = reason(turtle)
    result = {"ran": base["ran"], "reasoner": base.get("reasoner"), "rulesOn": sorted(rules_on), "questions": []}
    if not base["ran"]:
        return {**result, "reason": base["reason"]}
    if not base["consistent"]:
        return {**result, "reason": "HermiT finds the ontology inconsistent with these rules on, and everything follows "
                                     "from a contradiction: switch off what contradicts, then ask"}
    import rdflib
    stated = rdflib.Graph().parse(data=turtle, format="turtle")
    entailed = {tuple(a) for a in base["assertions"]}
    for row in sorted(rulebook["CompetencyQuestions"]["data"], key=lambda r: (r.get("SortOrder") or 0, r["CompetencyQuestionId"])):
        qid, expected = row["CompetencyQuestionId"], row.get("Expected")
        if expected not in ANSWERS:
            raise of.OntologyFormError(f"CompetencyQuestions {qid}: Expected is {expected!r}: one of {', '.join(ANSWERS)}")
        needs = [r.strip() for r in str(row.get("RulesOn") or "").split(",") if r.strip()]
        for rule in needs:
            if rule not in known_rules:
                raise of.OntologyFormError(f"CompetencyQuestions {qid}: RulesOn names {rule!r}, which is not a rule")
        subject, prop, obj = row["Subject"], row["Property"], row["Object"]
        for name, term, table in (("Subject", subject, onto.thing_iri), ("Object", obj, onto.thing_iri),
                                  ("Property", prop, {**onto.property_iri, onto.type_pid: RDF_TYPE})):
            if term not in table:
                raise of.OntologyFormError(f"CompetencyQuestions {qid}: {name} {term!r} is not a term of the ontology")
        q = {"id": qid, "question": row.get("Question"), "expected": expected, "rulesOn": needs}
        off = [r for r in needs if r not in rules_on]
        if off:
            result["questions"].append({**q, "asked": False, "reason": "needs these rules on: " + ", ".join(off)})
            continue
        # A kind of fact switched out of the ontology is not in the file HermiT reads (to_owl, switched): nothing is
        # known of it there or here, so the question is not one this state of the ontology can be asked.
        if prop in out_of_ontology:
            result["questions"].append({**q, "asked": False, "reason": f"needs {out_of_ontology[prop]} in the ontology: it is switched out"})
            continue
        s_iri, o_iri = onto.thing_iri[subject], onto.thing_iri[obj]
        p_iri = RDF_TYPE if prop == onto.type_pid else onto.property_iri[prop]
        if (s_iri, p_iri, o_iri) in entailed:
            hermit = "holds"
        else:
            added = reason(turtle + f"\n<{s_iri}> <{p_iri}> <{o_iri}> .\n")
            if not added["ran"]:
                result["questions"].append({**q, "asked": False, "reason": added["reason"]})
                continue
            hermit = "does-not-hold" if not added["consistent"] else "not-known"
        engine = "holds" if holds.get((subject, prop, obj)) else "not-known"
        q.update(asked=True, engine=engine, hermit=hermit,
                 closedWorld=_closed_world(stated, s_iri, p_iri, o_iri, "none"),
                 afterRL=_closed_world(stated, s_iri, p_iri, o_iri, "owlrl"),
                 hermitAgrees=hermit == expected,
                 engineAgrees=(engine == "holds") == (expected == "holds"))
        result["questions"].append(q)
    asked = [q for q in result["questions"] if q["asked"]]
    return {**result, "asked": len(asked), "skipped": len(result["questions"]) - len(asked),
            "agree": all(q["hermitAgrees"] and q["engineAgrees"] for q in asked)}


def main(argv: list) -> int:
    if len(argv) == 2 and argv[0] == "ask":
        print(json.dumps(ask(json.loads(Path(argv[1]).read_text(encoding="utf-8")), Path(argv[1]).name), indent=2, ensure_ascii=False))
        return 0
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
