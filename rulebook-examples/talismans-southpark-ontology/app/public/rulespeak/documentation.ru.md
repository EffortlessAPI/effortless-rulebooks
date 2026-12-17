# 📘 Talisman's South Park ontology explainer — Документация

_Jessica Talisman's South Park Ontology Explainer, as a rulebook: the page's ten facts, five rule switches, property wiring, provenance wording and current-value policy are rows, and every conclusion is a formula. Every rule is applied to everything known, six times over, the way her page's own reasoner loops; the rulebook then counts what a seventh round would add (Graphs.IsComplete), so a conclusion it did not reach is reported and never passed over. This rebuild added two rules (Subproperty, Transitive), the ancestor property and the links to outside vocabularies. Every fact that could hold over the cast is a candidate row; app/lib/candidates.mjs writes the candidates when a thing, value or property is added._

> Декларативные бизнес-правила, построенные из книги правил. Каждое утверждение
> выражает истину предметной области — это не процедура и не императив.
> Формулы книги правил — единственный источник истины; этот документ — их
> прочтение на простом языке.

## 1 Бизнес-словарь

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Graph** | The explainer page as one graph: its wording variables and its totals. | — |
| Label | Определённый атрибут. | _Display name of the graph._ |
| Literal Quote | Определённый атрибут. | _The quote mark written around a literal value in a fact's wording._ |
| Literal Type Marker | Определённый атрибут. | _The marker written between a literal value and its datatype, as in Turtle._ |
| Built in Source Text | Определённый атрибут. | _Source line shown for a fact the page states as a teaching example._ |
| User Source Text | Определённый атрибут. | _Source line shown for a fact the reader stated._ |
| No Conclusions Text | Определённый атрибут. | _Message shown when the selected facts and rules add no conclusion._ |
| Rounds | Определённый атрибут. | _How many times over every rule is applied (tools/set-rounds.py writes the fields of each round and this number)._ |
| Big School Min Size | Определённый атрибут. | _How many students a school needs to be a big school (the town reads it: a big school has at least this many). A setting of the world, never a line of code; the town model holds the same number in its Reasoning table._ |
| Big School is on | Истинно, когда пустая строка. | _The town's switch of the defined class Big school; carried to the town's Reasoning.BigSchoolIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Big School Student is on | Истинно, когда пустая строка. | _The town's switch of the defined class At a big school; carried to the town's Reasoning.BigSchoolStudentIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Empty Building is on | Истинно, когда пустая строка. | _The town's switch of the defined class Empty building; carried to the town's Reasoning.EmptyBuildingIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Street Friends Play is on | Истинно, когда пустая строка. | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Juggler is on | Истинно, когда пустая строка. | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Sibling Fights is on | Истинно, когда пустая строка. | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Favorite Color is on | Истинно, когда пустая строка. | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Address is on | Истинно, когда пустая строка. | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Student Cap is on | Истинно, когда пустая строка. | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Go to School is on | Истинно, когда пустая строка. | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Big School is on | Истинно, когда пустая строка. | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street School Bus is on | Истинно, когда пустая строка. | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Empty School is on | Истинно, когда пустая строка. | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Speed | Определённый атрибут. | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version._ |
| Street Note is Closed | Истинно, когда пустая строка. | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version._ |
| Name | Совпадает с label. | _Order 1. Display name of the graph._ |
| Count of Stated Facts | Сумма «in effect unit» по записям «statements», связанным с graph. | _Order 5. Facts that are switched on and in effect._ |
| Count of Conclusions | Сумма «conclusion unit» по записям «statements», связанным с graph. | _Order 18. Facts that hold only because an enabled rule concluded them._ |
| Count of Violations | Сумма «violation unit» по записям «disjoint checks», связанным с graph. | _Order 18. Disjointness checks that found both links between the same pair._ |
| Is Consistent | Истинно, когда count of violations равно 0. | _Order 19. True when no enabled disjointness rule is violated._ |
| Count of Pending Conclusions | Сумма «pending unit» по записям «statements», связанным с graph. | _Order 20. Facts the rules that are on conclude and three rounds did not reach._ |
| Is Complete | Истинно, когда count of pending conclusions равно 0. | _Order 21. True when nothing is left to conclude: no rule that is on has premises that hold and a conclusion that does not. The facts that hold are then exactly what the stated facts and those rules entail._ |
| Conclusions Message | Определяется по приоритету: no conclusions text, если count of conclusions равно 0; во всех остальных случаях — пустая строка. | _Order 19. The empty-state message for the conclusions panel, blank when there are conclusions._ |
| Count of Facts to Add | Сумма «listed off unit» по записям «statements», связанным с graph. | _Order 5. Listed facts that are not in effect; the Add next fact button is enabled while this is above zero._ |
| Has Facts to Add | Истинно, когда count of facts to add больше 0. | _Order 6. True while some listed fact can still be added._ |
| Next Fact Sort Order | Наименьшее значение «sort order» по записям «statements» (graph), которые являются «listed off unit». | _Order 5. List position of the first listed fact that is not in effect._ |
| Max Activation Seq | Наибольшее значение «activation seq» по записям «statements», связанным с graph. | _Order 1. Highest activation number used so far._ |
| Next Activation Seq | Вычисляется как max activation seq плюс 1. | _Order 2. The activation number the next switched-on fact takes._ |
| Max Listed Sort Order | Наибольшее значение «sort order» по записям «statements» (graph), которые являются «listed unit». | _Order 2. Highest list position among listed facts._ |
| Next Listed Sort Order | Вычисляется как max listed sort order плюс 1. | _Order 3. The list position a newly added fact takes._ |
| Max Sort Order | Наибольшее значение «sort order» по записям «statements», связанным с graph. | _Order 1. Highest sort order of any fact, listed or candidate._ |
| Next Candidate Sort Order | Вычисляется как max sort order плюс 1. | _Order 2. The sort order a new candidate fact, or a fact removed from the list, takes._ |

<details open>
<summary>Примеры данных</summary>

| Label | Literal Quote | Literal Type Marker | Built in Source Text | User Source Text | No Conclusions Text | Rounds | Big School Min Size | Big School is on | Big School Student is on | Empty Building is on | Street Friends Play is on | Street Juggler is on | Street Sibling Fights is on | Street Favorite Color is on | Street Address is on | Street Student Cap is on | Street Go to School is on | Street Big School is on | Street School Bus is on | Street Empty School is on | Street Speed | Street Note is Closed | Name ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Violations ƒ | Is Consistent ƒ | Count of Pending Conclusions ƒ | Is Complete ƒ | Conclusions Message ƒ | Count of Facts to Add ƒ | Has Facts to Add ƒ | Next Fact Sort Order ƒ | Max Activation Seq ƒ | Next Activation Seq ƒ | Max Listed Sort Order ƒ | Next Listed Sort Order ƒ | Max Sort Order ƒ | Next Candidate Sort Order ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| South Park | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | These facts and selected rules add no further conclusions. Try another fact or rule. | 3 | 2 | true | true | true | true | true | true | true | true | true | true | true | true | true | 2 | true | South Park | 10 | 8 | 0 | true | 0 | true | — | 10 | true | 7 | 23 | 24 | 23 | 24 | 100467 | 100468 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Rule** | The rule switches: the five of her page, and the two this rebuild added (IsAddition). | — |
| Label | Определённый атрибут. | _The rule's name on the page._ |
| Explanation | Определённый атрибут. | _The rule's one-line explanation on the page._ |
| Is Enabled | Истинно, когда пустая строка. | _The rule's checkbox._ |
| Sort Order | Определённый атрибут. | _Position in the rule list._ |
| Is Addition | Истинно, когда пустая строка. | _TRUE for a rule this rebuild added. Her page has the five where it is FALSE, and shows no other._ |
| Name | Совпадает с label. | _Order 1. The rule's name._ |

<details open>
<summary>Примеры данных</summary>

| Label | Explanation | Is Enabled | Sort Order | Is Addition | Name ƒ |
|---|---|---|---|---|---|
| Inverse | A parent link also gives a child link between the same two people. | true | 1 | false | Inverse |
| Symmetric | A friend link or a spouse link is true for both people. | true | 2 | false | Symmetric |
| Property chain | A parent of a parent is a grandparent. | false | 4 | false | Property chain |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Firing Kind** | The ways a rule can apply. Domain and range belong to one rule but are worded apart; 'disjoint' names the rule the disjointness checks answer to; 'subproperty' and 'transitive' are the two kinds this rebuild added. | — |
| Rule | Определённый атрибут. | _The rule switch this kind belongs to._ |
| Wording | Определённый атрибут. | _How a conclusion card names the rule, as in 'Worked out by the inverse rule'._ |
| Sort Order | Определённый атрибут. | _Order in which the page's reasoner tries the kinds for one fact._ |
| Name | Совпадает с wording. | _Order 1. The kind's wording._ |
| Rule Enabled | Истинно, когда связанный «rule» является «enabled». | _Order 1. Whether the owning rule is switched on._ |

<details open>
<summary>Примеры данных</summary>

| Wording | Sort Order | Name ƒ | Rule Enabled ƒ |
|---|---|---|---|
| inverse rule | 1 | inverse rule | true |
| symmetric rule | 2 | symmetric rule | true |
| property chain rule | 3 | property chain rule | false |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Thing** | Every individual and class the page can draw. | — |
| Label | Определённый атрибут. | _The name the page shows._ |
| Kind | Определённый атрибут. | _'individual' or 'class'._ |
| Sort Order | Определённый атрибут. | _Position in the cast._ |
| Portrait | Определённый атрибут. | _The portrait drawn for this thing; set when its name matches a portrait alias._ |
| Sub Class of | Определённый атрибут. | _For a class: the ThingId of the broader class it is a kind of (rdfs:subClassOf). With the Subclass rule on, a member of this class is concluded to be a member of that one. Blank for an individual, and for a class that is a kind of nothing named here._ |
| Portrait Name | «display name» связанного «portrait». | _Order 1. The name on the portrait's Fandom page._ |
| Portrait Page | Берётся из связанного «portrait». | _Order 1. The Fandom page credited for the portrait._ |
| Portrait Image | Берётся из связанного «portrait». | _Order 1. The original Fandom image._ |
| Name | Совпадает с label. | _Order 1. The thing's name._ |
| Node Key | Совпадает с thing ID. | _Order 1. The key the graph draws this thing under._ |
| Count of Children | Сумма «parent unit» по записям «statements», связанным с thing. | _Order 17. People this thing is a parent of, stated or concluded._ |
| Count of Grandchildren | Сумма «grandparent unit» по записям «statements», связанным с thing. | _Order 17. People this thing is a grandparent of._ |
| Count of Descendants | Сумма «ancestor unit» по записям «statements», связанным с thing. | _Order 17. People this thing is an ancestor of._ |
| Count As Place | Сумма «place unit» по записям «statements», связанным с thing. | _Order 17. Holding attends facts whose object is this thing._ |
| Count As Subject | Сумма «holds unit» по записям «statements», связанным с thing. | _Order 17. Holding facts about this thing._ |
| Count As Object | Сумма «holds unit» по записям «statements», связанным с thing. | _Order 17. Holding facts that point at this thing._ |
| Is in Graph | Истинно, когда выполняется хотя бы одно из следующего: count as subject больше 0 или count as object больше 0. | _Order 18. True when the graph draws this thing._ |
| Node Kind | Определяется по приоритету: пустая строка, если kind пусто; «class», если kind равно «class»; «place», если count as place больше 0; во всех остальных случаях — «person». | _Order 18. How the graph draws the thing: a class, a place someone attends, or a person._ |

<details open>
<summary>Примеры данных</summary>

| Label | Kind | Sort Order | Sub Class of | Portrait Name ƒ | Portrait Page ƒ | Portrait Image ƒ | Name ƒ | Node Key ƒ | Count of Children ƒ | Count of Grandchildren ƒ | Count of Descendants ƒ | Count As Place ƒ | Count As Subject ƒ | Count As Object ƒ | Is in Graph ƒ | Node Kind ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy | individual | 2 | — | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | Randy | Randy | 2 | 0 | 0 | 0 | 3 | 3 | true | person |
| Sharon | individual | 4 | — | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | Sharon | Sharon | 0 | 0 | 0 | 0 | 1 | 1 | true | person |
| Stan | individual | 3 | — | Stan Marsh | https://southpark.fandom.com/wiki/Stan_Marsh | https://static.wikia.nocookie.net/southpark/images/c/c6/Stan-marsh-0.png/revision/latest | Stan | Stan | 0 | 0 | 0 | 0 | 7 | 2 | true | person |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Portrait** | The page's Fandom portraits, including those for characters a reader may add. | — |
| Display Name | Определённый атрибут. | _The name on the portrait's Fandom page._ |
| Page | Определённый атрибут. | _The Fandom page credited for the portrait._ |
| Image | Определённый атрибут. | _The original Fandom image._ |
| Sort Order | Определённый атрибут. | _Position in the credits._ |
| Name | Совпадает с display name. | _Order 1. The portrait's name._ |

<details open>
<summary>Примеры данных</summary>

| Display Name | Page | Image | Sort Order | Name ƒ |
|---|---|---|---|---|
| Marvin Marsh | https://southpark.fandom.com/wiki/Marvin_Marsh | https://static.wikia.nocookie.net/southpark/images/d/db/Marsh-family-grandpa-marsh-w-purple-blanket.png/revision/latest | 1 | Marvin Marsh |
| Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | 2 | Randy Marsh |
| Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | 3 | Sharon Marsh |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Portrait Aliase** | The names a portrait answers to. A new thing whose name matches an alias gets that portrait. | — |
| Portrait | Определённый атрибут. | _The portrait this name selects._ |
| Name | Совпадает с portrait alias ID. | _Order 1. The alias._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ |
|---|
| marvin |
| marvin marsh |
| grandpa marsh |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Property** | The properties, with what the symmetric, transitive, domain and range rules read. Axioms that relate one property to another (inverse, subproperty, chain, disjoint) are rows of PropertyAxioms. Ten are her page's; isAncestorOf was added by this rebuild. | — |
| Label | Определённый атрибут. | _The property's wording on the page._ |
| Property Kind | Определённый атрибут. | _'object' links two things, 'datatype' links a thing to a value, 'type' states class membership._ |
| Datatype | Определённый атрибут. | _The value's XML Schema datatype for a datatype property; blank otherwise._ |
| Is User Addable | Истинно, когда пустая строка. | _Offered in the page's Add fact form._ |
| Has One Current Value | Истинно, когда пустая строка. | _The page keeps one current value per person: switching a value on replaces the earlier one._ |
| Is Symmetric | Истинно, когда пустая строка. | _The symmetric rule makes this link true in both directions._ |
| Is Transitive | Истинно, когда пустая строка. | _The transitive rule carries this link along itself: when A has it to B and B has it to C, A has it to C (owl:TransitiveProperty)._ |
| Is Out of Ontology | Истинно, когда пустая строка. | _The property has been taken out of this town's ontology. Its stated facts are kept but none is in effect: no rule reads them and the pages do not offer it. Blank (as a property added anywhere is) means it is in._ |
| Pick Group | Определённый атрибут. | _The group of the town's pop-up this property is listed under (the town's PickGroups table; a property an AI adds leaves it blank and is listed under Other)._ |
| Domain Class | Определённый атрибут. | _The class the domain rule gives this property's subject._ |
| Range Class | Определённый атрибут. | _The class the range rule gives this property's object._ |
| Sort Order | Определённый атрибут. | _Position in the Add fact form's property list._ |
| Value Node Label | Определённый атрибут. | _The small label under a value node for this property: 'role value' or 'number value'._ |
| Current Value Wording | Определённый атрибут. | _How the Add fact form names a replaced value, as in 'Stan now has grade level 5'._ |
| Input Name | Определённый атрибут. | _How the integer check names this property's value, as in 'for grade level'._ |
| Record Kind | Определённый атрибут. | _The word the current-record summary uses for this property's values: role, grade or school._ |
| Record Order | Определённый атрибут. | _Position of this property in the current-record summary._ |
| Name | Совпадает с label. | _Order 1. The property's wording._ |

<details open>
<summary>Примеры данных</summary>

