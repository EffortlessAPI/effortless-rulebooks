#!/usr/bin/env python3
"""A rulebook in the ontology form is real OWL, both ways.

orchestration/ontology_owl.py writes an ontology-form rulebook (Jessica Talisman's South
Park model, rulebook-examples/talismans-southpark-ontology) as the OWL 2 an ontologist
opens, and lays such a file back over the rulebook. The two tools in effortless-tools/
call it: oss-ontology-rulebook-to-owl and oss-owl-to-ontology-rulebook.

What holds here:

* The export of the South Park rulebook is RDF, and holds EVERY statement of the Turtle
  model her own page offers for download, with the rebuild's one swap made in it (the
  domain of attends, hasGradeLevel and hasRole is Student, not Person: her_turtle_as_rebuilt).
  Her page is downloaded each run (her file is not copied into the repo), so a change to
  her page fails here and says what changed.
* The export laid back over the rulebook gives the rulebook back: its things, properties,
  axioms, vocabulary links and stated facts unchanged.
* Each kind of row is the OWL it should be (a small hand-made ontology shows each line of
  the mapping), and a file edited by hand is the matching change of the rows.
* What the model cannot hold is refused in words, one line per axiom, and the file is then
  refused whole unless the caller asks for the rest; an annotation with no place is listed
  and does not stop the import. No statement of a file is left without a line.
* With `switched`, only the axioms of the rules that are switched on are written.
* The two tools work under the CLI's script contract.

    python3 scripts/tests/test_ontology_owl.py        (or pytest)

Needs rdflib (pip install rdflib) and, for the first test, curl and the network.
"""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(REPO / "orchestration"))
import ontology_form as of  # noqa: E402
import ontology_owl as oo  # noqa: E402

import rdflib  # noqa: E402
import rdflib.compare  # noqa: E402
from rdflib import Literal, URIRef  # noqa: E402
from rdflib.namespace import OWL, RDF, RDFS, XSD  # noqa: E402

HER_PAGE = "https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/"


def south_park() -> dict:
    return of.load_template()


def graph(turtle: str) -> rdflib.Graph:
    g = rdflib.Graph()
    g.parse(data=turtle, format="turtle")
    return g


def her_turtle() -> str:
    """The Turtle model her page offers for download, read out of the page as it is now."""
    if not shutil.which("curl"):
        raise AssertionError("curl is needed to download her page")
    done = subprocess.run(["curl", "-sS", "--fail", "--location", "--max-time", "120", HER_PAGE], capture_output=True)
    if done.returncode != 0:
        raise AssertionError(f"Could not download her page ({HER_PAGE}): {done.stderr.decode('utf-8', 'replace').strip()}")
    html = done.stdout.decode("utf-8")
    scripts = re.findall(r"<script(?![^>]*src=)[^>]*>([\s\S]*?)</script>", html)
    script = next((s for s in scripts if "function reason()" in s), None)
    if script is None:
        raise AssertionError("Her page changed: no inline script defines reason()")
    found = re.search(r'var MODEL_TURTLE = ("(?:[^"\\]|\\.)*");', script)
    if found is None:
        raise AssertionError("Her page changed: its script no longer holds the Turtle model it offers "
                             "for download (var MODEL_TURTLE)")
    return json.loads(found.group(1))


# The one place the South Park rebuild says something her model does not (owner, 2026-12-04: "on OUR end we want to
# just BASICALLY search/replace person<->student - since that just tells the story better"). Her model gives attends,
# hasGradeLevel and hasRole the domain Person; the rebuild gives them the domain Student, a class of its own (its own
# namespace, never hers) that is a kind of her Person, and Person is only ever stated. Her page's tab-1 footer in the
# rebuild says so (PageTexts footer-swap); testing/her-app/lib.mjs withStudentDomain makes the same swap in her
# page's script. A swap that no longer finds its text fails: her model changed.
HER_PERSON_DOMAIN = "rdfs:domain :Person ;"


def her_turtle_as_rebuilt() -> str:
    """Her page's Turtle model with the rebuild's one swap made in it: the domain of attends, hasGradeLevel and
    hasRole is Student (in the rebuild's namespace, __meta__ model_namespace), and Student is a class, a kind of
    her Person."""
    text = her_turtle()
    if text.count(HER_PERSON_DOMAIN) != 3:
        raise AssertionError(f"Her page changed: its model no longer says {HER_PERSON_DOMAIN!r} of exactly three properties")
    namespace = {r["MetaKey"]: r.get("StringValue") for r in south_park()["__meta__"]["data"]}["model_namespace"]
    return (f"@prefix southpark: <{namespace}> .\n"
            + text.replace(HER_PERSON_DOMAIN, "rdfs:domain southpark:Student ;")
            + '\nsouthpark:Student a owl:Class ;\n    rdfs:label "Student" ;\n    rdfs:subClassOf :Person .\n')


def stored(table: dict) -> dict:
    key = table["schema"][0]["name"]
    return {row[key]: of._stored_row(table, row) for row in table["data"]}


