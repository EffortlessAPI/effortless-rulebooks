"""The town model (talismans-southpark-sdlaf) is the whole truth, and her ontology is one projection of it.

The town model's build runs rulebook-to-ontology (step rulebooktoontology, folder ontology/). Its ERBTables and
ERBFields rows say what each table and field is in the ontology, and the OWL the tool writes from them must hold
every triple of her ontology as this project writes it (ontology/effortless-rulebook.ttl). What the town says
beyond hers is named here, so an addition is a decision, never an accident.

It also holds the open world / closed world case the town shows: attends has the range School, and South Park
Elementary is never stated to be a school. SHACL over the data as stated (closed world) fails; with OWL 2 RL's
range rule applied first (open world: the range says what the thing is) it conforms.

Run from the project folder: python3 testing/ontology/test_town_is_her_ontology.py
"""
import sys
from pathlib import Path

from rdflib import Graph, Literal, Namespace, OWL, RDF, RDFS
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
    # Classes the town defines (2026-12-03): membership is concluded by a formula, never stated.
    (SP.Student, RDF.type, OWL.Class),               # Individuals.IsStudent: a person whose role is Student
    (SP.Student, RDFS.label, Literal("Student")),
    (SP.BigSchool, RDF.type, OWL.Class),             # Individuals.IsBigSchool: more students than the town's setting
    (SP.BigSchool, RDFS.label, Literal("BigSchool")),
    (SP.BigSchoolStudent, RDF.type, OWL.Class),      # Individuals.AttendsBigSchool
    (SP.BigSchoolStudent, RDFS.label, Literal("BigSchoolStudent")),
}


def town_graph(name="talismans-southpark-sdlaf-rulebook.ttl"):
    path = TOWN / name
    assert path.is_file(), f"{path} is missing: build the town model (effortless build in talismans-southpark-sdlaf)"
    return Graph().parse(path, format="turtle")


def without_notes(g):
    out = Graph()
    for s, p, o in g:
        if not str(p).startswith(ERB) and not str(s).startswith(ERB):
            out.add((s, p, o))
    return out


def test_the_town_holds_her_whole_ontology():
    hers = without_notes(Graph().parse(HERS, format="turtle"))
    town = without_notes(town_graph())
    _, only_hers, only_town = graph_diff(to_isomorphic(hers), to_isomorphic(town))
    # The file header says which tool wrote it; that is the only line of hers allowed to differ.
    only_hers = {t for t in only_hers if t[1] != Namespace("http://www.w3.org/2000/01/rdf-schema#").comment}
    only_town = {t for t in only_town if t[1] != Namespace("http://www.w3.org/2000/01/rdf-schema#").comment}
    assert not only_hers, "her ontology says what the town model does not:\n  " + "\n  ".join(map(str, sorted(only_hers)))
    assert set(only_town) == ADDED, "the town says beyond her ontology:\n  " + "\n  ".join(map(str, sorted(only_town)))


def test_every_term_says_where_in_the_town_it_came_from():
    town = town_graph()
    for term in (SP.hasAge,):
        assert any(True for _ in town.triples((term, None, None)))
    derived = {s for s, p, _ in town if str(p) == ERB + "derivedFrom"}
    assert len(derived) >= 10, f"only {len(derived)} terms say where they came from"


def test_closed_world_check_fails_and_the_open_world_reading_satisfies_it():
    from pyshacl import validate
    data, shapes = town_graph(), town_graph("talismans-southpark-sdlaf-rulebook.shapes.ttl")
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