| Label | Property Kind | Datatype | Is User Addable | Has One Current Value | Is Symmetric | Is Transitive | Is Out of Ontology | Pick Group | Sort Order | Value Node Label | Current Value Wording | Input Name | Record Kind | Record Order | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| is parent of | object | — | true | false | false | false | false | family | 1 | — | — | — | — | — | is parent of |
| is child of | object | — | true | false | false | false | false | family | 2 | — | — | — | — | — | is child of |
| is spouse of | object | — | true | false | true | false | false | family | 3 | — | — | — | — | — | is spouse of |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Property Axiom** | Axioms that relate one property to others, as OWL states them: an inverse (owl:inverseOf), a subproperty (rdfs:subPropertyOf), a two-link chain (owl:propertyChainAxiom) or a disjoint pair (owl:propertyDisjointWith). Property is the axiom's subject, as OWL writes it. The candidate generator reads these rows. | — |
| Kind | Определённый атрибут. | _inverse, subproperty, chain or disjoint._ |
| Property | Определённый атрибут. | _The property the axiom is about: the one inverted, the narrower one of a subproperty, the one a chain derives, or the first of a disjoint pair._ |
| First | Определённый атрибут. | _The inverse property, the broader property a subproperty implies, the chain's first link, or the other property of a disjoint pair._ |
| Second | Определённый атрибут. | _The chain's second link._ |
| Name | Совпадает с property axiom ID. | _Order 1. The axiom's key._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ |
|---|
| inverse:isParentOf |
| disjoint:isParentOf~isSpouseOf |
| inverse:isChildOf |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Statement** | Every fact the page can state or conclude about the cast. A listed fact appears in the page's fact list; the rest are candidates that only a rule can make hold. | — |
| Graph | Определённый атрибут. | _The graph the fact belongs to._ |
| Subject | Определённый атрибут. | _What the fact describes._ |
| Property | Определённый атрибут. | _How the subject connects to the object._ |
| Object Thing | Определённый атрибут. | _The related thing, for an object or type property._ |
| Object Value | Определённый атрибут. | _The literal value, for a datatype property._ |
| Is Listed | Истинно, когда пустая строка. | _Shown in the page's fact list._ |
| Is Built in | Истинно, когда пустая строка. | _One of the page's teaching facts; the reader cannot remove it._ |
| Is Detail | Истинно, когда пустая строка. | _One of Stan's detail facts that Show Stan's details switches on._ |
| Is Stated | Истинно, когда пустая строка. | _The fact's checkbox._ |
| Activation Seq | Определённый атрибут. | _When the fact was last switched on, as a running number; decides which value is current._ |
| Sort Order | Определённый атрибут. | _Position in the fact list; candidates follow the listed facts._ |
| Subject Label | Берётся из связанного «subject». | _Order 1. The subject's name._ |
| Property Label | Берётся из связанного «property». | _Order 1. The property's wording._ |
| Object Label | Берётся из связанного «object thing». | _Order 1. The object's name, for an object or type property._ |
| Property Datatype | Берётся из связанного «property». | _Order 1. The value's datatype, for a datatype property._ |
| Property Has One Current Value | Истинно, когда связанный «property» имеет «one current value». | _Order 1. Whether the property keeps one current value per person._ |
| Property is Out of Ontology | Истинно, когда связанный «property» является «out of ontology». | _Order 1. Whether the property has been taken out of this town's ontology (Properties.IsOutOfOntology)._ |
| Property Domain Class | Берётся из связанного «property». | _Order 1. The property's domain class._ |
| Property Range Class | Берётся из связанного «property». | _Order 1. The property's range class._ |
| Literal Quote | Берётся из связанного «graph». | _Order 1. The graph's literal quote mark._ |
| Literal Type Marker | Берётся из связанного «graph». | _Order 1. The graph's datatype marker._ |
| Built in Source Text | Берётся из связанного «graph». | _Order 1. The graph's source line for a teaching fact._ |
| User Source Text | Берётся из связанного «graph». | _Order 1. The graph's source line for a reader's fact._ |
| Next Fact Sort Order | Берётся из связанного «graph». | _Order 6. List position of the next fact to add._ |
| Is Literal | Истинно, когда object thing пусто. | _Order 1. True when the object is a value rather than a thing._ |
| Object Text | Определяется по приоритету: object value, если object thing пусто; во всех остальных случаях — object label. | _Order 2. The object's name or the value._ |
| Name | Вычисляется как subject label, затем пробел, затем property label, затем пробел, затем object text. | _Order 3. The fact in words._ |
| Words | Вычисляется как subject label, затем пробел, затем property label, затем пробел, затем literal quote, затем object value, затем literal quote, затем literal type marker, затем property datatype, если object thing пусто, во всех остальных случаях — object label. ⚠︎ механически <!-- rulespeak:reword --> | _Order 2. The fact as a conclusion card quotes it, with a literal written in Turtle form._ |
| Source | Определяется по приоритету: built in source text, если признак «built in» установлен; во всех остальных случаях — user source text. | _Order 2. Where a listed fact came from._ |
| Subject Property Key | Вычисляется как subject, затем «|», затем property. | _Order 1. Groups the values one subject has for one property._ |
| Latest Sibling Activation Seq | Наибольшее значение «activation seq» по записям «statements», связанным с statement. | _Order 2. The most recent activation among this subject's values for this property._ |
| Is in Effect When Stated | Истинно, когда выполняется всё следующее: activation seq больше 0 и выполняется хотя бы одно из следующего: признак «property has one current value» не установлен или activation seq равно latest sibling activation seq. | _Order 3. Switched on at some time, and switching it on again puts it in effect with the number it has: its property keeps every value, or it is the most recently switched on of this subject's values for this property. So a fact switched off and back on is the same statement as before (and the rulebook the same version)._ |
| Is in Effect | Истинно, когда выполняется всё следующее: признак «stated» установлен; признак «property is out of ontology» не установлен; и выполняется хотя бы одно из следующего: признак «property has one current value» не установлен или activation seq равно latest sibling activation seq. | _Order 3. Switched on, its property part of the town's ontology and, for a one-value property, the most recently switched-on value. Drawn as a solid line._ |
| Listed Unit | Определяется по приоритету: 1, если признак «listed» установлен; во всех остальных случаях — 0. | _Order 1. 1 when the fact is in the fact list._ |
| In Effect Unit | Определяется по приоритету: 1, если признак «in effect» установлен; во всех остальных случаях — 0. | _Order 4. 1 when the fact is in effect._ |
| Listed Off Unit | Определяется по приоритету: 1, если выполняется всё следующее: признак «listed» установлен и признак «in effect» не установлен; во всех остальных случаях — 0. | _Order 4. 1 when the fact is listed but not in effect._ |
| Is Next to Add | Истинно, когда выполняется всё следующее: listed off unit равно 1 и sort order равно next fact sort order. | _Order 7. The fact the Add next fact button switches on._ |
| Count of Firings in Round1 | Сумма «fired in round1 unit» по записям «firings», связанным с statement. | _Order 6. Rule applications that conclude this fact by the first round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round1 | Истинно, когда выполняется хотя бы одно из следующего: признак «in effect» установлен или count of firings in round1 больше 0. | _Order 7. TRUE when the fact is in effect or a rule has concluded it by the end of the first round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round2 | Сумма «fired in round2 unit» по записям «firings», связанным с statement. | _Order 10. Rule applications that conclude this fact by the second round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round2 | Истинно, когда выполняется хотя бы одно из следующего: признак «in effect» установлен или count of firings in round2 больше 0. | _Order 11. TRUE when the fact is in effect or a rule has concluded it by the end of the second round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round3 | Сумма «fired in round3 unit» по записям «firings», связанным с statement. | _Order 14. Rule applications that conclude this fact by the third round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds | Истинно, когда выполняется хотя бы одно из следующего: признак «in effect» установлен или count of firings in round3 больше 0. | _Order 15. TRUE when in effect or concluded by an enabled rule; the graph draws it. Every rule is applied to everything known, three times over, as her page's own reasoner loops (CountOfFiringsInRound1 to 3); Graphs.IsComplete says whether one more round would add anything. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Is Conclusion | Истинно, когда выполняется всё следующее: признак «holds» установлен и признак «in effect» не установлен. | _Order 16. TRUE when the fact holds only because a rule concluded it; drawn dashed. Blank otherwise: a stated fact is not a conclusion, and a fact nothing concludes is not known (never FALSE)._ |
| Holds Unit | Определяется по приоритету: 1, если признак «holds» установлен; во всех остальных случаях — 0. | _Order 16. 1 when the fact holds._ |
| Conclusion Unit | Определяется по приоритету: 1, если признак «conclusion» установлен; во всех остальных случаях — 0. | _Order 17. 1 when the fact is a conclusion._ |
| Concluded Round | Определяется по приоритету: 0, если признак «in effect» установлен; 1, если признак «holds after round1» установлен; 2, если признак «holds after round2» установлен; 3, если признак «holds» установлен; во всех остальных случаях — 0. | _Order 16. The round in which a rule first concluded this fact; 0 for a fact that is in effect, or not known._ |
| Ancestor Unit | Определяется по приоритету: 1, если выполняется всё следующее: признак «holds» установлен и property равно «isAncestorOf»; во всех остальных случаях — 0. | _Order 16. 1 for a holding ancestor link._ |
| Parent Unit | Определяется по приоритету: 1, если выполняется всё следующее: признак «holds» установлен и property равно «isParentOf»; во всех остальных случаях — 0. | _Order 16. 1 for a holding parent link._ |
| Grandparent Unit | Определяется по приоритету: 1, если выполняется всё следующее: признак «holds» установлен и property равно «isGrandparentOf»; во всех остальных случаях — 0. | _Order 16. 1 for a holding grandparent link._ |
| Place Unit | Определяется по приоритету: 1, если выполняется всё следующее: признак «holds» установлен и property равно «attends»; во всех остальных случаях — 0. | _Order 16. 1 for a holding attends link._ |
| First Round One Order Key | Наименьшее значение «round one order key» по записям «firings» (statement), которые являются «round one single fired unit». | _Order 7. Order key of the first one-premise rule application that concludes this fact from a stated fact, in the first round._ |
| Snap Position | Определяется по приоритету: sort order, если признак «in effect» установлен; 100000 плюс first round one order key, если first round one order key больше 0; concluded round умножить на 1000000 плюс sort order, если признак «holds» установлен; во всех остальных случаях — 0. | _Order 17. Where the page's reasoner meets this fact as a premise: a stated fact at its list position; a fact a one-premise rule concluded from a stated fact after every stated fact, in the order it was concluded (her page's order); any other conclusion after those, by its round._ |
| First Fired Order Key | Наименьшее значение «order key» по записям «firings» (statement), которые являются «fired unit». | _Order 20. Order key of the first rule application that concludes this fact, in the page reasoner's order._ |
| Subject Node Key | Совпадает с subject. | _Order 1. The graph node this fact starts from._ |
| Object Node Key | Определяется по приоритету: «literal|», затем object value, затем «|», затем property datatype, если object thing пусто; во всех остальных случаях — object thing. | _Order 2. The graph node this fact points at: the thing, or one node per value and datatype._ |
| Object Thing Node Kind | Берётся из связанного «object thing». | _Order 19. How the graph draws the object thing._ |
| Object Node Kind | Определяется по приоритету: «value», если object thing пусто; во всех остальных случаях — object thing node kind. | _Order 20. How the graph draws the object: a value, a class, a place or a person._ |
| Object Value Node Label | Берётся из связанного «property». | _Order 1. The small label under a value node._ |
| Count of Violations As First | Сумма «violation unit» по записям «disjoint checks», связанным с statement. | _Order 18. Violated disjointness checks naming this fact first._ |
| Count of Violations As Second | Сумма «violation unit» по записям «disjoint checks», связанным с statement. | _Order 18. Violated disjointness checks naming this fact second._ |
| Is in Contradiction | Истинно, когда выполняется хотя бы одно из следующего: count of violations as first больше 0 или count of violations as second больше 0. | _Order 19. Part of a contradiction the disjoint rule found; drawn in the alarm colour._ |
| Count of Pending Firings | Сумма «pending unit» по записям «firings», связанным с statement. | _Order 18. Rule applications whose premises hold while this fact does not: what a further round would conclude._ |
| Pending Unit | Определяется по приоритету: 1, если count of pending firings больше 0; во всех остальных случаях — 0. | _Order 19. 1 when the rules that are on conclude this fact, and three rounds did not reach it._ |

<details open>
<summary>Примеры данных</summary>

| Object Value | Is Listed | Is Built in | Is Detail | Is Stated | Activation Seq | Sort Order | Subject Label ƒ | Property Label ƒ | Object Label ƒ | Property Datatype ƒ | Property Has One Current Value ƒ | Property is Out of Ontology ƒ | Property Domain Class ƒ | Property Range Class ƒ | Literal Quote ƒ | Literal Type Marker ƒ | Built in Source Text ƒ | User Source Text ƒ | Next Fact Sort Order ƒ | Is Literal ƒ | Object Text ƒ | Name ƒ | Words ƒ | Source ƒ | Subject Property Key ƒ | Latest Sibling Activation Seq ƒ | Is in Effect When Stated ƒ | Is in Effect ƒ | Listed Unit ƒ | In Effect Unit ƒ | Listed Off Unit ƒ | Is Next to Add ƒ | Count of Firings in Round1 ƒ | Holds After Round1 ƒ | Count of Firings in Round2 ƒ | Holds After Round2 ƒ | Count of Firings in Round3 ƒ | Holds ƒ | Is Conclusion ƒ | Holds Unit ƒ | Conclusion Unit ƒ | Concluded Round ƒ | Ancestor Unit ƒ | Parent Unit ƒ | Grandparent Unit ƒ | Place Unit ƒ | First Round One Order Key ƒ | Snap Position ƒ | First Fired Order Key ƒ | Subject Node Key ƒ | Object Node Key ƒ | Object Thing Node Kind ƒ | Object Node Kind ƒ | Object Value Node Label ƒ | Count of Violations As First ƒ | Count of Violations As Second ƒ | Is in Contradiction ƒ | Count of Pending Firings ƒ | Pending Unit ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| — | false | false | false | false | 0 | 100007 | Randy | is parent of | Sharon | — | false | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 7 | false | Sharon | Randy is parent of Sharon | Randy is parent of Sharon | Stated by you on this page. | Randy\|isParentOf | 3 | false | false | 0 | 0 | 0 | false | 0 | — | 0 | — | 0 | — | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0.0 | 0.0 | 0.0 | Randy | Sharon | person | person | — | 0 | 0 | false | 0 | 0 |
| — | true | true | false | true | 2 | 2 | Randy | is parent of | Stan | — | false | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 7 | false | Stan | Randy is parent of Stan | Randy is parent of Stan | Stated as a teaching example on this page. | Randy\|isParentOf | 3 | true | true | 1 | 1 | 0 | false | 0 | true | 1 | true | 1 | true | — | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0.0 | 2.0 | 2010002110000000.0 | Randy | Stan | person | person | — | 0 | 0 | false | 0 | 0 |
| — | true | true | false | true | 3 | 3 | Randy | is parent of | Shelly | — | false | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 7 | false | Shelly | Randy is parent of Shelly | Randy is parent of Shelly | Stated as a teaching example on this page. | Randy\|isParentOf | 3 | true | true | 1 | 1 | 0 | false | 0 | true | 1 | true | 1 | true | — | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0.0 | 3.0 | 2010003110000000.0 | Randy | Shelly | person | person | — | 0 | 0 | false | 0 | 0 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Firing** | Every way a rule could conclude a candidate fact from the facts that hold: one row per rule application, with the round it fires in. | — |
| Kind | Определённый атрибут. | _How the rule applies._ |
| Rule | Определённый атрибут. | _The rule switch._ |
| Target | Определённый атрибут. | _The fact this application concludes._ |
| First | Определённый атрибут. | _The premise._ |
| Second | Определённый атрибут. | _The second premise, for the property chain._ |
| Rule Enabled | Истинно, когда связанный «rule» является «enabled». | _Order 1. Whether the rule is switched on._ |
| Kind Wording | Берётся из связанного «kind». | _Order 1. How the card names the rule._ |
| Kind Sort Order | Берётся из связанного «kind». | _Order 1. The kind's place in the reasoner's order._ |
| Target Subject Label | Берётся из связанного «target». | _Order 2. The concluded fact's subject._ |
| Target Property Label | Берётся из связанного «target». | _Order 2. The concluded fact's property._ |
| Target Object Text | Берётся из связанного «target». | _Order 3. The concluded fact's object._ |
| Target is Conclusion | Истинно, когда связанный «target» является «conclusion». | _Order 17. Whether the concluded fact is new._ |
| Target Subject Node Key | Берётся из связанного «target». | _Order 2. The concluded fact's subject node._ |
| Target Object Node Key | Берётся из связанного «target». | _Order 3. The concluded fact's object node._ |
| Target First Fired Order Key | Берётся из связанного «target». | _Order 21. The order key of the concluded fact's first application._ |
| First Words | Берётся из связанного «first». | _Order 3. The premise as the card quotes it._ |
| Second Words | Берётся из связанного «second». | _Order 3. The second premise as the card quotes it._ |
| First is in Effect | Истинно, когда связанный «first» является «in effect». | _Order 4. Whether the premise is in effect._ |
| First Property | Берётся из связанного «first». | _Order 1. The premise's property key, as the card's axiom names it._ |
| First Property Domain Class | Берётся из связанного «first». | _Order 2. The premise property's domain class._ |
| First Property Range Class | Берётся из связанного «first». | _Order 2. The premise property's range class._ |
| First Sort Order | Берётся из связанного «first». | _Order 1. The premise's list position._ |
| Second is in Effect | Истинно, когда связанный «second» является «in effect». | _Order 4. Whether the second premise is in effect._ |
| First Holds After Round1 | Истинно, когда связанный «first» является «holds after round1». | _Order 8. Whether the premise holds after the first round._ |
| Second Holds After Round1 | Истинно, когда связанный «second» является «holds after round1». | _Order 8. Whether the second premise holds after the first round._ |
| First Holds After Round2 | Истинно, когда связанный «first» является «holds after round2». | _Order 12. Whether the premise holds after the second round._ |
| Second Holds After Round2 | Истинно, когда связанный «second» является «holds after round2». | _Order 12. Whether the second premise holds after the second round._ |
| First Holds | Истинно, когда связанный «first» является «holds». | _Order 16. Whether the premise holds._ |
| Second Holds | Истинно, когда связанный «second» является «holds». | _Order 16. Whether the second premise holds._ |
| Target Holds | Истинно, когда связанный «target» является «holds». | _Order 16. Whether the concluded fact holds._ |
| Target Property | Берётся из связанного «target». | _Order 1. The concluded fact's property key, as the card's axiom names it._ |
| Target Property is Out of Ontology | Истинно, когда связанный «target» является «out of ontology». | _Order 2. Whether the concluded fact's property is taken out of the town's ontology._ |
| Applies | Истинно, когда выполняется всё следующее: признак «rule enabled» установлен и признак «target property is out of ontology» не установлен. | _Order 3. The rule is on and what it concludes is a property of the ontology: a property taken out of it concludes nothing, as it states nothing (2026-12-15, so grandparent and ancestor, which nobody states, can be switched off)._ |
| First Snap Position | Берётся из связанного «first». | _Order 18. Where the reasoner meets the premise._ |
| Second Snap Position | Берётся из связанного «second». | _Order 18. Where the reasoner meets the second premise._ |
| Fired in Round1 Unit | Определяется по приоритету: 1, если выполняется всё следующее: признак «applies» установлен; признак «first is in effect» установлен; и выполняется хотя бы одно из следующего: second пусто или признак «second is in effect» установлен; во всех остальных случаях — 0. | _Order 5. 1 when the rule is on and this application's premises are among facts that are in effect: it fires in the first round._ |
| Fired in Round2 Unit | Определяется по приоритету: 1, если выполняется всё следующее: признак «applies» установлен; признак «first holds after round1» установлен; и выполняется хотя бы одно из следующего: second пусто или признак «second holds after round1» установлен; во всех остальных случаях — 0. | _Order 9. 1 when the rule is on and this application's premises are among what holds after the first round: it fires in the second round._ |
| Fired in Round3 Unit | Определяется по приоритету: 1, если выполняется всё следующее: признак «applies» установлен; признак «first holds after round2» установлен; и выполняется хотя бы одно из следующего: second пусто или признак «second holds after round2» установлен; во всех остальных случаях — 0. | _Order 13. 1 when the rule is on and this application's premises are among what holds after the second round: it fires in the third round._ |
| Round One Single Fired Unit | Определяется по приоритету: 1, если выполняется всё следующее: fired in round1 unit равно 1 и second пусто; во всех остальных случаях — 0. | _Order 6. 1 when this is a one-premise application that fires from a stated fact, in the first round._ |
| Round One Order Key | Вычисляется как first sort order умножить на 10 плюс kind sort order. | _Order 2. For a one-premise application: its place in the reasoner's first round._ |
| Pending Unit | Определяется по приоритету: 1, если выполняется всё следующее: признак «applies» установлен; признак «first holds» установлен; выполняется хотя бы одно из следующего: second пусто или признак «second holds» установлен; и признак «target holds» не установлен; во всех остальных случаях — 0. | _Order 17. 1 when the rule is on and the premises hold, and the conclusion does not: three rounds were not enough to reach it._ |
| Fired Unit | Совпадает с fired in round3 unit. | _Order 14. 1 when this application fires in one of the three rounds._ |
| Round | Определяется по приоритету: 1, если fired in round1 unit равно 1; 2, если fired in round2 unit равно 1; 3, если fired in round3 unit равно 1; во всех остальных случаях — 0. | _Order 14. The round in which this application first fires: 1 when every premise is a stated fact, 2 when a premise was concluded in the first round, and so on; 0 when it does not fire._ |
| Order Key | Вычисляется как round умножить на 1000000000000000 плюс first snap position умножить на 100000000 плюс kind sort order умножить на 10000000 плюс 0, если second пусто, во всех остальных случаях — second snap position. | _Order 19. The page reasoner's order: by round, then premise, then rule kind, then second premise._ |
| Is Chosen | Истинно, когда выполняется всё следующее: fired unit равно 1; признак «target is conclusion» установлен; и order key равно target first fired order key. | _Order 22. The application the conclusions panel shows for its fact: the first one in the reasoner's order._ |
| Card Text | Определяется по приоритету: «Worked out by the », затем kind wording, затем « from “», затем first words, затем «”», затем « and “», затем second words, затем «”», если выполняется хотя бы одно из следующего: kind равно «chain» или kind равно «transitive», во всех остальных случаях — « and “», затем first property, затем « has domain », затем first property domain class, затем «”», если kind равно «domain», во всех остальных случаях — « and “», затем first property, затем « has range », затем first property range class, затем «”», если kind равно «range», во всех остальных случаях — « and “», затем first property, затем « is a subproperty of », затем target property, затем «”», затем точка, если признак «chosen» установлен; во всех остальных случаях — пустая строка. ⚠︎ механически <!-- rulespeak:reword --> | _Order 23. The conclusion card's provenance line, in the page's wording._ |
| Name | Совпадает с firing ID. | _Order 1. The application's key._ |

<details open>
<summary>Примеры данных</summary>