class HerOwnModelIsInOurs(unittest.TestCase):
    def test_the_export_holds_every_statement_of_the_model_her_page_offers(self):
        ours = graph(oo.to_owl(south_park()))
        hers = graph(her_turtle_as_rebuilt())      # with the rebuild's one swap: Student is the domain (above)
        self.assertGreater(len(hers), 10, "her Turtle model is nearly empty: her page changed")
        missing = sorted(" ".join(hers.namespace_manager.normalizeUri(x) if isinstance(x, URIRef) else x.n3()
                                  for x in t) for t in hers if t not in ours)
        self.assertEqual(missing, [], "Her page's own Turtle model says these, and the rulebook's OWL does not. "
                                      "Either her page changed or the rulebook did:\n  " + "\n  ".join(missing))

    def test_the_export_is_an_ontology_in_its_own_namespace_with_her_terms_under_her_iris(self):
        book = south_park()
        meta = {r["MetaKey"]: r["StringValue"] for r in book["__meta__"]["data"]}
        g = graph(oo.to_owl(book))
        ontology = URIRef(meta["model_iri"])
        self.assertIn((ontology, RDF.type, OWL.Ontology), g)
        mine, hers = rdflib.Namespace(meta["model_namespace"]), rdflib.Namespace(HER_PAGE + "model#")
        self.assertIn((mine.isParentOf, OWL.inverseOf, mine.isChildOf), g)
        self.assertIn((mine.isAncestorOf, RDF.type, OWL.TransitiveProperty), g)
        self.assertIn((mine.isParentOf, RDFS.subPropertyOf, mine.isAncestorOf), g)
        self.assertIn((hers.Stan, RDF.type, hers.Person), g)
        # A term her model defines is written with her IRI and no other.
        self.assertEqual(list(g.triples((mine.Person, None, None))) + list(g.triples((mine.Stan, None, None))), [])
        # Every outside term a link names is declared, so the file stays OWL 2 DL.
        for s, p, x in g.triples((None, RDFS.subPropertyOf, None)):
            if isinstance(x, URIRef):
                self.assertTrue({OWL.ObjectProperty, OWL.DatatypeProperty} & set(g.objects(x, RDF.type)), x)


class SouthParkComesBack(unittest.TestCase):
    def setUp(self):
        self.book = south_park()
        self.turtle = oo.to_owl(self.book)

    def test_the_export_laid_over_the_rulebook_is_the_rulebook(self):
        back, report = oo.from_owl(self.turtle, self.book)
        self.assertEqual(report, {"refused": [], "ignored": [], "changes": {}})
        for name in ("Things", "Properties", "PropertyAxioms", "Statements", "Vocabularies", "VocabularyLinks"):
            self.assertEqual(stored(back[name]), stored(self.book[name]), name)
        self.assertEqual(of.canonical(back), of.canonical(self.book))

    def test_an_edit_in_the_file_is_the_matching_change_of_the_rows(self):
        meta = {r["MetaKey"]: r["StringValue"] for r in self.book["__meta__"]["data"]}
        p = meta["model_prefix"]
        graphs = self.book["Graphs"]["data"][0]
        # The rulebook file is version 1, whatever town was last made the starting point (until 2026-12-14 this edited
        # Marvin's line, and Marvin left town). So the new fact is stated of the first individual the file names, whoever
        # that is, in a statement of its own before that individual's block.
        subject = next(line.split(" ")[0] for line in self.turtle.split("\n") if " a owl:NamedIndividual" in line)
        parent = subject.split(":")[1]
        edited = self.turtle.replace(
            f'{subject} a owl:NamedIndividual', f'{subject} {p}:isParentOf {p}:Jimbo .\n\n{subject} a owl:NamedIndividual', 1) + f"""
{p}:Jimbo a owl:NamedIndividual ; rdfs:label "Jimbo" ; {p}:isRelatedTo {p}:Randy .
{p}:isRelatedTo a owl:ObjectProperty, owl:TransitiveProperty, owl:SymmetricProperty ; rdfs:label "is related to" .
{p}:isChildOf rdfs:subPropertyOf {p}:isRelatedTo .
"""
        self.assertNotEqual(edited[:len(self.turtle)], self.turtle, "the fact to edit was not found in the export")
        back, report = oo.from_owl(edited, self.book)
        self.assertEqual(report["refused"], [])
        self.assertEqual(report["changes"], {
            "Things": {"added": ["Jimbo"], "removed": [], "changed": []},
            "Properties": {"added": ["isRelatedTo"], "removed": [], "changed": []},
            "PropertyAxioms": {"added": ["subproperty:isChildOf~isRelatedTo"], "removed": [], "changed": []},
            "Statements": {"added": sorted(["Jimbo|isRelatedTo|Randy", f"{parent}|isParentOf|Jimbo"]), "removed": [], "changed": []}})
        related = stored(back["Properties"])["isRelatedTo"]
        self.assertEqual((related["PropertyKind"], related["Label"], related["IsTransitive"], related["IsSymmetric"],
                          related["HasOneCurrentValue"]), ("object", "is related to", True, True, False))
        fact = stored(back["Statements"])[f"{parent}|isParentOf|Jimbo"]
        # Stated at the rulebook's own next numbers: its computed values, never a count made here.
        self.assertEqual((fact["IsStated"], fact["IsListed"]), (True, True))
        self.assertIn(fact["ActivationSeq"], (graphs["NextActivationSeq"], graphs["NextActivationSeq"] + 1))
        # A fact the file no longer states is switched off and stays in the page's list.
        gone = self.turtle.replace(f"    {p}:isSpouseOf {p}:Sharon .", "    rdfs:comment \"\" .")
        self.assertNotEqual(gone, self.turtle)
        back, report = oo.from_owl(gone, self.book)
        self.assertEqual(report["changes"], {"Statements": {"added": [], "removed": [], "changed": ["Randy|isSpouseOf|Sharon"]}})
        self.assertIs(stored(back["Statements"])["Randy|isSpouseOf|Sharon"]["IsStated"], False)
        self.assertEqual(len(report["ignored"]), 1)

    def test_the_command_line_writes_and_reads_the_file(self):
        hub = of.TEMPLATE
        run = lambda *args: subprocess.run([sys.executable, str(REPO / "orchestration/ontology_owl.py"), *map(str, args)],
                                           capture_output=True, text=True)
        with tempfile.TemporaryDirectory() as tmp:
            tmp = Path(tmp)
            done = run("export", hub, tmp / "town.ttl")
            self.assertEqual(done.returncode, 0, done.stderr)
            self.assertEqual((tmp / "town.ttl").read_text(encoding="utf-8"), self.turtle)
            done = run("import", tmp / "town.ttl", hub, tmp / "back.json")
            self.assertEqual((done.returncode, done.stdout.strip()), (0, "{}"), done.stderr)
            self.assertEqual(of.read_rulebook(tmp / "back.json"), self.book)
            self.assertEqual(subprocess.run([sys.executable, str(REPO / "scripts/rulebook_layout.py"), "--check",
                                             str(tmp / "back.json")], capture_output=True).returncode, 0)
            subject = next(line.split(" ")[0] for line in self.turtle.split("\n") if " a owl:NamedIndividual" in line)
            (tmp / "more.ttl").write_text(self.turtle + f"\n{subject} owl:sameAs {subject} .\n")
            refused = run("import", tmp / "more.ttl", hub, tmp / "never.json")
            self.assertEqual(refused.returncode, 1)
            self.assertIn("two names for one thing", refused.stderr)
            self.assertFalse((tmp / "never.json").exists())


