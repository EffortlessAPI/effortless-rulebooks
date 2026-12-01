#!/usr/bin/env python3
"""Schema-level reasoning with no instance data, restricted profile (EL), against HermiT.

    python3 schema-el/run.py            build the rulebook, compile it, ask HermiT, compare
    python3 schema-el/run.py --rounds 9

The class axioms in axioms.json become rows of a rulebook. The reasoning is formulas:
lookups, COUNTIFS and AND/OR. This script writes the candidate rows, a cross product of
classes, axioms and rounds, and wires each row to the rows it reads. It decides nothing:
whether a subsumption holds is computed by compile-rulebook.

The question asked of both sides, for every ordered pair of named classes: is C a subclass
of D in every model of the axioms?
"""

from __future__ import annotations

import argparse
import datetime
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "lib"))
import erb  # noqa: E402

NOTHING = "Nothing"
END = "end"  # the Next of a last-round row: it matches no row


def build(axioms, rounds):
    classes = axioms["classes"]
    concepts = classes + [NOTHING]
    properties = axioms["properties"]
    last = rounds

    def sub_id(n, subject, candidate):
        return f"r{n}|{subject}|{candidate}"

    def link_id(n, subject, prop, filler):
        return f"r{n}|{subject}|{prop}|{filler}"

    held = "{{Holds}}"
    tables = {}

    tables["Rounds"] = erb.table(
        "One row per round of applying the axioms. A round reads only the round before it.",
        [
            erb.raw("RoundId"),
            erb.calc("Name", "string", '=CONCAT("Round ", {{Number}})', nullable=False),
            erb.raw("Number", "integer"),
            erb.raw("Next", description="The round that reads this one; 'end' on the last round."),
            erb.agg("CountOfSubsumptions", "=COUNTIFS(Subsumptions!{{Round}}, Rounds!{{RoundId}}, Subsumptions!{{Holds}}, TRUE())",
                    "Subsumptions known by this round."),
            erb.agg("CountOfLinks", "=COUNTIFS(Links!{{Round}}, Rounds!{{RoundId}}, Links!{{Holds}}, TRUE())",
                    "Links known by this round."),
            erb.calc("CountOfFacts", "integer", "={{CountOfSubsumptions}} + {{CountOfLinks}}"),
            erb.agg("PreviousCountOfFacts", "=SUMIFS(Rounds!{{CountOfFacts}}, Rounds!{{Next}}, Rounds!{{RoundId}})",
                    "What the round before this one knew. 0 for round 0."),
            erb.calc("IsFixedPoint", "boolean", "=AND({{Number}} > 0, {{CountOfFacts}} = {{PreviousCountOfFacts}})",
                     "Nothing new was concluded in this round, so no later round can conclude anything."),
        ],
        [{"RoundId": f"r{n}", "Number": n, "Next": f"r{n + 1}" if n < rounds else END} for n in range(rounds + 1)],
    )

    tables["Classes"] = erb.table(
        "The named classes, and Nothing (the class that can have no member).",
        [
            erb.raw("ClassId"),
            erb.calc("Name", "string", "={{ClassId}}", nullable=False),
            erb.raw("IsNothing", "boolean"),
        ],
        [{"ClassId": c, "IsNothing": c == NOTHING} for c in concepts],
    )

    tables["Properties"] = erb.table(
        "The object properties.",
        [erb.raw("PropertyId"), erb.calc("Name", "string", "={{PropertyId}}", nullable=False)],
        [{"PropertyId": p} for p in properties],
    )

    sub_axioms = [{"SubClassAxiomId": f"{a} SubClassOf {b}", "SubClass": a, "SuperClass": b} for a, b in axioms["subClassOf"]]
    tables["SubClassAxioms"] = erb.table(
        "Axioms of the form: A is a subclass of B.",
        [erb.raw("SubClassAxiomId"), erb.calc("Name", "string", "={{SubClassAxiomId}}", nullable=False),
         erb.rel("SubClass", "Classes"), erb.rel("SuperClass", "Classes")],
        sub_axioms,
    )

    conj_axioms = [{"ConjunctionAxiomId": f"{a} and {b} SubClassOf {c}", "LeftA": a, "LeftB": b, "SuperClass": c}
                   for a, b, c in axioms["conjunctions"]]
    tables["ConjunctionAxioms"] = erb.table(
        "Axioms of the form: anything that is both A and B is a C. With C = Nothing, A and B are disjoint.",
        [erb.raw("ConjunctionAxiomId"), erb.calc("Name", "string", "={{ConjunctionAxiomId}}", nullable=False),
         erb.rel("LeftA", "Classes"), erb.rel("LeftB", "Classes"), erb.rel("SuperClass", "Classes")],
        conj_axioms,
    )

    right_axioms = [{"SomeOnRightAxiomId": f"{a} SubClassOf {p} some {b}", "SubClass": a, "Property": p, "Filler": b}
                    for a, p, b in axioms["someOnRight"]]
    tables["SomeOnRightAxioms"] = erb.table(
        "Axioms of the form: every A has some P-link to a B.",
        [erb.raw("SomeOnRightAxiomId"), erb.calc("Name", "string", "={{SomeOnRightAxiomId}}", nullable=False),
         erb.rel("SubClass", "Classes"), erb.rel("Property", "Properties"), erb.rel("Filler", "Classes")],
        right_axioms,
    )

    left_axioms = [{"SomeOnLeftAxiomId": f"{p} some {b} SubClassOf {a}", "Property": p, "Filler": b, "SuperClass": a}
                   for p, b, a in axioms["someOnLeft"]]
    tables["SomeOnLeftAxioms"] = erb.table(
        "Axioms of the form: anything with a P-link to a B is an A.",
        [erb.raw("SomeOnLeftAxiomId"), erb.calc("Name", "string", "={{SomeOnLeftAxiomId}}", nullable=False),
         erb.rel("Property", "Properties"), erb.rel("Filler", "Classes"), erb.rel("SuperClass", "Classes")],
        left_axioms,
    )

    # ---- what is known in each round

    tables["Subsumptions"] = erb.table(
        "Candidate rows: in a round, is every member of Subject also a member of Candidate?",
        [
            erb.raw("SubsumptionId"),
            erb.calc("Name", "string", "={{SubsumptionId}}", nullable=False),
            erb.rel("Round", "Rounds"), erb.rel("Subject", "Classes"), erb.rel("Candidate", "Classes"),
            erb.raw("Next", description="The same question one round later; 'end' on the last round."),
            erb.calc("IsSame", "boolean", "={{Subject}} = {{Candidate}}", "Every class is subsumed by itself."),
            erb.agg("CountOfPreviousHolding", "=COUNTIFS(Subsumptions!{{Next}}, Subsumptions!{{SubsumptionId}}, Subsumptions!{{Holds}}, TRUE())",
                    "1 when the round before already knew this. What is known stays known."),
            erb.agg("CountOfSubClassFirings", "=COUNTIFS(SubClassApplications!{{Conclusion}}, Subsumptions!{{SubsumptionId}}, SubClassApplications!{{Fires}}, TRUE())"),
            erb.agg("CountOfConjunctionFirings", "=COUNTIFS(ConjunctionApplications!{{Conclusion}}, Subsumptions!{{SubsumptionId}}, ConjunctionApplications!{{Fires}}, TRUE())"),
            erb.agg("CountOfSomeOnLeftFirings", "=COUNTIFS(SomeOnLeftApplications!{{Conclusion}}, Subsumptions!{{SubsumptionId}}, SomeOnLeftApplications!{{Fires}}, TRUE())"),
            erb.agg("CountOfNothingFirings", "=COUNTIFS(NothingApplications!{{Conclusion}}, Subsumptions!{{SubsumptionId}}, NothingApplications!{{Fires}}, TRUE())",
                    "Links from Subject to a class that can have no member: then Subject can have none either."),
            erb.calc("Holds", "boolean",
                     "=OR({{IsSame}}, {{CountOfPreviousHolding}} > 0, {{CountOfSubClassFirings}} > 0, {{CountOfConjunctionFirings}} > 0, "
                     "{{CountOfSomeOnLeftFirings}} > 0, {{CountOfNothingFirings}} > 0)"),
        ],
        [{"SubsumptionId": sub_id(n, c, b), "Round": f"r{n}", "Subject": c, "Candidate": b,
          "Next": sub_id(n + 1, c, b) if n < rounds else END}
         for n in range(rounds + 1) for c in classes for b in concepts],
    )

    tables["Links"] = erb.table(
        "Candidate rows: in a round, must every member of Subject have a Property-link to some member of Filler?",
        [
            erb.raw("LinkId"),
            erb.calc("Name", "string", "={{LinkId}}", nullable=False),
            erb.rel("Round", "Rounds"), erb.rel("Subject", "Classes"), erb.rel("Property", "Properties"), erb.rel("Filler", "Classes"),
            erb.raw("Next", description="The same question one round later; 'end' on the last round."),
            erb.agg("CountOfPreviousHolding", "=COUNTIFS(Links!{{Next}}, Links!{{LinkId}}, Links!{{Holds}}, TRUE())"),
            erb.agg("CountOfFirings", "=COUNTIFS(SomeOnRightApplications!{{Conclusion}}, Links!{{LinkId}}, SomeOnRightApplications!{{Fires}}, TRUE())"),
            erb.calc("Holds", "boolean", "=OR({{CountOfPreviousHolding}} > 0, {{CountOfFirings}} > 0)"),
        ],
        [{"LinkId": link_id(n, c, p, d), "Round": f"r{n}", "Subject": c, "Property": p, "Filler": d,
          "Next": link_id(n + 1, c, p, d) if n < rounds else END}
         for n in range(rounds + 1) for c in classes for p in properties for d in classes],
    )

    # ---- one row per way an axiom could apply in a round

    applying = range(1, rounds + 1)

    tables["SubClassApplications"] = erb.table(
        "Candidate rows: a subclass axiom applied to a subject in a round.",
        [
            erb.raw("SubClassApplicationId"),
            erb.calc("Name", "string", "={{SubClassApplicationId}}", nullable=False),
            erb.rel("Round", "Rounds"), erb.rel("Subject", "Classes"), erb.rel("Axiom", "SubClassAxioms"),
            erb.rel("Premise", "Subsumptions"), erb.rel("Conclusion", "Subsumptions"),
            erb.lookup("Fires", "boolean", "Premise", "Subsumptions", "SubsumptionId", "Holds"),
        ],
        [{"SubClassApplicationId": f"r{n}|{c}|{a['SubClassAxiomId']}", "Round": f"r{n}", "Subject": c, "Axiom": a["SubClassAxiomId"],
          "Premise": sub_id(n - 1, c, a["SubClass"]), "Conclusion": sub_id(n, c, a["SuperClass"])}
         for n in applying for c in classes for a in sub_axioms],
    )

    tables["ConjunctionApplications"] = erb.table(
        "Candidate rows: a conjunction axiom applied to a subject in a round.",
        [
            erb.raw("ConjunctionApplicationId"),
            erb.calc("Name", "string", "={{ConjunctionApplicationId}}", nullable=False),
            erb.rel("Round", "Rounds"), erb.rel("Subject", "Classes"), erb.rel("Axiom", "ConjunctionAxioms"),
            erb.rel("PremiseA", "Subsumptions"), erb.rel("PremiseB", "Subsumptions"), erb.rel("Conclusion", "Subsumptions"),
            erb.lookup("PremiseAHolds", "boolean", "PremiseA", "Subsumptions", "SubsumptionId", "Holds"),
            erb.lookup("PremiseBHolds", "boolean", "PremiseB", "Subsumptions", "SubsumptionId", "Holds"),
            erb.calc("Fires", "boolean", "=AND({{PremiseAHolds}}, {{PremiseBHolds}})"),
        ],
        [{"ConjunctionApplicationId": f"r{n}|{c}|{a['ConjunctionAxiomId']}", "Round": f"r{n}", "Subject": c, "Axiom": a["ConjunctionAxiomId"],
          "PremiseA": sub_id(n - 1, c, a["LeftA"]), "PremiseB": sub_id(n - 1, c, a["LeftB"]),
          "Conclusion": sub_id(n, c, a["SuperClass"])}
         for n in applying for c in classes for a in conj_axioms],
    )

    tables["SomeOnRightApplications"] = erb.table(
        "Candidate rows: an 'every A has some P-link to a B' axiom applied to a subject in a round.",
        [
            erb.raw("SomeOnRightApplicationId"),
            erb.calc("Name", "string", "={{SomeOnRightApplicationId}}", nullable=False),
            erb.rel("Round", "Rounds"), erb.rel("Subject", "Classes"), erb.rel("Axiom", "SomeOnRightAxioms"),
            erb.rel("Premise", "Subsumptions"), erb.rel("Conclusion", "Links"),
            erb.lookup("Fires", "boolean", "Premise", "Subsumptions", "SubsumptionId", "Holds"),
        ],
        [{"SomeOnRightApplicationId": f"r{n}|{c}|{a['SomeOnRightAxiomId']}", "Round": f"r{n}", "Subject": c, "Axiom": a["SomeOnRightAxiomId"],
          "Premise": sub_id(n - 1, c, a["SubClass"]), "Conclusion": link_id(n, c, a["Property"], a["Filler"])}
         for n in applying for c in classes for a in right_axioms],
    )

    tables["SomeOnLeftApplications"] = erb.table(
        "Candidate rows: an 'anything with a P-link to a B is an A' axiom applied to a subject and a linked class in a round.",
        [
            erb.raw("SomeOnLeftApplicationId"),
            erb.calc("Name", "string", "={{SomeOnLeftApplicationId}}", nullable=False),
            erb.rel("Round", "Rounds"), erb.rel("Subject", "Classes"), erb.rel("Linked", "Classes"), erb.rel("Axiom", "SomeOnLeftAxioms"),
            erb.rel("LinkPremise", "Links"), erb.rel("FillerPremise", "Subsumptions"), erb.rel("Conclusion", "Subsumptions"),
            erb.lookup("LinkHolds", "boolean", "LinkPremise", "Links", "LinkId", "Holds"),
            erb.lookup("FillerHolds", "boolean", "FillerPremise", "Subsumptions", "SubsumptionId", "Holds"),
            erb.calc("Fires", "boolean", "=AND({{LinkHolds}}, {{FillerHolds}})"),
        ],
        [{"SomeOnLeftApplicationId": f"r{n}|{c}|{d}|{a['SomeOnLeftAxiomId']}", "Round": f"r{n}", "Subject": c, "Linked": d,
          "Axiom": a["SomeOnLeftAxiomId"],
          "LinkPremise": link_id(n - 1, c, a["Property"], d), "FillerPremise": sub_id(n - 1, d, a["Filler"]),
          "Conclusion": sub_id(n, c, a["SuperClass"])}
         for n in applying for c in classes for d in classes for a in left_axioms],
    )

    tables["NothingApplications"] = erb.table(
        "Candidate rows: if every Subject has a link to some Linked, and Linked can have no member, neither can Subject.",
        [
            erb.raw("NothingApplicationId"),
            erb.calc("Name", "string", "={{NothingApplicationId}}", nullable=False),
            erb.rel("Round", "Rounds"), erb.rel("Subject", "Classes"), erb.rel("Property", "Properties"), erb.rel("Linked", "Classes"),
            erb.rel("LinkPremise", "Links"), erb.rel("FillerPremise", "Subsumptions"), erb.rel("Conclusion", "Subsumptions"),
            erb.lookup("LinkHolds", "boolean", "LinkPremise", "Links", "LinkId", "Holds"),
            erb.lookup("FillerHolds", "boolean", "FillerPremise", "Subsumptions", "SubsumptionId", "Holds"),
            erb.calc("Fires", "boolean", "=AND({{LinkHolds}}, {{FillerHolds}})"),
        ],
        [{"NothingApplicationId": f"r{n}|{c}|{p}|{d}", "Round": f"r{n}", "Subject": c, "Property": p, "Linked": d,
          "LinkPremise": link_id(n - 1, c, p, d), "FillerPremise": sub_id(n - 1, d, NOTHING),
          "Conclusion": sub_id(n, c, NOTHING)}
         for n in applying for c in classes for p in properties for d in classes],
    )

    # ---- the questions

    tables["Satisfiability"] = erb.table(
        "One row per named class: can it ever have a member?",
        [
            erb.raw("SatisfiabilityId"),
            erb.calc("Name", "string", "={{SatisfiabilityId}}", nullable=False),
            erb.rel("Class", "Classes"), erb.rel("FinalNothing", "Subsumptions"),
            erb.lookup("IsUnsatisfiable", "boolean", "FinalNothing", "Subsumptions", "SubsumptionId", "Holds",
                       "The class can never have a member."),
        ],
        [{"SatisfiabilityId": c, "Class": c, "FinalNothing": sub_id(last, c, NOTHING)} for c in classes],
    )

    tables["Questions"] = erb.table(
        "One row per ordered pair of named classes: is SubClass a subclass of SuperClass in every model?",
        [
            erb.raw("QuestionId"),
            erb.calc("Name", "string", '=CONCAT({{SubClass}}, " SubClassOf ", {{SuperClass}})', nullable=False),
            erb.rel("SubClass", "Classes"), erb.rel("SuperClass", "Classes"),
            erb.rel("Final", "Subsumptions"), erb.rel("FinalNothing", "Subsumptions"),
            erb.lookup("IsDerived", "boolean", "Final", "Subsumptions", "SubsumptionId", "Holds"),
            erb.lookup("SubClassIsUnsatisfiable", "boolean", "FinalNothing", "Subsumptions", "SubsumptionId", "Holds"),
            erb.calc("IsEntailed", "boolean", "=OR({{IsDerived}}, {{SubClassIsUnsatisfiable}})",
                     "A class that can have no member is a subclass of every class."),
        ],
        [{"QuestionId": f"{c}|{d}", "SubClass": c, "SuperClass": d,
          "Final": sub_id(last, c, d), "FinalNothing": sub_id(last, c, NOTHING)}
         for c in classes for d in classes],
    )

    return erb.rulebook(
        "Schema reasoning, restricted profile",
        "Class axioms held as rows and reasoned over by formulas, with no instance data. "
        "Subclass, conjunction, disjointness and 'some' restrictions.",
        tables,
        [("title", "Schema-level reasoning, restricted profile (EL)"),
         ("generated_by", "session-tests/schema-el/run.py from axioms.json"),
         ("rounds", str(rounds))],
    )