| Rule Enabled ƒ | Kind Wording ƒ | Kind Sort Order ƒ | Target Subject Label ƒ | Target Property Label ƒ | Target Object Text ƒ | Target is Conclusion ƒ | Target Subject Node Key ƒ | Target Object Node Key ƒ | Target First Fired Order Key ƒ | First Words ƒ | Second Words ƒ | First is in Effect ƒ | First Property ƒ | First Property Domain Class ƒ | First Property Range Class ƒ | First Sort Order ƒ | Second is in Effect ƒ | First Holds After Round1 ƒ | Second Holds After Round1 ƒ | First Holds After Round2 ƒ | Second Holds After Round2 ƒ | First Holds ƒ | Second Holds ƒ | Target Holds ƒ | Target Property ƒ | Target Property is Out of Ontology ƒ | Applies ƒ | First Snap Position ƒ | Second Snap Position ƒ | Fired in Round1 Unit ƒ | Fired in Round2 Unit ƒ | Fired in Round3 Unit ƒ | Round One Single Fired Unit ƒ | Round One Order Key ƒ | Pending Unit ƒ | Fired Unit ƒ | Round ƒ | Order Key ƒ | Is Chosen ƒ | Card Text ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | inverse rule | 1 | Sharon | is child of | Randy | — | Sharon | Randy | 0.0 | Randy is parent of Sharon | — | false | isParentOf | — | — | 100007 | — | — | — | — | — | — | — | — | isChildOf | false | true | 0.0 | — | 0 | 0 | 0 | 0 | 1000071.0 | 0 | 0 | 0 | 10000000.0 | false | — | inverse:Randy\|isParentOf\|Sharon>Sharon\|isChildOf\|Randy |
| true | inverse rule | 1 | Stan | is child of | Randy | true | Stan | Randy | 1000000210000000.0 | Randy is parent of Stan | — | true | isParentOf | — | — | 2 | — | true | — | true | — | true | — | true | isChildOf | false | true | 2.0 | — | 1 | 1 | 1 | 1 | 21.0 | 0 | 1 | 1 | 1000000210000000.0 | true | Worked out by the inverse rule from “Randy is parent of Stan”. | inverse:Randy\|isParentOf\|Stan>Stan\|isChildOf\|Randy |
| true | inverse rule | 1 | Shelly | is child of | Randy | true | Shelly | Randy | 1000000310000000.0 | Randy is parent of Shelly | — | true | isParentOf | — | — | 3 | — | true | — | true | — | true | — | true | isChildOf | false | true | 3.0 | — | 1 | 1 | 1 | 1 | 31.0 | 0 | 1 | 1 | 1000000310000000.0 | true | Worked out by the inverse rule from “Randy is parent of Shelly”. | inverse:Randy\|isParentOf\|Shelly>Shelly\|isChildOf\|Randy |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Disjoint Check** | Every pair the disjointness rule watches: the same two people linked by two disjoint properties. | — |
| Graph | Определённый атрибут. | _The graph._ |
| Rule | Определённый атрибут. | _The rule switch._ |
| First | Определённый атрибут. | _The first link._ |
| Second | Определённый атрибут. | _The disjoint link between the same pair, in the same direction._ |
| Rule Enabled | Истинно, когда связанный «rule» является «enabled». | _Order 1. Whether the disjointness rule is on._ |
| First Holds | Истинно, когда связанный «first» является «holds». | _Order 16. Whether the first link holds._ |
| Second Holds | Истинно, когда связанный «second» является «holds». | _Order 16. Whether the second link holds._ |
| Subject Label | Берётся из связанного «first». | _Order 2. The person recorded with both links._ |
| Object Label | Берётся из связанного «first». | _Order 2. The other person._ |
| Violation Unit | Определяется по приоритету: 1, если выполняется всё следующее: признак «rule enabled» установлен; признак «first holds» установлен; и признак «second holds» установлен; во всех остальных случаях — 0. | _Order 17. 1 when both links hold._ |
| Alarm Text | Определяется по приоритету: «Contradiction found. », затем subject label, затем « is recorded as both parent and spouse of », затем object label, затем «. Check those facts and the selected disjoint rule.», если violation unit равно 1; во всех остальных случаях — пустая строка. | _Order 18. The page's contradiction alert, blank when there is none._ |
| Name | Совпадает с disjoint check ID. | _Order 1. The check's key._ |

<details open>
<summary>Примеры данных</summary>

| Rule Enabled ƒ | First Holds ƒ | Second Holds ƒ | Subject Label ƒ | Object Label ƒ | Violation Unit ƒ | Alarm Text ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|
| false | — | true | Randy | Sharon | 0 | — | Randy\|isParentOf\|Sharon~isSpouseOf |
| false | true | — | Randy | Stan | 0 | — | Randy\|isParentOf\|Stan~isSpouseOf |
| false | true | — | Randy | Shelly | 0 | — | Randy\|isParentOf\|Shelly~isSpouseOf |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | Определённый атрибут. | _The vocabulary's name._ |
| Namespace | Определённый атрибут. | _The IRI every term of the vocabulary starts with._ |
| Homepage | Определённый атрибут. | _Where the vocabulary is described._ |
| Sort Order | Определённый атрибут. | _Position in the list._ |
| Name | Совпадает с label. | _Order 1. The vocabulary's name._ |

<details open>
<summary>Примеры данных</summary>

| Label | Namespace | Homepage | Sort Order | Name ƒ |
|---|---|---|---|---|
| Jessica Talisman's explainer model | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/ | 1 | Jessica Talisman's explainer model |
| Schema.org | https://schema.org/ | https://schema.org/ | 2 | Schema.org |
| FOAF (Friend of a Friend) | http://xmlns.com/foaf/0.1/ | http://xmlns.com/foaf/spec/ | 3 | FOAF (Friend of a Friend) |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | Определённый атрибут. | _The class or individual of this ontology the link is about; blank when it is about a property._ |
| Property | Определённый атрибут. | _The property of this ontology the link is about; blank when it is about a thing._ |
| Relation | Определённый атрибут. | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | Определённый атрибут. | _The outside vocabulary._ |
| Local Name | Определённый атрибут. | _The outside term's name within its vocabulary._ |
| Sort Order | Определённый атрибут. | _Position in the list._ |
| Namespace | Берётся из связанного «vocabulary». | _Order 1. The vocabulary's namespace._ |
| Thing Label | Берётся из связанного «thing». | _Order 1. The thing's name._ |
| Property Label | Берётся из связанного «property». | _Order 1. The property's wording._ |
| Curie | Вычисляется как vocabulary, затем «:», затем local name. | _Order 1. The outside term as prefix:name._ |
| Term Label | Определяется по приоритету: property label, если thing пусто; во всех остальных случаях — thing label. | _Order 2. The name of the thing or property the link is about._ |
| Name | Вычисляется как term label, затем пробел, затем relation, затем пробел, затем curie. | _Order 3. The link in words._ |

<details open>
<summary>Примеры данных</summary>

| Relation | Local Name | Sort Order | Namespace ƒ | Thing Label ƒ | Property Label ƒ | Curie ƒ | Term Label ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|---|
| is | Person | 1 | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | Person | — | explainer:Person | Person | Person is explainer:Person |
| is | School | 2 | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | School | — | explainer:School | School | School is explainer:School |
| is | Stan | 3 | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | Stan | — | explainer:Stan | Stan | Stan is explainer:Stan |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Competency Question** | Questions an ontologist would ask of this ontology, written from Talisman's explainer (not from the axioms), each with the answer it expects and the rules it is asked with. orchestration/owl_reasoner.py ask answers them by the engine's values, by HermiT and by SHACL's closed world. | — |
| Question | Определённый атрибут. | _The question in words._ |
| Subject | Определённый атрибут. | _What the question asks about._ |
| Property | Определённый атрибут. | _The link or kind asked about (isA for "is a")._ |
| Object | Определённый атрибут. | _The thing or class asked about._ |
| Expected | Определённый атрибут. | _The answer an ontologist expects: holds, does-not-hold or not-known (open world: nothing says either way)._ |
| Rules on | Определённый атрибут. | _The rules the question is asked with, comma separated (Rules ids): it is asked only when every one is on._ |
| Source | Определённый атрибут. | _What in Talisman's explainer the question comes from._ |
| Sort Order | Определённый атрибут. | _Position in the list._ |

<details open>
<summary>Примеры данных</summary>

| Question | Expected | Rules on | Source | Sort Order |
|---|---|---|---|---|
| Is Stan a child of Randy? | holds | inverse | The inverse rule: a parent link read the other way. | 1 |
| Is Sharon Randy's spouse? | holds | symmetric | The symmetric rule: a marriage holds both ways. | 2 |
| Is Kyle Stan's friend? | holds | symmetric | The symmetric rule: a friendship holds both ways. | 3 |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Scenario** | The page's buttons. Each one is a fact baseline, explicit fact changes and rule settings, applied in that order. | — |
| Graph | Определённый атрибут. | _The graph._ |
| Label | Определённый атрибут. | _The button's text._ |
| Note | Определённый атрибут. | _The note shown under the buttons after this one is pressed; blank clears it._ |
| Sort Order | Определённый атрибут. | _Position among the buttons._ |
| Button Group | Определённый атрибут. | _'stan' for the two imagined changes, 'facts' for the buttons under the fact list._ |
| Is Primary | Истинно, когда пустая строка. | _Drawn as the filled button._ |
| Fact Baseline | Определённый атрибут. | _What happens to every listed fact first: keep, built-in (teaching facts on, others off), built-in-detail, all-off, activate-all (each switched on in list order), or next (the next fact on)._ |
| Layout | Определённый атрибут. | _The node layout the graph returns to; blank keeps the current positions._ |
| Clears Selection | Истинно, когда пустая строка. | _Clears the selected node or line._ |
| Clears Form Message | Истинно, когда пустая строка. | _Clears the Add fact form's message._ |
| Everyone Leaves | Истинно, когда пустая строка. | _Every individual leaves the town when this scenario runs (the whole cast, as Leave town did); their facts go with them. Undo brings them back._ |
| Picks Default | Истинно, когда пустая строка. | _For a template (ButtonGroup reset): whether a pick (a relationship, a rule or a defined class) with no ScenarioPicks row is on or off in it. Blank: the template does not touch the picks. A template lists only what differs from its default, so a relationship added later is in the full town and out of the others without anybody editing the others._ |
| Name | Совпадает с label. | _Order 1. The button's text._ |
| Graph Has Facts to Add | Истинно, когда связанный «graph» имеет «facts to add». | _Order 7. Whether a listed fact can still be added._ |
| Is Available | Истинно, когда выполняется хотя бы одно из следующего: fact baseline не равно «next» или признак «graph has facts to add» установлен. | _Order 8. False only for Add next fact once every listed fact is in effect._ |

<details open>
<summary>Примеры данных</summary>

| Label | Note | Sort Order | Button Group | Is Primary | Fact Baseline | Layout | Clears Selection | Clears Form Message | Everyone Leaves | Picks Default | Name ƒ | Graph Has Facts to Add ƒ | Is Available ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Move Stan to grade 5 | This imagined change updates Stan’s grade to 5. His identifier, Person statement and family links stay the same. His other selected details are unchanged. | 1 | stan | false | keep | — | true | true | false | — | Move Stan to grade 5 | true | true |
| Stan leaves school | This imagined change clears Stan’s current school details. His identifier, Person statement and family links remain. Removing a current fact does not say that its opposite is true; school history needs dates. | 2 | stan | false | keep | — | true | true | false | — | Stan leaves school | true | true |
| Add next fact | — | 3 | facts | true | next | — | false | false | false | — | Add next fact | true | true |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Scenario Fact Change** | Fact changes a button makes after its baseline. A blank object key matches every listed value of the property. | — |
| Scenario | Определённый атрибут. | _The button._ |
| Subject | Определённый атрибут. | _The subject whose facts change._ |
| Property | Определённый атрибут. | _The property whose facts change._ |
| Object Key | Определённый атрибут. | _The object thing's key or the literal value; blank for every listed value._ |
| Action | Определённый атрибут. | _'on' switches the fact on as the newest value; 'off' switches it off._ |
| Adds to List | Истинно, когда пустая строка. | _Adds the fact to the fact list first when it is not listed._ |
| Sort Order | Определённый атрибут. | _Order of the change within the button._ |
| Name | Совпадает с scenario fact change ID. | _Order 1. The change's key._ |

<details open>
<summary>Примеры данных</summary>

| Object Key | Action | Adds to List | Sort Order | Name ƒ |
|---|---|---|---|---|
| Person | on | true | 1 | stan-grade-five:Stan\|isA\|Person |
| 5 | on | true | 2 | stan-grade-five:Stan\|hasGradeLevel\|5 |
| Person | on | true | 3 | stan-leaves-school:Stan\|isA\|Person |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Scenario Rule Setting** | Rule switches a button sets. | — |
| Scenario | Определённый атрибут. | _The button._ |
| Rule | Определённый атрибут. | _The rule switch._ |
| Is Enabled | Истинно, когда пустая строка. | _The state the button puts the switch in._ |
| Name | Совпадает с scenario rule setting ID. | _Order 1. The setting's key._ |

<details open>
<summary>Примеры данных</summary>

| Is Enabled | Name ƒ |
|---|---|
| false | reset-original:inverse |
| false | reset-original:symmetric |
| false | reset-original:chain |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Scenario Pick** | What each template of the town's pop-up has on: a relationship, a rule or a defined class per row, beside the template's PicksDefault. Updating a template as a set is editing its rows here. | — |
| Scenario | Определённый атрибут. | _The template (a Scenarios row of ButtonGroup reset)._ |
| Pick Kind | Определённый атрибут. | _relationship (Pick is a Properties key), rule (a Rules key) or defined (a switch field of the Graphs row: BigSchoolIsOn...)._ |
| Pick | Определённый атрибут. | _The key of the pick, by its kind._ |
| Is on | Истинно, когда пустая строка. | _Whether the template has the pick on. A pick with no row here follows the template's PicksDefault._ |
| Name | Совпадает с scenario pick ID. | _Order 1. The row's key._ |

<details open>
<summary>Примеры данных</summary>

| Pick Kind | Pick | Is on | Name ƒ |
|---|---|---|---|
| relationship | isParentOf | true | basic-town:isParentOf |
| relationship | isChildOf | true | basic-town:isChildOf |
| relationship | isSpouseOf | true | basic-town:isSpouseOf |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Scenario Departure** | An individual who leaves the town when a scenario runs. | — |
| Scenario | Определённый атрибут. | _The scenario._ |
| Thing | Определённый атрибут. | _The individual who leaves the town when the scenario runs (a name, not a link: the row stays when they have gone)._ |
| Name | Совпадает с scenario departure ID. | _Order 1. The row's key._ |

<details open>
<summary>Примеры данных</summary>

| Thing | Name ƒ |
|---|---|
| NorthParkHigh | basic-town:NorthParkHigh |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Node Layout** | Node positions in the graph's 380 by 480 drawing, one set per layout. | — |
| Layout | Определённый атрибут. | _The layout: 'default' or 'stan-details'._ |
| Node Key | Определённый атрибут. | _The node: a thing's key, or literal\|value\|datatype._ |
| X | Определённый атрибут. | _Horizontal position._ |
| Y | Определённый атрибут. | _Vertical position._ |
| Name | Совпадает с node layout ID. | _Order 1. The position's key._ |

<details open>
<summary>Примеры данных</summary>

| Layout | Node Key | X | Y | Name ƒ |
|---|---|---|---|---|
| default | Marvin | 70 | 45 | default:Marvin |
| default | Randy | 195 | 125 | default:Randy |
| default | Sharon | 318 | 55 | default:Sharon |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Layout Slot** | Places for nodes no layout positions, used in turn. | — |
| Sort Order | Определённый атрибут. | _Order in which slots are used._ |
| X | Определённый атрибут. | _Horizontal position._ |
| Y | Определённый атрибут. | _Vertical position._ |
| Name | Совпадает с layout slot ID. | _Order 1. The slot's key._ |

<details open>
<summary>Примеры данных</summary>

| Sort Order | X | Y | Name ƒ |
|---|---|---|---|
| 1 | 330 | 135 | slot-1 |
| 2 | 45 | 120 | slot-2 |
| 3 | 330 | 400 | slot-3 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Page Text** | The page's wording, one row per string. {name}-style placeholders are filled by the page. | — |
| Text | Определённый атрибут. | _The string._ |
| Name | Совпадает с page text ID. | _Order 1. The string's key._ |

<details open>
<summary>Примеры данных</summary>

| Text | Name ƒ |
|---|---|
| South Park Ontology Explainer, on one rulebook | page-title |
| A rulebook rebuild of the explainer by | byline-prefix |
| Jessica Talisman | byline-author |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Engine** | The execution engines the page can be computed by. Each is a build output of this rulebook. | — |
| Label | Определённый атрибут. | _The engine's name in the switcher._ |
| Substrate | Определённый атрибут. | _The conformance harness's name for this substrate._ |
| Is Default | Истинно, когда пустая строка. | _The engine a first visit starts on, on every tab; the header then computes every page with the engine picked there._ |
| Description | Определённый атрибут. | _What computes the page on this engine._ |
| Sort Order | Определённый атрибут. | _Position in the switcher._ |
| Name | Совпадает с label. | _Order 1. The engine's name._ |

<details open>
<summary>Примеры данных</summary>

| Label | Substrate | Is Default | Description | Sort Order | Name ƒ |
|---|---|---|---|---|---|
| Postgres views | effortless-postgres | false | Every value is a column of a generated view; the database computes it when the page reads it. | 1 | Postgres views |
| TypeScript | effortless-typescript | true | The generated TypeScript computes every field from the same rows, with no database. | 2 | TypeScript |
| OWL and SHACL rules | effortless-owl | false | The generated ontology and SHACL rules, run over the same rows by a SPARQL engine. | 3 | OWL and SHACL rules |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Rulebook Tool** | What each rulebook tool adds, for each form of the rulebook. The explainer page and the ontology form's editor list the ontology form's tools; the concept form's editor lists the concept form's. The two forms are the same facts, so they list the same tools. | — |
| Label | Определённый атрибут. | _The tool's name._ |
| Adds | Определённый атрибут. | _What it adds, for this form of the rulebook._ |
| Href | Определённый атрибут. | _Where its link goes; 'editor' means this form's running rulebook editor._ |
| Link Text | Определённый атрибут. | _The link's text._ |
| Sort Order | Определённый атрибут. | _Position in the panel._ |
| Form | Определённый атрибут. | _Which form of the rulebook the tool is about: ontology (things, properties, statements) or concept (tables)._ |
| Name | Совпадает с label. | _Order 1. The tool's name._ |

<details open>
<summary>Примеры данных</summary>

| Label | Adds | Href | Link Text | Sort Order | Form | Name ƒ |
|---|---|---|---|---|---|---|
| Interchangeable engines | The same page, computed by Postgres views, generated TypeScript or the generated OWL and SHACL rules. Switch with the control above; nothing else changes. | — | — | 1 | ontology | Interchangeable engines |
| Conformance | Every engine's answers for the current facts, compared value by value with the conformance harness's own rule for when two values are equal. | — | — | 2 | ontology | Conformance |
| Explainer | Hover a dotted value for its rule in plain words and its witness: the values it came from, down to the stated facts. | /rulebook-explainer-dag/pages/index.html | Open the explainer | 3 | ontology | Explainer |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Stop** | The line of stops, where the app opens: the forms one rulebook is shown in, in walking order. Every stop is the same page: its own editor on the left, the town's graph on the right. | — |
| Number | Определённый атрибут. | _The stop's place in the line, from 1. The line returns to its first stop after its last._ |
| Label | Определённый атрибут. | _The stop's name._ |
| Chip Label | Определённый атрибут. | _The stop's name in the line of stops in the header, where there is little room._ |
| Shows | Определённый атрибут. | _What a reader sees at this stop: the form the rulebook is shown in._ |
| Adds | Определённый атрибут. | _What a reader can add at this stop._ |
| Editor Path | Определённый атрибут. | _The page of this app the stop shows on its left side: the stop's own editor. The town's graph is on the right of every stop._ |
| Form | Определённый атрибут. | _Which form of the rulebook the stop acts on (ontology, concept or sdlaf): the header's engines, tools and files are that form's._ |
| File Kind | Определённый атрибут. | _The kind of file the stop sends out and takes back (owl, linkml or excel); blank for a stop that is edited in place or only read._ |
| Opens Alone | Определённый атрибут. | _Which side of the stop opens with the whole page, until a reader shares it out in this browser (left or right; blank for both sides). The Graph stop opens on its own left side, her page, because the town's graph on the right is a graph of the same town._ |
| Name | Совпадает с label. | _Order 1. The stop's name._ |

<details open>
<summary>Примеры данных</summary>

