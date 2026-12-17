# 📘 Talisman's South Park ontology explainer — Dokümantasyon

_Jessica Talisman's South Park Ontology Explainer, as a rulebook: the page's ten facts, five rule switches, property wiring, provenance wording and current-value policy are rows, and every conclusion is a formula. Every rule is applied to everything known, six times over, the way her page's own reasoner loops; the rulebook then counts what a seventh round would add (Graphs.IsComplete), so a conclusion it did not reach is reported and never passed over. This rebuild added two rules (Subproperty, Transitive), the ancestor property and the links to outside vocabularies. Every fact that could hold over the cast is a candidate row; app/lib/candidates.mjs writes the candidates when a thing, value or property is added._

> Kural kitabından üretilmiş bildirimsel iş kuralları. Aşağıdaki her ifade
> iş bağlamındaki bir doğruyu dile getirir; ne bir prosedürdür ne de bir buyruk.
> Kural kitabındaki formüller tek doğruluk kaynağıdır;
> bu belge onların yalın dildeki okunuşudur.

## 1 İş Terimleri Sözlüğü

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Graph** | The explainer page as one graph: its wording variables and its totals. | — |
| Label | Tanımlı bir öznitelik. | _Display name of the graph._ |
| Literal Quote | Tanımlı bir öznitelik. | _The quote mark written around a literal value in a fact's wording._ |
| Literal Type Marker | Tanımlı bir öznitelik. | _The marker written between a literal value and its datatype, as in Turtle._ |
| Built in Source Text | Tanımlı bir öznitelik. | _Source line shown for a fact the page states as a teaching example._ |
| User Source Text | Tanımlı bir öznitelik. | _Source line shown for a fact the reader stated._ |
| No Conclusions Text | Tanımlı bir öznitelik. | _Message shown when the selected facts and rules add no conclusion._ |
| Rounds | Tanımlı bir öznitelik. | _How many times over every rule is applied (tools/set-rounds.py writes the fields of each round and this number)._ |
| Big School Min Size | Tanımlı bir öznitelik. | _How many students a school needs to be a big school (the town reads it: a big school has at least this many). A setting of the world, never a line of code; the town model holds the same number in its Reasoning table._ |
| Big School is on | Doğru olma koşulu: boş metin. | _The town's switch of the defined class Big school; carried to the town's Reasoning.BigSchoolIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Big School Student is on | Doğru olma koşulu: boş metin. | _The town's switch of the defined class At a big school; carried to the town's Reasoning.BigSchoolStudentIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Empty Building is on | Doğru olma koşulu: boş metin. | _The town's switch of the defined class Empty building; carried to the town's Reasoning.EmptyBuildingIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Street Friends Play is on | Doğru olma koşulu: boş metin. | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Juggler is on | Doğru olma koşulu: boş metin. | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Sibling Fights is on | Doğru olma koşulu: boş metin. | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Favorite Color is on | Doğru olma koşulu: boş metin. | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Address is on | Doğru olma koşulu: boş metin. | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Student Cap is on | Doğru olma koşulu: boş metin. | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Go to School is on | Doğru olma koşulu: boş metin. | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Big School is on | Doğru olma koşulu: boş metin. | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street School Bus is on | Doğru olma koşulu: boş metin. | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Empty School is on | Doğru olma koşulu: boş metin. | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Speed | Tanımlı bir öznitelik. | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version._ |
| Street Note is Closed | Doğru olma koşulu: boş metin. | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version._ |
| Name | “label” alanı ile aynı değeri taşır. | _Order 1. Display name of the graph._ |
| Count of Stated Facts | “graph” kaydıyla ilişkili “statements” kayıtları üzerinden hesaplanan toplam “in effect unit” değeri. | _Order 5. Facts that are switched on and in effect._ |
| Count of Conclusions | “graph” kaydıyla ilişkili “statements” kayıtları üzerinden hesaplanan toplam “conclusion unit” değeri. | _Order 18. Facts that hold only because an enabled rule concluded them._ |
| Count of Violations | “graph” kaydıyla ilişkili “disjoint checks” kayıtları üzerinden hesaplanan toplam “violation unit” değeri. | _Order 18. Disjointness checks that found both links between the same pair._ |
| Is Consistent | Doğru olma koşulu: “count of violations” alanı 0 değerine eşit. | _Order 19. True when no enabled disjointness rule is violated._ |
| Count of Pending Conclusions | “graph” kaydıyla ilişkili “statements” kayıtları üzerinden hesaplanan toplam “pending unit” değeri. | _Order 20. Facts the rules that are on conclude and three rounds did not reach._ |
| Is Complete | Doğru olma koşulu: “count of pending conclusions” alanı 0 değerine eşit. | _Order 21. True when nothing is left to conclude: no rule that is on has premises that hold and a conclusion that does not. The facts that hold are then exactly what the stated facts and those rules entail._ |
| Conclusions Message | Öncelik sırasına göre belirlenir: “count of conclusions” alanı 0 değerine eşit ise “no conclusions text” alanı; diğer tüm durumlarda boş metin. | _Order 19. The empty-state message for the conclusions panel, blank when there are conclusions._ |
| Count of Facts to Add | “graph” kaydıyla ilişkili “statements” kayıtları üzerinden hesaplanan toplam “listed off unit” değeri. | _Order 5. Listed facts that are not in effect; the Add next fact button is enabled while this is above zero._ |
| Has Facts to Add | Doğru olma koşulu: “count of facts to add” alanı 0 değerinden büyük. | _Order 6. True while some listed fact can still be added._ |
| Next Fact Sort Order | “graph” kaydıyla ilişkili, “listed off unit” olarak işaretli olan “statements” kayıtları üzerinden hesaplanan en küçük “sort order” değeri. | _Order 5. List position of the first listed fact that is not in effect._ |
| Max Activation Seq | “graph” kaydıyla ilişkili “statements” kayıtları üzerinden hesaplanan en büyük “activation seq” değeri. | _Order 1. Highest activation number used so far._ |
| Next Activation Seq | Hesaplanan değer: “max activation seq” alanı artı 1. | _Order 2. The activation number the next switched-on fact takes._ |
| Max Listed Sort Order | “graph” kaydıyla ilişkili, “listed unit” olarak işaretli olan “statements” kayıtları üzerinden hesaplanan en büyük “sort order” değeri. | _Order 2. Highest list position among listed facts._ |
| Next Listed Sort Order | Hesaplanan değer: “max listed sort order” alanı artı 1. | _Order 3. The list position a newly added fact takes._ |
| Max Sort Order | “graph” kaydıyla ilişkili “statements” kayıtları üzerinden hesaplanan en büyük “sort order” değeri. | _Order 1. Highest sort order of any fact, listed or candidate._ |
| Next Candidate Sort Order | Hesaplanan değer: “max sort order” alanı artı 1. | _Order 2. The sort order a new candidate fact, or a fact removed from the list, takes._ |

<details open>
<summary>Örnek veri</summary>

| Label | Literal Quote | Literal Type Marker | Built in Source Text | User Source Text | No Conclusions Text | Rounds | Big School Min Size | Big School is on | Big School Student is on | Empty Building is on | Street Friends Play is on | Street Juggler is on | Street Sibling Fights is on | Street Favorite Color is on | Street Address is on | Street Student Cap is on | Street Go to School is on | Street Big School is on | Street School Bus is on | Street Empty School is on | Street Speed | Street Note is Closed | Name ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Violations ƒ | Is Consistent ƒ | Count of Pending Conclusions ƒ | Is Complete ƒ | Conclusions Message ƒ | Count of Facts to Add ƒ | Has Facts to Add ƒ | Next Fact Sort Order ƒ | Max Activation Seq ƒ | Next Activation Seq ƒ | Max Listed Sort Order ƒ | Next Listed Sort Order ƒ | Max Sort Order ƒ | Next Candidate Sort Order ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| South Park | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | These facts and selected rules add no further conclusions. Try another fact or rule. | 3 | 2 | true | true | true | true | true | true | true | true | true | true | true | true | true | 2 | true | South Park | 10 | 8 | 0 | true | 0 | true | — | 10 | true | 7 | 23 | 24 | 23 | 24 | 100467 | 100468 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Rule** | The rule switches: the five of her page, and the two this rebuild added (IsAddition). | — |
| Label | Tanımlı bir öznitelik. | _The rule's name on the page._ |
| Explanation | Tanımlı bir öznitelik. | _The rule's one-line explanation on the page._ |
| Is Enabled | Doğru olma koşulu: boş metin. | _The rule's checkbox._ |
| Sort Order | Tanımlı bir öznitelik. | _Position in the rule list._ |
| Is Addition | Doğru olma koşulu: boş metin. | _TRUE for a rule this rebuild added. Her page has the five where it is FALSE, and shows no other._ |
| Name | “label” alanı ile aynı değeri taşır. | _Order 1. The rule's name._ |

<details open>
<summary>Örnek veri</summary>

| Label | Explanation | Is Enabled | Sort Order | Is Addition | Name ƒ |
|---|---|---|---|---|---|
| Inverse | A parent link also gives a child link between the same two people. | true | 1 | false | Inverse |
| Symmetric | A friend link or a spouse link is true for both people. | true | 2 | false | Symmetric |
| Property chain | A parent of a parent is a grandparent. | false | 4 | false | Property chain |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Firing Kind** | The ways a rule can apply. Domain and range belong to one rule but are worded apart; 'disjoint' names the rule the disjointness checks answer to; 'subproperty' and 'transitive' are the two kinds this rebuild added. | — |
| Rule | Tanımlı bir öznitelik. | _The rule switch this kind belongs to._ |
| Wording | Tanımlı bir öznitelik. | _How a conclusion card names the rule, as in 'Worked out by the inverse rule'._ |
| Sort Order | Tanımlı bir öznitelik. | _Order in which the page's reasoner tries the kinds for one fact._ |
| Name | “wording” alanı ile aynı değeri taşır. | _Order 1. The kind's wording._ |
| Rule Enabled | “rule” alanı üzerinden bağlı kayıt “enabled” ise doğru. | _Order 1. Whether the owning rule is switched on._ |

<details open>
<summary>Örnek veri</summary>

| Wording | Sort Order | Name ƒ | Rule Enabled ƒ |
|---|---|---|---|
| inverse rule | 1 | inverse rule | true |
| symmetric rule | 2 | symmetric rule | true |
| property chain rule | 3 | property chain rule | false |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Thing** | Every individual and class the page can draw. | — |
| Label | Tanımlı bir öznitelik. | _The name the page shows._ |
| Kind | Tanımlı bir öznitelik. | _'individual' or 'class'._ |
| Sort Order | Tanımlı bir öznitelik. | _Position in the cast._ |
| Portrait | Tanımlı bir öznitelik. | _The portrait drawn for this thing; set when its name matches a portrait alias._ |
| Sub Class of | Tanımlı bir öznitelik. | _For a class: the ThingId of the broader class it is a kind of (rdfs:subClassOf). With the Subclass rule on, a member of this class is concluded to be a member of that one. Blank for an individual, and for a class that is a kind of nothing named here._ |
| Portrait Name | “portrait” alanı üzerinden bağlı kaydın “display name” alanı. | _Order 1. The name on the portrait's Fandom page._ |
| Portrait Page | “portrait” alanı üzerinden bağlı kayıttan alınır. | _Order 1. The Fandom page credited for the portrait._ |
| Portrait Image | “portrait” alanı üzerinden bağlı kayıttan alınır. | _Order 1. The original Fandom image._ |
| Name | “label” alanı ile aynı değeri taşır. | _Order 1. The thing's name._ |
| Node Key | “thing ID” alanı ile aynı değeri taşır. | _Order 1. The key the graph draws this thing under._ |
| Count of Children | “thing” kaydıyla ilişkili “statements” kayıtları üzerinden hesaplanan toplam “parent unit” değeri. | _Order 17. People this thing is a parent of, stated or concluded._ |
| Count of Grandchildren | “thing” kaydıyla ilişkili “statements” kayıtları üzerinden hesaplanan toplam “grandparent unit” değeri. | _Order 17. People this thing is a grandparent of._ |
| Count of Descendants | “thing” kaydıyla ilişkili “statements” kayıtları üzerinden hesaplanan toplam “ancestor unit” değeri. | _Order 17. People this thing is an ancestor of._ |
| Count As Place | “thing” kaydıyla ilişkili “statements” kayıtları üzerinden hesaplanan toplam “place unit” değeri. | _Order 17. Holding attends facts whose object is this thing._ |
| Count As Subject | “thing” kaydıyla ilişkili “statements” kayıtları üzerinden hesaplanan toplam “holds unit” değeri. | _Order 17. Holding facts about this thing._ |
| Count As Object | “thing” kaydıyla ilişkili “statements” kayıtları üzerinden hesaplanan toplam “holds unit” değeri. | _Order 17. Holding facts that point at this thing._ |
| Is in Graph | Doğru olma koşulu: “count as subject” alanı 0 değerinden büyük veya “count as object” alanı 0 değerinden büyük. | _Order 18. True when the graph draws this thing._ |
| Node Kind | Öncelik sırasına göre belirlenir: “kind” alanı boş ise boş metin; “kind” alanı “class” değerine eşit ise “class”; “count as place” alanı 0 değerinden büyük ise “place”; diğer tüm durumlarda “person”. | _Order 18. How the graph draws the thing: a class, a place someone attends, or a person._ |

<details open>
<summary>Örnek veri</summary>

| Label | Kind | Sort Order | Sub Class of | Portrait Name ƒ | Portrait Page ƒ | Portrait Image ƒ | Name ƒ | Node Key ƒ | Count of Children ƒ | Count of Grandchildren ƒ | Count of Descendants ƒ | Count As Place ƒ | Count As Subject ƒ | Count As Object ƒ | Is in Graph ƒ | Node Kind ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy | individual | 2 | — | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | Randy | Randy | 2 | 0 | 0 | 0 | 3 | 3 | true | person |
| Sharon | individual | 4 | — | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | Sharon | Sharon | 0 | 0 | 0 | 0 | 1 | 1 | true | person |
| Stan | individual | 3 | — | Stan Marsh | https://southpark.fandom.com/wiki/Stan_Marsh | https://static.wikia.nocookie.net/southpark/images/c/c6/Stan-marsh-0.png/revision/latest | Stan | Stan | 0 | 0 | 0 | 0 | 7 | 2 | true | person |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Portrait** | The page's Fandom portraits, including those for characters a reader may add. | — |
| Display Name | Tanımlı bir öznitelik. | _The name on the portrait's Fandom page._ |
| Page | Tanımlı bir öznitelik. | _The Fandom page credited for the portrait._ |
| Image | Tanımlı bir öznitelik. | _The original Fandom image._ |
| Sort Order | Tanımlı bir öznitelik. | _Position in the credits._ |
| Name | “display name” alanı ile aynı değeri taşır. | _Order 1. The portrait's name._ |

<details open>
<summary>Örnek veri</summary>

| Display Name | Page | Image | Sort Order | Name ƒ |
|---|---|---|---|---|
| Marvin Marsh | https://southpark.fandom.com/wiki/Marvin_Marsh | https://static.wikia.nocookie.net/southpark/images/d/db/Marsh-family-grandpa-marsh-w-purple-blanket.png/revision/latest | 1 | Marvin Marsh |
| Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | 2 | Randy Marsh |
| Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | 3 | Sharon Marsh |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Portrait Aliase** | The names a portrait answers to. A new thing whose name matches an alias gets that portrait. | — |
| Portrait | Tanımlı bir öznitelik. | _The portrait this name selects._ |
| Name | “portrait alias ID” alanı ile aynı değeri taşır. | _Order 1. The alias._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ |
|---|
| marvin |
| marvin marsh |
| grandpa marsh |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Property** | The properties, with what the symmetric, transitive, domain and range rules read. Axioms that relate one property to another (inverse, subproperty, chain, disjoint) are rows of PropertyAxioms. Ten are her page's; isAncestorOf was added by this rebuild. | — |
| Label | Tanımlı bir öznitelik. | _The property's wording on the page._ |
| Property Kind | Tanımlı bir öznitelik. | _'object' links two things, 'datatype' links a thing to a value, 'type' states class membership._ |
| Datatype | Tanımlı bir öznitelik. | _The value's XML Schema datatype for a datatype property; blank otherwise._ |
| Is User Addable | Doğru olma koşulu: boş metin. | _Offered in the page's Add fact form._ |
| Has One Current Value | Doğru olma koşulu: boş metin. | _The page keeps one current value per person: switching a value on replaces the earlier one._ |
| Is Symmetric | Doğru olma koşulu: boş metin. | _The symmetric rule makes this link true in both directions._ |
| Is Transitive | Doğru olma koşulu: boş metin. | _The transitive rule carries this link along itself: when A has it to B and B has it to C, A has it to C (owl:TransitiveProperty)._ |
| Is Out of Ontology | Doğru olma koşulu: boş metin. | _The property has been taken out of this town's ontology. Its stated facts are kept but none is in effect: no rule reads them and the pages do not offer it. Blank (as a property added anywhere is) means it is in._ |
| Pick Group | Tanımlı bir öznitelik. | _The group of the town's pop-up this property is listed under (the town's PickGroups table; a property an AI adds leaves it blank and is listed under Other)._ |
| Domain Class | Tanımlı bir öznitelik. | _The class the domain rule gives this property's subject._ |
| Range Class | Tanımlı bir öznitelik. | _The class the range rule gives this property's object._ |
| Sort Order | Tanımlı bir öznitelik. | _Position in the Add fact form's property list._ |
| Value Node Label | Tanımlı bir öznitelik. | _The small label under a value node for this property: 'role value' or 'number value'._ |
| Current Value Wording | Tanımlı bir öznitelik. | _How the Add fact form names a replaced value, as in 'Stan now has grade level 5'._ |
| Input Name | Tanımlı bir öznitelik. | _How the integer check names this property's value, as in 'for grade level'._ |
| Record Kind | Tanımlı bir öznitelik. | _The word the current-record summary uses for this property's values: role, grade or school._ |
| Record Order | Tanımlı bir öznitelik. | _Position of this property in the current-record summary._ |
| Name | “label” alanı ile aynı değeri taşır. | _Order 1. The property's wording._ |

<details open>
<summary>Örnek veri</summary>

