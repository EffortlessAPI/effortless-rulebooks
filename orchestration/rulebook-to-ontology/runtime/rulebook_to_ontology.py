#!/usr/bin/env python3
"""rulebook-to-ontology: one rulebook in, the same ontology out in three forms.

    <stem>.concepts.json   the concept form: a table per class, a column or table per property
    <stem>.ontology.json   the ontology form: Things, Properties, PropertyAxioms, Statements (the South Park model)
    <stem>.ttl             the ontology as OWL 2 in Turtle (inside OWL 2 RL and DL)
    <stem>.shapes.ttl      the checks over the data the rulebook holds, as SHACL

A rulebook is in one of three forms, and each is read for what it is:

* an ordinary rulebook (the concept form of itself): the ontology form is ``ontology_form.inject`` of it, and
  the concept form is the rulebook itself (``extract(inject(R)) == R`` is checked on every run);
* an ontology-form rulebook (South Park's): the concept form is ``ontology_form.extract`` of it, and the facts
  in effect are its own computed ``Statements.IsInEffect`` (so it must have been built);
* an ordinary rulebook whose ERBTables or ERBFields say what its tables and fields are in the ontology (an
  OntologyRole column): read as a domain model by ``domain_ontology.build`` (a relationship table becomes a
  property, a yes/no field a class membership, and so on);
* a concept rulebook extracted from an ontology: refused here, since it is laid over its base ontology.

The IRI every term starts with is the rulebook's ``__meta__`` ``model_namespace``. A rulebook that names none
gets ``urn:effortless:<slug>#``, from its Name (or the file's name); ``--namespace`` sets another.

With ``--profile exact-source`` (``-p profile=exact-source``) it also writes, for each vocabulary the rulebook's terms
are linked to as the same terms, ``<stem>.<VocabularyId>.ttl``: that source's graph and nothing else.

Usage: python3 rulebook_to_ontology.py <rulebook.json> <out-dir> [--namespace <iri>] [--profile exact-source]
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import ontology_form as of  # noqa: E402
import ontology_owl as oo  # noqa: E402
import domain_ontology  # noqa: E402
import shapes  # noqa: E402
import formulas  # noqa: E402
import rulebook_layout  # noqa: E402

OntologyFormError = of.OntologyFormError


def slug(text: str) -> str:
    out = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    if not out:
        raise OntologyFormError(f"{text!r} gives no name to make the ontology's namespace from: give --namespace")
    return out


def is_ontology_form(rulebook: dict) -> bool:
    """A rulebook in the ontology form has the model's tables (Things, Properties, Statements) and says no other form."""
    return of._form_marker(rulebook) is None and all(of.is_table(rulebook.get(n)) for n in ("Things", "Properties", "Statements"))


PROFILES = ("exact-source",)


def forms(rulebook: dict, stem: str, namespace: str | None = None, profile: str | None = None, definitions=None, only=None) -> dict:
    """{file name: text} for the forms of one rulebook. ``profile="exact-source"`` adds, for each vocabulary the
    rulebook's terms are linked to as the same terms, ``<stem>.<VocabularyId>.ttl``: that source's graph and nothing
    else (``ontology_owl.exact_source``). ``definitions``: as ``ontology_owl.to_owl``'s (False leaves out the classes
    the rulebook defines as rows of ClassDefinitions; the default writes them). A rulebook of tables written from an
    ontology-form rulebook holds those rows too (``reasoning.keep_definitions``), and says them the same way.
    ``only``: the names of the files wanted; each of the others is not made at all (a caller that reads one form
    never pays to lay out, or to write, the rest: the concept and ontology forms are two whole documents laid out,
    the SHACL shapes a second reading of the rulebook)."""
    if profile is not None and profile not in PROFILES:
        raise OntologyFormError(f"-p profile={profile!r}: the profiles are {', '.join(PROFILES)}")
    marker = of._form_marker(rulebook)
    if marker is not None:
        raise OntologyFormError(
            f"This is a concept rulebook extracted from an ontology ({of.FORM_META_KEY} = {marker!r}): "
            f"it is laid over its base ontology, not read on its own. Give the ontology it came from.")
    extra, declared = [], False
    if is_ontology_form(rulebook):
        ontology, concepts, stated = rulebook, None, False        # (its concept form is extracted when it is asked for, below)
    elif domain_ontology.has_declarations(rulebook):
        # A domain model: its ERBTables and ERBFields say what its tables and fields are in the ontology.
        (ontology, extra), concepts, stated, declared = domain_ontology.build(rulebook), rulebook, True, True
    else:
        ontology, concepts, stated = of.inject(rulebook), rulebook, True
        if of.extract(ontology) != rulebook:
            raise OntologyFormError("The ontology form of this rulebook does not give the rulebook back: a defect of the mapping")
    if namespace is None:
        name = rulebook.get("Name") if isinstance(rulebook.get("Name"), str) and rulebook.get("Name").strip() else stem
        namespace = f"urn:effortless:{slug(name)}#"
    # Every derived field, read by rulebook-to-owl's formula translation (formulas.py). An ontology-form rulebook's
    # formulas are its model's own rule engine, written as the OWL axioms of its rules: not read here.
    handed = [e for e in extra if e[0] == "#formulas"]
    extra = [e for e in extra if e[0] != "#formulas"]
    if handed:
        names, derived = handed[0][1]["names"], handed[0][1]["derived"]
    elif declared:
        # A domain model that hands no derived field has none in the ontology (each is left out by its row, as the
        # fields reasoning.add writes are): it is never read as an ordinary rulebook, whose every table is a class.
        names, derived = None, []
    elif not is_ontology_form(rulebook):
        names, derived = _names_of_an_ordinary_rulebook(rulebook)
    else:
        names, derived = None, []
    reading = formulas.read(rulebook, ontology, names, derived, namespace, stated)
    extra = extra + reading.extra
    makers = {
        f"{stem}.concepts.json": lambda: rulebook_layout.format_document(of.extract(rulebook) if concepts is None else concepts),
        f"{stem}.ontology.json": lambda: rulebook_layout.format_document(ontology),
        f"{stem}.ttl": lambda: oo.to_owl(_with_definitions(ontology, rulebook), namespace=namespace, stated=stated, extra=extra,
                                         functional=stated, definitions=definitions),
        f"{stem}.shapes.ttl": lambda: shapes.to_shacl(ontology, namespace=namespace, stated=stated, additions=reading.shapes),
    }
    out = {name: make() for name, make in makers.items() if only is None or name in only}
    if profile == "exact-source":
        sources = sorted({link.get("Vocabulary") for link in (ontology.get("VocabularyLinks") or {}).get("data", [])
                          if link.get("Relation") in oo.IDENTITY_RELATIONS})
        if not sources:
            raise OntologyFormError("-p profile=exact-source: no term of the rulebook is linked to an outside vocabulary "
                                    "as the same term (VocabularyLinks Relation " + ", ".join(oo.IDENTITY_RELATIONS) + ")")
        for vocabulary in sources:
            if only is None or f"{stem}.{vocabulary}.ttl" in only:
                out[f"{stem}.{vocabulary}.ttl"] = oo.exact_source(ontology, vocabulary, namespace=namespace, stated=stated)
    if only is not None and set(only) - set(out):
        raise OntologyFormError(f"forms(only=...) names {', '.join(sorted(set(only) - set(out)))}, which are no form of this rulebook")
    return out


