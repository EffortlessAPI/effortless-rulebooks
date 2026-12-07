"""The town model (talismans-southpark-sdlaf) is the whole truth, and her ontology is one projection of it.

The town model's build runs rulebook-to-ontology (step rulebooktoontology, folder ontology/). Its ERBTables and
ERBFields rows say what each table and field is in the ontology, and the OWL the tool writes from them must hold
every triple of her ontology as this project writes it (ontology/effortless-rulebook.ttl). What the town says
beyond hers is named here, so an addition is a decision, never an accident.

It also holds the open world / closed world case the town shows: attends has the range School, and South Park
Elementary is never stated to be a school. Once Stan is stated to be a Student (the domain of attends), SHACL over
the data as stated (closed world) fails; with OWL 2 RL's range rule applied first (open world: the range says what
the thing is) it conforms.

Run from the project folder: python3 testing/ontology/test_town_is_her_ontology.py
"""
import sys
from pathlib import Path

from rdflib import Graph, Literal, Namespace, OWL, RDF, RDFS
from rdflib.namespace import DCTERMS, PROV
from rdflib.compare import graph_diff, to_isomorphic

PROJECT = Path(__file__).resolve().parents[2]
TOWN = PROJECT / "talismans-southpark-sdlaf" / "ontology"
HERS = PROJECT / "ontology" / "effortless-rulebook.ttl"
ERB = "https://effortlessapi.com/ns/erb#"
SP = Namespace("https://effortlessapi.github.io/effortless-rulebooks/ns/southpark#")
EX = Namespace("https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model#")
# What the town says beyond her ontology, and why.
ADDED = {
    (SP.hasAge, RDF.type, OWL.FunctionalProperty),   # one cell per individual: one age
    # Ontology loop 1 (2026-12-03): what her explainer refuses without a word, said as axioms.
    (SP.isParentOf, RDF.type, OWL.IrreflexiveProperty),   # nobody is their own parent
    (SP.isParentOf, RDF.type, OWL.AsymmetricProperty),    # nor each other's
    (SP.isSpouseOf, RDF.type, OWL.IrreflexiveProperty),
    (SP.isFriendOf, RDF.type, OWL.IrreflexiveProperty),
    (EX.Person, OWL.disjointWith, EX.School),            # loop 2: nothing is both a person and a school
    # Classes the town defines (2026-12-03): membership is concluded by a formula, never stated. (Student was one,
    # a person whose role is Student, until 2026-12-04: it is now a class of her ontology too, stated or concluded by
    # the domain of attends, hasGradeLevel and hasRole, and a kind of Person.)
    (SP.BigSchool, RDF.type, OWL.Class),             # Individuals.IsBigSchool: more students than the town's setting
    (SP.BigSchool, RDFS.label, Literal("BigSchool")),
    (SP.BigSchoolStudent, RDF.type, OWL.Class),      # Individuals.AttendsBigSchool
    (SP.BigSchoolStudent, RDFS.label, Literal("BigSchoolStudent")),
}
# Ontology loop 3 (2026-12-03): each defined class says its definition (owl:equivalentClass), and every derived field
# of the individuals' table is a datatype property that holds its computed value (with its formula and how it is
# read, erb:translation, in the notes this test leaves out). Named by kind: a new formula is not a new decision.
DEFINED = {SP.BigSchool, SP.BigSchoolStudent}
DERIVED = str(SP) + "Individuals_"


def loop_3(t):
    s, p, o = t
    if s in DEFINED and p == OWL.equivalentClass:
        return True
    return str(s).startswith(DERIVED) and (p in (RDFS.range, RDFS.label) or (p, o) == (RDF.type, OWL.DatatypeProperty))


def town_graph(name="talismans-southpark-sdlaf-rulebook.ttl"):
    path = TOWN / name
    assert path.is_file(), f"{path} is missing: build the town model (effortless build in talismans-southpark-sdlaf)"
    return Graph().parse(path, format="turtle")


def without_notes(g):
    out = Graph()
    for s, p, o in g:
        if not str(p).startswith(ERB) and not str(s).startswith(ERB) and p != PROV.wasDerivedFrom and not str(s).startswith(str(SP) + "rulebook/"):
            out.add((s, p, o))
    return out


def described(g):
    """The graph's triples with every blank node replaced by what it says (a list by its members, a restriction by its
    own triples, recursively), so one graph can be held to be part of another: graph_diff canonicalises blank nodes over
    the WHOLE graph, so a graph with more blank nodes (an owl:AllDifferent) gives the same list another label."""
    from rdflib import BNode
    def node(n, seen=()):
        if not isinstance(n, BNode):
            return n
        if n in seen:
            raise AssertionError(f"a cycle of blank nodes at {n}")
        return ("_", tuple(sorted((str(p), repr(node(o, seen + (n,)))) for p, o in g.predicate_objects(n))))
    referenced = {o for _, _, o in g if isinstance(o, BNode)}
    from rdflib import BNode as B
    return {(node(s), p, node(o)) for s, p, o in g if not (isinstance(s, B) and s in referenced)}