| Label | Property Kind | Datatype | Is User Addable | Has One Current Value | Is Symmetric | Is Transitive | Is Out of Ontology | Pick Group | Sort Order | Value Node Label | Current Value Wording | Input Name | Record Kind | Record Order | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| is parent of | object | — | true | false | false | false | false | family | 1 | — | — | — | — | — | is parent of |
| is child of | object | — | true | false | false | false | false | family | 2 | — | — | — | — | — | is child of |
| is spouse of | object | — | true | false | true | false | false | family | 3 | — | — | — | — | — | is spouse of |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Property Axiom** | Axioms that relate one property to others, as OWL states them: an inverse (owl:inverseOf), a subproperty (rdfs:subPropertyOf), a two-link chain (owl:propertyChainAxiom) or a disjoint pair (owl:propertyDisjointWith). Property is the axiom's subject, as OWL writes it. The candidate generator reads these rows. | — |
| Kind | Tanımlı bir öznitelik. | _inverse, subproperty, chain or disjoint._ |
| Property | Tanımlı bir öznitelik. | _The property the axiom is about: the one inverted, the narrower one of a subproperty, the one a chain derives, or the first of a disjoint pair._ |
| First | Tanımlı bir öznitelik. | _The inverse property, the broader property a subproperty implies, the chain's first link, or the other property of a disjoint pair._ |
| Second | Tanımlı bir öznitelik. | _The chain's second link._ |
| Name | “property axiom ID” alanı ile aynı değeri taşır. | _Order 1. The axiom's key._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ |
|---|
| inverse:isParentOf |
| disjoint:isParentOf~isSpouseOf |
| inverse:isChildOf |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Statement** | Every fact the page can state or conclude about the cast. A listed fact appears in the page's fact list; the rest are candidates that only a rule can make hold. | — |
| Graph | Tanımlı bir öznitelik. | _The graph the fact belongs to._ |
| Subject | Tanımlı bir öznitelik. | _What the fact describes._ |
| Property | Tanımlı bir öznitelik. | _How the subject connects to the object._ |
| Object Thing | Tanımlı bir öznitelik. | _The related thing, for an object or type property._ |
| Object Value | Tanımlı bir öznitelik. | _The literal value, for a datatype property._ |
| Is Listed | Doğru olma koşulu: boş metin. | _Shown in the page's fact list._ |
| Is Built in | Doğru olma koşulu: boş metin. | _One of the page's teaching facts; the reader cannot remove it._ |
| Is Detail | Doğru olma koşulu: boş metin. | _One of Stan's detail facts that Show Stan's details switches on._ |
| Is Stated | Doğru olma koşulu: boş metin. | _The fact's checkbox._ |
| Activation Seq | Tanımlı bir öznitelik. | _When the fact was last switched on, as a running number; decides which value is current._ |
| Sort Order | Tanımlı bir öznitelik. | _Position in the fact list; candidates follow the listed facts._ |
| Subject Label | “subject” alanı üzerinden bağlı kayıttan alınır. | _Order 1. The subject's name._ |
| Property Label | “property” alanı üzerinden bağlı kayıttan alınır. | _Order 1. The property's wording._ |
| Object Label | “object thing” alanı üzerinden bağlı kayıttan alınır. | _Order 1. The object's name, for an object or type property._ |
| Property Datatype | “property” alanı üzerinden bağlı kayıttan alınır. | _Order 1. The value's datatype, for a datatype property._ |
| Property Has One Current Value | “property” alanı üzerinden bağlı kayıt “one current value” sahibi ise doğru. | _Order 1. Whether the property keeps one current value per person._ |
| Property is Out of Ontology | “property” alanı üzerinden bağlı kayıt “out of ontology” ise doğru. | _Order 1. Whether the property has been taken out of this town's ontology (Properties.IsOutOfOntology)._ |
| Property Domain Class | “property” alanı üzerinden bağlı kayıttan alınır. | _Order 1. The property's domain class._ |
| Property Range Class | “property” alanı üzerinden bağlı kayıttan alınır. | _Order 1. The property's range class._ |
| Literal Quote | “graph” alanı üzerinden bağlı kayıttan alınır. | _Order 1. The graph's literal quote mark._ |
| Literal Type Marker | “graph” alanı üzerinden bağlı kayıttan alınır. | _Order 1. The graph's datatype marker._ |
| Built in Source Text | “graph” alanı üzerinden bağlı kayıttan alınır. | _Order 1. The graph's source line for a teaching fact._ |
| User Source Text | “graph” alanı üzerinden bağlı kayıttan alınır. | _Order 1. The graph's source line for a reader's fact._ |
| Next Fact Sort Order | “graph” alanı üzerinden bağlı kayıttan alınır. | _Order 6. List position of the next fact to add._ |
| Is Literal | Doğru olma koşulu: “object thing” alanı boş. | _Order 1. True when the object is a value rather than a thing._ |
| Object Text | Öncelik sırasına göre belirlenir: “object thing” alanı boş ise “object value” alanı; diğer tüm durumlarda “object label” alanı. | _Order 2. The object's name or the value._ |
| Name | Hesaplanan değer: “subject label” alanı, ardından bir boşluk, ardından “property label” alanı, ardından bir boşluk, ardından “object text” alanı. | _Order 3. The fact in words._ |
| Words | Hesaplanan değer: “subject label” alanı, ardından bir boşluk, ardından “property label” alanı, ardından bir boşluk, ardından “object thing” alanı boş ise “literal quote” alanı, ardından “object value” alanı, ardından “literal quote” alanı, ardından “literal type marker” alanı, ardından “property datatype” alanı, diğer tüm durumlarda “object label” alanı. ⚠︎ mekanik <!-- rulespeak:reword --> | _Order 2. The fact as a conclusion card quotes it, with a literal written in Turtle form._ |
| Source | Öncelik sırasına göre belirlenir: “built in” bayrağı etkin ise “built in source text” alanı; diğer tüm durumlarda “user source text” alanı. | _Order 2. Where a listed fact came from._ |
| Subject Property Key | Hesaplanan değer: “subject” alanı, ardından “|”, ardından “property” alanı. | _Order 1. Groups the values one subject has for one property._ |
| Latest Sibling Activation Seq | “statement” kaydıyla ilişkili “statements” kayıtları üzerinden hesaplanan en büyük “activation seq” değeri. | _Order 2. The most recent activation among this subject's values for this property._ |
| Is in Effect When Stated | Doğru olma koşulu: “activation seq” alanı 0 değerinden büyük ve (“property has one current value” bayrağı etkin değil veya “activation seq” alanı “latest sibling activation seq” alanı değerine eşit). | _Order 3. Switched on at some time, and switching it on again puts it in effect with the number it has: its property keeps every value, or it is the most recently switched on of this subject's values for this property. So a fact switched off and back on is the same statement as before (and the rulebook the same version)._ |
| Is in Effect | Doğru olma koşulu: “stated” bayrağı etkin, “property is out of ontology” bayrağı etkin değil ve (“property has one current value” bayrağı etkin değil veya “activation seq” alanı “latest sibling activation seq” alanı değerine eşit). | _Order 3. Switched on, its property part of the town's ontology and, for a one-value property, the most recently switched-on value. Drawn as a solid line._ |
| Listed Unit | Öncelik sırasına göre belirlenir: “listed” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _Order 1. 1 when the fact is in the fact list._ |
| In Effect Unit | Öncelik sırasına göre belirlenir: “in effect” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _Order 4. 1 when the fact is in effect._ |
| Listed Off Unit | Öncelik sırasına göre belirlenir: “listed” bayrağı etkin ve “in effect” bayrağı etkin değil ise 1; diğer tüm durumlarda 0. | _Order 4. 1 when the fact is listed but not in effect._ |
| Is Next to Add | Doğru olma koşulu: “listed off unit” alanı 1 değerine eşit ve “sort order” alanı “next fact sort order” alanı değerine eşit. | _Order 7. The fact the Add next fact button switches on._ |
| Count of Firings in Round1 | “statement” kaydıyla ilişkili “firings” kayıtları üzerinden hesaplanan toplam “fired in round1 unit” değeri. | _Order 6. Rule applications that conclude this fact by the first round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round1 | Doğru olma koşulu: “in effect” bayrağı etkin veya “count of firings in round1” alanı 0 değerinden büyük. | _Order 7. TRUE when the fact is in effect or a rule has concluded it by the end of the first round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round2 | “statement” kaydıyla ilişkili “firings” kayıtları üzerinden hesaplanan toplam “fired in round2 unit” değeri. | _Order 10. Rule applications that conclude this fact by the second round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round2 | Doğru olma koşulu: “in effect” bayrağı etkin veya “count of firings in round2” alanı 0 değerinden büyük. | _Order 11. TRUE when the fact is in effect or a rule has concluded it by the end of the second round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round3 | “statement” kaydıyla ilişkili “firings” kayıtları üzerinden hesaplanan toplam “fired in round3 unit” değeri. | _Order 14. Rule applications that conclude this fact by the third round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds | Doğru olma koşulu: “in effect” bayrağı etkin veya “count of firings in round3” alanı 0 değerinden büyük. | _Order 15. TRUE when in effect or concluded by an enabled rule; the graph draws it. Every rule is applied to everything known, three times over, as her page's own reasoner loops (CountOfFiringsInRound1 to 3); Graphs.IsComplete says whether one more round would add anything. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Is Conclusion | Doğru olma koşulu: “holds” bayrağı etkin ve “in effect” bayrağı etkin değil. | _Order 16. TRUE when the fact holds only because a rule concluded it; drawn dashed. Blank otherwise: a stated fact is not a conclusion, and a fact nothing concludes is not known (never FALSE)._ |
| Holds Unit | Öncelik sırasına göre belirlenir: “holds” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _Order 16. 1 when the fact holds._ |
| Conclusion Unit | Öncelik sırasına göre belirlenir: “conclusion” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _Order 17. 1 when the fact is a conclusion._ |
| Concluded Round | Öncelik sırasına göre belirlenir: “in effect” bayrağı etkin ise 0; “holds after round1” bayrağı etkin ise 1; “holds after round2” bayrağı etkin ise 2; “holds” bayrağı etkin ise 3; diğer tüm durumlarda 0. | _Order 16. The round in which a rule first concluded this fact; 0 for a fact that is in effect, or not known._ |
| Ancestor Unit | Öncelik sırasına göre belirlenir: “holds” bayrağı etkin ve “property” alanı “isAncestorOf” değerine eşit ise 1; diğer tüm durumlarda 0. | _Order 16. 1 for a holding ancestor link._ |
| Parent Unit | Öncelik sırasına göre belirlenir: “holds” bayrağı etkin ve “property” alanı “isParentOf” değerine eşit ise 1; diğer tüm durumlarda 0. | _Order 16. 1 for a holding parent link._ |
| Grandparent Unit | Öncelik sırasına göre belirlenir: “holds” bayrağı etkin ve “property” alanı “isGrandparentOf” değerine eşit ise 1; diğer tüm durumlarda 0. | _Order 16. 1 for a holding grandparent link._ |
| Place Unit | Öncelik sırasına göre belirlenir: “holds” bayrağı etkin ve “property” alanı “attends” değerine eşit ise 1; diğer tüm durumlarda 0. | _Order 16. 1 for a holding attends link._ |
| First Round One Order Key | “statement” kaydıyla ilişkili, “round one single fired unit” olarak işaretli olan “firings” kayıtları üzerinden hesaplanan en küçük “round one order key” değeri. | _Order 7. Order key of the first one-premise rule application that concludes this fact from a stated fact, in the first round._ |
| Snap Position | Öncelik sırasına göre belirlenir: “in effect” bayrağı etkin ise “sort order” alanı; “first round one order key” alanı 0 değerinden büyük ise 100000 artı “first round one order key” alanı; “holds” bayrağı etkin ise “concluded round” alanı çarpı 1000000 artı “sort order” alanı; diğer tüm durumlarda 0. | _Order 17. Where the page's reasoner meets this fact as a premise: a stated fact at its list position; a fact a one-premise rule concluded from a stated fact after every stated fact, in the order it was concluded (her page's order); any other conclusion after those, by its round._ |
| First Fired Order Key | “statement” kaydıyla ilişkili, “fired unit” olarak işaretli olan “firings” kayıtları üzerinden hesaplanan en küçük “order key” değeri. | _Order 20. Order key of the first rule application that concludes this fact, in the page reasoner's order._ |
| Subject Node Key | “subject” alanı ile aynı değeri taşır. | _Order 1. The graph node this fact starts from._ |
| Object Node Key | Öncelik sırasına göre belirlenir: “object thing” alanı boş ise “literal|”, ardından “object value” alanı, ardından “|”, ardından “property datatype” alanı; diğer tüm durumlarda “object thing” alanı. | _Order 2. The graph node this fact points at: the thing, or one node per value and datatype._ |
| Object Thing Node Kind | “object thing” alanı üzerinden bağlı kayıttan alınır. | _Order 19. How the graph draws the object thing._ |
| Object Node Kind | Öncelik sırasına göre belirlenir: “object thing” alanı boş ise “value”; diğer tüm durumlarda “object thing node kind” alanı. | _Order 20. How the graph draws the object: a value, a class, a place or a person._ |
| Object Value Node Label | “property” alanı üzerinden bağlı kayıttan alınır. | _Order 1. The small label under a value node._ |
| Count of Violations As First | “statement” kaydıyla ilişkili “disjoint checks” kayıtları üzerinden hesaplanan toplam “violation unit” değeri. | _Order 18. Violated disjointness checks naming this fact first._ |
| Count of Violations As Second | “statement” kaydıyla ilişkili “disjoint checks” kayıtları üzerinden hesaplanan toplam “violation unit” değeri. | _Order 18. Violated disjointness checks naming this fact second._ |
| Is in Contradiction | Doğru olma koşulu: “count of violations as first” alanı 0 değerinden büyük veya “count of violations as second” alanı 0 değerinden büyük. | _Order 19. Part of a contradiction the disjoint rule found; drawn in the alarm colour._ |
| Count of Pending Firings | “statement” kaydıyla ilişkili “firings” kayıtları üzerinden hesaplanan toplam “pending unit” değeri. | _Order 18. Rule applications whose premises hold while this fact does not: what a further round would conclude._ |
| Pending Unit | Öncelik sırasına göre belirlenir: “count of pending firings” alanı 0 değerinden büyük ise 1; diğer tüm durumlarda 0. | _Order 19. 1 when the rules that are on conclude this fact, and three rounds did not reach it._ |

<details open>
<summary>Örnek veri</summary>

| Object Value | Is Listed | Is Built in | Is Detail | Is Stated | Activation Seq | Sort Order | Subject Label ƒ | Property Label ƒ | Object Label ƒ | Property Datatype ƒ | Property Has One Current Value ƒ | Property is Out of Ontology ƒ | Property Domain Class ƒ | Property Range Class ƒ | Literal Quote ƒ | Literal Type Marker ƒ | Built in Source Text ƒ | User Source Text ƒ | Next Fact Sort Order ƒ | Is Literal ƒ | Object Text ƒ | Name ƒ | Words ƒ | Source ƒ | Subject Property Key ƒ | Latest Sibling Activation Seq ƒ | Is in Effect When Stated ƒ | Is in Effect ƒ | Listed Unit ƒ | In Effect Unit ƒ | Listed Off Unit ƒ | Is Next to Add ƒ | Count of Firings in Round1 ƒ | Holds After Round1 ƒ | Count of Firings in Round2 ƒ | Holds After Round2 ƒ | Count of Firings in Round3 ƒ | Holds ƒ | Is Conclusion ƒ | Holds Unit ƒ | Conclusion Unit ƒ | Concluded Round ƒ | Ancestor Unit ƒ | Parent Unit ƒ | Grandparent Unit ƒ | Place Unit ƒ | First Round One Order Key ƒ | Snap Position ƒ | First Fired Order Key ƒ | Subject Node Key ƒ | Object Node Key ƒ | Object Thing Node Kind ƒ | Object Node Kind ƒ | Object Value Node Label ƒ | Count of Violations As First ƒ | Count of Violations As Second ƒ | Is in Contradiction ƒ | Count of Pending Firings ƒ | Pending Unit ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| — | false | false | false | false | 0 | 100007 | Randy | is parent of | Sharon | — | false | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 7 | false | Sharon | Randy is parent of Sharon | Randy is parent of Sharon | Stated by you on this page. | Randy\|isParentOf | 3 | false | false | 0 | 0 | 0 | false | 0 | — | 0 | — | 0 | — | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0.0 | 0.0 | 0.0 | Randy | Sharon | person | person | — | 0 | 0 | false | 0 | 0 |
| — | true | true | false | true | 2 | 2 | Randy | is parent of | Stan | — | false | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 7 | false | Stan | Randy is parent of Stan | Randy is parent of Stan | Stated as a teaching example on this page. | Randy\|isParentOf | 3 | true | true | 1 | 1 | 0 | false | 0 | true | 1 | true | 1 | true | — | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0.0 | 2.0 | 2010002110000000.0 | Randy | Stan | person | person | — | 0 | 0 | false | 0 | 0 |
| — | true | true | false | true | 3 | 3 | Randy | is parent of | Shelly | — | false | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 7 | false | Shelly | Randy is parent of Shelly | Randy is parent of Shelly | Stated as a teaching example on this page. | Randy\|isParentOf | 3 | true | true | 1 | 1 | 0 | false | 0 | true | 1 | true | 1 | true | — | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0.0 | 3.0 | 2010003110000000.0 | Randy | Shelly | person | person | — | 0 | 0 | false | 0 | 0 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Firing** | Every way a rule could conclude a candidate fact from the facts that hold: one row per rule application, with the round it fires in. | — |
| Kind | Tanımlı bir öznitelik. | _How the rule applies._ |
| Rule | Tanımlı bir öznitelik. | _The rule switch._ |
| Target | Tanımlı bir öznitelik. | _The fact this application concludes._ |
| First | Tanımlı bir öznitelik. | _The premise._ |
| Second | Tanımlı bir öznitelik. | _The second premise, for the property chain._ |
| Rule Enabled | “rule” alanı üzerinden bağlı kayıt “enabled” ise doğru. | _Order 1. Whether the rule is switched on._ |
| Kind Wording | “kind” alanı üzerinden bağlı kayıttan alınır. | _Order 1. How the card names the rule._ |
| Kind Sort Order | “kind” alanı üzerinden bağlı kayıttan alınır. | _Order 1. The kind's place in the reasoner's order._ |
| Target Subject Label | “target” alanı üzerinden bağlı kayıttan alınır. | _Order 2. The concluded fact's subject._ |
| Target Property Label | “target” alanı üzerinden bağlı kayıttan alınır. | _Order 2. The concluded fact's property._ |
| Target Object Text | “target” alanı üzerinden bağlı kayıttan alınır. | _Order 3. The concluded fact's object._ |
| Target is Conclusion | “target” alanı üzerinden bağlı kayıt “conclusion” ise doğru. | _Order 17. Whether the concluded fact is new._ |
| Target Subject Node Key | “target” alanı üzerinden bağlı kayıttan alınır. | _Order 2. The concluded fact's subject node._ |
| Target Object Node Key | “target” alanı üzerinden bağlı kayıttan alınır. | _Order 3. The concluded fact's object node._ |
| Target First Fired Order Key | “target” alanı üzerinden bağlı kayıttan alınır. | _Order 21. The order key of the concluded fact's first application._ |
| First Words | “first” alanı üzerinden bağlı kayıttan alınır. | _Order 3. The premise as the card quotes it._ |
| Second Words | “second” alanı üzerinden bağlı kayıttan alınır. | _Order 3. The second premise as the card quotes it._ |
| First is in Effect | “first” alanı üzerinden bağlı kayıt “in effect” ise doğru. | _Order 4. Whether the premise is in effect._ |
| First Property | “first” alanı üzerinden bağlı kayıttan alınır. | _Order 1. The premise's property key, as the card's axiom names it._ |
| First Property Domain Class | “first” alanı üzerinden bağlı kayıttan alınır. | _Order 2. The premise property's domain class._ |
| First Property Range Class | “first” alanı üzerinden bağlı kayıttan alınır. | _Order 2. The premise property's range class._ |
| First Sort Order | “first” alanı üzerinden bağlı kayıttan alınır. | _Order 1. The premise's list position._ |
| Second is in Effect | “second” alanı üzerinden bağlı kayıt “in effect” ise doğru. | _Order 4. Whether the second premise is in effect._ |
| First Holds After Round1 | “first” alanı üzerinden bağlı kayıt “holds after round1” olarak işaretli ise doğru. | _Order 8. Whether the premise holds after the first round._ |
| Second Holds After Round1 | “second” alanı üzerinden bağlı kayıt “holds after round1” olarak işaretli ise doğru. | _Order 8. Whether the second premise holds after the first round._ |
| First Holds After Round2 | “first” alanı üzerinden bağlı kayıt “holds after round2” olarak işaretli ise doğru. | _Order 12. Whether the premise holds after the second round._ |
| Second Holds After Round2 | “second” alanı üzerinden bağlı kayıt “holds after round2” olarak işaretli ise doğru. | _Order 12. Whether the second premise holds after the second round._ |
| First Holds | “first” alanı üzerinden bağlı kayıt “holds” olarak işaretli ise doğru. | _Order 16. Whether the premise holds._ |
| Second Holds | “second” alanı üzerinden bağlı kayıt “holds” olarak işaretli ise doğru. | _Order 16. Whether the second premise holds._ |
| Target Holds | “target” alanı üzerinden bağlı kayıt “holds” olarak işaretli ise doğru. | _Order 16. Whether the concluded fact holds._ |
| Target Property | “target” alanı üzerinden bağlı kayıttan alınır. | _Order 1. The concluded fact's property key, as the card's axiom names it._ |
| Target Property is Out of Ontology | “target” alanı üzerinden bağlı kayıt “out of ontology” ise doğru. | _Order 2. Whether the concluded fact's property is taken out of the town's ontology._ |
| Applies | Doğru olma koşulu: “rule enabled” bayrağı etkin ve “target property is out of ontology” bayrağı etkin değil. | _Order 3. The rule is on and what it concludes is a property of the ontology: a property taken out of it concludes nothing, as it states nothing (2026-12-15, so grandparent and ancestor, which nobody states, can be switched off)._ |
| First Snap Position | “first” alanı üzerinden bağlı kayıttan alınır. | _Order 18. Where the reasoner meets the premise._ |
| Second Snap Position | “second” alanı üzerinden bağlı kayıttan alınır. | _Order 18. Where the reasoner meets the second premise._ |
| Fired in Round1 Unit | Öncelik sırasına göre belirlenir: “applies” bayrağı etkin, “first is in effect” bayrağı etkin ve (“second” alanı boş veya “second is in effect” bayrağı etkin) ise 1; diğer tüm durumlarda 0. | _Order 5. 1 when the rule is on and this application's premises are among facts that are in effect: it fires in the first round._ |
| Fired in Round2 Unit | Öncelik sırasına göre belirlenir: “applies” bayrağı etkin, “first holds after round1” bayrağı etkin ve (“second” alanı boş veya “second holds after round1” bayrağı etkin) ise 1; diğer tüm durumlarda 0. | _Order 9. 1 when the rule is on and this application's premises are among what holds after the first round: it fires in the second round._ |
| Fired in Round3 Unit | Öncelik sırasına göre belirlenir: “applies” bayrağı etkin, “first holds after round2” bayrağı etkin ve (“second” alanı boş veya “second holds after round2” bayrağı etkin) ise 1; diğer tüm durumlarda 0. | _Order 13. 1 when the rule is on and this application's premises are among what holds after the second round: it fires in the third round._ |
| Round One Single Fired Unit | Öncelik sırasına göre belirlenir: “fired in round1 unit” alanı 1 değerine eşit ve “second” alanı boş ise 1; diğer tüm durumlarda 0. | _Order 6. 1 when this is a one-premise application that fires from a stated fact, in the first round._ |
| Round One Order Key | Hesaplanan değer: “first sort order” alanı çarpı 10 artı “kind sort order” alanı. | _Order 2. For a one-premise application: its place in the reasoner's first round._ |
| Pending Unit | Öncelik sırasına göre belirlenir: “applies” bayrağı etkin, “first holds” bayrağı etkin, (“second” alanı boş veya “second holds” bayrağı etkin) ve “target holds” bayrağı etkin değil ise 1; diğer tüm durumlarda 0. | _Order 17. 1 when the rule is on and the premises hold, and the conclusion does not: three rounds were not enough to reach it._ |
| Fired Unit | “fired in round3 unit” alanı ile aynı değeri taşır. | _Order 14. 1 when this application fires in one of the three rounds._ |
| Round | Öncelik sırasına göre belirlenir: “fired in round1 unit” alanı 1 değerine eşit ise 1; “fired in round2 unit” alanı 1 değerine eşit ise 2; “fired in round3 unit” alanı 1 değerine eşit ise 3; diğer tüm durumlarda 0. | _Order 14. The round in which this application first fires: 1 when every premise is a stated fact, 2 when a premise was concluded in the first round, and so on; 0 when it does not fire._ |
| Order Key | Hesaplanan değer: “round” alanı çarpı 1000000000000000 artı “first snap position” alanı çarpı 100000000 artı “kind sort order” alanı çarpı 10000000 artı “second” alanı boş ise 0, diğer tüm durumlarda “second snap position” alanı. | _Order 19. The page reasoner's order: by round, then premise, then rule kind, then second premise._ |
| Is Chosen | Doğru olma koşulu: “fired unit” alanı 1 değerine eşit, “target is conclusion” bayrağı etkin ve “order key” alanı “target first fired order key” alanı değerine eşit. | _Order 22. The application the conclusions panel shows for its fact: the first one in the reasoner's order._ |
| Card Text | Öncelik sırasına göre belirlenir: “chosen” bayrağı etkin ise “Worked out by the ”, ardından “kind wording” alanı, ardından “ from “”, ardından “first words” alanı, ardından “””, ardından “kind” alanı “chain” değerine eşit veya “kind” alanı “transitive” değerine eşit ise “ and “”, ardından “second words” alanı, ardından “””, diğer tüm durumlarda “kind” alanı “domain” değerine eşit ise “ and “”, ardından “first property” alanı, ardından “ has domain ”, ardından “first property domain class” alanı, ardından “””, diğer tüm durumlarda “kind” alanı “range” değerine eşit ise “ and “”, ardından “first property” alanı, ardından “ has range ”, ardından “first property range class” alanı, ardından “””, diğer tüm durumlarda “ and “”, ardından “first property” alanı, ardından “ is a subproperty of ”, ardından “target property” alanı, ardından “””, ardından bir nokta; diğer tüm durumlarda boş metin. ⚠︎ mekanik <!-- rulespeak:reword --> | _Order 23. The conclusion card's provenance line, in the page's wording._ |
| Name | “firing ID” alanı ile aynı değeri taşır. | _Order 1. The application's key._ |

<details open>
<summary>Örnek veri</summary>

