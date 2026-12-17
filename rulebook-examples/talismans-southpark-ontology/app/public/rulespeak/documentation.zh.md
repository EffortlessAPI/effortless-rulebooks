# 📘 Talisman's South Park ontology explainer — 文档

_Jessica Talisman's South Park Ontology Explainer, as a rulebook: the page's ten facts, five rule switches, property wiring, provenance wording and current-value policy are rows, and every conclusion is a formula. Every rule is applied to everything known, six times over, the way her page's own reasoner loops; the rulebook then counts what a seventh round would add (Graphs.IsComplete), so a conclusion it did not reach is reported and never passed over. This rebuild added two rules (Subproperty, Transitive), the ancestor property and the links to outside vocabularies. Every fact that could hold over the cast is a candidate row; app/lib/candidates.mjs writes the candidates when a thing, value or property is added._

> 由规则手册生成的声明式业务规则。以下每个语句表达业务领域中的一个真理——
> 它既不是过程,也不是命令。规则手册中的公式是唯一的真实来源;
> 本文档是它们的通俗读法。

## 1 业务词汇

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Graph** | The explainer page as one graph: its wording variables and its totals. | — |
| Label | 一个已定义的属性。 | _Display name of the graph._ |
| Literal Quote | 一个已定义的属性。 | _The quote mark written around a literal value in a fact's wording._ |
| Literal Type Marker | 一个已定义的属性。 | _The marker written between a literal value and its datatype, as in Turtle._ |
| Built in Source Text | 一个已定义的属性。 | _Source line shown for a fact the page states as a teaching example._ |
| User Source Text | 一个已定义的属性。 | _Source line shown for a fact the reader stated._ |
| No Conclusions Text | 一个已定义的属性。 | _Message shown when the selected facts and rules add no conclusion._ |
| Rounds | 一个已定义的属性。 | _How many times over every rule is applied (tools/set-rounds.py writes the fields of each round and this number)._ |
| Big School Min Size | 一个已定义的属性。 | _How many students a school needs to be a big school (the town reads it: a big school has at least this many). A setting of the world, never a line of code; the town model holds the same number in its Reasoning table._ |
| Big School is on | 当空字符串时为真。 | _The town's switch of the defined class Big school; carried to the town's Reasoning.BigSchoolIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Big School Student is on | 当空字符串时为真。 | _The town's switch of the defined class At a big school; carried to the town's Reasoning.BigSchoolStudentIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Empty Building is on | 当空字符串时为真。 | _The town's switch of the defined class Empty building; carried to the town's Reasoning.EmptyBuildingIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Street Friends Play is on | 当空字符串时为真。 | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Juggler is on | 当空字符串时为真。 | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Sibling Fights is on | 当空字符串时为真。 | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Favorite Color is on | 当空字符串时为真。 | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Address is on | 当空字符串时为真。 | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Student Cap is on | 当空字符串时为真。 | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Go to School is on | 当空字符串时为真。 | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Big School is on | 当空字符串时为真。 | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street School Bus is on | 当空字符串时为真。 | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Empty School is on | 当空字符串时为真。 | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Speed | 一个已定义的属性。 | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version._ |
| Street Note is Closed | 当空字符串时为真。 | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version._ |
| Name | 与 label 相同。 | _Order 1. Display name of the graph._ |
| Count of Stated Facts | 与graph相关的所有“statements”的“in effect unit”的总和。 | _Order 5. Facts that are switched on and in effect._ |
| Count of Conclusions | 与graph相关的所有“statements”的“conclusion unit”的总和。 | _Order 18. Facts that hold only because an enabled rule concluded them._ |
| Count of Violations | 与graph相关的所有“disjoint checks”的“violation unit”的总和。 | _Order 18. Disjointness checks that found both links between the same pair._ |
| Is Consistent | 当count of violations为0时为真。 | _Order 19. True when no enabled disjointness rule is violated._ |
| Count of Pending Conclusions | 与graph相关的所有“statements”的“pending unit”的总和。 | _Order 20. Facts the rules that are on conclude and three rounds did not reach._ |
| Is Complete | 当count of pending conclusions为0时为真。 | _Order 21. True when nothing is left to conclude: no rule that is on has premises that hold and a conclusion that does not. The facts that hold are then exactly what the stated facts and those rules entail._ |
| Conclusions Message | 按优先级确定:当count of conclusions为0时取 no conclusions text;其余情况取 空字符串。 | _Order 19. The empty-state message for the conclusions panel, blank when there are conclusions._ |
| Count of Facts to Add | 与graph相关的所有“statements”的“listed off unit”的总和。 | _Order 5. Listed facts that are not in effect; the Add next fact button is enabled while this is above zero._ |
| Has Facts to Add | 当count of facts to add大于0时为真。 | _Order 6. True while some listed fact can still be added._ |
| Next Fact Sort Order | Graph的“statements”中是“Listed Off Unit”的“sort order”的最小值。 | _Order 5. List position of the first listed fact that is not in effect._ |
| Max Activation Seq | 与graph相关的所有“statements”的“activation seq”的最大值。 | _Order 1. Highest activation number used so far._ |
| Next Activation Seq | 按 max activation seq加1 计算。 | _Order 2. The activation number the next switched-on fact takes._ |
| Max Listed Sort Order | Graph的“statements”中是“Listed Unit”的“sort order”的最大值。 | _Order 2. Highest list position among listed facts._ |
| Next Listed Sort Order | 按 max listed sort order加1 计算。 | _Order 3. The list position a newly added fact takes._ |
| Max Sort Order | 与graph相关的所有“statements”的“sort order”的最大值。 | _Order 1. Highest sort order of any fact, listed or candidate._ |
| Next Candidate Sort Order | 按 max sort order加1 计算。 | _Order 2. The sort order a new candidate fact, or a fact removed from the list, takes._ |

<details open>
<summary>示例数据</summary>

| Label | Literal Quote | Literal Type Marker | Built in Source Text | User Source Text | No Conclusions Text | Rounds | Big School Min Size | Big School is on | Big School Student is on | Empty Building is on | Street Friends Play is on | Street Juggler is on | Street Sibling Fights is on | Street Favorite Color is on | Street Address is on | Street Student Cap is on | Street Go to School is on | Street Big School is on | Street School Bus is on | Street Empty School is on | Street Speed | Street Note is Closed | Name ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Violations ƒ | Is Consistent ƒ | Count of Pending Conclusions ƒ | Is Complete ƒ | Conclusions Message ƒ | Count of Facts to Add ƒ | Has Facts to Add ƒ | Next Fact Sort Order ƒ | Max Activation Seq ƒ | Next Activation Seq ƒ | Max Listed Sort Order ƒ | Next Listed Sort Order ƒ | Max Sort Order ƒ | Next Candidate Sort Order ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| South Park | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | These facts and selected rules add no further conclusions. Try another fact or rule. | 3 | 2 | true | true | true | true | true | true | true | true | true | true | true | true | true | 2 | true | South Park | 10 | 8 | 0 | true | 0 | true | — | 10 | true | 7 | 23 | 24 | 23 | 24 | 100467 | 100468 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Rule** | The rule switches: the five of her page, and the two this rebuild added (IsAddition). | — |
| Label | 一个已定义的属性。 | _The rule's name on the page._ |
| Explanation | 一个已定义的属性。 | _The rule's one-line explanation on the page._ |
| Is Enabled | 当空字符串时为真。 | _The rule's checkbox._ |
| Sort Order | 一个已定义的属性。 | _Position in the rule list._ |
| Is Addition | 当空字符串时为真。 | _TRUE for a rule this rebuild added. Her page has the five where it is FALSE, and shows no other._ |
| Name | 与 label 相同。 | _Order 1. The rule's name._ |

<details open>
<summary>示例数据</summary>

| Label | Explanation | Is Enabled | Sort Order | Is Addition | Name ƒ |
|---|---|---|---|---|---|
| Inverse | A parent link also gives a child link between the same two people. | true | 1 | false | Inverse |
| Symmetric | A friend link or a spouse link is true for both people. | true | 2 | false | Symmetric |
| Property chain | A parent of a parent is a grandparent. | false | 4 | false | Property chain |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Firing Kind** | The ways a rule can apply. Domain and range belong to one rule but are worded apart; 'disjoint' names the rule the disjointness checks answer to; 'subproperty' and 'transitive' are the two kinds this rebuild added. | — |
| Rule | 一个已定义的属性。 | _The rule switch this kind belongs to._ |
| Wording | 一个已定义的属性。 | _How a conclusion card names the rule, as in 'Worked out by the inverse rule'._ |
| Sort Order | 一个已定义的属性。 | _Order in which the page's reasoner tries the kinds for one fact._ |
| Name | 与 wording 相同。 | _Order 1. The kind's wording._ |
| Rule Enabled | 当所关联的“rule”是“Enabled”时为真。 | _Order 1. Whether the owning rule is switched on._ |

<details open>
<summary>示例数据</summary>

| Wording | Sort Order | Name ƒ | Rule Enabled ƒ |
|---|---|---|---|
| inverse rule | 1 | inverse rule | true |
| symmetric rule | 2 | symmetric rule | true |
| property chain rule | 3 | property chain rule | false |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Thing** | Every individual and class the page can draw. | — |
| Label | 一个已定义的属性。 | _The name the page shows._ |
| Kind | 一个已定义的属性。 | _'individual' or 'class'._ |
| Sort Order | 一个已定义的属性。 | _Position in the cast._ |
| Portrait | 一个已定义的属性。 | _The portrait drawn for this thing; set when its name matches a portrait alias._ |
| Sub Class of | 一个已定义的属性。 | _For a class: the ThingId of the broader class it is a kind of (rdfs:subClassOf). With the Subclass rule on, a member of this class is concluded to be a member of that one. Blank for an individual, and for a class that is a kind of nothing named here._ |
| Portrait Name | 所关联的“portrait”的“display name”。 | _Order 1. The name on the portrait's Fandom page._ |
| Portrait Page | 取自所关联的“portrait”。 | _Order 1. The Fandom page credited for the portrait._ |
| Portrait Image | 取自所关联的“portrait”。 | _Order 1. The original Fandom image._ |
| Name | 与 label 相同。 | _Order 1. The thing's name._ |
| Node Key | 与 thing ID 相同。 | _Order 1. The key the graph draws this thing under._ |
| Count of Children | 与thing相关的所有“statements”的“parent unit”的总和。 | _Order 17. People this thing is a parent of, stated or concluded._ |
| Count of Grandchildren | 与thing相关的所有“statements”的“grandparent unit”的总和。 | _Order 17. People this thing is a grandparent of._ |
| Count of Descendants | 与thing相关的所有“statements”的“ancestor unit”的总和。 | _Order 17. People this thing is an ancestor of._ |
| Count As Place | 与thing相关的所有“statements”的“place unit”的总和。 | _Order 17. Holding attends facts whose object is this thing._ |
| Count As Subject | 与thing相关的所有“statements”的“holds unit”的总和。 | _Order 17. Holding facts about this thing._ |
| Count As Object | 与thing相关的所有“statements”的“holds unit”的总和。 | _Order 17. Holding facts that point at this thing._ |
| Is in Graph | 当以下至少一项成立:count as subject大于0或count as object大于0时为真。 | _Order 18. True when the graph draws this thing._ |
| Node Kind | 按优先级确定:当kind为空时取 空字符串; 当kind为“class”时取 “class”; 当count as place大于0时取 “place”;其余情况取 “person”。 | _Order 18. How the graph draws the thing: a class, a place someone attends, or a person._ |

<details open>
<summary>示例数据</summary>

| Label | Kind | Sort Order | Sub Class of | Portrait Name ƒ | Portrait Page ƒ | Portrait Image ƒ | Name ƒ | Node Key ƒ | Count of Children ƒ | Count of Grandchildren ƒ | Count of Descendants ƒ | Count As Place ƒ | Count As Subject ƒ | Count As Object ƒ | Is in Graph ƒ | Node Kind ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy | individual | 2 | — | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | Randy | Randy | 2 | 0 | 0 | 0 | 3 | 3 | true | person |
| Sharon | individual | 4 | — | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | Sharon | Sharon | 0 | 0 | 0 | 0 | 1 | 1 | true | person |
| Stan | individual | 3 | — | Stan Marsh | https://southpark.fandom.com/wiki/Stan_Marsh | https://static.wikia.nocookie.net/southpark/images/c/c6/Stan-marsh-0.png/revision/latest | Stan | Stan | 0 | 0 | 0 | 0 | 7 | 2 | true | person |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Portrait** | The page's Fandom portraits, including those for characters a reader may add. | — |
| Display Name | 一个已定义的属性。 | _The name on the portrait's Fandom page._ |
| Page | 一个已定义的属性。 | _The Fandom page credited for the portrait._ |
| Image | 一个已定义的属性。 | _The original Fandom image._ |
| Sort Order | 一个已定义的属性。 | _Position in the credits._ |
| Name | 与 display name 相同。 | _Order 1. The portrait's name._ |

<details open>
<summary>示例数据</summary>

| Display Name | Page | Image | Sort Order | Name ƒ |
|---|---|---|---|---|
| Marvin Marsh | https://southpark.fandom.com/wiki/Marvin_Marsh | https://static.wikia.nocookie.net/southpark/images/d/db/Marsh-family-grandpa-marsh-w-purple-blanket.png/revision/latest | 1 | Marvin Marsh |
| Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | 2 | Randy Marsh |
| Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | 3 | Sharon Marsh |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Portrait Aliase** | The names a portrait answers to. A new thing whose name matches an alias gets that portrait. | — |
| Portrait | 一个已定义的属性。 | _The portrait this name selects._ |
| Name | 与 portrait alias ID 相同。 | _Order 1. The alias._ |

<details open>
<summary>示例数据</summary>

| Name ƒ |
|---|
| marvin |
| marvin marsh |
| grandpa marsh |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Property** | The properties, with what the symmetric, transitive, domain and range rules read. Axioms that relate one property to another (inverse, subproperty, chain, disjoint) are rows of PropertyAxioms. Ten are her page's; isAncestorOf was added by this rebuild. | — |
| Label | 一个已定义的属性。 | _The property's wording on the page._ |
| Property Kind | 一个已定义的属性。 | _'object' links two things, 'datatype' links a thing to a value, 'type' states class membership._ |
| Datatype | 一个已定义的属性。 | _The value's XML Schema datatype for a datatype property; blank otherwise._ |
| Is User Addable | 当空字符串时为真。 | _Offered in the page's Add fact form._ |
| Has One Current Value | 当空字符串时为真。 | _The page keeps one current value per person: switching a value on replaces the earlier one._ |
| Is Symmetric | 当空字符串时为真。 | _The symmetric rule makes this link true in both directions._ |
| Is Transitive | 当空字符串时为真。 | _The transitive rule carries this link along itself: when A has it to B and B has it to C, A has it to C (owl:TransitiveProperty)._ |
| Is Out of Ontology | 当空字符串时为真。 | _The property has been taken out of this town's ontology. Its stated facts are kept but none is in effect: no rule reads them and the pages do not offer it. Blank (as a property added anywhere is) means it is in._ |
| Pick Group | 一个已定义的属性。 | _The group of the town's pop-up this property is listed under (the town's PickGroups table; a property an AI adds leaves it blank and is listed under Other)._ |
| Domain Class | 一个已定义的属性。 | _The class the domain rule gives this property's subject._ |
| Range Class | 一个已定义的属性。 | _The class the range rule gives this property's object._ |
| Sort Order | 一个已定义的属性。 | _Position in the Add fact form's property list._ |
| Value Node Label | 一个已定义的属性。 | _The small label under a value node for this property: 'role value' or 'number value'._ |
| Current Value Wording | 一个已定义的属性。 | _How the Add fact form names a replaced value, as in 'Stan now has grade level 5'._ |
| Input Name | 一个已定义的属性。 | _How the integer check names this property's value, as in 'for grade level'._ |
| Record Kind | 一个已定义的属性。 | _The word the current-record summary uses for this property's values: role, grade or school._ |
| Record Order | 一个已定义的属性。 | _Position of this property in the current-record summary._ |
| Name | 与 label 相同。 | _Order 1. The property's wording._ |

<details open>
<summary>示例数据</summary>

| Label | Property Kind | Datatype | Is User Addable | Has One Current Value | Is Symmetric | Is Transitive | Is Out of Ontology | Pick Group | Sort Order | Value Node Label | Current Value Wording | Input Name | Record Kind | Record Order | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| is parent of | object | — | true | false | false | false | false | family | 1 | — | — | — | — | — | is parent of |
| is child of | object | — | true | false | false | false | false | family | 2 | — | — | — | — | — | is child of |
| is spouse of | object | — | true | false | true | false | false | family | 3 | — | — | — | — | — | is spouse of |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Property Axiom** | Axioms that relate one property to others, as OWL states them: an inverse (owl:inverseOf), a subproperty (rdfs:subPropertyOf), a two-link chain (owl:propertyChainAxiom) or a disjoint pair (owl:propertyDisjointWith). Property is the axiom's subject, as OWL writes it. The candidate generator reads these rows. | — |
| Kind | 一个已定义的属性。 | _inverse, subproperty, chain or disjoint._ |
| Property | 一个已定义的属性。 | _The property the axiom is about: the one inverted, the narrower one of a subproperty, the one a chain derives, or the first of a disjoint pair._ |
| First | 一个已定义的属性。 | _The inverse property, the broader property a subproperty implies, the chain's first link, or the other property of a disjoint pair._ |
| Second | 一个已定义的属性。 | _The chain's second link._ |
| Name | 与 property axiom ID 相同。 | _Order 1. The axiom's key._ |

<details open>
<summary>示例数据</summary>