| Number | Label | Chip Label | Shows | Adds | Editor Path | Form | File Kind | Opens Alone | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|
| 1 | South Park | South Park | A page made for this town, on the same model: South Park Street, where who lives where and who goes to school, on foot or by bus, is worked out in the page from the town's facts. | A person, a marriage, a parent or a school place, on the graph beside it: the street rearranges itself. | /sdlaf-model/street/ | sdlaf | — | — | South Park |
| 2 | Graph | Graph | Talisman's explainer: the cast, the links between them and what follows. | A fact, by the form or by dragging one person onto another; a rule, by its switch. | /v1/index.html?frame=editor | ontology | — | left | Graph |
| 3 | OWL and SHACL | OWL and SHACL | The Turtle an ontologist opens, edited on the page, and the SHACL checks beside it, which are only read. | An axiom or a fact, typed into the text, or into the file in a tool such as Protégé. | /v2/stop-owl.html?frame=editor | ontology | owl | — | OWL and SHACL |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Rulebook Version** | The versions of the rulebook after version 1, one row per version. Version 1 is this rulebook file, what the platform builds; every later version is a Save in the app, kept here, in the app's own database, and never in this file. A database the build loads again from this file has none (Dev's versions go with it); a published stage's database keeps its own. The app reads them from the view and writes the base table, and keeps the table out of the town: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. Make v1 writes a version into the rulebook file as the new version 1. | — |
| Number | Определённый атрибут. | _The version's number, 2 or more (version 1 is the rulebook file). A Save whose rows say what a kept version says is that version again and adds no row._ |
| Version Name | Определённый атрибут. | _The name the version was saved under; blank when it was given none._ |
| Hash | Определённый атрибут. | _SHA-256 of what the version says: every table's fields and stored rows, without the __meta__ rows that only name the version (rulebook-version, version-name). Two versions that say the same have the same hash._ |
| Saved At | Определённый атрибут. | _When the version was saved._ |
| Base Number | Определённый атрибут. | _The version the rows were changed from when this one was saved._ |
| Engine | Определённый атрибут. | _The engine the town was computed by when this version was saved (an Engines row): the engine it runs on when it is opened again, unless another is picked. Blank on a version saved before this was kept: it then runs on the default engine._ |
| Town | Определённый атрибут. | _The town this is a version of (a Towns row), when the site keeps towns for the people who sign in: Number then counts within that town. Blank: a version of the site's own one town._ |
| Is Template | Истинно, когда пустая строка. | _Whether this version is offered to everybody as a template to start a new town from. Only an admin marks one._ |
| Set Aside At | Определённый атрибут. | _Blank while the row is a version. Set when Make v1 made a version the new version 1: the versions kept until then are set aside, not deleted, and the Versions page no longer lists them._ |
| Rows JSON | Определённый атрибут. | _The version's stored rows as JSON text: each table's name and its rows, stored fields only._ |
| Name | Вычисляется как «v», затем number. | _Order 1. The version as the Versions page names it._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Rulebook Edit** | The edits made to the rows since they were last a saved version, one row per changed row, so that Undo and Redo can take them back and forward change by change. The rows themselves are in the running app (they are the unsaved changes); this is their record, kept in the app's own database beside the versions, and never in this file. A Save, a Discard, a Switch, a file taken in and a database loaded again start the record over. The app reads and writes it with plain SQL and keeps the table out of the town: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. | — |
| Baseline | Определённый атрибут. | _The state of the rows this edit was made on (an id the app makes each time the rows become a saved version, are discarded or are loaded again). An edit of another baseline is of no use: its rows are gone._ |
| Change Number | Определённый атрибут. | _The number of the change this row is part of. One change by the reader (a row removed, a triple stated, a file taken in) may touch many rows, and Undo and Redo take it back or forward as one._ |
| Step in Change | Определённый атрибут. | _The order of this row inside its change._ |
| Table Name | Определённый атрибут. | _The table whose row was changed._ |
| Row Key | Определённый атрибут. | _The key of the row that was changed._ |
| Before JSON | Определённый атрибут. | _The row as it was, as JSON text; blank when the change added it._ |
| After JSON | Определённый атрибут. | _The row as it became, as JSON text; blank when the change removed it._ |
| Row Index | Определённый атрибут. | _Where the row stands among its table's rows, so that a row taken away comes back in its place._ |
| Is Undone | Истинно, когда пустая строка. | _True while the change is taken back (it is what Redo does again). A new change drops the ones that are taken back._ |
| Edited At | Определённый атрибут. | _When the change was made._ |
| Name | Вычисляется как table name, затем пробел, затем row key. | _Order 1. The row as the list of edits names it._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Table** | One row per table in this rulebook, mirrored from its structure by the Sync step. Security permissions and delivery features point at these rows rather than at bare table names. | — |
| Table Name | Определённый атрибут. | _The rulebook table name again, kept as a plain column so it can be displayed and filtered like any other field._ |
| Description | Определённый атрибут. | _What this table holds. Copied from the rulebook on first sync and never overwritten afterwards, so edits made here stick._ |
| Is Meta Table | Истинно, когда пустая строка. | _True when this table exists to serve the editor or a module (an ERB table, a settings bag) rather than the domain. Set by sync._ |
| Is Tenant Scoped | Истинно, когда пустая строка. | _True when rows of this table belong to one tenant and must be filtered by tenant for every non-exempt role._ |
| Tenant Parent Table | Определённый атрибут. | _For a tenant-scoped table with no tenant column of its own: the parent table the tenant is reached through._ |
| Tenant Parent Field | Определённый атрибут. | _The field on this table that points at TenantParentTable, when tenancy is inherited from a parent._ |
| Sort Order | Определённый атрибут. | _Display order in lists and reports._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Field** | One row per field of every table in this rulebook, mirrored by the Sync step. Field-level permissions point at these rows. | — |
| ERB Table | Определённый атрибут. | _The table this field belongs to._ |
| Field Name | Определённый атрибут. | _The field name as it appears in the rulebook schema._ |
| Field Type | Определённый атрибут. | _How the value is produced: raw, calculated, lookup, relationship or aggregation. Only raw and relationship fields are real columns on the base table._ |
| Datatype | Определённый атрибут. | _The rulebook datatype: string, integer, number, boolean, datetime._ |
| Is Primary Key | Истинно, когда пустая строка. | _True for the field that identifies a row of its table._ |
| Description | Определённый атрибут. | _What this field means. Copied from the rulebook on first sync and never overwritten afterwards._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Role** | A named role that users hold. Its default CRUD and default row filter apply to every table unless an ERBRoleTablePermissions row overrides them. Each role becomes a database role and gets its own schema of permitted views. | — |
| Title | Определённый атрибут. | _Human-readable name shown in the editor._ |
| Description | Определённый атрибут. | _What this role is for and who typically holds it._ |
| Default CRUD | Определённый атрибут. | _Default permissions as any subset of the letters C, R, U and D, for example R or CRUD. Applies to every table with no override._ |
| Default Row Filter | Определённый атрибут. | _Default row restriction as a predicate, for example customer_email = {{email}}. Empty means every row. Overridden per table by ERBRoleTablePermissions.RowFilter._ |
| Is Admin Equivalent | Истинно, когда пустая строка. | _True for a role that bypasses every restriction and sees every table and row._ |
| Is Tenant Exempt | Истинно, когда пустая строка. | _True for a role allowed to see across tenants; tenant-scoped tables then need no row filter for it._ |
| Sort Order | Определённый атрибут. | _Display order._ |

<details open>
<summary>Примеры данных</summary>

| Title | Description | Default CRUD | Default Row Filter | Is Admin Equivalent | Is Tenant Exempt | Sort Order |
|---|---|---|---|---|---|---|
| Administrator | Sees and changes everything. The project owner holds it. | CRUD | — | true | true | 1 |
| Reader | A visitor who explores the ontology, adds facts and switches rules to see what follows. | CRUD | — | false | false | 2 |
| Ontology editor | The person who keeps the cast, facts and rules up to date. | CRUD | — | false | false | 3 |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB User** | The people and service accounts that sign in to the application, each holding one role. Identity helpers can resolve a signed-in user to a row here by email or external id. | — |
| Email Address | Определённый атрибут. | _The email address the user signs in with. Unique._ |
| Display Name | Определённый атрибут. | _Name shown in the application._ |
| ERB Role | Определённый атрибут. | _The role this user holds._ |
| External User ID | Определённый атрибут. | _The subject (sub) claim of the identity provider token, when the application resolves users by id rather than email._ |
| Is Active | Истинно, когда пустая строка. | _False disables the account without deleting its history._ |

<details open>
<summary>Примеры данных</summary>

| Email Address | Display Name | External User ID | Is Active |
|---|---|---|---|
| ej@effortlessapi.com | Ej effortless | — | true |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Role Table Permission** | A per-table override of one role default CRUD and row filter. A table with no row here inherits the role defaults. | — |
| ERB Role | Определённый атрибут. | _The role this override belongs to._ |
| ERB Table | Определённый атрибут. | _The table being overridden._ |
| CRUD | Определённый атрибут. | _Permissions for this table as a subset of C, R, U and D. Empty means no access._ |
| Row Filter | Определённый атрибут. | _Row restriction for this table as a predicate; may use {{variable}} placeholders. Empty falls back to the role default filter._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Role Field Permission** | A per-field override for one role, used to hide or protect individual columns such as cost, margin or personal data that the table-level grant would otherwise expose. | — |
| ERB Role | Определённый атрибут. | _The role this override belongs to._ |
| ERB Field | Определённый атрибут. | _The field being overridden._ |
| CRUD | Определённый атрибут. | _Permissions for this field as a subset of C, R, U and D. Omitting R removes the column from the role view; omitting U removes it from the role update grant._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Context Variable** | The identity facts a row filter may refer to as {{name}}. Each becomes a generated helper function app.name() that reads the current transaction token or resolves from other helpers. Seeded with user_id, email and role. | — |
| Datatype | Определённый атрибут. | _The value type: string, integer, number or boolean. Drives the cast applied in generated SQL._ |
| Source | Определённый атрибут. | _jwt-claim to read a claim from the transaction token, or resolver to compute the value with ResolverSql._ |
| Claim Path | Определённый атрибут. | _For jwt-claim: the claim to read, for example email or app_metadata.tenant._ |
| Resolver SQL | Определённый атрибут. | _For resolver: a SQL expression returning one value; may call other helpers such as app.email()._ |
| Description | Определённый атрибут. | _What this variable represents and where its value ultimately comes from._ |

<details open>
<summary>Примеры данных</summary>

| Datatype | Source | Claim Path | Resolver SQL | Description |
|---|---|---|---|---|
| string | jwt-claim | sub | — | The identity provider subject of the signed-in user. |
| string | jwt-claim | email | — | The email address of the signed-in user. |
| string | resolver | — | select erb_role from public.vw_erb_users where lower(email_address) = lower(app.email()) limit 1 | The role of the signed-in user, looked up in ERBUsers by email. |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Package** | The commercial packages work is sold in. Every epic and feature routes to one package. | — |
| Title | Определённый атрибут. | _Package name shown in the report._ |
| Description | Определённый атрибут. | _One or two sentences on what the package gives, shown under its title on the proposal._ |
| Primary Phase | Определённый атрибут. | _The build phase this package is mainly delivered in._ |
| Sort Order | Определённый атрибут. | _Display order._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Epic** | The large themes user stories are grouped under. Each epic belongs to one package. | — |
| Title | Определённый атрибут. | _Epic name shown in the report._ |
| Description | Определённый атрибут. | _One line on what the epic covers, shown under its title on the proposal._ |
| Price Adjustment | Определённый атрибут. | _The amount the epic itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. An epic priced as a whole carries its price here and its stories 0. Blank is none._ |
| Single Package | Истинно, когда пустая строка. | _True sells the epic as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. The stories keep their prices as internal bookkeeping; the epic price is their sum plus its PriceAdjustment._ |
| Image URL | Определённый атрибут. | _A picture shown with the epic on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Package | Определённый атрибут. | _The package this epic is sold as part of._ |
| Sort Order | Определённый атрибут. | _Display order within the package._ |

<details open>
<summary>Примеры данных</summary>

| Title | Description | Price Adjustment | Single Package | Image URL | Sort Order |
|---|---|---|---|---|---|
| Her explainer page | Tab one: the page as it was introduced. Readers see the town as a graph, state a fact, switch rules and are told why a conclusion holds. | — | — | — | 1 |
| The ontology as structured data | Tab two: the same facts, rules and properties as statements and grids an editor can change, instead of text. | — | — | — | 2 |
| The concept view | Tab three: the same ontology shaped conceptually, as tables of people, places and classes with a column for each property. | — | — | — | 3 |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Feature** | A concrete capability within an epic. Stories point at a feature, and the feature routes them to a package. | — |
| Title | Определённый атрибут. | _Feature name._ |
| ERB Epic | Определённый атрибут. | _The epic this feature belongs to._ |
| ERB Package | Определённый атрибут. | _The package this feature is delivered in; blank inherits the epic package._ |
| Sort Order | Определённый атрибут. | _Display order within the epic._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Effort Class** | Complexity bands a story is placed in. The weight multiplies acceptance criteria into units of work, so it moves the price. The most demanding band must be named G3. | — |
| Title | Определённый атрибут. | _Band name such as Routine or Demanding._ |
| Complexity Weight | Определённый атрибут. | _Multiplier applied per acceptance criterion. Must be non-zero for any band a story uses._ |
| Sort Order | Определённый атрибут. | _Display order from easiest to hardest._ |

<details open>
<summary>Примеры данных</summary>

| Title | Complexity Weight | Sort Order |
|---|---|---|
| Routine | 1 | 1 |
| Involved | 1.6 | 2 |
| Demanding | 2.5 | 3 |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Delivery Discipline** | How every quoted price divides across kinds of work. The client-visible shares must sum to 100. | — |
| Title | Определённый атрибут. | _Discipline name._ |
| Share Percent | Определённый атрибут. | _Percentage of every price attributed to this discipline._ |
| Description | Определённый атрибут. | _What this discipline covers._ |
| Client Visible | Истинно, когда пустая строка. | _False hides the discipline from the client-facing report and from the sum-to-100 check._ |
| Sort Order | Определённый атрибут. | _Display order._ |

<details open>
<summary>Примеры данных</summary>

| Title | Share Percent | Description | Client Visible | Sort Order |
|---|---|---|---|---|
| Build | 70 | Modelling and generation. | true | 1 |
| Assurance | 30 | Testing and acceptance. | true | 2 |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Build Phase** | The phases work is scheduled and priced in. Exactly one phase is the current bid. | — |
| Phase Number | Определённый атрибут. | _Ordinal of this phase in the plan._ |
| Title | Определённый атрибут. | _Phase name shown in the report._ |
| Description | Определённый атрибут. | _One or two sentences on what the phase delivers, shown under its title on the proposal._ |
| Price Adjustment | Определённый атрибут. | _The amount the phase itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. A phase priced as a whole carries its price here and its stories 0. Blank is none. Not QuotedPrice, which only suggests story prices._ |
| Single Package | Истинно, когда пустая строка. | _True sells the phase as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. Its stories and epics keep their prices as internal bookkeeping._ |
| Image URL | Определённый атрибут. | _A picture shown with the phase on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| Quoted Price | Определённый атрибут. | _The price quoted for this phase, in the currency of the proposal._ |
| Duration Months | Определённый атрибут. | _Planned duration in months._ |
| Phase Kind | Определённый атрибут. | _fixed-price, time-and-materials or priced-option. Drives the commercial grouping._ |
| Is Current Bid | Истинно, когда пустая строка. | _True for the single phase this document is asking for._ |

<details open>
<summary>Примеры данных</summary>

| Phase Number | Title | Description | Price Adjustment | Single Package | Image URL | Quoted Price | Duration Months | Phase Kind | Is Current Bid |
|---|---|---|---|---|---|---|---|---|---|
| 1 | The first release | The South Park ontology as one town you can look at and change from four sides. It starts on the original explainer page, then the same facts become editable statements, concept tables and one cohesive model, and the same town goes out to Excel and back and is edited in the rulebook editor. A change made anywhere shows up on every other tab, and the home tab always keeps the original layout. | — | — | — | — | — | fixed-price | true |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB User Story** | The atom of scope: one selectable piece of work, placed in a phase, an epic, a feature and an effort class. | — |
| Req ID | Определённый атрибут. | _The requirement identifier shown to the client, for example ACC-01._ |
| Story Text | Определённый атрибут. | _The story in the form: as a role I can do something so that outcome._ |
| Short Title | Определённый атрибут. | _What the person gets, in a few words, the line the proposal leads with (for example "My wallet"). Blank shows the story text._ |
| Description | Определённый атрибут. | _What the story gives, as the proposal tells it: a sentence or a short paragraph in plain words (Markdown). The story text stays the formal statement._ |
| Image URL | Определённый атрибут. | _A picture shown with the story on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Build Phase | Определённый атрибут. | _The phase this story is delivered in._ |
| ERB Epic | Определённый атрибут. | _The epic this story sits under. Read directly, not inferred through the feature._ |
| ERB Feature | Определённый атрибут. | _The feature this story implements._ |
| ERB Effort Class | Определённый атрибут. | _The complexity band, chosen by what the work is._ |
| Depends on Story | Определённый атрибут. | _A story that must exist before this one. Drives the scope cascade; must be acyclic._ |
| Needs New Rulebook Modelling | Истинно, когда пустая строка. | _True when delivering this story requires new core modelling in the rulebook._ |
| Spike Coverage Percent | Определённый атрибут. | _How much of this story was prototyped before the bid, as a percentage._ |
| Rulebook Gap Note | Определённый атрибут. | _The note shown when the story needs new modelling._ |
| Roadblock | Определённый атрибут. | _When set, the story is waiting on someone outside the build._ |
| Is in Scope | Истинно, когда пустая строка. | _False when the customer left this story out of the scope they picked (the feature menu, the report scope selector). Blank counts as in scope. Deselecting a story must deselect everything that depends on it._ |
| ERB Role | Определённый атрибут. | _The ERBRoles id of the persona this story serves. The proposal menu groups stories Role, then Epic. A plain id rather than a relationship, so Delivery works with Security off._ |
| Price | Определённый атрибут. | _The final price of this story, in the currency of the proposal. A stored number, never derived: an estimate may suggest it, and once it is written here it is the price._ |
| Priority | Определённый атрибут. | _Order of importance, 1 first. The proposal menu lists stories in this order within an epic._ |
| Is Offered | Истинно, когда пустая строка. | _False keeps the story off the proposal menu. Blank counts as offered._ |
| Is Included by Default | Истинно, когда пустая строка. | _True ticks the story when a prospect first opens the proposal (its prerequisites come with it)._ |
| Is Required | Истинно, когда пустая строка. | _True makes the story part of the base every pick must include: the prospect cannot untick it, and its prerequisites are required with it. Blank counts as optional._ |

<details open>
<summary>Примеры данных</summary>

| Req ID | Story Text | Short Title | Description | Image URL | Needs New Rulebook Modelling | Spike Coverage Percent | Rulebook Gap Note | Roadblock | Is in Scope | ERB Role | Price | Priority | Is Offered | Is Included by Default | Is Required |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| US-001 | As a Reader, I can see the people, places and classes as a graph with their links, so that I understand who is related to whom. | See the town as a graph | The first thing a reader sees: every person and place with a portrait, and the stated facts drawn as links between them. | — | — | — | — | — | false | customer | 200 | 1 | true | true | true |
| US-002 | As a Reader, I can state a new fact, so that I see what follows from it. | Add a fact and watch it ripple | A small form to say something new about the cast; the graph updates and anything newly concluded is marked as concluded. | — | — | — | — | — | false | customer | 200 | 2 | true | true | false |
| US-003 | As a Reader, I can switch each rule on or off, so that I see what each rule contributes. | Switch the rules on and off | One switch per rule. Turning one off removes what only it concluded; turning it on brings it back. | — | — | — | — | — | false | customer | 200 | 3 | true | true | true |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Acceptance Criterion** | What is being committed to for a story, one testable statement per row. The unit of pricing and the acceptance ledger. | — |
| ERB User Story | Определённый атрибут. | _The story this criterion belongs to._ |
| Criterion | Определённый атрибут. | _The testable statement._ |
| Sort Order | Определённый атрибут. | _The order criteria are read in._ |
| Depends on Criterion | Определённый атрибут. | _A criterion that must pass before this one is meaningful._ |
| Is Accepted | Истинно, когда пустая строка. | _True once the client has accepted this criterion as met._ |
| Accepted At | Определённый атрибут. | _When IsAccepted was last set true. Cleared when the acceptance is withdrawn._ |
| Accepted by | Определённый атрибут. | _Who accepted it: an email address or a name. Blank when the editor does not know._ |