| Rule Enabled ƒ | Kind Wording ƒ | Kind Sort Order ƒ | Target Subject Label ƒ | Target Property Label ƒ | Target Object Text ƒ | Target is Conclusion ƒ | Target Subject Node Key ƒ | Target Object Node Key ƒ | Target First Fired Order Key ƒ | First Words ƒ | Second Words ƒ | First is in Effect ƒ | First Property ƒ | First Property Domain Class ƒ | First Property Range Class ƒ | First Sort Order ƒ | Second is in Effect ƒ | First Holds After Round1 ƒ | Second Holds After Round1 ƒ | First Holds After Round2 ƒ | Second Holds After Round2 ƒ | First Holds ƒ | Second Holds ƒ | Target Holds ƒ | Target Property ƒ | Target Property is Out of Ontology ƒ | Applies ƒ | First Snap Position ƒ | Second Snap Position ƒ | Fired in Round1 Unit ƒ | Fired in Round2 Unit ƒ | Fired in Round3 Unit ƒ | Round One Single Fired Unit ƒ | Round One Order Key ƒ | Pending Unit ƒ | Fired Unit ƒ | Round ƒ | Order Key ƒ | Is Chosen ƒ | Card Text ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | inverse rule | 1 | Sharon | is child of | Randy | — | Sharon | Randy | 0.0 | Randy is parent of Sharon | — | false | isParentOf | — | — | 100007 | — | — | — | — | — | — | — | — | isChildOf | false | true | 0.0 | — | 0 | 0 | 0 | 0 | 1000071.0 | 0 | 0 | 0 | 10000000.0 | false | — | inverse:Randy\|isParentOf\|Sharon>Sharon\|isChildOf\|Randy |
| true | inverse rule | 1 | Stan | is child of | Randy | true | Stan | Randy | 1000000210000000.0 | Randy is parent of Stan | — | true | isParentOf | — | — | 2 | — | true | — | true | — | true | — | true | isChildOf | false | true | 2.0 | — | 1 | 1 | 1 | 1 | 21.0 | 0 | 1 | 1 | 1000000210000000.0 | true | Worked out by the inverse rule from “Randy is parent of Stan”. | inverse:Randy\|isParentOf\|Stan>Stan\|isChildOf\|Randy |
| true | inverse rule | 1 | Shelly | is child of | Randy | true | Shelly | Randy | 1000000310000000.0 | Randy is parent of Shelly | — | true | isParentOf | — | — | 3 | — | true | — | true | — | true | — | true | isChildOf | false | true | 3.0 | — | 1 | 1 | 1 | 1 | 31.0 | 0 | 1 | 1 | 1000000310000000.0 | true | Worked out by the inverse rule from “Randy is parent of Shelly”. | inverse:Randy\|isParentOf\|Shelly>Shelly\|isChildOf\|Randy |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Disjoint Check** | Every pair the disjointness rule watches: the same two people linked by two disjoint properties. | — |
| Graph | Tanımlı bir öznitelik. | _The graph._ |
| Rule | Tanımlı bir öznitelik. | _The rule switch._ |
| First | Tanımlı bir öznitelik. | _The first link._ |
| Second | Tanımlı bir öznitelik. | _The disjoint link between the same pair, in the same direction._ |
| Rule Enabled | “rule” alanı üzerinden bağlı kayıt “enabled” ise doğru. | _Order 1. Whether the disjointness rule is on._ |
| First Holds | “first” alanı üzerinden bağlı kayıt “holds” olarak işaretli ise doğru. | _Order 16. Whether the first link holds._ |
| Second Holds | “second” alanı üzerinden bağlı kayıt “holds” olarak işaretli ise doğru. | _Order 16. Whether the second link holds._ |
| Subject Label | “first” alanı üzerinden bağlı kayıttan alınır. | _Order 2. The person recorded with both links._ |
| Object Label | “first” alanı üzerinden bağlı kayıttan alınır. | _Order 2. The other person._ |
| Violation Unit | Öncelik sırasına göre belirlenir: “rule enabled” bayrağı etkin, “first holds” bayrağı etkin ve “second holds” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _Order 17. 1 when both links hold._ |
| Alarm Text | Öncelik sırasına göre belirlenir: “violation unit” alanı 1 değerine eşit ise “Contradiction found. ”, ardından “subject label” alanı, ardından “ is recorded as both parent and spouse of ”, ardından “object label” alanı, ardından “. Check those facts and the selected disjoint rule.”; diğer tüm durumlarda boş metin. | _Order 18. The page's contradiction alert, blank when there is none._ |
| Name | “disjoint check ID” alanı ile aynı değeri taşır. | _Order 1. The check's key._ |

<details open>
<summary>Örnek veri</summary>

| Rule Enabled ƒ | First Holds ƒ | Second Holds ƒ | Subject Label ƒ | Object Label ƒ | Violation Unit ƒ | Alarm Text ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|
| false | — | true | Randy | Sharon | 0 | — | Randy\|isParentOf\|Sharon~isSpouseOf |
| false | true | — | Randy | Stan | 0 | — | Randy\|isParentOf\|Stan~isSpouseOf |
| false | true | — | Randy | Shelly | 0 | — | Randy\|isParentOf\|Shelly~isSpouseOf |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | Tanımlı bir öznitelik. | _The vocabulary's name._ |
| Namespace | Tanımlı bir öznitelik. | _The IRI every term of the vocabulary starts with._ |
| Homepage | Tanımlı bir öznitelik. | _Where the vocabulary is described._ |
| Sort Order | Tanımlı bir öznitelik. | _Position in the list._ |
| Name | “label” alanı ile aynı değeri taşır. | _Order 1. The vocabulary's name._ |

<details open>
<summary>Örnek veri</summary>

| Label | Namespace | Homepage | Sort Order | Name ƒ |
|---|---|---|---|---|
| Jessica Talisman's explainer model | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/ | 1 | Jessica Talisman's explainer model |
| Schema.org | https://schema.org/ | https://schema.org/ | 2 | Schema.org |
| FOAF (Friend of a Friend) | http://xmlns.com/foaf/0.1/ | http://xmlns.com/foaf/spec/ | 3 | FOAF (Friend of a Friend) |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | Tanımlı bir öznitelik. | _The class or individual of this ontology the link is about; blank when it is about a property._ |
| Property | Tanımlı bir öznitelik. | _The property of this ontology the link is about; blank when it is about a thing._ |
| Relation | Tanımlı bir öznitelik. | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | Tanımlı bir öznitelik. | _The outside vocabulary._ |
| Local Name | Tanımlı bir öznitelik. | _The outside term's name within its vocabulary._ |
| Sort Order | Tanımlı bir öznitelik. | _Position in the list._ |
| Namespace | “vocabulary” alanı üzerinden bağlı kayıttan alınır. | _Order 1. The vocabulary's namespace._ |
| Thing Label | “thing” alanı üzerinden bağlı kayıttan alınır. | _Order 1. The thing's name._ |
| Property Label | “property” alanı üzerinden bağlı kayıttan alınır. | _Order 1. The property's wording._ |
| Curie | Hesaplanan değer: “vocabulary” alanı, ardından “:”, ardından “local name” alanı. | _Order 1. The outside term as prefix:name._ |
| Term Label | Öncelik sırasına göre belirlenir: “thing” alanı boş ise “property label” alanı; diğer tüm durumlarda “thing label” alanı. | _Order 2. The name of the thing or property the link is about._ |
| Name | Hesaplanan değer: “term label” alanı, ardından bir boşluk, ardından “relation” alanı, ardından bir boşluk, ardından “curie” alanı. | _Order 3. The link in words._ |

<details open>
<summary>Örnek veri</summary>

| Relation | Local Name | Sort Order | Namespace ƒ | Thing Label ƒ | Property Label ƒ | Curie ƒ | Term Label ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|---|
| is | Person | 1 | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | Person | — | explainer:Person | Person | Person is explainer:Person |
| is | School | 2 | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | School | — | explainer:School | School | School is explainer:School |
| is | Stan | 3 | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | Stan | — | explainer:Stan | Stan | Stan is explainer:Stan |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Competency Question** | Questions an ontologist would ask of this ontology, written from Talisman's explainer (not from the axioms), each with the answer it expects and the rules it is asked with. orchestration/owl_reasoner.py ask answers them by the engine's values, by HermiT and by SHACL's closed world. | — |
| Question | Tanımlı bir öznitelik. | _The question in words._ |
| Subject | Tanımlı bir öznitelik. | _What the question asks about._ |
| Property | Tanımlı bir öznitelik. | _The link or kind asked about (isA for "is a")._ |
| Object | Tanımlı bir öznitelik. | _The thing or class asked about._ |
| Expected | Tanımlı bir öznitelik. | _The answer an ontologist expects: holds, does-not-hold or not-known (open world: nothing says either way)._ |
| Rules on | Tanımlı bir öznitelik. | _The rules the question is asked with, comma separated (Rules ids): it is asked only when every one is on._ |
| Source | Tanımlı bir öznitelik. | _What in Talisman's explainer the question comes from._ |
| Sort Order | Tanımlı bir öznitelik. | _Position in the list._ |

<details open>
<summary>Örnek veri</summary>

| Question | Expected | Rules on | Source | Sort Order |
|---|---|---|---|---|
| Is Stan a child of Randy? | holds | inverse | The inverse rule: a parent link read the other way. | 1 |
| Is Sharon Randy's spouse? | holds | symmetric | The symmetric rule: a marriage holds both ways. | 2 |
| Is Kyle Stan's friend? | holds | symmetric | The symmetric rule: a friendship holds both ways. | 3 |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Scenario** | The page's buttons. Each one is a fact baseline, explicit fact changes and rule settings, applied in that order. | — |
| Graph | Tanımlı bir öznitelik. | _The graph._ |
| Label | Tanımlı bir öznitelik. | _The button's text._ |
| Note | Tanımlı bir öznitelik. | _The note shown under the buttons after this one is pressed; blank clears it._ |
| Sort Order | Tanımlı bir öznitelik. | _Position among the buttons._ |
| Button Group | Tanımlı bir öznitelik. | _'stan' for the two imagined changes, 'facts' for the buttons under the fact list._ |
| Is Primary | Doğru olma koşulu: boş metin. | _Drawn as the filled button._ |
| Fact Baseline | Tanımlı bir öznitelik. | _What happens to every listed fact first: keep, built-in (teaching facts on, others off), built-in-detail, all-off, activate-all (each switched on in list order), or next (the next fact on)._ |
| Layout | Tanımlı bir öznitelik. | _The node layout the graph returns to; blank keeps the current positions._ |
| Clears Selection | Doğru olma koşulu: boş metin. | _Clears the selected node or line._ |
| Clears Form Message | Doğru olma koşulu: boş metin. | _Clears the Add fact form's message._ |
| Everyone Leaves | Doğru olma koşulu: boş metin. | _Every individual leaves the town when this scenario runs (the whole cast, as Leave town did); their facts go with them. Undo brings them back._ |
| Picks Default | Doğru olma koşulu: boş metin. | _For a template (ButtonGroup reset): whether a pick (a relationship, a rule or a defined class) with no ScenarioPicks row is on or off in it. Blank: the template does not touch the picks. A template lists only what differs from its default, so a relationship added later is in the full town and out of the others without anybody editing the others._ |
| Name | “label” alanı ile aynı değeri taşır. | _Order 1. The button's text._ |
| Graph Has Facts to Add | “graph” alanı üzerinden bağlı kayıt “facts to add” sahibi ise doğru. | _Order 7. Whether a listed fact can still be added._ |
| Is Available | Doğru olma koşulu: “fact baseline” alanı “next” değerine eşit değil veya “graph has facts to add” bayrağı etkin. | _Order 8. False only for Add next fact once every listed fact is in effect._ |

<details open>
<summary>Örnek veri</summary>

| Label | Note | Sort Order | Button Group | Is Primary | Fact Baseline | Layout | Clears Selection | Clears Form Message | Everyone Leaves | Picks Default | Name ƒ | Graph Has Facts to Add ƒ | Is Available ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Move Stan to grade 5 | This imagined change updates Stan’s grade to 5. His identifier, Person statement and family links stay the same. His other selected details are unchanged. | 1 | stan | false | keep | — | true | true | false | — | Move Stan to grade 5 | true | true |
| Stan leaves school | This imagined change clears Stan’s current school details. His identifier, Person statement and family links remain. Removing a current fact does not say that its opposite is true; school history needs dates. | 2 | stan | false | keep | — | true | true | false | — | Stan leaves school | true | true |
| Add next fact | — | 3 | facts | true | next | — | false | false | false | — | Add next fact | true | true |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Scenario Fact Change** | Fact changes a button makes after its baseline. A blank object key matches every listed value of the property. | — |
| Scenario | Tanımlı bir öznitelik. | _The button._ |
| Subject | Tanımlı bir öznitelik. | _The subject whose facts change._ |
| Property | Tanımlı bir öznitelik. | _The property whose facts change._ |
| Object Key | Tanımlı bir öznitelik. | _The object thing's key or the literal value; blank for every listed value._ |
| Action | Tanımlı bir öznitelik. | _'on' switches the fact on as the newest value; 'off' switches it off._ |
| Adds to List | Doğru olma koşulu: boş metin. | _Adds the fact to the fact list first when it is not listed._ |
| Sort Order | Tanımlı bir öznitelik. | _Order of the change within the button._ |
| Name | “scenario fact change ID” alanı ile aynı değeri taşır. | _Order 1. The change's key._ |

<details open>
<summary>Örnek veri</summary>

| Object Key | Action | Adds to List | Sort Order | Name ƒ |
|---|---|---|---|---|
| Person | on | true | 1 | stan-grade-five:Stan\|isA\|Person |
| 5 | on | true | 2 | stan-grade-five:Stan\|hasGradeLevel\|5 |
| Person | on | true | 3 | stan-leaves-school:Stan\|isA\|Person |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Scenario Rule Setting** | Rule switches a button sets. | — |
| Scenario | Tanımlı bir öznitelik. | _The button._ |
| Rule | Tanımlı bir öznitelik. | _The rule switch._ |
| Is Enabled | Doğru olma koşulu: boş metin. | _The state the button puts the switch in._ |
| Name | “scenario rule setting ID” alanı ile aynı değeri taşır. | _Order 1. The setting's key._ |

<details open>
<summary>Örnek veri</summary>

| Is Enabled | Name ƒ |
|---|---|
| false | reset-original:inverse |
| false | reset-original:symmetric |
| false | reset-original:chain |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Scenario Pick** | What each template of the town's pop-up has on: a relationship, a rule or a defined class per row, beside the template's PicksDefault. Updating a template as a set is editing its rows here. | — |
| Scenario | Tanımlı bir öznitelik. | _The template (a Scenarios row of ButtonGroup reset)._ |
| Pick Kind | Tanımlı bir öznitelik. | _relationship (Pick is a Properties key), rule (a Rules key) or defined (a switch field of the Graphs row: BigSchoolIsOn...)._ |
| Pick | Tanımlı bir öznitelik. | _The key of the pick, by its kind._ |
| Is on | Doğru olma koşulu: boş metin. | _Whether the template has the pick on. A pick with no row here follows the template's PicksDefault._ |
| Name | “scenario pick ID” alanı ile aynı değeri taşır. | _Order 1. The row's key._ |

<details open>
<summary>Örnek veri</summary>

| Pick Kind | Pick | Is on | Name ƒ |
|---|---|---|---|
| relationship | isParentOf | true | basic-town:isParentOf |
| relationship | isChildOf | true | basic-town:isChildOf |
| relationship | isSpouseOf | true | basic-town:isSpouseOf |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Scenario Departure** | An individual who leaves the town when a scenario runs. | — |
| Scenario | Tanımlı bir öznitelik. | _The scenario._ |
| Thing | Tanımlı bir öznitelik. | _The individual who leaves the town when the scenario runs (a name, not a link: the row stays when they have gone)._ |
| Name | “scenario departure ID” alanı ile aynı değeri taşır. | _Order 1. The row's key._ |

<details open>
<summary>Örnek veri</summary>

| Thing | Name ƒ |
|---|---|
| NorthParkHigh | basic-town:NorthParkHigh |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Node Layout** | Node positions in the graph's 380 by 480 drawing, one set per layout. | — |
| Layout | Tanımlı bir öznitelik. | _The layout: 'default' or 'stan-details'._ |
| Node Key | Tanımlı bir öznitelik. | _The node: a thing's key, or literal\|value\|datatype._ |
| X | Tanımlı bir öznitelik. | _Horizontal position._ |
| Y | Tanımlı bir öznitelik. | _Vertical position._ |
| Name | “node layout ID” alanı ile aynı değeri taşır. | _Order 1. The position's key._ |

<details open>
<summary>Örnek veri</summary>

| Layout | Node Key | X | Y | Name ƒ |
|---|---|---|---|---|
| default | Marvin | 70 | 45 | default:Marvin |
| default | Randy | 195 | 125 | default:Randy |
| default | Sharon | 318 | 55 | default:Sharon |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Layout Slot** | Places for nodes no layout positions, used in turn. | — |
| Sort Order | Tanımlı bir öznitelik. | _Order in which slots are used._ |
| X | Tanımlı bir öznitelik. | _Horizontal position._ |
| Y | Tanımlı bir öznitelik. | _Vertical position._ |
| Name | “layout slot ID” alanı ile aynı değeri taşır. | _Order 1. The slot's key._ |

<details open>
<summary>Örnek veri</summary>

| Sort Order | X | Y | Name ƒ |
|---|---|---|---|
| 1 | 330 | 135 | slot-1 |
| 2 | 45 | 120 | slot-2 |
| 3 | 330 | 400 | slot-3 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Page Text** | The page's wording, one row per string. {name}-style placeholders are filled by the page. | — |
| Text | Tanımlı bir öznitelik. | _The string._ |
| Name | “page text ID” alanı ile aynı değeri taşır. | _Order 1. The string's key._ |

<details open>
<summary>Örnek veri</summary>

| Text | Name ƒ |
|---|---|
| South Park Ontology Explainer, on one rulebook | page-title |
| A rulebook rebuild of the explainer by | byline-prefix |
| Jessica Talisman | byline-author |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Engine** | The execution engines the page can be computed by. Each is a build output of this rulebook. | — |
| Label | Tanımlı bir öznitelik. | _The engine's name in the switcher._ |
| Substrate | Tanımlı bir öznitelik. | _The conformance harness's name for this substrate._ |
| Is Default | Doğru olma koşulu: boş metin. | _The engine a first visit starts on, on every tab; the header then computes every page with the engine picked there._ |
| Description | Tanımlı bir öznitelik. | _What computes the page on this engine._ |
| Sort Order | Tanımlı bir öznitelik. | _Position in the switcher._ |
| Name | “label” alanı ile aynı değeri taşır. | _Order 1. The engine's name._ |

<details open>
<summary>Örnek veri</summary>

| Label | Substrate | Is Default | Description | Sort Order | Name ƒ |
|---|---|---|---|---|---|
| Postgres views | effortless-postgres | false | Every value is a column of a generated view; the database computes it when the page reads it. | 1 | Postgres views |
| TypeScript | effortless-typescript | true | The generated TypeScript computes every field from the same rows, with no database. | 2 | TypeScript |
| OWL and SHACL rules | effortless-owl | false | The generated ontology and SHACL rules, run over the same rows by a SPARQL engine. | 3 | OWL and SHACL rules |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Rulebook Tool** | What each rulebook tool adds, for each form of the rulebook. The explainer page and the ontology form's editor list the ontology form's tools; the concept form's editor lists the concept form's. The two forms are the same facts, so they list the same tools. | — |
| Label | Tanımlı bir öznitelik. | _The tool's name._ |
| Adds | Tanımlı bir öznitelik. | _What it adds, for this form of the rulebook._ |
| Href | Tanımlı bir öznitelik. | _Where its link goes; 'editor' means this form's running rulebook editor._ |
| Link Text | Tanımlı bir öznitelik. | _The link's text._ |
| Sort Order | Tanımlı bir öznitelik. | _Position in the panel._ |
| Form | Tanımlı bir öznitelik. | _Which form of the rulebook the tool is about: ontology (things, properties, statements) or concept (tables)._ |
| Name | “label” alanı ile aynı değeri taşır. | _Order 1. The tool's name._ |

<details open>
<summary>Örnek veri</summary>

| Label | Adds | Href | Link Text | Sort Order | Form | Name ƒ |
|---|---|---|---|---|---|---|
| Interchangeable engines | The same page, computed by Postgres views, generated TypeScript or the generated OWL and SHACL rules. Switch with the control above; nothing else changes. | — | — | 1 | ontology | Interchangeable engines |
| Conformance | Every engine's answers for the current facts, compared value by value with the conformance harness's own rule for when two values are equal. | — | — | 2 | ontology | Conformance |
| Explainer | Hover a dotted value for its rule in plain words and its witness: the values it came from, down to the stated facts. | /rulebook-explainer-dag/pages/index.html | Open the explainer | 3 | ontology | Explainer |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Stop** | The line of stops, where the app opens: the forms one rulebook is shown in, in walking order. Every stop is the same page: its own editor on the left, the town's graph on the right. | — |
| Number | Tanımlı bir öznitelik. | _The stop's place in the line, from 1. The line returns to its first stop after its last._ |
| Label | Tanımlı bir öznitelik. | _The stop's name._ |
| Chip Label | Tanımlı bir öznitelik. | _The stop's name in the line of stops in the header, where there is little room._ |
| Shows | Tanımlı bir öznitelik. | _What a reader sees at this stop: the form the rulebook is shown in._ |
| Adds | Tanımlı bir öznitelik. | _What a reader can add at this stop._ |
| Editor Path | Tanımlı bir öznitelik. | _The page of this app the stop shows on its left side: the stop's own editor. The town's graph is on the right of every stop._ |
| Form | Tanımlı bir öznitelik. | _Which form of the rulebook the stop acts on (ontology, concept or sdlaf): the header's engines, tools and files are that form's._ |
| File Kind | Tanımlı bir öznitelik. | _The kind of file the stop sends out and takes back (owl, linkml or excel); blank for a stop that is edited in place or only read._ |
| Opens Alone | Tanımlı bir öznitelik. | _Which side of the stop opens with the whole page, until a reader shares it out in this browser (left or right; blank for both sides). The Graph stop opens on its own left side, her page, because the town's graph on the right is a graph of the same town._ |
| Name | “label” alanı ile aynı değeri taşır. | _Order 1. The stop's name._ |

<details open>
<summary>Örnek veri</summary>

