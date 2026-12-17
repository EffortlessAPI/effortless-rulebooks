# 📘 South Park ontology, in SDLAF — التوثيق

_Jessica Talisman's South Park ontology as an ordinary rulebook: Schema, Data, Lookups, Aggregations and side-effect-free Functions. Every fact her page can state is a row or a column of the table it is about (a person, a parenthood, a marriage, a friendship, an enrollment, a grade level), every one of her five rules is a field, and FactPatterns says where each kind of fact lives, so the same facts go to her ontology and come back. This rebuild added two rules to her five, here as in the ontology: Subproperty (a parent is an ancestor) and Transitive (an ancestor of an ancestor is an ancestor), in Ancestries and AncestryPaths._

> قواعد عمل تصريحية مستخرجة من دفتر القواعد. كل عبارة واردة أدناه تعبّر عن حقيقة
> في مجال العمل؛ فهي ليست إجراءً ولا أمرًا. صيغ دفتر القواعد هي المصدر الوحيد للحقيقة،
> وهذه الوثيقة قراءتها بلغة مبسّطة.

## 1 مفردات العمل

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Reasoning** | The one world the rules reason over, and the switch of each rule: her five, and the two this rebuild added (Subproperty and Transitive). Every table links here, so each rule's switch is one lookup away from the field it gates, and every count of the world rolls up to this row. | — |
| Name | يطابق حقل «label» في السجل نفسه. | _The world's name._ |
| Label | سمة معرّفة. | _The name the page shows._ |
| Big School Min Size | سمة معرّفة. | _A setting of the town: a school with at least this many students is a big school._ |
| Big School is on | صحيح إذا تحقق أنّ نص فارغ. | _A switch of the pages, never of the town: whether the pages show the class Big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Big School Student is on | صحيح إذا تحقق أنّ نص فارغ. | _A switch of the pages, never of the town: whether the pages show the class At a big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Empty Building is on | صحيح إذا تحقق أنّ نص فارغ. | _A switch of the pages, never of the town: whether the pages show the class Empty building (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Street Friends Play is on | صحيح إذا تحقق أنّ نص فارغ. | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Juggler is on | صحيح إذا تحقق أنّ نص فارغ. | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Sibling Fights is on | صحيح إذا تحقق أنّ نص فارغ. | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Favorite Color is on | صحيح إذا تحقق أنّ نص فارغ. | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Address is on | صحيح إذا تحقق أنّ نص فارغ. | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Student Cap is on | صحيح إذا تحقق أنّ نص فارغ. | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Go to School is on | صحيح إذا تحقق أنّ نص فارغ. | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Big School is on | صحيح إذا تحقق أنّ نص فارغ. | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street School Bus is on | صحيح إذا تحقق أنّ نص فارغ. | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Empty School is on | صحيح إذا تحقق أنّ نص فارغ. | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Speed | سمة معرّفة. | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Street Note is Closed | صحيح إذا تحقق أنّ نص فارغ. | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Inverse is on | صحيح إذا تحقق أنّ نص فارغ. | _Her Inverse rule: a parenthood stated from one end is also true from the other._ |
| Symmetric is on | صحيح إذا تحقق أنّ نص فارغ. | _Her Symmetric rule: a marriage or a friendship is true for both people._ |
| Chain is on | صحيح إذا تحقق أنّ نص فارغ. | _Her Property chain rule: a parent of a parent is a grandparent._ |
| Domain Range is on | صحيح إذا تحقق أنّ نص فارغ. | _Her Domain and range rule, as this rebuild tells it: who attends, or has a grade level or a role, is a Student (her explainer concludes Person there); the place attended is a School._ |
| Disjoint is on | صحيح إذا تحقق أنّ نص فارغ. | _Her Disjoint rule: nobody is both the parent and the spouse of the same person._ |
| Subproperty is on | صحيح إذا تحقق أنّ نص فارغ. | _The Subproperty rule, which this rebuild added: a parent is also an ancestor (isParentOf is a subproperty of isAncestorOf)._ |
| Transitive is on | صحيح إذا تحقق أنّ نص فارغ. | _The Transitive rule, which this rebuild added: an ancestor of an ancestor is an ancestor (isAncestorOf is transitive)._ |
| Subclass is on | صحيح إذا تحقق أنّ نص فارغ. | _The Subclass rule, which this rebuild added: a member of a class is a member of the class it is a kind of (a Student is a Person)._ |
| Count of People | عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «person». | _Individuals known to be a Person, asserted or concluded._ |
| Count of Schools | عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «school». | _Individuals known to be a School, asserted or concluded._ |
| Count of Stated Parent of | عدد سجلات «parenthoods» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «stated as parent of». | _Stated isParentOf facts._ |
| Count of Stated Child of | عدد سجلات «parenthoods» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «stated as child of». | _Stated isChildOf facts._ |
| Count of Stated Marriages | عدد سجلات «marriages» المرتبطة بسجل «reasoning». | _Stated isSpouseOf facts._ |
| Count of Stated Friendships | عدد سجلات «friendships» المرتبطة بسجل «reasoning». | _Stated isFriendOf facts._ |
| Count of Stated Enrollments | عدد سجلات «enrollments» المرتبطة بسجل «reasoning». | _Stated attends facts._ |
| Count of Stated Individual Facts | مجموع قيم حقل «stated fact count» عبر سجلات «individuals» المرتبطة بسجل «reasoning». | _Facts stated on an individual's own row: its asserted classes and its age._ |
| Count of Current Grade Levels | عدد سجلات «grade level records» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «current». | _Grade levels in effect (one per individual)._ |
| Count of Current Roles | عدد سجلات «role records» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «current». | _Roles in effect (one per individual)._ |
| Count of Other Facts | عدد سجلات «other facts» المرتبطة بسجل «reasoning». | _Stated facts this model has no table or column for._ |
| Count of Stated Ancestries | عدد سجلات «ancestries» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «stated». | _Ancestor facts somebody stated outright._ |
| Count of Stated Facts | يُحسب على النحو الآتي: حقل «count of stated parent of» زائد حقل «count of stated child of» زائد حقل «count of stated marriages» زائد حقل «count of stated friendships» زائد حقل «count of stated enrollments» زائد حقل «count of stated ancestries» زائد حقل «count of stated individual facts» زائد حقل «count of current grade levels» زائد حقل «count of current roles» زائد حقل «count of other facts». | _Every stated fact in effect: what her page counts as stated._ |
| Count of Child of Conclusions | عدد سجلات «parenthoods» المرتبطة بسجل «reasoning» التي تحمل علامة «child of is concluded». | _isChildOf facts the Inverse rule concludes._ |
| Count of Parent of Conclusions | عدد سجلات «parenthoods» المرتبطة بسجل «reasoning» التي تحمل علامة «parent of is concluded». | _isParentOf facts the Inverse rule concludes._ |
| Count of Mirrored Marriages | عدد سجلات «marriages» المرتبطة بسجل «reasoning» التي تحمل علامة «mirror is concluded». | _isSpouseOf facts the Symmetric rule concludes._ |
| Count of Mirrored Friendships | عدد سجلات «friendships» المرتبطة بسجل «reasoning» التي تحمل علامة «mirror is concluded». | _isFriendOf facts the Symmetric rule concludes._ |
| Count of Mirrored Other Facts | عدد سجلات «other facts» المرتبطة بسجل «reasoning» التي تحمل علامة «mirror is concluded». | _Facts about her other properties that the Symmetric rule concludes._ |
| Count of Grandparent Conclusions | عدد سجلات «grandparenthoods» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «concluded». | _isGrandparentOf facts the Property chain rule concludes, each pair once._ |
| Count of Person Conclusions | عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «person concluded». | _Individuals concluded (not asserted) to be a Person: by the Subclass rule, from being a Student._ |
| Count of Student Conclusions | عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «student concluded». | _Individuals concluded (not asserted) to be a Student: by the Domain and range rule._ |
| Count of School Conclusions | عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «school concluded». | _Individuals concluded (not asserted) to be a School._ |
| Count of Ancestors From Parenthoods | عدد سجلات «ancestries» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «concluded from parenthood». | _Ancestors the Subproperty rule concludes: a parent, whom nobody stated to be an ancestor._ |
| Count of Ancestors Through Others | عدد سجلات «ancestries» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «concluded through others». | _Ancestors the Transitive rule concludes: an ancestor of an ancestor._ |
| Count of Conclusions | يُحسب على النحو الآتي: حقل «count of child of conclusions» زائد حقل «count of parent of conclusions» زائد حقل «count of mirrored marriages» زائد حقل «count of mirrored friendships» زائد حقل «count of grandparent conclusions» زائد حقل «count of ancestors from parenthoods» زائد حقل «count of ancestors through others» زائد حقل «count of person conclusions» زائد حقل «count of student conclusions» زائد حقل «count of school conclusions» زائد حقل «count of mirrored other facts». | _Every fact the rules conclude that nobody stated._ |
| Count of Contradictions | عدد سجلات «parenthoods» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «contradiction». | _Parenthoods the Disjoint rule objects to._ |
| Count of Person Schools | عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «person and school». | _Individuals that are both a person and a school._ |
| Count of Axiom Violations | يُحسب على النحو الآتي: حقل «count of self parenthoods» زائد حقل «count of reversed parenthoods» زائد حقل «count of self marriages» زائد حقل «count of self friendships» زائد حقل «count of person schools». | _What the ontology's own axioms forbid and the rows state anyway: self links, parenthoods both ways, a person that is a school. Her explainer refuses a self link without a word; here it is counted._ |
| Count of Self Friendships | عدد سجلات «friendships» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «self link». | _Friendships of someone with themselves._ |
| Count of Self Marriages | عدد سجلات «marriages» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «self link». | _Marriages of someone with themselves._ |
| Count of Reversed Parenthoods | عدد سجلات «parenthoods» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «reversed». | _Parenthoods that run both ways between two people._ |
| Count of Self Parenthoods | عدد سجلات «parenthoods» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «self link». | _Parenthoods of someone with themselves._ |
| Count of Big Schools | عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «big school». | _How many big schools the town has._ |
| Is Consistent | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «count of contradictions» يساوي 0 وحقل «count of axiom violations» يساوي 0. | _No contradiction of her disjoint rule, and nothing the ontology's axioms forbid._ |
| Count of Pending Ancestries | عدد سجلات «ancestries» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «pending». | _Ancestors the Transitive rule concludes and three rounds did not reach (a line of more than 8 links)._ |
| Count of Defined Grandparent | مجموع قيم حقل «grandparent defined unit» عبر سجلات «property definitions» المرتبطة بسجل «reasoning». | _1 when isGrandparentOf is in the town's ontology._ |
| Grandparent is Defined | صحيح إذا تحقق أنّ حقل «count of defined grandparent» أكبر من 0. | _isGrandparentOf is in the town's ontology: switched off, the Property chain concludes no grandparent._ |
| Count of Defined Ancestor | مجموع قيم حقل «ancestor defined unit» عبر سجلات «property definitions» المرتبطة بسجل «reasoning». | _1 when isAncestorOf is in the town's ontology._ |
| Ancestor is Defined | صحيح إذا تحقق أنّ حقل «count of defined ancestor» أكبر من 0. | _isAncestorOf is in the town's ontology: switched off, the Subproperty rule concludes no ancestor (and so Transitive none either)._ |
| Is Complete | صحيح إذا تحقق أنّ حقل «count of pending ancestries» يساوي 0. | _True when nothing is left to conclude: no two ancestries that hold meet without the ancestry they make up holding too._ |
| Summary | يُحسب على النحو الآتي: حقل «count of stated facts»، ثم « stated facts, »، ثم حقل «count of conclusions»، ثم « conclusions, »، ثم حقل «count of contradictions»، ثم « contradictions». | _The whole world in one line._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Label | Big School Min Size | Big School is on | Big School Student is on | Empty Building is on | Street Friends Play is on | Street Juggler is on | Street Sibling Fights is on | Street Favorite Color is on | Street Address is on | Street Student Cap is on | Street Go to School is on | Street Big School is on | Street School Bus is on | Street Empty School is on | Street Speed | Street Note is Closed | Inverse is on | Symmetric is on | Chain is on | Domain Range is on | Disjoint is on | Subproperty is on | Transitive is on | Subclass is on | Count of People ƒ | Count of Schools ƒ | Count of Stated Parent of ƒ | Count of Stated Child of ƒ | Count of Stated Marriages ƒ | Count of Stated Friendships ƒ | Count of Stated Enrollments ƒ | Count of Stated Individual Facts ƒ | Count of Current Grade Levels ƒ | Count of Current Roles ƒ | Count of Other Facts ƒ | Count of Stated Ancestries ƒ | Count of Stated Facts ƒ | Count of Child of Conclusions ƒ | Count of Parent of Conclusions ƒ | Count of Mirrored Marriages ƒ | Count of Mirrored Friendships ƒ | Count of Mirrored Other Facts ƒ | Count of Grandparent Conclusions ƒ | Count of Person Conclusions ƒ | Count of Student Conclusions ƒ | Count of School Conclusions ƒ | Count of Ancestors From Parenthoods ƒ | Count of Ancestors Through Others ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Person Schools ƒ | Count of Axiom Violations ƒ | Count of Self Friendships ƒ | Count of Self Marriages ƒ | Count of Reversed Parenthoods ƒ | Count of Self Parenthoods ƒ | Count of Big Schools ƒ | Is Consistent ƒ | Count of Pending Ancestries ƒ | Count of Defined Grandparent ƒ | Grandparent is Defined ƒ | Count of Defined Ancestor ƒ | Ancestor is Defined ƒ | Is Complete ƒ | Summary ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| South Park | South Park | 2 | true | true | true | true | true | true | true | true | true | true | true | true | true | 2 | true | true | true | false | true | false | false | false | false | 1 | 1 | 2 | 0 | 1 | 1 | 2 | 1 | 1 | 1 | 1 | 0 | 10 | 2 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | 1 | 0 | 0 | 7 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | true | 0 | 0 | false | 0 | false | true | 10 stated facts, 7 conclusions, 0 contradictions |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Portrait** | The picture of each individual, linked from its Fandom page (never downloaded). | — |
| Name | يطابق حقل «display name» في السجل نفسه. | _Order 1. The portrait's name._ |
| Display Name | سمة معرّفة. | _The name on the portrait's Fandom page._ |
| Page | سمة معرّفة. | _The Fandom page credited for the portrait._ |
| Image | سمة معرّفة. | _The original Fandom image._ |
| Sort Order | سمة معرّفة. | _Position in the credits._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Display Name | Page | Image | Sort Order |
|---|---|---|---|---|
| Marvin Marsh | Marvin Marsh | https://southpark.fandom.com/wiki/Marvin_Marsh | https://static.wikia.nocookie.net/southpark/images/d/db/Marsh-family-grandpa-marsh-w-purple-blanket.png/revision/latest | 1 |
| Randy Marsh | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | 2 |
| Sharon Marsh | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | 3 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Individual** | Every individual of the world (owl:Thing). What is said about one individual alone is a column of its row: its age, and whether it is asserted to be a Person or a School. Whether it IS a Person or a School is a formula, because the Domain and range rule can conclude it. Everything it is linked to (parents, children, grandchildren, descendants, spouses, friends, schools, students) rolls up here. | — |
| Name | يطابق حقل «label» في السجل نفسه. | _The individual's name._ |
| Label | سمة معرّفة. | _The name the page shows._ |
| Sort Order | سمة معرّفة. | _Position in the cast._ |
| Reasoning | سمة معرّفة. | _The world this row belongs to._ |
| Portrait | سمة معرّفة. | _The individual's picture._ |
| Portrait Image | مأخوذ من السجل المرتبط عبر حقل «portrait». | _The picture's address._ |
| Portrait Name | حقل «display name» من السجل المرتبط عبر حقل «portrait». | _Whose picture it is._ |
| Portrait Page | مأخوذ من السجل المرتبط عبر حقل «portrait». | _The page the picture is linked from._ |
| Symmetric is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _The Symmetric rule's switch._ |
| Domain Range is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _The Domain and range rule's switch._ |
| Subclass is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _The Subclass rule's switch._ |
| Is Asserted Person | صحيح إذا تحقق أنّ نص فارغ. | _Stated: this individual is a Person (her isA Person)._ |
| Is Asserted School | صحيح إذا تحقق أنّ نص فارغ. | _Stated: this individual is a School (her isA School)._ |
| Is Asserted Student | صحيح إذا تحقق أنّ نص فارغ. | _Stated: this individual is a Student (her isA Student, a class this rebuild added: a kind of Person)._ |
| Age | سمة معرّفة. | _Stated age (her hasAge)._ |
| Has Age | صحيح إذا تحقق أنّ حقل «age» له قيمة. | _An age is stated._ |
| Stated Fact Count | يُحسب على النحو الآتي: عدد ما يتحقق من الشروط الآتية: علامة «asserted person» مفعّلة، وعلامة «asserted student» مفعّلة، وعلامة «asserted school» مفعّلة، وعلامة «age» مفعّلة. | _Facts stated on this row itself._ |
| Count of Grade Level Records | عدد سجلات «grade level records» المرتبطة بسجل «individual». | _How many hasGradeLevel records this individual has, switched on or off._ |
| Latest Grade Level Seq | أكبر قيم حقل «stated seq» عبر سجلات «grade level records» المرتبطة بسجل «individual». | _When the latest hasGradeLevel record was stated._ |
| Latest Grade Level Record | يتحدد وفق الأولوية: «individual ID»، ثم «|hasGradeLevel|»، ثم حقل «latest grade level seq» إذا تحقق أنّ حقل «count of grade level records» أكبر من 0؛ وفي سائر الحالات نص فارغ. | _Key of the latest hasGradeLevel record._ |
| Has Grade Level | صحيح عندما يكون السجل المرتبط عبر حقل «latest grade level record» مصنّفًا على أنه «on». | _A hasGradeLevel value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Grade Level Record | يتحدد وفق الأولوية: حقل «latest grade level record» إذا تحقق أنّ علامة «grade level» مفعّلة؛ وفي سائر الحالات نص فارغ. | _Key of the hasGradeLevel record in effect, when there is one._ |
| Grade Level | مأخوذ من السجل المرتبط عبر حقل «current grade level record». | _The hasGradeLevel value in effect._ |
| Count of Role Records | عدد سجلات «role records» المرتبطة بسجل «individual». | _How many hasRole records this individual has, switched on or off._ |
| Latest Role Seq | أكبر قيم حقل «stated seq» عبر سجلات «role records» المرتبطة بسجل «individual». | _When the latest hasRole record was stated._ |
| Latest Role Record | يتحدد وفق الأولوية: «individual ID»، ثم «|hasRole|»، ثم حقل «latest role seq» إذا تحقق أنّ حقل «count of role records» أكبر من 0؛ وفي سائر الحالات نص فارغ. | _Key of the latest hasRole record._ |
| Has Role | صحيح عندما يكون السجل المرتبط عبر حقل «latest role record» مصنّفًا على أنه «on». | _A hasRole value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Role Record | يتحدد وفق الأولوية: حقل «latest role record» إذا تحقق أنّ علامة «role» مفعّلة؛ وفي سائر الحالات نص فارغ. | _Key of the hasRole record in effect, when there is one._ |
| Role | مأخوذ من السجل المرتبط عبر حقل «current role record». | _The hasRole value in effect._ |
| School Count | عدد سجلات «enrollments» المرتبطة بسجل «individual». | _Places this individual attends._ |
| Student Count | عدد سجلات «enrollments» المرتبطة بسجل «individual». | _Individuals who attend this one._ |
| Has Student Evidence | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: حقل «school count» أكبر من 0، أو علامة «grade level» مفعّلة، أو علامة «role» مفعّلة. | _Something is stated that only a Student has: it attends a place, or has a grade level or a role (the domain of attends, hasGradeLevel and hasRole)._ |
| Is Student by Domain | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «domain range is on» مفعّلة وعلامة «student evidence» مفعّلة. | _The Domain and range rule makes this individual a Student._ |
| Is Student | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «asserted student» مفعّلة أو علامة «student by domain» مفعّلة. | _Known to be a Student: asserted, or concluded by the Domain and range rule. Not known otherwise (never false)._ |
| Is Student Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «student by domain» مفعّلة وعلامة «asserted student» غير مفعّلة. | _Concluded to be a Student, with nobody having stated it._ |
| Is Person by Subclass | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «subclass is on» مفعّلة وعلامة «student» مفعّلة. | _The Subclass rule makes this individual a Person: it is a Student, and a Student is a kind of Person._ |
| Is Person | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «asserted person» مفعّلة أو علامة «person by subclass» مفعّلة. | _Known to be a Person: asserted, or concluded from being a Student by the Subclass rule. Not known otherwise (never false)._ |
| Is Person Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «person by subclass» مفعّلة وعلامة «asserted person» غير مفعّلة. | _Concluded to be a Person (by the Subclass rule, from being a Student), with nobody having stated it._ |
| Is School by Range | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «domain range is on» مفعّلة وحقل «student count» أكبر من 0. | _The Domain and range rule makes this individual a School: somebody attends it._ |
| Is School | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «asserted school» مفعّلة أو علامة «school by range» مفعّلة. | _Known to be a School: asserted or concluded. Not known otherwise._ |
| Is School Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «school by range» مفعّلة وعلامة «asserted school» غير مفعّلة. | _Concluded to be a School, with nobody having stated it._ |
| Classes | يتحدد وفق الأولوية: «Person, Student, School» إذا تحقق أنّ علامة «school» مفعّلة، وفي سائر الحالات «Person, Student» إذا تحقق أنّ علامة «student» مفعّلة، وفي سائر الحالات «Person, School» إذا تحقق أنّ علامة «school» مفعّلة، وفي سائر الحالات «Person» إذا تحقق أنّ علامة «person» مفعّلة; «Student, School» إذا تحقق أنّ علامة «school» مفعّلة، وفي سائر الحالات «Student» إذا تحقق أنّ علامة «student» مفعّلة; «School» إذا تحقق أنّ علامة «school» مفعّلة؛ وفي سائر الحالات نص فارغ. | _What this individual is known to be._ |
| Child Count | عدد سجلات «parenthoods» المرتبطة بسجل «individual» التي تحمل علامة «parent of holds». | _The is parent of links this individual's card lists: parenthoods in which it is the parent, stated that way, or concluded by the Inverse rule from an is child of._ |
| Parent Count | عدد سجلات «parenthoods» المرتبطة بسجل «individual» التي تحمل علامة «child of holds». | _The is child of links this individual's card lists: parenthoods in which it is the child, stated that way, or concluded by the Inverse rule from an is parent of. A parenthood stated only as is parent of is not counted here until the Inverse rule is on._ |
| Grandchild Count | عدد سجلات «grandparenthoods» المرتبطة بسجل «individual» التي تُصنّف على أنها «concluded». | _Grandchildren the Property chain rule concludes._ |
| Grandparent Count | عدد سجلات «grandparenthoods» المرتبطة بسجل «individual» التي تُصنّف على أنها «concluded». | _Grandparents the Property chain rule concludes._ |
| Descendant Count | عدد سجلات «ancestries» المرتبطة بسجل «individual» التي تحقق شرط «holds». | _Everybody this individual is an ancestor of, stated or concluded by the Subproperty and Transitive rules: with both off and nothing stated, nobody._ |
| Ancestor Count | عدد سجلات «ancestries» المرتبطة بسجل «individual» التي تحقق شرط «holds». | _Everybody who is an ancestor of this individual, stated or concluded by the Subproperty and Transitive rules._ |
| Stated Spouse Count | عدد سجلات «marriages» المرتبطة بسجل «individual». | _Marriages this individual stated._ |
| Mirrored Spouse Count | عدد سجلات «marriages» المرتبطة بسجل «individual» التي تحمل علامة «mirror is concluded». | _Marriages stated by the other partner that the Symmetric rule mirrors to this one._ |
| Spouse Count | يُحسب على النحو الآتي: حقل «stated spouse count» زائد حقل «mirrored spouse count». | _The is spouse of links this individual's card lists: the marriages it stated, and those stated by the other partner that the Symmetric rule concludes for it._ |
| Stated Friend Count | عدد سجلات «friendships» المرتبطة بسجل «individual». | _Friendships this individual stated._ |
| Mirrored Friend Count | عدد سجلات «friendships» المرتبطة بسجل «individual» التي تحمل علامة «mirror is concluded». | _Friendships stated by the other friend that the Symmetric rule mirrors to this one._ |
| Friend Count | يُحسب على النحو الآتي: حقل «stated friend count» زائد حقل «mirrored friend count». | _The is friend of links this individual's card lists: the friendships it stated, and those stated by the other friend that the Symmetric rule concludes for it._ |
| Big School Min Size | مأخوذ من السجل المرتبط عبر حقل «reasoning». | _The town's setting BigSchoolMinSize, from the one Reasoning row._ |
| Is Big School | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «school» مفعّلة وحقل «student count» لا يقل عن حقل «big school min size». | _A big school: a school with at least as many students as the town's setting (each who attends it is a Student, by the domain of attends). Open world: TRUE, or not known._ |
| Is Empty Building | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «school» مفعّلة وحقل «student count» يساوي 0. | _An empty building: a school nobody attends. Defined by the town from what is stated, so it follows the students, and never stated._ |
| Big School Enrollment Count | عدد سجلات «enrollments» المرتبطة بسجل «individual» التي تحمل علامة «school is big». | _How many big schools this individual attends._ |
| Attends Big School | صحيح إذا تحقق أنّ حقل «big school enrollment count» أكبر من 0. | _Attends at least one big school._ |
| Is Person and School | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: واحد على الأقل من الشروط الآتية متحقق: علامة «person» مفعّلة أو علامة «student» مفعّلة؛ وعلامة «school» مفعّلة. | _A contradiction: nothing is both a person and a school (the classes are disjoint, and a Student is a kind of Person, so a student that is a school counts too)._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Label | Sort Order | Portrait Image ƒ | Portrait Name ƒ | Portrait Page ƒ | Symmetric is on ƒ | Domain Range is on ƒ | Subclass is on ƒ | Is Asserted Person | Is Asserted School | Is Asserted Student | Age | Has Age ƒ | Stated Fact Count ƒ | Count of Grade Level Records ƒ | Latest Grade Level Seq ƒ | Latest Grade Level Record ƒ | Has Grade Level ƒ | Current Grade Level Record ƒ | Grade Level ƒ | Count of Role Records ƒ | Latest Role Seq ƒ | Latest Role Record ƒ | Has Role ƒ | Current Role Record ƒ | Role ƒ | School Count ƒ | Student Count ƒ | Has Student Evidence ƒ | Is Student by Domain ƒ | Is Student ƒ | Is Student Concluded ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Person Concluded ƒ | Is School by Range ƒ | Is School ƒ | Is School Concluded ƒ | Classes ƒ | Child Count ƒ | Parent Count ƒ | Grandchild Count ƒ | Grandparent Count ƒ | Descendant Count ƒ | Ancestor Count ƒ | Stated Spouse Count ƒ | Mirrored Spouse Count ƒ | Spouse Count ƒ | Stated Friend Count ƒ | Mirrored Friend Count ƒ | Friend Count ƒ | Big School Min Size ƒ | Is Big School ƒ | Is Empty Building ƒ | Big School Enrollment Count ƒ | Attends Big School ƒ | Is Person and School ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy | Randy | 2 | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 2 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |
| Stan | Stan | 3 | https://static.wikia.nocookie.net/southpark/images/c/c6/Stan-marsh-0.png/revision/latest | Stan Marsh | https://southpark.fandom.com/wiki/Stan_Marsh | true | true | false | true | false | false | — | false | 1 | 1 | 8 | Stan\|hasGradeLevel\|8 | true | Stan\|hasGradeLevel\|8 | 4 | 1 | 9 | Stan\|hasRole\|9 | true | Stan\|hasRole\|9 | Student | 1 | 0 | true | true | true | true | false | true | — | false | — | — | Person, Student | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 2 | — | — | 1 | true | — |
| Sharon | Sharon | 4 | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Parenthood** | One row per parenthood: a parent and a child. Her ontology states it from either end (isParentOf, isChildOf), so the row says which end stated it, and her Inverse rule is the row read from the other end: nothing more is stored. A person has many children and a child more than one parent, so the link is an entity of its own. | — |
| Name | يُحسب على النحو الآتي: حقل «parent label»، ثم « is parent of »، ثم حقل «child label». | _The parenthood in words, from the parent's end._ |
| Reasoning | سمة معرّفة. | _The world this row belongs to._ |
| Parent | سمة معرّفة. | _The parent._ |
| Child | سمة معرّفة. | _The child._ |
| Is Stated As Parent of | صحيح إذا تحقق أنّ نص فارغ. | _Stated from the parent's end (her isParentOf)._ |
| Is Stated As Child of | صحيح إذا تحقق أنّ نص فارغ. | _Stated from the child's end (her isChildOf)._ |
| Parent Label | مأخوذ من السجل المرتبط عبر حقل «parent». | _The parent's name._ |
| Child Label | مأخوذ من السجل المرتبط عبر حقل «child». | _The child's name._ |
| Inverse is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _The Inverse rule's switch._ |
| Symmetric is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _The Symmetric rule's switch._ |
| Disjoint is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _The Disjoint rule's switch._ |
| Parent of Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «stated as parent of» مفعّلة؛ أو جميع الشروط الآتية متحققة: علامة «inverse is on» مفعّلة وعلامة «stated as child of» مفعّلة. | _Her isParentOf fact holds: stated, or the Inverse rule reads it from the child's statement._ |
| Child of Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «stated as child of» مفعّلة؛ أو جميع الشروط الآتية متحققة: علامة «inverse is on» مفعّلة وعلامة «stated as parent of» مفعّلة. | _Her isChildOf fact holds: stated, or the Inverse rule reads it from the parent's statement._ |
| Parent of is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «parent of holds» مفعّلة وعلامة «stated as parent of» غير مفعّلة. | _isParentOf is a conclusion here: it holds and nobody stated it._ |
| Child of is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «child of holds» مفعّلة وعلامة «stated as child of» غير مفعّلة. | _isChildOf is a conclusion here: it holds and nobody stated it._ |
| Parent Child Key | يُحسب على النحو الآتي: حقل «parent»، ثم «|»، ثم حقل «child». | _The pair, parent first._ |
| Child Parent Key | يُحسب على النحو الآتي: حقل «child»، ثم «|»، ثم حقل «parent». | _The pair, child first._ |
| Spouse As Stated Count | عدد سجلات «marriages» المرتبطة بسجل «parenthood». | _Marriages stated from this parent to this child._ |
| Spouse As Mirrored Count | عدد سجلات «marriages» المرتبطة بسجل «parenthood». | _Marriages stated from this child to this parent, which the Symmetric rule mirrors._ |
| Parent is Spouse of Child | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: حقل «spouse as stated count» أكبر من 0؛ أو جميع الشروط الآتية متحققة: علامة «symmetric is on» مفعّلة وحقل «spouse as mirrored count» أكبر من 0. | _The parent is also the child's spouse: stated, or mirrored by the Symmetric rule._ |
| Is Contradiction | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «disjoint is on» مفعّلة، وعلامة «parent of holds» مفعّلة، وعلامة «parent is spouse of child» مفعّلة. | _The Disjoint rule objects: the parent is also the spouse of the same person._ |
| Is Self Link | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «parent of holds» مفعّلة وحقل «parent» يساوي حقل «child». | _A contradiction: nobody is their own parent (isParentOf is irreflexive)._ |
| Reverse Row Count | عدد سجلات «parenthoods» المرتبطة بسجل «parenthood» التي تحمل علامة «parent of holds». | _How many parenthoods run the other way between the same two people and hold as parent of._ |
| Is Reversed | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «parent of holds» مفعّلة، وحقل «reverse row count» أكبر من 0، وحقل «parent» لا يساوي حقل «child». | _A contradiction: two people cannot each be the other's parent (isParentOf is asymmetric)._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated As Parent of | Is Stated As Child of | Parent Label ƒ | Child Label ƒ | Inverse is on ƒ | Symmetric is on ƒ | Disjoint is on ƒ | Parent of Holds ƒ | Child of Holds ƒ | Parent of is Concluded ƒ | Child of is Concluded ƒ | Parent Child Key ƒ | Child Parent Key ƒ | Spouse As Stated Count ƒ | Spouse As Mirrored Count ƒ | Parent is Spouse of Child ƒ | Is Contradiction ƒ | Is Self Link ƒ | Reverse Row Count ƒ | Is Reversed ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is parent of Stan | true | false | Randy | Stan | true | true | false | true | true | — | true | Randy\|Stan | Stan\|Randy | 0 | 0 | false | — | — | 0 | — |
| Randy is parent of Shelly | true | false | Randy | Shelly | true | true | false | true | true | — | true | Randy\|Shelly | Shelly\|Randy | 0 | 0 | false | — | — | 0 | — |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Marriage** | One row per stated isSpouseOf fact. A marriage has no direction: her Symmetric rule is the same row read from its second partner's end, a conclusion unless that partner stated it too. | — |
| Name | يُحسب على النحو الآتي: حقل «partner a label»، ثم « is spouse of »، ثم حقل «partner b label». | _The stated fact in words._ |
| Reasoning | سمة معرّفة. | _The world this row belongs to._ |
| Partner a | سمة معرّفة. | _Who stated it (the subject of isSpouseOf)._ |
| Partner B | سمة معرّفة. | _The other one (the object of isSpouseOf)._ |
| Partner a Label | مأخوذ من السجل المرتبط عبر حقل «partner a». | _The first one's name._ |
| Partner B Label | مأخوذ من السجل المرتبط عبر حقل «partner b». | _The other one's name._ |
| Symmetric is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _The Symmetric rule's switch._ |
| Pair Key | يُحسب على النحو الآتي: حقل «partner a»، ثم «|»، ثم حقل «partner b». | _The pair as stated._ |
| Reverse Key | يُحسب على النحو الآتي: حقل «partner b»، ثم «|»، ثم حقل «partner a». | _The same pair from the other end._ |
| Reverse Stated Count | عدد سجلات «marriages» المرتبطة بسجل «marriage». | _Rows stating the same link from the other end._ |
| Reverse is Stated | صحيح إذا تحقق أنّ حقل «reverse stated count» أكبر من 0. | _The other one stated it too._ |
| Mirror is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «symmetric is on» مفعّلة وعلامة «reverse is stated» غير مفعّلة. | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | صحيح إذا تحقق أنّ حقل «partner a» يساوي حقل «partner b». | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Partner a Label ƒ | Partner B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Randy is spouse of Sharon | Randy | Sharon | true | Randy\|Sharon | Sharon\|Randy | 0 | false | true | — |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Friendship** | One row per stated isFriendOf fact, read both ways by the Symmetric rule, like a marriage. | — |
| Name | يُحسب على النحو الآتي: حقل «friend a label»، ثم « is friend of »، ثم حقل «friend b label». | _The stated fact in words._ |
| Reasoning | سمة معرّفة. | _The world this row belongs to._ |
| Friend a | سمة معرّفة. | _Who stated it (the subject of isFriendOf)._ |
| Friend B | سمة معرّفة. | _The other one (the object of isFriendOf)._ |
| Friend a Label | مأخوذ من السجل المرتبط عبر حقل «friend a». | _The first one's name._ |
| Friend B Label | مأخوذ من السجل المرتبط عبر حقل «friend b». | _The other one's name._ |
| Symmetric is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _The Symmetric rule's switch._ |
| Pair Key | يُحسب على النحو الآتي: حقل «friend a»، ثم «|»، ثم حقل «friend b». | _The pair as stated._ |
| Reverse Key | يُحسب على النحو الآتي: حقل «friend b»، ثم «|»، ثم حقل «friend a». | _The same pair from the other end._ |
| Reverse Stated Count | عدد سجلات «friendships» المرتبطة بسجل «friendship». | _Rows stating the same link from the other end._ |
| Reverse is Stated | صحيح إذا تحقق أنّ حقل «reverse stated count» أكبر من 0. | _The other one stated it too._ |
| Mirror is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «symmetric is on» مفعّلة وعلامة «reverse is stated» غير مفعّلة. | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | صحيح إذا تحقق أنّ حقل «friend a» يساوي حقل «friend b». | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Friend a Label ƒ | Friend B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Stan is friend of Kyle | Stan | Kyle | true | Stan\|Kyle | Kyle\|Stan | 0 | false | true | — |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Enrollment** | One row per stated attends fact: who attends which place. Her Domain and range rule reads both ends: the one who attends is a Person, the place attended is a School. | — |
| Name | يُحسب على النحو الآتي: حقل «student label»، ثم « attends »، ثم حقل «school label». | _The stated fact in words._ |
| Reasoning | سمة معرّفة. | _The world this row belongs to._ |
| Student | سمة معرّفة. | _Who attends._ |
| School | سمة معرّفة. | _The place attended._ |
| Student Label | مأخوذ من السجل المرتبط عبر حقل «student». | _The student's name._ |
| School Label | مأخوذ من السجل المرتبط عبر حقل «school». | _The place's name._ |
| School is Big | صحيح عندما يكون السجل المرتبط عبر حقل «school» مصنّفًا على أنه «big school». | _Whether the school attended is a big school._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Student Label ƒ | School Label ƒ | School is Big ƒ |
|---|---|---|---|
| Stan attends South Park Elementary | Stan | South Park Elementary | true |
| Kyle attends South Park Elementary | Kyle | South Park Elementary | true |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Grandparenthood** | Her Property chain rule (a parent of a parent is a grandparent), as rows: every ordered pair of parenthoods is a candidate, and it holds when both parenthoods hold and the first one's child is the second one's parent. A formula cannot add a row, so the candidates are rows; which of them hold is computed. Two paths between the same two people are one conclusion. | — |
| Name | يتحدد وفق الأولوية: حقل «grandparent label»، ثم « is grandparent of »، ثم حقل «grandchild label» إذا تحقق أنّ علامة «links» مفعّلة؛ وفي سائر الحالات «(»، ثم حقل «upper link»، ثم « does not lead to »، ثم حقل «lower link»، ثم «)». | _The grandparenthood in words, or why this pair is none._ |
| Reasoning | سمة معرّفة. | _The world this row belongs to._ |
| Upper Link | سمة معرّفة. | _The parenthood nearer the grandparent._ |
| Lower Link | سمة معرّفة. | _The parenthood nearer the grandchild._ |
| Path Number | سمة معرّفة. | _A number of its own for each candidate, to tell two paths between the same two people apart._ |
| Grandparent | مأخوذ من السجل المرتبط عبر حقل «upper link». | _The upper parenthood's parent._ |
| Upper Child | مأخوذ من السجل المرتبط عبر حقل «upper link». | _The upper parenthood's child._ |
| Lower Parent | مأخوذ من السجل المرتبط عبر حقل «lower link». | _The lower parenthood's parent._ |
| Grandchild | مأخوذ من السجل المرتبط عبر حقل «lower link». | _The lower parenthood's child._ |
| Grandparent Label | مأخوذ من السجل المرتبط عبر حقل «upper link». | _The grandparent's name._ |
| Grandchild Label | مأخوذ من السجل المرتبط عبر حقل «lower link». | _The grandchild's name._ |
| Upper Holds | صحيح عندما يكون السجل المرتبط عبر حقل «upper link» موسومًا بعلامة «parent of holds». | _The upper isParentOf fact holds._ |
| Lower Holds | صحيح عندما يكون السجل المرتبط عبر حقل «lower link» موسومًا بعلامة «parent of holds». | _The lower isParentOf fact holds._ |
| Links | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «upper child» يساوي حقل «lower parent» وحقل «grandparent» لا يساوي حقل «grandchild». | _The two parenthoods meet in one person, and lead from one person to another._ |
| Chain is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _The Property chain rule's switch._ |
| Grandparent is Defined | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «defined». | _Whether isGrandparentOf is in the town's ontology._ |
| Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «links» مفعّلة، وعلامة «chain is on» مفعّلة، وعلامة «grandparent is defined» مفعّلة، وعلامة «upper holds» مفعّلة، وعلامة «lower holds» مفعّلة. | _This path makes a grandparent: the rule is on, grandparent is in the ontology, both parenthoods hold and they meet._ |
| Holds Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «holds» مفعّلة؛ وفي سائر الحالات 0. | _1 when the path holds._ |
| Pair Key | يتحدد وفق الأولوية: حقل «grandparent»، ثم «|isGrandparentOf|»، ثم حقل «grandchild» إذا تحقق أنّ علامة «links» مفعّلة؛ وفي سائر الحالات نص فارغ. | _Her isGrandparentOf fact this path would conclude._ |
| First Holding Path | أصغر قيم حقل «path number» عبر سجلات «grandparenthoods» المرتبطة بسجل «grandparenthood» التي تحقق شرط «holds unit». | _The lowest-numbered path that holds between the same two people._ |
| Is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وحقل «path number» يساوي حقل «first holding path». | _The grandparenthood as one conclusion: this path holds and is the first that does._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Path Number | Grandparent ƒ | Upper Child ƒ | Lower Parent ƒ | Grandchild ƒ | Grandparent Label ƒ | Grandchild Label ƒ | Upper Holds ƒ | Lower Holds ƒ | Links ƒ | Chain is on ƒ | Grandparent is Defined ƒ | Holds ƒ | Holds Unit ƒ | Pair Key ƒ | First Holding Path ƒ | Is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| (Randy\|isParentOf\|Stan does not lead to Randy\|isParentOf\|Shelly) | 2 | Randy | Stan | Randy | Shelly | Randy | Shelly | true | true | false | false | false | — | 0 | — | 0 | — |
| (Randy\|isParentOf\|Shelly does not lead to Randy\|isParentOf\|Stan) | 3 | Randy | Shelly | Randy | Stan | Randy | Stan | true | true | false | false | false | — | 0 | — | 0 | — |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Ancestry** | Her fact isAncestorOf, which this rebuild added: one candidate row for every ordered pair of individuals (a formula cannot add a row). The pair holds when somebody stated it (IsStated), when the Subproperty rule is on and the first is known to be the second's parent, or when the Transitive rule joins two ancestries that meet (AncestryPaths). The Transitive rule is applied in three rounds, each doubling the reach, and Reasoning.IsComplete says whether a fourth would add anything. A closure field would say the same in one line, but its edges would have to be the parenthoods that hold, which is computed, and a workbook cannot close over a computed column. | — |
| Name | يُحسب على النحو الآتي: حقل «ancestor label»، ثم « is ancestor of »، ثم حقل «descendant label». | _The ancestry in words._ |
| Reasoning | سمة معرّفة. | _The world this row belongs to._ |
| Ancestor | سمة معرّفة. | _The one who would be the ancestor._ |
| Descendant | سمة معرّفة. | _The one who would be the descendant._ |
| Pair Number | سمة معرّفة. | _A number of its own for each candidate._ |
| Is Stated | صحيح إذا تحقق أنّ نص فارغ. | _Her fact isAncestorOf, stated outright. Nobody has to state one: the Subproperty and Transitive rules conclude them._ |
| Ancestor Label | مأخوذ من السجل المرتبط عبر حقل «ancestor». | _The ancestor's name._ |
| Descendant Label | مأخوذ من السجل المرتبط عبر حقل «descendant». | _The descendant's name._ |
| Subproperty is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _The Subproperty rule's switch._ |
| Ancestor is Defined | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «defined». | _Whether isAncestorOf is in the town's ontology._ |
| Pair Key | يُحسب على النحو الآتي: حقل «ancestor»، ثم «|»، ثم حقل «descendant». | _The pair as a parenthood names it: ancestor\|descendant._ |
| Holding Parenthood Count | عدد سجلات «parenthoods» المرتبطة بسجل «ancestry» التي تحمل علامة «parent of holds». | _Parenthoods between the two that hold as parent-of: stated from the parent's end, or from the child's with the Inverse rule on._ |
| Follows From Parenthood | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «subproperty is on» مفعّلة، وعلامة «ancestor is defined» مفعّلة، وحقل «holding parenthood count» أكبر من 0. | _The Subproperty rule: a parent is also an ancestor. True when the rule is on, ancestor is in the ontology and the first is known to be the second's parent._ |
| Holds Directly | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «stated» مفعّلة أو علامة «follows from parenthood» مفعّلة. | _TRUE when the ancestry is stated or follows from a parenthood: what the Transitive rule starts from. TRUE or not known, never FALSE._ |
| Count of Paths in Round1 | مجموع قيم حقل «fires in round1 unit» عبر سجلات «ancestry paths» المرتبطة بسجل «ancestry». | _Paths that conclude this ancestry in the first round._ |
| Holds After Round1 | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «holds directly» مفعّلة أو حقل «count of paths in round1» أكبر من 0. | _TRUE when the ancestry holds by the end of the first round: every line of up to 2 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round2 | مجموع قيم حقل «fires in round2 unit» عبر سجلات «ancestry paths» المرتبطة بسجل «ancestry». | _Paths that conclude this ancestry in the second round._ |
| Holds After Round2 | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «holds after round1» مفعّلة أو حقل «count of paths in round2» أكبر من 0. | _TRUE when the ancestry holds by the end of the second round: every line of up to 4 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round3 | مجموع قيم حقل «fires in round3 unit» عبر سجلات «ancestry paths» المرتبطة بسجل «ancestry». | _Paths that conclude this ancestry in the third round._ |
| Holds After Round3 | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «holds after round2» مفعّلة أو حقل «count of paths in round3» أكبر من 0. | _TRUE when the ancestry holds by the end of the third round: every line of up to 8 links. TRUE or not known, never FALSE._ |
| Holds | صحيح إذا تحقق أنّ علامة «holds after round3» مفعّلة. | _Her fact isAncestorOf: TRUE when stated, or concluded by the Subproperty or the Transitive rule. TRUE or not known, never FALSE._ |
| Is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when the ancestry holds and nobody stated it._ |
| Is Concluded From Parenthood | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «concluded» مفعّلة وعلامة «follows from parenthood» مفعّلة. | _A conclusion of the Subproperty rule: the ancestor is the descendant's parent._ |
| Is Concluded Through Others | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «concluded» مفعّلة وعلامة «follows from parenthood» غير مفعّلة. | _A conclusion of the Transitive rule: an ancestor of an ancestor._ |
| Count of Pending Paths | مجموع قيم حقل «pending unit» عبر سجلات «ancestry paths» المرتبطة بسجل «ancestry». | _Paths whose two halves hold while this ancestry does not: what a further round would conclude._ |
| Is Pending | صحيح إذا تحقق أنّ حقل «count of pending paths» أكبر من 0. | _True when the Transitive rule concludes this ancestry and three rounds did not reach it._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Pair Number | Is Stated | Ancestor Label ƒ | Descendant Label ƒ | Subproperty is on ƒ | Ancestor is Defined ƒ | Pair Key ƒ | Holding Parenthood Count ƒ | Follows From Parenthood ƒ | Holds Directly ƒ | Count of Paths in Round1 ƒ | Holds After Round1 ƒ | Count of Paths in Round2 ƒ | Holds After Round2 ƒ | Count of Paths in Round3 ƒ | Holds After Round3 ƒ | Holds ƒ | Is Concluded ƒ | Is Concluded From Parenthood ƒ | Is Concluded Through Others ƒ | Count of Pending Paths ƒ | Is Pending ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Stan | 2 | false | Randy | Stan | false | false | Randy\|Stan | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Sharon | 3 | false | Randy | Sharon | false | false | Randy\|Sharon | 0 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Shelly | 4 | false | Randy | Shelly | false | false | Randy\|Shelly | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Ancestry Path** | Her Transitive rule (an ancestor of an ancestor is an ancestor), as rows: two ancestries that meet in the middle are a candidate for the ancestry they make up. Each round reads what held after the round before, so the reach doubles: two links after the first, four after the second, up to 8 after the third. A path whose halves hold while its whole does not is pending, and Reasoning counts those. | — |
| Name | يُحسب على النحو الآتي: حقل «ancestor label»، ثم « is ancestor of »، ثم حقل «descendant label»، ثم « through »، ثم حقل «middle label». | _The path in words._ |
| Reasoning | سمة معرّفة. | _The world this row belongs to._ |
| Upper | سمة معرّفة. | _The ancestry nearer the ancestor: from the ancestor to the one in the middle._ |
| Lower | سمة معرّفة. | _The ancestry nearer the descendant: from the one in the middle to the descendant._ |
| Whole | سمة معرّفة. | _The ancestry the two make up: from the upper one's ancestor to the lower one's descendant._ |
| Path Number | سمة معرّفة. | _A number of its own for each candidate._ |
| Ancestor Label | مأخوذ من السجل المرتبط عبر حقل «upper». | _The ancestor's name._ |
| Middle Label | حقل «descendant label» من السجل المرتبط عبر حقل «upper». | _The name of the one in the middle._ |
| Descendant Label | مأخوذ من السجل المرتبط عبر حقل «lower». | _The descendant's name._ |
| Transitive is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _The Transitive rule's switch._ |
| Upper Holds Directly | صحيح عندما يكون السجل المرتبط عبر حقل «upper» موسومًا بعلامة «holds directly». | _Whether the upper ancestry holds before the first round._ |
| Lower Holds Directly | صحيح عندما يكون السجل المرتبط عبر حقل «lower» موسومًا بعلامة «holds directly». | _Whether the lower ancestry holds before the first round._ |
| Upper Holds After Round1 | صحيح عندما يكون السجل المرتبط عبر حقل «upper» موسومًا بعلامة «holds after round1». | _Whether the upper ancestry holds after the first round._ |
| Lower Holds After Round1 | صحيح عندما يكون السجل المرتبط عبر حقل «lower» موسومًا بعلامة «holds after round1». | _Whether the lower ancestry holds after the first round._ |
| Upper Holds After Round2 | صحيح عندما يكون السجل المرتبط عبر حقل «upper» موسومًا بعلامة «holds after round2». | _Whether the upper ancestry holds after the second round._ |
| Lower Holds After Round2 | صحيح عندما يكون السجل المرتبط عبر حقل «lower» موسومًا بعلامة «holds after round2». | _Whether the lower ancestry holds after the second round._ |
| Upper Holds | صحيح عندما يكون السجل المرتبط عبر حقل «upper» موسومًا بعلامة «holds». | _Whether the upper ancestry holds._ |
| Lower Holds | صحيح عندما يكون السجل المرتبط عبر حقل «lower» موسومًا بعلامة «holds». | _Whether the lower ancestry holds._ |
| Whole Holds | صحيح عندما يكون السجل المرتبط عبر حقل «whole» موسومًا بعلامة «holds». | _Whether the ancestry the two make up holds._ |
| Fires in Round1 Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «transitive is on» مفعّلة، وعلامة «upper holds directly» مفعّلة، وعلامة «lower holds directly» مفعّلة؛ وفي سائر الحالات 0. | _1 when the Transitive rule is on and both halves hold going into the first round._ |
| Fires in Round2 Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «transitive is on» مفعّلة، وعلامة «upper holds after round1» مفعّلة، وعلامة «lower holds after round1» مفعّلة؛ وفي سائر الحالات 0. | _1 when the Transitive rule is on and both halves hold going into the second round._ |
| Fires in Round3 Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «transitive is on» مفعّلة، وعلامة «upper holds after round2» مفعّلة، وعلامة «lower holds after round2» مفعّلة؛ وفي سائر الحالات 0. | _1 when the Transitive rule is on and both halves hold going into the third round._ |
| Pending Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «transitive is on» مفعّلة، وعلامة «upper holds» مفعّلة، وعلامة «lower holds» مفعّلة، وعلامة «whole holds» غير مفعّلة؛ وفي سائر الحالات 0. | _1 when the Transitive rule is on and both halves hold, and the whole does not: three rounds were not enough to reach it._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Path Number | Ancestor Label ƒ | Middle Label ƒ | Descendant Label ƒ | Transitive is on ƒ | Upper Holds Directly ƒ | Lower Holds Directly ƒ | Upper Holds After Round1 ƒ | Lower Holds After Round1 ƒ | Upper Holds After Round2 ƒ | Lower Holds After Round2 ƒ | Upper Holds ƒ | Lower Holds ƒ | Whole Holds ƒ | Fires in Round1 Unit ƒ | Fires in Round2 Unit ƒ | Fires in Round3 Unit ƒ | Pending Unit ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Sharon through Stan | 7 | Randy | Stan | Sharon | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Shelly through Stan | 8 | Randy | Stan | Shelly | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Kyle through Stan | 9 | Randy | Stan | Kyle | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Grade Level Record** | Every grade level stated for an individual, kept when a later one replaces it: her page keeps one current grade. Which one is in effect is time (which was stated last); a record can also be switched off. | — |
| Name | يُحسب على النحو الآتي: حقل «individual label»، ثم « has grade level »، ثم حقل «grade level». | _The stated fact in words._ |
| Reasoning | سمة معرّفة. | _The world this row belongs to._ |
| Individual | سمة معرّفة. | _Whose record this is._ |
| Individual Label | مأخوذ من السجل المرتبط عبر حقل «individual». | _The individual's name._ |
| Grade Level | سمة معرّفة. | _The value stated._ |
| Stated Seq | سمة معرّفة. | _When it was stated: a later statement has a higher number._ |
| Is on | صحيح إذا تحقق أنّ نص فارغ. | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | حقل «latest grade level seq» من السجل المرتبط عبر حقل «individual». | _When the individual's latest record of this kind was stated._ |
| Is Current | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «on» مفعّلة وحقل «stated seq» يساوي حقل «individual latest seq». | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Individual Label ƒ | Grade Level | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has grade level 4 | Stan | 4 | 8 | true | 8 | true |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Role Record** | Every role stated for an individual; the latest one stated is in effect, like a grade level. | — |
| Name | يُحسب على النحو الآتي: حقل «individual label»، ثم « has role »، ثم حقل «role». | _The stated fact in words._ |
| Reasoning | سمة معرّفة. | _The world this row belongs to._ |
| Individual | سمة معرّفة. | _Whose record this is._ |
| Individual Label | مأخوذ من السجل المرتبط عبر حقل «individual». | _The individual's name._ |
| Role | سمة معرّفة. | _The value stated._ |
| Stated Seq | سمة معرّفة. | _When it was stated: a later statement has a higher number._ |
| Is on | صحيح إذا تحقق أنّ نص فارغ. | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | حقل «latest role seq» من السجل المرتبط عبر حقل «individual». | _When the individual's latest record of this kind was stated._ |
| Is Current | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «on» مفعّلة وحقل «stated seq» يساوي حقل «individual latest seq». | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Individual Label ƒ | Role | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has role Student | Stan | Student | 9 | true | 9 | true |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Other Fact** | Stated facts of her ontology that this model has no table or column for: a property nobody has modelled yet, a second age, a fact about a class. They are carried word for word, counted as stated, and go back to her ontology unchanged; no rule here reads them. Give a property a column or a table (and a FactPatterns row) and its facts move there. | — |
| Name | يُحسب على النحو الآتي: حقل «subject»، ثم مسافة، ثم حقل «property»، ثم مسافة، ثم حقل «object text». | _The stated fact, in her ontology's own terms._ |
| Reasoning | سمة معرّفة. | _The world this row belongs to._ |
| Subject | سمة معرّفة. | _The subject's key in her ontology._ |
| Property | سمة معرّفة. | _The property's key in her ontology._ |
| Object Text | سمة معرّفة. | _The object's key, or the value._ |
| Stated Seq | سمة معرّفة. | _When it was stated._ |
| Symmetric is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _The Symmetric rule's switch._ |
| Property is Symmetric | صحيح عندما يكون السجل المرتبط عبر حقل «property» مصنّفًا على أنه «symmetric». | _Whether the fact's property is symmetric._ |
| Property is Individual | صحيح عندما يكون السجل المرتبط عبر حقل «property» مصنّفًا على أنه «individual». | _Whether the fact's property takes individuals as its values (a link) and not a text or a number._ |
| Pair Key | يُحسب على النحو الآتي: حقل «property»، ثم «|»، ثم حقل «subject»، ثم «|»، ثم حقل «object text». | _The fact as one text: its property, its subject and its object._ |
| Reverse Key | يُحسب على النحو الآتي: حقل «property»، ثم «|»، ثم حقل «object text»، ثم «|»، ثم حقل «subject». | _The same fact read from the other end._ |
| Reverse Stated Count | عدد سجلات «other facts» المرتبطة بسجل «other fact». | _Facts stating the same link from the other end._ |
| Reverse is Stated | صحيح إذا تحقق أنّ حقل «reverse stated count» أكبر من 0. | _The other end states it too._ |
| Mirror is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «symmetric is on» مفعّلة، وعلامة «property is symmetric» مفعّلة، وعلامة «property is individual» مفعّلة، وعلامة «reverse is stated» غير مفعّلة. | _The mirrored fact is a conclusion: the property is a symmetric link, the Symmetric rule is on and the other end did not state it._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Subject | Property | Object Text | Stated Seq | Symmetric is on ƒ | Property is Symmetric ƒ | Property is Individual ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Shelly isJuggler true | Shelly | isJuggler | true | 13 | true | false | — | isJuggler\|Shelly\|true | isJuggler\|true\|Shelly | 0 | false | — |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Other Property** | Her properties that no FactPatterns row gives a table or a column: a property added in her ontology or its concept form (favoriteColor, say). Each is a row here, as her Properties table has it, so this model can say whatever her ontology can; the values stated with it are OtherFacts. The rows follow her ontology (it is where a property is added, renamed or removed). Give a property a column or a table and a FactPatterns row, and it leaves this table. | — |
| Name | يطابق حقل «label» في السجل نفسه. | _The property, as the page words it._ |
| Reasoning | سمة معرّفة. | _The world this row belongs to._ |
| Label | سمة معرّفة. | _How the page words the property._ |
| Property Kind | سمة معرّفة. | _datatype (its value is a value, such as a colour) or object (its value is another individual)._ |
| Datatype | سمة معرّفة. | _The kind of value a datatype property takes, as her ontology says it (xsd:string)._ |
| Domain Class | سمة معرّفة. | _The class of what the property is about, if her ontology says one._ |
| Range Class | سمة معرّفة. | _The class of the individual an object property points at, if her ontology says one._ |
| Has One Current Value | صحيح إذا تحقق أنّ نص فارغ. | _Her ontology keeps one current value of the property per individual._ |
| Is Symmetric | صحيح إذا تحقق أنّ نص فارغ. | _Whether the property is symmetric in her ontology: with the Symmetric rule on, a fact stated one way is concluded the other (OtherFacts MirrorIsConcluded)._ |
| Sort Order | سمة معرّفة. | _Position among her properties._ |
| Value is Individual | صحيح إذا تحقق أنّ حقل «property kind» يساوي «object». | _Its values are individuals of the town (an object property), not values such as a colour._ |
| Count of Stated Facts | عدد سجلات «other facts» المرتبطة بسجل «other property». | _Stated facts that use the property._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Label | Property Kind | Datatype | Domain Class | Range Class | Has One Current Value | Is Symmetric | Sort Order | Value is Individual ƒ | Count of Stated Facts ƒ |
|---|---|---|---|---|---|---|---|---|---|---|
| has favorite color | has favorite color | datatype | xsd:string | Person | — | true | false | 12 | — | 0 |
| has address | has address | datatype | xsd:string | Person | — | true | false | 13 | — | 0 |
| is juggler | is juggler | datatype | xsd:boolean | Person | — | true | false | 14 | — | 1 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Property Definition** | Each property a fact can be stated with, and whether it is part of the town's ontology now. | — |
| Name | يطابق حقل «label» في السجل نفسه. | _The property, as the page words it._ |
| Reasoning | سمة معرّفة. | _The world this row belongs to._ |
| Label | سمة معرّفة. | _How the page words the property._ |
| Is Defined | صحيح إذا تحقق أنّ نص فارغ. | _The property is part of the town's ontology. Switched off, its facts are kept in her ontology but none is in effect, so the town holds none of them and the pages do not offer it._ |
| Grandparent Defined Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «defined» مفعّلة و«property definition ID» يساوي «isGrandparentOf»؛ وفي سائر الحالات 0. | _1 when this row is isGrandparentOf and it is in the town's ontology._ |
| Ancestor Defined Unit | يتحدد وفق الأولوية: 1 إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «defined» مفعّلة و«property definition ID» يساوي «isAncestorOf»؛ وفي سائر الحالات 0. | _1 when this row is isAncestorOf and it is in the town's ontology._ |
| Pick Group | سمة معرّفة. | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Sort Order | سمة معرّفة. | _Position among her properties._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Label | Is Defined | Grandparent Defined Unit ƒ | Ancestor Defined Unit ƒ | Pick Group | Sort Order |
|---|---|---|---|---|---|---|
| is parent of | is parent of | true | 0 | 0 | family | 1 |
| is child of | is child of | true | 0 | 0 | family | 2 |
| is spouse of | is spouse of | true | 0 | 0 | family | 3 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Pick Group** | The groups the town's pop-up sorts its picks into (a relationship, a rule and a defined class each belong to one, by their PickGroup): a new group is a row. A pick with no group (a property an AI just added) lands in Other. | — |
| Name | يطابق حقل «label» في السجل نفسه. | _The group, as the page words it._ |
| Label | سمة معرّفة. | _How the pop-up words the group._ |
| Description | سمة معرّفة. | _What the group is about, in plain words: the hover over its heading._ |
| Sort Order | سمة معرّفة. | _Position of the group in the pop-up._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Family | Family | Who is whose: parents, children, spouses, and what follows down the generations. | 1 |
| Friends and siblings | Friends and siblings | Links that hold both ways: who plays with whom, who fights whom. | 2 |
| School | School | Who attends where, what that makes somebody (a Student) and somewhere (a School), and what a school is that the town works out. | 3 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Pick Link** | Connections between picks that no axiom column states (a class the closed world defines, the classes a rule produces); the others are read from ERBTables axioms and ERBFields OWL definitions, never stored here. | — |
| Name | يطابق حقل «pick link ID» في السجل نفسه. | _The connection's key._ |
| From Pick | سمة معرّفة. | _A FactPatterns id (rule:domain, defined:isA:BigSchool), a PropertyDefinitions id (attends) or a class name (Student, School)._ |
| Relation | سمة معرّفة. | _produces (a rule makes a class), reads (a class reads another class), counts (a class counts the rows of a relationship), needs (it cannot work without the other: ticking it switches the other on)._ |
| To Pick | سمة معرّفة. | _The other end of the connection._ |
| Is Required | صحيح إذا تحقق أنّ نص فارغ. | _True when FromPick cannot work without ToPick: ticking FromPick switches ToPick on, and ToPick cannot be switched off while FromPick is on._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | From Pick | Relation | To Pick | Is Required |
|---|---|---|---|---|
| rule:domain\|produces\|Student | rule:domain | produces | Student | false |
| rule:domain\|produces\|School | rule:domain | produces | School | false |
| defined:isA:EmptyBuilding\|counts\|attends | defined:isA:EmptyBuilding | counts | attends | true |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Street Feature** | Everything the street can draw, one row each; whether it does now is the field of the one world row the row's SwitchField names. The street shows what it is given: it knows how to draw friends playing, a juggler, siblings fighting, a favorite color, an address, a student's cap, a big school with its bus, an empty school, and nothing of what gives somebody a sibling or makes them a juggler. A row switched off makes the street skip that drawing (the town still holds the fact), so the street can be shown with few of its features or all. The switches are the town's: an unsaved change, part of every version, and a template or a reset brings version 1's. | — |
| Name | يطابق حقل «label» في السجل نفسه. | _The drawing, as the page words it._ |
| Reasoning | سمة معرّفة. | _The world this row belongs to._ |
| Label | سمة معرّفة. | _How the page words the drawing._ |
| Description | سمة معرّفة. | _What the street draws, in plain words, and which fact of the town it reads: the hover over the drawing's switch._ |
| Street Feature Group | سمة معرّفة. | _The heading this feature is listed under in the street's settings (a StreetFeatureGroups row). Blank: listed under Other._ |
| Switch Field | سمة معرّفة. | _The field of the one world row (Reasoning, and the ontology's Graphs row field of the same name) that says whether the street draws this feature. A feature is off only when that field is false._ |
| Sort Order | سمة معرّفة. | _Position in the list._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Label | Description | Switch Field | Sort Order |
|---|---|---|---|---|
| Friends play at the park | Friends play at the park | Friends (is friend of, both ways) go to the park every afternoon, school or not, and play there together until it is time to go home. Reads the Friendships. | StreetFriendsPlayIsOn | 1 |
| A juggler juggles | A juggler juggles | Whoever is a juggler (is juggler: true) goes to the spot beside the park in a clown hat and juggles three balls, and ignores their friends. Off, they are a person like any other and play with their friends. | StreetJugglerIsOn | 2 |
| Siblings fight at night | Siblings fight at night | Two people of whom is sibling of is said (from either end) who live in one house fight each night: they shake in a cloud of dust and stars. Reads is sibling of. | StreetSiblingFightsIsOn | 3 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Street Feature Group** | The headings the street's settings group its features under. A catalog: which features are on is said by the world row (each feature's SwitchField). | — |
| Name | يطابق حقل «label» في السجل نفسه. | _The group's name._ |
| Label | سمة معرّفة. | _The group's heading in the street's settings._ |
| Description | سمة معرّفة. | _What the group's features have in common: the hover of its heading._ |
| Sort Order | سمة معرّفة. | _Order of the groups in the street's settings._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Out and about | Out and about | What people do on the street: play, juggle, fight. | 1 |
| Who they are | Who they are | What a person's picture and house say about them: a color, an address, a cap. | 2 |
| Schools | Schools | Whether children go to school, and how schools are drawn: big, with a bus, or empty. | 3 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Fact Pattern** | Where each kind of fact of her ontology lives in this model, and where each of her conclusions shows. This is the contract the two rulebooks are kept level by: tools/ontology-to-sdlaf.mjs fills this model's rows from her stated facts, tools/sdlaf-to-ontology.mjs states this model's rows as her facts, and a test holds the two to the same conclusions. Kinds: things (the table of individuals: its Label, SortOrder and Portrait are the thing's), portraits (the pictures, the same rows in both), class (an asserted class is a yes/no column), attribute (a value is a column), record (each statement is a row, the latest in effect), link (a row between two individuals; a flag when one table holds two properties, and when the table's rows are candidates: the flag then says which candidate is stated), other (carried word for word), properties (her properties no pattern names, as rows, so the model can say whatever her ontology can: its ObjectField words the property, its FlagField says its values are individuals), pairs (candidate rows: every ordered pair of another table's rows; with StartField and EndField, only two rows that meet, the first one's end being the second one's start; with WholeField, only where the source table has the row running from the first one's start to the second one's end, which the candidate then links to), lineage (the link the family tree is drawn by: its subject stands a generation above its object), conclusion and contradiction (the computed flag that says so), pending (a count of conclusions the rounds did not reach), switch (a rule's switch), total (a count of the whole town), setting (a value of the world row the rules read; ObjectField names the field, which the ontology's world row has under the same name), street (a setting of the street's picture, held the same way), features (the catalog of what the street can draw: its FlagField names the column that holds each row's switch, a field of the world row), featureGroups, groups and pickLinks (the catalogs the pages group and relate the picks by), defined (a class the model works out; SwitchField is its switch on the world row), definitions (her properties as rows). A conclusion or a contradiction also names the rule that answers for it and the count that rolls it up. | — |
| Name | يطابق حقل «fact pattern ID» في السجل نفسه. | _The pattern's key._ |
| Kind | سمة معرّفة. | _things, portraits, class, attribute, record, link, other, properties, definitions, pairs, lineage, conclusion, contradiction, defined, pending, switch, total, setting, street, features, featureGroups, groups or pickLinks._ |
| Property | سمة معرّفة. | _Her property (or, for a switch, her rule; for a contradiction, the two properties that exclude each other)._ |
| Object Class | سمة معرّفة. | _For isA: the class._ |
| Wording | سمة معرّفة. | _The fact in words, between subject and object._ |
| Inverse Wording | سمة معرّفة. | _How the fact reads from its object's side, for a card that lists it there (South Park Elementary: is attended by Stan). Blank: the object's card does not list it._ |
| Table Name | سمة معرّفة. | _The table of this model that holds it._ |
| Subject Field | سمة معرّفة. | _The field holding the fact's subject. Blank: the row itself is the subject._ |
| Object Field | سمة معرّفة. | _The field holding the fact's object or value._ |
| Flag Field | سمة معرّفة. | _The yes/no field that says the fact is stated (class, link), switched on (record), concluded (conclusion) or contradicted (contradiction). Blank on a link: a row is a stated fact. On the features row: the column of the catalog that names each feature's switch, a field of the world row._ |
| In Effect Field | سمة معرّفة. | _For a record: the yes/no field that says this is the one in effect._ |
| Seq Field | سمة معرّفة. | _The field holding when it was stated (record, other), or the candidate's number (pairs)._ |
| Property Field | سمة معرّفة. | _For other facts: the field holding her property._ |
| Source Table | سمة معرّفة. | _For pairs: the table whose rows are paired._ |
| Start Field | سمة معرّفة. | _For pairs of rows that meet: the source table's field where a row starts._ |
| End Field | سمة معرّفة. | _For pairs of rows that meet: the source table's field where a row ends. Two rows are paired when the first one's end is the second one's start._ |
| Whole Field | سمة معرّفة. | _For pairs of rows that meet: the field of this table that links to the source row running from the first one's start to the second one's end. Where the source table has no such row there is no candidate._ |
| Rule | سمة معرّفة. | _For a conclusion or a contradiction: her rule that answers for it (the Property of that rule's switch)._ |
| Count Field | سمة معرّفة. | _For a conclusion or a contradiction: the field of Reasoning that counts it._ |
| Badge | سمة معرّفة. | _For a class (kind class or defined): the badge an individual wears on the town's graph beside a stop while the class holds of them, as the street draws it: student (a graduation cap), bus (goes to a big school: the bus takes them), big (a big school's BIG sign), empty (an empty building's EMPTY sign). Blank: no badge._ |
| Switch Field | سمة معرّفة. | _For a defined class: the field of the one world row (the switch rows' TableName) that switches the class on and off; the town's pop-up draws it as the class's checkbox, like a rule's._ |
| Axiom Column | سمة معرّفة. | _For a switch (a rule): the column of ERBTables or ERBFields the rule reads (InverseLabel, IsSymmetric, ChainOf, DomainClass, RangeClass, DisjointWith, SubPropertyOf, IsTransitive, SubClassOf), so a page can say which relationships a rule touches and which rules touch a relationship, from rows._ |
| Is Required | صحيح إذا تحقق أنّ نص فارغ. | _For a switch (a rule): a relationship whose axiom this rule's AxiomColumn reads is incomplete without the rule (Inverse: a child link without its parent link; Symmetric: a friend link only one way). Ticking such a relationship switches the rule on with it; a rule that only enriches (Subproperty, Transitive...) is not required._ |
| Rule Glyph | سمة معرّفة. | _For a switch (a rule): the one character drawn in front of the rule's line in the town's panel (⇄ inverse, ↔ symmetric, ⊂ subproperty, ∘ chain, ⊥ disjoint, ⁺ transitive, ⊑ subclass, ⇥ domain and range). A rule an AI adds names its own._ |
| Pick Group | سمة معرّفة. | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Is Addition | صحيح إذا تحقق أنّ نص فارغ. | _For a switch: TRUE for a rule this rebuild added. Her page has the five where it is FALSE._ |
| Sort Order | سمة معرّفة. | _Order of the patterns._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Kind | Property | Object Class | Wording | Inverse Wording | Table Name | Subject Field | Object Field | Flag Field | In Effect Field | Seq Field | Property Field | Source Table | Start Field | End Field | Whole Field | Rule | Count Field | Badge | Switch Field | Axiom Column | Is Required | Rule Glyph | Pick Group | Is Addition | Sort Order |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| individuals | things | — | — | — | — | Individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 1 |
| portraits | portraits | — | — | — | — | Portraits | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 2 |
| isA:Person | class | isA | Person | is a | — | Individuals | — | — | IsAssertedPerson | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 3 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Page Text** | The wording of this model's own pages in the South Park app (headings, button labels, hints). A page shows no word that is not a row here or a name in this rulebook. | — |
| Name | يطابق حقل «page text ID» في السجل نفسه. | _The text's key._ |
| Text | سمة معرّفة. | _The words._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Text |
|---|---|
| title | South Park, from the other side of the coin |
| lede | The same town as Talisman's explainer, said only as what it is: people, parenthoods, marriages, friendships and enrollments, as a rulebook. Each of her rules is a field, and everything that follows about each person is computed. Change anything here and her explainer, on the other side of the coin, changes with it. |
| engine-label | Computed by |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Table** | The Schema module's row per table, with what each table is in the ontology: the town model says here how rulebook-to-ontology reads it (as her ontology's classes, properties and facts). | — |
| Table Name | سمة معرّفة. | _The table this row is about._ |
| Ontology Role | سمة معرّفة. | _What the table is in the ontology: class, individuals, relationship, records, property or none (rulebook-to-ontology)._ |
| Pick Kind | سمة معرّفة. | _What this table is in the town's pop-up: relationship (a link between two individuals) or values (a property with a value, the one stated last current). Blank: not a pick._ |
| Ontology Label | سمة معرّفة. | _The class or property the table is in the ontology, and so its IRI._ |
| Subject Field | سمة معرّفة. | _For a relationship or records table: the field naming who the fact is about._ |
| Object Field | سمة معرّفة. | _For a relationship table: the field naming the other individual._ |
| Value Field | سمة معرّفة. | _For a records table: the field holding the value._ |
| Stated Field | سمة معرّفة. | _A yes/no field: a row is a stated fact only when it is TRUE._ |
| Current by | سمة معرّفة. | _A records table's stored field that orders a subject's records: of the rows switched on, only each subject's greatest is in effect, so a value that was replaced is not stated in the ontology._ |
| Inverse Label | سمة معرّفة. | _The property read from the other end (owl:inverseOf)._ |
| Inverse Stated Field | سمة معرّفة. | _A yes/no field: the row is stated as the inverse property when it is TRUE._ |
| Is Symmetric | صحيح إذا تحقق أنّ نص فارغ. | _The relationship holds both ways (owl:SymmetricProperty)._ |
| Is Transitive | صحيح إذا تحقق أنّ نص فارغ. | _The relationship carries through (owl:TransitiveProperty)._ |
| Sub Property of | سمة معرّفة. | _The broader property (rdfs:subPropertyOf)._ |
| Disjoint With | سمة معرّفة. | _A property that never links the same pair (owl:propertyDisjointWith)._ |
| Chain of | سمة معرّفة. | _The two properties whose chain gives this one (owl:propertyChainAxiom), comma-separated._ |
| Domain Class | سمة معرّفة. | _The class of what the property is said of (rdfs:domain)._ |
| Range Class | سمة معرّفة. | _The class of what the property links to (rdfs:range)._ |
| Is Irreflexive | صحيح إذا تحقق أنّ نص فارغ. | _rulebook-to-ontology column IsIrreflexive._ |
| Is Asymmetric | صحيح إذا تحقق أنّ نص فارغ. | _rulebook-to-ontology column IsAsymmetric._ |
| Rows are Distinct | صحيح إذا تحقق أنّ نص فارغ. | _rulebook-to-ontology column RowsAreDistinct._ |

<details open>
<summary>بيانات توضيحية</summary>

| Table Name | Ontology Role | Pick Kind | Ontology Label | Subject Field | Object Field | Value Field | Stated Field | Current by | Inverse Label | Inverse Stated Field | Is Symmetric | Is Transitive | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class | Is Irreflexive | Is Asymmetric | Rows are Distinct |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Parenthoods | relationship | relationship | isParentOf | Parent | Child | — | IsStatedAsParentOf | — | isChildOf | IsStatedAsChildOf | — | — | isAncestorOf | isSpouseOf | — | — | — | true | true | — |
| Marriages | relationship | relationship | isSpouseOf | PartnerA | PartnerB | — | — | — | — | — | true | — | — | — | — | — | — | true | — | — |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Field** | The Schema module's row per field, with what each field is in the ontology, where the structure does not say it. | — |
| ERB Table | سمة معرّفة. | _The table of the field._ |
| Field Name | سمة معرّفة. | _The field this row is about._ |
| Ontology Role | سمة معرّفة. | _What the field is in the ontology: property, type, label, seeAlso or none (rulebook-to-ontology)._ |
| Pick Kind | سمة معرّفة. | _What this field is in the town's pop-up, when it is one of the things a reader can pick: rule (the switch of one of her rules or ours), defined (a class the town works out: a calculated field with its OWL definition on this row), or setting (a value the rules read). Blank: not a pick. The pop-up's picks are these rows and the ERBTables rows with a PickKind, never a list in code._ |
| Ontology Note | سمة معرّفة. | _For a defined field the OWL does not carry: why, in one sentence. Shown in the field's hover._ |
| Ontology Label | سمة معرّفة. | _The property the field is in the ontology, and so its IRI._ |
| Type of | سمة معرّفة. | _For a type field: the class a TRUE value says the individual belongs to._ |
| Value Field | سمة معرّفة. | _For a seeAlso link: the field of the linked row holding the page._ |
| Sub Class of | سمة معرّفة. | _For a type field: the class its class is a kind of (rdfs:subClassOf)._ |
| Intersection of | سمة معرّفة. | _rulebook-to-ontology column IntersectionOf._ |
| On Property | سمة معرّفة. | _rulebook-to-ontology column OnProperty._ |
| On Inverse | صحيح إذا تحقق أنّ نص فارغ. | _rulebook-to-ontology column OnInverse._ |
| Has Value | سمة معرّفة. | _rulebook-to-ontology column HasValue._ |
| Some Values From | سمة معرّفة. | _rulebook-to-ontology column SomeValuesFrom._ |
| Min Count From | سمة معرّفة. | _rulebook-to-ontology column MinCountFrom: at least the number in this stored field of a one-row settings table (written in OWL as at least that number)._ |
| On Class | سمة معرّفة. | _rulebook-to-ontology column OnClass._ |
| Disjoint Classes | سمة معرّفة. | _rulebook-to-ontology column DisjointClasses: classes this field's class shares no member with._ |
| Include | صحيح إذا تحقق أنّ نص فارغ. | _Whether the field is conceptual: part of the town as an ontology, and so in the OWL and every export. A field with no row here, or whose row does not say TRUE, is administrative (a label for the page, a count for a card, the scaffolding of a rule) and is left out._ |

<details open>
<summary>بيانات توضيحية</summary>

| ERB Table | Field Name | Ontology Role | Pick Kind | Ontology Note | Ontology Label | Type of | Value Field | Sub Class of | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count From | On Class | Disjoint Classes | Include |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Individuals | IsAssertedPerson | type | — | — | — | Person | — | — | — | — | — | — | — | — | — | School | true |
| Individuals | IsAssertedSchool | type | — | — | — | School | — | — | — | — | — | — | — | — | — | — | true |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | سمة معرّفة. | _The vocabulary's name._ |
| Namespace | سمة معرّفة. | _The IRI every term of the vocabulary starts with._ |
| Homepage | سمة معرّفة. | _Where the vocabulary is described._ |
| Sort Order | سمة معرّفة. | _Position in the list._ |
| Omits Ontology Header | صحيح إذا تحقق أنّ نص فارغ. | _TRUE when the vocabulary's published model has no owl:Ontology header, so the town's copy of it (rulebook-to-ontology -p profile=exact-source) has none either._ |
| Omits Labels | صحيح إذا تحقق أنّ نص فارغ. | _TRUE when the published model gives its terms no rdfs:label, so the town's copy of it gives none._ |
| Omits Individual Declarations | صحيح إذا تحقق أنّ نص فارغ. | _TRUE when the published model types its individuals by their class without declaring them owl:NamedIndividual, so the town's copy declares none._ |

<details open>
<summary>بيانات توضيحية</summary>

| Label | Namespace | Homepage | Sort Order | Omits Ontology Header | Omits Labels | Omits Individual Declarations |
|---|---|---|---|---|---|---|
| Jessica Talisman's explainer model | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/ | 1 | true | true | true |
| Schema.org | https://schema.org/ | https://schema.org/ | 2 | false | false | false |
| FOAF (Friend of a Friend) | http://xmlns.com/foaf/0.1/ | http://xmlns.com/foaf/spec/ | 3 | false | false | false |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | سمة معرّفة. | _The class or individual of the ontology this links, by its name in the ontology (a class is a type field's TypeOf; an individual an Individuals row)._ |
| Property | سمة معرّفة. | _The property of the ontology this links, by its name in the ontology (a relationship table's or a field's OntologyLabel)._ |
| Relation | سمة معرّفة. | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | سمة معرّفة. | _The outside vocabulary._ |
| Local Name | سمة معرّفة. | _The outside term's name within its vocabulary._ |
| Sort Order | سمة معرّفة. | _Position in the list._ |

<details open>
<summary>بيانات توضيحية</summary>

| Thing | Property | Relation | Local Name | Sort Order |
|---|---|---|---|---|
| Person | — | is | Person | 1 |
| School | — | is | School | 2 |
| Stan | — | is | Stan | 3 |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **World Case** | Cases that show the town read in the open world (OWL 2 RL) and in the closed world (SHACL over the rows in hand), each on a copy of the town with its Edits made. | — |
| Title | سمة معرّفة. | _The case in a few words._ |
| Question | سمة معرّفة. | _What is asked of the town._ |
| Edits | سمة معرّفة. | _The change made to a copy of the town before both readings are taken, as JSON: [{op: insert \| patch \| remove, table, key, values}]. Empty: the town as it is._ |
| Open World Says | سمة معرّفة. | _What the open-world reading (OWL 2 RL over the town as an ontology) answers, in plain words._ |
| Closed World Says | سمة معرّفة. | _What the closed-world reading (SHACL, or a query over the rows in hand) answers, in plain words._ |
| Lesson | سمة معرّفة. | _Why the two differ, or why they agree._ |
| Sort Order | سمة معرّفة. | _The order the cases are shown in._ |

<details open>
<summary>بيانات توضيحية</summary>

| Title | Question | Edits | Open World Says | Closed World Says | Lesson | Sort Order |
|---|---|---|---|---|---|---|
| A school nobody said was a school | Say Stan is a Student. Is South Park Elementary, which he attends, a school? | [{"op": "patch", "table": "Individuals", "key": "Stan", "values": {"IsAssertedStudent": true}}] | Yes. attends has the range School, so whatever Stan attends is a school. | Not as stated: the shapes check that what a Student attends is a School, and nothing states it of South Park Elementary. (In the town as it is, nobody is stated to be a Student, so that check has nobody to look at: Student is concluded, from attends.) | The same range is a conclusion in the open world and a check in the closed one. After the conclusion is added, the check passes. | 1 |
| Absence is not a no | Is Kyle an only child? | — | Not known. Nothing states or concludes a sibling of Kyle, and nothing follows from a fact being absent. | Yes, of the rows in hand: Kyle has no parent row, so a count of his siblings is 0. | A count over the rows in hand answers for the data, not for the world. The ontology never turns "not stated" into "false". | 2 |
| A new grade replaces the old one | What if Stan is put in grade 6? | [{"op": "insert", "table": "GradeLevelRecords", "values": {"GradeLevelRecordId": "Stan\|hasGradeLevel\|case-6", "Individual": "Stan", "GradeLevel": 6, "StatedSeq": 999, "IsOn": true, "Reasoning": "south-park"}}] | Stan has grade 6, and his earlier grade is no longer stated: the town writes a person's latest grade only (the model says so). That choice is made when the town is written out; the reasoner itself only adds. | One current grade per person, so the check passes. | Which value is current is a policy of the data you keep, applied before anything is reasoned over. Inside the ontology nothing is ever taken back, and one current value stays a check (sh:maxCount 1), never an OWL axiom. | 3 |

</details>

## 2 أنواع الحقائق

- كل سجل «**individual**» يجوز أن يشير إلى سجل «**portrait**» واحد
- كل سجل «**parenthood**» يشير إلى سجل «**individual**» واحد فقط
- كل سجل «**marriage**» يشير إلى سجل «**individual**» واحد فقط
- كل سجل «**friendship**» يشير إلى سجل «**individual**» واحد فقط
- كل سجل «**enrollment**» يشير إلى سجل «**individual**» واحد فقط
- كل سجل «**grandparenthood**» يشير إلى سجل «**parenthood**» واحد فقط
- كل سجل «**ancestry**» يشير إلى سجل «**individual**» واحد فقط
- كل سجل «**ancestry path**» يشير إلى سجل «**ancestry**» واحد فقط
- كل سجل «**grade level record**» يشير إلى سجل «**individual**» واحد فقط
- كل سجل «**role record**» يشير إلى سجل «**individual**» واحد فقط
- كل سجل «**street feature**» يجوز أن يشير إلى سجل «**street feature group**» واحد
- كل سجل «**vocabulary link**» يشير إلى سجل «**vocabulary**» واحد فقط

## 3 القواعد التشغيلية

_القواعد التشغيلية تبيّن ما **يوجبه** العمل وما **يحظره** وما يوصي به (**ينبغي أن**).
القواعد البنيوية مصدرها الحقول الإلزامية والمفاتيح الأجنبية؛ أما القواعد الدلالية فمصدرها
جدول Constraints، وتستند كل قاعدة منها إلى قيمة منطقية يحسبها دفتر القواعد أصلًا
(ويُشار إليها بالرمز DR-N في القواعد التعريفية أدناه)._

### القيود البنيوية (من المخطط)

- في كل سجل «reasoning»، **يجب أن** تُحدّد قيمة حقل «label»، وحقل «big school min size»، وحقل «street speed»، وأن يُسجّل ما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «closed»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on»، وما إذا كان مصنّفًا على أنه «on».
- في كل سجل «portrait»، **يجب أن** تُحدّد قيمة حقل «display name»، وحقل «page»، وحقل «image»، وحقل «sort order».
- **يجب أن** يشير كل سجل «individual» إلى سجل «reasoning» واحد فقط.
- في كل سجل «individual»، **يجب أن** تُحدّد قيمة حقل «label» وحقل «sort order»، وأن يُسجّل ما إذا كان مصنّفًا على أنه «asserted person»، وما إذا كان مصنّفًا على أنه «asserted school»، وما إذا كان مصنّفًا على أنه «asserted student».
- **يجب أن** يشير كل سجل «parenthood» إلى سجل «reasoning» واحد فقط.
- **يجب أن** يشير كل سجل «parenthood» إلى سجل «individual» واحد فقط عبر حقل «parent».
- **يجب أن** يشير كل سجل «parenthood» إلى سجل «individual» واحد فقط عبر حقل «child».
- في كل سجل «parenthood»، **يجب أن** يُسجّل ما إذا كان مصنّفًا على أنه «stated as parent of» وما إذا كان مصنّفًا على أنه «stated as child of».
- **يجب أن** يشير كل سجل «marriage» إلى سجل «reasoning» واحد فقط.
- **يجب أن** يشير كل سجل «marriage» إلى سجل «individual» واحد فقط عبر حقل «partner a».
- **يجب أن** يشير كل سجل «marriage» إلى سجل «individual» واحد فقط عبر حقل «partner b».
- **يجب أن** يشير كل سجل «friendship» إلى سجل «reasoning» واحد فقط.
- **يجب أن** يشير كل سجل «friendship» إلى سجل «individual» واحد فقط عبر حقل «friend a».
- **يجب أن** يشير كل سجل «friendship» إلى سجل «individual» واحد فقط عبر حقل «friend b».
- **يجب أن** يشير كل سجل «enrollment» إلى سجل «reasoning» واحد فقط.
- **يجب أن** يشير كل سجل «enrollment» إلى سجل «individual» واحد فقط عبر حقل «student».
- **يجب أن** يشير كل سجل «enrollment» إلى سجل «individual» واحد فقط عبر حقل «school».
- **يجب أن** يشير كل سجل «grandparenthood» إلى سجل «reasoning» واحد فقط.
- **يجب أن** يشير كل سجل «grandparenthood» إلى سجل «parenthood» واحد فقط عبر حقل «upper link».
- **يجب أن** يشير كل سجل «grandparenthood» إلى سجل «parenthood» واحد فقط عبر حقل «lower link».
- في كل سجل «grandparenthood»، **يجب أن** تُحدّد قيمة حقل «path number».
- **يجب أن** يشير كل سجل «ancestry» إلى سجل «reasoning» واحد فقط.
- **يجب أن** يشير كل سجل «ancestry» إلى سجل «individual» واحد فقط عبر حقل «ancestor».
- **يجب أن** يشير كل سجل «ancestry» إلى سجل «individual» واحد فقط عبر حقل «descendant».
- في كل سجل «ancestry»، **يجب أن** تُحدّد قيمة حقل «pair number»، وأن يُسجّل ما إذا كان مصنّفًا على أنه «stated».
- **يجب أن** يشير كل سجل «ancestry path» إلى سجل «reasoning» واحد فقط.
- **يجب أن** يشير كل سجل «ancestry path» إلى سجل «ancestry» واحد فقط عبر حقل «upper».
- **يجب أن** يشير كل سجل «ancestry path» إلى سجل «ancestry» واحد فقط عبر حقل «lower».
- **يجب أن** يشير كل سجل «ancestry path» إلى سجل «ancestry» واحد فقط عبر حقل «whole».
- في كل سجل «ancestry path»، **يجب أن** تُحدّد قيمة حقل «path number».
- **يجب أن** يشير كل سجل «grade level record» إلى سجل «reasoning» واحد فقط.
- **يجب أن** يشير كل سجل «grade level record» إلى سجل «individual» واحد فقط.
- في كل سجل «grade level record»، **يجب أن** تُحدّد قيمة حقل «grade level» وحقل «stated seq»، وأن يُسجّل ما إذا كان مصنّفًا على أنه «on».
- **يجب أن** يشير كل سجل «role record» إلى سجل «reasoning» واحد فقط.
- **يجب أن** يشير كل سجل «role record» إلى سجل «individual» واحد فقط.
- في كل سجل «role record»، **يجب أن** تُحدّد قيمة حقل «role» وحقل «stated seq»، وأن يُسجّل ما إذا كان مصنّفًا على أنه «on».
- **يجب أن** يشير كل سجل «other fact» إلى سجل «reasoning» واحد فقط.
- في كل سجل «other fact»، **يجب أن** تُحدّد قيمة حقل «subject»، وحقل «property»، وحقل «object text»، وحقل «stated seq».
- **يجب أن** يشير كل سجل «other property» إلى سجل «reasoning» واحد فقط.
- في كل سجل «other property»، **يجب أن** تُحدّد قيمة حقل «label»، وحقل «property kind»، وحقل «sort order»، وأن يُسجّل ما إذا كان حائزًا على «one current value».
- **يجب أن** يشير كل سجل «property definition» إلى سجل «reasoning» واحد فقط.
- في كل سجل «property definition»، **يجب أن** تُحدّد قيمة حقل «label» وحقل «sort order»، وأن يُسجّل ما إذا كان مصنّفًا على أنه «defined».
- في كل سجل «pick group»، **يجب أن** تُحدّد قيمة حقل «label»، وحقل «description»، وحقل «sort order».
- في كل سجل «pick link»، **يجب أن** تُحدّد قيمة حقل «from pick»، وحقل «relation»، وحقل «to pick»، وأن يُسجّل ما إذا كان مصنّفًا على أنه «required».
- **يجب أن** يشير كل سجل «street feature» إلى سجل «reasoning» واحد فقط.
- في كل سجل «street feature»، **يجب أن** تُحدّد قيمة حقل «label»، وحقل «description»، وحقل «switch field»، وحقل «sort order».
- في كل سجل «street feature group»، **يجب أن** تُحدّد قيمة حقل «label»، وحقل «description»، وحقل «sort order».
- في كل سجل «fact pattern»، **يجب أن** تُحدّد قيمة حقل «kind»، وحقل «table name»، وحقل «sort order»، وأن يُسجّل ما إذا كان مصنّفًا على أنه «addition».
- في كل سجل «page text»، **يجب أن** تُحدّد قيمة حقل «text».
- في كل سجل «vocabulary»، **يجب أن** تُحدّد قيمة حقل «label»، وحقل «namespace»، وحقل «sort order»، وأن يُسجّل ما إذا كان موسومًا بعلامة «omits ontology header»، وما إذا كان موسومًا بعلامة «omits labels»، وما إذا كان موسومًا بعلامة «omits individual declarations».
- **يجب أن** يشير كل سجل «vocabulary link» إلى سجل «vocabulary» واحد فقط.
- في كل سجل «vocabulary link»، **يجب أن** تُحدّد قيمة حقل «relation»، وحقل «local name»، وحقل «sort order».

## 4 القواعد التعريفية

_جميع العبارات تعبّر عن حقيقة في مجال العمل؛ فهي ليست إجراءات ولا أوامر.
يُتجنّب التعبير «إذا وفقط إذا» ويُستعمل «فقط إذا»، حتى لا تُحسب الضرورة في اتجاه واحد تكافؤًا.
وتدل شارة **⚠︎ آلي** على قاعدة صياغتها الحتمية أمينة لكنها متكلّفة —
فهي إشارة إلى إعادة صياغة اختيارية لاحقة، لا إلى عيب._

| المعرّف | القاعدة التصريحية |
|----|------------------|
| **DR-1 Name** | حقل «name» في سجل «reasoning» يطابق حقل «label» في السجل نفسه. |
| **DR-2 Count of People** | حقل «count of people» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «person». |
| **DR-3 Count of Schools** | حقل «count of schools» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «school». |
| **DR-4 Count of Stated Parent of** | حقل «count of stated parent of» في سجل «reasoning» هو عدد سجلات «parenthoods» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «stated as parent of». |
| **DR-5 Count of Stated Child of** | حقل «count of stated child of» في سجل «reasoning» هو عدد سجلات «parenthoods» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «stated as child of». |
| **DR-6 Count of Stated Marriages** | حقل «count of stated marriages» في سجل «reasoning» هو عدد سجلات «marriages» المرتبطة بسجل «reasoning». |
| **DR-7 Count of Stated Friendships** | حقل «count of stated friendships» في سجل «reasoning» هو عدد سجلات «friendships» المرتبطة بسجل «reasoning». |
| **DR-8 Count of Stated Enrollments** | حقل «count of stated enrollments» في سجل «reasoning» هو عدد سجلات «enrollments» المرتبطة بسجل «reasoning». |
| **DR-9 Count of Stated Individual Facts** | حقل «count of stated individual facts» في سجل «reasoning» هو مجموع قيم حقل «stated fact count» عبر سجلات «individuals» المرتبطة بسجل «reasoning». |
| **DR-10 Count of Current Grade Levels** | حقل «count of current grade levels» في سجل «reasoning» هو عدد سجلات «grade level records» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «current». |
| **DR-11 Count of Current Roles** | حقل «count of current roles» في سجل «reasoning» هو عدد سجلات «role records» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «current». |
| **DR-12 Count of Other Facts** | حقل «count of other facts» في سجل «reasoning» هو عدد سجلات «other facts» المرتبطة بسجل «reasoning». |
| **DR-13 Count of Stated Ancestries** | حقل «count of stated ancestries» في سجل «reasoning» هو عدد سجلات «ancestries» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «stated». |
| **DR-14 Count of Stated Facts** | حقل «count of stated facts» في سجل «reasoning» يُحسب على النحو الآتي: حقل «count of stated parent of» زائد حقل «count of stated child of» زائد حقل «count of stated marriages» زائد حقل «count of stated friendships» زائد حقل «count of stated enrollments» زائد حقل «count of stated ancestries» زائد حقل «count of stated individual facts» زائد حقل «count of current grade levels» زائد حقل «count of current roles» زائد حقل «count of other facts». |
| **DR-15 Count of Child of Conclusions** | حقل «count of child of conclusions» في سجل «reasoning» هو عدد سجلات «parenthoods» المرتبطة بسجل «reasoning» التي تحمل علامة «child of is concluded». |
| **DR-16 Count of Parent of Conclusions** | حقل «count of parent of conclusions» في سجل «reasoning» هو عدد سجلات «parenthoods» المرتبطة بسجل «reasoning» التي تحمل علامة «parent of is concluded». |
| **DR-17 Count of Mirrored Marriages** | حقل «count of mirrored marriages» في سجل «reasoning» هو عدد سجلات «marriages» المرتبطة بسجل «reasoning» التي تحمل علامة «mirror is concluded». |
| **DR-18 Count of Mirrored Friendships** | حقل «count of mirrored friendships» في سجل «reasoning» هو عدد سجلات «friendships» المرتبطة بسجل «reasoning» التي تحمل علامة «mirror is concluded». |
| **DR-19 Count of Mirrored Other Facts** | حقل «count of mirrored other facts» في سجل «reasoning» هو عدد سجلات «other facts» المرتبطة بسجل «reasoning» التي تحمل علامة «mirror is concluded». |
| **DR-20 Count of Grandparent Conclusions** | حقل «count of grandparent conclusions» في سجل «reasoning» هو عدد سجلات «grandparenthoods» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «concluded». |
| **DR-21 Count of Person Conclusions** | حقل «count of person conclusions» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «person concluded». |
| **DR-22 Count of Student Conclusions** | حقل «count of student conclusions» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «student concluded». |
| **DR-23 Count of School Conclusions** | حقل «count of school conclusions» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «school concluded». |
| **DR-24 Count of Ancestors From Parenthoods** | حقل «count of ancestors from parenthoods» في سجل «reasoning» هو عدد سجلات «ancestries» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «concluded from parenthood». |
| **DR-25 Count of Ancestors Through Others** | حقل «count of ancestors through others» في سجل «reasoning» هو عدد سجلات «ancestries» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «concluded through others». |
| **DR-26 Count of Conclusions** | حقل «count of conclusions» في سجل «reasoning» يُحسب على النحو الآتي: حقل «count of child of conclusions» زائد حقل «count of parent of conclusions» زائد حقل «count of mirrored marriages» زائد حقل «count of mirrored friendships» زائد حقل «count of grandparent conclusions» زائد حقل «count of ancestors from parenthoods» زائد حقل «count of ancestors through others» زائد حقل «count of person conclusions» زائد حقل «count of student conclusions» زائد حقل «count of school conclusions» زائد حقل «count of mirrored other facts». |
| **DR-27 Count of Contradictions** | حقل «count of contradictions» في سجل «reasoning» هو عدد سجلات «parenthoods» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «contradiction». |
| **DR-28 Count of Person Schools** | حقل «count of person schools» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «person and school». |
| **DR-29 Count of Axiom Violations** | حقل «count of axiom violations» في سجل «reasoning» يُحسب على النحو الآتي: حقل «count of self parenthoods» زائد حقل «count of reversed parenthoods» زائد حقل «count of self marriages» زائد حقل «count of self friendships» زائد حقل «count of person schools». |
| **DR-30 Count of Self Friendships** | حقل «count of self friendships» في سجل «reasoning» هو عدد سجلات «friendships» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «self link». |
| **DR-31 Count of Self Marriages** | حقل «count of self marriages» في سجل «reasoning» هو عدد سجلات «marriages» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «self link». |
| **DR-32 Count of Reversed Parenthoods** | حقل «count of reversed parenthoods» في سجل «reasoning» هو عدد سجلات «parenthoods» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «reversed». |
| **DR-33 Count of Self Parenthoods** | حقل «count of self parenthoods» في سجل «reasoning» هو عدد سجلات «parenthoods» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «self link». |
| **DR-34 Count of Big Schools** | حقل «count of big schools» في سجل «reasoning» هو عدد سجلات «individuals» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «big school». |
| **DR-35 Is Consistent** | يُصنّف سجل «reasoning» على أنه «consistent» إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «count of contradictions» يساوي 0 وحقل «count of axiom violations» يساوي 0. |
| **DR-36 Count of Pending Ancestries** | حقل «count of pending ancestries» في سجل «reasoning» هو عدد سجلات «ancestries» المرتبطة بسجل «reasoning» التي تُصنّف على أنها «pending». |
| **DR-37 Count of Defined Grandparent** | حقل «count of defined grandparent» في سجل «reasoning» هو مجموع قيم حقل «grandparent defined unit» عبر سجلات «property definitions» المرتبطة بسجل «reasoning». |
| **DR-38 Grandparent is Defined** | يوسم سجل «reasoning» بعلامة «grandparent is defined» إذا تحقق أنّ حقل «count of defined grandparent» أكبر من 0. |
| **DR-39 Count of Defined Ancestor** | حقل «count of defined ancestor» في سجل «reasoning» هو مجموع قيم حقل «ancestor defined unit» عبر سجلات «property definitions» المرتبطة بسجل «reasoning». |
| **DR-40 Ancestor is Defined** | يوسم سجل «reasoning» بعلامة «ancestor is defined» إذا تحقق أنّ حقل «count of defined ancestor» أكبر من 0. |
| **DR-41 Is Complete** | يُصنّف سجل «reasoning» على أنه «complete» إذا تحقق أنّ حقل «count of pending ancestries» يساوي 0. |
| **DR-42 Summary** | حقل «summary» في سجل «reasoning» يُحسب على النحو الآتي: حقل «count of stated facts»، ثم « stated facts, »، ثم حقل «count of conclusions»، ثم « conclusions, »، ثم حقل «count of contradictions»، ثم « contradictions». |
| **DR-43 Name** | حقل «name» في سجل «portrait» يطابق حقل «display name» في السجل نفسه. |
| **DR-44 Name** | حقل «name» في سجل «individual» يطابق حقل «label» في السجل نفسه. |
| **DR-45 Portrait Image** | حقل «portrait image» في سجل «individual» مأخوذ من السجل المرتبط به عبر حقل «portrait». |
| **DR-46 Portrait Name** | حقل «portrait name» في سجل «individual» يأخذ قيمة حقل «display name» من السجل المرتبط به عبر حقل «portrait». |
| **DR-47 Portrait Page** | حقل «portrait page» في سجل «individual» مأخوذ من السجل المرتبط به عبر حقل «portrait». |
| **DR-48 Symmetric is on** | حقل «symmetric is on» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-49 Domain Range is on** | حقل «domain range is on» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-50 Subclass is on** | حقل «subclass is on» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-51 Has Age** | يُعدّ سجل «individual» حائزًا على «age» إذا تحقق أنّ حقل «age» له قيمة. |
| **DR-52 Stated Fact Count** | حقل «stated fact count» في سجل «individual» يُحسب على النحو الآتي: عدد ما يتحقق من الشروط الآتية: علامة «asserted person» مفعّلة، وعلامة «asserted student» مفعّلة، وعلامة «asserted school» مفعّلة، وعلامة «age» مفعّلة. |
| **DR-53 Count of Grade Level Records** | حقل «count of grade level records» في سجل «individual» هو عدد سجلات «grade level records» المرتبطة بسجل «individual». |
| **DR-54 Latest Grade Level Seq** | حقل «latest grade level seq» في سجل «individual» هو أكبر قيم حقل «stated seq» عبر سجلات «grade level records» المرتبطة بسجل «individual». |
| **DR-55 Latest Grade Level Record** | حقل «latest grade level record» في سجل «individual» يتحدد وفق ترتيب الأولوية الآتي:<br>1. «individual ID»، ثم «|hasGradeLevel|»، ثم حقل «latest grade level seq»، إذا تحقق أنّ حقل «count of grade level records» أكبر من 0؛<br>2. نص فارغ، في سائر الحالات. |
| **DR-56 Has Grade Level** | حقل «has grade level» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «latest grade level record» مصنّفًا على أنه «on». |
| **DR-57 Current Grade Level Record** | حقل «current grade level record» في سجل «individual» يتحدد وفق ترتيب الأولوية الآتي:<br>1. حقل «latest grade level record»، إذا تحقق أنّ علامة «grade level» مفعّلة؛<br>2. نص فارغ، في سائر الحالات. |
| **DR-58 Grade Level** | حقل «grade level» في سجل «individual» مأخوذ من السجل المرتبط به عبر حقل «current grade level record». |
| **DR-59 Count of Role Records** | حقل «count of role records» في سجل «individual» هو عدد سجلات «role records» المرتبطة بسجل «individual». |
| **DR-60 Latest Role Seq** | حقل «latest role seq» في سجل «individual» هو أكبر قيم حقل «stated seq» عبر سجلات «role records» المرتبطة بسجل «individual». |
| **DR-61 Latest Role Record** | حقل «latest role record» في سجل «individual» يتحدد وفق ترتيب الأولوية الآتي:<br>1. «individual ID»، ثم «|hasRole|»، ثم حقل «latest role seq»، إذا تحقق أنّ حقل «count of role records» أكبر من 0؛<br>2. نص فارغ، في سائر الحالات. |
| **DR-62 Has Role** | حقل «has role» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «latest role record» مصنّفًا على أنه «on». |
| **DR-63 Current Role Record** | حقل «current role record» في سجل «individual» يتحدد وفق ترتيب الأولوية الآتي:<br>1. حقل «latest role record»، إذا تحقق أنّ علامة «role» مفعّلة؛<br>2. نص فارغ، في سائر الحالات. |
| **DR-64 Role** | حقل «role» في سجل «individual» مأخوذ من السجل المرتبط به عبر حقل «current role record». |
| **DR-65 School Count** | حقل «school count» في سجل «individual» هو عدد سجلات «enrollments» المرتبطة بسجل «individual». |
| **DR-66 Student Count** | حقل «student count» في سجل «individual» هو عدد سجلات «enrollments» المرتبطة بسجل «individual». |
| **DR-67 Has Student Evidence** | يُعدّ سجل «individual» حائزًا على «student evidence» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: حقل «school count» أكبر من 0، أو علامة «grade level» مفعّلة، أو علامة «role» مفعّلة. |
| **DR-68 Is Student by Domain** | يُصنّف سجل «individual» على أنه «student by domain» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «domain range is on» مفعّلة وعلامة «student evidence» مفعّلة. |
| **DR-69 Is Student** | يُصنّف سجل «individual» على أنه «student» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «asserted student» مفعّلة أو علامة «student by domain» مفعّلة. |
| **DR-70 Is Student Concluded** | يُصنّف سجل «individual» على أنه «student concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «student by domain» مفعّلة وعلامة «asserted student» غير مفعّلة. |
| **DR-71 Is Person by Subclass** | يُصنّف سجل «individual» على أنه «person by subclass» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «subclass is on» مفعّلة وعلامة «student» مفعّلة. |
| **DR-72 Is Person** | يُصنّف سجل «individual» على أنه «person» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «asserted person» مفعّلة أو علامة «person by subclass» مفعّلة. |
| **DR-73 Is Person Concluded** | يُصنّف سجل «individual» على أنه «person concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «person by subclass» مفعّلة وعلامة «asserted person» غير مفعّلة. |
| **DR-74 Is School by Range** | يُصنّف سجل «individual» على أنه «school by range» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «domain range is on» مفعّلة وحقل «student count» أكبر من 0. |
| **DR-75 Is School** | يُصنّف سجل «individual» على أنه «school» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «asserted school» مفعّلة أو علامة «school by range» مفعّلة. |
| **DR-76 Is School Concluded** | يُصنّف سجل «individual» على أنه «school concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «school by range» مفعّلة وعلامة «asserted school» غير مفعّلة. |
| **DR-77 Classes** | حقل «classes» في سجل «individual» يتحدد وفق ترتيب الأولوية الآتي:<br>1. «Person, Student, School» إذا تحقق أنّ علامة «school» مفعّلة، وفي سائر الحالات «Person, Student» إذا تحقق أنّ علامة «student» مفعّلة، وفي سائر الحالات «Person, School» إذا تحقق أنّ علامة «school» مفعّلة، وفي سائر الحالات «Person»، إذا تحقق أنّ علامة «person» مفعّلة؛<br>2. «Student, School» إذا تحقق أنّ علامة «school» مفعّلة، وفي سائر الحالات «Student»، إذا تحقق أنّ علامة «student» مفعّلة؛<br>3. «School»، إذا تحقق أنّ علامة «school» مفعّلة؛<br>4. نص فارغ، في سائر الحالات. |
| **DR-78 Child Count** | حقل «child count» في سجل «individual» هو عدد سجلات «parenthoods» المرتبطة بسجل «individual» التي تحمل علامة «parent of holds». |
| **DR-79 Parent Count** | حقل «parent count» في سجل «individual» هو عدد سجلات «parenthoods» المرتبطة بسجل «individual» التي تحمل علامة «child of holds». |
| **DR-80 Grandchild Count** | حقل «grandchild count» في سجل «individual» هو عدد سجلات «grandparenthoods» المرتبطة بسجل «individual» التي تُصنّف على أنها «concluded». |
| **DR-81 Grandparent Count** | حقل «grandparent count» في سجل «individual» هو عدد سجلات «grandparenthoods» المرتبطة بسجل «individual» التي تُصنّف على أنها «concluded». |
| **DR-82 Descendant Count** | حقل «descendant count» في سجل «individual» هو عدد سجلات «ancestries» المرتبطة بسجل «individual» التي تحقق شرط «holds». |
| **DR-83 Ancestor Count** | حقل «ancestor count» في سجل «individual» هو عدد سجلات «ancestries» المرتبطة بسجل «individual» التي تحقق شرط «holds». |
| **DR-84 Stated Spouse Count** | حقل «stated spouse count» في سجل «individual» هو عدد سجلات «marriages» المرتبطة بسجل «individual». |
| **DR-85 Mirrored Spouse Count** | حقل «mirrored spouse count» في سجل «individual» هو عدد سجلات «marriages» المرتبطة بسجل «individual» التي تحمل علامة «mirror is concluded». |
| **DR-86 Spouse Count** | حقل «spouse count» في سجل «individual» يُحسب على النحو الآتي: حقل «stated spouse count» زائد حقل «mirrored spouse count». |
| **DR-87 Stated Friend Count** | حقل «stated friend count» في سجل «individual» هو عدد سجلات «friendships» المرتبطة بسجل «individual». |
| **DR-88 Mirrored Friend Count** | حقل «mirrored friend count» في سجل «individual» هو عدد سجلات «friendships» المرتبطة بسجل «individual» التي تحمل علامة «mirror is concluded». |
| **DR-89 Friend Count** | حقل «friend count» في سجل «individual» يُحسب على النحو الآتي: حقل «stated friend count» زائد حقل «mirrored friend count». |
| **DR-90 Big School Min Size** | حقل «big school min size» في سجل «individual» مأخوذ من السجل المرتبط به عبر حقل «reasoning». |
| **DR-91 Is Big School** | يُصنّف سجل «individual» على أنه «big school» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «school» مفعّلة وحقل «student count» لا يقل عن حقل «big school min size». |
| **DR-92 Is Empty Building** | يُصنّف سجل «individual» على أنه «empty building» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «school» مفعّلة وحقل «student count» يساوي 0. |
| **DR-93 Big School Enrollment Count** | حقل «big school enrollment count» في سجل «individual» هو عدد سجلات «enrollments» المرتبطة بسجل «individual» التي تحمل علامة «school is big». |
| **DR-94 Attends Big School** | يُعدّ سجل «individual» محققًا لشرط «attends big school» إذا تحقق أنّ حقل «big school enrollment count» أكبر من 0. |
| **DR-95 Is Person and School** | يُصنّف سجل «individual» على أنه «person and school» إذا تحقق أنّ جميع الشروط الآتية متحققة: واحد على الأقل من الشروط الآتية متحقق: علامة «person» مفعّلة أو علامة «student» مفعّلة؛ وعلامة «school» مفعّلة. |
| **DR-96 Name** | حقل «name» في سجل «parenthood» يُحسب على النحو الآتي: حقل «parent label»، ثم « is parent of »، ثم حقل «child label». |
| **DR-97 Parent Label** | حقل «parent label» في سجل «parenthood» مأخوذ من السجل المرتبط به عبر حقل «parent». |
| **DR-98 Child Label** | حقل «child label» في سجل «parenthood» مأخوذ من السجل المرتبط به عبر حقل «child». |
| **DR-99 Inverse is on** | حقل «inverse is on» في سجل «parenthood» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-100 Symmetric is on** | حقل «symmetric is on» في سجل «parenthood» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-101 Disjoint is on** | حقل «disjoint is on» في سجل «parenthood» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-102 Parent of Holds** | يوسم سجل «parenthood» بعلامة «parent of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «stated as parent of» مفعّلة؛ أو جميع الشروط الآتية متحققة: علامة «inverse is on» مفعّلة وعلامة «stated as child of» مفعّلة. |
| **DR-103 Child of Holds** | يوسم سجل «parenthood» بعلامة «child of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «stated as child of» مفعّلة؛ أو جميع الشروط الآتية متحققة: علامة «inverse is on» مفعّلة وعلامة «stated as parent of» مفعّلة. |
| **DR-104 Parent of is Concluded** | يوسم سجل «parenthood» بعلامة «parent of is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «parent of holds» مفعّلة وعلامة «stated as parent of» غير مفعّلة. |
| **DR-105 Child of is Concluded** | يوسم سجل «parenthood» بعلامة «child of is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «child of holds» مفعّلة وعلامة «stated as child of» غير مفعّلة. |
| **DR-106 Parent Child Key** | حقل «parent child key» في سجل «parenthood» يُحسب على النحو الآتي: حقل «parent»، ثم «|»، ثم حقل «child». |
| **DR-107 Child Parent Key** | حقل «child parent key» في سجل «parenthood» يُحسب على النحو الآتي: حقل «child»، ثم «|»، ثم حقل «parent». |
| **DR-108 Spouse As Stated Count** | حقل «spouse as stated count» في سجل «parenthood» هو عدد سجلات «marriages» المرتبطة بسجل «parenthood». |
| **DR-109 Spouse As Mirrored Count** | حقل «spouse as mirrored count» في سجل «parenthood» هو عدد سجلات «marriages» المرتبطة بسجل «parenthood». |
| **DR-110 Parent is Spouse of Child** | يوسم سجل «parenthood» بعلامة «parent is spouse of child» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: حقل «spouse as stated count» أكبر من 0؛ أو جميع الشروط الآتية متحققة: علامة «symmetric is on» مفعّلة وحقل «spouse as mirrored count» أكبر من 0. |
| **DR-111 Is Contradiction** | يُصنّف سجل «parenthood» على أنه «contradiction» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «disjoint is on» مفعّلة، وعلامة «parent of holds» مفعّلة، وعلامة «parent is spouse of child» مفعّلة. |
| **DR-112 Is Self Link** | يُصنّف سجل «parenthood» على أنه «self link» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «parent of holds» مفعّلة وحقل «parent» يساوي حقل «child». |
| **DR-113 Reverse Row Count** | حقل «reverse row count» في سجل «parenthood» هو عدد سجلات «parenthoods» المرتبطة بسجل «parenthood» التي تحمل علامة «parent of holds». |
| **DR-114 Is Reversed** | يُصنّف سجل «parenthood» على أنه «reversed» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «parent of holds» مفعّلة، وحقل «reverse row count» أكبر من 0، وحقل «parent» لا يساوي حقل «child». |
| **DR-115 Name** | حقل «name» في سجل «marriage» يُحسب على النحو الآتي: حقل «partner a label»، ثم « is spouse of »، ثم حقل «partner b label». |
| **DR-116 Partner a Label** | حقل «partner a label» في سجل «marriage» مأخوذ من السجل المرتبط به عبر حقل «partner a». |
| **DR-117 Partner B Label** | حقل «partner b label» في سجل «marriage» مأخوذ من السجل المرتبط به عبر حقل «partner b». |
| **DR-118 Symmetric is on** | حقل «symmetric is on» في سجل «marriage» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-119 Pair Key** | حقل «pair key» في سجل «marriage» يُحسب على النحو الآتي: حقل «partner a»، ثم «|»، ثم حقل «partner b». |
| **DR-120 Reverse Key** | حقل «reverse key» في سجل «marriage» يُحسب على النحو الآتي: حقل «partner b»، ثم «|»، ثم حقل «partner a». |
| **DR-121 Reverse Stated Count** | حقل «reverse stated count» في سجل «marriage» هو عدد سجلات «marriages» المرتبطة بسجل «marriage». |
| **DR-122 Reverse is Stated** | يوسم سجل «marriage» بعلامة «reverse is stated» إذا تحقق أنّ حقل «reverse stated count» أكبر من 0. |
| **DR-123 Mirror is Concluded** | يوسم سجل «marriage» بعلامة «mirror is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «symmetric is on» مفعّلة وعلامة «reverse is stated» غير مفعّلة. |
| **DR-124 Is Self Link** | يُصنّف سجل «marriage» على أنه «self link» إذا تحقق أنّ حقل «partner a» يساوي حقل «partner b». |
| **DR-125 Name** | حقل «name» في سجل «friendship» يُحسب على النحو الآتي: حقل «friend a label»، ثم « is friend of »، ثم حقل «friend b label». |
| **DR-126 Friend a Label** | حقل «friend a label» في سجل «friendship» مأخوذ من السجل المرتبط به عبر حقل «friend a». |
| **DR-127 Friend B Label** | حقل «friend b label» في سجل «friendship» مأخوذ من السجل المرتبط به عبر حقل «friend b». |
| **DR-128 Symmetric is on** | حقل «symmetric is on» في سجل «friendship» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-129 Pair Key** | حقل «pair key» في سجل «friendship» يُحسب على النحو الآتي: حقل «friend a»، ثم «|»، ثم حقل «friend b». |
| **DR-130 Reverse Key** | حقل «reverse key» في سجل «friendship» يُحسب على النحو الآتي: حقل «friend b»، ثم «|»، ثم حقل «friend a». |
| **DR-131 Reverse Stated Count** | حقل «reverse stated count» في سجل «friendship» هو عدد سجلات «friendships» المرتبطة بسجل «friendship». |
| **DR-132 Reverse is Stated** | يوسم سجل «friendship» بعلامة «reverse is stated» إذا تحقق أنّ حقل «reverse stated count» أكبر من 0. |
| **DR-133 Mirror is Concluded** | يوسم سجل «friendship» بعلامة «mirror is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «symmetric is on» مفعّلة وعلامة «reverse is stated» غير مفعّلة. |
| **DR-134 Is Self Link** | يُصنّف سجل «friendship» على أنه «self link» إذا تحقق أنّ حقل «friend a» يساوي حقل «friend b». |
| **DR-135 Name** | حقل «name» في سجل «enrollment» يُحسب على النحو الآتي: حقل «student label»، ثم « attends »، ثم حقل «school label». |
| **DR-136 Student Label** | حقل «student label» في سجل «enrollment» مأخوذ من السجل المرتبط به عبر حقل «student». |
| **DR-137 School Label** | حقل «school label» في سجل «enrollment» مأخوذ من السجل المرتبط به عبر حقل «school». |
| **DR-138 School is Big** | حقل «school is big» في سجل «enrollment» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «school» مصنّفًا على أنه «big school». |
| **DR-139 Name** | حقل «name» في سجل «grandparenthood» يتحدد وفق ترتيب الأولوية الآتي:<br>1. حقل «grandparent label»، ثم « is grandparent of »، ثم حقل «grandchild label»، إذا تحقق أنّ علامة «links» مفعّلة؛<br>2. «(»، ثم حقل «upper link»، ثم « does not lead to »، ثم حقل «lower link»، ثم «)»، في سائر الحالات. |
| **DR-140 Grandparent** | حقل «grandparent» في سجل «grandparenthood» مأخوذ من السجل المرتبط به عبر حقل «upper link». |
| **DR-141 Upper Child** | حقل «upper child» في سجل «grandparenthood» مأخوذ من السجل المرتبط به عبر حقل «upper link». |
| **DR-142 Lower Parent** | حقل «lower parent» في سجل «grandparenthood» مأخوذ من السجل المرتبط به عبر حقل «lower link». |
| **DR-143 Grandchild** | حقل «grandchild» في سجل «grandparenthood» مأخوذ من السجل المرتبط به عبر حقل «lower link». |
| **DR-144 Grandparent Label** | حقل «grandparent label» في سجل «grandparenthood» مأخوذ من السجل المرتبط به عبر حقل «upper link». |
| **DR-145 Grandchild Label** | حقل «grandchild label» في سجل «grandparenthood» مأخوذ من السجل المرتبط به عبر حقل «lower link». |
| **DR-146 Upper Holds** | حقل «upper holds» في سجل «grandparenthood» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «upper link» موسومًا بعلامة «parent of holds». |
| **DR-147 Lower Holds** | حقل «lower holds» في سجل «grandparenthood» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «lower link» موسومًا بعلامة «parent of holds». |
| **DR-148 Links** | يُعدّ سجل «grandparenthood» محققًا لشرط «links» إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «upper child» يساوي حقل «lower parent» وحقل «grandparent» لا يساوي حقل «grandchild». |
| **DR-149 Chain is on** | حقل «chain is on» في سجل «grandparenthood» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-150 Grandparent is Defined** | حقل «grandparent is defined» في سجل «grandparenthood» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «defined». |
| **DR-151 Holds** | يُعدّ سجل «grandparenthood» محققًا لشرط «holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «links» مفعّلة، وعلامة «chain is on» مفعّلة، وعلامة «grandparent is defined» مفعّلة، وعلامة «upper holds» مفعّلة، وعلامة «lower holds» مفعّلة. |
| **DR-152 Holds Unit** | حقل «holds unit» في سجل «grandparenthood» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «holds» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-153 Pair Key** | حقل «pair key» في سجل «grandparenthood» يتحدد وفق ترتيب الأولوية الآتي:<br>1. حقل «grandparent»، ثم «|isGrandparentOf|»، ثم حقل «grandchild»، إذا تحقق أنّ علامة «links» مفعّلة؛<br>2. نص فارغ، في سائر الحالات. |
| **DR-154 First Holding Path** | حقل «first holding path» في سجل «grandparenthood» هو أصغر قيم حقل «path number» عبر سجلات «grandparenthoods» المرتبطة بسجل «grandparenthood» التي تحقق شرط «holds unit». |
| **DR-155 Is Concluded** | يُصنّف سجل «grandparenthood» على أنه «concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وحقل «path number» يساوي حقل «first holding path». |
| **DR-156 Name** | حقل «name» في سجل «ancestry» يُحسب على النحو الآتي: حقل «ancestor label»، ثم « is ancestor of »، ثم حقل «descendant label». |
| **DR-157 Ancestor Label** | حقل «ancestor label» في سجل «ancestry» مأخوذ من السجل المرتبط به عبر حقل «ancestor». |
| **DR-158 Descendant Label** | حقل «descendant label» في سجل «ancestry» مأخوذ من السجل المرتبط به عبر حقل «descendant». |
| **DR-159 Subproperty is on** | حقل «subproperty is on» في سجل «ancestry» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-160 Ancestor is Defined** | حقل «ancestor is defined» في سجل «ancestry» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «defined». |
| **DR-161 Pair Key** | حقل «pair key» في سجل «ancestry» يُحسب على النحو الآتي: حقل «ancestor»، ثم «|»، ثم حقل «descendant». |
| **DR-162 Holding Parenthood Count** | حقل «holding parenthood count» في سجل «ancestry» هو عدد سجلات «parenthoods» المرتبطة بسجل «ancestry» التي تحمل علامة «parent of holds». |
| **DR-163 Follows From Parenthood** | يُعدّ سجل «ancestry» محققًا لشرط «follows from parenthood» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «subproperty is on» مفعّلة، وعلامة «ancestor is defined» مفعّلة، وحقل «holding parenthood count» أكبر من 0. |
| **DR-164 Holds Directly** | يُعدّ سجل «ancestry» محققًا لشرط «holds directly» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «stated» مفعّلة أو علامة «follows from parenthood» مفعّلة. |
| **DR-165 Count of Paths in Round1** | حقل «count of paths in round1» في سجل «ancestry» هو مجموع قيم حقل «fires in round1 unit» عبر سجلات «ancestry paths» المرتبطة بسجل «ancestry». |
| **DR-166 Holds After Round1** | يُعدّ سجل «ancestry» محققًا لشرط «holds after round1» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «holds directly» مفعّلة أو حقل «count of paths in round1» أكبر من 0. |
| **DR-167 Count of Paths in Round2** | حقل «count of paths in round2» في سجل «ancestry» هو مجموع قيم حقل «fires in round2 unit» عبر سجلات «ancestry paths» المرتبطة بسجل «ancestry». |
| **DR-168 Holds After Round2** | يُعدّ سجل «ancestry» محققًا لشرط «holds after round2» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «holds after round1» مفعّلة أو حقل «count of paths in round2» أكبر من 0. |
| **DR-169 Count of Paths in Round3** | حقل «count of paths in round3» في سجل «ancestry» هو مجموع قيم حقل «fires in round3 unit» عبر سجلات «ancestry paths» المرتبطة بسجل «ancestry». |
| **DR-170 Holds After Round3** | يُعدّ سجل «ancestry» محققًا لشرط «holds after round3» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «holds after round2» مفعّلة أو حقل «count of paths in round3» أكبر من 0. |
| **DR-171 Holds** | يُعدّ سجل «ancestry» محققًا لشرط «holds» فقط إذا كان سجل «ancestry» نفسه يُعدّ محققًا لشرط «holds after round3». |
| **DR-172 Is Concluded** | يُصنّف سجل «ancestry» على أنه «concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-173 Is Concluded From Parenthood** | يُصنّف سجل «ancestry» على أنه «concluded from parenthood» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «concluded» مفعّلة وعلامة «follows from parenthood» مفعّلة. |
| **DR-174 Is Concluded Through Others** | يُصنّف سجل «ancestry» على أنه «concluded through others» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «concluded» مفعّلة وعلامة «follows from parenthood» غير مفعّلة. |
| **DR-175 Count of Pending Paths** | حقل «count of pending paths» في سجل «ancestry» هو مجموع قيم حقل «pending unit» عبر سجلات «ancestry paths» المرتبطة بسجل «ancestry». |
| **DR-176 Is Pending** | يُصنّف سجل «ancestry» على أنه «pending» إذا تحقق أنّ حقل «count of pending paths» أكبر من 0. |
| **DR-177 Name** | حقل «name» في سجل «ancestry path» يُحسب على النحو الآتي: حقل «ancestor label»، ثم « is ancestor of »، ثم حقل «descendant label»، ثم « through »، ثم حقل «middle label». |
| **DR-178 Ancestor Label** | حقل «ancestor label» في سجل «ancestry path» مأخوذ من السجل المرتبط به عبر حقل «upper». |
| **DR-179 Middle Label** | حقل «middle label» في سجل «ancestry path» يأخذ قيمة حقل «descendant label» من السجل المرتبط به عبر حقل «upper». |
| **DR-180 Descendant Label** | حقل «descendant label» في سجل «ancestry path» مأخوذ من السجل المرتبط به عبر حقل «lower». |
| **DR-181 Transitive is on** | حقل «transitive is on» في سجل «ancestry path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-182 Upper Holds Directly** | حقل «upper holds directly» في سجل «ancestry path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «upper» موسومًا بعلامة «holds directly». |
| **DR-183 Lower Holds Directly** | حقل «lower holds directly» في سجل «ancestry path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «lower» موسومًا بعلامة «holds directly». |
| **DR-184 Upper Holds After Round1** | حقل «upper holds after round1» في سجل «ancestry path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «upper» موسومًا بعلامة «holds after round1». |
| **DR-185 Lower Holds After Round1** | حقل «lower holds after round1» في سجل «ancestry path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «lower» موسومًا بعلامة «holds after round1». |
| **DR-186 Upper Holds After Round2** | حقل «upper holds after round2» في سجل «ancestry path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «upper» موسومًا بعلامة «holds after round2». |
| **DR-187 Lower Holds After Round2** | حقل «lower holds after round2» في سجل «ancestry path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «lower» موسومًا بعلامة «holds after round2». |
| **DR-188 Upper Holds** | حقل «upper holds» في سجل «ancestry path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «upper» موسومًا بعلامة «holds». |
| **DR-189 Lower Holds** | حقل «lower holds» في سجل «ancestry path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «lower» موسومًا بعلامة «holds». |
| **DR-190 Whole Holds** | حقل «whole holds» في سجل «ancestry path» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «whole» موسومًا بعلامة «holds». |
| **DR-191 Fires in Round1 Unit** | حقل «fires in round1 unit» في سجل «ancestry path» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «transitive is on» مفعّلة، وعلامة «upper holds directly» مفعّلة، وعلامة «lower holds directly» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-192 Fires in Round2 Unit** | حقل «fires in round2 unit» في سجل «ancestry path» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «transitive is on» مفعّلة، وعلامة «upper holds after round1» مفعّلة، وعلامة «lower holds after round1» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-193 Fires in Round3 Unit** | حقل «fires in round3 unit» في سجل «ancestry path» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «transitive is on» مفعّلة، وعلامة «upper holds after round2» مفعّلة، وعلامة «lower holds after round2» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-194 Pending Unit** | حقل «pending unit» في سجل «ancestry path» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «transitive is on» مفعّلة، وعلامة «upper holds» مفعّلة، وعلامة «lower holds» مفعّلة، وعلامة «whole holds» غير مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-195 Name** | حقل «name» في سجل «grade level record» يُحسب على النحو الآتي: حقل «individual label»، ثم « has grade level »، ثم حقل «grade level». |
| **DR-196 Individual Label** | حقل «individual label» في سجل «grade level record» مأخوذ من السجل المرتبط به عبر حقل «individual». |
| **DR-197 Individual Latest Seq** | حقل «individual latest seq» في سجل «grade level record» يأخذ قيمة حقل «latest grade level seq» من السجل المرتبط به عبر حقل «individual». |
| **DR-198 Is Current** | يُصنّف سجل «grade level record» على أنه «current» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «on» مفعّلة وحقل «stated seq» يساوي حقل «individual latest seq». |
| **DR-199 Name** | حقل «name» في سجل «role record» يُحسب على النحو الآتي: حقل «individual label»، ثم « has role »، ثم حقل «role». |
| **DR-200 Individual Label** | حقل «individual label» في سجل «role record» مأخوذ من السجل المرتبط به عبر حقل «individual». |
| **DR-201 Individual Latest Seq** | حقل «individual latest seq» في سجل «role record» يأخذ قيمة حقل «latest role seq» من السجل المرتبط به عبر حقل «individual». |
| **DR-202 Is Current** | يُصنّف سجل «role record» على أنه «current» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «on» مفعّلة وحقل «stated seq» يساوي حقل «individual latest seq». |
| **DR-203 Name** | حقل «name» في سجل «other fact» يُحسب على النحو الآتي: حقل «subject»، ثم مسافة، ثم حقل «property»، ثم مسافة، ثم حقل «object text». |
| **DR-204 Symmetric is on** | حقل «symmetric is on» في سجل «other fact» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-205 Property is Symmetric** | حقل «property is symmetric» في سجل «other fact» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «property» مصنّفًا على أنه «symmetric». |
| **DR-206 Property is Individual** | حقل «property is individual» في سجل «other fact» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «property» مصنّفًا على أنه «individual». |
| **DR-207 Pair Key** | حقل «pair key» في سجل «other fact» يُحسب على النحو الآتي: حقل «property»، ثم «|»، ثم حقل «subject»، ثم «|»، ثم حقل «object text». |
| **DR-208 Reverse Key** | حقل «reverse key» في سجل «other fact» يُحسب على النحو الآتي: حقل «property»، ثم «|»، ثم حقل «object text»، ثم «|»، ثم حقل «subject». |
| **DR-209 Reverse Stated Count** | حقل «reverse stated count» في سجل «other fact» هو عدد سجلات «other facts» المرتبطة بسجل «other fact». |
| **DR-210 Reverse is Stated** | يوسم سجل «other fact» بعلامة «reverse is stated» إذا تحقق أنّ حقل «reverse stated count» أكبر من 0. |
| **DR-211 Mirror is Concluded** | يوسم سجل «other fact» بعلامة «mirror is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «symmetric is on» مفعّلة، وعلامة «property is symmetric» مفعّلة، وعلامة «property is individual» مفعّلة، وعلامة «reverse is stated» غير مفعّلة. |
| **DR-212 Name** | حقل «name» في سجل «other property» يطابق حقل «label» في السجل نفسه. |
| **DR-213 Value is Individual** | يوسم سجل «other property» بعلامة «value is individual» إذا تحقق أنّ حقل «property kind» يساوي «object». |
| **DR-214 Count of Stated Facts** | حقل «count of stated facts» في سجل «other property» هو عدد سجلات «other facts» المرتبطة بسجل «other property». |
| **DR-215 Name** | حقل «name» في سجل «property definition» يطابق حقل «label» في السجل نفسه. |
| **DR-216 Grandparent Defined Unit** | حقل «grandparent defined unit» في سجل «property definition» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «defined» مفعّلة و«property definition ID» يساوي «isGrandparentOf»؛<br>2. 0، في سائر الحالات. |
| **DR-217 Ancestor Defined Unit** | حقل «ancestor defined unit» في سجل «property definition» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «defined» مفعّلة و«property definition ID» يساوي «isAncestorOf»؛<br>2. 0، في سائر الحالات. |
| **DR-218 Name** | حقل «name» في سجل «pick group» يطابق حقل «label» في السجل نفسه. |
| **DR-219 Name** | حقل «name» في سجل «pick link» يطابق حقل «pick link ID» في السجل نفسه. |
| **DR-220 Name** | حقل «name» في سجل «street feature» يطابق حقل «label» في السجل نفسه. |
| **DR-221 Name** | حقل «name» في سجل «street feature group» يطابق حقل «label» في السجل نفسه. |
| **DR-222 Name** | حقل «name» في سجل «fact pattern» يطابق حقل «fact pattern ID» في السجل نفسه. |
| **DR-223 Name** | حقل «name» في سجل «page text» يطابق حقل «page text ID» في السجل نفسه. |

## 5 التتبّع إلى المخطط

_عمود التعبير هو تعريف القاعدة بترميز التوثيق —
المنطق نفسه الذي يخزّنه دفتر القواعد، مكتوبًا لقارئ من أهل العمل._

| عنصر المخطط | النوع | التعبير |
|----------------|------|------------|
| **Reasoning.Name** | صيغة | `Label` |
| **Reasoning.CountOfPeople** | تجميع | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfSchools** | تجميع | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedParentOf** | تجميع | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfStatedChildOf** | تجميع | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfStatedMarriages** | تجميع | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfStatedFriendships** | تجميع | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfStatedEnrollments** | تجميع | `Count(Enrollments via Reasoning)` |
| **Reasoning.CountOfStatedIndividualFacts** | تجميع | `Sum(Individuals.StatedFactCount via Reasoning)` |
| **Reasoning.CountOfCurrentGradeLevels** | تجميع | `Count(GradeLevelRecords via Reasoning)` |
| **Reasoning.CountOfCurrentRoles** | تجميع | `Count(RoleRecords via Reasoning)` |
| **Reasoning.CountOfOtherFacts** | تجميع | `Count(OtherFacts via Reasoning)` |
| **Reasoning.CountOfStatedAncestries** | تجميع | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | صيغة | `CountOfStatedParentOf + CountOfStatedChildOf + CountOfStatedMarriages + CountOfStatedFriendships + CountOfStatedEnrollments + CountOfStatedAncestries + CountOfStatedIndividualFacts + CountOfCurrentGradeLevels + CountOfCurrentRoles + CountOfOtherFacts` |
| **Reasoning.CountOfChildOfConclusions** | تجميع | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfParentOfConclusions** | تجميع | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfMirroredMarriages** | تجميع | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfMirroredFriendships** | تجميع | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfMirroredOtherFacts** | تجميع | `Count(OtherFacts via Reasoning)` |
| **Reasoning.CountOfGrandparentConclusions** | تجميع | `Count(Grandparenthoods via Reasoning)` |
| **Reasoning.CountOfPersonConclusions** | تجميع | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStudentConclusions** | تجميع | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfSchoolConclusions** | تجميع | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfAncestorsFromParenthoods** | تجميع | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfAncestorsThroughOthers** | تجميع | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfConclusions** | صيغة | `CountOfChildOfConclusions + CountOfParentOfConclusions + CountOfMirroredMarriages + CountOfMirroredFriendships + CountOfGrandparentConclusions + CountOfAncestorsFromParenthoods + CountOfAncestorsThroughOthers + CountOfPersonConclusions + CountOfStudentConclusions + CountOfSchoolConclusions + CountOfMirroredOtherFacts` |
| **Reasoning.CountOfContradictions** | تجميع | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfPersonSchools** | تجميع | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfAxiomViolations** | صيغة | `CountOfSelfParenthoods + CountOfReversedParenthoods + CountOfSelfMarriages + CountOfSelfFriendships + CountOfPersonSchools` |
| **Reasoning.CountOfSelfFriendships** | تجميع | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfSelfMarriages** | تجميع | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfReversedParenthoods** | تجميع | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfSelfParenthoods** | تجميع | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfBigSchools** | تجميع | `Count(Individuals via Reasoning)` |
| **Reasoning.IsConsistent** | صيغة | `And(CountOfContradictions = 0, CountOfAxiomViolations = 0)` |
| **Reasoning.CountOfPendingAncestries** | تجميع | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfDefinedGrandparent** | تجميع | `Sum(PropertyDefinitions.GrandparentDefinedUnit via Reasoning)` |
| **Reasoning.GrandparentIsDefined** | صيغة | `CountOfDefinedGrandparent > 0` |
| **Reasoning.CountOfDefinedAncestor** | تجميع | `Sum(PropertyDefinitions.AncestorDefinedUnit via Reasoning)` |
| **Reasoning.AncestorIsDefined** | صيغة | `CountOfDefinedAncestor > 0` |
| **Reasoning.IsComplete** | صيغة | `CountOfPendingAncestries = 0` |
| **Reasoning.Summary** | صيغة | `Concat(CountOfStatedFacts, " stated facts, ", CountOfConclusions, " conclusions, ", CountOfContradictions, " contradictions")` |
| **Portraits.Name** | صيغة | `DisplayName` |
| **Individuals.Name** | صيغة | `Label` |
| **Individuals.PortraitImage** | بحث | `Lookup(Portraits.Image via Portrait)` |
| **Individuals.PortraitName** | بحث | `Lookup(Portraits.DisplayName via Portrait)` |
| **Individuals.PortraitPage** | بحث | `Lookup(Portraits.Page via Portrait)` |
| **Individuals.SymmetricIsOn** | بحث | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Individuals.DomainRangeIsOn** | بحث | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.SubclassIsOn** | بحث | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.HasAge** | صيغة | `Age <> ""` |
| **Individuals.StatedFactCount** | صيغة | `If(IsAssertedPerson, 1, 0) + If(IsAssertedStudent, 1, 0) + If(IsAssertedSchool, 1, 0) + If(HasAge, 1, 0)` |
| **Individuals.CountOfGradeLevelRecords** | تجميع | `Count(GradeLevelRecords via Individual)` |
| **Individuals.LatestGradeLevelSeq** | تجميع | `Max(GradeLevelRecords.StatedSeq via Individual)` |
| **Individuals.LatestGradeLevelRecord** | صيغة | `If(CountOfGradeLevelRecords > 0, Concat(IndividualId, "\|hasGradeLevel\|", LatestGradeLevelSeq), "")` |
| **Individuals.HasGradeLevel** | بحث | `Lookup(GradeLevelRecords.IsOn via LatestGradeLevelRecord)` |
| **Individuals.CurrentGradeLevelRecord** | صيغة | `If(HasGradeLevel, LatestGradeLevelRecord, "")` |
| **Individuals.GradeLevel** | بحث | `Lookup(GradeLevelRecords.GradeLevel via CurrentGradeLevelRecord)` |
| **Individuals.CountOfRoleRecords** | تجميع | `Count(RoleRecords via Individual)` |
| **Individuals.LatestRoleSeq** | تجميع | `Max(RoleRecords.StatedSeq via Individual)` |
| **Individuals.LatestRoleRecord** | صيغة | `If(CountOfRoleRecords > 0, Concat(IndividualId, "\|hasRole\|", LatestRoleSeq), "")` |
| **Individuals.HasRole** | بحث | `Lookup(RoleRecords.IsOn via LatestRoleRecord)` |
| **Individuals.CurrentRoleRecord** | صيغة | `If(HasRole, LatestRoleRecord, "")` |
| **Individuals.Role** | بحث | `Lookup(RoleRecords.Role via CurrentRoleRecord)` |
| **Individuals.SchoolCount** | تجميع | `Count(Enrollments via Student)` |
| **Individuals.StudentCount** | تجميع | `Count(Enrollments via School)` |
| **Individuals.HasStudentEvidence** | صيغة | `Or(SchoolCount > 0, HasGradeLevel, HasRole)` |
| **Individuals.IsStudentByDomain** | صيغة | `And(DomainRangeIsOn, HasStudentEvidence)` |
| **Individuals.IsStudent** | صيغة | `If(Or(IsAssertedStudent, IsStudentByDomain), True())` |
| **Individuals.IsStudentConcluded** | صيغة | `If(And(IsStudentByDomain, Not(IsAssertedStudent)), True())` |
| **Individuals.IsPersonBySubclass** | صيغة | `And(SubclassIsOn, IsStudent)` |
| **Individuals.IsPerson** | صيغة | `If(Or(IsAssertedPerson, IsPersonBySubclass), True())` |
| **Individuals.IsPersonConcluded** | صيغة | `If(And(IsPersonBySubclass, Not(IsAssertedPerson)), True())` |
| **Individuals.IsSchoolByRange** | صيغة | `And(DomainRangeIsOn, StudentCount > 0)` |
| **Individuals.IsSchool** | صيغة | `If(Or(IsAssertedSchool, IsSchoolByRange), True())` |
| **Individuals.IsSchoolConcluded** | صيغة | `If(And(IsSchoolByRange, Not(IsAssertedSchool)), True())` |
| **Individuals.Classes** | صيغة | `If(IsPerson, If(IsStudent, If(IsSchool, "Person, Student, School", "Person, Student"), If(IsSchool, "Person, School", "Person")), If(IsStudent, If(IsSchool, "Student, School", "Student"), If(IsSchool, "School", "")))` |
| **Individuals.ChildCount** | تجميع | `Count(Parenthoods via Parent)` |
| **Individuals.ParentCount** | تجميع | `Count(Parenthoods via Child)` |
| **Individuals.GrandchildCount** | تجميع | `Count(Grandparenthoods via Grandparent)` |
| **Individuals.GrandparentCount** | تجميع | `Count(Grandparenthoods via Grandchild)` |
| **Individuals.DescendantCount** | تجميع | `Count(Ancestries via Ancestor)` |
| **Individuals.AncestorCount** | تجميع | `Count(Ancestries via Descendant)` |
| **Individuals.StatedSpouseCount** | تجميع | `Count(Marriages via PartnerA)` |
| **Individuals.MirroredSpouseCount** | تجميع | `Count(Marriages via PartnerB)` |
| **Individuals.SpouseCount** | صيغة | `StatedSpouseCount + MirroredSpouseCount` |
| **Individuals.StatedFriendCount** | تجميع | `Count(Friendships via FriendA)` |
| **Individuals.MirroredFriendCount** | تجميع | `Count(Friendships via FriendB)` |
| **Individuals.FriendCount** | صيغة | `StatedFriendCount + MirroredFriendCount` |
| **Individuals.BigSchoolMinSize** | بحث | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.IsBigSchool** | صيغة | `If(And(IsSchool, StudentCount >= BigSchoolMinSize), True())` |
| **Individuals.IsEmptyBuilding** | صيغة | `If(And(IsSchool, StudentCount = 0), True())` |
| **Individuals.BigSchoolEnrollmentCount** | تجميع | `Count(Enrollments via Student)` |
| **Individuals.AttendsBigSchool** | صيغة | `If(BigSchoolEnrollmentCount > 0, True())` |
| **Individuals.IsPersonAndSchool** | صيغة | `If(And(Or(IsPerson, IsStudent), IsSchool), True())` |
| **Parenthoods.Name** | صيغة | `Concat(ParentLabel, " is parent of ", ChildLabel)` |
| **Parenthoods.ParentLabel** | بحث | `Lookup(Individuals.Label via Parent)` |
| **Parenthoods.ChildLabel** | بحث | `Lookup(Individuals.Label via Child)` |
| **Parenthoods.InverseIsOn** | بحث | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **Parenthoods.SymmetricIsOn** | بحث | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Parenthoods.DisjointIsOn** | بحث | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **Parenthoods.ParentOfHolds** | صيغة | `If(Or(IsStatedAsParentOf, And(InverseIsOn, IsStatedAsChildOf)), True())` |
| **Parenthoods.ChildOfHolds** | صيغة | `If(Or(IsStatedAsChildOf, And(InverseIsOn, IsStatedAsParentOf)), True())` |
| **Parenthoods.ParentOfIsConcluded** | صيغة | `If(And(ParentOfHolds, Not(IsStatedAsParentOf)), True())` |
| **Parenthoods.ChildOfIsConcluded** | صيغة | `If(And(ChildOfHolds, Not(IsStatedAsChildOf)), True())` |
| **Parenthoods.ParentChildKey** | صيغة | `Concat(Parent, "\|", Child)` |
| **Parenthoods.ChildParentKey** | صيغة | `Concat(Child, "\|", Parent)` |
| **Parenthoods.SpouseAsStatedCount** | تجميع | `Count(Marriages via PairKey)` |
| **Parenthoods.SpouseAsMirroredCount** | تجميع | `Count(Marriages via PairKey)` |
| **Parenthoods.ParentIsSpouseOfChild** | صيغة | `Or(SpouseAsStatedCount > 0, And(SymmetricIsOn, SpouseAsMirroredCount > 0))` |
| **Parenthoods.IsContradiction** | صيغة | `If(And(DisjointIsOn, ParentOfHolds, ParentIsSpouseOfChild), True())` |
| **Parenthoods.IsSelfLink** | صيغة | `If(And(ParentOfHolds, Parent = Child), True())` |
| **Parenthoods.ReverseRowCount** | تجميع | `Count(Parenthoods via ParentChildKey)` |
| **Parenthoods.IsReversed** | صيغة | `If(And(ParentOfHolds, ReverseRowCount > 0, Parent <> Child), True())` |
| **Marriages.Name** | صيغة | `Concat(PartnerALabel, " is spouse of ", PartnerBLabel)` |
| **Marriages.PartnerALabel** | بحث | `Lookup(Individuals.Label via PartnerA)` |
| **Marriages.PartnerBLabel** | بحث | `Lookup(Individuals.Label via PartnerB)` |
| **Marriages.SymmetricIsOn** | بحث | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Marriages.PairKey** | صيغة | `Concat(PartnerA, "\|", PartnerB)` |
| **Marriages.ReverseKey** | صيغة | `Concat(PartnerB, "\|", PartnerA)` |
| **Marriages.ReverseStatedCount** | تجميع | `Count(Marriages via PairKey)` |
| **Marriages.ReverseIsStated** | صيغة | `ReverseStatedCount > 0` |
| **Marriages.MirrorIsConcluded** | صيغة | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Marriages.IsSelfLink** | صيغة | `If(PartnerA = PartnerB, True())` |
| **Friendships.Name** | صيغة | `Concat(FriendALabel, " is friend of ", FriendBLabel)` |
| **Friendships.FriendALabel** | بحث | `Lookup(Individuals.Label via FriendA)` |
| **Friendships.FriendBLabel** | بحث | `Lookup(Individuals.Label via FriendB)` |
| **Friendships.SymmetricIsOn** | بحث | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Friendships.PairKey** | صيغة | `Concat(FriendA, "\|", FriendB)` |
| **Friendships.ReverseKey** | صيغة | `Concat(FriendB, "\|", FriendA)` |
| **Friendships.ReverseStatedCount** | تجميع | `Count(Friendships via PairKey)` |
| **Friendships.ReverseIsStated** | صيغة | `ReverseStatedCount > 0` |
| **Friendships.MirrorIsConcluded** | صيغة | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Friendships.IsSelfLink** | صيغة | `If(FriendA = FriendB, True())` |
| **Enrollments.Name** | صيغة | `Concat(StudentLabel, " attends ", SchoolLabel)` |
| **Enrollments.StudentLabel** | بحث | `Lookup(Individuals.Label via Student)` |
| **Enrollments.SchoolLabel** | بحث | `Lookup(Individuals.Label via School)` |
| **Enrollments.SchoolIsBig** | بحث | `Lookup(Individuals.IsBigSchool via School)` |
| **Grandparenthoods.Name** | صيغة | `If(Links, Concat(GrandparentLabel, " is grandparent of ", GrandchildLabel), Concat("(", UpperLink, " does not lead to ", LowerLink, ")"))` |
| **Grandparenthoods.Grandparent** | بحث | `Lookup(Parenthoods.Parent via UpperLink)` |
| **Grandparenthoods.UpperChild** | بحث | `Lookup(Parenthoods.Child via UpperLink)` |
| **Grandparenthoods.LowerParent** | بحث | `Lookup(Parenthoods.Parent via LowerLink)` |
| **Grandparenthoods.Grandchild** | بحث | `Lookup(Parenthoods.Child via LowerLink)` |
| **Grandparenthoods.GrandparentLabel** | بحث | `Lookup(Parenthoods.ParentLabel via UpperLink)` |
| **Grandparenthoods.GrandchildLabel** | بحث | `Lookup(Parenthoods.ChildLabel via LowerLink)` |
| **Grandparenthoods.UpperHolds** | بحث | `Lookup(Parenthoods.ParentOfHolds via UpperLink)` |
| **Grandparenthoods.LowerHolds** | بحث | `Lookup(Parenthoods.ParentOfHolds via LowerLink)` |
| **Grandparenthoods.Links** | صيغة | `And(UpperChild = LowerParent, Grandparent <> Grandchild)` |
| **Grandparenthoods.ChainIsOn** | بحث | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **Grandparenthoods.GrandparentIsDefined** | بحث | `Lookup(Reasoning.GrandparentIsDefined via Reasoning)` |
| **Grandparenthoods.Holds** | صيغة | `If(And(Links, ChainIsOn, GrandparentIsDefined, UpperHolds, LowerHolds), True())` |
| **Grandparenthoods.HoldsUnit** | صيغة | `If(Holds, 1, 0)` |
| **Grandparenthoods.PairKey** | صيغة | `If(Links, Concat(Grandparent, "\|isGrandparentOf\|", Grandchild), "")` |
| **Grandparenthoods.FirstHoldingPath** | تجميع | `Min(Grandparenthoods.PathNumber via PairKey)` |
| **Grandparenthoods.IsConcluded** | صيغة | `If(And(Holds, PathNumber = FirstHoldingPath), True())` |
| **Ancestries.Name** | صيغة | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel)` |
| **Ancestries.AncestorLabel** | بحث | `Lookup(Individuals.Label via Ancestor)` |
| **Ancestries.DescendantLabel** | بحث | `Lookup(Individuals.Label via Descendant)` |
| **Ancestries.SubpropertyIsOn** | بحث | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **Ancestries.AncestorIsDefined** | بحث | `Lookup(Reasoning.AncestorIsDefined via Reasoning)` |
| **Ancestries.PairKey** | صيغة | `Concat(Ancestor, "\|", Descendant)` |
| **Ancestries.HoldingParenthoodCount** | تجميع | `Count(Parenthoods via ParentChildKey)` |
| **Ancestries.FollowsFromParenthood** | صيغة | `And(SubpropertyIsOn, AncestorIsDefined, HoldingParenthoodCount > 0)` |
| **Ancestries.HoldsDirectly** | صيغة | `If(Or(IsStated, FollowsFromParenthood), True())` |
| **Ancestries.CountOfPathsInRound1** | تجميع | `Sum(AncestryPaths.FiresInRound1Unit via Whole)` |
| **Ancestries.HoldsAfterRound1** | صيغة | `If(Or(HoldsDirectly, CountOfPathsInRound1 > 0), True())` |
| **Ancestries.CountOfPathsInRound2** | تجميع | `Sum(AncestryPaths.FiresInRound2Unit via Whole)` |
| **Ancestries.HoldsAfterRound2** | صيغة | `If(Or(HoldsAfterRound1, CountOfPathsInRound2 > 0), True())` |
| **Ancestries.CountOfPathsInRound3** | تجميع | `Sum(AncestryPaths.FiresInRound3Unit via Whole)` |
| **Ancestries.HoldsAfterRound3** | صيغة | `If(Or(HoldsAfterRound2, CountOfPathsInRound3 > 0), True())` |
| **Ancestries.Holds** | صيغة | `If(HoldsAfterRound3, True())` |
| **Ancestries.IsConcluded** | صيغة | `If(And(Holds, Not(IsStated)), True())` |
| **Ancestries.IsConcludedFromParenthood** | صيغة | `If(And(IsConcluded, FollowsFromParenthood), True())` |
| **Ancestries.IsConcludedThroughOthers** | صيغة | `If(And(IsConcluded, Not(FollowsFromParenthood)), True())` |
| **Ancestries.CountOfPendingPaths** | تجميع | `Sum(AncestryPaths.PendingUnit via Whole)` |
| **Ancestries.IsPending** | صيغة | `CountOfPendingPaths > 0` |
| **AncestryPaths.Name** | صيغة | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel, " through ", MiddleLabel)` |
| **AncestryPaths.AncestorLabel** | بحث | `Lookup(Ancestries.AncestorLabel via Upper)` |
| **AncestryPaths.MiddleLabel** | بحث | `Lookup(Ancestries.DescendantLabel via Upper)` |
| **AncestryPaths.DescendantLabel** | بحث | `Lookup(Ancestries.DescendantLabel via Lower)` |
| **AncestryPaths.TransitiveIsOn** | بحث | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **AncestryPaths.UpperHoldsDirectly** | بحث | `Lookup(Ancestries.HoldsDirectly via Upper)` |
| **AncestryPaths.LowerHoldsDirectly** | بحث | `Lookup(Ancestries.HoldsDirectly via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound1** | بحث | `Lookup(Ancestries.HoldsAfterRound1 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound1** | بحث | `Lookup(Ancestries.HoldsAfterRound1 via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound2** | بحث | `Lookup(Ancestries.HoldsAfterRound2 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound2** | بحث | `Lookup(Ancestries.HoldsAfterRound2 via Lower)` |
| **AncestryPaths.UpperHolds** | بحث | `Lookup(Ancestries.Holds via Upper)` |
| **AncestryPaths.LowerHolds** | بحث | `Lookup(Ancestries.Holds via Lower)` |
| **AncestryPaths.WholeHolds** | بحث | `Lookup(Ancestries.Holds via Whole)` |
| **AncestryPaths.FiresInRound1Unit** | صيغة | `If(And(TransitiveIsOn, UpperHoldsDirectly, LowerHoldsDirectly), 1, 0)` |
| **AncestryPaths.FiresInRound2Unit** | صيغة | `If(And(TransitiveIsOn, UpperHoldsAfterRound1, LowerHoldsAfterRound1), 1, 0)` |
| **AncestryPaths.FiresInRound3Unit** | صيغة | `If(And(TransitiveIsOn, UpperHoldsAfterRound2, LowerHoldsAfterRound2), 1, 0)` |
| **AncestryPaths.PendingUnit** | صيغة | `If(And(TransitiveIsOn, UpperHolds, LowerHolds, Not(WholeHolds)), 1, 0)` |
| **GradeLevelRecords.Name** | صيغة | `Concat(IndividualLabel, " has grade level ", GradeLevel)` |
| **GradeLevelRecords.IndividualLabel** | بحث | `Lookup(Individuals.Label via Individual)` |
| **GradeLevelRecords.IndividualLatestSeq** | بحث | `Lookup(Individuals.LatestGradeLevelSeq via Individual)` |
| **GradeLevelRecords.IsCurrent** | صيغة | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **RoleRecords.Name** | صيغة | `Concat(IndividualLabel, " has role ", Role)` |
| **RoleRecords.IndividualLabel** | بحث | `Lookup(Individuals.Label via Individual)` |
| **RoleRecords.IndividualLatestSeq** | بحث | `Lookup(Individuals.LatestRoleSeq via Individual)` |
| **RoleRecords.IsCurrent** | صيغة | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **OtherFacts.Name** | صيغة | `Concat(Subject, " ", Property, " ", ObjectText)` |
| **OtherFacts.SymmetricIsOn** | بحث | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **OtherFacts.PropertyIsSymmetric** | بحث | `Lookup(OtherProperties.IsSymmetric via Property)` |
| **OtherFacts.PropertyIsIndividual** | بحث | `Lookup(OtherProperties.ValueIsIndividual via Property)` |
| **OtherFacts.PairKey** | صيغة | `Concat(Property, "\|", Subject, "\|", ObjectText)` |
| **OtherFacts.ReverseKey** | صيغة | `Concat(Property, "\|", ObjectText, "\|", Subject)` |
| **OtherFacts.ReverseStatedCount** | تجميع | `Count(OtherFacts via PairKey)` |
| **OtherFacts.ReverseIsStated** | صيغة | `ReverseStatedCount > 0` |
| **OtherFacts.MirrorIsConcluded** | صيغة | `If(And(SymmetricIsOn, PropertyIsSymmetric, PropertyIsIndividual, Not(ReverseIsStated)), True())` |
| **OtherProperties.Name** | صيغة | `Label` |
| **OtherProperties.ValueIsIndividual** | صيغة | `If(PropertyKind = "object", True())` |
| **OtherProperties.CountOfStatedFacts** | تجميع | `Count(OtherFacts via Property)` |
| **PropertyDefinitions.Name** | صيغة | `Label` |
| **PropertyDefinitions.GrandparentDefinedUnit** | صيغة | `If(And(IsDefined, PropertyDefinitionId = "isGrandparentOf"), 1, 0)` |
| **PropertyDefinitions.AncestorDefinedUnit** | صيغة | `If(And(IsDefined, PropertyDefinitionId = "isAncestorOf"), 1, 0)` |
| **PickGroups.Name** | صيغة | `Label` |
| **PickLinks.Name** | صيغة | `PickLinkId` |
| **StreetFeatures.Name** | صيغة | `Label` |
| **StreetFeatureGroups.Name** | صيغة | `Label` |
| **FactPatterns.Name** | صيغة | `FactPatternId` |
| **PageTexts.Name** | صيغة | `PageTextId` |

---

> **RuleSpeak®** — صيغة قواعد العمل التصريحية التي ابتكرها **Ronald G. Ross** وفق اصطلاحات **SBVR** — قادمة قريبًا. إلى ذلك الحين تعرض هذه الصفحة التوثيق المعتاد. [www.RonRoss.info](https://www.RonRoss.info)
