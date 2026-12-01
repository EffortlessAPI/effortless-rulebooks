#!/usr/bin/env python3
"""Schema-level reasoning with no instance data, full connectives (ALC), against HermiT.

    python3 schema-alc/run.py            build the rulebook, compile it, ask HermiT, compare
    python3 schema-alc/run.py --rounds 6

Disjunction and negation need reasoning by cases, so this rulebook holds one row per
combination of classes a thing could belong to (a "type": 32 rows for 5 classes, doubling
with each class). Formulas strike out the types that break an axiom, and then, round by
round, the types that need a link no surviving type can receive. A class is a subclass of
another when no surviving type is in the first and outside the second.

This script writes the candidate rows (types, pairs of types, rounds) and wires each row to
the rows it reads. It decides nothing: which types survive is computed by compile-rulebook.
"""

from __future__ import annotations

import argparse
import datetime
import itertools
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "lib"))
import erb  # noqa: E402

END = "end"  # the Next of a last-round row: it matches no row


def build(axioms, rounds):
    classes = axioms["classes"]
    properties = axioms["properties"]
    last = rounds
    applying = range(1, rounds + 1)

    types = []
    for bits in itertools.product([False, True], repeat=len(classes)):
        members = [c for c, bit in zip(classes, bits) if bit]
        types.append({"id": "t" + "".join("1" if b else "0" for b in bits),
                      "label": "{" + ", ".join(members) + "}", "members": set(members)})

    clauses = [{"id": f"c{i + 1}", **c} for i, c in enumerate(axioms["clauses"])]
    literals = [{"id": f"{c['id']}|{cls}", "clause": c["id"], "class": cls, "positive": pos}
                for c in clauses for cls, pos in c["anyOf"]]
    some = [{"id": f"s{i + 1}", **a} for i, a in enumerate(axioms["some"])]
    only = [{"id": f"o{i + 1}", **a} for i, a in enumerate(axioms["only"])]

    def name_field(key):
        return erb.calc("Name", "string", f"={{{{{key}}}}}", nullable=False)

    tables = {}

    tables["Rounds"] = erb.table(
        "One row per round of striking out types. A round reads only the round before it.",
        [
            erb.raw("RoundId"),
            erb.calc("Name", "string", '=CONCAT("Round ", {{Number}})', nullable=False),
            erb.raw("Number", "integer"),
            erb.raw("Next", description="The round that reads this one; 'end' on the last round."),
            erb.agg("CountOfLiveTypes", "=COUNTIFS(TypeStates!{{Round}}, Rounds!{{RoundId}}, TypeStates!{{IsAlive}}, TRUE())"),
            erb.agg("PreviousCountOfLiveTypes", "=SUMIFS(Rounds!{{CountOfLiveTypes}}, Rounds!{{Next}}, Rounds!{{RoundId}})"),
            erb.calc("IsFixedPoint", "boolean", "=AND({{Number}} > 0, {{CountOfLiveTypes}} = {{PreviousCountOfLiveTypes}})",
                     "No type was struck out in this round, so no later round can strike one out."),
        ],
        [{"RoundId": f"r{n}", "Number": n, "Next": f"r{n + 1}" if n < rounds else END} for n in range(rounds + 1)],
    )

    tables["Classes"] = erb.table("The named classes.", [erb.raw("ClassId"), name_field("ClassId")],
                                  [{"ClassId": c} for c in classes])
    tables["Properties"] = erb.table("The object properties.", [erb.raw("PropertyId"), name_field("PropertyId")],
                                     [{"PropertyId": p} for p in properties])

    # ---- the axioms, as rows

    tables["Clauses"] = erb.table(
        "Axioms without links, each as a list of alternatives: everything satisfies at least one literal of every clause.",
        [erb.raw("ClauseId"), erb.calc("Name", "string", "={{Says}}", nullable=False), erb.raw("Says")],
        [{"ClauseId": c["id"], "Says": c["says"]} for c in clauses],
    )
    tables["ClauseLiterals"] = erb.table(
        "One alternative of a clause: being in the class (IsPositive) or being outside it.",
        [erb.raw("ClauseLiteralId"), name_field("ClauseLiteralId"), erb.rel("Clause", "Clauses"),
         erb.rel("Class", "Classes"), erb.raw("IsPositive", "boolean")],
        [{"ClauseLiteralId": l["id"], "Clause": l["clause"], "Class": l["class"], "IsPositive": l["positive"]} for l in literals],
    )

    def link_axioms(rows, key):
        schema = [erb.raw(key), erb.calc("Name", "string", "={{Says}}", nullable=False), erb.raw("Says"),
                  erb.rel("SubjectClass", "Classes"), erb.raw("SubjectIsPositive", "boolean"),
                  erb.rel("Property", "Properties"),
                  erb.rel("FillerClass", "Classes"), erb.raw("FillerIsPositive", "boolean")]
        data = [{key: a["id"], "Says": a["says"], "SubjectClass": a["subject"][0], "SubjectIsPositive": a["subject"][1],
                 "Property": a["property"], "FillerClass": a["filler"][0], "FillerIsPositive": a["filler"][1]} for a in rows]
        return schema, data

    schema, data = link_axioms(some, "SomeAxiomId")
    tables["SomeAxioms"] = erb.table("Axioms of the form: everything matching Subject has some Property-link to something matching Filler.", schema, data)
    schema, data = link_axioms(only, "OnlyAxiomId")
    tables["OnlyAxioms"] = erb.table("Axioms of the form: everything matching Subject has Property-links only to things matching Filler.", schema, data)

    # ---- the types: every combination of classes

    tables["Types"] = erb.table(
        "One row per combination of classes a thing could belong to.",
        [
            erb.raw("TypeId"),
            erb.calc("Name", "string", "={{Label}}", nullable=False),
            erb.raw("Label"),
            erb.agg("CountOfBrokenClauses", "=COUNTIFS(TypeClauseChecks!{{Type}}, Types!{{TypeId}}, TypeClauseChecks!{{IsBroken}}, TRUE())"),
            erb.calc("IsLocallyConsistent", "boolean", "={{CountOfBrokenClauses}} = 0", "The combination breaks no clause."),
        ],
        [{"TypeId": t["id"], "Label": t["label"]} for t in types],
    )
    tables["TypeMemberships"] = erb.table(
        "Whether a type includes a class. These rows are the enumeration: every combination, written out.",
        [erb.raw("TypeMembershipId"), name_field("TypeMembershipId"), erb.rel("Type", "Types"), erb.rel("Class", "Classes"),
         erb.raw("IsMember", "boolean")],
        [{"TypeMembershipId": f"{t['id']}|{c}", "Type": t["id"], "Class": c, "IsMember": c in t["members"]}
         for t in types for c in classes],
    )

    tables["TypeClauseChecks"] = erb.table(
        "Candidate rows: does a type satisfy a clause?",
        [
            erb.raw("TypeClauseCheckId"), name_field("TypeClauseCheckId"), erb.rel("Type", "Types"), erb.rel("Clause", "Clauses"),
            erb.agg("CountOfTrueLiterals", "=COUNTIFS(TypeLiteralChecks!{{TypeClauseCheck}}, TypeClauseChecks!{{TypeClauseCheckId}}, TypeLiteralChecks!{{IsTrue}}, TRUE())"),
            erb.calc("IsBroken", "boolean", "={{CountOfTrueLiterals}} = 0"),
        ],
        [{"TypeClauseCheckId": f"{t['id']}|{c['id']}", "Type": t["id"], "Clause": c["id"]} for t in types for c in clauses],
    )
    tables["TypeLiteralChecks"] = erb.table(
        "Candidate rows: is one alternative of a clause true of a type?",
        [
            erb.raw("TypeLiteralCheckId"), name_field("TypeLiteralCheckId"),
            erb.rel("TypeClauseCheck", "TypeClauseChecks"), erb.rel("Literal", "ClauseLiterals"), erb.rel("Membership", "TypeMemberships"),
            erb.lookup("IsMember", "boolean", "Membership", "TypeMemberships", "TypeMembershipId", "IsMember"),
            erb.lookup("IsPositive", "boolean", "Literal", "ClauseLiterals", "ClauseLiteralId", "IsPositive"),
            erb.calc("IsTrue", "boolean", "={{IsMember}} = {{IsPositive}}"),
        ],
        [{"TypeLiteralCheckId": f"{t['id']}|{l['id']}", "TypeClauseCheck": f"{t['id']}|{l['clause']}", "Literal": l["id"],
          "Membership": f"{t['id']}|{l['class']}"} for t in types for l in literals],
    )

    def type_link_checks(rows, axiom_table, axiom_key):
        schema = [
            erb.raw("CheckId"), name_field("CheckId"), erb.rel("Type", "Types"), erb.rel("Axiom", axiom_table),
            erb.rel("SubjectMembership", "TypeMemberships"), erb.rel("FillerMembership", "TypeMemberships"),
            erb.lookup("SubjectIsMember", "boolean", "SubjectMembership", "TypeMemberships", "TypeMembershipId", "IsMember"),
            erb.lookup("SubjectIsPositive", "boolean", "Axiom", axiom_table, axiom_key, "SubjectIsPositive"),
            erb.calc("Applies", "boolean", "={{SubjectIsMember}} = {{SubjectIsPositive}}", "The type matches the axiom's Subject."),
            erb.lookup("FillerIsMember", "boolean", "FillerMembership", "TypeMemberships", "TypeMembershipId", "IsMember"),
            erb.lookup("FillerIsPositive", "boolean", "Axiom", axiom_table, axiom_key, "FillerIsPositive"),
            erb.calc("FitsAsFiller", "boolean", "={{FillerIsMember}} = {{FillerIsPositive}}", "The type matches the axiom's Filler."),
        ]
        data = [{"CheckId": f"{t['id']}|{a['id']}", "Type": t["id"], "Axiom": a["id"],
                 "SubjectMembership": f"{t['id']}|{a['subject'][0]}", "FillerMembership": f"{t['id']}|{a['filler'][0]}"}
                for t in types for a in rows]
        return schema, data

    schema, data = type_link_checks(some, "SomeAxioms", "SomeAxiomId")
    tables["TypeSomeChecks"] = erb.table("Candidate rows: how a type stands to a 'some' axiom.", schema, data)
    schema, data = type_link_checks(only, "OnlyAxioms", "OnlyAxiomId")
    tables["TypeOnlyChecks"] = erb.table("Candidate rows: how a type stands to an 'only' axiom.", schema, data)

    # ---- which type may link to which

    def pair_id(source, prop, target):
        return f"{source}|{prop}|{target}"

    tables["TypePairs"] = erb.table(
        "Candidate rows: may a thing of type Source have a Property-link to a thing of type Target?",
        [
            erb.raw("TypePairId"), name_field("TypePairId"),
            erb.rel("Source", "Types"), erb.rel("Property", "Properties"), erb.rel("Target", "Types"),
            erb.agg("CountOfBrokenOnly", "=COUNTIFS(PairOnlyChecks!{{Pair}}, TypePairs!{{TypePairId}}, PairOnlyChecks!{{IsBroken}}, TRUE())"),
            erb.calc("IsAllowed", "boolean", "={{CountOfBrokenOnly}} = 0", "The link breaks no 'only' axiom."),
        ],
        [{"TypePairId": pair_id(s["id"], p, t["id"]), "Source": s["id"], "Property": p, "Target": t["id"]}
         for s in types for p in properties for t in types],
    )
    tables["PairOnlyChecks"] = erb.table(
        "Candidate rows: does a link between two types break an 'only' axiom?",
        [
            erb.raw("PairOnlyCheckId"), name_field("PairOnlyCheckId"), erb.rel("Pair", "TypePairs"), erb.rel("Axiom", "OnlyAxioms"),
            erb.rel("SourceCheck", "TypeOnlyChecks"), erb.rel("TargetCheck", "TypeOnlyChecks"),
            erb.lookup("Applies", "boolean", "SourceCheck", "TypeOnlyChecks", "CheckId", "Applies"),
            erb.lookup("TargetFits", "boolean", "TargetCheck", "TypeOnlyChecks", "CheckId", "FitsAsFiller"),
            erb.calc("IsBroken", "boolean", "=AND({{Applies}}, NOT({{TargetFits}}))"),
        ],
        [{"PairOnlyCheckId": f"{pair_id(s['id'], a['property'], t['id'])}|{a['id']}", "Pair": pair_id(s["id"], a["property"], t["id"]),
          "Axiom": a["id"], "SourceCheck": f"{s['id']}|{a['id']}", "TargetCheck": f"{t['id']}|{a['id']}"}
         for s in types for t in types for a in only],
    )

    # ---- striking out, round by round

    def state_id(n, type_id):
        return f"r{n}|{type_id}"

    tables["TypeStates"] = erb.table(
        "Candidate rows: is a type still possible in a round?",
        [
            erb.raw("TypeStateId"), name_field("TypeStateId"), erb.rel("Round", "Rounds"), erb.rel("Type", "Types"),
            erb.raw("IsRoundZero", "boolean"),
            erb.raw("Next", description="The same type one round later; 'end' on the last round."),
            erb.lookup("IsLocallyConsistent", "boolean", "Type", "Types", "TypeId", "IsLocallyConsistent"),
            erb.agg("CountOfPreviousAlive", "=COUNTIFS(TypeStates!{{Next}}, TypeStates!{{TypeStateId}}, TypeStates!{{IsAlive}}, TRUE())",
                    "1 when the type was still possible in the round before."),
            erb.agg("CountOfUnmetNeeds", "=COUNTIFS(Needs!{{TypeState}}, TypeStates!{{TypeStateId}}, Needs!{{IsUnmet}}, TRUE())",
                    "Links the type must have that no surviving type can receive."),
            erb.calc("IsAlive", "boolean",
                     "=AND({{IsLocallyConsistent}}, OR({{IsRoundZero}}, AND({{CountOfPreviousAlive}} > 0, {{CountOfUnmetNeeds}} = 0)))"),
        ],
        [{"TypeStateId": state_id(n, t["id"]), "Round": f"r{n}", "Type": t["id"], "IsRoundZero": n == 0,
          "Next": state_id(n + 1, t["id"]) if n < rounds else END}
         for n in range(rounds + 1) for t in types],
    )

    def need_id(n, type_id, axiom_id):
        return f"r{n}|{type_id}|{axiom_id}"

    tables["Needs"] = erb.table(
        "Candidate rows: a 'some' axiom a type must satisfy in a round.",
        [
            erb.raw("NeedId"), name_field("NeedId"), erb.rel("TypeState", "TypeStates"), erb.rel("Check", "TypeSomeChecks"),
            erb.lookup("Applies", "boolean", "Check", "TypeSomeChecks", "CheckId", "Applies"),
            erb.agg("CountOfWitnesses", "=COUNTIFS(Witnesses!{{Need}}, Needs!{{NeedId}}, Witnesses!{{IsWitness}}, TRUE())"),
            erb.calc("IsUnmet", "boolean", "=AND({{Applies}}, {{CountOfWitnesses}} = 0)"),
        ],
        [{"NeedId": need_id(n, t["id"], a["id"]), "TypeState": state_id(n, t["id"]), "Check": f"{t['id']}|{a['id']}"}
         for n in applying for t in types for a in some],
    )
    tables["Witnesses"] = erb.table(
        "Candidate rows: could a thing of type Target be the link a need asks for?",
        [
            erb.raw("WitnessId"), name_field("WitnessId"), erb.rel("Need", "Needs"),
            erb.rel("Pair", "TypePairs"), erb.rel("TargetCheck", "TypeSomeChecks"), erb.rel("TargetState", "TypeStates"),
            erb.lookup("IsAllowed", "boolean", "Pair", "TypePairs", "TypePairId", "IsAllowed"),
            erb.lookup("TargetFits", "boolean", "TargetCheck", "TypeSomeChecks", "CheckId", "FitsAsFiller"),
            erb.lookup("TargetWasAlive", "boolean", "TargetState", "TypeStates", "TypeStateId", "IsAlive"),
            erb.calc("IsWitness", "boolean", "=AND({{IsAllowed}}, {{TargetFits}}, {{TargetWasAlive}})"),
        ],
        [{"WitnessId": f"{need_id(n, s['id'], a['id'])}|{t['id']}", "Need": need_id(n, s["id"], a["id"]),
          "Pair": pair_id(s["id"], a["property"], t["id"]), "TargetCheck": f"{t['id']}|{a['id']}",
          "TargetState": state_id(n - 1, t["id"])}
         for n in applying for s in types for a in some for t in types],
    )

    # ---- the questions

    tables["Questions"] = erb.table(
        "One row per ordered pair of named classes: is SubClass a subclass of SuperClass in every model?",
        [
            erb.raw("QuestionId"),
            erb.calc("Name", "string", '=CONCAT({{SubClass}}, " SubClassOf ", {{SuperClass}})', nullable=False),
            erb.rel("SubClass", "Classes"), erb.rel("SuperClass", "Classes"),
            erb.agg("CountOfCounterexamples", "=COUNTIFS(QuestionTypeChecks!{{Question}}, Questions!{{QuestionId}}, QuestionTypeChecks!{{IsCounterexample}}, TRUE())"),
            erb.calc("IsEntailed", "boolean", "={{CountOfCounterexamples}} = 0"),
        ],
        [{"QuestionId": f"{c}|{d}", "SubClass": c, "SuperClass": d} for c in classes for d in classes],
    )
    tables["QuestionTypeChecks"] = erb.table(
        "Candidate rows: is a surviving type in SubClass and outside SuperClass?",
        [
            erb.raw("QuestionTypeCheckId"), name_field("QuestionTypeCheckId"), erb.rel("Question", "Questions"),
            erb.rel("FinalState", "TypeStates"), erb.rel("SubMembership", "TypeMemberships"), erb.rel("SuperMembership", "TypeMemberships"),
            erb.lookup("IsAlive", "boolean", "FinalState", "TypeStates", "TypeStateId", "IsAlive"),
            erb.lookup("InSub", "boolean", "SubMembership", "TypeMemberships", "TypeMembershipId", "IsMember"),
            erb.lookup("InSuper", "boolean", "SuperMembership", "TypeMemberships", "TypeMembershipId", "IsMember"),
            erb.calc("IsCounterexample", "boolean", "=AND({{IsAlive}}, {{InSub}}, NOT({{InSuper}}))"),
        ],
        [{"QuestionTypeCheckId": f"{c}|{d}|{t['id']}", "Question": f"{c}|{d}", "FinalState": state_id(last, t["id"]),
          "SubMembership": f"{t['id']}|{c}", "SuperMembership": f"{t['id']}|{d}"}
         for c in classes for d in classes for t in types],
    )

    tables["Satisfiability"] = erb.table(
        "One row per named class: can it ever have a member?",
        [
            erb.raw("SatisfiabilityId"), name_field("SatisfiabilityId"), erb.rel("Class", "Classes"),
            erb.agg("CountOfLiveTypes", "=COUNTIFS(ClassTypeChecks!{{Satisfiability}}, Satisfiability!{{SatisfiabilityId}}, ClassTypeChecks!{{IsLiveMember}}, TRUE())"),
            erb.calc("IsUnsatisfiable", "boolean", "={{CountOfLiveTypes}} = 0", "No surviving type includes the class."),
        ],
        [{"SatisfiabilityId": c, "Class": c} for c in classes],
    )
    tables["ClassTypeChecks"] = erb.table(
        "Candidate rows: is a surviving type in the class?",
        [
            erb.raw("ClassTypeCheckId"), name_field("ClassTypeCheckId"), erb.rel("Satisfiability", "Satisfiability"),
            erb.rel("FinalState", "TypeStates"), erb.rel("Membership", "TypeMemberships"),
            erb.lookup("IsAlive", "boolean", "FinalState", "TypeStates", "TypeStateId", "IsAlive"),
            erb.lookup("IsMember", "boolean", "Membership", "TypeMemberships", "TypeMembershipId", "IsMember"),
            erb.calc("IsLiveMember", "boolean", "=AND({{IsAlive}}, {{IsMember}})"),
        ],
        [{"ClassTypeCheckId": f"{c}|{t['id']}", "Satisfiability": c, "FinalState": state_id(last, t["id"]),
          "Membership": f"{t['id']}|{c}"} for c in classes for t in types],
    )

    return erb.rulebook(
        "Schema reasoning, full connectives",
        "Class axioms held as rows and reasoned over by formulas, with no instance data. "
        "Disjunction, negation, 'some' and 'only' restrictions, by one row per combination of classes.",
        tables,
        [("title", "Schema-level reasoning, full connectives (ALC)"),
         ("generated_by", "session-tests/schema-alc/run.py from axioms.json"),
         ("rounds", str(rounds))],
    ), types


