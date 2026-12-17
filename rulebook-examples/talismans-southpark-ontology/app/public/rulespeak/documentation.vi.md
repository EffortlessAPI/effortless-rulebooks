# 📘 Talisman's South Park ontology explainer — Tài liệu

_Jessica Talisman's South Park Ontology Explainer, as a rulebook: the page's ten facts, five rule switches, property wiring, provenance wording and current-value policy are rows, and every conclusion is a formula. Every rule is applied to everything known, six times over, the way her page's own reasoner loops; the rulebook then counts what a seventh round would add (Graphs.IsComplete), so a conclusion it did not reach is reported and never passed over. This rebuild added two rules (Subproperty, Transitive), the ancestor property and the links to outside vocabularies. Every fact that could hold over the cast is a candidate row; app/lib/candidates.mjs writes the candidates when a thing, value or property is added._

> Các quy tắc nghiệp vụ dạng khai báo, được sinh ra từ bộ quy tắc. Mỗi phát biểu
> dưới đây diễn đạt một sự thật trong lĩnh vực nghiệp vụ — không phải là một thủ tục,
> cũng không phải là một mệnh lệnh. Các công thức của bộ quy tắc là nguồn sự thật duy nhất;
> tài liệu này là cách đọc các công thức đó bằng lời thông thường.

