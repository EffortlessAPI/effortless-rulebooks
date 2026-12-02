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


def to_shacl(rulebook: dict, namespace: str | None = None, stated: bool = False) -> str:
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
        constraints = [f"sh:path {term(o.property_iri[pid])}"]
        if kind == "datatype":
            datatype = o.datatype(pid)
            constraints.append(f"sh:datatype {oo.OWL_DATATYPE.get(datatype, datatype)}")
        elif not of._blank(p.get("RangeClass")):
            constraints.append(f"sh:class {term(o.thing_iri[p['RangeClass']])}")
        if p.get("HasOneCurrentValue") is True:
            constraints.append("sh:maxCount 1")
        if _required(p):
            constraints.append("sh:minCount 1")
        if len(constraints) == 1:
            continue
        local = pid.replace(".", "_").replace("/", "_")
        target = (f"sh:targetClass {term(o.thing_iri[p['DomainClass']])}" if not of._blank(p.get("DomainClass"))
                  else f"sh:targetSubjectsOf {term(o.property_iri[pid])}")
        message = f"{p.get('Label') or pid}: " + ", ".join(c.split(" ", 1)[0][3:] for c in constraints[1:])
        shapes.append(f"<{o.namespace}shape-{local}> a sh:NodeShape ;\n    {target} ;\n"
                      f"    sh:property [\n        " + " ;\n        ".join(constraints)
                      + f" ;\n        sh:message {oo._string(message)}\n    ] .\n")
    header = (f"# {o.meta.get('model_title') or o.meta.get('title') or rulebook.get('Name') or 'An ontology'}: the checks over the data it holds (SHACL)\n"
              f"# Generated from the rulebook by rulebook-to-ontology. Change the rulebook, not this file.\n")
    prefixes = "".join(f"@prefix {prefix}: <{ns}> .\n" for prefix, ns in o.prefixes) + f"@prefix sh: <{SH}> .\n"
    return header + prefixes + "\n" + ("\n".join(shapes) if shapes else "# Nothing to check.\n")
