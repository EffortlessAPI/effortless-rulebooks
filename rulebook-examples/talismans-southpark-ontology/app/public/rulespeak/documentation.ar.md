# 📘 Talisman's South Park ontology explainer — التوثيق

_Jessica Talisman's South Park Ontology Explainer, as a rulebook: the page's ten facts, five rule switches, property wiring, provenance wording and current-value policy are rows, and every conclusion is a formula. Every rule is applied to everything known, six times over, the way her page's own reasoner loops; the rulebook then counts what a seventh round would add (Graphs.IsComplete), so a conclusion it did not reach is reported and never passed over. This rebuild added two rules (Subproperty, Transitive), the ancestor property and the links to outside vocabularies. Every fact that could hold over the cast is a candidate row; app/lib/candidates.mjs writes the candidates when a thing, value or property is added._

> قواعد عمل تصريحية مستخرجة من دفتر القواعد. كل عبارة واردة أدناه تعبّر عن حقيقة
> في مجال العمل؛ فهي ليست إجراءً ولا أمرًا. صيغ دفتر القواعد هي المصدر الوحيد للحقيقة،
> وهذه الوثيقة قراءتها بلغة مبسّطة.

## 1 مفردات العمل

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Graph** | The explainer page as one graph: its wording variables and its totals. | — |
| Label | سمة معرّفة. | _Display name of the graph._ |
| Literal Quote | سمة معرّفة. | _The quote mark written around a literal value in a fact's wording._ |
| Literal Type Marker | سمة معرّفة. | _The marker written between a literal value and its datatype, as in Turtle._ |
| Built in Source Text | سمة معرّفة. | _Source line shown for a fact the page states as a teaching example._ |
| User Source Text | سمة معرّفة. | _Source line shown for a fact the reader stated._ |
| No Conclusions Text | سمة معرّفة. | _Message shown when the selected facts and rules add no conclusion._ |
| Rounds | سمة معرّفة. | _How many times over every rule is applied (tools/set-rounds.py writes the fields of each round and this number)._ |
| Big School Min Size | سمة معرّفة. | _How many students a school needs to be a big school (the town reads it: a big school has at least this many). A setting of the world, never a line of code; the town model holds the same number in its Reasoning table._ |
| Big School is on | صحيح إذا تحقق أنّ نص فارغ. | _The town's switch of the defined class Big school; carried to the town's Reasoning.BigSchoolIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Big School Student is on | صحيح إذا تحقق أنّ نص فارغ. | _The town's switch of the defined class At a big school; carried to the town's Reasoning.BigSchoolStudentIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Empty Building is on | صحيح إذا تحقق أنّ نص فارغ. | _The town's switch of the defined class Empty building; carried to the town's Reasoning.EmptyBuildingIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Street Friends Play is on | صحيح إذا تحقق أنّ نص فارغ. | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Juggler is on | صحيح إذا تحقق أنّ نص فارغ. | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Sibling Fights is on | صحيح إذا تحقق أنّ نص فارغ. | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Favorite Color is on | صحيح إذا تحقق أنّ نص فارغ. | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Address is on | صحيح إذا تحقق أنّ نص فارغ. | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Student Cap is on | صحيح إذا تحقق أنّ نص فارغ. | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Go to School is on | صحيح إذا تحقق أنّ نص فارغ. | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Big School is on | صحيح إذا تحقق أنّ نص فارغ. | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street School Bus is on | صحيح إذا تحقق أنّ نص فارغ. | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Empty School is on | صحيح إذا تحقق أنّ نص فارغ. | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Speed | سمة معرّفة. | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version._ |
| Street Note is Closed | صحيح إذا تحقق أنّ نص فارغ. | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version._ |
| Name | يطابق حقل «label» في السجل نفسه. | _Order 1. Display name of the graph._ |
| Count of Stated Facts | مجموع قيم حقل «in effect unit» عبر سجلات «statements» المرتبطة بسجل «graph». | _Order 5. Facts that are switched on and in effect._ |
| Count of Conclusions | مجموع قيم حقل «conclusion unit» عبر سجلات «statements» المرتبطة بسجل «graph». | _Order 18. Facts that hold only because an enabled rule concluded them._ |
| Count of Violations | مجموع قيم حقل «violation unit» عبر سجلات «disjoint checks» المرتبطة بسجل «graph». | _Order 18. Disjointness checks that found both links between the same pair._ |
| Is Consistent | صحيح إذا تحقق أنّ حقل «count of violations» يساوي 0. | _Order 19. True when no enabled disjointness rule is violated._ |
| Count of Pending Conclusions | مجموع قيم حقل «pending unit» عبر سجلات «statements» المرتبطة بسجل «graph». | _Order 20. Facts the rules that are on conclude and three rounds did not reach._ |
| Is Complete | صحيح إذا تحقق أنّ حقل «count of pending conclusions» يساوي 0. | _Order 21. True when nothing is left to conclude: no rule that is on has premises that hold and a conclusion that does not. The facts that hold are then exactly what the stated facts and those rules entail._ |
| Conclusions Message | يتحدد وفق الأولوية: حقل «no conclusions text» إذا تحقق أنّ حقل «count of conclusions» يساوي 0؛ وفي سائر الحالات نص فارغ. | _Order 19. The empty-state message for the conclusions panel, blank when there are conclusions._ |
| Count of Facts to Add | مجموع قيم حقل «listed off unit» عبر سجلات «statements» المرتبطة بسجل «graph». | _Order 5. Listed facts that are not in effect; the Add next fact button is enabled while this is above zero._ |
| Has Facts to Add | صحيح إذا تحقق أنّ حقل «count of facts to add» أكبر من 0. | _Order 6. True while some listed fact can still be added._ |
| Next Fact Sort Order | أصغر قيم حقل «sort order» عبر سجلات «statements» المرتبطة بسجل «graph» التي تحمل علامة «listed off unit». | _Order 5. List position of the first listed fact that is not in effect._ |
| Max Activation Seq | أكبر قيم حقل «activation seq» عبر سجلات «statements» المرتبطة بسجل «graph». | _Order 1. Highest activation number used so far._ |
| Next Activation Seq | يُحسب على النحو الآتي: حقل «max activation seq» زائد 1. | _Order 2. The activation number the next switched-on fact takes._ |
| Max Listed Sort Order | أكبر قيم حقل «sort order» عبر سجلات «statements» المرتبطة بسجل «graph» التي تحمل علامة «listed unit». | _Order 2. Highest list position among listed facts._ |
| Next Listed Sort Order | يُحسب على النحو الآتي: حقل «max listed sort order» زائد 1. | _Order 3. The list position a newly added fact takes._ |
| Max Sort Order | أكبر قيم حقل «sort order» عبر سجلات «statements» المرتبطة بسجل «graph». | _Order 1. Highest sort order of any fact, listed or candidate._ |
| Next Candidate Sort Order | يُحسب على النحو الآتي: حقل «max sort order» زائد 1. | _Order 2. The sort order a new candidate fact, or a fact removed from the list, takes._ |

<details open>
<summary>بيانات توضيحية</summary>

| Label | Literal Quote | Literal Type Marker | Built in Source Text | User Source Text | No Conclusions Text | Rounds | Big School Min Size | Big School is on | Big School Student is on | Empty Building is on | Street Friends Play is on | Street Juggler is on | Street Sibling Fights is on | Street Favorite Color is on | Street Address is on | Street Student Cap is on | Street Go to School is on | Street Big School is on | Street School Bus is on | Street Empty School is on | Street Speed | Street Note is Closed | Name ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Violations ƒ | Is Consistent ƒ | Count of Pending Conclusions ƒ | Is Complete ƒ | Conclusions Message ƒ | Count of Facts to Add ƒ | Has Facts to Add ƒ | Next Fact Sort Order ƒ | Max Activation Seq ƒ | Next Activation Seq ƒ | Max Listed Sort Order ƒ | Next Listed Sort Order ƒ | Max Sort Order ƒ | Next Candidate Sort Order ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| South Park | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | These facts and selected rules add no further conclusions. Try another fact or rule. | 3 | 2 | true | true | true | true | true | true | true | true | true | true | true | true | true | 2 | true | South Park | 10 | 8 | 0 | true | 0 | true | — | 10 | true | 7 | 23 | 24 | 23 | 24 | 100467 | 100468 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Rule** | The rule switches: the five of her page, and the two this rebuild added (IsAddition). | — |
| Label | سمة معرّفة. | _The rule's name on the page._ |
| Explanation | سمة معرّفة. | _The rule's one-line explanation on the page._ |
| Is Enabled | صحيح إذا تحقق أنّ نص فارغ. | _The rule's checkbox._ |
| Sort Order | سمة معرّفة. | _Position in the rule list._ |
| Is Addition | صحيح إذا تحقق أنّ نص فارغ. | _TRUE for a rule this rebuild added. Her page has the five where it is FALSE, and shows no other._ |
| Name | يطابق حقل «label» في السجل نفسه. | _Order 1. The rule's name._ |

<details open>
<summary>بيانات توضيحية</summary>

| Label | Explanation | Is Enabled | Sort Order | Is Addition | Name ƒ |
|---|---|---|---|---|---|
| Inverse | A parent link also gives a child link between the same two people. | true | 1 | false | Inverse |
| Symmetric | A friend link or a spouse link is true for both people. | true | 2 | false | Symmetric |
| Property chain | A parent of a parent is a grandparent. | false | 4 | false | Property chain |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Firing Kind** | The ways a rule can apply. Domain and range belong to one rule but are worded apart; 'disjoint' names the rule the disjointness checks answer to; 'subproperty' and 'transitive' are the two kinds this rebuild added. | — |
| Rule | سمة معرّفة. | _The rule switch this kind belongs to._ |
| Wording | سمة معرّفة. | _How a conclusion card names the rule, as in 'Worked out by the inverse rule'._ |
| Sort Order | سمة معرّفة. | _Order in which the page's reasoner tries the kinds for one fact._ |
| Name | يطابق حقل «wording» في السجل نفسه. | _Order 1. The kind's wording._ |
| Rule Enabled | صحيح عندما يكون السجل المرتبط عبر حقل «rule» مصنّفًا على أنه «enabled». | _Order 1. Whether the owning rule is switched on._ |

<details open>
<summary>بيانات توضيحية</summary>

| Wording | Sort Order | Name ƒ | Rule Enabled ƒ |
|---|---|---|---|
| inverse rule | 1 | inverse rule | true |
| symmetric rule | 2 | symmetric rule | true |
| property chain rule | 3 | property chain rule | false |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Thing** | Every individual and class the page can draw. | — |
| Label | سمة معرّفة. | _The name the page shows._ |
| Kind | سمة معرّفة. | _'individual' or 'class'._ |
| Sort Order | سمة معرّفة. | _Position in the cast._ |
| Portrait | سمة معرّفة. | _The portrait drawn for this thing; set when its name matches a portrait alias._ |
| Sub Class of | سمة معرّفة. | _For a class: the ThingId of the broader class it is a kind of (rdfs:subClassOf). With the Subclass rule on, a member of this class is concluded to be a member of that one. Blank for an individual, and for a class that is a kind of nothing named here._ |
| Portrait Name | حقل «display name» من السجل المرتبط عبر حقل «portrait». | _Order 1. The name on the portrait's Fandom page._ |
| Portrait Page | مأخوذ من السجل المرتبط عبر حقل «portrait». | _Order 1. The Fandom page credited for the portrait._ |
| Portrait Image | مأخوذ من السجل المرتبط عبر حقل «portrait». | _Order 1. The original Fandom image._ |
| Name | يطابق حقل «label» في السجل نفسه. | _Order 1. The thing's name._ |
| Node Key | يطابق حقل «thing ID» في السجل نفسه. | _Order 1. The key the graph draws this thing under._ |
| Count of Children | مجموع قيم حقل «parent unit» عبر سجلات «statements» المرتبطة بسجل «thing». | _Order 17. People this thing is a parent of, stated or concluded._ |
| Count of Grandchildren | مجموع قيم حقل «grandparent unit» عبر سجلات «statements» المرتبطة بسجل «thing». | _Order 17. People this thing is a grandparent of._ |
| Count of Descendants | مجموع قيم حقل «ancestor unit» عبر سجلات «statements» المرتبطة بسجل «thing». | _Order 17. People this thing is an ancestor of._ |
| Count As Place | مجموع قيم حقل «place unit» عبر سجلات «statements» المرتبطة بسجل «thing». | _Order 17. Holding attends facts whose object is this thing._ |
| Count As Subject | مجموع قيم حقل «holds unit» عبر سجلات «statements» المرتبطة بسجل «thing». | _Order 17. Holding facts about this thing._ |
| Count As Object | مجموع قيم حقل «holds unit» عبر سجلات «statements» المرتبطة بسجل «thing». | _Order 17. Holding facts that point at this thing._ |
| Is in Graph | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: حقل «count as subject» أكبر من 0 أو حقل «count as object» أكبر من 0. | _Order 18. True when the graph draws this thing._ |
| Node Kind | يتحدد وفق الأولوية: نص فارغ إذا تحقق أنّ حقل «kind» فارغ; «class» إذا تحقق أنّ حقل «kind» يساوي «class»; «place» إذا تحقق أنّ حقل «count as place» أكبر من 0؛ وفي سائر الحالات «person». | _Order 18. How the graph draws the thing: a class, a place someone attends, or a person._ |

<details open>
<summary>بيانات توضيحية</summary>

| Label | Kind | Sort Order | Sub Class of | Portrait Name ƒ | Portrait Page ƒ | Portrait Image ƒ | Name ƒ | Node Key ƒ | Count of Children ƒ | Count of Grandchildren ƒ | Count of Descendants ƒ | Count As Place ƒ | Count As Subject ƒ | Count As Object ƒ | Is in Graph ƒ | Node Kind ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy | individual | 2 | — | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | Randy | Randy | 2 | 0 | 0 | 0 | 3 | 3 | true | person |
| Sharon | individual | 4 | — | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | Sharon | Sharon | 0 | 0 | 0 | 0 | 1 | 1 | true | person |
| Stan | individual | 3 | — | Stan Marsh | https://southpark.fandom.com/wiki/Stan_Marsh | https://static.wikia.nocookie.net/southpark/images/c/c6/Stan-marsh-0.png/revision/latest | Stan | Stan | 0 | 0 | 0 | 0 | 7 | 2 | true | person |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Portrait** | The page's Fandom portraits, including those for characters a reader may add. | — |
| Display Name | سمة معرّفة. | _The name on the portrait's Fandom page._ |
| Page | سمة معرّفة. | _The Fandom page credited for the portrait._ |
| Image | سمة معرّفة. | _The original Fandom image._ |
| Sort Order | سمة معرّفة. | _Position in the credits._ |
| Name | يطابق حقل «display name» في السجل نفسه. | _Order 1. The portrait's name._ |

<details open>
<summary>بيانات توضيحية</summary>

| Display Name | Page | Image | Sort Order | Name ƒ |
|---|---|---|---|---|
| Marvin Marsh | https://southpark.fandom.com/wiki/Marvin_Marsh | https://static.wikia.nocookie.net/southpark/images/d/db/Marsh-family-grandpa-marsh-w-purple-blanket.png/revision/latest | 1 | Marvin Marsh |
| Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | 2 | Randy Marsh |
| Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | 3 | Sharon Marsh |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Portrait Aliase** | The names a portrait answers to. A new thing whose name matches an alias gets that portrait. | — |
| Portrait | سمة معرّفة. | _The portrait this name selects._ |
| Name | يطابق حقل «portrait alias ID» في السجل نفسه. | _Order 1. The alias._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ |
|---|
| marvin |
| marvin marsh |
| grandpa marsh |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Property** | The properties, with what the symmetric, transitive, domain and range rules read. Axioms that relate one property to another (inverse, subproperty, chain, disjoint) are rows of PropertyAxioms. Ten are her page's; isAncestorOf was added by this rebuild. | — |
| Label | سمة معرّفة. | _The property's wording on the page._ |
| Property Kind | سمة معرّفة. | _'object' links two things, 'datatype' links a thing to a value, 'type' states class membership._ |
| Datatype | سمة معرّفة. | _The value's XML Schema datatype for a datatype property; blank otherwise._ |
| Is User Addable | صحيح إذا تحقق أنّ نص فارغ. | _Offered in the page's Add fact form._ |
| Has One Current Value | صحيح إذا تحقق أنّ نص فارغ. | _The page keeps one current value per person: switching a value on replaces the earlier one._ |
| Is Symmetric | صحيح إذا تحقق أنّ نص فارغ. | _The symmetric rule makes this link true in both directions._ |
| Is Transitive | صحيح إذا تحقق أنّ نص فارغ. | _The transitive rule carries this link along itself: when A has it to B and B has it to C, A has it to C (owl:TransitiveProperty)._ |
| Is Out of Ontology | صحيح إذا تحقق أنّ نص فارغ. | _The property has been taken out of this town's ontology. Its stated facts are kept but none is in effect: no rule reads them and the pages do not offer it. Blank (as a property added anywhere is) means it is in._ |
| Pick Group | سمة معرّفة. | _The group of the town's pop-up this property is listed under (the town's PickGroups table; a property an AI adds leaves it blank and is listed under Other)._ |
| Domain Class | سمة معرّفة. | _The class the domain rule gives this property's subject._ |
| Range Class | سمة معرّفة. | _The class the range rule gives this property's object._ |
| Sort Order | سمة معرّفة. | _Position in the Add fact form's property list._ |
| Value Node Label | سمة معرّفة. | _The small label under a value node for this property: 'role value' or 'number value'._ |
| Current Value Wording | سمة معرّفة. | _How the Add fact form names a replaced value, as in 'Stan now has grade level 5'._ |
| Input Name | سمة معرّفة. | _How the integer check names this property's value, as in 'for grade level'._ |
| Record Kind | سمة معرّفة. | _The word the current-record summary uses for this property's values: role, grade or school._ |
| Record Order | سمة معرّفة. | _Position of this property in the current-record summary._ |
| Name | يطابق حقل «label» في السجل نفسه. | _Order 1. The property's wording._ |

<details open>
<summary>بيانات توضيحية</summary>

