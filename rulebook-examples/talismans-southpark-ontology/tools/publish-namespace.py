#!/usr/bin/env python3
"""Writes this ontology's namespace document: what answers at the IRI every term of it starts with.

The ontology's own terms are written in `__meta__` model_namespace,
https://effortlessapi.github.io/effortless-rulebooks/ns/southpark# , and the repository's docs/ folder is what
GitHub Pages serves at that address. So docs/ns/southpark/ holds:

    southpark.ttl   the ontology as OWL 2 in Turtle: the platform's export of the rulebook (orchestration/ontology_owl.py),
                    byte for byte the file the build writes into ontology/
    index.html      the same terms for a person: each class, property and individual under its own anchor, so that
                    .../ns/southpark#isAncestorOf lands on "is ancestor of"

Run it after a build that changed a thing, a property, an axiom, a link to another vocabulary or a stated fact:

    python3 tools/publish-namespace.py            write the two files
    python3 tools/publish-namespace.py --check    say whether they are current; exit 1 when they are not

The page is live once the commit that holds it is pushed. testing/app/owl.test.mjs fails when southpark.ttl is not
the export of the committed rulebook.
"""
import html
import sys
from pathlib import Path

PROJECT = Path(__file__).resolve().parent.parent
REPO = PROJECT.parent.parent
sys.path.insert(0, str(REPO / "orchestration"))
import ontology_form as of  # noqa: E402
import ontology_owl  # noqa: E402

RULEBOOK = PROJECT / "effortless-rulebook" / "effortless-rulebook.json"


