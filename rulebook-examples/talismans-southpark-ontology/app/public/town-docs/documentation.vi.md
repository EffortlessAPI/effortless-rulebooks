# 📘 South Park ontology, in SDLAF — Tài liệu

_Jessica Talisman's South Park ontology as an ordinary rulebook: Schema, Data, Lookups, Aggregations and side-effect-free Functions. Every fact her page can state is a row or a column of the table it is about (a person, a parenthood, a marriage, a friendship, an enrollment, a grade level), every one of her five rules is a field, and FactPatterns says where each kind of fact lives, so the same facts go to her ontology and come back. This rebuild added two rules to her five, here as in the ontology: Subproperty (a parent is an ancestor) and Transitive (an ancestor of an ancestor is an ancestor), in Ancestries and AncestryPaths._

> Các quy tắc nghiệp vụ dạng khai báo, được sinh ra từ bộ quy tắc. Mỗi phát biểu
> dưới đây diễn đạt một sự thật trong lĩnh vực nghiệp vụ — không phải là một thủ tục,
> cũng không phải là một mệnh lệnh. Các công thức của bộ quy tắc là nguồn sự thật duy nhất;
> tài liệu này là cách đọc các công thức đó bằng lời thông thường.

## 1 Từ vựng nghiệp vụ

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Reasoning** | The one world the rules reason over, and the switch of each rule: her five, and the two this rebuild added (Subproperty and Transitive). Every table links here, so each rule's switch is one lookup away from the field it gates, and every count of the world rolls up to this row. | — |
| Name | Có cùng giá trị với trường “label” của chính reasoning đó. | _The world's name._ |
| Label | Thuộc tính đã được định nghĩa. | _The name the page shows._ |
| Big School Min Size | Thuộc tính đã được định nghĩa. | _A setting of the town: a school with at least this many students is a big school._ |
| Big School is on | Đúng khi chuỗi rỗng. | _A switch of the pages, never of the town: whether the pages show the class Big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Big School Student is on | Đúng khi chuỗi rỗng. | _A switch of the pages, never of the town: whether the pages show the class At a big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Empty Building is on | Đúng khi chuỗi rỗng. | _A switch of the pages, never of the town: whether the pages show the class Empty building (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Street Friends Play is on | Đúng khi chuỗi rỗng. | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Juggler is on | Đúng khi chuỗi rỗng. | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Sibling Fights is on | Đúng khi chuỗi rỗng. | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Favorite Color is on | Đúng khi chuỗi rỗng. | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Address is on | Đúng khi chuỗi rỗng. | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Student Cap is on | Đúng khi chuỗi rỗng. | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Go to School is on | Đúng khi chuỗi rỗng. | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Big School is on | Đúng khi chuỗi rỗng. | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street School Bus is on | Đúng khi chuỗi rỗng. | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Empty School is on | Đúng khi chuỗi rỗng. | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Speed | Thuộc tính đã được định nghĩa. | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Street Note is Closed | Đúng khi chuỗi rỗng. | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Inverse is on | Đúng khi chuỗi rỗng. | _Her Inverse rule: a parenthood stated from one end is also true from the other._ |
| Symmetric is on | Đúng khi chuỗi rỗng. | _Her Symmetric rule: a marriage or a friendship is true for both people._ |
| Chain is on | Đúng khi chuỗi rỗng. | _Her Property chain rule: a parent of a parent is a grandparent._ |
| Domain Range is on | Đúng khi chuỗi rỗng. | _Her Domain and range rule, as this rebuild tells it: who attends, or has a grade level or a role, is a Student (her explainer concludes Person there); the place attended is a School._ |
| Disjoint is on | Đúng khi chuỗi rỗng. | _Her Disjoint rule: nobody is both the parent and the spouse of the same person._ |
| Subproperty is on | Đúng khi chuỗi rỗng. | _The Subproperty rule, which this rebuild added: a parent is also an ancestor (isParentOf is a subproperty of isAncestorOf)._ |
| Transitive is on | Đúng khi chuỗi rỗng. | _The Transitive rule, which this rebuild added: an ancestor of an ancestor is an ancestor (isAncestorOf is transitive)._ |
| Subclass is on | Đúng khi chuỗi rỗng. | _The Subclass rule, which this rebuild added: a member of a class is a member of the class it is a kind of (a Student is a Person)._ |
| Count of People | Số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “person”. | _Individuals known to be a Person, asserted or concluded._ |
| Count of Schools | Số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “school”. | _Individuals known to be a School, asserted or concluded._ |
| Count of Stated Parent of | Số lượng parenthoods liên quan đến reasoning đó, chỉ tính các bản ghi là “stated as parent of”. | _Stated isParentOf facts._ |
| Count of Stated Child of | Số lượng parenthoods liên quan đến reasoning đó, chỉ tính các bản ghi là “stated as child of”. | _Stated isChildOf facts._ |
| Count of Stated Marriages | Số lượng marriages liên quan đến reasoning đó. | _Stated isSpouseOf facts._ |
| Count of Stated Friendships | Số lượng friendships liên quan đến reasoning đó. | _Stated isFriendOf facts._ |
| Count of Stated Enrollments | Số lượng enrollments liên quan đến reasoning đó. | _Stated attends facts._ |
| Count of Stated Individual Facts | Giá trị tổng cộng của trường “stated fact count” trên các individuals liên quan đến reasoning đó. | _Facts stated on an individual's own row: its asserted classes and its age._ |
| Count of Current Grade Levels | Số lượng grade level records liên quan đến reasoning đó, chỉ tính các bản ghi là “current”. | _Grade levels in effect (one per individual)._ |
| Count of Current Roles | Số lượng role records liên quan đến reasoning đó, chỉ tính các bản ghi là “current”. | _Roles in effect (one per individual)._ |
| Count of Other Facts | Số lượng other facts liên quan đến reasoning đó. | _Stated facts this model has no table or column for._ |
| Count of Stated Ancestries | Số lượng ancestries liên quan đến reasoning đó, chỉ tính các bản ghi là “stated”. | _Ancestor facts somebody stated outright._ |
| Count of Stated Facts | Được tính bằng count of stated parent of cộng count of stated child of cộng count of stated marriages cộng count of stated friendships cộng count of stated enrollments cộng count of stated ancestries cộng count of stated individual facts cộng count of current grade levels cộng count of current roles cộng count of other facts. | _Every stated fact in effect: what her page counts as stated._ |
| Count of Child of Conclusions | Số lượng parenthoods liên quan đến reasoning đó, chỉ tính các bản ghi là “child of is concluded”. | _isChildOf facts the Inverse rule concludes._ |
| Count of Parent of Conclusions | Số lượng parenthoods liên quan đến reasoning đó, chỉ tính các bản ghi là “parent of is concluded”. | _isParentOf facts the Inverse rule concludes._ |
| Count of Mirrored Marriages | Số lượng marriages liên quan đến reasoning đó, chỉ tính các bản ghi là “mirror is concluded”. | _isSpouseOf facts the Symmetric rule concludes._ |
| Count of Mirrored Friendships | Số lượng friendships liên quan đến reasoning đó, chỉ tính các bản ghi là “mirror is concluded”. | _isFriendOf facts the Symmetric rule concludes._ |
| Count of Mirrored Other Facts | Số lượng other facts liên quan đến reasoning đó, chỉ tính các bản ghi là “mirror is concluded”. | _Facts about her other properties that the Symmetric rule concludes._ |
| Count of Grandparent Conclusions | Số lượng grandparenthoods liên quan đến reasoning đó, chỉ tính các bản ghi là “concluded”. | _isGrandparentOf facts the Property chain rule concludes, each pair once._ |
| Count of Person Conclusions | Số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “person concluded”. | _Individuals concluded (not asserted) to be a Person: by the Subclass rule, from being a Student._ |
| Count of Student Conclusions | Số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “student concluded”. | _Individuals concluded (not asserted) to be a Student: by the Domain and range rule._ |
| Count of School Conclusions | Số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “school concluded”. | _Individuals concluded (not asserted) to be a School._ |
| Count of Ancestors From Parenthoods | Số lượng ancestries liên quan đến reasoning đó, chỉ tính các bản ghi là “concluded from parenthood”. | _Ancestors the Subproperty rule concludes: a parent, whom nobody stated to be an ancestor._ |
| Count of Ancestors Through Others | Số lượng ancestries liên quan đến reasoning đó, chỉ tính các bản ghi là “concluded through others”. | _Ancestors the Transitive rule concludes: an ancestor of an ancestor._ |
| Count of Conclusions | Được tính bằng count of child of conclusions cộng count of parent of conclusions cộng count of mirrored marriages cộng count of mirrored friendships cộng count of grandparent conclusions cộng count of ancestors from parenthoods cộng count of ancestors through others cộng count of person conclusions cộng count of student conclusions cộng count of school conclusions cộng count of mirrored other facts. | _Every fact the rules conclude that nobody stated._ |
| Count of Contradictions | Số lượng parenthoods liên quan đến reasoning đó, chỉ tính các bản ghi là “contradiction”. | _Parenthoods the Disjoint rule objects to._ |
| Count of Person Schools | Số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “person and school”. | _Individuals that are both a person and a school._ |
| Count of Axiom Violations | Được tính bằng count of self parenthoods cộng count of reversed parenthoods cộng count of self marriages cộng count of self friendships cộng count of person schools. | _What the ontology's own axioms forbid and the rows state anyway: self links, parenthoods both ways, a person that is a school. Her explainer refuses a self link without a word; here it is counted._ |
| Count of Self Friendships | Số lượng friendships liên quan đến reasoning đó, chỉ tính các bản ghi là “self link”. | _Friendships of someone with themselves._ |
| Count of Self Marriages | Số lượng marriages liên quan đến reasoning đó, chỉ tính các bản ghi là “self link”. | _Marriages of someone with themselves._ |
| Count of Reversed Parenthoods | Số lượng parenthoods liên quan đến reasoning đó, chỉ tính các bản ghi là “reversed”. | _Parenthoods that run both ways between two people._ |
| Count of Self Parenthoods | Số lượng parenthoods liên quan đến reasoning đó, chỉ tính các bản ghi là “self link”. | _Parenthoods of someone with themselves._ |
| Count of Big Schools | Số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “big school”. | _How many big schools the town has._ |
| Is Consistent | Đúng khi tất cả các điều kiện sau đều đúng: count of contradictions là 0 và count of axiom violations là 0. | _No contradiction of her disjoint rule, and nothing the ontology's axioms forbid._ |
| Count of Pending Ancestries | Số lượng ancestries liên quan đến reasoning đó, chỉ tính các bản ghi là “pending”. | _Ancestors the Transitive rule concludes and three rounds did not reach (a line of more than 8 links)._ |
| Count of Defined Grandparent | Giá trị tổng cộng của trường “grandparent defined unit” trên các property definitions liên quan đến reasoning đó. | _1 when isGrandparentOf is in the town's ontology._ |
| Grandparent is Defined | Đúng khi count of defined grandparent lớn hơn 0. | _isGrandparentOf is in the town's ontology: switched off, the Property chain concludes no grandparent._ |
| Count of Defined Ancestor | Giá trị tổng cộng của trường “ancestor defined unit” trên các property definitions liên quan đến reasoning đó. | _1 when isAncestorOf is in the town's ontology._ |
| Ancestor is Defined | Đúng khi count of defined ancestor lớn hơn 0. | _isAncestorOf is in the town's ontology: switched off, the Subproperty rule concludes no ancestor (and so Transitive none either)._ |
| Is Complete | Đúng khi count of pending ancestries là 0. | _True when nothing is left to conclude: no two ancestries that hold meet without the ancestry they make up holding too._ |
| Summary | Được tính bằng count of stated facts, tiếp theo là “ stated facts, ”, tiếp theo là count of conclusions, tiếp theo là “ conclusions, ”, tiếp theo là count of contradictions, tiếp theo là “ contradictions”. | _The whole world in one line._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Label | Big School Min Size | Big School is on | Big School Student is on | Empty Building is on | Street Friends Play is on | Street Juggler is on | Street Sibling Fights is on | Street Favorite Color is on | Street Address is on | Street Student Cap is on | Street Go to School is on | Street Big School is on | Street School Bus is on | Street Empty School is on | Street Speed | Street Note is Closed | Inverse is on | Symmetric is on | Chain is on | Domain Range is on | Disjoint is on | Subproperty is on | Transitive is on | Subclass is on | Count of People ƒ | Count of Schools ƒ | Count of Stated Parent of ƒ | Count of Stated Child of ƒ | Count of Stated Marriages ƒ | Count of Stated Friendships ƒ | Count of Stated Enrollments ƒ | Count of Stated Individual Facts ƒ | Count of Current Grade Levels ƒ | Count of Current Roles ƒ | Count of Other Facts ƒ | Count of Stated Ancestries ƒ | Count of Stated Facts ƒ | Count of Child of Conclusions ƒ | Count of Parent of Conclusions ƒ | Count of Mirrored Marriages ƒ | Count of Mirrored Friendships ƒ | Count of Mirrored Other Facts ƒ | Count of Grandparent Conclusions ƒ | Count of Person Conclusions ƒ | Count of Student Conclusions ƒ | Count of School Conclusions ƒ | Count of Ancestors From Parenthoods ƒ | Count of Ancestors Through Others ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Person Schools ƒ | Count of Axiom Violations ƒ | Count of Self Friendships ƒ | Count of Self Marriages ƒ | Count of Reversed Parenthoods ƒ | Count of Self Parenthoods ƒ | Count of Big Schools ƒ | Is Consistent ƒ | Count of Pending Ancestries ƒ | Count of Defined Grandparent ƒ | Grandparent is Defined ƒ | Count of Defined Ancestor ƒ | Ancestor is Defined ƒ | Is Complete ƒ | Summary ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| South Park | South Park | 2 | true | true | true | true | true | true | true | true | true | true | true | true | true | 2 | true | true | true | false | true | false | false | false | false | 1 | 1 | 2 | 0 | 1 | 1 | 2 | 1 | 1 | 1 | 1 | 0 | 10 | 2 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | 1 | 0 | 0 | 7 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | true | 0 | 0 | false | 0 | false | true | 10 stated facts, 7 conclusions, 0 contradictions |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Portrait** | The picture of each individual, linked from its Fandom page (never downloaded). | — |
| Name | Có cùng giá trị với trường “display name” của chính portrait đó. | _Order 1. The portrait's name._ |
| Display Name | Thuộc tính đã được định nghĩa. | _The name on the portrait's Fandom page._ |
| Page | Thuộc tính đã được định nghĩa. | _The Fandom page credited for the portrait._ |
| Image | Thuộc tính đã được định nghĩa. | _The original Fandom image._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the credits._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Display Name | Page | Image | Sort Order |
|---|---|---|---|---|
| Marvin Marsh | Marvin Marsh | https://southpark.fandom.com/wiki/Marvin_Marsh | https://static.wikia.nocookie.net/southpark/images/d/db/Marsh-family-grandpa-marsh-w-purple-blanket.png/revision/latest | 1 |
| Randy Marsh | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | 2 |
| Sharon Marsh | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | 3 |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Individual** | Every individual of the world (owl:Thing). What is said about one individual alone is a column of its row: its age, and whether it is asserted to be a Person or a School. Whether it IS a Person or a School is a formula, because the Domain and range rule can conclude it. Everything it is linked to (parents, children, grandchildren, descendants, spouses, friends, schools, students) rolls up here. | — |
| Name | Có cùng giá trị với trường “label” của chính individual đó. | _The individual's name._ |
| Label | Thuộc tính đã được định nghĩa. | _The name the page shows._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the cast._ |
| Reasoning | Thuộc tính đã được định nghĩa. | _The world this row belongs to._ |
| Portrait | Thuộc tính đã được định nghĩa. | _The individual's picture._ |
| Portrait Image | Lấy từ bản ghi liên kết qua trường “portrait”. | _The picture's address._ |
| Portrait Name | Trường “display name” của bản ghi liên kết qua trường “portrait”. | _Whose picture it is._ |
| Portrait Page | Lấy từ bản ghi liên kết qua trường “portrait”. | _The page the picture is linked from._ |
| Symmetric is on | Đúng khi bản ghi liên kết qua trường “reasoning” là “on”. | _The Symmetric rule's switch._ |
| Domain Range is on | Đúng khi bản ghi liên kết qua trường “reasoning” là “on”. | _The Domain and range rule's switch._ |
| Subclass is on | Đúng khi bản ghi liên kết qua trường “reasoning” là “on”. | _The Subclass rule's switch._ |
| Is Asserted Person | Đúng khi chuỗi rỗng. | _Stated: this individual is a Person (her isA Person)._ |
| Is Asserted School | Đúng khi chuỗi rỗng. | _Stated: this individual is a School (her isA School)._ |
| Is Asserted Student | Đúng khi chuỗi rỗng. | _Stated: this individual is a Student (her isA Student, a class this rebuild added: a kind of Person)._ |
| Age | Thuộc tính đã được định nghĩa. | _Stated age (her hasAge)._ |
| Has Age | Đúng khi age có giá trị. | _An age is stated._ |
| Stated Fact Count | Được tính bằng số điều kiện đúng trong các điều kiện sau: cờ “asserted person” được bật, cờ “asserted student” được bật, cờ “asserted school” được bật và cờ “age” được bật. | _Facts stated on this row itself._ |
| Count of Grade Level Records | Số lượng grade level records liên quan đến individual đó. | _How many hasGradeLevel records this individual has, switched on or off._ |
| Latest Grade Level Seq | Giá trị lớn nhất của trường “stated seq” trên các grade level records liên quan đến individual đó. | _When the latest hasGradeLevel record was stated._ |
| Latest Grade Level Record | Được xác định theo thứ tự ưu tiên: individual ID, tiếp theo là “|hasGradeLevel|”, tiếp theo là latest grade level seq nếu count of grade level records lớn hơn 0; trong mọi trường hợp còn lại, chuỗi rỗng. | _Key of the latest hasGradeLevel record._ |
| Has Grade Level | Đúng khi bản ghi liên kết qua trường “latest grade level record” là “on”. | _A hasGradeLevel value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Grade Level Record | Được xác định theo thứ tự ưu tiên: latest grade level record nếu cờ “grade level” được bật; trong mọi trường hợp còn lại, chuỗi rỗng. | _Key of the hasGradeLevel record in effect, when there is one._ |
| Grade Level | Lấy từ bản ghi liên kết qua trường “current grade level record”. | _The hasGradeLevel value in effect._ |
| Count of Role Records | Số lượng role records liên quan đến individual đó. | _How many hasRole records this individual has, switched on or off._ |
| Latest Role Seq | Giá trị lớn nhất của trường “stated seq” trên các role records liên quan đến individual đó. | _When the latest hasRole record was stated._ |
| Latest Role Record | Được xác định theo thứ tự ưu tiên: individual ID, tiếp theo là “|hasRole|”, tiếp theo là latest role seq nếu count of role records lớn hơn 0; trong mọi trường hợp còn lại, chuỗi rỗng. | _Key of the latest hasRole record._ |
| Has Role | Đúng khi bản ghi liên kết qua trường “latest role record” là “on”. | _A hasRole value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Role Record | Được xác định theo thứ tự ưu tiên: latest role record nếu cờ “role” được bật; trong mọi trường hợp còn lại, chuỗi rỗng. | _Key of the hasRole record in effect, when there is one._ |
| Role | Lấy từ bản ghi liên kết qua trường “current role record”. | _The hasRole value in effect._ |
| School Count | Số lượng enrollments liên quan đến individual đó. | _Places this individual attends._ |
| Student Count | Số lượng enrollments liên quan đến individual đó. | _Individuals who attend this one._ |
| Has Student Evidence | Đúng khi ít nhất một trong các điều kiện sau đúng: school count lớn hơn 0, cờ “grade level” được bật hoặc cờ “role” được bật. | _Something is stated that only a Student has: it attends a place, or has a grade level or a role (the domain of attends, hasGradeLevel and hasRole)._ |
| Is Student by Domain | Đúng khi tất cả các điều kiện sau đều đúng: cờ “domain range is on” được bật và cờ “student evidence” được bật. | _The Domain and range rule makes this individual a Student._ |
| Is Student | Đúng khi ít nhất một trong các điều kiện sau đúng: cờ “asserted student” được bật hoặc cờ “student by domain” được bật. | _Known to be a Student: asserted, or concluded by the Domain and range rule. Not known otherwise (never false)._ |
| Is Student Concluded | Đúng khi tất cả các điều kiện sau đều đúng: cờ “student by domain” được bật và cờ “asserted student” không được bật. | _Concluded to be a Student, with nobody having stated it._ |
| Is Person by Subclass | Đúng khi tất cả các điều kiện sau đều đúng: cờ “subclass is on” được bật và cờ “student” được bật. | _The Subclass rule makes this individual a Person: it is a Student, and a Student is a kind of Person._ |
| Is Person | Đúng khi ít nhất một trong các điều kiện sau đúng: cờ “asserted person” được bật hoặc cờ “person by subclass” được bật. | _Known to be a Person: asserted, or concluded from being a Student by the Subclass rule. Not known otherwise (never false)._ |
| Is Person Concluded | Đúng khi tất cả các điều kiện sau đều đúng: cờ “person by subclass” được bật và cờ “asserted person” không được bật. | _Concluded to be a Person (by the Subclass rule, from being a Student), with nobody having stated it._ |
| Is School by Range | Đúng khi tất cả các điều kiện sau đều đúng: cờ “domain range is on” được bật và student count lớn hơn 0. | _The Domain and range rule makes this individual a School: somebody attends it._ |
| Is School | Đúng khi ít nhất một trong các điều kiện sau đúng: cờ “asserted school” được bật hoặc cờ “school by range” được bật. | _Known to be a School: asserted or concluded. Not known otherwise._ |
| Is School Concluded | Đúng khi tất cả các điều kiện sau đều đúng: cờ “school by range” được bật và cờ “asserted school” không được bật. | _Concluded to be a School, with nobody having stated it._ |
| Classes | Được xác định theo thứ tự ưu tiên: “Person, Student, School” nếu cờ “school” được bật, trong mọi trường hợp còn lại là “Person, Student” nếu cờ “student” được bật, trong mọi trường hợp còn lại là “Person, School” nếu cờ “school” được bật, trong mọi trường hợp còn lại là “Person” nếu cờ “person” được bật; “Student, School” nếu cờ “school” được bật, trong mọi trường hợp còn lại là “Student” nếu cờ “student” được bật; “School” nếu cờ “school” được bật; trong mọi trường hợp còn lại, chuỗi rỗng. | _What this individual is known to be._ |
| Child Count | Số lượng parenthoods liên quan đến individual đó, chỉ tính các bản ghi là “parent of holds”. | _The is parent of links this individual's card lists: parenthoods in which it is the parent, stated that way, or concluded by the Inverse rule from an is child of._ |
| Parent Count | Số lượng parenthoods liên quan đến individual đó, chỉ tính các bản ghi là “child of holds”. | _The is child of links this individual's card lists: parenthoods in which it is the child, stated that way, or concluded by the Inverse rule from an is parent of. A parenthood stated only as is parent of is not counted here until the Inverse rule is on._ |
| Grandchild Count | Số lượng grandparenthoods liên quan đến individual đó, chỉ tính các bản ghi là “concluded”. | _Grandchildren the Property chain rule concludes._ |
| Grandparent Count | Số lượng grandparenthoods liên quan đến individual đó, chỉ tính các bản ghi là “concluded”. | _Grandparents the Property chain rule concludes._ |
| Descendant Count | Số lượng ancestries liên quan đến individual đó, chỉ tính các bản ghi là “holds”. | _Everybody this individual is an ancestor of, stated or concluded by the Subproperty and Transitive rules: with both off and nothing stated, nobody._ |
| Ancestor Count | Số lượng ancestries liên quan đến individual đó, chỉ tính các bản ghi là “holds”. | _Everybody who is an ancestor of this individual, stated or concluded by the Subproperty and Transitive rules._ |
| Stated Spouse Count | Số lượng marriages liên quan đến individual đó. | _Marriages this individual stated._ |
| Mirrored Spouse Count | Số lượng marriages liên quan đến individual đó, chỉ tính các bản ghi là “mirror is concluded”. | _Marriages stated by the other partner that the Symmetric rule mirrors to this one._ |
| Spouse Count | Được tính bằng stated spouse count cộng mirrored spouse count. | _The is spouse of links this individual's card lists: the marriages it stated, and those stated by the other partner that the Symmetric rule concludes for it._ |
| Stated Friend Count | Số lượng friendships liên quan đến individual đó. | _Friendships this individual stated._ |
| Mirrored Friend Count | Số lượng friendships liên quan đến individual đó, chỉ tính các bản ghi là “mirror is concluded”. | _Friendships stated by the other friend that the Symmetric rule mirrors to this one._ |
| Friend Count | Được tính bằng stated friend count cộng mirrored friend count. | _The is friend of links this individual's card lists: the friendships it stated, and those stated by the other friend that the Symmetric rule concludes for it._ |
| Big School Min Size | Lấy từ bản ghi liên kết qua trường “reasoning”. | _The town's setting BigSchoolMinSize, from the one Reasoning row._ |
| Is Big School | Đúng khi tất cả các điều kiện sau đều đúng: cờ “school” được bật và student count không nhỏ hơn big school min size. | _A big school: a school with at least as many students as the town's setting (each who attends it is a Student, by the domain of attends). Open world: TRUE, or not known._ |
| Is Empty Building | Đúng khi tất cả các điều kiện sau đều đúng: cờ “school” được bật và student count là 0. | _An empty building: a school nobody attends. Defined by the town from what is stated, so it follows the students, and never stated._ |
| Big School Enrollment Count | Số lượng enrollments liên quan đến individual đó, chỉ tính các bản ghi là “school is big”. | _How many big schools this individual attends._ |
| Attends Big School | Đúng khi big school enrollment count lớn hơn 0. | _Attends at least one big school._ |
| Is Person and School | Đúng khi tất cả các điều kiện sau đều đúng: ít nhất một trong các điều kiện sau đúng: cờ “person” được bật hoặc cờ “student” được bật và cờ “school” được bật. | _A contradiction: nothing is both a person and a school (the classes are disjoint, and a Student is a kind of Person, so a student that is a school counts too)._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Label | Sort Order | Portrait Image ƒ | Portrait Name ƒ | Portrait Page ƒ | Symmetric is on ƒ | Domain Range is on ƒ | Subclass is on ƒ | Is Asserted Person | Is Asserted School | Is Asserted Student | Age | Has Age ƒ | Stated Fact Count ƒ | Count of Grade Level Records ƒ | Latest Grade Level Seq ƒ | Latest Grade Level Record ƒ | Has Grade Level ƒ | Current Grade Level Record ƒ | Grade Level ƒ | Count of Role Records ƒ | Latest Role Seq ƒ | Latest Role Record ƒ | Has Role ƒ | Current Role Record ƒ | Role ƒ | School Count ƒ | Student Count ƒ | Has Student Evidence ƒ | Is Student by Domain ƒ | Is Student ƒ | Is Student Concluded ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Person Concluded ƒ | Is School by Range ƒ | Is School ƒ | Is School Concluded ƒ | Classes ƒ | Child Count ƒ | Parent Count ƒ | Grandchild Count ƒ | Grandparent Count ƒ | Descendant Count ƒ | Ancestor Count ƒ | Stated Spouse Count ƒ | Mirrored Spouse Count ƒ | Spouse Count ƒ | Stated Friend Count ƒ | Mirrored Friend Count ƒ | Friend Count ƒ | Big School Min Size ƒ | Is Big School ƒ | Is Empty Building ƒ | Big School Enrollment Count ƒ | Attends Big School ƒ | Is Person and School ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy | Randy | 2 | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 2 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |
| Stan | Stan | 3 | https://static.wikia.nocookie.net/southpark/images/c/c6/Stan-marsh-0.png/revision/latest | Stan Marsh | https://southpark.fandom.com/wiki/Stan_Marsh | true | true | false | true | false | false | — | false | 1 | 1 | 8 | Stan\|hasGradeLevel\|8 | true | Stan\|hasGradeLevel\|8 | 4 | 1 | 9 | Stan\|hasRole\|9 | true | Stan\|hasRole\|9 | Student | 1 | 0 | true | true | true | true | false | true | — | false | — | — | Person, Student | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 2 | — | — | 1 | true | — |
| Sharon | Sharon | 4 | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Parenthood** | One row per parenthood: a parent and a child. Her ontology states it from either end (isParentOf, isChildOf), so the row says which end stated it, and her Inverse rule is the row read from the other end: nothing more is stored. A person has many children and a child more than one parent, so the link is an entity of its own. | — |
| Name | Được tính bằng parent label, tiếp theo là “ is parent of ”, tiếp theo là child label. | _The parenthood in words, from the parent's end._ |
| Reasoning | Thuộc tính đã được định nghĩa. | _The world this row belongs to._ |
| Parent | Thuộc tính đã được định nghĩa. | _The parent._ |
| Child | Thuộc tính đã được định nghĩa. | _The child._ |
| Is Stated As Parent of | Đúng khi chuỗi rỗng. | _Stated from the parent's end (her isParentOf)._ |
| Is Stated As Child of | Đúng khi chuỗi rỗng. | _Stated from the child's end (her isChildOf)._ |
| Parent Label | Lấy từ bản ghi liên kết qua trường “parent”. | _The parent's name._ |
| Child Label | Lấy từ bản ghi liên kết qua trường “child”. | _The child's name._ |
| Inverse is on | Đúng khi bản ghi liên kết qua trường “reasoning” là “on”. | _The Inverse rule's switch._ |
| Symmetric is on | Đúng khi bản ghi liên kết qua trường “reasoning” là “on”. | _The Symmetric rule's switch._ |
| Disjoint is on | Đúng khi bản ghi liên kết qua trường “reasoning” là “on”. | _The Disjoint rule's switch._ |
| Parent of Holds | Đúng khi ít nhất một trong các điều kiện sau đúng: cờ “stated as parent of” được bật hoặc tất cả các điều kiện sau đều đúng: cờ “inverse is on” được bật và cờ “stated as child of” được bật. | _Her isParentOf fact holds: stated, or the Inverse rule reads it from the child's statement._ |
| Child of Holds | Đúng khi ít nhất một trong các điều kiện sau đúng: cờ “stated as child of” được bật hoặc tất cả các điều kiện sau đều đúng: cờ “inverse is on” được bật và cờ “stated as parent of” được bật. | _Her isChildOf fact holds: stated, or the Inverse rule reads it from the parent's statement._ |
| Parent of is Concluded | Đúng khi tất cả các điều kiện sau đều đúng: cờ “parent of holds” được bật và cờ “stated as parent of” không được bật. | _isParentOf is a conclusion here: it holds and nobody stated it._ |
| Child of is Concluded | Đúng khi tất cả các điều kiện sau đều đúng: cờ “child of holds” được bật và cờ “stated as child of” không được bật. | _isChildOf is a conclusion here: it holds and nobody stated it._ |
| Parent Child Key | Được tính bằng parent, tiếp theo là “|”, tiếp theo là child. | _The pair, parent first._ |
| Child Parent Key | Được tính bằng child, tiếp theo là “|”, tiếp theo là parent. | _The pair, child first._ |
| Spouse As Stated Count | Số lượng marriages liên quan đến parenthood đó. | _Marriages stated from this parent to this child._ |
| Spouse As Mirrored Count | Số lượng marriages liên quan đến parenthood đó. | _Marriages stated from this child to this parent, which the Symmetric rule mirrors._ |
| Parent is Spouse of Child | Đúng khi ít nhất một trong các điều kiện sau đúng: spouse as stated count lớn hơn 0 hoặc tất cả các điều kiện sau đều đúng: cờ “symmetric is on” được bật và spouse as mirrored count lớn hơn 0. | _The parent is also the child's spouse: stated, or mirrored by the Symmetric rule._ |
| Is Contradiction | Đúng khi tất cả các điều kiện sau đều đúng: cờ “disjoint is on” được bật, cờ “parent of holds” được bật và cờ “parent is spouse of child” được bật. | _The Disjoint rule objects: the parent is also the spouse of the same person._ |
| Is Self Link | Đúng khi tất cả các điều kiện sau đều đúng: cờ “parent of holds” được bật và parent là child. | _A contradiction: nobody is their own parent (isParentOf is irreflexive)._ |
| Reverse Row Count | Số lượng parenthoods liên quan đến parenthood đó, chỉ tính các bản ghi là “parent of holds”. | _How many parenthoods run the other way between the same two people and hold as parent of._ |
| Is Reversed | Đúng khi tất cả các điều kiện sau đều đúng: cờ “parent of holds” được bật, reverse row count lớn hơn 0 và parent khác child. | _A contradiction: two people cannot each be the other's parent (isParentOf is asymmetric)._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Is Stated As Parent of | Is Stated As Child of | Parent Label ƒ | Child Label ƒ | Inverse is on ƒ | Symmetric is on ƒ | Disjoint is on ƒ | Parent of Holds ƒ | Child of Holds ƒ | Parent of is Concluded ƒ | Child of is Concluded ƒ | Parent Child Key ƒ | Child Parent Key ƒ | Spouse As Stated Count ƒ | Spouse As Mirrored Count ƒ | Parent is Spouse of Child ƒ | Is Contradiction ƒ | Is Self Link ƒ | Reverse Row Count ƒ | Is Reversed ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is parent of Stan | true | false | Randy | Stan | true | true | false | true | true | — | true | Randy\|Stan | Stan\|Randy | 0 | 0 | false | — | — | 0 | — |
| Randy is parent of Shelly | true | false | Randy | Shelly | true | true | false | true | true | — | true | Randy\|Shelly | Shelly\|Randy | 0 | 0 | false | — | — | 0 | — |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Marriage** | One row per stated isSpouseOf fact. A marriage has no direction: her Symmetric rule is the same row read from its second partner's end, a conclusion unless that partner stated it too. | — |
| Name | Được tính bằng partner a label, tiếp theo là “ is spouse of ”, tiếp theo là partner b label. | _The stated fact in words._ |
| Reasoning | Thuộc tính đã được định nghĩa. | _The world this row belongs to._ |
| Partner a | Thuộc tính đã được định nghĩa. | _Who stated it (the subject of isSpouseOf)._ |
| Partner B | Thuộc tính đã được định nghĩa. | _The other one (the object of isSpouseOf)._ |
| Partner a Label | Lấy từ bản ghi liên kết qua trường “partner a”. | _The first one's name._ |
| Partner B Label | Lấy từ bản ghi liên kết qua trường “partner b”. | _The other one's name._ |
| Symmetric is on | Đúng khi bản ghi liên kết qua trường “reasoning” là “on”. | _The Symmetric rule's switch._ |
| Pair Key | Được tính bằng partner a, tiếp theo là “|”, tiếp theo là partner b. | _The pair as stated._ |
| Reverse Key | Được tính bằng partner b, tiếp theo là “|”, tiếp theo là partner a. | _The same pair from the other end._ |
| Reverse Stated Count | Số lượng marriages liên quan đến marriage đó. | _Rows stating the same link from the other end._ |
| Reverse is Stated | Đúng khi reverse stated count lớn hơn 0. | _The other one stated it too._ |
| Mirror is Concluded | Đúng khi tất cả các điều kiện sau đều đúng: cờ “symmetric is on” được bật và cờ “reverse is stated” không được bật. | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | Đúng khi partner a là partner b. | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Partner a Label ƒ | Partner B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Randy is spouse of Sharon | Randy | Sharon | true | Randy\|Sharon | Sharon\|Randy | 0 | false | true | — |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Friendship** | One row per stated isFriendOf fact, read both ways by the Symmetric rule, like a marriage. | — |
| Name | Được tính bằng friend a label, tiếp theo là “ is friend of ”, tiếp theo là friend b label. | _The stated fact in words._ |
| Reasoning | Thuộc tính đã được định nghĩa. | _The world this row belongs to._ |
| Friend a | Thuộc tính đã được định nghĩa. | _Who stated it (the subject of isFriendOf)._ |
| Friend B | Thuộc tính đã được định nghĩa. | _The other one (the object of isFriendOf)._ |
| Friend a Label | Lấy từ bản ghi liên kết qua trường “friend a”. | _The first one's name._ |
| Friend B Label | Lấy từ bản ghi liên kết qua trường “friend b”. | _The other one's name._ |
| Symmetric is on | Đúng khi bản ghi liên kết qua trường “reasoning” là “on”. | _The Symmetric rule's switch._ |
| Pair Key | Được tính bằng friend a, tiếp theo là “|”, tiếp theo là friend b. | _The pair as stated._ |
| Reverse Key | Được tính bằng friend b, tiếp theo là “|”, tiếp theo là friend a. | _The same pair from the other end._ |
| Reverse Stated Count | Số lượng friendships liên quan đến friendship đó. | _Rows stating the same link from the other end._ |
| Reverse is Stated | Đúng khi reverse stated count lớn hơn 0. | _The other one stated it too._ |
| Mirror is Concluded | Đúng khi tất cả các điều kiện sau đều đúng: cờ “symmetric is on” được bật và cờ “reverse is stated” không được bật. | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | Đúng khi friend a là friend b. | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Friend a Label ƒ | Friend B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Stan is friend of Kyle | Stan | Kyle | true | Stan\|Kyle | Kyle\|Stan | 0 | false | true | — |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Enrollment** | One row per stated attends fact: who attends which place. Her Domain and range rule reads both ends: the one who attends is a Person, the place attended is a School. | — |
| Name | Được tính bằng student label, tiếp theo là “ attends ”, tiếp theo là school label. | _The stated fact in words._ |
| Reasoning | Thuộc tính đã được định nghĩa. | _The world this row belongs to._ |
| Student | Thuộc tính đã được định nghĩa. | _Who attends._ |
| School | Thuộc tính đã được định nghĩa. | _The place attended._ |
| Student Label | Lấy từ bản ghi liên kết qua trường “student”. | _The student's name._ |
| School Label | Lấy từ bản ghi liên kết qua trường “school”. | _The place's name._ |
| School is Big | Đúng khi bản ghi liên kết qua trường “school” là “big school”. | _Whether the school attended is a big school._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Student Label ƒ | School Label ƒ | School is Big ƒ |
|---|---|---|---|
| Stan attends South Park Elementary | Stan | South Park Elementary | true |
| Kyle attends South Park Elementary | Kyle | South Park Elementary | true |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Grandparenthood** | Her Property chain rule (a parent of a parent is a grandparent), as rows: every ordered pair of parenthoods is a candidate, and it holds when both parenthoods hold and the first one's child is the second one's parent. A formula cannot add a row, so the candidates are rows; which of them hold is computed. Two paths between the same two people are one conclusion. | — |
| Name | Được xác định theo thứ tự ưu tiên: grandparent label, tiếp theo là “ is grandparent of ”, tiếp theo là grandchild label nếu cờ “links” được bật; trong mọi trường hợp còn lại, “(”, tiếp theo là upper link, tiếp theo là “ does not lead to ”, tiếp theo là lower link, tiếp theo là “)”. | _The grandparenthood in words, or why this pair is none._ |
| Reasoning | Thuộc tính đã được định nghĩa. | _The world this row belongs to._ |
| Upper Link | Thuộc tính đã được định nghĩa. | _The parenthood nearer the grandparent._ |
| Lower Link | Thuộc tính đã được định nghĩa. | _The parenthood nearer the grandchild._ |
| Path Number | Thuộc tính đã được định nghĩa. | _A number of its own for each candidate, to tell two paths between the same two people apart._ |
| Grandparent | Lấy từ bản ghi liên kết qua trường “upper link”. | _The upper parenthood's parent._ |
| Upper Child | Lấy từ bản ghi liên kết qua trường “upper link”. | _The upper parenthood's child._ |
| Lower Parent | Lấy từ bản ghi liên kết qua trường “lower link”. | _The lower parenthood's parent._ |
| Grandchild | Lấy từ bản ghi liên kết qua trường “lower link”. | _The lower parenthood's child._ |
| Grandparent Label | Lấy từ bản ghi liên kết qua trường “upper link”. | _The grandparent's name._ |
| Grandchild Label | Lấy từ bản ghi liên kết qua trường “lower link”. | _The grandchild's name._ |
| Upper Holds | Đúng khi bản ghi liên kết qua trường “upper link” là “parent of holds”. | _The upper isParentOf fact holds._ |
| Lower Holds | Đúng khi bản ghi liên kết qua trường “lower link” là “parent of holds”. | _The lower isParentOf fact holds._ |
| Links | Đúng khi tất cả các điều kiện sau đều đúng: upper child là lower parent và grandparent khác grandchild. | _The two parenthoods meet in one person, and lead from one person to another._ |
| Chain is on | Đúng khi bản ghi liên kết qua trường “reasoning” là “on”. | _The Property chain rule's switch._ |
| Grandparent is Defined | Đúng khi bản ghi liên kết qua trường “reasoning” là “defined”. | _Whether isGrandparentOf is in the town's ontology._ |
| Holds | Đúng khi tất cả các điều kiện sau đều đúng: cờ “links” được bật, cờ “chain is on” được bật, cờ “grandparent is defined” được bật, cờ “upper holds” được bật và cờ “lower holds” được bật. | _This path makes a grandparent: the rule is on, grandparent is in the ontology, both parenthoods hold and they meet._ |
| Holds Unit | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “holds” được bật; trong mọi trường hợp còn lại, 0. | _1 when the path holds._ |
| Pair Key | Được xác định theo thứ tự ưu tiên: grandparent, tiếp theo là “|isGrandparentOf|”, tiếp theo là grandchild nếu cờ “links” được bật; trong mọi trường hợp còn lại, chuỗi rỗng. | _Her isGrandparentOf fact this path would conclude._ |
| First Holding Path | Giá trị nhỏ nhất của trường “path number” trên các grandparenthoods liên quan đến grandparenthood đó, chỉ tính các bản ghi thỏa điều kiện “holds unit”. | _The lowest-numbered path that holds between the same two people._ |
| Is Concluded | Đúng khi tất cả các điều kiện sau đều đúng: cờ “holds” được bật và path number là first holding path. | _The grandparenthood as one conclusion: this path holds and is the first that does._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Path Number | Grandparent ƒ | Upper Child ƒ | Lower Parent ƒ | Grandchild ƒ | Grandparent Label ƒ | Grandchild Label ƒ | Upper Holds ƒ | Lower Holds ƒ | Links ƒ | Chain is on ƒ | Grandparent is Defined ƒ | Holds ƒ | Holds Unit ƒ | Pair Key ƒ | First Holding Path ƒ | Is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| (Randy\|isParentOf\|Stan does not lead to Randy\|isParentOf\|Shelly) | 2 | Randy | Stan | Randy | Shelly | Randy | Shelly | true | true | false | false | false | — | 0 | — | 0 | — |
| (Randy\|isParentOf\|Shelly does not lead to Randy\|isParentOf\|Stan) | 3 | Randy | Shelly | Randy | Stan | Randy | Stan | true | true | false | false | false | — | 0 | — | 0 | — |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Ancestry** | Her fact isAncestorOf, which this rebuild added: one candidate row for every ordered pair of individuals (a formula cannot add a row). The pair holds when somebody stated it (IsStated), when the Subproperty rule is on and the first is known to be the second's parent, or when the Transitive rule joins two ancestries that meet (AncestryPaths). The Transitive rule is applied in three rounds, each doubling the reach, and Reasoning.IsComplete says whether a fourth would add anything. A closure field would say the same in one line, but its edges would have to be the parenthoods that hold, which is computed, and a workbook cannot close over a computed column. | — |
| Name | Được tính bằng ancestor label, tiếp theo là “ is ancestor of ”, tiếp theo là descendant label. | _The ancestry in words._ |
| Reasoning | Thuộc tính đã được định nghĩa. | _The world this row belongs to._ |
| Ancestor | Thuộc tính đã được định nghĩa. | _The one who would be the ancestor._ |
| Descendant | Thuộc tính đã được định nghĩa. | _The one who would be the descendant._ |
| Pair Number | Thuộc tính đã được định nghĩa. | _A number of its own for each candidate._ |
| Is Stated | Đúng khi chuỗi rỗng. | _Her fact isAncestorOf, stated outright. Nobody has to state one: the Subproperty and Transitive rules conclude them._ |
| Ancestor Label | Lấy từ bản ghi liên kết qua trường “ancestor”. | _The ancestor's name._ |
| Descendant Label | Lấy từ bản ghi liên kết qua trường “descendant”. | _The descendant's name._ |
| Subproperty is on | Đúng khi bản ghi liên kết qua trường “reasoning” là “on”. | _The Subproperty rule's switch._ |
| Ancestor is Defined | Đúng khi bản ghi liên kết qua trường “reasoning” là “defined”. | _Whether isAncestorOf is in the town's ontology._ |
| Pair Key | Được tính bằng ancestor, tiếp theo là “|”, tiếp theo là descendant. | _The pair as a parenthood names it: ancestor\|descendant._ |
| Holding Parenthood Count | Số lượng parenthoods liên quan đến ancestry đó, chỉ tính các bản ghi là “parent of holds”. | _Parenthoods between the two that hold as parent-of: stated from the parent's end, or from the child's with the Inverse rule on._ |
| Follows From Parenthood | Đúng khi tất cả các điều kiện sau đều đúng: cờ “subproperty is on” được bật, cờ “ancestor is defined” được bật và holding parenthood count lớn hơn 0. | _The Subproperty rule: a parent is also an ancestor. True when the rule is on, ancestor is in the ontology and the first is known to be the second's parent._ |
| Holds Directly | Đúng khi ít nhất một trong các điều kiện sau đúng: cờ “stated” được bật hoặc cờ “follows from parenthood” được bật. | _TRUE when the ancestry is stated or follows from a parenthood: what the Transitive rule starts from. TRUE or not known, never FALSE._ |
| Count of Paths in Round1 | Giá trị tổng cộng của trường “fires in round1 unit” trên các ancestry paths liên quan đến ancestry đó. | _Paths that conclude this ancestry in the first round._ |
| Holds After Round1 | Đúng khi ít nhất một trong các điều kiện sau đúng: cờ “holds directly” được bật hoặc count of paths in round1 lớn hơn 0. | _TRUE when the ancestry holds by the end of the first round: every line of up to 2 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round2 | Giá trị tổng cộng của trường “fires in round2 unit” trên các ancestry paths liên quan đến ancestry đó. | _Paths that conclude this ancestry in the second round._ |
| Holds After Round2 | Đúng khi ít nhất một trong các điều kiện sau đúng: cờ “holds after round1” được bật hoặc count of paths in round2 lớn hơn 0. | _TRUE when the ancestry holds by the end of the second round: every line of up to 4 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round3 | Giá trị tổng cộng của trường “fires in round3 unit” trên các ancestry paths liên quan đến ancestry đó. | _Paths that conclude this ancestry in the third round._ |
| Holds After Round3 | Đúng khi ít nhất một trong các điều kiện sau đúng: cờ “holds after round2” được bật hoặc count of paths in round3 lớn hơn 0. | _TRUE when the ancestry holds by the end of the third round: every line of up to 8 links. TRUE or not known, never FALSE._ |
| Holds | Đúng khi cờ “holds after round3” được bật. | _Her fact isAncestorOf: TRUE when stated, or concluded by the Subproperty or the Transitive rule. TRUE or not known, never FALSE._ |
| Is Concluded | Đúng khi tất cả các điều kiện sau đều đúng: cờ “holds” được bật và cờ “stated” không được bật. | _TRUE when the ancestry holds and nobody stated it._ |
| Is Concluded From Parenthood | Đúng khi tất cả các điều kiện sau đều đúng: cờ “concluded” được bật và cờ “follows from parenthood” được bật. | _A conclusion of the Subproperty rule: the ancestor is the descendant's parent._ |
| Is Concluded Through Others | Đúng khi tất cả các điều kiện sau đều đúng: cờ “concluded” được bật và cờ “follows from parenthood” không được bật. | _A conclusion of the Transitive rule: an ancestor of an ancestor._ |
| Count of Pending Paths | Giá trị tổng cộng của trường “pending unit” trên các ancestry paths liên quan đến ancestry đó. | _Paths whose two halves hold while this ancestry does not: what a further round would conclude._ |
| Is Pending | Đúng khi count of pending paths lớn hơn 0. | _True when the Transitive rule concludes this ancestry and three rounds did not reach it._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Pair Number | Is Stated | Ancestor Label ƒ | Descendant Label ƒ | Subproperty is on ƒ | Ancestor is Defined ƒ | Pair Key ƒ | Holding Parenthood Count ƒ | Follows From Parenthood ƒ | Holds Directly ƒ | Count of Paths in Round1 ƒ | Holds After Round1 ƒ | Count of Paths in Round2 ƒ | Holds After Round2 ƒ | Count of Paths in Round3 ƒ | Holds After Round3 ƒ | Holds ƒ | Is Concluded ƒ | Is Concluded From Parenthood ƒ | Is Concluded Through Others ƒ | Count of Pending Paths ƒ | Is Pending ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Stan | 2 | false | Randy | Stan | false | false | Randy\|Stan | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Sharon | 3 | false | Randy | Sharon | false | false | Randy\|Sharon | 0 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Shelly | 4 | false | Randy | Shelly | false | false | Randy\|Shelly | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Ancestry Path** | Her Transitive rule (an ancestor of an ancestor is an ancestor), as rows: two ancestries that meet in the middle are a candidate for the ancestry they make up. Each round reads what held after the round before, so the reach doubles: two links after the first, four after the second, up to 8 after the third. A path whose halves hold while its whole does not is pending, and Reasoning counts those. | — |
| Name | Được tính bằng ancestor label, tiếp theo là “ is ancestor of ”, tiếp theo là descendant label, tiếp theo là “ through ”, tiếp theo là middle label. | _The path in words._ |
| Reasoning | Thuộc tính đã được định nghĩa. | _The world this row belongs to._ |
| Upper | Thuộc tính đã được định nghĩa. | _The ancestry nearer the ancestor: from the ancestor to the one in the middle._ |
| Lower | Thuộc tính đã được định nghĩa. | _The ancestry nearer the descendant: from the one in the middle to the descendant._ |
| Whole | Thuộc tính đã được định nghĩa. | _The ancestry the two make up: from the upper one's ancestor to the lower one's descendant._ |
| Path Number | Thuộc tính đã được định nghĩa. | _A number of its own for each candidate._ |
| Ancestor Label | Lấy từ bản ghi liên kết qua trường “upper”. | _The ancestor's name._ |
| Middle Label | Trường “descendant label” của bản ghi liên kết qua trường “upper”. | _The name of the one in the middle._ |
| Descendant Label | Lấy từ bản ghi liên kết qua trường “lower”. | _The descendant's name._ |
| Transitive is on | Đúng khi bản ghi liên kết qua trường “reasoning” là “on”. | _The Transitive rule's switch._ |
| Upper Holds Directly | Đúng khi bản ghi liên kết qua trường “upper” thỏa điều kiện “holds directly”. | _Whether the upper ancestry holds before the first round._ |
| Lower Holds Directly | Đúng khi bản ghi liên kết qua trường “lower” thỏa điều kiện “holds directly”. | _Whether the lower ancestry holds before the first round._ |
| Upper Holds After Round1 | Đúng khi bản ghi liên kết qua trường “upper” thỏa điều kiện “holds after round1”. | _Whether the upper ancestry holds after the first round._ |
| Lower Holds After Round1 | Đúng khi bản ghi liên kết qua trường “lower” thỏa điều kiện “holds after round1”. | _Whether the lower ancestry holds after the first round._ |
| Upper Holds After Round2 | Đúng khi bản ghi liên kết qua trường “upper” thỏa điều kiện “holds after round2”. | _Whether the upper ancestry holds after the second round._ |
| Lower Holds After Round2 | Đúng khi bản ghi liên kết qua trường “lower” thỏa điều kiện “holds after round2”. | _Whether the lower ancestry holds after the second round._ |
| Upper Holds | Đúng khi bản ghi liên kết qua trường “upper” thỏa điều kiện “holds”. | _Whether the upper ancestry holds._ |
| Lower Holds | Đúng khi bản ghi liên kết qua trường “lower” thỏa điều kiện “holds”. | _Whether the lower ancestry holds._ |
| Whole Holds | Đúng khi bản ghi liên kết qua trường “whole” thỏa điều kiện “holds”. | _Whether the ancestry the two make up holds._ |
| Fires in Round1 Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: cờ “transitive is on” được bật, cờ “upper holds directly” được bật và cờ “lower holds directly” được bật; trong mọi trường hợp còn lại, 0. | _1 when the Transitive rule is on and both halves hold going into the first round._ |
| Fires in Round2 Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: cờ “transitive is on” được bật, cờ “upper holds after round1” được bật và cờ “lower holds after round1” được bật; trong mọi trường hợp còn lại, 0. | _1 when the Transitive rule is on and both halves hold going into the second round._ |
| Fires in Round3 Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: cờ “transitive is on” được bật, cờ “upper holds after round2” được bật và cờ “lower holds after round2” được bật; trong mọi trường hợp còn lại, 0. | _1 when the Transitive rule is on and both halves hold going into the third round._ |
| Pending Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: cờ “transitive is on” được bật, cờ “upper holds” được bật, cờ “lower holds” được bật và cờ “whole holds” không được bật; trong mọi trường hợp còn lại, 0. | _1 when the Transitive rule is on and both halves hold, and the whole does not: three rounds were not enough to reach it._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Path Number | Ancestor Label ƒ | Middle Label ƒ | Descendant Label ƒ | Transitive is on ƒ | Upper Holds Directly ƒ | Lower Holds Directly ƒ | Upper Holds After Round1 ƒ | Lower Holds After Round1 ƒ | Upper Holds After Round2 ƒ | Lower Holds After Round2 ƒ | Upper Holds ƒ | Lower Holds ƒ | Whole Holds ƒ | Fires in Round1 Unit ƒ | Fires in Round2 Unit ƒ | Fires in Round3 Unit ƒ | Pending Unit ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Sharon through Stan | 7 | Randy | Stan | Sharon | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Shelly through Stan | 8 | Randy | Stan | Shelly | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Kyle through Stan | 9 | Randy | Stan | Kyle | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Grade Level Record** | Every grade level stated for an individual, kept when a later one replaces it: her page keeps one current grade. Which one is in effect is time (which was stated last); a record can also be switched off. | — |
| Name | Được tính bằng individual label, tiếp theo là “ has grade level ”, tiếp theo là grade level. | _The stated fact in words._ |
| Reasoning | Thuộc tính đã được định nghĩa. | _The world this row belongs to._ |
| Individual | Thuộc tính đã được định nghĩa. | _Whose record this is._ |
| Individual Label | Lấy từ bản ghi liên kết qua trường “individual”. | _The individual's name._ |
| Grade Level | Thuộc tính đã được định nghĩa. | _The value stated._ |
| Stated Seq | Thuộc tính đã được định nghĩa. | _When it was stated: a later statement has a higher number._ |
| Is on | Đúng khi chuỗi rỗng. | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | Trường “latest grade level seq” của bản ghi liên kết qua trường “individual”. | _When the individual's latest record of this kind was stated._ |
| Is Current | Đúng khi tất cả các điều kiện sau đều đúng: cờ “on” được bật và stated seq là individual latest seq. | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Individual Label ƒ | Grade Level | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has grade level 4 | Stan | 4 | 8 | true | 8 | true |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Role Record** | Every role stated for an individual; the latest one stated is in effect, like a grade level. | — |
| Name | Được tính bằng individual label, tiếp theo là “ has role ”, tiếp theo là role. | _The stated fact in words._ |
| Reasoning | Thuộc tính đã được định nghĩa. | _The world this row belongs to._ |
| Individual | Thuộc tính đã được định nghĩa. | _Whose record this is._ |
| Individual Label | Lấy từ bản ghi liên kết qua trường “individual”. | _The individual's name._ |
| Role | Thuộc tính đã được định nghĩa. | _The value stated._ |
| Stated Seq | Thuộc tính đã được định nghĩa. | _When it was stated: a later statement has a higher number._ |
| Is on | Đúng khi chuỗi rỗng. | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | Trường “latest role seq” của bản ghi liên kết qua trường “individual”. | _When the individual's latest record of this kind was stated._ |
| Is Current | Đúng khi tất cả các điều kiện sau đều đúng: cờ “on” được bật và stated seq là individual latest seq. | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Individual Label ƒ | Role | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has role Student | Stan | Student | 9 | true | 9 | true |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Other Fact** | Stated facts of her ontology that this model has no table or column for: a property nobody has modelled yet, a second age, a fact about a class. They are carried word for word, counted as stated, and go back to her ontology unchanged; no rule here reads them. Give a property a column or a table (and a FactPatterns row) and its facts move there. | — |
| Name | Được tính bằng subject, tiếp theo là dấu cách, tiếp theo là property, tiếp theo là dấu cách, tiếp theo là object text. | _The stated fact, in her ontology's own terms._ |
| Reasoning | Thuộc tính đã được định nghĩa. | _The world this row belongs to._ |
| Subject | Thuộc tính đã được định nghĩa. | _The subject's key in her ontology._ |
| Property | Thuộc tính đã được định nghĩa. | _The property's key in her ontology._ |
| Object Text | Thuộc tính đã được định nghĩa. | _The object's key, or the value._ |
| Stated Seq | Thuộc tính đã được định nghĩa. | _When it was stated._ |
| Symmetric is on | Đúng khi bản ghi liên kết qua trường “reasoning” là “on”. | _The Symmetric rule's switch._ |
| Property is Symmetric | Đúng khi bản ghi liên kết qua trường “property” là “symmetric”. | _Whether the fact's property is symmetric._ |
| Property is Individual | Đúng khi bản ghi liên kết qua trường “property” là “individual”. | _Whether the fact's property takes individuals as its values (a link) and not a text or a number._ |
| Pair Key | Được tính bằng property, tiếp theo là “|”, tiếp theo là subject, tiếp theo là “|”, tiếp theo là object text. | _The fact as one text: its property, its subject and its object._ |
| Reverse Key | Được tính bằng property, tiếp theo là “|”, tiếp theo là object text, tiếp theo là “|”, tiếp theo là subject. | _The same fact read from the other end._ |
| Reverse Stated Count | Số lượng other facts liên quan đến other fact đó. | _Facts stating the same link from the other end._ |
| Reverse is Stated | Đúng khi reverse stated count lớn hơn 0. | _The other end states it too._ |
| Mirror is Concluded | Đúng khi tất cả các điều kiện sau đều đúng: cờ “symmetric is on” được bật, cờ “property is symmetric” được bật, cờ “property is individual” được bật và cờ “reverse is stated” không được bật. | _The mirrored fact is a conclusion: the property is a symmetric link, the Symmetric rule is on and the other end did not state it._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Subject | Property | Object Text | Stated Seq | Symmetric is on ƒ | Property is Symmetric ƒ | Property is Individual ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Shelly isJuggler true | Shelly | isJuggler | true | 13 | true | false | — | isJuggler\|Shelly\|true | isJuggler\|true\|Shelly | 0 | false | — |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Other Property** | Her properties that no FactPatterns row gives a table or a column: a property added in her ontology or its concept form (favoriteColor, say). Each is a row here, as her Properties table has it, so this model can say whatever her ontology can; the values stated with it are OtherFacts. The rows follow her ontology (it is where a property is added, renamed or removed). Give a property a column or a table and a FactPatterns row, and it leaves this table. | — |
| Name | Có cùng giá trị với trường “label” của chính other property đó. | _The property, as the page words it._ |
| Reasoning | Thuộc tính đã được định nghĩa. | _The world this row belongs to._ |
| Label | Thuộc tính đã được định nghĩa. | _How the page words the property._ |
| Property Kind | Thuộc tính đã được định nghĩa. | _datatype (its value is a value, such as a colour) or object (its value is another individual)._ |
| Datatype | Thuộc tính đã được định nghĩa. | _The kind of value a datatype property takes, as her ontology says it (xsd:string)._ |
| Domain Class | Thuộc tính đã được định nghĩa. | _The class of what the property is about, if her ontology says one._ |
| Range Class | Thuộc tính đã được định nghĩa. | _The class of the individual an object property points at, if her ontology says one._ |
| Has One Current Value | Đúng khi chuỗi rỗng. | _Her ontology keeps one current value of the property per individual._ |
| Is Symmetric | Đúng khi chuỗi rỗng. | _Whether the property is symmetric in her ontology: with the Symmetric rule on, a fact stated one way is concluded the other (OtherFacts MirrorIsConcluded)._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position among her properties._ |
| Value is Individual | Đúng khi property kind là “object”. | _Its values are individuals of the town (an object property), not values such as a colour._ |
| Count of Stated Facts | Số lượng other facts liên quan đến other property đó. | _Stated facts that use the property._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Label | Property Kind | Datatype | Domain Class | Range Class | Has One Current Value | Is Symmetric | Sort Order | Value is Individual ƒ | Count of Stated Facts ƒ |
|---|---|---|---|---|---|---|---|---|---|---|
| has favorite color | has favorite color | datatype | xsd:string | Person | — | true | false | 12 | — | 0 |
| has address | has address | datatype | xsd:string | Person | — | true | false | 13 | — | 0 |
| is juggler | is juggler | datatype | xsd:boolean | Person | — | true | false | 14 | — | 1 |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Property Definition** | Each property a fact can be stated with, and whether it is part of the town's ontology now. | — |
| Name | Có cùng giá trị với trường “label” của chính property definition đó. | _The property, as the page words it._ |
| Reasoning | Thuộc tính đã được định nghĩa. | _The world this row belongs to._ |
| Label | Thuộc tính đã được định nghĩa. | _How the page words the property._ |
| Is Defined | Đúng khi chuỗi rỗng. | _The property is part of the town's ontology. Switched off, its facts are kept in her ontology but none is in effect, so the town holds none of them and the pages do not offer it._ |
| Grandparent Defined Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: cờ “defined” được bật và property definition ID là “isGrandparentOf”; trong mọi trường hợp còn lại, 0. | _1 when this row is isGrandparentOf and it is in the town's ontology._ |
| Ancestor Defined Unit | Được xác định theo thứ tự ưu tiên: 1 nếu tất cả các điều kiện sau đều đúng: cờ “defined” được bật và property definition ID là “isAncestorOf”; trong mọi trường hợp còn lại, 0. | _1 when this row is isAncestorOf and it is in the town's ontology._ |
| Pick Group | Thuộc tính đã được định nghĩa. | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position among her properties._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Label | Is Defined | Grandparent Defined Unit ƒ | Ancestor Defined Unit ƒ | Pick Group | Sort Order |
|---|---|---|---|---|---|---|
| is parent of | is parent of | true | 0 | 0 | family | 1 |
| is child of | is child of | true | 0 | 0 | family | 2 |
| is spouse of | is spouse of | true | 0 | 0 | family | 3 |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Pick Group** | The groups the town's pop-up sorts its picks into (a relationship, a rule and a defined class each belong to one, by their PickGroup): a new group is a row. A pick with no group (a property an AI just added) lands in Other. | — |
| Name | Có cùng giá trị với trường “label” của chính pick group đó. | _The group, as the page words it._ |
| Label | Thuộc tính đã được định nghĩa. | _How the pop-up words the group._ |
| Description | Thuộc tính đã được định nghĩa. | _What the group is about, in plain words: the hover over its heading._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position of the group in the pop-up._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Family | Family | Who is whose: parents, children, spouses, and what follows down the generations. | 1 |
| Friends and siblings | Friends and siblings | Links that hold both ways: who plays with whom, who fights whom. | 2 |
| School | School | Who attends where, what that makes somebody (a Student) and somewhere (a School), and what a school is that the town works out. | 3 |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Pick Link** | Connections between picks that no axiom column states (a class the closed world defines, the classes a rule produces); the others are read from ERBTables axioms and ERBFields OWL definitions, never stored here. | — |
| Name | Có cùng giá trị với trường “pick link ID” của chính pick link đó. | _The connection's key._ |
| From Pick | Thuộc tính đã được định nghĩa. | _A FactPatterns id (rule:domain, defined:isA:BigSchool), a PropertyDefinitions id (attends) or a class name (Student, School)._ |
| Relation | Thuộc tính đã được định nghĩa. | _produces (a rule makes a class), reads (a class reads another class), counts (a class counts the rows of a relationship), needs (it cannot work without the other: ticking it switches the other on)._ |
| To Pick | Thuộc tính đã được định nghĩa. | _The other end of the connection._ |
| Is Required | Đúng khi chuỗi rỗng. | _True when FromPick cannot work without ToPick: ticking FromPick switches ToPick on, and ToPick cannot be switched off while FromPick is on._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | From Pick | Relation | To Pick | Is Required |
|---|---|---|---|---|
| rule:domain\|produces\|Student | rule:domain | produces | Student | false |
| rule:domain\|produces\|School | rule:domain | produces | School | false |
| defined:isA:EmptyBuilding\|counts\|attends | defined:isA:EmptyBuilding | counts | attends | true |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Street Feature** | Everything the street can draw, one row each; whether it does now is the field of the one world row the row's SwitchField names. The street shows what it is given: it knows how to draw friends playing, a juggler, siblings fighting, a favorite color, an address, a student's cap, a big school with its bus, an empty school, and nothing of what gives somebody a sibling or makes them a juggler. A row switched off makes the street skip that drawing (the town still holds the fact), so the street can be shown with few of its features or all. The switches are the town's: an unsaved change, part of every version, and a template or a reset brings version 1's. | — |
| Name | Có cùng giá trị với trường “label” của chính street feature đó. | _The drawing, as the page words it._ |
| Reasoning | Thuộc tính đã được định nghĩa. | _The world this row belongs to._ |
| Label | Thuộc tính đã được định nghĩa. | _How the page words the drawing._ |
| Description | Thuộc tính đã được định nghĩa. | _What the street draws, in plain words, and which fact of the town it reads: the hover over the drawing's switch._ |
| Street Feature Group | Thuộc tính đã được định nghĩa. | _The heading this feature is listed under in the street's settings (a StreetFeatureGroups row). Blank: listed under Other._ |
| Switch Field | Thuộc tính đã được định nghĩa. | _The field of the one world row (Reasoning, and the ontology's Graphs row field of the same name) that says whether the street draws this feature. A feature is off only when that field is false._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the list._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Label | Description | Switch Field | Sort Order |
|---|---|---|---|---|
| Friends play at the park | Friends play at the park | Friends (is friend of, both ways) go to the park every afternoon, school or not, and play there together until it is time to go home. Reads the Friendships. | StreetFriendsPlayIsOn | 1 |
| A juggler juggles | A juggler juggles | Whoever is a juggler (is juggler: true) goes to the spot beside the park in a clown hat and juggles three balls, and ignores their friends. Off, they are a person like any other and play with their friends. | StreetJugglerIsOn | 2 |
| Siblings fight at night | Siblings fight at night | Two people of whom is sibling of is said (from either end) who live in one house fight each night: they shake in a cloud of dust and stars. Reads is sibling of. | StreetSiblingFightsIsOn | 3 |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Street Feature Group** | The headings the street's settings group its features under. A catalog: which features are on is said by the world row (each feature's SwitchField). | — |
| Name | Có cùng giá trị với trường “label” của chính street feature group đó. | _The group's name._ |
| Label | Thuộc tính đã được định nghĩa. | _The group's heading in the street's settings._ |
| Description | Thuộc tính đã được định nghĩa. | _What the group's features have in common: the hover of its heading._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Order of the groups in the street's settings._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Out and about | Out and about | What people do on the street: play, juggle, fight. | 1 |
| Who they are | Who they are | What a person's picture and house say about them: a color, an address, a cap. | 2 |
| Schools | Schools | Whether children go to school, and how schools are drawn: big, with a bus, or empty. | 3 |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Fact Pattern** | Where each kind of fact of her ontology lives in this model, and where each of her conclusions shows. This is the contract the two rulebooks are kept level by: tools/ontology-to-sdlaf.mjs fills this model's rows from her stated facts, tools/sdlaf-to-ontology.mjs states this model's rows as her facts, and a test holds the two to the same conclusions. Kinds: things (the table of individuals: its Label, SortOrder and Portrait are the thing's), portraits (the pictures, the same rows in both), class (an asserted class is a yes/no column), attribute (a value is a column), record (each statement is a row, the latest in effect), link (a row between two individuals; a flag when one table holds two properties, and when the table's rows are candidates: the flag then says which candidate is stated), other (carried word for word), properties (her properties no pattern names, as rows, so the model can say whatever her ontology can: its ObjectField words the property, its FlagField says its values are individuals), pairs (candidate rows: every ordered pair of another table's rows; with StartField and EndField, only two rows that meet, the first one's end being the second one's start; with WholeField, only where the source table has the row running from the first one's start to the second one's end, which the candidate then links to), lineage (the link the family tree is drawn by: its subject stands a generation above its object), conclusion and contradiction (the computed flag that says so), pending (a count of conclusions the rounds did not reach), switch (a rule's switch), total (a count of the whole town), setting (a value of the world row the rules read; ObjectField names the field, which the ontology's world row has under the same name), street (a setting of the street's picture, held the same way), features (the catalog of what the street can draw: its FlagField names the column that holds each row's switch, a field of the world row), featureGroups, groups and pickLinks (the catalogs the pages group and relate the picks by), defined (a class the model works out; SwitchField is its switch on the world row), definitions (her properties as rows). A conclusion or a contradiction also names the rule that answers for it and the count that rolls it up. | — |
| Name | Có cùng giá trị với trường “fact pattern ID” của chính fact pattern đó. | _The pattern's key._ |
| Kind | Thuộc tính đã được định nghĩa. | _things, portraits, class, attribute, record, link, other, properties, definitions, pairs, lineage, conclusion, contradiction, defined, pending, switch, total, setting, street, features, featureGroups, groups or pickLinks._ |
| Property | Thuộc tính đã được định nghĩa. | _Her property (or, for a switch, her rule; for a contradiction, the two properties that exclude each other)._ |
| Object Class | Thuộc tính đã được định nghĩa. | _For isA: the class._ |
| Wording | Thuộc tính đã được định nghĩa. | _The fact in words, between subject and object._ |
| Inverse Wording | Thuộc tính đã được định nghĩa. | _How the fact reads from its object's side, for a card that lists it there (South Park Elementary: is attended by Stan). Blank: the object's card does not list it._ |
| Table Name | Thuộc tính đã được định nghĩa. | _The table of this model that holds it._ |
| Subject Field | Thuộc tính đã được định nghĩa. | _The field holding the fact's subject. Blank: the row itself is the subject._ |
| Object Field | Thuộc tính đã được định nghĩa. | _The field holding the fact's object or value._ |
| Flag Field | Thuộc tính đã được định nghĩa. | _The yes/no field that says the fact is stated (class, link), switched on (record), concluded (conclusion) or contradicted (contradiction). Blank on a link: a row is a stated fact. On the features row: the column of the catalog that names each feature's switch, a field of the world row._ |
| In Effect Field | Thuộc tính đã được định nghĩa. | _For a record: the yes/no field that says this is the one in effect._ |
| Seq Field | Thuộc tính đã được định nghĩa. | _The field holding when it was stated (record, other), or the candidate's number (pairs)._ |
| Property Field | Thuộc tính đã được định nghĩa. | _For other facts: the field holding her property._ |
| Source Table | Thuộc tính đã được định nghĩa. | _For pairs: the table whose rows are paired._ |
| Start Field | Thuộc tính đã được định nghĩa. | _For pairs of rows that meet: the source table's field where a row starts._ |
| End Field | Thuộc tính đã được định nghĩa. | _For pairs of rows that meet: the source table's field where a row ends. Two rows are paired when the first one's end is the second one's start._ |
| Whole Field | Thuộc tính đã được định nghĩa. | _For pairs of rows that meet: the field of this table that links to the source row running from the first one's start to the second one's end. Where the source table has no such row there is no candidate._ |
| Rule | Thuộc tính đã được định nghĩa. | _For a conclusion or a contradiction: her rule that answers for it (the Property of that rule's switch)._ |
| Count Field | Thuộc tính đã được định nghĩa. | _For a conclusion or a contradiction: the field of Reasoning that counts it._ |
| Badge | Thuộc tính đã được định nghĩa. | _For a class (kind class or defined): the badge an individual wears on the town's graph beside a stop while the class holds of them, as the street draws it: student (a graduation cap), bus (goes to a big school: the bus takes them), big (a big school's BIG sign), empty (an empty building's EMPTY sign). Blank: no badge._ |
| Switch Field | Thuộc tính đã được định nghĩa. | _For a defined class: the field of the one world row (the switch rows' TableName) that switches the class on and off; the town's pop-up draws it as the class's checkbox, like a rule's._ |
| Axiom Column | Thuộc tính đã được định nghĩa. | _For a switch (a rule): the column of ERBTables or ERBFields the rule reads (InverseLabel, IsSymmetric, ChainOf, DomainClass, RangeClass, DisjointWith, SubPropertyOf, IsTransitive, SubClassOf), so a page can say which relationships a rule touches and which rules touch a relationship, from rows._ |
| Is Required | Đúng khi chuỗi rỗng. | _For a switch (a rule): a relationship whose axiom this rule's AxiomColumn reads is incomplete without the rule (Inverse: a child link without its parent link; Symmetric: a friend link only one way). Ticking such a relationship switches the rule on with it; a rule that only enriches (Subproperty, Transitive...) is not required._ |
| Rule Glyph | Thuộc tính đã được định nghĩa. | _For a switch (a rule): the one character drawn in front of the rule's line in the town's panel (⇄ inverse, ↔ symmetric, ⊂ subproperty, ∘ chain, ⊥ disjoint, ⁺ transitive, ⊑ subclass, ⇥ domain and range). A rule an AI adds names its own._ |
| Pick Group | Thuộc tính đã được định nghĩa. | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Is Addition | Đúng khi chuỗi rỗng. | _For a switch: TRUE for a rule this rebuild added. Her page has the five where it is FALSE._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Order of the patterns._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Kind | Property | Object Class | Wording | Inverse Wording | Table Name | Subject Field | Object Field | Flag Field | In Effect Field | Seq Field | Property Field | Source Table | Start Field | End Field | Whole Field | Rule | Count Field | Badge | Switch Field | Axiom Column | Is Required | Rule Glyph | Pick Group | Is Addition | Sort Order |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| individuals | things | — | — | — | — | Individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 1 |
| portraits | portraits | — | — | — | — | Portraits | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 2 |
| isA:Person | class | isA | Person | is a | — | Individuals | — | — | IsAssertedPerson | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 3 |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Page Text** | The wording of this model's own pages in the South Park app (headings, button labels, hints). A page shows no word that is not a row here or a name in this rulebook. | — |
| Name | Có cùng giá trị với trường “page text ID” của chính page text đó. | _The text's key._ |
| Text | Thuộc tính đã được định nghĩa. | _The words._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Text |
|---|---|
| title | South Park, from the other side of the coin |
| lede | The same town as Talisman's explainer, said only as what it is: people, parenthoods, marriages, friendships and enrollments, as a rulebook. Each of her rules is a field, and everything that follows about each person is computed. Change anything here and her explainer, on the other side of the coin, changes with it. |
| engine-label | Computed by |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Table** | The Schema module's row per table, with what each table is in the ontology: the town model says here how rulebook-to-ontology reads it (as her ontology's classes, properties and facts). | — |
| Table Name | Thuộc tính đã được định nghĩa. | _The table this row is about._ |
| Ontology Role | Thuộc tính đã được định nghĩa. | _What the table is in the ontology: class, individuals, relationship, records, property or none (rulebook-to-ontology)._ |
| Pick Kind | Thuộc tính đã được định nghĩa. | _What this table is in the town's pop-up: relationship (a link between two individuals) or values (a property with a value, the one stated last current). Blank: not a pick._ |
| Ontology Label | Thuộc tính đã được định nghĩa. | _The class or property the table is in the ontology, and so its IRI._ |
| Subject Field | Thuộc tính đã được định nghĩa. | _For a relationship or records table: the field naming who the fact is about._ |
| Object Field | Thuộc tính đã được định nghĩa. | _For a relationship table: the field naming the other individual._ |
| Value Field | Thuộc tính đã được định nghĩa. | _For a records table: the field holding the value._ |
| Stated Field | Thuộc tính đã được định nghĩa. | _A yes/no field: a row is a stated fact only when it is TRUE._ |
| Current by | Thuộc tính đã được định nghĩa. | _A records table's stored field that orders a subject's records: of the rows switched on, only each subject's greatest is in effect, so a value that was replaced is not stated in the ontology._ |
| Inverse Label | Thuộc tính đã được định nghĩa. | _The property read from the other end (owl:inverseOf)._ |
| Inverse Stated Field | Thuộc tính đã được định nghĩa. | _A yes/no field: the row is stated as the inverse property when it is TRUE._ |
| Is Symmetric | Đúng khi chuỗi rỗng. | _The relationship holds both ways (owl:SymmetricProperty)._ |
| Is Transitive | Đúng khi chuỗi rỗng. | _The relationship carries through (owl:TransitiveProperty)._ |
| Sub Property of | Thuộc tính đã được định nghĩa. | _The broader property (rdfs:subPropertyOf)._ |
| Disjoint With | Thuộc tính đã được định nghĩa. | _A property that never links the same pair (owl:propertyDisjointWith)._ |
| Chain of | Thuộc tính đã được định nghĩa. | _The two properties whose chain gives this one (owl:propertyChainAxiom), comma-separated._ |
| Domain Class | Thuộc tính đã được định nghĩa. | _The class of what the property is said of (rdfs:domain)._ |
| Range Class | Thuộc tính đã được định nghĩa. | _The class of what the property links to (rdfs:range)._ |
| Is Irreflexive | Đúng khi chuỗi rỗng. | _rulebook-to-ontology column IsIrreflexive._ |
| Is Asymmetric | Đúng khi chuỗi rỗng. | _rulebook-to-ontology column IsAsymmetric._ |
| Rows are Distinct | Đúng khi chuỗi rỗng. | _rulebook-to-ontology column RowsAreDistinct._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Table Name | Ontology Role | Pick Kind | Ontology Label | Subject Field | Object Field | Value Field | Stated Field | Current by | Inverse Label | Inverse Stated Field | Is Symmetric | Is Transitive | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class | Is Irreflexive | Is Asymmetric | Rows are Distinct |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Parenthoods | relationship | relationship | isParentOf | Parent | Child | — | IsStatedAsParentOf | — | isChildOf | IsStatedAsChildOf | — | — | isAncestorOf | isSpouseOf | — | — | — | true | true | — |
| Marriages | relationship | relationship | isSpouseOf | PartnerA | PartnerB | — | — | — | — | — | true | — | — | — | — | — | — | true | — | — |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Field** | The Schema module's row per field, with what each field is in the ontology, where the structure does not say it. | — |
| ERB Table | Thuộc tính đã được định nghĩa. | _The table of the field._ |
| Field Name | Thuộc tính đã được định nghĩa. | _The field this row is about._ |
| Ontology Role | Thuộc tính đã được định nghĩa. | _What the field is in the ontology: property, type, label, seeAlso or none (rulebook-to-ontology)._ |
| Pick Kind | Thuộc tính đã được định nghĩa. | _What this field is in the town's pop-up, when it is one of the things a reader can pick: rule (the switch of one of her rules or ours), defined (a class the town works out: a calculated field with its OWL definition on this row), or setting (a value the rules read). Blank: not a pick. The pop-up's picks are these rows and the ERBTables rows with a PickKind, never a list in code._ |
| Ontology Note | Thuộc tính đã được định nghĩa. | _For a defined field the OWL does not carry: why, in one sentence. Shown in the field's hover._ |
| Ontology Label | Thuộc tính đã được định nghĩa. | _The property the field is in the ontology, and so its IRI._ |
| Type of | Thuộc tính đã được định nghĩa. | _For a type field: the class a TRUE value says the individual belongs to._ |
| Value Field | Thuộc tính đã được định nghĩa. | _For a seeAlso link: the field of the linked row holding the page._ |
| Sub Class of | Thuộc tính đã được định nghĩa. | _For a type field: the class its class is a kind of (rdfs:subClassOf)._ |
| Intersection of | Thuộc tính đã được định nghĩa. | _rulebook-to-ontology column IntersectionOf._ |
| On Property | Thuộc tính đã được định nghĩa. | _rulebook-to-ontology column OnProperty._ |
| On Inverse | Đúng khi chuỗi rỗng. | _rulebook-to-ontology column OnInverse._ |
| Has Value | Thuộc tính đã được định nghĩa. | _rulebook-to-ontology column HasValue._ |
| Some Values From | Thuộc tính đã được định nghĩa. | _rulebook-to-ontology column SomeValuesFrom._ |
| Min Count From | Thuộc tính đã được định nghĩa. | _rulebook-to-ontology column MinCountFrom: at least the number in this stored field of a one-row settings table (written in OWL as at least that number)._ |
| On Class | Thuộc tính đã được định nghĩa. | _rulebook-to-ontology column OnClass._ |
| Disjoint Classes | Thuộc tính đã được định nghĩa. | _rulebook-to-ontology column DisjointClasses: classes this field's class shares no member with._ |
| Include | Đúng khi chuỗi rỗng. | _Whether the field is conceptual: part of the town as an ontology, and so in the OWL and every export. A field with no row here, or whose row does not say TRUE, is administrative (a label for the page, a count for a card, the scaffolding of a rule) and is left out._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| ERB Table | Field Name | Ontology Role | Pick Kind | Ontology Note | Ontology Label | Type of | Value Field | Sub Class of | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count From | On Class | Disjoint Classes | Include |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Individuals | IsAssertedPerson | type | — | — | — | Person | — | — | — | — | — | — | — | — | — | School | true |
| Individuals | IsAssertedSchool | type | — | — | — | School | — | — | — | — | — | — | — | — | — | — | true |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | Thuộc tính đã được định nghĩa. | _The vocabulary's name._ |
| Namespace | Thuộc tính đã được định nghĩa. | _The IRI every term of the vocabulary starts with._ |
| Homepage | Thuộc tính đã được định nghĩa. | _Where the vocabulary is described._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the list._ |
| Omits Ontology Header | Đúng khi chuỗi rỗng. | _TRUE when the vocabulary's published model has no owl:Ontology header, so the town's copy of it (rulebook-to-ontology -p profile=exact-source) has none either._ |
| Omits Labels | Đúng khi chuỗi rỗng. | _TRUE when the published model gives its terms no rdfs:label, so the town's copy of it gives none._ |
| Omits Individual Declarations | Đúng khi chuỗi rỗng. | _TRUE when the published model types its individuals by their class without declaring them owl:NamedIndividual, so the town's copy declares none._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Label | Namespace | Homepage | Sort Order | Omits Ontology Header | Omits Labels | Omits Individual Declarations |
|---|---|---|---|---|---|---|
| Jessica Talisman's explainer model | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/ | 1 | true | true | true |
| Schema.org | https://schema.org/ | https://schema.org/ | 2 | false | false | false |
| FOAF (Friend of a Friend) | http://xmlns.com/foaf/0.1/ | http://xmlns.com/foaf/spec/ | 3 | false | false | false |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | Thuộc tính đã được định nghĩa. | _The class or individual of the ontology this links, by its name in the ontology (a class is a type field's TypeOf; an individual an Individuals row)._ |
| Property | Thuộc tính đã được định nghĩa. | _The property of the ontology this links, by its name in the ontology (a relationship table's or a field's OntologyLabel)._ |
| Relation | Thuộc tính đã được định nghĩa. | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | Thuộc tính đã được định nghĩa. | _The outside vocabulary._ |
| Local Name | Thuộc tính đã được định nghĩa. | _The outside term's name within its vocabulary._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the list._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Thing | Property | Relation | Local Name | Sort Order |
|---|---|---|---|---|
| Person | — | is | Person | 1 |
| School | — | is | School | 2 |
| Stan | — | is | Stan | 3 |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **World Case** | Cases that show the town read in the open world (OWL 2 RL) and in the closed world (SHACL over the rows in hand), each on a copy of the town with its Edits made. | — |
| Title | Thuộc tính đã được định nghĩa. | _The case in a few words._ |
| Question | Thuộc tính đã được định nghĩa. | _What is asked of the town._ |
| Edits | Thuộc tính đã được định nghĩa. | _The change made to a copy of the town before both readings are taken, as JSON: [{op: insert \| patch \| remove, table, key, values}]. Empty: the town as it is._ |
| Open World Says | Thuộc tính đã được định nghĩa. | _What the open-world reading (OWL 2 RL over the town as an ontology) answers, in plain words._ |
| Closed World Says | Thuộc tính đã được định nghĩa. | _What the closed-world reading (SHACL, or a query over the rows in hand) answers, in plain words._ |
| Lesson | Thuộc tính đã được định nghĩa. | _Why the two differ, or why they agree._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _The order the cases are shown in._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Title | Question | Edits | Open World Says | Closed World Says | Lesson | Sort Order |
|---|---|---|---|---|---|---|
| A school nobody said was a school | Say Stan is a Student. Is South Park Elementary, which he attends, a school? | [{"op": "patch", "table": "Individuals", "key": "Stan", "values": {"IsAssertedStudent": true}}] | Yes. attends has the range School, so whatever Stan attends is a school. | Not as stated: the shapes check that what a Student attends is a School, and nothing states it of South Park Elementary. (In the town as it is, nobody is stated to be a Student, so that check has nobody to look at: Student is concluded, from attends.) | The same range is a conclusion in the open world and a check in the closed one. After the conclusion is added, the check passes. | 1 |
| Absence is not a no | Is Kyle an only child? | — | Not known. Nothing states or concludes a sibling of Kyle, and nothing follows from a fact being absent. | Yes, of the rows in hand: Kyle has no parent row, so a count of his siblings is 0. | A count over the rows in hand answers for the data, not for the world. The ontology never turns "not stated" into "false". | 2 |
| A new grade replaces the old one | What if Stan is put in grade 6? | [{"op": "insert", "table": "GradeLevelRecords", "values": {"GradeLevelRecordId": "Stan\|hasGradeLevel\|case-6", "Individual": "Stan", "GradeLevel": 6, "StatedSeq": 999, "IsOn": true, "Reasoning": "south-park"}}] | Stan has grade 6, and his earlier grade is no longer stated: the town writes a person's latest grade only (the model says so). That choice is made when the town is written out; the reasoner itself only adds. | One current grade per person, so the check passes. | Which value is current is a policy of the data you keep, applied before anything is reasoned over. Inside the ontology nothing is ever taken back, and one current value stays a check (sh:maxCount 1), never an OWL axiom. | 3 |

</details>

## 2 Kiểu dữ kiện

- Mỗi **individual** có thể tham chiếu đến một **portrait**
- Mỗi **parenthood** tham chiếu đến đúng một **individual**
- Mỗi **marriage** tham chiếu đến đúng một **individual**
- Mỗi **friendship** tham chiếu đến đúng một **individual**
- Mỗi **enrollment** tham chiếu đến đúng một **individual**
- Mỗi **grandparenthood** tham chiếu đến đúng một **parenthood**
- Mỗi **ancestry** tham chiếu đến đúng một **individual**
- Mỗi **ancestry path** tham chiếu đến đúng một **ancestry**
- Mỗi **grade level record** tham chiếu đến đúng một **individual**
- Mỗi **role record** tham chiếu đến đúng một **individual**
- Mỗi **street feature** có thể tham chiếu đến một **street feature group**
- Mỗi **vocabulary link** tham chiếu đến đúng một **vocabulary**

## 3 Quy tắc tác nghiệp

_Quy tắc tác nghiệp nêu những điều mà doanh nghiệp **bắt buộc**, **nghiêm cấm** hoặc
khuyến nghị (**nên**). Quy tắc cấu trúc bắt nguồn từ các trường bắt buộc và khóa ngoại;
quy tắc ngữ nghĩa bắt nguồn từ bảng Constraints, mỗi quy tắc căn cứ vào một giá trị logic mà bộ quy tắc
đã tính sẵn (được tham chiếu chéo dưới dạng DR-N trong phần Quy tắc định nghĩa bên dưới)._

### Ràng buộc cấu trúc (từ lược đồ)

- Mỗi reasoning **phải** có label, big school min size và street speed, đồng thời được ghi nhận rõ là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “closed” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không, là “on” hay không và là “on” hay không.
- Mỗi portrait **phải** có display name, page, image và sort order.
- Mỗi individual **phải** tham chiếu đến đúng một reasoning.
- Mỗi individual **phải** có label và sort order, đồng thời được ghi nhận rõ là “asserted person” hay không, là “asserted school” hay không và là “asserted student” hay không.
- Mỗi parenthood **phải** tham chiếu đến đúng một reasoning.
- Mỗi parenthood **phải** tham chiếu đến đúng một individual với vai trò parent.
- Mỗi parenthood **phải** tham chiếu đến đúng một individual với vai trò child.
- Mỗi parenthood **phải** được ghi nhận rõ là “stated as parent of” hay không và là “stated as child of” hay không.
- Mỗi marriage **phải** tham chiếu đến đúng một reasoning.
- Mỗi marriage **phải** tham chiếu đến đúng một individual với vai trò partner a.
- Mỗi marriage **phải** tham chiếu đến đúng một individual với vai trò partner b.
- Mỗi friendship **phải** tham chiếu đến đúng một reasoning.
- Mỗi friendship **phải** tham chiếu đến đúng một individual với vai trò friend a.
- Mỗi friendship **phải** tham chiếu đến đúng một individual với vai trò friend b.
- Mỗi enrollment **phải** tham chiếu đến đúng một reasoning.
- Mỗi enrollment **phải** tham chiếu đến đúng một individual với vai trò student.
- Mỗi enrollment **phải** tham chiếu đến đúng một individual với vai trò school.
- Mỗi grandparenthood **phải** tham chiếu đến đúng một reasoning.
- Mỗi grandparenthood **phải** tham chiếu đến đúng một parenthood với vai trò upper link.
- Mỗi grandparenthood **phải** tham chiếu đến đúng một parenthood với vai trò lower link.
- Mỗi grandparenthood **phải** có path number.
- Mỗi ancestry **phải** tham chiếu đến đúng một reasoning.
- Mỗi ancestry **phải** tham chiếu đến đúng một individual với vai trò ancestor.
- Mỗi ancestry **phải** tham chiếu đến đúng một individual với vai trò descendant.
- Mỗi ancestry **phải** có pair number, đồng thời được ghi nhận rõ là “stated” hay không.
- Mỗi ancestry path **phải** tham chiếu đến đúng một reasoning.
- Mỗi ancestry path **phải** tham chiếu đến đúng một ancestry với vai trò upper.
- Mỗi ancestry path **phải** tham chiếu đến đúng một ancestry với vai trò lower.
- Mỗi ancestry path **phải** tham chiếu đến đúng một ancestry với vai trò whole.
- Mỗi ancestry path **phải** có path number.
- Mỗi grade level record **phải** tham chiếu đến đúng một reasoning.
- Mỗi grade level record **phải** tham chiếu đến đúng một individual.
- Mỗi grade level record **phải** có grade level và stated seq, đồng thời được ghi nhận rõ là “on” hay không.
- Mỗi role record **phải** tham chiếu đến đúng một reasoning.
- Mỗi role record **phải** tham chiếu đến đúng một individual.
- Mỗi role record **phải** có role và stated seq, đồng thời được ghi nhận rõ là “on” hay không.
- Mỗi other fact **phải** tham chiếu đến đúng một reasoning.
- Mỗi other fact **phải** có subject, property, object text và stated seq.
- Mỗi other property **phải** tham chiếu đến đúng một reasoning.
- Mỗi other property **phải** có label, property kind và sort order, đồng thời được ghi nhận rõ có “one current value” hay không.
- Mỗi property definition **phải** tham chiếu đến đúng một reasoning.
- Mỗi property definition **phải** có label và sort order, đồng thời được ghi nhận rõ là “defined” hay không.
- Mỗi pick group **phải** có label, description và sort order.
- Mỗi pick link **phải** có from pick, relation và to pick, đồng thời được ghi nhận rõ là “required” hay không.
- Mỗi street feature **phải** tham chiếu đến đúng một reasoning.
- Mỗi street feature **phải** có label, description, switch field và sort order.
- Mỗi street feature group **phải** có label, description và sort order.
- Mỗi fact pattern **phải** có kind, table name và sort order, đồng thời được ghi nhận rõ là “addition” hay không.
- Mỗi page text **phải** có text.
- Mỗi vocabulary **phải** có label, namespace và sort order, đồng thời được ghi nhận rõ thỏa điều kiện “omits ontology header” hay không, thỏa điều kiện “omits labels” hay không và thỏa điều kiện “omits individual declarations” hay không.
- Mỗi vocabulary link **phải** tham chiếu đến đúng một vocabulary.
- Mỗi vocabulary link **phải** có relation, local name và sort order.

## 4 Quy tắc định nghĩa

_Mọi phát biểu đều diễn đạt sự thật trong lĩnh vực nghiệp vụ; chúng không phải là
thủ tục, cũng không phải là mệnh lệnh. Tài liệu dùng “chỉ khi” thay cho “khi và chỉ khi” để một
điều kiện cần một chiều không bị hiểu nhầm thành một quan hệ tương đương. Nhãn
**⚠︎ máy móc** đánh dấu quy tắc có cách diễn đạt tất định, trung thành với công thức
nhưng còn vụng — đó là gợi ý cho một lượt biên tập lại (không bắt buộc) về sau, không phải là lỗi._

| ID | Quy tắc khai báo |
|----|------------------|
| **DR-1 Name** | Trường “name” của mỗi reasoning có cùng giá trị với trường “label” của chính reasoning đó. |
| **DR-2 Count of People** | Trường “count of people” của mỗi reasoning là số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “person”. |
| **DR-3 Count of Schools** | Trường “count of schools” của mỗi reasoning là số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “school”. |
| **DR-4 Count of Stated Parent of** | Trường “count of stated parent of” của mỗi reasoning là số lượng parenthoods liên quan đến reasoning đó, chỉ tính các bản ghi là “stated as parent of”. |
| **DR-5 Count of Stated Child of** | Trường “count of stated child of” của mỗi reasoning là số lượng parenthoods liên quan đến reasoning đó, chỉ tính các bản ghi là “stated as child of”. |
| **DR-6 Count of Stated Marriages** | Trường “count of stated marriages” của mỗi reasoning là số lượng marriages liên quan đến reasoning đó. |
| **DR-7 Count of Stated Friendships** | Trường “count of stated friendships” của mỗi reasoning là số lượng friendships liên quan đến reasoning đó. |
| **DR-8 Count of Stated Enrollments** | Trường “count of stated enrollments” của mỗi reasoning là số lượng enrollments liên quan đến reasoning đó. |
| **DR-9 Count of Stated Individual Facts** | Trường “count of stated individual facts” của mỗi reasoning là giá trị tổng cộng của trường “stated fact count” trên các individuals liên quan đến reasoning đó. |
| **DR-10 Count of Current Grade Levels** | Trường “count of current grade levels” của mỗi reasoning là số lượng grade level records liên quan đến reasoning đó, chỉ tính các bản ghi là “current”. |
| **DR-11 Count of Current Roles** | Trường “count of current roles” của mỗi reasoning là số lượng role records liên quan đến reasoning đó, chỉ tính các bản ghi là “current”. |
| **DR-12 Count of Other Facts** | Trường “count of other facts” của mỗi reasoning là số lượng other facts liên quan đến reasoning đó. |
| **DR-13 Count of Stated Ancestries** | Trường “count of stated ancestries” của mỗi reasoning là số lượng ancestries liên quan đến reasoning đó, chỉ tính các bản ghi là “stated”. |
| **DR-14 Count of Stated Facts** | Trường “count of stated facts” của mỗi reasoning được tính bằng count of stated parent of cộng count of stated child of cộng count of stated marriages cộng count of stated friendships cộng count of stated enrollments cộng count of stated ancestries cộng count of stated individual facts cộng count of current grade levels cộng count of current roles cộng count of other facts. |
| **DR-15 Count of Child of Conclusions** | Trường “count of child of conclusions” của mỗi reasoning là số lượng parenthoods liên quan đến reasoning đó, chỉ tính các bản ghi là “child of is concluded”. |
| **DR-16 Count of Parent of Conclusions** | Trường “count of parent of conclusions” của mỗi reasoning là số lượng parenthoods liên quan đến reasoning đó, chỉ tính các bản ghi là “parent of is concluded”. |
| **DR-17 Count of Mirrored Marriages** | Trường “count of mirrored marriages” của mỗi reasoning là số lượng marriages liên quan đến reasoning đó, chỉ tính các bản ghi là “mirror is concluded”. |
| **DR-18 Count of Mirrored Friendships** | Trường “count of mirrored friendships” của mỗi reasoning là số lượng friendships liên quan đến reasoning đó, chỉ tính các bản ghi là “mirror is concluded”. |
| **DR-19 Count of Mirrored Other Facts** | Trường “count of mirrored other facts” của mỗi reasoning là số lượng other facts liên quan đến reasoning đó, chỉ tính các bản ghi là “mirror is concluded”. |
| **DR-20 Count of Grandparent Conclusions** | Trường “count of grandparent conclusions” của mỗi reasoning là số lượng grandparenthoods liên quan đến reasoning đó, chỉ tính các bản ghi là “concluded”. |
| **DR-21 Count of Person Conclusions** | Trường “count of person conclusions” của mỗi reasoning là số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “person concluded”. |
| **DR-22 Count of Student Conclusions** | Trường “count of student conclusions” của mỗi reasoning là số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “student concluded”. |
| **DR-23 Count of School Conclusions** | Trường “count of school conclusions” của mỗi reasoning là số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “school concluded”. |
| **DR-24 Count of Ancestors From Parenthoods** | Trường “count of ancestors from parenthoods” của mỗi reasoning là số lượng ancestries liên quan đến reasoning đó, chỉ tính các bản ghi là “concluded from parenthood”. |
| **DR-25 Count of Ancestors Through Others** | Trường “count of ancestors through others” của mỗi reasoning là số lượng ancestries liên quan đến reasoning đó, chỉ tính các bản ghi là “concluded through others”. |
| **DR-26 Count of Conclusions** | Trường “count of conclusions” của mỗi reasoning được tính bằng count of child of conclusions cộng count of parent of conclusions cộng count of mirrored marriages cộng count of mirrored friendships cộng count of grandparent conclusions cộng count of ancestors from parenthoods cộng count of ancestors through others cộng count of person conclusions cộng count of student conclusions cộng count of school conclusions cộng count of mirrored other facts. |
| **DR-27 Count of Contradictions** | Trường “count of contradictions” của mỗi reasoning là số lượng parenthoods liên quan đến reasoning đó, chỉ tính các bản ghi là “contradiction”. |
| **DR-28 Count of Person Schools** | Trường “count of person schools” của mỗi reasoning là số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “person and school”. |
| **DR-29 Count of Axiom Violations** | Trường “count of axiom violations” của mỗi reasoning được tính bằng count of self parenthoods cộng count of reversed parenthoods cộng count of self marriages cộng count of self friendships cộng count of person schools. |
| **DR-30 Count of Self Friendships** | Trường “count of self friendships” của mỗi reasoning là số lượng friendships liên quan đến reasoning đó, chỉ tính các bản ghi là “self link”. |
| **DR-31 Count of Self Marriages** | Trường “count of self marriages” của mỗi reasoning là số lượng marriages liên quan đến reasoning đó, chỉ tính các bản ghi là “self link”. |
| **DR-32 Count of Reversed Parenthoods** | Trường “count of reversed parenthoods” của mỗi reasoning là số lượng parenthoods liên quan đến reasoning đó, chỉ tính các bản ghi là “reversed”. |
| **DR-33 Count of Self Parenthoods** | Trường “count of self parenthoods” của mỗi reasoning là số lượng parenthoods liên quan đến reasoning đó, chỉ tính các bản ghi là “self link”. |
| **DR-34 Count of Big Schools** | Trường “count of big schools” của mỗi reasoning là số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “big school”. |
| **DR-35 Is Consistent** | Mỗi reasoning được coi là “consistent” nếu tất cả các điều kiện sau đều đúng: count of contradictions là 0 và count of axiom violations là 0. |
| **DR-36 Count of Pending Ancestries** | Trường “count of pending ancestries” của mỗi reasoning là số lượng ancestries liên quan đến reasoning đó, chỉ tính các bản ghi là “pending”. |
| **DR-37 Count of Defined Grandparent** | Trường “count of defined grandparent” của mỗi reasoning là giá trị tổng cộng của trường “grandparent defined unit” trên các property definitions liên quan đến reasoning đó. |
| **DR-38 Grandparent is Defined** | Mỗi reasoning được đánh dấu là “grandparent is defined” nếu count of defined grandparent lớn hơn 0. |
| **DR-39 Count of Defined Ancestor** | Trường “count of defined ancestor” của mỗi reasoning là giá trị tổng cộng của trường “ancestor defined unit” trên các property definitions liên quan đến reasoning đó. |
| **DR-40 Ancestor is Defined** | Mỗi reasoning được đánh dấu là “ancestor is defined” nếu count of defined ancestor lớn hơn 0. |
| **DR-41 Is Complete** | Mỗi reasoning được coi là “complete” nếu count of pending ancestries là 0. |
| **DR-42 Summary** | Trường “summary” của mỗi reasoning được tính bằng count of stated facts, tiếp theo là “ stated facts, ”, tiếp theo là count of conclusions, tiếp theo là “ conclusions, ”, tiếp theo là count of contradictions, tiếp theo là “ contradictions”. |
| **DR-43 Name** | Trường “name” của mỗi portrait có cùng giá trị với trường “display name” của chính portrait đó. |
| **DR-44 Name** | Trường “name” của mỗi individual có cùng giá trị với trường “label” của chính individual đó. |
| **DR-45 Portrait Image** | Trường “portrait image” của mỗi individual được lấy từ bản ghi liên kết qua trường “portrait”. |
| **DR-46 Portrait Name** | Trường “portrait name” của mỗi individual là trường “display name” của bản ghi liên kết qua trường “portrait”. |
| **DR-47 Portrait Page** | Trường “portrait page” của mỗi individual được lấy từ bản ghi liên kết qua trường “portrait”. |
| **DR-48 Symmetric is on** | Trường “symmetric is on” của mỗi individual có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “on”. |
| **DR-49 Domain Range is on** | Trường “domain range is on” của mỗi individual có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “on”. |
| **DR-50 Subclass is on** | Trường “subclass is on” của mỗi individual có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “on”. |
| **DR-51 Has Age** | Mỗi individual được coi là có “age” nếu age có giá trị. |
| **DR-52 Stated Fact Count** | Trường “stated fact count” của mỗi individual được tính bằng số điều kiện đúng trong các điều kiện sau: cờ “asserted person” được bật, cờ “asserted student” được bật, cờ “asserted school” được bật và cờ “age” được bật. |
| **DR-53 Count of Grade Level Records** | Trường “count of grade level records” của mỗi individual là số lượng grade level records liên quan đến individual đó. |
| **DR-54 Latest Grade Level Seq** | Trường “latest grade level seq” của mỗi individual là giá trị lớn nhất của trường “stated seq” trên các grade level records liên quan đến individual đó. |
| **DR-55 Latest Grade Level Record** | Trường “latest grade level record” của mỗi individual được xác định theo thứ tự ưu tiên sau:<br>1. individual ID, tiếp theo là “|hasGradeLevel|”, tiếp theo là latest grade level seq, nếu count of grade level records lớn hơn 0;<br>2. trong mọi trường hợp còn lại, chuỗi rỗng. |
| **DR-56 Has Grade Level** | Trường “has grade level” của mỗi individual có giá trị đúng khi bản ghi liên kết qua trường “latest grade level record” là “on”. |
| **DR-57 Current Grade Level Record** | Trường “current grade level record” của mỗi individual được xác định theo thứ tự ưu tiên sau:<br>1. latest grade level record, nếu cờ “grade level” được bật;<br>2. trong mọi trường hợp còn lại, chuỗi rỗng. |
| **DR-58 Grade Level** | Trường “grade level” của mỗi individual được lấy từ bản ghi liên kết qua trường “current grade level record”. |
| **DR-59 Count of Role Records** | Trường “count of role records” của mỗi individual là số lượng role records liên quan đến individual đó. |
| **DR-60 Latest Role Seq** | Trường “latest role seq” của mỗi individual là giá trị lớn nhất của trường “stated seq” trên các role records liên quan đến individual đó. |
| **DR-61 Latest Role Record** | Trường “latest role record” của mỗi individual được xác định theo thứ tự ưu tiên sau:<br>1. individual ID, tiếp theo là “|hasRole|”, tiếp theo là latest role seq, nếu count of role records lớn hơn 0;<br>2. trong mọi trường hợp còn lại, chuỗi rỗng. |
| **DR-62 Has Role** | Trường “has role” của mỗi individual có giá trị đúng khi bản ghi liên kết qua trường “latest role record” là “on”. |
| **DR-63 Current Role Record** | Trường “current role record” của mỗi individual được xác định theo thứ tự ưu tiên sau:<br>1. latest role record, nếu cờ “role” được bật;<br>2. trong mọi trường hợp còn lại, chuỗi rỗng. |
| **DR-64 Role** | Trường “role” của mỗi individual được lấy từ bản ghi liên kết qua trường “current role record”. |
| **DR-65 School Count** | Trường “school count” của mỗi individual là số lượng enrollments liên quan đến individual đó. |
| **DR-66 Student Count** | Trường “student count” của mỗi individual là số lượng enrollments liên quan đến individual đó. |
| **DR-67 Has Student Evidence** | Mỗi individual được coi là có “student evidence” nếu ít nhất một trong các điều kiện sau đúng: school count lớn hơn 0, cờ “grade level” được bật hoặc cờ “role” được bật. |
| **DR-68 Is Student by Domain** | Mỗi individual được coi là “student by domain” nếu tất cả các điều kiện sau đều đúng: cờ “domain range is on” được bật và cờ “student evidence” được bật. |
| **DR-69 Is Student** | Mỗi individual được coi là “student” nếu ít nhất một trong các điều kiện sau đúng: cờ “asserted student” được bật hoặc cờ “student by domain” được bật. |
| **DR-70 Is Student Concluded** | Mỗi individual được coi là “student concluded” nếu tất cả các điều kiện sau đều đúng: cờ “student by domain” được bật và cờ “asserted student” không được bật. |
| **DR-71 Is Person by Subclass** | Mỗi individual được coi là “person by subclass” nếu tất cả các điều kiện sau đều đúng: cờ “subclass is on” được bật và cờ “student” được bật. |
| **DR-72 Is Person** | Mỗi individual được coi là “person” nếu ít nhất một trong các điều kiện sau đúng: cờ “asserted person” được bật hoặc cờ “person by subclass” được bật. |
| **DR-73 Is Person Concluded** | Mỗi individual được coi là “person concluded” nếu tất cả các điều kiện sau đều đúng: cờ “person by subclass” được bật và cờ “asserted person” không được bật. |
| **DR-74 Is School by Range** | Mỗi individual được coi là “school by range” nếu tất cả các điều kiện sau đều đúng: cờ “domain range is on” được bật và student count lớn hơn 0. |
| **DR-75 Is School** | Mỗi individual được coi là “school” nếu ít nhất một trong các điều kiện sau đúng: cờ “asserted school” được bật hoặc cờ “school by range” được bật. |
| **DR-76 Is School Concluded** | Mỗi individual được coi là “school concluded” nếu tất cả các điều kiện sau đều đúng: cờ “school by range” được bật và cờ “asserted school” không được bật. |
| **DR-77 Classes** | Trường “classes” của mỗi individual được xác định theo thứ tự ưu tiên sau:<br>1. “Person, Student, School” nếu cờ “school” được bật, trong mọi trường hợp còn lại là “Person, Student” nếu cờ “student” được bật, trong mọi trường hợp còn lại là “Person, School” nếu cờ “school” được bật, trong mọi trường hợp còn lại là “Person”, nếu cờ “person” được bật;<br>2. “Student, School” nếu cờ “school” được bật, trong mọi trường hợp còn lại là “Student”, nếu cờ “student” được bật;<br>3. “School”, nếu cờ “school” được bật;<br>4. trong mọi trường hợp còn lại, chuỗi rỗng. |
| **DR-78 Child Count** | Trường “child count” của mỗi individual là số lượng parenthoods liên quan đến individual đó, chỉ tính các bản ghi là “parent of holds”. |
| **DR-79 Parent Count** | Trường “parent count” của mỗi individual là số lượng parenthoods liên quan đến individual đó, chỉ tính các bản ghi là “child of holds”. |
| **DR-80 Grandchild Count** | Trường “grandchild count” của mỗi individual là số lượng grandparenthoods liên quan đến individual đó, chỉ tính các bản ghi là “concluded”. |
| **DR-81 Grandparent Count** | Trường “grandparent count” của mỗi individual là số lượng grandparenthoods liên quan đến individual đó, chỉ tính các bản ghi là “concluded”. |
| **DR-82 Descendant Count** | Trường “descendant count” của mỗi individual là số lượng ancestries liên quan đến individual đó, chỉ tính các bản ghi là “holds”. |
| **DR-83 Ancestor Count** | Trường “ancestor count” của mỗi individual là số lượng ancestries liên quan đến individual đó, chỉ tính các bản ghi là “holds”. |
| **DR-84 Stated Spouse Count** | Trường “stated spouse count” của mỗi individual là số lượng marriages liên quan đến individual đó. |
| **DR-85 Mirrored Spouse Count** | Trường “mirrored spouse count” của mỗi individual là số lượng marriages liên quan đến individual đó, chỉ tính các bản ghi là “mirror is concluded”. |
| **DR-86 Spouse Count** | Trường “spouse count” của mỗi individual được tính bằng stated spouse count cộng mirrored spouse count. |
| **DR-87 Stated Friend Count** | Trường “stated friend count” của mỗi individual là số lượng friendships liên quan đến individual đó. |
| **DR-88 Mirrored Friend Count** | Trường “mirrored friend count” của mỗi individual là số lượng friendships liên quan đến individual đó, chỉ tính các bản ghi là “mirror is concluded”. |
| **DR-89 Friend Count** | Trường “friend count” của mỗi individual được tính bằng stated friend count cộng mirrored friend count. |
| **DR-90 Big School Min Size** | Trường “big school min size” của mỗi individual được lấy từ bản ghi liên kết qua trường “reasoning”. |
| **DR-91 Is Big School** | Mỗi individual được coi là “big school” nếu tất cả các điều kiện sau đều đúng: cờ “school” được bật và student count không nhỏ hơn big school min size. |
| **DR-92 Is Empty Building** | Mỗi individual được coi là “empty building” nếu tất cả các điều kiện sau đều đúng: cờ “school” được bật và student count là 0. |
| **DR-93 Big School Enrollment Count** | Trường “big school enrollment count” của mỗi individual là số lượng enrollments liên quan đến individual đó, chỉ tính các bản ghi là “school is big”. |
| **DR-94 Attends Big School** | Mỗi individual được coi là thỏa điều kiện “attends big school” nếu big school enrollment count lớn hơn 0. |
| **DR-95 Is Person and School** | Mỗi individual được coi là “person and school” nếu tất cả các điều kiện sau đều đúng: ít nhất một trong các điều kiện sau đúng: cờ “person” được bật hoặc cờ “student” được bật và cờ “school” được bật. |
| **DR-96 Name** | Trường “name” của mỗi parenthood được tính bằng parent label, tiếp theo là “ is parent of ”, tiếp theo là child label. |
| **DR-97 Parent Label** | Trường “parent label” của mỗi parenthood được lấy từ bản ghi liên kết qua trường “parent”. |
| **DR-98 Child Label** | Trường “child label” của mỗi parenthood được lấy từ bản ghi liên kết qua trường “child”. |
| **DR-99 Inverse is on** | Trường “inverse is on” của mỗi parenthood có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “on”. |
| **DR-100 Symmetric is on** | Trường “symmetric is on” của mỗi parenthood có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “on”. |
| **DR-101 Disjoint is on** | Trường “disjoint is on” của mỗi parenthood có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “on”. |
| **DR-102 Parent of Holds** | Mỗi parenthood được đánh dấu là “parent of holds” nếu ít nhất một trong các điều kiện sau đúng: cờ “stated as parent of” được bật hoặc tất cả các điều kiện sau đều đúng: cờ “inverse is on” được bật và cờ “stated as child of” được bật. |
| **DR-103 Child of Holds** | Mỗi parenthood được đánh dấu là “child of holds” nếu ít nhất một trong các điều kiện sau đúng: cờ “stated as child of” được bật hoặc tất cả các điều kiện sau đều đúng: cờ “inverse is on” được bật và cờ “stated as parent of” được bật. |
| **DR-104 Parent of is Concluded** | Mỗi parenthood được đánh dấu là “parent of is concluded” nếu tất cả các điều kiện sau đều đúng: cờ “parent of holds” được bật và cờ “stated as parent of” không được bật. |
| **DR-105 Child of is Concluded** | Mỗi parenthood được đánh dấu là “child of is concluded” nếu tất cả các điều kiện sau đều đúng: cờ “child of holds” được bật và cờ “stated as child of” không được bật. |
| **DR-106 Parent Child Key** | Trường “parent child key” của mỗi parenthood được tính bằng parent, tiếp theo là “|”, tiếp theo là child. |
| **DR-107 Child Parent Key** | Trường “child parent key” của mỗi parenthood được tính bằng child, tiếp theo là “|”, tiếp theo là parent. |
| **DR-108 Spouse As Stated Count** | Trường “spouse as stated count” của mỗi parenthood là số lượng marriages liên quan đến parenthood đó. |
| **DR-109 Spouse As Mirrored Count** | Trường “spouse as mirrored count” của mỗi parenthood là số lượng marriages liên quan đến parenthood đó. |
| **DR-110 Parent is Spouse of Child** | Mỗi parenthood được đánh dấu là “parent is spouse of child” nếu ít nhất một trong các điều kiện sau đúng: spouse as stated count lớn hơn 0 hoặc tất cả các điều kiện sau đều đúng: cờ “symmetric is on” được bật và spouse as mirrored count lớn hơn 0. |
| **DR-111 Is Contradiction** | Mỗi parenthood được coi là “contradiction” nếu tất cả các điều kiện sau đều đúng: cờ “disjoint is on” được bật, cờ “parent of holds” được bật và cờ “parent is spouse of child” được bật. |
| **DR-112 Is Self Link** | Mỗi parenthood được coi là “self link” nếu tất cả các điều kiện sau đều đúng: cờ “parent of holds” được bật và parent là child. |
| **DR-113 Reverse Row Count** | Trường “reverse row count” của mỗi parenthood là số lượng parenthoods liên quan đến parenthood đó, chỉ tính các bản ghi là “parent of holds”. |
| **DR-114 Is Reversed** | Mỗi parenthood được coi là “reversed” nếu tất cả các điều kiện sau đều đúng: cờ “parent of holds” được bật, reverse row count lớn hơn 0 và parent khác child. |
| **DR-115 Name** | Trường “name” của mỗi marriage được tính bằng partner a label, tiếp theo là “ is spouse of ”, tiếp theo là partner b label. |
| **DR-116 Partner a Label** | Trường “partner a label” của mỗi marriage được lấy từ bản ghi liên kết qua trường “partner a”. |
| **DR-117 Partner B Label** | Trường “partner b label” của mỗi marriage được lấy từ bản ghi liên kết qua trường “partner b”. |
| **DR-118 Symmetric is on** | Trường “symmetric is on” của mỗi marriage có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “on”. |
| **DR-119 Pair Key** | Trường “pair key” của mỗi marriage được tính bằng partner a, tiếp theo là “|”, tiếp theo là partner b. |
| **DR-120 Reverse Key** | Trường “reverse key” của mỗi marriage được tính bằng partner b, tiếp theo là “|”, tiếp theo là partner a. |
| **DR-121 Reverse Stated Count** | Trường “reverse stated count” của mỗi marriage là số lượng marriages liên quan đến marriage đó. |
| **DR-122 Reverse is Stated** | Mỗi marriage được đánh dấu là “reverse is stated” nếu reverse stated count lớn hơn 0. |
| **DR-123 Mirror is Concluded** | Mỗi marriage được đánh dấu là “mirror is concluded” nếu tất cả các điều kiện sau đều đúng: cờ “symmetric is on” được bật và cờ “reverse is stated” không được bật. |
| **DR-124 Is Self Link** | Mỗi marriage được coi là “self link” nếu partner a là partner b. |
| **DR-125 Name** | Trường “name” của mỗi friendship được tính bằng friend a label, tiếp theo là “ is friend of ”, tiếp theo là friend b label. |
| **DR-126 Friend a Label** | Trường “friend a label” của mỗi friendship được lấy từ bản ghi liên kết qua trường “friend a”. |
| **DR-127 Friend B Label** | Trường “friend b label” của mỗi friendship được lấy từ bản ghi liên kết qua trường “friend b”. |
| **DR-128 Symmetric is on** | Trường “symmetric is on” của mỗi friendship có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “on”. |
| **DR-129 Pair Key** | Trường “pair key” của mỗi friendship được tính bằng friend a, tiếp theo là “|”, tiếp theo là friend b. |
| **DR-130 Reverse Key** | Trường “reverse key” của mỗi friendship được tính bằng friend b, tiếp theo là “|”, tiếp theo là friend a. |
| **DR-131 Reverse Stated Count** | Trường “reverse stated count” của mỗi friendship là số lượng friendships liên quan đến friendship đó. |
| **DR-132 Reverse is Stated** | Mỗi friendship được đánh dấu là “reverse is stated” nếu reverse stated count lớn hơn 0. |
| **DR-133 Mirror is Concluded** | Mỗi friendship được đánh dấu là “mirror is concluded” nếu tất cả các điều kiện sau đều đúng: cờ “symmetric is on” được bật và cờ “reverse is stated” không được bật. |
| **DR-134 Is Self Link** | Mỗi friendship được coi là “self link” nếu friend a là friend b. |
| **DR-135 Name** | Trường “name” của mỗi enrollment được tính bằng student label, tiếp theo là “ attends ”, tiếp theo là school label. |
| **DR-136 Student Label** | Trường “student label” của mỗi enrollment được lấy từ bản ghi liên kết qua trường “student”. |
| **DR-137 School Label** | Trường “school label” của mỗi enrollment được lấy từ bản ghi liên kết qua trường “school”. |
| **DR-138 School is Big** | Trường “school is big” của mỗi enrollment có giá trị đúng khi bản ghi liên kết qua trường “school” là “big school”. |
| **DR-139 Name** | Trường “name” của mỗi grandparenthood được xác định theo thứ tự ưu tiên sau:<br>1. grandparent label, tiếp theo là “ is grandparent of ”, tiếp theo là grandchild label, nếu cờ “links” được bật;<br>2. trong mọi trường hợp còn lại, “(”, tiếp theo là upper link, tiếp theo là “ does not lead to ”, tiếp theo là lower link, tiếp theo là “)”. |
| **DR-140 Grandparent** | Trường “grandparent” của mỗi grandparenthood được lấy từ bản ghi liên kết qua trường “upper link”. |
| **DR-141 Upper Child** | Trường “upper child” của mỗi grandparenthood được lấy từ bản ghi liên kết qua trường “upper link”. |
| **DR-142 Lower Parent** | Trường “lower parent” của mỗi grandparenthood được lấy từ bản ghi liên kết qua trường “lower link”. |
| **DR-143 Grandchild** | Trường “grandchild” của mỗi grandparenthood được lấy từ bản ghi liên kết qua trường “lower link”. |
| **DR-144 Grandparent Label** | Trường “grandparent label” của mỗi grandparenthood được lấy từ bản ghi liên kết qua trường “upper link”. |
| **DR-145 Grandchild Label** | Trường “grandchild label” của mỗi grandparenthood được lấy từ bản ghi liên kết qua trường “lower link”. |
| **DR-146 Upper Holds** | Trường “upper holds” của mỗi grandparenthood có giá trị đúng khi bản ghi liên kết qua trường “upper link” là “parent of holds”. |
| **DR-147 Lower Holds** | Trường “lower holds” của mỗi grandparenthood có giá trị đúng khi bản ghi liên kết qua trường “lower link” là “parent of holds”. |
| **DR-148 Links** | Mỗi grandparenthood được đánh dấu là “links” nếu tất cả các điều kiện sau đều đúng: upper child là lower parent và grandparent khác grandchild. |
| **DR-149 Chain is on** | Trường “chain is on” của mỗi grandparenthood có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “on”. |
| **DR-150 Grandparent is Defined** | Trường “grandparent is defined” của mỗi grandparenthood có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “defined”. |
| **DR-151 Holds** | Mỗi grandparenthood được đánh dấu là “holds” nếu tất cả các điều kiện sau đều đúng: cờ “links” được bật, cờ “chain is on” được bật, cờ “grandparent is defined” được bật, cờ “upper holds” được bật và cờ “lower holds” được bật. |
| **DR-152 Holds Unit** | Trường “holds unit” của mỗi grandparenthood được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “holds” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-153 Pair Key** | Trường “pair key” của mỗi grandparenthood được xác định theo thứ tự ưu tiên sau:<br>1. grandparent, tiếp theo là “|isGrandparentOf|”, tiếp theo là grandchild, nếu cờ “links” được bật;<br>2. trong mọi trường hợp còn lại, chuỗi rỗng. |
| **DR-154 First Holding Path** | Trường “first holding path” của mỗi grandparenthood là giá trị nhỏ nhất của trường “path number” trên các grandparenthoods liên quan đến grandparenthood đó, chỉ tính các bản ghi thỏa điều kiện “holds unit”. |
| **DR-155 Is Concluded** | Mỗi grandparenthood được coi là “concluded” nếu tất cả các điều kiện sau đều đúng: cờ “holds” được bật và path number là first holding path. |
| **DR-156 Name** | Trường “name” của mỗi ancestry được tính bằng ancestor label, tiếp theo là “ is ancestor of ”, tiếp theo là descendant label. |
| **DR-157 Ancestor Label** | Trường “ancestor label” của mỗi ancestry được lấy từ bản ghi liên kết qua trường “ancestor”. |
| **DR-158 Descendant Label** | Trường “descendant label” của mỗi ancestry được lấy từ bản ghi liên kết qua trường “descendant”. |
| **DR-159 Subproperty is on** | Trường “subproperty is on” của mỗi ancestry có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “on”. |
| **DR-160 Ancestor is Defined** | Trường “ancestor is defined” của mỗi ancestry có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “defined”. |
| **DR-161 Pair Key** | Trường “pair key” của mỗi ancestry được tính bằng ancestor, tiếp theo là “|”, tiếp theo là descendant. |
| **DR-162 Holding Parenthood Count** | Trường “holding parenthood count” của mỗi ancestry là số lượng parenthoods liên quan đến ancestry đó, chỉ tính các bản ghi là “parent of holds”. |
| **DR-163 Follows From Parenthood** | Mỗi ancestry được coi là thỏa điều kiện “follows from parenthood” nếu tất cả các điều kiện sau đều đúng: cờ “subproperty is on” được bật, cờ “ancestor is defined” được bật và holding parenthood count lớn hơn 0. |
| **DR-164 Holds Directly** | Mỗi ancestry được coi là thỏa điều kiện “holds directly” nếu ít nhất một trong các điều kiện sau đúng: cờ “stated” được bật hoặc cờ “follows from parenthood” được bật. |
| **DR-165 Count of Paths in Round1** | Trường “count of paths in round1” của mỗi ancestry là giá trị tổng cộng của trường “fires in round1 unit” trên các ancestry paths liên quan đến ancestry đó. |
| **DR-166 Holds After Round1** | Mỗi ancestry được coi là thỏa điều kiện “holds after round1” nếu ít nhất một trong các điều kiện sau đúng: cờ “holds directly” được bật hoặc count of paths in round1 lớn hơn 0. |
| **DR-167 Count of Paths in Round2** | Trường “count of paths in round2” của mỗi ancestry là giá trị tổng cộng của trường “fires in round2 unit” trên các ancestry paths liên quan đến ancestry đó. |
| **DR-168 Holds After Round2** | Mỗi ancestry được coi là thỏa điều kiện “holds after round2” nếu ít nhất một trong các điều kiện sau đúng: cờ “holds after round1” được bật hoặc count of paths in round2 lớn hơn 0. |
| **DR-169 Count of Paths in Round3** | Trường “count of paths in round3” của mỗi ancestry là giá trị tổng cộng của trường “fires in round3 unit” trên các ancestry paths liên quan đến ancestry đó. |
| **DR-170 Holds After Round3** | Mỗi ancestry được coi là thỏa điều kiện “holds after round3” nếu ít nhất một trong các điều kiện sau đúng: cờ “holds after round2” được bật hoặc count of paths in round3 lớn hơn 0. |
| **DR-171 Holds** | Mỗi ancestry được đánh dấu là “holds” chỉ khi ancestry đó được coi là thỏa điều kiện “holds after round3”. |
| **DR-172 Is Concluded** | Mỗi ancestry được coi là “concluded” nếu tất cả các điều kiện sau đều đúng: cờ “holds” được bật và cờ “stated” không được bật. |
| **DR-173 Is Concluded From Parenthood** | Mỗi ancestry được coi là “concluded from parenthood” nếu tất cả các điều kiện sau đều đúng: cờ “concluded” được bật và cờ “follows from parenthood” được bật. |
| **DR-174 Is Concluded Through Others** | Mỗi ancestry được coi là “concluded through others” nếu tất cả các điều kiện sau đều đúng: cờ “concluded” được bật và cờ “follows from parenthood” không được bật. |
| **DR-175 Count of Pending Paths** | Trường “count of pending paths” của mỗi ancestry là giá trị tổng cộng của trường “pending unit” trên các ancestry paths liên quan đến ancestry đó. |
| **DR-176 Is Pending** | Mỗi ancestry được coi là “pending” nếu count of pending paths lớn hơn 0. |
| **DR-177 Name** | Trường “name” của mỗi ancestry path được tính bằng ancestor label, tiếp theo là “ is ancestor of ”, tiếp theo là descendant label, tiếp theo là “ through ”, tiếp theo là middle label. |
| **DR-178 Ancestor Label** | Trường “ancestor label” của mỗi ancestry path được lấy từ bản ghi liên kết qua trường “upper”. |
| **DR-179 Middle Label** | Trường “middle label” của mỗi ancestry path là trường “descendant label” của bản ghi liên kết qua trường “upper”. |
| **DR-180 Descendant Label** | Trường “descendant label” của mỗi ancestry path được lấy từ bản ghi liên kết qua trường “lower”. |
| **DR-181 Transitive is on** | Trường “transitive is on” của mỗi ancestry path có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “on”. |
| **DR-182 Upper Holds Directly** | Trường “upper holds directly” của mỗi ancestry path có giá trị đúng khi bản ghi liên kết qua trường “upper” thỏa điều kiện “holds directly”. |
| **DR-183 Lower Holds Directly** | Trường “lower holds directly” của mỗi ancestry path có giá trị đúng khi bản ghi liên kết qua trường “lower” thỏa điều kiện “holds directly”. |
| **DR-184 Upper Holds After Round1** | Trường “upper holds after round1” của mỗi ancestry path có giá trị đúng khi bản ghi liên kết qua trường “upper” thỏa điều kiện “holds after round1”. |
| **DR-185 Lower Holds After Round1** | Trường “lower holds after round1” của mỗi ancestry path có giá trị đúng khi bản ghi liên kết qua trường “lower” thỏa điều kiện “holds after round1”. |
| **DR-186 Upper Holds After Round2** | Trường “upper holds after round2” của mỗi ancestry path có giá trị đúng khi bản ghi liên kết qua trường “upper” thỏa điều kiện “holds after round2”. |
| **DR-187 Lower Holds After Round2** | Trường “lower holds after round2” của mỗi ancestry path có giá trị đúng khi bản ghi liên kết qua trường “lower” thỏa điều kiện “holds after round2”. |
| **DR-188 Upper Holds** | Trường “upper holds” của mỗi ancestry path có giá trị đúng khi bản ghi liên kết qua trường “upper” thỏa điều kiện “holds”. |
| **DR-189 Lower Holds** | Trường “lower holds” của mỗi ancestry path có giá trị đúng khi bản ghi liên kết qua trường “lower” thỏa điều kiện “holds”. |
| **DR-190 Whole Holds** | Trường “whole holds” của mỗi ancestry path có giá trị đúng khi bản ghi liên kết qua trường “whole” thỏa điều kiện “holds”. |
| **DR-191 Fires in Round1 Unit** | Trường “fires in round1 unit” của mỗi ancestry path được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: cờ “transitive is on” được bật, cờ “upper holds directly” được bật và cờ “lower holds directly” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-192 Fires in Round2 Unit** | Trường “fires in round2 unit” của mỗi ancestry path được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: cờ “transitive is on” được bật, cờ “upper holds after round1” được bật và cờ “lower holds after round1” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-193 Fires in Round3 Unit** | Trường “fires in round3 unit” của mỗi ancestry path được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: cờ “transitive is on” được bật, cờ “upper holds after round2” được bật và cờ “lower holds after round2” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-194 Pending Unit** | Trường “pending unit” của mỗi ancestry path được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: cờ “transitive is on” được bật, cờ “upper holds” được bật, cờ “lower holds” được bật và cờ “whole holds” không được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-195 Name** | Trường “name” của mỗi grade level record được tính bằng individual label, tiếp theo là “ has grade level ”, tiếp theo là grade level. |
| **DR-196 Individual Label** | Trường “individual label” của mỗi grade level record được lấy từ bản ghi liên kết qua trường “individual”. |
| **DR-197 Individual Latest Seq** | Trường “individual latest seq” của mỗi grade level record là trường “latest grade level seq” của bản ghi liên kết qua trường “individual”. |
| **DR-198 Is Current** | Mỗi grade level record được coi là “current” nếu tất cả các điều kiện sau đều đúng: cờ “on” được bật và stated seq là individual latest seq. |
| **DR-199 Name** | Trường “name” của mỗi role record được tính bằng individual label, tiếp theo là “ has role ”, tiếp theo là role. |
| **DR-200 Individual Label** | Trường “individual label” của mỗi role record được lấy từ bản ghi liên kết qua trường “individual”. |
| **DR-201 Individual Latest Seq** | Trường “individual latest seq” của mỗi role record là trường “latest role seq” của bản ghi liên kết qua trường “individual”. |
| **DR-202 Is Current** | Mỗi role record được coi là “current” nếu tất cả các điều kiện sau đều đúng: cờ “on” được bật và stated seq là individual latest seq. |
| **DR-203 Name** | Trường “name” của mỗi other fact được tính bằng subject, tiếp theo là dấu cách, tiếp theo là property, tiếp theo là dấu cách, tiếp theo là object text. |
| **DR-204 Symmetric is on** | Trường “symmetric is on” của mỗi other fact có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “on”. |
| **DR-205 Property is Symmetric** | Trường “property is symmetric” của mỗi other fact có giá trị đúng khi bản ghi liên kết qua trường “property” là “symmetric”. |
| **DR-206 Property is Individual** | Trường “property is individual” của mỗi other fact có giá trị đúng khi bản ghi liên kết qua trường “property” là “individual”. |
| **DR-207 Pair Key** | Trường “pair key” của mỗi other fact được tính bằng property, tiếp theo là “|”, tiếp theo là subject, tiếp theo là “|”, tiếp theo là object text. |
| **DR-208 Reverse Key** | Trường “reverse key” của mỗi other fact được tính bằng property, tiếp theo là “|”, tiếp theo là object text, tiếp theo là “|”, tiếp theo là subject. |
| **DR-209 Reverse Stated Count** | Trường “reverse stated count” của mỗi other fact là số lượng other facts liên quan đến other fact đó. |
| **DR-210 Reverse is Stated** | Mỗi other fact được đánh dấu là “reverse is stated” nếu reverse stated count lớn hơn 0. |
| **DR-211 Mirror is Concluded** | Mỗi other fact được đánh dấu là “mirror is concluded” nếu tất cả các điều kiện sau đều đúng: cờ “symmetric is on” được bật, cờ “property is symmetric” được bật, cờ “property is individual” được bật và cờ “reverse is stated” không được bật. |
| **DR-212 Name** | Trường “name” của mỗi other property có cùng giá trị với trường “label” của chính other property đó. |
| **DR-213 Value is Individual** | Mỗi other property được đánh dấu là “value is individual” nếu property kind là “object”. |
| **DR-214 Count of Stated Facts** | Trường “count of stated facts” của mỗi other property là số lượng other facts liên quan đến other property đó. |
| **DR-215 Name** | Trường “name” của mỗi property definition có cùng giá trị với trường “label” của chính property definition đó. |
| **DR-216 Grandparent Defined Unit** | Trường “grandparent defined unit” của mỗi property definition được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: cờ “defined” được bật và property definition ID là “isGrandparentOf”;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-217 Ancestor Defined Unit** | Trường “ancestor defined unit” của mỗi property definition được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu tất cả các điều kiện sau đều đúng: cờ “defined” được bật và property definition ID là “isAncestorOf”;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-218 Name** | Trường “name” của mỗi pick group có cùng giá trị với trường “label” của chính pick group đó. |
| **DR-219 Name** | Trường “name” của mỗi pick link có cùng giá trị với trường “pick link ID” của chính pick link đó. |
| **DR-220 Name** | Trường “name” của mỗi street feature có cùng giá trị với trường “label” của chính street feature đó. |
| **DR-221 Name** | Trường “name” của mỗi street feature group có cùng giá trị với trường “label” của chính street feature group đó. |
| **DR-222 Name** | Trường “name” của mỗi fact pattern có cùng giá trị với trường “fact pattern ID” của chính fact pattern đó. |
| **DR-223 Name** | Trường “name” của mỗi page text có cùng giá trị với trường “page text ID” của chính page text đó. |

## 5 Truy vết đến lược đồ

_Cột biểu thức là định nghĩa của quy tắc theo ký pháp Tài liệu —
cùng một logic mà bộ quy tắc lưu trữ, được viết cho người đọc nghiệp vụ._

| Phần tử lược đồ | Loại | Biểu thức |
|----------------|------|------------|
| **Reasoning.Name** | công thức | `Label` |
| **Reasoning.CountOfPeople** | tổng hợp | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfSchools** | tổng hợp | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedParentOf** | tổng hợp | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfStatedChildOf** | tổng hợp | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfStatedMarriages** | tổng hợp | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfStatedFriendships** | tổng hợp | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfStatedEnrollments** | tổng hợp | `Count(Enrollments via Reasoning)` |
| **Reasoning.CountOfStatedIndividualFacts** | tổng hợp | `Sum(Individuals.StatedFactCount via Reasoning)` |
| **Reasoning.CountOfCurrentGradeLevels** | tổng hợp | `Count(GradeLevelRecords via Reasoning)` |
| **Reasoning.CountOfCurrentRoles** | tổng hợp | `Count(RoleRecords via Reasoning)` |
| **Reasoning.CountOfOtherFacts** | tổng hợp | `Count(OtherFacts via Reasoning)` |
| **Reasoning.CountOfStatedAncestries** | tổng hợp | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | công thức | `CountOfStatedParentOf + CountOfStatedChildOf + CountOfStatedMarriages + CountOfStatedFriendships + CountOfStatedEnrollments + CountOfStatedAncestries + CountOfStatedIndividualFacts + CountOfCurrentGradeLevels + CountOfCurrentRoles + CountOfOtherFacts` |
| **Reasoning.CountOfChildOfConclusions** | tổng hợp | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfParentOfConclusions** | tổng hợp | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfMirroredMarriages** | tổng hợp | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfMirroredFriendships** | tổng hợp | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfMirroredOtherFacts** | tổng hợp | `Count(OtherFacts via Reasoning)` |
| **Reasoning.CountOfGrandparentConclusions** | tổng hợp | `Count(Grandparenthoods via Reasoning)` |
| **Reasoning.CountOfPersonConclusions** | tổng hợp | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStudentConclusions** | tổng hợp | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfSchoolConclusions** | tổng hợp | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfAncestorsFromParenthoods** | tổng hợp | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfAncestorsThroughOthers** | tổng hợp | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfConclusions** | công thức | `CountOfChildOfConclusions + CountOfParentOfConclusions + CountOfMirroredMarriages + CountOfMirroredFriendships + CountOfGrandparentConclusions + CountOfAncestorsFromParenthoods + CountOfAncestorsThroughOthers + CountOfPersonConclusions + CountOfStudentConclusions + CountOfSchoolConclusions + CountOfMirroredOtherFacts` |
| **Reasoning.CountOfContradictions** | tổng hợp | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfPersonSchools** | tổng hợp | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfAxiomViolations** | công thức | `CountOfSelfParenthoods + CountOfReversedParenthoods + CountOfSelfMarriages + CountOfSelfFriendships + CountOfPersonSchools` |
| **Reasoning.CountOfSelfFriendships** | tổng hợp | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfSelfMarriages** | tổng hợp | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfReversedParenthoods** | tổng hợp | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfSelfParenthoods** | tổng hợp | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfBigSchools** | tổng hợp | `Count(Individuals via Reasoning)` |
| **Reasoning.IsConsistent** | công thức | `And(CountOfContradictions = 0, CountOfAxiomViolations = 0)` |
| **Reasoning.CountOfPendingAncestries** | tổng hợp | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfDefinedGrandparent** | tổng hợp | `Sum(PropertyDefinitions.GrandparentDefinedUnit via Reasoning)` |
| **Reasoning.GrandparentIsDefined** | công thức | `CountOfDefinedGrandparent > 0` |
| **Reasoning.CountOfDefinedAncestor** | tổng hợp | `Sum(PropertyDefinitions.AncestorDefinedUnit via Reasoning)` |
| **Reasoning.AncestorIsDefined** | công thức | `CountOfDefinedAncestor > 0` |
| **Reasoning.IsComplete** | công thức | `CountOfPendingAncestries = 0` |
| **Reasoning.Summary** | công thức | `Concat(CountOfStatedFacts, " stated facts, ", CountOfConclusions, " conclusions, ", CountOfContradictions, " contradictions")` |
| **Portraits.Name** | công thức | `DisplayName` |
| **Individuals.Name** | công thức | `Label` |
| **Individuals.PortraitImage** | tra cứu | `Lookup(Portraits.Image via Portrait)` |
| **Individuals.PortraitName** | tra cứu | `Lookup(Portraits.DisplayName via Portrait)` |
| **Individuals.PortraitPage** | tra cứu | `Lookup(Portraits.Page via Portrait)` |
| **Individuals.SymmetricIsOn** | tra cứu | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Individuals.DomainRangeIsOn** | tra cứu | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.SubclassIsOn** | tra cứu | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.HasAge** | công thức | `Age <> ""` |
| **Individuals.StatedFactCount** | công thức | `If(IsAssertedPerson, 1, 0) + If(IsAssertedStudent, 1, 0) + If(IsAssertedSchool, 1, 0) + If(HasAge, 1, 0)` |
| **Individuals.CountOfGradeLevelRecords** | tổng hợp | `Count(GradeLevelRecords via Individual)` |
| **Individuals.LatestGradeLevelSeq** | tổng hợp | `Max(GradeLevelRecords.StatedSeq via Individual)` |
| **Individuals.LatestGradeLevelRecord** | công thức | `If(CountOfGradeLevelRecords > 0, Concat(IndividualId, "\|hasGradeLevel\|", LatestGradeLevelSeq), "")` |
| **Individuals.HasGradeLevel** | tra cứu | `Lookup(GradeLevelRecords.IsOn via LatestGradeLevelRecord)` |
| **Individuals.CurrentGradeLevelRecord** | công thức | `If(HasGradeLevel, LatestGradeLevelRecord, "")` |
| **Individuals.GradeLevel** | tra cứu | `Lookup(GradeLevelRecords.GradeLevel via CurrentGradeLevelRecord)` |
| **Individuals.CountOfRoleRecords** | tổng hợp | `Count(RoleRecords via Individual)` |
| **Individuals.LatestRoleSeq** | tổng hợp | `Max(RoleRecords.StatedSeq via Individual)` |
| **Individuals.LatestRoleRecord** | công thức | `If(CountOfRoleRecords > 0, Concat(IndividualId, "\|hasRole\|", LatestRoleSeq), "")` |
| **Individuals.HasRole** | tra cứu | `Lookup(RoleRecords.IsOn via LatestRoleRecord)` |
| **Individuals.CurrentRoleRecord** | công thức | `If(HasRole, LatestRoleRecord, "")` |
| **Individuals.Role** | tra cứu | `Lookup(RoleRecords.Role via CurrentRoleRecord)` |
| **Individuals.SchoolCount** | tổng hợp | `Count(Enrollments via Student)` |
| **Individuals.StudentCount** | tổng hợp | `Count(Enrollments via School)` |
| **Individuals.HasStudentEvidence** | công thức | `Or(SchoolCount > 0, HasGradeLevel, HasRole)` |
| **Individuals.IsStudentByDomain** | công thức | `And(DomainRangeIsOn, HasStudentEvidence)` |
| **Individuals.IsStudent** | công thức | `If(Or(IsAssertedStudent, IsStudentByDomain), True())` |
| **Individuals.IsStudentConcluded** | công thức | `If(And(IsStudentByDomain, Not(IsAssertedStudent)), True())` |
| **Individuals.IsPersonBySubclass** | công thức | `And(SubclassIsOn, IsStudent)` |
| **Individuals.IsPerson** | công thức | `If(Or(IsAssertedPerson, IsPersonBySubclass), True())` |
| **Individuals.IsPersonConcluded** | công thức | `If(And(IsPersonBySubclass, Not(IsAssertedPerson)), True())` |
| **Individuals.IsSchoolByRange** | công thức | `And(DomainRangeIsOn, StudentCount > 0)` |
| **Individuals.IsSchool** | công thức | `If(Or(IsAssertedSchool, IsSchoolByRange), True())` |
| **Individuals.IsSchoolConcluded** | công thức | `If(And(IsSchoolByRange, Not(IsAssertedSchool)), True())` |
| **Individuals.Classes** | công thức | `If(IsPerson, If(IsStudent, If(IsSchool, "Person, Student, School", "Person, Student"), If(IsSchool, "Person, School", "Person")), If(IsStudent, If(IsSchool, "Student, School", "Student"), If(IsSchool, "School", "")))` |
| **Individuals.ChildCount** | tổng hợp | `Count(Parenthoods via Parent)` |
| **Individuals.ParentCount** | tổng hợp | `Count(Parenthoods via Child)` |
| **Individuals.GrandchildCount** | tổng hợp | `Count(Grandparenthoods via Grandparent)` |
| **Individuals.GrandparentCount** | tổng hợp | `Count(Grandparenthoods via Grandchild)` |
| **Individuals.DescendantCount** | tổng hợp | `Count(Ancestries via Ancestor)` |
| **Individuals.AncestorCount** | tổng hợp | `Count(Ancestries via Descendant)` |
| **Individuals.StatedSpouseCount** | tổng hợp | `Count(Marriages via PartnerA)` |
| **Individuals.MirroredSpouseCount** | tổng hợp | `Count(Marriages via PartnerB)` |
| **Individuals.SpouseCount** | công thức | `StatedSpouseCount + MirroredSpouseCount` |
| **Individuals.StatedFriendCount** | tổng hợp | `Count(Friendships via FriendA)` |
| **Individuals.MirroredFriendCount** | tổng hợp | `Count(Friendships via FriendB)` |
| **Individuals.FriendCount** | công thức | `StatedFriendCount + MirroredFriendCount` |
| **Individuals.BigSchoolMinSize** | tra cứu | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.IsBigSchool** | công thức | `If(And(IsSchool, StudentCount >= BigSchoolMinSize), True())` |
| **Individuals.IsEmptyBuilding** | công thức | `If(And(IsSchool, StudentCount = 0), True())` |
| **Individuals.BigSchoolEnrollmentCount** | tổng hợp | `Count(Enrollments via Student)` |
| **Individuals.AttendsBigSchool** | công thức | `If(BigSchoolEnrollmentCount > 0, True())` |
| **Individuals.IsPersonAndSchool** | công thức | `If(And(Or(IsPerson, IsStudent), IsSchool), True())` |
| **Parenthoods.Name** | công thức | `Concat(ParentLabel, " is parent of ", ChildLabel)` |
| **Parenthoods.ParentLabel** | tra cứu | `Lookup(Individuals.Label via Parent)` |
| **Parenthoods.ChildLabel** | tra cứu | `Lookup(Individuals.Label via Child)` |
| **Parenthoods.InverseIsOn** | tra cứu | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **Parenthoods.SymmetricIsOn** | tra cứu | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Parenthoods.DisjointIsOn** | tra cứu | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **Parenthoods.ParentOfHolds** | công thức | `If(Or(IsStatedAsParentOf, And(InverseIsOn, IsStatedAsChildOf)), True())` |
| **Parenthoods.ChildOfHolds** | công thức | `If(Or(IsStatedAsChildOf, And(InverseIsOn, IsStatedAsParentOf)), True())` |
| **Parenthoods.ParentOfIsConcluded** | công thức | `If(And(ParentOfHolds, Not(IsStatedAsParentOf)), True())` |
| **Parenthoods.ChildOfIsConcluded** | công thức | `If(And(ChildOfHolds, Not(IsStatedAsChildOf)), True())` |
| **Parenthoods.ParentChildKey** | công thức | `Concat(Parent, "\|", Child)` |
| **Parenthoods.ChildParentKey** | công thức | `Concat(Child, "\|", Parent)` |
| **Parenthoods.SpouseAsStatedCount** | tổng hợp | `Count(Marriages via PairKey)` |
| **Parenthoods.SpouseAsMirroredCount** | tổng hợp | `Count(Marriages via PairKey)` |
| **Parenthoods.ParentIsSpouseOfChild** | công thức | `Or(SpouseAsStatedCount > 0, And(SymmetricIsOn, SpouseAsMirroredCount > 0))` |
| **Parenthoods.IsContradiction** | công thức | `If(And(DisjointIsOn, ParentOfHolds, ParentIsSpouseOfChild), True())` |
| **Parenthoods.IsSelfLink** | công thức | `If(And(ParentOfHolds, Parent = Child), True())` |
| **Parenthoods.ReverseRowCount** | tổng hợp | `Count(Parenthoods via ParentChildKey)` |
| **Parenthoods.IsReversed** | công thức | `If(And(ParentOfHolds, ReverseRowCount > 0, Parent <> Child), True())` |
| **Marriages.Name** | công thức | `Concat(PartnerALabel, " is spouse of ", PartnerBLabel)` |
| **Marriages.PartnerALabel** | tra cứu | `Lookup(Individuals.Label via PartnerA)` |
| **Marriages.PartnerBLabel** | tra cứu | `Lookup(Individuals.Label via PartnerB)` |
| **Marriages.SymmetricIsOn** | tra cứu | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Marriages.PairKey** | công thức | `Concat(PartnerA, "\|", PartnerB)` |
| **Marriages.ReverseKey** | công thức | `Concat(PartnerB, "\|", PartnerA)` |
| **Marriages.ReverseStatedCount** | tổng hợp | `Count(Marriages via PairKey)` |
| **Marriages.ReverseIsStated** | công thức | `ReverseStatedCount > 0` |
| **Marriages.MirrorIsConcluded** | công thức | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Marriages.IsSelfLink** | công thức | `If(PartnerA = PartnerB, True())` |
| **Friendships.Name** | công thức | `Concat(FriendALabel, " is friend of ", FriendBLabel)` |
| **Friendships.FriendALabel** | tra cứu | `Lookup(Individuals.Label via FriendA)` |
| **Friendships.FriendBLabel** | tra cứu | `Lookup(Individuals.Label via FriendB)` |
| **Friendships.SymmetricIsOn** | tra cứu | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Friendships.PairKey** | công thức | `Concat(FriendA, "\|", FriendB)` |
| **Friendships.ReverseKey** | công thức | `Concat(FriendB, "\|", FriendA)` |
| **Friendships.ReverseStatedCount** | tổng hợp | `Count(Friendships via PairKey)` |
| **Friendships.ReverseIsStated** | công thức | `ReverseStatedCount > 0` |
| **Friendships.MirrorIsConcluded** | công thức | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Friendships.IsSelfLink** | công thức | `If(FriendA = FriendB, True())` |
| **Enrollments.Name** | công thức | `Concat(StudentLabel, " attends ", SchoolLabel)` |
| **Enrollments.StudentLabel** | tra cứu | `Lookup(Individuals.Label via Student)` |
| **Enrollments.SchoolLabel** | tra cứu | `Lookup(Individuals.Label via School)` |
| **Enrollments.SchoolIsBig** | tra cứu | `Lookup(Individuals.IsBigSchool via School)` |
| **Grandparenthoods.Name** | công thức | `If(Links, Concat(GrandparentLabel, " is grandparent of ", GrandchildLabel), Concat("(", UpperLink, " does not lead to ", LowerLink, ")"))` |
| **Grandparenthoods.Grandparent** | tra cứu | `Lookup(Parenthoods.Parent via UpperLink)` |
| **Grandparenthoods.UpperChild** | tra cứu | `Lookup(Parenthoods.Child via UpperLink)` |
| **Grandparenthoods.LowerParent** | tra cứu | `Lookup(Parenthoods.Parent via LowerLink)` |
| **Grandparenthoods.Grandchild** | tra cứu | `Lookup(Parenthoods.Child via LowerLink)` |
| **Grandparenthoods.GrandparentLabel** | tra cứu | `Lookup(Parenthoods.ParentLabel via UpperLink)` |
| **Grandparenthoods.GrandchildLabel** | tra cứu | `Lookup(Parenthoods.ChildLabel via LowerLink)` |
| **Grandparenthoods.UpperHolds** | tra cứu | `Lookup(Parenthoods.ParentOfHolds via UpperLink)` |
| **Grandparenthoods.LowerHolds** | tra cứu | `Lookup(Parenthoods.ParentOfHolds via LowerLink)` |
| **Grandparenthoods.Links** | công thức | `And(UpperChild = LowerParent, Grandparent <> Grandchild)` |
| **Grandparenthoods.ChainIsOn** | tra cứu | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **Grandparenthoods.GrandparentIsDefined** | tra cứu | `Lookup(Reasoning.GrandparentIsDefined via Reasoning)` |
| **Grandparenthoods.Holds** | công thức | `If(And(Links, ChainIsOn, GrandparentIsDefined, UpperHolds, LowerHolds), True())` |
| **Grandparenthoods.HoldsUnit** | công thức | `If(Holds, 1, 0)` |
| **Grandparenthoods.PairKey** | công thức | `If(Links, Concat(Grandparent, "\|isGrandparentOf\|", Grandchild), "")` |
| **Grandparenthoods.FirstHoldingPath** | tổng hợp | `Min(Grandparenthoods.PathNumber via PairKey)` |
| **Grandparenthoods.IsConcluded** | công thức | `If(And(Holds, PathNumber = FirstHoldingPath), True())` |
| **Ancestries.Name** | công thức | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel)` |
| **Ancestries.AncestorLabel** | tra cứu | `Lookup(Individuals.Label via Ancestor)` |
| **Ancestries.DescendantLabel** | tra cứu | `Lookup(Individuals.Label via Descendant)` |
| **Ancestries.SubpropertyIsOn** | tra cứu | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **Ancestries.AncestorIsDefined** | tra cứu | `Lookup(Reasoning.AncestorIsDefined via Reasoning)` |
| **Ancestries.PairKey** | công thức | `Concat(Ancestor, "\|", Descendant)` |
| **Ancestries.HoldingParenthoodCount** | tổng hợp | `Count(Parenthoods via ParentChildKey)` |
| **Ancestries.FollowsFromParenthood** | công thức | `And(SubpropertyIsOn, AncestorIsDefined, HoldingParenthoodCount > 0)` |
| **Ancestries.HoldsDirectly** | công thức | `If(Or(IsStated, FollowsFromParenthood), True())` |
| **Ancestries.CountOfPathsInRound1** | tổng hợp | `Sum(AncestryPaths.FiresInRound1Unit via Whole)` |
| **Ancestries.HoldsAfterRound1** | công thức | `If(Or(HoldsDirectly, CountOfPathsInRound1 > 0), True())` |
| **Ancestries.CountOfPathsInRound2** | tổng hợp | `Sum(AncestryPaths.FiresInRound2Unit via Whole)` |
| **Ancestries.HoldsAfterRound2** | công thức | `If(Or(HoldsAfterRound1, CountOfPathsInRound2 > 0), True())` |
| **Ancestries.CountOfPathsInRound3** | tổng hợp | `Sum(AncestryPaths.FiresInRound3Unit via Whole)` |
| **Ancestries.HoldsAfterRound3** | công thức | `If(Or(HoldsAfterRound2, CountOfPathsInRound3 > 0), True())` |
| **Ancestries.Holds** | công thức | `If(HoldsAfterRound3, True())` |
| **Ancestries.IsConcluded** | công thức | `If(And(Holds, Not(IsStated)), True())` |
| **Ancestries.IsConcludedFromParenthood** | công thức | `If(And(IsConcluded, FollowsFromParenthood), True())` |
| **Ancestries.IsConcludedThroughOthers** | công thức | `If(And(IsConcluded, Not(FollowsFromParenthood)), True())` |
| **Ancestries.CountOfPendingPaths** | tổng hợp | `Sum(AncestryPaths.PendingUnit via Whole)` |
| **Ancestries.IsPending** | công thức | `CountOfPendingPaths > 0` |
| **AncestryPaths.Name** | công thức | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel, " through ", MiddleLabel)` |
| **AncestryPaths.AncestorLabel** | tra cứu | `Lookup(Ancestries.AncestorLabel via Upper)` |
| **AncestryPaths.MiddleLabel** | tra cứu | `Lookup(Ancestries.DescendantLabel via Upper)` |
| **AncestryPaths.DescendantLabel** | tra cứu | `Lookup(Ancestries.DescendantLabel via Lower)` |
| **AncestryPaths.TransitiveIsOn** | tra cứu | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **AncestryPaths.UpperHoldsDirectly** | tra cứu | `Lookup(Ancestries.HoldsDirectly via Upper)` |
| **AncestryPaths.LowerHoldsDirectly** | tra cứu | `Lookup(Ancestries.HoldsDirectly via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound1** | tra cứu | `Lookup(Ancestries.HoldsAfterRound1 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound1** | tra cứu | `Lookup(Ancestries.HoldsAfterRound1 via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound2** | tra cứu | `Lookup(Ancestries.HoldsAfterRound2 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound2** | tra cứu | `Lookup(Ancestries.HoldsAfterRound2 via Lower)` |
| **AncestryPaths.UpperHolds** | tra cứu | `Lookup(Ancestries.Holds via Upper)` |
| **AncestryPaths.LowerHolds** | tra cứu | `Lookup(Ancestries.Holds via Lower)` |
| **AncestryPaths.WholeHolds** | tra cứu | `Lookup(Ancestries.Holds via Whole)` |
| **AncestryPaths.FiresInRound1Unit** | công thức | `If(And(TransitiveIsOn, UpperHoldsDirectly, LowerHoldsDirectly), 1, 0)` |
| **AncestryPaths.FiresInRound2Unit** | công thức | `If(And(TransitiveIsOn, UpperHoldsAfterRound1, LowerHoldsAfterRound1), 1, 0)` |
| **AncestryPaths.FiresInRound3Unit** | công thức | `If(And(TransitiveIsOn, UpperHoldsAfterRound2, LowerHoldsAfterRound2), 1, 0)` |
| **AncestryPaths.PendingUnit** | công thức | `If(And(TransitiveIsOn, UpperHolds, LowerHolds, Not(WholeHolds)), 1, 0)` |
| **GradeLevelRecords.Name** | công thức | `Concat(IndividualLabel, " has grade level ", GradeLevel)` |
| **GradeLevelRecords.IndividualLabel** | tra cứu | `Lookup(Individuals.Label via Individual)` |
| **GradeLevelRecords.IndividualLatestSeq** | tra cứu | `Lookup(Individuals.LatestGradeLevelSeq via Individual)` |
| **GradeLevelRecords.IsCurrent** | công thức | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **RoleRecords.Name** | công thức | `Concat(IndividualLabel, " has role ", Role)` |
| **RoleRecords.IndividualLabel** | tra cứu | `Lookup(Individuals.Label via Individual)` |
| **RoleRecords.IndividualLatestSeq** | tra cứu | `Lookup(Individuals.LatestRoleSeq via Individual)` |
| **RoleRecords.IsCurrent** | công thức | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **OtherFacts.Name** | công thức | `Concat(Subject, " ", Property, " ", ObjectText)` |
| **OtherFacts.SymmetricIsOn** | tra cứu | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **OtherFacts.PropertyIsSymmetric** | tra cứu | `Lookup(OtherProperties.IsSymmetric via Property)` |
| **OtherFacts.PropertyIsIndividual** | tra cứu | `Lookup(OtherProperties.ValueIsIndividual via Property)` |
| **OtherFacts.PairKey** | công thức | `Concat(Property, "\|", Subject, "\|", ObjectText)` |
| **OtherFacts.ReverseKey** | công thức | `Concat(Property, "\|", ObjectText, "\|", Subject)` |
| **OtherFacts.ReverseStatedCount** | tổng hợp | `Count(OtherFacts via PairKey)` |
| **OtherFacts.ReverseIsStated** | công thức | `ReverseStatedCount > 0` |
| **OtherFacts.MirrorIsConcluded** | công thức | `If(And(SymmetricIsOn, PropertyIsSymmetric, PropertyIsIndividual, Not(ReverseIsStated)), True())` |
| **OtherProperties.Name** | công thức | `Label` |
| **OtherProperties.ValueIsIndividual** | công thức | `If(PropertyKind = "object", True())` |
| **OtherProperties.CountOfStatedFacts** | tổng hợp | `Count(OtherFacts via Property)` |
| **PropertyDefinitions.Name** | công thức | `Label` |
| **PropertyDefinitions.GrandparentDefinedUnit** | công thức | `If(And(IsDefined, PropertyDefinitionId = "isGrandparentOf"), 1, 0)` |
| **PropertyDefinitions.AncestorDefinedUnit** | công thức | `If(And(IsDefined, PropertyDefinitionId = "isAncestorOf"), 1, 0)` |
| **PickGroups.Name** | công thức | `Label` |
| **PickLinks.Name** | công thức | `PickLinkId` |
| **StreetFeatures.Name** | công thức | `Label` |
| **StreetFeatureGroups.Name** | công thức | `Label` |
| **FactPatterns.Name** | công thức | `FactPatternId` |
| **PageTexts.Name** | công thức | `PageTextId` |

---

> **RuleSpeak®** — ký pháp quy tắc nghiệp vụ khai báo do **Ronald G. Ross** sáng tạo, theo quy ước **SBVR** — sắp ra mắt. Trong lúc đó, trang này hiển thị tài liệu thông thường. [www.RonRoss.info](https://www.RonRoss.info)