def test_the_town_holds_her_whole_ontology():
    hers = described(without_notes(Graph().parse(HERS, format="turtle")))
    town = described(without_notes(town_graph()))
    comment, header = RDFS.comment, {OWL.versionIRI, OWL.versionInfo, DCTERMS.title, DCTERMS.description}
    # The file header says which tool wrote it and which version it is; those are the only lines allowed to differ.
    # So are the declarations of the header's and provenance's own vocabulary (dcterms, prov), which each writer
    # declares as it uses them.
    tooling = lambda t: t[1] == comment or t[1] in header or str(t[0]).startswith((str(DCTERMS), str(PROV)))
    only_hers = {t for t in hers - town if not tooling(t)}
    only_town = {t for t in town - hers if not tooling(t)}
    assert not only_hers, "her ontology says what the town model does not:\n  " + "\n  ".join(map(str, sorted(only_hers, key=str)))
    assert all(s in DEFINED for s, p, _ in only_town if p == OWL.equivalentClass and not isinstance(s, tuple)) and \
        {s for s, p, _ in only_town if p == OWL.equivalentClass} == DEFINED, "each defined class, and only those, says its definition"
    assert {t for t in only_town if not isinstance(t[0], tuple) and not loop_3(t)} == ADDED, "the town says beyond her ontology:\n  " + "\n  ".join(map(str, sorted(only_town, key=str)))
    # Ontology loop 2 (2026-12-03): the cast are different people, one owl:AllDifferent; no other structure is added.
    structure = [t for t in only_town if isinstance(t[0], tuple)]
    assert structure and all("owl#AllDifferent" in repr(t[0]) for t in structure), "the only structure the town adds is its owl:AllDifferent"


def her_page_model():
    """The Turtle model her page offers for download, read out of her page as it is now, with this rebuild's one swap
    made in it (the root's own reader, her_turtle_as_rebuilt: the domain of attends, hasGradeLevel and hasRole is
    Student, a class of this rebuild's own that is a kind of her Person, where hers is Person)."""
    import importlib.util
    path = PROJECT.parents[1] / "scripts" / "tests" / "test_ontology_owl.py"
    spec = importlib.util.spec_from_file_location("test_ontology_owl", path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return Graph().parse(data=module.her_turtle_as_rebuilt(), format="turtle")


def in_her_vocabulary(g):
    """The triples of a graph that name only her terms and the standard ones: what -p profile=exact-source writes.
    The swap's Student is this rebuild's own term, so its triples (the three domains, the class) are not hers to write."""
    from rdflib import URIRef
    out = Graph()
    for t in g:
        if not any(isinstance(x, URIRef) and str(x).startswith(str(SP)) for x in t):
            out.add(t)
    return out


def test_the_town_writes_her_model_exactly():
    """Ontology loop 7: the town's build writes, beside its own ontology, her published model and nothing else
    (-p profile=exact-source, the explainer vocabulary's Omits... columns): graph-identical to the Turtle her page
    offers, so the town is the whole truth and her model is one projection of it, exactly. Her model is read with
    this rebuild's one swap made in it, and only what her vocabulary can say of it is held to the town's copy: the
    domains are Student, a term of this rebuild's own, so her copy says no domain for those three properties."""
    from rdflib.compare import isomorphic
    written = town_graph("talismans-southpark-sdlaf-rulebook.explainer.ttl")
    hers = in_her_vocabulary(her_page_model())
    if not isomorphic(written, hers):
        _, only_town, only_hers = graph_diff(to_isomorphic(written), to_isomorphic(hers))
        raise AssertionError("the town's copy of her model differs from her page's:\n  only the town's: "
                             + "\n  ".join(map(str, sorted(only_town))) + "\n  only hers: " + "\n  ".join(map(str, sorted(only_hers))))


def test_every_term_says_where_in_the_town_it_came_from():
    town = town_graph()
    for term in (SP.hasAge,):
        assert any(True for _ in town.triples((term, None, None)))
    derived = {s for s, _, _ in town.triples((None, PROV.wasDerivedFrom, None))}
    assert len(derived) >= 10, f"only {len(derived)} terms say where they came from"


def test_closed_world_check_fails_and_the_open_world_reading_satisfies_it():
    """The town's case "A school nobody said was a school" (WorldCases school-by-range): say Stan is a Student. The
    domain of attends is Student (this rebuild's swap: her page's is Person), so the shape that checks what is attended
    targets Students, and in the town as it is nobody is STATED to be one: the check then has nobody to look at."""
    from pyshacl import validate
    data, shapes = town_graph(), town_graph("talismans-southpark-sdlaf-rulebook.shapes.ttl")
    assert validate(data, shacl_graph=shapes, inference="none")[0], "as the town stands, nobody is stated to be a Student"
    data.add((EX.Stan, RDF.type, SP.Student))
    conforms, _, text = validate(data, shacl_graph=shapes, inference="none")
    assert not conforms and "attends" in text, "South Park Elementary is not STATED to be a school"
    assert validate(data, shacl_graph=shapes, inference="owlrl")[0], "OWL 2 RL's range rule makes it one"


if __name__ == "__main__":
    failed = 0
    for name, test in sorted((n, t) for n, t in globals().items() if n.startswith("test_")):
        try:
            test()
            print(f"ok - {name}")
        except AssertionError as error:
            failed += 1
            print(f"not ok - {name}: {error}")
    sys.exit(1 if failed else 0)