| Label | Property Kind | Datatype | Is User Addable | Has One Current Value | Is Symmetric | Is Transitive | Is Out of Ontology | Pick Group | Sort Order | Value Node Label | Current Value Wording | Input Name | Record Kind | Record Order | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| is parent of | object | — | true | false | false | false | false | family | 1 | — | — | — | — | — | is parent of |
| is child of | object | — | true | false | false | false | false | family | 2 | — | — | — | — | — | is child of |
| is spouse of | object | — | true | false | true | false | false | family | 3 | — | — | — | — | — | is spouse of |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Property Axiom** | Axioms that relate one property to others, as OWL states them: an inverse (owl:inverseOf), a subproperty (rdfs:subPropertyOf), a two-link chain (owl:propertyChainAxiom) or a disjoint pair (owl:propertyDisjointWith). Property is the axiom's subject, as OWL writes it. The candidate generator reads these rows. | — |
| Kind | سمة معرّفة. | _inverse, subproperty, chain or disjoint._ |
| Property | سمة معرّفة. | _The property the axiom is about: the one inverted, the narrower one of a subproperty, the one a chain derives, or the first of a disjoint pair._ |
| First | سمة معرّفة. | _The inverse property, the broader property a subproperty implies, the chain's first link, or the other property of a disjoint pair._ |
| Second | سمة معرّفة. | _The chain's second link._ |
| Name | يطابق حقل «property axiom ID» في السجل نفسه. | _Order 1. The axiom's key._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ |
|---|
| inverse:isParentOf |
| disjoint:isParentOf~isSpouseOf |
| inverse:isChildOf |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Statement** | Every fact the page can state or conclude about the cast. A listed fact appears in the page's fact list; the rest are candidates that only a rule can make hold. | — |
| Graph | سمة معرّفة. | _The graph the fact belongs to._ |
| Subject | سمة معرّفة. | _What the fact describes._ |
| Property | سمة معرّفة. | _How the subject connects to the object._ |
| Object Thing | سمة معرّفة. | _The related thing, for an object or type property._ |
| Object Value | سمة معرّفة. | _The literal value, for a datatype property._ |
| Is Listed | صحيح إذا تحقق أنّ نص فارغ. | _Shown in the page's fact list._ |
| Is Built in | صحيح إذا تحقق أنّ نص فارغ. | _One of the page's teaching facts; the reader cannot remove it._ |
| Is Detail | صحيح إذا تحقق أنّ نص فارغ. | _One of Stan's detail facts that Show Stan's details switches on._ |
| Is Stated | صحيح إذا تحقق أنّ نص فارغ. | _The fact's checkbox._ |
| Activation Seq | سمة معرّفة. | _When the fact was last switched on, as a running number; decides which value is current._ |
| Sort Order | سمة معرّفة. | _Position in the fact list; candidates follow the listed facts._ |
| Subject Label | مأخوذ من السجل المرتبط عبر حقل «subject». | _Order 1. The subject's name._ |
| Property Label | مأخوذ من السجل المرتبط عبر حقل «property». | _Order 1. The property's wording._ |
| Object Label | مأخوذ من السجل المرتبط عبر حقل «object thing». | _Order 1. The object's name, for an object or type property._ |
| Property Datatype | مأخوذ من السجل المرتبط عبر حقل «property». | _Order 1. The value's datatype, for a datatype property._ |
| Property Has One Current Value | صحيح عندما يكون السجل المرتبط عبر حقل «property» حائزًا على «one current value». | _Order 1. Whether the property keeps one current value per person._ |
| Property is Out of Ontology | صحيح عندما يكون السجل المرتبط عبر حقل «property» مصنّفًا على أنه «out of ontology». | _Order 1. Whether the property has been taken out of this town's ontology (Properties.IsOutOfOntology)._ |
| Property Domain Class | مأخوذ من السجل المرتبط عبر حقل «property». | _Order 1. The property's domain class._ |
| Property Range Class | مأخوذ من السجل المرتبط عبر حقل «property». | _Order 1. The property's range class._ |
| Literal Quote | مأخوذ من السجل المرتبط عبر حقل «graph». | _Order 1. The graph's literal quote mark._ |
| Literal Type Marker | مأخوذ من السجل المرتبط عبر حقل «graph». | _Order 1. The graph's datatype marker._ |
| Built in Source Text | مأخوذ من السجل المرتبط عبر حقل «graph». | _Order 1. The graph's source line for a teaching fact._ |
| User Source Text | مأخوذ من السجل المرتبط عبر حقل «graph». | _Order 1. The graph's source line for a reader's fact._ |
| Next Fact Sort Order | مأخوذ من السجل المرتبط عبر حقل «graph». | _Order 6. List position of the next fact to add._ |
| Is Literal | صحيح إذا تحقق أنّ حقل «object thing» فارغ. | _Order 1. True when the object is a value rather than a thing._ |
| Object Text | يتحدد وفق الأولوية: حقل «object value» إذا تحقق أنّ حقل «object thing» فارغ؛ وفي سائر الحالات حقل «object label». | _Order 2. The object's name or the value._ |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم مسافة، ثم حقل «property label»، ثم مسافة، ثم حقل «object text». | _Order 3. The fact in words._ |
| Words | يُحسب على النحو الآتي: حقل «subject label»، ثم مسافة، ثم حقل «property label»، ثم مسافة، ثم حقل «literal quote»، ثم حقل «object value»، ثم حقل «literal quote»، ثم حقل «literal type marker»، ثم حقل «property datatype» إذا تحقق أنّ حقل «object thing» فارغ، وفي سائر الحالات حقل «object label». ⚠︎ آلي <!-- rulespeak:reword --> | _Order 2. The fact as a conclusion card quotes it, with a literal written in Turtle form._ |
| Source | يتحدد وفق الأولوية: حقل «built in source text» إذا تحقق أنّ علامة «built in» مفعّلة؛ وفي سائر الحالات حقل «user source text». | _Order 2. Where a listed fact came from._ |
| Subject Property Key | يُحسب على النحو الآتي: حقل «subject»، ثم «|»، ثم حقل «property». | _Order 1. Groups the values one subject has for one property._ |
| Latest Sibling Activation Seq | أكبر قيم حقل «activation seq» عبر سجلات «statements» المرتبطة بسجل «statement». | _Order 2. The most recent activation among this subject's values for this property._ |
| Is in Effect When Stated | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «activation seq» أكبر من 0؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «property has one current value» غير مفعّلة أو حقل «activation seq» يساوي حقل «latest sibling activation seq». | _Order 3. Switched on at some time, and switching it on again puts it in effect with the number it has: its property keeps every value, or it is the most recently switched on of this subject's values for this property. So a fact switched off and back on is the same statement as before (and the rulebook the same version)._ |
| Is in Effect | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة؛ وعلامة «property is out of ontology» غير مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «property has one current value» غير مفعّلة أو حقل «activation seq» يساوي حقل «latest sibling activation seq». | _Order 3. Switched on, its property part of the town's ontology and, for a one-value property, the most recently switched-on value. Drawn as a solid line._ |
| Listed Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «listed» مفعّلة؛ وفي سائر الحالات 0. | _Order 1. 1 when the fact is in the fact list._ |
| In Effect Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «in effect» مفعّلة؛ وفي سائر الحالات 0. | _Order 4. 1 when the fact is in effect._ |
| Listed Off Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «listed» مفعّلة وعلامة «in effect» غير مفعّلة؛ وفي سائر الحالات 0. | _Order 4. 1 when the fact is listed but not in effect._ |
| Is Next to Add | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «listed off unit» يساوي 1 وحقل «sort order» يساوي حقل «next fact sort order». | _Order 7. The fact the Add next fact button switches on._ |
| Count of Firings in Round1 | مجموع قيم حقل «fired in round1 unit» عبر سجلات «firings» المرتبطة بسجل «statement». | _Order 6. Rule applications that conclude this fact by the first round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round1 | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «in effect» مفعّلة أو حقل «count of firings in round1» أكبر من 0. | _Order 7. TRUE when the fact is in effect or a rule has concluded it by the end of the first round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round2 | مجموع قيم حقل «fired in round2 unit» عبر سجلات «firings» المرتبطة بسجل «statement». | _Order 10. Rule applications that conclude this fact by the second round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round2 | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «in effect» مفعّلة أو حقل «count of firings in round2» أكبر من 0. | _Order 11. TRUE when the fact is in effect or a rule has concluded it by the end of the second round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round3 | مجموع قيم حقل «fired in round3 unit» عبر سجلات «firings» المرتبطة بسجل «statement». | _Order 14. Rule applications that conclude this fact by the third round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «in effect» مفعّلة أو حقل «count of firings in round3» أكبر من 0. | _Order 15. TRUE when in effect or concluded by an enabled rule; the graph draws it. Every rule is applied to everything known, three times over, as her page's own reasoner loops (CountOfFiringsInRound1 to 3); Graphs.IsComplete says whether one more round would add anything. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Is Conclusion | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وعلامة «in effect» غير مفعّلة. | _Order 16. TRUE when the fact holds only because a rule concluded it; drawn dashed. Blank otherwise: a stated fact is not a conclusion, and a fact nothing concludes is not known (never FALSE)._ |
| Holds Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «holds» مفعّلة؛ وفي سائر الحالات 0. | _Order 16. 1 when the fact holds._ |
| Conclusion Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «conclusion» مفعّلة؛ وفي سائر الحالات 0. | _Order 17. 1 when the fact is a conclusion._ |
| Concluded Round | يتحدد وفق الأولوية: 0 إذا تحقق أنّ علامة «in effect» مفعّلة; 1 إذا تحقق أنّ علامة «holds after round1» مفعّلة; 2 إذا تحقق أنّ علامة «holds after round2» مفعّلة; 3 إذا تحقق أنّ علامة «holds» مفعّلة؛ وفي سائر الحالات 0. | _Order 16. The round in which a rule first concluded this fact; 0 for a fact that is in effect, or not known._ |
| Ancestor Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وحقل «property» يساوي «isAncestorOf»؛ وفي سائر الحالات 0. | _Order 16. 1 for a holding ancestor link._ |
| Parent Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وحقل «property» يساوي «isParentOf»؛ وفي سائر الحالات 0. | _Order 16. 1 for a holding parent link._ |
| Grandparent Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وحقل «property» يساوي «isGrandparentOf»؛ وفي سائر الحالات 0. | _Order 16. 1 for a holding grandparent link._ |
| Place Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وحقل «property» يساوي «attends»؛ وفي سائر الحالات 0. | _Order 16. 1 for a holding attends link._ |
| First Round One Order Key | أصغر قيم حقل «round one order key» عبر سجلات «firings» المرتبطة بسجل «statement» التي تحمل علامة «round one single fired unit». | _Order 7. Order key of the first one-premise rule application that concludes this fact from a stated fact, in the first round._ |
| Snap Position | يتحدد وفق الأولوية: حقل «sort order» إذا تحقق أنّ علامة «in effect» مفعّلة; 100000 زائد حقل «first round one order key» إذا تحقق أنّ حقل «first round one order key» أكبر من 0; حقل «concluded round» مضروبًا في 1000000 زائد حقل «sort order» إذا تحقق أنّ علامة «holds» مفعّلة؛ وفي سائر الحالات 0. | _Order 17. Where the page's reasoner meets this fact as a premise: a stated fact at its list position; a fact a one-premise rule concluded from a stated fact after every stated fact, in the order it was concluded (her page's order); any other conclusion after those, by its round._ |
| First Fired Order Key | أصغر قيم حقل «order key» عبر سجلات «firings» المرتبطة بسجل «statement» التي تحمل علامة «fired unit». | _Order 20. Order key of the first rule application that concludes this fact, in the page reasoner's order._ |
| Subject Node Key | يطابق حقل «subject» في السجل نفسه. | _Order 1. The graph node this fact starts from._ |
| Object Node Key | يتحدد وفق الأولوية: «literal|»، ثم حقل «object value»، ثم «|»، ثم حقل «property datatype» إذا تحقق أنّ حقل «object thing» فارغ؛ وفي سائر الحالات حقل «object thing». | _Order 2. The graph node this fact points at: the thing, or one node per value and datatype._ |
| Object Thing Node Kind | مأخوذ من السجل المرتبط عبر حقل «object thing». | _Order 19. How the graph draws the object thing._ |
| Object Node Kind | يتحدد وفق الأولوية: «value» إذا تحقق أنّ حقل «object thing» فارغ؛ وفي سائر الحالات حقل «object thing node kind». | _Order 20. How the graph draws the object: a value, a class, a place or a person._ |
| Object Value Node Label | مأخوذ من السجل المرتبط عبر حقل «property». | _Order 1. The small label under a value node._ |
| Count of Violations As First | مجموع قيم حقل «violation unit» عبر سجلات «disjoint checks» المرتبطة بسجل «statement». | _Order 18. Violated disjointness checks naming this fact first._ |
| Count of Violations As Second | مجموع قيم حقل «violation unit» عبر سجلات «disjoint checks» المرتبطة بسجل «statement». | _Order 18. Violated disjointness checks naming this fact second._ |
| Is in Contradiction | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: حقل «count of violations as first» أكبر من 0 أو حقل «count of violations as second» أكبر من 0. | _Order 19. Part of a contradiction the disjoint rule found; drawn in the alarm colour._ |
| Count of Pending Firings | مجموع قيم حقل «pending unit» عبر سجلات «firings» المرتبطة بسجل «statement». | _Order 18. Rule applications whose premises hold while this fact does not: what a further round would conclude._ |
| Pending Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ حقل «count of pending firings» أكبر من 0؛ وفي سائر الحالات 0. | _Order 19. 1 when the rules that are on conclude this fact, and three rounds did not reach it._ |

<details open>
<summary>بيانات توضيحية</summary>

| Object Value | Is Listed | Is Built in | Is Detail | Is Stated | Activation Seq | Sort Order | Subject Label ƒ | Property Label ƒ | Object Label ƒ | Property Datatype ƒ | Property Has One Current Value ƒ | Property is Out of Ontology ƒ | Property Domain Class ƒ | Property Range Class ƒ | Literal Quote ƒ | Literal Type Marker ƒ | Built in Source Text ƒ | User Source Text ƒ | Next Fact Sort Order ƒ | Is Literal ƒ | Object Text ƒ | Name ƒ | Words ƒ | Source ƒ | Subject Property Key ƒ | Latest Sibling Activation Seq ƒ | Is in Effect When Stated ƒ | Is in Effect ƒ | Listed Unit ƒ | In Effect Unit ƒ | Listed Off Unit ƒ | Is Next to Add ƒ | Count of Firings in Round1 ƒ | Holds After Round1 ƒ | Count of Firings in Round2 ƒ | Holds After Round2 ƒ | Count of Firings in Round3 ƒ | Holds ƒ | Is Conclusion ƒ | Holds Unit ƒ | Conclusion Unit ƒ | Concluded Round ƒ | Ancestor Unit ƒ | Parent Unit ƒ | Grandparent Unit ƒ | Place Unit ƒ | First Round One Order Key ƒ | Snap Position ƒ | First Fired Order Key ƒ | Subject Node Key ƒ | Object Node Key ƒ | Object Thing Node Kind ƒ | Object Node Kind ƒ | Object Value Node Label ƒ | Count of Violations As First ƒ | Count of Violations As Second ƒ | Is in Contradiction ƒ | Count of Pending Firings ƒ | Pending Unit ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| — | false | false | false | false | 0 | 100007 | Randy | is parent of | Sharon | — | false | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 7 | false | Sharon | Randy is parent of Sharon | Randy is parent of Sharon | Stated by you on this page. | Randy\|isParentOf | 3 | false | false | 0 | 0 | 0 | false | 0 | — | 0 | — | 0 | — | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0.0 | 0.0 | 0.0 | Randy | Sharon | person | person | — | 0 | 0 | false | 0 | 0 |
| — | true | true | false | true | 2 | 2 | Randy | is parent of | Stan | — | false | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 7 | false | Stan | Randy is parent of Stan | Randy is parent of Stan | Stated as a teaching example on this page. | Randy\|isParentOf | 3 | true | true | 1 | 1 | 0 | false | 0 | true | 1 | true | 1 | true | — | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0.0 | 2.0 | 2010002110000000.0 | Randy | Stan | person | person | — | 0 | 0 | false | 0 | 0 |
| — | true | true | false | true | 3 | 3 | Randy | is parent of | Shelly | — | false | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 7 | false | Shelly | Randy is parent of Shelly | Randy is parent of Shelly | Stated as a teaching example on this page. | Randy\|isParentOf | 3 | true | true | 1 | 1 | 0 | false | 0 | true | 1 | true | 1 | true | — | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0.0 | 3.0 | 2010003110000000.0 | Randy | Shelly | person | person | — | 0 | 0 | false | 0 | 0 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Firing** | Every way a rule could conclude a candidate fact from the facts that hold: one row per rule application, with the round it fires in. | — |
| Kind | سمة معرّفة. | _How the rule applies._ |
| Rule | سمة معرّفة. | _The rule switch._ |
| Target | سمة معرّفة. | _The fact this application concludes._ |
| First | سمة معرّفة. | _The premise._ |
| Second | سمة معرّفة. | _The second premise, for the property chain._ |
| Rule Enabled | صحيح عندما يكون السجل المرتبط عبر حقل «rule» مصنّفًا على أنه «enabled». | _Order 1. Whether the rule is switched on._ |
| Kind Wording | مأخوذ من السجل المرتبط عبر حقل «kind». | _Order 1. How the card names the rule._ |
| Kind Sort Order | مأخوذ من السجل المرتبط عبر حقل «kind». | _Order 1. The kind's place in the reasoner's order._ |
| Target Subject Label | مأخوذ من السجل المرتبط عبر حقل «target». | _Order 2. The concluded fact's subject._ |
| Target Property Label | مأخوذ من السجل المرتبط عبر حقل «target». | _Order 2. The concluded fact's property._ |
| Target Object Text | مأخوذ من السجل المرتبط عبر حقل «target». | _Order 3. The concluded fact's object._ |
| Target is Conclusion | صحيح عندما يكون السجل المرتبط عبر حقل «target» مصنّفًا على أنه «conclusion». | _Order 17. Whether the concluded fact is new._ |
| Target Subject Node Key | مأخوذ من السجل المرتبط عبر حقل «target». | _Order 2. The concluded fact's subject node._ |
| Target Object Node Key | مأخوذ من السجل المرتبط عبر حقل «target». | _Order 3. The concluded fact's object node._ |
| Target First Fired Order Key | مأخوذ من السجل المرتبط عبر حقل «target». | _Order 21. The order key of the concluded fact's first application._ |
| First Words | مأخوذ من السجل المرتبط عبر حقل «first». | _Order 3. The premise as the card quotes it._ |
| Second Words | مأخوذ من السجل المرتبط عبر حقل «second». | _Order 3. The second premise as the card quotes it._ |
| First is in Effect | صحيح عندما يكون السجل المرتبط عبر حقل «first» مصنّفًا على أنه «in effect». | _Order 4. Whether the premise is in effect._ |
| First Property | مأخوذ من السجل المرتبط عبر حقل «first». | _Order 1. The premise's property key, as the card's axiom names it._ |
| First Property Domain Class | مأخوذ من السجل المرتبط عبر حقل «first». | _Order 2. The premise property's domain class._ |
| First Property Range Class | مأخوذ من السجل المرتبط عبر حقل «first». | _Order 2. The premise property's range class._ |
| First Sort Order | مأخوذ من السجل المرتبط عبر حقل «first». | _Order 1. The premise's list position._ |
| Second is in Effect | صحيح عندما يكون السجل المرتبط عبر حقل «second» مصنّفًا على أنه «in effect». | _Order 4. Whether the second premise is in effect._ |
| First Holds After Round1 | صحيح عندما يكون السجل المرتبط عبر حقل «first» موسومًا بعلامة «holds after round1». | _Order 8. Whether the premise holds after the first round._ |
| Second Holds After Round1 | صحيح عندما يكون السجل المرتبط عبر حقل «second» موسومًا بعلامة «holds after round1». | _Order 8. Whether the second premise holds after the first round._ |
| First Holds After Round2 | صحيح عندما يكون السجل المرتبط عبر حقل «first» موسومًا بعلامة «holds after round2». | _Order 12. Whether the premise holds after the second round._ |
| Second Holds After Round2 | صحيح عندما يكون السجل المرتبط عبر حقل «second» موسومًا بعلامة «holds after round2». | _Order 12. Whether the second premise holds after the second round._ |
| First Holds | صحيح عندما يكون السجل المرتبط عبر حقل «first» موسومًا بعلامة «holds». | _Order 16. Whether the premise holds._ |
| Second Holds | صحيح عندما يكون السجل المرتبط عبر حقل «second» موسومًا بعلامة «holds». | _Order 16. Whether the second premise holds._ |
| Target Holds | صحيح عندما يكون السجل المرتبط عبر حقل «target» موسومًا بعلامة «holds». | _Order 16. Whether the concluded fact holds._ |
| Target Property | مأخوذ من السجل المرتبط عبر حقل «target». | _Order 1. The concluded fact's property key, as the card's axiom names it._ |
| Target Property is Out of Ontology | صحيح عندما يكون السجل المرتبط عبر حقل «target» مصنّفًا على أنه «out of ontology». | _Order 2. Whether the concluded fact's property is taken out of the town's ontology._ |
| Applies | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «rule enabled» مفعّلة وعلامة «target property is out of ontology» غير مفعّلة. | _Order 3. The rule is on and what it concludes is a property of the ontology: a property taken out of it concludes nothing, as it states nothing (2026-12-15, so grandparent and ancestor, which nobody states, can be switched off)._ |
| First Snap Position | مأخوذ من السجل المرتبط عبر حقل «first». | _Order 18. Where the reasoner meets the premise._ |
| Second Snap Position | مأخوذ من السجل المرتبط عبر حقل «second». | _Order 18. Where the reasoner meets the second premise._ |
| Fired in Round1 Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «applies» مفعّلة؛ وعلامة «first is in effect» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «second» فارغ أو علامة «second is in effect» مفعّلة؛ وفي سائر الحالات 0. | _Order 5. 1 when the rule is on and this application's premises are among facts that are in effect: it fires in the first round._ |
| Fired in Round2 Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «applies» مفعّلة؛ وعلامة «first holds after round1» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «second» فارغ أو علامة «second holds after round1» مفعّلة؛ وفي سائر الحالات 0. | _Order 9. 1 when the rule is on and this application's premises are among what holds after the first round: it fires in the second round._ |
| Fired in Round3 Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «applies» مفعّلة؛ وعلامة «first holds after round2» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «second» فارغ أو علامة «second holds after round2» مفعّلة؛ وفي سائر الحالات 0. | _Order 13. 1 when the rule is on and this application's premises are among what holds after the second round: it fires in the third round._ |
| Round One Single Fired Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «fired in round1 unit» يساوي 1 وحقل «second» فارغ؛ وفي سائر الحالات 0. | _Order 6. 1 when this is a one-premise application that fires from a stated fact, in the first round._ |
| Round One Order Key | يُحسب على النحو الآتي: حقل «first sort order» مضروبًا في 10 زائد حقل «kind sort order». | _Order 2. For a one-premise application: its place in the reasoner's first round._ |
| Pending Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «applies» مفعّلة؛ وعلامة «first holds» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «second» فارغ أو علامة «second holds» مفعّلة؛ وعلامة «target holds» غير مفعّلة؛ وفي سائر الحالات 0. | _Order 17. 1 when the rule is on and the premises hold, and the conclusion does not: three rounds were not enough to reach it._ |
| Fired Unit | يطابق حقل «fired in round3 unit» في السجل نفسه. | _Order 14. 1 when this application fires in one of the three rounds._ |
| Round | يتحدد وفق الأولوية: 1 إذا تحقق أنّ حقل «fired in round1 unit» يساوي 1; 2 إذا تحقق أنّ حقل «fired in round2 unit» يساوي 1; 3 إذا تحقق أنّ حقل «fired in round3 unit» يساوي 1؛ وفي سائر الحالات 0. | _Order 14. The round in which this application first fires: 1 when every premise is a stated fact, 2 when a premise was concluded in the first round, and so on; 0 when it does not fire._ |
| Order Key | يُحسب على النحو الآتي: حقل «round» مضروبًا في 1000000000000000 زائد حقل «first snap position» مضروبًا في 100000000 زائد حقل «kind sort order» مضروبًا في 10000000 زائد 0 إذا تحقق أنّ حقل «second» فارغ، وفي سائر الحالات حقل «second snap position». | _Order 19. The page reasoner's order: by round, then premise, then rule kind, then second premise._ |
| Is Chosen | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «fired unit» يساوي 1، وعلامة «target is conclusion» مفعّلة، وحقل «order key» يساوي حقل «target first fired order key». | _Order 22. The application the conclusions panel shows for its fact: the first one in the reasoner's order._ |
| Card Text | يتحدد وفق الأولوية: «Worked out by the »، ثم حقل «kind wording»، ثم « from “»، ثم حقل «first words»، ثم «”»، ثم « and “»، ثم حقل «second words»، ثم «”» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: حقل «kind» يساوي «chain» أو حقل «kind» يساوي «transitive»، وفي سائر الحالات « and “»، ثم حقل «first property»، ثم « has domain »، ثم حقل «first property domain class»، ثم «”» إذا تحقق أنّ حقل «kind» يساوي «domain»، وفي سائر الحالات « and “»، ثم حقل «first property»، ثم « has range »، ثم حقل «first property range class»، ثم «”» إذا تحقق أنّ حقل «kind» يساوي «range»، وفي سائر الحالات « and “»، ثم حقل «first property»، ثم « is a subproperty of »، ثم حقل «target property»، ثم «”»، ثم نقطة إذا تحقق أنّ علامة «chosen» مفعّلة؛ وفي سائر الحالات نص فارغ. ⚠︎ آلي <!-- rulespeak:reword --> | _Order 23. The conclusion card's provenance line, in the page's wording._ |
| Name | يطابق حقل «firing ID» في السجل نفسه. | _Order 1. The application's key._ |

<details open>
<summary>بيانات توضيحية</summary>