| Number | Label | Chip Label | Shows | Adds | Editor Path | Form | File Kind | Opens Alone | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|
| 1 | South Park | South Park | A page made for this town, on the same model: South Park Street, where who lives where and who goes to school, on foot or by bus, is worked out in the page from the town's facts. | A person, a marriage, a parent or a school place, on the graph beside it: the street rearranges itself. | /sdlaf-model/street/ | sdlaf | — | — | South Park |
| 2 | Graph | Graph | Talisman's explainer: the cast, the links between them and what follows. | A fact, by the form or by dragging one person onto another; a rule, by its switch. | /v1/index.html?frame=editor | ontology | — | left | Graph |
| 3 | OWL and SHACL | OWL and SHACL | The Turtle an ontologist opens, edited on the page, and the SHACL checks beside it, which are only read. | An axiom or a fact, typed into the text, or into the file in a tool such as Protégé. | /v2/stop-owl.html?frame=editor | ontology | owl | — | OWL and SHACL |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Rulebook Version** | The versions of the rulebook after version 1, one row per version. Version 1 is this rulebook file, what the platform builds; every later version is a Save in the app, kept here, in the app's own database, and never in this file. A database the build loads again from this file has none (Dev's versions go with it); a published stage's database keeps its own. The app reads them from the view and writes the base table, and keeps the table out of the town: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. Make v1 writes a version into the rulebook file as the new version 1. | — |
| Number | Tanımlı bir öznitelik. | _The version's number, 2 or more (version 1 is the rulebook file). A Save whose rows say what a kept version says is that version again and adds no row._ |
| Version Name | Tanımlı bir öznitelik. | _The name the version was saved under; blank when it was given none._ |
| Hash | Tanımlı bir öznitelik. | _SHA-256 of what the version says: every table's fields and stored rows, without the __meta__ rows that only name the version (rulebook-version, version-name). Two versions that say the same have the same hash._ |
| Saved At | Tanımlı bir öznitelik. | _When the version was saved._ |
| Base Number | Tanımlı bir öznitelik. | _The version the rows were changed from when this one was saved._ |
| Engine | Tanımlı bir öznitelik. | _The engine the town was computed by when this version was saved (an Engines row): the engine it runs on when it is opened again, unless another is picked. Blank on a version saved before this was kept: it then runs on the default engine._ |
| Town | Tanımlı bir öznitelik. | _The town this is a version of (a Towns row), when the site keeps towns for the people who sign in: Number then counts within that town. Blank: a version of the site's own one town._ |
| Is Template | Doğru olma koşulu: boş metin. | _Whether this version is offered to everybody as a template to start a new town from. Only an admin marks one._ |
| Set Aside At | Tanımlı bir öznitelik. | _Blank while the row is a version. Set when Make v1 made a version the new version 1: the versions kept until then are set aside, not deleted, and the Versions page no longer lists them._ |
| Rows JSON | Tanımlı bir öznitelik. | _The version's stored rows as JSON text: each table's name and its rows, stored fields only._ |
| Name | Hesaplanan değer: “v”, ardından “number” alanı. | _Order 1. The version as the Versions page names it._ |

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Rulebook Edit** | The edits made to the rows since they were last a saved version, one row per changed row, so that Undo and Redo can take them back and forward change by change. The rows themselves are in the running app (they are the unsaved changes); this is their record, kept in the app's own database beside the versions, and never in this file. A Save, a Discard, a Switch, a file taken in and a database loaded again start the record over. The app reads and writes it with plain SQL and keeps the table out of the town: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. | — |
| Baseline | Tanımlı bir öznitelik. | _The state of the rows this edit was made on (an id the app makes each time the rows become a saved version, are discarded or are loaded again). An edit of another baseline is of no use: its rows are gone._ |
| Change Number | Tanımlı bir öznitelik. | _The number of the change this row is part of. One change by the reader (a row removed, a triple stated, a file taken in) may touch many rows, and Undo and Redo take it back or forward as one._ |
| Step in Change | Tanımlı bir öznitelik. | _The order of this row inside its change._ |
| Table Name | Tanımlı bir öznitelik. | _The table whose row was changed._ |
| Row Key | Tanımlı bir öznitelik. | _The key of the row that was changed._ |
| Before JSON | Tanımlı bir öznitelik. | _The row as it was, as JSON text; blank when the change added it._ |
| After JSON | Tanımlı bir öznitelik. | _The row as it became, as JSON text; blank when the change removed it._ |
| Row Index | Tanımlı bir öznitelik. | _Where the row stands among its table's rows, so that a row taken away comes back in its place._ |
| Is Undone | Doğru olma koşulu: boş metin. | _True while the change is taken back (it is what Redo does again). A new change drops the ones that are taken back._ |
| Edited At | Tanımlı bir öznitelik. | _When the change was made._ |
| Name | Hesaplanan değer: “table name” alanı, ardından bir boşluk, ardından “row key” alanı. | _Order 1. The row as the list of edits names it._ |

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Table** | One row per table in this rulebook, mirrored from its structure by the Sync step. Security permissions and delivery features point at these rows rather than at bare table names. | — |
| Table Name | Tanımlı bir öznitelik. | _The rulebook table name again, kept as a plain column so it can be displayed and filtered like any other field._ |
| Description | Tanımlı bir öznitelik. | _What this table holds. Copied from the rulebook on first sync and never overwritten afterwards, so edits made here stick._ |
| Is Meta Table | Doğru olma koşulu: boş metin. | _True when this table exists to serve the editor or a module (an ERB table, a settings bag) rather than the domain. Set by sync._ |
| Is Tenant Scoped | Doğru olma koşulu: boş metin. | _True when rows of this table belong to one tenant and must be filtered by tenant for every non-exempt role._ |
| Tenant Parent Table | Tanımlı bir öznitelik. | _For a tenant-scoped table with no tenant column of its own: the parent table the tenant is reached through._ |
| Tenant Parent Field | Tanımlı bir öznitelik. | _The field on this table that points at TenantParentTable, when tenancy is inherited from a parent._ |
| Sort Order | Tanımlı bir öznitelik. | _Display order in lists and reports._ |

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Field** | One row per field of every table in this rulebook, mirrored by the Sync step. Field-level permissions point at these rows. | — |
| ERB Table | Tanımlı bir öznitelik. | _The table this field belongs to._ |
| Field Name | Tanımlı bir öznitelik. | _The field name as it appears in the rulebook schema._ |
| Field Type | Tanımlı bir öznitelik. | _How the value is produced: raw, calculated, lookup, relationship or aggregation. Only raw and relationship fields are real columns on the base table._ |
| Datatype | Tanımlı bir öznitelik. | _The rulebook datatype: string, integer, number, boolean, datetime._ |
| Is Primary Key | Doğru olma koşulu: boş metin. | _True for the field that identifies a row of its table._ |
| Description | Tanımlı bir öznitelik. | _What this field means. Copied from the rulebook on first sync and never overwritten afterwards._ |

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Role** | A named role that users hold. Its default CRUD and default row filter apply to every table unless an ERBRoleTablePermissions row overrides them. Each role becomes a database role and gets its own schema of permitted views. | — |
| Title | Tanımlı bir öznitelik. | _Human-readable name shown in the editor._ |
| Description | Tanımlı bir öznitelik. | _What this role is for and who typically holds it._ |
| Default CRUD | Tanımlı bir öznitelik. | _Default permissions as any subset of the letters C, R, U and D, for example R or CRUD. Applies to every table with no override._ |
| Default Row Filter | Tanımlı bir öznitelik. | _Default row restriction as a predicate, for example customer_email = {{email}}. Empty means every row. Overridden per table by ERBRoleTablePermissions.RowFilter._ |
| Is Admin Equivalent | Doğru olma koşulu: boş metin. | _True for a role that bypasses every restriction and sees every table and row._ |
| Is Tenant Exempt | Doğru olma koşulu: boş metin. | _True for a role allowed to see across tenants; tenant-scoped tables then need no row filter for it._ |
| Sort Order | Tanımlı bir öznitelik. | _Display order._ |

<details open>
<summary>Örnek veri</summary>

| Title | Description | Default CRUD | Default Row Filter | Is Admin Equivalent | Is Tenant Exempt | Sort Order |
|---|---|---|---|---|---|---|
| Administrator | Sees and changes everything. The project owner holds it. | CRUD | — | true | true | 1 |
| Reader | A visitor who explores the ontology, adds facts and switches rules to see what follows. | CRUD | — | false | false | 2 |
| Ontology editor | The person who keeps the cast, facts and rules up to date. | CRUD | — | false | false | 3 |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB User** | The people and service accounts that sign in to the application, each holding one role. Identity helpers can resolve a signed-in user to a row here by email or external id. | — |
| Email Address | Tanımlı bir öznitelik. | _The email address the user signs in with. Unique._ |
| Display Name | Tanımlı bir öznitelik. | _Name shown in the application._ |
| ERB Role | Tanımlı bir öznitelik. | _The role this user holds._ |
| External User ID | Tanımlı bir öznitelik. | _The subject (sub) claim of the identity provider token, when the application resolves users by id rather than email._ |
| Is Active | Doğru olma koşulu: boş metin. | _False disables the account without deleting its history._ |

<details open>
<summary>Örnek veri</summary>

| Email Address | Display Name | External User ID | Is Active |
|---|---|---|---|
| ej@effortlessapi.com | Ej effortless | — | true |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Role Table Permission** | A per-table override of one role default CRUD and row filter. A table with no row here inherits the role defaults. | — |
| ERB Role | Tanımlı bir öznitelik. | _The role this override belongs to._ |
| ERB Table | Tanımlı bir öznitelik. | _The table being overridden._ |
| CRUD | Tanımlı bir öznitelik. | _Permissions for this table as a subset of C, R, U and D. Empty means no access._ |
| Row Filter | Tanımlı bir öznitelik. | _Row restriction for this table as a predicate; may use {{variable}} placeholders. Empty falls back to the role default filter._ |

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Role Field Permission** | A per-field override for one role, used to hide or protect individual columns such as cost, margin or personal data that the table-level grant would otherwise expose. | — |
| ERB Role | Tanımlı bir öznitelik. | _The role this override belongs to._ |
| ERB Field | Tanımlı bir öznitelik. | _The field being overridden._ |
| CRUD | Tanımlı bir öznitelik. | _Permissions for this field as a subset of C, R, U and D. Omitting R removes the column from the role view; omitting U removes it from the role update grant._ |

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Context Variable** | The identity facts a row filter may refer to as {{name}}. Each becomes a generated helper function app.name() that reads the current transaction token or resolves from other helpers. Seeded with user_id, email and role. | — |
| Datatype | Tanımlı bir öznitelik. | _The value type: string, integer, number or boolean. Drives the cast applied in generated SQL._ |
| Source | Tanımlı bir öznitelik. | _jwt-claim to read a claim from the transaction token, or resolver to compute the value with ResolverSql._ |
| Claim Path | Tanımlı bir öznitelik. | _For jwt-claim: the claim to read, for example email or app_metadata.tenant._ |
| Resolver SQL | Tanımlı bir öznitelik. | _For resolver: a SQL expression returning one value; may call other helpers such as app.email()._ |
| Description | Tanımlı bir öznitelik. | _What this variable represents and where its value ultimately comes from._ |

<details open>
<summary>Örnek veri</summary>

| Datatype | Source | Claim Path | Resolver SQL | Description |
|---|---|---|---|---|
| string | jwt-claim | sub | — | The identity provider subject of the signed-in user. |
| string | jwt-claim | email | — | The email address of the signed-in user. |
| string | resolver | — | select erb_role from public.vw_erb_users where lower(email_address) = lower(app.email()) limit 1 | The role of the signed-in user, looked up in ERBUsers by email. |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Package** | The commercial packages work is sold in. Every epic and feature routes to one package. | — |
| Title | Tanımlı bir öznitelik. | _Package name shown in the report._ |
| Description | Tanımlı bir öznitelik. | _One or two sentences on what the package gives, shown under its title on the proposal._ |
| Primary Phase | Tanımlı bir öznitelik. | _The build phase this package is mainly delivered in._ |
| Sort Order | Tanımlı bir öznitelik. | _Display order._ |

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Epic** | The large themes user stories are grouped under. Each epic belongs to one package. | — |
| Title | Tanımlı bir öznitelik. | _Epic name shown in the report._ |
| Description | Tanımlı bir öznitelik. | _One line on what the epic covers, shown under its title on the proposal._ |
| Price Adjustment | Tanımlı bir öznitelik. | _The amount the epic itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. An epic priced as a whole carries its price here and its stories 0. Blank is none._ |
| Single Package | Doğru olma koşulu: boş metin. | _True sells the epic as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. The stories keep their prices as internal bookkeeping; the epic price is their sum plus its PriceAdjustment._ |
| Image URL | Tanımlı bir öznitelik. | _A picture shown with the epic on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Package | Tanımlı bir öznitelik. | _The package this epic is sold as part of._ |
| Sort Order | Tanımlı bir öznitelik. | _Display order within the package._ |

<details open>
<summary>Örnek veri</summary>

| Title | Description | Price Adjustment | Single Package | Image URL | Sort Order |
|---|---|---|---|---|---|
| Her explainer page | Tab one: the page as it was introduced. Readers see the town as a graph, state a fact, switch rules and are told why a conclusion holds. | — | — | — | 1 |
| The ontology as structured data | Tab two: the same facts, rules and properties as statements and grids an editor can change, instead of text. | — | — | — | 2 |
| The concept view | Tab three: the same ontology shaped conceptually, as tables of people, places and classes with a column for each property. | — | — | — | 3 |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Feature** | A concrete capability within an epic. Stories point at a feature, and the feature routes them to a package. | — |
| Title | Tanımlı bir öznitelik. | _Feature name._ |
| ERB Epic | Tanımlı bir öznitelik. | _The epic this feature belongs to._ |
| ERB Package | Tanımlı bir öznitelik. | _The package this feature is delivered in; blank inherits the epic package._ |
| Sort Order | Tanımlı bir öznitelik. | _Display order within the epic._ |

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Effort Class** | Complexity bands a story is placed in. The weight multiplies acceptance criteria into units of work, so it moves the price. The most demanding band must be named G3. | — |
| Title | Tanımlı bir öznitelik. | _Band name such as Routine or Demanding._ |
| Complexity Weight | Tanımlı bir öznitelik. | _Multiplier applied per acceptance criterion. Must be non-zero for any band a story uses._ |
| Sort Order | Tanımlı bir öznitelik. | _Display order from easiest to hardest._ |

<details open>
<summary>Örnek veri</summary>

| Title | Complexity Weight | Sort Order |
|---|---|---|
| Routine | 1 | 1 |
| Involved | 1.6 | 2 |
| Demanding | 2.5 | 3 |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Delivery Discipline** | How every quoted price divides across kinds of work. The client-visible shares must sum to 100. | — |
| Title | Tanımlı bir öznitelik. | _Discipline name._ |
| Share Percent | Tanımlı bir öznitelik. | _Percentage of every price attributed to this discipline._ |
| Description | Tanımlı bir öznitelik. | _What this discipline covers._ |
| Client Visible | Doğru olma koşulu: boş metin. | _False hides the discipline from the client-facing report and from the sum-to-100 check._ |
| Sort Order | Tanımlı bir öznitelik. | _Display order._ |

<details open>
<summary>Örnek veri</summary>

| Title | Share Percent | Description | Client Visible | Sort Order |
|---|---|---|---|---|
| Build | 70 | Modelling and generation. | true | 1 |
| Assurance | 30 | Testing and acceptance. | true | 2 |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Build Phase** | The phases work is scheduled and priced in. Exactly one phase is the current bid. | — |
| Phase Number | Tanımlı bir öznitelik. | _Ordinal of this phase in the plan._ |
| Title | Tanımlı bir öznitelik. | _Phase name shown in the report._ |
| Description | Tanımlı bir öznitelik. | _One or two sentences on what the phase delivers, shown under its title on the proposal._ |
| Price Adjustment | Tanımlı bir öznitelik. | _The amount the phase itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. A phase priced as a whole carries its price here and its stories 0. Blank is none. Not QuotedPrice, which only suggests story prices._ |
| Single Package | Doğru olma koşulu: boş metin. | _True sells the phase as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. Its stories and epics keep their prices as internal bookkeeping._ |
| Image URL | Tanımlı bir öznitelik. | _A picture shown with the phase on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| Quoted Price | Tanımlı bir öznitelik. | _The price quoted for this phase, in the currency of the proposal._ |
| Duration Months | Tanımlı bir öznitelik. | _Planned duration in months._ |
| Phase Kind | Tanımlı bir öznitelik. | _fixed-price, time-and-materials or priced-option. Drives the commercial grouping._ |
| Is Current Bid | Doğru olma koşulu: boş metin. | _True for the single phase this document is asking for._ |

<details open>
<summary>Örnek veri</summary>

| Phase Number | Title | Description | Price Adjustment | Single Package | Image URL | Quoted Price | Duration Months | Phase Kind | Is Current Bid |
|---|---|---|---|---|---|---|---|---|---|
| 1 | The first release | The South Park ontology as one town you can look at and change from four sides. It starts on the original explainer page, then the same facts become editable statements, concept tables and one cohesive model, and the same town goes out to Excel and back and is edited in the rulebook editor. A change made anywhere shows up on every other tab, and the home tab always keeps the original layout. | — | — | — | — | — | fixed-price | true |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB User Story** | The atom of scope: one selectable piece of work, placed in a phase, an epic, a feature and an effort class. | — |
| Req ID | Tanımlı bir öznitelik. | _The requirement identifier shown to the client, for example ACC-01._ |
| Story Text | Tanımlı bir öznitelik. | _The story in the form: as a role I can do something so that outcome._ |
| Short Title | Tanımlı bir öznitelik. | _What the person gets, in a few words, the line the proposal leads with (for example "My wallet"). Blank shows the story text._ |
| Description | Tanımlı bir öznitelik. | _What the story gives, as the proposal tells it: a sentence or a short paragraph in plain words (Markdown). The story text stays the formal statement._ |
| Image URL | Tanımlı bir öznitelik. | _A picture shown with the story on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Build Phase | Tanımlı bir öznitelik. | _The phase this story is delivered in._ |
| ERB Epic | Tanımlı bir öznitelik. | _The epic this story sits under. Read directly, not inferred through the feature._ |
| ERB Feature | Tanımlı bir öznitelik. | _The feature this story implements._ |
| ERB Effort Class | Tanımlı bir öznitelik. | _The complexity band, chosen by what the work is._ |
| Depends on Story | Tanımlı bir öznitelik. | _A story that must exist before this one. Drives the scope cascade; must be acyclic._ |
| Needs New Rulebook Modelling | Doğru olma koşulu: boş metin. | _True when delivering this story requires new core modelling in the rulebook._ |
| Spike Coverage Percent | Tanımlı bir öznitelik. | _How much of this story was prototyped before the bid, as a percentage._ |
| Rulebook Gap Note | Tanımlı bir öznitelik. | _The note shown when the story needs new modelling._ |
| Roadblock | Tanımlı bir öznitelik. | _When set, the story is waiting on someone outside the build._ |
| Is in Scope | Doğru olma koşulu: boş metin. | _False when the customer left this story out of the scope they picked (the feature menu, the report scope selector). Blank counts as in scope. Deselecting a story must deselect everything that depends on it._ |
| ERB Role | Tanımlı bir öznitelik. | _The ERBRoles id of the persona this story serves. The proposal menu groups stories Role, then Epic. A plain id rather than a relationship, so Delivery works with Security off._ |
| Price | Tanımlı bir öznitelik. | _The final price of this story, in the currency of the proposal. A stored number, never derived: an estimate may suggest it, and once it is written here it is the price._ |
| Priority | Tanımlı bir öznitelik. | _Order of importance, 1 first. The proposal menu lists stories in this order within an epic._ |
| Is Offered | Doğru olma koşulu: boş metin. | _False keeps the story off the proposal menu. Blank counts as offered._ |
| Is Included by Default | Doğru olma koşulu: boş metin. | _True ticks the story when a prospect first opens the proposal (its prerequisites come with it)._ |
| Is Required | Doğru olma koşulu: boş metin. | _True makes the story part of the base every pick must include: the prospect cannot untick it, and its prerequisites are required with it. Blank counts as optional._ |

<details open>
<summary>Örnek veri</summary>

| Req ID | Story Text | Short Title | Description | Image URL | Needs New Rulebook Modelling | Spike Coverage Percent | Rulebook Gap Note | Roadblock | Is in Scope | ERB Role | Price | Priority | Is Offered | Is Included by Default | Is Required |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| US-001 | As a Reader, I can see the people, places and classes as a graph with their links, so that I understand who is related to whom. | See the town as a graph | The first thing a reader sees: every person and place with a portrait, and the stated facts drawn as links between them. | — | — | — | — | — | false | customer | 200 | 1 | true | true | true |
| US-002 | As a Reader, I can state a new fact, so that I see what follows from it. | Add a fact and watch it ripple | A small form to say something new about the cast; the graph updates and anything newly concluded is marked as concluded. | — | — | — | — | — | false | customer | 200 | 2 | true | true | false |
| US-003 | As a Reader, I can switch each rule on or off, so that I see what each rule contributes. | Switch the rules on and off | One switch per rule. Turning one off removes what only it concluded; turning it on brings it back. | — | — | — | — | — | false | customer | 200 | 3 | true | true | true |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Acceptance Criterion** | What is being committed to for a story, one testable statement per row. The unit of pricing and the acceptance ledger. | — |
| ERB User Story | Tanımlı bir öznitelik. | _The story this criterion belongs to._ |
| Criterion | Tanımlı bir öznitelik. | _The testable statement._ |
| Sort Order | Tanımlı bir öznitelik. | _The order criteria are read in._ |
| Depends on Criterion | Tanımlı bir öznitelik. | _A criterion that must pass before this one is meaningful._ |
| Is Accepted | Doğru olma koşulu: boş metin. | _True once the client has accepted this criterion as met._ |
| Accepted At | Tanımlı bir öznitelik. | _When IsAccepted was last set true. Cleared when the acceptance is withdrawn._ |
| Accepted by | Tanımlı bir öznitelik. | _Who accepted it: an email address or a name. Blank when the editor does not know._ |

<details open>
<summary>Örnek veri</summary>

| Criterion | Sort Order | Is Accepted | Accepted At | Accepted by |
|---|---|---|---|---|
| Every person and place in the cast appears as a node with a portrait or a label. | 1 | false | — | — |
| Each stated fact is drawn as a labelled link between its two nodes. | 2 | false | — | — |
| The graph fits and is readable on a phone screen 360px wide. | 3 | false | — | — |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Proposal Section** | Your own prose for the proposal, keyed by section. A meta table that drives the document only. | — |
| Section Key | Tanımlı bir öznitelik. | _Which section this targets, for example what-this-is or cost-curve._ |
| Title | Tanımlı bir öznitelik. | _Heading override; blank keeps the shipped heading._ |
| Body | Tanımlı bir öznitelik. | _The prose. Supports **bold**, *italic* and {placeholder} facts._ |
| Mode | Tanımlı bir öznitelik. | _replace, append or prepend; default append._ |
| Sort Order | Tanımlı bir öznitelik. | _Order within a section key._ |
| Client Visible | Doğru olma koşulu: boş metin. | _False hides this row from the client-facing document._ |

<details open>
<summary>Örnek veri</summary>