# ---------------------------------------------------------------------------------------
# A small ontology made by hand, in the ontology form: every table the mapping reads, with the
# computed values a build would give (which facts are in effect, the next numbers).

def field(name, datatype="string", kind="raw", related=None, nullable=True):
    f = {"name": name, "datatype": datatype, "type": kind, "nullable": nullable, "Description": name}
    if related:
        f["RelatedTo"] = related
    if kind == "calculated":
        f["formula"] = "=1"
    return f


TINY_NS = "http://example.org/zoo-town#"
ZOO_NS = "http://example.org/zoo#"


def tiny() -> dict:
    def prop(pid, kind, order, **more):
        row = {"PropertyId": pid, "Label": more.pop("Label", pid), "PropertyKind": kind, "Datatype": None,
               "HasOneCurrentValue": False, "IsSymmetric": False, "IsTransitive": False, "DomainClass": None,
               "RangeClass": None, "SortOrder": order}
        row.update(more)
        return row

    def fact(order, subject, pid, obj=None, value=None, in_effect=True):
        return {"StatementId": of.statement_id(subject, pid, obj, value), "Graph": "g", "Subject": subject, "Property": pid,
                "ObjectThing": obj, "ObjectValue": value, "IsListed": True, "IsBuiltIn": False, "IsDetail": False,
                "IsStated": in_effect, "ActivationSeq": order if in_effect else 0, "SortOrder": order, "IsInEffect": in_effect}

    def axiom(aid, kind, pid, first, second=None):
        return {"PropertyAxiomId": aid, "Kind": kind, "Property": pid, "First": first, "Second": second}

    def link(thing, pid, relation, local):
        return {"VocabularyLinkId": f"{thing or pid}~zoo:{local}", "Thing": thing, "Property": pid, "Relation": relation,
                "Vocabulary": "zoo", "LocalName": local, "SortOrder": 0}

    kinds = [("inverse", "inverse"), ("symmetric", "symmetric"), ("transitive", "transitive"), ("subproperty", "subproperty"),
             ("chain", "chain"), ("domain", "domain"), ("range", "domain"), ("disjoint", "disjoint")]
    return {name: ({"Description": f"The town's {name}.", **table} if isinstance(table, dict) else table)
            for name, table in _tiny_tables(prop, fact, axiom, link, kinds).items()}


