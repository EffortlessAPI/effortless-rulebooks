#!/usr/bin/env python3
"""Open-world answers over incomplete data, against HermiT.

    python3 open-world/run.py        build the rulebook, compile it, ask HermiT, compare

Every question has three possible answers: known true, known false, not known. The rulebook
keeps them apart with two fields per question (IsX and IsNotX); when both are false the
answer is not known. What is covered, in five small worlds (worlds.json):

  - an unknown value reasoned by cases: an agent whose type is not recorded is still audited
    when every type there is requires an audit;
  - absence kept apart from denial: a step with no approval on record is "not known" unless
    the record is declared complete, and only then "not approved";
  - unknowns that interact: a step is cleared when it is approved and its executor is audited.

For HermiT each world is an ontology with individuals. A fact about an individual is entailed
exactly when the class "this individual, and not the fact" can have no member.
"""

from __future__ import annotations

import datetime
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "lib"))
import erb  # noqa: E402

# (table, key field for the local id, class in the ontology, field for "known true", field for "known false")
QUESTIONS = [
    ("Agents", "agent", "Audited", "IsAudited", "IsNotAudited"),
    ("Steps", "step", "Approved", "IsApproved", "IsNotApproved"),
    ("Steps", "step", "Cleared", "IsCleared", "IsNotCleared"),
]


def build(spec):
    worlds, agents, steps = spec["worlds"], spec["agents"], spec["steps"]

    def name_field(key):
        return erb.calc("Name", "string", f"={{{{{key}}}}}", nullable=False)

    tables = {}
    tables["Worlds"] = erb.table(
        "One row per world. Nothing is shared between worlds.",
        [
            erb.raw("WorldId"), name_field("WorldId"),
            erb.raw("AgentTypesAreComplete", "boolean", description="Declared: the agent types listed are every type there is."),
            erb.agg("CountOfTypes", "=COUNTIFS(AgentTypes!{{World}}, Worlds!{{WorldId}})"),
            erb.agg("CountOfTypesAudited", '=COUNTIFS(AgentTypes!{{World}}, Worlds!{{WorldId}}, AgentTypes!{{AuditRule}}, "audited")'),
            erb.agg("CountOfTypesNotAudited", '=COUNTIFS(AgentTypes!{{World}}, Worlds!{{WorldId}}, AgentTypes!{{AuditRule}}, "not-audited")'),
            erb.calc("EveryTypeIsAudited", "boolean", "=AND({{AgentTypesAreComplete}}, {{CountOfTypesAudited}} = {{CountOfTypes}})",
                     "Whatever an agent's type turns out to be, it is audited."),
            erb.calc("EveryTypeIsNotAudited", "boolean", "=AND({{AgentTypesAreComplete}}, {{CountOfTypesNotAudited}} = {{CountOfTypes}})"),
        ],
        [{"WorldId": w["id"], "AgentTypesAreComplete": w["typesAreComplete"]} for w in worlds],
    )
    tables["AgentTypes"] = erb.table(
        "The agent types on record, each with its audit rule: audited, not-audited or unknown.",
        [erb.raw("AgentTypeId"), name_field("AgentTypeId"), erb.rel("World", "Worlds"), erb.raw("Label"), erb.raw("AuditRule")],
        [{"AgentTypeId": f"{w['id']}|{t}", "World": w["id"], "Label": t, "AuditRule": rule}
         for w in worlds for t, rule in w["types"].items()],
    )
    tables["Agents"] = erb.table(
        "Agents. AgentType is blank when the type is not on record.",
        [
            erb.raw("AgentId"), name_field("AgentId"), erb.rel("World", "Worlds"),
            erb.rel("AgentType", "AgentTypes", nullable=True),
            erb.calc("HasKnownType", "boolean", '={{AgentType}} <> ""'),
            erb.lookup("TypeAuditRule", "string", "AgentType", "AgentTypes", "AgentTypeId", "AuditRule"),
            erb.lookup("EveryTypeIsAudited", "boolean", "World", "Worlds", "WorldId", "EveryTypeIsAudited"),
            erb.lookup("EveryTypeIsNotAudited", "boolean", "World", "Worlds", "WorldId", "EveryTypeIsNotAudited"),
            erb.calc("IsAudited", "boolean",
                     '=OR(AND({{HasKnownType}}, {{TypeAuditRule}} = "audited"), AND(NOT({{HasKnownType}}), {{EveryTypeIsAudited}}))',
                     "Known to be audited: by its own type, or because every possible type is."),
            erb.calc("IsNotAudited", "boolean",
                     '=OR(AND({{HasKnownType}}, {{TypeAuditRule}} = "not-audited"), AND(NOT({{HasKnownType}}), {{EveryTypeIsNotAudited}}))',
                     "Known not to be audited. When neither this nor IsAudited holds, it is not known."),
        ],
        [{"AgentId": f"{w['id']}|{a['id']}", "World": w["id"], "AgentType": f"{w['id']}|{a['type']}" if a["type"] else None}
         for w in worlds for a in agents],
    )
    tables["Steps"] = erb.table(
        "Steps, each executed by one agent.",
        [
            erb.raw("StepId"), name_field("StepId"), erb.rel("World", "Worlds"), erb.rel("Executor", "Agents"),
            erb.raw("ApprovalsAreComplete", "boolean", description="Declared: the approvals on record are all there are."),
            erb.agg("CountOfApprovals", "=COUNTIFS(Approvals!{{Step}}, Steps!{{StepId}})"),
            erb.calc("IsApproved", "boolean", "={{CountOfApprovals}} > 0", "An approval is on record."),
            erb.calc("IsNotApproved", "boolean", "=AND({{CountOfApprovals}} = 0, {{ApprovalsAreComplete}})",
                     "No approval, and the record is declared complete. Without that declaration, no approval on record proves nothing."),
            erb.lookup("ExecutorIsAudited", "boolean", "Executor", "Agents", "AgentId", "IsAudited"),
            erb.lookup("ExecutorIsNotAudited", "boolean", "Executor", "Agents", "AgentId", "IsNotAudited"),
            erb.calc("IsCleared", "boolean", "=AND({{IsApproved}}, {{ExecutorIsAudited}})", "Approved, and executed by an audited agent."),
            erb.calc("IsNotCleared", "boolean", "=OR({{IsNotApproved}}, {{ExecutorIsNotAudited}})"),
        ],
        [{"StepId": f"{w['id']}|{s['id']}", "World": w["id"], "Executor": f"{w['id']}|{s['executor']}",
          "ApprovalsAreComplete": s["approvalsAreComplete"]} for w in worlds for s in steps],
    )
    tables["Approvals"] = erb.table(
        "Approvals on record.",
        [erb.raw("ApprovalId"), name_field("ApprovalId"), erb.rel("Step", "Steps")],
        [{"ApprovalId": f"{w['id']}|{s['id']}|approval-{n + 1}", "Step": f"{w['id']}|{s['id']}"}
         for w in worlds for s in steps for n in range(s["approvals"])],
    )
    return erb.rulebook(
        "Open world",
        "Answers over incomplete data: known true, known false, or not known.",
        tables,
        [("title", "Open-world answers over incomplete data"), ("generated_by", "session-tests/open-world/run.py from worlds.json")],
    )