def write_owl(axioms, path: Path, probes):
    def cls(name):
        return "owl:Nothing" if name == NOTHING else f":{name}"

    lines = [
        "Prefix(:=<http://example.org/session-tests/schema-el#>)",
        "Prefix(owl:=<http://www.w3.org/2002/07/owl#>)",
        "Ontology(<http://example.org/session-tests/schema-el>",
    ]
    lines += [f"Declaration(Class(:{c}))" for c in axioms["classes"]]
    lines += [f"Declaration(ObjectProperty(:{p}))" for p in axioms["properties"]]
    lines += [f"SubClassOf({cls(a)} {cls(b)})" for a, b in axioms["subClassOf"]]
    lines += [f"SubClassOf(ObjectIntersectionOf({cls(a)} {cls(b)}) {cls(c)})" for a, b, c in axioms["conjunctions"]]
    lines += [f"SubClassOf({cls(a)} ObjectSomeValuesFrom(:{p} {cls(b)}))" for a, p, b in axioms["someOnRight"]]
    lines += [f"SubClassOf(ObjectSomeValuesFrom(:{p} {cls(b)}) {cls(a)})" for p, b, a in axioms["someOnLeft"]]
    if probes:
        # C is a subclass of D exactly when "C and not D" can have no member.
        for c in axioms["classes"]:
            for d in axioms["classes"]:
                lines.append(f"Declaration(Class(:probe__{c}__{d}))")
                lines.append(f"EquivalentClasses(:probe__{c}__{d} ObjectIntersectionOf(:{c} ObjectComplementOf(:{d})))")
    lines.append(")")
    path.write_text("\n".join(lines) + "\n", encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    parser.add_argument("--rounds", type=int, default=7)
    args = parser.parse_args()

    axioms = json.loads((HERE / "axioms.json").read_text(encoding="utf-8"))
    classes = axioms["classes"]

    doc = build(axioms, args.rounds)
    source = HERE / "schema-el-rulebook.json"
    erb.write_rulebook(doc, source)
    rows, cells = erb.count_cells(doc)
    print(f"rulebook: {rows} rows, {cells} formula cells, {args.rounds} rounds")

    compiled = erb.compile_rulebook(source, HERE / "schema-el-rulebook.compiled.json")
    typescript = erb.typescript_check(source, compiled)
    rounds = erb.rows_by_key(compiled, "Rounds", "RoundId")
    final = rounds[f"r{args.rounds}"]
    if final["IsFixedPoint"] is not True:
        raise SystemExit(f"Round {args.rounds} still concluded something new; run with more --rounds.")
    first_fixed = min(r["Number"] for r in rounds.values() if r["IsFixedPoint"] is True)

    book = {q["QuestionId"]: q["IsEntailed"] is True for q in compiled["Questions"]["data"]}
    book_unsat = sorted(c["Class"] for c in compiled["Satisfiability"]["data"] if c["IsUnsatisfiable"] is True)

    write_owl(axioms, HERE / "ontology.ofn", probes=False)
    write_owl(axioms, HERE / "ontology-with-probes.ofn", probes=True)
    hermit_unsat = sorted(erb.hermit_unsatisfiable(HERE / "ontology.ofn"))
    probe_unsat = erb.hermit_unsatisfiable(HERE / "ontology-with-probes.ofn")
    reasoner = {f"{c}|{d}": f"probe__{c}__{d}" in probe_unsat for c in classes for d in classes}

    disagreements = [{"question": q, "rulebook": book[q], "hermit": reasoner[q]} for q in reasoner if book[q] != reasoner[q]]
    entailed = sorted(q.replace("|", " SubClassOf ") for q, yes in reasoner.items() if yes and q.split("|")[0] != q.split("|")[1])
    result = {
        "test": "Schema-level reasoning, restricted profile (EL), no instance data",
        "run_on": datetime.date.today().isoformat(),
        "compiler": "effortless compile-rulebook (catalog tool)",
        "second_engine": typescript,
        "reasoner": f"HermiT {erb.hermit_version()}",
        "catalog_tools": dict(erb.TOOL_VERSIONS),
        "classes": len(classes),
        "questions": len(reasoner),
        "agree": len(reasoner) - len(disagreements),
        "disagreements": disagreements,
        "entailed_by_hermit": sum(reasoner.values()),
        "unsatisfiable": {"rulebook": book_unsat, "hermit": hermit_unsat},
        "rounds_run": args.rounds,
        "first_round_with_nothing_new": first_fixed,
        "rulebook_rows": rows,
        "rulebook_formula_cells": cells,
        "entailed_subsumptions_between_different_classes": entailed,
    }
    erb.write_json(HERE / "results.json", result)
    print(f"{result['agree']} of {result['questions']} questions agree with HermiT; "
          f"unsatisfiable: rulebook {book_unsat}, HermiT {hermit_unsat}; nothing new from round {first_fixed}")
    return 0 if not disagreements and book_unsat == hermit_unsat and typescript["other_differences"] == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
