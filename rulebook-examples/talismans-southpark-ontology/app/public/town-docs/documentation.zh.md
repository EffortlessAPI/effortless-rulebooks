# 📘 South Park ontology, in SDLAF — 文档

_Jessica Talisman's South Park ontology as an ordinary rulebook: Schema, Data, Lookups, Aggregations and side-effect-free Functions. Every fact her page can state is a row or a column of the table it is about (a person, a parenthood, a marriage, a friendship, an enrollment, a grade level), every one of her five rules is a field, and FactPatterns says where each kind of fact lives, so the same facts go to her ontology and come back. This rebuild added two rules to her five, here as in the ontology: Subproperty (a parent is an ancestor) and Transitive (an ancestor of an ancestor is an ancestor), in Ancestries and AncestryPaths._

> 由规则手册生成的声明式业务规则。以下每个语句表达业务领域中的一个真理——
> 它既不是过程,也不是命令。规则手册中的公式是唯一的真实来源;
> 本文档是它们的通俗读法。

## 1 业务词汇

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Reasoning** | The one world the rules reason over, and the switch of each rule: her five, and the two this rebuild added (Subproperty and Transitive). Every table links here, so each rule's switch is one lookup away from the field it gates, and every count of the world rolls up to this row. | — |
| Name | 与 label 相同。 | _The world's name._ |
| Label | 一个已定义的属性。 | _The name the page shows._ |
| Big School Min Size | 一个已定义的属性。 | _A setting of the town: a school with at least this many students is a big school._ |
| Big School is on | 当空字符串时为真。 | _A switch of the pages, never of the town: whether the pages show the class Big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Big School Student is on | 当空字符串时为真。 | _A switch of the pages, never of the town: whether the pages show the class At a big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Empty Building is on | 当空字符串时为真。 | _A switch of the pages, never of the town: whether the pages show the class Empty building (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Street Friends Play is on | 当空字符串时为真。 | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Juggler is on | 当空字符串时为真。 | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Sibling Fights is on | 当空字符串时为真。 | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Favorite Color is on | 当空字符串时为真。 | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Address is on | 当空字符串时为真。 | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Student Cap is on | 当空字符串时为真。 | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Go to School is on | 当空字符串时为真。 | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Big School is on | 当空字符串时为真。 | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street School Bus is on | 当空字符串时为真。 | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Empty School is on | 当空字符串时为真。 | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Speed | 一个已定义的属性。 | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Street Note is Closed | 当空字符串时为真。 | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Inverse is on | 当空字符串时为真。 | _Her Inverse rule: a parenthood stated from one end is also true from the other._ |
| Symmetric is on | 当空字符串时为真。 | _Her Symmetric rule: a marriage or a friendship is true for both people._ |
| Chain is on | 当空字符串时为真。 | _Her Property chain rule: a parent of a parent is a grandparent._ |
| Domain Range is on | 当空字符串时为真。 | _Her Domain and range rule, as this rebuild tells it: who attends, or has a grade level or a role, is a Student (her explainer concludes Person there); the place attended is a School._ |
| Disjoint is on | 当空字符串时为真。 | _Her Disjoint rule: nobody is both the parent and the spouse of the same person._ |
| Subproperty is on | 当空字符串时为真。 | _The Subproperty rule, which this rebuild added: a parent is also an ancestor (isParentOf is a subproperty of isAncestorOf)._ |
| Transitive is on | 当空字符串时为真。 | _The Transitive rule, which this rebuild added: an ancestor of an ancestor is an ancestor (isAncestorOf is transitive)._ |
| Subclass is on | 当空字符串时为真。 | _The Subclass rule, which this rebuild added: a member of a class is a member of the class it is a kind of (a Student is a Person)._ |
| Count of People | Reasoning的“individuals”中是“Person”的数量。 | _Individuals known to be a Person, asserted or concluded._ |
| Count of Schools | Reasoning的“individuals”中是“School”的数量。 | _Individuals known to be a School, asserted or concluded._ |
| Count of Stated Parent of | Reasoning的“parenthoods”中是“Stated As Parent of”的数量。 | _Stated isParentOf facts._ |
| Count of Stated Child of | Reasoning的“parenthoods”中是“Stated As Child of”的数量。 | _Stated isChildOf facts._ |
| Count of Stated Marriages | 与reasoning相关的“marriages”的数量。 | _Stated isSpouseOf facts._ |
| Count of Stated Friendships | 与reasoning相关的“friendships”的数量。 | _Stated isFriendOf facts._ |
| Count of Stated Enrollments | 与reasoning相关的“enrollments”的数量。 | _Stated attends facts._ |
| Count of Stated Individual Facts | 与reasoning相关的所有“individuals”的“stated fact count”的总和。 | _Facts stated on an individual's own row: its asserted classes and its age._ |
| Count of Current Grade Levels | Reasoning的“grade level records”中是“Current”的数量。 | _Grade levels in effect (one per individual)._ |
| Count of Current Roles | Reasoning的“role records”中是“Current”的数量。 | _Roles in effect (one per individual)._ |
| Count of Other Facts | 与reasoning相关的“other facts”的数量。 | _Stated facts this model has no table or column for._ |
| Count of Stated Ancestries | Reasoning的“ancestries”中是“Stated”的数量。 | _Ancestor facts somebody stated outright._ |
| Count of Stated Facts | 按 count of stated parent of加count of stated child of加count of stated marriages加count of stated friendships加count of stated enrollments加count of stated ancestries加count of stated individual facts加count of current grade levels加count of current roles加count of other facts 计算。 | _Every stated fact in effect: what her page counts as stated._ |
| Count of Child of Conclusions | Reasoning的“parenthoods”中是“Child of is Concluded”的数量。 | _isChildOf facts the Inverse rule concludes._ |
| Count of Parent of Conclusions | Reasoning的“parenthoods”中是“Parent of is Concluded”的数量。 | _isParentOf facts the Inverse rule concludes._ |
| Count of Mirrored Marriages | Reasoning的“marriages”中是“Mirror is Concluded”的数量。 | _isSpouseOf facts the Symmetric rule concludes._ |
| Count of Mirrored Friendships | Reasoning的“friendships”中是“Mirror is Concluded”的数量。 | _isFriendOf facts the Symmetric rule concludes._ |
| Count of Mirrored Other Facts | Reasoning的“other facts”中是“Mirror is Concluded”的数量。 | _Facts about her other properties that the Symmetric rule concludes._ |
| Count of Grandparent Conclusions | Reasoning的“grandparenthoods”中是“Concluded”的数量。 | _isGrandparentOf facts the Property chain rule concludes, each pair once._ |
| Count of Person Conclusions | Reasoning的“individuals”中是“Person Concluded”的数量。 | _Individuals concluded (not asserted) to be a Person: by the Subclass rule, from being a Student._ |
| Count of Student Conclusions | Reasoning的“individuals”中是“Student Concluded”的数量。 | _Individuals concluded (not asserted) to be a Student: by the Domain and range rule._ |
| Count of School Conclusions | Reasoning的“individuals”中是“School Concluded”的数量。 | _Individuals concluded (not asserted) to be a School._ |
| Count of Ancestors From Parenthoods | Reasoning的“ancestries”中是“Concluded From Parenthood”的数量。 | _Ancestors the Subproperty rule concludes: a parent, whom nobody stated to be an ancestor._ |
| Count of Ancestors Through Others | Reasoning的“ancestries”中是“Concluded Through Others”的数量。 | _Ancestors the Transitive rule concludes: an ancestor of an ancestor._ |
| Count of Conclusions | 按 count of child of conclusions加count of parent of conclusions加count of mirrored marriages加count of mirrored friendships加count of grandparent conclusions加count of ancestors from parenthoods加count of ancestors through others加count of person conclusions加count of student conclusions加count of school conclusions加count of mirrored other facts 计算。 | _Every fact the rules conclude that nobody stated._ |
| Count of Contradictions | Reasoning的“parenthoods”中是“Contradiction”的数量。 | _Parenthoods the Disjoint rule objects to._ |
| Count of Person Schools | Reasoning的“individuals”中是“Person and School”的数量。 | _Individuals that are both a person and a school._ |
| Count of Axiom Violations | 按 count of self parenthoods加count of reversed parenthoods加count of self marriages加count of self friendships加count of person schools 计算。 | _What the ontology's own axioms forbid and the rows state anyway: self links, parenthoods both ways, a person that is a school. Her explainer refuses a self link without a word; here it is counted._ |
| Count of Self Friendships | Reasoning的“friendships”中是“Self Link”的数量。 | _Friendships of someone with themselves._ |
| Count of Self Marriages | Reasoning的“marriages”中是“Self Link”的数量。 | _Marriages of someone with themselves._ |
| Count of Reversed Parenthoods | Reasoning的“parenthoods”中是“Reversed”的数量。 | _Parenthoods that run both ways between two people._ |
| Count of Self Parenthoods | Reasoning的“parenthoods”中是“Self Link”的数量。 | _Parenthoods of someone with themselves._ |
| Count of Big Schools | Reasoning的“individuals”中是“Big School”的数量。 | _How many big schools the town has._ |
| Is Consistent | 当以下全部成立:count of contradictions为0且count of axiom violations为0时为真。 | _No contradiction of her disjoint rule, and nothing the ontology's axioms forbid._ |
| Count of Pending Ancestries | Reasoning的“ancestries”中是“Pending”的数量。 | _Ancestors the Transitive rule concludes and three rounds did not reach (a line of more than 8 links)._ |
| Count of Defined Grandparent | 与reasoning相关的所有“property definitions”的“grandparent defined unit”的总和。 | _1 when isGrandparentOf is in the town's ontology._ |
| Grandparent is Defined | 当count of defined grandparent大于0时为真。 | _isGrandparentOf is in the town's ontology: switched off, the Property chain concludes no grandparent._ |
| Count of Defined Ancestor | 与reasoning相关的所有“property definitions”的“ancestor defined unit”的总和。 | _1 when isAncestorOf is in the town's ontology._ |
| Ancestor is Defined | 当count of defined ancestor大于0时为真。 | _isAncestorOf is in the town's ontology: switched off, the Subproperty rule concludes no ancestor (and so Transitive none either)._ |
| Is Complete | 当count of pending ancestries为0时为真。 | _True when nothing is left to conclude: no two ancestries that hold meet without the ancestry they make up holding too._ |
| Summary | 按 count of stated facts,接着是“ stated facts, ”,接着是count of conclusions,接着是“ conclusions, ”,接着是count of contradictions,接着是“ contradictions” 计算。 | _The whole world in one line._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Label | Big School Min Size | Big School is on | Big School Student is on | Empty Building is on | Street Friends Play is on | Street Juggler is on | Street Sibling Fights is on | Street Favorite Color is on | Street Address is on | Street Student Cap is on | Street Go to School is on | Street Big School is on | Street School Bus is on | Street Empty School is on | Street Speed | Street Note is Closed | Inverse is on | Symmetric is on | Chain is on | Domain Range is on | Disjoint is on | Subproperty is on | Transitive is on | Subclass is on | Count of People ƒ | Count of Schools ƒ | Count of Stated Parent of ƒ | Count of Stated Child of ƒ | Count of Stated Marriages ƒ | Count of Stated Friendships ƒ | Count of Stated Enrollments ƒ | Count of Stated Individual Facts ƒ | Count of Current Grade Levels ƒ | Count of Current Roles ƒ | Count of Other Facts ƒ | Count of Stated Ancestries ƒ | Count of Stated Facts ƒ | Count of Child of Conclusions ƒ | Count of Parent of Conclusions ƒ | Count of Mirrored Marriages ƒ | Count of Mirrored Friendships ƒ | Count of Mirrored Other Facts ƒ | Count of Grandparent Conclusions ƒ | Count of Person Conclusions ƒ | Count of Student Conclusions ƒ | Count of School Conclusions ƒ | Count of Ancestors From Parenthoods ƒ | Count of Ancestors Through Others ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Person Schools ƒ | Count of Axiom Violations ƒ | Count of Self Friendships ƒ | Count of Self Marriages ƒ | Count of Reversed Parenthoods ƒ | Count of Self Parenthoods ƒ | Count of Big Schools ƒ | Is Consistent ƒ | Count of Pending Ancestries ƒ | Count of Defined Grandparent ƒ | Grandparent is Defined ƒ | Count of Defined Ancestor ƒ | Ancestor is Defined ƒ | Is Complete ƒ | Summary ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| South Park | South Park | 2 | true | true | true | true | true | true | true | true | true | true | true | true | true | 2 | true | true | true | false | true | false | false | false | false | 1 | 1 | 2 | 0 | 1 | 1 | 2 | 1 | 1 | 1 | 1 | 0 | 10 | 2 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | 1 | 0 | 0 | 7 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | true | 0 | 0 | false | 0 | false | true | 10 stated facts, 7 conclusions, 0 contradictions |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Portrait** | The picture of each individual, linked from its Fandom page (never downloaded). | — |
| Name | 与 display name 相同。 | _Order 1. The portrait's name._ |
| Display Name | 一个已定义的属性。 | _The name on the portrait's Fandom page._ |
| Page | 一个已定义的属性。 | _The Fandom page credited for the portrait._ |
| Image | 一个已定义的属性。 | _The original Fandom image._ |
| Sort Order | 一个已定义的属性。 | _Position in the credits._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Display Name | Page | Image | Sort Order |
|---|---|---|---|---|
| Marvin Marsh | Marvin Marsh | https://southpark.fandom.com/wiki/Marvin_Marsh | https://static.wikia.nocookie.net/southpark/images/d/db/Marsh-family-grandpa-marsh-w-purple-blanket.png/revision/latest | 1 |
| Randy Marsh | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | 2 |
| Sharon Marsh | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | 3 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Individual** | Every individual of the world (owl:Thing). What is said about one individual alone is a column of its row: its age, and whether it is asserted to be a Person or a School. Whether it IS a Person or a School is a formula, because the Domain and range rule can conclude it. Everything it is linked to (parents, children, grandchildren, descendants, spouses, friends, schools, students) rolls up here. | — |
| Name | 与 label 相同。 | _The individual's name._ |
| Label | 一个已定义的属性。 | _The name the page shows._ |
| Sort Order | 一个已定义的属性。 | _Position in the cast._ |
| Reasoning | 一个已定义的属性。 | _The world this row belongs to._ |
| Portrait | 一个已定义的属性。 | _The individual's picture._ |
| Portrait Image | 取自所关联的“portrait”。 | _The picture's address._ |
| Portrait Name | 所关联的“portrait”的“display name”。 | _Whose picture it is._ |
| Portrait Page | 取自所关联的“portrait”。 | _The page the picture is linked from._ |
| Symmetric is on | 当所关联的“reasoning”是“On”时为真。 | _The Symmetric rule's switch._ |
| Domain Range is on | 当所关联的“reasoning”是“On”时为真。 | _The Domain and range rule's switch._ |
| Subclass is on | 当所关联的“reasoning”是“On”时为真。 | _The Subclass rule's switch._ |
| Is Asserted Person | 当空字符串时为真。 | _Stated: this individual is a Person (her isA Person)._ |
| Is Asserted School | 当空字符串时为真。 | _Stated: this individual is a School (her isA School)._ |
| Is Asserted Student | 当空字符串时为真。 | _Stated: this individual is a Student (her isA Student, a class this rebuild added: a kind of Person)._ |
| Age | 一个已定义的属性。 | _Stated age (her hasAge)._ |
| Has Age | 当age有值时为真。 | _An age is stated._ |
| Stated Fact Count | 按 以下条件中成立的数量:标志“asserted person”已设置、标志“asserted student”已设置、标志“asserted school”已设置,且标志“age”已设置 计算。 | _Facts stated on this row itself._ |
| Count of Grade Level Records | 与individual相关的“grade level records”的数量。 | _How many hasGradeLevel records this individual has, switched on or off._ |
| Latest Grade Level Seq | 与individual相关的所有“grade level records”的“stated seq”的最大值。 | _When the latest hasGradeLevel record was stated._ |
| Latest Grade Level Record | 按优先级确定:当count of grade level records大于0时取 individual ID,接着是“|hasGradeLevel|”,接着是latest grade level seq;其余情况取 空字符串。 | _Key of the latest hasGradeLevel record._ |
| Has Grade Level | 当所关联的“latest grade level record”是“On”时为真。 | _A hasGradeLevel value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Grade Level Record | 按优先级确定:当标志“grade level”已设置时取 latest grade level record;其余情况取 空字符串。 | _Key of the hasGradeLevel record in effect, when there is one._ |
| Grade Level | 取自所关联的“current grade level record”。 | _The hasGradeLevel value in effect._ |
| Count of Role Records | 与individual相关的“role records”的数量。 | _How many hasRole records this individual has, switched on or off._ |
| Latest Role Seq | 与individual相关的所有“role records”的“stated seq”的最大值。 | _When the latest hasRole record was stated._ |
| Latest Role Record | 按优先级确定:当count of role records大于0时取 individual ID,接着是“|hasRole|”,接着是latest role seq;其余情况取 空字符串。 | _Key of the latest hasRole record._ |
| Has Role | 当所关联的“latest role record”是“On”时为真。 | _A hasRole value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Role Record | 按优先级确定:当标志“role”已设置时取 latest role record;其余情况取 空字符串。 | _Key of the hasRole record in effect, when there is one._ |
| Role | 取自所关联的“current role record”。 | _The hasRole value in effect._ |
| School Count | 与individual相关的“enrollments”的数量。 | _Places this individual attends._ |
| Student Count | 与individual相关的“enrollments”的数量。 | _Individuals who attend this one._ |
| Has Student Evidence | 当以下至少一项成立:school count大于0、标志“grade level”已设置,或标志“role”已设置时为真。 | _Something is stated that only a Student has: it attends a place, or has a grade level or a role (the domain of attends, hasGradeLevel and hasRole)._ |
| Is Student by Domain | 当以下全部成立:标志“domain range is on”已设置且标志“student evidence”已设置时为真。 | _The Domain and range rule makes this individual a Student._ |
| Is Student | 当以下至少一项成立:标志“asserted student”已设置或标志“student by domain”已设置时为真。 | _Known to be a Student: asserted, or concluded by the Domain and range rule. Not known otherwise (never false)._ |
| Is Student Concluded | 当以下全部成立:标志“student by domain”已设置且标志“asserted student”未设置时为真。 | _Concluded to be a Student, with nobody having stated it._ |
| Is Person by Subclass | 当以下全部成立:标志“subclass is on”已设置且标志“student”已设置时为真。 | _The Subclass rule makes this individual a Person: it is a Student, and a Student is a kind of Person._ |
| Is Person | 当以下至少一项成立:标志“asserted person”已设置或标志“person by subclass”已设置时为真。 | _Known to be a Person: asserted, or concluded from being a Student by the Subclass rule. Not known otherwise (never false)._ |
| Is Person Concluded | 当以下全部成立:标志“person by subclass”已设置且标志“asserted person”未设置时为真。 | _Concluded to be a Person (by the Subclass rule, from being a Student), with nobody having stated it._ |
| Is School by Range | 当以下全部成立:标志“domain range is on”已设置且student count大于0时为真。 | _The Domain and range rule makes this individual a School: somebody attends it._ |
| Is School | 当以下至少一项成立:标志“asserted school”已设置或标志“school by range”已设置时为真。 | _Known to be a School: asserted or concluded. Not known otherwise._ |
| Is School Concluded | 当以下全部成立:标志“school by range”已设置且标志“asserted school”未设置时为真。 | _Concluded to be a School, with nobody having stated it._ |
| Classes | 按优先级确定:当标志“person”已设置时取 当标志“student”已设置时为 当标志“school”已设置时为 “Person, Student, School”,其余情况为 “Person, Student”,其余情况为 当标志“school”已设置时为 “Person, School”,其余情况为 “Person”; 当标志“student”已设置时取 当标志“school”已设置时为 “Student, School”,其余情况为 “Student”; 当标志“school”已设置时取 “School”;其余情况取 空字符串。 | _What this individual is known to be._ |
| Child Count | Individual的“parenthoods”中是“Parent of Holds”的数量。 | _The is parent of links this individual's card lists: parenthoods in which it is the parent, stated that way, or concluded by the Inverse rule from an is child of._ |
| Parent Count | Individual的“parenthoods”中是“Child of Holds”的数量。 | _The is child of links this individual's card lists: parenthoods in which it is the child, stated that way, or concluded by the Inverse rule from an is parent of. A parenthood stated only as is parent of is not counted here until the Inverse rule is on._ |
| Grandchild Count | Individual的“grandparenthoods”中是“Concluded”的数量。 | _Grandchildren the Property chain rule concludes._ |
| Grandparent Count | Individual的“grandparenthoods”中是“Concluded”的数量。 | _Grandparents the Property chain rule concludes._ |
| Descendant Count | Individual的“ancestries”中满足“”的数量。 | _Everybody this individual is an ancestor of, stated or concluded by the Subproperty and Transitive rules: with both off and nothing stated, nobody._ |
| Ancestor Count | Individual的“ancestries”中满足“”的数量。 | _Everybody who is an ancestor of this individual, stated or concluded by the Subproperty and Transitive rules._ |
| Stated Spouse Count | 与individual相关的“marriages”的数量。 | _Marriages this individual stated._ |
| Mirrored Spouse Count | Individual的“marriages”中是“Mirror is Concluded”的数量。 | _Marriages stated by the other partner that the Symmetric rule mirrors to this one._ |
| Spouse Count | 按 stated spouse count加mirrored spouse count 计算。 | _The is spouse of links this individual's card lists: the marriages it stated, and those stated by the other partner that the Symmetric rule concludes for it._ |
| Stated Friend Count | 与individual相关的“friendships”的数量。 | _Friendships this individual stated._ |
| Mirrored Friend Count | Individual的“friendships”中是“Mirror is Concluded”的数量。 | _Friendships stated by the other friend that the Symmetric rule mirrors to this one._ |
| Friend Count | 按 stated friend count加mirrored friend count 计算。 | _The is friend of links this individual's card lists: the friendships it stated, and those stated by the other friend that the Symmetric rule concludes for it._ |
| Big School Min Size | 取自所关联的“reasoning”。 | _The town's setting BigSchoolMinSize, from the one Reasoning row._ |
| Is Big School | 当以下全部成立:标志“school”已设置且student count不小于big school min size时为真。 | _A big school: a school with at least as many students as the town's setting (each who attends it is a Student, by the domain of attends). Open world: TRUE, or not known._ |
| Is Empty Building | 当以下全部成立:标志“school”已设置且student count为0时为真。 | _An empty building: a school nobody attends. Defined by the town from what is stated, so it follows the students, and never stated._ |
| Big School Enrollment Count | Individual的“enrollments”中是“School is Big”的数量。 | _How many big schools this individual attends._ |
| Attends Big School | 当big school enrollment count大于0时为真。 | _Attends at least one big school._ |
| Is Person and School | 当以下全部成立:以下至少一项成立:标志“person”已设置或标志“student”已设置且标志“school”已设置时为真。 | _A contradiction: nothing is both a person and a school (the classes are disjoint, and a Student is a kind of Person, so a student that is a school counts too)._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Label | Sort Order | Portrait Image ƒ | Portrait Name ƒ | Portrait Page ƒ | Symmetric is on ƒ | Domain Range is on ƒ | Subclass is on ƒ | Is Asserted Person | Is Asserted School | Is Asserted Student | Age | Has Age ƒ | Stated Fact Count ƒ | Count of Grade Level Records ƒ | Latest Grade Level Seq ƒ | Latest Grade Level Record ƒ | Has Grade Level ƒ | Current Grade Level Record ƒ | Grade Level ƒ | Count of Role Records ƒ | Latest Role Seq ƒ | Latest Role Record ƒ | Has Role ƒ | Current Role Record ƒ | Role ƒ | School Count ƒ | Student Count ƒ | Has Student Evidence ƒ | Is Student by Domain ƒ | Is Student ƒ | Is Student Concluded ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Person Concluded ƒ | Is School by Range ƒ | Is School ƒ | Is School Concluded ƒ | Classes ƒ | Child Count ƒ | Parent Count ƒ | Grandchild Count ƒ | Grandparent Count ƒ | Descendant Count ƒ | Ancestor Count ƒ | Stated Spouse Count ƒ | Mirrored Spouse Count ƒ | Spouse Count ƒ | Stated Friend Count ƒ | Mirrored Friend Count ƒ | Friend Count ƒ | Big School Min Size ƒ | Is Big School ƒ | Is Empty Building ƒ | Big School Enrollment Count ƒ | Attends Big School ƒ | Is Person and School ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy | Randy | 2 | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 2 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |
| Stan | Stan | 3 | https://static.wikia.nocookie.net/southpark/images/c/c6/Stan-marsh-0.png/revision/latest | Stan Marsh | https://southpark.fandom.com/wiki/Stan_Marsh | true | true | false | true | false | false | — | false | 1 | 1 | 8 | Stan\|hasGradeLevel\|8 | true | Stan\|hasGradeLevel\|8 | 4 | 1 | 9 | Stan\|hasRole\|9 | true | Stan\|hasRole\|9 | Student | 1 | 0 | true | true | true | true | false | true | — | false | — | — | Person, Student | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 2 | — | — | 1 | true | — |
| Sharon | Sharon | 4 | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Parenthood** | One row per parenthood: a parent and a child. Her ontology states it from either end (isParentOf, isChildOf), so the row says which end stated it, and her Inverse rule is the row read from the other end: nothing more is stored. A person has many children and a child more than one parent, so the link is an entity of its own. | — |
| Name | 按 parent label,接着是“ is parent of ”,接着是child label 计算。 | _The parenthood in words, from the parent's end._ |
| Reasoning | 一个已定义的属性。 | _The world this row belongs to._ |
| Parent | 一个已定义的属性。 | _The parent._ |
| Child | 一个已定义的属性。 | _The child._ |
| Is Stated As Parent of | 当空字符串时为真。 | _Stated from the parent's end (her isParentOf)._ |
| Is Stated As Child of | 当空字符串时为真。 | _Stated from the child's end (her isChildOf)._ |
| Parent Label | 取自所关联的“parent”。 | _The parent's name._ |
| Child Label | 取自所关联的“child”。 | _The child's name._ |
| Inverse is on | 当所关联的“reasoning”是“On”时为真。 | _The Inverse rule's switch._ |
| Symmetric is on | 当所关联的“reasoning”是“On”时为真。 | _The Symmetric rule's switch._ |
| Disjoint is on | 当所关联的“reasoning”是“On”时为真。 | _The Disjoint rule's switch._ |
| Parent of Holds | 当以下至少一项成立:标志“stated as parent of”已设置或以下全部成立:标志“inverse is on”已设置且标志“stated as child of”已设置时为真。 | _Her isParentOf fact holds: stated, or the Inverse rule reads it from the child's statement._ |
| Child of Holds | 当以下至少一项成立:标志“stated as child of”已设置或以下全部成立:标志“inverse is on”已设置且标志“stated as parent of”已设置时为真。 | _Her isChildOf fact holds: stated, or the Inverse rule reads it from the parent's statement._ |
| Parent of is Concluded | 当以下全部成立:标志“parent of holds”已设置且标志“stated as parent of”未设置时为真。 | _isParentOf is a conclusion here: it holds and nobody stated it._ |
| Child of is Concluded | 当以下全部成立:标志“child of holds”已设置且标志“stated as child of”未设置时为真。 | _isChildOf is a conclusion here: it holds and nobody stated it._ |
| Parent Child Key | 按 parent,接着是“|”,接着是child 计算。 | _The pair, parent first._ |
| Child Parent Key | 按 child,接着是“|”,接着是parent 计算。 | _The pair, child first._ |
| Spouse As Stated Count | 与parenthood相关的“marriages”的数量。 | _Marriages stated from this parent to this child._ |
| Spouse As Mirrored Count | 与parenthood相关的“marriages”的数量。 | _Marriages stated from this child to this parent, which the Symmetric rule mirrors._ |
| Parent is Spouse of Child | 当以下至少一项成立:spouse as stated count大于0或以下全部成立:标志“symmetric is on”已设置且spouse as mirrored count大于0时为真。 | _The parent is also the child's spouse: stated, or mirrored by the Symmetric rule._ |
| Is Contradiction | 当以下全部成立:标志“disjoint is on”已设置、标志“parent of holds”已设置,且标志“parent is spouse of child”已设置时为真。 | _The Disjoint rule objects: the parent is also the spouse of the same person._ |
| Is Self Link | 当以下全部成立:标志“parent of holds”已设置且parent为child时为真。 | _A contradiction: nobody is their own parent (isParentOf is irreflexive)._ |
| Reverse Row Count | Parenthood的“parenthoods”中是“Parent of Holds”的数量。 | _How many parenthoods run the other way between the same two people and hold as parent of._ |
| Is Reversed | 当以下全部成立:标志“parent of holds”已设置、reverse row count大于0,且parent不为child时为真。 | _A contradiction: two people cannot each be the other's parent (isParentOf is asymmetric)._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Is Stated As Parent of | Is Stated As Child of | Parent Label ƒ | Child Label ƒ | Inverse is on ƒ | Symmetric is on ƒ | Disjoint is on ƒ | Parent of Holds ƒ | Child of Holds ƒ | Parent of is Concluded ƒ | Child of is Concluded ƒ | Parent Child Key ƒ | Child Parent Key ƒ | Spouse As Stated Count ƒ | Spouse As Mirrored Count ƒ | Parent is Spouse of Child ƒ | Is Contradiction ƒ | Is Self Link ƒ | Reverse Row Count ƒ | Is Reversed ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is parent of Stan | true | false | Randy | Stan | true | true | false | true | true | — | true | Randy\|Stan | Stan\|Randy | 0 | 0 | false | — | — | 0 | — |
| Randy is parent of Shelly | true | false | Randy | Shelly | true | true | false | true | true | — | true | Randy\|Shelly | Shelly\|Randy | 0 | 0 | false | — | — | 0 | — |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Marriage** | One row per stated isSpouseOf fact. A marriage has no direction: her Symmetric rule is the same row read from its second partner's end, a conclusion unless that partner stated it too. | — |
| Name | 按 partner a label,接着是“ is spouse of ”,接着是partner b label 计算。 | _The stated fact in words._ |
| Reasoning | 一个已定义的属性。 | _The world this row belongs to._ |
| Partner a | 一个已定义的属性。 | _Who stated it (the subject of isSpouseOf)._ |
| Partner B | 一个已定义的属性。 | _The other one (the object of isSpouseOf)._ |
| Partner a Label | 取自所关联的“partner a”。 | _The first one's name._ |
| Partner B Label | 取自所关联的“partner b”。 | _The other one's name._ |
| Symmetric is on | 当所关联的“reasoning”是“On”时为真。 | _The Symmetric rule's switch._ |
| Pair Key | 按 partner a,接着是“|”,接着是partner b 计算。 | _The pair as stated._ |
| Reverse Key | 按 partner b,接着是“|”,接着是partner a 计算。 | _The same pair from the other end._ |
| Reverse Stated Count | 与marriage相关的“marriages”的数量。 | _Rows stating the same link from the other end._ |
| Reverse is Stated | 当reverse stated count大于0时为真。 | _The other one stated it too._ |
| Mirror is Concluded | 当以下全部成立:标志“symmetric is on”已设置且标志“reverse is stated”未设置时为真。 | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | 当partner a为partner b时为真。 | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Partner a Label ƒ | Partner B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Randy is spouse of Sharon | Randy | Sharon | true | Randy\|Sharon | Sharon\|Randy | 0 | false | true | — |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Friendship** | One row per stated isFriendOf fact, read both ways by the Symmetric rule, like a marriage. | — |
| Name | 按 friend a label,接着是“ is friend of ”,接着是friend b label 计算。 | _The stated fact in words._ |
| Reasoning | 一个已定义的属性。 | _The world this row belongs to._ |
| Friend a | 一个已定义的属性。 | _Who stated it (the subject of isFriendOf)._ |
| Friend B | 一个已定义的属性。 | _The other one (the object of isFriendOf)._ |
| Friend a Label | 取自所关联的“friend a”。 | _The first one's name._ |
| Friend B Label | 取自所关联的“friend b”。 | _The other one's name._ |
| Symmetric is on | 当所关联的“reasoning”是“On”时为真。 | _The Symmetric rule's switch._ |
| Pair Key | 按 friend a,接着是“|”,接着是friend b 计算。 | _The pair as stated._ |
| Reverse Key | 按 friend b,接着是“|”,接着是friend a 计算。 | _The same pair from the other end._ |
| Reverse Stated Count | 与friendship相关的“friendships”的数量。 | _Rows stating the same link from the other end._ |
| Reverse is Stated | 当reverse stated count大于0时为真。 | _The other one stated it too._ |
| Mirror is Concluded | 当以下全部成立:标志“symmetric is on”已设置且标志“reverse is stated”未设置时为真。 | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | 当friend a为friend b时为真。 | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Friend a Label ƒ | Friend B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Stan is friend of Kyle | Stan | Kyle | true | Stan\|Kyle | Kyle\|Stan | 0 | false | true | — |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Enrollment** | One row per stated attends fact: who attends which place. Her Domain and range rule reads both ends: the one who attends is a Person, the place attended is a School. | — |
| Name | 按 student label,接着是“ attends ”,接着是school label 计算。 | _The stated fact in words._ |
| Reasoning | 一个已定义的属性。 | _The world this row belongs to._ |
| Student | 一个已定义的属性。 | _Who attends._ |
| School | 一个已定义的属性。 | _The place attended._ |
| Student Label | 取自所关联的“student”。 | _The student's name._ |
| School Label | 取自所关联的“school”。 | _The place's name._ |
| School is Big | 当所关联的“school”是“Big School”时为真。 | _Whether the school attended is a big school._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Student Label ƒ | School Label ƒ | School is Big ƒ |
|---|---|---|---|
| Stan attends South Park Elementary | Stan | South Park Elementary | true |
| Kyle attends South Park Elementary | Kyle | South Park Elementary | true |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Grandparenthood** | Her Property chain rule (a parent of a parent is a grandparent), as rows: every ordered pair of parenthoods is a candidate, and it holds when both parenthoods hold and the first one's child is the second one's parent. A formula cannot add a row, so the candidates are rows; which of them hold is computed. Two paths between the same two people are one conclusion. | — |
| Name | 按优先级确定:当标志“links”已设置时取 grandparent label,接着是“ is grandparent of ”,接着是grandchild label;其余情况取 “(”,接着是upper link,接着是“ does not lead to ”,接着是lower link,接着是“)”。 | _The grandparenthood in words, or why this pair is none._ |
| Reasoning | 一个已定义的属性。 | _The world this row belongs to._ |
| Upper Link | 一个已定义的属性。 | _The parenthood nearer the grandparent._ |
| Lower Link | 一个已定义的属性。 | _The parenthood nearer the grandchild._ |
| Path Number | 一个已定义的属性。 | _A number of its own for each candidate, to tell two paths between the same two people apart._ |
| Grandparent | 取自所关联的“upper link”。 | _The upper parenthood's parent._ |
| Upper Child | 取自所关联的“upper link”。 | _The upper parenthood's child._ |
| Lower Parent | 取自所关联的“lower link”。 | _The lower parenthood's parent._ |
| Grandchild | 取自所关联的“lower link”。 | _The lower parenthood's child._ |
| Grandparent Label | 取自所关联的“upper link”。 | _The grandparent's name._ |
| Grandchild Label | 取自所关联的“lower link”。 | _The grandchild's name._ |
| Upper Holds | 当所关联的“upper link”是“Parent of Holds”时为真。 | _The upper isParentOf fact holds._ |
| Lower Holds | 当所关联的“lower link”是“Parent of Holds”时为真。 | _The lower isParentOf fact holds._ |
| Links | 当以下全部成立:upper child为lower parent且grandparent不为grandchild时为真。 | _The two parenthoods meet in one person, and lead from one person to another._ |
| Chain is on | 当所关联的“reasoning”是“On”时为真。 | _The Property chain rule's switch._ |
| Grandparent is Defined | 当所关联的“reasoning”是“Defined”时为真。 | _Whether isGrandparentOf is in the town's ontology._ |
| Holds | 当以下全部成立:标志“links”已设置、标志“chain is on”已设置、标志“grandparent is defined”已设置、标志“upper holds”已设置,且标志“lower holds”已设置时为真。 | _This path makes a grandparent: the rule is on, grandparent is in the ontology, both parenthoods hold and they meet._ |
| Holds Unit | 按优先级确定:当标志“holds”已设置时取 1;其余情况取 0。 | _1 when the path holds._ |
| Pair Key | 按优先级确定:当标志“links”已设置时取 grandparent,接着是“|isGrandparentOf|”,接着是grandchild;其余情况取 空字符串。 | _Her isGrandparentOf fact this path would conclude._ |
| First Holding Path | Grandparenthood的“grandparenthoods”中满足“Unit”的“path number”的最小值。 | _The lowest-numbered path that holds between the same two people._ |
| Is Concluded | 当以下全部成立:标志“holds”已设置且path number为first holding path时为真。 | _The grandparenthood as one conclusion: this path holds and is the first that does._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Path Number | Grandparent ƒ | Upper Child ƒ | Lower Parent ƒ | Grandchild ƒ | Grandparent Label ƒ | Grandchild Label ƒ | Upper Holds ƒ | Lower Holds ƒ | Links ƒ | Chain is on ƒ | Grandparent is Defined ƒ | Holds ƒ | Holds Unit ƒ | Pair Key ƒ | First Holding Path ƒ | Is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| (Randy\|isParentOf\|Stan does not lead to Randy\|isParentOf\|Shelly) | 2 | Randy | Stan | Randy | Shelly | Randy | Shelly | true | true | false | false | false | — | 0 | — | 0 | — |
| (Randy\|isParentOf\|Shelly does not lead to Randy\|isParentOf\|Stan) | 3 | Randy | Shelly | Randy | Stan | Randy | Stan | true | true | false | false | false | — | 0 | — | 0 | — |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Ancestry** | Her fact isAncestorOf, which this rebuild added: one candidate row for every ordered pair of individuals (a formula cannot add a row). The pair holds when somebody stated it (IsStated), when the Subproperty rule is on and the first is known to be the second's parent, or when the Transitive rule joins two ancestries that meet (AncestryPaths). The Transitive rule is applied in three rounds, each doubling the reach, and Reasoning.IsComplete says whether a fourth would add anything. A closure field would say the same in one line, but its edges would have to be the parenthoods that hold, which is computed, and a workbook cannot close over a computed column. | — |
| Name | 按 ancestor label,接着是“ is ancestor of ”,接着是descendant label 计算。 | _The ancestry in words._ |
| Reasoning | 一个已定义的属性。 | _The world this row belongs to._ |
| Ancestor | 一个已定义的属性。 | _The one who would be the ancestor._ |
| Descendant | 一个已定义的属性。 | _The one who would be the descendant._ |
| Pair Number | 一个已定义的属性。 | _A number of its own for each candidate._ |
| Is Stated | 当空字符串时为真。 | _Her fact isAncestorOf, stated outright. Nobody has to state one: the Subproperty and Transitive rules conclude them._ |
| Ancestor Label | 取自所关联的“ancestor”。 | _The ancestor's name._ |
| Descendant Label | 取自所关联的“descendant”。 | _The descendant's name._ |
| Subproperty is on | 当所关联的“reasoning”是“On”时为真。 | _The Subproperty rule's switch._ |
| Ancestor is Defined | 当所关联的“reasoning”是“Defined”时为真。 | _Whether isAncestorOf is in the town's ontology._ |
| Pair Key | 按 ancestor,接着是“|”,接着是descendant 计算。 | _The pair as a parenthood names it: ancestor\|descendant._ |
| Holding Parenthood Count | Ancestry的“parenthoods”中是“Parent of Holds”的数量。 | _Parenthoods between the two that hold as parent-of: stated from the parent's end, or from the child's with the Inverse rule on._ |
| Follows From Parenthood | 当以下全部成立:标志“subproperty is on”已设置、标志“ancestor is defined”已设置,且holding parenthood count大于0时为真。 | _The Subproperty rule: a parent is also an ancestor. True when the rule is on, ancestor is in the ontology and the first is known to be the second's parent._ |
| Holds Directly | 当以下至少一项成立:标志“stated”已设置或标志“follows from parenthood”已设置时为真。 | _TRUE when the ancestry is stated or follows from a parenthood: what the Transitive rule starts from. TRUE or not known, never FALSE._ |
| Count of Paths in Round1 | 与ancestry相关的所有“ancestry paths”的“fires in round1 unit”的总和。 | _Paths that conclude this ancestry in the first round._ |
| Holds After Round1 | 当以下至少一项成立:标志“holds directly”已设置或count of paths in round1大于0时为真。 | _TRUE when the ancestry holds by the end of the first round: every line of up to 2 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round2 | 与ancestry相关的所有“ancestry paths”的“fires in round2 unit”的总和。 | _Paths that conclude this ancestry in the second round._ |
| Holds After Round2 | 当以下至少一项成立:标志“holds after round1”已设置或count of paths in round2大于0时为真。 | _TRUE when the ancestry holds by the end of the second round: every line of up to 4 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round3 | 与ancestry相关的所有“ancestry paths”的“fires in round3 unit”的总和。 | _Paths that conclude this ancestry in the third round._ |
| Holds After Round3 | 当以下至少一项成立:标志“holds after round2”已设置或count of paths in round3大于0时为真。 | _TRUE when the ancestry holds by the end of the third round: every line of up to 8 links. TRUE or not known, never FALSE._ |
| Holds | 当标志“holds after round3”已设置时为真。 | _Her fact isAncestorOf: TRUE when stated, or concluded by the Subproperty or the Transitive rule. TRUE or not known, never FALSE._ |
| Is Concluded | 当以下全部成立:标志“holds”已设置且标志“stated”未设置时为真。 | _TRUE when the ancestry holds and nobody stated it._ |
| Is Concluded From Parenthood | 当以下全部成立:标志“concluded”已设置且标志“follows from parenthood”已设置时为真。 | _A conclusion of the Subproperty rule: the ancestor is the descendant's parent._ |
| Is Concluded Through Others | 当以下全部成立:标志“concluded”已设置且标志“follows from parenthood”未设置时为真。 | _A conclusion of the Transitive rule: an ancestor of an ancestor._ |
| Count of Pending Paths | 与ancestry相关的所有“ancestry paths”的“pending unit”的总和。 | _Paths whose two halves hold while this ancestry does not: what a further round would conclude._ |
| Is Pending | 当count of pending paths大于0时为真。 | _True when the Transitive rule concludes this ancestry and three rounds did not reach it._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Pair Number | Is Stated | Ancestor Label ƒ | Descendant Label ƒ | Subproperty is on ƒ | Ancestor is Defined ƒ | Pair Key ƒ | Holding Parenthood Count ƒ | Follows From Parenthood ƒ | Holds Directly ƒ | Count of Paths in Round1 ƒ | Holds After Round1 ƒ | Count of Paths in Round2 ƒ | Holds After Round2 ƒ | Count of Paths in Round3 ƒ | Holds After Round3 ƒ | Holds ƒ | Is Concluded ƒ | Is Concluded From Parenthood ƒ | Is Concluded Through Others ƒ | Count of Pending Paths ƒ | Is Pending ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Stan | 2 | false | Randy | Stan | false | false | Randy\|Stan | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Sharon | 3 | false | Randy | Sharon | false | false | Randy\|Sharon | 0 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Shelly | 4 | false | Randy | Shelly | false | false | Randy\|Shelly | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Ancestry Path** | Her Transitive rule (an ancestor of an ancestor is an ancestor), as rows: two ancestries that meet in the middle are a candidate for the ancestry they make up. Each round reads what held after the round before, so the reach doubles: two links after the first, four after the second, up to 8 after the third. A path whose halves hold while its whole does not is pending, and Reasoning counts those. | — |
| Name | 按 ancestor label,接着是“ is ancestor of ”,接着是descendant label,接着是“ through ”,接着是middle label 计算。 | _The path in words._ |
| Reasoning | 一个已定义的属性。 | _The world this row belongs to._ |
| Upper | 一个已定义的属性。 | _The ancestry nearer the ancestor: from the ancestor to the one in the middle._ |
| Lower | 一个已定义的属性。 | _The ancestry nearer the descendant: from the one in the middle to the descendant._ |
| Whole | 一个已定义的属性。 | _The ancestry the two make up: from the upper one's ancestor to the lower one's descendant._ |
| Path Number | 一个已定义的属性。 | _A number of its own for each candidate._ |
| Ancestor Label | 取自所关联的“upper”。 | _The ancestor's name._ |
| Middle Label | 所关联的“upper”的“descendant label”。 | _The name of the one in the middle._ |
| Descendant Label | 取自所关联的“lower”。 | _The descendant's name._ |
| Transitive is on | 当所关联的“reasoning”是“On”时为真。 | _The Transitive rule's switch._ |
| Upper Holds Directly | 当所关联的“upper”是“Holds Directly”时为真。 | _Whether the upper ancestry holds before the first round._ |
| Lower Holds Directly | 当所关联的“lower”是“Holds Directly”时为真。 | _Whether the lower ancestry holds before the first round._ |
| Upper Holds After Round1 | 当所关联的“upper”是“Holds After Round1”时为真。 | _Whether the upper ancestry holds after the first round._ |
| Lower Holds After Round1 | 当所关联的“lower”是“Holds After Round1”时为真。 | _Whether the lower ancestry holds after the first round._ |
| Upper Holds After Round2 | 当所关联的“upper”是“Holds After Round2”时为真。 | _Whether the upper ancestry holds after the second round._ |
| Lower Holds After Round2 | 当所关联的“lower”是“Holds After Round2”时为真。 | _Whether the lower ancestry holds after the second round._ |
| Upper Holds | 当所关联的“upper”是“Holds”时为真。 | _Whether the upper ancestry holds._ |
| Lower Holds | 当所关联的“lower”是“Holds”时为真。 | _Whether the lower ancestry holds._ |
| Whole Holds | 当所关联的“whole”是“Holds”时为真。 | _Whether the ancestry the two make up holds._ |
| Fires in Round1 Unit | 按优先级确定:当以下全部成立:标志“transitive is on”已设置、标志“upper holds directly”已设置,且标志“lower holds directly”已设置时取 1;其余情况取 0。 | _1 when the Transitive rule is on and both halves hold going into the first round._ |
| Fires in Round2 Unit | 按优先级确定:当以下全部成立:标志“transitive is on”已设置、标志“upper holds after round1”已设置,且标志“lower holds after round1”已设置时取 1;其余情况取 0。 | _1 when the Transitive rule is on and both halves hold going into the second round._ |
| Fires in Round3 Unit | 按优先级确定:当以下全部成立:标志“transitive is on”已设置、标志“upper holds after round2”已设置,且标志“lower holds after round2”已设置时取 1;其余情况取 0。 | _1 when the Transitive rule is on and both halves hold going into the third round._ |
| Pending Unit | 按优先级确定:当以下全部成立:标志“transitive is on”已设置、标志“upper holds”已设置、标志“lower holds”已设置,且标志“whole holds”未设置时取 1;其余情况取 0。 | _1 when the Transitive rule is on and both halves hold, and the whole does not: three rounds were not enough to reach it._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Path Number | Ancestor Label ƒ | Middle Label ƒ | Descendant Label ƒ | Transitive is on ƒ | Upper Holds Directly ƒ | Lower Holds Directly ƒ | Upper Holds After Round1 ƒ | Lower Holds After Round1 ƒ | Upper Holds After Round2 ƒ | Lower Holds After Round2 ƒ | Upper Holds ƒ | Lower Holds ƒ | Whole Holds ƒ | Fires in Round1 Unit ƒ | Fires in Round2 Unit ƒ | Fires in Round3 Unit ƒ | Pending Unit ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Sharon through Stan | 7 | Randy | Stan | Sharon | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Shelly through Stan | 8 | Randy | Stan | Shelly | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Kyle through Stan | 9 | Randy | Stan | Kyle | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Grade Level Record** | Every grade level stated for an individual, kept when a later one replaces it: her page keeps one current grade. Which one is in effect is time (which was stated last); a record can also be switched off. | — |
| Name | 按 individual label,接着是“ has grade level ”,接着是grade level 计算。 | _The stated fact in words._ |
| Reasoning | 一个已定义的属性。 | _The world this row belongs to._ |
| Individual | 一个已定义的属性。 | _Whose record this is._ |
| Individual Label | 取自所关联的“individual”。 | _The individual's name._ |
| Grade Level | 一个已定义的属性。 | _The value stated._ |
| Stated Seq | 一个已定义的属性。 | _When it was stated: a later statement has a higher number._ |
| Is on | 当空字符串时为真。 | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | 所关联的“individual”的“latest grade level seq”。 | _When the individual's latest record of this kind was stated._ |
| Is Current | 当以下全部成立:标志“on”已设置且stated seq为individual latest seq时为真。 | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Individual Label ƒ | Grade Level | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has grade level 4 | Stan | 4 | 8 | true | 8 | true |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Role Record** | Every role stated for an individual; the latest one stated is in effect, like a grade level. | — |
| Name | 按 individual label,接着是“ has role ”,接着是role 计算。 | _The stated fact in words._ |
| Reasoning | 一个已定义的属性。 | _The world this row belongs to._ |
| Individual | 一个已定义的属性。 | _Whose record this is._ |
| Individual Label | 取自所关联的“individual”。 | _The individual's name._ |
| Role | 一个已定义的属性。 | _The value stated._ |
| Stated Seq | 一个已定义的属性。 | _When it was stated: a later statement has a higher number._ |
| Is on | 当空字符串时为真。 | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | 所关联的“individual”的“latest role seq”。 | _When the individual's latest record of this kind was stated._ |
| Is Current | 当以下全部成立:标志“on”已设置且stated seq为individual latest seq时为真。 | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Individual Label ƒ | Role | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has role Student | Stan | Student | 9 | true | 9 | true |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Other Fact** | Stated facts of her ontology that this model has no table or column for: a property nobody has modelled yet, a second age, a fact about a class. They are carried word for word, counted as stated, and go back to her ontology unchanged; no rule here reads them. Give a property a column or a table (and a FactPatterns row) and its facts move there. | — |
| Name | 按 subject,接着是一个空格,接着是property,接着是一个空格,接着是object text 计算。 | _The stated fact, in her ontology's own terms._ |
| Reasoning | 一个已定义的属性。 | _The world this row belongs to._ |
| Subject | 一个已定义的属性。 | _The subject's key in her ontology._ |
| Property | 一个已定义的属性。 | _The property's key in her ontology._ |
| Object Text | 一个已定义的属性。 | _The object's key, or the value._ |
| Stated Seq | 一个已定义的属性。 | _When it was stated._ |
| Symmetric is on | 当所关联的“reasoning”是“On”时为真。 | _The Symmetric rule's switch._ |
| Property is Symmetric | 当所关联的“property”是“Symmetric”时为真。 | _Whether the fact's property is symmetric._ |
| Property is Individual | 当所关联的“property”是“Individual”时为真。 | _Whether the fact's property takes individuals as its values (a link) and not a text or a number._ |
| Pair Key | 按 property,接着是“|”,接着是subject,接着是“|”,接着是object text 计算。 | _The fact as one text: its property, its subject and its object._ |
| Reverse Key | 按 property,接着是“|”,接着是object text,接着是“|”,接着是subject 计算。 | _The same fact read from the other end._ |
| Reverse Stated Count | 与other fact相关的“other facts”的数量。 | _Facts stating the same link from the other end._ |
| Reverse is Stated | 当reverse stated count大于0时为真。 | _The other end states it too._ |
| Mirror is Concluded | 当以下全部成立:标志“symmetric is on”已设置、标志“property is symmetric”已设置、标志“property is individual”已设置,且标志“reverse is stated”未设置时为真。 | _The mirrored fact is a conclusion: the property is a symmetric link, the Symmetric rule is on and the other end did not state it._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Subject | Property | Object Text | Stated Seq | Symmetric is on ƒ | Property is Symmetric ƒ | Property is Individual ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Shelly isJuggler true | Shelly | isJuggler | true | 13 | true | false | — | isJuggler\|Shelly\|true | isJuggler\|true\|Shelly | 0 | false | — |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Other Property** | Her properties that no FactPatterns row gives a table or a column: a property added in her ontology or its concept form (favoriteColor, say). Each is a row here, as her Properties table has it, so this model can say whatever her ontology can; the values stated with it are OtherFacts. The rows follow her ontology (it is where a property is added, renamed or removed). Give a property a column or a table and a FactPatterns row, and it leaves this table. | — |
| Name | 与 label 相同。 | _The property, as the page words it._ |
| Reasoning | 一个已定义的属性。 | _The world this row belongs to._ |
| Label | 一个已定义的属性。 | _How the page words the property._ |
| Property Kind | 一个已定义的属性。 | _datatype (its value is a value, such as a colour) or object (its value is another individual)._ |
| Datatype | 一个已定义的属性。 | _The kind of value a datatype property takes, as her ontology says it (xsd:string)._ |
| Domain Class | 一个已定义的属性。 | _The class of what the property is about, if her ontology says one._ |
| Range Class | 一个已定义的属性。 | _The class of the individual an object property points at, if her ontology says one._ |
| Has One Current Value | 当空字符串时为真。 | _Her ontology keeps one current value of the property per individual._ |
| Is Symmetric | 当空字符串时为真。 | _Whether the property is symmetric in her ontology: with the Symmetric rule on, a fact stated one way is concluded the other (OtherFacts MirrorIsConcluded)._ |
| Sort Order | 一个已定义的属性。 | _Position among her properties._ |
| Value is Individual | 当property kind为“object”时为真。 | _Its values are individuals of the town (an object property), not values such as a colour._ |
| Count of Stated Facts | 与other property相关的“other facts”的数量。 | _Stated facts that use the property._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Label | Property Kind | Datatype | Domain Class | Range Class | Has One Current Value | Is Symmetric | Sort Order | Value is Individual ƒ | Count of Stated Facts ƒ |
|---|---|---|---|---|---|---|---|---|---|---|
| has favorite color | has favorite color | datatype | xsd:string | Person | — | true | false | 12 | — | 0 |
| has address | has address | datatype | xsd:string | Person | — | true | false | 13 | — | 0 |
| is juggler | is juggler | datatype | xsd:boolean | Person | — | true | false | 14 | — | 1 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Property Definition** | Each property a fact can be stated with, and whether it is part of the town's ontology now. | — |
| Name | 与 label 相同。 | _The property, as the page words it._ |
| Reasoning | 一个已定义的属性。 | _The world this row belongs to._ |
| Label | 一个已定义的属性。 | _How the page words the property._ |
| Is Defined | 当空字符串时为真。 | _The property is part of the town's ontology. Switched off, its facts are kept in her ontology but none is in effect, so the town holds none of them and the pages do not offer it._ |
| Grandparent Defined Unit | 按优先级确定:当以下全部成立:标志“defined”已设置且property definition ID为“isGrandparentOf”时取 1;其余情况取 0。 | _1 when this row is isGrandparentOf and it is in the town's ontology._ |
| Ancestor Defined Unit | 按优先级确定:当以下全部成立:标志“defined”已设置且property definition ID为“isAncestorOf”时取 1;其余情况取 0。 | _1 when this row is isAncestorOf and it is in the town's ontology._ |
| Pick Group | 一个已定义的属性。 | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Sort Order | 一个已定义的属性。 | _Position among her properties._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Label | Is Defined | Grandparent Defined Unit ƒ | Ancestor Defined Unit ƒ | Pick Group | Sort Order |
|---|---|---|---|---|---|---|
| is parent of | is parent of | true | 0 | 0 | family | 1 |
| is child of | is child of | true | 0 | 0 | family | 2 |
| is spouse of | is spouse of | true | 0 | 0 | family | 3 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Pick Group** | The groups the town's pop-up sorts its picks into (a relationship, a rule and a defined class each belong to one, by their PickGroup): a new group is a row. A pick with no group (a property an AI just added) lands in Other. | — |
| Name | 与 label 相同。 | _The group, as the page words it._ |
| Label | 一个已定义的属性。 | _How the pop-up words the group._ |
| Description | 一个已定义的属性。 | _What the group is about, in plain words: the hover over its heading._ |
| Sort Order | 一个已定义的属性。 | _Position of the group in the pop-up._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Family | Family | Who is whose: parents, children, spouses, and what follows down the generations. | 1 |
| Friends and siblings | Friends and siblings | Links that hold both ways: who plays with whom, who fights whom. | 2 |
| School | School | Who attends where, what that makes somebody (a Student) and somewhere (a School), and what a school is that the town works out. | 3 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Pick Link** | Connections between picks that no axiom column states (a class the closed world defines, the classes a rule produces); the others are read from ERBTables axioms and ERBFields OWL definitions, never stored here. | — |
| Name | 与 pick link ID 相同。 | _The connection's key._ |
| From Pick | 一个已定义的属性。 | _A FactPatterns id (rule:domain, defined:isA:BigSchool), a PropertyDefinitions id (attends) or a class name (Student, School)._ |
| Relation | 一个已定义的属性。 | _produces (a rule makes a class), reads (a class reads another class), counts (a class counts the rows of a relationship), needs (it cannot work without the other: ticking it switches the other on)._ |
| To Pick | 一个已定义的属性。 | _The other end of the connection._ |
| Is Required | 当空字符串时为真。 | _True when FromPick cannot work without ToPick: ticking FromPick switches ToPick on, and ToPick cannot be switched off while FromPick is on._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | From Pick | Relation | To Pick | Is Required |
|---|---|---|---|---|
| rule:domain\|produces\|Student | rule:domain | produces | Student | false |
| rule:domain\|produces\|School | rule:domain | produces | School | false |
| defined:isA:EmptyBuilding\|counts\|attends | defined:isA:EmptyBuilding | counts | attends | true |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Street Feature** | Everything the street can draw, one row each; whether it does now is the field of the one world row the row's SwitchField names. The street shows what it is given: it knows how to draw friends playing, a juggler, siblings fighting, a favorite color, an address, a student's cap, a big school with its bus, an empty school, and nothing of what gives somebody a sibling or makes them a juggler. A row switched off makes the street skip that drawing (the town still holds the fact), so the street can be shown with few of its features or all. The switches are the town's: an unsaved change, part of every version, and a template or a reset brings version 1's. | — |
| Name | 与 label 相同。 | _The drawing, as the page words it._ |
| Reasoning | 一个已定义的属性。 | _The world this row belongs to._ |
| Label | 一个已定义的属性。 | _How the page words the drawing._ |
| Description | 一个已定义的属性。 | _What the street draws, in plain words, and which fact of the town it reads: the hover over the drawing's switch._ |
| Street Feature Group | 一个已定义的属性。 | _The heading this feature is listed under in the street's settings (a StreetFeatureGroups row). Blank: listed under Other._ |
| Switch Field | 一个已定义的属性。 | _The field of the one world row (Reasoning, and the ontology's Graphs row field of the same name) that says whether the street draws this feature. A feature is off only when that field is false._ |
| Sort Order | 一个已定义的属性。 | _Position in the list._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Label | Description | Switch Field | Sort Order |
|---|---|---|---|---|
| Friends play at the park | Friends play at the park | Friends (is friend of, both ways) go to the park every afternoon, school or not, and play there together until it is time to go home. Reads the Friendships. | StreetFriendsPlayIsOn | 1 |
| A juggler juggles | A juggler juggles | Whoever is a juggler (is juggler: true) goes to the spot beside the park in a clown hat and juggles three balls, and ignores their friends. Off, they are a person like any other and play with their friends. | StreetJugglerIsOn | 2 |
| Siblings fight at night | Siblings fight at night | Two people of whom is sibling of is said (from either end) who live in one house fight each night: they shake in a cloud of dust and stars. Reads is sibling of. | StreetSiblingFightsIsOn | 3 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Street Feature Group** | The headings the street's settings group its features under. A catalog: which features are on is said by the world row (each feature's SwitchField). | — |
| Name | 与 label 相同。 | _The group's name._ |
| Label | 一个已定义的属性。 | _The group's heading in the street's settings._ |
| Description | 一个已定义的属性。 | _What the group's features have in common: the hover of its heading._ |
| Sort Order | 一个已定义的属性。 | _Order of the groups in the street's settings._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Out and about | Out and about | What people do on the street: play, juggle, fight. | 1 |
| Who they are | Who they are | What a person's picture and house say about them: a color, an address, a cap. | 2 |
| Schools | Schools | Whether children go to school, and how schools are drawn: big, with a bus, or empty. | 3 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Fact Pattern** | Where each kind of fact of her ontology lives in this model, and where each of her conclusions shows. This is the contract the two rulebooks are kept level by: tools/ontology-to-sdlaf.mjs fills this model's rows from her stated facts, tools/sdlaf-to-ontology.mjs states this model's rows as her facts, and a test holds the two to the same conclusions. Kinds: things (the table of individuals: its Label, SortOrder and Portrait are the thing's), portraits (the pictures, the same rows in both), class (an asserted class is a yes/no column), attribute (a value is a column), record (each statement is a row, the latest in effect), link (a row between two individuals; a flag when one table holds two properties, and when the table's rows are candidates: the flag then says which candidate is stated), other (carried word for word), properties (her properties no pattern names, as rows, so the model can say whatever her ontology can: its ObjectField words the property, its FlagField says its values are individuals), pairs (candidate rows: every ordered pair of another table's rows; with StartField and EndField, only two rows that meet, the first one's end being the second one's start; with WholeField, only where the source table has the row running from the first one's start to the second one's end, which the candidate then links to), lineage (the link the family tree is drawn by: its subject stands a generation above its object), conclusion and contradiction (the computed flag that says so), pending (a count of conclusions the rounds did not reach), switch (a rule's switch), total (a count of the whole town), setting (a value of the world row the rules read; ObjectField names the field, which the ontology's world row has under the same name), street (a setting of the street's picture, held the same way), features (the catalog of what the street can draw: its FlagField names the column that holds each row's switch, a field of the world row), featureGroups, groups and pickLinks (the catalogs the pages group and relate the picks by), defined (a class the model works out; SwitchField is its switch on the world row), definitions (her properties as rows). A conclusion or a contradiction also names the rule that answers for it and the count that rolls it up. | — |
| Name | 与 fact pattern ID 相同。 | _The pattern's key._ |
| Kind | 一个已定义的属性。 | _things, portraits, class, attribute, record, link, other, properties, definitions, pairs, lineage, conclusion, contradiction, defined, pending, switch, total, setting, street, features, featureGroups, groups or pickLinks._ |
| Property | 一个已定义的属性。 | _Her property (or, for a switch, her rule; for a contradiction, the two properties that exclude each other)._ |
| Object Class | 一个已定义的属性。 | _For isA: the class._ |
| Wording | 一个已定义的属性。 | _The fact in words, between subject and object._ |
| Inverse Wording | 一个已定义的属性。 | _How the fact reads from its object's side, for a card that lists it there (South Park Elementary: is attended by Stan). Blank: the object's card does not list it._ |
| Table Name | 一个已定义的属性。 | _The table of this model that holds it._ |
| Subject Field | 一个已定义的属性。 | _The field holding the fact's subject. Blank: the row itself is the subject._ |
| Object Field | 一个已定义的属性。 | _The field holding the fact's object or value._ |
| Flag Field | 一个已定义的属性。 | _The yes/no field that says the fact is stated (class, link), switched on (record), concluded (conclusion) or contradicted (contradiction). Blank on a link: a row is a stated fact. On the features row: the column of the catalog that names each feature's switch, a field of the world row._ |
| In Effect Field | 一个已定义的属性。 | _For a record: the yes/no field that says this is the one in effect._ |
| Seq Field | 一个已定义的属性。 | _The field holding when it was stated (record, other), or the candidate's number (pairs)._ |
| Property Field | 一个已定义的属性。 | _For other facts: the field holding her property._ |
| Source Table | 一个已定义的属性。 | _For pairs: the table whose rows are paired._ |
| Start Field | 一个已定义的属性。 | _For pairs of rows that meet: the source table's field where a row starts._ |
| End Field | 一个已定义的属性。 | _For pairs of rows that meet: the source table's field where a row ends. Two rows are paired when the first one's end is the second one's start._ |
| Whole Field | 一个已定义的属性。 | _For pairs of rows that meet: the field of this table that links to the source row running from the first one's start to the second one's end. Where the source table has no such row there is no candidate._ |
| Rule | 一个已定义的属性。 | _For a conclusion or a contradiction: her rule that answers for it (the Property of that rule's switch)._ |
| Count Field | 一个已定义的属性。 | _For a conclusion or a contradiction: the field of Reasoning that counts it._ |
| Badge | 一个已定义的属性。 | _For a class (kind class or defined): the badge an individual wears on the town's graph beside a stop while the class holds of them, as the street draws it: student (a graduation cap), bus (goes to a big school: the bus takes them), big (a big school's BIG sign), empty (an empty building's EMPTY sign). Blank: no badge._ |
| Switch Field | 一个已定义的属性。 | _For a defined class: the field of the one world row (the switch rows' TableName) that switches the class on and off; the town's pop-up draws it as the class's checkbox, like a rule's._ |
| Axiom Column | 一个已定义的属性。 | _For a switch (a rule): the column of ERBTables or ERBFields the rule reads (InverseLabel, IsSymmetric, ChainOf, DomainClass, RangeClass, DisjointWith, SubPropertyOf, IsTransitive, SubClassOf), so a page can say which relationships a rule touches and which rules touch a relationship, from rows._ |
| Is Required | 当空字符串时为真。 | _For a switch (a rule): a relationship whose axiom this rule's AxiomColumn reads is incomplete without the rule (Inverse: a child link without its parent link; Symmetric: a friend link only one way). Ticking such a relationship switches the rule on with it; a rule that only enriches (Subproperty, Transitive...) is not required._ |
| Rule Glyph | 一个已定义的属性。 | _For a switch (a rule): the one character drawn in front of the rule's line in the town's panel (⇄ inverse, ↔ symmetric, ⊂ subproperty, ∘ chain, ⊥ disjoint, ⁺ transitive, ⊑ subclass, ⇥ domain and range). A rule an AI adds names its own._ |
| Pick Group | 一个已定义的属性。 | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Is Addition | 当空字符串时为真。 | _For a switch: TRUE for a rule this rebuild added. Her page has the five where it is FALSE._ |
| Sort Order | 一个已定义的属性。 | _Order of the patterns._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Kind | Property | Object Class | Wording | Inverse Wording | Table Name | Subject Field | Object Field | Flag Field | In Effect Field | Seq Field | Property Field | Source Table | Start Field | End Field | Whole Field | Rule | Count Field | Badge | Switch Field | Axiom Column | Is Required | Rule Glyph | Pick Group | Is Addition | Sort Order |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| individuals | things | — | — | — | — | Individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 1 |
| portraits | portraits | — | — | — | — | Portraits | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 2 |
| isA:Person | class | isA | Person | is a | — | Individuals | — | — | IsAssertedPerson | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 3 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Page Text** | The wording of this model's own pages in the South Park app (headings, button labels, hints). A page shows no word that is not a row here or a name in this rulebook. | — |
| Name | 与 page text ID 相同。 | _The text's key._ |
| Text | 一个已定义的属性。 | _The words._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Text |
|---|---|
| title | South Park, from the other side of the coin |
| lede | The same town as Talisman's explainer, said only as what it is: people, parenthoods, marriages, friendships and enrollments, as a rulebook. Each of her rules is a field, and everything that follows about each person is computed. Change anything here and her explainer, on the other side of the coin, changes with it. |
| engine-label | Computed by |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Table** | The Schema module's row per table, with what each table is in the ontology: the town model says here how rulebook-to-ontology reads it (as her ontology's classes, properties and facts). | — |
| Table Name | 一个已定义的属性。 | _The table this row is about._ |
| Ontology Role | 一个已定义的属性。 | _What the table is in the ontology: class, individuals, relationship, records, property or none (rulebook-to-ontology)._ |
| Pick Kind | 一个已定义的属性。 | _What this table is in the town's pop-up: relationship (a link between two individuals) or values (a property with a value, the one stated last current). Blank: not a pick._ |
| Ontology Label | 一个已定义的属性。 | _The class or property the table is in the ontology, and so its IRI._ |
| Subject Field | 一个已定义的属性。 | _For a relationship or records table: the field naming who the fact is about._ |
| Object Field | 一个已定义的属性。 | _For a relationship table: the field naming the other individual._ |
| Value Field | 一个已定义的属性。 | _For a records table: the field holding the value._ |
| Stated Field | 一个已定义的属性。 | _A yes/no field: a row is a stated fact only when it is TRUE._ |
| Current by | 一个已定义的属性。 | _A records table's stored field that orders a subject's records: of the rows switched on, only each subject's greatest is in effect, so a value that was replaced is not stated in the ontology._ |
| Inverse Label | 一个已定义的属性。 | _The property read from the other end (owl:inverseOf)._ |
| Inverse Stated Field | 一个已定义的属性。 | _A yes/no field: the row is stated as the inverse property when it is TRUE._ |
| Is Symmetric | 当空字符串时为真。 | _The relationship holds both ways (owl:SymmetricProperty)._ |
| Is Transitive | 当空字符串时为真。 | _The relationship carries through (owl:TransitiveProperty)._ |
| Sub Property of | 一个已定义的属性。 | _The broader property (rdfs:subPropertyOf)._ |
| Disjoint With | 一个已定义的属性。 | _A property that never links the same pair (owl:propertyDisjointWith)._ |
| Chain of | 一个已定义的属性。 | _The two properties whose chain gives this one (owl:propertyChainAxiom), comma-separated._ |
| Domain Class | 一个已定义的属性。 | _The class of what the property is said of (rdfs:domain)._ |
| Range Class | 一个已定义的属性。 | _The class of what the property links to (rdfs:range)._ |
| Is Irreflexive | 当空字符串时为真。 | _rulebook-to-ontology column IsIrreflexive._ |
| Is Asymmetric | 当空字符串时为真。 | _rulebook-to-ontology column IsAsymmetric._ |
| Rows are Distinct | 当空字符串时为真。 | _rulebook-to-ontology column RowsAreDistinct._ |

<details open>
<summary>示例数据</summary>

| Table Name | Ontology Role | Pick Kind | Ontology Label | Subject Field | Object Field | Value Field | Stated Field | Current by | Inverse Label | Inverse Stated Field | Is Symmetric | Is Transitive | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class | Is Irreflexive | Is Asymmetric | Rows are Distinct |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Parenthoods | relationship | relationship | isParentOf | Parent | Child | — | IsStatedAsParentOf | — | isChildOf | IsStatedAsChildOf | — | — | isAncestorOf | isSpouseOf | — | — | — | true | true | — |
| Marriages | relationship | relationship | isSpouseOf | PartnerA | PartnerB | — | — | — | — | — | true | — | — | — | — | — | — | true | — | — |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Field** | The Schema module's row per field, with what each field is in the ontology, where the structure does not say it. | — |
| ERB Table | 一个已定义的属性。 | _The table of the field._ |
| Field Name | 一个已定义的属性。 | _The field this row is about._ |
| Ontology Role | 一个已定义的属性。 | _What the field is in the ontology: property, type, label, seeAlso or none (rulebook-to-ontology)._ |
| Pick Kind | 一个已定义的属性。 | _What this field is in the town's pop-up, when it is one of the things a reader can pick: rule (the switch of one of her rules or ours), defined (a class the town works out: a calculated field with its OWL definition on this row), or setting (a value the rules read). Blank: not a pick. The pop-up's picks are these rows and the ERBTables rows with a PickKind, never a list in code._ |
| Ontology Note | 一个已定义的属性。 | _For a defined field the OWL does not carry: why, in one sentence. Shown in the field's hover._ |
| Ontology Label | 一个已定义的属性。 | _The property the field is in the ontology, and so its IRI._ |
| Type of | 一个已定义的属性。 | _For a type field: the class a TRUE value says the individual belongs to._ |
| Value Field | 一个已定义的属性。 | _For a seeAlso link: the field of the linked row holding the page._ |
| Sub Class of | 一个已定义的属性。 | _For a type field: the class its class is a kind of (rdfs:subClassOf)._ |
| Intersection of | 一个已定义的属性。 | _rulebook-to-ontology column IntersectionOf._ |
| On Property | 一个已定义的属性。 | _rulebook-to-ontology column OnProperty._ |
| On Inverse | 当空字符串时为真。 | _rulebook-to-ontology column OnInverse._ |
| Has Value | 一个已定义的属性。 | _rulebook-to-ontology column HasValue._ |
| Some Values From | 一个已定义的属性。 | _rulebook-to-ontology column SomeValuesFrom._ |
| Min Count From | 一个已定义的属性。 | _rulebook-to-ontology column MinCountFrom: at least the number in this stored field of a one-row settings table (written in OWL as at least that number)._ |
| On Class | 一个已定义的属性。 | _rulebook-to-ontology column OnClass._ |
| Disjoint Classes | 一个已定义的属性。 | _rulebook-to-ontology column DisjointClasses: classes this field's class shares no member with._ |
| Include | 当空字符串时为真。 | _Whether the field is conceptual: part of the town as an ontology, and so in the OWL and every export. A field with no row here, or whose row does not say TRUE, is administrative (a label for the page, a count for a card, the scaffolding of a rule) and is left out._ |

<details open>
<summary>示例数据</summary>

| ERB Table | Field Name | Ontology Role | Pick Kind | Ontology Note | Ontology Label | Type of | Value Field | Sub Class of | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count From | On Class | Disjoint Classes | Include |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Individuals | IsAssertedPerson | type | — | — | — | Person | — | — | — | — | — | — | — | — | — | School | true |
| Individuals | IsAssertedSchool | type | — | — | — | School | — | — | — | — | — | — | — | — | — | — | true |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | 一个已定义的属性。 | _The vocabulary's name._ |
| Namespace | 一个已定义的属性。 | _The IRI every term of the vocabulary starts with._ |
| Homepage | 一个已定义的属性。 | _Where the vocabulary is described._ |
| Sort Order | 一个已定义的属性。 | _Position in the list._ |
| Omits Ontology Header | 当空字符串时为真。 | _TRUE when the vocabulary's published model has no owl:Ontology header, so the town's copy of it (rulebook-to-ontology -p profile=exact-source) has none either._ |
| Omits Labels | 当空字符串时为真。 | _TRUE when the published model gives its terms no rdfs:label, so the town's copy of it gives none._ |
| Omits Individual Declarations | 当空字符串时为真。 | _TRUE when the published model types its individuals by their class without declaring them owl:NamedIndividual, so the town's copy declares none._ |

<details open>
<summary>示例数据</summary>

| Label | Namespace | Homepage | Sort Order | Omits Ontology Header | Omits Labels | Omits Individual Declarations |
|---|---|---|---|---|---|---|
| Jessica Talisman's explainer model | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/ | 1 | true | true | true |
| Schema.org | https://schema.org/ | https://schema.org/ | 2 | false | false | false |
| FOAF (Friend of a Friend) | http://xmlns.com/foaf/0.1/ | http://xmlns.com/foaf/spec/ | 3 | false | false | false |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | 一个已定义的属性。 | _The class or individual of the ontology this links, by its name in the ontology (a class is a type field's TypeOf; an individual an Individuals row)._ |
| Property | 一个已定义的属性。 | _The property of the ontology this links, by its name in the ontology (a relationship table's or a field's OntologyLabel)._ |
| Relation | 一个已定义的属性。 | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | 一个已定义的属性。 | _The outside vocabulary._ |
| Local Name | 一个已定义的属性。 | _The outside term's name within its vocabulary._ |
| Sort Order | 一个已定义的属性。 | _Position in the list._ |

<details open>
<summary>示例数据</summary>

| Thing | Property | Relation | Local Name | Sort Order |
|---|---|---|---|---|
| Person | — | is | Person | 1 |
| School | — | is | School | 2 |
| Stan | — | is | Stan | 3 |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **World Case** | Cases that show the town read in the open world (OWL 2 RL) and in the closed world (SHACL over the rows in hand), each on a copy of the town with its Edits made. | — |
| Title | 一个已定义的属性。 | _The case in a few words._ |
| Question | 一个已定义的属性。 | _What is asked of the town._ |
| Edits | 一个已定义的属性。 | _The change made to a copy of the town before both readings are taken, as JSON: [{op: insert \| patch \| remove, table, key, values}]. Empty: the town as it is._ |
| Open World Says | 一个已定义的属性。 | _What the open-world reading (OWL 2 RL over the town as an ontology) answers, in plain words._ |
| Closed World Says | 一个已定义的属性。 | _What the closed-world reading (SHACL, or a query over the rows in hand) answers, in plain words._ |
| Lesson | 一个已定义的属性。 | _Why the two differ, or why they agree._ |
| Sort Order | 一个已定义的属性。 | _The order the cases are shown in._ |

<details open>
<summary>示例数据</summary>

| Title | Question | Edits | Open World Says | Closed World Says | Lesson | Sort Order |
|---|---|---|---|---|---|---|
| A school nobody said was a school | Say Stan is a Student. Is South Park Elementary, which he attends, a school? | [{"op": "patch", "table": "Individuals", "key": "Stan", "values": {"IsAssertedStudent": true}}] | Yes. attends has the range School, so whatever Stan attends is a school. | Not as stated: the shapes check that what a Student attends is a School, and nothing states it of South Park Elementary. (In the town as it is, nobody is stated to be a Student, so that check has nobody to look at: Student is concluded, from attends.) | The same range is a conclusion in the open world and a check in the closed one. After the conclusion is added, the check passes. | 1 |
| Absence is not a no | Is Kyle an only child? | — | Not known. Nothing states or concludes a sibling of Kyle, and nothing follows from a fact being absent. | Yes, of the rows in hand: Kyle has no parent row, so a count of his siblings is 0. | A count over the rows in hand answers for the data, not for the world. The ontology never turns "not stated" into "false". | 2 |
| A new grade replaces the old one | What if Stan is put in grade 6? | [{"op": "insert", "table": "GradeLevelRecords", "values": {"GradeLevelRecordId": "Stan\|hasGradeLevel\|case-6", "Individual": "Stan", "GradeLevel": 6, "StatedSeq": 999, "IsOn": true, "Reasoning": "south-park"}}] | Stan has grade 6, and his earlier grade is no longer stated: the town writes a person's latest grade only (the model says so). That choice is made when the town is written out; the reasoner itself only adds. | One current grade per person, so the check passes. | Which value is current is a policy of the data you keep, applied before anything is reasoned over. Inside the ontology nothing is ever taken back, and one current value stays a check (sh:maxCount 1), never an OWL axiom. | 3 |

</details>

## 2 事实类型

- **individual**可引用一个**portrait**
- **parenthood**恰好引用一个**individual**
- **marriage**恰好引用一个**individual**
- **friendship**恰好引用一个**individual**
- **enrollment**恰好引用一个**individual**
- **grandparenthood**恰好引用一个**parenthood**
- **ancestry**恰好引用一个**individual**
- **ancestry path**恰好引用一个**ancestry**
- **grade level record**恰好引用一个**individual**
- **role record**恰好引用一个**individual**
- **street feature**可引用一个**street feature group**
- **vocabulary link**恰好引用一个**vocabulary**

## 3 操作性规则

_操作性规则陈述业务**强制**、**禁止**或**建议**的内容。结构性规则来自必填字段和
外键;语义规则来自 Constraints 表,每条都依据规则手册已经计算的布尔字段
(在下方定义性规则中以 DR-N 交叉引用)。_

### 结构性约束(来自模式)

- reasoning**必须**具有label、big school min size,且street speed,并记录其是“On”与否、其是“On”与否、其是“On”与否、其是“On”与否、其是“On”与否、其是“On”与否、其是“On”与否、其是“On”与否、其是“On”与否、其是“On”与否、其是“On”与否、其是“On”与否、其是“On”与否、其是“Closed”与否、其是“On”与否、其是“On”与否、其是“On”与否、其是“On”与否、其是“On”与否、其是“On”与否、其是“On”与否,且其是“On”与否。
- portrait**必须**具有display name、page、image,且sort order。
- individual**必须**恰好引用一个“reasoning”。
- individual**必须**具有label且sort order,并记录其是“Asserted Person”与否、其是“Asserted School”与否,且其是“Asserted Student”与否。
- parenthood**必须**恰好引用一个“reasoning”。
- parenthood**必须**恰好引用一个“individual”作为其parent。
- parenthood**必须**恰好引用一个“individual”作为其child。
- parenthood**必须**记录其是“Stated As Parent of”与否且其是“Stated As Child of”与否。
- marriage**必须**恰好引用一个“reasoning”。
- marriage**必须**恰好引用一个“individual”作为其partner a。
- marriage**必须**恰好引用一个“individual”作为其partner b。
- friendship**必须**恰好引用一个“reasoning”。
- friendship**必须**恰好引用一个“individual”作为其friend a。
- friendship**必须**恰好引用一个“individual”作为其friend b。
- enrollment**必须**恰好引用一个“reasoning”。
- enrollment**必须**恰好引用一个“individual”作为其student。
- enrollment**必须**恰好引用一个“individual”作为其school。
- grandparenthood**必须**恰好引用一个“reasoning”。
- grandparenthood**必须**恰好引用一个“parenthood”作为其upper link。
- grandparenthood**必须**恰好引用一个“parenthood”作为其lower link。
- grandparenthood**必须**具有path number。
- ancestry**必须**恰好引用一个“reasoning”。
- ancestry**必须**恰好引用一个“individual”作为其ancestor。
- ancestry**必须**恰好引用一个“individual”作为其descendant。
- ancestry**必须**具有pair number,并记录其是“Stated”与否。
- ancestry path**必须**恰好引用一个“reasoning”。
- ancestry path**必须**恰好引用一个“ancestry”作为其upper。
- ancestry path**必须**恰好引用一个“ancestry”作为其lower。
- ancestry path**必须**恰好引用一个“ancestry”作为其whole。
- ancestry path**必须**具有path number。
- grade level record**必须**恰好引用一个“reasoning”。
- grade level record**必须**恰好引用一个“individual”。
- grade level record**必须**具有grade level且stated seq,并记录其是“On”与否。
- role record**必须**恰好引用一个“reasoning”。
- role record**必须**恰好引用一个“individual”。
- role record**必须**具有role且stated seq,并记录其是“On”与否。
- other fact**必须**恰好引用一个“reasoning”。
- other fact**必须**具有subject、property、object text,且stated seq。
- other property**必须**恰好引用一个“reasoning”。
- other property**必须**具有label、property kind,且sort order,并记录其具有“One Current Value”与否。
- property definition**必须**恰好引用一个“reasoning”。
- property definition**必须**具有label且sort order,并记录其是“Defined”与否。
- pick group**必须**具有label、description,且sort order。
- pick link**必须**具有from pick、relation,且to pick,并记录其是“Required”与否。
- street feature**必须**恰好引用一个“reasoning”。
- street feature**必须**具有label、description、switch field,且sort order。
- street feature group**必须**具有label、description,且sort order。
- fact pattern**必须**具有kind、table name,且sort order,并记录其是“Addition”与否。
- page text**必须**具有text。
- vocabulary**必须**具有label、namespace,且sort order,并记录其是“Omits Ontology Header”与否、其是“Omits Labels”与否,且其是“Omits Individual Declarations”与否。
- vocabulary link**必须**恰好引用一个“vocabulary”。
- vocabulary link**必须**具有relation、local name,且sort order。

## 4 定义性规则

_所有语句都表达业务领域中的真理;它们既不是过程,也不是命令。避免使用
"当且仅当",改用"仅当",以免把单向必要条件误当作等价关系。
**⚠︎ 机械** 标记表示某条规则的确定性措辞忠实但生硬——
这是可选改写的信号,不是缺陷。_

| ID | 声明式规则 |
|----|------------------|
| **DR-1 Name** | reasoning的“name”与 label 相同。 |
| **DR-2 Count of People** | reasoning的“count of people”为 reasoning的“individuals”中是“Person”的数量。 |
| **DR-3 Count of Schools** | reasoning的“count of schools”为 reasoning的“individuals”中是“School”的数量。 |
| **DR-4 Count of Stated Parent of** | reasoning的“count of stated parent of”为 reasoning的“parenthoods”中是“Stated As Parent of”的数量。 |
| **DR-5 Count of Stated Child of** | reasoning的“count of stated child of”为 reasoning的“parenthoods”中是“Stated As Child of”的数量。 |
| **DR-6 Count of Stated Marriages** | reasoning的“count of stated marriages”为 与reasoning相关的“marriages”的数量。 |
| **DR-7 Count of Stated Friendships** | reasoning的“count of stated friendships”为 与reasoning相关的“friendships”的数量。 |
| **DR-8 Count of Stated Enrollments** | reasoning的“count of stated enrollments”为 与reasoning相关的“enrollments”的数量。 |
| **DR-9 Count of Stated Individual Facts** | reasoning的“count of stated individual facts”为 与reasoning相关的所有“individuals”的“stated fact count”的总和。 |
| **DR-10 Count of Current Grade Levels** | reasoning的“count of current grade levels”为 reasoning的“grade level records”中是“Current”的数量。 |
| **DR-11 Count of Current Roles** | reasoning的“count of current roles”为 reasoning的“role records”中是“Current”的数量。 |
| **DR-12 Count of Other Facts** | reasoning的“count of other facts”为 与reasoning相关的“other facts”的数量。 |
| **DR-13 Count of Stated Ancestries** | reasoning的“count of stated ancestries”为 reasoning的“ancestries”中是“Stated”的数量。 |
| **DR-14 Count of Stated Facts** | reasoning的“count of stated facts”按 count of stated parent of加count of stated child of加count of stated marriages加count of stated friendships加count of stated enrollments加count of stated ancestries加count of stated individual facts加count of current grade levels加count of current roles加count of other facts 计算。 |
| **DR-15 Count of Child of Conclusions** | reasoning的“count of child of conclusions”为 reasoning的“parenthoods”中是“Child of is Concluded”的数量。 |
| **DR-16 Count of Parent of Conclusions** | reasoning的“count of parent of conclusions”为 reasoning的“parenthoods”中是“Parent of is Concluded”的数量。 |
| **DR-17 Count of Mirrored Marriages** | reasoning的“count of mirrored marriages”为 reasoning的“marriages”中是“Mirror is Concluded”的数量。 |
| **DR-18 Count of Mirrored Friendships** | reasoning的“count of mirrored friendships”为 reasoning的“friendships”中是“Mirror is Concluded”的数量。 |
| **DR-19 Count of Mirrored Other Facts** | reasoning的“count of mirrored other facts”为 reasoning的“other facts”中是“Mirror is Concluded”的数量。 |
| **DR-20 Count of Grandparent Conclusions** | reasoning的“count of grandparent conclusions”为 reasoning的“grandparenthoods”中是“Concluded”的数量。 |
| **DR-21 Count of Person Conclusions** | reasoning的“count of person conclusions”为 reasoning的“individuals”中是“Person Concluded”的数量。 |
| **DR-22 Count of Student Conclusions** | reasoning的“count of student conclusions”为 reasoning的“individuals”中是“Student Concluded”的数量。 |
| **DR-23 Count of School Conclusions** | reasoning的“count of school conclusions”为 reasoning的“individuals”中是“School Concluded”的数量。 |
| **DR-24 Count of Ancestors From Parenthoods** | reasoning的“count of ancestors from parenthoods”为 reasoning的“ancestries”中是“Concluded From Parenthood”的数量。 |
| **DR-25 Count of Ancestors Through Others** | reasoning的“count of ancestors through others”为 reasoning的“ancestries”中是“Concluded Through Others”的数量。 |
| **DR-26 Count of Conclusions** | reasoning的“count of conclusions”按 count of child of conclusions加count of parent of conclusions加count of mirrored marriages加count of mirrored friendships加count of grandparent conclusions加count of ancestors from parenthoods加count of ancestors through others加count of person conclusions加count of student conclusions加count of school conclusions加count of mirrored other facts 计算。 |
| **DR-27 Count of Contradictions** | reasoning的“count of contradictions”为 reasoning的“parenthoods”中是“Contradiction”的数量。 |
| **DR-28 Count of Person Schools** | reasoning的“count of person schools”为 reasoning的“individuals”中是“Person and School”的数量。 |
| **DR-29 Count of Axiom Violations** | reasoning的“count of axiom violations”按 count of self parenthoods加count of reversed parenthoods加count of self marriages加count of self friendships加count of person schools 计算。 |
| **DR-30 Count of Self Friendships** | reasoning的“count of self friendships”为 reasoning的“friendships”中是“Self Link”的数量。 |
| **DR-31 Count of Self Marriages** | reasoning的“count of self marriages”为 reasoning的“marriages”中是“Self Link”的数量。 |
| **DR-32 Count of Reversed Parenthoods** | reasoning的“count of reversed parenthoods”为 reasoning的“parenthoods”中是“Reversed”的数量。 |
| **DR-33 Count of Self Parenthoods** | reasoning的“count of self parenthoods”为 reasoning的“parenthoods”中是“Self Link”的数量。 |
| **DR-34 Count of Big Schools** | reasoning的“count of big schools”为 reasoning的“individuals”中是“Big School”的数量。 |
| **DR-35 Is Consistent** | 当以下全部成立:count of contradictions为0且count of axiom violations为0时,reasoning被视为“Consistent”。 |
| **DR-36 Count of Pending Ancestries** | reasoning的“count of pending ancestries”为 reasoning的“ancestries”中是“Pending”的数量。 |
| **DR-37 Count of Defined Grandparent** | reasoning的“count of defined grandparent”为 与reasoning相关的所有“property definitions”的“grandparent defined unit”的总和。 |
| **DR-38 Grandparent is Defined** | 当count of defined grandparent大于0时,reasoning被标记为“Grandparent is Defined”。 |
| **DR-39 Count of Defined Ancestor** | reasoning的“count of defined ancestor”为 与reasoning相关的所有“property definitions”的“ancestor defined unit”的总和。 |
| **DR-40 Ancestor is Defined** | 当count of defined ancestor大于0时,reasoning被标记为“Ancestor is Defined”。 |
| **DR-41 Is Complete** | 当count of pending ancestries为0时,reasoning被视为“Complete”。 |
| **DR-42 Summary** | reasoning的“summary”按 count of stated facts,接着是“ stated facts, ”,接着是count of conclusions,接着是“ conclusions, ”,接着是count of contradictions,接着是“ contradictions” 计算。 |
| **DR-43 Name** | portrait的“name”与 display name 相同。 |
| **DR-44 Name** | individual的“name”与 label 相同。 |
| **DR-45 Portrait Image** | individual的“portrait image”——取自所关联的“portrait”。 |
| **DR-46 Portrait Name** | individual的“portrait name”是所关联的“portrait”的“display name”。 |
| **DR-47 Portrait Page** | individual的“portrait page”——取自所关联的“portrait”。 |
| **DR-48 Symmetric is on** | individual的“symmetric is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-49 Domain Range is on** | individual的“domain range is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-50 Subclass is on** | individual的“subclass is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-51 Has Age** | 当age有值时,individual被视为具有“Age”。 |
| **DR-52 Stated Fact Count** | individual的“stated fact count”按 以下条件中成立的数量:标志“asserted person”已设置、标志“asserted student”已设置、标志“asserted school”已设置,且标志“age”已设置 计算。 |
| **DR-53 Count of Grade Level Records** | individual的“count of grade level records”为 与individual相关的“grade level records”的数量。 |
| **DR-54 Latest Grade Level Seq** | individual的“latest grade level seq”为 与individual相关的所有“grade level records”的“stated seq”的最大值。 |
| **DR-55 Latest Grade Level Record** | Individual的“latest grade level record”按以下优先级确定:<br>1. 当count of grade level records大于0时,取 individual ID,接着是“|hasGradeLevel|”,接着是latest grade level seq;<br>2. 其余情况取 空字符串。 |
| **DR-56 Has Grade Level** | individual的“has grade level”在所关联的“latest grade level record”是“On”时为真。 |
| **DR-57 Current Grade Level Record** | Individual的“current grade level record”按以下优先级确定:<br>1. 当标志“grade level”已设置时,取 latest grade level record;<br>2. 其余情况取 空字符串。 |
| **DR-58 Grade Level** | individual的“grade level”——取自所关联的“current grade level record”。 |
| **DR-59 Count of Role Records** | individual的“count of role records”为 与individual相关的“role records”的数量。 |
| **DR-60 Latest Role Seq** | individual的“latest role seq”为 与individual相关的所有“role records”的“stated seq”的最大值。 |
| **DR-61 Latest Role Record** | Individual的“latest role record”按以下优先级确定:<br>1. 当count of role records大于0时,取 individual ID,接着是“|hasRole|”,接着是latest role seq;<br>2. 其余情况取 空字符串。 |
| **DR-62 Has Role** | individual的“has role”在所关联的“latest role record”是“On”时为真。 |
| **DR-63 Current Role Record** | Individual的“current role record”按以下优先级确定:<br>1. 当标志“role”已设置时,取 latest role record;<br>2. 其余情况取 空字符串。 |
| **DR-64 Role** | individual的“role”——取自所关联的“current role record”。 |
| **DR-65 School Count** | individual的“school count”为 与individual相关的“enrollments”的数量。 |
| **DR-66 Student Count** | individual的“student count”为 与individual相关的“enrollments”的数量。 |
| **DR-67 Has Student Evidence** | 当以下至少一项成立:school count大于0、标志“grade level”已设置,或标志“role”已设置时,individual被视为具有“Student Evidence”。 |
| **DR-68 Is Student by Domain** | 当以下全部成立:标志“domain range is on”已设置且标志“student evidence”已设置时,individual被视为“Student by Domain”。 |
| **DR-69 Is Student** | 当以下至少一项成立:标志“asserted student”已设置或标志“student by domain”已设置时,individual被视为“Student”。 |
| **DR-70 Is Student Concluded** | 当以下全部成立:标志“student by domain”已设置且标志“asserted student”未设置时,individual被视为“Student Concluded”。 |
| **DR-71 Is Person by Subclass** | 当以下全部成立:标志“subclass is on”已设置且标志“student”已设置时,individual被视为“Person by Subclass”。 |
| **DR-72 Is Person** | 当以下至少一项成立:标志“asserted person”已设置或标志“person by subclass”已设置时,individual被视为“Person”。 |
| **DR-73 Is Person Concluded** | 当以下全部成立:标志“person by subclass”已设置且标志“asserted person”未设置时,individual被视为“Person Concluded”。 |
| **DR-74 Is School by Range** | 当以下全部成立:标志“domain range is on”已设置且student count大于0时,individual被视为“School by Range”。 |
| **DR-75 Is School** | 当以下至少一项成立:标志“asserted school”已设置或标志“school by range”已设置时,individual被视为“School”。 |
| **DR-76 Is School Concluded** | 当以下全部成立:标志“school by range”已设置且标志“asserted school”未设置时,individual被视为“School Concluded”。 |
| **DR-77 Classes** | Individual的“classes”按以下优先级确定:<br>1. 当标志“person”已设置时,取 当标志“student”已设置时为 当标志“school”已设置时为 “Person, Student, School”,其余情况为 “Person, Student”,其余情况为 当标志“school”已设置时为 “Person, School”,其余情况为 “Person”;<br>2. 当标志“student”已设置时,取 当标志“school”已设置时为 “Student, School”,其余情况为 “Student”;<br>3. 当标志“school”已设置时,取 “School”;<br>4. 其余情况取 空字符串。 |
| **DR-78 Child Count** | individual的“child count”为 individual的“parenthoods”中是“Parent of Holds”的数量。 |
| **DR-79 Parent Count** | individual的“parent count”为 individual的“parenthoods”中是“Child of Holds”的数量。 |
| **DR-80 Grandchild Count** | individual的“grandchild count”为 individual的“grandparenthoods”中是“Concluded”的数量。 |
| **DR-81 Grandparent Count** | individual的“grandparent count”为 individual的“grandparenthoods”中是“Concluded”的数量。 |
| **DR-82 Descendant Count** | individual的“descendant count”为 individual的“ancestries”中满足“”的数量。 |
| **DR-83 Ancestor Count** | individual的“ancestor count”为 individual的“ancestries”中满足“”的数量。 |
| **DR-84 Stated Spouse Count** | individual的“stated spouse count”为 与individual相关的“marriages”的数量。 |
| **DR-85 Mirrored Spouse Count** | individual的“mirrored spouse count”为 individual的“marriages”中是“Mirror is Concluded”的数量。 |
| **DR-86 Spouse Count** | individual的“spouse count”按 stated spouse count加mirrored spouse count 计算。 |
| **DR-87 Stated Friend Count** | individual的“stated friend count”为 与individual相关的“friendships”的数量。 |
| **DR-88 Mirrored Friend Count** | individual的“mirrored friend count”为 individual的“friendships”中是“Mirror is Concluded”的数量。 |
| **DR-89 Friend Count** | individual的“friend count”按 stated friend count加mirrored friend count 计算。 |
| **DR-90 Big School Min Size** | individual的“big school min size”——取自所关联的“reasoning”。 |
| **DR-91 Is Big School** | 当以下全部成立:标志“school”已设置且student count不小于big school min size时,individual被视为“Big School”。 |
| **DR-92 Is Empty Building** | 当以下全部成立:标志“school”已设置且student count为0时,individual被视为“Empty Building”。 |
| **DR-93 Big School Enrollment Count** | individual的“big school enrollment count”为 individual的“enrollments”中是“School is Big”的数量。 |
| **DR-94 Attends Big School** | 当big school enrollment count大于0时,individual被视为满足“Big School”。 |
| **DR-95 Is Person and School** | 当以下全部成立:以下至少一项成立:标志“person”已设置或标志“student”已设置且标志“school”已设置时,individual被视为“Person and School”。 |
| **DR-96 Name** | parenthood的“name”按 parent label,接着是“ is parent of ”,接着是child label 计算。 |
| **DR-97 Parent Label** | parenthood的“parent label”——取自所关联的“parent”。 |
| **DR-98 Child Label** | parenthood的“child label”——取自所关联的“child”。 |
| **DR-99 Inverse is on** | parenthood的“inverse is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-100 Symmetric is on** | parenthood的“symmetric is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-101 Disjoint is on** | parenthood的“disjoint is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-102 Parent of Holds** | 当以下至少一项成立:标志“stated as parent of”已设置或以下全部成立:标志“inverse is on”已设置且标志“stated as child of”已设置时,parenthood被标记为“Parent of Holds”。 |
| **DR-103 Child of Holds** | 当以下至少一项成立:标志“stated as child of”已设置或以下全部成立:标志“inverse is on”已设置且标志“stated as parent of”已设置时,parenthood被标记为“Child of Holds”。 |
| **DR-104 Parent of is Concluded** | 当以下全部成立:标志“parent of holds”已设置且标志“stated as parent of”未设置时,parenthood被标记为“Parent of is Concluded”。 |
| **DR-105 Child of is Concluded** | 当以下全部成立:标志“child of holds”已设置且标志“stated as child of”未设置时,parenthood被标记为“Child of is Concluded”。 |
| **DR-106 Parent Child Key** | parenthood的“parent child key”按 parent,接着是“|”,接着是child 计算。 |
| **DR-107 Child Parent Key** | parenthood的“child parent key”按 child,接着是“|”,接着是parent 计算。 |
| **DR-108 Spouse As Stated Count** | parenthood的“spouse as stated count”为 与parenthood相关的“marriages”的数量。 |
| **DR-109 Spouse As Mirrored Count** | parenthood的“spouse as mirrored count”为 与parenthood相关的“marriages”的数量。 |
| **DR-110 Parent is Spouse of Child** | 当以下至少一项成立:spouse as stated count大于0或以下全部成立:标志“symmetric is on”已设置且spouse as mirrored count大于0时,parenthood被标记为“Parent is Spouse of Child”。 |
| **DR-111 Is Contradiction** | 当以下全部成立:标志“disjoint is on”已设置、标志“parent of holds”已设置,且标志“parent is spouse of child”已设置时,parenthood被视为“Contradiction”。 |
| **DR-112 Is Self Link** | 当以下全部成立:标志“parent of holds”已设置且parent为child时,parenthood被视为“Self Link”。 |
| **DR-113 Reverse Row Count** | parenthood的“reverse row count”为 parenthood的“parenthoods”中是“Parent of Holds”的数量。 |
| **DR-114 Is Reversed** | 当以下全部成立:标志“parent of holds”已设置、reverse row count大于0,且parent不为child时,parenthood被视为“Reversed”。 |
| **DR-115 Name** | marriage的“name”按 partner a label,接着是“ is spouse of ”,接着是partner b label 计算。 |
| **DR-116 Partner a Label** | marriage的“partner a label”——取自所关联的“partner a”。 |
| **DR-117 Partner B Label** | marriage的“partner b label”——取自所关联的“partner b”。 |
| **DR-118 Symmetric is on** | marriage的“symmetric is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-119 Pair Key** | marriage的“pair key”按 partner a,接着是“|”,接着是partner b 计算。 |
| **DR-120 Reverse Key** | marriage的“reverse key”按 partner b,接着是“|”,接着是partner a 计算。 |
| **DR-121 Reverse Stated Count** | marriage的“reverse stated count”为 与marriage相关的“marriages”的数量。 |
| **DR-122 Reverse is Stated** | 当reverse stated count大于0时,marriage被标记为“Reverse is Stated”。 |
| **DR-123 Mirror is Concluded** | 当以下全部成立:标志“symmetric is on”已设置且标志“reverse is stated”未设置时,marriage被标记为“Mirror is Concluded”。 |
| **DR-124 Is Self Link** | 当partner a为partner b时,marriage被视为“Self Link”。 |
| **DR-125 Name** | friendship的“name”按 friend a label,接着是“ is friend of ”,接着是friend b label 计算。 |
| **DR-126 Friend a Label** | friendship的“friend a label”——取自所关联的“friend a”。 |
| **DR-127 Friend B Label** | friendship的“friend b label”——取自所关联的“friend b”。 |
| **DR-128 Symmetric is on** | friendship的“symmetric is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-129 Pair Key** | friendship的“pair key”按 friend a,接着是“|”,接着是friend b 计算。 |
| **DR-130 Reverse Key** | friendship的“reverse key”按 friend b,接着是“|”,接着是friend a 计算。 |
| **DR-131 Reverse Stated Count** | friendship的“reverse stated count”为 与friendship相关的“friendships”的数量。 |
| **DR-132 Reverse is Stated** | 当reverse stated count大于0时,friendship被标记为“Reverse is Stated”。 |
| **DR-133 Mirror is Concluded** | 当以下全部成立:标志“symmetric is on”已设置且标志“reverse is stated”未设置时,friendship被标记为“Mirror is Concluded”。 |
| **DR-134 Is Self Link** | 当friend a为friend b时,friendship被视为“Self Link”。 |
| **DR-135 Name** | enrollment的“name”按 student label,接着是“ attends ”,接着是school label 计算。 |
| **DR-136 Student Label** | enrollment的“student label”——取自所关联的“student”。 |
| **DR-137 School Label** | enrollment的“school label”——取自所关联的“school”。 |
| **DR-138 School is Big** | enrollment的“school is big”在所关联的“school”是“Big School”时为真。 |
| **DR-139 Name** | Grandparenthood的“name”按以下优先级确定:<br>1. 当标志“links”已设置时,取 grandparent label,接着是“ is grandparent of ”,接着是grandchild label;<br>2. 其余情况取 “(”,接着是upper link,接着是“ does not lead to ”,接着是lower link,接着是“)”。 |
| **DR-140 Grandparent** | grandparenthood的“grandparent”——取自所关联的“upper link”。 |
| **DR-141 Upper Child** | grandparenthood的“upper child”——取自所关联的“upper link”。 |
| **DR-142 Lower Parent** | grandparenthood的“lower parent”——取自所关联的“lower link”。 |
| **DR-143 Grandchild** | grandparenthood的“grandchild”——取自所关联的“lower link”。 |
| **DR-144 Grandparent Label** | grandparenthood的“grandparent label”——取自所关联的“upper link”。 |
| **DR-145 Grandchild Label** | grandparenthood的“grandchild label”——取自所关联的“lower link”。 |
| **DR-146 Upper Holds** | grandparenthood的“upper holds”在所关联的“upper link”是“Parent of Holds”时为真。 |
| **DR-147 Lower Holds** | grandparenthood的“lower holds”在所关联的“lower link”是“Parent of Holds”时为真。 |
| **DR-148 Links** | 当以下全部成立:upper child为lower parent且grandparent不为grandchild时,grandparenthood被视为满足“”。 |
| **DR-149 Chain is on** | grandparenthood的“chain is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-150 Grandparent is Defined** | grandparenthood的“grandparent is defined”在所关联的“reasoning”是“Defined”时为真。 |
| **DR-151 Holds** | 当以下全部成立:标志“links”已设置、标志“chain is on”已设置、标志“grandparent is defined”已设置、标志“upper holds”已设置,且标志“lower holds”已设置时,grandparenthood被视为满足“”。 |
| **DR-152 Holds Unit** | Grandparenthood的“holds unit”按以下优先级确定:<br>1. 当标志“holds”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-153 Pair Key** | Grandparenthood的“pair key”按以下优先级确定:<br>1. 当标志“links”已设置时,取 grandparent,接着是“|isGrandparentOf|”,接着是grandchild;<br>2. 其余情况取 空字符串。 |
| **DR-154 First Holding Path** | grandparenthood的“first holding path”为 grandparenthood的“grandparenthoods”中满足“Unit”的“path number”的最小值。 |
| **DR-155 Is Concluded** | 当以下全部成立:标志“holds”已设置且path number为first holding path时,grandparenthood被视为“Concluded”。 |
| **DR-156 Name** | ancestry的“name”按 ancestor label,接着是“ is ancestor of ”,接着是descendant label 计算。 |
| **DR-157 Ancestor Label** | ancestry的“ancestor label”——取自所关联的“ancestor”。 |
| **DR-158 Descendant Label** | ancestry的“descendant label”——取自所关联的“descendant”。 |
| **DR-159 Subproperty is on** | ancestry的“subproperty is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-160 Ancestor is Defined** | ancestry的“ancestor is defined”在所关联的“reasoning”是“Defined”时为真。 |
| **DR-161 Pair Key** | ancestry的“pair key”按 ancestor,接着是“|”,接着是descendant 计算。 |
| **DR-162 Holding Parenthood Count** | ancestry的“holding parenthood count”为 ancestry的“parenthoods”中是“Parent of Holds”的数量。 |
| **DR-163 Follows From Parenthood** | 当以下全部成立:标志“subproperty is on”已设置、标志“ancestor is defined”已设置,且holding parenthood count大于0时,ancestry被视为满足“From Parenthood”。 |
| **DR-164 Holds Directly** | 当以下至少一项成立:标志“stated”已设置或标志“follows from parenthood”已设置时,ancestry被视为满足“Directly”。 |
| **DR-165 Count of Paths in Round1** | ancestry的“count of paths in round1”为 与ancestry相关的所有“ancestry paths”的“fires in round1 unit”的总和。 |
| **DR-166 Holds After Round1** | 当以下至少一项成立:标志“holds directly”已设置或count of paths in round1大于0时,ancestry被视为满足“After Round1”。 |
| **DR-167 Count of Paths in Round2** | ancestry的“count of paths in round2”为 与ancestry相关的所有“ancestry paths”的“fires in round2 unit”的总和。 |
| **DR-168 Holds After Round2** | 当以下至少一项成立:标志“holds after round1”已设置或count of paths in round2大于0时,ancestry被视为满足“After Round2”。 |
| **DR-169 Count of Paths in Round3** | ancestry的“count of paths in round3”为 与ancestry相关的所有“ancestry paths”的“fires in round3 unit”的总和。 |
| **DR-170 Holds After Round3** | 当以下至少一项成立:标志“holds after round2”已设置或count of paths in round3大于0时,ancestry被视为满足“After Round3”。 |
| **DR-171 Holds** | 仅当ancestry被视为满足“After Round3”时,ancestry被视为满足“”。 |
| **DR-172 Is Concluded** | 当以下全部成立:标志“holds”已设置且标志“stated”未设置时,ancestry被视为“Concluded”。 |
| **DR-173 Is Concluded From Parenthood** | 当以下全部成立:标志“concluded”已设置且标志“follows from parenthood”已设置时,ancestry被视为“Concluded From Parenthood”。 |
| **DR-174 Is Concluded Through Others** | 当以下全部成立:标志“concluded”已设置且标志“follows from parenthood”未设置时,ancestry被视为“Concluded Through Others”。 |
| **DR-175 Count of Pending Paths** | ancestry的“count of pending paths”为 与ancestry相关的所有“ancestry paths”的“pending unit”的总和。 |
| **DR-176 Is Pending** | 当count of pending paths大于0时,ancestry被视为“Pending”。 |
| **DR-177 Name** | ancestry path的“name”按 ancestor label,接着是“ is ancestor of ”,接着是descendant label,接着是“ through ”,接着是middle label 计算。 |
| **DR-178 Ancestor Label** | ancestry path的“ancestor label”——取自所关联的“upper”。 |
| **DR-179 Middle Label** | ancestry path的“middle label”是所关联的“upper”的“descendant label”。 |
| **DR-180 Descendant Label** | ancestry path的“descendant label”——取自所关联的“lower”。 |
| **DR-181 Transitive is on** | ancestry path的“transitive is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-182 Upper Holds Directly** | ancestry path的“upper holds directly”在所关联的“upper”是“Holds Directly”时为真。 |
| **DR-183 Lower Holds Directly** | ancestry path的“lower holds directly”在所关联的“lower”是“Holds Directly”时为真。 |
| **DR-184 Upper Holds After Round1** | ancestry path的“upper holds after round1”在所关联的“upper”是“Holds After Round1”时为真。 |
| **DR-185 Lower Holds After Round1** | ancestry path的“lower holds after round1”在所关联的“lower”是“Holds After Round1”时为真。 |
| **DR-186 Upper Holds After Round2** | ancestry path的“upper holds after round2”在所关联的“upper”是“Holds After Round2”时为真。 |
| **DR-187 Lower Holds After Round2** | ancestry path的“lower holds after round2”在所关联的“lower”是“Holds After Round2”时为真。 |
| **DR-188 Upper Holds** | ancestry path的“upper holds”在所关联的“upper”是“Holds”时为真。 |
| **DR-189 Lower Holds** | ancestry path的“lower holds”在所关联的“lower”是“Holds”时为真。 |
| **DR-190 Whole Holds** | ancestry path的“whole holds”在所关联的“whole”是“Holds”时为真。 |
| **DR-191 Fires in Round1 Unit** | Ancestry path的“fires in round1 unit”按以下优先级确定:<br>1. 当以下全部成立:标志“transitive is on”已设置、标志“upper holds directly”已设置,且标志“lower holds directly”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-192 Fires in Round2 Unit** | Ancestry path的“fires in round2 unit”按以下优先级确定:<br>1. 当以下全部成立:标志“transitive is on”已设置、标志“upper holds after round1”已设置,且标志“lower holds after round1”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-193 Fires in Round3 Unit** | Ancestry path的“fires in round3 unit”按以下优先级确定:<br>1. 当以下全部成立:标志“transitive is on”已设置、标志“upper holds after round2”已设置,且标志“lower holds after round2”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-194 Pending Unit** | Ancestry path的“pending unit”按以下优先级确定:<br>1. 当以下全部成立:标志“transitive is on”已设置、标志“upper holds”已设置、标志“lower holds”已设置,且标志“whole holds”未设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-195 Name** | grade level record的“name”按 individual label,接着是“ has grade level ”,接着是grade level 计算。 |
| **DR-196 Individual Label** | grade level record的“individual label”——取自所关联的“individual”。 |
| **DR-197 Individual Latest Seq** | grade level record的“individual latest seq”是所关联的“individual”的“latest grade level seq”。 |
| **DR-198 Is Current** | 当以下全部成立:标志“on”已设置且stated seq为individual latest seq时,grade level record被视为“Current”。 |
| **DR-199 Name** | role record的“name”按 individual label,接着是“ has role ”,接着是role 计算。 |
| **DR-200 Individual Label** | role record的“individual label”——取自所关联的“individual”。 |
| **DR-201 Individual Latest Seq** | role record的“individual latest seq”是所关联的“individual”的“latest role seq”。 |
| **DR-202 Is Current** | 当以下全部成立:标志“on”已设置且stated seq为individual latest seq时,role record被视为“Current”。 |
| **DR-203 Name** | other fact的“name”按 subject,接着是一个空格,接着是property,接着是一个空格,接着是object text 计算。 |
| **DR-204 Symmetric is on** | other fact的“symmetric is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-205 Property is Symmetric** | other fact的“property is symmetric”在所关联的“property”是“Symmetric”时为真。 |
| **DR-206 Property is Individual** | other fact的“property is individual”在所关联的“property”是“Individual”时为真。 |
| **DR-207 Pair Key** | other fact的“pair key”按 property,接着是“|”,接着是subject,接着是“|”,接着是object text 计算。 |
| **DR-208 Reverse Key** | other fact的“reverse key”按 property,接着是“|”,接着是object text,接着是“|”,接着是subject 计算。 |
| **DR-209 Reverse Stated Count** | other fact的“reverse stated count”为 与other fact相关的“other facts”的数量。 |
| **DR-210 Reverse is Stated** | 当reverse stated count大于0时,other fact被标记为“Reverse is Stated”。 |
| **DR-211 Mirror is Concluded** | 当以下全部成立:标志“symmetric is on”已设置、标志“property is symmetric”已设置、标志“property is individual”已设置,且标志“reverse is stated”未设置时,other fact被标记为“Mirror is Concluded”。 |
| **DR-212 Name** | other property的“name”与 label 相同。 |
| **DR-213 Value is Individual** | 当property kind为“object”时,other property被标记为“Value is Individual”。 |
| **DR-214 Count of Stated Facts** | other property的“count of stated facts”为 与other property相关的“other facts”的数量。 |
| **DR-215 Name** | property definition的“name”与 label 相同。 |
| **DR-216 Grandparent Defined Unit** | Property definition的“grandparent defined unit”按以下优先级确定:<br>1. 当以下全部成立:标志“defined”已设置且property definition ID为“isGrandparentOf”时,取 1;<br>2. 其余情况取 0。 |
| **DR-217 Ancestor Defined Unit** | Property definition的“ancestor defined unit”按以下优先级确定:<br>1. 当以下全部成立:标志“defined”已设置且property definition ID为“isAncestorOf”时,取 1;<br>2. 其余情况取 0。 |
| **DR-218 Name** | pick group的“name”与 label 相同。 |
| **DR-219 Name** | pick link的“name”与 pick link ID 相同。 |
| **DR-220 Name** | street feature的“name”与 label 相同。 |
| **DR-221 Name** | street feature group的“name”与 label 相同。 |
| **DR-222 Name** | fact pattern的“name”与 fact pattern ID 相同。 |
| **DR-223 Name** | page text的“name”与 page text ID 相同。 |

## 5 到模式的可追溯性

_表达式列是规则在 文档 记法中的定义——
与规则手册存储的逻辑相同,只是为业务读者书写。_

| 模式元素 | 类别 | 表达式 |
|----------------|------|------------|
| **Reasoning.Name** | 公式 | `Label` |
| **Reasoning.CountOfPeople** | 汇总 | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfSchools** | 汇总 | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedParentOf** | 汇总 | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfStatedChildOf** | 汇总 | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfStatedMarriages** | 汇总 | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfStatedFriendships** | 汇总 | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfStatedEnrollments** | 汇总 | `Count(Enrollments via Reasoning)` |
| **Reasoning.CountOfStatedIndividualFacts** | 汇总 | `Sum(Individuals.StatedFactCount via Reasoning)` |
| **Reasoning.CountOfCurrentGradeLevels** | 汇总 | `Count(GradeLevelRecords via Reasoning)` |
| **Reasoning.CountOfCurrentRoles** | 汇总 | `Count(RoleRecords via Reasoning)` |
| **Reasoning.CountOfOtherFacts** | 汇总 | `Count(OtherFacts via Reasoning)` |
| **Reasoning.CountOfStatedAncestries** | 汇总 | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | 公式 | `CountOfStatedParentOf + CountOfStatedChildOf + CountOfStatedMarriages + CountOfStatedFriendships + CountOfStatedEnrollments + CountOfStatedAncestries + CountOfStatedIndividualFacts + CountOfCurrentGradeLevels + CountOfCurrentRoles + CountOfOtherFacts` |
| **Reasoning.CountOfChildOfConclusions** | 汇总 | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfParentOfConclusions** | 汇总 | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfMirroredMarriages** | 汇总 | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfMirroredFriendships** | 汇总 | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfMirroredOtherFacts** | 汇总 | `Count(OtherFacts via Reasoning)` |
| **Reasoning.CountOfGrandparentConclusions** | 汇总 | `Count(Grandparenthoods via Reasoning)` |
| **Reasoning.CountOfPersonConclusions** | 汇总 | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStudentConclusions** | 汇总 | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfSchoolConclusions** | 汇总 | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfAncestorsFromParenthoods** | 汇总 | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfAncestorsThroughOthers** | 汇总 | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfConclusions** | 公式 | `CountOfChildOfConclusions + CountOfParentOfConclusions + CountOfMirroredMarriages + CountOfMirroredFriendships + CountOfGrandparentConclusions + CountOfAncestorsFromParenthoods + CountOfAncestorsThroughOthers + CountOfPersonConclusions + CountOfStudentConclusions + CountOfSchoolConclusions + CountOfMirroredOtherFacts` |
| **Reasoning.CountOfContradictions** | 汇总 | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfPersonSchools** | 汇总 | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfAxiomViolations** | 公式 | `CountOfSelfParenthoods + CountOfReversedParenthoods + CountOfSelfMarriages + CountOfSelfFriendships + CountOfPersonSchools` |
| **Reasoning.CountOfSelfFriendships** | 汇总 | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfSelfMarriages** | 汇总 | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfReversedParenthoods** | 汇总 | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfSelfParenthoods** | 汇总 | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfBigSchools** | 汇总 | `Count(Individuals via Reasoning)` |
| **Reasoning.IsConsistent** | 公式 | `And(CountOfContradictions = 0, CountOfAxiomViolations = 0)` |
| **Reasoning.CountOfPendingAncestries** | 汇总 | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfDefinedGrandparent** | 汇总 | `Sum(PropertyDefinitions.GrandparentDefinedUnit via Reasoning)` |
| **Reasoning.GrandparentIsDefined** | 公式 | `CountOfDefinedGrandparent > 0` |
| **Reasoning.CountOfDefinedAncestor** | 汇总 | `Sum(PropertyDefinitions.AncestorDefinedUnit via Reasoning)` |
| **Reasoning.AncestorIsDefined** | 公式 | `CountOfDefinedAncestor > 0` |
| **Reasoning.IsComplete** | 公式 | `CountOfPendingAncestries = 0` |
| **Reasoning.Summary** | 公式 | `Concat(CountOfStatedFacts, " stated facts, ", CountOfConclusions, " conclusions, ", CountOfContradictions, " contradictions")` |
| **Portraits.Name** | 公式 | `DisplayName` |
| **Individuals.Name** | 公式 | `Label` |
| **Individuals.PortraitImage** | 查找 | `Lookup(Portraits.Image via Portrait)` |
| **Individuals.PortraitName** | 查找 | `Lookup(Portraits.DisplayName via Portrait)` |
| **Individuals.PortraitPage** | 查找 | `Lookup(Portraits.Page via Portrait)` |
| **Individuals.SymmetricIsOn** | 查找 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Individuals.DomainRangeIsOn** | 查找 | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.SubclassIsOn** | 查找 | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.HasAge** | 公式 | `Age <> ""` |
| **Individuals.StatedFactCount** | 公式 | `If(IsAssertedPerson, 1, 0) + If(IsAssertedStudent, 1, 0) + If(IsAssertedSchool, 1, 0) + If(HasAge, 1, 0)` |
| **Individuals.CountOfGradeLevelRecords** | 汇总 | `Count(GradeLevelRecords via Individual)` |
| **Individuals.LatestGradeLevelSeq** | 汇总 | `Max(GradeLevelRecords.StatedSeq via Individual)` |
| **Individuals.LatestGradeLevelRecord** | 公式 | `If(CountOfGradeLevelRecords > 0, Concat(IndividualId, "\|hasGradeLevel\|", LatestGradeLevelSeq), "")` |
| **Individuals.HasGradeLevel** | 查找 | `Lookup(GradeLevelRecords.IsOn via LatestGradeLevelRecord)` |
| **Individuals.CurrentGradeLevelRecord** | 公式 | `If(HasGradeLevel, LatestGradeLevelRecord, "")` |
| **Individuals.GradeLevel** | 查找 | `Lookup(GradeLevelRecords.GradeLevel via CurrentGradeLevelRecord)` |
| **Individuals.CountOfRoleRecords** | 汇总 | `Count(RoleRecords via Individual)` |
| **Individuals.LatestRoleSeq** | 汇总 | `Max(RoleRecords.StatedSeq via Individual)` |
| **Individuals.LatestRoleRecord** | 公式 | `If(CountOfRoleRecords > 0, Concat(IndividualId, "\|hasRole\|", LatestRoleSeq), "")` |
| **Individuals.HasRole** | 查找 | `Lookup(RoleRecords.IsOn via LatestRoleRecord)` |
| **Individuals.CurrentRoleRecord** | 公式 | `If(HasRole, LatestRoleRecord, "")` |
| **Individuals.Role** | 查找 | `Lookup(RoleRecords.Role via CurrentRoleRecord)` |
| **Individuals.SchoolCount** | 汇总 | `Count(Enrollments via Student)` |
| **Individuals.StudentCount** | 汇总 | `Count(Enrollments via School)` |
| **Individuals.HasStudentEvidence** | 公式 | `Or(SchoolCount > 0, HasGradeLevel, HasRole)` |
| **Individuals.IsStudentByDomain** | 公式 | `And(DomainRangeIsOn, HasStudentEvidence)` |
| **Individuals.IsStudent** | 公式 | `If(Or(IsAssertedStudent, IsStudentByDomain), True())` |
| **Individuals.IsStudentConcluded** | 公式 | `If(And(IsStudentByDomain, Not(IsAssertedStudent)), True())` |
| **Individuals.IsPersonBySubclass** | 公式 | `And(SubclassIsOn, IsStudent)` |
| **Individuals.IsPerson** | 公式 | `If(Or(IsAssertedPerson, IsPersonBySubclass), True())` |
| **Individuals.IsPersonConcluded** | 公式 | `If(And(IsPersonBySubclass, Not(IsAssertedPerson)), True())` |
| **Individuals.IsSchoolByRange** | 公式 | `And(DomainRangeIsOn, StudentCount > 0)` |
| **Individuals.IsSchool** | 公式 | `If(Or(IsAssertedSchool, IsSchoolByRange), True())` |
| **Individuals.IsSchoolConcluded** | 公式 | `If(And(IsSchoolByRange, Not(IsAssertedSchool)), True())` |
| **Individuals.Classes** | 公式 | `If(IsPerson, If(IsStudent, If(IsSchool, "Person, Student, School", "Person, Student"), If(IsSchool, "Person, School", "Person")), If(IsStudent, If(IsSchool, "Student, School", "Student"), If(IsSchool, "School", "")))` |
| **Individuals.ChildCount** | 汇总 | `Count(Parenthoods via Parent)` |
| **Individuals.ParentCount** | 汇总 | `Count(Parenthoods via Child)` |
| **Individuals.GrandchildCount** | 汇总 | `Count(Grandparenthoods via Grandparent)` |
| **Individuals.GrandparentCount** | 汇总 | `Count(Grandparenthoods via Grandchild)` |
| **Individuals.DescendantCount** | 汇总 | `Count(Ancestries via Ancestor)` |
| **Individuals.AncestorCount** | 汇总 | `Count(Ancestries via Descendant)` |
| **Individuals.StatedSpouseCount** | 汇总 | `Count(Marriages via PartnerA)` |
| **Individuals.MirroredSpouseCount** | 汇总 | `Count(Marriages via PartnerB)` |
| **Individuals.SpouseCount** | 公式 | `StatedSpouseCount + MirroredSpouseCount` |
| **Individuals.StatedFriendCount** | 汇总 | `Count(Friendships via FriendA)` |
| **Individuals.MirroredFriendCount** | 汇总 | `Count(Friendships via FriendB)` |
| **Individuals.FriendCount** | 公式 | `StatedFriendCount + MirroredFriendCount` |
| **Individuals.BigSchoolMinSize** | 查找 | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.IsBigSchool** | 公式 | `If(And(IsSchool, StudentCount >= BigSchoolMinSize), True())` |
| **Individuals.IsEmptyBuilding** | 公式 | `If(And(IsSchool, StudentCount = 0), True())` |
| **Individuals.BigSchoolEnrollmentCount** | 汇总 | `Count(Enrollments via Student)` |
| **Individuals.AttendsBigSchool** | 公式 | `If(BigSchoolEnrollmentCount > 0, True())` |
| **Individuals.IsPersonAndSchool** | 公式 | `If(And(Or(IsPerson, IsStudent), IsSchool), True())` |
| **Parenthoods.Name** | 公式 | `Concat(ParentLabel, " is parent of ", ChildLabel)` |
| **Parenthoods.ParentLabel** | 查找 | `Lookup(Individuals.Label via Parent)` |
| **Parenthoods.ChildLabel** | 查找 | `Lookup(Individuals.Label via Child)` |
| **Parenthoods.InverseIsOn** | 查找 | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **Parenthoods.SymmetricIsOn** | 查找 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Parenthoods.DisjointIsOn** | 查找 | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **Parenthoods.ParentOfHolds** | 公式 | `If(Or(IsStatedAsParentOf, And(InverseIsOn, IsStatedAsChildOf)), True())` |
| **Parenthoods.ChildOfHolds** | 公式 | `If(Or(IsStatedAsChildOf, And(InverseIsOn, IsStatedAsParentOf)), True())` |
| **Parenthoods.ParentOfIsConcluded** | 公式 | `If(And(ParentOfHolds, Not(IsStatedAsParentOf)), True())` |
| **Parenthoods.ChildOfIsConcluded** | 公式 | `If(And(ChildOfHolds, Not(IsStatedAsChildOf)), True())` |
| **Parenthoods.ParentChildKey** | 公式 | `Concat(Parent, "\|", Child)` |
| **Parenthoods.ChildParentKey** | 公式 | `Concat(Child, "\|", Parent)` |
| **Parenthoods.SpouseAsStatedCount** | 汇总 | `Count(Marriages via PairKey)` |
| **Parenthoods.SpouseAsMirroredCount** | 汇总 | `Count(Marriages via PairKey)` |
| **Parenthoods.ParentIsSpouseOfChild** | 公式 | `Or(SpouseAsStatedCount > 0, And(SymmetricIsOn, SpouseAsMirroredCount > 0))` |
| **Parenthoods.IsContradiction** | 公式 | `If(And(DisjointIsOn, ParentOfHolds, ParentIsSpouseOfChild), True())` |
| **Parenthoods.IsSelfLink** | 公式 | `If(And(ParentOfHolds, Parent = Child), True())` |
| **Parenthoods.ReverseRowCount** | 汇总 | `Count(Parenthoods via ParentChildKey)` |
| **Parenthoods.IsReversed** | 公式 | `If(And(ParentOfHolds, ReverseRowCount > 0, Parent <> Child), True())` |
| **Marriages.Name** | 公式 | `Concat(PartnerALabel, " is spouse of ", PartnerBLabel)` |
| **Marriages.PartnerALabel** | 查找 | `Lookup(Individuals.Label via PartnerA)` |
| **Marriages.PartnerBLabel** | 查找 | `Lookup(Individuals.Label via PartnerB)` |
| **Marriages.SymmetricIsOn** | 查找 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Marriages.PairKey** | 公式 | `Concat(PartnerA, "\|", PartnerB)` |
| **Marriages.ReverseKey** | 公式 | `Concat(PartnerB, "\|", PartnerA)` |
| **Marriages.ReverseStatedCount** | 汇总 | `Count(Marriages via PairKey)` |
| **Marriages.ReverseIsStated** | 公式 | `ReverseStatedCount > 0` |
| **Marriages.MirrorIsConcluded** | 公式 | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Marriages.IsSelfLink** | 公式 | `If(PartnerA = PartnerB, True())` |
| **Friendships.Name** | 公式 | `Concat(FriendALabel, " is friend of ", FriendBLabel)` |
| **Friendships.FriendALabel** | 查找 | `Lookup(Individuals.Label via FriendA)` |
| **Friendships.FriendBLabel** | 查找 | `Lookup(Individuals.Label via FriendB)` |
| **Friendships.SymmetricIsOn** | 查找 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Friendships.PairKey** | 公式 | `Concat(FriendA, "\|", FriendB)` |
| **Friendships.ReverseKey** | 公式 | `Concat(FriendB, "\|", FriendA)` |
| **Friendships.ReverseStatedCount** | 汇总 | `Count(Friendships via PairKey)` |
| **Friendships.ReverseIsStated** | 公式 | `ReverseStatedCount > 0` |
| **Friendships.MirrorIsConcluded** | 公式 | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Friendships.IsSelfLink** | 公式 | `If(FriendA = FriendB, True())` |
| **Enrollments.Name** | 公式 | `Concat(StudentLabel, " attends ", SchoolLabel)` |
| **Enrollments.StudentLabel** | 查找 | `Lookup(Individuals.Label via Student)` |
| **Enrollments.SchoolLabel** | 查找 | `Lookup(Individuals.Label via School)` |
| **Enrollments.SchoolIsBig** | 查找 | `Lookup(Individuals.IsBigSchool via School)` |
| **Grandparenthoods.Name** | 公式 | `If(Links, Concat(GrandparentLabel, " is grandparent of ", GrandchildLabel), Concat("(", UpperLink, " does not lead to ", LowerLink, ")"))` |
| **Grandparenthoods.Grandparent** | 查找 | `Lookup(Parenthoods.Parent via UpperLink)` |
| **Grandparenthoods.UpperChild** | 查找 | `Lookup(Parenthoods.Child via UpperLink)` |
| **Grandparenthoods.LowerParent** | 查找 | `Lookup(Parenthoods.Parent via LowerLink)` |
| **Grandparenthoods.Grandchild** | 查找 | `Lookup(Parenthoods.Child via LowerLink)` |
| **Grandparenthoods.GrandparentLabel** | 查找 | `Lookup(Parenthoods.ParentLabel via UpperLink)` |
| **Grandparenthoods.GrandchildLabel** | 查找 | `Lookup(Parenthoods.ChildLabel via LowerLink)` |
| **Grandparenthoods.UpperHolds** | 查找 | `Lookup(Parenthoods.ParentOfHolds via UpperLink)` |
| **Grandparenthoods.LowerHolds** | 查找 | `Lookup(Parenthoods.ParentOfHolds via LowerLink)` |
| **Grandparenthoods.Links** | 公式 | `And(UpperChild = LowerParent, Grandparent <> Grandchild)` |
| **Grandparenthoods.ChainIsOn** | 查找 | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **Grandparenthoods.GrandparentIsDefined** | 查找 | `Lookup(Reasoning.GrandparentIsDefined via Reasoning)` |
| **Grandparenthoods.Holds** | 公式 | `If(And(Links, ChainIsOn, GrandparentIsDefined, UpperHolds, LowerHolds), True())` |
| **Grandparenthoods.HoldsUnit** | 公式 | `If(Holds, 1, 0)` |
| **Grandparenthoods.PairKey** | 公式 | `If(Links, Concat(Grandparent, "\|isGrandparentOf\|", Grandchild), "")` |
| **Grandparenthoods.FirstHoldingPath** | 汇总 | `Min(Grandparenthoods.PathNumber via PairKey)` |
| **Grandparenthoods.IsConcluded** | 公式 | `If(And(Holds, PathNumber = FirstHoldingPath), True())` |
| **Ancestries.Name** | 公式 | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel)` |
| **Ancestries.AncestorLabel** | 查找 | `Lookup(Individuals.Label via Ancestor)` |
| **Ancestries.DescendantLabel** | 查找 | `Lookup(Individuals.Label via Descendant)` |
| **Ancestries.SubpropertyIsOn** | 查找 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **Ancestries.AncestorIsDefined** | 查找 | `Lookup(Reasoning.AncestorIsDefined via Reasoning)` |
| **Ancestries.PairKey** | 公式 | `Concat(Ancestor, "\|", Descendant)` |
| **Ancestries.HoldingParenthoodCount** | 汇总 | `Count(Parenthoods via ParentChildKey)` |
| **Ancestries.FollowsFromParenthood** | 公式 | `And(SubpropertyIsOn, AncestorIsDefined, HoldingParenthoodCount > 0)` |
| **Ancestries.HoldsDirectly** | 公式 | `If(Or(IsStated, FollowsFromParenthood), True())` |
| **Ancestries.CountOfPathsInRound1** | 汇总 | `Sum(AncestryPaths.FiresInRound1Unit via Whole)` |
| **Ancestries.HoldsAfterRound1** | 公式 | `If(Or(HoldsDirectly, CountOfPathsInRound1 > 0), True())` |
| **Ancestries.CountOfPathsInRound2** | 汇总 | `Sum(AncestryPaths.FiresInRound2Unit via Whole)` |
| **Ancestries.HoldsAfterRound2** | 公式 | `If(Or(HoldsAfterRound1, CountOfPathsInRound2 > 0), True())` |
| **Ancestries.CountOfPathsInRound3** | 汇总 | `Sum(AncestryPaths.FiresInRound3Unit via Whole)` |
| **Ancestries.HoldsAfterRound3** | 公式 | `If(Or(HoldsAfterRound2, CountOfPathsInRound3 > 0), True())` |
| **Ancestries.Holds** | 公式 | `If(HoldsAfterRound3, True())` |
| **Ancestries.IsConcluded** | 公式 | `If(And(Holds, Not(IsStated)), True())` |
| **Ancestries.IsConcludedFromParenthood** | 公式 | `If(And(IsConcluded, FollowsFromParenthood), True())` |
| **Ancestries.IsConcludedThroughOthers** | 公式 | `If(And(IsConcluded, Not(FollowsFromParenthood)), True())` |
| **Ancestries.CountOfPendingPaths** | 汇总 | `Sum(AncestryPaths.PendingUnit via Whole)` |
| **Ancestries.IsPending** | 公式 | `CountOfPendingPaths > 0` |
| **AncestryPaths.Name** | 公式 | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel, " through ", MiddleLabel)` |
| **AncestryPaths.AncestorLabel** | 查找 | `Lookup(Ancestries.AncestorLabel via Upper)` |
| **AncestryPaths.MiddleLabel** | 查找 | `Lookup(Ancestries.DescendantLabel via Upper)` |
| **AncestryPaths.DescendantLabel** | 查找 | `Lookup(Ancestries.DescendantLabel via Lower)` |
| **AncestryPaths.TransitiveIsOn** | 查找 | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **AncestryPaths.UpperHoldsDirectly** | 查找 | `Lookup(Ancestries.HoldsDirectly via Upper)` |
| **AncestryPaths.LowerHoldsDirectly** | 查找 | `Lookup(Ancestries.HoldsDirectly via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound1** | 查找 | `Lookup(Ancestries.HoldsAfterRound1 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound1** | 查找 | `Lookup(Ancestries.HoldsAfterRound1 via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound2** | 查找 | `Lookup(Ancestries.HoldsAfterRound2 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound2** | 查找 | `Lookup(Ancestries.HoldsAfterRound2 via Lower)` |
| **AncestryPaths.UpperHolds** | 查找 | `Lookup(Ancestries.Holds via Upper)` |
| **AncestryPaths.LowerHolds** | 查找 | `Lookup(Ancestries.Holds via Lower)` |
| **AncestryPaths.WholeHolds** | 查找 | `Lookup(Ancestries.Holds via Whole)` |
| **AncestryPaths.FiresInRound1Unit** | 公式 | `If(And(TransitiveIsOn, UpperHoldsDirectly, LowerHoldsDirectly), 1, 0)` |
| **AncestryPaths.FiresInRound2Unit** | 公式 | `If(And(TransitiveIsOn, UpperHoldsAfterRound1, LowerHoldsAfterRound1), 1, 0)` |
| **AncestryPaths.FiresInRound3Unit** | 公式 | `If(And(TransitiveIsOn, UpperHoldsAfterRound2, LowerHoldsAfterRound2), 1, 0)` |
| **AncestryPaths.PendingUnit** | 公式 | `If(And(TransitiveIsOn, UpperHolds, LowerHolds, Not(WholeHolds)), 1, 0)` |
| **GradeLevelRecords.Name** | 公式 | `Concat(IndividualLabel, " has grade level ", GradeLevel)` |
| **GradeLevelRecords.IndividualLabel** | 查找 | `Lookup(Individuals.Label via Individual)` |
| **GradeLevelRecords.IndividualLatestSeq** | 查找 | `Lookup(Individuals.LatestGradeLevelSeq via Individual)` |
| **GradeLevelRecords.IsCurrent** | 公式 | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **RoleRecords.Name** | 公式 | `Concat(IndividualLabel, " has role ", Role)` |
| **RoleRecords.IndividualLabel** | 查找 | `Lookup(Individuals.Label via Individual)` |
| **RoleRecords.IndividualLatestSeq** | 查找 | `Lookup(Individuals.LatestRoleSeq via Individual)` |
| **RoleRecords.IsCurrent** | 公式 | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **OtherFacts.Name** | 公式 | `Concat(Subject, " ", Property, " ", ObjectText)` |
| **OtherFacts.SymmetricIsOn** | 查找 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **OtherFacts.PropertyIsSymmetric** | 查找 | `Lookup(OtherProperties.IsSymmetric via Property)` |
| **OtherFacts.PropertyIsIndividual** | 查找 | `Lookup(OtherProperties.ValueIsIndividual via Property)` |
| **OtherFacts.PairKey** | 公式 | `Concat(Property, "\|", Subject, "\|", ObjectText)` |
| **OtherFacts.ReverseKey** | 公式 | `Concat(Property, "\|", ObjectText, "\|", Subject)` |
| **OtherFacts.ReverseStatedCount** | 汇总 | `Count(OtherFacts via PairKey)` |
| **OtherFacts.ReverseIsStated** | 公式 | `ReverseStatedCount > 0` |
| **OtherFacts.MirrorIsConcluded** | 公式 | `If(And(SymmetricIsOn, PropertyIsSymmetric, PropertyIsIndividual, Not(ReverseIsStated)), True())` |
| **OtherProperties.Name** | 公式 | `Label` |
| **OtherProperties.ValueIsIndividual** | 公式 | `If(PropertyKind = "object", True())` |
| **OtherProperties.CountOfStatedFacts** | 汇总 | `Count(OtherFacts via Property)` |
| **PropertyDefinitions.Name** | 公式 | `Label` |
| **PropertyDefinitions.GrandparentDefinedUnit** | 公式 | `If(And(IsDefined, PropertyDefinitionId = "isGrandparentOf"), 1, 0)` |
| **PropertyDefinitions.AncestorDefinedUnit** | 公式 | `If(And(IsDefined, PropertyDefinitionId = "isAncestorOf"), 1, 0)` |
| **PickGroups.Name** | 公式 | `Label` |
| **PickLinks.Name** | 公式 | `PickLinkId` |
| **StreetFeatures.Name** | 公式 | `Label` |
| **StreetFeatureGroups.Name** | 公式 | `Label` |
| **FactPatterns.Name** | 公式 | `FactPatternId` |
| **PageTexts.Name** | 公式 | `PageTextId` |

---

> **RuleSpeak®**——由 **Ronald G. Ross** 创立、遵循 **SBVR** 约定的声明式业务规则表示法——即将推出。在此之前，本页显示常规文档。 [www.RonRoss.info](https://www.RonRoss.info)
