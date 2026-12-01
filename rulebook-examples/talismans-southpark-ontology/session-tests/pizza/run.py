#!/usr/bin/env python3
"""The Manchester Pizza ontology as a rulebook, against HermiT on the published file.

    python3 pizza/run.py        download the file, build the rulebook, compile, ask HermiT, compare

Two sets of questions, asked of both sides with no individuals in the data:
  - for each named pizza and each defined pizza class: is the pizza a subclass of it?
  - for each topping and each of four topping classes: is the topping a subclass of it?

The rulebook is a model of this domain written for this ontology, not an OWL interpreter:
each defined class is a formula that says what the definition means for a pizza described
by its toppings and its closure axiom. The script copies the file's asserted axioms into
rows (it follows asserted subclass links only to decide which classes are toppings) and
writes the candidate rows. It runs no reasoner and decides no answer.
"""

from __future__ import annotations

import datetime
import hashlib
import itertools
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "lib"))
import erb  # noqa: E402

COMMIT = "4922ecbdf5535a00a6515276324c3aa7f5e4407a"
URL = f"https://raw.githubusercontent.com/owlcs/pizza-ontology/{COMMIT}/pizza.owl"
SHA256 = "0de2cd4df0bc09dfd9403df46ae7aa9d26ec31c32cc9a59c514f459c312a751c"

# The six kinds of topping the ontology's definition of a vegetarian topping lists, plus meat and fish.
CATEGORIES = ["Cheese", "Meat", "Fish", "Sauce", "Vegetable", "Fruit", "Nut", "HerbSpice"]
VEGETARIAN = ["Sauce", "Cheese", "Vegetable", "Fruit", "Nut", "HerbSpice"]

PIZZA_CLASSES = [
    "CheeseyPizza", "InterestingPizza", "MeatyPizza", "NonVegetarianPizza", "RealItalianPizza", "SpicyPizza",
    "SpicyPizzaEquivalent", "ThinAndCrispyPizza", "VegetarianPizza", "VegetarianPizzaEquivalent1", "VegetarianPizzaEquivalent2",
]
TOPPING_CLASSES = ["VegetarianTopping", "SpicyTopping", "CheeseTopping", "MeatTopping"]


def download() -> Path:
    path = HERE / "pizza.owl"
    if not path.exists():
        run = subprocess.run(["curl", "-sSfL", "-o", str(path), URL], capture_output=True, text=True, timeout=300)
        if run.returncode != 0:
            raise SystemExit(f"Could not download {URL}:\n{run.stderr}")
    digest = hashlib.sha256(path.read_bytes()).hexdigest()
    if digest != SHA256:
        raise SystemExit(f"{path} is not the published file this test was written for (sha256 {digest}).")
    return path