def _tiny_tables(prop, fact, axiom, link, kinds) -> dict:
    return {
        "Name": "A zoo town",
        "__meta__": {"schema": [field("MetaKey", nullable=False), field("Name", kind="calculated"), field("ValueType"),
                                field("StringValue"), field("JsonValue")],
                     "data": [{"MetaKey": k, "ValueType": "string", "StringValue": v, "JsonValue": None, "Name": k}
                              for k, v in (("title", "A zoo town"), ("model_namespace", TINY_NS),
                                           ("model_iri", TINY_NS.rstrip("#")), ("model_prefix", "town"))]},
        "Graphs": {"schema": [field("GraphId", nullable=False), field("Label"),
                              field("NextActivationSeq", "integer", "calculated"), field("NextListedSortOrder", "integer", "calculated")],
                   "data": [{"GraphId": "g", "Label": "A zoo town", "NextActivationSeq": 50, "NextListedSortOrder": 50}]},
        "Rules": {"schema": [field("RuleId", nullable=False), field("Label"), field("IsEnabled", "boolean")],
                  "data": [{"RuleId": r, "Label": r, "IsEnabled": False} for r in sorted({rule for _, rule in kinds})]},
        "FiringKinds": {"schema": [field("FiringKindId", nullable=False), field("Rule", kind="relationship", related="Rules")],
                        "data": [{"FiringKindId": k, "Rule": rule} for k, rule in kinds]},
        "Things": {"schema": [field("ThingId", nullable=False), field("Label"), field("Kind"), field("SortOrder", "integer"),
                              field("Portrait", kind="relationship", related="Portraits")],
                   "data": [{"ThingId": tid, "Label": label, "Kind": kind, "SortOrder": i + 1, "Portrait": portrait}
                            for i, (tid, label, kind, portrait) in enumerate([
                                ("Animal", "Animal", "class", None), ("Place", "Place", "class", None),
                                ("Rex", "Rex", "individual", "rex"), ("Fido", 'Fi "the" do', "individual", None),
                                ("Park", "The park", "individual", None), ("Mr Whiskers", "Mr Whiskers", "individual", None)])]},
        "Portraits": {"schema": [field("PortraitId", nullable=False), field("Page")],
                      "data": [{"PortraitId": "rex", "Page": "http://example.org/pages/rex"}]},
        "Properties": {"schema": [field("PropertyId", nullable=False), field("Label", nullable=False), field("PropertyKind"),
                                  field("Datatype"), field("HasOneCurrentValue", "boolean", nullable=False),
                                  field("IsSymmetric", "boolean", nullable=False), field("IsTransitive", "boolean", nullable=False),
                                  field("DomainClass", kind="relationship", related="Things"),
                                  field("RangeClass", kind="relationship", related="Things"),
                                  field("SortOrder", "integer", nullable=False)],
                       "data": [
                           prop("chases", "object", 1), prop("isChasedBy", "object", 2, Label="is chased by"),
                           prop("knows", "object", 3, IsSymmetric=True, IsTransitive=True),
                           prop("likes", "object", 4), prop("isLikedBy", "object", 5),
                           prop("follows", "object", 6),
                           prop("livesIn", "object", 7, DomainClass="Animal", RangeClass="Place"),
                           prop("hasWeight", "datatype", 8, Datatype="xsd:decimal", HasOneCurrentValue=True, DomainClass="Animal"),
                           prop("nickname", "datatype", 9, Datatype="xsd:string"),
                           prop("isA", "type", 10)]},
        "PropertyAxioms": {"schema": [field("PropertyAxiomId", nullable=False), field("Kind", kind="relationship", related="FiringKinds"),
                                      field("Property", kind="relationship", related="Properties"),
                                      field("First", kind="relationship", related="Properties"),
                                      field("Second", kind="relationship", related="Properties")],
                           "data": [axiom("inverse:chases", "inverse", "chases", "isChasedBy"),
                                    axiom("inverse:isChasedBy", "inverse", "isChasedBy", "chases"),
                                    axiom("inverse:likes", "inverse", "likes", "isLikedBy"),          # one way only
                                    axiom("subproperty:chases~knows", "subproperty", "chases", "knows"),
                                    axiom("chain:follows", "chain", "follows", "chases", "chases"),
                                    axiom("disjoint:chases~likes", "disjoint", "chases", "likes")]},
        "Statements": {"schema": [field("StatementId", nullable=False), field("Graph"),
                                  field("Subject", kind="relationship", related="Things"),
                                  field("Property", kind="relationship", related="Properties"),
                                  field("ObjectThing", kind="relationship", related="Things"), field("ObjectValue"),
                                  field("IsListed", "boolean"), field("IsBuiltIn", "boolean"), field("IsDetail", "boolean"),
                                  field("IsStated", "boolean"), field("ActivationSeq", "integer"), field("SortOrder", "integer"),
                                  field("IsInEffect", "boolean", "calculated")],
                       "data": [fact(1, "Rex", "chases", "Fido"), fact(2, "Rex", "isA", "Animal"),
                                fact(3, "Rex", "livesIn", "Park"), fact(4, "Rex", "hasWeight", value="12.5"),
                                fact(5, "Fido", "nickname", value='Fi "the" do'), fact(6, "Rex", "likes", "Animal"),
                                fact(7, "Fido", "chases", "Rex", in_effect=False),
                                fact(8, "Mr Whiskers", "isChasedBy", "Rex")]},
        "Firings": {"schema": [field("FiringId", nullable=False)], "data": []},
        "DisjointChecks": {"schema": [field("DisjointCheckId", nullable=False)], "data": []},
        "Vocabularies": {"schema": [field("VocabularyId", nullable=False), field("Label"), field("Namespace"), field("Homepage"),
                                    field("SortOrder", "integer")],
                         "data": [{"VocabularyId": "zoo", "Label": "The zoo vocabulary", "Namespace": ZOO_NS, "Homepage": None, "SortOrder": 1}]},
        "VocabularyLinks": {"schema": [field("VocabularyLinkId", nullable=False), field("Thing", kind="relationship", related="Things"),
                                       field("Property", kind="relationship", related="Properties"), field("Relation"),
                                       field("Vocabulary", kind="relationship", related="Vocabularies"), field("LocalName"),
                                       field("SortOrder", "integer")],
                            "data": [link("Animal", None, "is", "Animal"), link("Rex", None, "is", "Rex"),
                                     link("Animal", None, "rdfs:subClassOf", "LivingThing"),
                                     link("Place", None, "owl:equivalentClass", "Location"),
                                     link(None, "chases", "rdfs:subPropertyOf", "pursues"),
                                     link(None, "hasWeight", "owl:equivalentProperty", "mass")]},
    }