| Name ƒ |
|---|
| inverse:isParentOf |
| disjoint:isParentOf~isSpouseOf |
| inverse:isChildOf |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Statement** | Every fact the page can state or conclude about the cast. A listed fact appears in the page's fact list; the rest are candidates that only a rule can make hold. | — |
| Graph | 一个已定义的属性。 | _The graph the fact belongs to._ |
| Subject | 一个已定义的属性。 | _What the fact describes._ |
| Property | 一个已定义的属性。 | _How the subject connects to the object._ |
| Object Thing | 一个已定义的属性。 | _The related thing, for an object or type property._ |
| Object Value | 一个已定义的属性。 | _The literal value, for a datatype property._ |
| Is Listed | 当空字符串时为真。 | _Shown in the page's fact list._ |
| Is Built in | 当空字符串时为真。 | _One of the page's teaching facts; the reader cannot remove it._ |
| Is Detail | 当空字符串时为真。 | _One of Stan's detail facts that Show Stan's details switches on._ |
| Is Stated | 当空字符串时为真。 | _The fact's checkbox._ |
| Activation Seq | 一个已定义的属性。 | _When the fact was last switched on, as a running number; decides which value is current._ |
| Sort Order | 一个已定义的属性。 | _Position in the fact list; candidates follow the listed facts._ |
| Subject Label | 取自所关联的“subject”。 | _Order 1. The subject's name._ |
| Property Label | 取自所关联的“property”。 | _Order 1. The property's wording._ |
| Object Label | 取自所关联的“object thing”。 | _Order 1. The object's name, for an object or type property._ |
| Property Datatype | 取自所关联的“property”。 | _Order 1. The value's datatype, for a datatype property._ |
| Property Has One Current Value | 当所关联的“property”具有“One Current Value”时为真。 | _Order 1. Whether the property keeps one current value per person._ |
| Property is Out of Ontology | 当所关联的“property”是“Out of Ontology”时为真。 | _Order 1. Whether the property has been taken out of this town's ontology (Properties.IsOutOfOntology)._ |
| Property Domain Class | 取自所关联的“property”。 | _Order 1. The property's domain class._ |
| Property Range Class | 取自所关联的“property”。 | _Order 1. The property's range class._ |
| Literal Quote | 取自所关联的“graph”。 | _Order 1. The graph's literal quote mark._ |
| Literal Type Marker | 取自所关联的“graph”。 | _Order 1. The graph's datatype marker._ |
| Built in Source Text | 取自所关联的“graph”。 | _Order 1. The graph's source line for a teaching fact._ |
| User Source Text | 取自所关联的“graph”。 | _Order 1. The graph's source line for a reader's fact._ |
| Next Fact Sort Order | 取自所关联的“graph”。 | _Order 6. List position of the next fact to add._ |
| Is Literal | 当object thing为空时为真。 | _Order 1. True when the object is a value rather than a thing._ |
| Object Text | 按优先级确定:当object thing为空时取 object value;其余情况取 object label。 | _Order 2. The object's name or the value._ |
| Name | 按 subject label,接着是一个空格,接着是property label,接着是一个空格,接着是object text 计算。 | _Order 3. The fact in words._ |
| Words | 按 subject label,接着是一个空格,接着是property label,接着是一个空格,接着是当object thing为空时为 literal quote,接着是object value,接着是literal quote,接着是literal type marker,接着是property datatype,其余情况为 object label 计算。 ⚠︎ 机械 <!-- rulespeak:reword --> | _Order 2. The fact as a conclusion card quotes it, with a literal written in Turtle form._ |
| Source | 按优先级确定:当标志“built in”已设置时取 built in source text;其余情况取 user source text。 | _Order 2. Where a listed fact came from._ |
| Subject Property Key | 按 subject,接着是“|”,接着是property 计算。 | _Order 1. Groups the values one subject has for one property._ |
| Latest Sibling Activation Seq | 与statement相关的所有“statements”的“activation seq”的最大值。 | _Order 2. The most recent activation among this subject's values for this property._ |
| Is in Effect When Stated | 当以下全部成立:activation seq大于0且以下至少一项成立:标志“property has one current value”未设置或activation seq为latest sibling activation seq时为真。 | _Order 3. Switched on at some time, and switching it on again puts it in effect with the number it has: its property keeps every value, or it is the most recently switched on of this subject's values for this property. So a fact switched off and back on is the same statement as before (and the rulebook the same version)._ |
| Is in Effect | 当以下全部成立:标志“stated”已设置、标志“property is out of ontology”未设置,且以下至少一项成立:标志“property has one current value”未设置或activation seq为latest sibling activation seq时为真。 | _Order 3. Switched on, its property part of the town's ontology and, for a one-value property, the most recently switched-on value. Drawn as a solid line._ |
| Listed Unit | 按优先级确定:当标志“listed”已设置时取 1;其余情况取 0。 | _Order 1. 1 when the fact is in the fact list._ |
| In Effect Unit | 按优先级确定:当标志“in effect”已设置时取 1;其余情况取 0。 | _Order 4. 1 when the fact is in effect._ |
| Listed Off Unit | 按优先级确定:当以下全部成立:标志“listed”已设置且标志“in effect”未设置时取 1;其余情况取 0。 | _Order 4. 1 when the fact is listed but not in effect._ |
| Is Next to Add | 当以下全部成立:listed off unit为1且sort order为next fact sort order时为真。 | _Order 7. The fact the Add next fact button switches on._ |
| Count of Firings in Round1 | 与statement相关的所有“firings”的“fired in round1 unit”的总和。 | _Order 6. Rule applications that conclude this fact by the first round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round1 | 当以下至少一项成立:标志“in effect”已设置或count of firings in round1大于0时为真。 | _Order 7. TRUE when the fact is in effect or a rule has concluded it by the end of the first round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round2 | 与statement相关的所有“firings”的“fired in round2 unit”的总和。 | _Order 10. Rule applications that conclude this fact by the second round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round2 | 当以下至少一项成立:标志“in effect”已设置或count of firings in round2大于0时为真。 | _Order 11. TRUE when the fact is in effect or a rule has concluded it by the end of the second round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round3 | 与statement相关的所有“firings”的“fired in round3 unit”的总和。 | _Order 14. Rule applications that conclude this fact by the third round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds | 当以下至少一项成立:标志“in effect”已设置或count of firings in round3大于0时为真。 | _Order 15. TRUE when in effect or concluded by an enabled rule; the graph draws it. Every rule is applied to everything known, three times over, as her page's own reasoner loops (CountOfFiringsInRound1 to 3); Graphs.IsComplete says whether one more round would add anything. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Is Conclusion | 当以下全部成立:标志“holds”已设置且标志“in effect”未设置时为真。 | _Order 16. TRUE when the fact holds only because a rule concluded it; drawn dashed. Blank otherwise: a stated fact is not a conclusion, and a fact nothing concludes is not known (never FALSE)._ |
| Holds Unit | 按优先级确定:当标志“holds”已设置时取 1;其余情况取 0。 | _Order 16. 1 when the fact holds._ |
| Conclusion Unit | 按优先级确定:当标志“conclusion”已设置时取 1;其余情况取 0。 | _Order 17. 1 when the fact is a conclusion._ |
| Concluded Round | 按优先级确定:当标志“in effect”已设置时取 0; 当标志“holds after round1”已设置时取 1; 当标志“holds after round2”已设置时取 2; 当标志“holds”已设置时取 3;其余情况取 0。 | _Order 16. The round in which a rule first concluded this fact; 0 for a fact that is in effect, or not known._ |
| Ancestor Unit | 按优先级确定:当以下全部成立:标志“holds”已设置且property为“isAncestorOf”时取 1;其余情况取 0。 | _Order 16. 1 for a holding ancestor link._ |
| Parent Unit | 按优先级确定:当以下全部成立:标志“holds”已设置且property为“isParentOf”时取 1;其余情况取 0。 | _Order 16. 1 for a holding parent link._ |
| Grandparent Unit | 按优先级确定:当以下全部成立:标志“holds”已设置且property为“isGrandparentOf”时取 1;其余情况取 0。 | _Order 16. 1 for a holding grandparent link._ |
| Place Unit | 按优先级确定:当以下全部成立:标志“holds”已设置且property为“attends”时取 1;其余情况取 0。 | _Order 16. 1 for a holding attends link._ |
| First Round One Order Key | Statement的“firings”中是“Round One Single Fired Unit”的“round one order key”的最小值。 | _Order 7. Order key of the first one-premise rule application that concludes this fact from a stated fact, in the first round._ |
| Snap Position | 按优先级确定:当标志“in effect”已设置时取 sort order; 当first round one order key大于0时取 100000加first round one order key; 当标志“holds”已设置时取 concluded round乘1000000加sort order;其余情况取 0。 | _Order 17. Where the page's reasoner meets this fact as a premise: a stated fact at its list position; a fact a one-premise rule concluded from a stated fact after every stated fact, in the order it was concluded (her page's order); any other conclusion after those, by its round._ |
| First Fired Order Key | Statement的“firings”中是“Fired Unit”的“order key”的最小值。 | _Order 20. Order key of the first rule application that concludes this fact, in the page reasoner's order._ |
| Subject Node Key | 与 subject 相同。 | _Order 1. The graph node this fact starts from._ |
| Object Node Key | 按优先级确定:当object thing为空时取 “literal|”,接着是object value,接着是“|”,接着是property datatype;其余情况取 object thing。 | _Order 2. The graph node this fact points at: the thing, or one node per value and datatype._ |
| Object Thing Node Kind | 取自所关联的“object thing”。 | _Order 19. How the graph draws the object thing._ |
| Object Node Kind | 按优先级确定:当object thing为空时取 “value”;其余情况取 object thing node kind。 | _Order 20. How the graph draws the object: a value, a class, a place or a person._ |
| Object Value Node Label | 取自所关联的“property”。 | _Order 1. The small label under a value node._ |
| Count of Violations As First | 与statement相关的所有“disjoint checks”的“violation unit”的总和。 | _Order 18. Violated disjointness checks naming this fact first._ |
| Count of Violations As Second | 与statement相关的所有“disjoint checks”的“violation unit”的总和。 | _Order 18. Violated disjointness checks naming this fact second._ |
| Is in Contradiction | 当以下至少一项成立:count of violations as first大于0或count of violations as second大于0时为真。 | _Order 19. Part of a contradiction the disjoint rule found; drawn in the alarm colour._ |
| Count of Pending Firings | 与statement相关的所有“firings”的“pending unit”的总和。 | _Order 18. Rule applications whose premises hold while this fact does not: what a further round would conclude._ |
| Pending Unit | 按优先级确定:当count of pending firings大于0时取 1;其余情况取 0。 | _Order 19. 1 when the rules that are on conclude this fact, and three rounds did not reach it._ |

<details open>
<summary>示例数据</summary>

| Object Value | Is Listed | Is Built in | Is Detail | Is Stated | Activation Seq | Sort Order | Subject Label ƒ | Property Label ƒ | Object Label ƒ | Property Datatype ƒ | Property Has One Current Value ƒ | Property is Out of Ontology ƒ | Property Domain Class ƒ | Property Range Class ƒ | Literal Quote ƒ | Literal Type Marker ƒ | Built in Source Text ƒ | User Source Text ƒ | Next Fact Sort Order ƒ | Is Literal ƒ | Object Text ƒ | Name ƒ | Words ƒ | Source ƒ | Subject Property Key ƒ | Latest Sibling Activation Seq ƒ | Is in Effect When Stated ƒ | Is in Effect ƒ | Listed Unit ƒ | In Effect Unit ƒ | Listed Off Unit ƒ | Is Next to Add ƒ | Count of Firings in Round1 ƒ | Holds After Round1 ƒ | Count of Firings in Round2 ƒ | Holds After Round2 ƒ | Count of Firings in Round3 ƒ | Holds ƒ | Is Conclusion ƒ | Holds Unit ƒ | Conclusion Unit ƒ | Concluded Round ƒ | Ancestor Unit ƒ | Parent Unit ƒ | Grandparent Unit ƒ | Place Unit ƒ | First Round One Order Key ƒ | Snap Position ƒ | First Fired Order Key ƒ | Subject Node Key ƒ | Object Node Key ƒ | Object Thing Node Kind ƒ | Object Node Kind ƒ | Object Value Node Label ƒ | Count of Violations As First ƒ | Count of Violations As Second ƒ | Is in Contradiction ƒ | Count of Pending Firings ƒ | Pending Unit ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| — | false | false | false | false | 0 | 100007 | Randy | is parent of | Sharon | — | false | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 7 | false | Sharon | Randy is parent of Sharon | Randy is parent of Sharon | Stated by you on this page. | Randy\|isParentOf | 3 | false | false | 0 | 0 | 0 | false | 0 | — | 0 | — | 0 | — | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0.0 | 0.0 | 0.0 | Randy | Sharon | person | person | — | 0 | 0 | false | 0 | 0 |
| — | true | true | false | true | 2 | 2 | Randy | is parent of | Stan | — | false | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 7 | false | Stan | Randy is parent of Stan | Randy is parent of Stan | Stated as a teaching example on this page. | Randy\|isParentOf | 3 | true | true | 1 | 1 | 0 | false | 0 | true | 1 | true | 1 | true | — | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0.0 | 2.0 | 2010002110000000.0 | Randy | Stan | person | person | — | 0 | 0 | false | 0 | 0 |
| — | true | true | false | true | 3 | 3 | Randy | is parent of | Shelly | — | false | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 7 | false | Shelly | Randy is parent of Shelly | Randy is parent of Shelly | Stated as a teaching example on this page. | Randy\|isParentOf | 3 | true | true | 1 | 1 | 0 | false | 0 | true | 1 | true | 1 | true | — | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0.0 | 3.0 | 2010003110000000.0 | Randy | Shelly | person | person | — | 0 | 0 | false | 0 | 0 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Firing** | Every way a rule could conclude a candidate fact from the facts that hold: one row per rule application, with the round it fires in. | — |
| Kind | 一个已定义的属性。 | _How the rule applies._ |
| Rule | 一个已定义的属性。 | _The rule switch._ |
| Target | 一个已定义的属性。 | _The fact this application concludes._ |
| First | 一个已定义的属性。 | _The premise._ |
| Second | 一个已定义的属性。 | _The second premise, for the property chain._ |
| Rule Enabled | 当所关联的“rule”是“Enabled”时为真。 | _Order 1. Whether the rule is switched on._ |
| Kind Wording | 取自所关联的“kind”。 | _Order 1. How the card names the rule._ |
| Kind Sort Order | 取自所关联的“kind”。 | _Order 1. The kind's place in the reasoner's order._ |
| Target Subject Label | 取自所关联的“target”。 | _Order 2. The concluded fact's subject._ |
| Target Property Label | 取自所关联的“target”。 | _Order 2. The concluded fact's property._ |
| Target Object Text | 取自所关联的“target”。 | _Order 3. The concluded fact's object._ |
| Target is Conclusion | 当所关联的“target”是“Conclusion”时为真。 | _Order 17. Whether the concluded fact is new._ |
| Target Subject Node Key | 取自所关联的“target”。 | _Order 2. The concluded fact's subject node._ |
| Target Object Node Key | 取自所关联的“target”。 | _Order 3. The concluded fact's object node._ |
| Target First Fired Order Key | 取自所关联的“target”。 | _Order 21. The order key of the concluded fact's first application._ |
| First Words | 取自所关联的“first”。 | _Order 3. The premise as the card quotes it._ |
| Second Words | 取自所关联的“second”。 | _Order 3. The second premise as the card quotes it._ |
| First is in Effect | 当所关联的“first”是“In Effect”时为真。 | _Order 4. Whether the premise is in effect._ |
| First Property | 取自所关联的“first”。 | _Order 1. The premise's property key, as the card's axiom names it._ |
| First Property Domain Class | 取自所关联的“first”。 | _Order 2. The premise property's domain class._ |
| First Property Range Class | 取自所关联的“first”。 | _Order 2. The premise property's range class._ |
| First Sort Order | 取自所关联的“first”。 | _Order 1. The premise's list position._ |
| Second is in Effect | 当所关联的“second”是“In Effect”时为真。 | _Order 4. Whether the second premise is in effect._ |
| First Holds After Round1 | 当所关联的“first”是“Holds After Round1”时为真。 | _Order 8. Whether the premise holds after the first round._ |
| Second Holds After Round1 | 当所关联的“second”是“Holds After Round1”时为真。 | _Order 8. Whether the second premise holds after the first round._ |
| First Holds After Round2 | 当所关联的“first”是“Holds After Round2”时为真。 | _Order 12. Whether the premise holds after the second round._ |
| Second Holds After Round2 | 当所关联的“second”是“Holds After Round2”时为真。 | _Order 12. Whether the second premise holds after the second round._ |
| First Holds | 当所关联的“first”是“Holds”时为真。 | _Order 16. Whether the premise holds._ |
| Second Holds | 当所关联的“second”是“Holds”时为真。 | _Order 16. Whether the second premise holds._ |
| Target Holds | 当所关联的“target”是“Holds”时为真。 | _Order 16. Whether the concluded fact holds._ |
| Target Property | 取自所关联的“target”。 | _Order 1. The concluded fact's property key, as the card's axiom names it._ |
| Target Property is Out of Ontology | 当所关联的“target”是“Out of Ontology”时为真。 | _Order 2. Whether the concluded fact's property is taken out of the town's ontology._ |
| Applies | 当以下全部成立:标志“rule enabled”已设置且标志“target property is out of ontology”未设置时为真。 | _Order 3. The rule is on and what it concludes is a property of the ontology: a property taken out of it concludes nothing, as it states nothing (2026-12-15, so grandparent and ancestor, which nobody states, can be switched off)._ |
| First Snap Position | 取自所关联的“first”。 | _Order 18. Where the reasoner meets the premise._ |
| Second Snap Position | 取自所关联的“second”。 | _Order 18. Where the reasoner meets the second premise._ |
| Fired in Round1 Unit | 按优先级确定:当以下全部成立:标志“applies”已设置、标志“first is in effect”已设置,且以下至少一项成立:second为空或标志“second is in effect”已设置时取 1;其余情况取 0。 | _Order 5. 1 when the rule is on and this application's premises are among facts that are in effect: it fires in the first round._ |
| Fired in Round2 Unit | 按优先级确定:当以下全部成立:标志“applies”已设置、标志“first holds after round1”已设置,且以下至少一项成立:second为空或标志“second holds after round1”已设置时取 1;其余情况取 0。 | _Order 9. 1 when the rule is on and this application's premises are among what holds after the first round: it fires in the second round._ |
| Fired in Round3 Unit | 按优先级确定:当以下全部成立:标志“applies”已设置、标志“first holds after round2”已设置,且以下至少一项成立:second为空或标志“second holds after round2”已设置时取 1;其余情况取 0。 | _Order 13. 1 when the rule is on and this application's premises are among what holds after the second round: it fires in the third round._ |
| Round One Single Fired Unit | 按优先级确定:当以下全部成立:fired in round1 unit为1且second为空时取 1;其余情况取 0。 | _Order 6. 1 when this is a one-premise application that fires from a stated fact, in the first round._ |
| Round One Order Key | 按 first sort order乘10加kind sort order 计算。 | _Order 2. For a one-premise application: its place in the reasoner's first round._ |
| Pending Unit | 按优先级确定:当以下全部成立:标志“applies”已设置、标志“first holds”已设置、以下至少一项成立:second为空或标志“second holds”已设置,且标志“target holds”未设置时取 1;其余情况取 0。 | _Order 17. 1 when the rule is on and the premises hold, and the conclusion does not: three rounds were not enough to reach it._ |
| Fired Unit | 与 fired in round3 unit 相同。 | _Order 14. 1 when this application fires in one of the three rounds._ |
| Round | 按优先级确定:当fired in round1 unit为1时取 1; 当fired in round2 unit为1时取 2; 当fired in round3 unit为1时取 3;其余情况取 0。 | _Order 14. The round in which this application first fires: 1 when every premise is a stated fact, 2 when a premise was concluded in the first round, and so on; 0 when it does not fire._ |
| Order Key | 按 round乘1000000000000000加first snap position乘100000000加kind sort order乘10000000加当second为空时为 0,其余情况为 second snap position 计算。 | _Order 19. The page reasoner's order: by round, then premise, then rule kind, then second premise._ |
| Is Chosen | 当以下全部成立:fired unit为1、标志“target is conclusion”已设置,且order key为target first fired order key时为真。 | _Order 22. The application the conclusions panel shows for its fact: the first one in the reasoner's order._ |
| Card Text | 按优先级确定:当标志“chosen”已设置时取 “Worked out by the ”,接着是kind wording,接着是“ from “”,接着是first words,接着是“””,接着是当以下至少一项成立:kind为“chain”或kind为“transitive”时为 “ and “”,接着是second words,接着是“””,其余情况为 当kind为“domain”时为 “ and “”,接着是first property,接着是“ has domain ”,接着是first property domain class,接着是“””,其余情况为 当kind为“range”时为 “ and “”,接着是first property,接着是“ has range ”,接着是first property range class,接着是“””,其余情况为 “ and “”,接着是first property,接着是“ is a subproperty of ”,接着是target property,接着是“””,接着是一个句点;其余情况取 空字符串。 ⚠︎ 机械 <!-- rulespeak:reword --> | _Order 23. The conclusion card's provenance line, in the page's wording._ |
| Name | 与 firing ID 相同。 | _Order 1. The application's key._ |

<details open>
<summary>示例数据</summary>