def read_axioms(path: Path):
    """The asserted axioms this model uses, copied out of the file. No reasoner runs."""
    import owlready2 as owl

    onto = owl.get_ontology(path.resolve().as_uri()).load()

    def named(entity):
        return getattr(entity, "name", None)

    def named_parents(cls):
        return [p.name for p in cls.is_a if named(p) and p is not owl.Thing]

    def restrictions(cls):
        return [r for r in cls.is_a if isinstance(r, owl.Restriction)]

    classes = {c.name: c for c in onto.classes()}

    # Which classes are toppings: follow asserted subclass links down from PizzaTopping.
    toppings, frontier = ["PizzaTopping"], ["PizzaTopping"]
    while frontier:
        parent = frontier.pop(0)
        for name in sorted(classes):
            if parent in named_parents(classes[name]) and name not in toppings:
                toppings.append(name)
                frontier.append(name)
    topping_set = set(toppings)

    subclassings = [(p, t) for t in toppings for p in named_parents(classes[t]) if p in topping_set]
    spiciness = [(t, r.value.name) for t in toppings for r in restrictions(classes[t])
                 if r.property.name == "hasSpiciness" and r.type == owl.SOME]

    disjoint = set()
    for axiom in onto.disjoint_classes():
        names = [named(e) for e in axiom.entities]
        for a in names:
            for b in names:
                if a and b and a != b:
                    disjoint.add((a, b))
    topping_disjoint = sorted(p for p in disjoint if p[0] in topping_set and p[1] in topping_set)

    pizzas = {}
    for name in sorted(classes):
        cls = classes[name]
        if "NamedPizza" not in named_parents(cls):
            continue
        some, closure, country = [], [], ""
        for r in restrictions(cls):
            prop = r.property.name
            if prop == "hasTopping" and r.type == owl.SOME:
                some.append(r.value.name)
            elif prop == "hasTopping" and r.type == owl.ONLY:
                closure += [c.name for c in getattr(r.value, "Classes", [r.value])]
            elif prop == "hasCountryOfOrigin" and r.type == owl.VALUE:
                country = r.value.name
            else:
                raise SystemExit(f"{name} has an axiom this model does not cover: {r}")
        pizzas[name] = {"some": sorted(set(some)), "closure": sorted(set(closure)), "country": country}

    real_italian_only_thin = any(
        r.property.name == "hasBase" and r.type == owl.ONLY and named(r.value) == "ThinAndCrispyBase"
        for r in restrictions(classes["RealItalianPizza"]))
    domain_is_pizza = [named(d) for d in onto.hasTopping.domain] == ["Pizza"]

    # Classes that are not declared pizzas but are said to have a topping.
    topped = []
    for name in sorted(classes):
        cls = classes[name]
        if name in pizzas or cls.equivalent_to or name in ("Pizza", "NamedPizza"):
            continue
        if any(r.property.name == "hasTopping" for r in restrictions(cls)):
            topped.append({"name": name, "disjoint_with_pizza": (name, "Pizza") in disjoint})

    return {
        "toppings": toppings, "subclassings": subclassings, "spiciness": spiciness, "disjoint": topping_disjoint,
        "pizzas": pizzas, "real_italian_only_thin": real_italian_only_thin, "domain_is_pizza": domain_is_pizza,
        "topped": topped,
    }


def pair_key(a, b):
    return "|".join(sorted([a, b]))