| Rule Enabled ƒ | Kind Wording ƒ | Kind Sort Order ƒ | Target Subject Label ƒ | Target Property Label ƒ | Target Object Text ƒ | Target is Conclusion ƒ | Target Subject Node Key ƒ | Target Object Node Key ƒ | Target First Fired Order Key ƒ | First Words ƒ | Second Words ƒ | First is in Effect ƒ | First Property ƒ | First Property Domain Class ƒ | First Property Range Class ƒ | First Sort Order ƒ | Second is in Effect ƒ | First Holds After Round1 ƒ | Second Holds After Round1 ƒ | First Holds After Round2 ƒ | Second Holds After Round2 ƒ | First Holds ƒ | Second Holds ƒ | Target Holds ƒ | Target Property ƒ | Target Property is Out of Ontology ƒ | Applies ƒ | First Snap Position ƒ | Second Snap Position ƒ | Fired in Round1 Unit ƒ | Fired in Round2 Unit ƒ | Fired in Round3 Unit ƒ | Round One Single Fired Unit ƒ | Round One Order Key ƒ | Pending Unit ƒ | Fired Unit ƒ | Round ƒ | Order Key ƒ | Is Chosen ƒ | Card Text ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | inverse rule | 1 | Sharon | is child of | Randy | — | Sharon | Randy | 0.0 | Randy is parent of Sharon | — | false | isParentOf | — | — | 100007 | — | — | — | — | — | — | — | — | isChildOf | false | true | 0.0 | — | 0 | 0 | 0 | 0 | 1000071.0 | 0 | 0 | 0 | 10000000.0 | false | — | inverse:Randy\|isParentOf\|Sharon>Sharon\|isChildOf\|Randy |
| true | inverse rule | 1 | Stan | is child of | Randy | true | Stan | Randy | 1000000210000000.0 | Randy is parent of Stan | — | true | isParentOf | — | — | 2 | — | true | — | true | — | true | — | true | isChildOf | false | true | 2.0 | — | 1 | 1 | 1 | 1 | 21.0 | 0 | 1 | 1 | 1000000210000000.0 | true | Worked out by the inverse rule from “Randy is parent of Stan”. | inverse:Randy\|isParentOf\|Stan>Stan\|isChildOf\|Randy |
| true | inverse rule | 1 | Shelly | is child of | Randy | true | Shelly | Randy | 1000000310000000.0 | Randy is parent of Shelly | — | true | isParentOf | — | — | 3 | — | true | — | true | — | true | — | true | isChildOf | false | true | 3.0 | — | 1 | 1 | 1 | 1 | 31.0 | 0 | 1 | 1 | 1000000310000000.0 | true | Worked out by the inverse rule from “Randy is parent of Shelly”. | inverse:Randy\|isParentOf\|Shelly>Shelly\|isChildOf\|Randy |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Disjoint Check** | Every pair the disjointness rule watches: the same two people linked by two disjoint properties. | — |
| Graph | سمة معرّفة. | _The graph._ |
| Rule | سمة معرّفة. | _The rule switch._ |
| First | سمة معرّفة. | _The first link._ |
| Second | سمة معرّفة. | _The disjoint link between the same pair, in the same direction._ |
| Rule Enabled | صحيح عندما يكون السجل المرتبط عبر حقل «rule» مصنّفًا على أنه «enabled». | _Order 1. Whether the disjointness rule is on._ |
| First Holds | صحيح عندما يكون السجل المرتبط عبر حقل «first» موسومًا بعلامة «holds». | _Order 16. Whether the first link holds._ |
| Second Holds | صحيح عندما يكون السجل المرتبط عبر حقل «second» موسومًا بعلامة «holds». | _Order 16. Whether the second link holds._ |
| Subject Label | مأخوذ من السجل المرتبط عبر حقل «first». | _Order 2. The person recorded with both links._ |
| Object Label | مأخوذ من السجل المرتبط عبر حقل «first». | _Order 2. The other person._ |
| Violation Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «rule enabled» مفعّلة، وعلامة «first holds» مفعّلة، وعلامة «second holds» مفعّلة؛ وفي سائر الحالات 0. | _Order 17. 1 when both links hold._ |
| Alarm Text | يتحدد وفق الأولوية: «Contradiction found. »، ثم حقل «subject label»، ثم « is recorded as both parent and spouse of »، ثم حقل «object label»، ثم «. Check those facts and the selected disjoint rule.» إذا تحقق أنّ حقل «violation unit» يساوي 1؛ وفي سائر الحالات نص فارغ. | _Order 18. The page's contradiction alert, blank when there is none._ |
| Name | يطابق حقل «disjoint check ID» في السجل نفسه. | _Order 1. The check's key._ |

<details open>
<summary>بيانات توضيحية</summary>

| Rule Enabled ƒ | First Holds ƒ | Second Holds ƒ | Subject Label ƒ | Object Label ƒ | Violation Unit ƒ | Alarm Text ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|
| false | — | true | Randy | Sharon | 0 | — | Randy\|isParentOf\|Sharon~isSpouseOf |
| false | true | — | Randy | Stan | 0 | — | Randy\|isParentOf\|Stan~isSpouseOf |
| false | true | — | Randy | Shelly | 0 | — | Randy\|isParentOf\|Shelly~isSpouseOf |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | سمة معرّفة. | _The vocabulary's name._ |
| Namespace | سمة معرّفة. | _The IRI every term of the vocabulary starts with._ |
| Homepage | سمة معرّفة. | _Where the vocabulary is described._ |
| Sort Order | سمة معرّفة. | _Position in the list._ |
| Name | يطابق حقل «label» في السجل نفسه. | _Order 1. The vocabulary's name._ |

<details open>
<summary>بيانات توضيحية</summary>

| Label | Namespace | Homepage | Sort Order | Name ƒ |
|---|---|---|---|---|
| Jessica Talisman's explainer model | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/ | 1 | Jessica Talisman's explainer model |
| Schema.org | https://schema.org/ | https://schema.org/ | 2 | Schema.org |
| FOAF (Friend of a Friend) | http://xmlns.com/foaf/0.1/ | http://xmlns.com/foaf/spec/ | 3 | FOAF (Friend of a Friend) |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | سمة معرّفة. | _The class or individual of this ontology the link is about; blank when it is about a property._ |
| Property | سمة معرّفة. | _The property of this ontology the link is about; blank when it is about a thing._ |
| Relation | سمة معرّفة. | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | سمة معرّفة. | _The outside vocabulary._ |
| Local Name | سمة معرّفة. | _The outside term's name within its vocabulary._ |
| Sort Order | سمة معرّفة. | _Position in the list._ |
| Namespace | مأخوذ من السجل المرتبط عبر حقل «vocabulary». | _Order 1. The vocabulary's namespace._ |
| Thing Label | مأخوذ من السجل المرتبط عبر حقل «thing». | _Order 1. The thing's name._ |
| Property Label | مأخوذ من السجل المرتبط عبر حقل «property». | _Order 1. The property's wording._ |
| Curie | يُحسب على النحو الآتي: حقل «vocabulary»، ثم «:»، ثم حقل «local name». | _Order 1. The outside term as prefix:name._ |
| Term Label | يتحدد وفق الأولوية: حقل «property label» إذا تحقق أنّ حقل «thing» فارغ؛ وفي سائر الحالات حقل «thing label». | _Order 2. The name of the thing or property the link is about._ |
| Name | يُحسب على النحو الآتي: حقل «term label»، ثم مسافة، ثم حقل «relation»، ثم مسافة، ثم حقل «curie». | _Order 3. The link in words._ |

<details open>
<summary>بيانات توضيحية</summary>

| Relation | Local Name | Sort Order | Namespace ƒ | Thing Label ƒ | Property Label ƒ | Curie ƒ | Term Label ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|---|
| is | Person | 1 | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | Person | — | explainer:Person | Person | Person is explainer:Person |
| is | School | 2 | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | School | — | explainer:School | School | School is explainer:School |
| is | Stan | 3 | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | Stan | — | explainer:Stan | Stan | Stan is explainer:Stan |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Competency Question** | Questions an ontologist would ask of this ontology, written from Talisman's explainer (not from the axioms), each with the answer it expects and the rules it is asked with. orchestration/owl_reasoner.py ask answers them by the engine's values, by HermiT and by SHACL's closed world. | — |
| Question | سمة معرّفة. | _The question in words._ |
| Subject | سمة معرّفة. | _What the question asks about._ |
| Property | سمة معرّفة. | _The link or kind asked about (isA for "is a")._ |
| Object | سمة معرّفة. | _The thing or class asked about._ |
| Expected | سمة معرّفة. | _The answer an ontologist expects: holds, does-not-hold or not-known (open world: nothing says either way)._ |
| Rules on | سمة معرّفة. | _The rules the question is asked with, comma separated (Rules ids): it is asked only when every one is on._ |
| Source | سمة معرّفة. | _What in Talisman's explainer the question comes from._ |
| Sort Order | سمة معرّفة. | _Position in the list._ |

<details open>
<summary>بيانات توضيحية</summary>

| Question | Expected | Rules on | Source | Sort Order |
|---|---|---|---|---|
| Is Stan a child of Randy? | holds | inverse | The inverse rule: a parent link read the other way. | 1 |
| Is Sharon Randy's spouse? | holds | symmetric | The symmetric rule: a marriage holds both ways. | 2 |
| Is Kyle Stan's friend? | holds | symmetric | The symmetric rule: a friendship holds both ways. | 3 |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Scenario** | The page's buttons. Each one is a fact baseline, explicit fact changes and rule settings, applied in that order. | — |
| Graph | سمة معرّفة. | _The graph._ |
| Label | سمة معرّفة. | _The button's text._ |
| Note | سمة معرّفة. | _The note shown under the buttons after this one is pressed; blank clears it._ |
| Sort Order | سمة معرّفة. | _Position among the buttons._ |
| Button Group | سمة معرّفة. | _'stan' for the two imagined changes, 'facts' for the buttons under the fact list._ |
| Is Primary | صحيح إذا تحقق أنّ نص فارغ. | _Drawn as the filled button._ |
| Fact Baseline | سمة معرّفة. | _What happens to every listed fact first: keep, built-in (teaching facts on, others off), built-in-detail, all-off, activate-all (each switched on in list order), or next (the next fact on)._ |
| Layout | سمة معرّفة. | _The node layout the graph returns to; blank keeps the current positions._ |
| Clears Selection | صحيح إذا تحقق أنّ نص فارغ. | _Clears the selected node or line._ |
| Clears Form Message | صحيح إذا تحقق أنّ نص فارغ. | _Clears the Add fact form's message._ |
| Everyone Leaves | صحيح إذا تحقق أنّ نص فارغ. | _Every individual leaves the town when this scenario runs (the whole cast, as Leave town did); their facts go with them. Undo brings them back._ |
| Picks Default | صحيح إذا تحقق أنّ نص فارغ. | _For a template (ButtonGroup reset): whether a pick (a relationship, a rule or a defined class) with no ScenarioPicks row is on or off in it. Blank: the template does not touch the picks. A template lists only what differs from its default, so a relationship added later is in the full town and out of the others without anybody editing the others._ |
| Name | يطابق حقل «label» في السجل نفسه. | _Order 1. The button's text._ |
| Graph Has Facts to Add | صحيح عندما يكون السجل المرتبط عبر حقل «graph» حائزًا على «facts to add». | _Order 7. Whether a listed fact can still be added._ |
| Is Available | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: حقل «fact baseline» لا يساوي «next» أو علامة «graph has facts to add» مفعّلة. | _Order 8. False only for Add next fact once every listed fact is in effect._ |

<details open>
<summary>بيانات توضيحية</summary>

| Label | Note | Sort Order | Button Group | Is Primary | Fact Baseline | Layout | Clears Selection | Clears Form Message | Everyone Leaves | Picks Default | Name ƒ | Graph Has Facts to Add ƒ | Is Available ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Move Stan to grade 5 | This imagined change updates Stan’s grade to 5. His identifier, Person statement and family links stay the same. His other selected details are unchanged. | 1 | stan | false | keep | — | true | true | false | — | Move Stan to grade 5 | true | true |
| Stan leaves school | This imagined change clears Stan’s current school details. His identifier, Person statement and family links remain. Removing a current fact does not say that its opposite is true; school history needs dates. | 2 | stan | false | keep | — | true | true | false | — | Stan leaves school | true | true |
| Add next fact | — | 3 | facts | true | next | — | false | false | false | — | Add next fact | true | true |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Scenario Fact Change** | Fact changes a button makes after its baseline. A blank object key matches every listed value of the property. | — |
| Scenario | سمة معرّفة. | _The button._ |
| Subject | سمة معرّفة. | _The subject whose facts change._ |
| Property | سمة معرّفة. | _The property whose facts change._ |
| Object Key | سمة معرّفة. | _The object thing's key or the literal value; blank for every listed value._ |
| Action | سمة معرّفة. | _'on' switches the fact on as the newest value; 'off' switches it off._ |
| Adds to List | صحيح إذا تحقق أنّ نص فارغ. | _Adds the fact to the fact list first when it is not listed._ |
| Sort Order | سمة معرّفة. | _Order of the change within the button._ |
| Name | يطابق حقل «scenario fact change ID» في السجل نفسه. | _Order 1. The change's key._ |

<details open>
<summary>بيانات توضيحية</summary>

| Object Key | Action | Adds to List | Sort Order | Name ƒ |
|---|---|---|---|---|
| Person | on | true | 1 | stan-grade-five:Stan\|isA\|Person |
| 5 | on | true | 2 | stan-grade-five:Stan\|hasGradeLevel\|5 |
| Person | on | true | 3 | stan-leaves-school:Stan\|isA\|Person |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Scenario Rule Setting** | Rule switches a button sets. | — |
| Scenario | سمة معرّفة. | _The button._ |
| Rule | سمة معرّفة. | _The rule switch._ |
| Is Enabled | صحيح إذا تحقق أنّ نص فارغ. | _The state the button puts the switch in._ |
| Name | يطابق حقل «scenario rule setting ID» في السجل نفسه. | _Order 1. The setting's key._ |

<details open>
<summary>بيانات توضيحية</summary>

| Is Enabled | Name ƒ |
|---|---|
| false | reset-original:inverse |
| false | reset-original:symmetric |
| false | reset-original:chain |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Scenario Pick** | What each template of the town's pop-up has on: a relationship, a rule or a defined class per row, beside the template's PicksDefault. Updating a template as a set is editing its rows here. | — |
| Scenario | سمة معرّفة. | _The template (a Scenarios row of ButtonGroup reset)._ |
| Pick Kind | سمة معرّفة. | _relationship (Pick is a Properties key), rule (a Rules key) or defined (a switch field of the Graphs row: BigSchoolIsOn...)._ |
| Pick | سمة معرّفة. | _The key of the pick, by its kind._ |
| Is on | صحيح إذا تحقق أنّ نص فارغ. | _Whether the template has the pick on. A pick with no row here follows the template's PicksDefault._ |
| Name | يطابق حقل «scenario pick ID» في السجل نفسه. | _Order 1. The row's key._ |

<details open>
<summary>بيانات توضيحية</summary>

| Pick Kind | Pick | Is on | Name ƒ |
|---|---|---|---|
| relationship | isParentOf | true | basic-town:isParentOf |
| relationship | isChildOf | true | basic-town:isChildOf |
| relationship | isSpouseOf | true | basic-town:isSpouseOf |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Scenario Departure** | An individual who leaves the town when a scenario runs. | — |
| Scenario | سمة معرّفة. | _The scenario._ |
| Thing | سمة معرّفة. | _The individual who leaves the town when the scenario runs (a name, not a link: the row stays when they have gone)._ |
| Name | يطابق حقل «scenario departure ID» في السجل نفسه. | _Order 1. The row's key._ |

<details open>
<summary>بيانات توضيحية</summary>

| Thing | Name ƒ |
|---|---|
| NorthParkHigh | basic-town:NorthParkHigh |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Node Layout** | Node positions in the graph's 380 by 480 drawing, one set per layout. | — |
| Layout | سمة معرّفة. | _The layout: 'default' or 'stan-details'._ |
| Node Key | سمة معرّفة. | _The node: a thing's key, or literal\|value\|datatype._ |
| X | سمة معرّفة. | _Horizontal position._ |
| Y | سمة معرّفة. | _Vertical position._ |
| Name | يطابق حقل «node layout ID» في السجل نفسه. | _Order 1. The position's key._ |

<details open>
<summary>بيانات توضيحية</summary>

| Layout | Node Key | X | Y | Name ƒ |
|---|---|---|---|---|
| default | Marvin | 70 | 45 | default:Marvin |
| default | Randy | 195 | 125 | default:Randy |
| default | Sharon | 318 | 55 | default:Sharon |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Layout Slot** | Places for nodes no layout positions, used in turn. | — |
| Sort Order | سمة معرّفة. | _Order in which slots are used._ |
| X | سمة معرّفة. | _Horizontal position._ |
| Y | سمة معرّفة. | _Vertical position._ |
| Name | يطابق حقل «layout slot ID» في السجل نفسه. | _Order 1. The slot's key._ |

<details open>
<summary>بيانات توضيحية</summary>

| Sort Order | X | Y | Name ƒ |
|---|---|---|---|
| 1 | 330 | 135 | slot-1 |
| 2 | 45 | 120 | slot-2 |
| 3 | 330 | 400 | slot-3 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Page Text** | The page's wording, one row per string. {name}-style placeholders are filled by the page. | — |
| Text | سمة معرّفة. | _The string._ |
| Name | يطابق حقل «page text ID» في السجل نفسه. | _Order 1. The string's key._ |

<details open>
<summary>بيانات توضيحية</summary>

| Text | Name ƒ |
|---|---|
| South Park Ontology Explainer, on one rulebook | page-title |
| A rulebook rebuild of the explainer by | byline-prefix |
| Jessica Talisman | byline-author |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Engine** | The execution engines the page can be computed by. Each is a build output of this rulebook. | — |
| Label | سمة معرّفة. | _The engine's name in the switcher._ |
| Substrate | سمة معرّفة. | _The conformance harness's name for this substrate._ |
| Is Default | صحيح إذا تحقق أنّ نص فارغ. | _The engine a first visit starts on, on every tab; the header then computes every page with the engine picked there._ |
| Description | سمة معرّفة. | _What computes the page on this engine._ |
| Sort Order | سمة معرّفة. | _Position in the switcher._ |
| Name | يطابق حقل «label» في السجل نفسه. | _Order 1. The engine's name._ |

<details open>
<summary>بيانات توضيحية</summary>

| Label | Substrate | Is Default | Description | Sort Order | Name ƒ |
|---|---|---|---|---|---|
| Postgres views | effortless-postgres | false | Every value is a column of a generated view; the database computes it when the page reads it. | 1 | Postgres views |
| TypeScript | effortless-typescript | true | The generated TypeScript computes every field from the same rows, with no database. | 2 | TypeScript |
| OWL and SHACL rules | effortless-owl | false | The generated ontology and SHACL rules, run over the same rows by a SPARQL engine. | 3 | OWL and SHACL rules |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Rulebook Tool** | What each rulebook tool adds, for each form of the rulebook. The explainer page and the ontology form's editor list the ontology form's tools; the concept form's editor lists the concept form's. The two forms are the same facts, so they list the same tools. | — |
| Label | سمة معرّفة. | _The tool's name._ |
| Adds | سمة معرّفة. | _What it adds, for this form of the rulebook._ |
| Href | سمة معرّفة. | _Where its link goes; 'editor' means this form's running rulebook editor._ |
| Link Text | سمة معرّفة. | _The link's text._ |
| Sort Order | سمة معرّفة. | _Position in the panel._ |
| Form | سمة معرّفة. | _Which form of the rulebook the tool is about: ontology (things, properties, statements) or concept (tables)._ |
| Name | يطابق حقل «label» في السجل نفسه. | _Order 1. The tool's name._ |

<details open>
<summary>بيانات توضيحية</summary>

| Label | Adds | Href | Link Text | Sort Order | Form | Name ƒ |
|---|---|---|---|---|---|---|
| Interchangeable engines | The same page, computed by Postgres views, generated TypeScript or the generated OWL and SHACL rules. Switch with the control above; nothing else changes. | — | — | 1 | ontology | Interchangeable engines |
| Conformance | Every engine's answers for the current facts, compared value by value with the conformance harness's own rule for when two values are equal. | — | — | 2 | ontology | Conformance |
| Explainer | Hover a dotted value for its rule in plain words and its witness: the values it came from, down to the stated facts. | /rulebook-explainer-dag/pages/index.html | Open the explainer | 3 | ontology | Explainer |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Stop** | The line of stops, where the app opens: the forms one rulebook is shown in, in walking order. Every stop is the same page: its own editor on the left, the town's graph on the right. | — |
| Number | سمة معرّفة. | _The stop's place in the line, from 1. The line returns to its first stop after its last._ |
| Label | سمة معرّفة. | _The stop's name._ |
| Chip Label | سمة معرّفة. | _The stop's name in the line of stops in the header, where there is little room._ |
| Shows | سمة معرّفة. | _What a reader sees at this stop: the form the rulebook is shown in._ |
| Adds | سمة معرّفة. | _What a reader can add at this stop._ |
| Editor Path | سمة معرّفة. | _The page of this app the stop shows on its left side: the stop's own editor. The town's graph is on the right of every stop._ |
| Form | سمة معرّفة. | _Which form of the rulebook the stop acts on (ontology, concept or sdlaf): the header's engines, tools and files are that form's._ |
| File Kind | سمة معرّفة. | _The kind of file the stop sends out and takes back (owl, linkml or excel); blank for a stop that is edited in place or only read._ |
| Opens Alone | سمة معرّفة. | _Which side of the stop opens with the whole page, until a reader shares it out in this browser (left or right; blank for both sides). The Graph stop opens on its own left side, her page, because the town's graph on the right is a graph of the same town._ |
| Name | يطابق حقل «label» في السجل نفسه. | _Order 1. The stop's name._ |

<details open>
<summary>بيانات توضيحية</summary>