| Rule Enabled ƒ | Kind Wording ƒ | Kind Sort Order ƒ | Target Subject Label ƒ | Target Property Label ƒ | Target Object Text ƒ | Target is Conclusion ƒ | Target Subject Node Key ƒ | Target Object Node Key ƒ | Target First Fired Order Key ƒ | First Words ƒ | Second Words ƒ | First is in Effect ƒ | First Property ƒ | First Property Domain Class ƒ | First Property Range Class ƒ | First Sort Order ƒ | Second is in Effect ƒ | First Holds After Round1 ƒ | Second Holds After Round1 ƒ | First Holds After Round2 ƒ | Second Holds After Round2 ƒ | First Holds ƒ | Second Holds ƒ | Target Holds ƒ | Target Property ƒ | Target Property is Out of Ontology ƒ | Applies ƒ | First Snap Position ƒ | Second Snap Position ƒ | Fired in Round1 Unit ƒ | Fired in Round2 Unit ƒ | Fired in Round3 Unit ƒ | Round One Single Fired Unit ƒ | Round One Order Key ƒ | Pending Unit ƒ | Fired Unit ƒ | Round ƒ | Order Key ƒ | Is Chosen ƒ | Card Text ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | inverse rule | 1 | Sharon | is child of | Randy | — | Sharon | Randy | 0.0 | Randy is parent of Sharon | — | false | isParentOf | — | — | 100007 | — | — | — | — | — | — | — | — | isChildOf | false | true | 0.0 | — | 0 | 0 | 0 | 0 | 1000071.0 | 0 | 0 | 0 | 10000000.0 | false | — | inverse:Randy\|isParentOf\|Sharon>Sharon\|isChildOf\|Randy |
| true | inverse rule | 1 | Stan | is child of | Randy | true | Stan | Randy | 1000000210000000.0 | Randy is parent of Stan | — | true | isParentOf | — | — | 2 | — | true | — | true | — | true | — | true | isChildOf | false | true | 2.0 | — | 1 | 1 | 1 | 1 | 21.0 | 0 | 1 | 1 | 1000000210000000.0 | true | Worked out by the inverse rule from “Randy is parent of Stan”. | inverse:Randy\|isParentOf\|Stan>Stan\|isChildOf\|Randy |
| true | inverse rule | 1 | Shelly | is child of | Randy | true | Shelly | Randy | 1000000310000000.0 | Randy is parent of Shelly | — | true | isParentOf | — | — | 3 | — | true | — | true | — | true | — | true | isChildOf | false | true | 3.0 | — | 1 | 1 | 1 | 1 | 31.0 | 0 | 1 | 1 | 1000000310000000.0 | true | Worked out by the inverse rule from “Randy is parent of Shelly”. | inverse:Randy\|isParentOf\|Shelly>Shelly\|isChildOf\|Randy |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Disjoint Check** | Every pair the disjointness rule watches: the same two people linked by two disjoint properties. | — |
| Graph | 一个已定义的属性。 | _The graph._ |
| Rule | 一个已定义的属性。 | _The rule switch._ |
| First | 一个已定义的属性。 | _The first link._ |
| Second | 一个已定义的属性。 | _The disjoint link between the same pair, in the same direction._ |
| Rule Enabled | 当所关联的“rule”是“Enabled”时为真。 | _Order 1. Whether the disjointness rule is on._ |
| First Holds | 当所关联的“first”是“Holds”时为真。 | _Order 16. Whether the first link holds._ |
| Second Holds | 当所关联的“second”是“Holds”时为真。 | _Order 16. Whether the second link holds._ |
| Subject Label | 取自所关联的“first”。 | _Order 2. The person recorded with both links._ |
| Object Label | 取自所关联的“first”。 | _Order 2. The other person._ |
| Violation Unit | 按优先级确定:当以下全部成立:标志“rule enabled”已设置、标志“first holds”已设置,且标志“second holds”已设置时取 1;其余情况取 0。 | _Order 17. 1 when both links hold._ |
| Alarm Text | 按优先级确定:当violation unit为1时取 “Contradiction found. ”,接着是subject label,接着是“ is recorded as both parent and spouse of ”,接着是object label,接着是“. Check those facts and the selected disjoint rule.”;其余情况取 空字符串。 | _Order 18. The page's contradiction alert, blank when there is none._ |
| Name | 与 disjoint check ID 相同。 | _Order 1. The check's key._ |

<details open>
<summary>示例数据</summary>

| Rule Enabled ƒ | First Holds ƒ | Second Holds ƒ | Subject Label ƒ | Object Label ƒ | Violation Unit ƒ | Alarm Text ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|
| false | — | true | Randy | Sharon | 0 | — | Randy\|isParentOf\|Sharon~isSpouseOf |
| false | true | — | Randy | Stan | 0 | — | Randy\|isParentOf\|Stan~isSpouseOf |
| false | true | — | Randy | Shelly | 0 | — | Randy\|isParentOf\|Shelly~isSpouseOf |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | 一个已定义的属性。 | _The vocabulary's name._ |
| Namespace | 一个已定义的属性。 | _The IRI every term of the vocabulary starts with._ |
| Homepage | 一个已定义的属性。 | _Where the vocabulary is described._ |
| Sort Order | 一个已定义的属性。 | _Position in the list._ |
| Name | 与 label 相同。 | _Order 1. The vocabulary's name._ |

<details open>
<summary>示例数据</summary>

| Label | Namespace | Homepage | Sort Order | Name ƒ |
|---|---|---|---|---|
| Jessica Talisman's explainer model | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/ | 1 | Jessica Talisman's explainer model |
| Schema.org | https://schema.org/ | https://schema.org/ | 2 | Schema.org |
| FOAF (Friend of a Friend) | http://xmlns.com/foaf/0.1/ | http://xmlns.com/foaf/spec/ | 3 | FOAF (Friend of a Friend) |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | 一个已定义的属性。 | _The class or individual of this ontology the link is about; blank when it is about a property._ |
| Property | 一个已定义的属性。 | _The property of this ontology the link is about; blank when it is about a thing._ |
| Relation | 一个已定义的属性。 | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | 一个已定义的属性。 | _The outside vocabulary._ |
| Local Name | 一个已定义的属性。 | _The outside term's name within its vocabulary._ |
| Sort Order | 一个已定义的属性。 | _Position in the list._ |
| Namespace | 取自所关联的“vocabulary”。 | _Order 1. The vocabulary's namespace._ |
| Thing Label | 取自所关联的“thing”。 | _Order 1. The thing's name._ |
| Property Label | 取自所关联的“property”。 | _Order 1. The property's wording._ |
| Curie | 按 vocabulary,接着是“:”,接着是local name 计算。 | _Order 1. The outside term as prefix:name._ |
| Term Label | 按优先级确定:当thing为空时取 property label;其余情况取 thing label。 | _Order 2. The name of the thing or property the link is about._ |
| Name | 按 term label,接着是一个空格,接着是relation,接着是一个空格,接着是curie 计算。 | _Order 3. The link in words._ |

<details open>
<summary>示例数据</summary>

| Relation | Local Name | Sort Order | Namespace ƒ | Thing Label ƒ | Property Label ƒ | Curie ƒ | Term Label ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|---|
| is | Person | 1 | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | Person | — | explainer:Person | Person | Person is explainer:Person |
| is | School | 2 | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | School | — | explainer:School | School | School is explainer:School |
| is | Stan | 3 | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | Stan | — | explainer:Stan | Stan | Stan is explainer:Stan |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Competency Question** | Questions an ontologist would ask of this ontology, written from Talisman's explainer (not from the axioms), each with the answer it expects and the rules it is asked with. orchestration/owl_reasoner.py ask answers them by the engine's values, by HermiT and by SHACL's closed world. | — |
| Question | 一个已定义的属性。 | _The question in words._ |
| Subject | 一个已定义的属性。 | _What the question asks about._ |
| Property | 一个已定义的属性。 | _The link or kind asked about (isA for "is a")._ |
| Object | 一个已定义的属性。 | _The thing or class asked about._ |
| Expected | 一个已定义的属性。 | _The answer an ontologist expects: holds, does-not-hold or not-known (open world: nothing says either way)._ |
| Rules on | 一个已定义的属性。 | _The rules the question is asked with, comma separated (Rules ids): it is asked only when every one is on._ |
| Source | 一个已定义的属性。 | _What in Talisman's explainer the question comes from._ |
| Sort Order | 一个已定义的属性。 | _Position in the list._ |

<details open>
<summary>示例数据</summary>

| Question | Expected | Rules on | Source | Sort Order |
|---|---|---|---|---|
| Is Stan a child of Randy? | holds | inverse | The inverse rule: a parent link read the other way. | 1 |
| Is Sharon Randy's spouse? | holds | symmetric | The symmetric rule: a marriage holds both ways. | 2 |
| Is Kyle Stan's friend? | holds | symmetric | The symmetric rule: a friendship holds both ways. | 3 |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Scenario** | The page's buttons. Each one is a fact baseline, explicit fact changes and rule settings, applied in that order. | — |
| Graph | 一个已定义的属性。 | _The graph._ |
| Label | 一个已定义的属性。 | _The button's text._ |
| Note | 一个已定义的属性。 | _The note shown under the buttons after this one is pressed; blank clears it._ |
| Sort Order | 一个已定义的属性。 | _Position among the buttons._ |
| Button Group | 一个已定义的属性。 | _'stan' for the two imagined changes, 'facts' for the buttons under the fact list._ |
| Is Primary | 当空字符串时为真。 | _Drawn as the filled button._ |
| Fact Baseline | 一个已定义的属性。 | _What happens to every listed fact first: keep, built-in (teaching facts on, others off), built-in-detail, all-off, activate-all (each switched on in list order), or next (the next fact on)._ |
| Layout | 一个已定义的属性。 | _The node layout the graph returns to; blank keeps the current positions._ |
| Clears Selection | 当空字符串时为真。 | _Clears the selected node or line._ |
| Clears Form Message | 当空字符串时为真。 | _Clears the Add fact form's message._ |
| Everyone Leaves | 当空字符串时为真。 | _Every individual leaves the town when this scenario runs (the whole cast, as Leave town did); their facts go with them. Undo brings them back._ |
| Picks Default | 当空字符串时为真。 | _For a template (ButtonGroup reset): whether a pick (a relationship, a rule or a defined class) with no ScenarioPicks row is on or off in it. Blank: the template does not touch the picks. A template lists only what differs from its default, so a relationship added later is in the full town and out of the others without anybody editing the others._ |
| Name | 与 label 相同。 | _Order 1. The button's text._ |
| Graph Has Facts to Add | 当所关联的“graph”具有“Facts to Add”时为真。 | _Order 7. Whether a listed fact can still be added._ |
| Is Available | 当以下至少一项成立:fact baseline不为“next”或标志“graph has facts to add”已设置时为真。 | _Order 8. False only for Add next fact once every listed fact is in effect._ |

<details open>
<summary>示例数据</summary>

| Label | Note | Sort Order | Button Group | Is Primary | Fact Baseline | Layout | Clears Selection | Clears Form Message | Everyone Leaves | Picks Default | Name ƒ | Graph Has Facts to Add ƒ | Is Available ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Move Stan to grade 5 | This imagined change updates Stan’s grade to 5. His identifier, Person statement and family links stay the same. His other selected details are unchanged. | 1 | stan | false | keep | — | true | true | false | — | Move Stan to grade 5 | true | true |
| Stan leaves school | This imagined change clears Stan’s current school details. His identifier, Person statement and family links remain. Removing a current fact does not say that its opposite is true; school history needs dates. | 2 | stan | false | keep | — | true | true | false | — | Stan leaves school | true | true |
| Add next fact | — | 3 | facts | true | next | — | false | false | false | — | Add next fact | true | true |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Scenario Fact Change** | Fact changes a button makes after its baseline. A blank object key matches every listed value of the property. | — |
| Scenario | 一个已定义的属性。 | _The button._ |
| Subject | 一个已定义的属性。 | _The subject whose facts change._ |
| Property | 一个已定义的属性。 | _The property whose facts change._ |
| Object Key | 一个已定义的属性。 | _The object thing's key or the literal value; blank for every listed value._ |
| Action | 一个已定义的属性。 | _'on' switches the fact on as the newest value; 'off' switches it off._ |
| Adds to List | 当空字符串时为真。 | _Adds the fact to the fact list first when it is not listed._ |
| Sort Order | 一个已定义的属性。 | _Order of the change within the button._ |
| Name | 与 scenario fact change ID 相同。 | _Order 1. The change's key._ |

<details open>
<summary>示例数据</summary>

| Object Key | Action | Adds to List | Sort Order | Name ƒ |
|---|---|---|---|---|
| Person | on | true | 1 | stan-grade-five:Stan\|isA\|Person |
| 5 | on | true | 2 | stan-grade-five:Stan\|hasGradeLevel\|5 |
| Person | on | true | 3 | stan-leaves-school:Stan\|isA\|Person |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Scenario Rule Setting** | Rule switches a button sets. | — |
| Scenario | 一个已定义的属性。 | _The button._ |
| Rule | 一个已定义的属性。 | _The rule switch._ |
| Is Enabled | 当空字符串时为真。 | _The state the button puts the switch in._ |
| Name | 与 scenario rule setting ID 相同。 | _Order 1. The setting's key._ |

<details open>
<summary>示例数据</summary>

| Is Enabled | Name ƒ |
|---|---|
| false | reset-original:inverse |
| false | reset-original:symmetric |
| false | reset-original:chain |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Scenario Pick** | What each template of the town's pop-up has on: a relationship, a rule or a defined class per row, beside the template's PicksDefault. Updating a template as a set is editing its rows here. | — |
| Scenario | 一个已定义的属性。 | _The template (a Scenarios row of ButtonGroup reset)._ |
| Pick Kind | 一个已定义的属性。 | _relationship (Pick is a Properties key), rule (a Rules key) or defined (a switch field of the Graphs row: BigSchoolIsOn...)._ |
| Pick | 一个已定义的属性。 | _The key of the pick, by its kind._ |
| Is on | 当空字符串时为真。 | _Whether the template has the pick on. A pick with no row here follows the template's PicksDefault._ |
| Name | 与 scenario pick ID 相同。 | _Order 1. The row's key._ |

<details open>
<summary>示例数据</summary>

| Pick Kind | Pick | Is on | Name ƒ |
|---|---|---|---|
| relationship | isParentOf | true | basic-town:isParentOf |
| relationship | isChildOf | true | basic-town:isChildOf |
| relationship | isSpouseOf | true | basic-town:isSpouseOf |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Scenario Departure** | An individual who leaves the town when a scenario runs. | — |
| Scenario | 一个已定义的属性。 | _The scenario._ |
| Thing | 一个已定义的属性。 | _The individual who leaves the town when the scenario runs (a name, not a link: the row stays when they have gone)._ |
| Name | 与 scenario departure ID 相同。 | _Order 1. The row's key._ |

<details open>
<summary>示例数据</summary>

| Thing | Name ƒ |
|---|---|
| NorthParkHigh | basic-town:NorthParkHigh |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Node Layout** | Node positions in the graph's 380 by 480 drawing, one set per layout. | — |
| Layout | 一个已定义的属性。 | _The layout: 'default' or 'stan-details'._ |
| Node Key | 一个已定义的属性。 | _The node: a thing's key, or literal\|value\|datatype._ |
| X | 一个已定义的属性。 | _Horizontal position._ |
| Y | 一个已定义的属性。 | _Vertical position._ |
| Name | 与 node layout ID 相同。 | _Order 1. The position's key._ |

<details open>
<summary>示例数据</summary>

| Layout | Node Key | X | Y | Name ƒ |
|---|---|---|---|---|
| default | Marvin | 70 | 45 | default:Marvin |
| default | Randy | 195 | 125 | default:Randy |
| default | Sharon | 318 | 55 | default:Sharon |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Layout Slot** | Places for nodes no layout positions, used in turn. | — |
| Sort Order | 一个已定义的属性。 | _Order in which slots are used._ |
| X | 一个已定义的属性。 | _Horizontal position._ |
| Y | 一个已定义的属性。 | _Vertical position._ |
| Name | 与 layout slot ID 相同。 | _Order 1. The slot's key._ |

<details open>
<summary>示例数据</summary>

| Sort Order | X | Y | Name ƒ |
|---|---|---|---|
| 1 | 330 | 135 | slot-1 |
| 2 | 45 | 120 | slot-2 |
| 3 | 330 | 400 | slot-3 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Page Text** | The page's wording, one row per string. {name}-style placeholders are filled by the page. | — |
| Text | 一个已定义的属性。 | _The string._ |
| Name | 与 page text ID 相同。 | _Order 1. The string's key._ |

<details open>
<summary>示例数据</summary>

| Text | Name ƒ |
|---|---|
| South Park Ontology Explainer, on one rulebook | page-title |
| A rulebook rebuild of the explainer by | byline-prefix |
| Jessica Talisman | byline-author |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Engine** | The execution engines the page can be computed by. Each is a build output of this rulebook. | — |
| Label | 一个已定义的属性。 | _The engine's name in the switcher._ |
| Substrate | 一个已定义的属性。 | _The conformance harness's name for this substrate._ |
| Is Default | 当空字符串时为真。 | _The engine a first visit starts on, on every tab; the header then computes every page with the engine picked there._ |
| Description | 一个已定义的属性。 | _What computes the page on this engine._ |
| Sort Order | 一个已定义的属性。 | _Position in the switcher._ |
| Name | 与 label 相同。 | _Order 1. The engine's name._ |

<details open>
<summary>示例数据</summary>

| Label | Substrate | Is Default | Description | Sort Order | Name ƒ |
|---|---|---|---|---|---|
| Postgres views | effortless-postgres | false | Every value is a column of a generated view; the database computes it when the page reads it. | 1 | Postgres views |
| TypeScript | effortless-typescript | true | The generated TypeScript computes every field from the same rows, with no database. | 2 | TypeScript |
| OWL and SHACL rules | effortless-owl | false | The generated ontology and SHACL rules, run over the same rows by a SPARQL engine. | 3 | OWL and SHACL rules |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Rulebook Tool** | What each rulebook tool adds, for each form of the rulebook. The explainer page and the ontology form's editor list the ontology form's tools; the concept form's editor lists the concept form's. The two forms are the same facts, so they list the same tools. | — |
| Label | 一个已定义的属性。 | _The tool's name._ |
| Adds | 一个已定义的属性。 | _What it adds, for this form of the rulebook._ |
| Href | 一个已定义的属性。 | _Where its link goes; 'editor' means this form's running rulebook editor._ |
| Link Text | 一个已定义的属性。 | _The link's text._ |
| Sort Order | 一个已定义的属性。 | _Position in the panel._ |
| Form | 一个已定义的属性。 | _Which form of the rulebook the tool is about: ontology (things, properties, statements) or concept (tables)._ |
| Name | 与 label 相同。 | _Order 1. The tool's name._ |

<details open>
<summary>示例数据</summary>

| Label | Adds | Href | Link Text | Sort Order | Form | Name ƒ |
|---|---|---|---|---|---|---|
| Interchangeable engines | The same page, computed by Postgres views, generated TypeScript or the generated OWL and SHACL rules. Switch with the control above; nothing else changes. | — | — | 1 | ontology | Interchangeable engines |
| Conformance | Every engine's answers for the current facts, compared value by value with the conformance harness's own rule for when two values are equal. | — | — | 2 | ontology | Conformance |
| Explainer | Hover a dotted value for its rule in plain words and its witness: the values it came from, down to the stated facts. | /rulebook-explainer-dag/pages/index.html | Open the explainer | 3 | ontology | Explainer |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Stop** | The line of stops, where the app opens: the forms one rulebook is shown in, in walking order. Every stop is the same page: its own editor on the left, the town's graph on the right. | — |
| Number | 一个已定义的属性。 | _The stop's place in the line, from 1. The line returns to its first stop after its last._ |
| Label | 一个已定义的属性。 | _The stop's name._ |
| Chip Label | 一个已定义的属性。 | _The stop's name in the line of stops in the header, where there is little room._ |
| Shows | 一个已定义的属性。 | _What a reader sees at this stop: the form the rulebook is shown in._ |
| Adds | 一个已定义的属性。 | _What a reader can add at this stop._ |
| Editor Path | 一个已定义的属性。 | _The page of this app the stop shows on its left side: the stop's own editor. The town's graph is on the right of every stop._ |
| Form | 一个已定义的属性。 | _Which form of the rulebook the stop acts on (ontology, concept or sdlaf): the header's engines, tools and files are that form's._ |
| File Kind | 一个已定义的属性。 | _The kind of file the stop sends out and takes back (owl, linkml or excel); blank for a stop that is edited in place or only read._ |
| Opens Alone | 一个已定义的属性。 | _Which side of the stop opens with the whole page, until a reader shares it out in this browser (left or right; blank for both sides). The Graph stop opens on its own left side, her page, because the town's graph on the right is a graph of the same town._ |
| Name | 与 label 相同。 | _Order 1. The stop's name._ |

<details open>
<summary>示例数据</summary>

