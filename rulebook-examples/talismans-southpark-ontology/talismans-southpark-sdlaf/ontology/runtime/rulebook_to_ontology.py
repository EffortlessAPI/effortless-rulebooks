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

Usage: python3 rulebook_to_ontology.py <rulebook.json> <out-dir> [--namespace <iri>]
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


def forms(rulebook: dict, stem: str, namespace: str | None = None) -> dict:
    """{file name: text} for the three forms of one rulebook."""
    marker = of._form_marker(rulebook)
    if marker is not None:
        raise OntologyFormError(
            f"This is a concept rulebook extracted from an ontology ({of.FORM_META_KEY} = {marker!r}): "
            f"it is laid over its base ontology, not read on its own. Give the ontology it came from.")
    extra = []
    if is_ontology_form(rulebook):
        ontology, concepts, stated = rulebook, of.extract(rulebook), False
    elif domain_ontology.has_declarations(rulebook):
        # A domain model: its ERBTables and ERBFields say what its tables and fields are in the ontology.
        (ontology, extra), concepts, stated = domain_ontology.build(rulebook), rulebook, True
    else:
        ontology, concepts, stated = of.inject(rulebook), rulebook, True
        if of.extract(ontology) != rulebook:
            raise OntologyFormError("The ontology form of this rulebook does not give the rulebook back: a defect of the mapping")
    if namespace is None:
        name = rulebook.get("Name") if isinstance(rulebook.get("Name"), str) and rulebook.get("Name").strip() else stem
        namespace = f"urn:effortless:{slug(name)}#"
    return {
        f"{stem}.concepts.json": rulebook_layout.format_document(concepts),
        f"{stem}.ontology.json": rulebook_layout.format_document(ontology),
        f"{stem}.ttl": oo.to_owl(ontology, namespace=namespace, stated=stated, extra=extra, functional=stated),
        f"{stem}.shapes.ttl": shapes.to_shacl(ontology, namespace=namespace, stated=stated),
    }


def main(argv: list) -> int:
    namespace = None
    if "--namespace" in argv:
        at = argv.index("--namespace")
        namespace = argv[at + 1]
        del argv[at:at + 2]
    if len(argv) != 2:
        raise SystemExit(__doc__)
    source, out_dir = Path(argv[0]), Path(argv[1])
    rulebook = json.loads(source.read_text(encoding="utf-8"))
    stem = source.name[:-len(".json")] if source.name.endswith(".json") else source.name
    out_dir.mkdir(parents=True, exist_ok=True)
    for name, text in forms(rulebook, stem, namespace).items():
        (out_dir / name).write_text(text, encoding="utf-8")
        print(f"wrote {out_dir / name}")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main(sys.argv[1:]))
    except OntologyFormError as error:
        print(f"rulebook-to-ontology: {error}", file=sys.stderr)
        sys.exit(1)