def build(ax):
    toppings = ax["toppings"]
    pizzas = ax["pizzas"]
    tables = {}

    def name_field(key):
        return erb.calc("Name", "string", f"={{{{{key}}}}}", nullable=False)

    def inh(topping, ancestor):
        return f"{topping}|{ancestor}"

    tables["Ontology"] = erb.table(
        "Facts about the ontology as a whole, read from the file.",
        [erb.raw("OntologyId"), name_field("OntologyId"),
         erb.raw("HasToppingDomainIsPizza", "boolean", description="The file says: anything that has a topping is a Pizza."),
         erb.raw("RealItalianPizzaHasOnlyThinAndCrispyBase", "boolean",
                 description="The file says: a RealItalianPizza has only a ThinAndCrispyBase.")],
        [{"OntologyId": "pizza", "HasToppingDomainIsPizza": ax["domain_is_pizza"],
          "RealItalianPizzaHasOnlyThinAndCrispyBase": ax["real_italian_only_thin"]}],
    )

    # ---- toppings

    topping_schema = [
        erb.raw("ToppingId"), name_field("ToppingId"),
        erb.agg("CountOfHotAxioms", '=COUNTIFS(SpicinessAxioms!{{Topping}}, Toppings!{{ToppingId}}, SpicinessAxioms!{{Spiciness}}, "Hot")'),
        erb.calc("IsAssertedHot", "boolean", "={{CountOfHotAxioms}} > 0", "The file says this topping has some Hot spiciness."),
        erb.agg("CountOfHotInheritances", "=COUNTIFS(Inheritances!{{Topping}}, Toppings!{{ToppingId}}, Inheritances!{{InheritsHot}}, TRUE())"),
        erb.agg("CountOfClashes", "=COUNTIFS(Inheritances!{{Topping}}, Toppings!{{ToppingId}}, Inheritances!{{IsClash}}, TRUE())",
                "Classes this topping is under and is also disjoint with."),
        erb.calc("IsUnsatisfiable", "boolean", "={{CountOfClashes}} > 0", "The topping can never have a member."),
    ]
    for cat in CATEGORIES:
        topping_schema.append(erb.rel(f"{cat}Row", "Inheritances", description=f"This topping's row against {cat}Topping."))
        topping_schema.append(erb.lookup(f"IsUnder{cat}", "boolean", f"{cat}Row", "Inheritances", "InheritanceId", "IsAncestorOrSelf"))
    under_vegetarian = ", ".join(f"{{{{IsUnder{c}}}}}" for c in VEGETARIAN)
    topping_schema += [
        erb.calc("IsVegetarianTopping", "boolean", f"=OR({under_vegetarian}, {{{{IsUnsatisfiable}}}})",
                 "VegetarianTopping: a topping that is a sauce, cheese, vegetable, fruit, nut or herb-and-spice topping."),
        erb.calc("IsSpicyTopping", "boolean", "=OR({{CountOfHotInheritances}} > 0, {{IsUnsatisfiable}})",
                 "SpicyTopping: a topping with some Hot spiciness, its own or inherited."),
        erb.calc("IsCheeseTopping", "boolean", "=OR({{IsUnderCheese}}, {{IsUnsatisfiable}})"),
        erb.calc("IsMeatTopping", "boolean", "=OR({{IsUnderMeat}}, {{IsUnsatisfiable}})"),
    ]
    tables["Toppings"] = erb.table(
        "PizzaTopping and every class the file puts under it.",
        topping_schema,
        [{"ToppingId": t, **{f"{cat}Row": inh(t, f"{cat}Topping") for cat in CATEGORIES}} for t in toppings],
    )

    tables["Subclassings"] = erb.table(
        "Asserted subclass axioms between toppings, and the closure over them.",
        [erb.raw("SubclassingId"), name_field("SubclassingId"), erb.rel("Parent", "Toppings"), erb.rel("Child", "Toppings"),
         {"name": "Closure", "datatype": "string", "type": "closure", "nullable": True,
          "Description": "Every class above a topping, at any depth: vw_subclassings_closure(from_id, to_id).",
          "EdgeTable": "Subclassings", "FromColumn": "Parent", "ToColumn": "Child"}],
        [{"SubclassingId": f"{c} SubClassOf {p}", "Parent": p, "Child": c} for p, c in ax["subclassings"]],
    )
    tables["SpicinessAxioms"] = erb.table(
        "Asserted axioms: the topping has some spiciness of this level.",
        [erb.raw("SpicinessAxiomId"), name_field("SpicinessAxiomId"), erb.rel("Topping", "Toppings"), erb.raw("Spiciness")],
        [{"SpicinessAxiomId": f"{t}|{s}", "Topping": t, "Spiciness": s} for t, s in ax["spiciness"]],
    )
    tables["DisjointAxioms"] = erb.table(
        "Asserted disjointness between toppings, one row per direction.",
        [erb.raw("DisjointAxiomId"), name_field("DisjointAxiomId"), erb.rel("First", "Toppings"), erb.rel("Second", "Toppings")],
        [{"DisjointAxiomId": f"{a}|{b}", "First": a, "Second": b} for a, b in ax["disjoint"]],
    )

    tables["Inheritances"] = erb.table(
        "Candidate rows: every topping against every topping class. Is the topping under the class, and is it disjoint with it?",
        [
            erb.raw("InheritanceId"), name_field("InheritanceId"), erb.rel("Topping", "Toppings"), erb.rel("Ancestor", "Toppings"),
            erb.calc("IsSame", "boolean", "={{Topping}} = {{Ancestor}}"),
            erb.agg("CountOfPaths", "=COUNTIFS(vw_subclassings_closure!{{FromId}}, Inheritances!{{Ancestor}}, "
                                    "vw_subclassings_closure!{{ToId}}, Inheritances!{{Topping}})"),
            erb.calc("IsAncestorOrSelf", "boolean", "=OR({{IsSame}}, {{CountOfPaths}} > 0)"),
            erb.lookup("AncestorIsAssertedHot", "boolean", "Ancestor", "Toppings", "ToppingId", "IsAssertedHot"),
            erb.calc("InheritsHot", "boolean", "=AND({{IsAncestorOrSelf}}, {{AncestorIsAssertedHot}})"),
            erb.agg("CountOfExclusions", "=COUNTIFS(ExclusionChecks!{{Conclusion}}, Inheritances!{{InheritanceId}}, ExclusionChecks!{{Applies}}, TRUE())"),
            erb.calc("Excludes", "boolean", "={{CountOfExclusions}} > 0",
                     "The topping, or a class it is under, is declared disjoint with this class."),
            erb.calc("IsClash", "boolean", "=AND({{IsAncestorOrSelf}}, {{Excludes}})"),
        ],
        [{"InheritanceId": inh(t, a), "Topping": t, "Ancestor": a} for t in toppings for a in toppings],
    )
    tables["ExclusionChecks"] = erb.table(
        "Candidate rows: a disjointness axiom applied to a topping. If the topping is under First, it is disjoint with Second.",
        [erb.raw("ExclusionCheckId"), name_field("ExclusionCheckId"), erb.rel("Premise", "Inheritances"), erb.rel("Conclusion", "Inheritances"),
         erb.lookup("Applies", "boolean", "Premise", "Inheritances", "InheritanceId", "IsAncestorOrSelf")],
        [{"ExclusionCheckId": f"{t}|{a}|{b}", "Premise": inh(t, a), "Conclusion": inh(t, b)}
         for t in toppings for a, b in ax["disjoint"]],
    )

    # ---- pairs of topping classes whose disjointness a pizza question needs

    needed = set()
    for p in pizzas.values():
        needed |= {pair_key(a, b) for a, b in itertools.combinations(p["some"], 2)}
        needed |= {pair_key(c, other) for c in p["closure"] for other in ("MeatTopping", "FishTopping")}
    needed = sorted(needed)

    tables["ToppingPairs"] = erb.table(
        "Candidate rows: two topping classes. Can nothing be both?",
        [erb.raw("ToppingPairId"), name_field("ToppingPairId"), erb.rel("Left", "Toppings"), erb.rel("Right", "Toppings"),
         erb.agg("CountOfHits", "=COUNTIFS(PairChecks!{{Pair}}, ToppingPairs!{{ToppingPairId}}, PairChecks!{{IsHit}}, TRUE())"),
         erb.calc("IsDisjoint", "boolean", "={{CountOfHits}} > 0")],
        [{"ToppingPairId": k, "Left": k.split("|")[0], "Right": k.split("|")[1]} for k in needed],
    )
    tables["PairChecks"] = erb.table(
        "Candidate rows: is Left disjoint with a class that Right is under?",
        [erb.raw("PairCheckId"), name_field("PairCheckId"), erb.rel("Pair", "ToppingPairs"),
         erb.rel("LeftRow", "Inheritances"), erb.rel("RightRow", "Inheritances"),
         erb.lookup("LeftExcludes", "boolean", "LeftRow", "Inheritances", "InheritanceId", "Excludes"),
         erb.lookup("RightIsUnder", "boolean", "RightRow", "Inheritances", "InheritanceId", "IsAncestorOrSelf"),
         erb.calc("IsHit", "boolean", "=AND({{LeftExcludes}}, {{RightIsUnder}})")],
        [{"PairCheckId": f"{k}|{via}", "Pair": k, "LeftRow": inh(k.split("|")[0], via), "RightRow": inh(k.split("|")[1], via)}
         for k in needed for via in toppings],
    )

    # ---- pizzas

    tables["Pizzas"] = erb.table(
        "The named pizzas, each with the answers for the eleven defined pizza classes.",
        [
            erb.raw("PizzaId"), name_field("PizzaId"), erb.rel("Ontology", "Ontology"),
            erb.raw("CountryOfOrigin", description="The country the file gives the pizza, or empty."),
            erb.agg("CountOfToppings", "=COUNTIFS(PizzaToppings!{{Pizza}}, Pizzas!{{PizzaId}})"),
            erb.agg("CountOfClosureClasses", "=COUNTIFS(PizzaClosures!{{Pizza}}, Pizzas!{{PizzaId}})"),
            erb.calc("HasClosure", "boolean", "={{CountOfClosureClasses}} > 0",
                     "The file lists everything this pizza's toppings can be. Without that list, absence proves nothing."),
            erb.agg("CountOfCheeseToppings", "=COUNTIFS(PizzaToppings!{{Pizza}}, Pizzas!{{PizzaId}}, PizzaToppings!{{IsCheese}}, TRUE())"),
            erb.agg("CountOfMeatToppings", "=COUNTIFS(PizzaToppings!{{Pizza}}, Pizzas!{{PizzaId}}, PizzaToppings!{{IsMeat}}, TRUE())"),
            erb.agg("CountOfMeatOrFishToppings", "=COUNTIFS(PizzaToppings!{{Pizza}}, Pizzas!{{PizzaId}}, PizzaToppings!{{IsMeatOrFish}}, TRUE())"),
            erb.agg("CountOfSpicyToppings", "=COUNTIFS(PizzaToppings!{{Pizza}}, Pizzas!{{PizzaId}}, PizzaToppings!{{IsSpicy}}, TRUE())"),
            erb.agg("CountOfDistinctTriples", "=COUNTIFS(PizzaToppingTriples!{{Pizza}}, Pizzas!{{PizzaId}}, PizzaToppingTriples!{{IsDistinct}}, TRUE())",
                    "Sets of three toppings no two of which can be the same thing."),
            erb.agg("CountOfClosureClassesThatCouldBeMeatOrFish", "=COUNTIFS(PizzaClosures!{{Pizza}}, Pizzas!{{PizzaId}}, PizzaClosures!{{CouldBeMeatOrFish}}, TRUE())"),
            erb.agg("CountOfClosureClassesNotVegetarian", "=COUNTIFS(PizzaClosures!{{Pizza}}, Pizzas!{{PizzaId}}, PizzaClosures!{{IsVegetarianTopping}}, FALSE())"),
            erb.lookup("RealItalianHasOnlyThinAndCrispyBase", "boolean", "Ontology", "Ontology", "OntologyId", "RealItalianPizzaHasOnlyThinAndCrispyBase"),
            erb.calc("IsCheeseyPizza", "boolean", "={{CountOfCheeseToppings}} > 0", "Has some cheese topping."),
            erb.calc("IsInterestingPizza", "boolean", "={{CountOfDistinctTriples}} > 0", "Has at least three toppings."),
            erb.calc("IsMeatyPizza", "boolean", "={{CountOfMeatToppings}} > 0", "Has some meat topping."),
            erb.calc("IsNonVegetarianPizza", "boolean", "={{CountOfMeatOrFishToppings}} > 0", "Not a VegetarianPizza: has some meat or fish topping."),
            erb.calc("IsRealItalianPizza", "boolean", '={{CountryOfOrigin}} = "Italy"', "Has country of origin Italy."),
            erb.calc("IsSpicyPizza", "boolean", "={{CountOfSpicyToppings}} > 0", "Has some spicy topping."),
            erb.calc("IsSpicyPizzaEquivalent", "boolean", "={{CountOfSpicyToppings}} > 0", "Has some topping with Hot spiciness."),
            erb.calc("IsThinAndCrispyPizza", "boolean", "=AND({{IsRealItalianPizza}}, {{RealItalianHasOnlyThinAndCrispyBase}})",
                     "Has only a thin and crispy base: known here only through being a RealItalianPizza."),
            erb.calc("IsVegetarianPizza", "boolean", "=AND({{HasClosure}}, {{CountOfClosureClassesThatCouldBeMeatOrFish}} = 0)",
                     "No meat and no fish topping: every class the toppings can be is disjoint with both."),
            erb.calc("IsVegetarianPizzaEquivalent1", "boolean", "=AND({{HasClosure}}, {{CountOfClosureClassesNotVegetarian}} = 0)",
                     "Only vegetarian toppings: every class the toppings can be is a VegetarianTopping."),
            erb.calc("IsVegetarianPizzaEquivalent2", "boolean", "=AND({{HasClosure}}, {{CountOfClosureClassesNotVegetarian}} = 0)",
                     "Only sauce, cheese, vegetable, fruit, nut or herb-and-spice toppings."),
        ],
        [{"PizzaId": name, "Ontology": "pizza", "CountryOfOrigin": p["country"]} for name, p in pizzas.items()],
    )

    tables["PizzaToppings"] = erb.table(
        "Asserted axioms: the pizza has some topping of this class.",
        [erb.raw("PizzaToppingId"), name_field("PizzaToppingId"), erb.rel("Pizza", "Pizzas"), erb.rel("Topping", "Toppings"),
         erb.lookup("IsCheese", "boolean", "Topping", "Toppings", "ToppingId", "IsCheeseTopping"),
         erb.lookup("IsMeat", "boolean", "Topping", "Toppings", "ToppingId", "IsMeatTopping"),
         erb.lookup("IsFish", "boolean", "Topping", "Toppings", "ToppingId", "IsUnderFish"),
         erb.lookup("IsSpicy", "boolean", "Topping", "Toppings", "ToppingId", "IsSpicyTopping"),
         erb.calc("IsMeatOrFish", "boolean", "=OR({{IsMeat}}, {{IsFish}})")],
        [{"PizzaToppingId": f"{name}|{t}", "Pizza": name, "Topping": t} for name, p in pizzas.items() for t in p["some"]],
    )
    tables["PizzaClosures"] = erb.table(
        "Asserted closure axiom, one row per class: the pizza's toppings can only be of these classes.",
        [erb.raw("PizzaClosureId"), name_field("PizzaClosureId"), erb.rel("Pizza", "Pizzas"), erb.rel("Topping", "Toppings"),
         erb.rel("MeatPair", "ToppingPairs"), erb.rel("FishPair", "ToppingPairs"),
         erb.lookup("IsVegetarianTopping", "boolean", "Topping", "Toppings", "ToppingId", "IsVegetarianTopping"),
         erb.lookup("IsDisjointWithMeat", "boolean", "MeatPair", "ToppingPairs", "ToppingPairId", "IsDisjoint"),
         erb.lookup("IsDisjointWithFish", "boolean", "FishPair", "ToppingPairs", "ToppingPairId", "IsDisjoint"),
         erb.calc("CouldBeMeatOrFish", "boolean", "=NOT(AND({{IsDisjointWithMeat}}, {{IsDisjointWithFish}}))")],
        [{"PizzaClosureId": f"{name}|{c}", "Pizza": name, "Topping": c,
          "MeatPair": pair_key(c, "MeatTopping"), "FishPair": pair_key(c, "FishTopping")}
         for name, p in pizzas.items() for c in p["closure"]],
    )
    tables["PizzaToppingTriples"] = erb.table(
        "Candidate rows: three of a pizza's toppings. If no two can be the same thing, the pizza has at least three toppings.",
        [erb.raw("PizzaToppingTripleId"), name_field("PizzaToppingTripleId"), erb.rel("Pizza", "Pizzas"),
         erb.rel("PairAB", "ToppingPairs"), erb.rel("PairAC", "ToppingPairs"), erb.rel("PairBC", "ToppingPairs"),
         erb.lookup("ABDisjoint", "boolean", "PairAB", "ToppingPairs", "ToppingPairId", "IsDisjoint"),
         erb.lookup("ACDisjoint", "boolean", "PairAC", "ToppingPairs", "ToppingPairId", "IsDisjoint"),
         erb.lookup("BCDisjoint", "boolean", "PairBC", "ToppingPairs", "ToppingPairId", "IsDisjoint"),
         erb.calc("IsDistinct", "boolean", "=AND({{ABDisjoint}}, {{ACDisjoint}}, {{BCDisjoint}})")],
        [{"PizzaToppingTripleId": f"{name}|{a}|{b}|{c}", "Pizza": name,
          "PairAB": pair_key(a, b), "PairAC": pair_key(a, c), "PairBC": pair_key(b, c)}
         for name, p in pizzas.items() for a, b, c in itertools.combinations(p["some"], 3)],
    )

    tables["ToppedClasses"] = erb.table(
        "Classes the file does not declare as pizzas but says have a topping.",
        [erb.raw("ToppedClassId"), name_field("ToppedClassId"), erb.rel("Ontology", "Ontology"),
         erb.raw("IsDeclaredDisjointWithPizza", "boolean"),
         erb.lookup("IsPizzaByDomain", "boolean", "Ontology", "Ontology", "OntologyId", "HasToppingDomainIsPizza",
                    "Having a topping makes it a Pizza."),
         erb.calc("IsUnsatisfiable", "boolean", "=AND({{IsPizzaByDomain}}, {{IsDeclaredDisjointWithPizza}})",
                  "It must be a Pizza and cannot be one, so it can have no member.")],
        [{"ToppedClassId": c["name"], "Ontology": "pizza", "IsDeclaredDisjointWithPizza": c["disjoint_with_pizza"]} for c in ax["topped"]],
    )

    return erb.rulebook(
        "Pizza",
        "The Manchester Pizza ontology (version 1.5) as a rulebook: asserted axioms as rows, each defined class as a formula.",
        tables,
        [("title", "The Pizza ontology as a rulebook"),
         ("source", URL),
         ("generated_by", "session-tests/pizza/run.py from the published pizza.owl")],
    )