TOWN, ZOO = rdflib.Namespace(TINY_NS), rdflib.Namespace(ZOO_NS)


class EachRowIsItsOwl(unittest.TestCase):
    def setUp(self):
        self.book = tiny()
        self.turtle = oo.to_owl(self.book)
        self.g = graph(self.turtle)

    def has(self, *triples):
        for t in triples:
            self.assertIn(t, self.g, self.turtle)

    def test_the_ontology_and_its_prefixes(self):
        self.has((URIRef(TINY_NS.rstrip("#")), RDF.type, OWL.Ontology),
                 (URIRef(TINY_NS.rstrip("#")), RDFS.label, Literal("A zoo town")))
        self.assertIn(f"@prefix town: <{TINY_NS}> .", self.turtle)
        self.assertIn(f"@prefix zoo: <{ZOO_NS}> .", self.turtle)
        self.assertEqual(oo.to_owl(tiny()), self.turtle, "the same rows must give the same file")

    def test_things(self):
        self.has((ZOO.Animal, RDF.type, OWL.Class), (TOWN.Place, RDF.type, OWL.Class), (TOWN.Place, RDFS.label, Literal("Place")),
                 (ZOO.Rex, RDF.type, OWL.NamedIndividual), (TOWN.Fido, RDFS.label, Literal('Fi "the" do')),
                 (ZOO.Rex, RDFS.seeAlso, URIRef("http://example.org/pages/rex")),
                 # A name that is not a plain word is still one IRI, and reads back as the name.
                 (URIRef(TINY_NS + "Mr%20Whiskers"), RDF.type, OWL.NamedIndividual))
        # A term that IS an outside term has that IRI and no other.
        self.assertEqual(list(self.g.triples((TOWN.Animal, None, None))) + list(self.g.triples((TOWN.Rex, None, None))), [])
        # A class a fact is about is also an individual (punning); another class is not.
        self.has((ZOO.Animal, RDF.type, OWL.NamedIndividual))
        self.assertNotIn((TOWN.Place, RDF.type, OWL.NamedIndividual), self.g)

    def test_properties(self):
        self.has((TOWN.chases, RDF.type, OWL.ObjectProperty), (TOWN.chases, RDFS.label, Literal("chases")),
                 (TOWN.knows, RDF.type, OWL.SymmetricProperty), (TOWN.knows, RDF.type, OWL.TransitiveProperty),
                 (TOWN.livesIn, RDFS.domain, ZOO.Animal), (TOWN.livesIn, RDFS.range, TOWN.Place),
                 (TOWN.hasWeight, RDF.type, OWL.DatatypeProperty), (TOWN.hasWeight, RDFS.range, XSD.decimal),
                 (TOWN.hasWeight, RDFS.domain, ZOO.Animal), (TOWN.nickname, RDFS.range, XSD.string))
        self.assertNotIn((TOWN.chases, RDF.type, OWL.SymmetricProperty), self.g)
        # The property that states the class is rdf:type itself.
        self.assertEqual(list(self.g.triples((TOWN.isA, None, None))), [])
        self.assertEqual(list(self.g.triples((None, TOWN.isA, None))), [])

    def test_axioms(self):
        self.has((TOWN.chases, OWL.inverseOf, TOWN.isChasedBy), (TOWN.isChasedBy, OWL.inverseOf, TOWN.chases),
                 (TOWN.chases, RDFS.subPropertyOf, TOWN.knows), (TOWN.chases, OWL.propertyDisjointWith, TOWN.likes))
        chain = self.g.value(TOWN.follows, OWL.propertyChainAxiom)
        self.assertEqual(list(rdflib.collection.Collection(self.g, chain)), [TOWN.chases, TOWN.chases])
        # A one-way inverse row says less than owl:inverseOf, which holds both ways.
        self.assertNotIn((TOWN.likes, OWL.inverseOf, TOWN.isLikedBy), self.g)
        one_way = [x for x in self.g.objects(TOWN.likes, RDFS.subPropertyOf) if isinstance(x, rdflib.BNode)]
        self.assertEqual([self.g.value(x, OWL.inverseOf) for x in one_way], [TOWN.isLikedBy])

    def test_links_to_an_outside_vocabulary(self):
        self.has((ZOO.Animal, RDFS.subClassOf, ZOO.LivingThing), (ZOO.LivingThing, RDF.type, OWL.Class),
                 (TOWN.Place, OWL.equivalentClass, ZOO.Location), (ZOO.Location, RDF.type, OWL.Class),
                 (TOWN.chases, RDFS.subPropertyOf, ZOO.pursues), (ZOO.pursues, RDF.type, OWL.ObjectProperty),
                 (TOWN.hasWeight, OWL.equivalentProperty, ZOO.mass), (ZOO.mass, RDF.type, OWL.DatatypeProperty))

    def test_facts_in_effect_and_no_others(self):
        self.has((ZOO.Rex, TOWN.chases, TOWN.Fido), (ZOO.Rex, RDF.type, ZOO.Animal), (ZOO.Rex, TOWN.livesIn, TOWN.Park),
                 (ZOO.Rex, TOWN.hasWeight, Literal("12.5", datatype=XSD.decimal)),
                 (TOWN.Fido, TOWN.nickname, Literal('Fi "the" do', datatype=XSD.string)),
                 (ZOO.Rex, TOWN.likes, ZOO.Animal))
        self.assertNotIn((TOWN.Fido, TOWN.chases, ZOO.Rex), self.g)       # stated once, not in effect

    def test_it_comes_back(self):
        back, report = oo.from_owl(self.turtle, self.book)
        self.assertEqual(report, {"refused": [], "ignored": [], "changes": {}})
        self.assertEqual(of.canonical(back), of.canonical(self.book))

    def test_what_cannot_be_written_is_refused_by_name(self):
        def broken(change, message):
            book = tiny()
            change(book)
            with self.assertRaisesRegex(of.OntologyFormError, message):
                oo.to_owl(book)

        def rows(book, table, key):
            return {r[book[table]["schema"][0]["name"]]: r for r in book[table]["data"]}[key]

        broken(lambda b: b["__meta__"]["data"].pop(1), "no __meta__ row model_namespace")
        broken(lambda b: [r.pop("IsInEffect") for r in b["Statements"]["data"]], "no IsInEffect value: build the ontology rulebook first")
        broken(lambda b: rows(b, "Statements", "Rex|hasWeight|12.5").update(ObjectValue="heavy"), "'heavy' is not a valid xsd:decimal")
        broken(lambda b: rows(b, "VocabularyLinks", "chases~zoo:pursues").update(Relation="skos:exactMatch"),
               "'skos:exactMatch' is not one this can write for a property")
        broken(lambda b: rows(b, "VocabularyLinks", "Rex~zoo:Rex").update(Relation="rdfs:subClassOf"),
               "not one this can write for an individual")
        broken(lambda b: rows(b, "VocabularyLinks", "Rex~zoo:Rex").update(LocalName="Animal"), "would both be written")
        broken(lambda b: rows(b, "Properties", "hasWeight").update(Datatype="erb:money"), "datatype 'erb:money'")
        broken(lambda b: rows(b, "Properties", "nickname").update(IsTransitive=True), "holds values and is marked IsTransitive")
        broken(lambda b: rows(b, "PropertyAxioms", "chain:follows").update(Second="nickname"), "between properties that link two things")
        broken(lambda b: rows(b, "Statements", "Rex|isA|Animal").update(ObjectThing="Fido"), "which is not a class")
        broken(lambda b: rows(b, "Vocabularies", "zoo").update(VocabularyId="owl"), "would name two namespaces")


