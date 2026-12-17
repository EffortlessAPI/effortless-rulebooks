# 📘 Talisman's South Park ontology explainer — Documentatie

_Jessica Talisman's South Park Ontology Explainer, as a rulebook: the page's ten facts, five rule switches, property wiring, provenance wording and current-value policy are rows, and every conclusion is a formula. Every rule is applied to everything known, six times over, the way her page's own reasoner loops; the rulebook then counts what a seventh round would add (Graphs.IsComplete), so a conclusion it did not reach is reported and never passed over. This rebuild added two rules (Subproperty, Transitive), the ancestor property and the links to outside vocabularies. Every fact that could hold over the cast is a candidate row; app/lib/candidates.mjs writes the candidates when a thing, value or property is added._

> Declaratieve bedrijfsregels, gegenereerd uit het regelboek. Elke uitspraak
> drukt een waarheid van het bedrijfsdomein uit — het is geen procedure en geen
> imperatief. De formules van het regelboek zijn de enige bron van waarheid;
> dit document is hun lezing in klare taal.

## 1 Bedrijfsvocabulaire

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Graph** | The explainer page as one graph: its wording variables and its totals. | — |
| Label | Een gedefinieerd attribuut. | _Display name of the graph._ |
| Literal Quote | Een gedefinieerd attribuut. | _The quote mark written around a literal value in a fact's wording._ |
| Literal Type Marker | Een gedefinieerd attribuut. | _The marker written between a literal value and its datatype, as in Turtle._ |
| Built in Source Text | Een gedefinieerd attribuut. | _Source line shown for a fact the page states as a teaching example._ |
| User Source Text | Een gedefinieerd attribuut. | _Source line shown for a fact the reader stated._ |
| No Conclusions Text | Een gedefinieerd attribuut. | _Message shown when the selected facts and rules add no conclusion._ |
| Rounds | Een gedefinieerd attribuut. | _How many times over every rule is applied (tools/set-rounds.py writes the fields of each round and this number)._ |
| Big School Min Size | Een gedefinieerd attribuut. | _How many students a school needs to be a big school (the town reads it: a big school has at least this many). A setting of the world, never a line of code; the town model holds the same number in its Reasoning table._ |
| Big School is on | Waar wanneer een lege tekenreeks. | _The town's switch of the defined class Big school; carried to the town's Reasoning.BigSchoolIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Big School Student is on | Waar wanneer een lege tekenreeks. | _The town's switch of the defined class At a big school; carried to the town's Reasoning.BigSchoolStudentIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Empty Building is on | Waar wanneer een lege tekenreeks. | _The town's switch of the defined class Empty building; carried to the town's Reasoning.EmptyBuildingIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Street Friends Play is on | Waar wanneer een lege tekenreeks. | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Juggler is on | Waar wanneer een lege tekenreeks. | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Sibling Fights is on | Waar wanneer een lege tekenreeks. | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Favorite Color is on | Waar wanneer een lege tekenreeks. | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Address is on | Waar wanneer een lege tekenreeks. | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Student Cap is on | Waar wanneer een lege tekenreeks. | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Go to School is on | Waar wanneer een lege tekenreeks. | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Big School is on | Waar wanneer een lege tekenreeks. | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street School Bus is on | Waar wanneer een lege tekenreeks. | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Empty School is on | Waar wanneer een lege tekenreeks. | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Speed | Een gedefinieerd attribuut. | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version._ |
| Street Note is Closed | Waar wanneer een lege tekenreeks. | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version._ |
| Name | Gelijk aan label. | _Order 1. Display name of the graph._ |
| Count of Stated Facts | Het totaal van in effect unit over de statements gekoppeld aan de graph. | _Order 5. Facts that are switched on and in effect._ |
| Count of Conclusions | Het totaal van conclusion unit over de statements gekoppeld aan de graph. | _Order 18. Facts that hold only because an enabled rule concluded them._ |
| Count of Violations | Het totaal van violation unit over de disjoint checks gekoppeld aan de graph. | _Order 18. Disjointness checks that found both links between the same pair._ |
| Is Consistent | Waar wanneer de count of violations 0 is. | _Order 19. True when no enabled disjointness rule is violated._ |
| Count of Pending Conclusions | Het totaal van pending unit over de statements gekoppeld aan de graph. | _Order 20. Facts the rules that are on conclude and three rounds did not reach._ |
| Is Complete | Waar wanneer de count of pending conclusions 0 is. | _Order 21. True when nothing is left to conclude: no rule that is on has premises that hold and a conclusion that does not. The facts that hold are then exactly what the stated facts and those rules entail._ |
| Conclusions Message | Bepaald op prioriteit: de no conclusions text als de count of conclusions 0 is; in alle andere gevallen een lege tekenreeks. | _Order 19. The empty-state message for the conclusions panel, blank when there are conclusions._ |
| Count of Facts to Add | Het totaal van listed off unit over de statements gekoppeld aan de graph. | _Order 5. Listed facts that are not in effect; the Add next fact button is enabled while this is above zero._ |
| Has Facts to Add | Waar wanneer de count of facts to add groter is dan 0. | _Order 6. True while some listed fact can still be added._ |
| Next Fact Sort Order | De laagste waarde van sort order over de statements van de graph die listed off unit zijn. | _Order 5. List position of the first listed fact that is not in effect._ |
| Max Activation Seq | De hoogste waarde van activation seq over de statements gekoppeld aan de graph. | _Order 1. Highest activation number used so far._ |
| Next Activation Seq | Berekend als de max activation seq plus 1. | _Order 2. The activation number the next switched-on fact takes._ |
| Max Listed Sort Order | De hoogste waarde van sort order over de statements van de graph die listed unit zijn. | _Order 2. Highest list position among listed facts._ |
| Next Listed Sort Order | Berekend als de max listed sort order plus 1. | _Order 3. The list position a newly added fact takes._ |
| Max Sort Order | De hoogste waarde van sort order over de statements gekoppeld aan de graph. | _Order 1. Highest sort order of any fact, listed or candidate._ |
| Next Candidate Sort Order | Berekend als de max sort order plus 1. | _Order 2. The sort order a new candidate fact, or a fact removed from the list, takes._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Label | Literal Quote | Literal Type Marker | Built in Source Text | User Source Text | No Conclusions Text | Rounds | Big School Min Size | Big School is on | Big School Student is on | Empty Building is on | Street Friends Play is on | Street Juggler is on | Street Sibling Fights is on | Street Favorite Color is on | Street Address is on | Street Student Cap is on | Street Go to School is on | Street Big School is on | Street School Bus is on | Street Empty School is on | Street Speed | Street Note is Closed | Name ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Violations ƒ | Is Consistent ƒ | Count of Pending Conclusions ƒ | Is Complete ƒ | Conclusions Message ƒ | Count of Facts to Add ƒ | Has Facts to Add ƒ | Next Fact Sort Order ƒ | Max Activation Seq ƒ | Next Activation Seq ƒ | Max Listed Sort Order ƒ | Next Listed Sort Order ƒ | Max Sort Order ƒ | Next Candidate Sort Order ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| South Park | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | These facts and selected rules add no further conclusions. Try another fact or rule. | 3 | 2 | true | true | true | true | true | true | true | true | true | true | true | true | true | 2 | true | South Park | 10 | 8 | 0 | true | 0 | true | — | 10 | true | 7 | 23 | 24 | 23 | 24 | 100467 | 100468 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Rule** | The rule switches: the five of her page, and the two this rebuild added (IsAddition). | — |
| Label | Een gedefinieerd attribuut. | _The rule's name on the page._ |
| Explanation | Een gedefinieerd attribuut. | _The rule's one-line explanation on the page._ |
| Is Enabled | Waar wanneer een lege tekenreeks. | _The rule's checkbox._ |
| Sort Order | Een gedefinieerd attribuut. | _Position in the rule list._ |
| Is Addition | Waar wanneer een lege tekenreeks. | _TRUE for a rule this rebuild added. Her page has the five where it is FALSE, and shows no other._ |
| Name | Gelijk aan label. | _Order 1. The rule's name._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Label | Explanation | Is Enabled | Sort Order | Is Addition | Name ƒ |
|---|---|---|---|---|---|
| Inverse | A parent link also gives a child link between the same two people. | true | 1 | false | Inverse |
| Symmetric | A friend link or a spouse link is true for both people. | true | 2 | false | Symmetric |
| Property chain | A parent of a parent is a grandparent. | false | 4 | false | Property chain |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Firing Kind** | The ways a rule can apply. Domain and range belong to one rule but are worded apart; 'disjoint' names the rule the disjointness checks answer to; 'subproperty' and 'transitive' are the two kinds this rebuild added. | — |
| Rule | Een gedefinieerd attribuut. | _The rule switch this kind belongs to._ |
| Wording | Een gedefinieerd attribuut. | _How a conclusion card names the rule, as in 'Worked out by the inverse rule'._ |
| Sort Order | Een gedefinieerd attribuut. | _Order in which the page's reasoner tries the kinds for one fact._ |
| Name | Gelijk aan wording. | _Order 1. The kind's wording._ |
| Rule Enabled | Waar wanneer de gekoppelde rule is enabled. | _Order 1. Whether the owning rule is switched on._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Wording | Sort Order | Name ƒ | Rule Enabled ƒ |
|---|---|---|---|
| inverse rule | 1 | inverse rule | true |
| symmetric rule | 2 | symmetric rule | true |
| property chain rule | 3 | property chain rule | false |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Thing** | Every individual and class the page can draw. | — |
| Label | Een gedefinieerd attribuut. | _The name the page shows._ |
| Kind | Een gedefinieerd attribuut. | _'individual' or 'class'._ |
| Sort Order | Een gedefinieerd attribuut. | _Position in the cast._ |
| Portrait | Een gedefinieerd attribuut. | _The portrait drawn for this thing; set when its name matches a portrait alias._ |
| Sub Class of | Een gedefinieerd attribuut. | _For a class: the ThingId of the broader class it is a kind of (rdfs:subClassOf). With the Subclass rule on, a member of this class is concluded to be a member of that one. Blank for an individual, and for a class that is a kind of nothing named here._ |
| Portrait Name | De display name van de gekoppelde portrait van de thing. | _Order 1. The name on the portrait's Fandom page._ |
| Portrait Page | Overgenomen van de gekoppelde portrait. | _Order 1. The Fandom page credited for the portrait._ |
| Portrait Image | Overgenomen van de gekoppelde portrait. | _Order 1. The original Fandom image._ |
| Name | Gelijk aan label. | _Order 1. The thing's name._ |
| Node Key | Gelijk aan thing ID. | _Order 1. The key the graph draws this thing under._ |
| Count of Children | Het totaal van parent unit over de statements gekoppeld aan de thing. | _Order 17. People this thing is a parent of, stated or concluded._ |
| Count of Grandchildren | Het totaal van grandparent unit over de statements gekoppeld aan de thing. | _Order 17. People this thing is a grandparent of._ |
| Count of Descendants | Het totaal van ancestor unit over de statements gekoppeld aan de thing. | _Order 17. People this thing is an ancestor of._ |
| Count As Place | Het totaal van place unit over de statements gekoppeld aan de thing. | _Order 17. Holding attends facts whose object is this thing._ |
| Count As Subject | Het totaal van holds unit over de statements gekoppeld aan de thing. | _Order 17. Holding facts about this thing._ |
| Count As Object | Het totaal van holds unit over de statements gekoppeld aan de thing. | _Order 17. Holding facts that point at this thing._ |
| Is in Graph | Waar wanneer ten minste één van het volgende geldt: de count as subject groter is dan 0 of de count as object groter is dan 0. | _Order 18. True when the graph draws this thing._ |
| Node Kind | Bepaald op prioriteit: een lege tekenreeks als de kind leeg is; ‘class’ als de kind ‘class’ is; ‘place’ als de count as place groter is dan 0; in alle andere gevallen ‘person’. | _Order 18. How the graph draws the thing: a class, a place someone attends, or a person._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Label | Kind | Sort Order | Sub Class of | Portrait Name ƒ | Portrait Page ƒ | Portrait Image ƒ | Name ƒ | Node Key ƒ | Count of Children ƒ | Count of Grandchildren ƒ | Count of Descendants ƒ | Count As Place ƒ | Count As Subject ƒ | Count As Object ƒ | Is in Graph ƒ | Node Kind ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy | individual | 2 | — | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | Randy | Randy | 2 | 0 | 0 | 0 | 3 | 3 | true | person |
| Sharon | individual | 4 | — | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | Sharon | Sharon | 0 | 0 | 0 | 0 | 1 | 1 | true | person |
| Stan | individual | 3 | — | Stan Marsh | https://southpark.fandom.com/wiki/Stan_Marsh | https://static.wikia.nocookie.net/southpark/images/c/c6/Stan-marsh-0.png/revision/latest | Stan | Stan | 0 | 0 | 0 | 0 | 7 | 2 | true | person |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Portrait** | The page's Fandom portraits, including those for characters a reader may add. | — |
| Display Name | Een gedefinieerd attribuut. | _The name on the portrait's Fandom page._ |
| Page | Een gedefinieerd attribuut. | _The Fandom page credited for the portrait._ |
| Image | Een gedefinieerd attribuut. | _The original Fandom image._ |
| Sort Order | Een gedefinieerd attribuut. | _Position in the credits._ |
| Name | Gelijk aan display name. | _Order 1. The portrait's name._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Display Name | Page | Image | Sort Order | Name ƒ |
|---|---|---|---|---|
| Marvin Marsh | https://southpark.fandom.com/wiki/Marvin_Marsh | https://static.wikia.nocookie.net/southpark/images/d/db/Marsh-family-grandpa-marsh-w-purple-blanket.png/revision/latest | 1 | Marvin Marsh |
| Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | 2 | Randy Marsh |
| Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | 3 | Sharon Marsh |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Portrait Aliase** | The names a portrait answers to. A new thing whose name matches an alias gets that portrait. | — |
| Portrait | Een gedefinieerd attribuut. | _The portrait this name selects._ |
| Name | Gelijk aan portrait alias ID. | _Order 1. The alias._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ |
|---|
| marvin |
| marvin marsh |
| grandpa marsh |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Property** | The properties, with what the symmetric, transitive, domain and range rules read. Axioms that relate one property to another (inverse, subproperty, chain, disjoint) are rows of PropertyAxioms. Ten are her page's; isAncestorOf was added by this rebuild. | — |
| Label | Een gedefinieerd attribuut. | _The property's wording on the page._ |
| Property Kind | Een gedefinieerd attribuut. | _'object' links two things, 'datatype' links a thing to a value, 'type' states class membership._ |
| Datatype | Een gedefinieerd attribuut. | _The value's XML Schema datatype for a datatype property; blank otherwise._ |
| Is User Addable | Waar wanneer een lege tekenreeks. | _Offered in the page's Add fact form._ |
| Has One Current Value | Waar wanneer een lege tekenreeks. | _The page keeps one current value per person: switching a value on replaces the earlier one._ |
| Is Symmetric | Waar wanneer een lege tekenreeks. | _The symmetric rule makes this link true in both directions._ |
| Is Transitive | Waar wanneer een lege tekenreeks. | _The transitive rule carries this link along itself: when A has it to B and B has it to C, A has it to C (owl:TransitiveProperty)._ |
| Is Out of Ontology | Waar wanneer een lege tekenreeks. | _The property has been taken out of this town's ontology. Its stated facts are kept but none is in effect: no rule reads them and the pages do not offer it. Blank (as a property added anywhere is) means it is in._ |
| Pick Group | Een gedefinieerd attribuut. | _The group of the town's pop-up this property is listed under (the town's PickGroups table; a property an AI adds leaves it blank and is listed under Other)._ |
| Domain Class | Een gedefinieerd attribuut. | _The class the domain rule gives this property's subject._ |
| Range Class | Een gedefinieerd attribuut. | _The class the range rule gives this property's object._ |
| Sort Order | Een gedefinieerd attribuut. | _Position in the Add fact form's property list._ |
| Value Node Label | Een gedefinieerd attribuut. | _The small label under a value node for this property: 'role value' or 'number value'._ |
| Current Value Wording | Een gedefinieerd attribuut. | _How the Add fact form names a replaced value, as in 'Stan now has grade level 5'._ |
| Input Name | Een gedefinieerd attribuut. | _How the integer check names this property's value, as in 'for grade level'._ |
| Record Kind | Een gedefinieerd attribuut. | _The word the current-record summary uses for this property's values: role, grade or school._ |
| Record Order | Een gedefinieerd attribuut. | _Position of this property in the current-record summary._ |
| Name | Gelijk aan label. | _Order 1. The property's wording._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Label | Property Kind | Datatype | Is User Addable | Has One Current Value | Is Symmetric | Is Transitive | Is Out of Ontology | Pick Group | Sort Order | Value Node Label | Current Value Wording | Input Name | Record Kind | Record Order | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| is parent of | object | — | true | false | false | false | false | family | 1 | — | — | — | — | — | is parent of |
| is child of | object | — | true | false | false | false | false | family | 2 | — | — | — | — | — | is child of |
| is spouse of | object | — | true | false | true | false | false | family | 3 | — | — | — | — | — | is spouse of |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Property Axiom** | Axioms that relate one property to others, as OWL states them: an inverse (owl:inverseOf), a subproperty (rdfs:subPropertyOf), a two-link chain (owl:propertyChainAxiom) or a disjoint pair (owl:propertyDisjointWith). Property is the axiom's subject, as OWL writes it. The candidate generator reads these rows. | — |
| Kind | Een gedefinieerd attribuut. | _inverse, subproperty, chain or disjoint._ |
| Property | Een gedefinieerd attribuut. | _The property the axiom is about: the one inverted, the narrower one of a subproperty, the one a chain derives, or the first of a disjoint pair._ |
| First | Een gedefinieerd attribuut. | _The inverse property, the broader property a subproperty implies, the chain's first link, or the other property of a disjoint pair._ |
| Second | Een gedefinieerd attribuut. | _The chain's second link._ |
| Name | Gelijk aan property axiom ID. | _Order 1. The axiom's key._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ |
|---|
| inverse:isParentOf |
| disjoint:isParentOf~isSpouseOf |
| inverse:isChildOf |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Statement** | Every fact the page can state or conclude about the cast. A listed fact appears in the page's fact list; the rest are candidates that only a rule can make hold. | — |
| Graph | Een gedefinieerd attribuut. | _The graph the fact belongs to._ |
| Subject | Een gedefinieerd attribuut. | _What the fact describes._ |
| Property | Een gedefinieerd attribuut. | _How the subject connects to the object._ |
| Object Thing | Een gedefinieerd attribuut. | _The related thing, for an object or type property._ |
| Object Value | Een gedefinieerd attribuut. | _The literal value, for a datatype property._ |
| Is Listed | Waar wanneer een lege tekenreeks. | _Shown in the page's fact list._ |
| Is Built in | Waar wanneer een lege tekenreeks. | _One of the page's teaching facts; the reader cannot remove it._ |
| Is Detail | Waar wanneer een lege tekenreeks. | _One of Stan's detail facts that Show Stan's details switches on._ |
| Is Stated | Waar wanneer een lege tekenreeks. | _The fact's checkbox._ |
| Activation Seq | Een gedefinieerd attribuut. | _When the fact was last switched on, as a running number; decides which value is current._ |
| Sort Order | Een gedefinieerd attribuut. | _Position in the fact list; candidates follow the listed facts._ |
| Subject Label | Overgenomen van de gekoppelde subject. | _Order 1. The subject's name._ |
| Property Label | Overgenomen van de gekoppelde property. | _Order 1. The property's wording._ |
| Object Label | Overgenomen van de gekoppelde object thing. | _Order 1. The object's name, for an object or type property._ |
| Property Datatype | Overgenomen van de gekoppelde property. | _Order 1. The value's datatype, for a datatype property._ |
| Property Has One Current Value | Waar wanneer de gekoppelde property heeft een one current value. | _Order 1. Whether the property keeps one current value per person._ |
| Property is Out of Ontology | Waar wanneer de gekoppelde property is out of ontology. | _Order 1. Whether the property has been taken out of this town's ontology (Properties.IsOutOfOntology)._ |
| Property Domain Class | Overgenomen van de gekoppelde property. | _Order 1. The property's domain class._ |
| Property Range Class | Overgenomen van de gekoppelde property. | _Order 1. The property's range class._ |
| Literal Quote | Overgenomen van de gekoppelde graph. | _Order 1. The graph's literal quote mark._ |
| Literal Type Marker | Overgenomen van de gekoppelde graph. | _Order 1. The graph's datatype marker._ |
| Built in Source Text | Overgenomen van de gekoppelde graph. | _Order 1. The graph's source line for a teaching fact._ |
| User Source Text | Overgenomen van de gekoppelde graph. | _Order 1. The graph's source line for a reader's fact._ |
| Next Fact Sort Order | Overgenomen van de gekoppelde graph. | _Order 6. List position of the next fact to add._ |
| Is Literal | Waar wanneer de object thing leeg is. | _Order 1. True when the object is a value rather than a thing._ |
| Object Text | Bepaald op prioriteit: de object value als de object thing leeg is; in alle andere gevallen de object label. | _Order 2. The object's name or the value._ |
| Name | Berekend als de subject label, gevolgd door een spatie, gevolgd door de property label, gevolgd door een spatie, gevolgd door de object text. | _Order 3. The fact in words._ |
| Words | Berekend als de subject label, gevolgd door een spatie, gevolgd door de property label, gevolgd door een spatie, gevolgd door de literal quote, gevolgd door de object value, gevolgd door de literal quote, gevolgd door de literal type marker, gevolgd door de property datatype als de object thing leeg is, in alle andere gevallen de object label. ⚠︎ mechanisch <!-- rulespeak:reword --> | _Order 2. The fact as a conclusion card quotes it, with a literal written in Turtle form._ |
| Source | Bepaald op prioriteit: de built in source text als de vlag ‘built in’ is gezet; in alle andere gevallen de user source text. | _Order 2. Where a listed fact came from._ |
| Subject Property Key | Berekend als de subject, gevolgd door ‘|’, gevolgd door de property. | _Order 1. Groups the values one subject has for one property._ |
| Latest Sibling Activation Seq | De hoogste waarde van activation seq over de statements gekoppeld aan het statement. | _Order 2. The most recent activation among this subject's values for this property._ |
| Is in Effect When Stated | Waar wanneer al het volgende geldt: de activation seq groter is dan 0 en ten minste één van het volgende geldt: de vlag ‘property has one current value’ niet is gezet of de activation seq de latest sibling activation seq is. | _Order 3. Switched on at some time, and switching it on again puts it in effect with the number it has: its property keeps every value, or it is the most recently switched on of this subject's values for this property. So a fact switched off and back on is the same statement as before (and the rulebook the same version)._ |
| Is in Effect | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘property is out of ontology’ niet is gezet; en ten minste één van het volgende geldt: de vlag ‘property has one current value’ niet is gezet of de activation seq de latest sibling activation seq is. | _Order 3. Switched on, its property part of the town's ontology and, for a one-value property, the most recently switched-on value. Drawn as a solid line._ |
| Listed Unit | Bepaald op prioriteit: 1 als de vlag ‘listed’ is gezet; in alle andere gevallen 0. | _Order 1. 1 when the fact is in the fact list._ |
| In Effect Unit | Bepaald op prioriteit: 1 als de vlag ‘in effect’ is gezet; in alle andere gevallen 0. | _Order 4. 1 when the fact is in effect._ |
| Listed Off Unit | Bepaald op prioriteit: 1 als al het volgende geldt: de vlag ‘listed’ is gezet en de vlag ‘in effect’ niet is gezet; in alle andere gevallen 0. | _Order 4. 1 when the fact is listed but not in effect._ |
| Is Next to Add | Waar wanneer al het volgende geldt: de listed off unit 1 is en de sort order de next fact sort order is. | _Order 7. The fact the Add next fact button switches on._ |
| Count of Firings in Round1 | Het totaal van fired in round1 unit over de firings gekoppeld aan het statement. | _Order 6. Rule applications that conclude this fact by the first round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round1 | Waar wanneer ten minste één van het volgende geldt: de vlag ‘in effect’ is gezet of de count of firings in round1 groter is dan 0. | _Order 7. TRUE when the fact is in effect or a rule has concluded it by the end of the first round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round2 | Het totaal van fired in round2 unit over de firings gekoppeld aan het statement. | _Order 10. Rule applications that conclude this fact by the second round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round2 | Waar wanneer ten minste één van het volgende geldt: de vlag ‘in effect’ is gezet of de count of firings in round2 groter is dan 0. | _Order 11. TRUE when the fact is in effect or a rule has concluded it by the end of the second round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round3 | Het totaal van fired in round3 unit over de firings gekoppeld aan het statement. | _Order 14. Rule applications that conclude this fact by the third round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds | Waar wanneer ten minste één van het volgende geldt: de vlag ‘in effect’ is gezet of de count of firings in round3 groter is dan 0. | _Order 15. TRUE when in effect or concluded by an enabled rule; the graph draws it. Every rule is applied to everything known, three times over, as her page's own reasoner loops (CountOfFiringsInRound1 to 3); Graphs.IsComplete says whether one more round would add anything. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Is Conclusion | Waar wanneer al het volgende geldt: de vlag ‘holds’ is gezet en de vlag ‘in effect’ niet is gezet. | _Order 16. TRUE when the fact holds only because a rule concluded it; drawn dashed. Blank otherwise: a stated fact is not a conclusion, and a fact nothing concludes is not known (never FALSE)._ |
| Holds Unit | Bepaald op prioriteit: 1 als de vlag ‘holds’ is gezet; in alle andere gevallen 0. | _Order 16. 1 when the fact holds._ |
| Conclusion Unit | Bepaald op prioriteit: 1 als de vlag ‘conclusion’ is gezet; in alle andere gevallen 0. | _Order 17. 1 when the fact is a conclusion._ |
| Concluded Round | Bepaald op prioriteit: 0 als de vlag ‘in effect’ is gezet; 1 als de vlag ‘holds after round1’ is gezet; 2 als de vlag ‘holds after round2’ is gezet; 3 als de vlag ‘holds’ is gezet; in alle andere gevallen 0. | _Order 16. The round in which a rule first concluded this fact; 0 for a fact that is in effect, or not known._ |
| Ancestor Unit | Bepaald op prioriteit: 1 als al het volgende geldt: de vlag ‘holds’ is gezet en de property ‘isAncestorOf’ is; in alle andere gevallen 0. | _Order 16. 1 for a holding ancestor link._ |
| Parent Unit | Bepaald op prioriteit: 1 als al het volgende geldt: de vlag ‘holds’ is gezet en de property ‘isParentOf’ is; in alle andere gevallen 0. | _Order 16. 1 for a holding parent link._ |
| Grandparent Unit | Bepaald op prioriteit: 1 als al het volgende geldt: de vlag ‘holds’ is gezet en de property ‘isGrandparentOf’ is; in alle andere gevallen 0. | _Order 16. 1 for a holding grandparent link._ |
| Place Unit | Bepaald op prioriteit: 1 als al het volgende geldt: de vlag ‘holds’ is gezet en de property ‘attends’ is; in alle andere gevallen 0. | _Order 16. 1 for a holding attends link._ |
| First Round One Order Key | De laagste waarde van round one order key over de firings van het statement die round one single fired unit zijn. | _Order 7. Order key of the first one-premise rule application that concludes this fact from a stated fact, in the first round._ |
| Snap Position | Bepaald op prioriteit: de sort order als de vlag ‘in effect’ is gezet; 100000 plus de first round one order key als de first round one order key groter is dan 0; de concluded round maal 1000000 plus de sort order als de vlag ‘holds’ is gezet; in alle andere gevallen 0. | _Order 17. Where the page's reasoner meets this fact as a premise: a stated fact at its list position; a fact a one-premise rule concluded from a stated fact after every stated fact, in the order it was concluded (her page's order); any other conclusion after those, by its round._ |
| First Fired Order Key | De laagste waarde van order key over de firings van het statement die fired unit zijn. | _Order 20. Order key of the first rule application that concludes this fact, in the page reasoner's order._ |
| Subject Node Key | Gelijk aan subject. | _Order 1. The graph node this fact starts from._ |
| Object Node Key | Bepaald op prioriteit: ‘literal|’, gevolgd door de object value, gevolgd door ‘|’, gevolgd door de property datatype als de object thing leeg is; in alle andere gevallen de object thing. | _Order 2. The graph node this fact points at: the thing, or one node per value and datatype._ |
| Object Thing Node Kind | Overgenomen van de gekoppelde object thing. | _Order 19. How the graph draws the object thing._ |
| Object Node Kind | Bepaald op prioriteit: ‘value’ als de object thing leeg is; in alle andere gevallen de object thing node kind. | _Order 20. How the graph draws the object: a value, a class, a place or a person._ |
| Object Value Node Label | Overgenomen van de gekoppelde property. | _Order 1. The small label under a value node._ |
| Count of Violations As First | Het totaal van violation unit over de disjoint checks gekoppeld aan het statement. | _Order 18. Violated disjointness checks naming this fact first._ |
| Count of Violations As Second | Het totaal van violation unit over de disjoint checks gekoppeld aan het statement. | _Order 18. Violated disjointness checks naming this fact second._ |
| Is in Contradiction | Waar wanneer ten minste één van het volgende geldt: de count of violations as first groter is dan 0 of de count of violations as second groter is dan 0. | _Order 19. Part of a contradiction the disjoint rule found; drawn in the alarm colour._ |
| Count of Pending Firings | Het totaal van pending unit over de firings gekoppeld aan het statement. | _Order 18. Rule applications whose premises hold while this fact does not: what a further round would conclude._ |
| Pending Unit | Bepaald op prioriteit: 1 als de count of pending firings groter is dan 0; in alle andere gevallen 0. | _Order 19. 1 when the rules that are on conclude this fact, and three rounds did not reach it._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Object Value | Is Listed | Is Built in | Is Detail | Is Stated | Activation Seq | Sort Order | Subject Label ƒ | Property Label ƒ | Object Label ƒ | Property Datatype ƒ | Property Has One Current Value ƒ | Property is Out of Ontology ƒ | Property Domain Class ƒ | Property Range Class ƒ | Literal Quote ƒ | Literal Type Marker ƒ | Built in Source Text ƒ | User Source Text ƒ | Next Fact Sort Order ƒ | Is Literal ƒ | Object Text ƒ | Name ƒ | Words ƒ | Source ƒ | Subject Property Key ƒ | Latest Sibling Activation Seq ƒ | Is in Effect When Stated ƒ | Is in Effect ƒ | Listed Unit ƒ | In Effect Unit ƒ | Listed Off Unit ƒ | Is Next to Add ƒ | Count of Firings in Round1 ƒ | Holds After Round1 ƒ | Count of Firings in Round2 ƒ | Holds After Round2 ƒ | Count of Firings in Round3 ƒ | Holds ƒ | Is Conclusion ƒ | Holds Unit ƒ | Conclusion Unit ƒ | Concluded Round ƒ | Ancestor Unit ƒ | Parent Unit ƒ | Grandparent Unit ƒ | Place Unit ƒ | First Round One Order Key ƒ | Snap Position ƒ | First Fired Order Key ƒ | Subject Node Key ƒ | Object Node Key ƒ | Object Thing Node Kind ƒ | Object Node Kind ƒ | Object Value Node Label ƒ | Count of Violations As First ƒ | Count of Violations As Second ƒ | Is in Contradiction ƒ | Count of Pending Firings ƒ | Pending Unit ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| — | false | false | false | false | 0 | 100007 | Randy | is parent of | Sharon | — | false | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 7 | false | Sharon | Randy is parent of Sharon | Randy is parent of Sharon | Stated by you on this page. | Randy\|isParentOf | 3 | false | false | 0 | 0 | 0 | false | 0 | — | 0 | — | 0 | — | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0.0 | 0.0 | 0.0 | Randy | Sharon | person | person | — | 0 | 0 | false | 0 | 0 |
| — | true | true | false | true | 2 | 2 | Randy | is parent of | Stan | — | false | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 7 | false | Stan | Randy is parent of Stan | Randy is parent of Stan | Stated as a teaching example on this page. | Randy\|isParentOf | 3 | true | true | 1 | 1 | 0 | false | 0 | true | 1 | true | 1 | true | — | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0.0 | 2.0 | 2010002110000000.0 | Randy | Stan | person | person | — | 0 | 0 | false | 0 | 0 |
| — | true | true | false | true | 3 | 3 | Randy | is parent of | Shelly | — | false | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 7 | false | Shelly | Randy is parent of Shelly | Randy is parent of Shelly | Stated as a teaching example on this page. | Randy\|isParentOf | 3 | true | true | 1 | 1 | 0 | false | 0 | true | 1 | true | 1 | true | — | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0.0 | 3.0 | 2010003110000000.0 | Randy | Shelly | person | person | — | 0 | 0 | false | 0 | 0 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Firing** | Every way a rule could conclude a candidate fact from the facts that hold: one row per rule application, with the round it fires in. | — |
| Kind | Een gedefinieerd attribuut. | _How the rule applies._ |
| Rule | Een gedefinieerd attribuut. | _The rule switch._ |
| Target | Een gedefinieerd attribuut. | _The fact this application concludes._ |
| First | Een gedefinieerd attribuut. | _The premise._ |
| Second | Een gedefinieerd attribuut. | _The second premise, for the property chain._ |
| Rule Enabled | Waar wanneer de gekoppelde rule is enabled. | _Order 1. Whether the rule is switched on._ |
| Kind Wording | Overgenomen van de gekoppelde kind. | _Order 1. How the card names the rule._ |
| Kind Sort Order | Overgenomen van de gekoppelde kind. | _Order 1. The kind's place in the reasoner's order._ |
| Target Subject Label | Overgenomen van de gekoppelde target. | _Order 2. The concluded fact's subject._ |
| Target Property Label | Overgenomen van de gekoppelde target. | _Order 2. The concluded fact's property._ |
| Target Object Text | Overgenomen van de gekoppelde target. | _Order 3. The concluded fact's object._ |
| Target is Conclusion | Waar wanneer de gekoppelde target is een conclusion. | _Order 17. Whether the concluded fact is new._ |
| Target Subject Node Key | Overgenomen van de gekoppelde target. | _Order 2. The concluded fact's subject node._ |
| Target Object Node Key | Overgenomen van de gekoppelde target. | _Order 3. The concluded fact's object node._ |
| Target First Fired Order Key | Overgenomen van de gekoppelde target. | _Order 21. The order key of the concluded fact's first application._ |
| First Words | Overgenomen van de gekoppelde first. | _Order 3. The premise as the card quotes it._ |
| Second Words | Overgenomen van de gekoppelde second. | _Order 3. The second premise as the card quotes it._ |
| First is in Effect | Waar wanneer de gekoppelde first is in effect. | _Order 4. Whether the premise is in effect._ |
| First Property | Overgenomen van de gekoppelde first. | _Order 1. The premise's property key, as the card's axiom names it._ |
| First Property Domain Class | Overgenomen van de gekoppelde first. | _Order 2. The premise property's domain class._ |
| First Property Range Class | Overgenomen van de gekoppelde first. | _Order 2. The premise property's range class._ |
| First Sort Order | Overgenomen van de gekoppelde first. | _Order 1. The premise's list position._ |
| Second is in Effect | Waar wanneer de gekoppelde second is in effect. | _Order 4. Whether the second premise is in effect._ |
| First Holds After Round1 | Waar wanneer de gekoppelde first is holds after round1. | _Order 8. Whether the premise holds after the first round._ |
| Second Holds After Round1 | Waar wanneer de gekoppelde second is holds after round1. | _Order 8. Whether the second premise holds after the first round._ |
| First Holds After Round2 | Waar wanneer de gekoppelde first is holds after round2. | _Order 12. Whether the premise holds after the second round._ |
| Second Holds After Round2 | Waar wanneer de gekoppelde second is holds after round2. | _Order 12. Whether the second premise holds after the second round._ |
| First Holds | Waar wanneer de gekoppelde first is holds. | _Order 16. Whether the premise holds._ |
| Second Holds | Waar wanneer de gekoppelde second is holds. | _Order 16. Whether the second premise holds._ |
| Target Holds | Waar wanneer de gekoppelde target is holds. | _Order 16. Whether the concluded fact holds._ |
| Target Property | Overgenomen van de gekoppelde target. | _Order 1. The concluded fact's property key, as the card's axiom names it._ |
| Target Property is Out of Ontology | Waar wanneer de gekoppelde target is out of ontology. | _Order 2. Whether the concluded fact's property is taken out of the town's ontology._ |
| Applies | Waar wanneer al het volgende geldt: de vlag ‘rule enabled’ is gezet en de vlag ‘target property is out of ontology’ niet is gezet. | _Order 3. The rule is on and what it concludes is a property of the ontology: a property taken out of it concludes nothing, as it states nothing (2026-12-15, so grandparent and ancestor, which nobody states, can be switched off)._ |
| First Snap Position | Overgenomen van de gekoppelde first. | _Order 18. Where the reasoner meets the premise._ |
| Second Snap Position | Overgenomen van de gekoppelde second. | _Order 18. Where the reasoner meets the second premise._ |
| Fired in Round1 Unit | Bepaald op prioriteit: 1 als al het volgende geldt: de vlag ‘applies’ is gezet; de vlag ‘first is in effect’ is gezet; en ten minste één van het volgende geldt: de second leeg is of de vlag ‘second is in effect’ is gezet; in alle andere gevallen 0. | _Order 5. 1 when the rule is on and this application's premises are among facts that are in effect: it fires in the first round._ |
| Fired in Round2 Unit | Bepaald op prioriteit: 1 als al het volgende geldt: de vlag ‘applies’ is gezet; de vlag ‘first holds after round1’ is gezet; en ten minste één van het volgende geldt: de second leeg is of de vlag ‘second holds after round1’ is gezet; in alle andere gevallen 0. | _Order 9. 1 when the rule is on and this application's premises are among what holds after the first round: it fires in the second round._ |
| Fired in Round3 Unit | Bepaald op prioriteit: 1 als al het volgende geldt: de vlag ‘applies’ is gezet; de vlag ‘first holds after round2’ is gezet; en ten minste één van het volgende geldt: de second leeg is of de vlag ‘second holds after round2’ is gezet; in alle andere gevallen 0. | _Order 13. 1 when the rule is on and this application's premises are among what holds after the second round: it fires in the third round._ |
| Round One Single Fired Unit | Bepaald op prioriteit: 1 als al het volgende geldt: de fired in round1 unit 1 is en de second leeg is; in alle andere gevallen 0. | _Order 6. 1 when this is a one-premise application that fires from a stated fact, in the first round._ |
| Round One Order Key | Berekend als de first sort order maal 10 plus de kind sort order. | _Order 2. For a one-premise application: its place in the reasoner's first round._ |
| Pending Unit | Bepaald op prioriteit: 1 als al het volgende geldt: de vlag ‘applies’ is gezet; de vlag ‘first holds’ is gezet; ten minste één van het volgende geldt: de second leeg is of de vlag ‘second holds’ is gezet; en de vlag ‘target holds’ niet is gezet; in alle andere gevallen 0. | _Order 17. 1 when the rule is on and the premises hold, and the conclusion does not: three rounds were not enough to reach it._ |
| Fired Unit | Gelijk aan fired in round3 unit. | _Order 14. 1 when this application fires in one of the three rounds._ |
| Round | Bepaald op prioriteit: 1 als de fired in round1 unit 1 is; 2 als de fired in round2 unit 1 is; 3 als de fired in round3 unit 1 is; in alle andere gevallen 0. | _Order 14. The round in which this application first fires: 1 when every premise is a stated fact, 2 when a premise was concluded in the first round, and so on; 0 when it does not fire._ |
| Order Key | Berekend als de round maal 1000000000000000 plus de first snap position maal 100000000 plus de kind sort order maal 10000000 plus 0 als de second leeg is, in alle andere gevallen de second snap position. | _Order 19. The page reasoner's order: by round, then premise, then rule kind, then second premise._ |
| Is Chosen | Waar wanneer al het volgende geldt: de fired unit 1 is; de vlag ‘target is conclusion’ is gezet; en de order key de target first fired order key is. | _Order 22. The application the conclusions panel shows for its fact: the first one in the reasoner's order._ |
| Card Text | Bepaald op prioriteit: ‘Worked out by the ’, gevolgd door de kind wording, gevolgd door ‘ from “’, gevolgd door de first words, gevolgd door ‘”’, gevolgd door ‘ and “’, gevolgd door de second words, gevolgd door ‘”’ als ten minste één van het volgende geldt: de kind ‘chain’ is of de kind ‘transitive’ is, in alle andere gevallen ‘ and “’, gevolgd door de first property, gevolgd door ‘ has domain ’, gevolgd door de first property domain class, gevolgd door ‘”’ als de kind ‘domain’ is, in alle andere gevallen ‘ and “’, gevolgd door de first property, gevolgd door ‘ has range ’, gevolgd door de first property range class, gevolgd door ‘”’ als de kind ‘range’ is, in alle andere gevallen ‘ and “’, gevolgd door de first property, gevolgd door ‘ is a subproperty of ’, gevolgd door de target property, gevolgd door ‘”’, gevolgd door een punt als de vlag ‘chosen’ is gezet; in alle andere gevallen een lege tekenreeks. ⚠︎ mechanisch <!-- rulespeak:reword --> | _Order 23. The conclusion card's provenance line, in the page's wording._ |
| Name | Gelijk aan firing ID. | _Order 1. The application's key._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Rule Enabled ƒ | Kind Wording ƒ | Kind Sort Order ƒ | Target Subject Label ƒ | Target Property Label ƒ | Target Object Text ƒ | Target is Conclusion ƒ | Target Subject Node Key ƒ | Target Object Node Key ƒ | Target First Fired Order Key ƒ | First Words ƒ | Second Words ƒ | First is in Effect ƒ | First Property ƒ | First Property Domain Class ƒ | First Property Range Class ƒ | First Sort Order ƒ | Second is in Effect ƒ | First Holds After Round1 ƒ | Second Holds After Round1 ƒ | First Holds After Round2 ƒ | Second Holds After Round2 ƒ | First Holds ƒ | Second Holds ƒ | Target Holds ƒ | Target Property ƒ | Target Property is Out of Ontology ƒ | Applies ƒ | First Snap Position ƒ | Second Snap Position ƒ | Fired in Round1 Unit ƒ | Fired in Round2 Unit ƒ | Fired in Round3 Unit ƒ | Round One Single Fired Unit ƒ | Round One Order Key ƒ | Pending Unit ƒ | Fired Unit ƒ | Round ƒ | Order Key ƒ | Is Chosen ƒ | Card Text ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | inverse rule | 1 | Sharon | is child of | Randy | — | Sharon | Randy | 0.0 | Randy is parent of Sharon | — | false | isParentOf | — | — | 100007 | — | — | — | — | — | — | — | — | isChildOf | false | true | 0.0 | — | 0 | 0 | 0 | 0 | 1000071.0 | 0 | 0 | 0 | 10000000.0 | false | — | inverse:Randy\|isParentOf\|Sharon>Sharon\|isChildOf\|Randy |
| true | inverse rule | 1 | Stan | is child of | Randy | true | Stan | Randy | 1000000210000000.0 | Randy is parent of Stan | — | true | isParentOf | — | — | 2 | — | true | — | true | — | true | — | true | isChildOf | false | true | 2.0 | — | 1 | 1 | 1 | 1 | 21.0 | 0 | 1 | 1 | 1000000210000000.0 | true | Worked out by the inverse rule from “Randy is parent of Stan”. | inverse:Randy\|isParentOf\|Stan>Stan\|isChildOf\|Randy |
| true | inverse rule | 1 | Shelly | is child of | Randy | true | Shelly | Randy | 1000000310000000.0 | Randy is parent of Shelly | — | true | isParentOf | — | — | 3 | — | true | — | true | — | true | — | true | isChildOf | false | true | 3.0 | — | 1 | 1 | 1 | 1 | 31.0 | 0 | 1 | 1 | 1000000310000000.0 | true | Worked out by the inverse rule from “Randy is parent of Shelly”. | inverse:Randy\|isParentOf\|Shelly>Shelly\|isChildOf\|Randy |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Disjoint Check** | Every pair the disjointness rule watches: the same two people linked by two disjoint properties. | — |
| Graph | Een gedefinieerd attribuut. | _The graph._ |
| Rule | Een gedefinieerd attribuut. | _The rule switch._ |
| First | Een gedefinieerd attribuut. | _The first link._ |
| Second | Een gedefinieerd attribuut. | _The disjoint link between the same pair, in the same direction._ |
| Rule Enabled | Waar wanneer de gekoppelde rule is enabled. | _Order 1. Whether the disjointness rule is on._ |
| First Holds | Waar wanneer de gekoppelde first is holds. | _Order 16. Whether the first link holds._ |
| Second Holds | Waar wanneer de gekoppelde second is holds. | _Order 16. Whether the second link holds._ |
| Subject Label | Overgenomen van de gekoppelde first. | _Order 2. The person recorded with both links._ |
| Object Label | Overgenomen van de gekoppelde first. | _Order 2. The other person._ |
| Violation Unit | Bepaald op prioriteit: 1 als al het volgende geldt: de vlag ‘rule enabled’ is gezet; de vlag ‘first holds’ is gezet; en de vlag ‘second holds’ is gezet; in alle andere gevallen 0. | _Order 17. 1 when both links hold._ |
| Alarm Text | Bepaald op prioriteit: ‘Contradiction found. ’, gevolgd door de subject label, gevolgd door ‘ is recorded as both parent and spouse of ’, gevolgd door de object label, gevolgd door ‘. Check those facts and the selected disjoint rule.’ als de violation unit 1 is; in alle andere gevallen een lege tekenreeks. | _Order 18. The page's contradiction alert, blank when there is none._ |
| Name | Gelijk aan disjoint check ID. | _Order 1. The check's key._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Rule Enabled ƒ | First Holds ƒ | Second Holds ƒ | Subject Label ƒ | Object Label ƒ | Violation Unit ƒ | Alarm Text ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|
| false | — | true | Randy | Sharon | 0 | — | Randy\|isParentOf\|Sharon~isSpouseOf |
| false | true | — | Randy | Stan | 0 | — | Randy\|isParentOf\|Stan~isSpouseOf |
| false | true | — | Randy | Shelly | 0 | — | Randy\|isParentOf\|Shelly~isSpouseOf |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | Een gedefinieerd attribuut. | _The vocabulary's name._ |
| Namespace | Een gedefinieerd attribuut. | _The IRI every term of the vocabulary starts with._ |
| Homepage | Een gedefinieerd attribuut. | _Where the vocabulary is described._ |
| Sort Order | Een gedefinieerd attribuut. | _Position in the list._ |
| Name | Gelijk aan label. | _Order 1. The vocabulary's name._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Label | Namespace | Homepage | Sort Order | Name ƒ |
|---|---|---|---|---|
| Jessica Talisman's explainer model | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/ | 1 | Jessica Talisman's explainer model |
| Schema.org | https://schema.org/ | https://schema.org/ | 2 | Schema.org |
| FOAF (Friend of a Friend) | http://xmlns.com/foaf/0.1/ | http://xmlns.com/foaf/spec/ | 3 | FOAF (Friend of a Friend) |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | Een gedefinieerd attribuut. | _The class or individual of this ontology the link is about; blank when it is about a property._ |
| Property | Een gedefinieerd attribuut. | _The property of this ontology the link is about; blank when it is about a thing._ |
| Relation | Een gedefinieerd attribuut. | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | Een gedefinieerd attribuut. | _The outside vocabulary._ |
| Local Name | Een gedefinieerd attribuut. | _The outside term's name within its vocabulary._ |
| Sort Order | Een gedefinieerd attribuut. | _Position in the list._ |
| Namespace | Overgenomen van de gekoppelde vocabulary. | _Order 1. The vocabulary's namespace._ |
| Thing Label | Overgenomen van de gekoppelde thing. | _Order 1. The thing's name._ |
| Property Label | Overgenomen van de gekoppelde property. | _Order 1. The property's wording._ |
| Curie | Berekend als de vocabulary, gevolgd door ‘:’, gevolgd door de local name. | _Order 1. The outside term as prefix:name._ |
| Term Label | Bepaald op prioriteit: de property label als de thing leeg is; in alle andere gevallen de thing label. | _Order 2. The name of the thing or property the link is about._ |
| Name | Berekend als de term label, gevolgd door een spatie, gevolgd door de relation, gevolgd door een spatie, gevolgd door de curie. | _Order 3. The link in words._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Relation | Local Name | Sort Order | Namespace ƒ | Thing Label ƒ | Property Label ƒ | Curie ƒ | Term Label ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|---|
| is | Person | 1 | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | Person | — | explainer:Person | Person | Person is explainer:Person |
| is | School | 2 | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | School | — | explainer:School | School | School is explainer:School |
| is | Stan | 3 | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | Stan | — | explainer:Stan | Stan | Stan is explainer:Stan |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Competency Question** | Questions an ontologist would ask of this ontology, written from Talisman's explainer (not from the axioms), each with the answer it expects and the rules it is asked with. orchestration/owl_reasoner.py ask answers them by the engine's values, by HermiT and by SHACL's closed world. | — |
| Question | Een gedefinieerd attribuut. | _The question in words._ |
| Subject | Een gedefinieerd attribuut. | _What the question asks about._ |
| Property | Een gedefinieerd attribuut. | _The link or kind asked about (isA for "is a")._ |
| Object | Een gedefinieerd attribuut. | _The thing or class asked about._ |
| Expected | Een gedefinieerd attribuut. | _The answer an ontologist expects: holds, does-not-hold or not-known (open world: nothing says either way)._ |
| Rules on | Een gedefinieerd attribuut. | _The rules the question is asked with, comma separated (Rules ids): it is asked only when every one is on._ |
| Source | Een gedefinieerd attribuut. | _What in Talisman's explainer the question comes from._ |
| Sort Order | Een gedefinieerd attribuut. | _Position in the list._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Question | Expected | Rules on | Source | Sort Order |
|---|---|---|---|---|
| Is Stan a child of Randy? | holds | inverse | The inverse rule: a parent link read the other way. | 1 |
| Is Sharon Randy's spouse? | holds | symmetric | The symmetric rule: a marriage holds both ways. | 2 |
| Is Kyle Stan's friend? | holds | symmetric | The symmetric rule: a friendship holds both ways. | 3 |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Scenario** | The page's buttons. Each one is a fact baseline, explicit fact changes and rule settings, applied in that order. | — |
| Graph | Een gedefinieerd attribuut. | _The graph._ |
| Label | Een gedefinieerd attribuut. | _The button's text._ |
| Note | Een gedefinieerd attribuut. | _The note shown under the buttons after this one is pressed; blank clears it._ |
| Sort Order | Een gedefinieerd attribuut. | _Position among the buttons._ |
| Button Group | Een gedefinieerd attribuut. | _'stan' for the two imagined changes, 'facts' for the buttons under the fact list._ |
| Is Primary | Waar wanneer een lege tekenreeks. | _Drawn as the filled button._ |
| Fact Baseline | Een gedefinieerd attribuut. | _What happens to every listed fact first: keep, built-in (teaching facts on, others off), built-in-detail, all-off, activate-all (each switched on in list order), or next (the next fact on)._ |
| Layout | Een gedefinieerd attribuut. | _The node layout the graph returns to; blank keeps the current positions._ |
| Clears Selection | Waar wanneer een lege tekenreeks. | _Clears the selected node or line._ |
| Clears Form Message | Waar wanneer een lege tekenreeks. | _Clears the Add fact form's message._ |
| Everyone Leaves | Waar wanneer een lege tekenreeks. | _Every individual leaves the town when this scenario runs (the whole cast, as Leave town did); their facts go with them. Undo brings them back._ |
| Picks Default | Waar wanneer een lege tekenreeks. | _For a template (ButtonGroup reset): whether a pick (a relationship, a rule or a defined class) with no ScenarioPicks row is on or off in it. Blank: the template does not touch the picks. A template lists only what differs from its default, so a relationship added later is in the full town and out of the others without anybody editing the others._ |
| Name | Gelijk aan label. | _Order 1. The button's text._ |
| Graph Has Facts to Add | Waar wanneer de gekoppelde graph heeft een facts to add. | _Order 7. Whether a listed fact can still be added._ |
| Is Available | Waar wanneer ten minste één van het volgende geldt: de fact baseline niet ‘next’ is of de vlag ‘graph has facts to add’ is gezet. | _Order 8. False only for Add next fact once every listed fact is in effect._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Label | Note | Sort Order | Button Group | Is Primary | Fact Baseline | Layout | Clears Selection | Clears Form Message | Everyone Leaves | Picks Default | Name ƒ | Graph Has Facts to Add ƒ | Is Available ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Move Stan to grade 5 | This imagined change updates Stan’s grade to 5. His identifier, Person statement and family links stay the same. His other selected details are unchanged. | 1 | stan | false | keep | — | true | true | false | — | Move Stan to grade 5 | true | true |
| Stan leaves school | This imagined change clears Stan’s current school details. His identifier, Person statement and family links remain. Removing a current fact does not say that its opposite is true; school history needs dates. | 2 | stan | false | keep | — | true | true | false | — | Stan leaves school | true | true |
| Add next fact | — | 3 | facts | true | next | — | false | false | false | — | Add next fact | true | true |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Scenario Fact Change** | Fact changes a button makes after its baseline. A blank object key matches every listed value of the property. | — |
| Scenario | Een gedefinieerd attribuut. | _The button._ |
| Subject | Een gedefinieerd attribuut. | _The subject whose facts change._ |
| Property | Een gedefinieerd attribuut. | _The property whose facts change._ |
| Object Key | Een gedefinieerd attribuut. | _The object thing's key or the literal value; blank for every listed value._ |
| Action | Een gedefinieerd attribuut. | _'on' switches the fact on as the newest value; 'off' switches it off._ |
| Adds to List | Waar wanneer een lege tekenreeks. | _Adds the fact to the fact list first when it is not listed._ |
| Sort Order | Een gedefinieerd attribuut. | _Order of the change within the button._ |
| Name | Gelijk aan scenario fact change ID. | _Order 1. The change's key._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Object Key | Action | Adds to List | Sort Order | Name ƒ |
|---|---|---|---|---|
| Person | on | true | 1 | stan-grade-five:Stan\|isA\|Person |
| 5 | on | true | 2 | stan-grade-five:Stan\|hasGradeLevel\|5 |
| Person | on | true | 3 | stan-leaves-school:Stan\|isA\|Person |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Scenario Rule Setting** | Rule switches a button sets. | — |
| Scenario | Een gedefinieerd attribuut. | _The button._ |
| Rule | Een gedefinieerd attribuut. | _The rule switch._ |
| Is Enabled | Waar wanneer een lege tekenreeks. | _The state the button puts the switch in._ |
| Name | Gelijk aan scenario rule setting ID. | _Order 1. The setting's key._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Is Enabled | Name ƒ |
|---|---|
| false | reset-original:inverse |
| false | reset-original:symmetric |
| false | reset-original:chain |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Scenario Pick** | What each template of the town's pop-up has on: a relationship, a rule or a defined class per row, beside the template's PicksDefault. Updating a template as a set is editing its rows here. | — |
| Scenario | Een gedefinieerd attribuut. | _The template (a Scenarios row of ButtonGroup reset)._ |
| Pick Kind | Een gedefinieerd attribuut. | _relationship (Pick is a Properties key), rule (a Rules key) or defined (a switch field of the Graphs row: BigSchoolIsOn...)._ |
| Pick | Een gedefinieerd attribuut. | _The key of the pick, by its kind._ |
| Is on | Waar wanneer een lege tekenreeks. | _Whether the template has the pick on. A pick with no row here follows the template's PicksDefault._ |
| Name | Gelijk aan scenario pick ID. | _Order 1. The row's key._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Pick Kind | Pick | Is on | Name ƒ |
|---|---|---|---|
| relationship | isParentOf | true | basic-town:isParentOf |
| relationship | isChildOf | true | basic-town:isChildOf |
| relationship | isSpouseOf | true | basic-town:isSpouseOf |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Scenario Departure** | An individual who leaves the town when a scenario runs. | — |
| Scenario | Een gedefinieerd attribuut. | _The scenario._ |
| Thing | Een gedefinieerd attribuut. | _The individual who leaves the town when the scenario runs (a name, not a link: the row stays when they have gone)._ |
| Name | Gelijk aan scenario departure ID. | _Order 1. The row's key._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Thing | Name ƒ |
|---|---|
| NorthParkHigh | basic-town:NorthParkHigh |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Node Layout** | Node positions in the graph's 380 by 480 drawing, one set per layout. | — |
| Layout | Een gedefinieerd attribuut. | _The layout: 'default' or 'stan-details'._ |
| Node Key | Een gedefinieerd attribuut. | _The node: a thing's key, or literal\|value\|datatype._ |
| X | Een gedefinieerd attribuut. | _Horizontal position._ |
| Y | Een gedefinieerd attribuut. | _Vertical position._ |
| Name | Gelijk aan node layout ID. | _Order 1. The position's key._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Layout | Node Key | X | Y | Name ƒ |
|---|---|---|---|---|
| default | Marvin | 70 | 45 | default:Marvin |
| default | Randy | 195 | 125 | default:Randy |
| default | Sharon | 318 | 55 | default:Sharon |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Layout Slot** | Places for nodes no layout positions, used in turn. | — |
| Sort Order | Een gedefinieerd attribuut. | _Order in which slots are used._ |
| X | Een gedefinieerd attribuut. | _Horizontal position._ |
| Y | Een gedefinieerd attribuut. | _Vertical position._ |
| Name | Gelijk aan layout slot ID. | _Order 1. The slot's key._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Sort Order | X | Y | Name ƒ |
|---|---|---|---|
| 1 | 330 | 135 | slot-1 |
| 2 | 45 | 120 | slot-2 |
| 3 | 330 | 400 | slot-3 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Page Text** | The page's wording, one row per string. {name}-style placeholders are filled by the page. | — |
| Text | Een gedefinieerd attribuut. | _The string._ |
| Name | Gelijk aan page text ID. | _Order 1. The string's key._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Text | Name ƒ |
|---|---|
| South Park Ontology Explainer, on one rulebook | page-title |
| A rulebook rebuild of the explainer by | byline-prefix |
| Jessica Talisman | byline-author |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Engine** | The execution engines the page can be computed by. Each is a build output of this rulebook. | — |
| Label | Een gedefinieerd attribuut. | _The engine's name in the switcher._ |
| Substrate | Een gedefinieerd attribuut. | _The conformance harness's name for this substrate._ |
| Is Default | Waar wanneer een lege tekenreeks. | _The engine a first visit starts on, on every tab; the header then computes every page with the engine picked there._ |
| Description | Een gedefinieerd attribuut. | _What computes the page on this engine._ |
| Sort Order | Een gedefinieerd attribuut. | _Position in the switcher._ |
| Name | Gelijk aan label. | _Order 1. The engine's name._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Label | Substrate | Is Default | Description | Sort Order | Name ƒ |
|---|---|---|---|---|---|
| Postgres views | effortless-postgres | false | Every value is a column of a generated view; the database computes it when the page reads it. | 1 | Postgres views |
| TypeScript | effortless-typescript | true | The generated TypeScript computes every field from the same rows, with no database. | 2 | TypeScript |
| OWL and SHACL rules | effortless-owl | false | The generated ontology and SHACL rules, run over the same rows by a SPARQL engine. | 3 | OWL and SHACL rules |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Rulebook Tool** | What each rulebook tool adds, for each form of the rulebook. The explainer page and the ontology form's editor list the ontology form's tools; the concept form's editor lists the concept form's. The two forms are the same facts, so they list the same tools. | — |
| Label | Een gedefinieerd attribuut. | _The tool's name._ |
| Adds | Een gedefinieerd attribuut. | _What it adds, for this form of the rulebook._ |
| Href | Een gedefinieerd attribuut. | _Where its link goes; 'editor' means this form's running rulebook editor._ |
| Link Text | Een gedefinieerd attribuut. | _The link's text._ |
| Sort Order | Een gedefinieerd attribuut. | _Position in the panel._ |
| Form | Een gedefinieerd attribuut. | _Which form of the rulebook the tool is about: ontology (things, properties, statements) or concept (tables)._ |
| Name | Gelijk aan label. | _Order 1. The tool's name._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Label | Adds | Href | Link Text | Sort Order | Form | Name ƒ |
|---|---|---|---|---|---|---|
| Interchangeable engines | The same page, computed by Postgres views, generated TypeScript or the generated OWL and SHACL rules. Switch with the control above; nothing else changes. | — | — | 1 | ontology | Interchangeable engines |
| Conformance | Every engine's answers for the current facts, compared value by value with the conformance harness's own rule for when two values are equal. | — | — | 2 | ontology | Conformance |
| Explainer | Hover a dotted value for its rule in plain words and its witness: the values it came from, down to the stated facts. | /rulebook-explainer-dag/pages/index.html | Open the explainer | 3 | ontology | Explainer |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Stop** | The line of stops, where the app opens: the forms one rulebook is shown in, in walking order. Every stop is the same page: its own editor on the left, the town's graph on the right. | — |
| Number | Een gedefinieerd attribuut. | _The stop's place in the line, from 1. The line returns to its first stop after its last._ |
| Label | Een gedefinieerd attribuut. | _The stop's name._ |
| Chip Label | Een gedefinieerd attribuut. | _The stop's name in the line of stops in the header, where there is little room._ |
| Shows | Een gedefinieerd attribuut. | _What a reader sees at this stop: the form the rulebook is shown in._ |
| Adds | Een gedefinieerd attribuut. | _What a reader can add at this stop._ |
| Editor Path | Een gedefinieerd attribuut. | _The page of this app the stop shows on its left side: the stop's own editor. The town's graph is on the right of every stop._ |
| Form | Een gedefinieerd attribuut. | _Which form of the rulebook the stop acts on (ontology, concept or sdlaf): the header's engines, tools and files are that form's._ |
| File Kind | Een gedefinieerd attribuut. | _The kind of file the stop sends out and takes back (owl, linkml or excel); blank for a stop that is edited in place or only read._ |
| Opens Alone | Een gedefinieerd attribuut. | _Which side of the stop opens with the whole page, until a reader shares it out in this browser (left or right; blank for both sides). The Graph stop opens on its own left side, her page, because the town's graph on the right is a graph of the same town._ |
| Name | Gelijk aan label. | _Order 1. The stop's name._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Number | Label | Chip Label | Shows | Adds | Editor Path | Form | File Kind | Opens Alone | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|
| 1 | South Park | South Park | A page made for this town, on the same model: South Park Street, where who lives where and who goes to school, on foot or by bus, is worked out in the page from the town's facts. | A person, a marriage, a parent or a school place, on the graph beside it: the street rearranges itself. | /sdlaf-model/street/ | sdlaf | — | — | South Park |
| 2 | Graph | Graph | Talisman's explainer: the cast, the links between them and what follows. | A fact, by the form or by dragging one person onto another; a rule, by its switch. | /v1/index.html?frame=editor | ontology | — | left | Graph |
| 3 | OWL and SHACL | OWL and SHACL | The Turtle an ontologist opens, edited on the page, and the SHACL checks beside it, which are only read. | An axiom or a fact, typed into the text, or into the file in a tool such as Protégé. | /v2/stop-owl.html?frame=editor | ontology | owl | — | OWL and SHACL |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Rulebook Version** | The versions of the rulebook after version 1, one row per version. Version 1 is this rulebook file, what the platform builds; every later version is a Save in the app, kept here, in the app's own database, and never in this file. A database the build loads again from this file has none (Dev's versions go with it); a published stage's database keeps its own. The app reads them from the view and writes the base table, and keeps the table out of the town: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. Make v1 writes a version into the rulebook file as the new version 1. | — |
| Number | Een gedefinieerd attribuut. | _The version's number, 2 or more (version 1 is the rulebook file). A Save whose rows say what a kept version says is that version again and adds no row._ |
| Version Name | Een gedefinieerd attribuut. | _The name the version was saved under; blank when it was given none._ |
| Hash | Een gedefinieerd attribuut. | _SHA-256 of what the version says: every table's fields and stored rows, without the __meta__ rows that only name the version (rulebook-version, version-name). Two versions that say the same have the same hash._ |
| Saved At | Een gedefinieerd attribuut. | _When the version was saved._ |
| Base Number | Een gedefinieerd attribuut. | _The version the rows were changed from when this one was saved._ |
| Engine | Een gedefinieerd attribuut. | _The engine the town was computed by when this version was saved (an Engines row): the engine it runs on when it is opened again, unless another is picked. Blank on a version saved before this was kept: it then runs on the default engine._ |
| Town | Een gedefinieerd attribuut. | _The town this is a version of (a Towns row), when the site keeps towns for the people who sign in: Number then counts within that town. Blank: a version of the site's own one town._ |
| Is Template | Waar wanneer een lege tekenreeks. | _Whether this version is offered to everybody as a template to start a new town from. Only an admin marks one._ |
| Set Aside At | Een gedefinieerd attribuut. | _Blank while the row is a version. Set when Make v1 made a version the new version 1: the versions kept until then are set aside, not deleted, and the Versions page no longer lists them._ |
| Rows JSON | Een gedefinieerd attribuut. | _The version's stored rows as JSON text: each table's name and its rows, stored fields only._ |
| Name | Berekend als ‘v’, gevolgd door de number. | _Order 1. The version as the Versions page names it._ |

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Rulebook Edit** | The edits made to the rows since they were last a saved version, one row per changed row, so that Undo and Redo can take them back and forward change by change. The rows themselves are in the running app (they are the unsaved changes); this is their record, kept in the app's own database beside the versions, and never in this file. A Save, a Discard, a Switch, a file taken in and a database loaded again start the record over. The app reads and writes it with plain SQL and keeps the table out of the town: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. | — |
| Baseline | Een gedefinieerd attribuut. | _The state of the rows this edit was made on (an id the app makes each time the rows become a saved version, are discarded or are loaded again). An edit of another baseline is of no use: its rows are gone._ |
| Change Number | Een gedefinieerd attribuut. | _The number of the change this row is part of. One change by the reader (a row removed, a triple stated, a file taken in) may touch many rows, and Undo and Redo take it back or forward as one._ |
| Step in Change | Een gedefinieerd attribuut. | _The order of this row inside its change._ |
| Table Name | Een gedefinieerd attribuut. | _The table whose row was changed._ |
| Row Key | Een gedefinieerd attribuut. | _The key of the row that was changed._ |
| Before JSON | Een gedefinieerd attribuut. | _The row as it was, as JSON text; blank when the change added it._ |
| After JSON | Een gedefinieerd attribuut. | _The row as it became, as JSON text; blank when the change removed it._ |
| Row Index | Een gedefinieerd attribuut. | _Where the row stands among its table's rows, so that a row taken away comes back in its place._ |
| Is Undone | Waar wanneer een lege tekenreeks. | _True while the change is taken back (it is what Redo does again). A new change drops the ones that are taken back._ |
| Edited At | Een gedefinieerd attribuut. | _When the change was made._ |
| Name | Berekend als de table name, gevolgd door een spatie, gevolgd door de row key. | _Order 1. The row as the list of edits names it._ |

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Table** | One row per table in this rulebook, mirrored from its structure by the Sync step. Security permissions and delivery features point at these rows rather than at bare table names. | — |
| Table Name | Een gedefinieerd attribuut. | _The rulebook table name again, kept as a plain column so it can be displayed and filtered like any other field._ |
| Description | Een gedefinieerd attribuut. | _What this table holds. Copied from the rulebook on first sync and never overwritten afterwards, so edits made here stick._ |
| Is Meta Table | Waar wanneer een lege tekenreeks. | _True when this table exists to serve the editor or a module (an ERB table, a settings bag) rather than the domain. Set by sync._ |
| Is Tenant Scoped | Waar wanneer een lege tekenreeks. | _True when rows of this table belong to one tenant and must be filtered by tenant for every non-exempt role._ |
| Tenant Parent Table | Een gedefinieerd attribuut. | _For a tenant-scoped table with no tenant column of its own: the parent table the tenant is reached through._ |
| Tenant Parent Field | Een gedefinieerd attribuut. | _The field on this table that points at TenantParentTable, when tenancy is inherited from a parent._ |
| Sort Order | Een gedefinieerd attribuut. | _Display order in lists and reports._ |

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Field** | One row per field of every table in this rulebook, mirrored by the Sync step. Field-level permissions point at these rows. | — |
| ERB Table | Een gedefinieerd attribuut. | _The table this field belongs to._ |
| Field Name | Een gedefinieerd attribuut. | _The field name as it appears in the rulebook schema._ |
| Field Type | Een gedefinieerd attribuut. | _How the value is produced: raw, calculated, lookup, relationship or aggregation. Only raw and relationship fields are real columns on the base table._ |
| Datatype | Een gedefinieerd attribuut. | _The rulebook datatype: string, integer, number, boolean, datetime._ |
| Is Primary Key | Waar wanneer een lege tekenreeks. | _True for the field that identifies a row of its table._ |
| Description | Een gedefinieerd attribuut. | _What this field means. Copied from the rulebook on first sync and never overwritten afterwards._ |

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Role** | A named role that users hold. Its default CRUD and default row filter apply to every table unless an ERBRoleTablePermissions row overrides them. Each role becomes a database role and gets its own schema of permitted views. | — |
| Title | Een gedefinieerd attribuut. | _Human-readable name shown in the editor._ |
| Description | Een gedefinieerd attribuut. | _What this role is for and who typically holds it._ |
| Default CRUD | Een gedefinieerd attribuut. | _Default permissions as any subset of the letters C, R, U and D, for example R or CRUD. Applies to every table with no override._ |
| Default Row Filter | Een gedefinieerd attribuut. | _Default row restriction as a predicate, for example customer_email = {{email}}. Empty means every row. Overridden per table by ERBRoleTablePermissions.RowFilter._ |
| Is Admin Equivalent | Waar wanneer een lege tekenreeks. | _True for a role that bypasses every restriction and sees every table and row._ |
| Is Tenant Exempt | Waar wanneer een lege tekenreeks. | _True for a role allowed to see across tenants; tenant-scoped tables then need no row filter for it._ |
| Sort Order | Een gedefinieerd attribuut. | _Display order._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Title | Description | Default CRUD | Default Row Filter | Is Admin Equivalent | Is Tenant Exempt | Sort Order |
|---|---|---|---|---|---|---|
| Administrator | Sees and changes everything. The project owner holds it. | CRUD | — | true | true | 1 |
| Reader | A visitor who explores the ontology, adds facts and switches rules to see what follows. | CRUD | — | false | false | 2 |
| Ontology editor | The person who keeps the cast, facts and rules up to date. | CRUD | — | false | false | 3 |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB User** | The people and service accounts that sign in to the application, each holding one role. Identity helpers can resolve a signed-in user to a row here by email or external id. | — |
| Email Address | Een gedefinieerd attribuut. | _The email address the user signs in with. Unique._ |
| Display Name | Een gedefinieerd attribuut. | _Name shown in the application._ |
| ERB Role | Een gedefinieerd attribuut. | _The role this user holds._ |
| External User ID | Een gedefinieerd attribuut. | _The subject (sub) claim of the identity provider token, when the application resolves users by id rather than email._ |
| Is Active | Waar wanneer een lege tekenreeks. | _False disables the account without deleting its history._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Email Address | Display Name | External User ID | Is Active |
|---|---|---|---|
| ej@effortlessapi.com | Ej effortless | — | true |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Role Table Permission** | A per-table override of one role default CRUD and row filter. A table with no row here inherits the role defaults. | — |
| ERB Role | Een gedefinieerd attribuut. | _The role this override belongs to._ |
| ERB Table | Een gedefinieerd attribuut. | _The table being overridden._ |
| CRUD | Een gedefinieerd attribuut. | _Permissions for this table as a subset of C, R, U and D. Empty means no access._ |
| Row Filter | Een gedefinieerd attribuut. | _Row restriction for this table as a predicate; may use {{variable}} placeholders. Empty falls back to the role default filter._ |

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Role Field Permission** | A per-field override for one role, used to hide or protect individual columns such as cost, margin or personal data that the table-level grant would otherwise expose. | — |
| ERB Role | Een gedefinieerd attribuut. | _The role this override belongs to._ |
| ERB Field | Een gedefinieerd attribuut. | _The field being overridden._ |
| CRUD | Een gedefinieerd attribuut. | _Permissions for this field as a subset of C, R, U and D. Omitting R removes the column from the role view; omitting U removes it from the role update grant._ |

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Context Variable** | The identity facts a row filter may refer to as {{name}}. Each becomes a generated helper function app.name() that reads the current transaction token or resolves from other helpers. Seeded with user_id, email and role. | — |
| Datatype | Een gedefinieerd attribuut. | _The value type: string, integer, number or boolean. Drives the cast applied in generated SQL._ |
| Source | Een gedefinieerd attribuut. | _jwt-claim to read a claim from the transaction token, or resolver to compute the value with ResolverSql._ |
| Claim Path | Een gedefinieerd attribuut. | _For jwt-claim: the claim to read, for example email or app_metadata.tenant._ |
| Resolver SQL | Een gedefinieerd attribuut. | _For resolver: a SQL expression returning one value; may call other helpers such as app.email()._ |
| Description | Een gedefinieerd attribuut. | _What this variable represents and where its value ultimately comes from._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Datatype | Source | Claim Path | Resolver SQL | Description |
|---|---|---|---|---|
| string | jwt-claim | sub | — | The identity provider subject of the signed-in user. |
| string | jwt-claim | email | — | The email address of the signed-in user. |
| string | resolver | — | select erb_role from public.vw_erb_users where lower(email_address) = lower(app.email()) limit 1 | The role of the signed-in user, looked up in ERBUsers by email. |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Package** | The commercial packages work is sold in. Every epic and feature routes to one package. | — |
| Title | Een gedefinieerd attribuut. | _Package name shown in the report._ |
| Description | Een gedefinieerd attribuut. | _One or two sentences on what the package gives, shown under its title on the proposal._ |
| Primary Phase | Een gedefinieerd attribuut. | _The build phase this package is mainly delivered in._ |
| Sort Order | Een gedefinieerd attribuut. | _Display order._ |

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Epic** | The large themes user stories are grouped under. Each epic belongs to one package. | — |
| Title | Een gedefinieerd attribuut. | _Epic name shown in the report._ |
| Description | Een gedefinieerd attribuut. | _One line on what the epic covers, shown under its title on the proposal._ |
| Price Adjustment | Een gedefinieerd attribuut. | _The amount the epic itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. An epic priced as a whole carries its price here and its stories 0. Blank is none._ |
| Single Package | Waar wanneer een lege tekenreeks. | _True sells the epic as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. The stories keep their prices as internal bookkeeping; the epic price is their sum plus its PriceAdjustment._ |
| Image URL | Een gedefinieerd attribuut. | _A picture shown with the epic on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Package | Een gedefinieerd attribuut. | _The package this epic is sold as part of._ |
| Sort Order | Een gedefinieerd attribuut. | _Display order within the package._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Title | Description | Price Adjustment | Single Package | Image URL | Sort Order |
|---|---|---|---|---|---|
| Her explainer page | Tab one: the page as it was introduced. Readers see the town as a graph, state a fact, switch rules and are told why a conclusion holds. | — | — | — | 1 |
| The ontology as structured data | Tab two: the same facts, rules and properties as statements and grids an editor can change, instead of text. | — | — | — | 2 |
| The concept view | Tab three: the same ontology shaped conceptually, as tables of people, places and classes with a column for each property. | — | — | — | 3 |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Feature** | A concrete capability within an epic. Stories point at a feature, and the feature routes them to a package. | — |
| Title | Een gedefinieerd attribuut. | _Feature name._ |
| ERB Epic | Een gedefinieerd attribuut. | _The epic this feature belongs to._ |
| ERB Package | Een gedefinieerd attribuut. | _The package this feature is delivered in; blank inherits the epic package._ |
| Sort Order | Een gedefinieerd attribuut. | _Display order within the epic._ |

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Effort Class** | Complexity bands a story is placed in. The weight multiplies acceptance criteria into units of work, so it moves the price. The most demanding band must be named G3. | — |
| Title | Een gedefinieerd attribuut. | _Band name such as Routine or Demanding._ |
| Complexity Weight | Een gedefinieerd attribuut. | _Multiplier applied per acceptance criterion. Must be non-zero for any band a story uses._ |
| Sort Order | Een gedefinieerd attribuut. | _Display order from easiest to hardest._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Title | Complexity Weight | Sort Order |
|---|---|---|
| Routine | 1 | 1 |
| Involved | 1.6 | 2 |
| Demanding | 2.5 | 3 |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Delivery Discipline** | How every quoted price divides across kinds of work. The client-visible shares must sum to 100. | — |
| Title | Een gedefinieerd attribuut. | _Discipline name._ |
| Share Percent | Een gedefinieerd attribuut. | _Percentage of every price attributed to this discipline._ |
| Description | Een gedefinieerd attribuut. | _What this discipline covers._ |
| Client Visible | Waar wanneer een lege tekenreeks. | _False hides the discipline from the client-facing report and from the sum-to-100 check._ |
| Sort Order | Een gedefinieerd attribuut. | _Display order._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Title | Share Percent | Description | Client Visible | Sort Order |
|---|---|---|---|---|
| Build | 70 | Modelling and generation. | true | 1 |
| Assurance | 30 | Testing and acceptance. | true | 2 |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Build Phase** | The phases work is scheduled and priced in. Exactly one phase is the current bid. | — |
| Phase Number | Een gedefinieerd attribuut. | _Ordinal of this phase in the plan._ |
| Title | Een gedefinieerd attribuut. | _Phase name shown in the report._ |
| Description | Een gedefinieerd attribuut. | _One or two sentences on what the phase delivers, shown under its title on the proposal._ |
| Price Adjustment | Een gedefinieerd attribuut. | _The amount the phase itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. A phase priced as a whole carries its price here and its stories 0. Blank is none. Not QuotedPrice, which only suggests story prices._ |
| Single Package | Waar wanneer een lege tekenreeks. | _True sells the phase as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. Its stories and epics keep their prices as internal bookkeeping._ |
| Image URL | Een gedefinieerd attribuut. | _A picture shown with the phase on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| Quoted Price | Een gedefinieerd attribuut. | _The price quoted for this phase, in the currency of the proposal._ |
| Duration Months | Een gedefinieerd attribuut. | _Planned duration in months._ |
| Phase Kind | Een gedefinieerd attribuut. | _fixed-price, time-and-materials or priced-option. Drives the commercial grouping._ |
| Is Current Bid | Waar wanneer een lege tekenreeks. | _True for the single phase this document is asking for._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Phase Number | Title | Description | Price Adjustment | Single Package | Image URL | Quoted Price | Duration Months | Phase Kind | Is Current Bid |
|---|---|---|---|---|---|---|---|---|---|
| 1 | The first release | The South Park ontology as one town you can look at and change from four sides. It starts on the original explainer page, then the same facts become editable statements, concept tables and one cohesive model, and the same town goes out to Excel and back and is edited in the rulebook editor. A change made anywhere shows up on every other tab, and the home tab always keeps the original layout. | — | — | — | — | — | fixed-price | true |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB User Story** | The atom of scope: one selectable piece of work, placed in a phase, an epic, a feature and an effort class. | — |
| Req ID | Een gedefinieerd attribuut. | _The requirement identifier shown to the client, for example ACC-01._ |
| Story Text | Een gedefinieerd attribuut. | _The story in the form: as a role I can do something so that outcome._ |
| Short Title | Een gedefinieerd attribuut. | _What the person gets, in a few words, the line the proposal leads with (for example "My wallet"). Blank shows the story text._ |
| Description | Een gedefinieerd attribuut. | _What the story gives, as the proposal tells it: a sentence or a short paragraph in plain words (Markdown). The story text stays the formal statement._ |
| Image URL | Een gedefinieerd attribuut. | _A picture shown with the story on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Build Phase | Een gedefinieerd attribuut. | _The phase this story is delivered in._ |
| ERB Epic | Een gedefinieerd attribuut. | _The epic this story sits under. Read directly, not inferred through the feature._ |
| ERB Feature | Een gedefinieerd attribuut. | _The feature this story implements._ |
| ERB Effort Class | Een gedefinieerd attribuut. | _The complexity band, chosen by what the work is._ |
| Depends on Story | Een gedefinieerd attribuut. | _A story that must exist before this one. Drives the scope cascade; must be acyclic._ |
| Needs New Rulebook Modelling | Waar wanneer een lege tekenreeks. | _True when delivering this story requires new core modelling in the rulebook._ |
| Spike Coverage Percent | Een gedefinieerd attribuut. | _How much of this story was prototyped before the bid, as a percentage._ |
| Rulebook Gap Note | Een gedefinieerd attribuut. | _The note shown when the story needs new modelling._ |
| Roadblock | Een gedefinieerd attribuut. | _When set, the story is waiting on someone outside the build._ |
| Is in Scope | Waar wanneer een lege tekenreeks. | _False when the customer left this story out of the scope they picked (the feature menu, the report scope selector). Blank counts as in scope. Deselecting a story must deselect everything that depends on it._ |
| ERB Role | Een gedefinieerd attribuut. | _The ERBRoles id of the persona this story serves. The proposal menu groups stories Role, then Epic. A plain id rather than a relationship, so Delivery works with Security off._ |
| Price | Een gedefinieerd attribuut. | _The final price of this story, in the currency of the proposal. A stored number, never derived: an estimate may suggest it, and once it is written here it is the price._ |
| Priority | Een gedefinieerd attribuut. | _Order of importance, 1 first. The proposal menu lists stories in this order within an epic._ |
| Is Offered | Waar wanneer een lege tekenreeks. | _False keeps the story off the proposal menu. Blank counts as offered._ |
| Is Included by Default | Waar wanneer een lege tekenreeks. | _True ticks the story when a prospect first opens the proposal (its prerequisites come with it)._ |
| Is Required | Waar wanneer een lege tekenreeks. | _True makes the story part of the base every pick must include: the prospect cannot untick it, and its prerequisites are required with it. Blank counts as optional._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Req ID | Story Text | Short Title | Description | Image URL | Needs New Rulebook Modelling | Spike Coverage Percent | Rulebook Gap Note | Roadblock | Is in Scope | ERB Role | Price | Priority | Is Offered | Is Included by Default | Is Required |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| US-001 | As a Reader, I can see the people, places and classes as a graph with their links, so that I understand who is related to whom. | See the town as a graph | The first thing a reader sees: every person and place with a portrait, and the stated facts drawn as links between them. | — | — | — | — | — | false | customer | 200 | 1 | true | true | true |
| US-002 | As a Reader, I can state a new fact, so that I see what follows from it. | Add a fact and watch it ripple | A small form to say something new about the cast; the graph updates and anything newly concluded is marked as concluded. | — | — | — | — | — | false | customer | 200 | 2 | true | true | false |
| US-003 | As a Reader, I can switch each rule on or off, so that I see what each rule contributes. | Switch the rules on and off | One switch per rule. Turning one off removes what only it concluded; turning it on brings it back. | — | — | — | — | — | false | customer | 200 | 3 | true | true | true |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Acceptance Criterion** | What is being committed to for a story, one testable statement per row. The unit of pricing and the acceptance ledger. | — |
| ERB User Story | Een gedefinieerd attribuut. | _The story this criterion belongs to._ |
| Criterion | Een gedefinieerd attribuut. | _The testable statement._ |
| Sort Order | Een gedefinieerd attribuut. | _The order criteria are read in._ |
| Depends on Criterion | Een gedefinieerd attribuut. | _A criterion that must pass before this one is meaningful._ |
| Is Accepted | Waar wanneer een lege tekenreeks. | _True once the client has accepted this criterion as met._ |
| Accepted At | Een gedefinieerd attribuut. | _When IsAccepted was last set true. Cleared when the acceptance is withdrawn._ |
| Accepted by | Een gedefinieerd attribuut. | _Who accepted it: an email address or a name. Blank when the editor does not know._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Criterion | Sort Order | Is Accepted | Accepted At | Accepted by |
|---|---|---|---|---|
| Every person and place in the cast appears as a node with a portrait or a label. | 1 | false | — | — |
| Each stated fact is drawn as a labelled link between its two nodes. | 2 | false | — | — |
| The graph fits and is readable on a phone screen 360px wide. | 3 | false | — | — |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Proposal Section** | Your own prose for the proposal, keyed by section. A meta table that drives the document only. | — |
| Section Key | Een gedefinieerd attribuut. | _Which section this targets, for example what-this-is or cost-curve._ |
| Title | Een gedefinieerd attribuut. | _Heading override; blank keeps the shipped heading._ |
| Body | Een gedefinieerd attribuut. | _The prose. Supports **bold**, *italic* and {placeholder} facts._ |
| Mode | Een gedefinieerd attribuut. | _replace, append or prepend; default append._ |
| Sort Order | Een gedefinieerd attribuut. | _Order within a section key._ |
| Client Visible | Waar wanneer een lege tekenreeks. | _False hides this row from the client-facing document._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Section Key | Title | Body | Mode | Sort Order | Client Visible |
|---|---|---|---|---|---|
| masthead | The South Park Ontology Explainer | — | — | 1 | true |
| thesis | One town, four tabs, one set of facts | Start on the original explainer page, then edit the same ontology as statements, as concepts and as one cohesive model, through Excel or in the rulebook editor, and watch every change show up everywhere else. You pick from {{stories}} stories; your pick comes to {{total}}. | — | 2 | true |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Status Snapshot** | The delivery status at one moment, appended whenever acceptance or scope changes, so progress over time is a list of rows (a burn-up), not git archaeology. Counts cover the in-scope stories only. | — |
| Taken At | Een gedefinieerd attribuut. | _When this status was recorded._ |
| ERB Build Phase | Een gedefinieerd attribuut. | _The phase that was the current bid when the snapshot was taken._ |
| Stories in Scope | Een gedefinieerd attribuut. | _How many stories were in scope._ |
| Criteria Total | Een gedefinieerd attribuut. | _Acceptance criteria across the in-scope stories._ |
| Criteria Accepted | Een gedefinieerd attribuut. | _Of those, how many were accepted._ |
| Units Total | Een gedefinieerd attribuut. | _Units of work in scope: criteria times their story effort weight._ |
| Units Accepted | Een gedefinieerd attribuut. | _Units of work accepted._ |
| Accepted Percent | Een gedefinieerd attribuut. | _UnitsAccepted as a percentage of UnitsTotal, 0 to 100._ |
| Note | Een gedefinieerd attribuut. | _What changed, for example criterion acc-01-a accepted._ |

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Story Dependency** | One row per prerequisite: the story cannot be delivered without the one it depends on. A story may need several. Together with ERBUserStories.DependsOnStory these edges must stay acyclic; picking a story brings every prerequisite, dropping one takes every dependent. | — |
| ERB User Story | Een gedefinieerd attribuut. | _The story that has the prerequisite._ |
| Depends on Story | Een gedefinieerd attribuut. | _The story it needs first._ |
| Note | Een gedefinieerd attribuut. | _Why the dependency exists, when it is not obvious._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Note |
|---|
| The concept tables are one of the forms that must show a change. |
| The model is one of the forms that must show a change. |
| The concepts it returns are the concept tables. |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Proposal Line** | Proposal lines beyond the stories: a deliverable we build, a service, a licence, maintenance, or a third party cost passed through at cost. Every amount is a stored number. The build total of a pick is its stories plus its one-time build lines; a percent line is a percent of that build total, worked out at pick time. | — |
| Title | Een gedefinieerd attribuut. | _The line as the customer reads it._ |
| Description | Een gedefinieerd attribuut. | _What it covers._ |
| Kind | Een gedefinieerd attribuut. | _build (a deliverable we build: counts toward the build total), service (time-based work such as lab or field-trial support), license, maintenance, pass-through (a third party cost charged at cost: never discounted, shown apart from our price) or other._ |
| Basis | Een gedefinieerd attribuut. | _fixed (Amount), percent (Percent of the picked build total: stories plus one-time build lines) or hourly (Hours times HourlyRate)._ |
| Amount | Een gedefinieerd attribuut. | _The amount of a fixed line._ |
| Percent | Een gedefinieerd attribuut. | _The percent of a percent line, 0 to 100._ |
| Hours | Een gedefinieerd attribuut. | _The hours of an hourly line._ |
| Hourly Rate | Een gedefinieerd attribuut. | _The rate of an hourly line._ |
| Recurrence | Een gedefinieerd attribuut. | _one-time, monthly or yearly._ |
| Yearly Amount | Een gedefinieerd attribuut. | _For a monthly line: what it costs paid a year at a time (500 for a 50 a month line). Set, the customer chooses to pay monthly or yearly; blank, monthly only._ |
| Is Optional | Waar wanneer een lege tekenreeks. | _True lets the customer leave the line out._ |
| Is Included by Default | Waar wanneer een lege tekenreeks. | _For an optional line: true ticks it when the proposal first opens._ |
| Is Estimate | Waar wanneer een lege tekenreeks. | _True when Amount is our estimate of a price someone else sets (a licence, lab fees): shown as an estimate until their quote replaces it._ |
| Line Group | Een gedefinieerd attribuut. | _The heading the line is listed under on the menu, such as Getting to the field or Third-party costs. Blank lists it under its kind._ |
| Sort Order | Een gedefinieerd attribuut. | _Display order._ |

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Discount Tier** | Volume discount tiers. When the discountable total of a pick (every one-time line and story that is not pass-through) reaches MinimumAmount, Percent comes off it; the highest tier reached applies. Recurring and pass-through amounts are never discounted. | — |
| Title | Een gedefinieerd attribuut. | _The tier as the customer reads it._ |
| Minimum Amount | Een gedefinieerd attribuut. | _The discountable total at which the tier starts._ |
| Percent | Een gedefinieerd attribuut. | _The discount, 0 to 100._ |
| Sort Order | Een gedefinieerd attribuut. | _Display order._ |

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **App User** | The people who may sign in. There is no sign-up: a proven email address only gets someone in when it is a row here and IsActive. Roles come from this table, never from a token. Added by the effortless-magic-links seed because the project had no table of people of its own. | — |
| Email Address | Een gedefinieerd attribuut. | _The address the person signs in with. Matched case-blind against the email they prove._ |
| Display Name | Een gedefinieerd attribuut. | _How the app shows this person._ |
| App Role | Een gedefinieerd attribuut. | _What the person may do: a row of AppRoles (admin, member, ...)._ |
| Is Active | Waar wanneer een lege tekenreeks. | _False keeps the row but lets the person in no more, open sessions included._ |
| Name | Gelijk aan display name. | _Order 1. Display label for this person._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Email Address | Display Name | Is Active | Name ƒ |
|---|---|---|---|
| admin@southpark.test | Town Admin | true | Town Admin |
| stan@southpark.test | Stan | true | Stan |
| ej@effortlessapi.com | EJ | true | EJ |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **App Role** | What a signed-in person may be. A person's AppRole points here; policies ask app.has_role('<AppRoleId>'). Added by the effortless-magic-links seed because the project had no roles of its own. | — |
| Title | Een gedefinieerd attribuut. | _How the app shows the role._ |
| Description | Een gedefinieerd attribuut. | _What someone holding it does._ |
| Name | Gelijk aan title. | _Order 1. Display label for this role._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Title | Description | Name ƒ |
|---|---|---|
| Admin | Sees and changes everything, manages who may sign in. | Admin |
| Member | Uses the app. | Member |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Customization** | SQL the rulebook's field model cannot express, carried with the rulebook to Dev and to every published stage (update-effortless-schema.sql). A row named for a lettered file is that file's SQL. | — |
| Name | Een gedefinieerd attribuut. | _The file it becomes (02b-customize-functions.sql, 04b-customize-policies.sql, ...) or the object an override replaces._ |
| Customization Type | Een gedefinieerd attribuut. | _FunctionOverride or SchemaOverride for an override; anything for a named file._ |
| SQL Code | Een gedefinieerd attribuut. | _The SQL._ |
| SQL Target | Een gedefinieerd attribuut. | _Empty or Postgres._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name | Customization Type | SQL Code | SQL Target |
|---|---|---|---|
| 02b-customize-functions.sql | Custom | -- >>> effortless-magic-links (02b-customize-functions.sql; written by server/magic-links/scripts/install.mjs from magic-links.config.json: change the config and re-run it, never edit here)<br>-- The database half of sign-in (effortless-magic-links). Becomes the seed's block in the<br>-- project's ERBCustomizations row "02b-customize-functions.sql", so it reaches Dev (the build<br>-- seeds postgres/02b-customize-functions.sql from it) and every published stage (the release<br>-- runs it inside update-effortless-schema.sql, as the database owner). Idempotent.<br>--<br>-- The chain: a person proves an email (magic-links, checked by the project's server), the<br>-- server asks auth.issue_session(email) for this app's own session, and every request runs<br>-- inside auth.sign_in(session), which checks it and keeps the claims for that transaction.<br>-- The policies (the 04b block) read app.session().<br>--<br>-- Sessions are HS256 tokens signed with a key that belongs to THIS database: made here on<br>-- first install, kept in auth.ml_key, which no request role can read. A Dev session is worth<br>-- nothing on Production, and there is no key to copy around.<br>--<br>-- Placeholders {{...}} are filled from magic-links.config.json by server/sql.js.<br><br>CREATE SCHEMA IF NOT EXISTS auth;<br>CREATE SCHEMA IF NOT EXISTS app;<br>GRANT USAGE ON SCHEMA auth TO PUBLIC;<br>GRANT USAGE ON SCHEMA app TO PUBLIC;<br><br>CREATE TABLE IF NOT EXISTS auth.ml_key (<br>  id         integer     PRIMARY KEY DEFAULT 1 CHECK (id = 1),<br>  k_ipad     bytea       NOT NULL,<br>  k_opad     bytea       NOT NULL,<br>  created_at timestamptz NOT NULL DEFAULT now()<br>);<br>-- stage = 'live' once a published stage has started against this database. Never undone.<br>CREATE TABLE IF NOT EXISTS auth.ml_settings (<br>  key   text PRIMARY KEY,<br>  value text NOT NULL<br>);<br>REVOKE ALL ON auth.ml_key, auth.ml_settings FROM PUBLIC;<br><br>-- ---------------------------------------------------------------- bytes<br><br>CREATE OR REPLACE FUNCTION auth.ml_xor(b bytea, pad integer) RETURNS bytea<br>LANGUAGE plpgsql IMMUTABLE AS $f$<br>DECLARE out bytea := b; i integer;<br>BEGIN<br>  FOR i IN 0 .. length(b) - 1 LOOP<br>    out := set_byte(out, i, get_byte(b, i) # pad);<br>  END LOOP;<br>  RETURN out;<br>END $f$;<br><br>CREATE OR REPLACE FUNCTION auth.ml_b64url(b bytea) RETURNS text<br>LANGUAGE sql IMMUTABLE AS $f$ SELECT translate(encode(b, 'base64'), E'+/=\n', '-_') $f$;<br><br>CREATE OR REPLACE FUNCTION auth.ml_b64url_decode(p text) RETURNS bytea<br>LANGUAGE sql IMMUTABLE AS $f$<br>  SELECT decode(translate(p, '-_', '+/') \|\| repeat('=', (4 - length(p) % 4) % 4), 'base64')<br>$f$;<br><br>-- The key: 64 random bytes (the SHA-256 block size), stored as the two padded halves HMAC uses.<br>-- gen_random_uuid() is core since Postgres 13 and draws from the strong random source.<br>INSERT INTO auth.ml_key (id, k_ipad, k_opad)<br>SELECT 1, auth.ml_xor(k, 54), auth.ml_xor(k, 92)<br>  FROM (SELECT sha256(convert_to(gen_random_uuid()::text \|\| gen_random_uuid()::text, 'UTF8'))<br>            \|\| sha256(convert_to(gen_random_uuid()::text \|\| gen_random_uuid()::text, 'UTF8')) AS k) s<br>ON CONFLICT (id) DO NOTHING;<br><br>-- HMAC-SHA256(key, msg) = H(k_opad \|\| H(k_ipad \|\| msg)). Only the owner's own functions call it.<br>CREATE OR REPLACE FUNCTION auth.ml_hmac(msg text) RETURNS bytea<br>LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  SELECT sha256(k.k_opad \|\| sha256(k.k_ipad \|\| convert_to(msg, 'UTF8'))) FROM auth.ml_key k WHERE k.id = 1<br>$f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_hmac(text) FROM PUBLIC;<br><br>-- ---------------------------------------------------------------- live or simulated<br><br>CREATE OR REPLACE FUNCTION auth.is_live() RETURNS boolean<br>LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  SELECT coalesce((SELECT s.value = 'live' FROM auth.ml_settings s WHERE s.key = 'stage'), false)<br>$f$;<br><br>-- One way. The project's server calls it when it starts on a published stage.<br>CREATE OR REPLACE FUNCTION auth.go_live() RETURNS void<br>LANGUAGE sql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  INSERT INTO auth.ml_settings (key, value) VALUES ('stage', 'live')<br>  ON CONFLICT (key) DO UPDATE SET value = 'live'<br>$f$;<br><br>-- ---------------------------------------------------------------- the people (the mapping)<br><br>-- One approved person, read through the users view as the owner (row security off, so it<br>-- works before anyone is signed in). Late-bound: a project whose users table has not been<br>-- built yet still installs, and finds nobody.<br>CREATE OR REPLACE FUNCTION auth.ml_user(p_email text, p_key text)<br>RETURNS TABLE (user_key text, email text, name text, active boolean, roles text[], extra jsonb)<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog, public SET row_security = off AS $f$<br>BEGIN<br>  RETURN QUERY<br>  SELECT (u."app_user_id")::text, lower((u."email_address")::text), (u."display_name")::text,<br>         (coalesce(u."is_active", true)), (array_remove(string_to_array(replace(coalesce(u."app_role"::text, ''), ' ', ''), ','), '')), ('{}'::jsonb)<br>    FROM public."vw_app_users" u<br>   WHERE CASE WHEN p_key IS NOT NULL THEN (u."app_user_id")::text = p_key<br>              ELSE lower((u."email_address")::text) = lower(p_email) END<br>   ORDER BY (coalesce(u."is_active", true)) DESC<br>   LIMIT 1;<br>EXCEPTION WHEN undefined_table OR undefined_column THEN<br>  RETURN;<br>END $f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_user(text, text) FROM PUBLIC;<br><br>-- Before any code is sent: is this an approved, active person? Says nothing else.<br>CREATE OR REPLACE FUNCTION auth.email_is_approved(p_email text) RETURNS boolean<br>LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  SELECT coalesce((SELECT u.active FROM auth.ml_user(p_email, NULL) u), false)<br>$f$;<br><br>-- ---------------------------------------------------------------- sessions<br><br>CREATE OR REPLACE FUNCTION auth.ml_sign(claims jsonb) RETURNS text<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>DECLARE input text;<br>BEGIN<br>  input := auth.ml_b64url(convert_to('{"alg":"HS256","typ":"JWT"}', 'UTF8'))<br>        \|\| '.' \|\| auth.ml_b64url(convert_to(claims::text, 'UTF8'));<br>  RETURN input \|\| '.' \|\| auth.ml_b64url(auth.ml_hmac(input));<br>END $f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_sign(jsonb) FROM PUBLIC;<br><br>CREATE OR REPLACE FUNCTION auth.ml_issue(p_email text, p_simulated boolean) RETURNS text<br>LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>DECLARE u record; now_s bigint := floor(extract(epoch FROM clock_timestamp()));<br>BEGIN<br>  IF p_simulated AND auth.is_live() THEN<br>    RAISE EXCEPTION 'magic_links: this database has run real sign-in; simulated users are refused for good';<br>  END IF;<br>  SELECT * INTO u FROM auth.ml_user(p_email, NULL);<br>  IF NOT FOUND OR NOT u.active THEN RETURN NULL; END IF;<br>  RETURN auth.ml_sign(<br>    u.extra<br>    \|\| jsonb_build_object('iss', 'effortless-magic-links', 'sub', u.user_key, 'email', u.email,<br>                          'name', u.name, 'roles', to_jsonb(u.roles), 'role', u.roles[1],<br>                          'iat', now_s, 'exp', now_s + 28800)<br>    \|\| CASE WHEN p_simulated THEN '{"simulated": true}'::jsonb ELSE '{}'::jsonb END);<br>END $f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_issue(text, boolean) FROM PUBLIC;<br><br>-- After the email is proven (the project's server checks the magic-links token). NULL when the<br>-- address is not an approved, active person.<br>CREATE OR REPLACE FUNCTION auth.issue_session(p_email text) RETURNS text<br>LANGUAGE sql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$ SELECT auth.ml_issue(p_email, false) $f$;<br><br>-- Dev's "pick your user": the same session, marked simulated. Refused on a live database.<br>CREATE OR REPLACE FUNCTION auth.issue_simulated_session(p_email text) RETURNS text<br>LANGUAGE sql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$ SELECT auth.ml_issue(p_email, true) $f$;<br><br>-- The claims of a good session, refreshed from the person's row (roles, name, extra claims), or<br>-- NULL: a bad signature, expired, simulated on a live database, or the person is gone or inactive.<br>CREATE OR REPLACE FUNCTION auth.read_session(token text) RETURNS jsonb<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>DECLARE parts text[]; claims jsonb; u record;<br>BEGIN<br>  IF token IS NULL OR token !~ '^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$' THEN RETURN NULL; END IF;<br>  parts := string_to_array(token, '.');<br>  IF auth.ml_b64url(auth.ml_hmac(parts[1] \|\| '.' \|\| parts[2])) <> parts[3] THEN RETURN NULL; END IF;<br>  claims := convert_from(auth.ml_b64url_decode(parts[2]), 'UTF8')::jsonb;<br>  IF coalesce((claims ->> 'exp')::numeric, 0) <= extract(epoch FROM clock_timestamp()) THEN RETURN NULL; END IF;<br>  IF coalesce((claims ->> 'simulated')::boolean, false) AND auth.is_live() THEN RETURN NULL; END IF;<br>  SELECT * INTO u FROM auth.ml_user(NULL, claims ->> 'sub');<br>  IF NOT FOUND OR NOT u.active THEN RETURN NULL; END IF;<br>  RETURN claims \|\| u.extra<br>      \|\| jsonb_build_object('email', u.email, 'name', u.name, 'roles', to_jsonb(u.roles), 'role', u.roles[1]);<br>END $f$;<br><br>-- Every request: BEGIN; SELECT auth.sign_in($session); <the query>; COMMIT.<br>-- Keeps the claims for this transaction (app.jwt, which the editor's generated RBAC helpers read<br>-- too) and, on a connection that row-level security does not hold (a superuser, as in Dev, or the<br>-- tables' owner), switches to ml_app so it does. No SET clause on purpose: one would scope the<br>-- role change to the function.<br>CREATE OR REPLACE FUNCTION auth.sign_in(token text) RETURNS text<br>LANGUAGE plpgsql VOLATILE AS $f$<br>DECLARE c jsonb; unheld boolean;<br>BEGIN<br>  c := auth.read_session(token);<br>  IF c IS NULL THEN<br>    RAISE EXCEPTION 'invalid_session: sign in again' USING ERRCODE = '28000';<br>  END IF;<br>  PERFORM pg_catalog.set_config('app.jwt', c::text, true);<br>  SELECT r.rolsuper OR r.rolbypassrls INTO unheld FROM pg_catalog.pg_roles r WHERE r.rolname = current_user;<br>  IF NOT unheld THEN<br>    unheld := EXISTS (SELECT 1 FROM pg_catalog.pg_class t JOIN pg_catalog.pg_namespace n ON n.oid = t.relnamespace<br>                       WHERE n.nspname = 'public' AND t.relkind IN ('r', 'p') AND t.relowner = (SELECT oid FROM pg_catalog.pg_roles WHERE rolname = current_user));<br>  END IF;<br>  IF unheld THEN<br>    IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_roles WHERE rolname = 'ml_app')<br>       OR NOT pg_catalog.pg_has_role(current_user, 'ml_app', 'MEMBER') THEN<br>      RAISE EXCEPTION 'magic_links: % is not held to row-level security, and there is no ml_app role it may run as', current_user;<br>    END IF;<br>    PERFORM pg_catalog.set_config('role', 'ml_app', true);<br>  END IF;<br>  RETURN c ->> 'email';<br>END $f$;<br><br>-- Code that must act for nobody in particular (a webhook, bookkeeping) on a published stage,<br>-- where the app's connection is held to row-level security: BEGIN; SELECT auth.as_system(); ...<br>CREATE OR REPLACE FUNCTION auth.as_system() RETURNS void<br>LANGUAGE sql VOLATILE AS $f$ SELECT pg_catalog.set_config('app.ml_system', 'on', true) $f$;<br><br>-- Dev's pick-your-user list. Refused on a live database.<br>CREATE OR REPLACE FUNCTION auth.simulated_users()<br>RETURNS TABLE (user_key text, email text, name text, roles text[])<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog, public SET row_security = off AS $f$<br>BEGIN<br>  IF auth.is_live() THEN RAISE EXCEPTION 'magic_links: simulated users are refused on a live database'; END IF;<br>  RETURN QUERY<br>  SELECT (u."app_user_id")::text, lower((u."email_address")::text), (u."display_name")::text, (array_remove(string_to_array(replace(coalesce(u."app_role"::text, ''), ' ', ''), ','), ''))<br>    FROM public."vw_app_users" u<br>   WHERE (coalesce(u."is_active", true)) AND (u."email_address") IS NOT NULL<br>   ORDER BY 4, 3, 2;<br>EXCEPTION WHEN undefined_table OR undefined_column THEN<br>  RETURN;<br>END $f$;<br><br>-- How many active people hold the admin role (the setup screen's "ready to publish").<br>CREATE OR REPLACE FUNCTION auth.admin_count() RETURNS integer<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog, public SET row_security = off AS $f$<br>DECLARE n integer;<br>BEGIN<br>  SELECT count(*) INTO n FROM public."vw_app_users" u<br>   WHERE (coalesce(u."is_active", true)) AND EXISTS (SELECT 1 FROM unnest(array_remove(string_to_array(replace(coalesce(u."app_role"::text, ''), ' ', ''), ','), '')) r WHERE lower(r) = lower('admin'));<br>  RETURN n;<br>EXCEPTION WHEN undefined_table OR undefined_column THEN<br>  RETURN 0;<br>END $f$;<br><br>-- ---------------------------------------------------------------- what policies read<br><br>CREATE OR REPLACE FUNCTION app.session() RETURNS jsonb<br>LANGUAGE sql STABLE AS $f$ SELECT coalesce(nullif(current_setting('app.jwt', true), '')::jsonb, '{}'::jsonb) $f$;<br><br>CREATE OR REPLACE FUNCTION app.is_signed_in() RETURNS boolean<br>LANGUAGE sql STABLE AS $f$ SELECT app.session() ? 'sub' $f$;<br><br>CREATE OR REPLACE FUNCTION app.user_key() RETURNS text<br>LANGUAGE sql STABLE AS $f$ SELECT nullif(app.session() ->> 'sub', '') $f$;<br><br>CREATE OR REPLACE FUNCTION app.jwt_email() RETURNS text<br>LANGUAGE sql STABLE AS $f$ SELECT nullif(app.session() ->> 'email', '') $f$;<br><br>CREATE OR REPLACE FUNCTION app.claim(p_name text) RETURNS text<br>LANGUAGE sql STABLE AS $f$ SELECT app.session() ->> p_name $f$;<br><br>-- The parameter keeps bases' name (required_role): bases' core defines app.has_role too, and CREATE OR REPLACE<br>-- cannot rename a parameter, so on a published stage a different name stops the release.<br>CREATE OR REPLACE FUNCTION app.has_role(required_role text) RETURNS boolean<br>LANGUAGE sql STABLE AS $f$<br>  SELECT EXISTS (SELECT 1 FROM jsonb_array_elements_text(coalesce(app.session() -> 'roles', '[]'::jsonb)) r<br>                  WHERE lower(r) = lower(required_role))<br>$f$;<br><br>CREATE OR REPLACE FUNCTION app.is_admin() RETURNS boolean<br>LANGUAGE sql STABLE AS $f$ SELECT app.has_role('admin') $f$;<br><br>CREATE OR REPLACE FUNCTION app.is_system() RETURNS boolean<br>LANGUAGE sql STABLE AS $f$ SELECT coalesce(current_setting('app.ml_system', true), '') = 'on' $f$;<br>-- <<< effortless-magic-links<br> | Postgres |
| 04b-customize-policies.sql | Custom | -- >>> effortless-magic-links (04b-customize-policies.sql; written by server/magic-links/scripts/install.mjs from magic-links.config.json: change the config and re-run it, never edit here)<br>-- The database enforces (effortless-magic-links). Becomes the seed's block in the project's<br>-- ERBCustomizations row "04b-customize-policies.sql": Dev runs it after every rebuild (the build<br>-- seeds postgres/04b-customize-policies.sql from the row) and every published stage runs it on<br>-- every publish (update-effortless-schema.sql, section 9, as the database owner), so policies a<br>-- rebuild drops come straight back. Idempotent.<br>--<br>--   * Policies apply to every role that is not the tables' owner or a superuser: on a published<br>--     stage that is the app's own connection (<database>_app); in Dev, where the API connects as a<br>--     superuser, auth.sign_in switches to ml_app, made here when this connection may make roles.<br>--   * every table gets ml_require_signed_in, RESTRICTIVE: whatever else a policy says, nobody who<br>--     is not signed in (or system code, auth.as_system) reads or writes a row.<br>--   * a table with no policy of the project's own also gets ml_allow_all, so out of the box any<br>--     signed-in person can do anything. The moment the project writes a policy for a table (any<br>--     name not starting ml_), that default steps aside and never ORs the stricter rule away.<br>--     (effortless_app_all, the platform's own default for the app role, is not the project's.)<br>--   * the people: you read your own row, an admin reads and changes everyone. The roles: anyone<br>--     signed in reads them, an admin changes them.<br>--   * every vw_* view runs as the caller (security_invoker), or it would walk past all of this.<br><br>DO $ml$<br>DECLARE r record; is_super boolean;<br>BEGIN<br>  IF current_setting('server_version_num')::int < 150000 THEN<br>    RAISE EXCEPTION 'effortless-magic-links needs Postgres 15+ (security_invoker views); found %', current_setting('server_version');<br>  END IF;<br><br>  SELECT rolsuper INTO is_super FROM pg_roles WHERE rolname = current_user;<br>  IF is_super AND NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'ml_app') THEN<br>    CREATE ROLE ml_app NOLOGIN;<br>  END IF;<br>  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'ml_app') AND is_super THEN<br>    GRANT USAGE ON SCHEMA public, app, auth TO ml_app;<br>    GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO ml_app;<br>    GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO ml_app;<br>    GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO ml_app;<br>    ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO ml_app;<br>    ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO ml_app;<br>  END IF;<br><br>  FOR r IN SELECT c.relname, c.relkind<br>             FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace<br>            WHERE n.nspname = 'public' AND c.relkind IN ('r', 'p', 'v') LOOP<br>    IF r.relkind = 'v' THEN<br>      EXECUTE format('ALTER VIEW public.%I SET (security_invoker = true)', r.relname);<br>      CONTINUE;<br>    END IF;<br><br>    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_require_signed_in ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_allow_all ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_people_read ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_people_write ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_roles_read ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_roles_write ON public.%I', r.relname);<br><br>    EXECUTE format($p$CREATE POLICY ml_require_signed_in ON public.%I AS RESTRICTIVE FOR ALL<br>      USING ((SELECT app.is_system() OR app.is_signed_in()))<br>      WITH CHECK ((SELECT app.is_system() OR app.is_signed_in()))$p$, r.relname);<br><br>    IF r.relname = 'app_users' THEN<br>      EXECUTE format($p$CREATE POLICY ml_people_read ON public.%I FOR SELECT<br>        USING ((SELECT app.is_system() OR app.is_admin()) OR ("app_user_id"::text = app.user_key()))$p$, r.relname);<br>      EXECUTE format($p$CREATE POLICY ml_people_write ON public.%I FOR ALL<br>        USING ((SELECT app.is_system() OR app.is_admin()))<br>        WITH CHECK ((SELECT app.is_system() OR app.is_admin()))$p$, r.relname);<br>    ELSIF r.relname = NULL THEN<br>      EXECUTE format($p$CREATE POLICY ml_people_read ON public.%I FOR SELECT<br>        USING ((SELECT app.is_system() OR app.is_admin()) OR (false))$p$, r.relname);<br>      EXECUTE format($p$CREATE POLICY ml_people_write ON public.%I FOR ALL<br>        USING ((SELECT app.is_system() OR app.is_admin()))<br>        WITH CHECK ((SELECT app.is_system() OR app.is_admin()))$p$, r.relname);<br>    ELSIF r.relname = 'app_roles' THEN<br>      EXECUTE format('CREATE POLICY ml_roles_read ON public.%I FOR SELECT USING (true)', r.relname);<br>      EXECUTE format($p$CREATE POLICY ml_roles_write ON public.%I FOR ALL<br>        USING ((SELECT app.is_system() OR app.is_admin()))<br>        WITH CHECK ((SELECT app.is_system() OR app.is_admin()))$p$, r.relname);<br>    ELSIF NOT EXISTS (SELECT 1 FROM pg_policies<br>                       WHERE schemaname = 'public' AND tablename = r.relname<br>                         AND policyname NOT LIKE 'ml\_%' AND policyname <> 'effortless_app_all') THEN<br>      EXECUTE format('CREATE POLICY ml_allow_all ON public.%I FOR ALL USING (true) WITH CHECK (true)', r.relname);<br>    END IF;<br>  END LOOP;<br>END $ml$;<br>-- <<< effortless-magic-links<br> | Postgres |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Town** | A person's towns (SAAS-PLAN.md). A town is a list of versions (RulebookVersions rows whose Town is this row): each a snapshot of the whole town at a moment, shown at home as a house. The rows are kept in the site's own database, like RulebookVersions; the rulebook file holds none. | — |
| Name | Gelijk aan label. | _Order 1. The town as it is named._ |
| Label | Een gedefinieerd attribuut. | _The town's name, as its owner sees it at home._ |
| App User | Een gedefinieerd attribuut. | _The person whose town it is (an AppUsers row). Only that person sees it and opens its versions._ |
| Created At | Een gedefinieerd attribuut. | _When the town was made._ |
| Started From | Een gedefinieerd attribuut. | _What the town was started from: the name of the template its first version was copied from._ |

## 2 Feittypen

- een **firing kind** verwijst naar precies één **rule**
- een **thing** kan naar één **portrait** verwijzen
- een **portrait aliase** verwijst naar precies één **portrait**
- een **property** kan naar één **thing** verwijzen
- een **property axiom** verwijst naar precies één **firing kind**
- een **property axiom** verwijst naar precies één **property**
- een **statement** verwijst naar precies één **graph**
- een **statement** verwijst naar precies één **thing**
- een **statement** verwijst naar precies één **property**
- een **firing** verwijst naar precies één **firing kind**
- een **firing** verwijst naar precies één **rule**
- een **firing** verwijst naar precies één **statement**
- een **disjoint check** verwijst naar precies één **graph**
- een **disjoint check** verwijst naar precies één **rule**
- een **disjoint check** verwijst naar precies één **statement**
- een **vocabulary link** kan naar één **thing** verwijzen
- een **vocabulary link** kan naar één **property** verwijzen
- een **vocabulary link** verwijst naar precies één **vocabulary**
- een **competency question** verwijst naar precies één **thing**
- een **competency question** verwijst naar precies één **property**
- een **scenario** verwijst naar precies één **graph**
- een **scenario fact change** verwijst naar precies één **scenario**
- een **scenario fact change** verwijst naar precies één **thing**
- een **scenario fact change** verwijst naar precies één **property**
- een **scenario rule setting** verwijst naar precies één **scenario**
- een **scenario rule setting** verwijst naar precies één **rule**
- een **scenario pick** verwijst naar precies één **scenario**
- een **scenario departure** verwijst naar precies één **scenario**
- een **rulebook version** kan naar één **engine** verwijzen
- een **rulebook version** kan naar één **town** verwijzen
- een **ERB table** kan naar één **ERB table** verwijzen
- een **ERB field** kan naar één **ERB table** verwijzen
- een **ERB user** kan naar één **ERB role** verwijzen
- een **ERB role table permission** kan naar één **ERB role** verwijzen
- een **ERB role table permission** kan naar één **ERB table** verwijzen
- een **ERB role field permission** kan naar één **ERB role** verwijzen
- een **ERB role field permission** kan naar één **ERB field** verwijzen
- een **ERB package** kan naar één **ERB build phase** verwijzen
- een **ERB epic** kan naar één **ERB package** verwijzen
- een **ERB feature** kan naar één **ERB epic** verwijzen
- een **ERB feature** kan naar één **ERB package** verwijzen
- een **ERB user story** kan naar één **ERB build phase** verwijzen
- een **ERB user story** kan naar één **ERB epic** verwijzen
- een **ERB user story** kan naar één **ERB feature** verwijzen
- een **ERB user story** kan naar één **ERB effort class** verwijzen
- een **ERB user story** kan naar één **ERB user story** verwijzen
- een **ERB acceptance criterion** kan naar één **ERB user story** verwijzen
- een **ERB acceptance criterion** kan naar één **ERB acceptance criterion** verwijzen
- een **ERB status snapshot** kan naar één **ERB build phase** verwijzen
- een **ERB story dependency** kan naar één **ERB user story** verwijzen
- een **app user** kan naar één **app role** verwijzen
- een **town** verwijst naar precies één **app user**

## 3 Operationele regels

_Operationele regels benoemen wat het bedrijf **verplicht**, **verbiedt** of
aanraadt (**zou moeten**). Structurele regels komen uit verplichte velden en
vreemde sleutels; semantische regels uit de Constraints-tabel, elk steunend op een
boolean die het regelboek al berekent (verwezen als DR-N in de definitieregels)._

### Structurele beperkingen (uit het schema)

- Een graph **moet** een label; een literal quote; een literal type marker; een built in source text; een user source text; een no conclusions text; een rounds; een big school min size; en een street speed hebben, en vastleggen of het is on; of het is on; of het is on; of het is on; of het is on; of het is on; of het is on; of het is on; of het is on; of het is on; of het is on; of het is on; of het is on; en of het is closed.
- Een rule **moet** een label; een explanation; en een sort order hebben, en vastleggen of het is enabled en of het is een addition.
- Een firing kind **moet** naar precies één rule verwijzen.
- Een firing kind **moet** een wording en een sort order hebben.
- Een thing **moet** een label; een kind; en een sort order hebben.
- Een portrait **moet** een display name; een page; een image; en een sort order hebben.
- Een portrait aliase **moet** naar precies één portrait verwijzen.
- Een property **moet** een label; een property kind; en een sort order hebben, en vastleggen of het is user addable; of het heeft een one current value; of het is symmetric; en of het is transitive.
- Een property axiom **moet** naar precies één firing kind verwijzen als zijn kind.
- Een property axiom **moet** naar precies één property verwijzen.
- Een property axiom **moet** naar precies één property verwijzen als zijn first.
- Een statement **moet** naar precies één graph verwijzen.
- Een statement **moet** naar precies één thing verwijzen als zijn subject.
- Een statement **moet** naar precies één property verwijzen.
- Een statement **moet** een activation seq en een sort order hebben, en vastleggen of het is listed; of het is een built in; of het is een detail; en of het is stated.
- Een firing **moet** naar precies één firing kind verwijzen als zijn kind.
- Een firing **moet** naar precies één rule verwijzen.
- Een firing **moet** naar precies één statement verwijzen als zijn target.
- Een firing **moet** naar precies één statement verwijzen als zijn first.
- Een disjoint check **moet** naar precies één graph verwijzen.
- Een disjoint check **moet** naar precies één rule verwijzen.
- Een disjoint check **moet** naar precies één statement verwijzen als zijn first.
- Een disjoint check **moet** naar precies één statement verwijzen als zijn second.
- Een vocabulary **moet** een label; een namespace; en een sort order hebben.
- Een vocabulary link **moet** naar precies één vocabulary verwijzen.
- Een vocabulary link **moet** een relation; een local name; en een sort order hebben.
- Een competency question **moet** naar precies één thing verwijzen als zijn subject.
- Een competency question **moet** naar precies één property verwijzen.
- Een competency question **moet** naar precies één thing verwijzen als zijn object.
- Een competency question **moet** een question; een expected; een rules on; een source; en een sort order hebben.
- Een scenario **moet** naar precies één graph verwijzen.
- Een scenario **moet** een label; een sort order; een button group; en een fact baseline hebben, en vastleggen of het is primary; of het is clears selection; of het is clears form message; en of het is everyone leaves.
- Een scenario fact change **moet** naar precies één scenario verwijzen.
- Een scenario fact change **moet** naar precies één thing verwijzen als zijn subject.
- Een scenario fact change **moet** naar precies één property verwijzen.
- Een scenario fact change **moet** een action en een sort order hebben, en vastleggen of het is adds to list.
- Een scenario rule setting **moet** naar precies één scenario verwijzen.
- Een scenario rule setting **moet** naar precies één rule verwijzen.
- Een scenario rule setting **moet** vastleggen of het is enabled.
- Een scenario pick **moet** naar precies één scenario verwijzen.
- Een scenario pick **moet** een pick kind en een pick hebben, en vastleggen of het is on.
- Een scenario departure **moet** naar precies één scenario verwijzen.
- Een scenario departure **moet** een thing hebben.
- Een node layout **moet** een layout; een node key; een x; en een y hebben.
- Een layout slot **moet** een sort order; een x; en een y hebben.
- Een page text **moet** een text hebben.
- Een engine **moet** een label; een substrate; een description; en een sort order hebben, en vastleggen of het is een default.
- Een rulebook tool **moet** een label; een adds; een sort order; en een form hebben.
- Een stop **moet** een number; een label; een chip label; een shows; een adds; een editor path; en een form hebben.
- Een app user **moet** een email address hebben, en vastleggen of het is active.
- Een ERB customization **moet** een name hebben.
- Een town **moet** naar precies één app user verwijzen.
- Een town **moet** een label en een created at hebben.

## 4 Definitieregels

_Alle uitspraken drukken waarheden van het bedrijfsdomein uit; het zijn geen
procedures en geen imperatieven. ‘dan en slechts dan’ wordt vermeden ten gunste van
‘alleen als’, zodat een eenzijdige noodzaak niet wordt aangezien voor een equivalentie.
Een **⚠︎ mechanisch**-markering duidt een regel aan waarvan de deterministische
formulering trouw maar houterig is — een signaal voor optionele herformulering, geen fout._

| ID | Declaratieve regel |
|----|------------------|
| **DR-1 Name** | Een graph: name is gelijk aan label. |
| **DR-2 Count of Stated Facts** | Een graph: count of stated facts is het totaal van in effect unit over de statements gekoppeld aan de graph. |
| **DR-3 Count of Conclusions** | Een graph: count of conclusions is het totaal van conclusion unit over de statements gekoppeld aan de graph. |
| **DR-4 Count of Violations** | Een graph: count of violations is het totaal van violation unit over de disjoint checks gekoppeld aan de graph. |
| **DR-5 Is Consistent** | Een graph geldt als consistent als de count of violations 0 is. |
| **DR-6 Count of Pending Conclusions** | Een graph: count of pending conclusions is het totaal van pending unit over de statements gekoppeld aan de graph. |
| **DR-7 Is Complete** | Een graph geldt als een complete als de count of pending conclusions 0 is. |
| **DR-8 Conclusions Message** | Het veld ‘conclusions message’ van de graph wordt bepaald volgens de volgende prioriteit:<br>1. de no conclusions text, als de count of conclusions 0 is;<br>2. in alle andere gevallen een lege tekenreeks. |
| **DR-9 Count of Facts to Add** | Een graph: count of facts to add is het totaal van listed off unit over de statements gekoppeld aan de graph. |
| **DR-10 Has Facts to Add** | Een graph geldt als beschikkend over een facts to add als de count of facts to add groter is dan 0. |
| **DR-11 Next Fact Sort Order** | Een graph: next fact sort order is de laagste waarde van sort order over de statements van de graph die listed off unit zijn. |
| **DR-12 Max Activation Seq** | Een graph: max activation seq is de hoogste waarde van activation seq over de statements gekoppeld aan de graph. |
| **DR-13 Next Activation Seq** | Een graph: next activation seq wordt berekend als de max activation seq plus 1. |
| **DR-14 Max Listed Sort Order** | Een graph: max listed sort order is de hoogste waarde van sort order over de statements van de graph die listed unit zijn. |
| **DR-15 Next Listed Sort Order** | Een graph: next listed sort order wordt berekend als de max listed sort order plus 1. |
| **DR-16 Max Sort Order** | Een graph: max sort order is de hoogste waarde van sort order over de statements gekoppeld aan de graph. |
| **DR-17 Next Candidate Sort Order** | Een graph: next candidate sort order wordt berekend als de max sort order plus 1. |
| **DR-18 Name** | Een rule: name is gelijk aan label. |
| **DR-19 Name** | Een firing kind: name is gelijk aan wording. |
| **DR-20 Rule Enabled** | Een firing kind: rule enabled geldt wanneer de gekoppelde rule is enabled. |
| **DR-21 Portrait Name** | Een thing: portrait name is de display name van de gekoppelde portrait. |
| **DR-22 Portrait Page** | Een thing: portrait page — overgenomen van de gekoppelde portrait. |
| **DR-23 Portrait Image** | Een thing: portrait image — overgenomen van de gekoppelde portrait. |
| **DR-24 Name** | Een thing: name is gelijk aan label. |
| **DR-25 Node Key** | Een thing: node key is gelijk aan thing ID. |
| **DR-26 Count of Children** | Een thing: count of children is het totaal van parent unit over de statements gekoppeld aan de thing. |
| **DR-27 Count of Grandchildren** | Een thing: count of grandchildren is het totaal van grandparent unit over de statements gekoppeld aan de thing. |
| **DR-28 Count of Descendants** | Een thing: count of descendants is het totaal van ancestor unit over de statements gekoppeld aan de thing. |
| **DR-29 Count As Place** | Een thing: count as place is het totaal van place unit over de statements gekoppeld aan de thing. |
| **DR-30 Count As Subject** | Een thing: count as subject is het totaal van holds unit over de statements gekoppeld aan de thing. |
| **DR-31 Count As Object** | Een thing: count as object is het totaal van holds unit over de statements gekoppeld aan de thing. |
| **DR-32 Is in Graph** | Een thing geldt als in graph als ten minste één van het volgende geldt: de count as subject groter is dan 0 of de count as object groter is dan 0. |
| **DR-33 Node Kind** | Het veld ‘node kind’ van de thing wordt bepaald volgens de volgende prioriteit:<br>1. een lege tekenreeks, als de kind leeg is;<br>2. ‘class’, als de kind ‘class’ is;<br>3. ‘place’, als de count as place groter is dan 0;<br>4. in alle andere gevallen ‘person’. |
| **DR-34 Name** | Een portrait: name is gelijk aan display name. |
| **DR-35 Name** | Een portrait aliase: name is gelijk aan portrait alias ID. |
| **DR-36 Name** | Een property: name is gelijk aan label. |
| **DR-37 Name** | Een property axiom: name is gelijk aan property axiom ID. |
| **DR-38 Subject Label** | Een statement: subject label — overgenomen van de gekoppelde subject. |
| **DR-39 Property Label** | Een statement: property label — overgenomen van de gekoppelde property. |
| **DR-40 Object Label** | Een statement: object label — overgenomen van de gekoppelde object thing. |
| **DR-41 Property Datatype** | Een statement: property datatype — overgenomen van de gekoppelde property. |
| **DR-42 Property Has One Current Value** | Een statement: property has one current value is waar wanneer de gekoppelde property heeft een one current value. |
| **DR-43 Property is Out of Ontology** | Een statement: property is out of ontology geldt wanneer de gekoppelde property is out of ontology. |
| **DR-44 Property Domain Class** | Een statement: property domain class — overgenomen van de gekoppelde property. |
| **DR-45 Property Range Class** | Een statement: property range class — overgenomen van de gekoppelde property. |
| **DR-46 Literal Quote** | Een statement: literal quote — overgenomen van de gekoppelde graph. |
| **DR-47 Literal Type Marker** | Een statement: literal type marker — overgenomen van de gekoppelde graph. |
| **DR-48 Built in Source Text** | Een statement: built in source text — overgenomen van de gekoppelde graph. |
| **DR-49 User Source Text** | Een statement: user source text — overgenomen van de gekoppelde graph. |
| **DR-50 Next Fact Sort Order** | Een statement: next fact sort order — overgenomen van de gekoppelde graph. |
| **DR-51 Is Literal** | Een statement geldt als literal als de object thing leeg is. |
| **DR-52 Object Text** | Het veld ‘object text’ van het statement wordt bepaald volgens de volgende prioriteit:<br>1. de object value, als de object thing leeg is;<br>2. in alle andere gevallen de object label. |
| **DR-53 Name** | Een statement: name wordt berekend als de subject label, gevolgd door een spatie, gevolgd door de property label, gevolgd door een spatie, gevolgd door de object text. |
| **DR-54 Words** | Een statement: words wordt berekend als de subject label, gevolgd door een spatie, gevolgd door de property label, gevolgd door een spatie, gevolgd door de literal quote, gevolgd door de object value, gevolgd door de literal quote, gevolgd door de literal type marker, gevolgd door de property datatype als de object thing leeg is, in alle andere gevallen de object label. ⚠︎ mechanisch <!-- rulespeak:reword --> |
| **DR-55 Source** | Het veld ‘source’ van het statement wordt bepaald volgens de volgende prioriteit:<br>1. de built in source text, als de vlag ‘built in’ is gezet;<br>2. in alle andere gevallen de user source text. |
| **DR-56 Subject Property Key** | Een statement: subject property key wordt berekend als de subject, gevolgd door ‘|’, gevolgd door de property. |
| **DR-57 Latest Sibling Activation Seq** | Een statement: latest sibling activation seq is de hoogste waarde van activation seq over de statements gekoppeld aan het statement. |
| **DR-58 Is in Effect When Stated** | Een statement geldt als in effect when stated als al het volgende geldt: de activation seq groter is dan 0 en ten minste één van het volgende geldt: de vlag ‘property has one current value’ niet is gezet of de activation seq de latest sibling activation seq is. |
| **DR-59 Is in Effect** | Een statement geldt als in effect als al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘property is out of ontology’ niet is gezet; en ten minste één van het volgende geldt: de vlag ‘property has one current value’ niet is gezet of de activation seq de latest sibling activation seq is. |
| **DR-60 Listed Unit** | Het veld ‘listed unit’ van het statement wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘listed’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-61 In Effect Unit** | Het veld ‘in effect unit’ van het statement wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘in effect’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-62 Listed Off Unit** | Het veld ‘listed off unit’ van het statement wordt bepaald volgens de volgende prioriteit:<br>1. 1, als al het volgende geldt: de vlag ‘listed’ is gezet en de vlag ‘in effect’ niet is gezet;<br>2. in alle andere gevallen 0. |
| **DR-63 Is Next to Add** | Een statement geldt als een next to add als al het volgende geldt: de listed off unit 1 is en de sort order de next fact sort order is. |
| **DR-64 Count of Firings in Round1** | Een statement: count of firings in round1 is het totaal van fired in round1 unit over de firings gekoppeld aan het statement. |
| **DR-65 Holds After Round1** | Een statement geldt als voldoend aan: after round1 als ten minste één van het volgende geldt: de vlag ‘in effect’ is gezet of de count of firings in round1 groter is dan 0. |
| **DR-66 Count of Firings in Round2** | Een statement: count of firings in round2 is het totaal van fired in round2 unit over de firings gekoppeld aan het statement. |
| **DR-67 Holds After Round2** | Een statement geldt als voldoend aan: after round2 als ten minste één van het volgende geldt: de vlag ‘in effect’ is gezet of de count of firings in round2 groter is dan 0. |
| **DR-68 Count of Firings in Round3** | Een statement: count of firings in round3 is het totaal van fired in round3 unit over de firings gekoppeld aan het statement. |
| **DR-69 Holds** | Een statement geldt als voldoend aan: als ten minste één van het volgende geldt: de vlag ‘in effect’ is gezet of de count of firings in round3 groter is dan 0. |
| **DR-70 Is Conclusion** | Een statement geldt als een conclusion als al het volgende geldt: de vlag ‘holds’ is gezet en de vlag ‘in effect’ niet is gezet. |
| **DR-71 Holds Unit** | Het veld ‘holds unit’ van het statement wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘holds’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-72 Conclusion Unit** | Het veld ‘conclusion unit’ van het statement wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘conclusion’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-73 Concluded Round** | Het veld ‘concluded round’ van het statement wordt bepaald volgens de volgende prioriteit:<br>1. 0, als de vlag ‘in effect’ is gezet;<br>2. 1, als de vlag ‘holds after round1’ is gezet;<br>3. 2, als de vlag ‘holds after round2’ is gezet;<br>4. 3, als de vlag ‘holds’ is gezet;<br>5. in alle andere gevallen 0. |
| **DR-74 Ancestor Unit** | Het veld ‘ancestor unit’ van het statement wordt bepaald volgens de volgende prioriteit:<br>1. 1, als al het volgende geldt: de vlag ‘holds’ is gezet en de property ‘isAncestorOf’ is;<br>2. in alle andere gevallen 0. |
| **DR-75 Parent Unit** | Het veld ‘parent unit’ van het statement wordt bepaald volgens de volgende prioriteit:<br>1. 1, als al het volgende geldt: de vlag ‘holds’ is gezet en de property ‘isParentOf’ is;<br>2. in alle andere gevallen 0. |
| **DR-76 Grandparent Unit** | Het veld ‘grandparent unit’ van het statement wordt bepaald volgens de volgende prioriteit:<br>1. 1, als al het volgende geldt: de vlag ‘holds’ is gezet en de property ‘isGrandparentOf’ is;<br>2. in alle andere gevallen 0. |
| **DR-77 Place Unit** | Het veld ‘place unit’ van het statement wordt bepaald volgens de volgende prioriteit:<br>1. 1, als al het volgende geldt: de vlag ‘holds’ is gezet en de property ‘attends’ is;<br>2. in alle andere gevallen 0. |
| **DR-78 First Round One Order Key** | Een statement: first round one order key is de laagste waarde van round one order key over de firings van het statement die round one single fired unit zijn. |
| **DR-79 Snap Position** | Het veld ‘snap position’ van het statement wordt bepaald volgens de volgende prioriteit:<br>1. de sort order, als de vlag ‘in effect’ is gezet;<br>2. 100000 plus de first round one order key, als de first round one order key groter is dan 0;<br>3. de concluded round maal 1000000 plus de sort order, als de vlag ‘holds’ is gezet;<br>4. in alle andere gevallen 0. |
| **DR-80 First Fired Order Key** | Een statement: first fired order key is de laagste waarde van order key over de firings van het statement die fired unit zijn. |
| **DR-81 Subject Node Key** | Een statement: subject node key is gelijk aan subject. |
| **DR-82 Object Node Key** | Het veld ‘object node key’ van het statement wordt bepaald volgens de volgende prioriteit:<br>1. ‘literal|’, gevolgd door de object value, gevolgd door ‘|’, gevolgd door de property datatype, als de object thing leeg is;<br>2. in alle andere gevallen de object thing. |
| **DR-83 Object Thing Node Kind** | Een statement: object thing node kind — overgenomen van de gekoppelde object thing. |
| **DR-84 Object Node Kind** | Het veld ‘object node kind’ van het statement wordt bepaald volgens de volgende prioriteit:<br>1. ‘value’, als de object thing leeg is;<br>2. in alle andere gevallen de object thing node kind. |
| **DR-85 Object Value Node Label** | Een statement: object value node label — overgenomen van de gekoppelde property. |
| **DR-86 Count of Violations As First** | Een statement: count of violations as first is het totaal van violation unit over de disjoint checks gekoppeld aan het statement. |
| **DR-87 Count of Violations As Second** | Een statement: count of violations as second is het totaal van violation unit over de disjoint checks gekoppeld aan het statement. |
| **DR-88 Is in Contradiction** | Een statement geldt als in contradiction als ten minste één van het volgende geldt: de count of violations as first groter is dan 0 of de count of violations as second groter is dan 0. |
| **DR-89 Count of Pending Firings** | Een statement: count of pending firings is het totaal van pending unit over de firings gekoppeld aan het statement. |
| **DR-90 Pending Unit** | Het veld ‘pending unit’ van het statement wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de count of pending firings groter is dan 0;<br>2. in alle andere gevallen 0. |
| **DR-91 Rule Enabled** | Een firing: rule enabled geldt wanneer de gekoppelde rule is enabled. |
| **DR-92 Kind Wording** | Een firing: kind wording — overgenomen van de gekoppelde kind. |
| **DR-93 Kind Sort Order** | Een firing: kind sort order — overgenomen van de gekoppelde kind. |
| **DR-94 Target Subject Label** | Een firing: target subject label — overgenomen van de gekoppelde target. |
| **DR-95 Target Property Label** | Een firing: target property label — overgenomen van de gekoppelde target. |
| **DR-96 Target Object Text** | Een firing: target object text — overgenomen van de gekoppelde target. |
| **DR-97 Target is Conclusion** | Een firing: target is conclusion is waar wanneer de gekoppelde target is een conclusion. |
| **DR-98 Target Subject Node Key** | Een firing: target subject node key — overgenomen van de gekoppelde target. |
| **DR-99 Target Object Node Key** | Een firing: target object node key — overgenomen van de gekoppelde target. |
| **DR-100 Target First Fired Order Key** | Een firing: target first fired order key — overgenomen van de gekoppelde target. |
| **DR-101 First Words** | Een firing: first words — overgenomen van de gekoppelde first. |
| **DR-102 Second Words** | Een firing: second words — overgenomen van de gekoppelde second. |
| **DR-103 First is in Effect** | Een firing: first is in effect geldt wanneer de gekoppelde first is in effect. |
| **DR-104 First Property** | Een firing: first property — overgenomen van de gekoppelde first. |
| **DR-105 First Property Domain Class** | Een firing: first property domain class — overgenomen van de gekoppelde first. |
| **DR-106 First Property Range Class** | Een firing: first property range class — overgenomen van de gekoppelde first. |
| **DR-107 First Sort Order** | Een firing: first sort order — overgenomen van de gekoppelde first. |
| **DR-108 Second is in Effect** | Een firing: second is in effect geldt wanneer de gekoppelde second is in effect. |
| **DR-109 First Holds After Round1** | Een firing: first holds after round1 geldt wanneer de gekoppelde first is holds after round1. |
| **DR-110 Second Holds After Round1** | Een firing: second holds after round1 geldt wanneer de gekoppelde second is holds after round1. |
| **DR-111 First Holds After Round2** | Een firing: first holds after round2 geldt wanneer de gekoppelde first is holds after round2. |
| **DR-112 Second Holds After Round2** | Een firing: second holds after round2 geldt wanneer de gekoppelde second is holds after round2. |
| **DR-113 First Holds** | Een firing: first holds geldt wanneer de gekoppelde first is holds. |
| **DR-114 Second Holds** | Een firing: second holds geldt wanneer de gekoppelde second is holds. |
| **DR-115 Target Holds** | Een firing: target holds geldt wanneer de gekoppelde target is holds. |
| **DR-116 Target Property** | Een firing: target property — overgenomen van de gekoppelde target. |
| **DR-117 Target Property is Out of Ontology** | Een firing: target property is out of ontology geldt wanneer de gekoppelde target is out of ontology. |
| **DR-118 Applies** | Een firing geldt als voldoend aan: als al het volgende geldt: de vlag ‘rule enabled’ is gezet en de vlag ‘target property is out of ontology’ niet is gezet. |
| **DR-119 First Snap Position** | Een firing: first snap position — overgenomen van de gekoppelde first. |
| **DR-120 Second Snap Position** | Een firing: second snap position — overgenomen van de gekoppelde second. |
| **DR-121 Fired in Round1 Unit** | Het veld ‘fired in round1 unit’ van de firing wordt bepaald volgens de volgende prioriteit:<br>1. 1, als al het volgende geldt: de vlag ‘applies’ is gezet; de vlag ‘first is in effect’ is gezet; en ten minste één van het volgende geldt: de second leeg is of de vlag ‘second is in effect’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-122 Fired in Round2 Unit** | Het veld ‘fired in round2 unit’ van de firing wordt bepaald volgens de volgende prioriteit:<br>1. 1, als al het volgende geldt: de vlag ‘applies’ is gezet; de vlag ‘first holds after round1’ is gezet; en ten minste één van het volgende geldt: de second leeg is of de vlag ‘second holds after round1’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-123 Fired in Round3 Unit** | Het veld ‘fired in round3 unit’ van de firing wordt bepaald volgens de volgende prioriteit:<br>1. 1, als al het volgende geldt: de vlag ‘applies’ is gezet; de vlag ‘first holds after round2’ is gezet; en ten minste één van het volgende geldt: de second leeg is of de vlag ‘second holds after round2’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-124 Round One Single Fired Unit** | Het veld ‘round one single fired unit’ van de firing wordt bepaald volgens de volgende prioriteit:<br>1. 1, als al het volgende geldt: de fired in round1 unit 1 is en de second leeg is;<br>2. in alle andere gevallen 0. |
| **DR-125 Round One Order Key** | Een firing: round one order key wordt berekend als de first sort order maal 10 plus de kind sort order. |
| **DR-126 Pending Unit** | Het veld ‘pending unit’ van de firing wordt bepaald volgens de volgende prioriteit:<br>1. 1, als al het volgende geldt: de vlag ‘applies’ is gezet; de vlag ‘first holds’ is gezet; ten minste één van het volgende geldt: de second leeg is of de vlag ‘second holds’ is gezet; en de vlag ‘target holds’ niet is gezet;<br>2. in alle andere gevallen 0. |
| **DR-127 Fired Unit** | Een firing: fired unit is gelijk aan fired in round3 unit. |
| **DR-128 Round** | Het veld ‘round’ van de firing wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de fired in round1 unit 1 is;<br>2. 2, als de fired in round2 unit 1 is;<br>3. 3, als de fired in round3 unit 1 is;<br>4. in alle andere gevallen 0. |
| **DR-129 Order Key** | Een firing: order key wordt berekend als de round maal 1000000000000000 plus de first snap position maal 100000000 plus de kind sort order maal 10000000 plus 0 als de second leeg is, in alle andere gevallen de second snap position. |
| **DR-130 Is Chosen** | Een firing geldt als een chosen als al het volgende geldt: de fired unit 1 is; de vlag ‘target is conclusion’ is gezet; en de order key de target first fired order key is. |
| **DR-131 Card Text** | Het veld ‘card text’ van de firing wordt bepaald volgens de volgende prioriteit:<br>1. ‘Worked out by the ’, gevolgd door de kind wording, gevolgd door ‘ from “’, gevolgd door de first words, gevolgd door ‘”’, gevolgd door ‘ and “’, gevolgd door de second words, gevolgd door ‘”’ als ten minste één van het volgende geldt: de kind ‘chain’ is of de kind ‘transitive’ is, in alle andere gevallen ‘ and “’, gevolgd door de first property, gevolgd door ‘ has domain ’, gevolgd door de first property domain class, gevolgd door ‘”’ als de kind ‘domain’ is, in alle andere gevallen ‘ and “’, gevolgd door de first property, gevolgd door ‘ has range ’, gevolgd door de first property range class, gevolgd door ‘”’ als de kind ‘range’ is, in alle andere gevallen ‘ and “’, gevolgd door de first property, gevolgd door ‘ is a subproperty of ’, gevolgd door de target property, gevolgd door ‘”’, gevolgd door een punt, als de vlag ‘chosen’ is gezet;<br>2. in alle andere gevallen een lege tekenreeks. ⚠︎ mechanisch <!-- rulespeak:reword --> |
| **DR-132 Name** | Een firing: name is gelijk aan firing ID. |
| **DR-133 Rule Enabled** | Een disjoint check: rule enabled geldt wanneer de gekoppelde rule is enabled. |
| **DR-134 First Holds** | Een disjoint check: first holds geldt wanneer de gekoppelde first is holds. |
| **DR-135 Second Holds** | Een disjoint check: second holds geldt wanneer de gekoppelde second is holds. |
| **DR-136 Subject Label** | Een disjoint check: subject label — overgenomen van de gekoppelde first. |
| **DR-137 Object Label** | Een disjoint check: object label — overgenomen van de gekoppelde first. |
| **DR-138 Violation Unit** | Het veld ‘violation unit’ van de disjoint check wordt bepaald volgens de volgende prioriteit:<br>1. 1, als al het volgende geldt: de vlag ‘rule enabled’ is gezet; de vlag ‘first holds’ is gezet; en de vlag ‘second holds’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-139 Alarm Text** | Het veld ‘alarm text’ van de disjoint check wordt bepaald volgens de volgende prioriteit:<br>1. ‘Contradiction found. ’, gevolgd door de subject label, gevolgd door ‘ is recorded as both parent and spouse of ’, gevolgd door de object label, gevolgd door ‘. Check those facts and the selected disjoint rule.’, als de violation unit 1 is;<br>2. in alle andere gevallen een lege tekenreeks. |
| **DR-140 Name** | Een disjoint check: name is gelijk aan disjoint check ID. |
| **DR-141 Name** | Een vocabulary: name is gelijk aan label. |
| **DR-142 Namespace** | Een vocabulary link: namespace — overgenomen van de gekoppelde vocabulary. |
| **DR-143 Thing Label** | Een vocabulary link: thing label — overgenomen van de gekoppelde thing. |
| **DR-144 Property Label** | Een vocabulary link: property label — overgenomen van de gekoppelde property. |
| **DR-145 Curie** | Een vocabulary link: curie wordt berekend als de vocabulary, gevolgd door ‘:’, gevolgd door de local name. |
| **DR-146 Term Label** | Het veld ‘term label’ van de vocabulary link wordt bepaald volgens de volgende prioriteit:<br>1. de property label, als de thing leeg is;<br>2. in alle andere gevallen de thing label. |
| **DR-147 Name** | Een vocabulary link: name wordt berekend als de term label, gevolgd door een spatie, gevolgd door de relation, gevolgd door een spatie, gevolgd door de curie. |
| **DR-148 Name** | Een scenario: name is gelijk aan label. |
| **DR-149 Graph Has Facts to Add** | Een scenario: graph has facts to add is waar wanneer de gekoppelde graph heeft een facts to add. |
| **DR-150 Is Available** | Een scenario geldt als available als ten minste één van het volgende geldt: de fact baseline niet ‘next’ is of de vlag ‘graph has facts to add’ is gezet. |
| **DR-151 Name** | Een scenario fact change: name is gelijk aan scenario fact change ID. |
| **DR-152 Name** | Een scenario rule setting: name is gelijk aan scenario rule setting ID. |
| **DR-153 Name** | Een scenario pick: name is gelijk aan scenario pick ID. |
| **DR-154 Name** | Een scenario departure: name is gelijk aan scenario departure ID. |
| **DR-155 Name** | Een node layout: name is gelijk aan node layout ID. |
| **DR-156 Name** | Een layout slot: name is gelijk aan layout slot ID. |
| **DR-157 Name** | Een page text: name is gelijk aan page text ID. |
| **DR-158 Name** | Een engine: name is gelijk aan label. |
| **DR-159 Name** | Een rulebook tool: name is gelijk aan label. |
| **DR-160 Name** | Een stop: name is gelijk aan label. |
| **DR-161 Name** | Een rulebook version: name wordt berekend als ‘v’, gevolgd door de number. |
| **DR-162 Name** | Een rulebook edit: name wordt berekend als de table name, gevolgd door een spatie, gevolgd door de row key. |
| **DR-163 Name** | Een app user: name is gelijk aan display name. |
| **DR-164 Name** | Een app role: name is gelijk aan title. |
| **DR-165 Name** | Een town: name is gelijk aan label. |

## 5 Herleidbaarheid naar het schema

_De expressiekolom is de definitie van de regel in Documentatie-notatie —
dezelfde logica die het regelboek opslaat, geschreven voor een zakelijke lezer._

| Schema-element | Soort | Expressie |
|----------------|------|------------|
| **Graphs.Name** | formule | `Label` |
| **Graphs.CountOfStatedFacts** | rollup | `Sum(Statements.InEffectUnit via Graph)` |
| **Graphs.CountOfConclusions** | rollup | `Sum(Statements.ConclusionUnit via Graph)` |
| **Graphs.CountOfViolations** | rollup | `Sum(DisjointChecks.ViolationUnit via Graph)` |
| **Graphs.IsConsistent** | formule | `CountOfViolations = 0` |
| **Graphs.CountOfPendingConclusions** | rollup | `Sum(Statements.PendingUnit via Graph)` |
| **Graphs.IsComplete** | formule | `CountOfPendingConclusions = 0` |
| **Graphs.ConclusionsMessage** | formule | `If(CountOfConclusions = 0, NoConclusionsText, "")` |
| **Graphs.CountOfFactsToAdd** | rollup | `Sum(Statements.ListedOffUnit via Graph)` |
| **Graphs.HasFactsToAdd** | formule | `CountOfFactsToAdd > 0` |
| **Graphs.NextFactSortOrder** | rollup | `Min(Statements.SortOrder via Graph)` |
| **Graphs.MaxActivationSeq** | rollup | `Max(Statements.ActivationSeq via Graph)` |
| **Graphs.NextActivationSeq** | formule | `MaxActivationSeq + 1` |
| **Graphs.MaxListedSortOrder** | rollup | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextListedSortOrder** | formule | `MaxListedSortOrder + 1` |
| **Graphs.MaxSortOrder** | rollup | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextCandidateSortOrder** | formule | `MaxSortOrder + 1` |
| **Rules.Name** | formule | `Label` |
| **FiringKinds.Name** | formule | `Wording` |
| **FiringKinds.RuleEnabled** | opzoekwaarde | `Lookup(Rules.IsEnabled via Rule)` |
| **Things.PortraitName** | opzoekwaarde | `Lookup(Portraits.DisplayName via Portrait)` |
| **Things.PortraitPage** | opzoekwaarde | `Lookup(Portraits.Page via Portrait)` |
| **Things.PortraitImage** | opzoekwaarde | `Lookup(Portraits.Image via Portrait)` |
| **Things.Name** | formule | `Label` |
| **Things.NodeKey** | formule | `ThingId` |
| **Things.CountOfChildren** | rollup | `Sum(Statements.ParentUnit via Subject)` |
| **Things.CountOfGrandchildren** | rollup | `Sum(Statements.GrandparentUnit via Subject)` |
| **Things.CountOfDescendants** | rollup | `Sum(Statements.AncestorUnit via Subject)` |
| **Things.CountAsPlace** | rollup | `Sum(Statements.PlaceUnit via ObjectThing)` |
| **Things.CountAsSubject** | rollup | `Sum(Statements.HoldsUnit via Subject)` |
| **Things.CountAsObject** | rollup | `Sum(Statements.HoldsUnit via ObjectThing)` |
| **Things.IsInGraph** | formule | `Or(CountAsSubject > 0, CountAsObject > 0)` |
| **Things.NodeKind** | formule | `If(Kind = "", "", If(Kind = "class", "class", If(CountAsPlace > 0, "place", "person")))` |
| **Portraits.Name** | formule | `DisplayName` |
| **PortraitAliases.Name** | formule | `PortraitAliasId` |
| **Properties.Name** | formule | `Label` |
| **PropertyAxioms.Name** | formule | `PropertyAxiomId` |
| **Statements.SubjectLabel** | opzoekwaarde | `Lookup(Things.Label via Subject)` |
| **Statements.PropertyLabel** | opzoekwaarde | `Lookup(Properties.Label via Property)` |
| **Statements.ObjectLabel** | opzoekwaarde | `Lookup(Things.Label via ObjectThing)` |
| **Statements.PropertyDatatype** | opzoekwaarde | `Lookup(Properties.Datatype via Property)` |
| **Statements.PropertyHasOneCurrentValue** | opzoekwaarde | `Lookup(Properties.HasOneCurrentValue via Property)` |
| **Statements.PropertyIsOutOfOntology** | opzoekwaarde | `Lookup(Properties.IsOutOfOntology via Property)` |
| **Statements.PropertyDomainClass** | opzoekwaarde | `Lookup(Properties.DomainClass via Property)` |
| **Statements.PropertyRangeClass** | opzoekwaarde | `Lookup(Properties.RangeClass via Property)` |
| **Statements.LiteralQuote** | opzoekwaarde | `Lookup(Graphs.LiteralQuote via Graph)` |
| **Statements.LiteralTypeMarker** | opzoekwaarde | `Lookup(Graphs.LiteralTypeMarker via Graph)` |
| **Statements.BuiltInSourceText** | opzoekwaarde | `Lookup(Graphs.BuiltInSourceText via Graph)` |
| **Statements.UserSourceText** | opzoekwaarde | `Lookup(Graphs.UserSourceText via Graph)` |
| **Statements.NextFactSortOrder** | opzoekwaarde | `Lookup(Graphs.NextFactSortOrder via Graph)` |
| **Statements.IsLiteral** | formule | `ObjectThing = ""` |
| **Statements.ObjectText** | formule | `If(ObjectThing = "", ObjectValue, ObjectLabel)` |
| **Statements.Name** | formule | `Concat(SubjectLabel, " ", PropertyLabel, " ", ObjectText)` |
| **Statements.Words** | formule | `Concat(SubjectLabel, " ", PropertyLabel, " ", If(ObjectThing = "", Concat(LiteralQuote, ObjectValue, LiteralQuote, LiteralTypeMarker, PropertyDatatype), ObjectLabel))` |
| **Statements.Source** | formule | `If(IsBuiltIn, BuiltInSourceText, UserSourceText)` |
| **Statements.SubjectPropertyKey** | formule | `Concat(Subject, "\|", Property)` |
| **Statements.LatestSiblingActivationSeq** | rollup | `Max(Statements.ActivationSeq via SubjectPropertyKey)` |
| **Statements.IsInEffectWhenStated** | formule | `And(ActivationSeq > 0, Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.IsInEffect** | formule | `And(IsStated, Not(PropertyIsOutOfOntology), Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.ListedUnit** | formule | `If(IsListed, 1, 0)` |
| **Statements.InEffectUnit** | formule | `If(IsInEffect, 1, 0)` |
| **Statements.ListedOffUnit** | formule | `If(And(IsListed, Not(IsInEffect)), 1, 0)` |
| **Statements.IsNextToAdd** | formule | `And(ListedOffUnit = 1, SortOrder = NextFactSortOrder)` |
| **Statements.CountOfFiringsInRound1** | rollup | `Sum(Firings.FiredInRound1Unit via Target)` |
| **Statements.HoldsAfterRound1** | formule | `If(Or(IsInEffect, CountOfFiringsInRound1 > 0), True())` |
| **Statements.CountOfFiringsInRound2** | rollup | `Sum(Firings.FiredInRound2Unit via Target)` |
| **Statements.HoldsAfterRound2** | formule | `If(Or(IsInEffect, CountOfFiringsInRound2 > 0), True())` |
| **Statements.CountOfFiringsInRound3** | rollup | `Sum(Firings.FiredInRound3Unit via Target)` |
| **Statements.Holds** | formule | `If(Or(IsInEffect, CountOfFiringsInRound3 > 0), True())` |
| **Statements.IsConclusion** | formule | `If(And(Holds, Not(IsInEffect)), True())` |
| **Statements.HoldsUnit** | formule | `If(Holds, 1, 0)` |
| **Statements.ConclusionUnit** | formule | `If(IsConclusion, 1, 0)` |
| **Statements.ConcludedRound** | formule | `If(IsInEffect, 0, If(HoldsAfterRound1, 1, If(HoldsAfterRound2, 2, If(Holds, 3, 0))))` |
| **Statements.AncestorUnit** | formule | `If(And(Holds, Property = "isAncestorOf"), 1, 0)` |
| **Statements.ParentUnit** | formule | `If(And(Holds, Property = "isParentOf"), 1, 0)` |
| **Statements.GrandparentUnit** | formule | `If(And(Holds, Property = "isGrandparentOf"), 1, 0)` |
| **Statements.PlaceUnit** | formule | `If(And(Holds, Property = "attends"), 1, 0)` |
| **Statements.FirstRoundOneOrderKey** | rollup | `Min(Firings.RoundOneOrderKey via Target)` |
| **Statements.SnapPosition** | formule | `If(IsInEffect, SortOrder, If(FirstRoundOneOrderKey > 0, 100000 + FirstRoundOneOrderKey, If(Holds, ConcludedRound * 1000000 + SortOrder, 0)))` |
| **Statements.FirstFiredOrderKey** | rollup | `Min(Firings.OrderKey via Target)` |
| **Statements.SubjectNodeKey** | formule | `Subject` |
| **Statements.ObjectNodeKey** | formule | `If(ObjectThing = "", Concat("literal\|", ObjectValue, "\|", PropertyDatatype), ObjectThing)` |
| **Statements.ObjectThingNodeKind** | opzoekwaarde | `Lookup(Things.NodeKind via ObjectThing)` |
| **Statements.ObjectNodeKind** | formule | `If(ObjectThing = "", "value", ObjectThingNodeKind)` |
| **Statements.ObjectValueNodeLabel** | opzoekwaarde | `Lookup(Properties.ValueNodeLabel via Property)` |
| **Statements.CountOfViolationsAsFirst** | rollup | `Sum(DisjointChecks.ViolationUnit via First)` |
| **Statements.CountOfViolationsAsSecond** | rollup | `Sum(DisjointChecks.ViolationUnit via Second)` |
| **Statements.IsInContradiction** | formule | `Or(CountOfViolationsAsFirst > 0, CountOfViolationsAsSecond > 0)` |
| **Statements.CountOfPendingFirings** | rollup | `Sum(Firings.PendingUnit via Target)` |
| **Statements.PendingUnit** | formule | `If(CountOfPendingFirings > 0, 1, 0)` |
| **Firings.RuleEnabled** | opzoekwaarde | `Lookup(Rules.IsEnabled via Rule)` |
| **Firings.KindWording** | opzoekwaarde | `Lookup(FiringKinds.Wording via Kind)` |
| **Firings.KindSortOrder** | opzoekwaarde | `Lookup(FiringKinds.SortOrder via Kind)` |
| **Firings.TargetSubjectLabel** | opzoekwaarde | `Lookup(Statements.SubjectLabel via Target)` |
| **Firings.TargetPropertyLabel** | opzoekwaarde | `Lookup(Statements.PropertyLabel via Target)` |
| **Firings.TargetObjectText** | opzoekwaarde | `Lookup(Statements.ObjectText via Target)` |
| **Firings.TargetIsConclusion** | opzoekwaarde | `Lookup(Statements.IsConclusion via Target)` |
| **Firings.TargetSubjectNodeKey** | opzoekwaarde | `Lookup(Statements.SubjectNodeKey via Target)` |
| **Firings.TargetObjectNodeKey** | opzoekwaarde | `Lookup(Statements.ObjectNodeKey via Target)` |
| **Firings.TargetFirstFiredOrderKey** | opzoekwaarde | `Lookup(Statements.FirstFiredOrderKey via Target)` |
| **Firings.FirstWords** | opzoekwaarde | `Lookup(Statements.Words via First)` |
| **Firings.SecondWords** | opzoekwaarde | `Lookup(Statements.Words via Second)` |
| **Firings.FirstIsInEffect** | opzoekwaarde | `Lookup(Statements.IsInEffect via First)` |
| **Firings.FirstProperty** | opzoekwaarde | `Lookup(Statements.Property via First)` |
| **Firings.FirstPropertyDomainClass** | opzoekwaarde | `Lookup(Statements.PropertyDomainClass via First)` |
| **Firings.FirstPropertyRangeClass** | opzoekwaarde | `Lookup(Statements.PropertyRangeClass via First)` |
| **Firings.FirstSortOrder** | opzoekwaarde | `Lookup(Statements.SortOrder via First)` |
| **Firings.SecondIsInEffect** | opzoekwaarde | `Lookup(Statements.IsInEffect via Second)` |
| **Firings.FirstHoldsAfterRound1** | opzoekwaarde | `Lookup(Statements.HoldsAfterRound1 via First)` |
| **Firings.SecondHoldsAfterRound1** | opzoekwaarde | `Lookup(Statements.HoldsAfterRound1 via Second)` |
| **Firings.FirstHoldsAfterRound2** | opzoekwaarde | `Lookup(Statements.HoldsAfterRound2 via First)` |
| **Firings.SecondHoldsAfterRound2** | opzoekwaarde | `Lookup(Statements.HoldsAfterRound2 via Second)` |
| **Firings.FirstHolds** | opzoekwaarde | `Lookup(Statements.Holds via First)` |
| **Firings.SecondHolds** | opzoekwaarde | `Lookup(Statements.Holds via Second)` |
| **Firings.TargetHolds** | opzoekwaarde | `Lookup(Statements.Holds via Target)` |
| **Firings.TargetProperty** | opzoekwaarde | `Lookup(Statements.Property via Target)` |
| **Firings.TargetPropertyIsOutOfOntology** | opzoekwaarde | `Lookup(Statements.PropertyIsOutOfOntology via Target)` |
| **Firings.Applies** | formule | `And(RuleEnabled, Not(TargetPropertyIsOutOfOntology))` |
| **Firings.FirstSnapPosition** | opzoekwaarde | `Lookup(Statements.SnapPosition via First)` |
| **Firings.SecondSnapPosition** | opzoekwaarde | `Lookup(Statements.SnapPosition via Second)` |
| **Firings.FiredInRound1Unit** | formule | `If(And(Applies, FirstIsInEffect, Or(Second = "", SecondIsInEffect)), 1, 0)` |
| **Firings.FiredInRound2Unit** | formule | `If(And(Applies, FirstHoldsAfterRound1, Or(Second = "", SecondHoldsAfterRound1)), 1, 0)` |
| **Firings.FiredInRound3Unit** | formule | `If(And(Applies, FirstHoldsAfterRound2, Or(Second = "", SecondHoldsAfterRound2)), 1, 0)` |
| **Firings.RoundOneSingleFiredUnit** | formule | `If(And(FiredInRound1Unit = 1, Second = ""), 1, 0)` |
| **Firings.RoundOneOrderKey** | formule | `FirstSortOrder * 10 + KindSortOrder` |
| **Firings.PendingUnit** | formule | `If(And(Applies, FirstHolds, Or(Second = "", SecondHolds), Not(TargetHolds)), 1, 0)` |
| **Firings.FiredUnit** | formule | `FiredInRound3Unit` |
| **Firings.Round** | formule | `If(FiredInRound1Unit = 1, 1, If(FiredInRound2Unit = 1, 2, If(FiredInRound3Unit = 1, 3, 0)))` |
| **Firings.OrderKey** | formule | `Round * 1000000000000000 + FirstSnapPosition * 100000000 + KindSortOrder * 10000000 + If(Second = "", 0, SecondSnapPosition)` |
| **Firings.IsChosen** | formule | `And(FiredUnit = 1, TargetIsConclusion, OrderKey = TargetFirstFiredOrderKey)` |
| **Firings.CardText** | formule | `If(IsChosen, Concat("Worked out by the ", KindWording, " from “", FirstWords, "”", If(Or(Kind = "chain", Kind = "transitive"), Concat(" and “", SecondWords, "”"), If(Kind = "domain", Concat(" and “", FirstProperty, " has domain ", FirstPropertyDomainClass, "”"), If(Kind = "range", Concat(" and “", FirstProperty, " has range ", FirstPropertyRangeClass, "”"), If(Kind = "subproperty", Concat(" and “", FirstProperty, " is a subproperty of ", TargetProperty, "”"), "")))), "."), "")` |
| **Firings.Name** | formule | `FiringId` |
| **DisjointChecks.RuleEnabled** | opzoekwaarde | `Lookup(Rules.IsEnabled via Rule)` |
| **DisjointChecks.FirstHolds** | opzoekwaarde | `Lookup(Statements.Holds via First)` |
| **DisjointChecks.SecondHolds** | opzoekwaarde | `Lookup(Statements.Holds via Second)` |
| **DisjointChecks.SubjectLabel** | opzoekwaarde | `Lookup(Statements.SubjectLabel via First)` |
| **DisjointChecks.ObjectLabel** | opzoekwaarde | `Lookup(Statements.ObjectLabel via First)` |
| **DisjointChecks.ViolationUnit** | formule | `If(And(RuleEnabled, FirstHolds, SecondHolds), 1, 0)` |
| **DisjointChecks.AlarmText** | formule | `If(ViolationUnit = 1, Concat("Contradiction found. ", SubjectLabel, " is recorded as both parent and spouse of ", ObjectLabel, ". Check those facts and the selected disjoint rule."), "")` |
| **DisjointChecks.Name** | formule | `DisjointCheckId` |
| **Vocabularies.Name** | formule | `Label` |
| **VocabularyLinks.Namespace** | opzoekwaarde | `Lookup(Vocabularies.Namespace via Vocabulary)` |
| **VocabularyLinks.ThingLabel** | opzoekwaarde | `Lookup(Things.Label via Thing)` |
| **VocabularyLinks.PropertyLabel** | opzoekwaarde | `Lookup(Properties.Label via Property)` |
| **VocabularyLinks.Curie** | formule | `Concat(Vocabulary, ":", LocalName)` |
| **VocabularyLinks.TermLabel** | formule | `If(Thing = "", PropertyLabel, ThingLabel)` |
| **VocabularyLinks.Name** | formule | `Concat(TermLabel, " ", Relation, " ", Curie)` |
| **Scenarios.Name** | formule | `Label` |
| **Scenarios.GraphHasFactsToAdd** | opzoekwaarde | `Lookup(Graphs.HasFactsToAdd via Graph)` |
| **Scenarios.IsAvailable** | formule | `Or(FactBaseline <> "next", GraphHasFactsToAdd)` |
| **ScenarioFactChanges.Name** | formule | `ScenarioFactChangeId` |
| **ScenarioRuleSettings.Name** | formule | `ScenarioRuleSettingId` |
| **ScenarioPicks.Name** | formule | `ScenarioPickId` |
| **ScenarioDepartures.Name** | formule | `ScenarioDepartureId` |
| **NodeLayouts.Name** | formule | `NodeLayoutId` |
| **LayoutSlots.Name** | formule | `LayoutSlotId` |
| **PageTexts.Name** | formule | `PageTextId` |
| **Engines.Name** | formule | `Label` |
| **RulebookTools.Name** | formule | `Label` |
| **Stops.Name** | formule | `Label` |
| **RulebookVersions.Name** | formule | `Concat("v", Number)` |
| **RulebookEdits.Name** | formule | `Concat(TableName, " ", RowKey)` |
| **AppUsers.Name** | formule | `DisplayName` |
| **AppRoles.Name** | formule | `Title` |
| **Towns.Name** | formule | `Label` |

---

> **RuleSpeak®** — de declaratieve notatie voor bedrijfsregels van **Ronald G. Ross**, volgens de conventies van **SBVR** — komt binnenkort. Tot die tijd toont deze pagina de gewone documentatie. [www.RonRoss.info](https://www.RonRoss.info)