| Number | Label | Chip Label | Shows | Adds | Editor Path | Form | File Kind | Opens Alone | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|
| 1 | South Park | South Park | A page made for this town, on the same model: South Park Street, where who lives where and who goes to school, on foot or by bus, is worked out in the page from the town's facts. | A person, a marriage, a parent or a school place, on the graph beside it: the street rearranges itself. | /sdlaf-model/street/ | sdlaf | — | — | South Park |
| 2 | Graph | Graph | Talisman's explainer: the cast, the links between them and what follows. | A fact, by the form or by dragging one person onto another; a rule, by its switch. | /v1/index.html?frame=editor | ontology | — | left | Graph |
| 3 | OWL and SHACL | OWL and SHACL | The Turtle an ontologist opens, edited on the page, and the SHACL checks beside it, which are only read. | An axiom or a fact, typed into the text, or into the file in a tool such as Protégé. | /v2/stop-owl.html?frame=editor | ontology | owl | — | OWL and SHACL |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Rulebook Version** | The versions of the rulebook after version 1, one row per version. Version 1 is this rulebook file, what the platform builds; every later version is a Save in the app, kept here, in the app's own database, and never in this file. A database the build loads again from this file has none (Dev's versions go with it); a published stage's database keeps its own. The app reads them from the view and writes the base table, and keeps the table out of the town: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. Make v1 writes a version into the rulebook file as the new version 1. | — |
| Number | 一个已定义的属性。 | _The version's number, 2 or more (version 1 is the rulebook file). A Save whose rows say what a kept version says is that version again and adds no row._ |
| Version Name | 一个已定义的属性。 | _The name the version was saved under; blank when it was given none._ |
| Hash | 一个已定义的属性。 | _SHA-256 of what the version says: every table's fields and stored rows, without the __meta__ rows that only name the version (rulebook-version, version-name). Two versions that say the same have the same hash._ |
| Saved At | 一个已定义的属性。 | _When the version was saved._ |
| Base Number | 一个已定义的属性。 | _The version the rows were changed from when this one was saved._ |
| Engine | 一个已定义的属性。 | _The engine the town was computed by when this version was saved (an Engines row): the engine it runs on when it is opened again, unless another is picked. Blank on a version saved before this was kept: it then runs on the default engine._ |
| Town | 一个已定义的属性。 | _The town this is a version of (a Towns row), when the site keeps towns for the people who sign in: Number then counts within that town. Blank: a version of the site's own one town._ |
| Is Template | 当空字符串时为真。 | _Whether this version is offered to everybody as a template to start a new town from. Only an admin marks one._ |
| Set Aside At | 一个已定义的属性。 | _Blank while the row is a version. Set when Make v1 made a version the new version 1: the versions kept until then are set aside, not deleted, and the Versions page no longer lists them._ |
| Rows JSON | 一个已定义的属性。 | _The version's stored rows as JSON text: each table's name and its rows, stored fields only._ |
| Name | 按 “v”,接着是number 计算。 | _Order 1. The version as the Versions page names it._ |

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Rulebook Edit** | The edits made to the rows since they were last a saved version, one row per changed row, so that Undo and Redo can take them back and forward change by change. The rows themselves are in the running app (they are the unsaved changes); this is their record, kept in the app's own database beside the versions, and never in this file. A Save, a Discard, a Switch, a file taken in and a database loaded again start the record over. The app reads and writes it with plain SQL and keeps the table out of the town: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. | — |
| Baseline | 一个已定义的属性。 | _The state of the rows this edit was made on (an id the app makes each time the rows become a saved version, are discarded or are loaded again). An edit of another baseline is of no use: its rows are gone._ |
| Change Number | 一个已定义的属性。 | _The number of the change this row is part of. One change by the reader (a row removed, a triple stated, a file taken in) may touch many rows, and Undo and Redo take it back or forward as one._ |
| Step in Change | 一个已定义的属性。 | _The order of this row inside its change._ |
| Table Name | 一个已定义的属性。 | _The table whose row was changed._ |
| Row Key | 一个已定义的属性。 | _The key of the row that was changed._ |
| Before JSON | 一个已定义的属性。 | _The row as it was, as JSON text; blank when the change added it._ |
| After JSON | 一个已定义的属性。 | _The row as it became, as JSON text; blank when the change removed it._ |
| Row Index | 一个已定义的属性。 | _Where the row stands among its table's rows, so that a row taken away comes back in its place._ |
| Is Undone | 当空字符串时为真。 | _True while the change is taken back (it is what Redo does again). A new change drops the ones that are taken back._ |
| Edited At | 一个已定义的属性。 | _When the change was made._ |
| Name | 按 table name,接着是一个空格,接着是row key 计算。 | _Order 1. The row as the list of edits names it._ |

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Table** | One row per table in this rulebook, mirrored from its structure by the Sync step. Security permissions and delivery features point at these rows rather than at bare table names. | — |
| Table Name | 一个已定义的属性。 | _The rulebook table name again, kept as a plain column so it can be displayed and filtered like any other field._ |
| Description | 一个已定义的属性。 | _What this table holds. Copied from the rulebook on first sync and never overwritten afterwards, so edits made here stick._ |
| Is Meta Table | 当空字符串时为真。 | _True when this table exists to serve the editor or a module (an ERB table, a settings bag) rather than the domain. Set by sync._ |
| Is Tenant Scoped | 当空字符串时为真。 | _True when rows of this table belong to one tenant and must be filtered by tenant for every non-exempt role._ |
| Tenant Parent Table | 一个已定义的属性。 | _For a tenant-scoped table with no tenant column of its own: the parent table the tenant is reached through._ |
| Tenant Parent Field | 一个已定义的属性。 | _The field on this table that points at TenantParentTable, when tenancy is inherited from a parent._ |
| Sort Order | 一个已定义的属性。 | _Display order in lists and reports._ |

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Field** | One row per field of every table in this rulebook, mirrored by the Sync step. Field-level permissions point at these rows. | — |
| ERB Table | 一个已定义的属性。 | _The table this field belongs to._ |
| Field Name | 一个已定义的属性。 | _The field name as it appears in the rulebook schema._ |
| Field Type | 一个已定义的属性。 | _How the value is produced: raw, calculated, lookup, relationship or aggregation. Only raw and relationship fields are real columns on the base table._ |
| Datatype | 一个已定义的属性。 | _The rulebook datatype: string, integer, number, boolean, datetime._ |
| Is Primary Key | 当空字符串时为真。 | _True for the field that identifies a row of its table._ |
| Description | 一个已定义的属性。 | _What this field means. Copied from the rulebook on first sync and never overwritten afterwards._ |

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Role** | A named role that users hold. Its default CRUD and default row filter apply to every table unless an ERBRoleTablePermissions row overrides them. Each role becomes a database role and gets its own schema of permitted views. | — |
| Title | 一个已定义的属性。 | _Human-readable name shown in the editor._ |
| Description | 一个已定义的属性。 | _What this role is for and who typically holds it._ |
| Default CRUD | 一个已定义的属性。 | _Default permissions as any subset of the letters C, R, U and D, for example R or CRUD. Applies to every table with no override._ |
| Default Row Filter | 一个已定义的属性。 | _Default row restriction as a predicate, for example customer_email = {{email}}. Empty means every row. Overridden per table by ERBRoleTablePermissions.RowFilter._ |
| Is Admin Equivalent | 当空字符串时为真。 | _True for a role that bypasses every restriction and sees every table and row._ |
| Is Tenant Exempt | 当空字符串时为真。 | _True for a role allowed to see across tenants; tenant-scoped tables then need no row filter for it._ |
| Sort Order | 一个已定义的属性。 | _Display order._ |

<details open>
<summary>示例数据</summary>

| Title | Description | Default CRUD | Default Row Filter | Is Admin Equivalent | Is Tenant Exempt | Sort Order |
|---|---|---|---|---|---|---|
| Administrator | Sees and changes everything. The project owner holds it. | CRUD | — | true | true | 1 |
| Reader | A visitor who explores the ontology, adds facts and switches rules to see what follows. | CRUD | — | false | false | 2 |
| Ontology editor | The person who keeps the cast, facts and rules up to date. | CRUD | — | false | false | 3 |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB User** | The people and service accounts that sign in to the application, each holding one role. Identity helpers can resolve a signed-in user to a row here by email or external id. | — |
| Email Address | 一个已定义的属性。 | _The email address the user signs in with. Unique._ |
| Display Name | 一个已定义的属性。 | _Name shown in the application._ |
| ERB Role | 一个已定义的属性。 | _The role this user holds._ |
| External User ID | 一个已定义的属性。 | _The subject (sub) claim of the identity provider token, when the application resolves users by id rather than email._ |
| Is Active | 当空字符串时为真。 | _False disables the account without deleting its history._ |

<details open>
<summary>示例数据</summary>

| Email Address | Display Name | External User ID | Is Active |
|---|---|---|---|
| ej@effortlessapi.com | Ej effortless | — | true |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Role Table Permission** | A per-table override of one role default CRUD and row filter. A table with no row here inherits the role defaults. | — |
| ERB Role | 一个已定义的属性。 | _The role this override belongs to._ |
| ERB Table | 一个已定义的属性。 | _The table being overridden._ |
| CRUD | 一个已定义的属性。 | _Permissions for this table as a subset of C, R, U and D. Empty means no access._ |
| Row Filter | 一个已定义的属性。 | _Row restriction for this table as a predicate; may use {{variable}} placeholders. Empty falls back to the role default filter._ |

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Role Field Permission** | A per-field override for one role, used to hide or protect individual columns such as cost, margin or personal data that the table-level grant would otherwise expose. | — |
| ERB Role | 一个已定义的属性。 | _The role this override belongs to._ |
| ERB Field | 一个已定义的属性。 | _The field being overridden._ |
| CRUD | 一个已定义的属性。 | _Permissions for this field as a subset of C, R, U and D. Omitting R removes the column from the role view; omitting U removes it from the role update grant._ |

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Context Variable** | The identity facts a row filter may refer to as {{name}}. Each becomes a generated helper function app.name() that reads the current transaction token or resolves from other helpers. Seeded with user_id, email and role. | — |
| Datatype | 一个已定义的属性。 | _The value type: string, integer, number or boolean. Drives the cast applied in generated SQL._ |
| Source | 一个已定义的属性。 | _jwt-claim to read a claim from the transaction token, or resolver to compute the value with ResolverSql._ |
| Claim Path | 一个已定义的属性。 | _For jwt-claim: the claim to read, for example email or app_metadata.tenant._ |
| Resolver SQL | 一个已定义的属性。 | _For resolver: a SQL expression returning one value; may call other helpers such as app.email()._ |
| Description | 一个已定义的属性。 | _What this variable represents and where its value ultimately comes from._ |

<details open>
<summary>示例数据</summary>

| Datatype | Source | Claim Path | Resolver SQL | Description |
|---|---|---|---|---|
| string | jwt-claim | sub | — | The identity provider subject of the signed-in user. |
| string | jwt-claim | email | — | The email address of the signed-in user. |
| string | resolver | — | select erb_role from public.vw_erb_users where lower(email_address) = lower(app.email()) limit 1 | The role of the signed-in user, looked up in ERBUsers by email. |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Package** | The commercial packages work is sold in. Every epic and feature routes to one package. | — |
| Title | 一个已定义的属性。 | _Package name shown in the report._ |
| Description | 一个已定义的属性。 | _One or two sentences on what the package gives, shown under its title on the proposal._ |
| Primary Phase | 一个已定义的属性。 | _The build phase this package is mainly delivered in._ |
| Sort Order | 一个已定义的属性。 | _Display order._ |

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Epic** | The large themes user stories are grouped under. Each epic belongs to one package. | — |
| Title | 一个已定义的属性。 | _Epic name shown in the report._ |
| Description | 一个已定义的属性。 | _One line on what the epic covers, shown under its title on the proposal._ |
| Price Adjustment | 一个已定义的属性。 | _The amount the epic itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. An epic priced as a whole carries its price here and its stories 0. Blank is none._ |
| Single Package | 当空字符串时为真。 | _True sells the epic as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. The stories keep their prices as internal bookkeeping; the epic price is their sum plus its PriceAdjustment._ |
| Image URL | 一个已定义的属性。 | _A picture shown with the epic on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Package | 一个已定义的属性。 | _The package this epic is sold as part of._ |
| Sort Order | 一个已定义的属性。 | _Display order within the package._ |

<details open>
<summary>示例数据</summary>

| Title | Description | Price Adjustment | Single Package | Image URL | Sort Order |
|---|---|---|---|---|---|
| Her explainer page | Tab one: the page as it was introduced. Readers see the town as a graph, state a fact, switch rules and are told why a conclusion holds. | — | — | — | 1 |
| The ontology as structured data | Tab two: the same facts, rules and properties as statements and grids an editor can change, instead of text. | — | — | — | 2 |
| The concept view | Tab three: the same ontology shaped conceptually, as tables of people, places and classes with a column for each property. | — | — | — | 3 |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Feature** | A concrete capability within an epic. Stories point at a feature, and the feature routes them to a package. | — |
| Title | 一个已定义的属性。 | _Feature name._ |
| ERB Epic | 一个已定义的属性。 | _The epic this feature belongs to._ |
| ERB Package | 一个已定义的属性。 | _The package this feature is delivered in; blank inherits the epic package._ |
| Sort Order | 一个已定义的属性。 | _Display order within the epic._ |

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Effort Class** | Complexity bands a story is placed in. The weight multiplies acceptance criteria into units of work, so it moves the price. The most demanding band must be named G3. | — |
| Title | 一个已定义的属性。 | _Band name such as Routine or Demanding._ |
| Complexity Weight | 一个已定义的属性。 | _Multiplier applied per acceptance criterion. Must be non-zero for any band a story uses._ |
| Sort Order | 一个已定义的属性。 | _Display order from easiest to hardest._ |

<details open>
<summary>示例数据</summary>

| Title | Complexity Weight | Sort Order |
|---|---|---|
| Routine | 1 | 1 |
| Involved | 1.6 | 2 |
| Demanding | 2.5 | 3 |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Delivery Discipline** | How every quoted price divides across kinds of work. The client-visible shares must sum to 100. | — |
| Title | 一个已定义的属性。 | _Discipline name._ |
| Share Percent | 一个已定义的属性。 | _Percentage of every price attributed to this discipline._ |
| Description | 一个已定义的属性。 | _What this discipline covers._ |
| Client Visible | 当空字符串时为真。 | _False hides the discipline from the client-facing report and from the sum-to-100 check._ |
| Sort Order | 一个已定义的属性。 | _Display order._ |

<details open>
<summary>示例数据</summary>

| Title | Share Percent | Description | Client Visible | Sort Order |
|---|---|---|---|---|
| Build | 70 | Modelling and generation. | true | 1 |
| Assurance | 30 | Testing and acceptance. | true | 2 |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Build Phase** | The phases work is scheduled and priced in. Exactly one phase is the current bid. | — |
| Phase Number | 一个已定义的属性。 | _Ordinal of this phase in the plan._ |
| Title | 一个已定义的属性。 | _Phase name shown in the report._ |
| Description | 一个已定义的属性。 | _One or two sentences on what the phase delivers, shown under its title on the proposal._ |
| Price Adjustment | 一个已定义的属性。 | _The amount the phase itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. A phase priced as a whole carries its price here and its stories 0. Blank is none. Not QuotedPrice, which only suggests story prices._ |
| Single Package | 当空字符串时为真。 | _True sells the phase as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. Its stories and epics keep their prices as internal bookkeeping._ |
| Image URL | 一个已定义的属性。 | _A picture shown with the phase on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| Quoted Price | 一个已定义的属性。 | _The price quoted for this phase, in the currency of the proposal._ |
| Duration Months | 一个已定义的属性。 | _Planned duration in months._ |
| Phase Kind | 一个已定义的属性。 | _fixed-price, time-and-materials or priced-option. Drives the commercial grouping._ |
| Is Current Bid | 当空字符串时为真。 | _True for the single phase this document is asking for._ |

<details open>
<summary>示例数据</summary>

| Phase Number | Title | Description | Price Adjustment | Single Package | Image URL | Quoted Price | Duration Months | Phase Kind | Is Current Bid |
|---|---|---|---|---|---|---|---|---|---|
| 1 | The first release | The South Park ontology as one town you can look at and change from four sides. It starts on the original explainer page, then the same facts become editable statements, concept tables and one cohesive model, and the same town goes out to Excel and back and is edited in the rulebook editor. A change made anywhere shows up on every other tab, and the home tab always keeps the original layout. | — | — | — | — | — | fixed-price | true |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB User Story** | The atom of scope: one selectable piece of work, placed in a phase, an epic, a feature and an effort class. | — |
| Req ID | 一个已定义的属性。 | _The requirement identifier shown to the client, for example ACC-01._ |
| Story Text | 一个已定义的属性。 | _The story in the form: as a role I can do something so that outcome._ |
| Short Title | 一个已定义的属性。 | _What the person gets, in a few words, the line the proposal leads with (for example "My wallet"). Blank shows the story text._ |
| Description | 一个已定义的属性。 | _What the story gives, as the proposal tells it: a sentence or a short paragraph in plain words (Markdown). The story text stays the formal statement._ |
| Image URL | 一个已定义的属性。 | _A picture shown with the story on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Build Phase | 一个已定义的属性。 | _The phase this story is delivered in._ |
| ERB Epic | 一个已定义的属性。 | _The epic this story sits under. Read directly, not inferred through the feature._ |
| ERB Feature | 一个已定义的属性。 | _The feature this story implements._ |
| ERB Effort Class | 一个已定义的属性。 | _The complexity band, chosen by what the work is._ |
| Depends on Story | 一个已定义的属性。 | _A story that must exist before this one. Drives the scope cascade; must be acyclic._ |
| Needs New Rulebook Modelling | 当空字符串时为真。 | _True when delivering this story requires new core modelling in the rulebook._ |
| Spike Coverage Percent | 一个已定义的属性。 | _How much of this story was prototyped before the bid, as a percentage._ |
| Rulebook Gap Note | 一个已定义的属性。 | _The note shown when the story needs new modelling._ |
| Roadblock | 一个已定义的属性。 | _When set, the story is waiting on someone outside the build._ |
| Is in Scope | 当空字符串时为真。 | _False when the customer left this story out of the scope they picked (the feature menu, the report scope selector). Blank counts as in scope. Deselecting a story must deselect everything that depends on it._ |
| ERB Role | 一个已定义的属性。 | _The ERBRoles id of the persona this story serves. The proposal menu groups stories Role, then Epic. A plain id rather than a relationship, so Delivery works with Security off._ |
| Price | 一个已定义的属性。 | _The final price of this story, in the currency of the proposal. A stored number, never derived: an estimate may suggest it, and once it is written here it is the price._ |
| Priority | 一个已定义的属性。 | _Order of importance, 1 first. The proposal menu lists stories in this order within an epic._ |
| Is Offered | 当空字符串时为真。 | _False keeps the story off the proposal menu. Blank counts as offered._ |
| Is Included by Default | 当空字符串时为真。 | _True ticks the story when a prospect first opens the proposal (its prerequisites come with it)._ |
| Is Required | 当空字符串时为真。 | _True makes the story part of the base every pick must include: the prospect cannot untick it, and its prerequisites are required with it. Blank counts as optional._ |

<details open>
<summary>示例数据</summary>

| Req ID | Story Text | Short Title | Description | Image URL | Needs New Rulebook Modelling | Spike Coverage Percent | Rulebook Gap Note | Roadblock | Is in Scope | ERB Role | Price | Priority | Is Offered | Is Included by Default | Is Required |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| US-001 | As a Reader, I can see the people, places and classes as a graph with their links, so that I understand who is related to whom. | See the town as a graph | The first thing a reader sees: every person and place with a portrait, and the stated facts drawn as links between them. | — | — | — | — | — | false | customer | 200 | 1 | true | true | true |
| US-002 | As a Reader, I can state a new fact, so that I see what follows from it. | Add a fact and watch it ripple | A small form to say something new about the cast; the graph updates and anything newly concluded is marked as concluded. | — | — | — | — | — | false | customer | 200 | 2 | true | true | false |
| US-003 | As a Reader, I can switch each rule on or off, so that I see what each rule contributes. | Switch the rules on and off | One switch per rule. Turning one off removes what only it concluded; turning it on brings it back. | — | — | — | — | — | false | customer | 200 | 3 | true | true | true |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Acceptance Criterion** | What is being committed to for a story, one testable statement per row. The unit of pricing and the acceptance ledger. | — |
| ERB User Story | 一个已定义的属性。 | _The story this criterion belongs to._ |
| Criterion | 一个已定义的属性。 | _The testable statement._ |
| Sort Order | 一个已定义的属性。 | _The order criteria are read in._ |
| Depends on Criterion | 一个已定义的属性。 | _A criterion that must pass before this one is meaningful._ |
| Is Accepted | 当空字符串时为真。 | _True once the client has accepted this criterion as met._ |
| Accepted At | 一个已定义的属性。 | _When IsAccepted was last set true. Cleared when the acceptance is withdrawn._ |
| Accepted by | 一个已定义的属性。 | _Who accepted it: an email address or a name. Blank when the editor does not know._ |