class OnlyTheRulesThatAreSwitchedOn(unittest.TestCase):
    AXIOMS = {
        "inverse": [(TOWN.chases, OWL.inverseOf, TOWN.isChasedBy)],
        "symmetric": [(TOWN.knows, RDF.type, OWL.SymmetricProperty)],
        "transitive": [(TOWN.knows, RDF.type, OWL.TransitiveProperty)],
        "subproperty": [(TOWN.chases, RDFS.subPropertyOf, TOWN.knows)],
        "chain": [],        # a list: counted below
        "domain": [(TOWN.livesIn, RDFS.domain, ZOO.Animal), (TOWN.livesIn, RDFS.range, TOWN.Place), (TOWN.hasWeight, RDFS.domain, ZOO.Animal)],
        "disjoint": [(TOWN.chases, OWL.propertyDisjointWith, TOWN.likes)],
    }

    def switched(self, *on):
        book = tiny()
        for rule in book["Rules"]["data"]:
            rule["IsEnabled"] = rule["RuleId"] in on
        return graph(oo.to_owl(book, switched=True))

    def test_each_rule_writes_its_own_axioms_and_no_other(self):
        whole = graph(oo.to_owl(tiny()))
        nothing = self.switched()
        for rule, triples in self.AXIOMS.items():
            g = self.switched(rule)
            for other, theirs in self.AXIOMS.items():
                for t in theirs:
                    self.assertEqual(t in g, other == rule, (rule, t))
            self.assertEqual(len(list(g.triples((None, OWL.propertyChainAxiom, None)))), 1 if rule == "chain" else 0, rule)
            self.assertEqual(len(list(g.triples((None, OWL.inverseOf, None)))), 3 if rule == "inverse" else 0, rule)
        # Declarations, labels, links to outside vocabularies, the datatype of a value and the facts are always written.
        for t in [(TOWN.chases, RDF.type, OWL.ObjectProperty), (TOWN.chases, RDFS.label, Literal("chases")),
                  (TOWN.chases, RDFS.subPropertyOf, ZOO.pursues), (TOWN.hasWeight, RDFS.range, XSD.decimal),
                  (ZOO.Rex, TOWN.chases, TOWN.Fido), (ZOO.Rex, RDF.type, ZOO.Animal)]:
            self.assertIn(t, nothing)
        self.assertTrue(rdflib.compare.isomorphic(self.switched(*self.AXIOMS), whole))
        self.assertLess(len(nothing), len(whole))

    def test_a_rule_the_rulebook_does_not_have_is_said(self):
        book = tiny()
        book["FiringKinds"]["data"] = [k for k in book["FiringKinds"]["data"] if k["FiringKindId"] != "transitive"]
        with self.assertRaisesRegex(of.OntologyFormError, "no rule for transitive"):
            oo.to_owl(book, switched=True)
        oo.to_owl(book)      # the whole ontology does not ask