def write_owl(world, agents, steps, path: Path, probes):
    lines = [
        "Prefix(:=<http://example.org/session-tests/open-world#>)",
        "Prefix(owl:=<http://www.w3.org/2002/07/owl#>)",
        f"Ontology(<http://example.org/session-tests/open-world/{world['id']}>",
    ]
    types = list(world["types"])
    for cls in ["Agent", "Audited", "Step", "Approved", "Cleared", *types]:
        lines.append(f"Declaration(Class(:{cls}))")
    lines += ["Declaration(ObjectProperty(:approvedBy))", "Declaration(ObjectProperty(:executedBy))",
              "FunctionalObjectProperty(:executedBy)",
              "EquivalentClasses(:Approved ObjectSomeValuesFrom(:approvedBy owl:Thing))",
              "EquivalentClasses(:Cleared ObjectIntersectionOf(:Approved ObjectSomeValuesFrom(:executedBy :Audited)))"]
    lines += [f"SubClassOf(:{t} :Agent)" for t in types]
    if world["typesAreComplete"]:
        lines.append(f"EquivalentClasses(:Agent ObjectUnionOf({' '.join(':' + t for t in types)}))")
    for t, rule in world["types"].items():
        if rule == "audited":
            lines.append(f"SubClassOf(:{t} :Audited)")
        elif rule == "not-audited":
            lines.append(f"SubClassOf(:{t} ObjectComplementOf(:Audited))")
    for a in agents:
        lines.append(f"ClassAssertion(:Agent :{a['id']})")
        if a["type"]:
            lines.append(f"ClassAssertion(:{a['type']} :{a['id']})")
    for s in steps:
        lines.append(f"ClassAssertion(:Step :{s['id']})")
        lines.append(f"ObjectPropertyAssertion(:executedBy :{s['id']} :{s['executor']})")
        for n in range(s["approvals"]):
            lines.append(f"ObjectPropertyAssertion(:approvedBy :{s['id']} :{s['id']}-approver-{n + 1})")
        if s["approvalsAreComplete"]:
            lines.append(f"ClassAssertion(ObjectMaxCardinality({s['approvals']} :approvedBy) :{s['id']})")
    for name, individual, cls in probes:
        # ":probe" has no member exactly when the individual is known to be (or known not to be) in the class.
        negated = name.startswith("yes__")
        inner = f"ObjectComplementOf(:{cls})" if negated else f":{cls}"
        lines.append(f"Declaration(Class(:{name}))")
        lines.append(f"EquivalentClasses(:{name} ObjectIntersectionOf(ObjectOneOf(:{individual}) {inner}))")
    lines.append(")")
    path.write_text("\n".join(lines) + "\n", encoding="utf-8")