<details open>
<summary>示例数据</summary>

| Criterion | Sort Order | Is Accepted | Accepted At | Accepted by |
|---|---|---|---|---|
| Every person and place in the cast appears as a node with a portrait or a label. | 1 | false | — | — |
| Each stated fact is drawn as a labelled link between its two nodes. | 2 | false | — | — |
| The graph fits and is readable on a phone screen 360px wide. | 3 | false | — | — |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Proposal Section** | Your own prose for the proposal, keyed by section. A meta table that drives the document only. | — |
| Section Key | 一个已定义的属性。 | _Which section this targets, for example what-this-is or cost-curve._ |
| Title | 一个已定义的属性。 | _Heading override; blank keeps the shipped heading._ |
| Body | 一个已定义的属性。 | _The prose. Supports **bold**, *italic* and {placeholder} facts._ |
| Mode | 一个已定义的属性。 | _replace, append or prepend; default append._ |
| Sort Order | 一个已定义的属性。 | _Order within a section key._ |
| Client Visible | 当空字符串时为真。 | _False hides this row from the client-facing document._ |

<details open>
<summary>示例数据</summary>

| Section Key | Title | Body | Mode | Sort Order | Client Visible |
|---|---|---|---|---|---|
| masthead | The South Park Ontology Explainer | — | — | 1 | true |
| thesis | One town, four tabs, one set of facts | Start on the original explainer page, then edit the same ontology as statements, as concepts and as one cohesive model, through Excel or in the rulebook editor, and watch every change show up everywhere else. You pick from {{stories}} stories; your pick comes to {{total}}. | — | 2 | true |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Status Snapshot** | The delivery status at one moment, appended whenever acceptance or scope changes, so progress over time is a list of rows (a burn-up), not git archaeology. Counts cover the in-scope stories only. | — |
| Taken At | 一个已定义的属性。 | _When this status was recorded._ |
| ERB Build Phase | 一个已定义的属性。 | _The phase that was the current bid when the snapshot was taken._ |
| Stories in Scope | 一个已定义的属性。 | _How many stories were in scope._ |
| Criteria Total | 一个已定义的属性。 | _Acceptance criteria across the in-scope stories._ |
| Criteria Accepted | 一个已定义的属性。 | _Of those, how many were accepted._ |
| Units Total | 一个已定义的属性。 | _Units of work in scope: criteria times their story effort weight._ |
| Units Accepted | 一个已定义的属性。 | _Units of work accepted._ |
| Accepted Percent | 一个已定义的属性。 | _UnitsAccepted as a percentage of UnitsTotal, 0 to 100._ |
| Note | 一个已定义的属性。 | _What changed, for example criterion acc-01-a accepted._ |

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Story Dependency** | One row per prerequisite: the story cannot be delivered without the one it depends on. A story may need several. Together with ERBUserStories.DependsOnStory these edges must stay acyclic; picking a story brings every prerequisite, dropping one takes every dependent. | — |
| ERB User Story | 一个已定义的属性。 | _The story that has the prerequisite._ |
| Depends on Story | 一个已定义的属性。 | _The story it needs first._ |
| Note | 一个已定义的属性。 | _Why the dependency exists, when it is not obvious._ |

<details open>
<summary>示例数据</summary>

| Note |
|---|
| The concept tables are one of the forms that must show a change. |
| The model is one of the forms that must show a change. |
| The concepts it returns are the concept tables. |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Proposal Line** | Proposal lines beyond the stories: a deliverable we build, a service, a licence, maintenance, or a third party cost passed through at cost. Every amount is a stored number. The build total of a pick is its stories plus its one-time build lines; a percent line is a percent of that build total, worked out at pick time. | — |
| Title | 一个已定义的属性。 | _The line as the customer reads it._ |
| Description | 一个已定义的属性。 | _What it covers._ |
| Kind | 一个已定义的属性。 | _build (a deliverable we build: counts toward the build total), service (time-based work such as lab or field-trial support), license, maintenance, pass-through (a third party cost charged at cost: never discounted, shown apart from our price) or other._ |
| Basis | 一个已定义的属性。 | _fixed (Amount), percent (Percent of the picked build total: stories plus one-time build lines) or hourly (Hours times HourlyRate)._ |
| Amount | 一个已定义的属性。 | _The amount of a fixed line._ |
| Percent | 一个已定义的属性。 | _The percent of a percent line, 0 to 100._ |
| Hours | 一个已定义的属性。 | _The hours of an hourly line._ |
| Hourly Rate | 一个已定义的属性。 | _The rate of an hourly line._ |
| Recurrence | 一个已定义的属性。 | _one-time, monthly or yearly._ |
| Yearly Amount | 一个已定义的属性。 | _For a monthly line: what it costs paid a year at a time (500 for a 50 a month line). Set, the customer chooses to pay monthly or yearly; blank, monthly only._ |
| Is Optional | 当空字符串时为真。 | _True lets the customer leave the line out._ |
| Is Included by Default | 当空字符串时为真。 | _For an optional line: true ticks it when the proposal first opens._ |
| Is Estimate | 当空字符串时为真。 | _True when Amount is our estimate of a price someone else sets (a licence, lab fees): shown as an estimate until their quote replaces it._ |
| Line Group | 一个已定义的属性。 | _The heading the line is listed under on the menu, such as Getting to the field or Third-party costs. Blank lists it under its kind._ |
| Sort Order | 一个已定义的属性。 | _Display order._ |

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Discount Tier** | Volume discount tiers. When the discountable total of a pick (every one-time line and story that is not pass-through) reaches MinimumAmount, Percent comes off it; the highest tier reached applies. Recurring and pass-through amounts are never discounted. | — |
| Title | 一个已定义的属性。 | _The tier as the customer reads it._ |
| Minimum Amount | 一个已定义的属性。 | _The discountable total at which the tier starts._ |
| Percent | 一个已定义的属性。 | _The discount, 0 to 100._ |
| Sort Order | 一个已定义的属性。 | _Display order._ |

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **App User** | The people who may sign in. There is no sign-up: a proven email address only gets someone in when it is a row here and IsActive. Roles come from this table, never from a token. Added by the effortless-magic-links seed because the project had no table of people of its own. | — |
| Email Address | 一个已定义的属性。 | _The address the person signs in with. Matched case-blind against the email they prove._ |
| Display Name | 一个已定义的属性。 | _How the app shows this person._ |
| App Role | 一个已定义的属性。 | _What the person may do: a row of AppRoles (admin, member, ...)._ |
| Is Active | 当空字符串时为真。 | _False keeps the row but lets the person in no more, open sessions included._ |
| Name | 与 display name 相同。 | _Order 1. Display label for this person._ |

<details open>
<summary>示例数据</summary>

| Email Address | Display Name | Is Active | Name ƒ |
|---|---|---|---|
| admin@southpark.test | Town Admin | true | Town Admin |
| stan@southpark.test | Stan | true | Stan |
| ej@effortlessapi.com | EJ | true | EJ |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **App Role** | What a signed-in person may be. A person's AppRole points here; policies ask app.has_role('<AppRoleId>'). Added by the effortless-magic-links seed because the project had no roles of its own. | — |
| Title | 一个已定义的属性。 | _How the app shows the role._ |
| Description | 一个已定义的属性。 | _What someone holding it does._ |
| Name | 与 title 相同。 | _Order 1. Display label for this role._ |

<details open>
<summary>示例数据</summary>

| Title | Description | Name ƒ |
|---|---|---|
| Admin | Sees and changes everything, manages who may sign in. | Admin |
| Member | Uses the app. | Member |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Customization** | SQL the rulebook's field model cannot express, carried with the rulebook to Dev and to every published stage (update-effortless-schema.sql). A row named for a lettered file is that file's SQL. | — |
| Name | 一个已定义的属性。 | _The file it becomes (02b-customize-functions.sql, 04b-customize-policies.sql, ...) or the object an override replaces._ |
| Customization Type | 一个已定义的属性。 | _FunctionOverride or SchemaOverride for an override; anything for a named file._ |
| SQL Code | 一个已定义的属性。 | _The SQL._ |
| SQL Target | 一个已定义的属性。 | _Empty or Postgres._ |

<details open>
<summary>示例数据</summary>