def _with_definitions(ontology: dict, rulebook: dict) -> dict:
    """The ontology form of a rulebook of tables, with the definitions the tables hold as rows (ClassDefinitions) and
    the one-row tables their numbers are read from: what ``ontology_owl.defined_by_rows`` reads. The ontology form
    written as a file (``<stem>.ontology.json``) is not changed: it is the ontology's own tables."""
    import reasoning
    if ontology is rulebook or not of.is_table(rulebook.get(reasoning.DEFINITIONS)) or reasoning.DEFINITIONS in ontology:
        return ontology
    out = dict(ontology)
    out[reasoning.DEFINITIONS] = rulebook[reasoning.DEFINITIONS]
    for row in rulebook[reasoning.DEFINITIONS]["data"]:
        where = str(row.get("MinCountFrom") or "").split(".", 1)[0]
        if where and where not in out and of.is_table(rulebook.get(where)):
            out[where] = rulebook[where]
    return out


def _names_of_an_ordinary_rulebook(rulebook: dict) -> tuple:
    """How ontology_form.inject holds an ordinary rulebook (every table a class of its rows, every field the property
    Table.Field, every link an object property), and its derived fields, for formulas.read."""
    names = {"classes": {}, "rows": {}, "fields": {}, "keys": {}, "junctions": {}, "unreadable": {}}
    derived = []
    for table, definition in rulebook.items():
        if not of.is_table(definition) or table == of.META_TABLE or not definition["schema"]:
            continue
        names["classes"][table] = table
        names["keys"][table] = definition["schema"][0]["name"]
        for field in definition["schema"]:
            path = f"{table}.{field['name']}"
            names["fields"][path] = path
            if field.get("type") in formulas.DERIVED_TYPES and field.get("formula"):
                derived.append({"table": table, "field": field["name"], "property": path, "formula": field["formula"],
                                "type": field["type"], "datatype": field.get("datatype"), "defines": None})
    return names, derived


def main(argv: list) -> int:
    namespace = profile = None
    if "--namespace" in argv:
        at = argv.index("--namespace")
        namespace = argv[at + 1]
        del argv[at:at + 2]
    if "--profile" in argv:
        at = argv.index("--profile")
        profile = argv[at + 1]
        del argv[at:at + 2]
    if len(argv) != 2:
        raise SystemExit(__doc__)
    source, out_dir = Path(argv[0]), Path(argv[1])
    rulebook = json.loads(source.read_text(encoding="utf-8"))
    stem = source.name[:-len(".json")] if source.name.endswith(".json") else source.name
    out_dir.mkdir(parents=True, exist_ok=True)
    for name, text in forms(rulebook, stem, namespace, profile).items():
        (out_dir / name).write_text(text, encoding="utf-8")
        print(f"wrote {out_dir / name}")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main(sys.argv[1:]))
    except OntologyFormError as error:
        print(f"rulebook-to-ontology: {error}", file=sys.stderr)
        sys.exit(1)