| Number | Label | Chip Label | Shows | Adds | Editor Path | Form | File Kind | Opens Alone | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|
| 1 | South Park | South Park | A page made for this town, on the same model: South Park Street, where who lives where and who goes to school, on foot or by bus, is worked out in the page from the town's facts. | A person, a marriage, a parent or a school place, on the graph beside it: the street rearranges itself. | /sdlaf-model/street/ | sdlaf | — | — | South Park |
| 2 | Graph | Graph | Talisman's explainer: the cast, the links between them and what follows. | A fact, by the form or by dragging one person onto another; a rule, by its switch. | /v1/index.html?frame=editor | ontology | — | left | Graph |
| 3 | OWL and SHACL | OWL and SHACL | The Turtle an ontologist opens, edited on the page, and the SHACL checks beside it, which are only read. | An axiom or a fact, typed into the text, or into the file in a tool such as Protégé. | /v2/stop-owl.html?frame=editor | ontology | owl | — | OWL and SHACL |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Rulebook Version** | The versions of the rulebook after version 1, one row per version. Version 1 is this rulebook file, what the platform builds; every later version is a Save in the app, kept here, in the app's own database, and never in this file. A database the build loads again from this file has none (Dev's versions go with it); a published stage's database keeps its own. The app reads them from the view and writes the base table, and keeps the table out of the town: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. Make v1 writes a version into the rulebook file as the new version 1. | — |
| Number | سمة معرّفة. | _The version's number, 2 or more (version 1 is the rulebook file). A Save whose rows say what a kept version says is that version again and adds no row._ |
| Version Name | سمة معرّفة. | _The name the version was saved under; blank when it was given none._ |
| Hash | سمة معرّفة. | _SHA-256 of what the version says: every table's fields and stored rows, without the __meta__ rows that only name the version (rulebook-version, version-name). Two versions that say the same have the same hash._ |
| Saved At | سمة معرّفة. | _When the version was saved._ |
| Base Number | سمة معرّفة. | _The version the rows were changed from when this one was saved._ |
| Engine | سمة معرّفة. | _The engine the town was computed by when this version was saved (an Engines row): the engine it runs on when it is opened again, unless another is picked. Blank on a version saved before this was kept: it then runs on the default engine._ |
| Town | سمة معرّفة. | _The town this is a version of (a Towns row), when the site keeps towns for the people who sign in: Number then counts within that town. Blank: a version of the site's own one town._ |
| Is Template | صحيح إذا تحقق أنّ نص فارغ. | _Whether this version is offered to everybody as a template to start a new town from. Only an admin marks one._ |
| Set Aside At | سمة معرّفة. | _Blank while the row is a version. Set when Make v1 made a version the new version 1: the versions kept until then are set aside, not deleted, and the Versions page no longer lists them._ |
| Rows JSON | سمة معرّفة. | _The version's stored rows as JSON text: each table's name and its rows, stored fields only._ |
| Name | يُحسب على النحو الآتي: «v»، ثم حقل «number». | _Order 1. The version as the Versions page names it._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Rulebook Edit** | The edits made to the rows since they were last a saved version, one row per changed row, so that Undo and Redo can take them back and forward change by change. The rows themselves are in the running app (they are the unsaved changes); this is their record, kept in the app's own database beside the versions, and never in this file. A Save, a Discard, a Switch, a file taken in and a database loaded again start the record over. The app reads and writes it with plain SQL and keeps the table out of the town: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. | — |
| Baseline | سمة معرّفة. | _The state of the rows this edit was made on (an id the app makes each time the rows become a saved version, are discarded or are loaded again). An edit of another baseline is of no use: its rows are gone._ |
| Change Number | سمة معرّفة. | _The number of the change this row is part of. One change by the reader (a row removed, a triple stated, a file taken in) may touch many rows, and Undo and Redo take it back or forward as one._ |
| Step in Change | سمة معرّفة. | _The order of this row inside its change._ |
| Table Name | سمة معرّفة. | _The table whose row was changed._ |
| Row Key | سمة معرّفة. | _The key of the row that was changed._ |
| Before JSON | سمة معرّفة. | _The row as it was, as JSON text; blank when the change added it._ |
| After JSON | سمة معرّفة. | _The row as it became, as JSON text; blank when the change removed it._ |
| Row Index | سمة معرّفة. | _Where the row stands among its table's rows, so that a row taken away comes back in its place._ |
| Is Undone | صحيح إذا تحقق أنّ نص فارغ. | _True while the change is taken back (it is what Redo does again). A new change drops the ones that are taken back._ |
| Edited At | سمة معرّفة. | _When the change was made._ |
| Name | يُحسب على النحو الآتي: حقل «table name»، ثم مسافة، ثم حقل «row key». | _Order 1. The row as the list of edits names it._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Table** | One row per table in this rulebook, mirrored from its structure by the Sync step. Security permissions and delivery features point at these rows rather than at bare table names. | — |
| Table Name | سمة معرّفة. | _The rulebook table name again, kept as a plain column so it can be displayed and filtered like any other field._ |
| Description | سمة معرّفة. | _What this table holds. Copied from the rulebook on first sync and never overwritten afterwards, so edits made here stick._ |
| Is Meta Table | صحيح إذا تحقق أنّ نص فارغ. | _True when this table exists to serve the editor or a module (an ERB table, a settings bag) rather than the domain. Set by sync._ |
| Is Tenant Scoped | صحيح إذا تحقق أنّ نص فارغ. | _True when rows of this table belong to one tenant and must be filtered by tenant for every non-exempt role._ |
| Tenant Parent Table | سمة معرّفة. | _For a tenant-scoped table with no tenant column of its own: the parent table the tenant is reached through._ |
| Tenant Parent Field | سمة معرّفة. | _The field on this table that points at TenantParentTable, when tenancy is inherited from a parent._ |
| Sort Order | سمة معرّفة. | _Display order in lists and reports._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Field** | One row per field of every table in this rulebook, mirrored by the Sync step. Field-level permissions point at these rows. | — |
| ERB Table | سمة معرّفة. | _The table this field belongs to._ |
| Field Name | سمة معرّفة. | _The field name as it appears in the rulebook schema._ |
| Field Type | سمة معرّفة. | _How the value is produced: raw, calculated, lookup, relationship or aggregation. Only raw and relationship fields are real columns on the base table._ |
| Datatype | سمة معرّفة. | _The rulebook datatype: string, integer, number, boolean, datetime._ |
| Is Primary Key | صحيح إذا تحقق أنّ نص فارغ. | _True for the field that identifies a row of its table._ |
| Description | سمة معرّفة. | _What this field means. Copied from the rulebook on first sync and never overwritten afterwards._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Role** | A named role that users hold. Its default CRUD and default row filter apply to every table unless an ERBRoleTablePermissions row overrides them. Each role becomes a database role and gets its own schema of permitted views. | — |
| Title | سمة معرّفة. | _Human-readable name shown in the editor._ |
| Description | سمة معرّفة. | _What this role is for and who typically holds it._ |
| Default CRUD | سمة معرّفة. | _Default permissions as any subset of the letters C, R, U and D, for example R or CRUD. Applies to every table with no override._ |
| Default Row Filter | سمة معرّفة. | _Default row restriction as a predicate, for example customer_email = {{email}}. Empty means every row. Overridden per table by ERBRoleTablePermissions.RowFilter._ |
| Is Admin Equivalent | صحيح إذا تحقق أنّ نص فارغ. | _True for a role that bypasses every restriction and sees every table and row._ |
| Is Tenant Exempt | صحيح إذا تحقق أنّ نص فارغ. | _True for a role allowed to see across tenants; tenant-scoped tables then need no row filter for it._ |
| Sort Order | سمة معرّفة. | _Display order._ |

<details open>
<summary>بيانات توضيحية</summary>

| Title | Description | Default CRUD | Default Row Filter | Is Admin Equivalent | Is Tenant Exempt | Sort Order |
|---|---|---|---|---|---|---|
| Administrator | Sees and changes everything. The project owner holds it. | CRUD | — | true | true | 1 |
| Reader | A visitor who explores the ontology, adds facts and switches rules to see what follows. | CRUD | — | false | false | 2 |
| Ontology editor | The person who keeps the cast, facts and rules up to date. | CRUD | — | false | false | 3 |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB User** | The people and service accounts that sign in to the application, each holding one role. Identity helpers can resolve a signed-in user to a row here by email or external id. | — |
| Email Address | سمة معرّفة. | _The email address the user signs in with. Unique._ |
| Display Name | سمة معرّفة. | _Name shown in the application._ |
| ERB Role | سمة معرّفة. | _The role this user holds._ |
| External User ID | سمة معرّفة. | _The subject (sub) claim of the identity provider token, when the application resolves users by id rather than email._ |
| Is Active | صحيح إذا تحقق أنّ نص فارغ. | _False disables the account without deleting its history._ |

<details open>
<summary>بيانات توضيحية</summary>

| Email Address | Display Name | External User ID | Is Active |
|---|---|---|---|
| ej@effortlessapi.com | Ej effortless | — | true |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Role Table Permission** | A per-table override of one role default CRUD and row filter. A table with no row here inherits the role defaults. | — |
| ERB Role | سمة معرّفة. | _The role this override belongs to._ |
| ERB Table | سمة معرّفة. | _The table being overridden._ |
| CRUD | سمة معرّفة. | _Permissions for this table as a subset of C, R, U and D. Empty means no access._ |
| Row Filter | سمة معرّفة. | _Row restriction for this table as a predicate; may use {{variable}} placeholders. Empty falls back to the role default filter._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Role Field Permission** | A per-field override for one role, used to hide or protect individual columns such as cost, margin or personal data that the table-level grant would otherwise expose. | — |
| ERB Role | سمة معرّفة. | _The role this override belongs to._ |
| ERB Field | سمة معرّفة. | _The field being overridden._ |
| CRUD | سمة معرّفة. | _Permissions for this field as a subset of C, R, U and D. Omitting R removes the column from the role view; omitting U removes it from the role update grant._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Context Variable** | The identity facts a row filter may refer to as {{name}}. Each becomes a generated helper function app.name() that reads the current transaction token or resolves from other helpers. Seeded with user_id, email and role. | — |
| Datatype | سمة معرّفة. | _The value type: string, integer, number or boolean. Drives the cast applied in generated SQL._ |
| Source | سمة معرّفة. | _jwt-claim to read a claim from the transaction token, or resolver to compute the value with ResolverSql._ |
| Claim Path | سمة معرّفة. | _For jwt-claim: the claim to read, for example email or app_metadata.tenant._ |
| Resolver SQL | سمة معرّفة. | _For resolver: a SQL expression returning one value; may call other helpers such as app.email()._ |
| Description | سمة معرّفة. | _What this variable represents and where its value ultimately comes from._ |

<details open>
<summary>بيانات توضيحية</summary>

| Datatype | Source | Claim Path | Resolver SQL | Description |
|---|---|---|---|---|
| string | jwt-claim | sub | — | The identity provider subject of the signed-in user. |
| string | jwt-claim | email | — | The email address of the signed-in user. |
| string | resolver | — | select erb_role from public.vw_erb_users where lower(email_address) = lower(app.email()) limit 1 | The role of the signed-in user, looked up in ERBUsers by email. |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Package** | The commercial packages work is sold in. Every epic and feature routes to one package. | — |
| Title | سمة معرّفة. | _Package name shown in the report._ |
| Description | سمة معرّفة. | _One or two sentences on what the package gives, shown under its title on the proposal._ |
| Primary Phase | سمة معرّفة. | _The build phase this package is mainly delivered in._ |
| Sort Order | سمة معرّفة. | _Display order._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Epic** | The large themes user stories are grouped under. Each epic belongs to one package. | — |
| Title | سمة معرّفة. | _Epic name shown in the report._ |
| Description | سمة معرّفة. | _One line on what the epic covers, shown under its title on the proposal._ |
| Price Adjustment | سمة معرّفة. | _The amount the epic itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. An epic priced as a whole carries its price here and its stories 0. Blank is none._ |
| Single Package | صحيح إذا تحقق أنّ نص فارغ. | _True sells the epic as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. The stories keep their prices as internal bookkeeping; the epic price is their sum plus its PriceAdjustment._ |
| Image URL | سمة معرّفة. | _A picture shown with the epic on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Package | سمة معرّفة. | _The package this epic is sold as part of._ |
| Sort Order | سمة معرّفة. | _Display order within the package._ |

<details open>
<summary>بيانات توضيحية</summary>

| Title | Description | Price Adjustment | Single Package | Image URL | Sort Order |
|---|---|---|---|---|---|
| Her explainer page | Tab one: the page as it was introduced. Readers see the town as a graph, state a fact, switch rules and are told why a conclusion holds. | — | — | — | 1 |
| The ontology as structured data | Tab two: the same facts, rules and properties as statements and grids an editor can change, instead of text. | — | — | — | 2 |
| The concept view | Tab three: the same ontology shaped conceptually, as tables of people, places and classes with a column for each property. | — | — | — | 3 |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Feature** | A concrete capability within an epic. Stories point at a feature, and the feature routes them to a package. | — |
| Title | سمة معرّفة. | _Feature name._ |
| ERB Epic | سمة معرّفة. | _The epic this feature belongs to._ |
| ERB Package | سمة معرّفة. | _The package this feature is delivered in; blank inherits the epic package._ |
| Sort Order | سمة معرّفة. | _Display order within the epic._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Effort Class** | Complexity bands a story is placed in. The weight multiplies acceptance criteria into units of work, so it moves the price. The most demanding band must be named G3. | — |
| Title | سمة معرّفة. | _Band name such as Routine or Demanding._ |
| Complexity Weight | سمة معرّفة. | _Multiplier applied per acceptance criterion. Must be non-zero for any band a story uses._ |
| Sort Order | سمة معرّفة. | _Display order from easiest to hardest._ |

<details open>
<summary>بيانات توضيحية</summary>

| Title | Complexity Weight | Sort Order |
|---|---|---|
| Routine | 1 | 1 |
| Involved | 1.6 | 2 |
| Demanding | 2.5 | 3 |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Delivery Discipline** | How every quoted price divides across kinds of work. The client-visible shares must sum to 100. | — |
| Title | سمة معرّفة. | _Discipline name._ |
| Share Percent | سمة معرّفة. | _Percentage of every price attributed to this discipline._ |
| Description | سمة معرّفة. | _What this discipline covers._ |
| Client Visible | صحيح إذا تحقق أنّ نص فارغ. | _False hides the discipline from the client-facing report and from the sum-to-100 check._ |
| Sort Order | سمة معرّفة. | _Display order._ |

<details open>
<summary>بيانات توضيحية</summary>

| Title | Share Percent | Description | Client Visible | Sort Order |
|---|---|---|---|---|
| Build | 70 | Modelling and generation. | true | 1 |
| Assurance | 30 | Testing and acceptance. | true | 2 |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Build Phase** | The phases work is scheduled and priced in. Exactly one phase is the current bid. | — |
| Phase Number | سمة معرّفة. | _Ordinal of this phase in the plan._ |
| Title | سمة معرّفة. | _Phase name shown in the report._ |
| Description | سمة معرّفة. | _One or two sentences on what the phase delivers, shown under its title on the proposal._ |
| Price Adjustment | سمة معرّفة. | _The amount the phase itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. A phase priced as a whole carries its price here and its stories 0. Blank is none. Not QuotedPrice, which only suggests story prices._ |
| Single Package | صحيح إذا تحقق أنّ نص فارغ. | _True sells the phase as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. Its stories and epics keep their prices as internal bookkeeping._ |
| Image URL | سمة معرّفة. | _A picture shown with the phase on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| Quoted Price | سمة معرّفة. | _The price quoted for this phase, in the currency of the proposal._ |
| Duration Months | سمة معرّفة. | _Planned duration in months._ |
| Phase Kind | سمة معرّفة. | _fixed-price, time-and-materials or priced-option. Drives the commercial grouping._ |
| Is Current Bid | صحيح إذا تحقق أنّ نص فارغ. | _True for the single phase this document is asking for._ |

<details open>
<summary>بيانات توضيحية</summary>

| Phase Number | Title | Description | Price Adjustment | Single Package | Image URL | Quoted Price | Duration Months | Phase Kind | Is Current Bid |
|---|---|---|---|---|---|---|---|---|---|
| 1 | The first release | The South Park ontology as one town you can look at and change from four sides. It starts on the original explainer page, then the same facts become editable statements, concept tables and one cohesive model, and the same town goes out to Excel and back and is edited in the rulebook editor. A change made anywhere shows up on every other tab, and the home tab always keeps the original layout. | — | — | — | — | — | fixed-price | true |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB User Story** | The atom of scope: one selectable piece of work, placed in a phase, an epic, a feature and an effort class. | — |
| Req ID | سمة معرّفة. | _The requirement identifier shown to the client, for example ACC-01._ |
| Story Text | سمة معرّفة. | _The story in the form: as a role I can do something so that outcome._ |
| Short Title | سمة معرّفة. | _What the person gets, in a few words, the line the proposal leads with (for example "My wallet"). Blank shows the story text._ |
| Description | سمة معرّفة. | _What the story gives, as the proposal tells it: a sentence or a short paragraph in plain words (Markdown). The story text stays the formal statement._ |
| Image URL | سمة معرّفة. | _A picture shown with the story on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Build Phase | سمة معرّفة. | _The phase this story is delivered in._ |
| ERB Epic | سمة معرّفة. | _The epic this story sits under. Read directly, not inferred through the feature._ |
| ERB Feature | سمة معرّفة. | _The feature this story implements._ |
| ERB Effort Class | سمة معرّفة. | _The complexity band, chosen by what the work is._ |
| Depends on Story | سمة معرّفة. | _A story that must exist before this one. Drives the scope cascade; must be acyclic._ |
| Needs New Rulebook Modelling | صحيح إذا تحقق أنّ نص فارغ. | _True when delivering this story requires new core modelling in the rulebook._ |
| Spike Coverage Percent | سمة معرّفة. | _How much of this story was prototyped before the bid, as a percentage._ |
| Rulebook Gap Note | سمة معرّفة. | _The note shown when the story needs new modelling._ |
| Roadblock | سمة معرّفة. | _When set, the story is waiting on someone outside the build._ |
| Is in Scope | صحيح إذا تحقق أنّ نص فارغ. | _False when the customer left this story out of the scope they picked (the feature menu, the report scope selector). Blank counts as in scope. Deselecting a story must deselect everything that depends on it._ |
| ERB Role | سمة معرّفة. | _The ERBRoles id of the persona this story serves. The proposal menu groups stories Role, then Epic. A plain id rather than a relationship, so Delivery works with Security off._ |
| Price | سمة معرّفة. | _The final price of this story, in the currency of the proposal. A stored number, never derived: an estimate may suggest it, and once it is written here it is the price._ |
| Priority | سمة معرّفة. | _Order of importance, 1 first. The proposal menu lists stories in this order within an epic._ |
| Is Offered | صحيح إذا تحقق أنّ نص فارغ. | _False keeps the story off the proposal menu. Blank counts as offered._ |
| Is Included by Default | صحيح إذا تحقق أنّ نص فارغ. | _True ticks the story when a prospect first opens the proposal (its prerequisites come with it)._ |
| Is Required | صحيح إذا تحقق أنّ نص فارغ. | _True makes the story part of the base every pick must include: the prospect cannot untick it, and its prerequisites are required with it. Blank counts as optional._ |

<details open>
<summary>بيانات توضيحية</summary>

| Req ID | Story Text | Short Title | Description | Image URL | Needs New Rulebook Modelling | Spike Coverage Percent | Rulebook Gap Note | Roadblock | Is in Scope | ERB Role | Price | Priority | Is Offered | Is Included by Default | Is Required |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| US-001 | As a Reader, I can see the people, places and classes as a graph with their links, so that I understand who is related to whom. | See the town as a graph | The first thing a reader sees: every person and place with a portrait, and the stated facts drawn as links between them. | — | — | — | — | — | false | customer | 200 | 1 | true | true | true |
| US-002 | As a Reader, I can state a new fact, so that I see what follows from it. | Add a fact and watch it ripple | A small form to say something new about the cast; the graph updates and anything newly concluded is marked as concluded. | — | — | — | — | — | false | customer | 200 | 2 | true | true | false |
| US-003 | As a Reader, I can switch each rule on or off, so that I see what each rule contributes. | Switch the rules on and off | One switch per rule. Turning one off removes what only it concluded; turning it on brings it back. | — | — | — | — | — | false | customer | 200 | 3 | true | true | true |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Acceptance Criterion** | What is being committed to for a story, one testable statement per row. The unit of pricing and the acceptance ledger. | — |
| ERB User Story | سمة معرّفة. | _The story this criterion belongs to._ |
| Criterion | سمة معرّفة. | _The testable statement._ |
| Sort Order | سمة معرّفة. | _The order criteria are read in._ |
| Depends on Criterion | سمة معرّفة. | _A criterion that must pass before this one is meaningful._ |
| Is Accepted | صحيح إذا تحقق أنّ نص فارغ. | _True once the client has accepted this criterion as met._ |
| Accepted At | سمة معرّفة. | _When IsAccepted was last set true. Cleared when the acceptance is withdrawn._ |
| Accepted by | سمة معرّفة. | _Who accepted it: an email address or a name. Blank when the editor does not know._ |

<details open>
<summary>بيانات توضيحية</summary>

| Criterion | Sort Order | Is Accepted | Accepted At | Accepted by |
|---|---|---|---|---|
| Every person and place in the cast appears as a node with a portrait or a label. | 1 | false | — | — |
| Each stated fact is drawn as a labelled link between its two nodes. | 2 | false | — | — |
| The graph fits and is readable on a phone screen 360px wide. | 3 | false | — | — |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Proposal Section** | Your own prose for the proposal, keyed by section. A meta table that drives the document only. | — |
| Section Key | سمة معرّفة. | _Which section this targets, for example what-this-is or cost-curve._ |
| Title | سمة معرّفة. | _Heading override; blank keeps the shipped heading._ |
| Body | سمة معرّفة. | _The prose. Supports **bold**, *italic* and {placeholder} facts._ |
| Mode | سمة معرّفة. | _replace, append or prepend; default append._ |
| Sort Order | سمة معرّفة. | _Order within a section key._ |
| Client Visible | صحيح إذا تحقق أنّ نص فارغ. | _False hides this row from the client-facing document._ |

<details open>
<summary>بيانات توضيحية</summary>

| Section Key | Title | Body | Mode | Sort Order | Client Visible |
|---|---|---|---|---|---|
| masthead | The South Park Ontology Explainer | — | — | 1 | true |
| thesis | One town, four tabs, one set of facts | Start on the original explainer page, then edit the same ontology as statements, as concepts and as one cohesive model, through Excel or in the rulebook editor, and watch every change show up everywhere else. You pick from {{stories}} stories; your pick comes to {{total}}. | — | 2 | true |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Status Snapshot** | The delivery status at one moment, appended whenever acceptance or scope changes, so progress over time is a list of rows (a burn-up), not git archaeology. Counts cover the in-scope stories only. | — |
| Taken At | سمة معرّفة. | _When this status was recorded._ |
| ERB Build Phase | سمة معرّفة. | _The phase that was the current bid when the snapshot was taken._ |
| Stories in Scope | سمة معرّفة. | _How many stories were in scope._ |
| Criteria Total | سمة معرّفة. | _Acceptance criteria across the in-scope stories._ |
| Criteria Accepted | سمة معرّفة. | _Of those, how many were accepted._ |
| Units Total | سمة معرّفة. | _Units of work in scope: criteria times their story effort weight._ |
| Units Accepted | سمة معرّفة. | _Units of work accepted._ |
| Accepted Percent | سمة معرّفة. | _UnitsAccepted as a percentage of UnitsTotal, 0 to 100._ |
| Note | سمة معرّفة. | _What changed, for example criterion acc-01-a accepted._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Story Dependency** | One row per prerequisite: the story cannot be delivered without the one it depends on. A story may need several. Together with ERBUserStories.DependsOnStory these edges must stay acyclic; picking a story brings every prerequisite, dropping one takes every dependent. | — |
| ERB User Story | سمة معرّفة. | _The story that has the prerequisite._ |
| Depends on Story | سمة معرّفة. | _The story it needs first._ |
| Note | سمة معرّفة. | _Why the dependency exists, when it is not obvious._ |