def page(onto, turtle_name: str) -> str:
    e = html.escape
    meta = onto.meta
    own = lambda iri: iri.startswith(onto.namespace)
    local = lambda iri: iri[len(onto.namespace):]
    curie = {}
    for prefix, namespace in sorted(onto.prefixes, key=lambda p: -len(p[1])):
        curie.setdefault(namespace, prefix)

    def short(iri: str) -> str:
        for namespace, prefix in curie.items():
            if iri.startswith(namespace):
                return f"{prefix}:{iri[len(namespace):]}"
        return iri

    def term(iri: str) -> str:
        return f'<a href="#{e(local(iri))}">{e(short(iri))}</a>' if own(iri) else f'<a href="{e(iri)}">{e(short(iri))}</a>'

    def links(pairs) -> str:
        return "".join(f"<li><code>{e(relation)}</code> {term(iri)}</li>" for relation, iri in pairs)

    def entry(iri: str, label: str, kind: str, lines: str) -> str:
        anchor = f' id="{e(local(iri))}"' if own(iri) else ""
        return (f"<section{anchor}><h3>{e(label)} <code>{e(short(iri))}</code></h3>"
                f"<p class=\"iri\">{e(kind)} · <code>{e(iri)}</code></p>" + (f"<ul>{lines}</ul>" if lines else "") + "</section>")

    axioms = {}
    for a in onto.axioms:
        axioms.setdefault(a["Property"], []).append(a)
    classes, properties, individuals = [], [], []
    for t in onto.things:
        iri = onto.thing_iri[t["ThingId"]]
        if t["Kind"] == "class":
            classes.append(entry(iri, t["Label"], "Class", links(onto.thing_links.get(t["ThingId"], []))))
        else:
            page_link = onto.portrait_page.get(t.get("Portrait"))
            lines = f'<li>See also <a href="{e(page_link)}">{e(page_link)}</a></li>' if page_link else ""
            individuals.append(entry(iri, t["Label"], "Individual", lines))
    for p in onto.properties:
        pid = p["PropertyId"]
        if pid == onto.type_pid:
            continue
        iri = onto.property_iri[pid]
        kind = "Object property" if p["PropertyKind"] == "object" else "Datatype property"
        lines = []
        if p.get("IsSymmetric"):
            lines.append("<li>Symmetric (<code>owl:SymmetricProperty</code>)</li>")
        if p.get("IsTransitive"):
            lines.append("<li>Transitive (<code>owl:TransitiveProperty</code>)</li>")
        if not of._blank(p.get("DomainClass")):
            lines.append(f"<li><code>rdfs:domain</code> {term(onto.thing_iri[p['DomainClass']])}</li>")
        if not of._blank(p.get("RangeClass")):
            lines.append(f"<li><code>rdfs:range</code> {term(onto.thing_iri[p['RangeClass']])}</li>")
        if p["PropertyKind"] == "datatype":
            lines.append(f"<li><code>rdfs:range</code> <code>{e(str(p.get('Datatype')))}</code></li>")
        for a in axioms.get(pid, []):
            first = term(onto.property_iri[a["First"]])
            if a["Kind"] == "inverse":
                lines.append(f"<li><code>owl:inverseOf</code> {first}</li>")
            elif a["Kind"] == "subproperty":
                lines.append(f"<li><code>rdfs:subPropertyOf</code> {first}</li>")
            elif a["Kind"] == "chain":
                lines.append(f"<li><code>owl:propertyChainAxiom</code> ( {first} {term(onto.property_iri[a['Second']])} )</li>")
            elif a["Kind"] == "disjoint":
                lines.append(f"<li><code>owl:propertyDisjointWith</code> {first}</li>")
        lines.append(links(onto.property_links.get(pid, [])))
        properties.append(entry(iri, p["Label"], kind, "".join(lines)))

    title = meta.get("title") or "South Park ontology"
    source = meta.get("source_app")
    author = meta.get("source_author")
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}: the ontology</title>
<link rel="alternate" type="text/turtle" href="{e(turtle_name)}">
<style>
  body {{ font: 16px/1.5 system-ui, sans-serif; max-width: 56rem; margin: 2rem auto; padding: 0 1rem; color: #1b2733; background: #fbfcfd; }}
  h1 {{ font-size: 1.6rem; line-height: 1.2; }} h2 {{ margin-top: 2.2rem; border-bottom: 1px solid #d5dde5; padding-bottom: .2rem; }}
  h3 {{ margin: 1.4rem 0 .1rem; font-size: 1.05rem; }} h3 code {{ font-weight: 400; color: #51606f; }}
  code {{ font: 0.9em ui-monospace, SFMono-Regular, Menlo, monospace; overflow-wrap: anywhere; }}
  .iri {{ margin: 0; color: #51606f; font-size: .9rem; }} ul {{ margin: .3rem 0 0; }} section:target {{ background: #fff6d6; outline: 6px solid #fff6d6; }}
  @media (prefers-color-scheme: dark) {{ body {{ color: #e8eef4; background: #0f1823; }} h2 {{ border-color: #34465a; }} h3 code, .iri {{ color: #9fb0c2; }}
    a {{ color: #7bbcf2; }} section:target {{ background: #33300f; outline-color: #33300f; }} }}
</style>
</head>
<body>
<h1>{e(title)}: the ontology</h1>
<p>This is the namespace document of <code>{e(onto.namespace)}</code>. The ontology is held as rows of one rulebook and written
as OWL 2 by a tool; the whole of it, with the facts stated about each individual, is <a href="{e(turtle_name)}">{e(turtle_name)}</a>
(Turtle), ready for Protégé or a reasoner.</p>
<p>{f'It is a rebuild of <a href="{e(source)}">the explainer</a>' + (f' by {e(author)}' if author else '') + ', and is not the author’s own file. ' if source else ''}A
term her own Turtle model defines is used here under her IRI (<code>explainer:</code>); a term this rebuild coined is in this namespace
(<code>{e(onto.prefix)}:</code>) and linked, where one fits, to schema.org, FOAF or RELATIONSHIP. The project, its rulebook and its tests are at
<a href="https://github.com/EffortlessAPI/effortless-rulebooks/tree/main/rulebook-examples/talismans-southpark-ontology">github.com/EffortlessAPI/effortless-rulebooks</a>.</p>
<h2>Classes</h2>
{''.join(classes)}
<h2>Properties</h2>
{''.join(properties)}
<h2>Individuals</h2>
{''.join(individuals)}
</body>
</html>
"""


def main(argv) -> int:
    rulebook = of.read_rulebook(RULEBOOK)
    onto = ontology_owl._Ontology(rulebook, RULEBOOK.name)
    name = f"{onto.prefix or 'ontology'}.ttl"
    prefix = "https://effortlessapi.github.io/effortless-rulebooks/"
    if not onto.namespace.startswith(prefix):
        raise SystemExit(f"model_namespace is {onto.namespace}, which this repository's docs/ folder does not serve ({prefix}...)")
    folder = REPO / "docs" / onto.namespace[len(prefix):].rstrip("#/")
    wanted = {folder / name: ontology_owl.to_owl(rulebook), folder / "index.html": page(onto, name)}
    stale = [path for path, text in wanted.items() if not path.is_file() or path.read_text(encoding="utf-8") != text]
    if "--check" in argv:
        for path in stale:
            print(f"not current: {path.relative_to(REPO)} (python3 tools/publish-namespace.py)")
        return 1 if stale else 0
    folder.mkdir(parents=True, exist_ok=True)
    for path in stale:
        path.write_text(wanted[path], encoding="utf-8")
        print(f"written: {path.relative_to(REPO)}")
    if not stale:
        print(f"current: {folder.relative_to(REPO)}/")
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main(sys.argv[1:]))
    except of.OntologyFormError as error:
        raise SystemExit(str(error))