| Section Key | Title | Body | Mode | Sort Order | Client Visible |
|---|---|---|---|---|---|
| masthead | The South Park Ontology Explainer | — | — | 1 | true |
| thesis | One town, four tabs, one set of facts | Start on the original explainer page, then edit the same ontology as statements, as concepts and as one cohesive model, through Excel or in the rulebook editor, and watch every change show up everywhere else. You pick from {{stories}} stories; your pick comes to {{total}}. | — | 2 | true |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Status Snapshot** | The delivery status at one moment, appended whenever acceptance or scope changes, so progress over time is a list of rows (a burn-up), not git archaeology. Counts cover the in-scope stories only. | — |
| Taken At | Tanımlı bir öznitelik. | _When this status was recorded._ |
| ERB Build Phase | Tanımlı bir öznitelik. | _The phase that was the current bid when the snapshot was taken._ |
| Stories in Scope | Tanımlı bir öznitelik. | _How many stories were in scope._ |
| Criteria Total | Tanımlı bir öznitelik. | _Acceptance criteria across the in-scope stories._ |
| Criteria Accepted | Tanımlı bir öznitelik. | _Of those, how many were accepted._ |
| Units Total | Tanımlı bir öznitelik. | _Units of work in scope: criteria times their story effort weight._ |
| Units Accepted | Tanımlı bir öznitelik. | _Units of work accepted._ |
| Accepted Percent | Tanımlı bir öznitelik. | _UnitsAccepted as a percentage of UnitsTotal, 0 to 100._ |
| Note | Tanımlı bir öznitelik. | _What changed, for example criterion acc-01-a accepted._ |

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Story Dependency** | One row per prerequisite: the story cannot be delivered without the one it depends on. A story may need several. Together with ERBUserStories.DependsOnStory these edges must stay acyclic; picking a story brings every prerequisite, dropping one takes every dependent. | — |
| ERB User Story | Tanımlı bir öznitelik. | _The story that has the prerequisite._ |
| Depends on Story | Tanımlı bir öznitelik. | _The story it needs first._ |
| Note | Tanımlı bir öznitelik. | _Why the dependency exists, when it is not obvious._ |

<details open>
<summary>Örnek veri</summary>

| Note |
|---|
| The concept tables are one of the forms that must show a change. |
| The model is one of the forms that must show a change. |
| The concepts it returns are the concept tables. |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Proposal Line** | Proposal lines beyond the stories: a deliverable we build, a service, a licence, maintenance, or a third party cost passed through at cost. Every amount is a stored number. The build total of a pick is its stories plus its one-time build lines; a percent line is a percent of that build total, worked out at pick time. | — |
| Title | Tanımlı bir öznitelik. | _The line as the customer reads it._ |
| Description | Tanımlı bir öznitelik. | _What it covers._ |
| Kind | Tanımlı bir öznitelik. | _build (a deliverable we build: counts toward the build total), service (time-based work such as lab or field-trial support), license, maintenance, pass-through (a third party cost charged at cost: never discounted, shown apart from our price) or other._ |
| Basis | Tanımlı bir öznitelik. | _fixed (Amount), percent (Percent of the picked build total: stories plus one-time build lines) or hourly (Hours times HourlyRate)._ |
| Amount | Tanımlı bir öznitelik. | _The amount of a fixed line._ |
| Percent | Tanımlı bir öznitelik. | _The percent of a percent line, 0 to 100._ |
| Hours | Tanımlı bir öznitelik. | _The hours of an hourly line._ |
| Hourly Rate | Tanımlı bir öznitelik. | _The rate of an hourly line._ |
| Recurrence | Tanımlı bir öznitelik. | _one-time, monthly or yearly._ |
| Yearly Amount | Tanımlı bir öznitelik. | _For a monthly line: what it costs paid a year at a time (500 for a 50 a month line). Set, the customer chooses to pay monthly or yearly; blank, monthly only._ |
| Is Optional | Doğru olma koşulu: boş metin. | _True lets the customer leave the line out._ |
| Is Included by Default | Doğru olma koşulu: boş metin. | _For an optional line: true ticks it when the proposal first opens._ |
| Is Estimate | Doğru olma koşulu: boş metin. | _True when Amount is our estimate of a price someone else sets (a licence, lab fees): shown as an estimate until their quote replaces it._ |
| Line Group | Tanımlı bir öznitelik. | _The heading the line is listed under on the menu, such as Getting to the field or Third-party costs. Blank lists it under its kind._ |
| Sort Order | Tanımlı bir öznitelik. | _Display order._ |

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Discount Tier** | Volume discount tiers. When the discountable total of a pick (every one-time line and story that is not pass-through) reaches MinimumAmount, Percent comes off it; the highest tier reached applies. Recurring and pass-through amounts are never discounted. | — |
| Title | Tanımlı bir öznitelik. | _The tier as the customer reads it._ |
| Minimum Amount | Tanımlı bir öznitelik. | _The discountable total at which the tier starts._ |
| Percent | Tanımlı bir öznitelik. | _The discount, 0 to 100._ |
| Sort Order | Tanımlı bir öznitelik. | _Display order._ |

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **App User** | The people who may sign in. There is no sign-up: a proven email address only gets someone in when it is a row here and IsActive. Roles come from this table, never from a token. Added by the effortless-magic-links seed because the project had no table of people of its own. | — |
| Email Address | Tanımlı bir öznitelik. | _The address the person signs in with. Matched case-blind against the email they prove._ |
| Display Name | Tanımlı bir öznitelik. | _How the app shows this person._ |
| App Role | Tanımlı bir öznitelik. | _What the person may do: a row of AppRoles (admin, member, ...)._ |
| Is Active | Doğru olma koşulu: boş metin. | _False keeps the row but lets the person in no more, open sessions included._ |
| Name | “display name” alanı ile aynı değeri taşır. | _Order 1. Display label for this person._ |

<details open>
<summary>Örnek veri</summary>

| Email Address | Display Name | Is Active | Name ƒ |
|---|---|---|---|
| admin@southpark.test | Town Admin | true | Town Admin |
| stan@southpark.test | Stan | true | Stan |
| ej@effortlessapi.com | EJ | true | EJ |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **App Role** | What a signed-in person may be. A person's AppRole points here; policies ask app.has_role('<AppRoleId>'). Added by the effortless-magic-links seed because the project had no roles of its own. | — |
| Title | Tanımlı bir öznitelik. | _How the app shows the role._ |
| Description | Tanımlı bir öznitelik. | _What someone holding it does._ |
| Name | “title” alanı ile aynı değeri taşır. | _Order 1. Display label for this role._ |

<details open>
<summary>Örnek veri</summary>

| Title | Description | Name ƒ |
|---|---|---|
| Admin | Sees and changes everything, manages who may sign in. | Admin |
| Member | Uses the app. | Member |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Customization** | SQL the rulebook's field model cannot express, carried with the rulebook to Dev and to every published stage (update-effortless-schema.sql). A row named for a lettered file is that file's SQL. | — |
| Name | Tanımlı bir öznitelik. | _The file it becomes (02b-customize-functions.sql, 04b-customize-policies.sql, ...) or the object an override replaces._ |
| Customization Type | Tanımlı bir öznitelik. | _FunctionOverride or SchemaOverride for an override; anything for a named file._ |
| SQL Code | Tanımlı bir öznitelik. | _The SQL._ |
| SQL Target | Tanımlı bir öznitelik. | _Empty or Postgres._ |

<details open>
<summary>Örnek veri</summary>