<details open>
<summary>بيانات توضيحية</summary>

| Note |
|---|
| The concept tables are one of the forms that must show a change. |
| The model is one of the forms that must show a change. |
| The concepts it returns are the concept tables. |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Proposal Line** | Proposal lines beyond the stories: a deliverable we build, a service, a licence, maintenance, or a third party cost passed through at cost. Every amount is a stored number. The build total of a pick is its stories plus its one-time build lines; a percent line is a percent of that build total, worked out at pick time. | — |
| Title | سمة معرّفة. | _The line as the customer reads it._ |
| Description | سمة معرّفة. | _What it covers._ |
| Kind | سمة معرّفة. | _build (a deliverable we build: counts toward the build total), service (time-based work such as lab or field-trial support), license, maintenance, pass-through (a third party cost charged at cost: never discounted, shown apart from our price) or other._ |
| Basis | سمة معرّفة. | _fixed (Amount), percent (Percent of the picked build total: stories plus one-time build lines) or hourly (Hours times HourlyRate)._ |
| Amount | سمة معرّفة. | _The amount of a fixed line._ |
| Percent | سمة معرّفة. | _The percent of a percent line, 0 to 100._ |
| Hours | سمة معرّفة. | _The hours of an hourly line._ |
| Hourly Rate | سمة معرّفة. | _The rate of an hourly line._ |
| Recurrence | سمة معرّفة. | _one-time, monthly or yearly._ |
| Yearly Amount | سمة معرّفة. | _For a monthly line: what it costs paid a year at a time (500 for a 50 a month line). Set, the customer chooses to pay monthly or yearly; blank, monthly only._ |
| Is Optional | صحيح إذا تحقق أنّ نص فارغ. | _True lets the customer leave the line out._ |
| Is Included by Default | صحيح إذا تحقق أنّ نص فارغ. | _For an optional line: true ticks it when the proposal first opens._ |
| Is Estimate | صحيح إذا تحقق أنّ نص فارغ. | _True when Amount is our estimate of a price someone else sets (a licence, lab fees): shown as an estimate until their quote replaces it._ |
| Line Group | سمة معرّفة. | _The heading the line is listed under on the menu, such as Getting to the field or Third-party costs. Blank lists it under its kind._ |
| Sort Order | سمة معرّفة. | _Display order._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Discount Tier** | Volume discount tiers. When the discountable total of a pick (every one-time line and story that is not pass-through) reaches MinimumAmount, Percent comes off it; the highest tier reached applies. Recurring and pass-through amounts are never discounted. | — |
| Title | سمة معرّفة. | _The tier as the customer reads it._ |
| Minimum Amount | سمة معرّفة. | _The discountable total at which the tier starts._ |
| Percent | سمة معرّفة. | _The discount, 0 to 100._ |
| Sort Order | سمة معرّفة. | _Display order._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **App User** | The people who may sign in. There is no sign-up: a proven email address only gets someone in when it is a row here and IsActive. Roles come from this table, never from a token. Added by the effortless-magic-links seed because the project had no table of people of its own. | — |
| Email Address | سمة معرّفة. | _The address the person signs in with. Matched case-blind against the email they prove._ |
| Display Name | سمة معرّفة. | _How the app shows this person._ |
| App Role | سمة معرّفة. | _What the person may do: a row of AppRoles (admin, member, ...)._ |
| Is Active | صحيح إذا تحقق أنّ نص فارغ. | _False keeps the row but lets the person in no more, open sessions included._ |
| Name | يطابق حقل «display name» في السجل نفسه. | _Order 1. Display label for this person._ |

<details open>
<summary>بيانات توضيحية</summary>

| Email Address | Display Name | Is Active | Name ƒ |
|---|---|---|---|
| admin@southpark.test | Town Admin | true | Town Admin |
| stan@southpark.test | Stan | true | Stan |
| ej@effortlessapi.com | EJ | true | EJ |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **App Role** | What a signed-in person may be. A person's AppRole points here; policies ask app.has_role('<AppRoleId>'). Added by the effortless-magic-links seed because the project had no roles of its own. | — |
| Title | سمة معرّفة. | _How the app shows the role._ |
| Description | سمة معرّفة. | _What someone holding it does._ |
| Name | يطابق حقل «title» في السجل نفسه. | _Order 1. Display label for this role._ |

<details open>
<summary>بيانات توضيحية</summary>

