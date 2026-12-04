#!/usr/bin/env python3
"""The two readings of one ontology: the open world (OWL 2 RL) and the closed world (SHACL over the data in hand).

Given the OWL and the SHACL shapes rulebook-to-ontology wrote:

* ``concluded``: what OWL 2 RL entails about the individuals that is not stated (the W3C OWL 2 RL rules, run by
  the owlrl package): class memberships and links. Nothing is concluded from something being absent.
* ``closed``: the SHACL violations over the data as stated (no inference): what a database would call an error.
  Each names its focus node, path and value (when the check has one), and says in words what was expected.
* ``closed_after_reasoning``: the SHACL violations once the OWL 2 RL conclusions are added: a check the open-world
  reading satisfies is no longer a violation.
* ``consistent`` and ``contradictions``: whether the OWL 2 RL rules that end in "false" fired (owl:Nothing, a
  disjoint pair, two different values of a functional data property), and each in owlrl's words.

Usage: python3 reading.py <ontology.ttl> <shapes.ttl>      prints the readings as JSON
"""
from __future__ import annotations

import json
import re
import sys


def readings(turtle: str, shapes: str) -> dict:
    import owlrl
    from pyshacl import validate
    from rdflib import Graph, OWL, RDF, URIRef

    stated = Graph().parse(data=turtle, format="turtle")
    individuals = set(stated.subjects(RDF.type, OWL.NamedIndividual))
    closure = Graph()
    for triple in stated:
        closure.add(triple)
    owlrl.DeductiveClosure(owlrl.OWLRL_Semantics, rdfs_closure=False, axiomatic_triples=False,
                           datatype_axioms=False).expand(closure)

    def name(node) -> str:
        return stated.namespace_manager.normalizeUri(node) if isinstance(node, URIRef) else str(node)

    concluded = []
    for s, p, o in closure:
        if (s, p, o) in stated or s not in individuals:
            continue
        if p == RDF.type and (o == OWL.NamedIndividual or o == OWL.Thing or not isinstance(o, URIRef)):
            continue
        if p in (OWL.sameAs,) and s == o:
            continue
        if p != RDF.type and p != OWL.sameAs and (o not in individuals):
            continue
        concluded.append({"subject": name(s), "property": name(p), "object": name(o)})
    concluded.sort(key=lambda c: (c["property"], c["subject"], c["object"]))

    # The OWL 2 RL rules that end in "false" (a disjoint pair, two values of a functional data property, owl:Nothing):
    # owlrl writes each as an error message in the graph.
    error = URIRef("http://www.daml.org/2002/03/agents/agent-ont#error")
    # owlrl names each term by its full IRI; the message is shown with the ontology's own prefixes, as every other term is.
    iri = re.compile(r"(?:https?|urn):[^\s<>\"]+")
    shorten = lambda message: iri.sub(lambda m: name(URIRef(m.group(0))), message)
    nothing = sorted({shorten(str(m)) for m in closure.objects(None, error)}
                     | {f"{name(s)} is a member of owl:Nothing" for s in closure.subjects(RDF.type, OWL.Nothing)})

    def violations(data) -> list:
        conforms, report, _ = validate(data, shacl_graph=Graph().parse(data=shapes, format="turtle"), inference="none",
                                       allow_infos=True)
        if conforms:
            return []
        sh = "http://www.w3.org/ns/shacl#"
        out = []
        for result in report.subjects(RDF.type, URIRef(sh + "ValidationResult")):
            if report.value(result, URIRef(sh + "resultSeverity")) != URIRef(sh + "Violation"):
                continue        # sh:Info: a derived yes/no field's FALSE (formulas.py), not an error
            out.append({"focus": name(report.value(result, URIRef(sh + "focusNode"))),
                        "path": name(report.value(result, URIRef(sh + "resultPath"))),
                        "value": name(report.value(result, URIRef(sh + "value"))) if report.value(result, URIRef(sh + "value")) is not None else "",
                        "message": str(report.value(result, URIRef(sh + "resultMessage")) or "")})
        return sorted(out, key=lambda v: (v["path"], v["focus"]))

    return {"concluded": concluded, "consistent": not nothing, "contradictions": nothing,
            "closed": violations(stated), "closed_after_reasoning": violations(closure),
            "stated_count": len(stated), "concluded_count": len(concluded)}


if __name__ == "__main__":
    if len(sys.argv) != 3:
        raise SystemExit(__doc__)
    print(json.dumps(readings(open(sys.argv[1], encoding="utf-8").read(), open(sys.argv[2], encoding="utf-8").read()), indent=1))