def write_owl(axioms, path: Path, probes):
    def lit(literal):
        name, positive = literal
        return f":{name}" if positive else f"ObjectComplementOf(:{name})"

    lines = [
        "Prefix(:=<http://example.org/session-tests/schema-alc#>)",
        "Prefix(owl:=<http://www.w3.org/2002/07/owl#>)",
        "Ontology(<http://example.org/session-tests/schema-alc>",
    ]
    lines += [f"Declaration(Class(:{c}))" for c in axioms["classes"]]
    lines += [f"Declaration(ObjectProperty(:{p}))" for p in axioms["properties"]]
    for clause in axioms["clauses"]:
        alternatives = " ".join(lit(l) for l in clause["anyOf"])
        lines.append(f"SubClassOf(owl:Thing ObjectUnionOf({alternatives}))")
    for a in axioms["some"]:
        lines.append(f"SubClassOf({lit(a['subject'])} ObjectSomeValuesFrom(:{a['property']} {lit(a['filler'])}))")
    for a in axioms["only"]:
        lines.append(f"SubClassOf({lit(a['subject'])} ObjectAllValuesFrom(:{a['property']} {lit(a['filler'])}))")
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
    parser.add_argument("--rounds", type=int, default=4)
    args = parser.parse_args()

    axioms = json.loads((HERE / "axioms.json").read_text(encoding="utf-8"))
    classes = axioms["classes"]

    doc, types = build(axioms, args.rounds)
    source = HERE / "schema-alc-rulebook.json"
    erb.write_rulebook(doc, source)
    rows, cells = erb.count_cells(doc)
    print(f"rulebook: {rows} rows, {cells} formula cells, {len(types)} types, {args.rounds} rounds")

    compiled = erb.compile_rulebook(source, HERE / "schema-alc-rulebook.compiled.json")
    typescript = erb.typescript_check(source, compiled)
    rounds = erb.rows_by_key(compiled, "Rounds", "RoundId")
    if rounds[f"r{args.rounds}"]["IsFixedPoint"] is not True:
        raise SystemExit(f"Round {args.rounds} still struck out a type; run with more --rounds.")
    first_fixed = min(r["Number"] for r in rounds.values() if r["IsFixedPoint"] is True)
    live_by_round = [rounds[f"r{n}"]["CountOfLiveTypes"] for n in range(args.rounds + 1)]
    labels = {t["id"]: t["label"] for t in types}
    survivors = sorted(labels[s["Type"]] for s in compiled["TypeStates"]["data"]
                       if s["Round"] == f"r{args.rounds}" and s["IsAlive"] is True)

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
        "test": "Schema-level reasoning, full connectives (ALC), no instance data",
        "run_on": datetime.date.today().isoformat(),
        "compiler": "effortless compile-rulebook (catalog tool)",
        "second_engine": typescript,
        "reasoner": f"HermiT {erb.hermit_version()}",
        "catalog_tools": dict(erb.TOOL_VERSIONS),
        "classes": len(classes),
        "types": len(types),
        "questions": len(reasoner),
        "agree": len(reasoner) - len(disagreements),
        "disagreements": disagreements,
        "entailed_by_hermit": sum(reasoner.values()),
        "unsatisfiable": {"rulebook": book_unsat, "hermit": hermit_unsat},
        "rounds_run": args.rounds,
        "first_round_with_nothing_new": first_fixed,
        "live_types_by_round": live_by_round,
        "surviving_types": survivors,
        "rulebook_rows": rows,
        "rulebook_formula_cells": cells,
        "entailed_subsumptions_between_different_classes": entailed,
    }
    erb.write_json(HERE / "results.json", result)
    print(f"{result['agree']} of {result['questions']} questions agree with HermiT; "
          f"unsatisfiable: rulebook {book_unsat}, HermiT {hermit_unsat}; live types by round {live_by_round}")
    return 0 if not disagreements and book_unsat == hermit_unsat and typescript["other_differences"] == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