def main():
    spec = json.loads((HERE / "worlds.json").read_text(encoding="utf-8"))
    doc = build(spec)
    source = HERE / "open-world-rulebook.json"
    erb.write_rulebook(doc, source)
    rows, cells = erb.count_cells(doc)
    print(f"rulebook: {rows} rows, {cells} formula cells")

    compiled = erb.compile_rulebook(source, HERE / "open-world-rulebook.compiled.json")
    typescript = erb.typescript_check(source, compiled)
    book_rows = {"Agents": erb.rows_by_key(compiled, "Agents", "AgentId"), "Steps": erb.rows_by_key(compiled, "Steps", "StepId")}

    ontologies = HERE / "ontologies"
    ontologies.mkdir(exist_ok=True)
    answers, disagreements = [], []
    for world in spec["worlds"]:
        probes, asked = [], []
        for table, kind, cls, yes_field, no_field in QUESTIONS:
            for item in spec["agents"] if kind == "agent" else spec["steps"]:
                safe = item["id"].replace("-", "_")
                probes.append((f"yes__{safe}__{cls}", item["id"], cls))
                probes.append((f"no__{safe}__{cls}", item["id"], cls))
                asked.append((table, item["id"], safe, cls, yes_field, no_field))
        write_owl(world, spec["agents"], spec["steps"], ontologies / f"{world['id']}.ofn", [])
        with_probes = ontologies / f"{world['id']}-with-probes.ofn"
        write_owl(world, spec["agents"], spec["steps"], with_probes, probes)
        unsat = erb.hermit_unsatisfiable(with_probes)
        if "Agent" in unsat or "Step" in unsat:
            raise SystemExit(f"World {world['id']} is inconsistent for HermiT; every answer would be vacuous.")
        for table, local, safe, cls, yes_field, no_field in asked:
            row = book_rows[table][f"{world['id']}|{local}"]
            book = "true" if row[yes_field] is True else "false" if row[no_field] is True else "not known"
            if row[yes_field] is True and row[no_field] is True:
                book = "both"
            entailed, refuted = f"yes__{safe}__{cls}" in unsat, f"no__{safe}__{cls}" in unsat
            reasoner = "both" if entailed and refuted else "true" if entailed else "false" if refuted else "not known"
            answer = {"world": world["id"], "individual": local, "is": cls, "rulebook": book, "hermit": reasoner}
            answers.append(answer)
            if book != reasoner:
                disagreements.append(answer)

    by_answer = {k: sum(1 for a in answers if a["hermit"] == k) for k in ("true", "false", "not known")}
    result = {
        "test": "Open-world answers over incomplete data (known true, known false, not known)",
        "run_on": datetime.date.today().isoformat(),
        "compiler": "effortless compile-rulebook (catalog tool)",
        "second_engine": typescript,
        "reasoner": f"HermiT {erb.hermit_version()}",
        "catalog_tools": dict(erb.TOOL_VERSIONS),
        "worlds": len(spec["worlds"]),
        "questions": len(answers),
        "agree": len(answers) - len(disagreements),
        "disagreements": disagreements,
        "hermit_answers": by_answer,
        "rulebook_rows": rows,
        "rulebook_formula_cells": cells,
        "answers": answers,
    }
    erb.write_json(HERE / "results.json", result)
    print(f"{result['agree']} of {result['questions']} questions agree with HermiT; HermiT's answers: {by_answer}")
    return 0 if not disagreements and typescript["other_differences"] == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
