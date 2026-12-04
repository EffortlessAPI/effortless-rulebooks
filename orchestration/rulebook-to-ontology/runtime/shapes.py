#!/usr/bin/env python3
"""An ontology-form rulebook's closed-world checks, as SHACL shapes.

OWL reasons in the open world: a value that is not there is not known, and two values of a functional property
make their objects the same individual. A rulebook also says things about the data it HOLDS: this field is
required, this one holds one value of this datatype, this link goes to a row of that table. Those are checks
over the data in hand, which is what SHACL is for, so they are written here and never as OWL axioms:

* a property with one current value (one cell per row): ``sh:maxCount 1``;
* a required stated field (the rulebook's ``nullable: false``): ``sh:minCount 1``;
* a property that holds values: ``sh:datatype`` (as OWL holds it: a date is an xsd:dateTime);
* a link to a class: ``sh:class``.

A property with a domain class is checked on that class's individuals (``sh:targetClass``); one without, on
whatever it is said of (``sh:targetSubjectsOf``).

A characteristic the rulebook declares of a property that is not simple (irreflexive or asymmetric of a transitive
property, or of the head of a chain: ``ontology_owl.characteristics``) cannot be an OWL 2 DL axiom, so it is a SHACL
shape with a SPARQL constraint here, which reports each node the data relates to itself (or back to what relates to
it), with a comment that says why it is a shape.
"""
from __future__ import annotations

import json

import ontology_form as of
import ontology_owl as oo

SH = "http://www.w3.org/ns/shacl#"


def _required(p: dict) -> bool:
    try:
        carried = json.loads(p.get("Carry") or "{}")
    except ValueError:
        return False
    return carried.get("required") is True or (carried.get("extra") or {}).get("nullable") is False


def to_shacl(rulebook: dict, namespace: str | None = None, stated: bool = False, additions=()) -> str:
    """``additions``: Turtle documents appended as they are (formulas.read: each derived field's rule or check)."""
    o = oo._Ontology(rulebook, "The rulebook", namespace=namespace, stated=stated)
    by_length = sorted(o.prefixes, key=lambda p: -len(p[1]))

    def term(iri: str) -> str:
        for prefix, ns in by_length:
            if iri.startswith(ns) and oo.LOCAL_NAME.match(iri[len(ns):]):
                return f"{prefix}:{iri[len(ns):]}"
        return f"<{iri}>"

    shapes = []
    for p in o.properties:
        pid, kind = p["PropertyId"], p["PropertyKind"]
        if pid == o.type_pid or kind not in ("object", "datatype"):
            continue
        path = f"sh:path {term(o.property_iri[pid])}"
        label = p.get("Label") or pid
        # One property shape per constraint, each with its own message in words, so a violation says what was
        # expected ("what attends links to must be a School"), not which constraint component fired.
        checks = []
        if kind == "datatype":
            datatype = o.datatype(pid)
            owl_datatype = oo.OWL_DATATYPE.get(datatype, datatype)
            checks.append((f"sh:datatype {owl_datatype}", f"{label} must hold a value of type {owl_datatype}"))
        elif not of._blank(p.get("RangeClass")):
            checks.append((f"sh:class {term(o.thing_iri[p['RangeClass']])}", f"what {label} links to must be a {p['RangeClass']}"))
        if p.get("HasOneCurrentValue") is True:
            checks.append(("sh:maxCount 1", f"{label} may have one current value only"))
        if _required(p):
            checks.append(("sh:minCount 1", f"{label} is required"))
        if not checks:
            continue
        local = pid.replace(".", "_").replace("/", "_")
        target = (f"sh:targetClass {term(o.thing_iri[p['DomainClass']])}" if not of._blank(p.get("DomainClass"))
                  else f"sh:targetSubjectsOf {term(o.property_iri[pid])}")
        shapes.append(f"<{o.namespace}shape-{local}> a sh:NodeShape ;\n    {target} ;\n"
                      + " ;\n".join(f"    sh:property [\n        {path} ;\n        {constraint} ;\n        sh:message {oo._string(message)}\n    ]"
                                     for constraint, message in checks)
                      + " .\n")
    _, checked = oo.characteristics(o)
    for p in o.properties:
        pid = p["PropertyId"]
        for kind in checked.get(pid, []):
            iri = o.property_iri[pid]
            label = p.get("Label") or pid
            local = pid.replace(".", "_").replace("/", "_")
            if kind == "irreflexive":
                query = f"SELECT $this ?value WHERE {{ $this <{iri}> $this . BIND ($this AS ?value) }}"
                message = f"nothing may be {label} itself"
                said = f"{pid} is irreflexive: nothing has it to itself"
            else:
                query = f"SELECT $this ?value WHERE {{ $this <{iri}> ?value . ?value <{iri}> $this . }}"
                message = f"when A {label} B, B may not {label} A"
                said = f"{pid} is asymmetric: when A has it to B, B never has it to A"
            why = (f"{said}. OWL 2 DL does not allow owl:{'Irreflexive' if kind == 'irreflexive' else 'Asymmetric'}Property "
                   f"on {pid}, which is not simple (transitive, the head of a property chain, or with such a sub-property), "
                   f"so the rulebook's declaration is checked here, over the data in hand.")
            shapes.append(f"<{o.namespace}shape-{kind}-{local}> a sh:NodeShape ;\n"
                          f"    rdfs:comment {oo._string(why)} ;\n"
                          f"    sh:targetSubjectsOf {term(iri)} ;\n"
                          f"    sh:sparql [\n        a sh:SPARQLConstraint ;\n        sh:message {oo._string(message)} ;\n"
                          f"        sh:select {oo._string(query)}\n    ] .\n")
    header = (f"# {o.meta.get('model_title') or o.meta.get('title') or rulebook.get('Name') or 'An ontology'}: the checks over the data it holds (SHACL)\n"
              f"# Generated from the rulebook by rulebook-to-ontology. Change the rulebook, not this file.\n")
    prefixes = "".join(f"@prefix {prefix}: <{ns}> .\n" for prefix, ns in o.prefixes) + f"@prefix sh: <{SH}> .\n"
    body = header + prefixes + "\n" + ("\n".join(shapes) if shapes else "# Nothing to check.\n")
    if additions:
        body += ("\n# Each derived field's closed-world reading (formulas.py): rulebook-to-owl's rule for its formula, or a\n"
                 "# SHACL Core check; each says which in the .ttl (erb:translation).\n\n" + "\n".join(additions))
    return body