<details open>
<summary>Примеры данных</summary>

| Criterion | Sort Order | Is Accepted | Accepted At | Accepted by |
|---|---|---|---|---|
| Every person and place in the cast appears as a node with a portrait or a label. | 1 | false | — | — |
| Each stated fact is drawn as a labelled link between its two nodes. | 2 | false | — | — |
| The graph fits and is readable on a phone screen 360px wide. | 3 | false | — | — |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Proposal Section** | Your own prose for the proposal, keyed by section. A meta table that drives the document only. | — |
| Section Key | Определённый атрибут. | _Which section this targets, for example what-this-is or cost-curve._ |
| Title | Определённый атрибут. | _Heading override; blank keeps the shipped heading._ |
| Body | Определённый атрибут. | _The prose. Supports **bold**, *italic* and {placeholder} facts._ |
| Mode | Определённый атрибут. | _replace, append or prepend; default append._ |
| Sort Order | Определённый атрибут. | _Order within a section key._ |
| Client Visible | Истинно, когда пустая строка. | _False hides this row from the client-facing document._ |

<details open>
<summary>Примеры данных</summary>

| Section Key | Title | Body | Mode | Sort Order | Client Visible |
|---|---|---|---|---|---|
| masthead | The South Park Ontology Explainer | — | — | 1 | true |
| thesis | One town, four tabs, one set of facts | Start on the original explainer page, then edit the same ontology as statements, as concepts and as one cohesive model, through Excel or in the rulebook editor, and watch every change show up everywhere else. You pick from {{stories}} stories; your pick comes to {{total}}. | — | 2 | true |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Status Snapshot** | The delivery status at one moment, appended whenever acceptance or scope changes, so progress over time is a list of rows (a burn-up), not git archaeology. Counts cover the in-scope stories only. | — |
| Taken At | Определённый атрибут. | _When this status was recorded._ |
| ERB Build Phase | Определённый атрибут. | _The phase that was the current bid when the snapshot was taken._ |
| Stories in Scope | Определённый атрибут. | _How many stories were in scope._ |
| Criteria Total | Определённый атрибут. | _Acceptance criteria across the in-scope stories._ |
| Criteria Accepted | Определённый атрибут. | _Of those, how many were accepted._ |
| Units Total | Определённый атрибут. | _Units of work in scope: criteria times their story effort weight._ |
| Units Accepted | Определённый атрибут. | _Units of work accepted._ |
| Accepted Percent | Определённый атрибут. | _UnitsAccepted as a percentage of UnitsTotal, 0 to 100._ |
| Note | Определённый атрибут. | _What changed, for example criterion acc-01-a accepted._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Story Dependency** | One row per prerequisite: the story cannot be delivered without the one it depends on. A story may need several. Together with ERBUserStories.DependsOnStory these edges must stay acyclic; picking a story brings every prerequisite, dropping one takes every dependent. | — |
| ERB User Story | Определённый атрибут. | _The story that has the prerequisite._ |
| Depends on Story | Определённый атрибут. | _The story it needs first._ |
| Note | Определённый атрибут. | _Why the dependency exists, when it is not obvious._ |

<details open>
<summary>Примеры данных</summary>

| Note |
|---|
| The concept tables are one of the forms that must show a change. |
| The model is one of the forms that must show a change. |
| The concepts it returns are the concept tables. |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Proposal Line** | Proposal lines beyond the stories: a deliverable we build, a service, a licence, maintenance, or a third party cost passed through at cost. Every amount is a stored number. The build total of a pick is its stories plus its one-time build lines; a percent line is a percent of that build total, worked out at pick time. | — |
| Title | Определённый атрибут. | _The line as the customer reads it._ |
| Description | Определённый атрибут. | _What it covers._ |
| Kind | Определённый атрибут. | _build (a deliverable we build: counts toward the build total), service (time-based work such as lab or field-trial support), license, maintenance, pass-through (a third party cost charged at cost: never discounted, shown apart from our price) or other._ |
| Basis | Определённый атрибут. | _fixed (Amount), percent (Percent of the picked build total: stories plus one-time build lines) or hourly (Hours times HourlyRate)._ |
| Amount | Определённый атрибут. | _The amount of a fixed line._ |
| Percent | Определённый атрибут. | _The percent of a percent line, 0 to 100._ |
| Hours | Определённый атрибут. | _The hours of an hourly line._ |
| Hourly Rate | Определённый атрибут. | _The rate of an hourly line._ |
| Recurrence | Определённый атрибут. | _one-time, monthly or yearly._ |
| Yearly Amount | Определённый атрибут. | _For a monthly line: what it costs paid a year at a time (500 for a 50 a month line). Set, the customer chooses to pay monthly or yearly; blank, monthly only._ |
| Is Optional | Истинно, когда пустая строка. | _True lets the customer leave the line out._ |
| Is Included by Default | Истинно, когда пустая строка. | _For an optional line: true ticks it when the proposal first opens._ |
| Is Estimate | Истинно, когда пустая строка. | _True when Amount is our estimate of a price someone else sets (a licence, lab fees): shown as an estimate until their quote replaces it._ |
| Line Group | Определённый атрибут. | _The heading the line is listed under on the menu, such as Getting to the field or Third-party costs. Blank lists it under its kind._ |
| Sort Order | Определённый атрибут. | _Display order._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Discount Tier** | Volume discount tiers. When the discountable total of a pick (every one-time line and story that is not pass-through) reaches MinimumAmount, Percent comes off it; the highest tier reached applies. Recurring and pass-through amounts are never discounted. | — |
| Title | Определённый атрибут. | _The tier as the customer reads it._ |
| Minimum Amount | Определённый атрибут. | _The discountable total at which the tier starts._ |
| Percent | Определённый атрибут. | _The discount, 0 to 100._ |
| Sort Order | Определённый атрибут. | _Display order._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **App User** | The people who may sign in. There is no sign-up: a proven email address only gets someone in when it is a row here and IsActive. Roles come from this table, never from a token. Added by the effortless-magic-links seed because the project had no table of people of its own. | — |
| Email Address | Определённый атрибут. | _The address the person signs in with. Matched case-blind against the email they prove._ |
| Display Name | Определённый атрибут. | _How the app shows this person._ |
| App Role | Определённый атрибут. | _What the person may do: a row of AppRoles (admin, member, ...)._ |
| Is Active | Истинно, когда пустая строка. | _False keeps the row but lets the person in no more, open sessions included._ |
| Name | Совпадает с display name. | _Order 1. Display label for this person._ |

<details open>
<summary>Примеры данных</summary>

| Email Address | Display Name | Is Active | Name ƒ |
|---|---|---|---|
| admin@southpark.test | Town Admin | true | Town Admin |
| stan@southpark.test | Stan | true | Stan |
| ej@effortlessapi.com | EJ | true | EJ |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **App Role** | What a signed-in person may be. A person's AppRole points here; policies ask app.has_role('<AppRoleId>'). Added by the effortless-magic-links seed because the project had no roles of its own. | — |
| Title | Определённый атрибут. | _How the app shows the role._ |
| Description | Определённый атрибут. | _What someone holding it does._ |
| Name | Совпадает с title. | _Order 1. Display label for this role._ |

<details open>
<summary>Примеры данных</summary>

| Title | Description | Name ƒ |
|---|---|---|
| Admin | Sees and changes everything, manages who may sign in. | Admin |
| Member | Uses the app. | Member |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Customization** | SQL the rulebook's field model cannot express, carried with the rulebook to Dev and to every published stage (update-effortless-schema.sql). A row named for a lettered file is that file's SQL. | — |
| Name | Определённый атрибут. | _The file it becomes (02b-customize-functions.sql, 04b-customize-policies.sql, ...) or the object an override replaces._ |
| Customization Type | Определённый атрибут. | _FunctionOverride or SchemaOverride for an override; anything for a named file._ |
| SQL Code | Определённый атрибут. | _The SQL._ |
| SQL Target | Определённый атрибут. | _Empty or Postgres._ |

<details open>
<summary>Примеры данных</summary>