| Name | Customization Type | SQL Code | SQL Target |
|---|---|---|---|
| 02b-customize-functions.sql | Custom | -- >>> effortless-magic-links (02b-customize-functions.sql; written by server/magic-links/scripts/install.mjs from magic-links.config.json: change the config and re-run it, never edit here)<br>-- The database half of sign-in (effortless-magic-links). Becomes the seed's block in the<br>-- project's ERBCustomizations row "02b-customize-functions.sql", so it reaches Dev (the build<br>-- seeds postgres/02b-customize-functions.sql from it) and every published stage (the release<br>-- runs it inside update-effortless-schema.sql, as the database owner). Idempotent.<br>--<br>-- The chain: a person proves an email (magic-links, checked by the project's server), the<br>-- server asks auth.issue_session(email) for this app's own session, and every request runs<br>-- inside auth.sign_in(session), which checks it and keeps the claims for that transaction.<br>-- The policies (the 04b block) read app.session().<br>--<br>-- Sessions are HS256 tokens signed with a key that belongs to THIS database: made here on<br>-- first install, kept in auth.ml_key, which no request role can read. A Dev session is worth<br>-- nothing on Production, and there is no key to copy around.<br>--<br>-- Placeholders {{...}} are filled from magic-links.config.json by server/sql.js.<br><br>CREATE SCHEMA IF NOT EXISTS auth;<br>CREATE SCHEMA IF NOT EXISTS app;<br>GRANT USAGE ON SCHEMA auth TO PUBLIC;<br>GRANT USAGE ON SCHEMA app TO PUBLIC;<br><br>CREATE TABLE IF NOT EXISTS auth.ml_key (<br>  id         integer     PRIMARY KEY DEFAULT 1 CHECK (id = 1),<br>  k_ipad     bytea       NOT NULL,<br>  k_opad     bytea       NOT NULL,<br>  created_at timestamptz NOT NULL DEFAULT now()<br>);<br>-- stage = 'live' once a published stage has started against this database. Never undone.<br>CREATE TABLE IF NOT EXISTS auth.ml_settings (<br>  key   text PRIMARY KEY,<br>  value text NOT NULL<br>);<br>REVOKE ALL ON auth.ml_key, auth.ml_settings FROM PUBLIC;<br><br>-- ---------------------------------------------------------------- bytes<br><br>CREATE OR REPLACE FUNCTION auth.ml_xor(b bytea, pad integer) RETURNS bytea<br>LANGUAGE plpgsql IMMUTABLE AS $f$<br>DECLARE out bytea := b; i integer;<br>BEGIN<br>  FOR i IN 0 .. length(b) - 1 LOOP<br>    out := set_byte(out, i, get_byte(b, i) # pad);<br>  END LOOP;<br>  RETURN out;<br>END $f$;<br><br>CREATE OR REPLACE FUNCTION auth.ml_b64url(b bytea) RETURNS text<br>LANGUAGE sql IMMUTABLE AS $f$ SELECT translate(encode(b, 'base64'), E'+/=\n', '-_') $f$;<br><br>CREATE OR REPLACE FUNCTION auth.ml_b64url_decode(p text) RETURNS bytea<br>LANGUAGE sql IMMUTABLE AS $f$<br>  SELECT decode(translate(p, '-_', '+/') \|\| repeat('=', (4 - length(p) % 4) % 4), 'base64')<br>$f$;<br><br>-- The key: 64 random bytes (the SHA-256 block size), stored as the two padded halves HMAC uses.<br>-- gen_random_uuid() is core since Postgres 13 and draws from the strong random source.<br>INSERT INTO auth.ml_key (id, k_ipad, k_opad)<br>SELECT 1, auth.ml_xor(k, 54), auth.ml_xor(k, 92)<br>  FROM (SELECT sha256(convert_to(gen_random_uuid()::text \|\| gen_random_uuid()::text, 'UTF8'))<br>            \|\| sha256(convert_to(gen_random_uuid()::text \|\| gen_random_uuid()::text, 'UTF8')) AS k) s<br>ON CONFLICT (id) DO NOTHING;<br><br>-- HMAC-SHA256(key, msg) = H(k_opad \|\| H(k_ipad \|\| msg)). Only the owner's own functions call it.<br>CREATE OR REPLACE FUNCTION auth.ml_hmac(msg text) RETURNS bytea<br>LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  SELECT sha256(k.k_opad \|\| sha256(k.k_ipad \|\| convert_to(msg, 'UTF8'))) FROM auth.ml_key k WHERE k.id = 1<br>$f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_hmac(text) FROM PUBLIC;<br><br>-- ---------------------------------------------------------------- live or simulated<br><br>CREATE OR REPLACE FUNCTION auth.is_live() RETURNS boolean<br>LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  SELECT coalesce((SELECT s.value = 'live' FROM auth.ml_settings s WHERE s.key = 'stage'), false)<br>$f$;<br><br>-- One way. The project's server calls it when it starts on a published stage.<br>CREATE OR REPLACE FUNCTION auth.go_live() RETURNS void<br>LANGUAGE sql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  INSERT INTO auth.ml_settings (key, value) VALUES ('stage', 'live')<br>  ON CONFLICT (key) DO UPDATE SET value = 'live'<br>$f$;<br><br>-- ---------------------------------------------------------------- the people (the mapping)<br><br>-- One approved person, read through the users view as the owner (row security off, so it<br>-- works before anyone is signed in). Late-bound: a project whose users table has not been<br>-- built yet still installs, and finds nobody.<br>CREATE OR REPLACE FUNCTION auth.ml_user(p_email text, p_key text)<br>RETURNS TABLE (user_key text, email text, name text, active boolean, roles text[], extra jsonb)<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog, public SET row_security = off AS $f$<br>BEGIN<br>  RETURN QUERY<br>  SELECT (u."app_user_id")::text, lower((u."email_address")::text), (u."display_name")::text,<br>         (coalesce(u."is_active", true)), (array_remove(string_to_array(replace(coalesce(u."app_role"::text, ''), ' ', ''), ','), '')), ('{}'::jsonb)<br>    FROM public."vw_app_users" u<br>   WHERE CASE WHEN p_key IS NOT NULL THEN (u."app_user_id")::text = p_key<br>              ELSE lower((u."email_address")::text) = lower(p_email) END<br>   ORDER BY (coalesce(u."is_active", true)) DESC<br>   LIMIT 1;<br>EXCEPTION WHEN undefined_table OR undefined_column THEN<br>  RETURN;<br>END $f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_user(text, text) FROM PUBLIC;<br><br>-- Before any code is sent: is this an approved, active person? Says nothing else.<br>CREATE OR REPLACE FUNCTION auth.email_is_approved(p_email text) RETURNS boolean<br>LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  SELECT coalesce((SELECT u.active FROM auth.ml_user(p_email, NULL) u), false)<br>$f$;<br><br>-- ---------------------------------------------------------------- sessions<br><br>CREATE OR REPLACE FUNCTION auth.ml_sign(claims jsonb) RETURNS text<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>DECLARE input text;<br>BEGIN<br>  input := auth.ml_b64url(convert_to('{"alg":"HS256","typ":"JWT"}', 'UTF8'))<br>        \|\| '.' \|\| auth.ml_b64url(convert_to(claims::text, 'UTF8'));<br>  RETURN input \|\| '.' \|\| auth.ml_b64url(auth.ml_hmac(input));<br>END $f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_sign(jsonb) FROM PUBLIC;<br><br>CREATE OR REPLACE FUNCTION auth.ml_issue(p_email text, p_simulated boolean) RETURNS text<br>LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>DECLARE u record; now_s bigint := floor(extract(epoch FROM clock_timestamp()));<br>BEGIN<br>  IF p_simulated AND auth.is_live() THEN<br>    RAISE EXCEPTION 'magic_links: this database has run real sign-in; simulated users are refused for good';<br>  END IF;<br>  SELECT * INTO u FROM auth.ml_user(p_email, NULL);<br>  IF NOT FOUND OR NOT u.active THEN RETURN NULL; END IF;<br>  RETURN auth.ml_sign(<br>    u.extra<br>    \|\| jsonb_build_object('iss', 'effortless-magic-links', 'sub', u.user_key, 'email', u.email,<br>                          'name', u.name, 'roles', to_jsonb(u.roles), 'role', u.roles[1],<br>                          'iat', now_s, 'exp', now_s + 28800)<br>    \|\| CASE WHEN p_simulated THEN '{"simulated": true}'::jsonb ELSE '{}'::jsonb END);<br>END $f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_issue(text, boolean) FROM PUBLIC;<br><br>-- After the email is proven (the project's server checks the magic-links token). NULL when the<br>-- address is not an approved, active person.<br>CREATE OR REPLACE FUNCTION auth.issue_session(p_email text) RETURNS text<br>LANGUAGE sql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$ SELECT auth.ml_issue(p_email, false) $f$;<br><br>-- Dev's "pick your user": the same session, marked simulated. Refused on a live database.<br>CREATE OR REPLACE FUNCTION auth.issue_simulated_session(p_email text) RETURNS text<br>LANGUAGE sql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$ SELECT auth.ml_issue(p_email, true) $f$;<br><br>-- The claims of a good session, refreshed from the person's row (roles, name, extra claims), or<br>-- NULL: a bad signature, expired, simulated on a live database, or the person is gone or inactive.<br>CREATE OR REPLACE FUNCTION auth.read_session(token text) RETURNS jsonb<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>DECLARE parts text[]; claims jsonb; u record;<br>BEGIN<br>  IF token IS NULL OR token !~ '^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$' THEN RETURN NULL; END IF;<br>  parts := string_to_array(token, '.');<br>  IF auth.ml_b64url(auth.ml_hmac(parts[1] \|\| '.' \|\| parts[2])) <> parts[3] THEN RETURN NULL; END IF;<br>  claims := convert_from(auth.ml_b64url_decode(parts[2]), 'UTF8')::jsonb;<br>  IF coalesce((claims ->> 'exp')::numeric, 0) <= extract(epoch FROM clock_timestamp()) THEN RETURN NULL; END IF;<br>  IF coalesce((claims ->> 'simulated')::boolean, false) AND auth.is_live() THEN RETURN NULL; END IF;<br>  SELECT * INTO u FROM auth.ml_user(NULL, claims ->> 'sub');<br>  IF NOT FOUND OR NOT u.active THEN RETURN NULL; END IF;<br>  RETURN claims \|\| u.extra<br>      \|\| jsonb_build_object('email', u.email, 'name', u.name, 'roles', to_jsonb(u.roles), 'role', u.roles[1]);<br>END $f$;<br><br>-- Every request: BEGIN; SELECT auth.sign_in($session); <the query>; COMMIT.<br>-- Keeps the claims for this transaction (app.jwt, which the editor's generated RBAC helpers read<br>-- too) and, on a connection that row-level security does not hold (a superuser, as in Dev, or the<br>-- tables' owner), switches to ml_app so it does. No SET clause on purpose: one would scope the<br>-- role change to the function.<br>CREATE OR REPLACE FUNCTION auth.sign_in(token text) RETURNS text<br>LANGUAGE plpgsql VOLATILE AS $f$<br>DECLARE c jsonb; unheld boolean;<br>BEGIN<br>  c := auth.read_session(token);<br>  IF c IS NULL THEN<br>    RAISE EXCEPTION 'invalid_session: sign in again' USING ERRCODE = '28000';<br>  END IF;<br>  PERFORM pg_catalog.set_config('app.jwt', c::text, true);<br>  SELECT r.rolsuper OR r.rolbypassrls INTO unheld FROM pg_catalog.pg_roles r WHERE r.rolname = current_user;<br>  IF NOT unheld THEN<br>    unheld := EXISTS (SELECT 1 FROM pg_catalog.pg_class t JOIN pg_catalog.pg_namespace n ON n.oid = t.relnamespace<br>                       WHERE n.nspname = 'public' AND t.relkind IN ('r', 'p') AND t.relowner = (SELECT oid FROM pg_catalog.pg_roles WHERE rolname = current_user));<br>  END IF;<br>  IF unheld THEN<br>    IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_roles WHERE rolname = 'ml_app')<br>       OR NOT pg_catalog.pg_has_role(current_user, 'ml_app', 'MEMBER') THEN<br>      RAISE EXCEPTION 'magic_links: % is not held to row-level security, and there is no ml_app role it may run as', current_user;<br>    END IF;<br>    PERFORM pg_catalog.set_config('role', 'ml_app', true);<br>  END IF;<br>  RETURN c ->> 'email';<br>END $f$;<br><br>-- Code that must act for nobody in particular (a webhook, bookkeeping) on a published stage,<br>-- where the app's connection is held to row-level security: BEGIN; SELECT auth.as_system(); ...<br>CREATE OR REPLACE FUNCTION auth.as_system() RETURNS void<br>LANGUAGE sql VOLATILE AS $f$ SELECT pg_catalog.set_config('app.ml_system', 'on', true) $f$;<br><br>-- Dev's pick-your-user list. Refused on a live database.<br>CREATE OR REPLACE FUNCTION auth.simulated_users()<br>RETURNS TABLE (user_key text, email text, name text, roles text[])<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog, public SET row_security = off AS $f$<br>BEGIN<br>  IF auth.is_live() THEN RAISE EXCEPTION 'magic_links: simulated users are refused on a live database'; END IF;<br>  RETURN QUERY<br>  SELECT (u."app_user_id")::text, lower((u."email_address")::text), (u."display_name")::text, (array_remove(string_to_array(replace(coalesce(u."app_role"::text, ''), ' ', ''), ','), ''))<br>    FROM public."vw_app_users" u<br>   WHERE (coalesce(u."is_active", true)) AND (u."email_address") IS NOT NULL<br>   ORDER BY 4, 3, 2;<br>EXCEPTION WHEN undefined_table OR undefined_column THEN<br>  RETURN;<br>END $f$;<br><br>-- How many active people hold the admin role (the setup screen's "ready to publish").<br>CREATE OR REPLACE FUNCTION auth.admin_count() RETURNS integer<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog, public SET row_security = off AS $f$<br>DECLARE n integer;<br>BEGIN<br>  SELECT count(*) INTO n FROM public."vw_app_users" u<br>   WHERE (coalesce(u."is_active", true)) AND EXISTS (SELECT 1 FROM unnest(array_remove(string_to_array(replace(coalesce(u."app_role"::text, ''), ' ', ''), ','), '')) r WHERE lower(r) = lower('admin'));<br>  RETURN n;<br>EXCEPTION WHEN undefined_table OR undefined_column THEN<br>  RETURN 0;<br>END $f$;<br><br>-- ---------------------------------------------------------------- what policies read<br><br>CREATE OR REPLACE FUNCTION app.session() RETURNS jsonb<br>LANGUAGE sql STABLE AS $f$ SELECT coalesce(nullif(current_setting('app.jwt', true), '')::jsonb, '{}'::jsonb) $f$;<br><br>CREATE OR REPLACE FUNCTION app.is_signed_in() RETURNS boolean<br>LANGUAGE sql STABLE AS $f$ SELECT app.session() ? 'sub' $f$;<br><br>CREATE OR REPLACE FUNCTION app.user_key() RETURNS text<br>LANGUAGE sql STABLE AS $f$ SELECT nullif(app.session() ->> 'sub', '') $f$;<br><br>CREATE OR REPLACE FUNCTION app.jwt_email() RETURNS text<br>LANGUAGE sql STABLE AS $f$ SELECT nullif(app.session() ->> 'email', '') $f$;<br><br>CREATE OR REPLACE FUNCTION app.claim(p_name text) RETURNS text<br>LANGUAGE sql STABLE AS $f$ SELECT app.session() ->> p_name $f$;<br><br>-- The parameter keeps bases' name (required_role): bases' core defines app.has_role too, and CREATE OR REPLACE<br>-- cannot rename a parameter, so on a published stage a different name stops the release.<br>CREATE OR REPLACE FUNCTION app.has_role(required_role text) RETURNS boolean<br>LANGUAGE sql STABLE AS $f$<br>  SELECT EXISTS (SELECT 1 FROM jsonb_array_elements_text(coalesce(app.session() -> 'roles', '[]'::jsonb)) r<br>                  WHERE lower(r) = lower(required_role))<br>$f$;<br><br>CREATE OR REPLACE FUNCTION app.is_admin() RETURNS boolean<br>LANGUAGE sql STABLE AS $f$ SELECT app.has_role('admin') $f$;<br><br>CREATE OR REPLACE FUNCTION app.is_system() RETURNS boolean<br>LANGUAGE sql STABLE AS $f$ SELECT coalesce(current_setting('app.ml_system', true), '') = 'on' $f$;<br>-- <<< effortless-magic-links<br> | Postgres |
| 04b-customize-policies.sql | Custom | -- >>> effortless-magic-links (04b-customize-policies.sql; written by server/magic-links/scripts/install.mjs from magic-links.config.json: change the config and re-run it, never edit here)<br>-- The database enforces (effortless-magic-links). Becomes the seed's block in the project's<br>-- ERBCustomizations row "04b-customize-policies.sql": Dev runs it after every rebuild (the build<br>-- seeds postgres/04b-customize-policies.sql from the row) and every published stage runs it on<br>-- every publish (update-effortless-schema.sql, section 9, as the database owner), so policies a<br>-- rebuild drops come straight back. Idempotent.<br>--<br>--   * Policies apply to every role that is not the tables' owner or a superuser: on a published<br>--     stage that is the app's own connection (<database>_app); in Dev, where the API connects as a<br>--     superuser, auth.sign_in switches to ml_app, made here when this connection may make roles.<br>--   * every table gets ml_require_signed_in, RESTRICTIVE: whatever else a policy says, nobody who<br>--     is not signed in (or system code, auth.as_system) reads or writes a row.<br>--   * a table with no policy of the project's own also gets ml_allow_all, so out of the box any<br>--     signed-in person can do anything. The moment the project writes a policy for a table (any<br>--     name not starting ml_), that default steps aside and never ORs the stricter rule away.<br>--     (effortless_app_all, the platform's own default for the app role, is not the project's.)<br>--   * the people: you read your own row, an admin reads and changes everyone. The roles: anyone<br>--     signed in reads them, an admin changes them.<br>--   * every vw_* view runs as the caller (security_invoker), or it would walk past all of this.<br><br>DO $ml$<br>DECLARE r record; is_super boolean;<br>BEGIN<br>  IF current_setting('server_version_num')::int < 150000 THEN<br>    RAISE EXCEPTION 'effortless-magic-links needs Postgres 15+ (security_invoker views); found %', current_setting('server_version');<br>  END IF;<br><br>  SELECT rolsuper INTO is_super FROM pg_roles WHERE rolname = current_user;<br>  IF is_super AND NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'ml_app') THEN<br>    CREATE ROLE ml_app NOLOGIN;<br>  END IF;<br>  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'ml_app') AND is_super THEN<br>    GRANT USAGE ON SCHEMA public, app, auth TO ml_app;<br>    GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO ml_app;<br>    GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO ml_app;<br>    GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO ml_app;<br>    ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO ml_app;<br>    ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO ml_app;<br>  END IF;<br><br>  FOR r IN SELECT c.relname, c.relkind<br>             FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace<br>            WHERE n.nspname = 'public' AND c.relkind IN ('r', 'p', 'v') LOOP<br>    IF r.relkind = 'v' THEN<br>      EXECUTE format('ALTER VIEW public.%I SET (security_invoker = true)', r.relname);<br>      CONTINUE;<br>    END IF;<br><br>    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_require_signed_in ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_allow_all ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_people_read ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_people_write ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_roles_read ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_roles_write ON public.%I', r.relname);<br><br>    EXECUTE format($p$CREATE POLICY ml_require_signed_in ON public.%I AS RESTRICTIVE FOR ALL<br>      USING ((SELECT app.is_system() OR app.is_signed_in()))<br>      WITH CHECK ((SELECT app.is_system() OR app.is_signed_in()))$p$, r.relname);<br><br>    IF r.relname = 'app_users' THEN<br>      EXECUTE format($p$CREATE POLICY ml_people_read ON public.%I FOR SELECT<br>        USING ((SELECT app.is_system() OR app.is_admin()) OR ("app_user_id"::text = app.user_key()))$p$, r.relname);<br>      EXECUTE format($p$CREATE POLICY ml_people_write ON public.%I FOR ALL<br>        USING ((SELECT app.is_system() OR app.is_admin()))<br>        WITH CHECK ((SELECT app.is_system() OR app.is_admin()))$p$, r.relname);<br>    ELSIF r.relname = NULL THEN<br>      EXECUTE format($p$CREATE POLICY ml_people_read ON public.%I FOR SELECT<br>        USING ((SELECT app.is_system() OR app.is_admin()) OR (false))$p$, r.relname);<br>      EXECUTE format($p$CREATE POLICY ml_people_write ON public.%I FOR ALL<br>        USING ((SELECT app.is_system() OR app.is_admin()))<br>        WITH CHECK ((SELECT app.is_system() OR app.is_admin()))$p$, r.relname);<br>    ELSIF r.relname = 'app_roles' THEN<br>      EXECUTE format('CREATE POLICY ml_roles_read ON public.%I FOR SELECT USING (true)', r.relname);<br>      EXECUTE format($p$CREATE POLICY ml_roles_write ON public.%I FOR ALL<br>        USING ((SELECT app.is_system() OR app.is_admin()))<br>        WITH CHECK ((SELECT app.is_system() OR app.is_admin()))$p$, r.relname);<br>    ELSIF NOT EXISTS (SELECT 1 FROM pg_policies<br>                       WHERE schemaname = 'public' AND tablename = r.relname<br>                         AND policyname NOT LIKE 'ml\_%' AND policyname <> 'effortless_app_all') THEN<br>      EXECUTE format('CREATE POLICY ml_allow_all ON public.%I FOR ALL USING (true) WITH CHECK (true)', r.relname);<br>    END IF;<br>  END LOOP;<br>END $ml$;<br>-- <<< effortless-magic-links<br> | Postgres |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Town** | A person's towns (SAAS-PLAN.md). A town is a list of versions (RulebookVersions rows whose Town is this row): each a snapshot of the whole town at a moment, shown at home as a house. The rows are kept in the site's own database, like RulebookVersions; the rulebook file holds none. | — |
| Name | 与 label 相同。 | _Order 1. The town as it is named._ |
| Label | 一个已定义的属性。 | _The town's name, as its owner sees it at home._ |
| App User | 一个已定义的属性。 | _The person whose town it is (an AppUsers row). Only that person sees it and opens its versions._ |
| Created At | 一个已定义的属性。 | _When the town was made._ |
| Started From | 一个已定义的属性。 | _What the town was started from: the name of the template its first version was copied from._ |

## 2 事实类型

- **firing kind**恰好引用一个**rule**
- **thing**可引用一个**portrait**
- **portrait aliase**恰好引用一个**portrait**
- **property**可引用一个**thing**
- **property axiom**恰好引用一个**firing kind**
- **property axiom**恰好引用一个**property**
- **statement**恰好引用一个**graph**
- **statement**恰好引用一个**thing**
- **statement**恰好引用一个**property**
- **firing**恰好引用一个**firing kind**
- **firing**恰好引用一个**rule**
- **firing**恰好引用一个**statement**
- **disjoint check**恰好引用一个**graph**
- **disjoint check**恰好引用一个**rule**
- **disjoint check**恰好引用一个**statement**
- **vocabulary link**可引用一个**thing**
- **vocabulary link**可引用一个**property**
- **vocabulary link**恰好引用一个**vocabulary**
- **competency question**恰好引用一个**thing**
- **competency question**恰好引用一个**property**
- **scenario**恰好引用一个**graph**
- **scenario fact change**恰好引用一个**scenario**
- **scenario fact change**恰好引用一个**thing**
- **scenario fact change**恰好引用一个**property**
- **scenario rule setting**恰好引用一个**scenario**
- **scenario rule setting**恰好引用一个**rule**
- **scenario pick**恰好引用一个**scenario**
- **scenario departure**恰好引用一个**scenario**
- **rulebook version**可引用一个**engine**
- **rulebook version**可引用一个**town**
- **ERB table**可引用一个**ERB table**
- **ERB field**可引用一个**ERB table**
- **ERB user**可引用一个**ERB role**
- **ERB role table permission**可引用一个**ERB role**
- **ERB role table permission**可引用一个**ERB table**
- **ERB role field permission**可引用一个**ERB role**
- **ERB role field permission**可引用一个**ERB field**
- **ERB package**可引用一个**ERB build phase**
- **ERB epic**可引用一个**ERB package**
- **ERB feature**可引用一个**ERB epic**
- **ERB feature**可引用一个**ERB package**
- **ERB user story**可引用一个**ERB build phase**
- **ERB user story**可引用一个**ERB epic**
- **ERB user story**可引用一个**ERB feature**
- **ERB user story**可引用一个**ERB effort class**
- **ERB user story**可引用一个**ERB user story**
- **ERB acceptance criterion**可引用一个**ERB user story**
- **ERB acceptance criterion**可引用一个**ERB acceptance criterion**
- **ERB status snapshot**可引用一个**ERB build phase**
- **ERB story dependency**可引用一个**ERB user story**
- **app user**可引用一个**app role**
- **town**恰好引用一个**app user**

## 3 操作性规则

_操作性规则陈述业务**强制**、**禁止**或**建议**的内容。结构性规则来自必填字段和
外键;语义规则来自 Constraints 表,每条都依据规则手册已经计算的布尔字段
(在下方定义性规则中以 DR-N 交叉引用)。_

### 结构性约束(来自模式)

- graph**必须**具有label、literal quote、literal type marker、built in source text、user source text、no conclusions text、rounds、big school min size,且street speed,并记录其是“On”与否、其是“On”与否、其是“On”与否、其是“On”与否、其是“On”与否、其是“On”与否、其是“On”与否、其是“On”与否、其是“On”与否、其是“On”与否、其是“On”与否、其是“On”与否、其是“On”与否,且其是“Closed”与否。
- rule**必须**具有label、explanation,且sort order,并记录其是“Enabled”与否且其是“Addition”与否。
- firing kind**必须**恰好引用一个“rule”。
- firing kind**必须**具有wording且sort order。
- thing**必须**具有label、kind,且sort order。
- portrait**必须**具有display name、page、image,且sort order。
- portrait aliase**必须**恰好引用一个“portrait”。
- property**必须**具有label、property kind,且sort order,并记录其是“User Addable”与否、其具有“One Current Value”与否、其是“Symmetric”与否,且其是“Transitive”与否。
- property axiom**必须**恰好引用一个“firing kind”作为其kind。
- property axiom**必须**恰好引用一个“property”。
- property axiom**必须**恰好引用一个“property”作为其first。
- statement**必须**恰好引用一个“graph”。
- statement**必须**恰好引用一个“thing”作为其subject。
- statement**必须**恰好引用一个“property”。
- statement**必须**具有activation seq且sort order,并记录其是“Listed”与否、其是“Built in”与否、其是“Detail”与否,且其是“Stated”与否。
- firing**必须**恰好引用一个“firing kind”作为其kind。
- firing**必须**恰好引用一个“rule”。
- firing**必须**恰好引用一个“statement”作为其target。
- firing**必须**恰好引用一个“statement”作为其first。
- disjoint check**必须**恰好引用一个“graph”。
- disjoint check**必须**恰好引用一个“rule”。
- disjoint check**必须**恰好引用一个“statement”作为其first。
- disjoint check**必须**恰好引用一个“statement”作为其second。
- vocabulary**必须**具有label、namespace,且sort order。
- vocabulary link**必须**恰好引用一个“vocabulary”。
- vocabulary link**必须**具有relation、local name,且sort order。
- competency question**必须**恰好引用一个“thing”作为其subject。
- competency question**必须**恰好引用一个“property”。
- competency question**必须**恰好引用一个“thing”作为其object。
- competency question**必须**具有question、expected、rules on、source,且sort order。
- scenario**必须**恰好引用一个“graph”。
- scenario**必须**具有label、sort order、button group,且fact baseline,并记录其是“Primary”与否、其是“Clears Selection”与否、其是“Clears Form Message”与否,且其是“Everyone Leaves”与否。
- scenario fact change**必须**恰好引用一个“scenario”。
- scenario fact change**必须**恰好引用一个“thing”作为其subject。
- scenario fact change**必须**恰好引用一个“property”。
- scenario fact change**必须**具有action且sort order,并记录其是“Adds to List”与否。
- scenario rule setting**必须**恰好引用一个“scenario”。
- scenario rule setting**必须**恰好引用一个“rule”。
- scenario rule setting**必须**记录其是“Enabled”与否。
- scenario pick**必须**恰好引用一个“scenario”。
- scenario pick**必须**具有pick kind且pick,并记录其是“On”与否。
- scenario departure**必须**恰好引用一个“scenario”。
- scenario departure**必须**具有thing。
- node layout**必须**具有layout、node key、x,且y。
- layout slot**必须**具有sort order、x,且y。
- page text**必须**具有text。
- engine**必须**具有label、substrate、description,且sort order,并记录其是“Default”与否。
- rulebook tool**必须**具有label、adds、sort order,且form。
- stop**必须**具有number、label、chip label、shows、adds、editor path,且form。
- app user**必须**具有email address,并记录其是“Active”与否。
- ERB customization**必须**具有name。
- town**必须**恰好引用一个“app user”。
- town**必须**具有label且created at。

## 4 定义性规则

_所有语句都表达业务领域中的真理;它们既不是过程,也不是命令。避免使用
"当且仅当",改用"仅当",以免把单向必要条件误当作等价关系。
**⚠︎ 机械** 标记表示某条规则的确定性措辞忠实但生硬——
这是可选改写的信号,不是缺陷。_

| ID | 声明式规则 |
|----|------------------|
| **DR-1 Name** | graph的“name”与 label 相同。 |
| **DR-2 Count of Stated Facts** | graph的“count of stated facts”为 与graph相关的所有“statements”的“in effect unit”的总和。 |
| **DR-3 Count of Conclusions** | graph的“count of conclusions”为 与graph相关的所有“statements”的“conclusion unit”的总和。 |
| **DR-4 Count of Violations** | graph的“count of violations”为 与graph相关的所有“disjoint checks”的“violation unit”的总和。 |
| **DR-5 Is Consistent** | 当count of violations为0时,graph被视为“Consistent”。 |
| **DR-6 Count of Pending Conclusions** | graph的“count of pending conclusions”为 与graph相关的所有“statements”的“pending unit”的总和。 |
| **DR-7 Is Complete** | 当count of pending conclusions为0时,graph被视为“Complete”。 |
| **DR-8 Conclusions Message** | Graph的“conclusions message”按以下优先级确定:<br>1. 当count of conclusions为0时,取 no conclusions text;<br>2. 其余情况取 空字符串。 |
| **DR-9 Count of Facts to Add** | graph的“count of facts to add”为 与graph相关的所有“statements”的“listed off unit”的总和。 |
| **DR-10 Has Facts to Add** | 当count of facts to add大于0时,graph被视为具有“Facts to Add”。 |
| **DR-11 Next Fact Sort Order** | graph的“next fact sort order”为 graph的“statements”中是“Listed Off Unit”的“sort order”的最小值。 |
| **DR-12 Max Activation Seq** | graph的“max activation seq”为 与graph相关的所有“statements”的“activation seq”的最大值。 |
| **DR-13 Next Activation Seq** | graph的“next activation seq”按 max activation seq加1 计算。 |
| **DR-14 Max Listed Sort Order** | graph的“max listed sort order”为 graph的“statements”中是“Listed Unit”的“sort order”的最大值。 |
| **DR-15 Next Listed Sort Order** | graph的“next listed sort order”按 max listed sort order加1 计算。 |
| **DR-16 Max Sort Order** | graph的“max sort order”为 与graph相关的所有“statements”的“sort order”的最大值。 |
| **DR-17 Next Candidate Sort Order** | graph的“next candidate sort order”按 max sort order加1 计算。 |
| **DR-18 Name** | rule的“name”与 label 相同。 |
| **DR-19 Name** | firing kind的“name”与 wording 相同。 |
| **DR-20 Rule Enabled** | firing kind的“rule enabled”在所关联的“rule”是“Enabled”时为真。 |
| **DR-21 Portrait Name** | thing的“portrait name”是所关联的“portrait”的“display name”。 |
| **DR-22 Portrait Page** | thing的“portrait page”——取自所关联的“portrait”。 |
| **DR-23 Portrait Image** | thing的“portrait image”——取自所关联的“portrait”。 |
| **DR-24 Name** | thing的“name”与 label 相同。 |
| **DR-25 Node Key** | thing的“node key”与 thing ID 相同。 |
| **DR-26 Count of Children** | thing的“count of children”为 与thing相关的所有“statements”的“parent unit”的总和。 |
| **DR-27 Count of Grandchildren** | thing的“count of grandchildren”为 与thing相关的所有“statements”的“grandparent unit”的总和。 |
| **DR-28 Count of Descendants** | thing的“count of descendants”为 与thing相关的所有“statements”的“ancestor unit”的总和。 |
| **DR-29 Count As Place** | thing的“count as place”为 与thing相关的所有“statements”的“place unit”的总和。 |
| **DR-30 Count As Subject** | thing的“count as subject”为 与thing相关的所有“statements”的“holds unit”的总和。 |
| **DR-31 Count As Object** | thing的“count as object”为 与thing相关的所有“statements”的“holds unit”的总和。 |
| **DR-32 Is in Graph** | 当以下至少一项成立:count as subject大于0或count as object大于0时,thing被视为“In Graph”。 |
| **DR-33 Node Kind** | Thing的“node kind”按以下优先级确定:<br>1. 当kind为空时,取 空字符串;<br>2. 当kind为“class”时,取 “class”;<br>3. 当count as place大于0时,取 “place”;<br>4. 其余情况取 “person”。 |
| **DR-34 Name** | portrait的“name”与 display name 相同。 |
| **DR-35 Name** | portrait aliase的“name”与 portrait alias ID 相同。 |
| **DR-36 Name** | property的“name”与 label 相同。 |
| **DR-37 Name** | property axiom的“name”与 property axiom ID 相同。 |
| **DR-38 Subject Label** | statement的“subject label”——取自所关联的“subject”。 |
| **DR-39 Property Label** | statement的“property label”——取自所关联的“property”。 |
| **DR-40 Object Label** | statement的“object label”——取自所关联的“object thing”。 |
| **DR-41 Property Datatype** | statement的“property datatype”——取自所关联的“property”。 |
| **DR-42 Property Has One Current Value** | statement的“property has one current value”在所关联的“property”具有“One Current Value”时为真。 |
| **DR-43 Property is Out of Ontology** | statement的“property is out of ontology”在所关联的“property”是“Out of Ontology”时为真。 |
| **DR-44 Property Domain Class** | statement的“property domain class”——取自所关联的“property”。 |
| **DR-45 Property Range Class** | statement的“property range class”——取自所关联的“property”。 |
| **DR-46 Literal Quote** | statement的“literal quote”——取自所关联的“graph”。 |
| **DR-47 Literal Type Marker** | statement的“literal type marker”——取自所关联的“graph”。 |
| **DR-48 Built in Source Text** | statement的“built in source text”——取自所关联的“graph”。 |
| **DR-49 User Source Text** | statement的“user source text”——取自所关联的“graph”。 |
| **DR-50 Next Fact Sort Order** | statement的“next fact sort order”——取自所关联的“graph”。 |
| **DR-51 Is Literal** | 当object thing为空时,statement被视为“Literal”。 |
| **DR-52 Object Text** | Statement的“object text”按以下优先级确定:<br>1. 当object thing为空时,取 object value;<br>2. 其余情况取 object label。 |
| **DR-53 Name** | statement的“name”按 subject label,接着是一个空格,接着是property label,接着是一个空格,接着是object text 计算。 |
| **DR-54 Words** | statement的“words”按 subject label,接着是一个空格,接着是property label,接着是一个空格,接着是当object thing为空时为 literal quote,接着是object value,接着是literal quote,接着是literal type marker,接着是property datatype,其余情况为 object label 计算。 ⚠︎ 机械 <!-- rulespeak:reword --> |
| **DR-55 Source** | Statement的“source”按以下优先级确定:<br>1. 当标志“built in”已设置时,取 built in source text;<br>2. 其余情况取 user source text。 |
| **DR-56 Subject Property Key** | statement的“subject property key”按 subject,接着是“|”,接着是property 计算。 |
| **DR-57 Latest Sibling Activation Seq** | statement的“latest sibling activation seq”为 与statement相关的所有“statements”的“activation seq”的最大值。 |
| **DR-58 Is in Effect When Stated** | 当以下全部成立:activation seq大于0且以下至少一项成立:标志“property has one current value”未设置或activation seq为latest sibling activation seq时,statement被视为“In Effect When Stated”。 |
| **DR-59 Is in Effect** | 当以下全部成立:标志“stated”已设置、标志“property is out of ontology”未设置,且以下至少一项成立:标志“property has one current value”未设置或activation seq为latest sibling activation seq时,statement被视为“In Effect”。 |
| **DR-60 Listed Unit** | Statement的“listed unit”按以下优先级确定:<br>1. 当标志“listed”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-61 In Effect Unit** | Statement的“in effect unit”按以下优先级确定:<br>1. 当标志“in effect”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-62 Listed Off Unit** | Statement的“listed off unit”按以下优先级确定:<br>1. 当以下全部成立:标志“listed”已设置且标志“in effect”未设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-63 Is Next to Add** | 当以下全部成立:listed off unit为1且sort order为next fact sort order时,statement被视为“Next to Add”。 |
| **DR-64 Count of Firings in Round1** | statement的“count of firings in round1”为 与statement相关的所有“firings”的“fired in round1 unit”的总和。 |
| **DR-65 Holds After Round1** | 当以下至少一项成立:标志“in effect”已设置或count of firings in round1大于0时,statement被视为满足“After Round1”。 |
| **DR-66 Count of Firings in Round2** | statement的“count of firings in round2”为 与statement相关的所有“firings”的“fired in round2 unit”的总和。 |
| **DR-67 Holds After Round2** | 当以下至少一项成立:标志“in effect”已设置或count of firings in round2大于0时,statement被视为满足“After Round2”。 |
| **DR-68 Count of Firings in Round3** | statement的“count of firings in round3”为 与statement相关的所有“firings”的“fired in round3 unit”的总和。 |
| **DR-69 Holds** | 当以下至少一项成立:标志“in effect”已设置或count of firings in round3大于0时,statement被视为满足“”。 |
| **DR-70 Is Conclusion** | 当以下全部成立:标志“holds”已设置且标志“in effect”未设置时,statement被视为“Conclusion”。 |
| **DR-71 Holds Unit** | Statement的“holds unit”按以下优先级确定:<br>1. 当标志“holds”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-72 Conclusion Unit** | Statement的“conclusion unit”按以下优先级确定:<br>1. 当标志“conclusion”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-73 Concluded Round** | Statement的“concluded round”按以下优先级确定:<br>1. 当标志“in effect”已设置时,取 0;<br>2. 当标志“holds after round1”已设置时,取 1;<br>3. 当标志“holds after round2”已设置时,取 2;<br>4. 当标志“holds”已设置时,取 3;<br>5. 其余情况取 0。 |
| **DR-74 Ancestor Unit** | Statement的“ancestor unit”按以下优先级确定:<br>1. 当以下全部成立:标志“holds”已设置且property为“isAncestorOf”时,取 1;<br>2. 其余情况取 0。 |
| **DR-75 Parent Unit** | Statement的“parent unit”按以下优先级确定:<br>1. 当以下全部成立:标志“holds”已设置且property为“isParentOf”时,取 1;<br>2. 其余情况取 0。 |
| **DR-76 Grandparent Unit** | Statement的“grandparent unit”按以下优先级确定:<br>1. 当以下全部成立:标志“holds”已设置且property为“isGrandparentOf”时,取 1;<br>2. 其余情况取 0。 |
| **DR-77 Place Unit** | Statement的“place unit”按以下优先级确定:<br>1. 当以下全部成立:标志“holds”已设置且property为“attends”时,取 1;<br>2. 其余情况取 0。 |
| **DR-78 First Round One Order Key** | statement的“first round one order key”为 statement的“firings”中是“Round One Single Fired Unit”的“round one order key”的最小值。 |
| **DR-79 Snap Position** | Statement的“snap position”按以下优先级确定:<br>1. 当标志“in effect”已设置时,取 sort order;<br>2. 当first round one order key大于0时,取 100000加first round one order key;<br>3. 当标志“holds”已设置时,取 concluded round乘1000000加sort order;<br>4. 其余情况取 0。 |
| **DR-80 First Fired Order Key** | statement的“first fired order key”为 statement的“firings”中是“Fired Unit”的“order key”的最小值。 |
| **DR-81 Subject Node Key** | statement的“subject node key”与 subject 相同。 |
| **DR-82 Object Node Key** | Statement的“object node key”按以下优先级确定:<br>1. 当object thing为空时,取 “literal|”,接着是object value,接着是“|”,接着是property datatype;<br>2. 其余情况取 object thing。 |
| **DR-83 Object Thing Node Kind** | statement的“object thing node kind”——取自所关联的“object thing”。 |
| **DR-84 Object Node Kind** | Statement的“object node kind”按以下优先级确定:<br>1. 当object thing为空时,取 “value”;<br>2. 其余情况取 object thing node kind。 |
| **DR-85 Object Value Node Label** | statement的“object value node label”——取自所关联的“property”。 |
| **DR-86 Count of Violations As First** | statement的“count of violations as first”为 与statement相关的所有“disjoint checks”的“violation unit”的总和。 |
| **DR-87 Count of Violations As Second** | statement的“count of violations as second”为 与statement相关的所有“disjoint checks”的“violation unit”的总和。 |
| **DR-88 Is in Contradiction** | 当以下至少一项成立:count of violations as first大于0或count of violations as second大于0时,statement被视为“In Contradiction”。 |
| **DR-89 Count of Pending Firings** | statement的“count of pending firings”为 与statement相关的所有“firings”的“pending unit”的总和。 |
| **DR-90 Pending Unit** | Statement的“pending unit”按以下优先级确定:<br>1. 当count of pending firings大于0时,取 1;<br>2. 其余情况取 0。 |
| **DR-91 Rule Enabled** | firing的“rule enabled”在所关联的“rule”是“Enabled”时为真。 |
| **DR-92 Kind Wording** | firing的“kind wording”——取自所关联的“kind”。 |
| **DR-93 Kind Sort Order** | firing的“kind sort order”——取自所关联的“kind”。 |
| **DR-94 Target Subject Label** | firing的“target subject label”——取自所关联的“target”。 |
| **DR-95 Target Property Label** | firing的“target property label”——取自所关联的“target”。 |
| **DR-96 Target Object Text** | firing的“target object text”——取自所关联的“target”。 |
| **DR-97 Target is Conclusion** | firing的“target is conclusion”在所关联的“target”是“Conclusion”时为真。 |
| **DR-98 Target Subject Node Key** | firing的“target subject node key”——取自所关联的“target”。 |
| **DR-99 Target Object Node Key** | firing的“target object node key”——取自所关联的“target”。 |
| **DR-100 Target First Fired Order Key** | firing的“target first fired order key”——取自所关联的“target”。 |
| **DR-101 First Words** | firing的“first words”——取自所关联的“first”。 |
| **DR-102 Second Words** | firing的“second words”——取自所关联的“second”。 |
| **DR-103 First is in Effect** | firing的“first is in effect”在所关联的“first”是“In Effect”时为真。 |
| **DR-104 First Property** | firing的“first property”——取自所关联的“first”。 |
| **DR-105 First Property Domain Class** | firing的“first property domain class”——取自所关联的“first”。 |
| **DR-106 First Property Range Class** | firing的“first property range class”——取自所关联的“first”。 |
| **DR-107 First Sort Order** | firing的“first sort order”——取自所关联的“first”。 |
| **DR-108 Second is in Effect** | firing的“second is in effect”在所关联的“second”是“In Effect”时为真。 |
| **DR-109 First Holds After Round1** | firing的“first holds after round1”在所关联的“first”是“Holds After Round1”时为真。 |
| **DR-110 Second Holds After Round1** | firing的“second holds after round1”在所关联的“second”是“Holds After Round1”时为真。 |
| **DR-111 First Holds After Round2** | firing的“first holds after round2”在所关联的“first”是“Holds After Round2”时为真。 |
| **DR-112 Second Holds After Round2** | firing的“second holds after round2”在所关联的“second”是“Holds After Round2”时为真。 |
| **DR-113 First Holds** | firing的“first holds”在所关联的“first”是“Holds”时为真。 |
| **DR-114 Second Holds** | firing的“second holds”在所关联的“second”是“Holds”时为真。 |
| **DR-115 Target Holds** | firing的“target holds”在所关联的“target”是“Holds”时为真。 |
| **DR-116 Target Property** | firing的“target property”——取自所关联的“target”。 |
| **DR-117 Target Property is Out of Ontology** | firing的“target property is out of ontology”在所关联的“target”是“Out of Ontology”时为真。 |
| **DR-118 Applies** | 当以下全部成立:标志“rule enabled”已设置且标志“target property is out of ontology”未设置时,firing被视为满足“”。 |
| **DR-119 First Snap Position** | firing的“first snap position”——取自所关联的“first”。 |
| **DR-120 Second Snap Position** | firing的“second snap position”——取自所关联的“second”。 |
| **DR-121 Fired in Round1 Unit** | Firing的“fired in round1 unit”按以下优先级确定:<br>1. 当以下全部成立:标志“applies”已设置、标志“first is in effect”已设置,且以下至少一项成立:second为空或标志“second is in effect”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-122 Fired in Round2 Unit** | Firing的“fired in round2 unit”按以下优先级确定:<br>1. 当以下全部成立:标志“applies”已设置、标志“first holds after round1”已设置,且以下至少一项成立:second为空或标志“second holds after round1”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-123 Fired in Round3 Unit** | Firing的“fired in round3 unit”按以下优先级确定:<br>1. 当以下全部成立:标志“applies”已设置、标志“first holds after round2”已设置,且以下至少一项成立:second为空或标志“second holds after round2”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-124 Round One Single Fired Unit** | Firing的“round one single fired unit”按以下优先级确定:<br>1. 当以下全部成立:fired in round1 unit为1且second为空时,取 1;<br>2. 其余情况取 0。 |
| **DR-125 Round One Order Key** | firing的“round one order key”按 first sort order乘10加kind sort order 计算。 |
| **DR-126 Pending Unit** | Firing的“pending unit”按以下优先级确定:<br>1. 当以下全部成立:标志“applies”已设置、标志“first holds”已设置、以下至少一项成立:second为空或标志“second holds”已设置,且标志“target holds”未设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-127 Fired Unit** | firing的“fired unit”与 fired in round3 unit 相同。 |
| **DR-128 Round** | Firing的“round”按以下优先级确定:<br>1. 当fired in round1 unit为1时,取 1;<br>2. 当fired in round2 unit为1时,取 2;<br>3. 当fired in round3 unit为1时,取 3;<br>4. 其余情况取 0。 |
| **DR-129 Order Key** | firing的“order key”按 round乘1000000000000000加first snap position乘100000000加kind sort order乘10000000加当second为空时为 0,其余情况为 second snap position 计算。 |
| **DR-130 Is Chosen** | 当以下全部成立:fired unit为1、标志“target is conclusion”已设置,且order key为target first fired order key时,firing被视为“Chosen”。 |
| **DR-131 Card Text** | Firing的“card text”按以下优先级确定:<br>1. 当标志“chosen”已设置时,取 “Worked out by the ”,接着是kind wording,接着是“ from “”,接着是first words,接着是“””,接着是当以下至少一项成立:kind为“chain”或kind为“transitive”时为 “ and “”,接着是second words,接着是“””,其余情况为 当kind为“domain”时为 “ and “”,接着是first property,接着是“ has domain ”,接着是first property domain class,接着是“””,其余情况为 当kind为“range”时为 “ and “”,接着是first property,接着是“ has range ”,接着是first property range class,接着是“””,其余情况为 “ and “”,接着是first property,接着是“ is a subproperty of ”,接着是target property,接着是“””,接着是一个句点;<br>2. 其余情况取 空字符串。 ⚠︎ 机械 <!-- rulespeak:reword --> |
| **DR-132 Name** | firing的“name”与 firing ID 相同。 |
| **DR-133 Rule Enabled** | disjoint check的“rule enabled”在所关联的“rule”是“Enabled”时为真。 |
| **DR-134 First Holds** | disjoint check的“first holds”在所关联的“first”是“Holds”时为真。 |
| **DR-135 Second Holds** | disjoint check的“second holds”在所关联的“second”是“Holds”时为真。 |
| **DR-136 Subject Label** | disjoint check的“subject label”——取自所关联的“first”。 |
| **DR-137 Object Label** | disjoint check的“object label”——取自所关联的“first”。 |
| **DR-138 Violation Unit** | Disjoint check的“violation unit”按以下优先级确定:<br>1. 当以下全部成立:标志“rule enabled”已设置、标志“first holds”已设置,且标志“second holds”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-139 Alarm Text** | Disjoint check的“alarm text”按以下优先级确定:<br>1. 当violation unit为1时,取 “Contradiction found. ”,接着是subject label,接着是“ is recorded as both parent and spouse of ”,接着是object label,接着是“. Check those facts and the selected disjoint rule.”;<br>2. 其余情况取 空字符串。 |
| **DR-140 Name** | disjoint check的“name”与 disjoint check ID 相同。 |
| **DR-141 Name** | vocabulary的“name”与 label 相同。 |
| **DR-142 Namespace** | vocabulary link的“namespace”——取自所关联的“vocabulary”。 |
| **DR-143 Thing Label** | vocabulary link的“thing label”——取自所关联的“thing”。 |
| **DR-144 Property Label** | vocabulary link的“property label”——取自所关联的“property”。 |
| **DR-145 Curie** | vocabulary link的“curie”按 vocabulary,接着是“:”,接着是local name 计算。 |
| **DR-146 Term Label** | Vocabulary link的“term label”按以下优先级确定:<br>1. 当thing为空时,取 property label;<br>2. 其余情况取 thing label。 |
| **DR-147 Name** | vocabulary link的“name”按 term label,接着是一个空格,接着是relation,接着是一个空格,接着是curie 计算。 |
| **DR-148 Name** | scenario的“name”与 label 相同。 |
| **DR-149 Graph Has Facts to Add** | scenario的“graph has facts to add”在所关联的“graph”具有“Facts to Add”时为真。 |
| **DR-150 Is Available** | 当以下至少一项成立:fact baseline不为“next”或标志“graph has facts to add”已设置时,scenario被视为“Available”。 |
| **DR-151 Name** | scenario fact change的“name”与 scenario fact change ID 相同。 |
| **DR-152 Name** | scenario rule setting的“name”与 scenario rule setting ID 相同。 |
| **DR-153 Name** | scenario pick的“name”与 scenario pick ID 相同。 |
| **DR-154 Name** | scenario departure的“name”与 scenario departure ID 相同。 |
| **DR-155 Name** | node layout的“name”与 node layout ID 相同。 |
| **DR-156 Name** | layout slot的“name”与 layout slot ID 相同。 |
| **DR-157 Name** | page text的“name”与 page text ID 相同。 |
| **DR-158 Name** | engine的“name”与 label 相同。 |
| **DR-159 Name** | rulebook tool的“name”与 label 相同。 |
| **DR-160 Name** | stop的“name”与 label 相同。 |
| **DR-161 Name** | rulebook version的“name”按 “v”,接着是number 计算。 |
| **DR-162 Name** | rulebook edit的“name”按 table name,接着是一个空格,接着是row key 计算。 |
| **DR-163 Name** | app user的“name”与 display name 相同。 |
| **DR-164 Name** | app role的“name”与 title 相同。 |
| **DR-165 Name** | town的“name”与 label 相同。 |

## 5 到模式的可追溯性

_表达式列是规则在 文档 记法中的定义——
与规则手册存储的逻辑相同,只是为业务读者书写。_

| 模式元素 | 类别 | 表达式 |
|----------------|------|------------|
| **Graphs.Name** | 公式 | `Label` |
| **Graphs.CountOfStatedFacts** | 汇总 | `Sum(Statements.InEffectUnit via Graph)` |
| **Graphs.CountOfConclusions** | 汇总 | `Sum(Statements.ConclusionUnit via Graph)` |
| **Graphs.CountOfViolations** | 汇总 | `Sum(DisjointChecks.ViolationUnit via Graph)` |
| **Graphs.IsConsistent** | 公式 | `CountOfViolations = 0` |
| **Graphs.CountOfPendingConclusions** | 汇总 | `Sum(Statements.PendingUnit via Graph)` |
| **Graphs.IsComplete** | 公式 | `CountOfPendingConclusions = 0` |
| **Graphs.ConclusionsMessage** | 公式 | `If(CountOfConclusions = 0, NoConclusionsText, "")` |
| **Graphs.CountOfFactsToAdd** | 汇总 | `Sum(Statements.ListedOffUnit via Graph)` |
| **Graphs.HasFactsToAdd** | 公式 | `CountOfFactsToAdd > 0` |
| **Graphs.NextFactSortOrder** | 汇总 | `Min(Statements.SortOrder via Graph)` |
| **Graphs.MaxActivationSeq** | 汇总 | `Max(Statements.ActivationSeq via Graph)` |
| **Graphs.NextActivationSeq** | 公式 | `MaxActivationSeq + 1` |
| **Graphs.MaxListedSortOrder** | 汇总 | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextListedSortOrder** | 公式 | `MaxListedSortOrder + 1` |
| **Graphs.MaxSortOrder** | 汇总 | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextCandidateSortOrder** | 公式 | `MaxSortOrder + 1` |
| **Rules.Name** | 公式 | `Label` |
| **FiringKinds.Name** | 公式 | `Wording` |
| **FiringKinds.RuleEnabled** | 查找 | `Lookup(Rules.IsEnabled via Rule)` |
| **Things.PortraitName** | 查找 | `Lookup(Portraits.DisplayName via Portrait)` |
| **Things.PortraitPage** | 查找 | `Lookup(Portraits.Page via Portrait)` |
| **Things.PortraitImage** | 查找 | `Lookup(Portraits.Image via Portrait)` |
| **Things.Name** | 公式 | `Label` |
| **Things.NodeKey** | 公式 | `ThingId` |
| **Things.CountOfChildren** | 汇总 | `Sum(Statements.ParentUnit via Subject)` |
| **Things.CountOfGrandchildren** | 汇总 | `Sum(Statements.GrandparentUnit via Subject)` |
| **Things.CountOfDescendants** | 汇总 | `Sum(Statements.AncestorUnit via Subject)` |
| **Things.CountAsPlace** | 汇总 | `Sum(Statements.PlaceUnit via ObjectThing)` |
| **Things.CountAsSubject** | 汇总 | `Sum(Statements.HoldsUnit via Subject)` |
| **Things.CountAsObject** | 汇总 | `Sum(Statements.HoldsUnit via ObjectThing)` |
| **Things.IsInGraph** | 公式 | `Or(CountAsSubject > 0, CountAsObject > 0)` |
| **Things.NodeKind** | 公式 | `If(Kind = "", "", If(Kind = "class", "class", If(CountAsPlace > 0, "place", "person")))` |
| **Portraits.Name** | 公式 | `DisplayName` |
| **PortraitAliases.Name** | 公式 | `PortraitAliasId` |
| **Properties.Name** | 公式 | `Label` |
| **PropertyAxioms.Name** | 公式 | `PropertyAxiomId` |
| **Statements.SubjectLabel** | 查找 | `Lookup(Things.Label via Subject)` |
| **Statements.PropertyLabel** | 查找 | `Lookup(Properties.Label via Property)` |
| **Statements.ObjectLabel** | 查找 | `Lookup(Things.Label via ObjectThing)` |
| **Statements.PropertyDatatype** | 查找 | `Lookup(Properties.Datatype via Property)` |
| **Statements.PropertyHasOneCurrentValue** | 查找 | `Lookup(Properties.HasOneCurrentValue via Property)` |
| **Statements.PropertyIsOutOfOntology** | 查找 | `Lookup(Properties.IsOutOfOntology via Property)` |
| **Statements.PropertyDomainClass** | 查找 | `Lookup(Properties.DomainClass via Property)` |
| **Statements.PropertyRangeClass** | 查找 | `Lookup(Properties.RangeClass via Property)` |
| **Statements.LiteralQuote** | 查找 | `Lookup(Graphs.LiteralQuote via Graph)` |
| **Statements.LiteralTypeMarker** | 查找 | `Lookup(Graphs.LiteralTypeMarker via Graph)` |
| **Statements.BuiltInSourceText** | 查找 | `Lookup(Graphs.BuiltInSourceText via Graph)` |
| **Statements.UserSourceText** | 查找 | `Lookup(Graphs.UserSourceText via Graph)` |
| **Statements.NextFactSortOrder** | 查找 | `Lookup(Graphs.NextFactSortOrder via Graph)` |
| **Statements.IsLiteral** | 公式 | `ObjectThing = ""` |
| **Statements.ObjectText** | 公式 | `If(ObjectThing = "", ObjectValue, ObjectLabel)` |
| **Statements.Name** | 公式 | `Concat(SubjectLabel, " ", PropertyLabel, " ", ObjectText)` |
| **Statements.Words** | 公式 | `Concat(SubjectLabel, " ", PropertyLabel, " ", If(ObjectThing = "", Concat(LiteralQuote, ObjectValue, LiteralQuote, LiteralTypeMarker, PropertyDatatype), ObjectLabel))` |
| **Statements.Source** | 公式 | `If(IsBuiltIn, BuiltInSourceText, UserSourceText)` |
| **Statements.SubjectPropertyKey** | 公式 | `Concat(Subject, "\|", Property)` |
| **Statements.LatestSiblingActivationSeq** | 汇总 | `Max(Statements.ActivationSeq via SubjectPropertyKey)` |
| **Statements.IsInEffectWhenStated** | 公式 | `And(ActivationSeq > 0, Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.IsInEffect** | 公式 | `And(IsStated, Not(PropertyIsOutOfOntology), Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.ListedUnit** | 公式 | `If(IsListed, 1, 0)` |
| **Statements.InEffectUnit** | 公式 | `If(IsInEffect, 1, 0)` |
| **Statements.ListedOffUnit** | 公式 | `If(And(IsListed, Not(IsInEffect)), 1, 0)` |
| **Statements.IsNextToAdd** | 公式 | `And(ListedOffUnit = 1, SortOrder = NextFactSortOrder)` |
| **Statements.CountOfFiringsInRound1** | 汇总 | `Sum(Firings.FiredInRound1Unit via Target)` |
| **Statements.HoldsAfterRound1** | 公式 | `If(Or(IsInEffect, CountOfFiringsInRound1 > 0), True())` |
| **Statements.CountOfFiringsInRound2** | 汇总 | `Sum(Firings.FiredInRound2Unit via Target)` |
| **Statements.HoldsAfterRound2** | 公式 | `If(Or(IsInEffect, CountOfFiringsInRound2 > 0), True())` |
| **Statements.CountOfFiringsInRound3** | 汇总 | `Sum(Firings.FiredInRound3Unit via Target)` |
| **Statements.Holds** | 公式 | `If(Or(IsInEffect, CountOfFiringsInRound3 > 0), True())` |
| **Statements.IsConclusion** | 公式 | `If(And(Holds, Not(IsInEffect)), True())` |
| **Statements.HoldsUnit** | 公式 | `If(Holds, 1, 0)` |
| **Statements.ConclusionUnit** | 公式 | `If(IsConclusion, 1, 0)` |
| **Statements.ConcludedRound** | 公式 | `If(IsInEffect, 0, If(HoldsAfterRound1, 1, If(HoldsAfterRound2, 2, If(Holds, 3, 0))))` |
| **Statements.AncestorUnit** | 公式 | `If(And(Holds, Property = "isAncestorOf"), 1, 0)` |
| **Statements.ParentUnit** | 公式 | `If(And(Holds, Property = "isParentOf"), 1, 0)` |
| **Statements.GrandparentUnit** | 公式 | `If(And(Holds, Property = "isGrandparentOf"), 1, 0)` |
| **Statements.PlaceUnit** | 公式 | `If(And(Holds, Property = "attends"), 1, 0)` |
| **Statements.FirstRoundOneOrderKey** | 汇总 | `Min(Firings.RoundOneOrderKey via Target)` |
| **Statements.SnapPosition** | 公式 | `If(IsInEffect, SortOrder, If(FirstRoundOneOrderKey > 0, 100000 + FirstRoundOneOrderKey, If(Holds, ConcludedRound * 1000000 + SortOrder, 0)))` |
| **Statements.FirstFiredOrderKey** | 汇总 | `Min(Firings.OrderKey via Target)` |
| **Statements.SubjectNodeKey** | 公式 | `Subject` |
| **Statements.ObjectNodeKey** | 公式 | `If(ObjectThing = "", Concat("literal\|", ObjectValue, "\|", PropertyDatatype), ObjectThing)` |
| **Statements.ObjectThingNodeKind** | 查找 | `Lookup(Things.NodeKind via ObjectThing)` |
| **Statements.ObjectNodeKind** | 公式 | `If(ObjectThing = "", "value", ObjectThingNodeKind)` |
| **Statements.ObjectValueNodeLabel** | 查找 | `Lookup(Properties.ValueNodeLabel via Property)` |
| **Statements.CountOfViolationsAsFirst** | 汇总 | `Sum(DisjointChecks.ViolationUnit via First)` |
| **Statements.CountOfViolationsAsSecond** | 汇总 | `Sum(DisjointChecks.ViolationUnit via Second)` |
| **Statements.IsInContradiction** | 公式 | `Or(CountOfViolationsAsFirst > 0, CountOfViolationsAsSecond > 0)` |
| **Statements.CountOfPendingFirings** | 汇总 | `Sum(Firings.PendingUnit via Target)` |
| **Statements.PendingUnit** | 公式 | `If(CountOfPendingFirings > 0, 1, 0)` |
| **Firings.RuleEnabled** | 查找 | `Lookup(Rules.IsEnabled via Rule)` |
| **Firings.KindWording** | 查找 | `Lookup(FiringKinds.Wording via Kind)` |
| **Firings.KindSortOrder** | 查找 | `Lookup(FiringKinds.SortOrder via Kind)` |
| **Firings.TargetSubjectLabel** | 查找 | `Lookup(Statements.SubjectLabel via Target)` |
| **Firings.TargetPropertyLabel** | 查找 | `Lookup(Statements.PropertyLabel via Target)` |
| **Firings.TargetObjectText** | 查找 | `Lookup(Statements.ObjectText via Target)` |
| **Firings.TargetIsConclusion** | 查找 | `Lookup(Statements.IsConclusion via Target)` |
| **Firings.TargetSubjectNodeKey** | 查找 | `Lookup(Statements.SubjectNodeKey via Target)` |
| **Firings.TargetObjectNodeKey** | 查找 | `Lookup(Statements.ObjectNodeKey via Target)` |
| **Firings.TargetFirstFiredOrderKey** | 查找 | `Lookup(Statements.FirstFiredOrderKey via Target)` |
| **Firings.FirstWords** | 查找 | `Lookup(Statements.Words via First)` |
| **Firings.SecondWords** | 查找 | `Lookup(Statements.Words via Second)` |
| **Firings.FirstIsInEffect** | 查找 | `Lookup(Statements.IsInEffect via First)` |
| **Firings.FirstProperty** | 查找 | `Lookup(Statements.Property via First)` |
| **Firings.FirstPropertyDomainClass** | 查找 | `Lookup(Statements.PropertyDomainClass via First)` |
| **Firings.FirstPropertyRangeClass** | 查找 | `Lookup(Statements.PropertyRangeClass via First)` |
| **Firings.FirstSortOrder** | 查找 | `Lookup(Statements.SortOrder via First)` |
| **Firings.SecondIsInEffect** | 查找 | `Lookup(Statements.IsInEffect via Second)` |
| **Firings.FirstHoldsAfterRound1** | 查找 | `Lookup(Statements.HoldsAfterRound1 via First)` |
| **Firings.SecondHoldsAfterRound1** | 查找 | `Lookup(Statements.HoldsAfterRound1 via Second)` |
| **Firings.FirstHoldsAfterRound2** | 查找 | `Lookup(Statements.HoldsAfterRound2 via First)` |
| **Firings.SecondHoldsAfterRound2** | 查找 | `Lookup(Statements.HoldsAfterRound2 via Second)` |
| **Firings.FirstHolds** | 查找 | `Lookup(Statements.Holds via First)` |
| **Firings.SecondHolds** | 查找 | `Lookup(Statements.Holds via Second)` |
| **Firings.TargetHolds** | 查找 | `Lookup(Statements.Holds via Target)` |
| **Firings.TargetProperty** | 查找 | `Lookup(Statements.Property via Target)` |
| **Firings.TargetPropertyIsOutOfOntology** | 查找 | `Lookup(Statements.PropertyIsOutOfOntology via Target)` |
| **Firings.Applies** | 公式 | `And(RuleEnabled, Not(TargetPropertyIsOutOfOntology))` |
| **Firings.FirstSnapPosition** | 查找 | `Lookup(Statements.SnapPosition via First)` |
| **Firings.SecondSnapPosition** | 查找 | `Lookup(Statements.SnapPosition via Second)` |
| **Firings.FiredInRound1Unit** | 公式 | `If(And(Applies, FirstIsInEffect, Or(Second = "", SecondIsInEffect)), 1, 0)` |
| **Firings.FiredInRound2Unit** | 公式 | `If(And(Applies, FirstHoldsAfterRound1, Or(Second = "", SecondHoldsAfterRound1)), 1, 0)` |
| **Firings.FiredInRound3Unit** | 公式 | `If(And(Applies, FirstHoldsAfterRound2, Or(Second = "", SecondHoldsAfterRound2)), 1, 0)` |
| **Firings.RoundOneSingleFiredUnit** | 公式 | `If(And(FiredInRound1Unit = 1, Second = ""), 1, 0)` |
| **Firings.RoundOneOrderKey** | 公式 | `FirstSortOrder * 10 + KindSortOrder` |
| **Firings.PendingUnit** | 公式 | `If(And(Applies, FirstHolds, Or(Second = "", SecondHolds), Not(TargetHolds)), 1, 0)` |
| **Firings.FiredUnit** | 公式 | `FiredInRound3Unit` |
| **Firings.Round** | 公式 | `If(FiredInRound1Unit = 1, 1, If(FiredInRound2Unit = 1, 2, If(FiredInRound3Unit = 1, 3, 0)))` |
| **Firings.OrderKey** | 公式 | `Round * 1000000000000000 + FirstSnapPosition * 100000000 + KindSortOrder * 10000000 + If(Second = "", 0, SecondSnapPosition)` |
| **Firings.IsChosen** | 公式 | `And(FiredUnit = 1, TargetIsConclusion, OrderKey = TargetFirstFiredOrderKey)` |
| **Firings.CardText** | 公式 | `If(IsChosen, Concat("Worked out by the ", KindWording, " from “", FirstWords, "”", If(Or(Kind = "chain", Kind = "transitive"), Concat(" and “", SecondWords, "”"), If(Kind = "domain", Concat(" and “", FirstProperty, " has domain ", FirstPropertyDomainClass, "”"), If(Kind = "range", Concat(" and “", FirstProperty, " has range ", FirstPropertyRangeClass, "”"), If(Kind = "subproperty", Concat(" and “", FirstProperty, " is a subproperty of ", TargetProperty, "”"), "")))), "."), "")` |
| **Firings.Name** | 公式 | `FiringId` |
| **DisjointChecks.RuleEnabled** | 查找 | `Lookup(Rules.IsEnabled via Rule)` |
| **DisjointChecks.FirstHolds** | 查找 | `Lookup(Statements.Holds via First)` |
| **DisjointChecks.SecondHolds** | 查找 | `Lookup(Statements.Holds via Second)` |
| **DisjointChecks.SubjectLabel** | 查找 | `Lookup(Statements.SubjectLabel via First)` |
| **DisjointChecks.ObjectLabel** | 查找 | `Lookup(Statements.ObjectLabel via First)` |
| **DisjointChecks.ViolationUnit** | 公式 | `If(And(RuleEnabled, FirstHolds, SecondHolds), 1, 0)` |
| **DisjointChecks.AlarmText** | 公式 | `If(ViolationUnit = 1, Concat("Contradiction found. ", SubjectLabel, " is recorded as both parent and spouse of ", ObjectLabel, ". Check those facts and the selected disjoint rule."), "")` |
| **DisjointChecks.Name** | 公式 | `DisjointCheckId` |
| **Vocabularies.Name** | 公式 | `Label` |
| **VocabularyLinks.Namespace** | 查找 | `Lookup(Vocabularies.Namespace via Vocabulary)` |
| **VocabularyLinks.ThingLabel** | 查找 | `Lookup(Things.Label via Thing)` |
| **VocabularyLinks.PropertyLabel** | 查找 | `Lookup(Properties.Label via Property)` |
| **VocabularyLinks.Curie** | 公式 | `Concat(Vocabulary, ":", LocalName)` |
| **VocabularyLinks.TermLabel** | 公式 | `If(Thing = "", PropertyLabel, ThingLabel)` |
| **VocabularyLinks.Name** | 公式 | `Concat(TermLabel, " ", Relation, " ", Curie)` |
| **Scenarios.Name** | 公式 | `Label` |
| **Scenarios.GraphHasFactsToAdd** | 查找 | `Lookup(Graphs.HasFactsToAdd via Graph)` |
| **Scenarios.IsAvailable** | 公式 | `Or(FactBaseline <> "next", GraphHasFactsToAdd)` |
| **ScenarioFactChanges.Name** | 公式 | `ScenarioFactChangeId` |
| **ScenarioRuleSettings.Name** | 公式 | `ScenarioRuleSettingId` |
| **ScenarioPicks.Name** | 公式 | `ScenarioPickId` |
| **ScenarioDepartures.Name** | 公式 | `ScenarioDepartureId` |
| **NodeLayouts.Name** | 公式 | `NodeLayoutId` |
| **LayoutSlots.Name** | 公式 | `LayoutSlotId` |
| **PageTexts.Name** | 公式 | `PageTextId` |
| **Engines.Name** | 公式 | `Label` |
| **RulebookTools.Name** | 公式 | `Label` |
| **Stops.Name** | 公式 | `Label` |
| **RulebookVersions.Name** | 公式 | `Concat("v", Number)` |
| **RulebookEdits.Name** | 公式 | `Concat(TableName, " ", RowKey)` |
| **AppUsers.Name** | 公式 | `DisplayName` |
| **AppRoles.Name** | 公式 | `Title` |
| **Towns.Name** | 公式 | `Label` |

---

> **RuleSpeak®**——由 **Ronald G. Ross** 创立、遵循 **SBVR** 约定的声明式业务规则表示法——即将推出。在此之前，本页显示常规文档。 [www.RonRoss.info](https://www.RonRoss.info)