class WhatTheModelCannotHoldIsSaid(unittest.TestCase):
    def setUp(self):
        self.book = tiny()
        self.turtle = oo.to_owl(self.book)

    def refused(self, more, *messages, base=None):
        with self.assertRaises(oo.OwlRefused) as raised:
            oo.from_owl(self.turtle + "\n" + more + "\n", base or self.book)
        lines = raised.exception.report["refused"]
        for message in messages:
            self.assertTrue(any(re.search(message, line) for line in lines), f"no refusal says {message!r}:\n" + "\n".join(lines))
        return raised.exception.report

    def test_each_thing_it_cannot_hold_has_its_line(self):
        self.refused("town:Place rdfs:subClassOf zoo:Animal .", "no rule between two of the ontology's own classes")
        self.refused("town:Place rdfs:subClassOf [ a owl:Restriction ; owl:onProperty town:chases ; owl:someValuesFrom zoo:Animal ] .",
                     "Place rdfs:subClassOf a restriction")
        self.refused("town:Place rdfs:subClassOf [ a owl:Restriction ; owl:onProperty town:chases ; owl:maxCardinality 1 ] .",
                     "a restriction")
        self.refused("town:Place owl:equivalentClass [ a owl:Class ; owl:unionOf ( zoo:Animal town:Place ) ] .", "a class expression")
        self.refused("town:stalks a owl:ObjectProperty ; owl:propertyChainAxiom ( town:chases town:chases town:chases ) .",
                     "stalks has a property chain of 3 links")
        self.refused("town:follows owl:propertyChainAxiom ( town:likes town:likes ) .", "second property chain")
        self.refused("zoo:Rex owl:sameAs town:Fido .", "two names for one thing")
        self.refused("town:hasWeight a owl:FunctionalProperty .", "functional.*not owl:FunctionalProperty")
        self.refused("zoo:Animal owl:disjointWith town:Place .", "two disjoint classes")
        self.refused("<http://elsewhere.example/x#Cat> a owl:Class ; rdfs:label \"Cat\" .",
                     "Cat> is used as one of the ontology's own terms, and its namespace is neither")
        self.refused("<http://example.org/zoo-town> owl:imports <http://example.org/other> .", "imports")
        self.refused('zoo:Rex town:hasWeight "13"^^xsd:decimal .', "Rex has 2 values of hasWeight.*one current value")
        self.refused('town:Fido town:hasWeight "heavy"^^xsd:string .', "hasWeight holds xsd:decimal values")
        self.refused('town:Fido town:hasWeight "heavy"^^xsd:decimal .', "not a valid xsd:decimal")
        self.refused('town:Fido town:nickname "Fi"@en .', "holds a value, a plain literal")
        self.refused("zoo:Rex town:eats town:Fido .", "eats is used as a property, and the file does not say whether")
        self.refused("town:likes owl:inverseOf town:chases .", "second inverse")
        self.refused("town:chases a owl:ObjectProperty, owl:DatatypeProperty .", "two kinds of term at once")
        self.refused("town:Fido a owl:Class .", "Fido is a class in the file and an individual in the rulebook")
        self.refused("town:weighs a owl:DatatypeProperty .", "weighs holds values, and the file gives it no datatype")
        self.refused("zoo:Rex a rdfs:Resource .", "Rex is a rdfs:Resource; rdfs:Resource is not a class of this ontology")
        # A class of a vocabulary the rulebook knows, used as a class here, is one of the ontology's own classes.
        self.refused("zoo:Rex a zoo:LivingThing .", "Animal rdfs:subClassOf LivingThing: the model has no rule between two")
        self.refused("[] a owl:AllDifferent ; owl:distinctMembers ( zoo:Rex town:Fido ) .", "a statement that individuals differ")
        self.refused("town:Place rdfs:subClassOf <http://nowhere.example/Area> . <http://nowhere.example/Area> a owl:Class .",
                     "no prefix of the file names that term's vocabulary")
        # A rulebook with no vocabulary tables cannot hold a link, and says so.
        bare = tiny()
        bare.pop("Vocabularies"), bare.pop("VocabularyLinks")
        with self.assertRaises(oo.OwlRefused) as raised:
            oo.from_owl("@prefix zoo: <http://example.org/zoo#> .\n" + oo.to_owl(bare)
                        + "\ntown:Place rdfs:subClassOf zoo:Location . zoo:Location a owl:Class .\n", bare)
        self.assertTrue(any("no VocabularyLinks table" in line for line in raised.exception.report["refused"]),
                        raised.exception.report["refused"])

    def test_a_file_with_a_refusal_is_refused_whole_unless_the_rest_is_asked_for(self):
        more = 'town:Fido town:chases zoo:Rex . zoo:Rex owl:sameAs town:Fido .'
        with self.assertRaisesRegex(oo.OwlRefused, "nothing was imported"):
            oo.from_owl(self.turtle + more, self.book)
        back, report = oo.from_owl(self.turtle + more, self.book, partial=True)
        self.assertEqual(len(report["refused"]), 1)
        self.assertEqual(report["changes"], {"Statements": {"added": [], "removed": [], "changed": ["Fido|chases|Rex"]}})
        self.assertIs(stored(back["Statements"])["Fido|chases|Rex"]["IsStated"], True)

    def test_an_annotation_with_no_place_is_listed_and_does_not_stop_the_import(self):
        back, report = oo.from_owl(self.turtle + 'town:Fido rdfs:comment "a dog" ; rdfs:label "Fido"@en ; '
                                   'rdfs:seeAlso <http://example.org/pages/fido> ; a owl:Thing .\n'
                                   '<http://example.org/zoo-town> owl:versionInfo "2" .\n', self.book)
        self.assertEqual(report["refused"], [])
        # Four: the ontology's own owl:versionInfo is the writer's header since rulebook-to-ontology v2026.12.03.1445
        # (the version is the hash of the graph, written again on every export), so reading it back is not a loss.
        self.assertEqual(len(report["ignored"]), 4, report["ignored"])
        self.assertEqual(report["changes"], {})
        self.assertEqual(of.canonical(back), of.canonical(self.book))

    def test_a_term_only_linked_to_brings_its_vocabulary_from_the_files_prefix(self):
        back, report = oo.from_owl("@prefix dbo: <http://dbpedia.org/ontology/> .\n" + self.turtle +
                                   "town:Place rdfs:subClassOf dbo:Place . dbo:Place a owl:Class .\n", self.book)
        self.assertEqual(report["refused"], [])
        self.assertEqual(report["changes"], {"Vocabularies": {"added": ["dbo"], "removed": [], "changed": []},
                                             "VocabularyLinks": {"added": ["Place~dbo:Place"], "removed": [], "changed": []}})
        link = stored(back["VocabularyLinks"])["Place~dbo:Place"]
        self.assertEqual((link["Thing"], link["Relation"], link["Vocabulary"], link["LocalName"]),
                         ("Place", "rdfs:subClassOf", "dbo", "Place"))
        self.assertEqual(stored(back["Vocabularies"])["dbo"]["Namespace"], "http://dbpedia.org/ontology/")
        self.assertIn((TOWN.Place, RDFS.subClassOf, URIRef("http://dbpedia.org/ontology/Place")), graph(oo.to_owl(
            {**back, "Statements": self.book["Statements"]})))

    def test_what_the_file_does_not_name_goes(self):
        """The file is the whole ontology: a thing, a property and a link it does not name are removed."""
        lines = [line for line in self.turtle.split("\n")]
        without = "\n".join(lines)
        start, end = without.index("town:Park a owl:NamedIndividual"), without.index("<http://example.org/zoo-town#Mr%20Whiskers>")
        without = (without[:start] + without[end:]).replace("    town:livesIn town:Park ;\n", "")
        back, report = oo.from_owl(without, self.book)
        self.assertEqual(report["changes"]["Things"], {"added": [], "removed": ["Park"], "changed": []})
        self.assertEqual(report["changes"]["Statements"]["removed"], ["Rex|livesIn|Park"])
        self.assertNotIn("Park", stored(back["Things"]))

    def test_a_file_that_is_not_turtle_says_so(self):
        with self.assertRaisesRegex(of.OntologyFormError, "not Turtle that can be read"):
            oo.from_owl("this is not turtle", self.book)