| Name | Customization Type | SQL Code | SQL Target |
|---|---|---|---|
| 02b-customize-functions.sql | Custom | -- >>> effortless-magic-links (02b-customize-functions.sql; written by server/magic-links/scripts/install.mjs from magic-links.config.json: change the config and re-run it, never edit here)<br>-- The database half of sign-in (effortless-magic-links). Becomes the seed's block in the<br>-- project's ERBCustomizations row "02b-customize-functions.sql", so it reaches Dev (the build<br>-- seeds postgres/02b-customize-functions.sql from it) and every published stage (the release<br>-- runs it inside update-effortless-schema.sql, as the database owner). Idempotent.<br>--<br>-- The chain: a person proves an email (magic-links, checked by the project's server), the<br>-- server asks auth.issue_session(email) for this app's own session, and every request runs<br>-- inside auth.sign_in(session), which checks it and keeps the claims for that transaction.<br>-- The policies (the 04b block) read app.session().<br>--<br>-- Sessions are HS256 tokens signed with a key that belongs to THIS database: made here on<br>-- first install, kept in auth.ml_key, which no request role can read. A Dev session is worth<br>-- nothing on Production, and there is no key to copy around.<br>--<br>-- Placeholders {{...}} are filled from magic-links.config.json by server/sql.js.<br><br>CREATE SCHEMA IF NOT EXISTS auth;<br>CREATE SCHEMA IF NOT EXISTS app;<br>GRANT USAGE ON SCHEMA auth TO PUBLIC;<br>GRANT USAGE ON SCHEMA app TO PUBLIC;<br><br>CREATE TABLE IF NOT EXISTS auth.ml_key (<br>  id         integer     PRIMARY KEY DEFAULT 1 CHECK (id = 1),<br>  k_ipad     bytea       NOT NULL,<br>  k_opad     bytea       NOT NULL,<br>  created_at timestamptz NOT NULL DEFAULT now()<br>);<br>-- stage = 'live' once a published stage has started against this database. Never undone.<br>CREATE TABLE IF NOT EXISTS auth.ml_settings (<br>  key   text PRIMARY KEY,<br>  value text NOT NULL<br>);<br>REVOKE ALL ON auth.ml_key, auth.ml_settings FROM PUBLIC;<br><br>-- ---------------------------------------------------------------- bytes<br><br>CREATE OR REPLACE FUNCTION auth.ml_xor(b bytea, pad integer) RETURNS bytea<br>LANGUAGE plpgsql IMMUTABLE AS $f$<br>DECLARE out bytea := b; i integer;<br>BEGIN<br>  FOR i IN 0 .. length(b) - 1 LOOP<br>    out := set_byte(out, i, get_byte(b, i) # pad);<br>  END LOOP;<br>  RETURN out;<br>END $f$;<br><br>CREATE OR REPLACE FUNCTION auth.ml_b64url(b bytea) RETURNS text<br>LANGUAGE sql IMMUTABLE AS $f$ SELECT translate(encode(b, 'base64'), E'+/=\n', '-_') $f$;<br><br>CREATE OR REPLACE FUNCTION auth.ml_b64url_decode(p text) RETURNS bytea<br>LANGUAGE sql IMMUTABLE AS $f$<br>  SELECT decode(translate(p, '-_', '+/') \|\| repeat('=', (4 - length(p) % 4) % 4), 'base64')<br>$f$;<br><br>-- The key: 64 random bytes (the SHA-256 block size), stored as the two padded halves HMAC uses.<br>-- gen_random_uuid() is core since Postgres 13 and draws from the strong random source.<br>INSERT INTO auth.ml_key (id, k_ipad, k_opad)<br>SELECT 1, auth.ml_xor(k, 54), auth.ml_xor(k, 92)<br>  FROM (SELECT sha256(convert_to(gen_random_uuid()::text \|\| gen_random_uuid()::text, 'UTF8'))<br>            \|\| sha256(convert_to(gen_random_uuid()::text \|\| gen_random_uuid()::text, 'UTF8')) AS k) s<br>ON CONFLICT (id) DO NOTHING;<br><br>-- HMAC-SHA256(key, msg) = H(k_opad \|\| H(k_ipad \|\| msg)). Only the owner's own functions call it.<br>CREATE OR REPLACE FUNCTION auth.ml_hmac(msg text) RETURNS bytea<br>LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  SELECT sha256(k.k_opad \|\| sha256(k.k_ipad \|\| convert_to(msg, 'UTF8'))) FROM auth.ml_key k WHERE k.id = 1<br>$f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_hmac(text) FROM PUBLIC;<br><br>-- ---------------------------------------------------------------- live or simulated<br><br>CREATE OR REPLACE FUNCTION auth.is_live() RETURNS boolean<br>LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  SELECT coalesce((SELECT s.value = 'live' FROM auth.ml_settings s WHERE s.key = 'stage'), false)<br>$f$;<br><br>-- One way. The project's server calls it when it starts on a published stage.<br>CREATE OR REPLACE FUNCTION auth.go_live() RETURNS void<br>LANGUAGE sql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  INSERT INTO auth.ml_settings (key, value) VALUES ('stage', 'live')<br>  ON CONFLICT (key) DO UPDATE SET value = 'live'<br>$f$;<br><br>-- ---------------------------------------------------------------- the people (the mapping)<br><br>-- One approved person, read through the users view as the owner (row security off, so it<br>-- works before anyone is signed in). Late-bound: a project whose users table has not been<br>-- built yet still installs, and finds nobody.<br>CREATE OR REPLACE FUNCTION auth.ml_user(p_email text, p_key text)<br>RETURNS TABLE (user_key text, email text, name text, active boolean, roles text[], extra jsonb)<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog, public SET row_security = off AS $f$<br>BEGIN<br>  RETURN QUERY<br>  SELECT (u."app_user_id")::text, lower((u."email_address")::text), (u."display_name")::text,<br>         (coalesce(u."is_active", true)), (array_remove(string_to_array(replace(coalesce(u."app_role"::text, ''), ' ', ''), ','), '')), ('{}'::jsonb)<br>    FROM public."vw_app_users" u<br>   WHERE CASE WHEN p_key IS NOT NULL THEN (u."app_user_id")::text = p_key<br>              ELSE lower((u."email_address")::text) = lower(p_email) END<br>   ORDER BY (coalesce(u."is_active", true)) DESC<br>   LIMIT 1;<br>EXCEPTION WHEN undefined_table OR undefined_column THEN<br>  RETURN;<br>END $f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_user(text, text) FROM PUBLIC;<br><br>-- Before any code is sent: is this an approved, active person? Says nothing else.<br>CREATE OR REPLACE FUNCTION auth.email_is_approved(p_email text) RETURNS boolean<br>LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  SELECT coalesce((SELECT u.active FROM auth.ml_user(p_email, NULL) u), false)<br>$f$;<br><br>-- ---------------------------------------------------------------- sessions<br><br>CREATE OR REPLACE FUNCTION auth.ml_sign(claims jsonb) RETURNS text<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>DECLARE input text;<br>BEGIN<br>  input := auth.ml_b64url(convert_to('{"alg":"HS256","typ":"JWT"}', 'UTF8'))<br>        \|\| '.' \|\| auth.ml_b64url(convert_to(claims::text, 'UTF8'));<br>  RETURN input \|\| '.' \|\| auth.ml_b64url(auth.ml_hmac(input));<br>END $f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_sign(jsonb) FROM PUBLIC;<br><br>CREATE OR REPLACE FUNCTION auth.ml_issue(p_email text, p_simulated boolean) RETURNS text<br>LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>DECLARE u record; now_s bigint := floor(extract(epoch FROM clock_timestamp()));<br>BEGIN<br>  IF p_simulated AND auth.is_live() THEN<br>    RAISE EXCEPTION 'magic_links: this database has run real sign-in; simulated users are refused for good';<br>  END IF;<br>  SELECT * INTO u FROM auth.ml_user(p_email, NULL);<br>  IF NOT FOUND OR NOT u.active THEN RETURN NULL; END IF;<br>  RETURN auth.ml_sign(<br>    u.extra<br>    \|\| jsonb_build_object('iss', 'effortless-magic-links', 'sub', u.user_key, 'email', u.email,<br>                          'name', u.name, 'roles', to_jsonb(u.roles), 'role', u.roles[1],<br>                          'iat', now_s, 'exp', now_s + 28800)<br>    \|\| CASE WHEN p_simulated THEN '{"simulated": true}'::jsonb ELSE '{}'::jsonb END);<br>END $f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_issue(text, boolean) FROM PUBLIC;<br><br>-- After the email is proven (the project's server checks the magic-links token). NULL when the<br>-- address is not an approved, active person.<br>CREATE OR REPLACE FUNCTION auth.issue_session(p_email text) RETURNS text<br>LANGUAGE sql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$ SELECT auth.ml_issue(p_email, false) $f$;<br><br>-- Dev's "pick your user": the same session, marked simulated. Refused on a live database.<br>CREATE OR REPLACE FUNCTION auth.issue_simulated_session(p_email text) RETURNS text<br>LANGUAGE sql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$ SELECT auth.ml_issue(p_email, true) $f$;<br><br>-- The claims of a good session, refreshed from the person's row (roles, name, extra claims), or<br>-- NULL: a bad signature, expired, simulated on a live database, or the person is gone or inactive.<br>CREATE OR REPLACE FUNCTION auth.read_session(token text) RETURNS jsonb<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>DECLARE parts text[]; claims jsonb; u record;<br>BEGIN<br>  IF token IS NULL OR token !~ '^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$' THEN RETURN NULL; END IF;<br>  parts := string_to_array(token, '.');<br>  IF auth.ml_b64url(auth.ml_hmac(parts[1] \|\| '.' \|\| parts[2])) <> parts[3] THEN RETURN NULL; END IF;<br>  claims := convert_from(auth.ml_b64url_decode(parts[2]), 'UTF8')::jsonb;<br>  IF coalesce((claims ->> 'exp')::numeric, 0) <= extract(epoch FROM clock_timestamp()) THEN RETURN NULL; END IF;<br>  IF coalesce((claims ->> 'simulated')::boolean, false) AND auth.is_live() THEN RETURN NULL; END IF;<br>  SELECT * INTO u FROM auth.ml_user(NULL, claims ->> 'sub');<br>  IF NOT FOUND OR NOT u.active THEN RETURN NULL; END IF;<br>  RETURN claims \|\| u.extra<br>      \|\| jsonb_build_object('email', u.email, 'name', u.name, 'roles', to_jsonb(u.roles), 'role', u.roles[1]);<br>END $f$;<br><br>-- Every request: BEGIN; SELECT auth.sign_in($session); <the query>; COMMIT.<br>-- Keeps the claims for this transaction (app.jwt, which the editor's generated RBAC helpers read<br>-- too) and, on a connection that row-level security does not hold (a superuser, as in Dev, or the<br>-- tables' owner), switches to ml_app so it does. No SET clause on purpose: one would scope the<br>-- role change to the function.<br>CREATE OR REPLACE FUNCTION auth.sign_in(token text) RETURNS text<br>LANGUAGE plpgsql VOLATILE AS $f$<br>DECLARE c jsonb; unheld boolean;<br>BEGIN<br>  c := auth.read_session(token);<br>  IF c IS NULL THEN<br>    RAISE EXCEPTION 'invalid_session: sign in again' USING ERRCODE = '28000';<br>  END IF;<br>  PERFORM pg_catalog.set_config('app.jwt', c::text, true);<br>  SELECT r.rolsuper OR r.rolbypassrls INTO unheld FROM pg_catalog.pg_roles r WHERE r.rolname = current_user;<br>  IF NOT unheld THEN<br>    unheld := EXISTS (SELECT 1 FROM pg_catalog.pg_class t JOIN pg_catalog.pg_namespace n ON n.oid = t.relnamespace<br>                       WHERE n.nspname = 'public' AND t.relkind IN ('r', 'p') AND t.relowner = (SELECT oid FROM pg_catalog.pg_roles WHERE rolname = current_user));<br>  END IF;<br>  IF unheld THEN<br>    IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_roles WHERE rolname = 'ml_app')<br>       OR NOT pg_catalog.pg_has_role(current_user, 'ml_app', 'MEMBER') THEN<br>      RAISE EXCEPTION 'magic_links: % is not held to row-level security, and there is no ml_app role it may run as', current_user;<br>    END IF;<br>    PERFORM pg_catalog.set_config('role', 'ml_app', true);<br>  END IF;<br>  RETURN c ->> 'email';<br>END $f$;<br><br>-- Code that must act for nobody in particular (a webhook, bookkeeping) on a published stage,<br>-- where the app's connection is held to row-level security: BEGIN; SELECT auth.as_system(); ...<br>CREATE OR REPLACE FUNCTION auth.as_system() RETURNS void<br>LANGUAGE sql VOLATILE AS $f$ SELECT pg_catalog.set_config('app.ml_system', 'on', true) $f$;<br><br>-- Dev's pick-your-user list. Refused on a live database.<br>CREATE OR REPLACE FUNCTION auth.simulated_users()<br>RETURNS TABLE (user_key text, email text, name text, roles text[])<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog, public SET row_security = off AS $f$<br>BEGIN<br>  IF auth.is_live() THEN RAISE EXCEPTION 'magic_links: simulated users are refused on a live database'; END IF;<br>  RETURN QUERY<br>  SELECT (u."app_user_id")::text, lower((u."email_address")::text), (u."display_name")::text, (array_remove(string_to_array(replace(coalesce(u."app_role"::text, ''), ' ', ''), ','), ''))<br>    FROM public."vw_app_users" u<br>   WHERE (coalesce(u."is_active", true)) AND (u."email_address") IS NOT NULL<br>   ORDER BY 4, 3, 2;<br>EXCEPTION WHEN undefined_table OR undefined_column THEN<br>  RETURN;<br>END $f$;<br><br>-- How many active people hold the admin role (the setup screen's "ready to publish").<br>CREATE OR REPLACE FUNCTION auth.admin_count() RETURNS integer<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog, public SET row_security = off AS $f$<br>DECLARE n integer;<br>BEGIN<br>  SELECT count(*) INTO n FROM public."vw_app_users" u<br>   WHERE (coalesce(u."is_active", true)) AND EXISTS (SELECT 1 FROM unnest(array_remove(string_to_array(replace(coalesce(u."app_role"::text, ''), ' ', ''), ','), '')) r WHERE lower(r) = lower('admin'));<br>  RETURN n;<br>EXCEPTION WHEN undefined_table OR undefined_column THEN<br>  RETURN 0;<br>END $f$;<br><br>-- ---------------------------------------------------------------- what policies read<br><br>CREATE OR REPLACE FUNCTION app.session() RETURNS jsonb<br>LANGUAGE sql STABLE AS $f$ SELECT coalesce(nullif(current_setting('app.jwt', true), '')::jsonb, '{}'::jsonb) $f$;<br><br>CREATE OR REPLACE FUNCTION app.is_signed_in() RETURNS boolean<br>LANGUAGE sql STABLE AS $f$ SELECT app.session() ? 'sub' $f$;<br><br>CREATE OR REPLACE FUNCTION app.user_key() RETURNS text<br>LANGUAGE sql STABLE AS $f$ SELECT nullif(app.session() ->> 'sub', '') $f$;<br><br>CREATE OR REPLACE FUNCTION app.jwt_email() RETURNS text<br>LANGUAGE sql STABLE AS $f$ SELECT nullif(app.session() ->> 'email', '') $f$;<br><br>CREATE OR REPLACE FUNCTION app.claim(p_name text) RETURNS text<br>LANGUAGE sql STABLE AS $f$ SELECT app.session() ->> p_name $f$;<br><br>-- The parameter keeps bases' name (required_role): bases' core defines app.has_role too, and CREATE OR REPLACE<br>-- cannot rename a parameter, so on a published stage a different name stops the release.<br>CREATE OR REPLACE FUNCTION app.has_role(required_role text) RETURNS boolean<br>LANGUAGE sql STABLE AS $f$<br>  SELECT EXISTS (SELECT 1 FROM jsonb_array_elements_text(coalesce(app.session() -> 'roles', '[]'::jsonb)) r<br>                  WHERE lower(r) = lower(required_role))<br>$f$;<br><br>CREATE OR REPLACE FUNCTION app.is_admin() RETURNS boolean<br>LANGUAGE sql STABLE AS $f$ SELECT app.has_role('admin') $f$;<br><br>CREATE OR REPLACE FUNCTION app.is_system() RETURNS boolean<br>LANGUAGE sql STABLE AS $f$ SELECT coalesce(current_setting('app.ml_system', true), '') = 'on' $f$;<br>-- <<< effortless-magic-links<br> | Postgres |
| 04b-customize-policies.sql | Custom | -- >>> effortless-magic-links (04b-customize-policies.sql; written by server/magic-links/scripts/install.mjs from magic-links.config.json: change the config and re-run it, never edit here)<br>-- The database enforces (effortless-magic-links). Becomes the seed's block in the project's<br>-- ERBCustomizations row "04b-customize-policies.sql": Dev runs it after every rebuild (the build<br>-- seeds postgres/04b-customize-policies.sql from the row) and every published stage runs it on<br>-- every publish (update-effortless-schema.sql, section 9, as the database owner), so policies a<br>-- rebuild drops come straight back. Idempotent.<br>--<br>--   * Policies apply to every role that is not the tables' owner or a superuser: on a published<br>--     stage that is the app's own connection (<database>_app); in Dev, where the API connects as a<br>--     superuser, auth.sign_in switches to ml_app, made here when this connection may make roles.<br>--   * every table gets ml_require_signed_in, RESTRICTIVE: whatever else a policy says, nobody who<br>--     is not signed in (or system code, auth.as_system) reads or writes a row.<br>--   * a table with no policy of the project's own also gets ml_allow_all, so out of the box any<br>--     signed-in person can do anything. The moment the project writes a policy for a table (any<br>--     name not starting ml_), that default steps aside and never ORs the stricter rule away.<br>--     (effortless_app_all, the platform's own default for the app role, is not the project's.)<br>--   * the people: you read your own row, an admin reads and changes everyone. The roles: anyone<br>--     signed in reads them, an admin changes them.<br>--   * every vw_* view runs as the caller (security_invoker), or it would walk past all of this.<br><br>DO $ml$<br>DECLARE r record; is_super boolean;<br>BEGIN<br>  IF current_setting('server_version_num')::int < 150000 THEN<br>    RAISE EXCEPTION 'effortless-magic-links needs Postgres 15+ (security_invoker views); found %', current_setting('server_version');<br>  END IF;<br><br>  SELECT rolsuper INTO is_super FROM pg_roles WHERE rolname = current_user;<br>  IF is_super AND NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'ml_app') THEN<br>    CREATE ROLE ml_app NOLOGIN;<br>  END IF;<br>  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'ml_app') AND is_super THEN<br>    GRANT USAGE ON SCHEMA public, app, auth TO ml_app;<br>    GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO ml_app;<br>    GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO ml_app;<br>    GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO ml_app;<br>    ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO ml_app;<br>    ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO ml_app;<br>  END IF;<br><br>  FOR r IN SELECT c.relname, c.relkind<br>             FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace<br>            WHERE n.nspname = 'public' AND c.relkind IN ('r', 'p', 'v') LOOP<br>    IF r.relkind = 'v' THEN<br>      EXECUTE format('ALTER VIEW public.%I SET (security_invoker = true)', r.relname);<br>      CONTINUE;<br>    END IF;<br><br>    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_require_signed_in ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_allow_all ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_people_read ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_people_write ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_roles_read ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_roles_write ON public.%I', r.relname);<br><br>    EXECUTE format($p$CREATE POLICY ml_require_signed_in ON public.%I AS RESTRICTIVE FOR ALL<br>      USING ((SELECT app.is_system() OR app.is_signed_in()))<br>      WITH CHECK ((SELECT app.is_system() OR app.is_signed_in()))$p$, r.relname);<br><br>    IF r.relname = 'app_users' THEN<br>      EXECUTE format($p$CREATE POLICY ml_people_read ON public.%I FOR SELECT<br>        USING ((SELECT app.is_system() OR app.is_admin()) OR ("app_user_id"::text = app.user_key()))$p$, r.relname);<br>      EXECUTE format($p$CREATE POLICY ml_people_write ON public.%I FOR ALL<br>        USING ((SELECT app.is_system() OR app.is_admin()))<br>        WITH CHECK ((SELECT app.is_system() OR app.is_admin()))$p$, r.relname);<br>    ELSIF r.relname = NULL THEN<br>      EXECUTE format($p$CREATE POLICY ml_people_read ON public.%I FOR SELECT<br>        USING ((SELECT app.is_system() OR app.is_admin()) OR (false))$p$, r.relname);<br>      EXECUTE format($p$CREATE POLICY ml_people_write ON public.%I FOR ALL<br>        USING ((SELECT app.is_system() OR app.is_admin()))<br>        WITH CHECK ((SELECT app.is_system() OR app.is_admin()))$p$, r.relname);<br>    ELSIF r.relname = 'app_roles' THEN<br>      EXECUTE format('CREATE POLICY ml_roles_read ON public.%I FOR SELECT USING (true)', r.relname);<br>      EXECUTE format($p$CREATE POLICY ml_roles_write ON public.%I FOR ALL<br>        USING ((SELECT app.is_system() OR app.is_admin()))<br>        WITH CHECK ((SELECT app.is_system() OR app.is_admin()))$p$, r.relname);<br>    ELSIF NOT EXISTS (SELECT 1 FROM pg_policies<br>                       WHERE schemaname = 'public' AND tablename = r.relname<br>                         AND policyname NOT LIKE 'ml\_%' AND policyname <> 'effortless_app_all') THEN<br>      EXECUTE format('CREATE POLICY ml_allow_all ON public.%I FOR ALL USING (true) WITH CHECK (true)', r.relname);<br>    END IF;<br>  END LOOP;<br>END $ml$;<br>-- <<< effortless-magic-links<br> | Postgres |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Town** | A person's towns (SAAS-PLAN.md). A town is a list of versions (RulebookVersions rows whose Town is this row): each a snapshot of the whole town at a moment, shown at home as a house. The rows are kept in the site's own database, like RulebookVersions; the rulebook file holds none. | — |
| Name | Совпадает с label. | _Order 1. The town as it is named._ |
| Label | Определённый атрибут. | _The town's name, as its owner sees it at home._ |
| App User | Определённый атрибут. | _The person whose town it is (an AppUsers row). Only that person sees it and opens its versions._ |
| Created At | Определённый атрибут. | _When the town was made._ |
| Started From | Определённый атрибут. | _What the town was started from: the name of the template its first version was copied from._ |

## 2 Типы фактов

- **firing kind** ссылается ровно на один **rule**
- **thing** может ссылаться на один **portrait**
- **portrait aliase** ссылается ровно на один **portrait**
- **property** может ссылаться на один **thing**
- **property axiom** ссылается ровно на один **firing kind**
- **property axiom** ссылается ровно на один **property**
- **statement** ссылается ровно на один **graph**
- **statement** ссылается ровно на один **thing**
- **statement** ссылается ровно на один **property**
- **firing** ссылается ровно на один **firing kind**
- **firing** ссылается ровно на один **rule**
- **firing** ссылается ровно на один **statement**
- **disjoint check** ссылается ровно на один **graph**
- **disjoint check** ссылается ровно на один **rule**
- **disjoint check** ссылается ровно на один **statement**
- **vocabulary link** может ссылаться на один **thing**
- **vocabulary link** может ссылаться на один **property**
- **vocabulary link** ссылается ровно на один **vocabulary**
- **competency question** ссылается ровно на один **thing**
- **competency question** ссылается ровно на один **property**
- **scenario** ссылается ровно на один **graph**
- **scenario fact change** ссылается ровно на один **scenario**
- **scenario fact change** ссылается ровно на один **thing**
- **scenario fact change** ссылается ровно на один **property**
- **scenario rule setting** ссылается ровно на один **scenario**
- **scenario rule setting** ссылается ровно на один **rule**
- **scenario pick** ссылается ровно на один **scenario**
- **scenario departure** ссылается ровно на один **scenario**
- **rulebook version** может ссылаться на один **engine**
- **rulebook version** может ссылаться на один **town**
- **ERB table** может ссылаться на один **ERB table**
- **ERB field** может ссылаться на один **ERB table**
- **ERB user** может ссылаться на один **ERB role**
- **ERB role table permission** может ссылаться на один **ERB role**
- **ERB role table permission** может ссылаться на один **ERB table**
- **ERB role field permission** может ссылаться на один **ERB role**
- **ERB role field permission** может ссылаться на один **ERB field**
- **ERB package** может ссылаться на один **ERB build phase**
- **ERB epic** может ссылаться на один **ERB package**
- **ERB feature** может ссылаться на один **ERB epic**
- **ERB feature** может ссылаться на один **ERB package**
- **ERB user story** может ссылаться на один **ERB build phase**
- **ERB user story** может ссылаться на один **ERB epic**
- **ERB user story** может ссылаться на один **ERB feature**
- **ERB user story** может ссылаться на один **ERB effort class**
- **ERB user story** может ссылаться на один **ERB user story**
- **ERB acceptance criterion** может ссылаться на один **ERB user story**
- **ERB acceptance criterion** может ссылаться на один **ERB acceptance criterion**
- **ERB status snapshot** может ссылаться на один **ERB build phase**
- **ERB story dependency** может ссылаться на один **ERB user story**
- **app user** может ссылаться на один **app role**
- **town** ссылается ровно на один **app user**

## 3 Оперативные правила

_Оперативные правила формулируют, что бизнес **обязывает**, **запрещает** или
рекомендует (**следует**). Структурные правила берутся из обязательных полей и внешних
ключей; семантические — из таблицы Constraints, каждое опирается на булево значение,
которое книга правил уже вычисляет (со ссылкой DR-N в определяющих правилах ниже)._

### Структурные ограничения (из схемы)

- Graph **обязан** иметь label; literal quote; literal type marker; built in source text; user source text; no conclusions text; rounds; big school min size; и street speed, а также фиксировать то, он является «on» ли; то, он является «on» ли; то, он является «on» ли; то, он является «on» ли; то, он является «on» ли; то, он является «on» ли; то, он является «on» ли; то, он является «on» ли; то, он является «on» ли; то, он является «on» ли; то, он является «on» ли; то, он является «on» ли; то, он является «on» ли; и то, он является «closed» ли.
- Rule **обязан** иметь label; explanation; и sort order, а также фиксировать то, он является «enabled» ли и то, он является «addition» ли.
- Firing kind **обязан** ссылаться ровно на один «rule».
- Firing kind **обязан** иметь wording и sort order.
- Thing **обязан** иметь label; kind; и sort order.
- Portrait **обязан** иметь display name; page; image; и sort order.
- Portrait aliase **обязан** ссылаться ровно на один «portrait».
- Property **обязан** иметь label; property kind; и sort order, а также фиксировать то, он является «user addable» ли; то, он имеет «one current value» ли; то, он является «symmetric» ли; и то, он является «transitive» ли.
- Property axiom **обязан** ссылаться ровно на один «firing kind» в роли «kind».
- Property axiom **обязан** ссылаться ровно на один «property».
- Property axiom **обязан** ссылаться ровно на один «property» в роли «first».
- Statement **обязан** ссылаться ровно на один «graph».
- Statement **обязан** ссылаться ровно на один «thing» в роли «subject».
- Statement **обязан** ссылаться ровно на один «property».
- Statement **обязан** иметь activation seq и sort order, а также фиксировать то, он является «listed» ли; то, он является «built in» ли; то, он является «detail» ли; и то, он является «stated» ли.
- Firing **обязан** ссылаться ровно на один «firing kind» в роли «kind».
- Firing **обязан** ссылаться ровно на один «rule».
- Firing **обязан** ссылаться ровно на один «statement» в роли «target».
- Firing **обязан** ссылаться ровно на один «statement» в роли «first».
- Disjoint check **обязан** ссылаться ровно на один «graph».
- Disjoint check **обязан** ссылаться ровно на один «rule».
- Disjoint check **обязан** ссылаться ровно на один «statement» в роли «first».
- Disjoint check **обязан** ссылаться ровно на один «statement» в роли «second».
- Vocabulary **обязан** иметь label; namespace; и sort order.
- Vocabulary link **обязан** ссылаться ровно на один «vocabulary».
- Vocabulary link **обязан** иметь relation; local name; и sort order.
- Competency question **обязан** ссылаться ровно на один «thing» в роли «subject».
- Competency question **обязан** ссылаться ровно на один «property».
- Competency question **обязан** ссылаться ровно на один «thing» в роли «object».
- Competency question **обязан** иметь question; expected; rules on; source; и sort order.
- Scenario **обязан** ссылаться ровно на один «graph».
- Scenario **обязан** иметь label; sort order; button group; и fact baseline, а также фиксировать то, он является «primary» ли; то, он является «clears selection» ли; то, он является «clears form message» ли; и то, он является «everyone leaves» ли.
- Scenario fact change **обязан** ссылаться ровно на один «scenario».
- Scenario fact change **обязан** ссылаться ровно на один «thing» в роли «subject».
- Scenario fact change **обязан** ссылаться ровно на один «property».
- Scenario fact change **обязан** иметь action и sort order, а также фиксировать то, он является «adds to list» ли.
- Scenario rule setting **обязан** ссылаться ровно на один «scenario».
- Scenario rule setting **обязан** ссылаться ровно на один «rule».
- Scenario rule setting **обязан** фиксировать то, он является «enabled» ли.
- Scenario pick **обязан** ссылаться ровно на один «scenario».
- Scenario pick **обязан** иметь pick kind и pick, а также фиксировать то, он является «on» ли.
- Scenario departure **обязан** ссылаться ровно на один «scenario».
- Scenario departure **обязан** иметь thing.
- Node layout **обязан** иметь layout; node key; x; и y.
- Layout slot **обязан** иметь sort order; x; и y.
- Page text **обязан** иметь text.
- Engine **обязан** иметь label; substrate; description; и sort order, а также фиксировать то, он является «default» ли.
- Rulebook tool **обязан** иметь label; adds; sort order; и form.
- Stop **обязан** иметь number; label; chip label; shows; adds; editor path; и form.
- App user **обязан** иметь email address, а также фиксировать то, он является «active» ли.
- ERB customization **обязан** иметь name.
- Town **обязан** ссылаться ровно на один «app user».
- Town **обязан** иметь label и created at.

## 4 Определяющие правила

_Все утверждения выражают истины предметной области; это не процедуры и не
императивы. Вместо «тогда и только тогда» используется «только если», чтобы
одностороннюю необходимость не приняли за эквивалентность. Пометка
**⚠︎ механически** указывает правило, чья детерминированная формулировка верна,
но тяжеловесна — сигнал для необязательной переформулировки, а не дефект._

| ID | Декларативное правило |
|----|------------------|
| **DR-1 Name** | Graph: «name» совпадает с label. |
| **DR-2 Count of Stated Facts** | Graph: «count of stated facts» — это сумма «in effect unit» по записям «statements», связанным с graph. |
| **DR-3 Count of Conclusions** | Graph: «count of conclusions» — это сумма «conclusion unit» по записям «statements», связанным с graph. |
| **DR-4 Count of Violations** | Graph: «count of violations» — это сумма «violation unit» по записям «disjoint checks», связанным с graph. |
| **DR-5 Is Consistent** | Graph считается «consistent», если count of violations равно 0. |
| **DR-6 Count of Pending Conclusions** | Graph: «count of pending conclusions» — это сумма «pending unit» по записям «statements», связанным с graph. |
| **DR-7 Is Complete** | Graph считается «complete», если count of pending conclusions равно 0. |
| **DR-8 Conclusions Message** | Поле «conclusions message» (Graph) определяется по следующему приоритету:<br>1. no conclusions text, если count of conclusions равно 0;<br>2. во всех остальных случаях — пустая строка. |
| **DR-9 Count of Facts to Add** | Graph: «count of facts to add» — это сумма «listed off unit» по записям «statements», связанным с graph. |
| **DR-10 Has Facts to Add** | Graph считается имеющим «facts to add», если count of facts to add больше 0. |
| **DR-11 Next Fact Sort Order** | Graph: «next fact sort order» — это наименьшее значение «sort order» по записям «statements» (graph), которые являются «listed off unit». |
| **DR-12 Max Activation Seq** | Graph: «max activation seq» — это наибольшее значение «activation seq» по записям «statements», связанным с graph. |
| **DR-13 Next Activation Seq** | Graph: «next activation seq» вычисляется как max activation seq плюс 1. |
| **DR-14 Max Listed Sort Order** | Graph: «max listed sort order» — это наибольшее значение «sort order» по записям «statements» (graph), которые являются «listed unit». |
| **DR-15 Next Listed Sort Order** | Graph: «next listed sort order» вычисляется как max listed sort order плюс 1. |
| **DR-16 Max Sort Order** | Graph: «max sort order» — это наибольшее значение «sort order» по записям «statements», связанным с graph. |
| **DR-17 Next Candidate Sort Order** | Graph: «next candidate sort order» вычисляется как max sort order плюс 1. |
| **DR-18 Name** | Rule: «name» совпадает с label. |
| **DR-19 Name** | Firing kind: «name» совпадает с wording. |
| **DR-20 Rule Enabled** | Firing kind: «rule enabled» истинно, когда связанный «rule» является «enabled». |
| **DR-21 Portrait Name** | Thing: «portrait name» — это «display name» связанного «portrait». |
| **DR-22 Portrait Page** | Thing: «portrait page» — берётся из связанного «portrait». |
| **DR-23 Portrait Image** | Thing: «portrait image» — берётся из связанного «portrait». |
| **DR-24 Name** | Thing: «name» совпадает с label. |
| **DR-25 Node Key** | Thing: «node key» совпадает с thing ID. |
| **DR-26 Count of Children** | Thing: «count of children» — это сумма «parent unit» по записям «statements», связанным с thing. |
| **DR-27 Count of Grandchildren** | Thing: «count of grandchildren» — это сумма «grandparent unit» по записям «statements», связанным с thing. |
| **DR-28 Count of Descendants** | Thing: «count of descendants» — это сумма «ancestor unit» по записям «statements», связанным с thing. |
| **DR-29 Count As Place** | Thing: «count as place» — это сумма «place unit» по записям «statements», связанным с thing. |
| **DR-30 Count As Subject** | Thing: «count as subject» — это сумма «holds unit» по записям «statements», связанным с thing. |
| **DR-31 Count As Object** | Thing: «count as object» — это сумма «holds unit» по записям «statements», связанным с thing. |
| **DR-32 Is in Graph** | Thing считается «in graph», если выполняется хотя бы одно из следующего: count as subject больше 0 или count as object больше 0. |
| **DR-33 Node Kind** | Поле «node kind» (Thing) определяется по следующему приоритету:<br>1. пустая строка, если kind пусто;<br>2. «class», если kind равно «class»;<br>3. «place», если count as place больше 0;<br>4. во всех остальных случаях — «person». |
| **DR-34 Name** | Portrait: «name» совпадает с display name. |
| **DR-35 Name** | Portrait aliase: «name» совпадает с portrait alias ID. |
| **DR-36 Name** | Property: «name» совпадает с label. |
| **DR-37 Name** | Property axiom: «name» совпадает с property axiom ID. |
| **DR-38 Subject Label** | Statement: «subject label» — берётся из связанного «subject». |
| **DR-39 Property Label** | Statement: «property label» — берётся из связанного «property». |
| **DR-40 Object Label** | Statement: «object label» — берётся из связанного «object thing». |
| **DR-41 Property Datatype** | Statement: «property datatype» — берётся из связанного «property». |
| **DR-42 Property Has One Current Value** | Statement: «property has one current value» истинно, когда связанный «property» имеет «one current value». |
| **DR-43 Property is Out of Ontology** | Statement: «property is out of ontology» истинно, когда связанный «property» является «out of ontology». |
| **DR-44 Property Domain Class** | Statement: «property domain class» — берётся из связанного «property». |
| **DR-45 Property Range Class** | Statement: «property range class» — берётся из связанного «property». |
| **DR-46 Literal Quote** | Statement: «literal quote» — берётся из связанного «graph». |
| **DR-47 Literal Type Marker** | Statement: «literal type marker» — берётся из связанного «graph». |
| **DR-48 Built in Source Text** | Statement: «built in source text» — берётся из связанного «graph». |
| **DR-49 User Source Text** | Statement: «user source text» — берётся из связанного «graph». |
| **DR-50 Next Fact Sort Order** | Statement: «next fact sort order» — берётся из связанного «graph». |
| **DR-51 Is Literal** | Statement считается «literal», если object thing пусто. |
| **DR-52 Object Text** | Поле «object text» (Statement) определяется по следующему приоритету:<br>1. object value, если object thing пусто;<br>2. во всех остальных случаях — object label. |
| **DR-53 Name** | Statement: «name» вычисляется как subject label, затем пробел, затем property label, затем пробел, затем object text. |
| **DR-54 Words** | Statement: «words» вычисляется как subject label, затем пробел, затем property label, затем пробел, затем literal quote, затем object value, затем literal quote, затем literal type marker, затем property datatype, если object thing пусто, во всех остальных случаях — object label. ⚠︎ механически <!-- rulespeak:reword --> |
| **DR-55 Source** | Поле «source» (Statement) определяется по следующему приоритету:<br>1. built in source text, если признак «built in» установлен;<br>2. во всех остальных случаях — user source text. |
| **DR-56 Subject Property Key** | Statement: «subject property key» вычисляется как subject, затем «|», затем property. |
| **DR-57 Latest Sibling Activation Seq** | Statement: «latest sibling activation seq» — это наибольшее значение «activation seq» по записям «statements», связанным с statement. |
| **DR-58 Is in Effect When Stated** | Statement считается «in effect when stated», если выполняется всё следующее: activation seq больше 0 и выполняется хотя бы одно из следующего: признак «property has one current value» не установлен или activation seq равно latest sibling activation seq. |
| **DR-59 Is in Effect** | Statement считается «in effect», если выполняется всё следующее: признак «stated» установлен; признак «property is out of ontology» не установлен; и выполняется хотя бы одно из следующего: признак «property has one current value» не установлен или activation seq равно latest sibling activation seq. |
| **DR-60 Listed Unit** | Поле «listed unit» (Statement) определяется по следующему приоритету:<br>1. 1, если признак «listed» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-61 In Effect Unit** | Поле «in effect unit» (Statement) определяется по следующему приоритету:<br>1. 1, если признак «in effect» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-62 Listed Off Unit** | Поле «listed off unit» (Statement) определяется по следующему приоритету:<br>1. 1, если выполняется всё следующее: признак «listed» установлен и признак «in effect» не установлен;<br>2. во всех остальных случаях — 0. |
| **DR-63 Is Next to Add** | Statement считается «next to add», если выполняется всё следующее: listed off unit равно 1 и sort order равно next fact sort order. |
| **DR-64 Count of Firings in Round1** | Statement: «count of firings in round1» — это сумма «fired in round1 unit» по записям «firings», связанным с statement. |
| **DR-65 Holds After Round1** | Statement считается удовлетворяющим условию «after round1», если выполняется хотя бы одно из следующего: признак «in effect» установлен или count of firings in round1 больше 0. |
| **DR-66 Count of Firings in Round2** | Statement: «count of firings in round2» — это сумма «fired in round2 unit» по записям «firings», связанным с statement. |
| **DR-67 Holds After Round2** | Statement считается удовлетворяющим условию «after round2», если выполняется хотя бы одно из следующего: признак «in effect» установлен или count of firings in round2 больше 0. |
| **DR-68 Count of Firings in Round3** | Statement: «count of firings in round3» — это сумма «fired in round3 unit» по записям «firings», связанным с statement. |
| **DR-69 Holds** | Statement считается удовлетворяющим условию «», если выполняется хотя бы одно из следующего: признак «in effect» установлен или count of firings in round3 больше 0. |
| **DR-70 Is Conclusion** | Statement считается «conclusion», если выполняется всё следующее: признак «holds» установлен и признак «in effect» не установлен. |
| **DR-71 Holds Unit** | Поле «holds unit» (Statement) определяется по следующему приоритету:<br>1. 1, если признак «holds» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-72 Conclusion Unit** | Поле «conclusion unit» (Statement) определяется по следующему приоритету:<br>1. 1, если признак «conclusion» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-73 Concluded Round** | Поле «concluded round» (Statement) определяется по следующему приоритету:<br>1. 0, если признак «in effect» установлен;<br>2. 1, если признак «holds after round1» установлен;<br>3. 2, если признак «holds after round2» установлен;<br>4. 3, если признак «holds» установлен;<br>5. во всех остальных случаях — 0. |
| **DR-74 Ancestor Unit** | Поле «ancestor unit» (Statement) определяется по следующему приоритету:<br>1. 1, если выполняется всё следующее: признак «holds» установлен и property равно «isAncestorOf»;<br>2. во всех остальных случаях — 0. |
| **DR-75 Parent Unit** | Поле «parent unit» (Statement) определяется по следующему приоритету:<br>1. 1, если выполняется всё следующее: признак «holds» установлен и property равно «isParentOf»;<br>2. во всех остальных случаях — 0. |
| **DR-76 Grandparent Unit** | Поле «grandparent unit» (Statement) определяется по следующему приоритету:<br>1. 1, если выполняется всё следующее: признак «holds» установлен и property равно «isGrandparentOf»;<br>2. во всех остальных случаях — 0. |
| **DR-77 Place Unit** | Поле «place unit» (Statement) определяется по следующему приоритету:<br>1. 1, если выполняется всё следующее: признак «holds» установлен и property равно «attends»;<br>2. во всех остальных случаях — 0. |
| **DR-78 First Round One Order Key** | Statement: «first round one order key» — это наименьшее значение «round one order key» по записям «firings» (statement), которые являются «round one single fired unit». |
| **DR-79 Snap Position** | Поле «snap position» (Statement) определяется по следующему приоритету:<br>1. sort order, если признак «in effect» установлен;<br>2. 100000 плюс first round one order key, если first round one order key больше 0;<br>3. concluded round умножить на 1000000 плюс sort order, если признак «holds» установлен;<br>4. во всех остальных случаях — 0. |
| **DR-80 First Fired Order Key** | Statement: «first fired order key» — это наименьшее значение «order key» по записям «firings» (statement), которые являются «fired unit». |
| **DR-81 Subject Node Key** | Statement: «subject node key» совпадает с subject. |
| **DR-82 Object Node Key** | Поле «object node key» (Statement) определяется по следующему приоритету:<br>1. «literal|», затем object value, затем «|», затем property datatype, если object thing пусто;<br>2. во всех остальных случаях — object thing. |
| **DR-83 Object Thing Node Kind** | Statement: «object thing node kind» — берётся из связанного «object thing». |
| **DR-84 Object Node Kind** | Поле «object node kind» (Statement) определяется по следующему приоритету:<br>1. «value», если object thing пусто;<br>2. во всех остальных случаях — object thing node kind. |
| **DR-85 Object Value Node Label** | Statement: «object value node label» — берётся из связанного «property». |
| **DR-86 Count of Violations As First** | Statement: «count of violations as first» — это сумма «violation unit» по записям «disjoint checks», связанным с statement. |
| **DR-87 Count of Violations As Second** | Statement: «count of violations as second» — это сумма «violation unit» по записям «disjoint checks», связанным с statement. |
| **DR-88 Is in Contradiction** | Statement считается «in contradiction», если выполняется хотя бы одно из следующего: count of violations as first больше 0 или count of violations as second больше 0. |
| **DR-89 Count of Pending Firings** | Statement: «count of pending firings» — это сумма «pending unit» по записям «firings», связанным с statement. |
| **DR-90 Pending Unit** | Поле «pending unit» (Statement) определяется по следующему приоритету:<br>1. 1, если count of pending firings больше 0;<br>2. во всех остальных случаях — 0. |
| **DR-91 Rule Enabled** | Firing: «rule enabled» истинно, когда связанный «rule» является «enabled». |
| **DR-92 Kind Wording** | Firing: «kind wording» — берётся из связанного «kind». |
| **DR-93 Kind Sort Order** | Firing: «kind sort order» — берётся из связанного «kind». |
| **DR-94 Target Subject Label** | Firing: «target subject label» — берётся из связанного «target». |
| **DR-95 Target Property Label** | Firing: «target property label» — берётся из связанного «target». |
| **DR-96 Target Object Text** | Firing: «target object text» — берётся из связанного «target». |
| **DR-97 Target is Conclusion** | Firing: «target is conclusion» истинно, когда связанный «target» является «conclusion». |
| **DR-98 Target Subject Node Key** | Firing: «target subject node key» — берётся из связанного «target». |
| **DR-99 Target Object Node Key** | Firing: «target object node key» — берётся из связанного «target». |
| **DR-100 Target First Fired Order Key** | Firing: «target first fired order key» — берётся из связанного «target». |
| **DR-101 First Words** | Firing: «first words» — берётся из связанного «first». |
| **DR-102 Second Words** | Firing: «second words» — берётся из связанного «second». |
| **DR-103 First is in Effect** | Firing: «first is in effect» истинно, когда связанный «first» является «in effect». |
| **DR-104 First Property** | Firing: «first property» — берётся из связанного «first». |
| **DR-105 First Property Domain Class** | Firing: «first property domain class» — берётся из связанного «first». |
| **DR-106 First Property Range Class** | Firing: «first property range class» — берётся из связанного «first». |
| **DR-107 First Sort Order** | Firing: «first sort order» — берётся из связанного «first». |
| **DR-108 Second is in Effect** | Firing: «second is in effect» истинно, когда связанный «second» является «in effect». |
| **DR-109 First Holds After Round1** | Firing: «first holds after round1» истинно, когда связанный «first» является «holds after round1». |
| **DR-110 Second Holds After Round1** | Firing: «second holds after round1» истинно, когда связанный «second» является «holds after round1». |
| **DR-111 First Holds After Round2** | Firing: «first holds after round2» истинно, когда связанный «first» является «holds after round2». |
| **DR-112 Second Holds After Round2** | Firing: «second holds after round2» истинно, когда связанный «second» является «holds after round2». |
| **DR-113 First Holds** | Firing: «first holds» истинно, когда связанный «first» является «holds». |
| **DR-114 Second Holds** | Firing: «second holds» истинно, когда связанный «second» является «holds». |
| **DR-115 Target Holds** | Firing: «target holds» истинно, когда связанный «target» является «holds». |
| **DR-116 Target Property** | Firing: «target property» — берётся из связанного «target». |
| **DR-117 Target Property is Out of Ontology** | Firing: «target property is out of ontology» истинно, когда связанный «target» является «out of ontology». |
| **DR-118 Applies** | Firing считается удовлетворяющим условию «», если выполняется всё следующее: признак «rule enabled» установлен и признак «target property is out of ontology» не установлен. |
| **DR-119 First Snap Position** | Firing: «first snap position» — берётся из связанного «first». |
| **DR-120 Second Snap Position** | Firing: «second snap position» — берётся из связанного «second». |
| **DR-121 Fired in Round1 Unit** | Поле «fired in round1 unit» (Firing) определяется по следующему приоритету:<br>1. 1, если выполняется всё следующее: признак «applies» установлен; признак «first is in effect» установлен; и выполняется хотя бы одно из следующего: second пусто или признак «second is in effect» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-122 Fired in Round2 Unit** | Поле «fired in round2 unit» (Firing) определяется по следующему приоритету:<br>1. 1, если выполняется всё следующее: признак «applies» установлен; признак «first holds after round1» установлен; и выполняется хотя бы одно из следующего: second пусто или признак «second holds after round1» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-123 Fired in Round3 Unit** | Поле «fired in round3 unit» (Firing) определяется по следующему приоритету:<br>1. 1, если выполняется всё следующее: признак «applies» установлен; признак «first holds after round2» установлен; и выполняется хотя бы одно из следующего: second пусто или признак «second holds after round2» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-124 Round One Single Fired Unit** | Поле «round one single fired unit» (Firing) определяется по следующему приоритету:<br>1. 1, если выполняется всё следующее: fired in round1 unit равно 1 и second пусто;<br>2. во всех остальных случаях — 0. |
| **DR-125 Round One Order Key** | Firing: «round one order key» вычисляется как first sort order умножить на 10 плюс kind sort order. |
| **DR-126 Pending Unit** | Поле «pending unit» (Firing) определяется по следующему приоритету:<br>1. 1, если выполняется всё следующее: признак «applies» установлен; признак «first holds» установлен; выполняется хотя бы одно из следующего: second пусто или признак «second holds» установлен; и признак «target holds» не установлен;<br>2. во всех остальных случаях — 0. |
| **DR-127 Fired Unit** | Firing: «fired unit» совпадает с fired in round3 unit. |
| **DR-128 Round** | Поле «round» (Firing) определяется по следующему приоритету:<br>1. 1, если fired in round1 unit равно 1;<br>2. 2, если fired in round2 unit равно 1;<br>3. 3, если fired in round3 unit равно 1;<br>4. во всех остальных случаях — 0. |
| **DR-129 Order Key** | Firing: «order key» вычисляется как round умножить на 1000000000000000 плюс first snap position умножить на 100000000 плюс kind sort order умножить на 10000000 плюс 0, если second пусто, во всех остальных случаях — second snap position. |
| **DR-130 Is Chosen** | Firing считается «chosen», если выполняется всё следующее: fired unit равно 1; признак «target is conclusion» установлен; и order key равно target first fired order key. |
| **DR-131 Card Text** | Поле «card text» (Firing) определяется по следующему приоритету:<br>1. «Worked out by the », затем kind wording, затем « from “», затем first words, затем «”», затем « and “», затем second words, затем «”», если выполняется хотя бы одно из следующего: kind равно «chain» или kind равно «transitive», во всех остальных случаях — « and “», затем first property, затем « has domain », затем first property domain class, затем «”», если kind равно «domain», во всех остальных случаях — « and “», затем first property, затем « has range », затем first property range class, затем «”», если kind равно «range», во всех остальных случаях — « and “», затем first property, затем « is a subproperty of », затем target property, затем «”», затем точка, если признак «chosen» установлен;<br>2. во всех остальных случаях — пустая строка. ⚠︎ механически <!-- rulespeak:reword --> |
| **DR-132 Name** | Firing: «name» совпадает с firing ID. |
| **DR-133 Rule Enabled** | Disjoint check: «rule enabled» истинно, когда связанный «rule» является «enabled». |
| **DR-134 First Holds** | Disjoint check: «first holds» истинно, когда связанный «first» является «holds». |
| **DR-135 Second Holds** | Disjoint check: «second holds» истинно, когда связанный «second» является «holds». |
| **DR-136 Subject Label** | Disjoint check: «subject label» — берётся из связанного «first». |
| **DR-137 Object Label** | Disjoint check: «object label» — берётся из связанного «first». |
| **DR-138 Violation Unit** | Поле «violation unit» (Disjoint check) определяется по следующему приоритету:<br>1. 1, если выполняется всё следующее: признак «rule enabled» установлен; признак «first holds» установлен; и признак «second holds» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-139 Alarm Text** | Поле «alarm text» (Disjoint check) определяется по следующему приоритету:<br>1. «Contradiction found. », затем subject label, затем « is recorded as both parent and spouse of », затем object label, затем «. Check those facts and the selected disjoint rule.», если violation unit равно 1;<br>2. во всех остальных случаях — пустая строка. |
| **DR-140 Name** | Disjoint check: «name» совпадает с disjoint check ID. |
| **DR-141 Name** | Vocabulary: «name» совпадает с label. |
| **DR-142 Namespace** | Vocabulary link: «namespace» — берётся из связанного «vocabulary». |
| **DR-143 Thing Label** | Vocabulary link: «thing label» — берётся из связанного «thing». |
| **DR-144 Property Label** | Vocabulary link: «property label» — берётся из связанного «property». |
| **DR-145 Curie** | Vocabulary link: «curie» вычисляется как vocabulary, затем «:», затем local name. |
| **DR-146 Term Label** | Поле «term label» (Vocabulary link) определяется по следующему приоритету:<br>1. property label, если thing пусто;<br>2. во всех остальных случаях — thing label. |
| **DR-147 Name** | Vocabulary link: «name» вычисляется как term label, затем пробел, затем relation, затем пробел, затем curie. |
| **DR-148 Name** | Scenario: «name» совпадает с label. |
| **DR-149 Graph Has Facts to Add** | Scenario: «graph has facts to add» истинно, когда связанный «graph» имеет «facts to add». |
| **DR-150 Is Available** | Scenario считается «available», если выполняется хотя бы одно из следующего: fact baseline не равно «next» или признак «graph has facts to add» установлен. |
| **DR-151 Name** | Scenario fact change: «name» совпадает с scenario fact change ID. |
| **DR-152 Name** | Scenario rule setting: «name» совпадает с scenario rule setting ID. |
| **DR-153 Name** | Scenario pick: «name» совпадает с scenario pick ID. |
| **DR-154 Name** | Scenario departure: «name» совпадает с scenario departure ID. |
| **DR-155 Name** | Node layout: «name» совпадает с node layout ID. |
| **DR-156 Name** | Layout slot: «name» совпадает с layout slot ID. |
| **DR-157 Name** | Page text: «name» совпадает с page text ID. |
| **DR-158 Name** | Engine: «name» совпадает с label. |
| **DR-159 Name** | Rulebook tool: «name» совпадает с label. |
| **DR-160 Name** | Stop: «name» совпадает с label. |
| **DR-161 Name** | Rulebook version: «name» вычисляется как «v», затем number. |
| **DR-162 Name** | Rulebook edit: «name» вычисляется как table name, затем пробел, затем row key. |
| **DR-163 Name** | App user: «name» совпадает с display name. |
| **DR-164 Name** | App role: «name» совпадает с title. |
| **DR-165 Name** | Town: «name» совпадает с label. |

## 5 Прослеживаемость к схеме

_Колонка выражения — определение правила в нотации Документация:
та же логика, что хранит книга правил, записанная для бизнес-читателя._

| Элемент схемы | Вид | Выражение |
|----------------|------|------------|
| **Graphs.Name** | формула | `Label` |
| **Graphs.CountOfStatedFacts** | свёртка | `Sum(Statements.InEffectUnit via Graph)` |
| **Graphs.CountOfConclusions** | свёртка | `Sum(Statements.ConclusionUnit via Graph)` |
| **Graphs.CountOfViolations** | свёртка | `Sum(DisjointChecks.ViolationUnit via Graph)` |
| **Graphs.IsConsistent** | формула | `CountOfViolations = 0` |
| **Graphs.CountOfPendingConclusions** | свёртка | `Sum(Statements.PendingUnit via Graph)` |
| **Graphs.IsComplete** | формула | `CountOfPendingConclusions = 0` |
| **Graphs.ConclusionsMessage** | формула | `If(CountOfConclusions = 0, NoConclusionsText, "")` |
| **Graphs.CountOfFactsToAdd** | свёртка | `Sum(Statements.ListedOffUnit via Graph)` |
| **Graphs.HasFactsToAdd** | формула | `CountOfFactsToAdd > 0` |
| **Graphs.NextFactSortOrder** | свёртка | `Min(Statements.SortOrder via Graph)` |
| **Graphs.MaxActivationSeq** | свёртка | `Max(Statements.ActivationSeq via Graph)` |
| **Graphs.NextActivationSeq** | формула | `MaxActivationSeq + 1` |
| **Graphs.MaxListedSortOrder** | свёртка | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextListedSortOrder** | формула | `MaxListedSortOrder + 1` |
| **Graphs.MaxSortOrder** | свёртка | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextCandidateSortOrder** | формула | `MaxSortOrder + 1` |
| **Rules.Name** | формула | `Label` |
| **FiringKinds.Name** | формула | `Wording` |
| **FiringKinds.RuleEnabled** | подстановка | `Lookup(Rules.IsEnabled via Rule)` |
| **Things.PortraitName** | подстановка | `Lookup(Portraits.DisplayName via Portrait)` |
| **Things.PortraitPage** | подстановка | `Lookup(Portraits.Page via Portrait)` |
| **Things.PortraitImage** | подстановка | `Lookup(Portraits.Image via Portrait)` |
| **Things.Name** | формула | `Label` |
| **Things.NodeKey** | формула | `ThingId` |
| **Things.CountOfChildren** | свёртка | `Sum(Statements.ParentUnit via Subject)` |
| **Things.CountOfGrandchildren** | свёртка | `Sum(Statements.GrandparentUnit via Subject)` |
| **Things.CountOfDescendants** | свёртка | `Sum(Statements.AncestorUnit via Subject)` |
| **Things.CountAsPlace** | свёртка | `Sum(Statements.PlaceUnit via ObjectThing)` |
| **Things.CountAsSubject** | свёртка | `Sum(Statements.HoldsUnit via Subject)` |
| **Things.CountAsObject** | свёртка | `Sum(Statements.HoldsUnit via ObjectThing)` |
| **Things.IsInGraph** | формула | `Or(CountAsSubject > 0, CountAsObject > 0)` |
| **Things.NodeKind** | формула | `If(Kind = "", "", If(Kind = "class", "class", If(CountAsPlace > 0, "place", "person")))` |
| **Portraits.Name** | формула | `DisplayName` |
| **PortraitAliases.Name** | формула | `PortraitAliasId` |
| **Properties.Name** | формула | `Label` |
| **PropertyAxioms.Name** | формула | `PropertyAxiomId` |
| **Statements.SubjectLabel** | подстановка | `Lookup(Things.Label via Subject)` |
| **Statements.PropertyLabel** | подстановка | `Lookup(Properties.Label via Property)` |
| **Statements.ObjectLabel** | подстановка | `Lookup(Things.Label via ObjectThing)` |
| **Statements.PropertyDatatype** | подстановка | `Lookup(Properties.Datatype via Property)` |
| **Statements.PropertyHasOneCurrentValue** | подстановка | `Lookup(Properties.HasOneCurrentValue via Property)` |
| **Statements.PropertyIsOutOfOntology** | подстановка | `Lookup(Properties.IsOutOfOntology via Property)` |
| **Statements.PropertyDomainClass** | подстановка | `Lookup(Properties.DomainClass via Property)` |
| **Statements.PropertyRangeClass** | подстановка | `Lookup(Properties.RangeClass via Property)` |
| **Statements.LiteralQuote** | подстановка | `Lookup(Graphs.LiteralQuote via Graph)` |
| **Statements.LiteralTypeMarker** | подстановка | `Lookup(Graphs.LiteralTypeMarker via Graph)` |
| **Statements.BuiltInSourceText** | подстановка | `Lookup(Graphs.BuiltInSourceText via Graph)` |
| **Statements.UserSourceText** | подстановка | `Lookup(Graphs.UserSourceText via Graph)` |
| **Statements.NextFactSortOrder** | подстановка | `Lookup(Graphs.NextFactSortOrder via Graph)` |
| **Statements.IsLiteral** | формула | `ObjectThing = ""` |
| **Statements.ObjectText** | формула | `If(ObjectThing = "", ObjectValue, ObjectLabel)` |
| **Statements.Name** | формула | `Concat(SubjectLabel, " ", PropertyLabel, " ", ObjectText)` |
| **Statements.Words** | формула | `Concat(SubjectLabel, " ", PropertyLabel, " ", If(ObjectThing = "", Concat(LiteralQuote, ObjectValue, LiteralQuote, LiteralTypeMarker, PropertyDatatype), ObjectLabel))` |
| **Statements.Source** | формула | `If(IsBuiltIn, BuiltInSourceText, UserSourceText)` |
| **Statements.SubjectPropertyKey** | формула | `Concat(Subject, "\|", Property)` |
| **Statements.LatestSiblingActivationSeq** | свёртка | `Max(Statements.ActivationSeq via SubjectPropertyKey)` |
| **Statements.IsInEffectWhenStated** | формула | `And(ActivationSeq > 0, Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.IsInEffect** | формула | `And(IsStated, Not(PropertyIsOutOfOntology), Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.ListedUnit** | формула | `If(IsListed, 1, 0)` |
| **Statements.InEffectUnit** | формула | `If(IsInEffect, 1, 0)` |
| **Statements.ListedOffUnit** | формула | `If(And(IsListed, Not(IsInEffect)), 1, 0)` |
| **Statements.IsNextToAdd** | формула | `And(ListedOffUnit = 1, SortOrder = NextFactSortOrder)` |
| **Statements.CountOfFiringsInRound1** | свёртка | `Sum(Firings.FiredInRound1Unit via Target)` |
| **Statements.HoldsAfterRound1** | формула | `If(Or(IsInEffect, CountOfFiringsInRound1 > 0), True())` |
| **Statements.CountOfFiringsInRound2** | свёртка | `Sum(Firings.FiredInRound2Unit via Target)` |
| **Statements.HoldsAfterRound2** | формула | `If(Or(IsInEffect, CountOfFiringsInRound2 > 0), True())` |
| **Statements.CountOfFiringsInRound3** | свёртка | `Sum(Firings.FiredInRound3Unit via Target)` |
| **Statements.Holds** | формула | `If(Or(IsInEffect, CountOfFiringsInRound3 > 0), True())` |
| **Statements.IsConclusion** | формула | `If(And(Holds, Not(IsInEffect)), True())` |
| **Statements.HoldsUnit** | формула | `If(Holds, 1, 0)` |
| **Statements.ConclusionUnit** | формула | `If(IsConclusion, 1, 0)` |
| **Statements.ConcludedRound** | формула | `If(IsInEffect, 0, If(HoldsAfterRound1, 1, If(HoldsAfterRound2, 2, If(Holds, 3, 0))))` |
| **Statements.AncestorUnit** | формула | `If(And(Holds, Property = "isAncestorOf"), 1, 0)` |
| **Statements.ParentUnit** | формула | `If(And(Holds, Property = "isParentOf"), 1, 0)` |
| **Statements.GrandparentUnit** | формула | `If(And(Holds, Property = "isGrandparentOf"), 1, 0)` |
| **Statements.PlaceUnit** | формула | `If(And(Holds, Property = "attends"), 1, 0)` |
| **Statements.FirstRoundOneOrderKey** | свёртка | `Min(Firings.RoundOneOrderKey via Target)` |
| **Statements.SnapPosition** | формула | `If(IsInEffect, SortOrder, If(FirstRoundOneOrderKey > 0, 100000 + FirstRoundOneOrderKey, If(Holds, ConcludedRound * 1000000 + SortOrder, 0)))` |
| **Statements.FirstFiredOrderKey** | свёртка | `Min(Firings.OrderKey via Target)` |
| **Statements.SubjectNodeKey** | формула | `Subject` |
| **Statements.ObjectNodeKey** | формула | `If(ObjectThing = "", Concat("literal\|", ObjectValue, "\|", PropertyDatatype), ObjectThing)` |
| **Statements.ObjectThingNodeKind** | подстановка | `Lookup(Things.NodeKind via ObjectThing)` |
| **Statements.ObjectNodeKind** | формула | `If(ObjectThing = "", "value", ObjectThingNodeKind)` |
| **Statements.ObjectValueNodeLabel** | подстановка | `Lookup(Properties.ValueNodeLabel via Property)` |
| **Statements.CountOfViolationsAsFirst** | свёртка | `Sum(DisjointChecks.ViolationUnit via First)` |
| **Statements.CountOfViolationsAsSecond** | свёртка | `Sum(DisjointChecks.ViolationUnit via Second)` |
| **Statements.IsInContradiction** | формула | `Or(CountOfViolationsAsFirst > 0, CountOfViolationsAsSecond > 0)` |
| **Statements.CountOfPendingFirings** | свёртка | `Sum(Firings.PendingUnit via Target)` |
| **Statements.PendingUnit** | формула | `If(CountOfPendingFirings > 0, 1, 0)` |
| **Firings.RuleEnabled** | подстановка | `Lookup(Rules.IsEnabled via Rule)` |
| **Firings.KindWording** | подстановка | `Lookup(FiringKinds.Wording via Kind)` |
| **Firings.KindSortOrder** | подстановка | `Lookup(FiringKinds.SortOrder via Kind)` |
| **Firings.TargetSubjectLabel** | подстановка | `Lookup(Statements.SubjectLabel via Target)` |
| **Firings.TargetPropertyLabel** | подстановка | `Lookup(Statements.PropertyLabel via Target)` |
| **Firings.TargetObjectText** | подстановка | `Lookup(Statements.ObjectText via Target)` |
| **Firings.TargetIsConclusion** | подстановка | `Lookup(Statements.IsConclusion via Target)` |
| **Firings.TargetSubjectNodeKey** | подстановка | `Lookup(Statements.SubjectNodeKey via Target)` |
| **Firings.TargetObjectNodeKey** | подстановка | `Lookup(Statements.ObjectNodeKey via Target)` |
| **Firings.TargetFirstFiredOrderKey** | подстановка | `Lookup(Statements.FirstFiredOrderKey via Target)` |
| **Firings.FirstWords** | подстановка | `Lookup(Statements.Words via First)` |
| **Firings.SecondWords** | подстановка | `Lookup(Statements.Words via Second)` |
| **Firings.FirstIsInEffect** | подстановка | `Lookup(Statements.IsInEffect via First)` |
| **Firings.FirstProperty** | подстановка | `Lookup(Statements.Property via First)` |
| **Firings.FirstPropertyDomainClass** | подстановка | `Lookup(Statements.PropertyDomainClass via First)` |
| **Firings.FirstPropertyRangeClass** | подстановка | `Lookup(Statements.PropertyRangeClass via First)` |
| **Firings.FirstSortOrder** | подстановка | `Lookup(Statements.SortOrder via First)` |
| **Firings.SecondIsInEffect** | подстановка | `Lookup(Statements.IsInEffect via Second)` |
| **Firings.FirstHoldsAfterRound1** | подстановка | `Lookup(Statements.HoldsAfterRound1 via First)` |
| **Firings.SecondHoldsAfterRound1** | подстановка | `Lookup(Statements.HoldsAfterRound1 via Second)` |
| **Firings.FirstHoldsAfterRound2** | подстановка | `Lookup(Statements.HoldsAfterRound2 via First)` |
| **Firings.SecondHoldsAfterRound2** | подстановка | `Lookup(Statements.HoldsAfterRound2 via Second)` |
| **Firings.FirstHolds** | подстановка | `Lookup(Statements.Holds via First)` |
| **Firings.SecondHolds** | подстановка | `Lookup(Statements.Holds via Second)` |
| **Firings.TargetHolds** | подстановка | `Lookup(Statements.Holds via Target)` |
| **Firings.TargetProperty** | подстановка | `Lookup(Statements.Property via Target)` |
| **Firings.TargetPropertyIsOutOfOntology** | подстановка | `Lookup(Statements.PropertyIsOutOfOntology via Target)` |
| **Firings.Applies** | формула | `And(RuleEnabled, Not(TargetPropertyIsOutOfOntology))` |
| **Firings.FirstSnapPosition** | подстановка | `Lookup(Statements.SnapPosition via First)` |
| **Firings.SecondSnapPosition** | подстановка | `Lookup(Statements.SnapPosition via Second)` |
| **Firings.FiredInRound1Unit** | формула | `If(And(Applies, FirstIsInEffect, Or(Second = "", SecondIsInEffect)), 1, 0)` |
| **Firings.FiredInRound2Unit** | формула | `If(And(Applies, FirstHoldsAfterRound1, Or(Second = "", SecondHoldsAfterRound1)), 1, 0)` |
| **Firings.FiredInRound3Unit** | формула | `If(And(Applies, FirstHoldsAfterRound2, Or(Second = "", SecondHoldsAfterRound2)), 1, 0)` |
| **Firings.RoundOneSingleFiredUnit** | формула | `If(And(FiredInRound1Unit = 1, Second = ""), 1, 0)` |
| **Firings.RoundOneOrderKey** | формула | `FirstSortOrder * 10 + KindSortOrder` |
| **Firings.PendingUnit** | формула | `If(And(Applies, FirstHolds, Or(Second = "", SecondHolds), Not(TargetHolds)), 1, 0)` |
| **Firings.FiredUnit** | формула | `FiredInRound3Unit` |
| **Firings.Round** | формула | `If(FiredInRound1Unit = 1, 1, If(FiredInRound2Unit = 1, 2, If(FiredInRound3Unit = 1, 3, 0)))` |
| **Firings.OrderKey** | формула | `Round * 1000000000000000 + FirstSnapPosition * 100000000 + KindSortOrder * 10000000 + If(Second = "", 0, SecondSnapPosition)` |
| **Firings.IsChosen** | формула | `And(FiredUnit = 1, TargetIsConclusion, OrderKey = TargetFirstFiredOrderKey)` |
| **Firings.CardText** | формула | `If(IsChosen, Concat("Worked out by the ", KindWording, " from “", FirstWords, "”", If(Or(Kind = "chain", Kind = "transitive"), Concat(" and “", SecondWords, "”"), If(Kind = "domain", Concat(" and “", FirstProperty, " has domain ", FirstPropertyDomainClass, "”"), If(Kind = "range", Concat(" and “", FirstProperty, " has range ", FirstPropertyRangeClass, "”"), If(Kind = "subproperty", Concat(" and “", FirstProperty, " is a subproperty of ", TargetProperty, "”"), "")))), "."), "")` |
| **Firings.Name** | формула | `FiringId` |
| **DisjointChecks.RuleEnabled** | подстановка | `Lookup(Rules.IsEnabled via Rule)` |
| **DisjointChecks.FirstHolds** | подстановка | `Lookup(Statements.Holds via First)` |
| **DisjointChecks.SecondHolds** | подстановка | `Lookup(Statements.Holds via Second)` |
| **DisjointChecks.SubjectLabel** | подстановка | `Lookup(Statements.SubjectLabel via First)` |
| **DisjointChecks.ObjectLabel** | подстановка | `Lookup(Statements.ObjectLabel via First)` |
| **DisjointChecks.ViolationUnit** | формула | `If(And(RuleEnabled, FirstHolds, SecondHolds), 1, 0)` |
| **DisjointChecks.AlarmText** | формула | `If(ViolationUnit = 1, Concat("Contradiction found. ", SubjectLabel, " is recorded as both parent and spouse of ", ObjectLabel, ". Check those facts and the selected disjoint rule."), "")` |
| **DisjointChecks.Name** | формула | `DisjointCheckId` |
| **Vocabularies.Name** | формула | `Label` |
| **VocabularyLinks.Namespace** | подстановка | `Lookup(Vocabularies.Namespace via Vocabulary)` |
| **VocabularyLinks.ThingLabel** | подстановка | `Lookup(Things.Label via Thing)` |
| **VocabularyLinks.PropertyLabel** | подстановка | `Lookup(Properties.Label via Property)` |
| **VocabularyLinks.Curie** | формула | `Concat(Vocabulary, ":", LocalName)` |
| **VocabularyLinks.TermLabel** | формула | `If(Thing = "", PropertyLabel, ThingLabel)` |
| **VocabularyLinks.Name** | формула | `Concat(TermLabel, " ", Relation, " ", Curie)` |
| **Scenarios.Name** | формула | `Label` |
| **Scenarios.GraphHasFactsToAdd** | подстановка | `Lookup(Graphs.HasFactsToAdd via Graph)` |
| **Scenarios.IsAvailable** | формула | `Or(FactBaseline <> "next", GraphHasFactsToAdd)` |
| **ScenarioFactChanges.Name** | формула | `ScenarioFactChangeId` |
| **ScenarioRuleSettings.Name** | формула | `ScenarioRuleSettingId` |
| **ScenarioPicks.Name** | формула | `ScenarioPickId` |
| **ScenarioDepartures.Name** | формула | `ScenarioDepartureId` |
| **NodeLayouts.Name** | формула | `NodeLayoutId` |
| **LayoutSlots.Name** | формула | `LayoutSlotId` |
| **PageTexts.Name** | формула | `PageTextId` |
| **Engines.Name** | формула | `Label` |
| **RulebookTools.Name** | формула | `Label` |
| **Stops.Name** | формула | `Label` |
| **RulebookVersions.Name** | формула | `Concat("v", Number)` |
| **RulebookEdits.Name** | формула | `Concat(TableName, " ", RowKey)` |
| **AppUsers.Name** | формула | `DisplayName` |
| **AppRoles.Name** | формула | `Title` |
| **Towns.Name** | формула | `Label` |

---

> **RuleSpeak®** — декларативная нотация бизнес-правил, созданная **Рональдом Г. Россом** по соглашениям **SBVR**, — скоро появится. А пока эта страница показывает обычную документацию. [www.RonRoss.info](https://www.RonRoss.info)