| Title | Description | Name ƒ |
|---|---|---|
| Admin | Sees and changes everything, manages who may sign in. | Admin |
| Member | Uses the app. | Member |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Customization** | SQL the rulebook's field model cannot express, carried with the rulebook to Dev and to every published stage (update-effortless-schema.sql). A row named for a lettered file is that file's SQL. | — |
| Name | سمة معرّفة. | _The file it becomes (02b-customize-functions.sql, 04b-customize-policies.sql, ...) or the object an override replaces._ |
| Customization Type | سمة معرّفة. | _FunctionOverride or SchemaOverride for an override; anything for a named file._ |
| SQL Code | سمة معرّفة. | _The SQL._ |
| SQL Target | سمة معرّفة. | _Empty or Postgres._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name | Customization Type | SQL Code | SQL Target |
|---|---|---|---|
| 02b-customize-functions.sql | Custom | -- >>> effortless-magic-links (02b-customize-functions.sql; written by server/magic-links/scripts/install.mjs from magic-links.config.json: change the config and re-run it, never edit here)<br>-- The database half of sign-in (effortless-magic-links). Becomes the seed's block in the<br>-- project's ERBCustomizations row "02b-customize-functions.sql", so it reaches Dev (the build<br>-- seeds postgres/02b-customize-functions.sql from it) and every published stage (the release<br>-- runs it inside update-effortless-schema.sql, as the database owner). Idempotent.<br>--<br>-- The chain: a person proves an email (magic-links, checked by the project's server), the<br>-- server asks auth.issue_session(email) for this app's own session, and every request runs<br>-- inside auth.sign_in(session), which checks it and keeps the claims for that transaction.<br>-- The policies (the 04b block) read app.session().<br>--<br>-- Sessions are HS256 tokens signed with a key that belongs to THIS database: made here on<br>-- first install, kept in auth.ml_key, which no request role can read. A Dev session is worth<br>-- nothing on Production, and there is no key to copy around.<br>--<br>-- Placeholders {{...}} are filled from magic-links.config.json by server/sql.js.<br><br>CREATE SCHEMA IF NOT EXISTS auth;<br>CREATE SCHEMA IF NOT EXISTS app;<br>GRANT USAGE ON SCHEMA auth TO PUBLIC;<br>GRANT USAGE ON SCHEMA app TO PUBLIC;<br><br>CREATE TABLE IF NOT EXISTS auth.ml_key (<br>  id         integer     PRIMARY KEY DEFAULT 1 CHECK (id = 1),<br>  k_ipad     bytea       NOT NULL,<br>  k_opad     bytea       NOT NULL,<br>  created_at timestamptz NOT NULL DEFAULT now()<br>);<br>-- stage = 'live' once a published stage has started against this database. Never undone.<br>CREATE TABLE IF NOT EXISTS auth.ml_settings (<br>  key   text PRIMARY KEY,<br>  value text NOT NULL<br>);<br>REVOKE ALL ON auth.ml_key, auth.ml_settings FROM PUBLIC;<br><br>-- ---------------------------------------------------------------- bytes<br><br>CREATE OR REPLACE FUNCTION auth.ml_xor(b bytea, pad integer) RETURNS bytea<br>LANGUAGE plpgsql IMMUTABLE AS $f$<br>DECLARE out bytea := b; i integer;<br>BEGIN<br>  FOR i IN 0 .. length(b) - 1 LOOP<br>    out := set_byte(out, i, get_byte(b, i) # pad);<br>  END LOOP;<br>  RETURN out;<br>END $f$;<br><br>CREATE OR REPLACE FUNCTION auth.ml_b64url(b bytea) RETURNS text<br>LANGUAGE sql IMMUTABLE AS $f$ SELECT translate(encode(b, 'base64'), E'+/=\n', '-_') $f$;<br><br>CREATE OR REPLACE FUNCTION auth.ml_b64url_decode(p text) RETURNS bytea<br>LANGUAGE sql IMMUTABLE AS $f$<br>  SELECT decode(translate(p, '-_', '+/') \|\| repeat('=', (4 - length(p) % 4) % 4), 'base64')<br>$f$;<br><br>-- The key: 64 random bytes (the SHA-256 block size), stored as the two padded halves HMAC uses.<br>-- gen_random_uuid() is core since Postgres 13 and draws from the strong random source.<br>INSERT INTO auth.ml_key (id, k_ipad, k_opad)<br>SELECT 1, auth.ml_xor(k, 54), auth.ml_xor(k, 92)<br>  FROM (SELECT sha256(convert_to(gen_random_uuid()::text \|\| gen_random_uuid()::text, 'UTF8'))<br>            \|\| sha256(convert_to(gen_random_uuid()::text \|\| gen_random_uuid()::text, 'UTF8')) AS k) s<br>ON CONFLICT (id) DO NOTHING;<br><br>-- HMAC-SHA256(key, msg) = H(k_opad \|\| H(k_ipad \|\| msg)). Only the owner's own functions call it.<br>CREATE OR REPLACE FUNCTION auth.ml_hmac(msg text) RETURNS bytea<br>LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  SELECT sha256(k.k_opad \|\| sha256(k.k_ipad \|\| convert_to(msg, 'UTF8'))) FROM auth.ml_key k WHERE k.id = 1<br>$f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_hmac(text) FROM PUBLIC;<br><br>-- ---------------------------------------------------------------- live or simulated<br><br>CREATE OR REPLACE FUNCTION auth.is_live() RETURNS boolean<br>LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  SELECT coalesce((SELECT s.value = 'live' FROM auth.ml_settings s WHERE s.key = 'stage'), false)<br>$f$;<br><br>-- One way. The project's server calls it when it starts on a published stage.<br>CREATE OR REPLACE FUNCTION auth.go_live() RETURNS void<br>LANGUAGE sql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  INSERT INTO auth.ml_settings (key, value) VALUES ('stage', 'live')<br>  ON CONFLICT (key) DO UPDATE SET value = 'live'<br>$f$;<br><br>-- ---------------------------------------------------------------- the people (the mapping)<br><br>-- One approved person, read through the users view as the owner (row security off, so it<br>-- works before anyone is signed in). Late-bound: a project whose users table has not been<br>-- built yet still installs, and finds nobody.<br>CREATE OR REPLACE FUNCTION auth.ml_user(p_email text, p_key text)<br>RETURNS TABLE (user_key text, email text, name text, active boolean, roles text[], extra jsonb)<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog, public SET row_security = off AS $f$<br>BEGIN<br>  RETURN QUERY<br>  SELECT (u."app_user_id")::text, lower((u."email_address")::text), (u."display_name")::text,<br>         (coalesce(u."is_active", true)), (array_remove(string_to_array(replace(coalesce(u."app_role"::text, ''), ' ', ''), ','), '')), ('{}'::jsonb)<br>    FROM public."vw_app_users" u<br>   WHERE CASE WHEN p_key IS NOT NULL THEN (u."app_user_id")::text = p_key<br>              ELSE lower((u."email_address")::text) = lower(p_email) END<br>   ORDER BY (coalesce(u."is_active", true)) DESC<br>   LIMIT 1;<br>EXCEPTION WHEN undefined_table OR undefined_column THEN<br>  RETURN;<br>END $f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_user(text, text) FROM PUBLIC;<br><br>-- Before any code is sent: is this an approved, active person? Says nothing else.<br>CREATE OR REPLACE FUNCTION auth.email_is_approved(p_email text) RETURNS boolean<br>LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  SELECT coalesce((SELECT u.active FROM auth.ml_user(p_email, NULL) u), false)<br>$f$;<br><br>-- ---------------------------------------------------------------- sessions<br><br>CREATE OR REPLACE FUNCTION auth.ml_sign(claims jsonb) RETURNS text<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>DECLARE input text;<br>BEGIN<br>  input := auth.ml_b64url(convert_to('{"alg":"HS256","typ":"JWT"}', 'UTF8'))<br>        \|\| '.' \|\| auth.ml_b64url(convert_to(claims::text, 'UTF8'));<br>  RETURN input \|\| '.' \|\| auth.ml_b64url(auth.ml_hmac(input));<br>END $f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_sign(jsonb) FROM PUBLIC;<br><br>CREATE OR REPLACE FUNCTION auth.ml_issue(p_email text, p_simulated boolean) RETURNS text<br>LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>DECLARE u record; now_s bigint := floor(extract(epoch FROM clock_timestamp()));<br>BEGIN<br>  IF p_simulated AND auth.is_live() THEN<br>    RAISE EXCEPTION 'magic_links: this database has run real sign-in; simulated users are refused for good';<br>  END IF;<br>  SELECT * INTO u FROM auth.ml_user(p_email, NULL);<br>  IF NOT FOUND OR NOT u.active THEN RETURN NULL; END IF;<br>  RETURN auth.ml_sign(<br>    u.extra<br>    \|\| jsonb_build_object('iss', 'effortless-magic-links', 'sub', u.user_key, 'email', u.email,<br>                          'name', u.name, 'roles', to_jsonb(u.roles), 'role', u.roles[1],<br>                          'iat', now_s, 'exp', now_s + 28800)<br>    \|\| CASE WHEN p_simulated THEN '{"simulated": true}'::jsonb ELSE '{}'::jsonb END);<br>END $f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_issue(text, boolean) FROM PUBLIC;<br><br>-- After the email is proven (the project's server checks the magic-links token). NULL when the<br>-- address is not an approved, active person.<br>CREATE OR REPLACE FUNCTION auth.issue_session(p_email text) RETURNS text<br>LANGUAGE sql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$ SELECT auth.ml_issue(p_email, false) $f$;<br><br>-- Dev's "pick your user": the same session, marked simulated. Refused on a live database.<br>CREATE OR REPLACE FUNCTION auth.issue_simulated_session(p_email text) RETURNS text<br>LANGUAGE sql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$ SELECT auth.ml_issue(p_email, true) $f$;<br><br>-- The claims of a good session, refreshed from the person's row (roles, name, extra claims), or<br>-- NULL: a bad signature, expired, simulated on a live database, or the person is gone or inactive.<br>CREATE OR REPLACE FUNCTION auth.read_session(token text) RETURNS jsonb<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>DECLARE parts text[]; claims jsonb; u record;<br>BEGIN<br>  IF token IS NULL OR token !~ '^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$' THEN RETURN NULL; END IF;<br>  parts := string_to_array(token, '.');<br>  IF auth.ml_b64url(auth.ml_hmac(parts[1] \|\| '.' \|\| parts[2])) <> parts[3] THEN RETURN NULL; END IF;<br>  claims := convert_from(auth.ml_b64url_decode(parts[2]), 'UTF8')::jsonb;<br>  IF coalesce((claims ->> 'exp')::numeric, 0) <= extract(epoch FROM clock_timestamp()) THEN RETURN NULL; END IF;<br>  IF coalesce((claims ->> 'simulated')::boolean, false) AND auth.is_live() THEN RETURN NULL; END IF;<br>  SELECT * INTO u FROM auth.ml_user(NULL, claims ->> 'sub');<br>  IF NOT FOUND OR NOT u.active THEN RETURN NULL; END IF;<br>  RETURN claims \|\| u.extra<br>      \|\| jsonb_build_object('email', u.email, 'name', u.name, 'roles', to_jsonb(u.roles), 'role', u.roles[1]);<br>END $f$;<br><br>-- Every request: BEGIN; SELECT auth.sign_in($session); <the query>; COMMIT.<br>-- Keeps the claims for this transaction (app.jwt, which the editor's generated RBAC helpers read<br>-- too) and, on a connection that row-level security does not hold (a superuser, as in Dev, or the<br>-- tables' owner), switches to ml_app so it does. No SET clause on purpose: one would scope the<br>-- role change to the function.<br>CREATE OR REPLACE FUNCTION auth.sign_in(token text) RETURNS text<br>LANGUAGE plpgsql VOLATILE AS $f$<br>DECLARE c jsonb; unheld boolean;<br>BEGIN<br>  c := auth.read_session(token);<br>  IF c IS NULL THEN<br>    RAISE EXCEPTION 'invalid_session: sign in again' USING ERRCODE = '28000';<br>  END IF;<br>  PERFORM pg_catalog.set_config('app.jwt', c::text, true);<br>  SELECT r.rolsuper OR r.rolbypassrls INTO unheld FROM pg_catalog.pg_roles r WHERE r.rolname = current_user;<br>  IF NOT unheld THEN<br>    unheld := EXISTS (SELECT 1 FROM pg_catalog.pg_class t JOIN pg_catalog.pg_namespace n ON n.oid = t.relnamespace<br>                       WHERE n.nspname = 'public' AND t.relkind IN ('r', 'p') AND t.relowner = (SELECT oid FROM pg_catalog.pg_roles WHERE rolname = current_user));<br>  END IF;<br>  IF unheld THEN<br>    IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_roles WHERE rolname = 'ml_app')<br>       OR NOT pg_catalog.pg_has_role(current_user, 'ml_app', 'MEMBER') THEN<br>      RAISE EXCEPTION 'magic_links: % is not held to row-level security, and there is no ml_app role it may run as', current_user;<br>    END IF;<br>    PERFORM pg_catalog.set_config('role', 'ml_app', true);<br>  END IF;<br>  RETURN c ->> 'email';<br>END $f$;<br><br>-- Code that must act for nobody in particular (a webhook, bookkeeping) on a published stage,<br>-- where the app's connection is held to row-level security: BEGIN; SELECT auth.as_system(); ...<br>CREATE OR REPLACE FUNCTION auth.as_system() RETURNS void<br>LANGUAGE sql VOLATILE AS $f$ SELECT pg_catalog.set_config('app.ml_system', 'on', true) $f$;<br><br>-- Dev's pick-your-user list. Refused on a live database.<br>CREATE OR REPLACE FUNCTION auth.simulated_users()<br>RETURNS TABLE (user_key text, email text, name text, roles text[])<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog, public SET row_security = off AS $f$<br>BEGIN<br>  IF auth.is_live() THEN RAISE EXCEPTION 'magic_links: simulated users are refused on a live database'; END IF;<br>  RETURN QUERY<br>  SELECT (u."app_user_id")::text, lower((u."email_address")::text), (u."display_name")::text, (array_remove(string_to_array(replace(coalesce(u."app_role"::text, ''), ' ', ''), ','), ''))<br>    FROM public."vw_app_users" u<br>   WHERE (coalesce(u."is_active", true)) AND (u."email_address") IS NOT NULL<br>   ORDER BY 4, 3, 2;<br>EXCEPTION WHEN undefined_table OR undefined_column THEN<br>  RETURN;<br>END $f$;<br><br>-- How many active people hold the admin role (the setup screen's "ready to publish").<br>CREATE OR REPLACE FUNCTION auth.admin_count() RETURNS integer<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog, public SET row_security = off AS $f$<br>DECLARE n integer;<br>BEGIN<br>  SELECT count(*) INTO n FROM public."vw_app_users" u<br>   WHERE (coalesce(u."is_active", true)) AND EXISTS (SELECT 1 FROM unnest(array_remove(string_to_array(replace(coalesce(u."app_role"::text, ''), ' ', ''), ','), '')) r WHERE lower(r) = lower('admin'));<br>  RETURN n;<br>EXCEPTION WHEN undefined_table OR undefined_column THEN<br>  RETURN 0;<br>END $f$;<br><br>-- ---------------------------------------------------------------- what policies read<br><br>CREATE OR REPLACE FUNCTION app.session() RETURNS jsonb<br>LANGUAGE sql STABLE AS $f$ SELECT coalesce(nullif(current_setting('app.jwt', true), '')::jsonb, '{}'::jsonb) $f$;<br><br>CREATE OR REPLACE FUNCTION app.is_signed_in() RETURNS boolean<br>LANGUAGE sql STABLE AS $f$ SELECT app.session() ? 'sub' $f$;<br><br>CREATE OR REPLACE FUNCTION app.user_key() RETURNS text<br>LANGUAGE sql STABLE AS $f$ SELECT nullif(app.session() ->> 'sub', '') $f$;<br><br>CREATE OR REPLACE FUNCTION app.jwt_email() RETURNS text<br>LANGUAGE sql STABLE AS $f$ SELECT nullif(app.session() ->> 'email', '') $f$;<br><br>CREATE OR REPLACE FUNCTION app.claim(p_name text) RETURNS text<br>LANGUAGE sql STABLE AS $f$ SELECT app.session() ->> p_name $f$;<br><br>-- The parameter keeps bases' name (required_role): bases' core defines app.has_role too, and CREATE OR REPLACE<br>-- cannot rename a parameter, so on a published stage a different name stops the release.<br>CREATE OR REPLACE FUNCTION app.has_role(required_role text) RETURNS boolean<br>LANGUAGE sql STABLE AS $f$<br>  SELECT EXISTS (SELECT 1 FROM jsonb_array_elements_text(coalesce(app.session() -> 'roles', '[]'::jsonb)) r<br>                  WHERE lower(r) = lower(required_role))<br>$f$;<br><br>CREATE OR REPLACE FUNCTION app.is_admin() RETURNS boolean<br>LANGUAGE sql STABLE AS $f$ SELECT app.has_role('admin') $f$;<br><br>CREATE OR REPLACE FUNCTION app.is_system() RETURNS boolean<br>LANGUAGE sql STABLE AS $f$ SELECT coalesce(current_setting('app.ml_system', true), '') = 'on' $f$;<br>-- <<< effortless-magic-links<br> | Postgres |
| 04b-customize-policies.sql | Custom | -- >>> effortless-magic-links (04b-customize-policies.sql; written by server/magic-links/scripts/install.mjs from magic-links.config.json: change the config and re-run it, never edit here)<br>-- The database enforces (effortless-magic-links). Becomes the seed's block in the project's<br>-- ERBCustomizations row "04b-customize-policies.sql": Dev runs it after every rebuild (the build<br>-- seeds postgres/04b-customize-policies.sql from the row) and every published stage runs it on<br>-- every publish (update-effortless-schema.sql, section 9, as the database owner), so policies a<br>-- rebuild drops come straight back. Idempotent.<br>--<br>--   * Policies apply to every role that is not the tables' owner or a superuser: on a published<br>--     stage that is the app's own connection (<database>_app); in Dev, where the API connects as a<br>--     superuser, auth.sign_in switches to ml_app, made here when this connection may make roles.<br>--   * every table gets ml_require_signed_in, RESTRICTIVE: whatever else a policy says, nobody who<br>--     is not signed in (or system code, auth.as_system) reads or writes a row.<br>--   * a table with no policy of the project's own also gets ml_allow_all, so out of the box any<br>--     signed-in person can do anything. The moment the project writes a policy for a table (any<br>--     name not starting ml_), that default steps aside and never ORs the stricter rule away.<br>--     (effortless_app_all, the platform's own default for the app role, is not the project's.)<br>--   * the people: you read your own row, an admin reads and changes everyone. The roles: anyone<br>--     signed in reads them, an admin changes them.<br>--   * every vw_* view runs as the caller (security_invoker), or it would walk past all of this.<br><br>DO $ml$<br>DECLARE r record; is_super boolean;<br>BEGIN<br>  IF current_setting('server_version_num')::int < 150000 THEN<br>    RAISE EXCEPTION 'effortless-magic-links needs Postgres 15+ (security_invoker views); found %', current_setting('server_version');<br>  END IF;<br><br>  SELECT rolsuper INTO is_super FROM pg_roles WHERE rolname = current_user;<br>  IF is_super AND NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'ml_app') THEN<br>    CREATE ROLE ml_app NOLOGIN;<br>  END IF;<br>  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'ml_app') AND is_super THEN<br>    GRANT USAGE ON SCHEMA public, app, auth TO ml_app;<br>    GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO ml_app;<br>    GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO ml_app;<br>    GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO ml_app;<br>    ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO ml_app;<br>    ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO ml_app;<br>  END IF;<br><br>  FOR r IN SELECT c.relname, c.relkind<br>             FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace<br>            WHERE n.nspname = 'public' AND c.relkind IN ('r', 'p', 'v') LOOP<br>    IF r.relkind = 'v' THEN<br>      EXECUTE format('ALTER VIEW public.%I SET (security_invoker = true)', r.relname);<br>      CONTINUE;<br>    END IF;<br><br>    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_require_signed_in ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_allow_all ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_people_read ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_people_write ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_roles_read ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_roles_write ON public.%I', r.relname);<br><br>    EXECUTE format($p$CREATE POLICY ml_require_signed_in ON public.%I AS RESTRICTIVE FOR ALL<br>      USING ((SELECT app.is_system() OR app.is_signed_in()))<br>      WITH CHECK ((SELECT app.is_system() OR app.is_signed_in()))$p$, r.relname);<br><br>    IF r.relname = 'app_users' THEN<br>      EXECUTE format($p$CREATE POLICY ml_people_read ON public.%I FOR SELECT<br>        USING ((SELECT app.is_system() OR app.is_admin()) OR ("app_user_id"::text = app.user_key()))$p$, r.relname);<br>      EXECUTE format($p$CREATE POLICY ml_people_write ON public.%I FOR ALL<br>        USING ((SELECT app.is_system() OR app.is_admin()))<br>        WITH CHECK ((SELECT app.is_system() OR app.is_admin()))$p$, r.relname);<br>    ELSIF r.relname = NULL THEN<br>      EXECUTE format($p$CREATE POLICY ml_people_read ON public.%I FOR SELECT<br>        USING ((SELECT app.is_system() OR app.is_admin()) OR (false))$p$, r.relname);<br>      EXECUTE format($p$CREATE POLICY ml_people_write ON public.%I FOR ALL<br>        USING ((SELECT app.is_system() OR app.is_admin()))<br>        WITH CHECK ((SELECT app.is_system() OR app.is_admin()))$p$, r.relname);<br>    ELSIF r.relname = 'app_roles' THEN<br>      EXECUTE format('CREATE POLICY ml_roles_read ON public.%I FOR SELECT USING (true)', r.relname);<br>      EXECUTE format($p$CREATE POLICY ml_roles_write ON public.%I FOR ALL<br>        USING ((SELECT app.is_system() OR app.is_admin()))<br>        WITH CHECK ((SELECT app.is_system() OR app.is_admin()))$p$, r.relname);<br>    ELSIF NOT EXISTS (SELECT 1 FROM pg_policies<br>                       WHERE schemaname = 'public' AND tablename = r.relname<br>                         AND policyname NOT LIKE 'ml\_%' AND policyname <> 'effortless_app_all') THEN<br>      EXECUTE format('CREATE POLICY ml_allow_all ON public.%I FOR ALL USING (true) WITH CHECK (true)', r.relname);<br>    END IF;<br>  END LOOP;<br>END $ml$;<br>-- <<< effortless-magic-links<br> | Postgres |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Town** | A person's towns (SAAS-PLAN.md). A town is a list of versions (RulebookVersions rows whose Town is this row): each a snapshot of the whole town at a moment, shown at home as a house. The rows are kept in the site's own database, like RulebookVersions; the rulebook file holds none. | — |
| Name | يطابق حقل «label» في السجل نفسه. | _Order 1. The town as it is named._ |
| Label | سمة معرّفة. | _The town's name, as its owner sees it at home._ |
| App User | سمة معرّفة. | _The person whose town it is (an AppUsers row). Only that person sees it and opens its versions._ |
| Created At | سمة معرّفة. | _When the town was made._ |
| Started From | سمة معرّفة. | _What the town was started from: the name of the template its first version was copied from._ |

## 2 أنواع الحقائق

- كل سجل «**firing kind**» يشير إلى سجل «**rule**» واحد فقط
- كل سجل «**thing**» يجوز أن يشير إلى سجل «**portrait**» واحد
- كل سجل «**portrait aliase**» يشير إلى سجل «**portrait**» واحد فقط
- كل سجل «**property**» يجوز أن يشير إلى سجل «**thing**» واحد
- كل سجل «**property axiom**» يشير إلى سجل «**firing kind**» واحد فقط
- كل سجل «**property axiom**» يشير إلى سجل «**property**» واحد فقط
- كل سجل «**statement**» يشير إلى سجل «**graph**» واحد فقط
- كل سجل «**statement**» يشير إلى سجل «**thing**» واحد فقط
- كل سجل «**statement**» يشير إلى سجل «**property**» واحد فقط
- كل سجل «**firing**» يشير إلى سجل «**firing kind**» واحد فقط
- كل سجل «**firing**» يشير إلى سجل «**rule**» واحد فقط
- كل سجل «**firing**» يشير إلى سجل «**statement**» واحد فقط
- كل سجل «**disjoint check**» يشير إلى سجل «**graph**» واحد فقط
- كل سجل «**disjoint check**» يشير إلى سجل «**rule**» واحد فقط
- كل سجل «**disjoint check**» يشير إلى سجل «**statement**» واحد فقط
- كل سجل «**vocabulary link**» يجوز أن يشير إلى سجل «**thing**» واحد
- كل سجل «**vocabulary link**» يجوز أن يشير إلى سجل «**property**» واحد
- كل سجل «**vocabulary link**» يشير إلى سجل «**vocabulary**» واحد فقط
- كل سجل «**competency question**» يشير إلى سجل «**thing**» واحد فقط
- كل سجل «**competency question**» يشير إلى سجل «**property**» واحد فقط
- كل سجل «**scenario**» يشير إلى سجل «**graph**» واحد فقط
- كل سجل «**scenario fact change**» يشير إلى سجل «**scenario**» واحد فقط
- كل سجل «**scenario fact change**» يشير إلى سجل «**thing**» واحد فقط
- كل سجل «**scenario fact change**» يشير إلى سجل «**property**» واحد فقط
- كل سجل «**scenario rule setting**» يشير إلى سجل «**scenario**» واحد فقط
- كل سجل «**scenario rule setting**» يشير إلى سجل «**rule**» واحد فقط
- كل سجل «**scenario pick**» يشير إلى سجل «**scenario**» واحد فقط
- كل سجل «**scenario departure**» يشير إلى سجل «**scenario**» واحد فقط
- كل سجل «**rulebook version**» يجوز أن يشير إلى سجل «**engine**» واحد
- كل سجل «**rulebook version**» يجوز أن يشير إلى سجل «**town**» واحد
- كل سجل «**ERB table**» يجوز أن يشير إلى سجل «**ERB table**» واحد
- كل سجل «**ERB field**» يجوز أن يشير إلى سجل «**ERB table**» واحد
- كل سجل «**ERB user**» يجوز أن يشير إلى سجل «**ERB role**» واحد
- كل سجل «**ERB role table permission**» يجوز أن يشير إلى سجل «**ERB role**» واحد
- كل سجل «**ERB role table permission**» يجوز أن يشير إلى سجل «**ERB table**» واحد
- كل سجل «**ERB role field permission**» يجوز أن يشير إلى سجل «**ERB role**» واحد
- كل سجل «**ERB role field permission**» يجوز أن يشير إلى سجل «**ERB field**» واحد
- كل سجل «**ERB package**» يجوز أن يشير إلى سجل «**ERB build phase**» واحد
- كل سجل «**ERB epic**» يجوز أن يشير إلى سجل «**ERB package**» واحد
- كل سجل «**ERB feature**» يجوز أن يشير إلى سجل «**ERB epic**» واحد
- كل سجل «**ERB feature**» يجوز أن يشير إلى سجل «**ERB package**» واحد
- كل سجل «**ERB user story**» يجوز أن يشير إلى سجل «**ERB build phase**» واحد
- كل سجل «**ERB user story**» يجوز أن يشير إلى سجل «**ERB epic**» واحد
- كل سجل «**ERB user story**» يجوز أن يشير إلى سجل «**ERB feature**» واحد
- كل سجل «**ERB user story**» يجوز أن يشير إلى سجل «**ERB effort class**» واحد
- كل سجل «**ERB user story**» يجوز أن يشير إلى سجل «**ERB user story**» واحد
- كل سجل «**ERB acceptance criterion**» يجوز أن يشير إلى سجل «**ERB user story**» واحد
- كل سجل «**ERB acceptance criterion**» يجوز أن يشير إلى سجل «**ERB acceptance criterion**» واحد
- كل سجل «**ERB status snapshot**» يجوز أن يشير إلى سجل «**ERB build phase**» واحد
- كل سجل «**ERB story dependency**» يجوز أن يشير إلى سجل «**ERB user story**» واحد
- كل سجل «**app user**» يجوز أن يشير إلى سجل «**app role**» واحد
- كل سجل «**town**» يشير إلى سجل «**app user**» واحد فقط

## 3 القواعد التشغيلية

_القواعد التشغيلية تبيّن ما **يوجبه** العمل وما **يحظره** وما يوصي به (**ينبغي أن**).
القواعد البنيوية مصدرها الحقول الإلزامية والمفاتيح الأجنبية؛ أما القواعد الدلالية فمصدرها
جدول Constraints، وتستند كل قاعدة منها إلى قيمة منطقية يحسبها دفتر القواعد أصلًا
(ويُشار إليها بالرمز DR-N في القواعد التعريفية أدناه)._

### القيود البنيوية (من المخطط)

- في كل سجل «graph»، **يجب أن** تُحدّد قيمة حقل «label»، وحقل «literal quote»، وحقل «literal type marker»، وحقل «built in source text»، وحقل «user source text»، وحقل «no conclusions text»، وحقل «rounds»، وحقل «big school min size»، وحقل «street speed»، وأن يُسجّل ما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «closed».
- في كل سجل «rule»، **يجب أن** تُحدّد قيمة حقل «label»، وحقل «explanation»، وحقل «sort order»، وأن يُسجّل ما إذا كان مصنّفًا على أنه «enabled» وما إذا كان مصنّفًا على أنه «addition».
- **يجب أن** يشير كل سجل «firing kind» إلى سجل «rule» واحد فقط.
- في كل سجل «firing kind»، **يجب أن** تُحدّد قيمة حقل «wording» وحقل «sort order».
- في كل سجل «thing»، **يجب أن** تُحدّد قيمة حقل «label»، وحقل «kind»، وحقل «sort order».
- في كل سجل «portrait»، **يجب أن** تُحدّد قيمة حقل «display name»، وحقل «page»، وحقل «image»، وحقل «sort order».
- **يجب أن** يشير كل سجل «portrait aliase» إلى سجل «portrait» واحد فقط.
- في كل سجل «property»، **يجب أن** تُحدّد قيمة حقل «label»، وحقل «property kind»، وحقل «sort order»، وأن يُسجّل ما إذا كان مصنّفًا على أنه «user addable»، وما إذا كان حائزًا على «one current value»، وما إذا كان مصنّفًا على أنه «symmetric»، وما إذا كان مصنّفًا على أنه «transitive».
- **يجب أن** يشير كل سجل «property axiom» إلى سجل «firing kind» واحد فقط عبر حقل «kind».
- **يجب أن** يشير كل سجل «property axiom» إلى سجل «property» واحد فقط.
- **يجب أن** يشير كل سجل «property axiom» إلى سجل «property» واحد فقط عبر حقل «first».
- **يجب أن** يشير كل سجل «statement» إلى سجل «graph» واحد فقط.
- **يجب أن** يشير كل سجل «statement» إلى سجل «thing» واحد فقط عبر حقل «subject».
- **يجب أن** يشير كل سجل «statement» إلى سجل «property» واحد فقط.
- في كل سجل «statement»، **يجب أن** تُحدّد قيمة حقل «activation seq» وحقل «sort order»، وأن يُسجّل ما إذا كان مصنّفًا على أنه «listed»، وما إذا كان مصنّفًا على أنه «built in»، وما إذا كان مصنّفًا على أنه «detail»، وما إذا كان مصنّفًا على أنه «stated».
- **يجب أن** يشير كل سجل «firing» إلى سجل «firing kind» واحد فقط عبر حقل «kind».
- **يجب أن** يشير كل سجل «firing» إلى سجل «rule» واحد فقط.
- **يجب أن** يشير كل سجل «firing» إلى سجل «statement» واحد فقط عبر حقل «target».
- **يجب أن** يشير كل سجل «firing» إلى سجل «statement» واحد فقط عبر حقل «first».
- **يجب أن** يشير كل سجل «disjoint check» إلى سجل «graph» واحد فقط.
- **يجب أن** يشير كل سجل «disjoint check» إلى سجل «rule» واحد فقط.
- **يجب أن** يشير كل سجل «disjoint check» إلى سجل «statement» واحد فقط عبر حقل «first».
- **يجب أن** يشير كل سجل «disjoint check» إلى سجل «statement» واحد فقط عبر حقل «second».
- في كل سجل «vocabulary»، **يجب أن** تُحدّد قيمة حقل «label»، وحقل «namespace»، وحقل «sort order».
- **يجب أن** يشير كل سجل «vocabulary link» إلى سجل «vocabulary» واحد فقط.
- في كل سجل «vocabulary link»، **يجب أن** تُحدّد قيمة حقل «relation»، وحقل «local name»، وحقل «sort order».
- **يجب أن** يشير كل سجل «competency question» إلى سجل «thing» واحد فقط عبر حقل «subject».
- **يجب أن** يشير كل سجل «competency question» إلى سجل «property» واحد فقط.
- **يجب أن** يشير كل سجل «competency question» إلى سجل «thing» واحد فقط عبر حقل «object».
- في كل سجل «competency question»، **يجب أن** تُحدّد قيمة حقل «question»، وحقل «expected»، وحقل «rules on»، وحقل «source»، وحقل «sort order».
- **يجب أن** يشير كل سجل «scenario» إلى سجل «graph» واحد فقط.
- في كل سجل «scenario»، **يجب أن** تُحدّد قيمة حقل «label»، وحقل «sort order»، وحقل «button group»، وحقل «fact baseline»، وأن يُسجّل ما إذا كان مصنّفًا على أنه «primary»، وما إذا كان موسومًا بعلامة «clears selection»، وما إذا كان موسومًا بعلامة «clears form message»، وما إذا كان موسومًا بعلامة «everyone leaves».
- **يجب أن** يشير كل سجل «scenario fact change» إلى سجل «scenario» واحد فقط.
- **يجب أن** يشير كل سجل «scenario fact change» إلى سجل «thing» واحد فقط عبر حقل «subject».
- **يجب أن** يشير كل سجل «scenario fact change» إلى سجل «property» واحد فقط.
- في كل سجل «scenario fact change»، **يجب أن** تُحدّد قيمة حقل «action» وحقل «sort order»، وأن يُسجّل ما إذا كان موسومًا بعلامة «adds to list».
- **يجب أن** يشير كل سجل «scenario rule setting» إلى سجل «scenario» واحد فقط.
- **يجب أن** يشير كل سجل «scenario rule setting» إلى سجل «rule» واحد فقط.
- في كل سجل «scenario rule setting»، **يجب أن** يُسجّل ما إذا كان مصنّفًا على أنه «enabled».
- **يجب أن** يشير كل سجل «scenario pick» إلى سجل «scenario» واحد فقط.
- في كل سجل «scenario pick»، **يجب أن** تُحدّد قيمة حقل «pick kind» وحقل «pick»، وأن يُسجّل ما إذا كان مصنّفًا على أنه «on».
- **يجب أن** يشير كل سجل «scenario departure» إلى سجل «scenario» واحد فقط.
- في كل سجل «scenario departure»، **يجب أن** تُحدّد قيمة حقل «thing».
- في كل سجل «node layout»، **يجب أن** تُحدّد قيمة حقل «layout»، وحقل «node key»، وحقل «x»، وحقل «y».
- في كل سجل «layout slot»، **يجب أن** تُحدّد قيمة حقل «sort order»، وحقل «x»، وحقل «y».
- في كل سجل «page text»، **يجب أن** تُحدّد قيمة حقل «text».
- في كل سجل «engine»، **يجب أن** تُحدّد قيمة حقل «label»، وحقل «substrate»، وحقل «description»، وحقل «sort order»، وأن يُسجّل ما إذا كان مصنّفًا على أنه «default».
- في كل سجل «rulebook tool»، **يجب أن** تُحدّد قيمة حقل «label»، وحقل «adds»، وحقل «sort order»، وحقل «form».
- في كل سجل «stop»، **يجب أن** تُحدّد قيمة حقل «number»، وحقل «label»، وحقل «chip label»، وحقل «shows»، وحقل «adds»، وحقل «editor path»، وحقل «form».
- في كل سجل «app user»، **يجب أن** تُحدّد قيمة حقل «email address»، وأن يُسجّل ما إذا كان مصنّفًا على أنه «active».
- في كل سجل «ERB customization»، **يجب أن** تُحدّد قيمة حقل «name».
- **يجب أن** يشير كل سجل «town» إلى سجل «app user» واحد فقط.
- في كل سجل «town»، **يجب أن** تُحدّد قيمة حقل «label» وحقل «created at».

## 4 القواعد التعريفية

_جميع العبارات تعبّر عن حقيقة في مجال العمل؛ فهي ليست إجراءات ولا أوامر.
يُتجنّب التعبير «إذا وفقط إذا» ويُستعمل «فقط إذا»، حتى لا تُحسب الضرورة في اتجاه واحد تكافؤًا.
وتدل شارة **⚠︎ آلي** على قاعدة صياغتها الحتمية أمينة لكنها متكلّفة —
فهي إشارة إلى إعادة صياغة اختيارية لاحقة، لا إلى عيب._

| المعرّف | القاعدة التصريحية |
|----|------------------|
| **DR-1 Name** | حقل «name» في سجل «graph» يطابق حقل «label» في السجل نفسه. |
| **DR-2 Count of Stated Facts** | حقل «count of stated facts» في سجل «graph» هو مجموع قيم حقل «in effect unit» عبر سجلات «statements» المرتبطة بسجل «graph». |
| **DR-3 Count of Conclusions** | حقل «count of conclusions» في سجل «graph» هو مجموع قيم حقل «conclusion unit» عبر سجلات «statements» المرتبطة بسجل «graph». |
| **DR-4 Count of Violations** | حقل «count of violations» في سجل «graph» هو مجموع قيم حقل «violation unit» عبر سجلات «disjoint checks» المرتبطة بسجل «graph». |
| **DR-5 Is Consistent** | يُصنّف سجل «graph» على أنه «consistent» إذا تحقق أنّ حقل «count of violations» يساوي 0. |
| **DR-6 Count of Pending Conclusions** | حقل «count of pending conclusions» في سجل «graph» هو مجموع قيم حقل «pending unit» عبر سجلات «statements» المرتبطة بسجل «graph». |
| **DR-7 Is Complete** | يُصنّف سجل «graph» على أنه «complete» إذا تحقق أنّ حقل «count of pending conclusions» يساوي 0. |
| **DR-8 Conclusions Message** | حقل «conclusions message» في سجل «graph» يتحدد وفق ترتيب الأولوية الآتي:<br>1. حقل «no conclusions text»، إذا تحقق أنّ حقل «count of conclusions» يساوي 0؛<br>2. نص فارغ، في سائر الحالات. |
| **DR-9 Count of Facts to Add** | حقل «count of facts to add» في سجل «graph» هو مجموع قيم حقل «listed off unit» عبر سجلات «statements» المرتبطة بسجل «graph». |
| **DR-10 Has Facts to Add** | يُعدّ سجل «graph» حائزًا على «facts to add» إذا تحقق أنّ حقل «count of facts to add» أكبر من 0. |
| **DR-11 Next Fact Sort Order** | حقل «next fact sort order» في سجل «graph» هو أصغر قيم حقل «sort order» عبر سجلات «statements» المرتبطة بسجل «graph» التي تحمل علامة «listed off unit». |
| **DR-12 Max Activation Seq** | حقل «max activation seq» في سجل «graph» هو أكبر قيم حقل «activation seq» عبر سجلات «statements» المرتبطة بسجل «graph». |
| **DR-13 Next Activation Seq** | حقل «next activation seq» في سجل «graph» يُحسب على النحو الآتي: حقل «max activation seq» زائد 1. |
| **DR-14 Max Listed Sort Order** | حقل «max listed sort order» في سجل «graph» هو أكبر قيم حقل «sort order» عبر سجلات «statements» المرتبطة بسجل «graph» التي تحمل علامة «listed unit». |
| **DR-15 Next Listed Sort Order** | حقل «next listed sort order» في سجل «graph» يُحسب على النحو الآتي: حقل «max listed sort order» زائد 1. |
| **DR-16 Max Sort Order** | حقل «max sort order» في سجل «graph» هو أكبر قيم حقل «sort order» عبر سجلات «statements» المرتبطة بسجل «graph». |
| **DR-17 Next Candidate Sort Order** | حقل «next candidate sort order» في سجل «graph» يُحسب على النحو الآتي: حقل «max sort order» زائد 1. |
| **DR-18 Name** | حقل «name» في سجل «rule» يطابق حقل «label» في السجل نفسه. |
| **DR-19 Name** | حقل «name» في سجل «firing kind» يطابق حقل «wording» في السجل نفسه. |
| **DR-20 Rule Enabled** | حقل «rule enabled» في سجل «firing kind» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «rule» مصنّفًا على أنه «enabled». |
| **DR-21 Portrait Name** | حقل «portrait name» في سجل «thing» يأخذ قيمة حقل «display name» من السجل المرتبط به عبر حقل «portrait». |
| **DR-22 Portrait Page** | حقل «portrait page» في سجل «thing» مأخوذ من السجل المرتبط به عبر حقل «portrait». |
| **DR-23 Portrait Image** | حقل «portrait image» في سجل «thing» مأخوذ من السجل المرتبط به عبر حقل «portrait». |
| **DR-24 Name** | حقل «name» في سجل «thing» يطابق حقل «label» في السجل نفسه. |
| **DR-25 Node Key** | حقل «node key» في سجل «thing» يطابق حقل «thing ID» في السجل نفسه. |
| **DR-26 Count of Children** | حقل «count of children» في سجل «thing» هو مجموع قيم حقل «parent unit» عبر سجلات «statements» المرتبطة بسجل «thing». |
| **DR-27 Count of Grandchildren** | حقل «count of grandchildren» في سجل «thing» هو مجموع قيم حقل «grandparent unit» عبر سجلات «statements» المرتبطة بسجل «thing». |
| **DR-28 Count of Descendants** | حقل «count of descendants» في سجل «thing» هو مجموع قيم حقل «ancestor unit» عبر سجلات «statements» المرتبطة بسجل «thing». |
| **DR-29 Count As Place** | حقل «count as place» في سجل «thing» هو مجموع قيم حقل «place unit» عبر سجلات «statements» المرتبطة بسجل «thing». |
| **DR-30 Count As Subject** | حقل «count as subject» في سجل «thing» هو مجموع قيم حقل «holds unit» عبر سجلات «statements» المرتبطة بسجل «thing». |
| **DR-31 Count As Object** | حقل «count as object» في سجل «thing» هو مجموع قيم حقل «holds unit» عبر سجلات «statements» المرتبطة بسجل «thing». |
| **DR-32 Is in Graph** | يُصنّف سجل «thing» على أنه «in graph» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: حقل «count as subject» أكبر من 0 أو حقل «count as object» أكبر من 0. |
| **DR-33 Node Kind** | حقل «node kind» في سجل «thing» يتحدد وفق ترتيب الأولوية الآتي:<br>1. نص فارغ، إذا تحقق أنّ حقل «kind» فارغ؛<br>2. «class»، إذا تحقق أنّ حقل «kind» يساوي «class»؛<br>3. «place»، إذا تحقق أنّ حقل «count as place» أكبر من 0؛<br>4. «person»، في سائر الحالات. |
| **DR-34 Name** | حقل «name» في سجل «portrait» يطابق حقل «display name» في السجل نفسه. |
| **DR-35 Name** | حقل «name» في سجل «portrait aliase» يطابق حقل «portrait alias ID» في السجل نفسه. |
| **DR-36 Name** | حقل «name» في سجل «property» يطابق حقل «label» في السجل نفسه. |
| **DR-37 Name** | حقل «name» في سجل «property axiom» يطابق حقل «property axiom ID» في السجل نفسه. |
| **DR-38 Subject Label** | حقل «subject label» في سجل «statement» مأخوذ من السجل المرتبط به عبر حقل «subject». |
| **DR-39 Property Label** | حقل «property label» في سجل «statement» مأخوذ من السجل المرتبط به عبر حقل «property». |
| **DR-40 Object Label** | حقل «object label» في سجل «statement» مأخوذ من السجل المرتبط به عبر حقل «object thing». |
| **DR-41 Property Datatype** | حقل «property datatype» في سجل «statement» مأخوذ من السجل المرتبط به عبر حقل «property». |
| **DR-42 Property Has One Current Value** | حقل «property has one current value» في سجل «statement» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «property» حائزًا على «one current value». |
| **DR-43 Property is Out of Ontology** | حقل «property is out of ontology» في سجل «statement» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «property» مصنّفًا على أنه «out of ontology». |
| **DR-44 Property Domain Class** | حقل «property domain class» في سجل «statement» مأخوذ من السجل المرتبط به عبر حقل «property». |
| **DR-45 Property Range Class** | حقل «property range class» في سجل «statement» مأخوذ من السجل المرتبط به عبر حقل «property». |
| **DR-46 Literal Quote** | حقل «literal quote» في سجل «statement» مأخوذ من السجل المرتبط به عبر حقل «graph». |
| **DR-47 Literal Type Marker** | حقل «literal type marker» في سجل «statement» مأخوذ من السجل المرتبط به عبر حقل «graph». |
| **DR-48 Built in Source Text** | حقل «built in source text» في سجل «statement» مأخوذ من السجل المرتبط به عبر حقل «graph». |
| **DR-49 User Source Text** | حقل «user source text» في سجل «statement» مأخوذ من السجل المرتبط به عبر حقل «graph». |
| **DR-50 Next Fact Sort Order** | حقل «next fact sort order» في سجل «statement» مأخوذ من السجل المرتبط به عبر حقل «graph». |
| **DR-51 Is Literal** | يُصنّف سجل «statement» على أنه «literal» إذا تحقق أنّ حقل «object thing» فارغ. |
| **DR-52 Object Text** | حقل «object text» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. حقل «object value»، إذا تحقق أنّ حقل «object thing» فارغ؛<br>2. حقل «object label»، في سائر الحالات. |
| **DR-53 Name** | حقل «name» في سجل «statement» يُحسب على النحو الآتي: حقل «subject label»، ثم مسافة، ثم حقل «property label»، ثم مسافة، ثم حقل «object text». |
| **DR-54 Words** | حقل «words» في سجل «statement» يُحسب على النحو الآتي: حقل «subject label»، ثم مسافة، ثم حقل «property label»، ثم مسافة، ثم حقل «literal quote»، ثم حقل «object value»، ثم حقل «literal quote»، ثم حقل «literal type marker»، ثم حقل «property datatype» إذا تحقق أنّ حقل «object thing» فارغ، وفي سائر الحالات حقل «object label». ⚠︎ آلي <!-- rulespeak:reword --> |
| **DR-55 Source** | حقل «source» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. حقل «built in source text»، إذا تحقق أنّ علامة «built in» مفعّلة؛<br>2. حقل «user source text»، في سائر الحالات. |
| **DR-56 Subject Property Key** | حقل «subject property key» في سجل «statement» يُحسب على النحو الآتي: حقل «subject»، ثم «|»، ثم حقل «property». |
| **DR-57 Latest Sibling Activation Seq** | حقل «latest sibling activation seq» في سجل «statement» هو أكبر قيم حقل «activation seq» عبر سجلات «statements» المرتبطة بسجل «statement». |
| **DR-58 Is in Effect When Stated** | يُصنّف سجل «statement» على أنه «in effect when stated» إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «activation seq» أكبر من 0؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «property has one current value» غير مفعّلة أو حقل «activation seq» يساوي حقل «latest sibling activation seq». |
| **DR-59 Is in Effect** | يُصنّف سجل «statement» على أنه «in effect» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة؛ وعلامة «property is out of ontology» غير مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: علامة «property has one current value» غير مفعّلة أو حقل «activation seq» يساوي حقل «latest sibling activation seq». |
| **DR-60 Listed Unit** | حقل «listed unit» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «listed» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-61 In Effect Unit** | حقل «in effect unit» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «in effect» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-62 Listed Off Unit** | حقل «listed off unit» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «listed» مفعّلة وعلامة «in effect» غير مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-63 Is Next to Add** | يُصنّف سجل «statement» على أنه «next to add» إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «listed off unit» يساوي 1 وحقل «sort order» يساوي حقل «next fact sort order». |
| **DR-64 Count of Firings in Round1** | حقل «count of firings in round1» في سجل «statement» هو مجموع قيم حقل «fired in round1 unit» عبر سجلات «firings» المرتبطة بسجل «statement». |
| **DR-65 Holds After Round1** | يُعدّ سجل «statement» محققًا لشرط «holds after round1» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «in effect» مفعّلة أو حقل «count of firings in round1» أكبر من 0. |
| **DR-66 Count of Firings in Round2** | حقل «count of firings in round2» في سجل «statement» هو مجموع قيم حقل «fired in round2 unit» عبر سجلات «firings» المرتبطة بسجل «statement». |
| **DR-67 Holds After Round2** | يُعدّ سجل «statement» محققًا لشرط «holds after round2» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «in effect» مفعّلة أو حقل «count of firings in round2» أكبر من 0. |
| **DR-68 Count of Firings in Round3** | حقل «count of firings in round3» في سجل «statement» هو مجموع قيم حقل «fired in round3 unit» عبر سجلات «firings» المرتبطة بسجل «statement». |
| **DR-69 Holds** | يُعدّ سجل «statement» محققًا لشرط «holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «in effect» مفعّلة أو حقل «count of firings in round3» أكبر من 0. |
| **DR-70 Is Conclusion** | يُصنّف سجل «statement» على أنه «conclusion» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وعلامة «in effect» غير مفعّلة. |
| **DR-71 Holds Unit** | حقل «holds unit» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «holds» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-72 Conclusion Unit** | حقل «conclusion unit» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «conclusion» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-73 Concluded Round** | حقل «concluded round» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 0، إذا تحقق أنّ علامة «in effect» مفعّلة؛<br>2. 1، إذا تحقق أنّ علامة «holds after round1» مفعّلة؛<br>3. 2، إذا تحقق أنّ علامة «holds after round2» مفعّلة؛<br>4. 3، إذا تحقق أنّ علامة «holds» مفعّلة؛<br>5. 0، في سائر الحالات. |
| **DR-74 Ancestor Unit** | حقل «ancestor unit» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وحقل «property» يساوي «isAncestorOf»؛<br>2. 0، في سائر الحالات. |
| **DR-75 Parent Unit** | حقل «parent unit» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وحقل «property» يساوي «isParentOf»؛<br>2. 0، في سائر الحالات. |
| **DR-76 Grandparent Unit** | حقل «grandparent unit» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وحقل «property» يساوي «isGrandparentOf»؛<br>2. 0، في سائر الحالات. |
| **DR-77 Place Unit** | حقل «place unit» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وحقل «property» يساوي «attends»؛<br>2. 0، في سائر الحالات. |
| **DR-78 First Round One Order Key** | حقل «first round one order key» في سجل «statement» هو أصغر قيم حقل «round one order key» عبر سجلات «firings» المرتبطة بسجل «statement» التي تحمل علامة «round one single fired unit». |
| **DR-79 Snap Position** | حقل «snap position» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. حقل «sort order»، إذا تحقق أنّ علامة «in effect» مفعّلة؛<br>2. 100000 زائد حقل «first round one order key»، إذا تحقق أنّ حقل «first round one order key» أكبر من 0؛<br>3. حقل «concluded round» مضروبًا في 1000000 زائد حقل «sort order»، إذا تحقق أنّ علامة «holds» مفعّلة؛<br>4. 0، في سائر الحالات. |
| **DR-80 First Fired Order Key** | حقل «first fired order key» في سجل «statement» هو أصغر قيم حقل «order key» عبر سجلات «firings» المرتبطة بسجل «statement» التي تحمل علامة «fired unit». |
| **DR-81 Subject Node Key** | حقل «subject node key» في سجل «statement» يطابق حقل «subject» في السجل نفسه. |
| **DR-82 Object Node Key** | حقل «object node key» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. «literal|»، ثم حقل «object value»، ثم «|»، ثم حقل «property datatype»، إذا تحقق أنّ حقل «object thing» فارغ؛<br>2. حقل «object thing»، في سائر الحالات. |
| **DR-83 Object Thing Node Kind** | حقل «object thing node kind» في سجل «statement» مأخوذ من السجل المرتبط به عبر حقل «object thing». |
| **DR-84 Object Node Kind** | حقل «object node kind» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. «value»، إذا تحقق أنّ حقل «object thing» فارغ؛<br>2. حقل «object thing node kind»، في سائر الحالات. |
| **DR-85 Object Value Node Label** | حقل «object value node label» في سجل «statement» مأخوذ من السجل المرتبط به عبر حقل «property». |
| **DR-86 Count of Violations As First** | حقل «count of violations as first» في سجل «statement» هو مجموع قيم حقل «violation unit» عبر سجلات «disjoint checks» المرتبطة بسجل «statement». |
| **DR-87 Count of Violations As Second** | حقل «count of violations as second» في سجل «statement» هو مجموع قيم حقل «violation unit» عبر سجلات «disjoint checks» المرتبطة بسجل «statement». |
| **DR-88 Is in Contradiction** | يُصنّف سجل «statement» على أنه «in contradiction» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: حقل «count of violations as first» أكبر من 0 أو حقل «count of violations as second» أكبر من 0. |
| **DR-89 Count of Pending Firings** | حقل «count of pending firings» في سجل «statement» هو مجموع قيم حقل «pending unit» عبر سجلات «firings» المرتبطة بسجل «statement». |
| **DR-90 Pending Unit** | حقل «pending unit» في سجل «statement» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ حقل «count of pending firings» أكبر من 0؛<br>2. 0، في سائر الحالات. |
| **DR-91 Rule Enabled** | حقل «rule enabled» في سجل «firing» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «rule» مصنّفًا على أنه «enabled». |
| **DR-92 Kind Wording** | حقل «kind wording» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «kind». |
| **DR-93 Kind Sort Order** | حقل «kind sort order» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «kind». |
| **DR-94 Target Subject Label** | حقل «target subject label» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «target». |
| **DR-95 Target Property Label** | حقل «target property label» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «target». |
| **DR-96 Target Object Text** | حقل «target object text» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «target». |
| **DR-97 Target is Conclusion** | حقل «target is conclusion» في سجل «firing» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «target» مصنّفًا على أنه «conclusion». |
| **DR-98 Target Subject Node Key** | حقل «target subject node key» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «target». |
| **DR-99 Target Object Node Key** | حقل «target object node key» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «target». |
| **DR-100 Target First Fired Order Key** | حقل «target first fired order key» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «target». |
| **DR-101 First Words** | حقل «first words» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «first». |
| **DR-102 Second Words** | حقل «second words» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «second». |
| **DR-103 First is in Effect** | حقل «first is in effect» في سجل «firing» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «first» مصنّفًا على أنه «in effect». |
| **DR-104 First Property** | حقل «first property» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «first». |
| **DR-105 First Property Domain Class** | حقل «first property domain class» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «first». |
| **DR-106 First Property Range Class** | حقل «first property range class» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «first». |
| **DR-107 First Sort Order** | حقل «first sort order» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «first». |
| **DR-108 Second is in Effect** | حقل «second is in effect» في سجل «firing» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «second» مصنّفًا على أنه «in effect». |
| **DR-109 First Holds After Round1** | حقل «first holds after round1» في سجل «firing» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «first» موسومًا بعلامة «holds after round1». |
| **DR-110 Second Holds After Round1** | حقل «second holds after round1» في سجل «firing» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «second» موسومًا بعلامة «holds after round1». |
| **DR-111 First Holds After Round2** | حقل «first holds after round2» في سجل «firing» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «first» موسومًا بعلامة «holds after round2». |
| **DR-112 Second Holds After Round2** | حقل «second holds after round2» في سجل «firing» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «second» موسومًا بعلامة «holds after round2». |
| **DR-113 First Holds** | حقل «first holds» في سجل «firing» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «first» موسومًا بعلامة «holds». |
| **DR-114 Second Holds** | حقل «second holds» في سجل «firing» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «second» موسومًا بعلامة «holds». |
| **DR-115 Target Holds** | حقل «target holds» في سجل «firing» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «target» موسومًا بعلامة «holds». |
| **DR-116 Target Property** | حقل «target property» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «target». |
| **DR-117 Target Property is Out of Ontology** | حقل «target property is out of ontology» في سجل «firing» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «target» مصنّفًا على أنه «out of ontology». |
| **DR-118 Applies** | يُعدّ سجل «firing» محققًا لشرط «applies» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «rule enabled» مفعّلة وعلامة «target property is out of ontology» غير مفعّلة. |
| **DR-119 First Snap Position** | حقل «first snap position» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «first». |
| **DR-120 Second Snap Position** | حقل «second snap position» في سجل «firing» مأخوذ من السجل المرتبط به عبر حقل «second». |
| **DR-121 Fired in Round1 Unit** | حقل «fired in round1 unit» في سجل «firing» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «applies» مفعّلة؛ وعلامة «first is in effect» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «second» فارغ أو علامة «second is in effect» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-122 Fired in Round2 Unit** | حقل «fired in round2 unit» في سجل «firing» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «applies» مفعّلة؛ وعلامة «first holds after round1» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «second» فارغ أو علامة «second holds after round1» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-123 Fired in Round3 Unit** | حقل «fired in round3 unit» في سجل «firing» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «applies» مفعّلة؛ وعلامة «first holds after round2» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «second» فارغ أو علامة «second holds after round2» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-124 Round One Single Fired Unit** | حقل «round one single fired unit» في سجل «firing» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «fired in round1 unit» يساوي 1 وحقل «second» فارغ؛<br>2. 0، في سائر الحالات. |
| **DR-125 Round One Order Key** | حقل «round one order key» في سجل «firing» يُحسب على النحو الآتي: حقل «first sort order» مضروبًا في 10 زائد حقل «kind sort order». |
| **DR-126 Pending Unit** | حقل «pending unit» في سجل «firing» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «applies» مفعّلة؛ وعلامة «first holds» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «second» فارغ أو علامة «second holds» مفعّلة؛ وعلامة «target holds» غير مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-127 Fired Unit** | حقل «fired unit» في سجل «firing» يطابق حقل «fired in round3 unit» في السجل نفسه. |
| **DR-128 Round** | حقل «round» في سجل «firing» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ حقل «fired in round1 unit» يساوي 1؛<br>2. 2، إذا تحقق أنّ حقل «fired in round2 unit» يساوي 1؛<br>3. 3، إذا تحقق أنّ حقل «fired in round3 unit» يساوي 1؛<br>4. 0، في سائر الحالات. |
| **DR-129 Order Key** | حقل «order key» في سجل «firing» يُحسب على النحو الآتي: حقل «round» مضروبًا في 1000000000000000 زائد حقل «first snap position» مضروبًا في 100000000 زائد حقل «kind sort order» مضروبًا في 10000000 زائد 0 إذا تحقق أنّ حقل «second» فارغ، وفي سائر الحالات حقل «second snap position». |
| **DR-130 Is Chosen** | يُصنّف سجل «firing» على أنه «chosen» إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «fired unit» يساوي 1، وعلامة «target is conclusion» مفعّلة، وحقل «order key» يساوي حقل «target first fired order key». |
| **DR-131 Card Text** | حقل «card text» في سجل «firing» يتحدد وفق ترتيب الأولوية الآتي:<br>1. «Worked out by the »، ثم حقل «kind wording»، ثم « from “»، ثم حقل «first words»، ثم «”»، ثم « and “»، ثم حقل «second words»، ثم «”» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: حقل «kind» يساوي «chain» أو حقل «kind» يساوي «transitive»، وفي سائر الحالات « and “»، ثم حقل «first property»، ثم « has domain »، ثم حقل «first property domain class»، ثم «”» إذا تحقق أنّ حقل «kind» يساوي «domain»، وفي سائر الحالات « and “»، ثم حقل «first property»، ثم « has range »، ثم حقل «first property range class»، ثم «”» إذا تحقق أنّ حقل «kind» يساوي «range»، وفي سائر الحالات « and “»، ثم حقل «first property»، ثم « is a subproperty of »، ثم حقل «target property»، ثم «”»، ثم نقطة، إذا تحقق أنّ علامة «chosen» مفعّلة؛<br>2. نص فارغ، في سائر الحالات. ⚠︎ آلي <!-- rulespeak:reword --> |
| **DR-132 Name** | حقل «name» في سجل «firing» يطابق حقل «firing ID» في السجل نفسه. |
| **DR-133 Rule Enabled** | حقل «rule enabled» في سجل «disjoint check» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «rule» مصنّفًا على أنه «enabled». |
| **DR-134 First Holds** | حقل «first holds» في سجل «disjoint check» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «first» موسومًا بعلامة «holds». |
| **DR-135 Second Holds** | حقل «second holds» في سجل «disjoint check» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «second» موسومًا بعلامة «holds». |
| **DR-136 Subject Label** | حقل «subject label» في سجل «disjoint check» مأخوذ من السجل المرتبط به عبر حقل «first». |
| **DR-137 Object Label** | حقل «object label» في سجل «disjoint check» مأخوذ من السجل المرتبط به عبر حقل «first». |
| **DR-138 Violation Unit** | حقل «violation unit» في سجل «disjoint check» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «rule enabled» مفعّلة، وعلامة «first holds» مفعّلة، وعلامة «second holds» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-139 Alarm Text** | حقل «alarm text» في سجل «disjoint check» يتحدد وفق ترتيب الأولوية الآتي:<br>1. «Contradiction found. »، ثم حقل «subject label»، ثم « is recorded as both parent and spouse of »، ثم حقل «object label»، ثم «. Check those facts and the selected disjoint rule.»، إذا تحقق أنّ حقل «violation unit» يساوي 1؛<br>2. نص فارغ، في سائر الحالات. |
| **DR-140 Name** | حقل «name» في سجل «disjoint check» يطابق حقل «disjoint check ID» في السجل نفسه. |
| **DR-141 Name** | حقل «name» في سجل «vocabulary» يطابق حقل «label» في السجل نفسه. |
| **DR-142 Namespace** | حقل «namespace» في سجل «vocabulary link» مأخوذ من السجل المرتبط به عبر حقل «vocabulary». |
| **DR-143 Thing Label** | حقل «thing label» في سجل «vocabulary link» مأخوذ من السجل المرتبط به عبر حقل «thing». |
| **DR-144 Property Label** | حقل «property label» في سجل «vocabulary link» مأخوذ من السجل المرتبط به عبر حقل «property». |
| **DR-145 Curie** | حقل «curie» في سجل «vocabulary link» يُحسب على النحو الآتي: حقل «vocabulary»، ثم «:»، ثم حقل «local name». |
| **DR-146 Term Label** | حقل «term label» في سجل «vocabulary link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. حقل «property label»، إذا تحقق أنّ حقل «thing» فارغ؛<br>2. حقل «thing label»، في سائر الحالات. |
| **DR-147 Name** | حقل «name» في سجل «vocabulary link» يُحسب على النحو الآتي: حقل «term label»، ثم مسافة، ثم حقل «relation»، ثم مسافة، ثم حقل «curie». |
| **DR-148 Name** | حقل «name» في سجل «scenario» يطابق حقل «label» في السجل نفسه. |
| **DR-149 Graph Has Facts to Add** | حقل «graph has facts to add» في سجل «scenario» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «graph» حائزًا على «facts to add». |
| **DR-150 Is Available** | يُصنّف سجل «scenario» على أنه «available» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: حقل «fact baseline» لا يساوي «next» أو علامة «graph has facts to add» مفعّلة. |
| **DR-151 Name** | حقل «name» في سجل «scenario fact change» يطابق حقل «scenario fact change ID» في السجل نفسه. |
| **DR-152 Name** | حقل «name» في سجل «scenario rule setting» يطابق حقل «scenario rule setting ID» في السجل نفسه. |
| **DR-153 Name** | حقل «name» في سجل «scenario pick» يطابق حقل «scenario pick ID» في السجل نفسه. |
| **DR-154 Name** | حقل «name» في سجل «scenario departure» يطابق حقل «scenario departure ID» في السجل نفسه. |
| **DR-155 Name** | حقل «name» في سجل «node layout» يطابق حقل «node layout ID» في السجل نفسه. |
| **DR-156 Name** | حقل «name» في سجل «layout slot» يطابق حقل «layout slot ID» في السجل نفسه. |
| **DR-157 Name** | حقل «name» في سجل «page text» يطابق حقل «page text ID» في السجل نفسه. |
| **DR-158 Name** | حقل «name» في سجل «engine» يطابق حقل «label» في السجل نفسه. |
| **DR-159 Name** | حقل «name» في سجل «rulebook tool» يطابق حقل «label» في السجل نفسه. |
| **DR-160 Name** | حقل «name» في سجل «stop» يطابق حقل «label» في السجل نفسه. |
| **DR-161 Name** | حقل «name» في سجل «rulebook version» يُحسب على النحو الآتي: «v»، ثم حقل «number». |
| **DR-162 Name** | حقل «name» في سجل «rulebook edit» يُحسب على النحو الآتي: حقل «table name»، ثم مسافة، ثم حقل «row key». |
| **DR-163 Name** | حقل «name» في سجل «app user» يطابق حقل «display name» في السجل نفسه. |
| **DR-164 Name** | حقل «name» في سجل «app role» يطابق حقل «title» في السجل نفسه. |
| **DR-165 Name** | حقل «name» في سجل «town» يطابق حقل «label» في السجل نفسه. |

## 5 التتبّع إلى المخطط

_عمود التعبير هو تعريف القاعدة بترميز التوثيق —
المنطق نفسه الذي يخزّنه دفتر القواعد، مكتوبًا لقارئ من أهل العمل._

| عنصر المخطط | النوع | التعبير |
|----------------|------|------------|
| **Graphs.Name** | صيغة | `Label` |
| **Graphs.CountOfStatedFacts** | تجميع | `Sum(Statements.InEffectUnit via Graph)` |
| **Graphs.CountOfConclusions** | تجميع | `Sum(Statements.ConclusionUnit via Graph)` |
| **Graphs.CountOfViolations** | تجميع | `Sum(DisjointChecks.ViolationUnit via Graph)` |
| **Graphs.IsConsistent** | صيغة | `CountOfViolations = 0` |
| **Graphs.CountOfPendingConclusions** | تجميع | `Sum(Statements.PendingUnit via Graph)` |
| **Graphs.IsComplete** | صيغة | `CountOfPendingConclusions = 0` |
| **Graphs.ConclusionsMessage** | صيغة | `If(CountOfConclusions = 0, NoConclusionsText, "")` |
| **Graphs.CountOfFactsToAdd** | تجميع | `Sum(Statements.ListedOffUnit via Graph)` |
| **Graphs.HasFactsToAdd** | صيغة | `CountOfFactsToAdd > 0` |
| **Graphs.NextFactSortOrder** | تجميع | `Min(Statements.SortOrder via Graph)` |
| **Graphs.MaxActivationSeq** | تجميع | `Max(Statements.ActivationSeq via Graph)` |
| **Graphs.NextActivationSeq** | صيغة | `MaxActivationSeq + 1` |
| **Graphs.MaxListedSortOrder** | تجميع | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextListedSortOrder** | صيغة | `MaxListedSortOrder + 1` |
| **Graphs.MaxSortOrder** | تجميع | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextCandidateSortOrder** | صيغة | `MaxSortOrder + 1` |
| **Rules.Name** | صيغة | `Label` |
| **FiringKinds.Name** | صيغة | `Wording` |
| **FiringKinds.RuleEnabled** | بحث | `Lookup(Rules.IsEnabled via Rule)` |
| **Things.PortraitName** | بحث | `Lookup(Portraits.DisplayName via Portrait)` |
| **Things.PortraitPage** | بحث | `Lookup(Portraits.Page via Portrait)` |
| **Things.PortraitImage** | بحث | `Lookup(Portraits.Image via Portrait)` |
| **Things.Name** | صيغة | `Label` |
| **Things.NodeKey** | صيغة | `ThingId` |
| **Things.CountOfChildren** | تجميع | `Sum(Statements.ParentUnit via Subject)` |
| **Things.CountOfGrandchildren** | تجميع | `Sum(Statements.GrandparentUnit via Subject)` |
| **Things.CountOfDescendants** | تجميع | `Sum(Statements.AncestorUnit via Subject)` |
| **Things.CountAsPlace** | تجميع | `Sum(Statements.PlaceUnit via ObjectThing)` |
| **Things.CountAsSubject** | تجميع | `Sum(Statements.HoldsUnit via Subject)` |
| **Things.CountAsObject** | تجميع | `Sum(Statements.HoldsUnit via ObjectThing)` |
| **Things.IsInGraph** | صيغة | `Or(CountAsSubject > 0, CountAsObject > 0)` |
| **Things.NodeKind** | صيغة | `If(Kind = "", "", If(Kind = "class", "class", If(CountAsPlace > 0, "place", "person")))` |
| **Portraits.Name** | صيغة | `DisplayName` |
| **PortraitAliases.Name** | صيغة | `PortraitAliasId` |
| **Properties.Name** | صيغة | `Label` |
| **PropertyAxioms.Name** | صيغة | `PropertyAxiomId` |
| **Statements.SubjectLabel** | بحث | `Lookup(Things.Label via Subject)` |
| **Statements.PropertyLabel** | بحث | `Lookup(Properties.Label via Property)` |
| **Statements.ObjectLabel** | بحث | `Lookup(Things.Label via ObjectThing)` |
| **Statements.PropertyDatatype** | بحث | `Lookup(Properties.Datatype via Property)` |
| **Statements.PropertyHasOneCurrentValue** | بحث | `Lookup(Properties.HasOneCurrentValue via Property)` |
| **Statements.PropertyIsOutOfOntology** | بحث | `Lookup(Properties.IsOutOfOntology via Property)` |
| **Statements.PropertyDomainClass** | بحث | `Lookup(Properties.DomainClass via Property)` |
| **Statements.PropertyRangeClass** | بحث | `Lookup(Properties.RangeClass via Property)` |
| **Statements.LiteralQuote** | بحث | `Lookup(Graphs.LiteralQuote via Graph)` |
| **Statements.LiteralTypeMarker** | بحث | `Lookup(Graphs.LiteralTypeMarker via Graph)` |
| **Statements.BuiltInSourceText** | بحث | `Lookup(Graphs.BuiltInSourceText via Graph)` |
| **Statements.UserSourceText** | بحث | `Lookup(Graphs.UserSourceText via Graph)` |
| **Statements.NextFactSortOrder** | بحث | `Lookup(Graphs.NextFactSortOrder via Graph)` |
| **Statements.IsLiteral** | صيغة | `ObjectThing = ""` |
| **Statements.ObjectText** | صيغة | `If(ObjectThing = "", ObjectValue, ObjectLabel)` |
| **Statements.Name** | صيغة | `Concat(SubjectLabel, " ", PropertyLabel, " ", ObjectText)` |
| **Statements.Words** | صيغة | `Concat(SubjectLabel, " ", PropertyLabel, " ", If(ObjectThing = "", Concat(LiteralQuote, ObjectValue, LiteralQuote, LiteralTypeMarker, PropertyDatatype), ObjectLabel))` |
| **Statements.Source** | صيغة | `If(IsBuiltIn, BuiltInSourceText, UserSourceText)` |
| **Statements.SubjectPropertyKey** | صيغة | `Concat(Subject, "\|", Property)` |
| **Statements.LatestSiblingActivationSeq** | تجميع | `Max(Statements.ActivationSeq via SubjectPropertyKey)` |
| **Statements.IsInEffectWhenStated** | صيغة | `And(ActivationSeq > 0, Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.IsInEffect** | صيغة | `And(IsStated, Not(PropertyIsOutOfOntology), Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.ListedUnit** | صيغة | `If(IsListed, 1, 0)` |
| **Statements.InEffectUnit** | صيغة | `If(IsInEffect, 1, 0)` |
| **Statements.ListedOffUnit** | صيغة | `If(And(IsListed, Not(IsInEffect)), 1, 0)` |
| **Statements.IsNextToAdd** | صيغة | `And(ListedOffUnit = 1, SortOrder = NextFactSortOrder)` |
| **Statements.CountOfFiringsInRound1** | تجميع | `Sum(Firings.FiredInRound1Unit via Target)` |
| **Statements.HoldsAfterRound1** | صيغة | `If(Or(IsInEffect, CountOfFiringsInRound1 > 0), True())` |
| **Statements.CountOfFiringsInRound2** | تجميع | `Sum(Firings.FiredInRound2Unit via Target)` |
| **Statements.HoldsAfterRound2** | صيغة | `If(Or(IsInEffect, CountOfFiringsInRound2 > 0), True())` |
| **Statements.CountOfFiringsInRound3** | تجميع | `Sum(Firings.FiredInRound3Unit via Target)` |
| **Statements.Holds** | صيغة | `If(Or(IsInEffect, CountOfFiringsInRound3 > 0), True())` |
| **Statements.IsConclusion** | صيغة | `If(And(Holds, Not(IsInEffect)), True())` |
| **Statements.HoldsUnit** | صيغة | `If(Holds, 1, 0)` |
| **Statements.ConclusionUnit** | صيغة | `If(IsConclusion, 1, 0)` |
| **Statements.ConcludedRound** | صيغة | `If(IsInEffect, 0, If(HoldsAfterRound1, 1, If(HoldsAfterRound2, 2, If(Holds, 3, 0))))` |
| **Statements.AncestorUnit** | صيغة | `If(And(Holds, Property = "isAncestorOf"), 1, 0)` |
| **Statements.ParentUnit** | صيغة | `If(And(Holds, Property = "isParentOf"), 1, 0)` |
| **Statements.GrandparentUnit** | صيغة | `If(And(Holds, Property = "isGrandparentOf"), 1, 0)` |
| **Statements.PlaceUnit** | صيغة | `If(And(Holds, Property = "attends"), 1, 0)` |
| **Statements.FirstRoundOneOrderKey** | تجميع | `Min(Firings.RoundOneOrderKey via Target)` |
| **Statements.SnapPosition** | صيغة | `If(IsInEffect, SortOrder, If(FirstRoundOneOrderKey > 0, 100000 + FirstRoundOneOrderKey, If(Holds, ConcludedRound * 1000000 + SortOrder, 0)))` |
| **Statements.FirstFiredOrderKey** | تجميع | `Min(Firings.OrderKey via Target)` |
| **Statements.SubjectNodeKey** | صيغة | `Subject` |
| **Statements.ObjectNodeKey** | صيغة | `If(ObjectThing = "", Concat("literal\|", ObjectValue, "\|", PropertyDatatype), ObjectThing)` |
| **Statements.ObjectThingNodeKind** | بحث | `Lookup(Things.NodeKind via ObjectThing)` |
| **Statements.ObjectNodeKind** | صيغة | `If(ObjectThing = "", "value", ObjectThingNodeKind)` |
| **Statements.ObjectValueNodeLabel** | بحث | `Lookup(Properties.ValueNodeLabel via Property)` |
| **Statements.CountOfViolationsAsFirst** | تجميع | `Sum(DisjointChecks.ViolationUnit via First)` |
| **Statements.CountOfViolationsAsSecond** | تجميع | `Sum(DisjointChecks.ViolationUnit via Second)` |
| **Statements.IsInContradiction** | صيغة | `Or(CountOfViolationsAsFirst > 0, CountOfViolationsAsSecond > 0)` |
| **Statements.CountOfPendingFirings** | تجميع | `Sum(Firings.PendingUnit via Target)` |
| **Statements.PendingUnit** | صيغة | `If(CountOfPendingFirings > 0, 1, 0)` |
| **Firings.RuleEnabled** | بحث | `Lookup(Rules.IsEnabled via Rule)` |
| **Firings.KindWording** | بحث | `Lookup(FiringKinds.Wording via Kind)` |
| **Firings.KindSortOrder** | بحث | `Lookup(FiringKinds.SortOrder via Kind)` |
| **Firings.TargetSubjectLabel** | بحث | `Lookup(Statements.SubjectLabel via Target)` |
| **Firings.TargetPropertyLabel** | بحث | `Lookup(Statements.PropertyLabel via Target)` |
| **Firings.TargetObjectText** | بحث | `Lookup(Statements.ObjectText via Target)` |
| **Firings.TargetIsConclusion** | بحث | `Lookup(Statements.IsConclusion via Target)` |
| **Firings.TargetSubjectNodeKey** | بحث | `Lookup(Statements.SubjectNodeKey via Target)` |
| **Firings.TargetObjectNodeKey** | بحث | `Lookup(Statements.ObjectNodeKey via Target)` |
| **Firings.TargetFirstFiredOrderKey** | بحث | `Lookup(Statements.FirstFiredOrderKey via Target)` |
| **Firings.FirstWords** | بحث | `Lookup(Statements.Words via First)` |
| **Firings.SecondWords** | بحث | `Lookup(Statements.Words via Second)` |
| **Firings.FirstIsInEffect** | بحث | `Lookup(Statements.IsInEffect via First)` |
| **Firings.FirstProperty** | بحث | `Lookup(Statements.Property via First)` |
| **Firings.FirstPropertyDomainClass** | بحث | `Lookup(Statements.PropertyDomainClass via First)` |
| **Firings.FirstPropertyRangeClass** | بحث | `Lookup(Statements.PropertyRangeClass via First)` |
| **Firings.FirstSortOrder** | بحث | `Lookup(Statements.SortOrder via First)` |
| **Firings.SecondIsInEffect** | بحث | `Lookup(Statements.IsInEffect via Second)` |
| **Firings.FirstHoldsAfterRound1** | بحث | `Lookup(Statements.HoldsAfterRound1 via First)` |
| **Firings.SecondHoldsAfterRound1** | بحث | `Lookup(Statements.HoldsAfterRound1 via Second)` |
| **Firings.FirstHoldsAfterRound2** | بحث | `Lookup(Statements.HoldsAfterRound2 via First)` |
| **Firings.SecondHoldsAfterRound2** | بحث | `Lookup(Statements.HoldsAfterRound2 via Second)` |
| **Firings.FirstHolds** | بحث | `Lookup(Statements.Holds via First)` |
| **Firings.SecondHolds** | بحث | `Lookup(Statements.Holds via Second)` |
| **Firings.TargetHolds** | بحث | `Lookup(Statements.Holds via Target)` |
| **Firings.TargetProperty** | بحث | `Lookup(Statements.Property via Target)` |
| **Firings.TargetPropertyIsOutOfOntology** | بحث | `Lookup(Statements.PropertyIsOutOfOntology via Target)` |
| **Firings.Applies** | صيغة | `And(RuleEnabled, Not(TargetPropertyIsOutOfOntology))` |
| **Firings.FirstSnapPosition** | بحث | `Lookup(Statements.SnapPosition via First)` |
| **Firings.SecondSnapPosition** | بحث | `Lookup(Statements.SnapPosition via Second)` |
| **Firings.FiredInRound1Unit** | صيغة | `If(And(Applies, FirstIsInEffect, Or(Second = "", SecondIsInEffect)), 1, 0)` |
| **Firings.FiredInRound2Unit** | صيغة | `If(And(Applies, FirstHoldsAfterRound1, Or(Second = "", SecondHoldsAfterRound1)), 1, 0)` |
| **Firings.FiredInRound3Unit** | صيغة | `If(And(Applies, FirstHoldsAfterRound2, Or(Second = "", SecondHoldsAfterRound2)), 1, 0)` |
| **Firings.RoundOneSingleFiredUnit** | صيغة | `If(And(FiredInRound1Unit = 1, Second = ""), 1, 0)` |
| **Firings.RoundOneOrderKey** | صيغة | `FirstSortOrder * 10 + KindSortOrder` |
| **Firings.PendingUnit** | صيغة | `If(And(Applies, FirstHolds, Or(Second = "", SecondHolds), Not(TargetHolds)), 1, 0)` |
| **Firings.FiredUnit** | صيغة | `FiredInRound3Unit` |
| **Firings.Round** | صيغة | `If(FiredInRound1Unit = 1, 1, If(FiredInRound2Unit = 1, 2, If(FiredInRound3Unit = 1, 3, 0)))` |
| **Firings.OrderKey** | صيغة | `Round * 1000000000000000 + FirstSnapPosition * 100000000 + KindSortOrder * 10000000 + If(Second = "", 0, SecondSnapPosition)` |
| **Firings.IsChosen** | صيغة | `And(FiredUnit = 1, TargetIsConclusion, OrderKey = TargetFirstFiredOrderKey)` |
| **Firings.CardText** | صيغة | `If(IsChosen, Concat("Worked out by the ", KindWording, " from “", FirstWords, "”", If(Or(Kind = "chain", Kind = "transitive"), Concat(" and “", SecondWords, "”"), If(Kind = "domain", Concat(" and “", FirstProperty, " has domain ", FirstPropertyDomainClass, "”"), If(Kind = "range", Concat(" and “", FirstProperty, " has range ", FirstPropertyRangeClass, "”"), If(Kind = "subproperty", Concat(" and “", FirstProperty, " is a subproperty of ", TargetProperty, "”"), "")))), "."), "")` |
| **Firings.Name** | صيغة | `FiringId` |
| **DisjointChecks.RuleEnabled** | بحث | `Lookup(Rules.IsEnabled via Rule)` |
| **DisjointChecks.FirstHolds** | بحث | `Lookup(Statements.Holds via First)` |
| **DisjointChecks.SecondHolds** | بحث | `Lookup(Statements.Holds via Second)` |
| **DisjointChecks.SubjectLabel** | بحث | `Lookup(Statements.SubjectLabel via First)` |
| **DisjointChecks.ObjectLabel** | بحث | `Lookup(Statements.ObjectLabel via First)` |
| **DisjointChecks.ViolationUnit** | صيغة | `If(And(RuleEnabled, FirstHolds, SecondHolds), 1, 0)` |
| **DisjointChecks.AlarmText** | صيغة | `If(ViolationUnit = 1, Concat("Contradiction found. ", SubjectLabel, " is recorded as both parent and spouse of ", ObjectLabel, ". Check those facts and the selected disjoint rule."), "")` |
| **DisjointChecks.Name** | صيغة | `DisjointCheckId` |
| **Vocabularies.Name** | صيغة | `Label` |
| **VocabularyLinks.Namespace** | بحث | `Lookup(Vocabularies.Namespace via Vocabulary)` |
| **VocabularyLinks.ThingLabel** | بحث | `Lookup(Things.Label via Thing)` |
| **VocabularyLinks.PropertyLabel** | بحث | `Lookup(Properties.Label via Property)` |
| **VocabularyLinks.Curie** | صيغة | `Concat(Vocabulary, ":", LocalName)` |
| **VocabularyLinks.TermLabel** | صيغة | `If(Thing = "", PropertyLabel, ThingLabel)` |
| **VocabularyLinks.Name** | صيغة | `Concat(TermLabel, " ", Relation, " ", Curie)` |
| **Scenarios.Name** | صيغة | `Label` |
| **Scenarios.GraphHasFactsToAdd** | بحث | `Lookup(Graphs.HasFactsToAdd via Graph)` |
| **Scenarios.IsAvailable** | صيغة | `Or(FactBaseline <> "next", GraphHasFactsToAdd)` |
| **ScenarioFactChanges.Name** | صيغة | `ScenarioFactChangeId` |
| **ScenarioRuleSettings.Name** | صيغة | `ScenarioRuleSettingId` |
| **ScenarioPicks.Name** | صيغة | `ScenarioPickId` |
| **ScenarioDepartures.Name** | صيغة | `ScenarioDepartureId` |
| **NodeLayouts.Name** | صيغة | `NodeLayoutId` |
| **LayoutSlots.Name** | صيغة | `LayoutSlotId` |
| **PageTexts.Name** | صيغة | `PageTextId` |
| **Engines.Name** | صيغة | `Label` |
| **RulebookTools.Name** | صيغة | `Label` |
| **Stops.Name** | صيغة | `Label` |
| **RulebookVersions.Name** | صيغة | `Concat("v", Number)` |
| **RulebookEdits.Name** | صيغة | `Concat(TableName, " ", RowKey)` |
| **AppUsers.Name** | صيغة | `DisplayName` |
| **AppRoles.Name** | صيغة | `Title` |
| **Towns.Name** | صيغة | `Label` |

---

> **RuleSpeak®** — صيغة قواعد العمل التصريحية التي ابتكرها **Ronald G. Ross** وفق اصطلاحات **SBVR** — قادمة قريبًا. إلى ذلك الحين تعرض هذه الصفحة التوثيق المعتاد. [www.RonRoss.info](https://www.RonRoss.info)