class TheTools(unittest.TestCase):
    def run_tool(self, tool, sources: list, workdir: Path, expect=0):
        inp, out = workdir / f"{tool}-in", workdir / f"{tool}-out"
        inp.mkdir()
        out.mkdir()
        for source in sources:
            shutil.copy(source, inp / source.name)
        env = {**os.environ, "EFFORTLESS_INPUT_DIR": str(inp), "EFFORTLESS_OUTPUT_DIR": str(out)}
        done = subprocess.run([sys.executable, str(REPO / "effortless-tools" / tool / "transpiler.py")],
                              env=env, capture_output=True, text=True)
        self.assertEqual(done.returncode, expect, done.stderr)
        if expect:
            self.assertEqual([p.name for p in out.iterdir()], [])
            return done.stderr
        written = [p for p in out.iterdir() if p.name != "effortless-overwrite-modes.json"]
        self.assertEqual(len(written), 1, [p.name for p in out.iterdir()])
        self.assertEqual(json.loads((out / "effortless-overwrite-modes.json").read_text()), {"**/*": "Always"})
        return written[0]

    def test_her_ontology_goes_out_as_owl_and_comes_back(self):
        hub = of.TEMPLATE
        with tempfile.TemporaryDirectory() as tmp:
            tmp = Path(tmp)
            turtle = self.run_tool("oss-ontology-rulebook-to-owl", [hub], tmp)
            self.assertEqual(turtle.name, f"{hub.stem}.ttl")
            self.assertEqual(turtle.read_text(encoding="utf-8"), oo.to_owl(south_park()))
            back = self.run_tool("oss-owl-to-ontology-rulebook", [turtle, hub], tmp)
            self.assertEqual(back.name, f"{hub.stem}.from-owl.json")
            self.assertEqual(json.loads(back.read_text(encoding="utf-8")), south_park())

    def test_a_refusal_fails_the_step_in_its_own_words_and_writes_nothing(self):
        with tempfile.TemporaryDirectory() as tmp:
            tmp = Path(tmp)
            book, turtle = tmp / "zoo.json", tmp / "zoo.ttl"
            of.write_rulebook(tiny(), book)
            turtle.write_text(oo.to_owl(tiny()) + "\nzoo:Rex owl:sameAs town:Fido .\n", encoding="utf-8")
            said = self.run_tool("oss-owl-to-ontology-rulebook", [turtle, book], tmp, expect=1)
            self.assertIn("two names for one thing", said)
            (tmp / "only").mkdir()
            said = self.run_tool("oss-owl-to-ontology-rulebook", [book], tmp / "only", expect=1)
            self.assertIn("Expected exactly one file to read (*.ttl)", said)


if __name__ == "__main__":
    unittest.main()
