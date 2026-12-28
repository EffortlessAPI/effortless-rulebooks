#!/usr/bin/env python3
"""A description-logic reasoner's reading of an ontology-form rulebook, beside the rulebook's own.

``orchestration/ontology_owl.py`` writes a rulebook in the ontology form as real OWL 2 (a TBox and an ABox).
This module hands that file to HermiT and compares what HermiT entails with what the rulebook's own formulas
concluded, fact for fact:

* ``reason(turtle)``     what HermiT says of an OWL file: consistent or not, and every class and object-property
                         assertion it entails about the named individuals.
* ``compare(rulebook)``  the rulebook written as OWL with only the axioms of the rules that are switched on
                         (``to_owl(switched=True)``), reasoned over, and held against ``Statements.Holds``. With
                         ``definitions`` the file also states the classes the rulebook defines wherever OWL 2 DL can,
                         and its closures (``_hermit_file``), and the memberships of those classes are held too.
* ``reading(rulebook)``  HermiT's reading alone, in the rulebook's own ids and with nothing compared: for whoever holds it
                         against facts of its own (the world's tables, which conclude for every kind of fact a world brings).
                         Its file states the definitions OWL 2 DL can, and the closures.
                         An ontology HermiT finds inconsistent, or refuses as outside OWL 2 DL, is read a second time with
                         the axioms that only forbid left out (``FORBIDDING``), and that reading is given beside the first.
* ``ask(rulebook)``      the rulebook's competency questions (``CompetencyQuestions``: a fact, the answer an
                         ontologist expects, the rules it is asked with), answered by the engine's values, by HermiT
                         (holds, does-not-hold, not-known) and by pySHACL's closed world, each graded or reported.

HermiT is run the way the conformance harness already runs it for a generated ontology: ROBOT in Docker, or
as a Java process where there is no Docker (``execution-substrates/owl/take-test.py``, whose runner is used here, not copied). It is the answer key, never
an engine: nothing it says goes into the rulebook.

Two things are not a disagreement, and both are counted in the result, never dropped in silence:

* A link from a thing to itself. The South Park model's reasoner (her page's own) refuses to conclude one;
  OWL concludes it. Such links are listed under ``selfLinks``.
* A conclusion the rulebook's rounds did not reach. The rulebook says so itself (``Graphs.IsComplete``,
  ``Statements.PendingUnit``): a fact HermiT entails and the rulebook marks as pending is listed under ``pending``.

Everything else HermiT entails and the rulebook does not, or the other way round, is a difference, self links or
none. A fact HermiT draws FROM a self link is one: this module applies no rule, so it cannot say that a fact follows
from one, and never files one as "may follow". ``settle`` is the one way to tell: it has the caller state HermiT's
self links in a scratch copy of the rows (a stated self link is read by the rules here too), compute that, and asks
HermiT again, until HermiT concludes no self link the rows do not hold. The answer is then the same facts, the same
facts once those self links are stated (listed), or a difference with every fact listed each way. The app's Ask
HermiT and ``testing/app/owl-reasoner.test.mjs`` in the open-worlds project both go through it.

Usage:
    python3 orchestration/owl_reasoner.py reason  <file.ttl>
    python3 orchestration/owl_reasoner.py compare <ontology.json> [--definitions]   (a built rulebook: its computed values are read;
                                                                          --definitions: the file states the definitions and closures,
                                                                          and the rows carry the memberships of those classes)
    python3 orchestration/owl_reasoner.py settle  <ontology.json> [--definitions]   (compare, and with self links ask again with them stated:
                                                                          for each restatement it prints {"restate": [[s, p, o], ...]}
                                                                          and reads one line, the path of the rows with those links
                                                                          stated and computed, or {"error": "..."})
    python3 orchestration/owl_reasoner.py ask     <ontology.json> [--about <thing>]   (its CompetencyQuestions, answered three ways;
                                                                          --about: only the ones a thing is the subject or object of)
    python3 orchestration/owl_reasoner.py reading <ontology.json> [--no-definitions]  (HermiT's facts in the rulebook's ids, nothing compared)
    python3 orchestration/owl_reasoner.py file    <ontology.json> <out.ttl> [--no-definitions]  (the file ``reading`` hands HermiT, written out)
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

    ``"unsatisfiable"`` lists the classes HermiT says can have no member (a kind of two disjoint classes: the Pizza
    tutorial's CheeseyVegetableTopping), when there are any. ROBOT stops at such a class and writes nothing, so the
    assertions are then asked for a second time with each such class's own axioms left out (what it is a kind of, what
    it is defined as, what it is disjoint with): the class is free, the ontology is otherwise the same, and what holds
    of the individuals is read from that answer. A consistent ontology has no member of such a class.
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
    answer = _reason_once(runner, rdflib, turtle_text)
    if answer.get("unsatisfiable") and "assertions" not in answer:
        # Classes that can have no member: HermiT's finding, kept. What holds of the individuals is asked again with
        # those classes freed (their own axioms left out), since ROBOT writes no answer while one is there.
        graph = rdflib.Graph().parse(data=turtle_text, format="turtle")
        own = (rdflib.RDFS.subClassOf, rdflib.OWL.equivalentClass, rdflib.OWL.disjointWith)
        for iri in answer["unsatisfiable"]:
            for predicate in own:
                graph.remove((rdflib.URIRef(iri), predicate, None))
            graph.remove((None, rdflib.OWL.disjointWith, rdflib.URIRef(iri)))
        again = _reason_once(runner, rdflib, graph.serialize(format="turtle"))
        if not again.get("ran") or again.get("unsatisfiable"):
            return {"ran": False, "refused": False, "unsatisfiable": answer["unsatisfiable"],
                    "reason": "HermiT says these classes can have no member, and gave no answer about the individuals with them set aside: "
                              + ", ".join(answer["unsatisfiable"]) + ". " + str(again.get("reason") or "")}
        return {**again, "unsatisfiable": answer["unsatisfiable"]}
    return answer


def _reason_once(runner, rdflib, turtle_text: str) -> dict:
    """One ROBOT run over the file (the OWL 2 DL profile, then HermiT): ``reason``'s answer, with ``unsatisfiable`` and
    no ``assertions`` when ROBOT stopped at classes that can have no member."""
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
            return {"ran": False, "refused": True, "violations": found,
                    "reason": "The file is outside OWL 2 DL, so HermiT's answer would not be complete: " + "; ".join(found)[:600]}
        result = {"ran": True, "reasoner": "HermiT, through ROBOT"}
        if "inconsistent" in log.lower():
            return {**result, "consistent": False, "assertions": []}
        reasoned = out / "reasoned.ttl"
        unsatisfiable = sorted(set(re.findall(r"unsatisfiable:\s*<?([^\s>]+)>?", log)))
        if unsatisfiable and (done.returncode != 0 or not reasoned.is_file()):
            return {**result, "consistent": True, "unsatisfiable": unsatisfiable}
        if done.returncode != 0 or not reasoned.is_file():
            # HermiT refuses a file that is outside OWL 2 DL (a disjoint pair on a property that is transitive or
            # chained, a chain that feeds itself): that is its answer, in its own words.
            # The profile check above has already passed, so this is no refusal of a file outside OWL 2 DL: ROBOT did not get as far as an
            # answer (its container could not start, it ran out of memory, HermiT threw). Said as HermiT not reached, never as its answer
            # (until 2026-12-24 it was reported as a refusal, and the validator showed a green seal over a world HermiT had said nothing about).
            lines = [line.strip() for line in log.splitlines() if line.strip() and not line.startswith("Use the -")]
            return {"ran": False, "refused": False, "reason": "HermiT did not reason over the file: " + " ".join(lines[-3:])[:600]}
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


def _reads(said: dict) -> tuple:
    """(the classes, the properties) a definition row reads."""
    import reasoning
    classes = (reasoning._list(said.get("IntersectionOf")) + reasoning._list(said.get(reasoning.COMPLEMENT)) + reasoning._list(said.get(reasoning.UNION))
               + [said.get(c) for c in ("SomeValuesFrom", "OnClass", reasoning.ONLY) if said.get(c)])
    return classes, [said["OnProperty"]] if said.get("OnProperty") else []


def _hermit_file(rulebook: dict, what: str, definitions: bool, forbidding_off: bool = False) -> tuple:
    """(the Turtle HermiT is handed, the ontology its answer is read in, what the file says of the definitions).

    The file holds the axioms of the rules that are switched on (``to_owl``, switched). With ``definitions`` it also holds
    the classes the rulebook defines as rows (ClassDefinitions) wherever OWL 2 DL can state them, the rulebook's closures
    (``Things.ClosedProperties``) and the individuals declared distinct: the tool's own writing of them (``to_owl``,
    definitions), as the file an ontologist opens has them. A definition is no rule with a switch, and reads only facts
    and memberships, which the switched rules conclude on both sides alike. Left out of this file, each with why:

    * what the tool cannot state in OWL (``defined_by_rows``: a count over the facts in hand, a comparison of two values, a
      closed-world complement, a value a formula works out, and whatever reads one of those);
    * a definition that reads a property or a class switched out of the ontology (``Properties.IsOutOfOntology``,
      ``Things.IsOutOfOntology``), and whatever reads such a definition: the file has no such term to name;
    * with ``forbidding_off`` (the asking without the axioms that only forbid), a definition that says what a member is
      NOT (a complement) and whatever reads one: only those axioms can prove that a thing is not of a class.

    A closure of a property switched out of the ontology is not written either: the file has no such property.

    The third value is ``{"asked": bool, "written": [class, ...], "leftOut": {class: why}, "defined": [every defined class],
    "closures": how many individual-and-property closures the file states}``.
    """
    import reasoning
    every = [r.get("ClassDefinitionId") for r in (rulebook.get(reasoning.DEFINITIONS) or {}).get("data", [])]
    if not definitions:
        return (ontology_owl.to_owl(rulebook, switched=True), ontology_owl._Ontology(rulebook, what),
                {"asked": False, "written": [], "leftOut": {}, "defined": sorted(every), "closures": 0})
    properties = {p["PropertyId"]: p for p in rulebook["Properties"]["data"]}
    out = {p for p, row in properties.items() if row.get("IsOutOfOntology") is True}
    gone = {t["ThingId"] for t in rulebook["Things"]["data"] if t.get("Kind") == "class" and t.get("IsOutOfOntology") is True}
    said_of = {said["Class"]: said for said in reasoning.given_by(rulebook)[0]}
    left = {}
    while True:         # (a definition that reads one left out goes with it, and so on)
        more = {}
        for name, said in said_of.items():
            if name in left:
                continue
            classes, props = _reads(said)
            switched_out = [p for p in props if p in out] + [c for c in classes if c in gone]
            if switched_out:
                more[name] = f"it reads {switched_out[0]}, which is switched out of the ontology"
            elif forbidding_off and reasoning._list(said.get(reasoning.COMPLEMENT)):
                more[name] = ("it says what a member is not, which only the axioms that forbid can prove, and this asking leaves them out")
            elif [c for c in classes if c in left]:
                more[name] = f"it reads {[c for c in classes if c in left][0]}, which is left out"
        if not more:
            break
        left.update(more)
    kept = rulebook
    if left:
        table = rulebook[reasoning.DEFINITIONS]
        kept = {**kept, reasoning.DEFINITIONS: {**table, "data": [r for r in table["data"] if r.get("ClassDefinitionId") not in left]}}
    closures, trimmed, things = 0, False, []
    for t in rulebook["Things"]["data"]:
        said = reasoning._list(t.get(reasoning.CLOSED))
        keep = [p for p in said if p not in out]
        closures += len(keep)
        if len(keep) != len(said):
            trimmed, t = True, {**t, reasoning.CLOSED: ", ".join(keep) or None}
        things.append(t)
    if trimmed:
        kept = {**kept, "Things": {**kept["Things"], "data": things}}
    doc, extra, reasons = ontology_owl.defined_by_rows(ontology_owl.without_properties_out(kept))
    written = sorted(spec["class"] for kind, spec, _ in extra if kind == "#defined")
    for line in reasons:            # (each of the tool's reasons begins with the class it is about, as the tool writes it)
        name, why = line.split(":", 1)
        if name not in said_of:
            raise of.OntologyFormError(f"{what}: the tool left out {name!r}, which the rulebook does not define: {line}")
        left[name] = why.strip()
    # (the ontology the answer is read in has a class for each definition, as the file has: a defined class that is no row of Things is named too)
    onto = ontology_owl._Ontology({**rulebook, "Things": {**rulebook["Things"], "data": rulebook["Things"]["data"] + [
        t for t in doc["Things"]["data"] if t["ThingId"] in set(written) - {r["ThingId"] for r in rulebook["Things"]["data"]}]}}, what)
    # (why, in the world's words: a term the reason names by its id is said by its label, in quotes, as _in_words says a term the profile report names)
    names = {**{t["ThingId"]: t.get("Label") or t["ThingId"] for t in rulebook["Things"]["data"]},
             **{c: said.get("Label") or c for c, said in said_of.items()}, **{p: row.get("Label") or p for p, row in properties.items()}}
    in_words = lambda text: re.sub(r"\b[A-Za-z][A-Za-z0-9_]*\b", lambda m: f"“{names[m.group(0)]}”"   # noqa: E731
                                   if m.group(0) in names and any(c.isupper() for c in m.group(0)) else m.group(0), text)
    return (ontology_owl.to_owl(kept, switched=True, definitions=True), onto,
            {"asked": True, "written": written, "leftOut": {k: in_words(left[k]) for k in sorted(left)}, "defined": sorted(every), "closures": closures})


def compare(rulebook: dict, what: str = "the rulebook", definitions: bool = False) -> dict:
    """The rulebook's own conclusions beside HermiT's, for the rules that are switched on.

    ``rulebook`` carries its computed values (``Statements.IsInEffect``, ``Holds`` and ``PendingUnit``;
    ``Graphs.IsConsistent`` and ``IsComplete``): a built rulebook file, or live rows with an engine's values.
    Nothing is computed here but the comparison of two sets of facts.

    With ``definitions`` the file also states the classes the rulebook defines wherever OWL 2 DL can, and its closures
    (``_hermit_file``), and the memberships ``Holds`` gives of those classes are held fact for fact like any other: the
    rows handed over must then carry them. A membership the rows hold of a defined class the file does not state (left
    out, or every definition when ``definitions`` is off) is no fact HermiT can be held to: unless it was stated, it is
    not listed as one HermiT lacks. A membership HermiT holds and the rows do not is a difference whatever the class.
    ``definitions`` in the answer says which were written and why each other one was not.
    """
    statements = rulebook["Statements"]["data"]
    graphs = rulebook["Graphs"]["data"]
    for name, rows, fields in (("Statements", statements, ("Holds", "PendingUnit")), ("Graphs", graphs, ("IsConsistent", "IsComplete"))):
        for field in fields:
            if any(field not in row for row in rows):
                raise of.OntologyFormError(f"{what}: {name} rows carry no {field} value: build the rulebook first, or hand over an engine's values")
    turtle, onto, defs = _hermit_file(rulebook, what, definitions)
    said = reason(turtle)
    here_consistent = all(g["IsConsistent"] is True for g in graphs)
    here_complete = all(g["IsComplete"] is True for g in graphs)
    result = {"ran": said["ran"], "reasoner": said.get("reasoner"), "here": {"consistent": here_consistent, "complete": here_complete},
              "definitions": {k: defs[k] for k in ("asked", "written", "leftOut")}, "closures": defs["closures"]}
    if not said["ran"]:
        return {**result, "reason": said["reason"]}

    # The rulebook's facts that link two things, or say what a thing is: the ones a rule can conclude.
    kind = {p["PropertyId"]: p["PropertyKind"] for p in onto.properties}
    words = {}
    holds, pending, unheld = set(), set(), set()
    not_in_file = set(defs["defined"]) - set(defs["written"])
    for s in statements:
        if kind.get(s["Property"]) not in ("object", "type") or of._blank(s.get("ObjectThing")):
            continue
        fact = (s["Subject"], s["Property"], s["ObjectThing"])
        words[fact] = s.get("Name") or " ".join(fact)
        if s["Holds"] is True:
            holds.add(fact)
            # (a membership of a defined class the file does not state, and nobody stated: HermiT cannot be held to it)
            if s["Property"] == onto.type_pid and s["ObjectThing"] in not_in_file and s.get("IsStated") is not True:
                unheld.add(fact)
        if s["PendingUnit"] == 1:
            pending.add(fact)
    result["consistent"] = said["consistent"]
    result["here"]["facts"] = len(holds)
    if not said["consistent"]:
        # Everything follows from a contradiction, so there is nothing to hold fact against fact.
        return {**result, "agree": here_consistent is False, "exact": here_consistent is False, "facts": None, "onlyHere": [],
                "onlyReasoner": [], "pending": [], "selfLinks": []}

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
    only_here = holds - theirs - unheld
    reached_later = sorted(only_reasoner & pending)
    # Every other fact only HermiT holds is a difference, self links or none: a fact that may follow from a self link is
    # told from one that does not only by stating the links and asking again (settle). Until 2026-12-25 any self link
    # filed every such fact as "may follow from a self link", and the two were said to agree over a real difference.
    differences = sorted(only_reasoner - pending)
    say = lambda fact: words.get(fact) or " ".join(fact)
    return {
        **result,
        "facts": len(theirs),
        # Agreement: nothing the rulebook holds is missing from HermiT's answer, and what HermiT adds is a self link
        # (never concluded here, by her reasoner's rule) or a fact the rulebook itself says is pending. `exact` is the
        # plain case: the same facts, and no self link in play.
        "agree": here_consistent and not only_here and not differences,
        "exact": here_consistent and not only_here and not only_reasoner and not self_links,
        "onlyHere": [say(f) for f in sorted(only_here)],
        # (the memberships held here of a defined class the file does not state: not held to HermiT, and listed, never dropped in silence)
        "notInFile": [say(f) for f in sorted(unheld - theirs)],
        "onlyReasoner": [say(f) for f in differences],
        "pending": [say(f) for f in reached_later],
        "selfLinks": [list(f) for f in self_links],
        "outsideVocabularyFacts": outside,
    }


# How many times HermiT's self links are stated and HermiT asked again before the answer is that it never settled. Each
# restatement adds only links HermiT concluded and the rows did not hold (a self link of a broader property, of an inverse),
# so it ends; the bound is for a caller whose restatement does not take.
SETTLE_LIMIT = 12
# The start of each line `settle` on the command line writes for its caller (a restatement asked for, the result).
SETTLE_MARK = "@@owl-settle "


def settle(rulebook: dict, restate, what: str = "the rulebook", definitions: bool = False) -> dict:
    """``compare``, and when HermiT concludes self links, the comparison after they are stated: the one implementation.

    ``restate(links)`` is the caller's: handed every self link to state so far (``[[subject, property, object], ...]``),
    it returns rows like ``rulebook`` with those links stated (in effect) and with the values the same engine computes
    for them, from a scratch copy (nothing it does may touch the rows it was handed). HermiT is asked again about those
    rows and the two compared; again while HermiT concludes a self link the rows do not hold. So a fact HermiT drew from
    a self link holds here too once the link is stated, or it is a difference: nothing is filed as "may follow".

    The answer is ``compare``'s, of the last asking, with:

    * ``selfLinks``: the self links HermiT concluded at the first asking (as ``compare`` says them);
    * ``statedSelfLinks``: every self link stated before the last asking (empty when HermiT was asked once);
    * ``followedOnceStated``: the facts only HermiT held at the first asking that hold here once the links are stated;
    * ``askings``: how many times HermiT was asked;
    * ``firstAsking``: ``facts`` and ``here`` of the first asking (the rows as handed over, before anything was stated);
    * ``agree``/``exact``: of the last asking. ``exact`` is true when the facts are the same, with the self links stated
      if any were (``statedSelfLinks`` says so).

    A restatement or a later asking that fails, or a self link HermiT still holds alone after it was stated, is never
    agreement: ``ran`` is False with the ``reason`` for the first two, and the third is a difference.
    """
    first = compare(rulebook, what, definitions)
    plain = {**first, "statedSelfLinks": [], "followedOnceStated": [], "askings": 1, "firstAsking": {"facts": first.get("facts"), "here": first["here"]}}
    if not first["ran"] or not first["consistent"] or not first["selfLinks"]:
        return plain
    said_first = lambda links: "; ".join(" ".join(f) for f in links)
    stated, last, askings = [], first, 1
    while last["selfLinks"]:
        again = [f for f in last["selfLinks"] if f not in stated]
        if not again:
            # Stated in the rows and still not held there: the engine does not hold a fact somebody stated. A difference.
            still = [" ".join(f) for f in last["selfLinks"]]
            last = {**last, "agree": False, "exact": False, "onlyReasoner": sorted(last["onlyReasoner"] + still)}
            break
        if askings > SETTLE_LIMIT:
            return {**plain, "ran": False, "agree": False, "exact": False, "askings": askings, "statedSelfLinks": stated,
                    "reason": f"HermiT concluded more links from a thing to itself each time those it had concluded were stated, "
                              f"{askings} askings in all ({said_first(stated)})"}
        stated = stated + again
        try:
            rows = restate([list(f) for f in stated])
        except Exception as e:     # the restatement is the caller's engine: what it says is the answer's reason, never agreement
            return {**plain, "ran": False, "agree": False, "exact": False, "askings": askings, "statedSelfLinks": stated,
                    "reason": f"HermiT concluded {len(stated)} links from a thing to itself ({said_first(stated)}), and the rows with "
                              f"them stated could not be computed: {e}"}
        last = compare(rows, f"{what}, with HermiT's self links stated", definitions)
        askings += 1
        if not last["ran"]:
            return {**plain, "ran": False, "agree": False, "exact": False, "askings": askings, "statedSelfLinks": stated,
                    "reason": f"HermiT concluded {len(stated)} links from a thing to itself ({said_first(stated)}); asked again with "
                              f"them stated, it gave no answer: {last['reason']}"}
        if not last["consistent"]:
            break
    still_only = set(last["onlyReasoner"]) | set(last["pending"])
    return {**last, "selfLinks": first["selfLinks"], "statedSelfLinks": stated, "askings": askings, "firstAsking": plain["firstAsking"],
            "followedOnceStated": [f for f in first["onlyReasoner"] + first["pending"] if f not in still_only]}


# The rules that conclude no fact: their axioms only say what cannot be (two properties, or two classes, that share nothing).
# They are what makes an ontology inconsistent, and a disjoint pair on a property that is transitive or chained is what puts
# a file outside OWL 2 DL. Left out, what remains is the ontology's conclusions, which a reasoner can then be asked about.
FORBIDDING = ("disjoint",)


def _in_words(text: str, onto, rulebook: dict) -> str:
    """A line of the OWL 2 DL profile report with each term of this rulebook said by its label, in quotes, where the report
    prints its IRI (<https://.../ns/towns#canReach> reads "can reach"). An IRI that is no term of the rulebook stays as it is."""
    labels = {("property", p["PropertyId"]): p.get("Label") or p["PropertyId"] for p in onto.properties}
    labels.update({("thing", t["ThingId"]): t.get("Label") or t["ThingId"] for t in rulebook["Things"]["data"]})

    def say(match):
        term = onto.term_of_iri.get(match.group(1))
        return f'"{labels[term]}"' if term in labels else match.group(0)
    return re.sub(r"<([^<>\s]+)>", say, text)


def _read(rulebook: dict, what: str, definitions: bool, forbidding_off: bool = False) -> dict:
    """One asking of HermiT: the rulebook as OWL for the rules that are on (with its definitions and closures, when asked:
    ``_hermit_file``), and its answer in the rulebook's own ids. ``definitions`` says what the file says of them."""
    turtle, onto, defs = _hermit_file(rulebook, what, definitions, forbidding_off)
    said = reason(turtle)
    defs = {k: defs[k] for k in ("asked", "written", "leftOut", "closures")}
    if not said["ran"]:
        return {"ran": False, "refused": said.get("refused") is True, "reason": said["reason"], "definitions": defs,
                "violations": [_in_words(v, onto, rulebook) for v in said.get("violations", [])]}
    result = {"ran": True, "reasoner": said["reasoner"], "consistent": said["consistent"], "definitions": defs}
    if not said["consistent"]:
        return {**result, "facts": None, "outside": 0}        # everything follows from a contradiction: there is no list
    facts, outside = set(), 0
    for s, p, o in said["assertions"]:
        subject = onto.term_of_iri.get(s)
        if p == RDF_TYPE:
            target, prop = onto.term_of_iri.get(o), onto.type_pid
        else:
            found = onto.term_of_iri.get(p)
            target, prop = onto.term_of_iri.get(o), found[1] if found and found[0] == "property" else None
        if not subject or not target or prop is None or subject[0] != "thing" or target[0] != "thing":
            outside += 1          # a fact in another vocabulary's terms: for whoever reads the file
            continue
        facts.add((subject[1], prop, target[1]))
    return {**result, "facts": sorted(map(list, facts)), "outside": outside}


def reading(rulebook: dict, what: str = "the rulebook", definitions: bool = True) -> dict:
    """HermiT's reading of the ontology for the rules that are switched on, and nothing compared.

    ``{"ran", "reasoner", "consistent", "facts": [[subject, property, object], ...], "outside", "aside"}``: every link
    between two things and every class of a thing that HermiT holds, stated or entailed, in the rulebook's own ids (the
    type property for "is a"; a link from a thing to itself among them). ``facts`` is None for an ontology it finds
    inconsistent; ``ran`` is False, with ``reason`` and ``refused``, when it could not be asked or refused the file.

    In those two cases, and when a rule of ``FORBIDDING`` is on, HermiT is asked a second time about the same rows with
    those rules off, and that reading is ``aside`` (with ``rules``, the ones left out): an ontology that contradicts
    itself is consistent without the axioms that forbid, so its conclusions can be held fact against fact, and a file
    outside OWL 2 DL only for a disjoint pair is inside it. ``aside`` is None when there was no second asking.

    With ``definitions`` (the default) the file states the rulebook's definitions wherever OWL 2 DL can, and its closures
    (``_hermit_file``), so HermiT says who is of a defined class: a vegetarian pizza once its toppings are closed. Each
    reading's ``definitions`` names the classes written and why each other one was not; the second asking also leaves out
    a definition that says what a member is not, which only the axioms it sets aside can prove.
    """
    first = _read(rulebook, what, definitions)
    result = {**first, "aside": None}
    if (not first["ran"] and first["refused"]) or (first["ran"] and not first["consistent"]):
        left_out = [r["RuleId"] for r in rulebook["Rules"]["data"] if r["RuleId"] in FORBIDDING and r.get("IsEnabled") is True]
        if left_out:
            rules = {**rulebook["Rules"], "data": [({**r, "IsEnabled": False} if r["RuleId"] in left_out else r) for r in rulebook["Rules"]["data"]]}
            result["aside"] = {"rules": left_out, **_read({**rulebook, "Rules": rules}, what, definitions, forbidding_off=True)}
    return result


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


def ask(rulebook: dict, what: str = "the rulebook", about: str | None = None) -> dict:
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

    ``about`` (a thing's id) asks only the questions that thing is the subject or the object of; with none of those,
    HermiT is not asked at all.
    """
    if not of.is_table(rulebook.get("CompetencyQuestions")):
        raise of.OntologyFormError(f"{what} has no CompetencyQuestions table: there is nothing to ask")
    onto = ontology_owl._Ontology(rulebook, what)
    statements = rulebook["Statements"]["data"]
    if any("Holds" not in s for s in statements):
        raise of.OntologyFormError(f"{what}: Statements rows carry no Holds value: build the rulebook first, or hand over an engine's values")
    rules_on = {r["RuleId"] for r in rulebook["Rules"]["data"] if r.get("IsEnabled") is True}
    known_rules = {r["RuleId"] for r in rulebook["Rules"]["data"]}
    rule_label = {r["RuleId"]: r.get("Label") or r["RuleId"] for r in rulebook["Rules"]["data"]}
    holds = {(s["Subject"], s["Property"], s.get("ObjectThing")): s.get("Holds") is True for s in statements}
    out_of_ontology = {p["PropertyId"]: p.get("Label") or p["PropertyId"] for p in onto.properties if p.get("IsOutOfOntology") is True}
    rows = [r for r in rulebook["CompetencyQuestions"]["data"] if about is None or about in (r.get("Subject"), r.get("Object"))]
    if about is not None and not rows:
        return {"ran": True, "reasoner": None, "rulesOn": sorted(rules_on), "questions": [], "asked": 0, "skipped": 0, "agree": True}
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
    for row in sorted(rows, key=lambda r: (r.get("SortOrder") or 0, r["CompetencyQuestionId"])):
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
            # (needs: what the question waits for, for a page that says it in its own words: the rules by their labels)
            result["questions"].append({**q, "asked": False, "reason": "needs these rules on: " + ", ".join(off),
                                        "needs": {"rules": [rule_label.get(r, r) for r in off]}})
            continue
        # A kind of fact switched out of the ontology is not in the file HermiT reads (to_owl, switched): nothing is
        # known of it there or here, so the question is not one this state of the ontology can be asked.
        if prop in out_of_ontology:
            result["questions"].append({**q, "asked": False, "reason": f"needs {out_of_ontology[prop]} in the ontology: it is switched out",
                                        "needs": {"kind": out_of_ontology[prop]}})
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
    if argv[:1] == ["ask"] and (len(argv) == 2 or (len(argv) == 4 and argv[2] == "--about")):
        about = argv[3] if len(argv) == 4 else None
        print(json.dumps(ask(json.loads(Path(argv[1]).read_text(encoding="utf-8")), Path(argv[1]).name, about), indent=2, ensure_ascii=False))
        return 0
    flags = [a for a in argv[2:] if a.startswith("--")]
    if argv[:1] == ["reading"] and len(argv) >= 2 and set(flags) <= {"--no-definitions"} and len(argv) == 2 + len(flags):
        print(json.dumps(reading(json.loads(Path(argv[1]).read_text(encoding="utf-8")), Path(argv[1]).name, "--no-definitions" not in flags), ensure_ascii=False))
        return 0
    if argv[:1] == ["file"] and len(argv) >= 3 and set(flags) <= {"--no-definitions"} and len(argv) == 3 + len(flags):
        turtle = _hermit_file(json.loads(Path(argv[1]).read_text(encoding="utf-8")), Path(argv[1]).name, "--no-definitions" not in flags)[0]
        Path(argv[2]).write_text(turtle, encoding="utf-8")
        return 0
    definitions = "--definitions" in flags
    if argv[:1] in (["compare"], ["settle"]) and flags == ["--definitions"] and len(argv) == 3:
        argv = argv[:2]
    if len(argv) == 2 and argv[0] == "reason":
        print(json.dumps(reason(Path(argv[1]).read_text(encoding="utf-8")), indent=2))
        return 0
    if len(argv) == 2 and argv[0] == "compare":
        print(json.dumps(compare(json.loads(Path(argv[1]).read_text(encoding="utf-8")), Path(argv[1]).name, definitions), indent=2, ensure_ascii=False))
        return 0
    if len(argv) == 2 and argv[0] == "settle":
        # The caller computes each restatement (it holds the engine): asked on stdout, answered on stdin, one line each. Lines
        # of ours carry SETTLE_MARK, so whatever else is printed meanwhile (the ROBOT runner's progress) is no message.
        def restate(links):
            print(SETTLE_MARK + json.dumps({"restate": links}, ensure_ascii=False), flush=True)
            line = sys.stdin.readline()
            if not line.strip():
                raise RuntimeError("the caller gave no rows for the restatement")
            answer = json.loads(line)
            if isinstance(answer, dict) and "error" in answer:
                raise RuntimeError(answer["error"])
            return json.loads(Path(answer["rows"]).read_text(encoding="utf-8"))
        result = settle(json.loads(Path(argv[1]).read_text(encoding="utf-8")), restate, Path(argv[1]).name, definitions)
        print(SETTLE_MARK + json.dumps({"result": result}, ensure_ascii=False), flush=True)
        return 0
    raise SystemExit(re.split(r"\nUsage:\n", __doc__)[1])


if __name__ == "__main__":
    try:
        raise SystemExit(main(sys.argv[1:]))
    except of.OntologyFormError as e:
        raise SystemExit(str(e))