## 1 Từ vựng nghiệp vụ

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Graph** | The explainer page as one graph: its wording variables and its totals. | — |
| Label | Thuộc tính đã được định nghĩa. | _Display name of the graph._ |
| Literal Quote | Thuộc tính đã được định nghĩa. | _The quote mark written around a literal value in a fact's wording._ |
| Literal Type Marker | Thuộc tính đã được định nghĩa. | _The marker written between a literal value and its datatype, as in Turtle._ |
| Built in Source Text | Thuộc tính đã được định nghĩa. | _Source line shown for a fact the page states as a teaching example._ |
| User Source Text | Thuộc tính đã được định nghĩa. | _Source line shown for a fact the reader stated._ |
| No Conclusions Text | Thuộc tính đã được định nghĩa. | _Message shown when the selected facts and rules add no conclusion._ |
| Rounds | Thuộc tính đã được định nghĩa. | _How many times over every rule is applied (tools/set-rounds.py writes the fields of each round and this number)._ |
| Big School Min Size | Thuộc tính đã được định nghĩa. | _How many students a school needs to be a big school (the town reads it: a big school has at least this many). A setting of the world, never a line of code; the town model holds the same number in its Reasoning table._ |
| Big School is on | Đúng khi chuỗi rỗng. | _The town's switch of the defined class Big school; carried to the town's Reasoning.BigSchoolIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Big School Student is on | Đúng khi chuỗi rỗng. | _The town's switch of the defined class At a big school; carried to the town's Reasoning.BigSchoolStudentIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Empty Building is on | Đúng khi chuỗi rỗng. | _The town's switch of the defined class Empty building; carried to the town's Reasoning.EmptyBuildingIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Street Friends Play is on | Đúng khi chuỗi rỗng. | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Juggler is on | Đúng khi chuỗi rỗng. | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Sibling Fights is on | Đúng khi chuỗi rỗng. | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Favorite Color is on | Đúng khi chuỗi rỗng. | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Address is on | Đúng khi chuỗi rỗng. | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Student Cap is on | Đúng khi chuỗi rỗng. | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Go to School is on | Đúng khi chuỗi rỗng. | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Big School is on | Đúng khi chuỗi rỗng. | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street School Bus is on | Đúng khi chuỗi rỗng. | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Empty School is on | Đúng khi chuỗi rỗng. | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Speed | Thuộc tính đã được định nghĩa. | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version._ |
| Street Note is Closed | Đúng khi chuỗi rỗng. | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version._ |
| Name | Có cùng giá trị với trường “label” của chính graph đó. | _Order 1. Display name of the graph._ |
| Count of Stated Facts | Giá trị tổng cộng của trường “in effect unit” trên các statements liên quan đến graph đó. | _Order 5. Facts that are switched on and in effect._ |
| Count of Conclusions | Giá trị tổng cộng của trường “conclusion unit” trên các statements liên quan đến graph đó. | _Order 18. Facts that hold only because an enabled rule concluded them._ |
| Count of Violations | Giá trị tổng cộng của trường “violation unit” trên các disjoint checks liên quan đến graph đó. | _Order 18. Disjointness checks that found both links between the same pair._ |
| Is Consistent | Đúng khi count of violations là 0. | _Order 19. True when no enabled disjointness rule is violated._ |
| Count of Pending Conclusions | Giá trị tổng cộng của trường “pending unit” trên các statements liên quan đến graph đó. | _Order 20. Facts the rules that are on conclude and three rounds did not reach._ |
| Is Complete | Đúng khi count of pending conclusions là 0. | _Order 21. True when nothing is left to conclude: no rule that is on has premises that hold and a conclusion that does not. The facts that hold are then exactly what the stated facts and those rules entail._ |
| Conclusions Message | Được xác định theo thứ tự ưu tiên: no conclusions text nếu count of conclusions là 0; trong mọi trường hợp còn lại, chuỗi rỗng. | _Order 19. The empty-state message for the conclusions panel, blank when there are conclusions._ |
| Count of Facts to Add | Giá trị tổng cộng của trường “listed off unit” trên các statements liên quan đến graph đó. | _Order 5. Listed facts that are not in effect; the Add next fact button is enabled while this is above zero._ |
| Has Facts to Add | Đúng khi count of facts to add lớn hơn 0. | _Order 6. True while some listed fact can still be added._ |
| Next Fact Sort Order | Giá trị nhỏ nhất của trường “sort order” trên các statements liên quan đến graph đó, chỉ tính các bản ghi là “listed off unit”. | _Order 5. List position of the first listed fact that is not in effect._ |
| Max Activation Seq | Giá trị lớn nhất của trường “activation seq” trên các statements liên quan đến graph đó. | _Order 1. Highest activation number used so far._ |
| Next Activation Seq | Được tính bằng max activation seq cộng 1. | _Order 2. The activation number the next switched-on fact takes._ |
| Max Listed Sort Order | Giá trị lớn nhất của trường “sort order” trên các statements liên quan đến graph đó, chỉ tính các bản ghi là “listed unit”. | _Order 2. Highest list position among listed facts._ |
| Next Listed Sort Order | Được tính bằng max listed sort order cộng 1. | _Order 3. The list position a newly added fact takes._ |
| Max Sort Order | Giá trị lớn nhất của trường “sort order” trên các statements liên quan đến graph đó. | _Order 1. Highest sort order of any fact, listed or candidate._ |
| Next Candidate Sort Order | Được tính bằng max sort order cộng 1. | _Order 2. The sort order a new candidate fact, or a fact removed from the list, takes._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Label | Literal Quote | Literal Type Marker | Built in Source Text | User Source Text | No Conclusions Text | Rounds | Big School Min Size | Big School is on | Big School Student is on | Empty Building is on | Street Friends Play is on | Street Juggler is on | Street Sibling Fights is on | Street Favorite Color is on | Street Address is on | Street Student Cap is on | Street Go to School is on | Street Big School is on | Street School Bus is on | Street Empty School is on | Street Speed | Street Note is Closed | Name ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Violations ƒ | Is Consistent ƒ | Count of Pending Conclusions ƒ | Is Complete ƒ | Conclusions Message ƒ | Count of Facts to Add ƒ | Has Facts to Add ƒ | Next Fact Sort Order ƒ | Max Activation Seq ƒ | Next Activation Seq ƒ | Max Listed Sort Order ƒ | Next Listed Sort Order ƒ | Max Sort Order ƒ | Next Candidate Sort Order ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| South Park | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | These facts and selected rules add no further conclusions. Try another fact or rule. | 3 | 2 | true | true | true | true | true | true | true | true | true | true | true | true | true | 2 | true | South Park | 10 | 8 | 0 | true | 0 | true | — | 10 | true | 7 | 23 | 24 | 23 | 24 | 100467 | 100468 |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Rule** | The rule switches: the five of her page, and the two this rebuild added (IsAddition). | — |
| Label | Thuộc tính đã được định nghĩa. | _The rule's name on the page._ |
| Explanation | Thuộc tính đã được định nghĩa. | _The rule's one-line explanation on the page._ |
| Is Enabled | Đúng khi chuỗi rỗng. | _The rule's checkbox._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the rule list._ |
| Is Addition | Đúng khi chuỗi rỗng. | _TRUE for a rule this rebuild added. Her page has the five where it is FALSE, and shows no other._ |
| Name | Có cùng giá trị với trường “label” của chính rule đó. | _Order 1. The rule's name._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Label | Explanation | Is Enabled | Sort Order | Is Addition | Name ƒ |
|---|---|---|---|---|---|
| Inverse | A parent link also gives a child link between the same two people. | true | 1 | false | Inverse |
| Symmetric | A friend link or a spouse link is true for both people. | true | 2 | false | Symmetric |
| Property chain | A parent of a parent is a grandparent. | false | 4 | false | Property chain |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Firing Kind** | The ways a rule can apply. Domain and range belong to one rule but are worded apart; 'disjoint' names the rule the disjointness checks answer to; 'subproperty' and 'transitive' are the two kinds this rebuild added. | — |
| Rule | Thuộc tính đã được định nghĩa. | _The rule switch this kind belongs to._ |
| Wording | Thuộc tính đã được định nghĩa. | _How a conclusion card names the rule, as in 'Worked out by the inverse rule'._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Order in which the page's reasoner tries the kinds for one fact._ |
| Name | Có cùng giá trị với trường “wording” của chính firing kind đó. | _Order 1. The kind's wording._ |
| Rule Enabled | Đúng khi bản ghi liên kết qua trường “rule” là “enabled”. | _Order 1. Whether the owning rule is switched on._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Wording | Sort Order | Name ƒ | Rule Enabled ƒ |
|---|---|---|---|
| inverse rule | 1 | inverse rule | true |
| symmetric rule | 2 | symmetric rule | true |
| property chain rule | 3 | property chain rule | false |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Thing** | Every individual and class the page can draw. | — |
| Label | Thuộc tính đã được định nghĩa. | _The name the page shows._ |
| Kind | Thuộc tính đã được định nghĩa. | _'individual' or 'class'._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the cast._ |
| Portrait | Thuộc tính đã được định nghĩa. | _The portrait drawn for this thing; set when its name matches a portrait alias._ |
| Sub Class of | Thuộc tính đã được định nghĩa. | _For a class: the ThingId of the broader class it is a kind of (rdfs:subClassOf). With the Subclass rule on, a member of this class is concluded to be a member of that one. Blank for an individual, and for a class that is a kind of nothing named here._ |
| Portrait Name | Trường “display name” của bản ghi liên kết qua trường “portrait”. | _Order 1. The name on the portrait's Fandom page._ |
| Portrait Page | Lấy từ bản ghi liên kết qua trường “portrait”. | _Order 1. The Fandom page credited for the portrait._ |
| Portrait Image | Lấy từ bản ghi liên kết qua trường “portrait”. | _Order 1. The original Fandom image._ |
| Name | Có cùng giá trị với trường “label” của chính thing đó. | _Order 1. The thing's name._ |
| Node Key | Có cùng giá trị với trường “thing ID” của chính thing đó. | _Order 1. The key the graph draws this thing under._ |
| Count of Children | Giá trị tổng cộng của trường “parent unit” trên các statements liên quan đến thing đó. | _Order 17. People this thing is a parent of, stated or concluded._ |
| Count of Grandchildren | Giá trị tổng cộng của trường “grandparent unit” trên các statements liên quan đến thing đó. | _Order 17. People this thing is a grandparent of._ |
| Count of Descendants | Giá trị tổng cộng của trường “ancestor unit” trên các statements liên quan đến thing đó. | _Order 17. People this thing is an ancestor of._ |
| Count As Place | Giá trị tổng cộng của trường “place unit” trên các statements liên quan đến thing đó. | _Order 17. Holding attends facts whose object is this thing._ |
| Count As Subject | Giá trị tổng cộng của trường “holds unit” trên các statements liên quan đến thing đó. | _Order 17. Holding facts about this thing._ |
| Count As Object | Giá trị tổng cộng của trường “holds unit” trên các statements liên quan đến thing đó. | _Order 17. Holding facts that point at this thing._ |
| Is in Graph | Đúng khi ít nhất một trong các điều kiện sau đúng: count as subject lớn hơn 0 hoặc count as object lớn hơn 0. | _Order 18. True when the graph draws this thing._ |
| Node Kind | Được xác định theo thứ tự ưu tiên: chuỗi rỗng nếu kind để trống; “class” nếu kind là “class”; “place” nếu count as place lớn hơn 0; trong mọi trường hợp còn lại, “person”. | _Order 18. How the graph draws the thing: a class, a place someone attends, or a person._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Label | Kind | Sort Order | Sub Class of | Portrait Name ƒ | Portrait Page ƒ | Portrait Image ƒ | Name ƒ | Node Key ƒ | Count of Children ƒ | Count of Grandchildren ƒ | Count of Descendants ƒ | Count As Place ƒ | Count As Subject ƒ | Count As Object ƒ | Is in Graph ƒ | Node Kind ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy | individual | 2 | — | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | Randy | Randy | 2 | 0 | 0 | 0 | 3 | 3 | true | person |
| Sharon | individual | 4 | — | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | Sharon | Sharon | 0 | 0 | 0 | 0 | 1 | 1 | true | person |
| Stan | individual | 3 | — | Stan Marsh | https://southpark.fandom.com/wiki/Stan_Marsh | https://static.wikia.nocookie.net/southpark/images/c/c6/Stan-marsh-0.png/revision/latest | Stan | Stan | 0 | 0 | 0 | 0 | 7 | 2 | true | person |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Portrait** | The page's Fandom portraits, including those for characters a reader may add. | — |
| Display Name | Thuộc tính đã được định nghĩa. | _The name on the portrait's Fandom page._ |
| Page | Thuộc tính đã được định nghĩa. | _The Fandom page credited for the portrait._ |
| Image | Thuộc tính đã được định nghĩa. | _The original Fandom image._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the credits._ |
| Name | Có cùng giá trị với trường “display name” của chính portrait đó. | _Order 1. The portrait's name._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Display Name | Page | Image | Sort Order | Name ƒ |
|---|---|---|---|---|
| Marvin Marsh | https://southpark.fandom.com/wiki/Marvin_Marsh | https://static.wikia.nocookie.net/southpark/images/d/db/Marsh-family-grandpa-marsh-w-purple-blanket.png/revision/latest | 1 | Marvin Marsh |
| Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | 2 | Randy Marsh |
| Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | 3 | Sharon Marsh |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Portrait Aliase** | The names a portrait answers to. A new thing whose name matches an alias gets that portrait. | — |
| Portrait | Thuộc tính đã được định nghĩa. | _The portrait this name selects._ |
| Name | Có cùng giá trị với trường “portrait alias ID” của chính portrait aliase đó. | _Order 1. The alias._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ |
|---|
| marvin |
| marvin marsh |
| grandpa marsh |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Property** | The properties, with what the symmetric, transitive, domain and range rules read. Axioms that relate one property to another (inverse, subproperty, chain, disjoint) are rows of PropertyAxioms. Ten are her page's; isAncestorOf was added by this rebuild. | — |
| Label | Thuộc tính đã được định nghĩa. | _The property's wording on the page._ |
| Property Kind | Thuộc tính đã được định nghĩa. | _'object' links two things, 'datatype' links a thing to a value, 'type' states class membership._ |
| Datatype | Thuộc tính đã được định nghĩa. | _The value's XML Schema datatype for a datatype property; blank otherwise._ |
| Is User Addable | Đúng khi chuỗi rỗng. | _Offered in the page's Add fact form._ |
| Has One Current Value | Đúng khi chuỗi rỗng. | _The page keeps one current value per person: switching a value on replaces the earlier one._ |
| Is Symmetric | Đúng khi chuỗi rỗng. | _The symmetric rule makes this link true in both directions._ |
| Is Transitive | Đúng khi chuỗi rỗng. | _The transitive rule carries this link along itself: when A has it to B and B has it to C, A has it to C (owl:TransitiveProperty)._ |
| Is Out of Ontology | Đúng khi chuỗi rỗng. | _The property has been taken out of this town's ontology. Its stated facts are kept but none is in effect: no rule reads them and the pages do not offer it. Blank (as a property added anywhere is) means it is in._ |
| Pick Group | Thuộc tính đã được định nghĩa. | _The group of the town's pop-up this property is listed under (the town's PickGroups table; a property an AI adds leaves it blank and is listed under Other)._ |
| Domain Class | Thuộc tính đã được định nghĩa. | _The class the domain rule gives this property's subject._ |
| Range Class | Thuộc tính đã được định nghĩa. | _The class the range rule gives this property's object._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the Add fact form's property list._ |
| Value Node Label | Thuộc tính đã được định nghĩa. | _The small label under a value node for this property: 'role value' or 'number value'._ |
| Current Value Wording | Thuộc tính đã được định nghĩa. | _How the Add fact form names a replaced value, as in 'Stan now has grade level 5'._ |
| Input Name | Thuộc tính đã được định nghĩa. | _How the integer check names this property's value, as in 'for grade level'._ |
| Record Kind | Thuộc tính đã được định nghĩa. | _The word the current-record summary uses for this property's values: role, grade or school._ |
| Record Order | Thuộc tính đã được định nghĩa. | _Position of this property in the current-record summary._ |
| Name | Có cùng giá trị với trường “label” của chính property đó. | _Order 1. The property's wording._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Label | Property Kind | Datatype | Is User Addable | Has One Current Value | Is Symmetric | Is Transitive | Is Out of Ontology | Pick Group | Sort Order | Value Node Label | Current Value Wording | Input Name | Record Kind | Record Order | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| is parent of | object | — | true | false | false | false | false | family | 1 | — | — | — | — | — | is parent of |
| is child of | object | — | true | false | false | false | false | family | 2 | — | — | — | — | — | is child of |
| is spouse of | object | — | true | false | true | false | false | family | 3 | — | — | — | — | — | is spouse of |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Property Axiom** | Axioms that relate one property to others, as OWL states them: an inverse (owl:inverseOf), a subproperty (rdfs:subPropertyOf), a two-link chain (owl:propertyChainAxiom) or a disjoint pair (owl:propertyDisjointWith). Property is the axiom's subject, as OWL writes it. The candidate generator reads these rows. | — |
| Kind | Thuộc tính đã được định nghĩa. | _inverse, subproperty, chain or disjoint._ |
| Property | Thuộc tính đã được định nghĩa. | _The property the axiom is about: the one inverted, the narrower one of a subproperty, the one a chain derives, or the first of a disjoint pair._ |
| First | Thuộc tính đã được định nghĩa. | _The inverse property, the broader property a subproperty implies, the chain's first link, or the other property of a disjoint pair._ |
| Second | Thuộc tính đã được định nghĩa. | _The chain's second link._ |
| Name | Có cùng giá trị với trường “property axiom ID” của chính property axiom đó. | _Order 1. The axiom's key._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ |
|---|
| inverse:isParentOf |
| disjoint:isParentOf~isSpouseOf |
| inverse:isChildOf |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Statement** | Every fact the page can state or conclude about the cast. A listed fact appears in the page's fact list; the rest are candidates that only a rule can make hold. | — |
| Graph | Thuộc tính đã được định nghĩa. | _The graph the fact belongs to._ |
| Subject | Thuộc tính đã được định nghĩa. | _What the fact describes._ |
| Property | Thuộc tính đã được định nghĩa. | _How the subject connects to the object._ |
| Object Thing | Thuộc tính đã được định nghĩa. | _The related thing, for an object or type property._ |
| Object Value | Thuộc tính đã được định nghĩa. | _The literal value, for a datatype property._ |
| Is Listed | Đúng khi chuỗi rỗng. | _Shown in the page's fact list._ |
| Is Built in | Đúng khi chuỗi rỗng. | _One of the page's teaching facts; the reader cannot remove it._ |
| Is Detail | Đúng khi chuỗi rỗng. | _One of Stan's detail facts that Show Stan's details switches on._ |
| Is Stated | Đúng khi chuỗi rỗng. | _The fact's checkbox._ |
| Activation Seq | Thuộc tính đã được định nghĩa. | _When the fact was last switched on, as a running number; decides which value is current._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the fact list; candidates follow the listed facts._ |
| Subject Label | Lấy từ bản ghi liên kết qua trường “subject”. | _Order 1. The subject's name._ |
| Property Label | Lấy từ bản ghi liên kết qua trường “property”. | _Order 1. The property's wording._ |
| Object Label | Lấy từ bản ghi liên kết qua trường “object thing”. | _Order 1. The object's name, for an object or type property._ |
| Property Datatype | Lấy từ bản ghi liên kết qua trường “property”. | _Order 1. The value's datatype, for a datatype property._ |
| Property Has One Current Value | Đúng khi bản ghi liên kết qua trường “property” có “one current value”. | _Order 1. Whether the property keeps one current value per person._ |
| Property is Out of Ontology | Đúng khi bản ghi liên kết qua trường “property” là “out of ontology”. | _Order 1. Whether the property has been taken out of this town's ontology (Properties.IsOutOfOntology)._ |
| Property Domain Class | Lấy từ bản ghi liên kết qua trường “property”. | _Order 1. The property's domain class._ |
| Property Range Class | Lấy từ bản ghi liên kết qua trường “property”. | _Order 1. The property's range class._ |
| Literal Quote | Lấy từ bản ghi liên kết qua trường “graph”. | _Order 1. The graph's literal quote mark._ |
| Literal Type Marker | Lấy từ bản ghi liên kết qua trường “graph”. | _Order 1. The graph's datatype marker._ |
| Built in Source Text | Lấy từ bản ghi liên kết qua trường “graph”. | _Order 1. The graph's source line for a teaching fact._ |
| User Source Text | Lấy từ bản ghi liên kết qua trường “graph”. | _Order 1. The graph's source line for a reader's fact._ |
| Next Fact Sort Order | Lấy từ bản ghi liên kết qua trường “graph”. | _Order 6. List position of the next fact to add._ |
| Is Literal | Đúng khi object thing để trống. | _Order 1. True when the object is a value rather than a thing._ |
| Object Text | Được xác định theo thứ tự ưu tiên: object value nếu object thing để trống; trong mọi trường hợp còn lại, object label. | _Order 2. The object's name or the value._ |
| Name | Được tính bằng subject label, tiếp theo là dấu cách, tiếp theo là property label, tiếp theo là dấu cách, tiếp theo là object text. | _Order 3. The fact in words._ |
| Words | Được tính bằng subject label, tiếp theo là dấu cách, tiếp theo là property label, tiếp theo là dấu cách, tiếp theo là literal quote, tiếp theo là object value, tiếp theo là literal quote, tiếp theo là literal type marker, tiếp theo là property datatype nếu object thing để trống, trong mọi trường hợp còn lại là object label. ⚠︎ máy móc <!-- rulespeak:reword --> | _Order 2. The fact as a conclusion card quotes it, with a literal written in Turtle form._ |
| Source | Được xác định theo thứ tự ưu tiên: built in source text nếu cờ “built in” được bật; trong mọi trường hợp còn lại, user source text. | _Order 2. Where a listed fact came from._ |
| Subject Property Key | Được tính bằng subject, tiếp theo là “|”, tiếp theo là property. | _Order 1. Groups the values one subject has for one property._ |
| Latest Sibling Activation Seq | Giá trị lớn nhất của trường “activation seq” trên các statements liên quan đến statement đó. | _Order 2. The most recent activation among this subject's values for this property._ |
| Is in Effect When Stated | Đúng khi tất cả các điều kiện sau đều đúng: activation seq lớn hơn 0 và ít nhất một trong các điều kiện sau đúng: cờ “property has one current value” không được bật hoặc activation seq là latest sibling activation seq. | _Order 3. Switched on at some time, and switching it on again puts it in effect with the number it has: its property keeps every value, or it is the most recently switched on of this subject's values for this property. So a fact switched off and back on is the same statement as before (and the rulebook the same version)._ |
| Is in Effect | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated” được bật; cờ “property is out of ontology” không được bật; và ít nhất một trong các điều kiện sau đúng: cờ “property has one current value” không được bật hoặc activation seq là latest sibling activation seq. | _Order 3. Switched on, its property part of the town's ontology and, for a one-value property, the most recently switched-on value. Drawn as a solid line._ |
| Listed Unit | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “listed” được bật; trong mọi trường hợp còn lại, 0. | _Order 1. 1 when the fact is in the fact list._ |
| In Effect Unit | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “in effect” được bật; trong mọi trường hợp còn lại, 0. | _Order 4. 1 when the fact is in effect._ |
| Listed Off Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: cờ “listed” được bật và cờ “in effect” không được bật; trong mọi trường hợp còn lại, 0. | _Order 4. 1 when the fact is listed but not in effect._ |
| Is Next to Add | Đúng khi tất cả các điều kiện sau đều đúng: listed off unit là 1 và sort order là next fact sort order. | _Order 7. The fact the Add next fact button switches on._ |
| Count of Firings in Round1 | Giá trị tổng cộng của trường “fired in round1 unit” trên các firings liên quan đến statement đó. | _Order 6. Rule applications that conclude this fact by the first round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round1 | Đúng khi ít nhất một trong các điều kiện sau đúng: cờ “in effect” được bật hoặc count of firings in round1 lớn hơn 0. | _Order 7. TRUE when the fact is in effect or a rule has concluded it by the end of the first round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round2 | Giá trị tổng cộng của trường “fired in round2 unit” trên các firings liên quan đến statement đó. | _Order 10. Rule applications that conclude this fact by the second round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round2 | Đúng khi ít nhất một trong các điều kiện sau đúng: cờ “in effect” được bật hoặc count of firings in round2 lớn hơn 0. | _Order 11. TRUE when the fact is in effect or a rule has concluded it by the end of the second round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round3 | Giá trị tổng cộng của trường “fired in round3 unit” trên các firings liên quan đến statement đó. | _Order 14. Rule applications that conclude this fact by the third round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds | Đúng khi ít nhất một trong các điều kiện sau đúng: cờ “in effect” được bật hoặc count of firings in round3 lớn hơn 0. | _Order 15. TRUE when in effect or concluded by an enabled rule; the graph draws it. Every rule is applied to everything known, three times over, as her page's own reasoner loops (CountOfFiringsInRound1 to 3); Graphs.IsComplete says whether one more round would add anything. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Is Conclusion | Đúng khi tất cả các điều kiện sau đều đúng: cờ “holds” được bật và cờ “in effect” không được bật. | _Order 16. TRUE when the fact holds only because a rule concluded it; drawn dashed. Blank otherwise: a stated fact is not a conclusion, and a fact nothing concludes is not known (never FALSE)._ |
| Holds Unit | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “holds” được bật; trong mọi trường hợp còn lại, 0. | _Order 16. 1 when the fact holds._ |
| Conclusion Unit | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “conclusion” được bật; trong mọi trường hợp còn lại, 0. | _Order 17. 1 when the fact is a conclusion._ |
| Concluded Round | Được xác định theo thứ tự ưu tiên: 0 nếu cờ “in effect” được bật; 1 nếu cờ “holds after round1” được bật; 2 nếu cờ “holds after round2” được bật; 3 nếu cờ “holds” được bật; trong mọi trường hợp còn lại, 0. | _Order 16. The round in which a rule first concluded this fact; 0 for a fact that is in effect, or not known._ |
| Ancestor Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: cờ “holds” được bật và property là “isAncestorOf”; trong mọi trường hợp còn lại, 0. | _Order 16. 1 for a holding ancestor link._ |
| Parent Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: cờ “holds” được bật và property là “isParentOf”; trong mọi trường hợp còn lại, 0. | _Order 16. 1 for a holding parent link._ |
| Grandparent Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: cờ “holds” được bật và property là “isGrandparentOf”; trong mọi trường hợp còn lại, 0. | _Order 16. 1 for a holding grandparent link._ |
| Place Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: cờ “holds” được bật và property là “attends”; trong mọi trường hợp còn lại, 0. | _Order 16. 1 for a holding attends link._ |
| First Round One Order Key | Giá trị nhỏ nhất của trường “round one order key” trên các firings liên quan đến statement đó, chỉ tính các bản ghi là “round one single fired unit”. | _Order 7. Order key of the first one-premise rule application that concludes this fact from a stated fact, in the first round._ |
| Snap Position | Được xác định theo thứ tự ưu tiên: sort order nếu cờ “in effect” được bật; 100000 cộng first round one order key nếu first round one order key lớn hơn 0; concluded round nhân 1000000 cộng sort order nếu cờ “holds” được bật; trong mọi trường hợp còn lại, 0. | _Order 17. Where the page's reasoner meets this fact as a premise: a stated fact at its list position; a fact a one-premise rule concluded from a stated fact after every stated fact, in the order it was concluded (her page's order); any other conclusion after those, by its round._ |
| First Fired Order Key | Giá trị nhỏ nhất của trường “order key” trên các firings liên quan đến statement đó, chỉ tính các bản ghi là “fired unit”. | _Order 20. Order key of the first rule application that concludes this fact, in the page reasoner's order._ |
| Subject Node Key | Có cùng giá trị với trường “subject” của chính statement đó. | _Order 1. The graph node this fact starts from._ |
| Object Node Key | Được xác định theo thứ tự ưu tiên: “literal|”, tiếp theo là object value, tiếp theo là “|”, tiếp theo là property datatype nếu object thing để trống; trong mọi trường hợp còn lại, object thing. | _Order 2. The graph node this fact points at: the thing, or one node per value and datatype._ |
| Object Thing Node Kind | Lấy từ bản ghi liên kết qua trường “object thing”. | _Order 19. How the graph draws the object thing._ |
| Object Node Kind | Được xác định theo thứ tự ưu tiên: “value” nếu object thing để trống; trong mọi trường hợp còn lại, object thing node kind. | _Order 20. How the graph draws the object: a value, a class, a place or a person._ |
| Object Value Node Label | Lấy từ bản ghi liên kết qua trường “property”. | _Order 1. The small label under a value node._ |
| Count of Violations As First | Giá trị tổng cộng của trường “violation unit” trên các disjoint checks liên quan đến statement đó. | _Order 18. Violated disjointness checks naming this fact first._ |
| Count of Violations As Second | Giá trị tổng cộng của trường “violation unit” trên các disjoint checks liên quan đến statement đó. | _Order 18. Violated disjointness checks naming this fact second._ |
| Is in Contradiction | Đúng khi ít nhất một trong các điều kiện sau đúng: count of violations as first lớn hơn 0 hoặc count of violations as second lớn hơn 0. | _Order 19. Part of a contradiction the disjoint rule found; drawn in the alarm colour._ |
| Count of Pending Firings | Giá trị tổng cộng của trường “pending unit” trên các firings liên quan đến statement đó. | _Order 18. Rule applications whose premises hold while this fact does not: what a further round would conclude._ |
| Pending Unit | Được xác định theo thứ tự ưu tiên: 1 nếu count of pending firings lớn hơn 0; trong mọi trường hợp còn lại, 0. | _Order 19. 1 when the rules that are on conclude this fact, and three rounds did not reach it._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Object Value | Is Listed | Is Built in | Is Detail | Is Stated | Activation Seq | Sort Order | Subject Label ƒ | Property Label ƒ | Object Label ƒ | Property Datatype ƒ | Property Has One Current Value ƒ | Property is Out of Ontology ƒ | Property Domain Class ƒ | Property Range Class ƒ | Literal Quote ƒ | Literal Type Marker ƒ | Built in Source Text ƒ | User Source Text ƒ | Next Fact Sort Order ƒ | Is Literal ƒ | Object Text ƒ | Name ƒ | Words ƒ | Source ƒ | Subject Property Key ƒ | Latest Sibling Activation Seq ƒ | Is in Effect When Stated ƒ | Is in Effect ƒ | Listed Unit ƒ | In Effect Unit ƒ | Listed Off Unit ƒ | Is Next to Add ƒ | Count of Firings in Round1 ƒ | Holds After Round1 ƒ | Count of Firings in Round2 ƒ | Holds After Round2 ƒ | Count of Firings in Round3 ƒ | Holds ƒ | Is Conclusion ƒ | Holds Unit ƒ | Conclusion Unit ƒ | Concluded Round ƒ | Ancestor Unit ƒ | Parent Unit ƒ | Grandparent Unit ƒ | Place Unit ƒ | First Round One Order Key ƒ | Snap Position ƒ | First Fired Order Key ƒ | Subject Node Key ƒ | Object Node Key ƒ | Object Thing Node Kind ƒ | Object Node Kind ƒ | Object Value Node Label ƒ | Count of Violations As First ƒ | Count of Violations As Second ƒ | Is in Contradiction ƒ | Count of Pending Firings ƒ | Pending Unit ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| — | false | false | false | false | 0 | 100007 | Randy | is parent of | Sharon | — | false | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 7 | false | Sharon | Randy is parent of Sharon | Randy is parent of Sharon | Stated by you on this page. | Randy\|isParentOf | 3 | false | false | 0 | 0 | 0 | false | 0 | — | 0 | — | 0 | — | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0.0 | 0.0 | 0.0 | Randy | Sharon | person | person | — | 0 | 0 | false | 0 | 0 |
| — | true | true | false | true | 2 | 2 | Randy | is parent of | Stan | — | false | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 7 | false | Stan | Randy is parent of Stan | Randy is parent of Stan | Stated as a teaching example on this page. | Randy\|isParentOf | 3 | true | true | 1 | 1 | 0 | false | 0 | true | 1 | true | 1 | true | — | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0.0 | 2.0 | 2010002110000000.0 | Randy | Stan | person | person | — | 0 | 0 | false | 0 | 0 |
| — | true | true | false | true | 3 | 3 | Randy | is parent of | Shelly | — | false | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 7 | false | Shelly | Randy is parent of Shelly | Randy is parent of Shelly | Stated as a teaching example on this page. | Randy\|isParentOf | 3 | true | true | 1 | 1 | 0 | false | 0 | true | 1 | true | 1 | true | — | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0.0 | 3.0 | 2010003110000000.0 | Randy | Shelly | person | person | — | 0 | 0 | false | 0 | 0 |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Firing** | Every way a rule could conclude a candidate fact from the facts that hold: one row per rule application, with the round it fires in. | — |
| Kind | Thuộc tính đã được định nghĩa. | _How the rule applies._ |
| Rule | Thuộc tính đã được định nghĩa. | _The rule switch._ |
| Target | Thuộc tính đã được định nghĩa. | _The fact this application concludes._ |
| First | Thuộc tính đã được định nghĩa. | _The premise._ |
| Second | Thuộc tính đã được định nghĩa. | _The second premise, for the property chain._ |
| Rule Enabled | Đúng khi bản ghi liên kết qua trường “rule” là “enabled”. | _Order 1. Whether the rule is switched on._ |
| Kind Wording | Lấy từ bản ghi liên kết qua trường “kind”. | _Order 1. How the card names the rule._ |
| Kind Sort Order | Lấy từ bản ghi liên kết qua trường “kind”. | _Order 1. The kind's place in the reasoner's order._ |
| Target Subject Label | Lấy từ bản ghi liên kết qua trường “target”. | _Order 2. The concluded fact's subject._ |
| Target Property Label | Lấy từ bản ghi liên kết qua trường “target”. | _Order 2. The concluded fact's property._ |
| Target Object Text | Lấy từ bản ghi liên kết qua trường “target”. | _Order 3. The concluded fact's object._ |
| Target is Conclusion | Đúng khi bản ghi liên kết qua trường “target” là “conclusion”. | _Order 17. Whether the concluded fact is new._ |
| Target Subject Node Key | Lấy từ bản ghi liên kết qua trường “target”. | _Order 2. The concluded fact's subject node._ |
| Target Object Node Key | Lấy từ bản ghi liên kết qua trường “target”. | _Order 3. The concluded fact's object node._ |
| Target First Fired Order Key | Lấy từ bản ghi liên kết qua trường “target”. | _Order 21. The order key of the concluded fact's first application._ |
| First Words | Lấy từ bản ghi liên kết qua trường “first”. | _Order 3. The premise as the card quotes it._ |
| Second Words | Lấy từ bản ghi liên kết qua trường “second”. | _Order 3. The second premise as the card quotes it._ |
| First is in Effect | Đúng khi bản ghi liên kết qua trường “first” là “in effect”. | _Order 4. Whether the premise is in effect._ |
| First Property | Lấy từ bản ghi liên kết qua trường “first”. | _Order 1. The premise's property key, as the card's axiom names it._ |
| First Property Domain Class | Lấy từ bản ghi liên kết qua trường “first”. | _Order 2. The premise property's domain class._ |
| First Property Range Class | Lấy từ bản ghi liên kết qua trường “first”. | _Order 2. The premise property's range class._ |
| First Sort Order | Lấy từ bản ghi liên kết qua trường “first”. | _Order 1. The premise's list position._ |
| Second is in Effect | Đúng khi bản ghi liên kết qua trường “second” là “in effect”. | _Order 4. Whether the second premise is in effect._ |
| First Holds After Round1 | Đúng khi bản ghi liên kết qua trường “first” thỏa điều kiện “holds after round1”. | _Order 8. Whether the premise holds after the first round._ |
| Second Holds After Round1 | Đúng khi bản ghi liên kết qua trường “second” thỏa điều kiện “holds after round1”. | _Order 8. Whether the second premise holds after the first round._ |
| First Holds After Round2 | Đúng khi bản ghi liên kết qua trường “first” thỏa điều kiện “holds after round2”. | _Order 12. Whether the premise holds after the second round._ |
| Second Holds After Round2 | Đúng khi bản ghi liên kết qua trường “second” thỏa điều kiện “holds after round2”. | _Order 12. Whether the second premise holds after the second round._ |
| First Holds | Đúng khi bản ghi liên kết qua trường “first” thỏa điều kiện “holds”. | _Order 16. Whether the premise holds._ |
| Second Holds | Đúng khi bản ghi liên kết qua trường “second” thỏa điều kiện “holds”. | _Order 16. Whether the second premise holds._ |
| Target Holds | Đúng khi bản ghi liên kết qua trường “target” thỏa điều kiện “holds”. | _Order 16. Whether the concluded fact holds._ |
| Target Property | Lấy từ bản ghi liên kết qua trường “target”. | _Order 1. The concluded fact's property key, as the card's axiom names it._ |
| Target Property is Out of Ontology | Đúng khi bản ghi liên kết qua trường “target” là “out of ontology”. | _Order 2. Whether the concluded fact's property is taken out of the town's ontology._ |
| Applies | Đúng khi tất cả các điều kiện sau đều đúng: cờ “rule enabled” được bật và cờ “target property is out of ontology” không được bật. | _Order 3. The rule is on and what it concludes is a property of the ontology: a property taken out of it concludes nothing, as it states nothing (2026-12-15, so grandparent and ancestor, which nobody states, can be switched off)._ |
| First Snap Position | Lấy từ bản ghi liên kết qua trường “first”. | _Order 18. Where the reasoner meets the premise._ |
| Second Snap Position | Lấy từ bản ghi liên kết qua trường “second”. | _Order 18. Where the reasoner meets the second premise._ |
| Fired in Round1 Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: cờ “applies” được bật; cờ “first is in effect” được bật; và ít nhất một trong các điều kiện sau đúng: second để trống hoặc cờ “second is in effect” được bật; trong mọi trường hợp còn lại, 0. | _Order 5. 1 when the rule is on and this application's premises are among facts that are in effect: it fires in the first round._ |
| Fired in Round2 Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: cờ “applies” được bật; cờ “first holds after round1” được bật; và ít nhất một trong các điều kiện sau đúng: second để trống hoặc cờ “second holds after round1” được bật; trong mọi trường hợp còn lại, 0. | _Order 9. 1 when the rule is on and this application's premises are among what holds after the first round: it fires in the second round._ |
| Fired in Round3 Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: cờ “applies” được bật; cờ “first holds after round2” được bật; và ít nhất một trong các điều kiện sau đúng: second để trống hoặc cờ “second holds after round2” được bật; trong mọi trường hợp còn lại, 0. | _Order 13. 1 when the rule is on and this application's premises are among what holds after the second round: it fires in the third round._ |
| Round One Single Fired Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: fired in round1 unit là 1 và second để trống; trong mọi trường hợp còn lại, 0. | _Order 6. 1 when this is a one-premise application that fires from a stated fact, in the first round._ |
| Round One Order Key | Được tính bằng first sort order nhân 10 cộng kind sort order. | _Order 2. For a one-premise application: its place in the reasoner's first round._ |
| Pending Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: cờ “applies” được bật; cờ “first holds” được bật; ít nhất một trong các điều kiện sau đúng: second để trống hoặc cờ “second holds” được bật; và cờ “target holds” không được bật; trong mọi trường hợp còn lại, 0. | _Order 17. 1 when the rule is on and the premises hold, and the conclusion does not: three rounds were not enough to reach it._ |
| Fired Unit | Có cùng giá trị với trường “fired in round3 unit” của chính firing đó. | _Order 14. 1 when this application fires in one of the three rounds._ |
| Round | Được xác định theo thứ tự ưu tiên: 1 nếu fired in round1 unit là 1; 2 nếu fired in round2 unit là 1; 3 nếu fired in round3 unit là 1; trong mọi trường hợp còn lại, 0. | _Order 14. The round in which this application first fires: 1 when every premise is a stated fact, 2 when a premise was concluded in the first round, and so on; 0 when it does not fire._ |
| Order Key | Được tính bằng round nhân 1000000000000000 cộng first snap position nhân 100000000 cộng kind sort order nhân 10000000 cộng 0 nếu second để trống, trong mọi trường hợp còn lại là second snap position. | _Order 19. The page reasoner's order: by round, then premise, then rule kind, then second premise._ |
| Is Chosen | Đúng khi tất cả các điều kiện sau đều đúng: fired unit là 1, cờ “target is conclusion” được bật và order key là target first fired order key. | _Order 22. The application the conclusions panel shows for its fact: the first one in the reasoner's order._ |
| Card Text | Được xác định theo thứ tự ưu tiên: “Worked out by the ”, tiếp theo là kind wording, tiếp theo là “ from “”, tiếp theo là first words, tiếp theo là “””, tiếp theo là “ and “”, tiếp theo là second words, tiếp theo là “”” nếu ít nhất một trong các điều kiện sau đúng: kind là “chain” hoặc kind là “transitive”, trong mọi trường hợp còn lại là “ and “”, tiếp theo là first property, tiếp theo là “ has domain ”, tiếp theo là first property domain class, tiếp theo là “”” nếu kind là “domain”, trong mọi trường hợp còn lại là “ and “”, tiếp theo là first property, tiếp theo là “ has range ”, tiếp theo là first property range class, tiếp theo là “”” nếu kind là “range”, trong mọi trường hợp còn lại là “ and “”, tiếp theo là first property, tiếp theo là “ is a subproperty of ”, tiếp theo là target property, tiếp theo là “””, tiếp theo là dấu chấm nếu cờ “chosen” được bật; trong mọi trường hợp còn lại, chuỗi rỗng. ⚠︎ máy móc <!-- rulespeak:reword --> | _Order 23. The conclusion card's provenance line, in the page's wording._ |
| Name | Có cùng giá trị với trường “firing ID” của chính firing đó. | _Order 1. The application's key._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Rule Enabled ƒ | Kind Wording ƒ | Kind Sort Order ƒ | Target Subject Label ƒ | Target Property Label ƒ | Target Object Text ƒ | Target is Conclusion ƒ | Target Subject Node Key ƒ | Target Object Node Key ƒ | Target First Fired Order Key ƒ | First Words ƒ | Second Words ƒ | First is in Effect ƒ | First Property ƒ | First Property Domain Class ƒ | First Property Range Class ƒ | First Sort Order ƒ | Second is in Effect ƒ | First Holds After Round1 ƒ | Second Holds After Round1 ƒ | First Holds After Round2 ƒ | Second Holds After Round2 ƒ | First Holds ƒ | Second Holds ƒ | Target Holds ƒ | Target Property ƒ | Target Property is Out of Ontology ƒ | Applies ƒ | First Snap Position ƒ | Second Snap Position ƒ | Fired in Round1 Unit ƒ | Fired in Round2 Unit ƒ | Fired in Round3 Unit ƒ | Round One Single Fired Unit ƒ | Round One Order Key ƒ | Pending Unit ƒ | Fired Unit ƒ | Round ƒ | Order Key ƒ | Is Chosen ƒ | Card Text ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | inverse rule | 1 | Sharon | is child of | Randy | — | Sharon | Randy | 0.0 | Randy is parent of Sharon | — | false | isParentOf | — | — | 100007 | — | — | — | — | — | — | — | — | isChildOf | false | true | 0.0 | — | 0 | 0 | 0 | 0 | 1000071.0 | 0 | 0 | 0 | 10000000.0 | false | — | inverse:Randy\|isParentOf\|Sharon>Sharon\|isChildOf\|Randy |
| true | inverse rule | 1 | Stan | is child of | Randy | true | Stan | Randy | 1000000210000000.0 | Randy is parent of Stan | — | true | isParentOf | — | — | 2 | — | true | — | true | — | true | — | true | isChildOf | false | true | 2.0 | — | 1 | 1 | 1 | 1 | 21.0 | 0 | 1 | 1 | 1000000210000000.0 | true | Worked out by the inverse rule from “Randy is parent of Stan”. | inverse:Randy\|isParentOf\|Stan>Stan\|isChildOf\|Randy |
| true | inverse rule | 1 | Shelly | is child of | Randy | true | Shelly | Randy | 1000000310000000.0 | Randy is parent of Shelly | — | true | isParentOf | — | — | 3 | — | true | — | true | — | true | — | true | isChildOf | false | true | 3.0 | — | 1 | 1 | 1 | 1 | 31.0 | 0 | 1 | 1 | 1000000310000000.0 | true | Worked out by the inverse rule from “Randy is parent of Shelly”. | inverse:Randy\|isParentOf\|Shelly>Shelly\|isChildOf\|Randy |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Disjoint Check** | Every pair the disjointness rule watches: the same two people linked by two disjoint properties. | — |
| Graph | Thuộc tính đã được định nghĩa. | _The graph._ |
| Rule | Thuộc tính đã được định nghĩa. | _The rule switch._ |
| First | Thuộc tính đã được định nghĩa. | _The first link._ |
| Second | Thuộc tính đã được định nghĩa. | _The disjoint link between the same pair, in the same direction._ |
| Rule Enabled | Đúng khi bản ghi liên kết qua trường “rule” là “enabled”. | _Order 1. Whether the disjointness rule is on._ |
| First Holds | Đúng khi bản ghi liên kết qua trường “first” thỏa điều kiện “holds”. | _Order 16. Whether the first link holds._ |
| Second Holds | Đúng khi bản ghi liên kết qua trường “second” thỏa điều kiện “holds”. | _Order 16. Whether the second link holds._ |
| Subject Label | Lấy từ bản ghi liên kết qua trường “first”. | _Order 2. The person recorded with both links._ |
| Object Label | Lấy từ bản ghi liên kết qua trường “first”. | _Order 2. The other person._ |
| Violation Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: cờ “rule enabled” được bật, cờ “first holds” được bật và cờ “second holds” được bật; trong mọi trường hợp còn lại, 0. | _Order 17. 1 when both links hold._ |
| Alarm Text | Được xác định theo thứ tự ưu tiên: “Contradiction found. ”, tiếp theo là subject label, tiếp theo là “ is recorded as both parent and spouse of ”, tiếp theo là object label, tiếp theo là “. Check those facts and the selected disjoint rule.” nếu violation unit là 1; trong mọi trường hợp còn lại, chuỗi rỗng. | _Order 18. The page's contradiction alert, blank when there is none._ |
| Name | Có cùng giá trị với trường “disjoint check ID” của chính disjoint check đó. | _Order 1. The check's key._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Rule Enabled ƒ | First Holds ƒ | Second Holds ƒ | Subject Label ƒ | Object Label ƒ | Violation Unit ƒ | Alarm Text ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|
| false | — | true | Randy | Sharon | 0 | — | Randy\|isParentOf\|Sharon~isSpouseOf |
| false | true | — | Randy | Stan | 0 | — | Randy\|isParentOf\|Stan~isSpouseOf |
| false | true | — | Randy | Shelly | 0 | — | Randy\|isParentOf\|Shelly~isSpouseOf |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | Thuộc tính đã được định nghĩa. | _The vocabulary's name._ |
| Namespace | Thuộc tính đã được định nghĩa. | _The IRI every term of the vocabulary starts with._ |
| Homepage | Thuộc tính đã được định nghĩa. | _Where the vocabulary is described._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the list._ |
| Name | Có cùng giá trị với trường “label” của chính vocabulary đó. | _Order 1. The vocabulary's name._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Label | Namespace | Homepage | Sort Order | Name ƒ |
|---|---|---|---|---|
| Jessica Talisman's explainer model | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/ | 1 | Jessica Talisman's explainer model |
| Schema.org | https://schema.org/ | https://schema.org/ | 2 | Schema.org |
| FOAF (Friend of a Friend) | http://xmlns.com/foaf/0.1/ | http://xmlns.com/foaf/spec/ | 3 | FOAF (Friend of a Friend) |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | Thuộc tính đã được định nghĩa. | _The class or individual of this ontology the link is about; blank when it is about a property._ |
| Property | Thuộc tính đã được định nghĩa. | _The property of this ontology the link is about; blank when it is about a thing._ |
| Relation | Thuộc tính đã được định nghĩa. | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | Thuộc tính đã được định nghĩa. | _The outside vocabulary._ |
| Local Name | Thuộc tính đã được định nghĩa. | _The outside term's name within its vocabulary._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the list._ |
| Namespace | Lấy từ bản ghi liên kết qua trường “vocabulary”. | _Order 1. The vocabulary's namespace._ |
| Thing Label | Lấy từ bản ghi liên kết qua trường “thing”. | _Order 1. The thing's name._ |
| Property Label | Lấy từ bản ghi liên kết qua trường “property”. | _Order 1. The property's wording._ |
| Curie | Được tính bằng vocabulary, tiếp theo là “:”, tiếp theo là local name. | _Order 1. The outside term as prefix:name._ |
| Term Label | Được xác định theo thứ tự ưu tiên: property label nếu thing để trống; trong mọi trường hợp còn lại, thing label. | _Order 2. The name of the thing or property the link is about._ |
| Name | Được tính bằng term label, tiếp theo là dấu cách, tiếp theo là relation, tiếp theo là dấu cách, tiếp theo là curie. | _Order 3. The link in words._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Relation | Local Name | Sort Order | Namespace ƒ | Thing Label ƒ | Property Label ƒ | Curie ƒ | Term Label ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|---|
| is | Person | 1 | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | Person | — | explainer:Person | Person | Person is explainer:Person |
| is | School | 2 | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | School | — | explainer:School | School | School is explainer:School |
| is | Stan | 3 | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | Stan | — | explainer:Stan | Stan | Stan is explainer:Stan |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Competency Question** | Questions an ontologist would ask of this ontology, written from Talisman's explainer (not from the axioms), each with the answer it expects and the rules it is asked with. orchestration/owl_reasoner.py ask answers them by the engine's values, by HermiT and by SHACL's closed world. | — |
| Question | Thuộc tính đã được định nghĩa. | _The question in words._ |
| Subject | Thuộc tính đã được định nghĩa. | _What the question asks about._ |
| Property | Thuộc tính đã được định nghĩa. | _The link or kind asked about (isA for "is a")._ |
| Object | Thuộc tính đã được định nghĩa. | _The thing or class asked about._ |
| Expected | Thuộc tính đã được định nghĩa. | _The answer an ontologist expects: holds, does-not-hold or not-known (open world: nothing says either way)._ |
| Rules on | Thuộc tính đã được định nghĩa. | _The rules the question is asked with, comma separated (Rules ids): it is asked only when every one is on._ |
| Source | Thuộc tính đã được định nghĩa. | _What in Talisman's explainer the question comes from._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the list._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Question | Expected | Rules on | Source | Sort Order |
|---|---|---|---|---|
| Is Stan a child of Randy? | holds | inverse | The inverse rule: a parent link read the other way. | 1 |
| Is Sharon Randy's spouse? | holds | symmetric | The symmetric rule: a marriage holds both ways. | 2 |
| Is Kyle Stan's friend? | holds | symmetric | The symmetric rule: a friendship holds both ways. | 3 |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Scenario** | The page's buttons. Each one is a fact baseline, explicit fact changes and rule settings, applied in that order. | — |
| Graph | Thuộc tính đã được định nghĩa. | _The graph._ |
| Label | Thuộc tính đã được định nghĩa. | _The button's text._ |
| Note | Thuộc tính đã được định nghĩa. | _The note shown under the buttons after this one is pressed; blank clears it._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position among the buttons._ |
| Button Group | Thuộc tính đã được định nghĩa. | _'stan' for the two imagined changes, 'facts' for the buttons under the fact list._ |
| Is Primary | Đúng khi chuỗi rỗng. | _Drawn as the filled button._ |
| Fact Baseline | Thuộc tính đã được định nghĩa. | _What happens to every listed fact first: keep, built-in (teaching facts on, others off), built-in-detail, all-off, activate-all (each switched on in list order), or next (the next fact on)._ |
| Layout | Thuộc tính đã được định nghĩa. | _The node layout the graph returns to; blank keeps the current positions._ |
| Clears Selection | Đúng khi chuỗi rỗng. | _Clears the selected node or line._ |
| Clears Form Message | Đúng khi chuỗi rỗng. | _Clears the Add fact form's message._ |
| Everyone Leaves | Đúng khi chuỗi rỗng. | _Every individual leaves the town when this scenario runs (the whole cast, as Leave town did); their facts go with them. Undo brings them back._ |
| Picks Default | Đúng khi chuỗi rỗng. | _For a template (ButtonGroup reset): whether a pick (a relationship, a rule or a defined class) with no ScenarioPicks row is on or off in it. Blank: the template does not touch the picks. A template lists only what differs from its default, so a relationship added later is in the full town and out of the others without anybody editing the others._ |
| Name | Có cùng giá trị với trường “label” của chính scenario đó. | _Order 1. The button's text._ |
| Graph Has Facts to Add | Đúng khi bản ghi liên kết qua trường “graph” có “facts to add”. | _Order 7. Whether a listed fact can still be added._ |
| Is Available | Đúng khi ít nhất một trong các điều kiện sau đúng: fact baseline khác “next” hoặc cờ “graph has facts to add” được bật. | _Order 8. False only for Add next fact once every listed fact is in effect._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Label | Note | Sort Order | Button Group | Is Primary | Fact Baseline | Layout | Clears Selection | Clears Form Message | Everyone Leaves | Picks Default | Name ƒ | Graph Has Facts to Add ƒ | Is Available ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Move Stan to grade 5 | This imagined change updates Stan’s grade to 5. His identifier, Person statement and family links stay the same. His other selected details are unchanged. | 1 | stan | false | keep | — | true | true | false | — | Move Stan to grade 5 | true | true |
| Stan leaves school | This imagined change clears Stan’s current school details. His identifier, Person statement and family links remain. Removing a current fact does not say that its opposite is true; school history needs dates. | 2 | stan | false | keep | — | true | true | false | — | Stan leaves school | true | true |
| Add next fact | — | 3 | facts | true | next | — | false | false | false | — | Add next fact | true | true |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Scenario Fact Change** | Fact changes a button makes after its baseline. A blank object key matches every listed value of the property. | — |
| Scenario | Thuộc tính đã được định nghĩa. | _The button._ |
| Subject | Thuộc tính đã được định nghĩa. | _The subject whose facts change._ |
| Property | Thuộc tính đã được định nghĩa. | _The property whose facts change._ |
| Object Key | Thuộc tính đã được định nghĩa. | _The object thing's key or the literal value; blank for every listed value._ |
| Action | Thuộc tính đã được định nghĩa. | _'on' switches the fact on as the newest value; 'off' switches it off._ |
| Adds to List | Đúng khi chuỗi rỗng. | _Adds the fact to the fact list first when it is not listed._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Order of the change within the button._ |
| Name | Có cùng giá trị với trường “scenario fact change ID” của chính scenario fact change đó. | _Order 1. The change's key._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Object Key | Action | Adds to List | Sort Order | Name ƒ |
|---|---|---|---|---|
| Person | on | true | 1 | stan-grade-five:Stan\|isA\|Person |
| 5 | on | true | 2 | stan-grade-five:Stan\|hasGradeLevel\|5 |
| Person | on | true | 3 | stan-leaves-school:Stan\|isA\|Person |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Scenario Rule Setting** | Rule switches a button sets. | — |
| Scenario | Thuộc tính đã được định nghĩa. | _The button._ |
| Rule | Thuộc tính đã được định nghĩa. | _The rule switch._ |
| Is Enabled | Đúng khi chuỗi rỗng. | _The state the button puts the switch in._ |
| Name | Có cùng giá trị với trường “scenario rule setting ID” của chính scenario rule setting đó. | _Order 1. The setting's key._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Is Enabled | Name ƒ |
|---|---|
| false | reset-original:inverse |
| false | reset-original:symmetric |
| false | reset-original:chain |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Scenario Pick** | What each template of the town's pop-up has on: a relationship, a rule or a defined class per row, beside the template's PicksDefault. Updating a template as a set is editing its rows here. | — |
| Scenario | Thuộc tính đã được định nghĩa. | _The template (a Scenarios row of ButtonGroup reset)._ |
| Pick Kind | Thuộc tính đã được định nghĩa. | _relationship (Pick is a Properties key), rule (a Rules key) or defined (a switch field of the Graphs row: BigSchoolIsOn...)._ |
| Pick | Thuộc tính đã được định nghĩa. | _The key of the pick, by its kind._ |
| Is on | Đúng khi chuỗi rỗng. | _Whether the template has the pick on. A pick with no row here follows the template's PicksDefault._ |
| Name | Có cùng giá trị với trường “scenario pick ID” của chính scenario pick đó. | _Order 1. The row's key._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Pick Kind | Pick | Is on | Name ƒ |
|---|---|---|---|
| relationship | isParentOf | true | basic-town:isParentOf |
| relationship | isChildOf | true | basic-town:isChildOf |
| relationship | isSpouseOf | true | basic-town:isSpouseOf |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Scenario Departure** | An individual who leaves the town when a scenario runs. | — |
| Scenario | Thuộc tính đã được định nghĩa. | _The scenario._ |
| Thing | Thuộc tính đã được định nghĩa. | _The individual who leaves the town when the scenario runs (a name, not a link: the row stays when they have gone)._ |
| Name | Có cùng giá trị với trường “scenario departure ID” của chính scenario departure đó. | _Order 1. The row's key._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Thing | Name ƒ |
|---|---|
| NorthParkHigh | basic-town:NorthParkHigh |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Node Layout** | Node positions in the graph's 380 by 480 drawing, one set per layout. | — |
| Layout | Thuộc tính đã được định nghĩa. | _The layout: 'default' or 'stan-details'._ |
| Node Key | Thuộc tính đã được định nghĩa. | _The node: a thing's key, or literal\|value\|datatype._ |
| X | Thuộc tính đã được định nghĩa. | _Horizontal position._ |
| Y | Thuộc tính đã được định nghĩa. | _Vertical position._ |
| Name | Có cùng giá trị với trường “node layout ID” của chính node layout đó. | _Order 1. The position's key._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Layout | Node Key | X | Y | Name ƒ |
|---|---|---|---|---|
| default | Marvin | 70 | 45 | default:Marvin |
| default | Randy | 195 | 125 | default:Randy |
| default | Sharon | 318 | 55 | default:Sharon |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Layout Slot** | Places for nodes no layout positions, used in turn. | — |
| Sort Order | Thuộc tính đã được định nghĩa. | _Order in which slots are used._ |
| X | Thuộc tính đã được định nghĩa. | _Horizontal position._ |
| Y | Thuộc tính đã được định nghĩa. | _Vertical position._ |
| Name | Có cùng giá trị với trường “layout slot ID” của chính layout slot đó. | _Order 1. The slot's key._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Sort Order | X | Y | Name ƒ |
|---|---|---|---|
| 1 | 330 | 135 | slot-1 |
| 2 | 45 | 120 | slot-2 |
| 3 | 330 | 400 | slot-3 |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Page Text** | The page's wording, one row per string. {name}-style placeholders are filled by the page. | — |
| Text | Thuộc tính đã được định nghĩa. | _The string._ |
| Name | Có cùng giá trị với trường “page text ID” của chính page text đó. | _Order 1. The string's key._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Text | Name ƒ |
|---|---|
| South Park Ontology Explainer, on one rulebook | page-title |
| A rulebook rebuild of the explainer by | byline-prefix |
| Jessica Talisman | byline-author |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Engine** | The execution engines the page can be computed by. Each is a build output of this rulebook. | — |
| Label | Thuộc tính đã được định nghĩa. | _The engine's name in the switcher._ |
| Substrate | Thuộc tính đã được định nghĩa. | _The conformance harness's name for this substrate._ |
| Is Default | Đúng khi chuỗi rỗng. | _The engine a first visit starts on, on every tab; the header then computes every page with the engine picked there._ |
| Description | Thuộc tính đã được định nghĩa. | _What computes the page on this engine._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the switcher._ |
| Name | Có cùng giá trị với trường “label” của chính engine đó. | _Order 1. The engine's name._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Label | Substrate | Is Default | Description | Sort Order | Name ƒ |
|---|---|---|---|---|---|
| Postgres views | effortless-postgres | false | Every value is a column of a generated view; the database computes it when the page reads it. | 1 | Postgres views |
| TypeScript | effortless-typescript | true | The generated TypeScript computes every field from the same rows, with no database. | 2 | TypeScript |
| OWL and SHACL rules | effortless-owl | false | The generated ontology and SHACL rules, run over the same rows by a SPARQL engine. | 3 | OWL and SHACL rules |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Rulebook Tool** | What each rulebook tool adds, for each form of the rulebook. The explainer page and the ontology form's editor list the ontology form's tools; the concept form's editor lists the concept form's. The two forms are the same facts, so they list the same tools. | — |
| Label | Thuộc tính đã được định nghĩa. | _The tool's name._ |
| Adds | Thuộc tính đã được định nghĩa. | _What it adds, for this form of the rulebook._ |
| Href | Thuộc tính đã được định nghĩa. | _Where its link goes; 'editor' means this form's running rulebook editor._ |
| Link Text | Thuộc tính đã được định nghĩa. | _The link's text._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the panel._ |
| Form | Thuộc tính đã được định nghĩa. | _Which form of the rulebook the tool is about: ontology (things, properties, statements) or concept (tables)._ |
| Name | Có cùng giá trị với trường “label” của chính rulebook tool đó. | _Order 1. The tool's name._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Label | Adds | Href | Link Text | Sort Order | Form | Name ƒ |
|---|---|---|---|---|---|---|
| Interchangeable engines | The same page, computed by Postgres views, generated TypeScript or the generated OWL and SHACL rules. Switch with the control above; nothing else changes. | — | — | 1 | ontology | Interchangeable engines |
| Conformance | Every engine's answers for the current facts, compared value by value with the conformance harness's own rule for when two values are equal. | — | — | 2 | ontology | Conformance |
| Explainer | Hover a dotted value for its rule in plain words and its witness: the values it came from, down to the stated facts. | /rulebook-explainer-dag/pages/index.html | Open the explainer | 3 | ontology | Explainer |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Stop** | The line of stops, where the app opens: the forms one rulebook is shown in, in walking order. Every stop is the same page: its own editor on the left, the town's graph on the right. | — |
| Number | Thuộc tính đã được định nghĩa. | _The stop's place in the line, from 1. The line returns to its first stop after its last._ |
| Label | Thuộc tính đã được định nghĩa. | _The stop's name._ |
| Chip Label | Thuộc tính đã được định nghĩa. | _The stop's name in the line of stops in the header, where there is little room._ |
| Shows | Thuộc tính đã được định nghĩa. | _What a reader sees at this stop: the form the rulebook is shown in._ |
| Adds | Thuộc tính đã được định nghĩa. | _What a reader can add at this stop._ |
| Editor Path | Thuộc tính đã được định nghĩa. | _The page of this app the stop shows on its left side: the stop's own editor. The town's graph is on the right of every stop._ |
| Form | Thuộc tính đã được định nghĩa. | _Which form of the rulebook the stop acts on (ontology, concept or sdlaf): the header's engines, tools and files are that form's._ |
| File Kind | Thuộc tính đã được định nghĩa. | _The kind of file the stop sends out and takes back (owl, linkml or excel); blank for a stop that is edited in place or only read._ |
| Opens Alone | Thuộc tính đã được định nghĩa. | _Which side of the stop opens with the whole page, until a reader shares it out in this browser (left or right; blank for both sides). The Graph stop opens on its own left side, her page, because the town's graph on the right is a graph of the same town._ |
| Name | Có cùng giá trị với trường “label” của chính stop đó. | _Order 1. The stop's name._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Number | Label | Chip Label | Shows | Adds | Editor Path | Form | File Kind | Opens Alone | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|
| 1 | South Park | South Park | A page made for this town, on the same model: South Park Street, where who lives where and who goes to school, on foot or by bus, is worked out in the page from the town's facts. | A person, a marriage, a parent or a school place, on the graph beside it: the street rearranges itself. | /sdlaf-model/street/ | sdlaf | — | — | South Park |
| 2 | Graph | Graph | Talisman's explainer: the cast, the links between them and what follows. | A fact, by the form or by dragging one person onto another; a rule, by its switch. | /v1/index.html?frame=editor | ontology | — | left | Graph |
| 3 | OWL and SHACL | OWL and SHACL | The Turtle an ontologist opens, edited on the page, and the SHACL checks beside it, which are only read. | An axiom or a fact, typed into the text, or into the file in a tool such as Protégé. | /v2/stop-owl.html?frame=editor | ontology | owl | — | OWL and SHACL |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Rulebook Version** | The versions of the rulebook after version 1, one row per version. Version 1 is this rulebook file, what the platform builds; every later version is a Save in the app, kept here, in the app's own database, and never in this file. A database the build loads again from this file has none (Dev's versions go with it); a published stage's database keeps its own. The app reads them from the view and writes the base table, and keeps the table out of the town: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. Make v1 writes a version into the rulebook file as the new version 1. | — |
| Number | Thuộc tính đã được định nghĩa. | _The version's number, 2 or more (version 1 is the rulebook file). A Save whose rows say what a kept version says is that version again and adds no row._ |
| Version Name | Thuộc tính đã được định nghĩa. | _The name the version was saved under; blank when it was given none._ |
| Hash | Thuộc tính đã được định nghĩa. | _SHA-256 of what the version says: every table's fields and stored rows, without the __meta__ rows that only name the version (rulebook-version, version-name). Two versions that say the same have the same hash._ |
| Saved At | Thuộc tính đã được định nghĩa. | _When the version was saved._ |
| Base Number | Thuộc tính đã được định nghĩa. | _The version the rows were changed from when this one was saved._ |
| Engine | Thuộc tính đã được định nghĩa. | _The engine the town was computed by when this version was saved (an Engines row): the engine it runs on when it is opened again, unless another is picked. Blank on a version saved before this was kept: it then runs on the default engine._ |
| Town | Thuộc tính đã được định nghĩa. | _The town this is a version of (a Towns row), when the site keeps towns for the people who sign in: Number then counts within that town. Blank: a version of the site's own one town._ |
| Is Template | Đúng khi chuỗi rỗng. | _Whether this version is offered to everybody as a template to start a new town from. Only an admin marks one._ |
| Set Aside At | Thuộc tính đã được định nghĩa. | _Blank while the row is a version. Set when Make v1 made a version the new version 1: the versions kept until then are set aside, not deleted, and the Versions page no longer lists them._ |
| Rows JSON | Thuộc tính đã được định nghĩa. | _The version's stored rows as JSON text: each table's name and its rows, stored fields only._ |
| Name | Được tính bằng “v”, tiếp theo là number. | _Order 1. The version as the Versions page names it._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Rulebook Edit** | The edits made to the rows since they were last a saved version, one row per changed row, so that Undo and Redo can take them back and forward change by change. The rows themselves are in the running app (they are the unsaved changes); this is their record, kept in the app's own database beside the versions, and never in this file. A Save, a Discard, a Switch, a file taken in and a database loaded again start the record over. The app reads and writes it with plain SQL and keeps the table out of the town: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. | — |
| Baseline | Thuộc tính đã được định nghĩa. | _The state of the rows this edit was made on (an id the app makes each time the rows become a saved version, are discarded or are loaded again). An edit of another baseline is of no use: its rows are gone._ |
| Change Number | Thuộc tính đã được định nghĩa. | _The number of the change this row is part of. One change by the reader (a row removed, a triple stated, a file taken in) may touch many rows, and Undo and Redo take it back or forward as one._ |
| Step in Change | Thuộc tính đã được định nghĩa. | _The order of this row inside its change._ |
| Table Name | Thuộc tính đã được định nghĩa. | _The table whose row was changed._ |
| Row Key | Thuộc tính đã được định nghĩa. | _The key of the row that was changed._ |
| Before JSON | Thuộc tính đã được định nghĩa. | _The row as it was, as JSON text; blank when the change added it._ |
| After JSON | Thuộc tính đã được định nghĩa. | _The row as it became, as JSON text; blank when the change removed it._ |
| Row Index | Thuộc tính đã được định nghĩa. | _Where the row stands among its table's rows, so that a row taken away comes back in its place._ |
| Is Undone | Đúng khi chuỗi rỗng. | _True while the change is taken back (it is what Redo does again). A new change drops the ones that are taken back._ |
| Edited At | Thuộc tính đã được định nghĩa. | _When the change was made._ |
| Name | Được tính bằng table name, tiếp theo là dấu cách, tiếp theo là row key. | _Order 1. The row as the list of edits names it._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Table** | One row per table in this rulebook, mirrored from its structure by the Sync step. Security permissions and delivery features point at these rows rather than at bare table names. | — |
| Table Name | Thuộc tính đã được định nghĩa. | _The rulebook table name again, kept as a plain column so it can be displayed and filtered like any other field._ |
| Description | Thuộc tính đã được định nghĩa. | _What this table holds. Copied from the rulebook on first sync and never overwritten afterwards, so edits made here stick._ |
| Is Meta Table | Đúng khi chuỗi rỗng. | _True when this table exists to serve the editor or a module (an ERB table, a settings bag) rather than the domain. Set by sync._ |
| Is Tenant Scoped | Đúng khi chuỗi rỗng. | _True when rows of this table belong to one tenant and must be filtered by tenant for every non-exempt role._ |
| Tenant Parent Table | Thuộc tính đã được định nghĩa. | _For a tenant-scoped table with no tenant column of its own: the parent table the tenant is reached through._ |
| Tenant Parent Field | Thuộc tính đã được định nghĩa. | _The field on this table that points at TenantParentTable, when tenancy is inherited from a parent._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Display order in lists and reports._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Field** | One row per field of every table in this rulebook, mirrored by the Sync step. Field-level permissions point at these rows. | — |
| ERB Table | Thuộc tính đã được định nghĩa. | _The table this field belongs to._ |
| Field Name | Thuộc tính đã được định nghĩa. | _The field name as it appears in the rulebook schema._ |
| Field Type | Thuộc tính đã được định nghĩa. | _How the value is produced: raw, calculated, lookup, relationship or aggregation. Only raw and relationship fields are real columns on the base table._ |
| Datatype | Thuộc tính đã được định nghĩa. | _The rulebook datatype: string, integer, number, boolean, datetime._ |
| Is Primary Key | Đúng khi chuỗi rỗng. | _True for the field that identifies a row of its table._ |
| Description | Thuộc tính đã được định nghĩa. | _What this field means. Copied from the rulebook on first sync and never overwritten afterwards._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Role** | A named role that users hold. Its default CRUD and default row filter apply to every table unless an ERBRoleTablePermissions row overrides them. Each role becomes a database role and gets its own schema of permitted views. | — |
| Title | Thuộc tính đã được định nghĩa. | _Human-readable name shown in the editor._ |
| Description | Thuộc tính đã được định nghĩa. | _What this role is for and who typically holds it._ |
| Default CRUD | Thuộc tính đã được định nghĩa. | _Default permissions as any subset of the letters C, R, U and D, for example R or CRUD. Applies to every table with no override._ |
| Default Row Filter | Thuộc tính đã được định nghĩa. | _Default row restriction as a predicate, for example customer_email = {{email}}. Empty means every row. Overridden per table by ERBRoleTablePermissions.RowFilter._ |
| Is Admin Equivalent | Đúng khi chuỗi rỗng. | _True for a role that bypasses every restriction and sees every table and row._ |
| Is Tenant Exempt | Đúng khi chuỗi rỗng. | _True for a role allowed to see across tenants; tenant-scoped tables then need no row filter for it._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Display order._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Title | Description | Default CRUD | Default Row Filter | Is Admin Equivalent | Is Tenant Exempt | Sort Order |
|---|---|---|---|---|---|---|
| Administrator | Sees and changes everything. The project owner holds it. | CRUD | — | true | true | 1 |
| Reader | A visitor who explores the ontology, adds facts and switches rules to see what follows. | CRUD | — | false | false | 2 |
| Ontology editor | The person who keeps the cast, facts and rules up to date. | CRUD | — | false | false | 3 |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB User** | The people and service accounts that sign in to the application, each holding one role. Identity helpers can resolve a signed-in user to a row here by email or external id. | — |
| Email Address | Thuộc tính đã được định nghĩa. | _The email address the user signs in with. Unique._ |
| Display Name | Thuộc tính đã được định nghĩa. | _Name shown in the application._ |
| ERB Role | Thuộc tính đã được định nghĩa. | _The role this user holds._ |
| External User ID | Thuộc tính đã được định nghĩa. | _The subject (sub) claim of the identity provider token, when the application resolves users by id rather than email._ |
| Is Active | Đúng khi chuỗi rỗng. | _False disables the account without deleting its history._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Email Address | Display Name | External User ID | Is Active |
|---|---|---|---|
| ej@effortlessapi.com | Ej effortless | — | true |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Role Table Permission** | A per-table override of one role default CRUD and row filter. A table with no row here inherits the role defaults. | — |
| ERB Role | Thuộc tính đã được định nghĩa. | _The role this override belongs to._ |
| ERB Table | Thuộc tính đã được định nghĩa. | _The table being overridden._ |
| CRUD | Thuộc tính đã được định nghĩa. | _Permissions for this table as a subset of C, R, U and D. Empty means no access._ |
| Row Filter | Thuộc tính đã được định nghĩa. | _Row restriction for this table as a predicate; may use {{variable}} placeholders. Empty falls back to the role default filter._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Role Field Permission** | A per-field override for one role, used to hide or protect individual columns such as cost, margin or personal data that the table-level grant would otherwise expose. | — |
| ERB Role | Thuộc tính đã được định nghĩa. | _The role this override belongs to._ |
| ERB Field | Thuộc tính đã được định nghĩa. | _The field being overridden._ |
| CRUD | Thuộc tính đã được định nghĩa. | _Permissions for this field as a subset of C, R, U and D. Omitting R removes the column from the role view; omitting U removes it from the role update grant._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Context Variable** | The identity facts a row filter may refer to as {{name}}. Each becomes a generated helper function app.name() that reads the current transaction token or resolves from other helpers. Seeded with user_id, email and role. | — |
| Datatype | Thuộc tính đã được định nghĩa. | _The value type: string, integer, number or boolean. Drives the cast applied in generated SQL._ |
| Source | Thuộc tính đã được định nghĩa. | _jwt-claim to read a claim from the transaction token, or resolver to compute the value with ResolverSql._ |
| Claim Path | Thuộc tính đã được định nghĩa. | _For jwt-claim: the claim to read, for example email or app_metadata.tenant._ |
| Resolver SQL | Thuộc tính đã được định nghĩa. | _For resolver: a SQL expression returning one value; may call other helpers such as app.email()._ |
| Description | Thuộc tính đã được định nghĩa. | _What this variable represents and where its value ultimately comes from._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Datatype | Source | Claim Path | Resolver SQL | Description |
|---|---|---|---|---|
| string | jwt-claim | sub | — | The identity provider subject of the signed-in user. |
| string | jwt-claim | email | — | The email address of the signed-in user. |
| string | resolver | — | select erb_role from public.vw_erb_users where lower(email_address) = lower(app.email()) limit 1 | The role of the signed-in user, looked up in ERBUsers by email. |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Package** | The commercial packages work is sold in. Every epic and feature routes to one package. | — |
| Title | Thuộc tính đã được định nghĩa. | _Package name shown in the report._ |
| Description | Thuộc tính đã được định nghĩa. | _One or two sentences on what the package gives, shown under its title on the proposal._ |
| Primary Phase | Thuộc tính đã được định nghĩa. | _The build phase this package is mainly delivered in._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Display order._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Epic** | The large themes user stories are grouped under. Each epic belongs to one package. | — |
| Title | Thuộc tính đã được định nghĩa. | _Epic name shown in the report._ |
| Description | Thuộc tính đã được định nghĩa. | _One line on what the epic covers, shown under its title on the proposal._ |
| Price Adjustment | Thuộc tính đã được định nghĩa. | _The amount the epic itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. An epic priced as a whole carries its price here and its stories 0. Blank is none._ |
| Single Package | Đúng khi chuỗi rỗng. | _True sells the epic as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. The stories keep their prices as internal bookkeeping; the epic price is their sum plus its PriceAdjustment._ |
| Image URL | Thuộc tính đã được định nghĩa. | _A picture shown with the epic on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Package | Thuộc tính đã được định nghĩa. | _The package this epic is sold as part of._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Display order within the package._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Title | Description | Price Adjustment | Single Package | Image URL | Sort Order |
|---|---|---|---|---|---|
| Her explainer page | Tab one: the page as it was introduced. Readers see the town as a graph, state a fact, switch rules and are told why a conclusion holds. | — | — | — | 1 |
| The ontology as structured data | Tab two: the same facts, rules and properties as statements and grids an editor can change, instead of text. | — | — | — | 2 |
| The concept view | Tab three: the same ontology shaped conceptually, as tables of people, places and classes with a column for each property. | — | — | — | 3 |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Feature** | A concrete capability within an epic. Stories point at a feature, and the feature routes them to a package. | — |
| Title | Thuộc tính đã được định nghĩa. | _Feature name._ |
| ERB Epic | Thuộc tính đã được định nghĩa. | _The epic this feature belongs to._ |
| ERB Package | Thuộc tính đã được định nghĩa. | _The package this feature is delivered in; blank inherits the epic package._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Display order within the epic._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Effort Class** | Complexity bands a story is placed in. The weight multiplies acceptance criteria into units of work, so it moves the price. The most demanding band must be named G3. | — |
| Title | Thuộc tính đã được định nghĩa. | _Band name such as Routine or Demanding._ |
| Complexity Weight | Thuộc tính đã được định nghĩa. | _Multiplier applied per acceptance criterion. Must be non-zero for any band a story uses._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Display order from easiest to hardest._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Title | Complexity Weight | Sort Order |
|---|---|---|
| Routine | 1 | 1 |
| Involved | 1.6 | 2 |
| Demanding | 2.5 | 3 |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Delivery Discipline** | How every quoted price divides across kinds of work. The client-visible shares must sum to 100. | — |
| Title | Thuộc tính đã được định nghĩa. | _Discipline name._ |
| Share Percent | Thuộc tính đã được định nghĩa. | _Percentage of every price attributed to this discipline._ |
| Description | Thuộc tính đã được định nghĩa. | _What this discipline covers._ |
| Client Visible | Đúng khi chuỗi rỗng. | _False hides the discipline from the client-facing report and from the sum-to-100 check._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Display order._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Title | Share Percent | Description | Client Visible | Sort Order |
|---|---|---|---|---|
| Build | 70 | Modelling and generation. | true | 1 |
| Assurance | 30 | Testing and acceptance. | true | 2 |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Build Phase** | The phases work is scheduled and priced in. Exactly one phase is the current bid. | — |
| Phase Number | Thuộc tính đã được định nghĩa. | _Ordinal of this phase in the plan._ |
| Title | Thuộc tính đã được định nghĩa. | _Phase name shown in the report._ |
| Description | Thuộc tính đã được định nghĩa. | _One or two sentences on what the phase delivers, shown under its title on the proposal._ |
| Price Adjustment | Thuộc tính đã được định nghĩa. | _The amount the phase itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. A phase priced as a whole carries its price here and its stories 0. Blank is none. Not QuotedPrice, which only suggests story prices._ |
| Single Package | Đúng khi chuỗi rỗng. | _True sells the phase as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. Its stories and epics keep their prices as internal bookkeeping._ |
| Image URL | Thuộc tính đã được định nghĩa. | _A picture shown with the phase on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| Quoted Price | Thuộc tính đã được định nghĩa. | _The price quoted for this phase, in the currency of the proposal._ |
| Duration Months | Thuộc tính đã được định nghĩa. | _Planned duration in months._ |
| Phase Kind | Thuộc tính đã được định nghĩa. | _fixed-price, time-and-materials or priced-option. Drives the commercial grouping._ |
| Is Current Bid | Đúng khi chuỗi rỗng. | _True for the single phase this document is asking for._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Phase Number | Title | Description | Price Adjustment | Single Package | Image URL | Quoted Price | Duration Months | Phase Kind | Is Current Bid |
|---|---|---|---|---|---|---|---|---|---|
| 1 | The first release | The South Park ontology as one town you can look at and change from four sides. It starts on the original explainer page, then the same facts become editable statements, concept tables and one cohesive model, and the same town goes out to Excel and back and is edited in the rulebook editor. A change made anywhere shows up on every other tab, and the home tab always keeps the original layout. | — | — | — | — | — | fixed-price | true |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB User Story** | The atom of scope: one selectable piece of work, placed in a phase, an epic, a feature and an effort class. | — |
| Req ID | Thuộc tính đã được định nghĩa. | _The requirement identifier shown to the client, for example ACC-01._ |
| Story Text | Thuộc tính đã được định nghĩa. | _The story in the form: as a role I can do something so that outcome._ |
| Short Title | Thuộc tính đã được định nghĩa. | _What the person gets, in a few words, the line the proposal leads with (for example "My wallet"). Blank shows the story text._ |
| Description | Thuộc tính đã được định nghĩa. | _What the story gives, as the proposal tells it: a sentence or a short paragraph in plain words (Markdown). The story text stays the formal statement._ |
| Image URL | Thuộc tính đã được định nghĩa. | _A picture shown with the story on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Build Phase | Thuộc tính đã được định nghĩa. | _The phase this story is delivered in._ |
| ERB Epic | Thuộc tính đã được định nghĩa. | _The epic this story sits under. Read directly, not inferred through the feature._ |
| ERB Feature | Thuộc tính đã được định nghĩa. | _The feature this story implements._ |
| ERB Effort Class | Thuộc tính đã được định nghĩa. | _The complexity band, chosen by what the work is._ |
| Depends on Story | Thuộc tính đã được định nghĩa. | _A story that must exist before this one. Drives the scope cascade; must be acyclic._ |
| Needs New Rulebook Modelling | Đúng khi chuỗi rỗng. | _True when delivering this story requires new core modelling in the rulebook._ |
| Spike Coverage Percent | Thuộc tính đã được định nghĩa. | _How much of this story was prototyped before the bid, as a percentage._ |
| Rulebook Gap Note | Thuộc tính đã được định nghĩa. | _The note shown when the story needs new modelling._ |
| Roadblock | Thuộc tính đã được định nghĩa. | _When set, the story is waiting on someone outside the build._ |
| Is in Scope | Đúng khi chuỗi rỗng. | _False when the customer left this story out of the scope they picked (the feature menu, the report scope selector). Blank counts as in scope. Deselecting a story must deselect everything that depends on it._ |
| ERB Role | Thuộc tính đã được định nghĩa. | _The ERBRoles id of the persona this story serves. The proposal menu groups stories Role, then Epic. A plain id rather than a relationship, so Delivery works with Security off._ |
| Price | Thuộc tính đã được định nghĩa. | _The final price of this story, in the currency of the proposal. A stored number, never derived: an estimate may suggest it, and once it is written here it is the price._ |
| Priority | Thuộc tính đã được định nghĩa. | _Order of importance, 1 first. The proposal menu lists stories in this order within an epic._ |
| Is Offered | Đúng khi chuỗi rỗng. | _False keeps the story off the proposal menu. Blank counts as offered._ |
| Is Included by Default | Đúng khi chuỗi rỗng. | _True ticks the story when a prospect first opens the proposal (its prerequisites come with it)._ |
| Is Required | Đúng khi chuỗi rỗng. | _True makes the story part of the base every pick must include: the prospect cannot untick it, and its prerequisites are required with it. Blank counts as optional._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Req ID | Story Text | Short Title | Description | Image URL | Needs New Rulebook Modelling | Spike Coverage Percent | Rulebook Gap Note | Roadblock | Is in Scope | ERB Role | Price | Priority | Is Offered | Is Included by Default | Is Required |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| US-001 | As a Reader, I can see the people, places and classes as a graph with their links, so that I understand who is related to whom. | See the town as a graph | The first thing a reader sees: every person and place with a portrait, and the stated facts drawn as links between them. | — | — | — | — | — | false | customer | 200 | 1 | true | true | true |
| US-002 | As a Reader, I can state a new fact, so that I see what follows from it. | Add a fact and watch it ripple | A small form to say something new about the cast; the graph updates and anything newly concluded is marked as concluded. | — | — | — | — | — | false | customer | 200 | 2 | true | true | false |
| US-003 | As a Reader, I can switch each rule on or off, so that I see what each rule contributes. | Switch the rules on and off | One switch per rule. Turning one off removes what only it concluded; turning it on brings it back. | — | — | — | — | — | false | customer | 200 | 3 | true | true | true |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Acceptance Criterion** | What is being committed to for a story, one testable statement per row. The unit of pricing and the acceptance ledger. | — |
| ERB User Story | Thuộc tính đã được định nghĩa. | _The story this criterion belongs to._ |
| Criterion | Thuộc tính đã được định nghĩa. | _The testable statement._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _The order criteria are read in._ |
| Depends on Criterion | Thuộc tính đã được định nghĩa. | _A criterion that must pass before this one is meaningful._ |
| Is Accepted | Đúng khi chuỗi rỗng. | _True once the client has accepted this criterion as met._ |
| Accepted At | Thuộc tính đã được định nghĩa. | _When IsAccepted was last set true. Cleared when the acceptance is withdrawn._ |
| Accepted by | Thuộc tính đã được định nghĩa. | _Who accepted it: an email address or a name. Blank when the editor does not know._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Criterion | Sort Order | Is Accepted | Accepted At | Accepted by |
|---|---|---|---|---|
| Every person and place in the cast appears as a node with a portrait or a label. | 1 | false | — | — |
| Each stated fact is drawn as a labelled link between its two nodes. | 2 | false | — | — |
| The graph fits and is readable on a phone screen 360px wide. | 3 | false | — | — |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Proposal Section** | Your own prose for the proposal, keyed by section. A meta table that drives the document only. | — |
| Section Key | Thuộc tính đã được định nghĩa. | _Which section this targets, for example what-this-is or cost-curve._ |
| Title | Thuộc tính đã được định nghĩa. | _Heading override; blank keeps the shipped heading._ |
| Body | Thuộc tính đã được định nghĩa. | _The prose. Supports **bold**, *italic* and {placeholder} facts._ |
| Mode | Thuộc tính đã được định nghĩa. | _replace, append or prepend; default append._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Order within a section key._ |
| Client Visible | Đúng khi chuỗi rỗng. | _False hides this row from the client-facing document._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Section Key | Title | Body | Mode | Sort Order | Client Visible |
|---|---|---|---|---|---|
| masthead | The South Park Ontology Explainer | — | — | 1 | true |
| thesis | One town, four tabs, one set of facts | Start on the original explainer page, then edit the same ontology as statements, as concepts and as one cohesive model, through Excel or in the rulebook editor, and watch every change show up everywhere else. You pick from {{stories}} stories; your pick comes to {{total}}. | — | 2 | true |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Status Snapshot** | The delivery status at one moment, appended whenever acceptance or scope changes, so progress over time is a list of rows (a burn-up), not git archaeology. Counts cover the in-scope stories only. | — |
| Taken At | Thuộc tính đã được định nghĩa. | _When this status was recorded._ |
| ERB Build Phase | Thuộc tính đã được định nghĩa. | _The phase that was the current bid when the snapshot was taken._ |
| Stories in Scope | Thuộc tính đã được định nghĩa. | _How many stories were in scope._ |
| Criteria Total | Thuộc tính đã được định nghĩa. | _Acceptance criteria across the in-scope stories._ |
| Criteria Accepted | Thuộc tính đã được định nghĩa. | _Of those, how many were accepted._ |
| Units Total | Thuộc tính đã được định nghĩa. | _Units of work in scope: criteria times their story effort weight._ |
| Units Accepted | Thuộc tính đã được định nghĩa. | _Units of work accepted._ |
| Accepted Percent | Thuộc tính đã được định nghĩa. | _UnitsAccepted as a percentage of UnitsTotal, 0 to 100._ |
| Note | Thuộc tính đã được định nghĩa. | _What changed, for example criterion acc-01-a accepted._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Story Dependency** | One row per prerequisite: the story cannot be delivered without the one it depends on. A story may need several. Together with ERBUserStories.DependsOnStory these edges must stay acyclic; picking a story brings every prerequisite, dropping one takes every dependent. | — |
| ERB User Story | Thuộc tính đã được định nghĩa. | _The story that has the prerequisite._ |
| Depends on Story | Thuộc tính đã được định nghĩa. | _The story it needs first._ |
| Note | Thuộc tính đã được định nghĩa. | _Why the dependency exists, when it is not obvious._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Note |
|---|
| The concept tables are one of the forms that must show a change. |
| The model is one of the forms that must show a change. |
| The concepts it returns are the concept tables. |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Proposal Line** | Proposal lines beyond the stories: a deliverable we build, a service, a licence, maintenance, or a third party cost passed through at cost. Every amount is a stored number. The build total of a pick is its stories plus its one-time build lines; a percent line is a percent of that build total, worked out at pick time. | — |
| Title | Thuộc tính đã được định nghĩa. | _The line as the customer reads it._ |
| Description | Thuộc tính đã được định nghĩa. | _What it covers._ |
| Kind | Thuộc tính đã được định nghĩa. | _build (a deliverable we build: counts toward the build total), service (time-based work such as lab or field-trial support), license, maintenance, pass-through (a third party cost charged at cost: never discounted, shown apart from our price) or other._ |
| Basis | Thuộc tính đã được định nghĩa. | _fixed (Amount), percent (Percent of the picked build total: stories plus one-time build lines) or hourly (Hours times HourlyRate)._ |
| Amount | Thuộc tính đã được định nghĩa. | _The amount of a fixed line._ |
| Percent | Thuộc tính đã được định nghĩa. | _The percent of a percent line, 0 to 100._ |
| Hours | Thuộc tính đã được định nghĩa. | _The hours of an hourly line._ |
| Hourly Rate | Thuộc tính đã được định nghĩa. | _The rate of an hourly line._ |
| Recurrence | Thuộc tính đã được định nghĩa. | _one-time, monthly or yearly._ |
| Yearly Amount | Thuộc tính đã được định nghĩa. | _For a monthly line: what it costs paid a year at a time (500 for a 50 a month line). Set, the customer chooses to pay monthly or yearly; blank, monthly only._ |
| Is Optional | Đúng khi chuỗi rỗng. | _True lets the customer leave the line out._ |
| Is Included by Default | Đúng khi chuỗi rỗng. | _For an optional line: true ticks it when the proposal first opens._ |
| Is Estimate | Đúng khi chuỗi rỗng. | _True when Amount is our estimate of a price someone else sets (a licence, lab fees): shown as an estimate until their quote replaces it._ |
| Line Group | Thuộc tính đã được định nghĩa. | _The heading the line is listed under on the menu, such as Getting to the field or Third-party costs. Blank lists it under its kind._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Display order._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Discount Tier** | Volume discount tiers. When the discountable total of a pick (every one-time line and story that is not pass-through) reaches MinimumAmount, Percent comes off it; the highest tier reached applies. Recurring and pass-through amounts are never discounted. | — |
| Title | Thuộc tính đã được định nghĩa. | _The tier as the customer reads it._ |
| Minimum Amount | Thuộc tính đã được định nghĩa. | _The discountable total at which the tier starts._ |
| Percent | Thuộc tính đã được định nghĩa. | _The discount, 0 to 100._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Display order._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **App User** | The people who may sign in. There is no sign-up: a proven email address only gets someone in when it is a row here and IsActive. Roles come from this table, never from a token. Added by the effortless-magic-links seed because the project had no table of people of its own. | — |
| Email Address | Thuộc tính đã được định nghĩa. | _The address the person signs in with. Matched case-blind against the email they prove._ |
| Display Name | Thuộc tính đã được định nghĩa. | _How the app shows this person._ |
| App Role | Thuộc tính đã được định nghĩa. | _What the person may do: a row of AppRoles (admin, member, ...)._ |
| Is Active | Đúng khi chuỗi rỗng. | _False keeps the row but lets the person in no more, open sessions included._ |
| Name | Có cùng giá trị với trường “display name” của chính app user đó. | _Order 1. Display label for this person._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Email Address | Display Name | Is Active | Name ƒ |
|---|---|---|---|
| admin@southpark.test | Town Admin | true | Town Admin |
| stan@southpark.test | Stan | true | Stan |
| ej@effortlessapi.com | EJ | true | EJ |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **App Role** | What a signed-in person may be. A person's AppRole points here; policies ask app.has_role('<AppRoleId>'). Added by the effortless-magic-links seed because the project had no roles of its own. | — |
| Title | Thuộc tính đã được định nghĩa. | _How the app shows the role._ |
| Description | Thuộc tính đã được định nghĩa. | _What someone holding it does._ |
| Name | Có cùng giá trị với trường “title” của chính app role đó. | _Order 1. Display label for this role._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Title | Description | Name ƒ |
|---|---|---|
| Admin | Sees and changes everything, manages who may sign in. | Admin |
| Member | Uses the app. | Member |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Customization** | SQL the rulebook's field model cannot express, carried with the rulebook to Dev and to every published stage (update-effortless-schema.sql). A row named for a lettered file is that file's SQL. | — |
| Name | Thuộc tính đã được định nghĩa. | _The file it becomes (02b-customize-functions.sql, 04b-customize-policies.sql, ...) or the object an override replaces._ |
| Customization Type | Thuộc tính đã được định nghĩa. | _FunctionOverride or SchemaOverride for an override; anything for a named file._ |
| SQL Code | Thuộc tính đã được định nghĩa. | _The SQL._ |
| SQL Target | Thuộc tính đã được định nghĩa. | _Empty or Postgres._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name | Customization Type | SQL Code | SQL Target |
|---|---|---|---|
| 02b-customize-functions.sql | Custom | -- >>> effortless-magic-links (02b-customize-functions.sql; written by server/magic-links/scripts/install.mjs from magic-links.config.json: change the config and re-run it, never edit here)<br>-- The database half of sign-in (effortless-magic-links). Becomes the seed's block in the<br>-- project's ERBCustomizations row "02b-customize-functions.sql", so it reaches Dev (the build<br>-- seeds postgres/02b-customize-functions.sql from it) and every published stage (the release<br>-- runs it inside update-effortless-schema.sql, as the database owner). Idempotent.<br>--<br>-- The chain: a person proves an email (magic-links, checked by the project's server), the<br>-- server asks auth.issue_session(email) for this app's own session, and every request runs<br>-- inside auth.sign_in(session), which checks it and keeps the claims for that transaction.<br>-- The policies (the 04b block) read app.session().<br>--<br>-- Sessions are HS256 tokens signed with a key that belongs to THIS database: made here on<br>-- first install, kept in auth.ml_key, which no request role can read. A Dev session is worth<br>-- nothing on Production, and there is no key to copy around.<br>--<br>-- Placeholders {{...}} are filled from magic-links.config.json by server/sql.js.<br><br>CREATE SCHEMA IF NOT EXISTS auth;<br>CREATE SCHEMA IF NOT EXISTS app;<br>GRANT USAGE ON SCHEMA auth TO PUBLIC;<br>GRANT USAGE ON SCHEMA app TO PUBLIC;<br><br>CREATE TABLE IF NOT EXISTS auth.ml_key (<br>  id         integer     PRIMARY KEY DEFAULT 1 CHECK (id = 1),<br>  k_ipad     bytea       NOT NULL,<br>  k_opad     bytea       NOT NULL,<br>  created_at timestamptz NOT NULL DEFAULT now()<br>);<br>-- stage = 'live' once a published stage has started against this database. Never undone.<br>CREATE TABLE IF NOT EXISTS auth.ml_settings (<br>  key   text PRIMARY KEY,<br>  value text NOT NULL<br>);<br>REVOKE ALL ON auth.ml_key, auth.ml_settings FROM PUBLIC;<br><br>-- ---------------------------------------------------------------- bytes<br><br>CREATE OR REPLACE FUNCTION auth.ml_xor(b bytea, pad integer) RETURNS bytea<br>LANGUAGE plpgsql IMMUTABLE AS $f$<br>DECLARE out bytea := b; i integer;<br>BEGIN<br>  FOR i IN 0 .. length(b) - 1 LOOP<br>    out := set_byte(out, i, get_byte(b, i) # pad);<br>  END LOOP;<br>  RETURN out;<br>END $f$;<br><br>CREATE OR REPLACE FUNCTION auth.ml_b64url(b bytea) RETURNS text<br>LANGUAGE sql IMMUTABLE AS $f$ SELECT translate(encode(b, 'base64'), E'+/=\n', '-_') $f$;<br><br>CREATE OR REPLACE FUNCTION auth.ml_b64url_decode(p text) RETURNS bytea<br>LANGUAGE sql IMMUTABLE AS $f$<br>  SELECT decode(translate(p, '-_', '+/') \|\| repeat('=', (4 - length(p) % 4) % 4), 'base64')<br>$f$;<br><br>-- The key: 64 random bytes (the SHA-256 block size), stored as the two padded halves HMAC uses.<br>-- gen_random_uuid() is core since Postgres 13 and draws from the strong random source.<br>INSERT INTO auth.ml_key (id, k_ipad, k_opad)<br>SELECT 1, auth.ml_xor(k, 54), auth.ml_xor(k, 92)<br>  FROM (SELECT sha256(convert_to(gen_random_uuid()::text \|\| gen_random_uuid()::text, 'UTF8'))<br>            \|\| sha256(convert_to(gen_random_uuid()::text \|\| gen_random_uuid()::text, 'UTF8')) AS k) s<br>ON CONFLICT (id) DO NOTHING;<br><br>-- HMAC-SHA256(key, msg) = H(k_opad \|\| H(k_ipad \|\| msg)). Only the owner's own functions call it.<br>CREATE OR REPLACE FUNCTION auth.ml_hmac(msg text) RETURNS bytea<br>LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  SELECT sha256(k.k_opad \|\| sha256(k.k_ipad \|\| convert_to(msg, 'UTF8'))) FROM auth.ml_key k WHERE k.id = 1<br>$f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_hmac(text) FROM PUBLIC;<br><br>-- ---------------------------------------------------------------- live or simulated<br><br>CREATE OR REPLACE FUNCTION auth.is_live() RETURNS boolean<br>LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  SELECT coalesce((SELECT s.value = 'live' FROM auth.ml_settings s WHERE s.key = 'stage'), false)<br>$f$;<br><br>-- One way. The project's server calls it when it starts on a published stage.<br>CREATE OR REPLACE FUNCTION auth.go_live() RETURNS void<br>LANGUAGE sql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  INSERT INTO auth.ml_settings (key, value) VALUES ('stage', 'live')<br>  ON CONFLICT (key) DO UPDATE SET value = 'live'<br>$f$;<br><br>-- ---------------------------------------------------------------- the people (the mapping)<br><br>-- One approved person, read through the users view as the owner (row security off, so it<br>-- works before anyone is signed in). Late-bound: a project whose users table has not been<br>-- built yet still installs, and finds nobody.<br>CREATE OR REPLACE FUNCTION auth.ml_user(p_email text, p_key text)<br>RETURNS TABLE (user_key text, email text, name text, active boolean, roles text[], extra jsonb)<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog, public SET row_security = off AS $f$<br>BEGIN<br>  RETURN QUERY<br>  SELECT (u."app_user_id")::text, lower((u."email_address")::text), (u."display_name")::text,<br>         (coalesce(u."is_active", true)), (array_remove(string_to_array(replace(coalesce(u."app_role"::text, ''), ' ', ''), ','), '')), ('{}'::jsonb)<br>    FROM public."vw_app_users" u<br>   WHERE CASE WHEN p_key IS NOT NULL THEN (u."app_user_id")::text = p_key<br>              ELSE lower((u."email_address")::text) = lower(p_email) END<br>   ORDER BY (coalesce(u."is_active", true)) DESC<br>   LIMIT 1;<br>EXCEPTION WHEN undefined_table OR undefined_column THEN<br>  RETURN;<br>END $f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_user(text, text) FROM PUBLIC;<br><br>-- Before any code is sent: is this an approved, active person? Says nothing else.<br>CREATE OR REPLACE FUNCTION auth.email_is_approved(p_email text) RETURNS boolean<br>LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  SELECT coalesce((SELECT u.active FROM auth.ml_user(p_email, NULL) u), false)<br>$f$;<br><br>-- ---------------------------------------------------------------- sessions<br><br>CREATE OR REPLACE FUNCTION auth.ml_sign(claims jsonb) RETURNS text<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>DECLARE input text;<br>BEGIN<br>  input := auth.ml_b64url(convert_to('{"alg":"HS256","typ":"JWT"}', 'UTF8'))<br>        \|\| '.' \|\| auth.ml_b64url(convert_to(claims::text, 'UTF8'));<br>  RETURN input \|\| '.' \|\| auth.ml_b64url(auth.ml_hmac(input));<br>END $f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_sign(jsonb) FROM PUBLIC;<br><br>CREATE OR REPLACE FUNCTION auth.ml_issue(p_email text, p_simulated boolean) RETURNS text<br>LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>DECLARE u record; now_s bigint := floor(extract(epoch FROM clock_timestamp()));<br>BEGIN<br>  IF p_simulated AND auth.is_live() THEN<br>    RAISE EXCEPTION 'magic_links: this database has run real sign-in; simulated users are refused for good';<br>  END IF;<br>  SELECT * INTO u FROM auth.ml_user(p_email, NULL);<br>  IF NOT FOUND OR NOT u.active THEN RETURN NULL; END IF;<br>  RETURN auth.ml_sign(<br>    u.extra<br>    \|\| jsonb_build_object('iss', 'effortless-magic-links', 'sub', u.user_key, 'email', u.email,<br>                          'name', u.name, 'roles', to_jsonb(u.roles), 'role', u.roles[1],<br>                          'iat', now_s, 'exp', now_s + 28800)<br>    \|\| CASE WHEN p_simulated THEN '{"simulated": true}'::jsonb ELSE '{}'::jsonb END);<br>END $f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_issue(text, boolean) FROM PUBLIC;<br><br>-- After the email is proven (the project's server checks the magic-links token). NULL when the<br>-- address is not an approved, active person.<br>CREATE OR REPLACE FUNCTION auth.issue_session(p_email text) RETURNS text<br>LANGUAGE sql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$ SELECT auth.ml_issue(p_email, false) $f$;<br><br>-- Dev's "pick your user": the same session, marked simulated. Refused on a live database.<br>CREATE OR REPLACE FUNCTION auth.issue_simulated_session(p_email text) RETURNS text<br>LANGUAGE sql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$ SELECT auth.ml_issue(p_email, true) $f$;<br><br>-- The claims of a good session, refreshed from the person's row (roles, name, extra claims), or<br>-- NULL: a bad signature, expired, simulated on a live database, or the person is gone or inactive.<br>CREATE OR REPLACE FUNCTION auth.read_session(token text) RETURNS jsonb<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>DECLARE parts text[]; claims jsonb; u record;<br>BEGIN<br>  IF token IS NULL OR token !~ '^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$' THEN RETURN NULL; END IF;<br>  parts := string_to_array(token, '.');<br>  IF auth.ml_b64url(auth.ml_hmac(parts[1] \|\| '.' \|\| parts[2])) <> parts[3] THEN RETURN NULL; END IF;<br>  claims := convert_from(auth.ml_b64url_decode(parts[2]), 'UTF8')::jsonb;<br>  IF coalesce((claims ->> 'exp')::numeric, 0) <= extract(epoch FROM clock_timestamp()) THEN RETURN NULL; END IF;<br>  IF coalesce((claims ->> 'simulated')::boolean, false) AND auth.is_live() THEN RETURN NULL; END IF;<br>  SELECT * INTO u FROM auth.ml_user(NULL, claims ->> 'sub');<br>  IF NOT FOUND OR NOT u.active THEN RETURN NULL; END IF;<br>  RETURN claims \|\| u.extra<br>      \|\| jsonb_build_object('email', u.email, 'name', u.name, 'roles', to_jsonb(u.roles), 'role', u.roles[1]);<br>END $f$;<br><br>-- Every request: BEGIN; SELECT auth.sign_in($session); <the query>; COMMIT.<br>-- Keeps the claims for this transaction (app.jwt, which the editor's generated RBAC helpers read<br>-- too) and, on a connection that row-level security does not hold (a superuser, as in Dev, or the<br>-- tables' owner), switches to ml_app so it does. No SET clause on purpose: one would scope the<br>-- role change to the function.<br>CREATE OR REPLACE FUNCTION auth.sign_in(token text) RETURNS text<br>LANGUAGE plpgsql VOLATILE AS $f$<br>DECLARE c jsonb; unheld boolean;<br>BEGIN<br>  c := auth.read_session(token);<br>  IF c IS NULL THEN<br>    RAISE EXCEPTION 'invalid_session: sign in again' USING ERRCODE = '28000';<br>  END IF;<br>  PERFORM pg_catalog.set_config('app.jwt', c::text, true);<br>  SELECT r.rolsuper OR r.rolbypassrls INTO unheld FROM pg_catalog.pg_roles r WHERE r.rolname = current_user;<br>  IF NOT unheld THEN<br>    unheld := EXISTS (SELECT 1 FROM pg_catalog.pg_class t JOIN pg_catalog.pg_namespace n ON n.oid = t.relnamespace<br>                       WHERE n.nspname = 'public' AND t.relkind IN ('r', 'p') AND t.relowner = (SELECT oid FROM pg_catalog.pg_roles WHERE rolname = current_user));<br>  END IF;<br>  IF unheld THEN<br>    IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_roles WHERE rolname = 'ml_app')<br>       OR NOT pg_catalog.pg_has_role(current_user, 'ml_app', 'MEMBER') THEN<br>      RAISE EXCEPTION 'magic_links: % is not held to row-level security, and there is no ml_app role it may run as', current_user;<br>    END IF;<br>    PERFORM pg_catalog.set_config('role', 'ml_app', true);<br>  END IF;<br>  RETURN c ->> 'email';<br>END $f$;<br><br>-- Code that must act for nobody in particular (a webhook, bookkeeping) on a published stage,<br>-- where the app's connection is held to row-level security: BEGIN; SELECT auth.as_system(); ...<br>CREATE OR REPLACE FUNCTION auth.as_system() RETURNS void<br>LANGUAGE sql VOLATILE AS $f$ SELECT pg_catalog.set_config('app.ml_system', 'on', true) $f$;<br><br>-- Dev's pick-your-user list. Refused on a live database.<br>CREATE OR REPLACE FUNCTION auth.simulated_users()<br>RETURNS TABLE (user_key text, email text, name text, roles text[])<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog, public SET row_security = off AS $f$<br>BEGIN<br>  IF auth.is_live() THEN RAISE EXCEPTION 'magic_links: simulated users are refused on a live database'; END IF;<br>  RETURN QUERY<br>  SELECT (u."app_user_id")::text, lower((u."email_address")::text), (u."display_name")::text, (array_remove(string_to_array(replace(coalesce(u."app_role"::text, ''), ' ', ''), ','), ''))<br>    FROM public."vw_app_users" u<br>   WHERE (coalesce(u."is_active", true)) AND (u."email_address") IS NOT NULL<br>   ORDER BY 4, 3, 2;<br>EXCEPTION WHEN undefined_table OR undefined_column THEN<br>  RETURN;<br>END $f$;<br><br>-- How many active people hold the admin role (the setup screen's "ready to publish").<br>CREATE OR REPLACE FUNCTION auth.admin_count() RETURNS integer<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog, public SET row_security = off AS $f$<br>DECLARE n integer;<br>BEGIN<br>  SELECT count(*) INTO n FROM public."vw_app_users" u<br>   WHERE (coalesce(u."is_active", true)) AND EXISTS (SELECT 1 FROM unnest(array_remove(string_to_array(replace(coalesce(u."app_role"::text, ''), ' ', ''), ','), '')) r WHERE lower(r) = lower('admin'));<br>  RETURN n;<br>EXCEPTION WHEN undefined_table OR undefined_column THEN<br>  RETURN 0;<br>END $f$;<br><br>-- ---------------------------------------------------------------- what policies read<br><br>CREATE OR REPLACE FUNCTION app.session() RETURNS jsonb<br>LANGUAGE sql STABLE AS $f$ SELECT coalesce(nullif(current_setting('app.jwt', true), '')::jsonb, '{}'::jsonb) $f$;<br><br>CREATE OR REPLACE FUNCTION app.is_signed_in() RETURNS boolean<br>LANGUAGE sql STABLE AS $f$ SELECT app.session() ? 'sub' $f$;<br><br>CREATE OR REPLACE FUNCTION app.user_key() RETURNS text<br>LANGUAGE sql STABLE AS $f$ SELECT nullif(app.session() ->> 'sub', '') $f$;<br><br>CREATE OR REPLACE FUNCTION app.jwt_email() RETURNS text<br>LANGUAGE sql STABLE AS $f$ SELECT nullif(app.session() ->> 'email', '') $f$;<br><br>CREATE OR REPLACE FUNCTION app.claim(p_name text) RETURNS text<br>LANGUAGE sql STABLE AS $f$ SELECT app.session() ->> p_name $f$;<br><br>-- The parameter keeps bases' name (required_role): bases' core defines app.has_role too, and CREATE OR REPLACE<br>-- cannot rename a parameter, so on a published stage a different name stops the release.<br>CREATE OR REPLACE FUNCTION app.has_role(required_role text) RETURNS boolean<br>LANGUAGE sql STABLE AS $f$<br>  SELECT EXISTS (SELECT 1 FROM jsonb_array_elements_text(coalesce(app.session() -> 'roles', '[]'::jsonb)) r<br>                  WHERE lower(r) = lower(required_role))<br>$f$;<br><br>CREATE OR REPLACE FUNCTION app.is_admin() RETURNS boolean<br>LANGUAGE sql STABLE AS $f$ SELECT app.has_role('admin') $f$;<br><br>CREATE OR REPLACE FUNCTION app.is_system() RETURNS boolean<br>LANGUAGE sql STABLE AS $f$ SELECT coalesce(current_setting('app.ml_system', true), '') = 'on' $f$;<br>-- <<< effortless-magic-links<br> | Postgres |
| 04b-customize-policies.sql | Custom | -- >>> effortless-magic-links (04b-customize-policies.sql; written by server/magic-links/scripts/install.mjs from magic-links.config.json: change the config and re-run it, never edit here)<br>-- The database enforces (effortless-magic-links). Becomes the seed's block in the project's<br>-- ERBCustomizations row "04b-customize-policies.sql": Dev runs it after every rebuild (the build<br>-- seeds postgres/04b-customize-policies.sql from the row) and every published stage runs it on<br>-- every publish (update-effortless-schema.sql, section 9, as the database owner), so policies a<br>-- rebuild drops come straight back. Idempotent.<br>--<br>--   * Policies apply to every role that is not the tables' owner or a superuser: on a published<br>--     stage that is the app's own connection (<database>_app); in Dev, where the API connects as a<br>--     superuser, auth.sign_in switches to ml_app, made here when this connection may make roles.<br>--   * every table gets ml_require_signed_in, RESTRICTIVE: whatever else a policy says, nobody who<br>--     is not signed in (or system code, auth.as_system) reads or writes a row.<br>--   * a table with no policy of the project's own also gets ml_allow_all, so out of the box any<br>--     signed-in person can do anything. The moment the project writes a policy for a table (any<br>--     name not starting ml_), that default steps aside and never ORs the stricter rule away.<br>--     (effortless_app_all, the platform's own default for the app role, is not the project's.)<br>--   * the people: you read your own row, an admin reads and changes everyone. The roles: anyone<br>--     signed in reads them, an admin changes them.<br>--   * every vw_* view runs as the caller (security_invoker), or it would walk past all of this.<br><br>DO $ml$<br>DECLARE r record; is_super boolean;<br>BEGIN<br>  IF current_setting('server_version_num')::int < 150000 THEN<br>    RAISE EXCEPTION 'effortless-magic-links needs Postgres 15+ (security_invoker views); found %', current_setting('server_version');<br>  END IF;<br><br>  SELECT rolsuper INTO is_super FROM pg_roles WHERE rolname = current_user;<br>  IF is_super AND NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'ml_app') THEN<br>    CREATE ROLE ml_app NOLOGIN;<br>  END IF;<br>  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'ml_app') AND is_super THEN<br>    GRANT USAGE ON SCHEMA public, app, auth TO ml_app;<br>    GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO ml_app;<br>    GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO ml_app;<br>    GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO ml_app;<br>    ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO ml_app;<br>    ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO ml_app;<br>  END IF;<br><br>  FOR r IN SELECT c.relname, c.relkind<br>             FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace<br>            WHERE n.nspname = 'public' AND c.relkind IN ('r', 'p', 'v') LOOP<br>    IF r.relkind = 'v' THEN<br>      EXECUTE format('ALTER VIEW public.%I SET (security_invoker = true)', r.relname);<br>      CONTINUE;<br>    END IF;<br><br>    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_require_signed_in ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_allow_all ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_people_read ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_people_write ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_roles_read ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_roles_write ON public.%I', r.relname);<br><br>    EXECUTE format($p$CREATE POLICY ml_require_signed_in ON public.%I AS RESTRICTIVE FOR ALL<br>      USING ((SELECT app.is_system() OR app.is_signed_in()))<br>      WITH CHECK ((SELECT app.is_system() OR app.is_signed_in()))$p$, r.relname);<br><br>    IF r.relname = 'app_users' THEN<br>      EXECUTE format($p$CREATE POLICY ml_people_read ON public.%I FOR SELECT<br>        USING ((SELECT app.is_system() OR app.is_admin()) OR ("app_user_id"::text = app.user_key()))$p$, r.relname);<br>      EXECUTE format($p$CREATE POLICY ml_people_write ON public.%I FOR ALL<br>        USING ((SELECT app.is_system() OR app.is_admin()))<br>        WITH CHECK ((SELECT app.is_system() OR app.is_admin()))$p$, r.relname);<br>    ELSIF r.relname = NULL THEN<br>      EXECUTE format($p$CREATE POLICY ml_people_read ON public.%I FOR SELECT<br>        USING ((SELECT app.is_system() OR app.is_admin()) OR (false))$p$, r.relname);<br>      EXECUTE format($p$CREATE POLICY ml_people_write ON public.%I FOR ALL<br>        USING ((SELECT app.is_system() OR app.is_admin()))<br>        WITH CHECK ((SELECT app.is_system() OR app.is_admin()))$p$, r.relname);<br>    ELSIF r.relname = 'app_roles' THEN<br>      EXECUTE format('CREATE POLICY ml_roles_read ON public.%I FOR SELECT USING (true)', r.relname);<br>      EXECUTE format($p$CREATE POLICY ml_roles_write ON public.%I FOR ALL<br>        USING ((SELECT app.is_system() OR app.is_admin()))<br>        WITH CHECK ((SELECT app.is_system() OR app.is_admin()))$p$, r.relname);<br>    ELSIF NOT EXISTS (SELECT 1 FROM pg_policies<br>                       WHERE schemaname = 'public' AND tablename = r.relname<br>                         AND policyname NOT LIKE 'ml\_%' AND policyname <> 'effortless_app_all') THEN<br>      EXECUTE format('CREATE POLICY ml_allow_all ON public.%I FOR ALL USING (true) WITH CHECK (true)', r.relname);<br>    END IF;<br>  END LOOP;<br>END $ml$;<br>-- <<< effortless-magic-links<br> | Postgres |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Town** | A person's towns (SAAS-PLAN.md). A town is a list of versions (RulebookVersions rows whose Town is this row): each a snapshot of the whole town at a moment, shown at home as a house. The rows are kept in the site's own database, like RulebookVersions; the rulebook file holds none. | — |
| Name | Có cùng giá trị với trường “label” của chính town đó. | _Order 1. The town as it is named._ |
| Label | Thuộc tính đã được định nghĩa. | _The town's name, as its owner sees it at home._ |
| App User | Thuộc tính đã được định nghĩa. | _The person whose town it is (an AppUsers row). Only that person sees it and opens its versions._ |
| Created At | Thuộc tính đã được định nghĩa. | _When the town was made._ |
| Started From | Thuộc tính đã được định nghĩa. | _What the town was started from: the name of the template its first version was copied from._ |

## 2 Kiểu dữ kiện

- Mỗi **firing kind** tham chiếu đến đúng một **rule**
- Mỗi **thing** có thể tham chiếu đến một **portrait**
- Mỗi **portrait aliase** tham chiếu đến đúng một **portrait**
- Mỗi **property** có thể tham chiếu đến một **thing**
- Mỗi **property axiom** tham chiếu đến đúng một **firing kind**
- Mỗi **property axiom** tham chiếu đến đúng một **property**
- Mỗi **statement** tham chiếu đến đúng một **graph**
- Mỗi **statement** tham chiếu đến đúng một **thing**
- Mỗi **statement** tham chiếu đến đúng một **property**
- Mỗi **firing** tham chiếu đến đúng một **firing kind**
- Mỗi **firing** tham chiếu đến đúng một **rule**
- Mỗi **firing** tham chiếu đến đúng một **statement**
- Mỗi **disjoint check** tham chiếu đến đúng một **graph**
- Mỗi **disjoint check** tham chiếu đến đúng một **rule**
- Mỗi **disjoint check** tham chiếu đến đúng một **statement**
- Mỗi **vocabulary link** có thể tham chiếu đến một **thing**
- Mỗi **vocabulary link** có thể tham chiếu đến một **property**
- Mỗi **vocabulary link** tham chiếu đến đúng một **vocabulary**
- Mỗi **competency question** tham chiếu đến đúng một **thing**
- Mỗi **competency question** tham chiếu đến đúng một **property**
- Mỗi **scenario** tham chiếu đến đúng một **graph**
- Mỗi **scenario fact change** tham chiếu đến đúng một **scenario**
- Mỗi **scenario fact change** tham chiếu đến đúng một **thing**
- Mỗi **scenario fact change** tham chiếu đến đúng một **property**
- Mỗi **scenario rule setting** tham chiếu đến đúng một **scenario**
- Mỗi **scenario rule setting** tham chiếu đến đúng một **rule**
- Mỗi **scenario pick** tham chiếu đến đúng một **scenario**
- Mỗi **scenario departure** tham chiếu đến đúng một **scenario**
- Mỗi **rulebook version** có thể tham chiếu đến một **engine**
- Mỗi **rulebook version** có thể tham chiếu đến một **town**
- Mỗi **ERB table** có thể tham chiếu đến một **ERB table**
- Mỗi **ERB field** có thể tham chiếu đến một **ERB table**
- Mỗi **ERB user** có thể tham chiếu đến một **ERB role**
- Mỗi **ERB role table permission** có thể tham chiếu đến một **ERB role**
- Mỗi **ERB role table permission** có thể tham chiếu đến một **ERB table**
- Mỗi **ERB role field permission** có thể tham chiếu đến một **ERB role**
- Mỗi **ERB role field permission** có thể tham chiếu đến một **ERB field**
- Mỗi **ERB package** có thể tham chiếu đến một **ERB build phase**
- Mỗi **ERB epic** có thể tham chiếu đến một **ERB package**
- Mỗi **ERB feature** có thể tham chiếu đến một **ERB epic**
- Mỗi **ERB feature** có thể tham chiếu đến một **ERB package**
- Mỗi **ERB user story** có thể tham chiếu đến một **ERB build phase**
- Mỗi **ERB user story** có thể tham chiếu đến một **ERB epic**
- Mỗi **ERB user story** có thể tham chiếu đến một **ERB feature**
- Mỗi **ERB user story** có thể tham chiếu đến một **ERB effort class**
- Mỗi **ERB user story** có thể tham chiếu đến một **ERB user story**
- Mỗi **ERB acceptance criterion** có thể tham chiếu đến một **ERB user story**
- Mỗi **ERB acceptance criterion** có thể tham chiếu đến một **ERB acceptance criterion**
- Mỗi **ERB status snapshot** có thể tham chiếu đến một **ERB build phase**
- Mỗi **ERB story dependency** có thể tham chiếu đến một **ERB user story**
- Mỗi **app user** có thể tham chiếu đến một **app role**
- Mỗi **town** tham chiếu đến đúng một **app user**

## 3 Quy tắc tác nghiệp

_Quy tắc tác nghiệp nêu những điều mà doanh nghiệp **bắt buộc**, **nghiêm cấm** hoặc
khuyến nghị (**nên**). Quy tắc cấu trúc bắt nguồn từ các trường bắt buộc và khóa ngoại;
quy tắc ngữ nghĩa bắt nguồn từ bảng Constraints, mỗi quy tắc căn cứ vào một giá trị logic mà bộ quy tắc
đã tính sẵn (được tham chiếu chéo dưới dạng DR-N trong phần Quy tắc định nghĩa bên dưới)._

### Ràng buộc cấu trúc (từ lược đồ)

- Mỗi graph **phải** có label, literal quote, literal type marker, built in source text, user source text, no conclusions text, rounds, big school min size và street speed, đồng thời được ghi nhận rõ là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không và là “closed” hay không.
- Mỗi rule **phải** có label, explanation và sort order, đồng thời được ghi nhận rõ là “enabled” hay không và là “addition” hay không.
- Mỗi firing kind **phải** tham chiếu đến đúng một rule.
- Mỗi firing kind **phải** có wording và sort order.
- Mỗi thing **phải** có label, kind và sort order.
- Mỗi portrait **phải** có display name, page, image và sort order.
- Mỗi portrait aliase **phải** tham chiếu đến đúng một portrait.
- Mỗi property **phải** có label, property kind và sort order, đồng thời được ghi nhận rõ là “user addable” hay không, có “one current value” hay không, là “symmetric” hay không và là “transitive” hay không.
- Mỗi property axiom **phải** tham chiếu đến đúng một firing kind với vai trò kind.
- Mỗi property axiom **phải** tham chiếu đến đúng một property.
- Mỗi property axiom **phải** tham chiếu đến đúng một property với vai trò first.
- Mỗi statement **phải** tham chiếu đến đúng một graph.
- Mỗi statement **phải** tham chiếu đến đúng một thing với vai trò subject.
- Mỗi statement **phải** tham chiếu đến đúng một property.
- Mỗi statement **phải** có activation seq và sort order, đồng thời được ghi nhận rõ là “listed” hay không, là “built in” hay không, là “detail” hay không và là “stated” hay không.
- Mỗi firing **phải** tham chiếu đến đúng một firing kind với vai trò kind.
- Mỗi firing **phải** tham chiếu đến đúng một rule.
- Mỗi firing **phải** tham chiếu đến đúng một statement với vai trò target.
- Mỗi firing **phải** tham chiếu đến đúng một statement với vai trò first.
- Mỗi disjoint check **phải** tham chiếu đến đúng một graph.
- Mỗi disjoint check **phải** tham chiếu đến đúng một rule.
- Mỗi disjoint check **phải** tham chiếu đến đúng một statement với vai trò first.
- Mỗi disjoint check **phải** tham chiếu đến đúng một statement với vai trò second.
- Mỗi vocabulary **phải** có label, namespace và sort order.
- Mỗi vocabulary link **phải** tham chiếu đến đúng một vocabulary.
- Mỗi vocabulary link **phải** có relation, local name và sort order.
- Mỗi competency question **phải** tham chiếu đến đúng một thing với vai trò subject.
- Mỗi competency question **phải** tham chiếu đến đúng một property.
- Mỗi competency question **phải** tham chiếu đến đúng một thing với vai trò object.
- Mỗi competency question **phải** có question, expected, rules on, source và sort order.
- Mỗi scenario **phải** tham chiếu đến đúng một graph.
- Mỗi scenario **phải** có label, sort order, button group và fact baseline, đồng thời được ghi nhận rõ là “primary” hay không, thỏa điều kiện “clears selection” hay không, thỏa điều kiện “clears form message” hay không và là “everyone leaves” hay không.
- Mỗi scenario fact change **phải** tham chiếu đến đúng một scenario.
- Mỗi scenario fact change **phải** tham chiếu đến đúng một thing với vai trò subject.
- Mỗi scenario fact change **phải** tham chiếu đến đúng một property.
- Mỗi scenario fact change **phải** có action và sort order, đồng thời được ghi nhận rõ thỏa điều kiện “adds to list” hay không.
- Mỗi scenario rule setting **phải** tham chiếu đến đúng một scenario.
- Mỗi scenario rule setting **phải** tham chiếu đến đúng một rule.
- Mỗi scenario rule setting **phải** được ghi nhận rõ là “enabled” hay không.
- Mỗi scenario pick **phải** tham chiếu đến đúng một scenario.
- Mỗi scenario pick **phải** có pick kind và pick, đồng thời được ghi nhận rõ là “on” hay không.
- Mỗi scenario departure **phải** tham chiếu đến đúng một scenario.
- Mỗi scenario departure **phải** có thing.
- Mỗi node layout **phải** có layout, node key, x và y.
- Mỗi layout slot **phải** có sort order, x và y.
- Mỗi page text **phải** có text.
- Mỗi engine **phải** có label, substrate, description và sort order, đồng thời được ghi nhận rõ là “default” hay không.
- Mỗi rulebook tool **phải** có label, adds, sort order và form.
- Mỗi stop **phải** có number, label, chip label, shows, adds, editor path và form.
- Mỗi app user **phải** có email address, đồng thời được ghi nhận rõ là “active” hay không.
- Mỗi ERB customization **phải** có name.
- Mỗi town **phải** tham chiếu đến đúng một app user.
- Mỗi town **phải** có label và created at.

## 4 Quy tắc định nghĩa

_Mọi phát biểu đều diễn đạt sự thật trong lĩnh vực nghiệp vụ; chúng không phải là
thủ tục, cũng không phải là mệnh lệnh. Tài liệu dùng “chỉ khi” thay cho “khi và chỉ khi” để một
điều kiện cần một chiều không bị hiểu nhầm thành một quan hệ tương đương. Nhãn
**⚠︎ máy móc** đánh dấu quy tắc có cách diễn đạt tất định, trung thành với công thức
nhưng còn vụng — đó là gợi ý cho một lượt biên tập lại (không bắt buộc) về sau, không phải là lỗi._

| ID | Quy tắc khai báo |
|----|------------------|
| **DR-1 Name** | Trường “name” của mỗi graph có cùng giá trị với trường “label” của chính graph đó. |
| **DR-2 Count of Stated Facts** | Trường “count of stated facts” của mỗi graph là giá trị tổng cộng của trường “in effect unit” trên các statements liên quan đến graph đó. |
| **DR-3 Count of Conclusions** | Trường “count of conclusions” của mỗi graph là giá trị tổng cộng của trường “conclusion unit” trên các statements liên quan đến graph đó. |
| **DR-4 Count of Violations** | Trường “count of violations” của mỗi graph là giá trị tổng cộng của trường “violation unit” trên các disjoint checks liên quan đến graph đó. |
| **DR-5 Is Consistent** | Mỗi graph được coi là “consistent” nếu count of violations là 0. |
| **DR-6 Count of Pending Conclusions** | Trường “count of pending conclusions” của mỗi graph là giá trị tổng cộng của trường “pending unit” trên các statements liên quan đến graph đó. |
| **DR-7 Is Complete** | Mỗi graph được coi là “complete” nếu count of pending conclusions là 0. |
| **DR-8 Conclusions Message** | Trường “conclusions message” của mỗi graph được xác định theo thứ tự ưu tiên sau:<br>1. no conclusions text, nếu count of conclusions là 0;<br>2. trong mọi trường hợp còn lại, chuỗi rỗng. |
| **DR-9 Count of Facts to Add** | Trường “count of facts to add” của mỗi graph là giá trị tổng cộng của trường “listed off unit” trên các statements liên quan đến graph đó. |
| **DR-10 Has Facts to Add** | Mỗi graph được coi là có “facts to add” nếu count of facts to add lớn hơn 0. |
| **DR-11 Next Fact Sort Order** | Trường “next fact sort order” của mỗi graph là giá trị nhỏ nhất của trường “sort order” trên các statements liên quan đến graph đó, chỉ tính các bản ghi là “listed off unit”. |
| **DR-12 Max Activation Seq** | Trường “max activation seq” của mỗi graph là giá trị lớn nhất của trường “activation seq” trên các statements liên quan đến graph đó. |
| **DR-13 Next Activation Seq** | Trường “next activation seq” của mỗi graph được tính bằng max activation seq cộng 1. |
| **DR-14 Max Listed Sort Order** | Trường “max listed sort order” của mỗi graph là giá trị lớn nhất của trường “sort order” trên các statements liên quan đến graph đó, chỉ tính các bản ghi là “listed unit”. |
| **DR-15 Next Listed Sort Order** | Trường “next listed sort order” của mỗi graph được tính bằng max listed sort order cộng 1. |
| **DR-16 Max Sort Order** | Trường “max sort order” của mỗi graph là giá trị lớn nhất của trường “sort order” trên các statements liên quan đến graph đó. |
| **DR-17 Next Candidate Sort Order** | Trường “next candidate sort order” của mỗi graph được tính bằng max sort order cộng 1. |
| **DR-18 Name** | Trường “name” của mỗi rule có cùng giá trị với trường “label” của chính rule đó. |
| **DR-19 Name** | Trường “name” của mỗi firing kind có cùng giá trị với trường “wording” của chính firing kind đó. |
| **DR-20 Rule Enabled** | Trường “rule enabled” của mỗi firing kind có giá trị đúng khi bản ghi liên kết qua trường “rule” là “enabled”. |
| **DR-21 Portrait Name** | Trường “portrait name” của mỗi thing là trường “display name” của bản ghi liên kết qua trường “portrait”. |
| **DR-22 Portrait Page** | Trường “portrait page” của mỗi thing được lấy từ bản ghi liên kết qua trường “portrait”. |
| **DR-23 Portrait Image** | Trường “portrait image” của mỗi thing được lấy từ bản ghi liên kết qua trường “portrait”. |
| **DR-24 Name** | Trường “name” của mỗi thing có cùng giá trị với trường “label” của chính thing đó. |
| **DR-25 Node Key** | Trường “node key” của mỗi thing có cùng giá trị với trường “thing ID” của chính thing đó. |
| **DR-26 Count of Children** | Trường “count of children” của mỗi thing là giá trị tổng cộng của trường “parent unit” trên các statements liên quan đến thing đó. |
| **DR-27 Count of Grandchildren** | Trường “count of grandchildren” của mỗi thing là giá trị tổng cộng của trường “grandparent unit” trên các statements liên quan đến thing đó. |
| **DR-28 Count of Descendants** | Trường “count of descendants” của mỗi thing là giá trị tổng cộng của trường “ancestor unit” trên các statements liên quan đến thing đó. |
| **DR-29 Count As Place** | Trường “count as place” của mỗi thing là giá trị tổng cộng của trường “place unit” trên các statements liên quan đến thing đó. |
| **DR-30 Count As Subject** | Trường “count as subject” của mỗi thing là giá trị tổng cộng của trường “holds unit” trên các statements liên quan đến thing đó. |
| **DR-31 Count As Object** | Trường “count as object” của mỗi thing là giá trị tổng cộng của trường “holds unit” trên các statements liên quan đến thing đó. |
| **DR-32 Is in Graph** | Mỗi thing được coi là “in graph” nếu ít nhất một trong các điều kiện sau đúng: count as subject lớn hơn 0 hoặc count as object lớn hơn 0. |
| **DR-33 Node Kind** | Trường “node kind” của mỗi thing được xác định theo thứ tự ưu tiên sau:<br>1. chuỗi rỗng, nếu kind để trống;<br>2. “class”, nếu kind là “class”;<br>3. “place”, nếu count as place lớn hơn 0;<br>4. trong mọi trường hợp còn lại, “person”. |
| **DR-34 Name** | Trường “name” của mỗi portrait có cùng giá trị với trường “display name” của chính portrait đó. |
| **DR-35 Name** | Trường “name” của mỗi portrait aliase có cùng giá trị với trường “portrait alias ID” của chính portrait aliase đó. |
| **DR-36 Name** | Trường “name” của mỗi property có cùng giá trị với trường “label” của chính property đó. |
| **DR-37 Name** | Trường “name” của mỗi property axiom có cùng giá trị với trường “property axiom ID” của chính property axiom đó. |
| **DR-38 Subject Label** | Trường “subject label” của mỗi statement được lấy từ bản ghi liên kết qua trường “subject”. |
| **DR-39 Property Label** | Trường “property label” của mỗi statement được lấy từ bản ghi liên kết qua trường “property”. |
| **DR-40 Object Label** | Trường “object label” của mỗi statement được lấy từ bản ghi liên kết qua trường “object thing”. |
| **DR-41 Property Datatype** | Trường “property datatype” của mỗi statement được lấy từ bản ghi liên kết qua trường “property”. |
| **DR-42 Property Has One Current Value** | Trường “property has one current value” của mỗi statement có giá trị đúng khi bản ghi liên kết qua trường “property” có “one current value”. |
| **DR-43 Property is Out of Ontology** | Trường “property is out of ontology” của mỗi statement có giá trị đúng khi bản ghi liên kết qua trường “property” là “out of ontology”. |
| **DR-44 Property Domain Class** | Trường “property domain class” của mỗi statement được lấy từ bản ghi liên kết qua trường “property”. |
| **DR-45 Property Range Class** | Trường “property range class” của mỗi statement được lấy từ bản ghi liên kết qua trường “property”. |
| **DR-46 Literal Quote** | Trường “literal quote” của mỗi statement được lấy từ bản ghi liên kết qua trường “graph”. |
| **DR-47 Literal Type Marker** | Trường “literal type marker” của mỗi statement được lấy từ bản ghi liên kết qua trường “graph”. |
| **DR-48 Built in Source Text** | Trường “built in source text” của mỗi statement được lấy từ bản ghi liên kết qua trường “graph”. |
| **DR-49 User Source Text** | Trường “user source text” của mỗi statement được lấy từ bản ghi liên kết qua trường “graph”. |
| **DR-50 Next Fact Sort Order** | Trường “next fact sort order” của mỗi statement được lấy từ bản ghi liên kết qua trường “graph”. |
| **DR-51 Is Literal** | Mỗi statement được coi là “literal” nếu object thing để trống. |
| **DR-52 Object Text** | Trường “object text” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. object value, nếu object thing để trống;<br>2. trong mọi trường hợp còn lại, object label. |
| **DR-53 Name** | Trường “name” của mỗi statement được tính bằng subject label, tiếp theo là dấu cách, tiếp theo là property label, tiếp theo là dấu cách, tiếp theo là object text. |
| **DR-54 Words** | Trường “words” của mỗi statement được tính bằng subject label, tiếp theo là dấu cách, tiếp theo là property label, tiếp theo là dấu cách, tiếp theo là literal quote, tiếp theo là object value, tiếp theo là literal quote, tiếp theo là literal type marker, tiếp theo là property datatype nếu object thing để trống, trong mọi trường hợp còn lại là object label. ⚠︎ máy móc <!-- rulespeak:reword --> |
| **DR-55 Source** | Trường “source” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. built in source text, nếu cờ “built in” được bật;<br>2. trong mọi trường hợp còn lại, user source text. |
| **DR-56 Subject Property Key** | Trường “subject property key” của mỗi statement được tính bằng subject, tiếp theo là “|”, tiếp theo là property. |
| **DR-57 Latest Sibling Activation Seq** | Trường “latest sibling activation seq” của mỗi statement là giá trị lớn nhất của trường “activation seq” trên các statements liên quan đến statement đó. |
| **DR-58 Is in Effect When Stated** | Mỗi statement được coi là “in effect when stated” nếu tất cả các điều kiện sau đều đúng: activation seq lớn hơn 0 và ít nhất một trong các điều kiện sau đúng: cờ “property has one current value” không được bật hoặc activation seq là latest sibling activation seq. |
| **DR-59 Is in Effect** | Mỗi statement được coi là “in effect” nếu tất cả các điều kiện sau đều đúng: cờ “stated” được bật; cờ “property is out of ontology” không được bật; và ít nhất một trong các điều kiện sau đúng: cờ “property has one current value” không được bật hoặc activation seq là latest sibling activation seq. |
| **DR-60 Listed Unit** | Trường “listed unit” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “listed” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-61 In Effect Unit** | Trường “in effect unit” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “in effect” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-62 Listed Off Unit** | Trường “listed off unit” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: cờ “listed” được bật và cờ “in effect” không được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-63 Is Next to Add** | Mỗi statement được coi là “next to add” nếu tất cả các điều kiện sau đều đúng: listed off unit là 1 và sort order là next fact sort order. |
| **DR-64 Count of Firings in Round1** | Trường “count of firings in round1” của mỗi statement là giá trị tổng cộng của trường “fired in round1 unit” trên các firings liên quan đến statement đó. |
| **DR-65 Holds After Round1** | Mỗi statement được coi là thỏa điều kiện “holds after round1” nếu ít nhất một trong các điều kiện sau đúng: cờ “in effect” được bật hoặc count of firings in round1 lớn hơn 0. |
| **DR-66 Count of Firings in Round2** | Trường “count of firings in round2” của mỗi statement là giá trị tổng cộng của trường “fired in round2 unit” trên các firings liên quan đến statement đó. |
| **DR-67 Holds After Round2** | Mỗi statement được coi là thỏa điều kiện “holds after round2” nếu ít nhất một trong các điều kiện sau đúng: cờ “in effect” được bật hoặc count of firings in round2 lớn hơn 0. |
| **DR-68 Count of Firings in Round3** | Trường “count of firings in round3” của mỗi statement là giá trị tổng cộng của trường “fired in round3 unit” trên các firings liên quan đến statement đó. |
| **DR-69 Holds** | Mỗi statement được đánh dấu là “holds” nếu ít nhất một trong các điều kiện sau đúng: cờ “in effect” được bật hoặc count of firings in round3 lớn hơn 0. |
| **DR-70 Is Conclusion** | Mỗi statement được coi là “conclusion” nếu tất cả các điều kiện sau đều đúng: cờ “holds” được bật và cờ “in effect” không được bật. |
| **DR-71 Holds Unit** | Trường “holds unit” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “holds” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-72 Conclusion Unit** | Trường “conclusion unit” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “conclusion” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-73 Concluded Round** | Trường “concluded round” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. 0, nếu cờ “in effect” được bật;<br>2. 1, nếu cờ “holds after round1” được bật;<br>3. 2, nếu cờ “holds after round2” được bật;<br>4. 3, nếu cờ “holds” được bật;<br>5. trong mọi trường hợp còn lại, 0. |
| **DR-74 Ancestor Unit** | Trường “ancestor unit” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: cờ “holds” được bật và property là “isAncestorOf”;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-75 Parent Unit** | Trường “parent unit” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: cờ “holds” được bật và property là “isParentOf”;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-76 Grandparent Unit** | Trường “grandparent unit” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: cờ “holds” được bật và property là “isGrandparentOf”;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-77 Place Unit** | Trường “place unit” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: cờ “holds” được bật và property là “attends”;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-78 First Round One Order Key** | Trường “first round one order key” của mỗi statement là giá trị nhỏ nhất của trường “round one order key” trên các firings liên quan đến statement đó, chỉ tính các bản ghi là “round one single fired unit”. |
| **DR-79 Snap Position** | Trường “snap position” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. sort order, nếu cờ “in effect” được bật;<br>2. 100000 cộng first round one order key, nếu first round one order key lớn hơn 0;<br>3. concluded round nhân 1000000 cộng sort order, nếu cờ “holds” được bật;<br>4. trong mọi trường hợp còn lại, 0. |
| **DR-80 First Fired Order Key** | Trường “first fired order key” của mỗi statement là giá trị nhỏ nhất của trường “order key” trên các firings liên quan đến statement đó, chỉ tính các bản ghi là “fired unit”. |
| **DR-81 Subject Node Key** | Trường “subject node key” của mỗi statement có cùng giá trị với trường “subject” của chính statement đó. |
| **DR-82 Object Node Key** | Trường “object node key” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. “literal|”, tiếp theo là object value, tiếp theo là “|”, tiếp theo là property datatype, nếu object thing để trống;<br>2. trong mọi trường hợp còn lại, object thing. |
| **DR-83 Object Thing Node Kind** | Trường “object thing node kind” của mỗi statement được lấy từ bản ghi liên kết qua trường “object thing”. |
| **DR-84 Object Node Kind** | Trường “object node kind” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. “value”, nếu object thing để trống;<br>2. trong mọi trường hợp còn lại, object thing node kind. |
| **DR-85 Object Value Node Label** | Trường “object value node label” của mỗi statement được lấy từ bản ghi liên kết qua trường “property”. |
| **DR-86 Count of Violations As First** | Trường “count of violations as first” của mỗi statement là giá trị tổng cộng của trường “violation unit” trên các disjoint checks liên quan đến statement đó. |
| **DR-87 Count of Violations As Second** | Trường “count of violations as second” của mỗi statement là giá trị tổng cộng của trường “violation unit” trên các disjoint checks liên quan đến statement đó. |
| **DR-88 Is in Contradiction** | Mỗi statement được coi là “in contradiction” nếu ít nhất một trong các điều kiện sau đúng: count of violations as first lớn hơn 0 hoặc count of violations as second lớn hơn 0. |
| **DR-89 Count of Pending Firings** | Trường “count of pending firings” của mỗi statement là giá trị tổng cộng của trường “pending unit” trên các firings liên quan đến statement đó. |
| **DR-90 Pending Unit** | Trường “pending unit” của mỗi statement được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu count of pending firings lớn hơn 0;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-91 Rule Enabled** | Trường “rule enabled” của mỗi firing có giá trị đúng khi bản ghi liên kết qua trường “rule” là “enabled”. |
| **DR-92 Kind Wording** | Trường “kind wording” của mỗi firing được lấy từ bản ghi liên kết qua trường “kind”. |
| **DR-93 Kind Sort Order** | Trường “kind sort order” của mỗi firing được lấy từ bản ghi liên kết qua trường “kind”. |
| **DR-94 Target Subject Label** | Trường “target subject label” của mỗi firing được lấy từ bản ghi liên kết qua trường “target”. |
| **DR-95 Target Property Label** | Trường “target property label” của mỗi firing được lấy từ bản ghi liên kết qua trường “target”. |
| **DR-96 Target Object Text** | Trường “target object text” của mỗi firing được lấy từ bản ghi liên kết qua trường “target”. |
| **DR-97 Target is Conclusion** | Trường “target is conclusion” của mỗi firing có giá trị đúng khi bản ghi liên kết qua trường “target” là “conclusion”. |
| **DR-98 Target Subject Node Key** | Trường “target subject node key” của mỗi firing được lấy từ bản ghi liên kết qua trường “target”. |
| **DR-99 Target Object Node Key** | Trường “target object node key” của mỗi firing được lấy từ bản ghi liên kết qua trường “target”. |
| **DR-100 Target First Fired Order Key** | Trường “target first fired order key” của mỗi firing được lấy từ bản ghi liên kết qua trường “target”. |
| **DR-101 First Words** | Trường “first words” của mỗi firing được lấy từ bản ghi liên kết qua trường “first”. |
| **DR-102 Second Words** | Trường “second words” của mỗi firing được lấy từ bản ghi liên kết qua trường “second”. |
| **DR-103 First is in Effect** | Trường “first is in effect” của mỗi firing có giá trị đúng khi bản ghi liên kết qua trường “first” là “in effect”. |
| **DR-104 First Property** | Trường “first property” của mỗi firing được lấy từ bản ghi liên kết qua trường “first”. |
| **DR-105 First Property Domain Class** | Trường “first property domain class” của mỗi firing được lấy từ bản ghi liên kết qua trường “first”. |
| **DR-106 First Property Range Class** | Trường “first property range class” của mỗi firing được lấy từ bản ghi liên kết qua trường “first”. |
| **DR-107 First Sort Order** | Trường “first sort order” của mỗi firing được lấy từ bản ghi liên kết qua trường “first”. |
| **DR-108 Second is in Effect** | Trường “second is in effect” của mỗi firing có giá trị đúng khi bản ghi liên kết qua trường “second” là “in effect”. |
| **DR-109 First Holds After Round1** | Trường “first holds after round1” của mỗi firing có giá trị đúng khi bản ghi liên kết qua trường “first” thỏa điều kiện “holds after round1”. |
| **DR-110 Second Holds After Round1** | Trường “second holds after round1” của mỗi firing có giá trị đúng khi bản ghi liên kết qua trường “second” thỏa điều kiện “holds after round1”. |
| **DR-111 First Holds After Round2** | Trường “first holds after round2” của mỗi firing có giá trị đúng khi bản ghi liên kết qua trường “first” thỏa điều kiện “holds after round2”. |
| **DR-112 Second Holds After Round2** | Trường “second holds after round2” của mỗi firing có giá trị đúng khi bản ghi liên kết qua trường “second” thỏa điều kiện “holds after round2”. |
| **DR-113 First Holds** | Trường “first holds” của mỗi firing có giá trị đúng khi bản ghi liên kết qua trường “first” thỏa điều kiện “holds”. |
| **DR-114 Second Holds** | Trường “second holds” của mỗi firing có giá trị đúng khi bản ghi liên kết qua trường “second” thỏa điều kiện “holds”. |
| **DR-115 Target Holds** | Trường “target holds” của mỗi firing có giá trị đúng khi bản ghi liên kết qua trường “target” thỏa điều kiện “holds”. |
| **DR-116 Target Property** | Trường “target property” của mỗi firing được lấy từ bản ghi liên kết qua trường “target”. |
| **DR-117 Target Property is Out of Ontology** | Trường “target property is out of ontology” của mỗi firing có giá trị đúng khi bản ghi liên kết qua trường “target” là “out of ontology”. |
| **DR-118 Applies** | Mỗi firing được đánh dấu là “applies” nếu tất cả các điều kiện sau đều đúng: cờ “rule enabled” được bật và cờ “target property is out of ontology” không được bật. |
| **DR-119 First Snap Position** | Trường “first snap position” của mỗi firing được lấy từ bản ghi liên kết qua trường “first”. |
| **DR-120 Second Snap Position** | Trường “second snap position” của mỗi firing được lấy từ bản ghi liên kết qua trường “second”. |
| **DR-121 Fired in Round1 Unit** | Trường “fired in round1 unit” của mỗi firing được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: cờ “applies” được bật; cờ “first is in effect” được bật; và ít nhất một trong các điều kiện sau đúng: second để trống hoặc cờ “second is in effect” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-122 Fired in Round2 Unit** | Trường “fired in round2 unit” của mỗi firing được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: cờ “applies” được bật; cờ “first holds after round1” được bật; và ít nhất một trong các điều kiện sau đúng: second để trống hoặc cờ “second holds after round1” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-123 Fired in Round3 Unit** | Trường “fired in round3 unit” của mỗi firing được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: cờ “applies” được bật; cờ “first holds after round2” được bật; và ít nhất một trong các điều kiện sau đúng: second để trống hoặc cờ “second holds after round2” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-124 Round One Single Fired Unit** | Trường “round one single fired unit” của mỗi firing được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: fired in round1 unit là 1 và second để trống;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-125 Round One Order Key** | Trường “round one order key” của mỗi firing được tính bằng first sort order nhân 10 cộng kind sort order. |
| **DR-126 Pending Unit** | Trường “pending unit” của mỗi firing được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: cờ “applies” được bật; cờ “first holds” được bật; ít nhất một trong các điều kiện sau đúng: second để trống hoặc cờ “second holds” được bật; và cờ “target holds” không được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-127 Fired Unit** | Trường “fired unit” của mỗi firing có cùng giá trị với trường “fired in round3 unit” của chính firing đó. |
| **DR-128 Round** | Trường “round” của mỗi firing được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu fired in round1 unit là 1;<br>2. 2, nếu fired in round2 unit là 1;<br>3. 3, nếu fired in round3 unit là 1;<br>4. trong mọi trường hợp còn lại, 0. |
| **DR-129 Order Key** | Trường “order key” của mỗi firing được tính bằng round nhân 1000000000000000 cộng first snap position nhân 100000000 cộng kind sort order nhân 10000000 cộng 0 nếu second để trống, trong mọi trường hợp còn lại là second snap position. |
| **DR-130 Is Chosen** | Mỗi firing được coi là “chosen” nếu tất cả các điều kiện sau đều đúng: fired unit là 1, cờ “target is conclusion” được bật và order key là target first fired order key. |
| **DR-131 Card Text** | Trường “card text” của mỗi firing được xác định theo thứ tự ưu tiên sau:<br>1. “Worked out by the ”, tiếp theo là kind wording, tiếp theo là “ from “”, tiếp theo là first words, tiếp theo là “””, tiếp theo là “ and “”, tiếp theo là second words, tiếp theo là “”” nếu ít nhất một trong các điều kiện sau đúng: kind là “chain” hoặc kind là “transitive”, trong mọi trường hợp còn lại là “ and “”, tiếp theo là first property, tiếp theo là “ has domain ”, tiếp theo là first property domain class, tiếp theo là “”” nếu kind là “domain”, trong mọi trường hợp còn lại là “ and “”, tiếp theo là first property, tiếp theo là “ has range ”, tiếp theo là first property range class, tiếp theo là “”” nếu kind là “range”, trong mọi trường hợp còn lại là “ and “”, tiếp theo là first property, tiếp theo là “ is a subproperty of ”, tiếp theo là target property, tiếp theo là “””, tiếp theo là dấu chấm, nếu cờ “chosen” được bật;<br>2. trong mọi trường hợp còn lại, chuỗi rỗng. ⚠︎ máy móc <!-- rulespeak:reword --> |
| **DR-132 Name** | Trường “name” của mỗi firing có cùng giá trị với trường “firing ID” của chính firing đó. |
| **DR-133 Rule Enabled** | Trường “rule enabled” của mỗi disjoint check có giá trị đúng khi bản ghi liên kết qua trường “rule” là “enabled”. |
| **DR-134 First Holds** | Trường “first holds” của mỗi disjoint check có giá trị đúng khi bản ghi liên kết qua trường “first” thỏa điều kiện “holds”. |
| **DR-135 Second Holds** | Trường “second holds” của mỗi disjoint check có giá trị đúng khi bản ghi liên kết qua trường “second” thỏa điều kiện “holds”. |
| **DR-136 Subject Label** | Trường “subject label” của mỗi disjoint check được lấy từ bản ghi liên kết qua trường “first”. |
| **DR-137 Object Label** | Trường “object label” của mỗi disjoint check được lấy từ bản ghi liên kết qua trường “first”. |
| **DR-138 Violation Unit** | Trường “violation unit” của mỗi disjoint check được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: cờ “rule enabled” được bật, cờ “first holds” được bật và cờ “second holds” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-139 Alarm Text** | Trường “alarm text” của mỗi disjoint check được xác định theo thứ tự ưu tiên sau:<br>1. “Contradiction found. ”, tiếp theo là subject label, tiếp theo là “ is recorded as both parent and spouse of ”, tiếp theo là object label, tiếp theo là “. Check those facts and the selected disjoint rule.”, nếu violation unit là 1;<br>2. trong mọi trường hợp còn lại, chuỗi rỗng. |
| **DR-140 Name** | Trường “name” của mỗi disjoint check có cùng giá trị với trường “disjoint check ID” của chính disjoint check đó. |
| **DR-141 Name** | Trường “name” của mỗi vocabulary có cùng giá trị với trường “label” của chính vocabulary đó. |
| **DR-142 Namespace** | Trường “namespace” của mỗi vocabulary link được lấy từ bản ghi liên kết qua trường “vocabulary”. |
| **DR-143 Thing Label** | Trường “thing label” của mỗi vocabulary link được lấy từ bản ghi liên kết qua trường “thing”. |
| **DR-144 Property Label** | Trường “property label” của mỗi vocabulary link được lấy từ bản ghi liên kết qua trường “property”. |
| **DR-145 Curie** | Trường “curie” của mỗi vocabulary link được tính bằng vocabulary, tiếp theo là “:”, tiếp theo là local name. |
| **DR-146 Term Label** | Trường “term label” của mỗi vocabulary link được xác định theo thứ tự ưu tiên sau:<br>1. property label, nếu thing để trống;<br>2. trong mọi trường hợp còn lại, thing label. |
| **DR-147 Name** | Trường “name” của mỗi vocabulary link được tính bằng term label, tiếp theo là dấu cách, tiếp theo là relation, tiếp theo là dấu cách, tiếp theo là curie. |
| **DR-148 Name** | Trường “name” của mỗi scenario có cùng giá trị với trường “label” của chính scenario đó. |
| **DR-149 Graph Has Facts to Add** | Trường “graph has facts to add” của mỗi scenario có giá trị đúng khi bản ghi liên kết qua trường “graph” có “facts to add”. |
| **DR-150 Is Available** | Mỗi scenario được coi là “available” nếu ít nhất một trong các điều kiện sau đúng: fact baseline khác “next” hoặc cờ “graph has facts to add” được bật. |
| **DR-151 Name** | Trường “name” của mỗi scenario fact change có cùng giá trị với trường “scenario fact change ID” của chính scenario fact change đó. |
| **DR-152 Name** | Trường “name” của mỗi scenario rule setting có cùng giá trị với trường “scenario rule setting ID” của chính scenario rule setting đó. |
| **DR-153 Name** | Trường “name” của mỗi scenario pick có cùng giá trị với trường “scenario pick ID” của chính scenario pick đó. |
| **DR-154 Name** | Trường “name” của mỗi scenario departure có cùng giá trị với trường “scenario departure ID” của chính scenario departure đó. |
| **DR-155 Name** | Trường “name” của mỗi node layout có cùng giá trị với trường “node layout ID” của chính node layout đó. |
| **DR-156 Name** | Trường “name” của mỗi layout slot có cùng giá trị với trường “layout slot ID” của chính layout slot đó. |
| **DR-157 Name** | Trường “name” của mỗi page text có cùng giá trị với trường “page text ID” của chính page text đó. |
| **DR-158 Name** | Trường “name” của mỗi engine có cùng giá trị với trường “label” của chính engine đó. |
| **DR-159 Name** | Trường “name” của mỗi rulebook tool có cùng giá trị với trường “label” của chính rulebook tool đó. |
| **DR-160 Name** | Trường “name” của mỗi stop có cùng giá trị với trường “label” của chính stop đó. |
| **DR-161 Name** | Trường “name” của mỗi rulebook version được tính bằng “v”, tiếp theo là number. |
| **DR-162 Name** | Trường “name” của mỗi rulebook edit được tính bằng table name, tiếp theo là dấu cách, tiếp theo là row key. |
| **DR-163 Name** | Trường “name” của mỗi app user có cùng giá trị với trường “display name” của chính app user đó. |
| **DR-164 Name** | Trường “name” của mỗi app role có cùng giá trị với trường “title” của chính app role đó. |
| **DR-165 Name** | Trường “name” của mỗi town có cùng giá trị với trường “label” của chính town đó. |

## 5 Truy vết đến lược đồ

_Cột biểu thức là định nghĩa của quy tắc theo ký pháp Tài liệu —
cùng một logic mà bộ quy tắc lưu trữ, được viết cho người đọc nghiệp vụ._

| Phần tử lược đồ | Loại | Biểu thức |
|----------------|------|------------|
| **Graphs.Name** | công thức | `Label` |
| **Graphs.CountOfStatedFacts** | tổng hợp | `Sum(Statements.InEffectUnit via Graph)` |
| **Graphs.CountOfConclusions** | tổng hợp | `Sum(Statements.ConclusionUnit via Graph)` |
| **Graphs.CountOfViolations** | tổng hợp | `Sum(DisjointChecks.ViolationUnit via Graph)` |
| **Graphs.IsConsistent** | công thức | `CountOfViolations = 0` |
| **Graphs.CountOfPendingConclusions** | tổng hợp | `Sum(Statements.PendingUnit via Graph)` |
| **Graphs.IsComplete** | công thức | `CountOfPendingConclusions = 0` |
| **Graphs.ConclusionsMessage** | công thức | `If(CountOfConclusions = 0, NoConclusionsText, "")` |
| **Graphs.CountOfFactsToAdd** | tổng hợp | `Sum(Statements.ListedOffUnit via Graph)` |
| **Graphs.HasFactsToAdd** | công thức | `CountOfFactsToAdd > 0` |
| **Graphs.NextFactSortOrder** | tổng hợp | `Min(Statements.SortOrder via Graph)` |
| **Graphs.MaxActivationSeq** | tổng hợp | `Max(Statements.ActivationSeq via Graph)` |
| **Graphs.NextActivationSeq** | công thức | `MaxActivationSeq + 1` |
| **Graphs.MaxListedSortOrder** | tổng hợp | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextListedSortOrder** | công thức | `MaxListedSortOrder + 1` |
| **Graphs.MaxSortOrder** | tổng hợp | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextCandidateSortOrder** | công thức | `MaxSortOrder + 1` |
| **Rules.Name** | công thức | `Label` |
| **FiringKinds.Name** | công thức | `Wording` |
| **FiringKinds.RuleEnabled** | tra cứu | `Lookup(Rules.IsEnabled via Rule)` |
| **Things.PortraitName** | tra cứu | `Lookup(Portraits.DisplayName via Portrait)` |
| **Things.PortraitPage** | tra cứu | `Lookup(Portraits.Page via Portrait)` |
| **Things.PortraitImage** | tra cứu | `Lookup(Portraits.Image via Portrait)` |
| **Things.Name** | công thức | `Label` |
| **Things.NodeKey** | công thức | `ThingId` |
| **Things.CountOfChildren** | tổng hợp | `Sum(Statements.ParentUnit via Subject)` |
| **Things.CountOfGrandchildren** | tổng hợp | `Sum(Statements.GrandparentUnit via Subject)` |
| **Things.CountOfDescendants** | tổng hợp | `Sum(Statements.AncestorUnit via Subject)` |
| **Things.CountAsPlace** | tổng hợp | `Sum(Statements.PlaceUnit via ObjectThing)` |
| **Things.CountAsSubject** | tổng hợp | `Sum(Statements.HoldsUnit via Subject)` |
| **Things.CountAsObject** | tổng hợp | `Sum(Statements.HoldsUnit via ObjectThing)` |
| **Things.IsInGraph** | công thức | `Or(CountAsSubject > 0, CountAsObject > 0)` |
| **Things.NodeKind** | công thức | `If(Kind = "", "", If(Kind = "class", "class", If(CountAsPlace > 0, "place", "person")))` |
| **Portraits.Name** | công thức | `DisplayName` |
| **PortraitAliases.Name** | công thức | `PortraitAliasId` |
| **Properties.Name** | công thức | `Label` |
| **PropertyAxioms.Name** | công thức | `PropertyAxiomId` |
| **Statements.SubjectLabel** | tra cứu | `Lookup(Things.Label via Subject)` |
| **Statements.PropertyLabel** | tra cứu | `Lookup(Properties.Label via Property)` |
| **Statements.ObjectLabel** | tra cứu | `Lookup(Things.Label via ObjectThing)` |
| **Statements.PropertyDatatype** | tra cứu | `Lookup(Properties.Datatype via Property)` |
| **Statements.PropertyHasOneCurrentValue** | tra cứu | `Lookup(Properties.HasOneCurrentValue via Property)` |
| **Statements.PropertyIsOutOfOntology** | tra cứu | `Lookup(Properties.IsOutOfOntology via Property)` |
| **Statements.PropertyDomainClass** | tra cứu | `Lookup(Properties.DomainClass via Property)` |
| **Statements.PropertyRangeClass** | tra cứu | `Lookup(Properties.RangeClass via Property)` |
| **Statements.LiteralQuote** | tra cứu | `Lookup(Graphs.LiteralQuote via Graph)` |
| **Statements.LiteralTypeMarker** | tra cứu | `Lookup(Graphs.LiteralTypeMarker via Graph)` |
| **Statements.BuiltInSourceText** | tra cứu | `Lookup(Graphs.BuiltInSourceText via Graph)` |
| **Statements.UserSourceText** | tra cứu | `Lookup(Graphs.UserSourceText via Graph)` |
| **Statements.NextFactSortOrder** | tra cứu | `Lookup(Graphs.NextFactSortOrder via Graph)` |
| **Statements.IsLiteral** | công thức | `ObjectThing = ""` |
| **Statements.ObjectText** | công thức | `If(ObjectThing = "", ObjectValue, ObjectLabel)` |
| **Statements.Name** | công thức | `Concat(SubjectLabel, " ", PropertyLabel, " ", ObjectText)` |
| **Statements.Words** | công thức | `Concat(SubjectLabel, " ", PropertyLabel, " ", If(ObjectThing = "", Concat(LiteralQuote, ObjectValue, LiteralQuote, LiteralTypeMarker, PropertyDatatype), ObjectLabel))` |
| **Statements.Source** | công thức | `If(IsBuiltIn, BuiltInSourceText, UserSourceText)` |
| **Statements.SubjectPropertyKey** | công thức | `Concat(Subject, "\|", Property)` |
| **Statements.LatestSiblingActivationSeq** | tổng hợp | `Max(Statements.ActivationSeq via SubjectPropertyKey)` |
| **Statements.IsInEffectWhenStated** | công thức | `And(ActivationSeq > 0, Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.IsInEffect** | công thức | `And(IsStated, Not(PropertyIsOutOfOntology), Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.ListedUnit** | công thức | `If(IsListed, 1, 0)` |
| **Statements.InEffectUnit** | công thức | `If(IsInEffect, 1, 0)` |
| **Statements.ListedOffUnit** | công thức | `If(And(IsListed, Not(IsInEffect)), 1, 0)` |
| **Statements.IsNextToAdd** | công thức | `And(ListedOffUnit = 1, SortOrder = NextFactSortOrder)` |
| **Statements.CountOfFiringsInRound1** | tổng hợp | `Sum(Firings.FiredInRound1Unit via Target)` |
| **Statements.HoldsAfterRound1** | công thức | `If(Or(IsInEffect, CountOfFiringsInRound1 > 0), True())` |
| **Statements.CountOfFiringsInRound2** | tổng hợp | `Sum(Firings.FiredInRound2Unit via Target)` |
| **Statements.HoldsAfterRound2** | công thức | `If(Or(IsInEffect, CountOfFiringsInRound2 > 0), True())` |
| **Statements.CountOfFiringsInRound3** | tổng hợp | `Sum(Firings.FiredInRound3Unit via Target)` |
| **Statements.Holds** | công thức | `If(Or(IsInEffect, CountOfFiringsInRound3 > 0), True())` |
| **Statements.IsConclusion** | công thức | `If(And(Holds, Not(IsInEffect)), True())` |
| **Statements.HoldsUnit** | công thức | `If(Holds, 1, 0)` |
| **Statements.ConclusionUnit** | công thức | `If(IsConclusion, 1, 0)` |
| **Statements.ConcludedRound** | công thức | `If(IsInEffect, 0, If(HoldsAfterRound1, 1, If(HoldsAfterRound2, 2, If(Holds, 3, 0))))` |
| **Statements.AncestorUnit** | công thức | `If(And(Holds, Property = "isAncestorOf"), 1, 0)` |
| **Statements.ParentUnit** | công thức | `If(And(Holds, Property = "isParentOf"), 1, 0)` |
| **Statements.GrandparentUnit** | công thức | `If(And(Holds, Property = "isGrandparentOf"), 1, 0)` |
| **Statements.PlaceUnit** | công thức | `If(And(Holds, Property = "attends"), 1, 0)` |
| **Statements.FirstRoundOneOrderKey** | tổng hợp | `Min(Firings.RoundOneOrderKey via Target)` |
| **Statements.SnapPosition** | công thức | `If(IsInEffect, SortOrder, If(FirstRoundOneOrderKey > 0, 100000 + FirstRoundOneOrderKey, If(Holds, ConcludedRound * 1000000 + SortOrder, 0)))` |
| **Statements.FirstFiredOrderKey** | tổng hợp | `Min(Firings.OrderKey via Target)` |
| **Statements.SubjectNodeKey** | công thức | `Subject` |
| **Statements.ObjectNodeKey** | công thức | `If(ObjectThing = "", Concat("literal\|", ObjectValue, "\|", PropertyDatatype), ObjectThing)` |
| **Statements.ObjectThingNodeKind** | tra cứu | `Lookup(Things.NodeKind via ObjectThing)` |
| **Statements.ObjectNodeKind** | công thức | `If(ObjectThing = "", "value", ObjectThingNodeKind)` |
| **Statements.ObjectValueNodeLabel** | tra cứu | `Lookup(Properties.ValueNodeLabel via Property)` |
| **Statements.CountOfViolationsAsFirst** | tổng hợp | `Sum(DisjointChecks.ViolationUnit via First)` |
| **Statements.CountOfViolationsAsSecond** | tổng hợp | `Sum(DisjointChecks.ViolationUnit via Second)` |
| **Statements.IsInContradiction** | công thức | `Or(CountOfViolationsAsFirst > 0, CountOfViolationsAsSecond > 0)` |
| **Statements.CountOfPendingFirings** | tổng hợp | `Sum(Firings.PendingUnit via Target)` |
| **Statements.PendingUnit** | công thức | `If(CountOfPendingFirings > 0, 1, 0)` |
| **Firings.RuleEnabled** | tra cứu | `Lookup(Rules.IsEnabled via Rule)` |
| **Firings.KindWording** | tra cứu | `Lookup(FiringKinds.Wording via Kind)` |
| **Firings.KindSortOrder** | tra cứu | `Lookup(FiringKinds.SortOrder via Kind)` |
| **Firings.TargetSubjectLabel** | tra cứu | `Lookup(Statements.SubjectLabel via Target)` |
| **Firings.TargetPropertyLabel** | tra cứu | `Lookup(Statements.PropertyLabel via Target)` |
| **Firings.TargetObjectText** | tra cứu | `Lookup(Statements.ObjectText via Target)` |
| **Firings.TargetIsConclusion** | tra cứu | `Lookup(Statements.IsConclusion via Target)` |
| **Firings.TargetSubjectNodeKey** | tra cứu | `Lookup(Statements.SubjectNodeKey via Target)` |
| **Firings.TargetObjectNodeKey** | tra cứu | `Lookup(Statements.ObjectNodeKey via Target)` |
| **Firings.TargetFirstFiredOrderKey** | tra cứu | `Lookup(Statements.FirstFiredOrderKey via Target)` |
| **Firings.FirstWords** | tra cứu | `Lookup(Statements.Words via First)` |
| **Firings.SecondWords** | tra cứu | `Lookup(Statements.Words via Second)` |
| **Firings.FirstIsInEffect** | tra cứu | `Lookup(Statements.IsInEffect via First)` |
| **Firings.FirstProperty** | tra cứu | `Lookup(Statements.Property via First)` |
| **Firings.FirstPropertyDomainClass** | tra cứu | `Lookup(Statements.PropertyDomainClass via First)` |
| **Firings.FirstPropertyRangeClass** | tra cứu | `Lookup(Statements.PropertyRangeClass via First)` |
| **Firings.FirstSortOrder** | tra cứu | `Lookup(Statements.SortOrder via First)` |
| **Firings.SecondIsInEffect** | tra cứu | `Lookup(Statements.IsInEffect via Second)` |
| **Firings.FirstHoldsAfterRound1** | tra cứu | `Lookup(Statements.HoldsAfterRound1 via First)` |
| **Firings.SecondHoldsAfterRound1** | tra cứu | `Lookup(Statements.HoldsAfterRound1 via Second)` |
| **Firings.FirstHoldsAfterRound2** | tra cứu | `Lookup(Statements.HoldsAfterRound2 via First)` |
| **Firings.SecondHoldsAfterRound2** | tra cứu | `Lookup(Statements.HoldsAfterRound2 via Second)` |
| **Firings.FirstHolds** | tra cứu | `Lookup(Statements.Holds via First)` |
| **Firings.SecondHolds** | tra cứu | `Lookup(Statements.Holds via Second)` |
| **Firings.TargetHolds** | tra cứu | `Lookup(Statements.Holds via Target)` |
| **Firings.TargetProperty** | tra cứu | `Lookup(Statements.Property via Target)` |
| **Firings.TargetPropertyIsOutOfOntology** | tra cứu | `Lookup(Statements.PropertyIsOutOfOntology via Target)` |
| **Firings.Applies** | công thức | `And(RuleEnabled, Not(TargetPropertyIsOutOfOntology))` |
| **Firings.FirstSnapPosition** | tra cứu | `Lookup(Statements.SnapPosition via First)` |
| **Firings.SecondSnapPosition** | tra cứu | `Lookup(Statements.SnapPosition via Second)` |
| **Firings.FiredInRound1Unit** | công thức | `If(And(Applies, FirstIsInEffect, Or(Second = "", SecondIsInEffect)), 1, 0)` |
| **Firings.FiredInRound2Unit** | công thức | `If(And(Applies, FirstHoldsAfterRound1, Or(Second = "", SecondHoldsAfterRound1)), 1, 0)` |
| **Firings.FiredInRound3Unit** | công thức | `If(And(Applies, FirstHoldsAfterRound2, Or(Second = "", SecondHoldsAfterRound2)), 1, 0)` |
| **Firings.RoundOneSingleFiredUnit** | công thức | `If(And(FiredInRound1Unit = 1, Second = ""), 1, 0)` |
| **Firings.RoundOneOrderKey** | công thức | `FirstSortOrder * 10 + KindSortOrder` |
| **Firings.PendingUnit** | công thức | `If(And(Applies, FirstHolds, Or(Second = "", SecondHolds), Not(TargetHolds)), 1, 0)` |
| **Firings.FiredUnit** | công thức | `FiredInRound3Unit` |
| **Firings.Round** | công thức | `If(FiredInRound1Unit = 1, 1, If(FiredInRound2Unit = 1, 2, If(FiredInRound3Unit = 1, 3, 0)))` |
| **Firings.OrderKey** | công thức | `Round * 1000000000000000 + FirstSnapPosition * 100000000 + KindSortOrder * 10000000 + If(Second = "", 0, SecondSnapPosition)` |
| **Firings.IsChosen** | công thức | `And(FiredUnit = 1, TargetIsConclusion, OrderKey = TargetFirstFiredOrderKey)` |
| **Firings.CardText** | công thức | `If(IsChosen, Concat("Worked out by the ", KindWording, " from “", FirstWords, "”", If(Or(Kind = "chain", Kind = "transitive"), Concat(" and “", SecondWords, "”"), If(Kind = "domain", Concat(" and “", FirstProperty, " has domain ", FirstPropertyDomainClass, "”"), If(Kind = "range", Concat(" and “", FirstProperty, " has range ", FirstPropertyRangeClass, "”"), If(Kind = "subproperty", Concat(" and “", FirstProperty, " is a subproperty of ", TargetProperty, "”"), "")))), "."), "")` |
| **Firings.Name** | công thức | `FiringId` |
| **DisjointChecks.RuleEnabled** | tra cứu | `Lookup(Rules.IsEnabled via Rule)` |
| **DisjointChecks.FirstHolds** | tra cứu | `Lookup(Statements.Holds via First)` |
| **DisjointChecks.SecondHolds** | tra cứu | `Lookup(Statements.Holds via Second)` |
| **DisjointChecks.SubjectLabel** | tra cứu | `Lookup(Statements.SubjectLabel via First)` |
| **DisjointChecks.ObjectLabel** | tra cứu | `Lookup(Statements.ObjectLabel via First)` |
| **DisjointChecks.ViolationUnit** | công thức | `If(And(RuleEnabled, FirstHolds, SecondHolds), 1, 0)` |
| **DisjointChecks.AlarmText** | công thức | `If(ViolationUnit = 1, Concat("Contradiction found. ", SubjectLabel, " is recorded as both parent and spouse of ", ObjectLabel, ". Check those facts and the selected disjoint rule."), "")` |
| **DisjointChecks.Name** | công thức | `DisjointCheckId` |
| **Vocabularies.Name** | công thức | `Label` |
| **VocabularyLinks.Namespace** | tra cứu | `Lookup(Vocabularies.Namespace via Vocabulary)` |
| **VocabularyLinks.ThingLabel** | tra cứu | `Lookup(Things.Label via Thing)` |
| **VocabularyLinks.PropertyLabel** | tra cứu | `Lookup(Properties.Label via Property)` |
| **VocabularyLinks.Curie** | công thức | `Concat(Vocabulary, ":", LocalName)` |
| **VocabularyLinks.TermLabel** | công thức | `If(Thing = "", PropertyLabel, ThingLabel)` |
| **VocabularyLinks.Name** | công thức | `Concat(TermLabel, " ", Relation, " ", Curie)` |
| **Scenarios.Name** | công thức | `Label` |
| **Scenarios.GraphHasFactsToAdd** | tra cứu | `Lookup(Graphs.HasFactsToAdd via Graph)` |
| **Scenarios.IsAvailable** | công thức | `Or(FactBaseline <> "next", GraphHasFactsToAdd)` |
| **ScenarioFactChanges.Name** | công thức | `ScenarioFactChangeId` |
| **ScenarioRuleSettings.Name** | công thức | `ScenarioRuleSettingId` |
| **ScenarioPicks.Name** | công thức | `ScenarioPickId` |
| **ScenarioDepartures.Name** | công thức | `ScenarioDepartureId` |
| **NodeLayouts.Name** | công thức | `NodeLayoutId` |
| **LayoutSlots.Name** | công thức | `LayoutSlotId` |
| **PageTexts.Name** | công thức | `PageTextId` |
| **Engines.Name** | công thức | `Label` |
| **RulebookTools.Name** | công thức | `Label` |
| **Stops.Name** | công thức | `Label` |
| **RulebookVersions.Name** | công thức | `Concat("v", Number)` |
| **RulebookEdits.Name** | công thức | `Concat(TableName, " ", RowKey)` |
| **AppUsers.Name** | công thức | `DisplayName` |
| **AppRoles.Name** | công thức | `Title` |
| **Towns.Name** | công thức | `Label` |

---

> **RuleSpeak®** — ký pháp quy tắc nghiệp vụ khai báo do **Ronald G. Ross** sáng tạo, theo quy ước **SBVR** — sắp ra mắt. Trong lúc đó, trang này hiển thị tài liệu thông thường. [www.RonRoss.info](https://www.RonRoss.info)