def write_probes(source: Path, target: Path, questions):
    """A copy of the published file with one extra class per question: 'C and not D'."""
    extra = []
    for sub, sup in questions:
        extra.append(
            f'<owl:Class rdf:about="#probe__{sub}__{sup}"><owl:equivalentClass><owl:Class>'
            f'<owl:intersectionOf rdf:parseType="Collection"><rdf:Description rdf:about="#{sub}"/>'
            f'<owl:Class><owl:complementOf rdf:resource="#{sup}"/></owl:Class></owl:intersectionOf>'
            f'</owl:Class></owl:equivalentClass></owl:Class>')
    text = source.read_text(encoding="utf-8")
    if text.count("</rdf:RDF>") != 1:
        raise SystemExit("Expected one closing rdf:RDF tag in the published file.")
    target.write_text(text.replace("</rdf:RDF>", "\n".join(extra) + "\n</rdf:RDF>"), encoding="utf-8")


def main():
    published = download()
    ax = read_axioms(published)
    pizzas = list(ax["pizzas"])
    toppings = [t for t in ax["toppings"] if t != "PizzaTopping"]

    doc = build(ax)
    source = HERE / "pizza-rulebook.json"
    erb.write_rulebook(doc, source)
    rows, cells = erb.count_cells(doc)
    derived = erb.count_derived_fields(doc)
    print(f"rulebook: {rows} rows, {derived} derived fields, {cells} formula cells")

    compiled = erb.compile_rulebook(source, HERE / "pizza-rulebook.compiled.json")
    typescript = erb.typescript_check(source, compiled)
    pizza_rows = erb.rows_by_key(compiled, "Pizzas", "PizzaId")
    topping_rows = erb.rows_by_key(compiled, "Toppings", "ToppingId")

    book = {}
    for p in pizzas:
        for d in PIZZA_CLASSES:
            book[(p, d)] = pizza_rows[p][f"Is{d}"] is True
    for t in toppings:
        for d in TOPPING_CLASSES:
            book[(t, d)] = topping_rows[t][f"Is{d}"] is True
    book_unsat = sorted([t for t in toppings if topping_rows[t]["IsUnsatisfiable"] is True]
                        + [c["ToppedClassId"] for c in compiled["ToppedClasses"]["data"] if c["IsUnsatisfiable"] is True])

    questions = list(book)
    probes = HERE / "pizza-with-probes.owl"
    write_probes(published, probes, questions)
    hermit_unsat = sorted(erb.hermit_unsatisfiable(published))
    probe_unsat = erb.hermit_unsatisfiable(probes)
    reasoner = {q: f"probe__{q[0]}__{q[1]}" in probe_unsat for q in questions}

    def tally(names):
        asked = [q for q in questions if q[0] in names]
        wrong = [{"question": f"{a} SubClassOf {b}", "rulebook": book[(a, b)], "hermit": reasoner[(a, b)]}
                 for a, b in asked if book[(a, b)] != reasoner[(a, b)]]
        return {"questions": len(asked), "agree": len(asked) - len(wrong), "entailed_by_hermit": sum(reasoner[q] for q in asked),
                "disagreements": wrong}

    pizza_tally, topping_tally = tally(set(pizzas)), tally(set(toppings))
    result = {
        "test": "The Pizza ontology as a rulebook, against HermiT on the published file",
        "run_on": datetime.date.today().isoformat(),
        "published_file": URL,
        "published_file_sha256": SHA256,
        "compiler": "effortless compile-rulebook (catalog tool)",
        "second_engine": typescript,
        "reasoner": f"HermiT {erb.hermit_version()}",
        "catalog_tools": dict(erb.TOOL_VERSIONS),
        "named_pizzas": len(pizzas),
        "defined_pizza_classes": len(PIZZA_CLASSES),
        "pizza_classifications": pizza_tally,
        "toppings": len(toppings),
        "topping_classes": TOPPING_CLASSES,
        "topping_classifications": topping_tally,
        "unsatisfiable": {"rulebook": book_unsat, "hermit": hermit_unsat},
        "rulebook_rows": rows,
        "rulebook_derived_fields": derived,
        "rulebook_formula_cells": cells,
        "pizzas_by_class": {d: sorted(p for p in pizzas if reasoner[(p, d)]) for d in PIZZA_CLASSES},
    }
    erb.write_json(HERE / "results.json", result)
    print(f"pizzas: {pizza_tally['agree']} of {pizza_tally['questions']}; toppings: {topping_tally['agree']} of "
          f"{topping_tally['questions']}; unsatisfiable: rulebook {book_unsat}, HermiT {hermit_unsat}")
    ok = (not pizza_tally["disagreements"] and not topping_tally["disagreements"] and book_unsat == hermit_unsat
          and typescript["other_differences"] == 0)
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