| Name | Customization Type | SQL Code | SQL Target |
|---|---|---|---|
| 02b-customize-functions.sql | Custom | -- >>> effortless-magic-links (02b-customize-functions.sql; written by server/magic-links/scripts/install.mjs from magic-links.config.json: change the config and re-run it, never edit here)<br>-- The database half of sign-in (effortless-magic-links). Becomes the seed's block in the<br>-- project's ERBCustomizations row "02b-customize-functions.sql", so it reaches Dev (the build<br>-- seeds postgres/02b-customize-functions.sql from it) and every published stage (the release<br>-- runs it inside update-effortless-schema.sql, as the database owner). Idempotent.<br>--<br>-- The chain: a person proves an email (magic-links, checked by the project's server), the<br>-- server asks auth.issue_session(email) for this app's own session, and every request runs<br>-- inside auth.sign_in(session), which checks it and keeps the claims for that transaction.<br>-- The policies (the 04b block) read app.session().<br>--<br>-- Sessions are HS256 tokens signed with a key that belongs to THIS database: made here on<br>-- first install, kept in auth.ml_key, which no request role can read. A Dev session is worth<br>-- nothing on Production, and there is no key to copy around.<br>--<br>-- Placeholders {{...}} are filled from magic-links.config.json by server/sql.js.<br><br>CREATE SCHEMA IF NOT EXISTS auth;<br>CREATE SCHEMA IF NOT EXISTS app;<br>GRANT USAGE ON SCHEMA auth TO PUBLIC;<br>GRANT USAGE ON SCHEMA app TO PUBLIC;<br><br>CREATE TABLE IF NOT EXISTS auth.ml_key (<br>  id         integer     PRIMARY KEY DEFAULT 1 CHECK (id = 1),<br>  k_ipad     bytea       NOT NULL,<br>  k_opad     bytea       NOT NULL,<br>  created_at timestamptz NOT NULL DEFAULT now()<br>);<br>-- stage = 'live' once a published stage has started against this database. Never undone.<br>CREATE TABLE IF NOT EXISTS auth.ml_settings (<br>  key   text PRIMARY KEY,<br>  value text NOT NULL<br>);<br>REVOKE ALL ON auth.ml_key, auth.ml_settings FROM PUBLIC;<br><br>-- ---------------------------------------------------------------- bytes<br><br>CREATE OR REPLACE FUNCTION auth.ml_xor(b bytea, pad integer) RETURNS bytea<br>LANGUAGE plpgsql IMMUTABLE AS $f$<br>DECLARE out bytea := b; i integer;<br>BEGIN<br>  FOR i IN 0 .. length(b) - 1 LOOP<br>    out := set_byte(out, i, get_byte(b, i) # pad);<br>  END LOOP;<br>  RETURN out;<br>END $f$;<br><br>CREATE OR REPLACE FUNCTION auth.ml_b64url(b bytea) RETURNS text<br>LANGUAGE sql IMMUTABLE AS $f$ SELECT translate(encode(b, 'base64'), E'+/=\n', '-_') $f$;<br><br>CREATE OR REPLACE FUNCTION auth.ml_b64url_decode(p text) RETURNS bytea<br>LANGUAGE sql IMMUTABLE AS $f$<br>  SELECT decode(translate(p, '-_', '+/') \|\| repeat('=', (4 - length(p) % 4) % 4), 'base64')<br>$f$;<br><br>-- The key: 64 random bytes (the SHA-256 block size), stored as the two padded halves HMAC uses.<br>-- gen_random_uuid() is core since Postgres 13 and draws from the strong random source.<br>INSERT INTO auth.ml_key (id, k_ipad, k_opad)<br>SELECT 1, auth.ml_xor(k, 54), auth.ml_xor(k, 92)<br>  FROM (SELECT sha256(convert_to(gen_random_uuid()::text \|\| gen_random_uuid()::text, 'UTF8'))<br>            \|\| sha256(convert_to(gen_random_uuid()::text \|\| gen_random_uuid()::text, 'UTF8')) AS k) s<br>ON CONFLICT (id) DO NOTHING;<br><br>-- HMAC-SHA256(key, msg) = H(k_opad \|\| H(k_ipad \|\| msg)). Only the owner's own functions call it.<br>CREATE OR REPLACE FUNCTION auth.ml_hmac(msg text) RETURNS bytea<br>LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  SELECT sha256(k.k_opad \|\| sha256(k.k_ipad \|\| convert_to(msg, 'UTF8'))) FROM auth.ml_key k WHERE k.id = 1<br>$f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_hmac(text) FROM PUBLIC;<br><br>-- ---------------------------------------------------------------- live or simulated<br><br>CREATE OR REPLACE FUNCTION auth.is_live() RETURNS boolean<br>LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  SELECT coalesce((SELECT s.value = 'live' FROM auth.ml_settings s WHERE s.key = 'stage'), false)<br>$f$;<br><br>-- One way. The project's server calls it when it starts on a published stage.<br>CREATE OR REPLACE FUNCTION auth.go_live() RETURNS void<br>LANGUAGE sql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  INSERT INTO auth.ml_settings (key, value) VALUES ('stage', 'live')<br>  ON CONFLICT (key) DO UPDATE SET value = 'live'<br>$f$;<br><br>-- ---------------------------------------------------------------- the people (the mapping)<br><br>-- One approved person, read through the users view as the owner (row security off, so it<br>-- works before anyone is signed in). Late-bound: a project whose users table has not been<br>-- built yet still installs, and finds nobody.<br>CREATE OR REPLACE FUNCTION auth.ml_user(p_email text, p_key text)<br>RETURNS TABLE (user_key text, email text, name text, active boolean, roles text[], extra jsonb)<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog, public SET row_security = off AS $f$<br>BEGIN<br>  RETURN QUERY<br>  SELECT (u."app_user_id")::text, lower((u."email_address")::text), (u."display_name")::text,<br>         (coalesce(u."is_active", true)), (array_remove(string_to_array(replace(coalesce(u."app_role"::text, ''), ' ', ''), ','), '')), ('{}'::jsonb)<br>    FROM public."vw_app_users" u<br>   WHERE CASE WHEN p_key IS NOT NULL THEN (u."app_user_id")::text = p_key<br>              ELSE lower((u."email_address")::text) = lower(p_email) END<br>   ORDER BY (coalesce(u."is_active", true)) DESC<br>   LIMIT 1;<br>EXCEPTION WHEN undefined_table OR undefined_column THEN<br>  RETURN;<br>END $f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_user(text, text) FROM PUBLIC;<br><br>-- Before any code is sent: is this an approved, active person? Says nothing else.<br>CREATE OR REPLACE FUNCTION auth.email_is_approved(p_email text) RETURNS boolean<br>LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  SELECT coalesce((SELECT u.active FROM auth.ml_user(p_email, NULL) u), false)<br>$f$;<br><br>-- ---------------------------------------------------------------- sessions<br><br>CREATE OR REPLACE FUNCTION auth.ml_sign(claims jsonb) RETURNS text<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>DECLARE input text;<br>BEGIN<br>  input := auth.ml_b64url(convert_to('{"alg":"HS256","typ":"JWT"}', 'UTF8'))<br>        \|\| '.' \|\| auth.ml_b64url(convert_to(claims::text, 'UTF8'));<br>  RETURN input \|\| '.' \|\| auth.ml_b64url(auth.ml_hmac(input));<br>END $f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_sign(jsonb) FROM PUBLIC;<br><br>CREATE OR REPLACE FUNCTION auth.ml_issue(p_email text, p_simulated boolean) RETURNS text<br>LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>DECLARE u record; now_s bigint := floor(extract(epoch FROM clock_timestamp()));<br>BEGIN<br>  IF p_simulated AND auth.is_live() THEN<br>    RAISE EXCEPTION 'magic_links: this database has run real sign-in; simulated users are refused for good';<br>  END IF;<br>  SELECT * INTO u FROM auth.ml_user(p_email, NULL);<br>  IF NOT FOUND OR NOT u.active THEN RETURN NULL; END IF;<br>  RETURN auth.ml_sign(<br>    u.extra<br>    \|\| jsonb_build_object('iss', 'effortless-magic-links', 'sub', u.user_key, 'email', u.email,<br>                          'name', u.name, 'roles', to_jsonb(u.roles), 'role', u.roles[1],<br>                          'iat', now_s, 'exp', now_s + 28800)<br>    \|\| CASE WHEN p_simulated THEN '{"simulated": true}'::jsonb ELSE '{}'::jsonb END);<br>END $f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_issue(text, boolean) FROM PUBLIC;<br><br>-- After the email is proven (the project's server checks the magic-links token). NULL when the<br>-- address is not an approved, active person.<br>CREATE OR REPLACE FUNCTION auth.issue_session(p_email text) RETURNS text<br>LANGUAGE sql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$ SELECT auth.ml_issue(p_email, false) $f$;<br><br>-- Dev's "pick your user": the same session, marked simulated. Refused on a live database.<br>CREATE OR REPLACE FUNCTION auth.issue_simulated_session(p_email text) RETURNS text<br>LANGUAGE sql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$ SELECT auth.ml_issue(p_email, true) $f$;<br><br>-- The claims of a good session, refreshed from the person's row (roles, name, extra claims), or<br>-- NULL: a bad signature, expired, simulated on a live database, or the person is gone or inactive.<br>CREATE OR REPLACE FUNCTION auth.read_session(token text) RETURNS jsonb<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>DECLARE parts text[]; claims jsonb; u record;<br>BEGIN<br>  IF token IS NULL OR token !~ '^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$' THEN RETURN NULL; END IF;<br>  parts := string_to_array(token, '.');<br>  IF auth.ml_b64url(auth.ml_hmac(parts[1] \|\| '.' \|\| parts[2])) <> parts[3] THEN RETURN NULL; END IF;<br>  claims := convert_from(auth.ml_b64url_decode(parts[2]), 'UTF8')::jsonb;<br>  IF coalesce((claims ->> 'exp')::numeric, 0) <= extract(epoch FROM clock_timestamp()) THEN RETURN NULL; END IF;<br>  IF coalesce((claims ->> 'simulated')::boolean, false) AND auth.is_live() THEN RETURN NULL; END IF;<br>  SELECT * INTO u FROM auth.ml_user(NULL, claims ->> 'sub');<br>  IF NOT FOUND OR NOT u.active THEN RETURN NULL; END IF;<br>  RETURN claims \|\| u.extra<br>      \|\| jsonb_build_object('email', u.email, 'name', u.name, 'roles', to_jsonb(u.roles), 'role', u.roles[1]);<br>END $f$;<br><br>-- Every request: BEGIN; SELECT auth.sign_in($session); <the query>; COMMIT.<br>-- Keeps the claims for this transaction (app.jwt, which the editor's generated RBAC helpers read<br>-- too) and, on a connection that row-level security does not hold (a superuser, as in Dev, or the<br>-- tables' owner), switches to ml_app so it does. No SET clause on purpose: one would scope the<br>-- role change to the function.<br>CREATE OR REPLACE FUNCTION auth.sign_in(token text) RETURNS text<br>LANGUAGE plpgsql VOLATILE AS $f$<br>DECLARE c jsonb; unheld boolean;<br>BEGIN<br>  c := auth.read_session(token);<br>  IF c IS NULL THEN<br>    RAISE EXCEPTION 'invalid_session: sign in again' USING ERRCODE = '28000';<br>  END IF;<br>  PERFORM pg_catalog.set_config('app.jwt', c::text, true);<br>  SELECT r.rolsuper OR r.rolbypassrls INTO unheld FROM pg_catalog.pg_roles r WHERE r.rolname = current_user;<br>  IF NOT unheld THEN<br>    unheld := EXISTS (SELECT 1 FROM pg_catalog.pg_class t JOIN pg_catalog.pg_namespace n ON n.oid = t.relnamespace<br>                       WHERE n.nspname = 'public' AND t.relkind IN ('r', 'p') AND t.relowner = (SELECT oid FROM pg_catalog.pg_roles WHERE rolname = current_user));<br>  END IF;<br>  IF unheld THEN<br>    IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_roles WHERE rolname = 'ml_app')<br>       OR NOT pg_catalog.pg_has_role(current_user, 'ml_app', 'MEMBER') THEN<br>      RAISE EXCEPTION 'magic_links: % is not held to row-level security, and there is no ml_app role it may run as', current_user;<br>    END IF;<br>    PERFORM pg_catalog.set_config('role', 'ml_app', true);<br>  END IF;<br>  RETURN c ->> 'email';<br>END $f$;<br><br>-- Code that must act for nobody in particular (a webhook, bookkeeping) on a published stage,<br>-- where the app's connection is held to row-level security: BEGIN; SELECT auth.as_system(); ...<br>CREATE OR REPLACE FUNCTION auth.as_system() RETURNS void<br>LANGUAGE sql VOLATILE AS $f$ SELECT pg_catalog.set_config('app.ml_system', 'on', true) $f$;<br><br>-- Dev's pick-your-user list. Refused on a live database.<br>CREATE OR REPLACE FUNCTION auth.simulated_users()<br>RETURNS TABLE (user_key text, email text, name text, roles text[])<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog, public SET row_security = off AS $f$<br>BEGIN<br>  IF auth.is_live() THEN RAISE EXCEPTION 'magic_links: simulated users are refused on a live database'; END IF;<br>  RETURN QUERY<br>  SELECT (u."app_user_id")::text, lower((u."email_address")::text), (u."display_name")::text, (array_remove(string_to_array(replace(coalesce(u."app_role"::text, ''), ' ', ''), ','), ''))<br>    FROM public."vw_app_users" u<br>   WHERE (coalesce(u."is_active", true)) AND (u."email_address") IS NOT NULL<br>   ORDER BY 4, 3, 2;<br>EXCEPTION WHEN undefined_table OR undefined_column THEN<br>  RETURN;<br>END $f$;<br><br>-- How many active people hold the admin role (the setup screen's "ready to publish").<br>CREATE OR REPLACE FUNCTION auth.admin_count() RETURNS integer<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog, public SET row_security = off AS $f$<br>DECLARE n integer;<br>BEGIN<br>  SELECT count(*) INTO n FROM public."vw_app_users" u<br>   WHERE (coalesce(u."is_active", true)) AND EXISTS (SELECT 1 FROM unnest(array_remove(string_to_array(replace(coalesce(u."app_role"::text, ''), ' ', ''), ','), '')) r WHERE lower(r) = lower('admin'));<br>  RETURN n;<br>EXCEPTION WHEN undefined_table OR undefined_column THEN<br>  RETURN 0;<br>END $f$;<br><br>-- ---------------------------------------------------------------- what policies read<br><br>CREATE OR REPLACE FUNCTION app.session() RETURNS jsonb<br>LANGUAGE sql STABLE AS $f$ SELECT coalesce(nullif(current_setting('app.jwt', true), '')::jsonb, '{}'::jsonb) $f$;<br><br>CREATE OR REPLACE FUNCTION app.is_signed_in() RETURNS boolean<br>LANGUAGE sql STABLE AS $f$ SELECT app.session() ? 'sub' $f$;<br><br>CREATE OR REPLACE FUNCTION app.user_key() RETURNS text<br>LANGUAGE sql STABLE AS $f$ SELECT nullif(app.session() ->> 'sub', '') $f$;<br><br>CREATE OR REPLACE FUNCTION app.jwt_email() RETURNS text<br>LANGUAGE sql STABLE AS $f$ SELECT nullif(app.session() ->> 'email', '') $f$;<br><br>CREATE OR REPLACE FUNCTION app.claim(p_name text) RETURNS text<br>LANGUAGE sql STABLE AS $f$ SELECT app.session() ->> p_name $f$;<br><br>-- The parameter keeps bases' name (required_role): bases' core defines app.has_role too, and CREATE OR REPLACE<br>-- cannot rename a parameter, so on a published stage a different name stops the release.<br>CREATE OR REPLACE FUNCTION app.has_role(required_role text) RETURNS boolean<br>LANGUAGE sql STABLE AS $f$<br>  SELECT EXISTS (SELECT 1 FROM jsonb_array_elements_text(coalesce(app.session() -> 'roles', '[]'::jsonb)) r<br>                  WHERE lower(r) = lower(required_role))<br>$f$;<br><br>CREATE OR REPLACE FUNCTION app.is_admin() RETURNS boolean<br>LANGUAGE sql STABLE AS $f$ SELECT app.has_role('admin') $f$;<br><br>CREATE OR REPLACE FUNCTION app.is_system() RETURNS boolean<br>LANGUAGE sql STABLE AS $f$ SELECT coalesce(current_setting('app.ml_system', true), '') = 'on' $f$;<br>-- <<< effortless-magic-links<br> | Postgres |
| 04b-customize-policies.sql | Custom | -- >>> effortless-magic-links (04b-customize-policies.sql; written by server/magic-links/scripts/install.mjs from magic-links.config.json: change the config and re-run it, never edit here)<br>-- The database enforces (effortless-magic-links). Becomes the seed's block in the project's<br>-- ERBCustomizations row "04b-customize-policies.sql": Dev runs it after every rebuild (the build<br>-- seeds postgres/04b-customize-policies.sql from the row) and every published stage runs it on<br>-- every publish (update-effortless-schema.sql, section 9, as the database owner), so policies a<br>-- rebuild drops come straight back. Idempotent.<br>--<br>--   * Policies apply to every role that is not the tables' owner or a superuser: on a published<br>--     stage that is the app's own connection (<database>_app); in Dev, where the API connects as a<br>--     superuser, auth.sign_in switches to ml_app, made here when this connection may make roles.<br>--   * every table gets ml_require_signed_in, RESTRICTIVE: whatever else a policy says, nobody who<br>--     is not signed in (or system code, auth.as_system) reads or writes a row.<br>--   * a table with no policy of the project's own also gets ml_allow_all, so out of the box any<br>--     signed-in person can do anything. The moment the project writes a policy for a table (any<br>--     name not starting ml_), that default steps aside and never ORs the stricter rule away.<br>--     (effortless_app_all, the platform's own default for the app role, is not the project's.)<br>--   * the people: you read your own row, an admin reads and changes everyone. The roles: anyone<br>--     signed in reads them, an admin changes them.<br>--   * every vw_* view runs as the caller (security_invoker), or it would walk past all of this.<br><br>DO $ml$<br>DECLARE r record; is_super boolean;<br>BEGIN<br>  IF current_setting('server_version_num')::int < 150000 THEN<br>    RAISE EXCEPTION 'effortless-magic-links needs Postgres 15+ (security_invoker views); found %', current_setting('server_version');<br>  END IF;<br><br>  SELECT rolsuper INTO is_super FROM pg_roles WHERE rolname = current_user;<br>  IF is_super AND NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'ml_app') THEN<br>    CREATE ROLE ml_app NOLOGIN;<br>  END IF;<br>  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'ml_app') AND is_super THEN<br>    GRANT USAGE ON SCHEMA public, app, auth TO ml_app;<br>    GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO ml_app;<br>    GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO ml_app;<br>    GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO ml_app;<br>    ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO ml_app;<br>    ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO ml_app;<br>  END IF;<br><br>  FOR r IN SELECT c.relname, c.relkind<br>             FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace<br>            WHERE n.nspname = 'public' AND c.relkind IN ('r', 'p', 'v') LOOP<br>    IF r.relkind = 'v' THEN<br>      EXECUTE format('ALTER VIEW public.%I SET (security_invoker = true)', r.relname);<br>      CONTINUE;<br>    END IF;<br><br>    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_require_signed_in ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_allow_all ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_people_read ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_people_write ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_roles_read ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_roles_write ON public.%I', r.relname);<br><br>    EXECUTE format($p$CREATE POLICY ml_require_signed_in ON public.%I AS RESTRICTIVE FOR ALL<br>      USING ((SELECT app.is_system() OR app.is_signed_in()))<br>      WITH CHECK ((SELECT app.is_system() OR app.is_signed_in()))$p$, r.relname);<br><br>    IF r.relname = 'app_users' THEN<br>      EXECUTE format($p$CREATE POLICY ml_people_read ON public.%I FOR SELECT<br>        USING ((SELECT app.is_system() OR app.is_admin()) OR ("app_user_id"::text = app.user_key()))$p$, r.relname);<br>      EXECUTE format($p$CREATE POLICY ml_people_write ON public.%I FOR ALL<br>        USING ((SELECT app.is_system() OR app.is_admin()))<br>        WITH CHECK ((SELECT app.is_system() OR app.is_admin()))$p$, r.relname);<br>    ELSIF r.relname = NULL THEN<br>      EXECUTE format($p$CREATE POLICY ml_people_read ON public.%I FOR SELECT<br>        USING ((SELECT app.is_system() OR app.is_admin()) OR (false))$p$, r.relname);<br>      EXECUTE format($p$CREATE POLICY ml_people_write ON public.%I FOR ALL<br>        USING ((SELECT app.is_system() OR app.is_admin()))<br>        WITH CHECK ((SELECT app.is_system() OR app.is_admin()))$p$, r.relname);<br>    ELSIF r.relname = 'app_roles' THEN<br>      EXECUTE format('CREATE POLICY ml_roles_read ON public.%I FOR SELECT USING (true)', r.relname);<br>      EXECUTE format($p$CREATE POLICY ml_roles_write ON public.%I FOR ALL<br>        USING ((SELECT app.is_system() OR app.is_admin()))<br>        WITH CHECK ((SELECT app.is_system() OR app.is_admin()))$p$, r.relname);<br>    ELSIF NOT EXISTS (SELECT 1 FROM pg_policies<br>                       WHERE schemaname = 'public' AND tablename = r.relname<br>                         AND policyname NOT LIKE 'ml\_%' AND policyname <> 'effortless_app_all') THEN<br>      EXECUTE format('CREATE POLICY ml_allow_all ON public.%I FOR ALL USING (true) WITH CHECK (true)', r.relname);<br>    END IF;<br>  END LOOP;<br>END $ml$;<br>-- <<< effortless-magic-links<br> | Postgres |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Town** | A person's towns (SAAS-PLAN.md). A town is a list of versions (RulebookVersions rows whose Town is this row): each a snapshot of the whole town at a moment, shown at home as a house. The rows are kept in the site's own database, like RulebookVersions; the rulebook file holds none. | — |
| Name | “label” alanı ile aynı değeri taşır. | _Order 1. The town as it is named._ |
| Label | Tanımlı bir öznitelik. | _The town's name, as its owner sees it at home._ |
| App User | Tanımlı bir öznitelik. | _The person whose town it is (an AppUsers row). Only that person sees it and opens its versions._ |
| Created At | Tanımlı bir öznitelik. | _When the town was made._ |
| Started From | Tanımlı bir öznitelik. | _What the town was started from: the name of the template its first version was copied from._ |

## 2 Olgu Türleri

- Her **firing kind** kaydı tam olarak bir **rule** kaydına referans verir
- Her **thing** kaydı bir **portrait** kaydına referans verebilir
- Her **portrait aliase** kaydı tam olarak bir **portrait** kaydına referans verir
- Her **property** kaydı bir **thing** kaydına referans verebilir
- Her **property axiom** kaydı tam olarak bir **firing kind** kaydına referans verir
- Her **property axiom** kaydı tam olarak bir **property** kaydına referans verir
- Her **statement** kaydı tam olarak bir **graph** kaydına referans verir
- Her **statement** kaydı tam olarak bir **thing** kaydına referans verir
- Her **statement** kaydı tam olarak bir **property** kaydına referans verir
- Her **firing** kaydı tam olarak bir **firing kind** kaydına referans verir
- Her **firing** kaydı tam olarak bir **rule** kaydına referans verir
- Her **firing** kaydı tam olarak bir **statement** kaydına referans verir
- Her **disjoint check** kaydı tam olarak bir **graph** kaydına referans verir
- Her **disjoint check** kaydı tam olarak bir **rule** kaydına referans verir
- Her **disjoint check** kaydı tam olarak bir **statement** kaydına referans verir
- Her **vocabulary link** kaydı bir **thing** kaydına referans verebilir
- Her **vocabulary link** kaydı bir **property** kaydına referans verebilir
- Her **vocabulary link** kaydı tam olarak bir **vocabulary** kaydına referans verir
- Her **competency question** kaydı tam olarak bir **thing** kaydına referans verir
- Her **competency question** kaydı tam olarak bir **property** kaydına referans verir
- Her **scenario** kaydı tam olarak bir **graph** kaydına referans verir
- Her **scenario fact change** kaydı tam olarak bir **scenario** kaydına referans verir
- Her **scenario fact change** kaydı tam olarak bir **thing** kaydına referans verir
- Her **scenario fact change** kaydı tam olarak bir **property** kaydına referans verir
- Her **scenario rule setting** kaydı tam olarak bir **scenario** kaydına referans verir
- Her **scenario rule setting** kaydı tam olarak bir **rule** kaydına referans verir
- Her **scenario pick** kaydı tam olarak bir **scenario** kaydına referans verir
- Her **scenario departure** kaydı tam olarak bir **scenario** kaydına referans verir
- Her **rulebook version** kaydı bir **engine** kaydına referans verebilir
- Her **rulebook version** kaydı bir **town** kaydına referans verebilir
- Her **ERB table** kaydı bir **ERB table** kaydına referans verebilir
- Her **ERB field** kaydı bir **ERB table** kaydına referans verebilir
- Her **ERB user** kaydı bir **ERB role** kaydına referans verebilir
- Her **ERB role table permission** kaydı bir **ERB role** kaydına referans verebilir
- Her **ERB role table permission** kaydı bir **ERB table** kaydına referans verebilir
- Her **ERB role field permission** kaydı bir **ERB role** kaydına referans verebilir
- Her **ERB role field permission** kaydı bir **ERB field** kaydına referans verebilir
- Her **ERB package** kaydı bir **ERB build phase** kaydına referans verebilir
- Her **ERB epic** kaydı bir **ERB package** kaydına referans verebilir
- Her **ERB feature** kaydı bir **ERB epic** kaydına referans verebilir
- Her **ERB feature** kaydı bir **ERB package** kaydına referans verebilir
- Her **ERB user story** kaydı bir **ERB build phase** kaydına referans verebilir
- Her **ERB user story** kaydı bir **ERB epic** kaydına referans verebilir
- Her **ERB user story** kaydı bir **ERB feature** kaydına referans verebilir
- Her **ERB user story** kaydı bir **ERB effort class** kaydına referans verebilir
- Her **ERB user story** kaydı bir **ERB user story** kaydına referans verebilir
- Her **ERB acceptance criterion** kaydı bir **ERB user story** kaydına referans verebilir
- Her **ERB acceptance criterion** kaydı bir **ERB acceptance criterion** kaydına referans verebilir
- Her **ERB status snapshot** kaydı bir **ERB build phase** kaydına referans verebilir
- Her **ERB story dependency** kaydı bir **ERB user story** kaydına referans verebilir
- Her **app user** kaydı bir **app role** kaydına referans verebilir
- Her **town** kaydı tam olarak bir **app user** kaydına referans verir

## 3 İşletimsel Kurallar

_İşletimsel kurallar, işletmenin neyi **zorunlu kıldığını**, neyi **yasakladığını** ve neyi
tavsiye ettiğini (**önerilir**) belirtir. Yapısal kurallar zorunlu alanlardan ve yabancı anahtarlardan türetilir;
anlamsal kurallar Constraints tablosundan gelir ve her biri kural kitabının zaten hesapladığı
bir mantıksal değere dayanır (aşağıdaki Tanımsal Kurallar bölümünde DR-N olarak çapraz başvurulur)._

### Yapısal Kısıtlar (şemadan)

- “graph” kaydı, “label” alanı, “literal quote” alanı, “literal type marker” alanı, “built in source text” alanı, “user source text” alanı, “no conclusions text” alanı, “rounds” alanı, “big school min size” alanı ve “street speed” alanı dolu olmak, ayrıca “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini ve “closed” olup olmadığı bilgisini kaydetmek **zorundadır**.
- “rule” kaydı, “label” alanı, “explanation” alanı ve “sort order” alanı dolu olmak, ayrıca “enabled” olup olmadığı bilgisini ve “addition” olup olmadığı bilgisini kaydetmek **zorundadır**.
- “firing kind” kaydı, tam olarak bir “rule” kaydına referans vermek **zorundadır**.
- “firing kind” kaydı, “wording” alanı ve “sort order” alanı dolu olmak **zorundadır**.
- “thing” kaydı, “label” alanı, “kind” alanı ve “sort order” alanı dolu olmak **zorundadır**.
- “portrait” kaydı, “display name” alanı, “page” alanı, “image” alanı ve “sort order” alanı dolu olmak **zorundadır**.
- “portrait aliase” kaydı, tam olarak bir “portrait” kaydına referans vermek **zorundadır**.
- “property” kaydı, “label” alanı, “property kind” alanı ve “sort order” alanı dolu olmak, ayrıca “user addable” olup olmadığı bilgisini, “one current value” sahibi olup olmadığı bilgisini, “symmetric” olup olmadığı bilgisini ve “transitive” olup olmadığı bilgisini kaydetmek **zorundadır**.
- “property axiom” kaydı, “kind” alanı aracılığıyla tam olarak bir “firing kind” kaydına referans vermek **zorundadır**.
- “property axiom” kaydı, tam olarak bir “property” kaydına referans vermek **zorundadır**.
- “property axiom” kaydı, “first” alanı aracılığıyla tam olarak bir “property” kaydına referans vermek **zorundadır**.
- “statement” kaydı, tam olarak bir “graph” kaydına referans vermek **zorundadır**.
- “statement” kaydı, “subject” alanı aracılığıyla tam olarak bir “thing” kaydına referans vermek **zorundadır**.
- “statement” kaydı, tam olarak bir “property” kaydına referans vermek **zorundadır**.
- “statement” kaydı, “activation seq” alanı ve “sort order” alanı dolu olmak, ayrıca “listed” olup olmadığı bilgisini, “built in” olup olmadığı bilgisini, “detail” olup olmadığı bilgisini ve “stated” olup olmadığı bilgisini kaydetmek **zorundadır**.
- “firing” kaydı, “kind” alanı aracılığıyla tam olarak bir “firing kind” kaydına referans vermek **zorundadır**.
- “firing” kaydı, tam olarak bir “rule” kaydına referans vermek **zorundadır**.
- “firing” kaydı, “target” alanı aracılığıyla tam olarak bir “statement” kaydına referans vermek **zorundadır**.
- “firing” kaydı, “first” alanı aracılığıyla tam olarak bir “statement” kaydına referans vermek **zorundadır**.
- “disjoint check” kaydı, tam olarak bir “graph” kaydına referans vermek **zorundadır**.
- “disjoint check” kaydı, tam olarak bir “rule” kaydına referans vermek **zorundadır**.
- “disjoint check” kaydı, “first” alanı aracılığıyla tam olarak bir “statement” kaydına referans vermek **zorundadır**.
- “disjoint check” kaydı, “second” alanı aracılığıyla tam olarak bir “statement” kaydına referans vermek **zorundadır**.
- “vocabulary” kaydı, “label” alanı, “namespace” alanı ve “sort order” alanı dolu olmak **zorundadır**.
- “vocabulary link” kaydı, tam olarak bir “vocabulary” kaydına referans vermek **zorundadır**.
- “vocabulary link” kaydı, “relation” alanı, “local name” alanı ve “sort order” alanı dolu olmak **zorundadır**.
- “competency question” kaydı, “subject” alanı aracılığıyla tam olarak bir “thing” kaydına referans vermek **zorundadır**.
- “competency question” kaydı, tam olarak bir “property” kaydına referans vermek **zorundadır**.
- “competency question” kaydı, “object” alanı aracılığıyla tam olarak bir “thing” kaydına referans vermek **zorundadır**.
- “competency question” kaydı, “question” alanı, “expected” alanı, “rules on” alanı, “source” alanı ve “sort order” alanı dolu olmak **zorundadır**.
- “scenario” kaydı, tam olarak bir “graph” kaydına referans vermek **zorundadır**.
- “scenario” kaydı, “label” alanı, “sort order” alanı, “button group” alanı ve “fact baseline” alanı dolu olmak, ayrıca “primary” olup olmadığı bilgisini, “clears selection” olarak işaretli olup olmadığı bilgisini, “clears form message” olarak işaretli olup olmadığı bilgisini ve “everyone leaves” olarak işaretli olup olmadığı bilgisini kaydetmek **zorundadır**.
- “scenario fact change” kaydı, tam olarak bir “scenario” kaydına referans vermek **zorundadır**.
- “scenario fact change” kaydı, “subject” alanı aracılığıyla tam olarak bir “thing” kaydına referans vermek **zorundadır**.
- “scenario fact change” kaydı, tam olarak bir “property” kaydına referans vermek **zorundadır**.
- “scenario fact change” kaydı, “action” alanı ve “sort order” alanı dolu olmak, ayrıca “adds to list” olarak işaretli olup olmadığı bilgisini kaydetmek **zorundadır**.
- “scenario rule setting” kaydı, tam olarak bir “scenario” kaydına referans vermek **zorundadır**.
- “scenario rule setting” kaydı, tam olarak bir “rule” kaydına referans vermek **zorundadır**.
- “scenario rule setting” kaydı, “enabled” olup olmadığı bilgisini kaydetmek **zorundadır**.
- “scenario pick” kaydı, tam olarak bir “scenario” kaydına referans vermek **zorundadır**.
- “scenario pick” kaydı, “pick kind” alanı ve “pick” alanı dolu olmak, ayrıca “on” olup olmadığı bilgisini kaydetmek **zorundadır**.
- “scenario departure” kaydı, tam olarak bir “scenario” kaydına referans vermek **zorundadır**.
- “scenario departure” kaydı, “thing” alanı dolu olmak **zorundadır**.
- “node layout” kaydı, “layout” alanı, “node key” alanı, “x” alanı ve “y” alanı dolu olmak **zorundadır**.
- “layout slot” kaydı, “sort order” alanı, “x” alanı ve “y” alanı dolu olmak **zorundadır**.
- “page text” kaydı, “text” alanı dolu olmak **zorundadır**.
- “engine” kaydı, “label” alanı, “substrate” alanı, “description” alanı ve “sort order” alanı dolu olmak, ayrıca “default” olup olmadığı bilgisini kaydetmek **zorundadır**.
- “rulebook tool” kaydı, “label” alanı, “adds” alanı, “sort order” alanı ve “form” alanı dolu olmak **zorundadır**.
- “stop” kaydı, “number” alanı, “label” alanı, “chip label” alanı, “shows” alanı, “adds” alanı, “editor path” alanı ve “form” alanı dolu olmak **zorundadır**.
- “app user” kaydı, “email address” alanı dolu olmak, ayrıca “active” olup olmadığı bilgisini kaydetmek **zorundadır**.
- “ERB customization” kaydı, “name” alanı dolu olmak **zorundadır**.
- “town” kaydı, tam olarak bir “app user” kaydına referans vermek **zorundadır**.
- “town” kaydı, “label” alanı ve “created at” alanı dolu olmak **zorundadır**.

## 4 Tanımsal Kurallar

_Tüm ifadeler iş bağlamındaki bir doğruyu dile getirir; ne prosedürdür ne de buyruk.
Tek yönlü bir gereklilik denklik sanılmasın diye “ancak ve ancak” yerine
“yalnızca … ise” kullanılır. **⚠︎ mekanik** etiketi, belirlenimci ifadesi aslına sadık
ama hantal olan bir kuralı gösterir — isteğe bağlı bir yeniden yazım turu için
bir işarettir, kusur değildir._

| Kural No | Bildirimsel kural |
|----|------------------|
| **DR-1 Name** | “graph” kaydının “name” alanı, “label” alanı ile aynı değeri taşır. |
| **DR-2 Count of Stated Facts** | “graph” kaydının “count of stated facts” alanı, “graph” kaydıyla ilişkili “statements” kayıtları üzerinden hesaplanan toplam “in effect unit” değeri olarak belirlenir. |
| **DR-3 Count of Conclusions** | “graph” kaydının “count of conclusions” alanı, “graph” kaydıyla ilişkili “statements” kayıtları üzerinden hesaplanan toplam “conclusion unit” değeri olarak belirlenir. |
| **DR-4 Count of Violations** | “graph” kaydının “count of violations” alanı, “graph” kaydıyla ilişkili “disjoint checks” kayıtları üzerinden hesaplanan toplam “violation unit” değeri olarak belirlenir. |
| **DR-5 Is Consistent** | “graph” kaydı, “count of violations” alanı 0 değerine eşit ise “consistent” sayılır. |
| **DR-6 Count of Pending Conclusions** | “graph” kaydının “count of pending conclusions” alanı, “graph” kaydıyla ilişkili “statements” kayıtları üzerinden hesaplanan toplam “pending unit” değeri olarak belirlenir. |
| **DR-7 Is Complete** | “graph” kaydı, “count of pending conclusions” alanı 0 değerine eşit ise “complete” sayılır. |
| **DR-8 Conclusions Message** | “graph” kaydının “conclusions message” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “count of conclusions” alanı 0 değerine eşit ise “no conclusions text” alanı;<br>2. diğer tüm durumlarda boş metin. |
| **DR-9 Count of Facts to Add** | “graph” kaydının “count of facts to add” alanı, “graph” kaydıyla ilişkili “statements” kayıtları üzerinden hesaplanan toplam “listed off unit” değeri olarak belirlenir. |
| **DR-10 Has Facts to Add** | “graph” kaydı, “count of facts to add” alanı 0 değerinden büyük ise “facts to add” sahibi sayılır. |
| **DR-11 Next Fact Sort Order** | “graph” kaydının “next fact sort order” alanı, “graph” kaydıyla ilişkili, “listed off unit” olarak işaretli olan “statements” kayıtları üzerinden hesaplanan en küçük “sort order” değeri olarak belirlenir. |
| **DR-12 Max Activation Seq** | “graph” kaydının “max activation seq” alanı, “graph” kaydıyla ilişkili “statements” kayıtları üzerinden hesaplanan en büyük “activation seq” değeri olarak belirlenir. |
| **DR-13 Next Activation Seq** | “graph” kaydının “next activation seq” alanı, “max activation seq” alanı artı 1 olarak hesaplanır. |
| **DR-14 Max Listed Sort Order** | “graph” kaydının “max listed sort order” alanı, “graph” kaydıyla ilişkili, “listed unit” olarak işaretli olan “statements” kayıtları üzerinden hesaplanan en büyük “sort order” değeri olarak belirlenir. |
| **DR-15 Next Listed Sort Order** | “graph” kaydının “next listed sort order” alanı, “max listed sort order” alanı artı 1 olarak hesaplanır. |
| **DR-16 Max Sort Order** | “graph” kaydının “max sort order” alanı, “graph” kaydıyla ilişkili “statements” kayıtları üzerinden hesaplanan en büyük “sort order” değeri olarak belirlenir. |
| **DR-17 Next Candidate Sort Order** | “graph” kaydının “next candidate sort order” alanı, “max sort order” alanı artı 1 olarak hesaplanır. |
| **DR-18 Name** | “rule” kaydının “name” alanı, “label” alanı ile aynı değeri taşır. |
| **DR-19 Name** | “firing kind” kaydının “name” alanı, “wording” alanı ile aynı değeri taşır. |
| **DR-20 Rule Enabled** | “firing kind” kaydının “rule enabled” alanı, “rule” alanı üzerinden bağlı kayıt “enabled” ise doğrudur. |
| **DR-21 Portrait Name** | “thing” kaydının “portrait name” alanı, “portrait” alanı üzerinden bağlı kaydın “display name” alanından alınır. |
| **DR-22 Portrait Page** | “thing” kaydının “portrait page” alanı, “portrait” alanı üzerinden bağlı kayıttan alınır. |
| **DR-23 Portrait Image** | “thing” kaydının “portrait image” alanı, “portrait” alanı üzerinden bağlı kayıttan alınır. |
| **DR-24 Name** | “thing” kaydının “name” alanı, “label” alanı ile aynı değeri taşır. |
| **DR-25 Node Key** | “thing” kaydının “node key” alanı, “thing ID” alanı ile aynı değeri taşır. |
| **DR-26 Count of Children** | “thing” kaydının “count of children” alanı, “thing” kaydıyla ilişkili “statements” kayıtları üzerinden hesaplanan toplam “parent unit” değeri olarak belirlenir. |
| **DR-27 Count of Grandchildren** | “thing” kaydının “count of grandchildren” alanı, “thing” kaydıyla ilişkili “statements” kayıtları üzerinden hesaplanan toplam “grandparent unit” değeri olarak belirlenir. |
| **DR-28 Count of Descendants** | “thing” kaydının “count of descendants” alanı, “thing” kaydıyla ilişkili “statements” kayıtları üzerinden hesaplanan toplam “ancestor unit” değeri olarak belirlenir. |
| **DR-29 Count As Place** | “thing” kaydının “count as place” alanı, “thing” kaydıyla ilişkili “statements” kayıtları üzerinden hesaplanan toplam “place unit” değeri olarak belirlenir. |
| **DR-30 Count As Subject** | “thing” kaydının “count as subject” alanı, “thing” kaydıyla ilişkili “statements” kayıtları üzerinden hesaplanan toplam “holds unit” değeri olarak belirlenir. |
| **DR-31 Count As Object** | “thing” kaydının “count as object” alanı, “thing” kaydıyla ilişkili “statements” kayıtları üzerinden hesaplanan toplam “holds unit” değeri olarak belirlenir. |
| **DR-32 Is in Graph** | “thing” kaydı, “count as subject” alanı 0 değerinden büyük veya “count as object” alanı 0 değerinden büyük ise “in graph” sayılır. |
| **DR-33 Node Kind** | “thing” kaydının “node kind” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “kind” alanı boş ise boş metin;<br>2. “kind” alanı “class” değerine eşit ise “class”;<br>3. “count as place” alanı 0 değerinden büyük ise “place”;<br>4. diğer tüm durumlarda “person”. |
| **DR-34 Name** | “portrait” kaydının “name” alanı, “display name” alanı ile aynı değeri taşır. |
| **DR-35 Name** | “portrait aliase” kaydının “name” alanı, “portrait alias ID” alanı ile aynı değeri taşır. |
| **DR-36 Name** | “property” kaydının “name” alanı, “label” alanı ile aynı değeri taşır. |
| **DR-37 Name** | “property axiom” kaydının “name” alanı, “property axiom ID” alanı ile aynı değeri taşır. |
| **DR-38 Subject Label** | “statement” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kayıttan alınır. |
| **DR-39 Property Label** | “statement” kaydının “property label” alanı, “property” alanı üzerinden bağlı kayıttan alınır. |
| **DR-40 Object Label** | “statement” kaydının “object label” alanı, “object thing” alanı üzerinden bağlı kayıttan alınır. |
| **DR-41 Property Datatype** | “statement” kaydının “property datatype” alanı, “property” alanı üzerinden bağlı kayıttan alınır. |
| **DR-42 Property Has One Current Value** | “statement” kaydının “property has one current value” alanı, “property” alanı üzerinden bağlı kayıt “one current value” sahibi ise doğrudur. |
| **DR-43 Property is Out of Ontology** | “statement” kaydının “property is out of ontology” alanı, “property” alanı üzerinden bağlı kayıt “out of ontology” ise doğrudur. |
| **DR-44 Property Domain Class** | “statement” kaydının “property domain class” alanı, “property” alanı üzerinden bağlı kayıttan alınır. |
| **DR-45 Property Range Class** | “statement” kaydının “property range class” alanı, “property” alanı üzerinden bağlı kayıttan alınır. |
| **DR-46 Literal Quote** | “statement” kaydının “literal quote” alanı, “graph” alanı üzerinden bağlı kayıttan alınır. |
| **DR-47 Literal Type Marker** | “statement” kaydının “literal type marker” alanı, “graph” alanı üzerinden bağlı kayıttan alınır. |
| **DR-48 Built in Source Text** | “statement” kaydının “built in source text” alanı, “graph” alanı üzerinden bağlı kayıttan alınır. |
| **DR-49 User Source Text** | “statement” kaydının “user source text” alanı, “graph” alanı üzerinden bağlı kayıttan alınır. |
| **DR-50 Next Fact Sort Order** | “statement” kaydının “next fact sort order” alanı, “graph” alanı üzerinden bağlı kayıttan alınır. |
| **DR-51 Is Literal** | “statement” kaydı, “object thing” alanı boş ise “literal” sayılır. |
| **DR-52 Object Text** | “statement” kaydının “object text” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “object thing” alanı boş ise “object value” alanı;<br>2. diğer tüm durumlarda “object label” alanı. |
| **DR-53 Name** | “statement” kaydının “name” alanı, “subject label” alanı, ardından bir boşluk, ardından “property label” alanı, ardından bir boşluk, ardından “object text” alanı olarak hesaplanır. |
| **DR-54 Words** | “statement” kaydının “words” alanı, “subject label” alanı, ardından bir boşluk, ardından “property label” alanı, ardından bir boşluk, ardından “object thing” alanı boş ise “literal quote” alanı, ardından “object value” alanı, ardından “literal quote” alanı, ardından “literal type marker” alanı, ardından “property datatype” alanı, diğer tüm durumlarda “object label” alanı olarak hesaplanır. ⚠︎ mekanik <!-- rulespeak:reword --> |
| **DR-55 Source** | “statement” kaydının “source” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “built in” bayrağı etkin ise “built in source text” alanı;<br>2. diğer tüm durumlarda “user source text” alanı. |
| **DR-56 Subject Property Key** | “statement” kaydının “subject property key” alanı, “subject” alanı, ardından “|”, ardından “property” alanı olarak hesaplanır. |
| **DR-57 Latest Sibling Activation Seq** | “statement” kaydının “latest sibling activation seq” alanı, “statement” kaydıyla ilişkili “statements” kayıtları üzerinden hesaplanan en büyük “activation seq” değeri olarak belirlenir. |
| **DR-58 Is in Effect When Stated** | “statement” kaydı, “activation seq” alanı 0 değerinden büyük ve (“property has one current value” bayrağı etkin değil veya “activation seq” alanı “latest sibling activation seq” alanı değerine eşit) ise “in effect when stated” sayılır. |
| **DR-59 Is in Effect** | “statement” kaydı, “stated” bayrağı etkin, “property is out of ontology” bayrağı etkin değil ve (“property has one current value” bayrağı etkin değil veya “activation seq” alanı “latest sibling activation seq” alanı değerine eşit) ise “in effect” sayılır. |
| **DR-60 Listed Unit** | “statement” kaydının “listed unit” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “listed” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-61 In Effect Unit** | “statement” kaydının “in effect unit” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “in effect” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-62 Listed Off Unit** | “statement” kaydının “listed off unit” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “listed” bayrağı etkin ve “in effect” bayrağı etkin değil ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-63 Is Next to Add** | “statement” kaydı, “listed off unit” alanı 1 değerine eşit ve “sort order” alanı “next fact sort order” alanı değerine eşit ise “next to add” sayılır. |
| **DR-64 Count of Firings in Round1** | “statement” kaydının “count of firings in round1” alanı, “statement” kaydıyla ilişkili “firings” kayıtları üzerinden hesaplanan toplam “fired in round1 unit” değeri olarak belirlenir. |
| **DR-65 Holds After Round1** | “statement” kaydı, “in effect” bayrağı etkin veya “count of firings in round1” alanı 0 değerinden büyük ise “holds after round1” koşulunu sağlamış sayılır. |
| **DR-66 Count of Firings in Round2** | “statement” kaydının “count of firings in round2” alanı, “statement” kaydıyla ilişkili “firings” kayıtları üzerinden hesaplanan toplam “fired in round2 unit” değeri olarak belirlenir. |
| **DR-67 Holds After Round2** | “statement” kaydı, “in effect” bayrağı etkin veya “count of firings in round2” alanı 0 değerinden büyük ise “holds after round2” koşulunu sağlamış sayılır. |
| **DR-68 Count of Firings in Round3** | “statement” kaydının “count of firings in round3” alanı, “statement” kaydıyla ilişkili “firings” kayıtları üzerinden hesaplanan toplam “fired in round3 unit” değeri olarak belirlenir. |
| **DR-69 Holds** | “statement” kaydı, “in effect” bayrağı etkin veya “count of firings in round3” alanı 0 değerinden büyük ise “holds” koşulunu sağlamış sayılır. |
| **DR-70 Is Conclusion** | “statement” kaydı, “holds” bayrağı etkin ve “in effect” bayrağı etkin değil ise “conclusion” sayılır. |
| **DR-71 Holds Unit** | “statement” kaydının “holds unit” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “holds” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-72 Conclusion Unit** | “statement” kaydının “conclusion unit” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “conclusion” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-73 Concluded Round** | “statement” kaydının “concluded round” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “in effect” bayrağı etkin ise 0;<br>2. “holds after round1” bayrağı etkin ise 1;<br>3. “holds after round2” bayrağı etkin ise 2;<br>4. “holds” bayrağı etkin ise 3;<br>5. diğer tüm durumlarda 0. |
| **DR-74 Ancestor Unit** | “statement” kaydının “ancestor unit” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “holds” bayrağı etkin ve “property” alanı “isAncestorOf” değerine eşit ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-75 Parent Unit** | “statement” kaydının “parent unit” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “holds” bayrağı etkin ve “property” alanı “isParentOf” değerine eşit ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-76 Grandparent Unit** | “statement” kaydının “grandparent unit” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “holds” bayrağı etkin ve “property” alanı “isGrandparentOf” değerine eşit ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-77 Place Unit** | “statement” kaydının “place unit” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “holds” bayrağı etkin ve “property” alanı “attends” değerine eşit ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-78 First Round One Order Key** | “statement” kaydının “first round one order key” alanı, “statement” kaydıyla ilişkili, “round one single fired unit” olarak işaretli olan “firings” kayıtları üzerinden hesaplanan en küçük “round one order key” değeri olarak belirlenir. |
| **DR-79 Snap Position** | “statement” kaydının “snap position” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “in effect” bayrağı etkin ise “sort order” alanı;<br>2. “first round one order key” alanı 0 değerinden büyük ise 100000 artı “first round one order key” alanı;<br>3. “holds” bayrağı etkin ise “concluded round” alanı çarpı 1000000 artı “sort order” alanı;<br>4. diğer tüm durumlarda 0. |
| **DR-80 First Fired Order Key** | “statement” kaydının “first fired order key” alanı, “statement” kaydıyla ilişkili, “fired unit” olarak işaretli olan “firings” kayıtları üzerinden hesaplanan en küçük “order key” değeri olarak belirlenir. |
| **DR-81 Subject Node Key** | “statement” kaydının “subject node key” alanı, “subject” alanı ile aynı değeri taşır. |
| **DR-82 Object Node Key** | “statement” kaydının “object node key” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “object thing” alanı boş ise “literal|”, ardından “object value” alanı, ardından “|”, ardından “property datatype” alanı;<br>2. diğer tüm durumlarda “object thing” alanı. |
| **DR-83 Object Thing Node Kind** | “statement” kaydının “object thing node kind” alanı, “object thing” alanı üzerinden bağlı kayıttan alınır. |
| **DR-84 Object Node Kind** | “statement” kaydının “object node kind” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “object thing” alanı boş ise “value”;<br>2. diğer tüm durumlarda “object thing node kind” alanı. |
| **DR-85 Object Value Node Label** | “statement” kaydının “object value node label” alanı, “property” alanı üzerinden bağlı kayıttan alınır. |
| **DR-86 Count of Violations As First** | “statement” kaydının “count of violations as first” alanı, “statement” kaydıyla ilişkili “disjoint checks” kayıtları üzerinden hesaplanan toplam “violation unit” değeri olarak belirlenir. |
| **DR-87 Count of Violations As Second** | “statement” kaydının “count of violations as second” alanı, “statement” kaydıyla ilişkili “disjoint checks” kayıtları üzerinden hesaplanan toplam “violation unit” değeri olarak belirlenir. |
| **DR-88 Is in Contradiction** | “statement” kaydı, “count of violations as first” alanı 0 değerinden büyük veya “count of violations as second” alanı 0 değerinden büyük ise “in contradiction” sayılır. |
| **DR-89 Count of Pending Firings** | “statement” kaydının “count of pending firings” alanı, “statement” kaydıyla ilişkili “firings” kayıtları üzerinden hesaplanan toplam “pending unit” değeri olarak belirlenir. |
| **DR-90 Pending Unit** | “statement” kaydının “pending unit” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “count of pending firings” alanı 0 değerinden büyük ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-91 Rule Enabled** | “firing” kaydının “rule enabled” alanı, “rule” alanı üzerinden bağlı kayıt “enabled” ise doğrudur. |
| **DR-92 Kind Wording** | “firing” kaydının “kind wording” alanı, “kind” alanı üzerinden bağlı kayıttan alınır. |
| **DR-93 Kind Sort Order** | “firing” kaydının “kind sort order” alanı, “kind” alanı üzerinden bağlı kayıttan alınır. |
| **DR-94 Target Subject Label** | “firing” kaydının “target subject label” alanı, “target” alanı üzerinden bağlı kayıttan alınır. |
| **DR-95 Target Property Label** | “firing” kaydının “target property label” alanı, “target” alanı üzerinden bağlı kayıttan alınır. |
| **DR-96 Target Object Text** | “firing” kaydının “target object text” alanı, “target” alanı üzerinden bağlı kayıttan alınır. |
| **DR-97 Target is Conclusion** | “firing” kaydının “target is conclusion” alanı, “target” alanı üzerinden bağlı kayıt “conclusion” ise doğrudur. |
| **DR-98 Target Subject Node Key** | “firing” kaydının “target subject node key” alanı, “target” alanı üzerinden bağlı kayıttan alınır. |
| **DR-99 Target Object Node Key** | “firing” kaydının “target object node key” alanı, “target” alanı üzerinden bağlı kayıttan alınır. |
| **DR-100 Target First Fired Order Key** | “firing” kaydının “target first fired order key” alanı, “target” alanı üzerinden bağlı kayıttan alınır. |
| **DR-101 First Words** | “firing” kaydının “first words” alanı, “first” alanı üzerinden bağlı kayıttan alınır. |
| **DR-102 Second Words** | “firing” kaydının “second words” alanı, “second” alanı üzerinden bağlı kayıttan alınır. |
| **DR-103 First is in Effect** | “firing” kaydının “first is in effect” alanı, “first” alanı üzerinden bağlı kayıt “in effect” ise doğrudur. |
| **DR-104 First Property** | “firing” kaydının “first property” alanı, “first” alanı üzerinden bağlı kayıttan alınır. |
| **DR-105 First Property Domain Class** | “firing” kaydının “first property domain class” alanı, “first” alanı üzerinden bağlı kayıttan alınır. |
| **DR-106 First Property Range Class** | “firing” kaydının “first property range class” alanı, “first” alanı üzerinden bağlı kayıttan alınır. |
| **DR-107 First Sort Order** | “firing” kaydının “first sort order” alanı, “first” alanı üzerinden bağlı kayıttan alınır. |
| **DR-108 Second is in Effect** | “firing” kaydının “second is in effect” alanı, “second” alanı üzerinden bağlı kayıt “in effect” ise doğrudur. |
| **DR-109 First Holds After Round1** | “firing” kaydının “first holds after round1” alanı, “first” alanı üzerinden bağlı kayıt “holds after round1” olarak işaretli ise doğrudur. |
| **DR-110 Second Holds After Round1** | “firing” kaydının “second holds after round1” alanı, “second” alanı üzerinden bağlı kayıt “holds after round1” olarak işaretli ise doğrudur. |
| **DR-111 First Holds After Round2** | “firing” kaydının “first holds after round2” alanı, “first” alanı üzerinden bağlı kayıt “holds after round2” olarak işaretli ise doğrudur. |
| **DR-112 Second Holds After Round2** | “firing” kaydının “second holds after round2” alanı, “second” alanı üzerinden bağlı kayıt “holds after round2” olarak işaretli ise doğrudur. |
| **DR-113 First Holds** | “firing” kaydının “first holds” alanı, “first” alanı üzerinden bağlı kayıt “holds” olarak işaretli ise doğrudur. |
| **DR-114 Second Holds** | “firing” kaydının “second holds” alanı, “second” alanı üzerinden bağlı kayıt “holds” olarak işaretli ise doğrudur. |
| **DR-115 Target Holds** | “firing” kaydının “target holds” alanı, “target” alanı üzerinden bağlı kayıt “holds” olarak işaretli ise doğrudur. |
| **DR-116 Target Property** | “firing” kaydının “target property” alanı, “target” alanı üzerinden bağlı kayıttan alınır. |
| **DR-117 Target Property is Out of Ontology** | “firing” kaydının “target property is out of ontology” alanı, “target” alanı üzerinden bağlı kayıt “out of ontology” ise doğrudur. |
| **DR-118 Applies** | “firing” kaydı, “rule enabled” bayrağı etkin ve “target property is out of ontology” bayrağı etkin değil ise “applies” koşulunu sağlamış sayılır. |
| **DR-119 First Snap Position** | “firing” kaydının “first snap position” alanı, “first” alanı üzerinden bağlı kayıttan alınır. |
| **DR-120 Second Snap Position** | “firing” kaydının “second snap position” alanı, “second” alanı üzerinden bağlı kayıttan alınır. |
| **DR-121 Fired in Round1 Unit** | “firing” kaydının “fired in round1 unit” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “applies” bayrağı etkin, “first is in effect” bayrağı etkin ve (“second” alanı boş veya “second is in effect” bayrağı etkin) ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-122 Fired in Round2 Unit** | “firing” kaydının “fired in round2 unit” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “applies” bayrağı etkin, “first holds after round1” bayrağı etkin ve (“second” alanı boş veya “second holds after round1” bayrağı etkin) ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-123 Fired in Round3 Unit** | “firing” kaydının “fired in round3 unit” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “applies” bayrağı etkin, “first holds after round2” bayrağı etkin ve (“second” alanı boş veya “second holds after round2” bayrağı etkin) ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-124 Round One Single Fired Unit** | “firing” kaydının “round one single fired unit” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “fired in round1 unit” alanı 1 değerine eşit ve “second” alanı boş ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-125 Round One Order Key** | “firing” kaydının “round one order key” alanı, “first sort order” alanı çarpı 10 artı “kind sort order” alanı olarak hesaplanır. |
| **DR-126 Pending Unit** | “firing” kaydının “pending unit” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “applies” bayrağı etkin, “first holds” bayrağı etkin, (“second” alanı boş veya “second holds” bayrağı etkin) ve “target holds” bayrağı etkin değil ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-127 Fired Unit** | “firing” kaydının “fired unit” alanı, “fired in round3 unit” alanı ile aynı değeri taşır. |
| **DR-128 Round** | “firing” kaydının “round” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “fired in round1 unit” alanı 1 değerine eşit ise 1;<br>2. “fired in round2 unit” alanı 1 değerine eşit ise 2;<br>3. “fired in round3 unit” alanı 1 değerine eşit ise 3;<br>4. diğer tüm durumlarda 0. |
| **DR-129 Order Key** | “firing” kaydının “order key” alanı, “round” alanı çarpı 1000000000000000 artı “first snap position” alanı çarpı 100000000 artı “kind sort order” alanı çarpı 10000000 artı “second” alanı boş ise 0, diğer tüm durumlarda “second snap position” alanı olarak hesaplanır. |
| **DR-130 Is Chosen** | “firing” kaydı, “fired unit” alanı 1 değerine eşit, “target is conclusion” bayrağı etkin ve “order key” alanı “target first fired order key” alanı değerine eşit ise “chosen” sayılır. |
| **DR-131 Card Text** | “firing” kaydının “card text” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “chosen” bayrağı etkin ise “Worked out by the ”, ardından “kind wording” alanı, ardından “ from “”, ardından “first words” alanı, ardından “””, ardından “kind” alanı “chain” değerine eşit veya “kind” alanı “transitive” değerine eşit ise “ and “”, ardından “second words” alanı, ardından “””, diğer tüm durumlarda “kind” alanı “domain” değerine eşit ise “ and “”, ardından “first property” alanı, ardından “ has domain ”, ardından “first property domain class” alanı, ardından “””, diğer tüm durumlarda “kind” alanı “range” değerine eşit ise “ and “”, ardından “first property” alanı, ardından “ has range ”, ardından “first property range class” alanı, ardından “””, diğer tüm durumlarda “ and “”, ardından “first property” alanı, ardından “ is a subproperty of ”, ardından “target property” alanı, ardından “””, ardından bir nokta;<br>2. diğer tüm durumlarda boş metin. ⚠︎ mekanik <!-- rulespeak:reword --> |
| **DR-132 Name** | “firing” kaydının “name” alanı, “firing ID” alanı ile aynı değeri taşır. |
| **DR-133 Rule Enabled** | “disjoint check” kaydının “rule enabled” alanı, “rule” alanı üzerinden bağlı kayıt “enabled” ise doğrudur. |
| **DR-134 First Holds** | “disjoint check” kaydının “first holds” alanı, “first” alanı üzerinden bağlı kayıt “holds” olarak işaretli ise doğrudur. |
| **DR-135 Second Holds** | “disjoint check” kaydının “second holds” alanı, “second” alanı üzerinden bağlı kayıt “holds” olarak işaretli ise doğrudur. |
| **DR-136 Subject Label** | “disjoint check” kaydının “subject label” alanı, “first” alanı üzerinden bağlı kayıttan alınır. |
| **DR-137 Object Label** | “disjoint check” kaydının “object label” alanı, “first” alanı üzerinden bağlı kayıttan alınır. |
| **DR-138 Violation Unit** | “disjoint check” kaydının “violation unit” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “rule enabled” bayrağı etkin, “first holds” bayrağı etkin ve “second holds” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-139 Alarm Text** | “disjoint check” kaydının “alarm text” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “violation unit” alanı 1 değerine eşit ise “Contradiction found. ”, ardından “subject label” alanı, ardından “ is recorded as both parent and spouse of ”, ardından “object label” alanı, ardından “. Check those facts and the selected disjoint rule.”;<br>2. diğer tüm durumlarda boş metin. |
| **DR-140 Name** | “disjoint check” kaydının “name” alanı, “disjoint check ID” alanı ile aynı değeri taşır. |
| **DR-141 Name** | “vocabulary” kaydının “name” alanı, “label” alanı ile aynı değeri taşır. |
| **DR-142 Namespace** | “vocabulary link” kaydının “namespace” alanı, “vocabulary” alanı üzerinden bağlı kayıttan alınır. |
| **DR-143 Thing Label** | “vocabulary link” kaydının “thing label” alanı, “thing” alanı üzerinden bağlı kayıttan alınır. |
| **DR-144 Property Label** | “vocabulary link” kaydının “property label” alanı, “property” alanı üzerinden bağlı kayıttan alınır. |
| **DR-145 Curie** | “vocabulary link” kaydının “curie” alanı, “vocabulary” alanı, ardından “:”, ardından “local name” alanı olarak hesaplanır. |
| **DR-146 Term Label** | “vocabulary link” kaydının “term label” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “thing” alanı boş ise “property label” alanı;<br>2. diğer tüm durumlarda “thing label” alanı. |
| **DR-147 Name** | “vocabulary link” kaydının “name” alanı, “term label” alanı, ardından bir boşluk, ardından “relation” alanı, ardından bir boşluk, ardından “curie” alanı olarak hesaplanır. |
| **DR-148 Name** | “scenario” kaydının “name” alanı, “label” alanı ile aynı değeri taşır. |
| **DR-149 Graph Has Facts to Add** | “scenario” kaydının “graph has facts to add” alanı, “graph” alanı üzerinden bağlı kayıt “facts to add” sahibi ise doğrudur. |
| **DR-150 Is Available** | “scenario” kaydı, “fact baseline” alanı “next” değerine eşit değil veya “graph has facts to add” bayrağı etkin ise “available” sayılır. |
| **DR-151 Name** | “scenario fact change” kaydının “name” alanı, “scenario fact change ID” alanı ile aynı değeri taşır. |
| **DR-152 Name** | “scenario rule setting” kaydının “name” alanı, “scenario rule setting ID” alanı ile aynı değeri taşır. |
| **DR-153 Name** | “scenario pick” kaydının “name” alanı, “scenario pick ID” alanı ile aynı değeri taşır. |
| **DR-154 Name** | “scenario departure” kaydının “name” alanı, “scenario departure ID” alanı ile aynı değeri taşır. |
| **DR-155 Name** | “node layout” kaydının “name” alanı, “node layout ID” alanı ile aynı değeri taşır. |
| **DR-156 Name** | “layout slot” kaydının “name” alanı, “layout slot ID” alanı ile aynı değeri taşır. |
| **DR-157 Name** | “page text” kaydının “name” alanı, “page text ID” alanı ile aynı değeri taşır. |
| **DR-158 Name** | “engine” kaydının “name” alanı, “label” alanı ile aynı değeri taşır. |
| **DR-159 Name** | “rulebook tool” kaydının “name” alanı, “label” alanı ile aynı değeri taşır. |
| **DR-160 Name** | “stop” kaydının “name” alanı, “label” alanı ile aynı değeri taşır. |
| **DR-161 Name** | “rulebook version” kaydının “name” alanı, “v”, ardından “number” alanı olarak hesaplanır. |
| **DR-162 Name** | “rulebook edit” kaydının “name” alanı, “table name” alanı, ardından bir boşluk, ardından “row key” alanı olarak hesaplanır. |
| **DR-163 Name** | “app user” kaydının “name” alanı, “display name” alanı ile aynı değeri taşır. |
| **DR-164 Name** | “app role” kaydının “name” alanı, “title” alanı ile aynı değeri taşır. |
| **DR-165 Name** | “town” kaydının “name” alanı, “label” alanı ile aynı değeri taşır. |

## 5 Şemaya İzlenebilirlik

_İfade sütunu, kuralın Dokümantasyon gösterimindeki tanımıdır —
kural kitabının sakladığı mantığın aynısı, iş okuru için yazılmış biçimiyle._

| Şema öğesi | Tür | İfade |
|----------------|------|------------|
| **Graphs.Name** | formül | `Label` |
| **Graphs.CountOfStatedFacts** | özet | `Sum(Statements.InEffectUnit via Graph)` |
| **Graphs.CountOfConclusions** | özet | `Sum(Statements.ConclusionUnit via Graph)` |
| **Graphs.CountOfViolations** | özet | `Sum(DisjointChecks.ViolationUnit via Graph)` |
| **Graphs.IsConsistent** | formül | `CountOfViolations = 0` |
| **Graphs.CountOfPendingConclusions** | özet | `Sum(Statements.PendingUnit via Graph)` |
| **Graphs.IsComplete** | formül | `CountOfPendingConclusions = 0` |
| **Graphs.ConclusionsMessage** | formül | `If(CountOfConclusions = 0, NoConclusionsText, "")` |
| **Graphs.CountOfFactsToAdd** | özet | `Sum(Statements.ListedOffUnit via Graph)` |
| **Graphs.HasFactsToAdd** | formül | `CountOfFactsToAdd > 0` |
| **Graphs.NextFactSortOrder** | özet | `Min(Statements.SortOrder via Graph)` |
| **Graphs.MaxActivationSeq** | özet | `Max(Statements.ActivationSeq via Graph)` |
| **Graphs.NextActivationSeq** | formül | `MaxActivationSeq + 1` |
| **Graphs.MaxListedSortOrder** | özet | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextListedSortOrder** | formül | `MaxListedSortOrder + 1` |
| **Graphs.MaxSortOrder** | özet | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextCandidateSortOrder** | formül | `MaxSortOrder + 1` |
| **Rules.Name** | formül | `Label` |
| **FiringKinds.Name** | formül | `Wording` |
| **FiringKinds.RuleEnabled** | arama | `Lookup(Rules.IsEnabled via Rule)` |
| **Things.PortraitName** | arama | `Lookup(Portraits.DisplayName via Portrait)` |
| **Things.PortraitPage** | arama | `Lookup(Portraits.Page via Portrait)` |
| **Things.PortraitImage** | arama | `Lookup(Portraits.Image via Portrait)` |
| **Things.Name** | formül | `Label` |
| **Things.NodeKey** | formül | `ThingId` |
| **Things.CountOfChildren** | özet | `Sum(Statements.ParentUnit via Subject)` |
| **Things.CountOfGrandchildren** | özet | `Sum(Statements.GrandparentUnit via Subject)` |
| **Things.CountOfDescendants** | özet | `Sum(Statements.AncestorUnit via Subject)` |
| **Things.CountAsPlace** | özet | `Sum(Statements.PlaceUnit via ObjectThing)` |
| **Things.CountAsSubject** | özet | `Sum(Statements.HoldsUnit via Subject)` |
| **Things.CountAsObject** | özet | `Sum(Statements.HoldsUnit via ObjectThing)` |
| **Things.IsInGraph** | formül | `Or(CountAsSubject > 0, CountAsObject > 0)` |
| **Things.NodeKind** | formül | `If(Kind = "", "", If(Kind = "class", "class", If(CountAsPlace > 0, "place", "person")))` |
| **Portraits.Name** | formül | `DisplayName` |
| **PortraitAliases.Name** | formül | `PortraitAliasId` |
| **Properties.Name** | formül | `Label` |
| **PropertyAxioms.Name** | formül | `PropertyAxiomId` |
| **Statements.SubjectLabel** | arama | `Lookup(Things.Label via Subject)` |
| **Statements.PropertyLabel** | arama | `Lookup(Properties.Label via Property)` |
| **Statements.ObjectLabel** | arama | `Lookup(Things.Label via ObjectThing)` |
| **Statements.PropertyDatatype** | arama | `Lookup(Properties.Datatype via Property)` |
| **Statements.PropertyHasOneCurrentValue** | arama | `Lookup(Properties.HasOneCurrentValue via Property)` |
| **Statements.PropertyIsOutOfOntology** | arama | `Lookup(Properties.IsOutOfOntology via Property)` |
| **Statements.PropertyDomainClass** | arama | `Lookup(Properties.DomainClass via Property)` |
| **Statements.PropertyRangeClass** | arama | `Lookup(Properties.RangeClass via Property)` |
| **Statements.LiteralQuote** | arama | `Lookup(Graphs.LiteralQuote via Graph)` |
| **Statements.LiteralTypeMarker** | arama | `Lookup(Graphs.LiteralTypeMarker via Graph)` |
| **Statements.BuiltInSourceText** | arama | `Lookup(Graphs.BuiltInSourceText via Graph)` |
| **Statements.UserSourceText** | arama | `Lookup(Graphs.UserSourceText via Graph)` |
| **Statements.NextFactSortOrder** | arama | `Lookup(Graphs.NextFactSortOrder via Graph)` |
| **Statements.IsLiteral** | formül | `ObjectThing = ""` |
| **Statements.ObjectText** | formül | `If(ObjectThing = "", ObjectValue, ObjectLabel)` |
| **Statements.Name** | formül | `Concat(SubjectLabel, " ", PropertyLabel, " ", ObjectText)` |
| **Statements.Words** | formül | `Concat(SubjectLabel, " ", PropertyLabel, " ", If(ObjectThing = "", Concat(LiteralQuote, ObjectValue, LiteralQuote, LiteralTypeMarker, PropertyDatatype), ObjectLabel))` |
| **Statements.Source** | formül | `If(IsBuiltIn, BuiltInSourceText, UserSourceText)` |
| **Statements.SubjectPropertyKey** | formül | `Concat(Subject, "\|", Property)` |
| **Statements.LatestSiblingActivationSeq** | özet | `Max(Statements.ActivationSeq via SubjectPropertyKey)` |
| **Statements.IsInEffectWhenStated** | formül | `And(ActivationSeq > 0, Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.IsInEffect** | formül | `And(IsStated, Not(PropertyIsOutOfOntology), Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.ListedUnit** | formül | `If(IsListed, 1, 0)` |
| **Statements.InEffectUnit** | formül | `If(IsInEffect, 1, 0)` |
| **Statements.ListedOffUnit** | formül | `If(And(IsListed, Not(IsInEffect)), 1, 0)` |
| **Statements.IsNextToAdd** | formül | `And(ListedOffUnit = 1, SortOrder = NextFactSortOrder)` |
| **Statements.CountOfFiringsInRound1** | özet | `Sum(Firings.FiredInRound1Unit via Target)` |
| **Statements.HoldsAfterRound1** | formül | `If(Or(IsInEffect, CountOfFiringsInRound1 > 0), True())` |
| **Statements.CountOfFiringsInRound2** | özet | `Sum(Firings.FiredInRound2Unit via Target)` |
| **Statements.HoldsAfterRound2** | formül | `If(Or(IsInEffect, CountOfFiringsInRound2 > 0), True())` |
| **Statements.CountOfFiringsInRound3** | özet | `Sum(Firings.FiredInRound3Unit via Target)` |
| **Statements.Holds** | formül | `If(Or(IsInEffect, CountOfFiringsInRound3 > 0), True())` |
| **Statements.IsConclusion** | formül | `If(And(Holds, Not(IsInEffect)), True())` |
| **Statements.HoldsUnit** | formül | `If(Holds, 1, 0)` |
| **Statements.ConclusionUnit** | formül | `If(IsConclusion, 1, 0)` |
| **Statements.ConcludedRound** | formül | `If(IsInEffect, 0, If(HoldsAfterRound1, 1, If(HoldsAfterRound2, 2, If(Holds, 3, 0))))` |
| **Statements.AncestorUnit** | formül | `If(And(Holds, Property = "isAncestorOf"), 1, 0)` |
| **Statements.ParentUnit** | formül | `If(And(Holds, Property = "isParentOf"), 1, 0)` |
| **Statements.GrandparentUnit** | formül | `If(And(Holds, Property = "isGrandparentOf"), 1, 0)` |
| **Statements.PlaceUnit** | formül | `If(And(Holds, Property = "attends"), 1, 0)` |
| **Statements.FirstRoundOneOrderKey** | özet | `Min(Firings.RoundOneOrderKey via Target)` |
| **Statements.SnapPosition** | formül | `If(IsInEffect, SortOrder, If(FirstRoundOneOrderKey > 0, 100000 + FirstRoundOneOrderKey, If(Holds, ConcludedRound * 1000000 + SortOrder, 0)))` |
| **Statements.FirstFiredOrderKey** | özet | `Min(Firings.OrderKey via Target)` |
| **Statements.SubjectNodeKey** | formül | `Subject` |
| **Statements.ObjectNodeKey** | formül | `If(ObjectThing = "", Concat("literal\|", ObjectValue, "\|", PropertyDatatype), ObjectThing)` |
| **Statements.ObjectThingNodeKind** | arama | `Lookup(Things.NodeKind via ObjectThing)` |
| **Statements.ObjectNodeKind** | formül | `If(ObjectThing = "", "value", ObjectThingNodeKind)` |
| **Statements.ObjectValueNodeLabel** | arama | `Lookup(Properties.ValueNodeLabel via Property)` |
| **Statements.CountOfViolationsAsFirst** | özet | `Sum(DisjointChecks.ViolationUnit via First)` |
| **Statements.CountOfViolationsAsSecond** | özet | `Sum(DisjointChecks.ViolationUnit via Second)` |
| **Statements.IsInContradiction** | formül | `Or(CountOfViolationsAsFirst > 0, CountOfViolationsAsSecond > 0)` |
| **Statements.CountOfPendingFirings** | özet | `Sum(Firings.PendingUnit via Target)` |
| **Statements.PendingUnit** | formül | `If(CountOfPendingFirings > 0, 1, 0)` |
| **Firings.RuleEnabled** | arama | `Lookup(Rules.IsEnabled via Rule)` |
| **Firings.KindWording** | arama | `Lookup(FiringKinds.Wording via Kind)` |
| **Firings.KindSortOrder** | arama | `Lookup(FiringKinds.SortOrder via Kind)` |
| **Firings.TargetSubjectLabel** | arama | `Lookup(Statements.SubjectLabel via Target)` |
| **Firings.TargetPropertyLabel** | arama | `Lookup(Statements.PropertyLabel via Target)` |
| **Firings.TargetObjectText** | arama | `Lookup(Statements.ObjectText via Target)` |
| **Firings.TargetIsConclusion** | arama | `Lookup(Statements.IsConclusion via Target)` |
| **Firings.TargetSubjectNodeKey** | arama | `Lookup(Statements.SubjectNodeKey via Target)` |
| **Firings.TargetObjectNodeKey** | arama | `Lookup(Statements.ObjectNodeKey via Target)` |
| **Firings.TargetFirstFiredOrderKey** | arama | `Lookup(Statements.FirstFiredOrderKey via Target)` |
| **Firings.FirstWords** | arama | `Lookup(Statements.Words via First)` |
| **Firings.SecondWords** | arama | `Lookup(Statements.Words via Second)` |
| **Firings.FirstIsInEffect** | arama | `Lookup(Statements.IsInEffect via First)` |
| **Firings.FirstProperty** | arama | `Lookup(Statements.Property via First)` |
| **Firings.FirstPropertyDomainClass** | arama | `Lookup(Statements.PropertyDomainClass via First)` |
| **Firings.FirstPropertyRangeClass** | arama | `Lookup(Statements.PropertyRangeClass via First)` |
| **Firings.FirstSortOrder** | arama | `Lookup(Statements.SortOrder via First)` |
| **Firings.SecondIsInEffect** | arama | `Lookup(Statements.IsInEffect via Second)` |
| **Firings.FirstHoldsAfterRound1** | arama | `Lookup(Statements.HoldsAfterRound1 via First)` |
| **Firings.SecondHoldsAfterRound1** | arama | `Lookup(Statements.HoldsAfterRound1 via Second)` |
| **Firings.FirstHoldsAfterRound2** | arama | `Lookup(Statements.HoldsAfterRound2 via First)` |
| **Firings.SecondHoldsAfterRound2** | arama | `Lookup(Statements.HoldsAfterRound2 via Second)` |
| **Firings.FirstHolds** | arama | `Lookup(Statements.Holds via First)` |
| **Firings.SecondHolds** | arama | `Lookup(Statements.Holds via Second)` |
| **Firings.TargetHolds** | arama | `Lookup(Statements.Holds via Target)` |
| **Firings.TargetProperty** | arama | `Lookup(Statements.Property via Target)` |
| **Firings.TargetPropertyIsOutOfOntology** | arama | `Lookup(Statements.PropertyIsOutOfOntology via Target)` |
| **Firings.Applies** | formül | `And(RuleEnabled, Not(TargetPropertyIsOutOfOntology))` |
| **Firings.FirstSnapPosition** | arama | `Lookup(Statements.SnapPosition via First)` |
| **Firings.SecondSnapPosition** | arama | `Lookup(Statements.SnapPosition via Second)` |
| **Firings.FiredInRound1Unit** | formül | `If(And(Applies, FirstIsInEffect, Or(Second = "", SecondIsInEffect)), 1, 0)` |
| **Firings.FiredInRound2Unit** | formül | `If(And(Applies, FirstHoldsAfterRound1, Or(Second = "", SecondHoldsAfterRound1)), 1, 0)` |
| **Firings.FiredInRound3Unit** | formül | `If(And(Applies, FirstHoldsAfterRound2, Or(Second = "", SecondHoldsAfterRound2)), 1, 0)` |
| **Firings.RoundOneSingleFiredUnit** | formül | `If(And(FiredInRound1Unit = 1, Second = ""), 1, 0)` |
| **Firings.RoundOneOrderKey** | formül | `FirstSortOrder * 10 + KindSortOrder` |
| **Firings.PendingUnit** | formül | `If(And(Applies, FirstHolds, Or(Second = "", SecondHolds), Not(TargetHolds)), 1, 0)` |
| **Firings.FiredUnit** | formül | `FiredInRound3Unit` |
| **Firings.Round** | formül | `If(FiredInRound1Unit = 1, 1, If(FiredInRound2Unit = 1, 2, If(FiredInRound3Unit = 1, 3, 0)))` |
| **Firings.OrderKey** | formül | `Round * 1000000000000000 + FirstSnapPosition * 100000000 + KindSortOrder * 10000000 + If(Second = "", 0, SecondSnapPosition)` |
| **Firings.IsChosen** | formül | `And(FiredUnit = 1, TargetIsConclusion, OrderKey = TargetFirstFiredOrderKey)` |
| **Firings.CardText** | formül | `If(IsChosen, Concat("Worked out by the ", KindWording, " from “", FirstWords, "”", If(Or(Kind = "chain", Kind = "transitive"), Concat(" and “", SecondWords, "”"), If(Kind = "domain", Concat(" and “", FirstProperty, " has domain ", FirstPropertyDomainClass, "”"), If(Kind = "range", Concat(" and “", FirstProperty, " has range ", FirstPropertyRangeClass, "”"), If(Kind = "subproperty", Concat(" and “", FirstProperty, " is a subproperty of ", TargetProperty, "”"), "")))), "."), "")` |
| **Firings.Name** | formül | `FiringId` |
| **DisjointChecks.RuleEnabled** | arama | `Lookup(Rules.IsEnabled via Rule)` |
| **DisjointChecks.FirstHolds** | arama | `Lookup(Statements.Holds via First)` |
| **DisjointChecks.SecondHolds** | arama | `Lookup(Statements.Holds via Second)` |
| **DisjointChecks.SubjectLabel** | arama | `Lookup(Statements.SubjectLabel via First)` |
| **DisjointChecks.ObjectLabel** | arama | `Lookup(Statements.ObjectLabel via First)` |
| **DisjointChecks.ViolationUnit** | formül | `If(And(RuleEnabled, FirstHolds, SecondHolds), 1, 0)` |
| **DisjointChecks.AlarmText** | formül | `If(ViolationUnit = 1, Concat("Contradiction found. ", SubjectLabel, " is recorded as both parent and spouse of ", ObjectLabel, ". Check those facts and the selected disjoint rule."), "")` |
| **DisjointChecks.Name** | formül | `DisjointCheckId` |
| **Vocabularies.Name** | formül | `Label` |
| **VocabularyLinks.Namespace** | arama | `Lookup(Vocabularies.Namespace via Vocabulary)` |
| **VocabularyLinks.ThingLabel** | arama | `Lookup(Things.Label via Thing)` |
| **VocabularyLinks.PropertyLabel** | arama | `Lookup(Properties.Label via Property)` |
| **VocabularyLinks.Curie** | formül | `Concat(Vocabulary, ":", LocalName)` |
| **VocabularyLinks.TermLabel** | formül | `If(Thing = "", PropertyLabel, ThingLabel)` |
| **VocabularyLinks.Name** | formül | `Concat(TermLabel, " ", Relation, " ", Curie)` |
| **Scenarios.Name** | formül | `Label` |
| **Scenarios.GraphHasFactsToAdd** | arama | `Lookup(Graphs.HasFactsToAdd via Graph)` |
| **Scenarios.IsAvailable** | formül | `Or(FactBaseline <> "next", GraphHasFactsToAdd)` |
| **ScenarioFactChanges.Name** | formül | `ScenarioFactChangeId` |
| **ScenarioRuleSettings.Name** | formül | `ScenarioRuleSettingId` |
| **ScenarioPicks.Name** | formül | `ScenarioPickId` |
| **ScenarioDepartures.Name** | formül | `ScenarioDepartureId` |
| **NodeLayouts.Name** | formül | `NodeLayoutId` |
| **LayoutSlots.Name** | formül | `LayoutSlotId` |
| **PageTexts.Name** | formül | `PageTextId` |
| **Engines.Name** | formül | `Label` |
| **RulebookTools.Name** | formül | `Label` |
| **Stops.Name** | formül | `Label` |
| **RulebookVersions.Name** | formül | `Concat("v", Number)` |
| **RulebookEdits.Name** | formül | `Concat(TableName, " ", RowKey)` |
| **AppUsers.Name** | formül | `DisplayName` |
| **AppRoles.Name** | formül | `Title` |
| **Towns.Name** | formül | `Label` |

---

> **RuleSpeak®** — **Ronald G. Ross** tarafından geliştirilen, **SBVR** kurallarına uyan bildirimsel iş kuralı gösterimi — yakında geliyor. O zamana kadar bu sayfa olağan dokümantasyonu gösterir. [www.RonRoss.info](https://www.RonRoss.info)
