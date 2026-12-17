# 📘 South Park ontology, in SDLAF — ドキュメント

_Jessica Talisman's South Park ontology as an ordinary rulebook: Schema, Data, Lookups, Aggregations and side-effect-free Functions. Every fact her page can state is a row or a column of the table it is about (a person, a parenthood, a marriage, a friendship, an enrollment, a grade level), every one of her five rules is a field, and FactPatterns says where each kind of fact lives, so the same facts go to her ontology and come back. This rebuild added two rules to her five, here as in the ontology: Subproperty (a parent is an ancestor) and Transitive (an ancestor of an ancestor is an ancestor), in Ancestries and AncestryPaths._

> ルールブックから生成された宣言的ビジネスルールです。以下の各文はビジネス
> ドメインにおける真実を表し、手続きでも命令でもありません。ルールブックの
> 数式が唯一の真実の源であり、本書はその平易な読み下しです。

## 1 ビジネス語彙

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Reasoning** | The one world the rules reason over, and the switch of each rule: her five, and the two this rebuild added (Subproperty and Transitive). Every table links here, so each rule's switch is one lookup away from the field it gates, and every count of the world rolls up to this row. | — |
| Name | label と同じ。 | _The world's name._ |
| Label | 定義済みの属性。 | _The name the page shows._ |
| Big School Min Size | 定義済みの属性。 | _A setting of the town: a school with at least this many students is a big school._ |
| Big School is on | 空文字列とき真。 | _A switch of the pages, never of the town: whether the pages show the class Big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Big School Student is on | 空文字列とき真。 | _A switch of the pages, never of the town: whether the pages show the class At a big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Empty Building is on | 空文字列とき真。 | _A switch of the pages, never of the town: whether the pages show the class Empty building (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Street Friends Play is on | 空文字列とき真。 | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Juggler is on | 空文字列とき真。 | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Sibling Fights is on | 空文字列とき真。 | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Favorite Color is on | 空文字列とき真。 | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Address is on | 空文字列とき真。 | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Student Cap is on | 空文字列とき真。 | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Go to School is on | 空文字列とき真。 | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Big School is on | 空文字列とき真。 | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street School Bus is on | 空文字列とき真。 | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Empty School is on | 空文字列とき真。 | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Speed | 定義済みの属性。 | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Street Note is Closed | 空文字列とき真。 | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Inverse is on | 空文字列とき真。 | _Her Inverse rule: a parenthood stated from one end is also true from the other._ |
| Symmetric is on | 空文字列とき真。 | _Her Symmetric rule: a marriage or a friendship is true for both people._ |
| Chain is on | 空文字列とき真。 | _Her Property chain rule: a parent of a parent is a grandparent._ |
| Domain Range is on | 空文字列とき真。 | _Her Domain and range rule, as this rebuild tells it: who attends, or has a grade level or a role, is a Student (her explainer concludes Person there); the place attended is a School._ |
| Disjoint is on | 空文字列とき真。 | _Her Disjoint rule: nobody is both the parent and the spouse of the same person._ |
| Subproperty is on | 空文字列とき真。 | _The Subproperty rule, which this rebuild added: a parent is also an ancestor (isParentOf is a subproperty of isAncestorOf)._ |
| Transitive is on | 空文字列とき真。 | _The Transitive rule, which this rebuild added: an ancestor of an ancestor is an ancestor (isAncestorOf is transitive)._ |
| Subclass is on | 空文字列とき真。 | _The Subclass rule, which this rebuild added: a member of a class is a member of the class it is a kind of (a Student is a Person)._ |
| Count of People | Reasoningの「individuals」のうち、「Person」であるものの件数。 | _Individuals known to be a Person, asserted or concluded._ |
| Count of Schools | Reasoningの「individuals」のうち、「School」であるものの件数。 | _Individuals known to be a School, asserted or concluded._ |
| Count of Stated Parent of | Reasoningの「parenthoods」のうち、「Stated As Parent of」であるものの件数。 | _Stated isParentOf facts._ |
| Count of Stated Child of | Reasoningの「parenthoods」のうち、「Stated As Child of」であるものの件数。 | _Stated isChildOf facts._ |
| Count of Stated Marriages | Reasoningに関連する「marriages」の件数。 | _Stated isSpouseOf facts._ |
| Count of Stated Friendships | Reasoningに関連する「friendships」の件数。 | _Stated isFriendOf facts._ |
| Count of Stated Enrollments | Reasoningに関連する「enrollments」の件数。 | _Stated attends facts._ |
| Count of Stated Individual Facts | Reasoningに関連する「individuals」全体での「stated fact count」の合計。 | _Facts stated on an individual's own row: its asserted classes and its age._ |
| Count of Current Grade Levels | Reasoningの「grade level records」のうち、「Current」であるものの件数。 | _Grade levels in effect (one per individual)._ |
| Count of Current Roles | Reasoningの「role records」のうち、「Current」であるものの件数。 | _Roles in effect (one per individual)._ |
| Count of Other Facts | Reasoningに関連する「other facts」の件数。 | _Stated facts this model has no table or column for._ |
| Count of Stated Ancestries | Reasoningの「ancestries」のうち、「Stated」であるものの件数。 | _Ancestor facts somebody stated outright._ |
| Count of Stated Facts | count of stated parent of たす count of stated child of たす count of stated marriages たす count of stated friendships たす count of stated enrollments たす count of stated ancestries たす count of stated individual facts たす count of current grade levels たす count of current roles たす count of other facts として計算。 | _Every stated fact in effect: what her page counts as stated._ |
| Count of Child of Conclusions | Reasoningの「parenthoods」のうち、「Child of is Concluded」であるものの件数。 | _isChildOf facts the Inverse rule concludes._ |
| Count of Parent of Conclusions | Reasoningの「parenthoods」のうち、「Parent of is Concluded」であるものの件数。 | _isParentOf facts the Inverse rule concludes._ |
| Count of Mirrored Marriages | Reasoningの「marriages」のうち、「Mirror is Concluded」であるものの件数。 | _isSpouseOf facts the Symmetric rule concludes._ |
| Count of Mirrored Friendships | Reasoningの「friendships」のうち、「Mirror is Concluded」であるものの件数。 | _isFriendOf facts the Symmetric rule concludes._ |
| Count of Mirrored Other Facts | Reasoningの「other facts」のうち、「Mirror is Concluded」であるものの件数。 | _Facts about her other properties that the Symmetric rule concludes._ |
| Count of Grandparent Conclusions | Reasoningの「grandparenthoods」のうち、「Concluded」であるものの件数。 | _isGrandparentOf facts the Property chain rule concludes, each pair once._ |
| Count of Person Conclusions | Reasoningの「individuals」のうち、「Person Concluded」であるものの件数。 | _Individuals concluded (not asserted) to be a Person: by the Subclass rule, from being a Student._ |
| Count of Student Conclusions | Reasoningの「individuals」のうち、「Student Concluded」であるものの件数。 | _Individuals concluded (not asserted) to be a Student: by the Domain and range rule._ |
| Count of School Conclusions | Reasoningの「individuals」のうち、「School Concluded」であるものの件数。 | _Individuals concluded (not asserted) to be a School._ |
| Count of Ancestors From Parenthoods | Reasoningの「ancestries」のうち、「Concluded From Parenthood」であるものの件数。 | _Ancestors the Subproperty rule concludes: a parent, whom nobody stated to be an ancestor._ |
| Count of Ancestors Through Others | Reasoningの「ancestries」のうち、「Concluded Through Others」であるものの件数。 | _Ancestors the Transitive rule concludes: an ancestor of an ancestor._ |
| Count of Conclusions | count of child of conclusions たす count of parent of conclusions たす count of mirrored marriages たす count of mirrored friendships たす count of grandparent conclusions たす count of ancestors from parenthoods たす count of ancestors through others たす count of person conclusions たす count of student conclusions たす count of school conclusions たす count of mirrored other facts として計算。 | _Every fact the rules conclude that nobody stated._ |
| Count of Contradictions | Reasoningの「parenthoods」のうち、「Contradiction」であるものの件数。 | _Parenthoods the Disjoint rule objects to._ |
| Count of Person Schools | Reasoningの「individuals」のうち、「Person and School」であるものの件数。 | _Individuals that are both a person and a school._ |
| Count of Axiom Violations | count of self parenthoods たす count of reversed parenthoods たす count of self marriages たす count of self friendships たす count of person schools として計算。 | _What the ontology's own axioms forbid and the rows state anyway: self links, parenthoods both ways, a person that is a school. Her explainer refuses a self link without a word; here it is counted._ |
| Count of Self Friendships | Reasoningの「friendships」のうち、「Self Link」であるものの件数。 | _Friendships of someone with themselves._ |
| Count of Self Marriages | Reasoningの「marriages」のうち、「Self Link」であるものの件数。 | _Marriages of someone with themselves._ |
| Count of Reversed Parenthoods | Reasoningの「parenthoods」のうち、「Reversed」であるものの件数。 | _Parenthoods that run both ways between two people._ |
| Count of Self Parenthoods | Reasoningの「parenthoods」のうち、「Self Link」であるものの件数。 | _Parenthoods of someone with themselves._ |
| Count of Big Schools | Reasoningの「individuals」のうち、「Big School」であるものの件数。 | _How many big schools the town has._ |
| Is Consistent | 次のすべてが成り立つ: count of contradictions が 0 であるおよびcount of axiom violations が 0 であるとき真。 | _No contradiction of her disjoint rule, and nothing the ontology's axioms forbid._ |
| Count of Pending Ancestries | Reasoningの「ancestries」のうち、「Pending」であるものの件数。 | _Ancestors the Transitive rule concludes and three rounds did not reach (a line of more than 8 links)._ |
| Count of Defined Grandparent | Reasoningに関連する「property definitions」全体での「grandparent defined unit」の合計。 | _1 when isGrandparentOf is in the town's ontology._ |
| Grandparent is Defined | count of defined grandparent が 0 より大きいとき真。 | _isGrandparentOf is in the town's ontology: switched off, the Property chain concludes no grandparent._ |
| Count of Defined Ancestor | Reasoningに関連する「property definitions」全体での「ancestor defined unit」の合計。 | _1 when isAncestorOf is in the town's ontology._ |
| Ancestor is Defined | count of defined ancestor が 0 より大きいとき真。 | _isAncestorOf is in the town's ontology: switched off, the Subproperty rule concludes no ancestor (and so Transitive none either)._ |
| Is Complete | count of pending ancestries が 0 であるとき真。 | _True when nothing is left to conclude: no two ancestries that hold meet without the ancestry they make up holding too._ |
| Summary | count of stated facts、続いて 「 stated facts, 」、続いて count of conclusions、続いて 「 conclusions, 」、続いて count of contradictions、続いて 「 contradictions」 として計算。 | _The whole world in one line._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Label | Big School Min Size | Big School is on | Big School Student is on | Empty Building is on | Street Friends Play is on | Street Juggler is on | Street Sibling Fights is on | Street Favorite Color is on | Street Address is on | Street Student Cap is on | Street Go to School is on | Street Big School is on | Street School Bus is on | Street Empty School is on | Street Speed | Street Note is Closed | Inverse is on | Symmetric is on | Chain is on | Domain Range is on | Disjoint is on | Subproperty is on | Transitive is on | Subclass is on | Count of People ƒ | Count of Schools ƒ | Count of Stated Parent of ƒ | Count of Stated Child of ƒ | Count of Stated Marriages ƒ | Count of Stated Friendships ƒ | Count of Stated Enrollments ƒ | Count of Stated Individual Facts ƒ | Count of Current Grade Levels ƒ | Count of Current Roles ƒ | Count of Other Facts ƒ | Count of Stated Ancestries ƒ | Count of Stated Facts ƒ | Count of Child of Conclusions ƒ | Count of Parent of Conclusions ƒ | Count of Mirrored Marriages ƒ | Count of Mirrored Friendships ƒ | Count of Mirrored Other Facts ƒ | Count of Grandparent Conclusions ƒ | Count of Person Conclusions ƒ | Count of Student Conclusions ƒ | Count of School Conclusions ƒ | Count of Ancestors From Parenthoods ƒ | Count of Ancestors Through Others ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Person Schools ƒ | Count of Axiom Violations ƒ | Count of Self Friendships ƒ | Count of Self Marriages ƒ | Count of Reversed Parenthoods ƒ | Count of Self Parenthoods ƒ | Count of Big Schools ƒ | Is Consistent ƒ | Count of Pending Ancestries ƒ | Count of Defined Grandparent ƒ | Grandparent is Defined ƒ | Count of Defined Ancestor ƒ | Ancestor is Defined ƒ | Is Complete ƒ | Summary ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| South Park | South Park | 2 | true | true | true | true | true | true | true | true | true | true | true | true | true | 2 | true | true | true | false | true | false | false | false | false | 1 | 1 | 2 | 0 | 1 | 1 | 2 | 1 | 1 | 1 | 1 | 0 | 10 | 2 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | 1 | 0 | 0 | 7 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | true | 0 | 0 | false | 0 | false | true | 10 stated facts, 7 conclusions, 0 contradictions |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Portrait** | The picture of each individual, linked from its Fandom page (never downloaded). | — |
| Name | display name と同じ。 | _Order 1. The portrait's name._ |
| Display Name | 定義済みの属性。 | _The name on the portrait's Fandom page._ |
| Page | 定義済みの属性。 | _The Fandom page credited for the portrait._ |
| Image | 定義済みの属性。 | _The original Fandom image._ |
| Sort Order | 定義済みの属性。 | _Position in the credits._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Display Name | Page | Image | Sort Order |
|---|---|---|---|---|
| Marvin Marsh | Marvin Marsh | https://southpark.fandom.com/wiki/Marvin_Marsh | https://static.wikia.nocookie.net/southpark/images/d/db/Marsh-family-grandpa-marsh-w-purple-blanket.png/revision/latest | 1 |
| Randy Marsh | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | 2 |
| Sharon Marsh | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | 3 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Individual** | Every individual of the world (owl:Thing). What is said about one individual alone is a column of its row: its age, and whether it is asserted to be a Person or a School. Whether it IS a Person or a School is a formula, because the Domain and range rule can conclude it. Everything it is linked to (parents, children, grandchildren, descendants, spouses, friends, schools, students) rolls up here. | — |
| Name | label と同じ。 | _The individual's name._ |
| Label | 定義済みの属性。 | _The name the page shows._ |
| Sort Order | 定義済みの属性。 | _Position in the cast._ |
| Reasoning | 定義済みの属性。 | _The world this row belongs to._ |
| Portrait | 定義済みの属性。 | _The individual's picture._ |
| Portrait Image | リンクされた「portrait」から取得。 | _The picture's address._ |
| Portrait Name | リンクされた「portrait」の「display name」。 | _Whose picture it is._ |
| Portrait Page | リンクされた「portrait」から取得。 | _The page the picture is linked from._ |
| Symmetric is on | リンクされた「reasoning」が「On」であるとき真。 | _The Symmetric rule's switch._ |
| Domain Range is on | リンクされた「reasoning」が「On」であるとき真。 | _The Domain and range rule's switch._ |
| Subclass is on | リンクされた「reasoning」が「On」であるとき真。 | _The Subclass rule's switch._ |
| Is Asserted Person | 空文字列とき真。 | _Stated: this individual is a Person (her isA Person)._ |
| Is Asserted School | 空文字列とき真。 | _Stated: this individual is a School (her isA School)._ |
| Is Asserted Student | 空文字列とき真。 | _Stated: this individual is a Student (her isA Student, a class this rebuild added: a kind of Person)._ |
| Age | 定義済みの属性。 | _Stated age (her hasAge)._ |
| Has Age | age に値があるとき真。 | _An age is stated._ |
| Stated Fact Count | 次の条件のうち成り立つものの数: フラグ「asserted person」が設定されている、フラグ「asserted student」が設定されている、フラグ「asserted school」が設定されている、およびフラグ「age」が設定されている として計算。 | _Facts stated on this row itself._ |
| Count of Grade Level Records | Individualに関連する「grade level records」の件数。 | _How many hasGradeLevel records this individual has, switched on or off._ |
| Latest Grade Level Seq | Individualに関連する「grade level records」全体での「stated seq」の最大値。 | _When the latest hasGradeLevel record was stated._ |
| Latest Grade Level Record | 優先順位で決定: count of grade level records が 0 より大きい場合は individual ID、続いて 「|hasGradeLevel|」、続いて latest grade level seq; それ以外の場合は 空文字列。 | _Key of the latest hasGradeLevel record._ |
| Has Grade Level | リンクされた「latest grade level record」が「On」であるとき真。 | _A hasGradeLevel value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Grade Level Record | 優先順位で決定: フラグ「grade level」が設定されている場合は latest grade level record; それ以外の場合は 空文字列。 | _Key of the hasGradeLevel record in effect, when there is one._ |
| Grade Level | リンクされた「current grade level record」から取得。 | _The hasGradeLevel value in effect._ |
| Count of Role Records | Individualに関連する「role records」の件数。 | _How many hasRole records this individual has, switched on or off._ |
| Latest Role Seq | Individualに関連する「role records」全体での「stated seq」の最大値。 | _When the latest hasRole record was stated._ |
| Latest Role Record | 優先順位で決定: count of role records が 0 より大きい場合は individual ID、続いて 「|hasRole|」、続いて latest role seq; それ以外の場合は 空文字列。 | _Key of the latest hasRole record._ |
| Has Role | リンクされた「latest role record」が「On」であるとき真。 | _A hasRole value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Role Record | 優先順位で決定: フラグ「role」が設定されている場合は latest role record; それ以外の場合は 空文字列。 | _Key of the hasRole record in effect, when there is one._ |
| Role | リンクされた「current role record」から取得。 | _The hasRole value in effect._ |
| School Count | Individualに関連する「enrollments」の件数。 | _Places this individual attends._ |
| Student Count | Individualに関連する「enrollments」の件数。 | _Individuals who attend this one._ |
| Has Student Evidence | 次のいずれかが成り立つ: school count が 0 より大きい、フラグ「grade level」が設定されている、またはフラグ「role」が設定されているとき真。 | _Something is stated that only a Student has: it attends a place, or has a grade level or a role (the domain of attends, hasGradeLevel and hasRole)._ |
| Is Student by Domain | 次のすべてが成り立つ: フラグ「domain range is on」が設定されているおよびフラグ「student evidence」が設定されているとき真。 | _The Domain and range rule makes this individual a Student._ |
| Is Student | 次のいずれかが成り立つ: フラグ「asserted student」が設定されているまたはフラグ「student by domain」が設定されているとき真。 | _Known to be a Student: asserted, or concluded by the Domain and range rule. Not known otherwise (never false)._ |
| Is Student Concluded | 次のすべてが成り立つ: フラグ「student by domain」が設定されているおよびフラグ「asserted student」が設定されていないとき真。 | _Concluded to be a Student, with nobody having stated it._ |
| Is Person by Subclass | 次のすべてが成り立つ: フラグ「subclass is on」が設定されているおよびフラグ「student」が設定されているとき真。 | _The Subclass rule makes this individual a Person: it is a Student, and a Student is a kind of Person._ |
| Is Person | 次のいずれかが成り立つ: フラグ「asserted person」が設定されているまたはフラグ「person by subclass」が設定されているとき真。 | _Known to be a Person: asserted, or concluded from being a Student by the Subclass rule. Not known otherwise (never false)._ |
| Is Person Concluded | 次のすべてが成り立つ: フラグ「person by subclass」が設定されているおよびフラグ「asserted person」が設定されていないとき真。 | _Concluded to be a Person (by the Subclass rule, from being a Student), with nobody having stated it._ |
| Is School by Range | 次のすべてが成り立つ: フラグ「domain range is on」が設定されているおよびstudent count が 0 より大きいとき真。 | _The Domain and range rule makes this individual a School: somebody attends it._ |
| Is School | 次のいずれかが成り立つ: フラグ「asserted school」が設定されているまたはフラグ「school by range」が設定されているとき真。 | _Known to be a School: asserted or concluded. Not known otherwise._ |
| Is School Concluded | 次のすべてが成り立つ: フラグ「school by range」が設定されているおよびフラグ「asserted school」が設定されていないとき真。 | _Concluded to be a School, with nobody having stated it._ |
| Classes | 優先順位で決定: フラグ「person」が設定されている場合は フラグ「student」が設定されている場合は フラグ「school」が設定されている場合は 「Person, Student, School」、それ以外の場合は 「Person, Student」、それ以外の場合は フラグ「school」が設定されている場合は 「Person, School」、それ以外の場合は 「Person」; フラグ「student」が設定されている場合は フラグ「school」が設定されている場合は 「Student, School」、それ以外の場合は 「Student」; フラグ「school」が設定されている場合は 「School」; それ以外の場合は 空文字列。 | _What this individual is known to be._ |
| Child Count | Individualの「parenthoods」のうち、「Parent of Holds」であるものの件数。 | _The is parent of links this individual's card lists: parenthoods in which it is the parent, stated that way, or concluded by the Inverse rule from an is child of._ |
| Parent Count | Individualの「parenthoods」のうち、「Child of Holds」であるものの件数。 | _The is child of links this individual's card lists: parenthoods in which it is the child, stated that way, or concluded by the Inverse rule from an is parent of. A parenthood stated only as is parent of is not counted here until the Inverse rule is on._ |
| Grandchild Count | Individualの「grandparenthoods」のうち、「Concluded」であるものの件数。 | _Grandchildren the Property chain rule concludes._ |
| Grandparent Count | Individualの「grandparenthoods」のうち、「Concluded」であるものの件数。 | _Grandparents the Property chain rule concludes._ |
| Descendant Count | Individualの「ancestries」のうち、「」を満たすものの件数。 | _Everybody this individual is an ancestor of, stated or concluded by the Subproperty and Transitive rules: with both off and nothing stated, nobody._ |
| Ancestor Count | Individualの「ancestries」のうち、「」を満たすものの件数。 | _Everybody who is an ancestor of this individual, stated or concluded by the Subproperty and Transitive rules._ |
| Stated Spouse Count | Individualに関連する「marriages」の件数。 | _Marriages this individual stated._ |
| Mirrored Spouse Count | Individualの「marriages」のうち、「Mirror is Concluded」であるものの件数。 | _Marriages stated by the other partner that the Symmetric rule mirrors to this one._ |
| Spouse Count | stated spouse count たす mirrored spouse count として計算。 | _The is spouse of links this individual's card lists: the marriages it stated, and those stated by the other partner that the Symmetric rule concludes for it._ |
| Stated Friend Count | Individualに関連する「friendships」の件数。 | _Friendships this individual stated._ |
| Mirrored Friend Count | Individualの「friendships」のうち、「Mirror is Concluded」であるものの件数。 | _Friendships stated by the other friend that the Symmetric rule mirrors to this one._ |
| Friend Count | stated friend count たす mirrored friend count として計算。 | _The is friend of links this individual's card lists: the friendships it stated, and those stated by the other friend that the Symmetric rule concludes for it._ |
| Big School Min Size | リンクされた「reasoning」から取得。 | _The town's setting BigSchoolMinSize, from the one Reasoning row._ |
| Is Big School | 次のすべてが成り立つ: フラグ「school」が設定されているおよびstudent count が big school min size 以上であるとき真。 | _A big school: a school with at least as many students as the town's setting (each who attends it is a Student, by the domain of attends). Open world: TRUE, or not known._ |
| Is Empty Building | 次のすべてが成り立つ: フラグ「school」が設定されているおよびstudent count が 0 であるとき真。 | _An empty building: a school nobody attends. Defined by the town from what is stated, so it follows the students, and never stated._ |
| Big School Enrollment Count | Individualの「enrollments」のうち、「School is Big」であるものの件数。 | _How many big schools this individual attends._ |
| Attends Big School | big school enrollment count が 0 より大きいとき真。 | _Attends at least one big school._ |
| Is Person and School | 次のすべてが成り立つ: 次のいずれかが成り立つ: フラグ「person」が設定されているまたはフラグ「student」が設定されているおよびフラグ「school」が設定されているとき真。 | _A contradiction: nothing is both a person and a school (the classes are disjoint, and a Student is a kind of Person, so a student that is a school counts too)._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Label | Sort Order | Portrait Image ƒ | Portrait Name ƒ | Portrait Page ƒ | Symmetric is on ƒ | Domain Range is on ƒ | Subclass is on ƒ | Is Asserted Person | Is Asserted School | Is Asserted Student | Age | Has Age ƒ | Stated Fact Count ƒ | Count of Grade Level Records ƒ | Latest Grade Level Seq ƒ | Latest Grade Level Record ƒ | Has Grade Level ƒ | Current Grade Level Record ƒ | Grade Level ƒ | Count of Role Records ƒ | Latest Role Seq ƒ | Latest Role Record ƒ | Has Role ƒ | Current Role Record ƒ | Role ƒ | School Count ƒ | Student Count ƒ | Has Student Evidence ƒ | Is Student by Domain ƒ | Is Student ƒ | Is Student Concluded ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Person Concluded ƒ | Is School by Range ƒ | Is School ƒ | Is School Concluded ƒ | Classes ƒ | Child Count ƒ | Parent Count ƒ | Grandchild Count ƒ | Grandparent Count ƒ | Descendant Count ƒ | Ancestor Count ƒ | Stated Spouse Count ƒ | Mirrored Spouse Count ƒ | Spouse Count ƒ | Stated Friend Count ƒ | Mirrored Friend Count ƒ | Friend Count ƒ | Big School Min Size ƒ | Is Big School ƒ | Is Empty Building ƒ | Big School Enrollment Count ƒ | Attends Big School ƒ | Is Person and School ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy | Randy | 2 | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 2 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |
| Stan | Stan | 3 | https://static.wikia.nocookie.net/southpark/images/c/c6/Stan-marsh-0.png/revision/latest | Stan Marsh | https://southpark.fandom.com/wiki/Stan_Marsh | true | true | false | true | false | false | — | false | 1 | 1 | 8 | Stan\|hasGradeLevel\|8 | true | Stan\|hasGradeLevel\|8 | 4 | 1 | 9 | Stan\|hasRole\|9 | true | Stan\|hasRole\|9 | Student | 1 | 0 | true | true | true | true | false | true | — | false | — | — | Person, Student | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 2 | — | — | 1 | true | — |
| Sharon | Sharon | 4 | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Parenthood** | One row per parenthood: a parent and a child. Her ontology states it from either end (isParentOf, isChildOf), so the row says which end stated it, and her Inverse rule is the row read from the other end: nothing more is stored. A person has many children and a child more than one parent, so the link is an entity of its own. | — |
| Name | parent label、続いて 「 is parent of 」、続いて child label として計算。 | _The parenthood in words, from the parent's end._ |
| Reasoning | 定義済みの属性。 | _The world this row belongs to._ |
| Parent | 定義済みの属性。 | _The parent._ |
| Child | 定義済みの属性。 | _The child._ |
| Is Stated As Parent of | 空文字列とき真。 | _Stated from the parent's end (her isParentOf)._ |
| Is Stated As Child of | 空文字列とき真。 | _Stated from the child's end (her isChildOf)._ |
| Parent Label | リンクされた「parent」から取得。 | _The parent's name._ |
| Child Label | リンクされた「child」から取得。 | _The child's name._ |
| Inverse is on | リンクされた「reasoning」が「On」であるとき真。 | _The Inverse rule's switch._ |
| Symmetric is on | リンクされた「reasoning」が「On」であるとき真。 | _The Symmetric rule's switch._ |
| Disjoint is on | リンクされた「reasoning」が「On」であるとき真。 | _The Disjoint rule's switch._ |
| Parent of Holds | 次のいずれかが成り立つ: フラグ「stated as parent of」が設定されているまたは次のすべてが成り立つ: フラグ「inverse is on」が設定されているおよびフラグ「stated as child of」が設定されているとき真。 | _Her isParentOf fact holds: stated, or the Inverse rule reads it from the child's statement._ |
| Child of Holds | 次のいずれかが成り立つ: フラグ「stated as child of」が設定されているまたは次のすべてが成り立つ: フラグ「inverse is on」が設定されているおよびフラグ「stated as parent of」が設定されているとき真。 | _Her isChildOf fact holds: stated, or the Inverse rule reads it from the parent's statement._ |
| Parent of is Concluded | 次のすべてが成り立つ: フラグ「parent of holds」が設定されているおよびフラグ「stated as parent of」が設定されていないとき真。 | _isParentOf is a conclusion here: it holds and nobody stated it._ |
| Child of is Concluded | 次のすべてが成り立つ: フラグ「child of holds」が設定されているおよびフラグ「stated as child of」が設定されていないとき真。 | _isChildOf is a conclusion here: it holds and nobody stated it._ |
| Parent Child Key | parent、続いて 「|」、続いて child として計算。 | _The pair, parent first._ |
| Child Parent Key | child、続いて 「|」、続いて parent として計算。 | _The pair, child first._ |
| Spouse As Stated Count | Parenthoodに関連する「marriages」の件数。 | _Marriages stated from this parent to this child._ |
| Spouse As Mirrored Count | Parenthoodに関連する「marriages」の件数。 | _Marriages stated from this child to this parent, which the Symmetric rule mirrors._ |
| Parent is Spouse of Child | 次のいずれかが成り立つ: spouse as stated count が 0 より大きいまたは次のすべてが成り立つ: フラグ「symmetric is on」が設定されているおよびspouse as mirrored count が 0 より大きいとき真。 | _The parent is also the child's spouse: stated, or mirrored by the Symmetric rule._ |
| Is Contradiction | 次のすべてが成り立つ: フラグ「disjoint is on」が設定されている、フラグ「parent of holds」が設定されている、およびフラグ「parent is spouse of child」が設定されているとき真。 | _The Disjoint rule objects: the parent is also the spouse of the same person._ |
| Is Self Link | 次のすべてが成り立つ: フラグ「parent of holds」が設定されているおよびparent が child であるとき真。 | _A contradiction: nobody is their own parent (isParentOf is irreflexive)._ |
| Reverse Row Count | Parenthoodの「parenthoods」のうち、「Parent of Holds」であるものの件数。 | _How many parenthoods run the other way between the same two people and hold as parent of._ |
| Is Reversed | 次のすべてが成り立つ: フラグ「parent of holds」が設定されている、reverse row count が 0 より大きい、およびparent が child でないとき真。 | _A contradiction: two people cannot each be the other's parent (isParentOf is asymmetric)._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated As Parent of | Is Stated As Child of | Parent Label ƒ | Child Label ƒ | Inverse is on ƒ | Symmetric is on ƒ | Disjoint is on ƒ | Parent of Holds ƒ | Child of Holds ƒ | Parent of is Concluded ƒ | Child of is Concluded ƒ | Parent Child Key ƒ | Child Parent Key ƒ | Spouse As Stated Count ƒ | Spouse As Mirrored Count ƒ | Parent is Spouse of Child ƒ | Is Contradiction ƒ | Is Self Link ƒ | Reverse Row Count ƒ | Is Reversed ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is parent of Stan | true | false | Randy | Stan | true | true | false | true | true | — | true | Randy\|Stan | Stan\|Randy | 0 | 0 | false | — | — | 0 | — |
| Randy is parent of Shelly | true | false | Randy | Shelly | true | true | false | true | true | — | true | Randy\|Shelly | Shelly\|Randy | 0 | 0 | false | — | — | 0 | — |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Marriage** | One row per stated isSpouseOf fact. A marriage has no direction: her Symmetric rule is the same row read from its second partner's end, a conclusion unless that partner stated it too. | — |
| Name | partner a label、続いて 「 is spouse of 」、続いて partner b label として計算。 | _The stated fact in words._ |
| Reasoning | 定義済みの属性。 | _The world this row belongs to._ |
| Partner a | 定義済みの属性。 | _Who stated it (the subject of isSpouseOf)._ |
| Partner B | 定義済みの属性。 | _The other one (the object of isSpouseOf)._ |
| Partner a Label | リンクされた「partner a」から取得。 | _The first one's name._ |
| Partner B Label | リンクされた「partner b」から取得。 | _The other one's name._ |
| Symmetric is on | リンクされた「reasoning」が「On」であるとき真。 | _The Symmetric rule's switch._ |
| Pair Key | partner a、続いて 「|」、続いて partner b として計算。 | _The pair as stated._ |
| Reverse Key | partner b、続いて 「|」、続いて partner a として計算。 | _The same pair from the other end._ |
| Reverse Stated Count | Marriageに関連する「marriages」の件数。 | _Rows stating the same link from the other end._ |
| Reverse is Stated | reverse stated count が 0 より大きいとき真。 | _The other one stated it too._ |
| Mirror is Concluded | 次のすべてが成り立つ: フラグ「symmetric is on」が設定されているおよびフラグ「reverse is stated」が設定されていないとき真。 | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | partner a が partner b であるとき真。 | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Partner a Label ƒ | Partner B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Randy is spouse of Sharon | Randy | Sharon | true | Randy\|Sharon | Sharon\|Randy | 0 | false | true | — |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Friendship** | One row per stated isFriendOf fact, read both ways by the Symmetric rule, like a marriage. | — |
| Name | friend a label、続いて 「 is friend of 」、続いて friend b label として計算。 | _The stated fact in words._ |
| Reasoning | 定義済みの属性。 | _The world this row belongs to._ |
| Friend a | 定義済みの属性。 | _Who stated it (the subject of isFriendOf)._ |
| Friend B | 定義済みの属性。 | _The other one (the object of isFriendOf)._ |
| Friend a Label | リンクされた「friend a」から取得。 | _The first one's name._ |
| Friend B Label | リンクされた「friend b」から取得。 | _The other one's name._ |
| Symmetric is on | リンクされた「reasoning」が「On」であるとき真。 | _The Symmetric rule's switch._ |
| Pair Key | friend a、続いて 「|」、続いて friend b として計算。 | _The pair as stated._ |
| Reverse Key | friend b、続いて 「|」、続いて friend a として計算。 | _The same pair from the other end._ |
| Reverse Stated Count | Friendshipに関連する「friendships」の件数。 | _Rows stating the same link from the other end._ |
| Reverse is Stated | reverse stated count が 0 より大きいとき真。 | _The other one stated it too._ |
| Mirror is Concluded | 次のすべてが成り立つ: フラグ「symmetric is on」が設定されているおよびフラグ「reverse is stated」が設定されていないとき真。 | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | friend a が friend b であるとき真。 | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Friend a Label ƒ | Friend B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Stan is friend of Kyle | Stan | Kyle | true | Stan\|Kyle | Kyle\|Stan | 0 | false | true | — |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Enrollment** | One row per stated attends fact: who attends which place. Her Domain and range rule reads both ends: the one who attends is a Person, the place attended is a School. | — |
| Name | student label、続いて 「 attends 」、続いて school label として計算。 | _The stated fact in words._ |
| Reasoning | 定義済みの属性。 | _The world this row belongs to._ |
| Student | 定義済みの属性。 | _Who attends._ |
| School | 定義済みの属性。 | _The place attended._ |
| Student Label | リンクされた「student」から取得。 | _The student's name._ |
| School Label | リンクされた「school」から取得。 | _The place's name._ |
| School is Big | リンクされた「school」が「Big School」であるとき真。 | _Whether the school attended is a big school._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Student Label ƒ | School Label ƒ | School is Big ƒ |
|---|---|---|---|
| Stan attends South Park Elementary | Stan | South Park Elementary | true |
| Kyle attends South Park Elementary | Kyle | South Park Elementary | true |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Grandparenthood** | Her Property chain rule (a parent of a parent is a grandparent), as rows: every ordered pair of parenthoods is a candidate, and it holds when both parenthoods hold and the first one's child is the second one's parent. A formula cannot add a row, so the candidates are rows; which of them hold is computed. Two paths between the same two people are one conclusion. | — |
| Name | 優先順位で決定: フラグ「links」が設定されている場合は grandparent label、続いて 「 is grandparent of 」、続いて grandchild label; それ以外の場合は 「(」、続いて upper link、続いて 「 does not lead to 」、続いて lower link、続いて 「)」。 | _The grandparenthood in words, or why this pair is none._ |
| Reasoning | 定義済みの属性。 | _The world this row belongs to._ |
| Upper Link | 定義済みの属性。 | _The parenthood nearer the grandparent._ |
| Lower Link | 定義済みの属性。 | _The parenthood nearer the grandchild._ |
| Path Number | 定義済みの属性。 | _A number of its own for each candidate, to tell two paths between the same two people apart._ |
| Grandparent | リンクされた「upper link」から取得。 | _The upper parenthood's parent._ |
| Upper Child | リンクされた「upper link」から取得。 | _The upper parenthood's child._ |
| Lower Parent | リンクされた「lower link」から取得。 | _The lower parenthood's parent._ |
| Grandchild | リンクされた「lower link」から取得。 | _The lower parenthood's child._ |
| Grandparent Label | リンクされた「upper link」から取得。 | _The grandparent's name._ |
| Grandchild Label | リンクされた「lower link」から取得。 | _The grandchild's name._ |
| Upper Holds | リンクされた「upper link」が「Parent of Holds」であるとき真。 | _The upper isParentOf fact holds._ |
| Lower Holds | リンクされた「lower link」が「Parent of Holds」であるとき真。 | _The lower isParentOf fact holds._ |
| Links | 次のすべてが成り立つ: upper child が lower parent であるおよびgrandparent が grandchild でないとき真。 | _The two parenthoods meet in one person, and lead from one person to another._ |
| Chain is on | リンクされた「reasoning」が「On」であるとき真。 | _The Property chain rule's switch._ |
| Grandparent is Defined | リンクされた「reasoning」が「Defined」であるとき真。 | _Whether isGrandparentOf is in the town's ontology._ |
| Holds | 次のすべてが成り立つ: フラグ「links」が設定されている、フラグ「chain is on」が設定されている、フラグ「grandparent is defined」が設定されている、フラグ「upper holds」が設定されている、およびフラグ「lower holds」が設定されているとき真。 | _This path makes a grandparent: the rule is on, grandparent is in the ontology, both parenthoods hold and they meet._ |
| Holds Unit | 優先順位で決定: フラグ「holds」が設定されている場合は 1; それ以外の場合は 0。 | _1 when the path holds._ |
| Pair Key | 優先順位で決定: フラグ「links」が設定されている場合は grandparent、続いて 「|isGrandparentOf|」、続いて grandchild; それ以外の場合は 空文字列。 | _Her isGrandparentOf fact this path would conclude._ |
| First Holding Path | Grandparenthoodの「grandparenthoods」のうち「Unit」を満たすものについての「path number」の最小値。 | _The lowest-numbered path that holds between the same two people._ |
| Is Concluded | 次のすべてが成り立つ: フラグ「holds」が設定されているおよびpath number が first holding path であるとき真。 | _The grandparenthood as one conclusion: this path holds and is the first that does._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Path Number | Grandparent ƒ | Upper Child ƒ | Lower Parent ƒ | Grandchild ƒ | Grandparent Label ƒ | Grandchild Label ƒ | Upper Holds ƒ | Lower Holds ƒ | Links ƒ | Chain is on ƒ | Grandparent is Defined ƒ | Holds ƒ | Holds Unit ƒ | Pair Key ƒ | First Holding Path ƒ | Is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| (Randy\|isParentOf\|Stan does not lead to Randy\|isParentOf\|Shelly) | 2 | Randy | Stan | Randy | Shelly | Randy | Shelly | true | true | false | false | false | — | 0 | — | 0 | — |
| (Randy\|isParentOf\|Shelly does not lead to Randy\|isParentOf\|Stan) | 3 | Randy | Shelly | Randy | Stan | Randy | Stan | true | true | false | false | false | — | 0 | — | 0 | — |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Ancestry** | Her fact isAncestorOf, which this rebuild added: one candidate row for every ordered pair of individuals (a formula cannot add a row). The pair holds when somebody stated it (IsStated), when the Subproperty rule is on and the first is known to be the second's parent, or when the Transitive rule joins two ancestries that meet (AncestryPaths). The Transitive rule is applied in three rounds, each doubling the reach, and Reasoning.IsComplete says whether a fourth would add anything. A closure field would say the same in one line, but its edges would have to be the parenthoods that hold, which is computed, and a workbook cannot close over a computed column. | — |
| Name | ancestor label、続いて 「 is ancestor of 」、続いて descendant label として計算。 | _The ancestry in words._ |
| Reasoning | 定義済みの属性。 | _The world this row belongs to._ |
| Ancestor | 定義済みの属性。 | _The one who would be the ancestor._ |
| Descendant | 定義済みの属性。 | _The one who would be the descendant._ |
| Pair Number | 定義済みの属性。 | _A number of its own for each candidate._ |
| Is Stated | 空文字列とき真。 | _Her fact isAncestorOf, stated outright. Nobody has to state one: the Subproperty and Transitive rules conclude them._ |
| Ancestor Label | リンクされた「ancestor」から取得。 | _The ancestor's name._ |
| Descendant Label | リンクされた「descendant」から取得。 | _The descendant's name._ |
| Subproperty is on | リンクされた「reasoning」が「On」であるとき真。 | _The Subproperty rule's switch._ |
| Ancestor is Defined | リンクされた「reasoning」が「Defined」であるとき真。 | _Whether isAncestorOf is in the town's ontology._ |
| Pair Key | ancestor、続いて 「|」、続いて descendant として計算。 | _The pair as a parenthood names it: ancestor\|descendant._ |
| Holding Parenthood Count | Ancestryの「parenthoods」のうち、「Parent of Holds」であるものの件数。 | _Parenthoods between the two that hold as parent-of: stated from the parent's end, or from the child's with the Inverse rule on._ |
| Follows From Parenthood | 次のすべてが成り立つ: フラグ「subproperty is on」が設定されている、フラグ「ancestor is defined」が設定されている、およびholding parenthood count が 0 より大きいとき真。 | _The Subproperty rule: a parent is also an ancestor. True when the rule is on, ancestor is in the ontology and the first is known to be the second's parent._ |
| Holds Directly | 次のいずれかが成り立つ: フラグ「stated」が設定されているまたはフラグ「follows from parenthood」が設定されているとき真。 | _TRUE when the ancestry is stated or follows from a parenthood: what the Transitive rule starts from. TRUE or not known, never FALSE._ |
| Count of Paths in Round1 | Ancestryに関連する「ancestry paths」全体での「fires in round1 unit」の合計。 | _Paths that conclude this ancestry in the first round._ |
| Holds After Round1 | 次のいずれかが成り立つ: フラグ「holds directly」が設定されているまたはcount of paths in round1 が 0 より大きいとき真。 | _TRUE when the ancestry holds by the end of the first round: every line of up to 2 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round2 | Ancestryに関連する「ancestry paths」全体での「fires in round2 unit」の合計。 | _Paths that conclude this ancestry in the second round._ |
| Holds After Round2 | 次のいずれかが成り立つ: フラグ「holds after round1」が設定されているまたはcount of paths in round2 が 0 より大きいとき真。 | _TRUE when the ancestry holds by the end of the second round: every line of up to 4 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round3 | Ancestryに関連する「ancestry paths」全体での「fires in round3 unit」の合計。 | _Paths that conclude this ancestry in the third round._ |
| Holds After Round3 | 次のいずれかが成り立つ: フラグ「holds after round2」が設定されているまたはcount of paths in round3 が 0 より大きいとき真。 | _TRUE when the ancestry holds by the end of the third round: every line of up to 8 links. TRUE or not known, never FALSE._ |
| Holds | フラグ「holds after round3」が設定されているとき真。 | _Her fact isAncestorOf: TRUE when stated, or concluded by the Subproperty or the Transitive rule. TRUE or not known, never FALSE._ |
| Is Concluded | 次のすべてが成り立つ: フラグ「holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when the ancestry holds and nobody stated it._ |
| Is Concluded From Parenthood | 次のすべてが成り立つ: フラグ「concluded」が設定されているおよびフラグ「follows from parenthood」が設定されているとき真。 | _A conclusion of the Subproperty rule: the ancestor is the descendant's parent._ |
| Is Concluded Through Others | 次のすべてが成り立つ: フラグ「concluded」が設定されているおよびフラグ「follows from parenthood」が設定されていないとき真。 | _A conclusion of the Transitive rule: an ancestor of an ancestor._ |
| Count of Pending Paths | Ancestryに関連する「ancestry paths」全体での「pending unit」の合計。 | _Paths whose two halves hold while this ancestry does not: what a further round would conclude._ |
| Is Pending | count of pending paths が 0 より大きいとき真。 | _True when the Transitive rule concludes this ancestry and three rounds did not reach it._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Pair Number | Is Stated | Ancestor Label ƒ | Descendant Label ƒ | Subproperty is on ƒ | Ancestor is Defined ƒ | Pair Key ƒ | Holding Parenthood Count ƒ | Follows From Parenthood ƒ | Holds Directly ƒ | Count of Paths in Round1 ƒ | Holds After Round1 ƒ | Count of Paths in Round2 ƒ | Holds After Round2 ƒ | Count of Paths in Round3 ƒ | Holds After Round3 ƒ | Holds ƒ | Is Concluded ƒ | Is Concluded From Parenthood ƒ | Is Concluded Through Others ƒ | Count of Pending Paths ƒ | Is Pending ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Stan | 2 | false | Randy | Stan | false | false | Randy\|Stan | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Sharon | 3 | false | Randy | Sharon | false | false | Randy\|Sharon | 0 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Shelly | 4 | false | Randy | Shelly | false | false | Randy\|Shelly | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Ancestry Path** | Her Transitive rule (an ancestor of an ancestor is an ancestor), as rows: two ancestries that meet in the middle are a candidate for the ancestry they make up. Each round reads what held after the round before, so the reach doubles: two links after the first, four after the second, up to 8 after the third. A path whose halves hold while its whole does not is pending, and Reasoning counts those. | — |
| Name | ancestor label、続いて 「 is ancestor of 」、続いて descendant label、続いて 「 through 」、続いて middle label として計算。 | _The path in words._ |
| Reasoning | 定義済みの属性。 | _The world this row belongs to._ |
| Upper | 定義済みの属性。 | _The ancestry nearer the ancestor: from the ancestor to the one in the middle._ |
| Lower | 定義済みの属性。 | _The ancestry nearer the descendant: from the one in the middle to the descendant._ |
| Whole | 定義済みの属性。 | _The ancestry the two make up: from the upper one's ancestor to the lower one's descendant._ |
| Path Number | 定義済みの属性。 | _A number of its own for each candidate._ |
| Ancestor Label | リンクされた「upper」から取得。 | _The ancestor's name._ |
| Middle Label | リンクされた「upper」の「descendant label」。 | _The name of the one in the middle._ |
| Descendant Label | リンクされた「lower」から取得。 | _The descendant's name._ |
| Transitive is on | リンクされた「reasoning」が「On」であるとき真。 | _The Transitive rule's switch._ |
| Upper Holds Directly | リンクされた「upper」が「Holds Directly」であるとき真。 | _Whether the upper ancestry holds before the first round._ |
| Lower Holds Directly | リンクされた「lower」が「Holds Directly」であるとき真。 | _Whether the lower ancestry holds before the first round._ |
| Upper Holds After Round1 | リンクされた「upper」が「Holds After Round1」であるとき真。 | _Whether the upper ancestry holds after the first round._ |
| Lower Holds After Round1 | リンクされた「lower」が「Holds After Round1」であるとき真。 | _Whether the lower ancestry holds after the first round._ |
| Upper Holds After Round2 | リンクされた「upper」が「Holds After Round2」であるとき真。 | _Whether the upper ancestry holds after the second round._ |
| Lower Holds After Round2 | リンクされた「lower」が「Holds After Round2」であるとき真。 | _Whether the lower ancestry holds after the second round._ |
| Upper Holds | リンクされた「upper」が「Holds」であるとき真。 | _Whether the upper ancestry holds._ |
| Lower Holds | リンクされた「lower」が「Holds」であるとき真。 | _Whether the lower ancestry holds._ |
| Whole Holds | リンクされた「whole」が「Holds」であるとき真。 | _Whether the ancestry the two make up holds._ |
| Fires in Round1 Unit | 優先順位で決定: 次のすべてが成り立つ: フラグ「transitive is on」が設定されている、フラグ「upper holds directly」が設定されている、およびフラグ「lower holds directly」が設定されている場合は 1; それ以外の場合は 0。 | _1 when the Transitive rule is on and both halves hold going into the first round._ |
| Fires in Round2 Unit | 優先順位で決定: 次のすべてが成り立つ: フラグ「transitive is on」が設定されている、フラグ「upper holds after round1」が設定されている、およびフラグ「lower holds after round1」が設定されている場合は 1; それ以外の場合は 0。 | _1 when the Transitive rule is on and both halves hold going into the second round._ |
| Fires in Round3 Unit | 優先順位で決定: 次のすべてが成り立つ: フラグ「transitive is on」が設定されている、フラグ「upper holds after round2」が設定されている、およびフラグ「lower holds after round2」が設定されている場合は 1; それ以外の場合は 0。 | _1 when the Transitive rule is on and both halves hold going into the third round._ |
| Pending Unit | 優先順位で決定: 次のすべてが成り立つ: フラグ「transitive is on」が設定されている、フラグ「upper holds」が設定されている、フラグ「lower holds」が設定されている、およびフラグ「whole holds」が設定されていない場合は 1; それ以外の場合は 0。 | _1 when the Transitive rule is on and both halves hold, and the whole does not: three rounds were not enough to reach it._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Path Number | Ancestor Label ƒ | Middle Label ƒ | Descendant Label ƒ | Transitive is on ƒ | Upper Holds Directly ƒ | Lower Holds Directly ƒ | Upper Holds After Round1 ƒ | Lower Holds After Round1 ƒ | Upper Holds After Round2 ƒ | Lower Holds After Round2 ƒ | Upper Holds ƒ | Lower Holds ƒ | Whole Holds ƒ | Fires in Round1 Unit ƒ | Fires in Round2 Unit ƒ | Fires in Round3 Unit ƒ | Pending Unit ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Sharon through Stan | 7 | Randy | Stan | Sharon | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Shelly through Stan | 8 | Randy | Stan | Shelly | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Kyle through Stan | 9 | Randy | Stan | Kyle | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Grade Level Record** | Every grade level stated for an individual, kept when a later one replaces it: her page keeps one current grade. Which one is in effect is time (which was stated last); a record can also be switched off. | — |
| Name | individual label、続いて 「 has grade level 」、続いて grade level として計算。 | _The stated fact in words._ |
| Reasoning | 定義済みの属性。 | _The world this row belongs to._ |
| Individual | 定義済みの属性。 | _Whose record this is._ |
| Individual Label | リンクされた「individual」から取得。 | _The individual's name._ |
| Grade Level | 定義済みの属性。 | _The value stated._ |
| Stated Seq | 定義済みの属性。 | _When it was stated: a later statement has a higher number._ |
| Is on | 空文字列とき真。 | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | リンクされた「individual」の「latest grade level seq」。 | _When the individual's latest record of this kind was stated._ |
| Is Current | 次のすべてが成り立つ: フラグ「on」が設定されているおよびstated seq が individual latest seq であるとき真。 | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Individual Label ƒ | Grade Level | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has grade level 4 | Stan | 4 | 8 | true | 8 | true |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Role Record** | Every role stated for an individual; the latest one stated is in effect, like a grade level. | — |
| Name | individual label、続いて 「 has role 」、続いて role として計算。 | _The stated fact in words._ |
| Reasoning | 定義済みの属性。 | _The world this row belongs to._ |
| Individual | 定義済みの属性。 | _Whose record this is._ |
| Individual Label | リンクされた「individual」から取得。 | _The individual's name._ |
| Role | 定義済みの属性。 | _The value stated._ |
| Stated Seq | 定義済みの属性。 | _When it was stated: a later statement has a higher number._ |
| Is on | 空文字列とき真。 | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | リンクされた「individual」の「latest role seq」。 | _When the individual's latest record of this kind was stated._ |
| Is Current | 次のすべてが成り立つ: フラグ「on」が設定されているおよびstated seq が individual latest seq であるとき真。 | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Individual Label ƒ | Role | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has role Student | Stan | Student | 9 | true | 9 | true |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Other Fact** | Stated facts of her ontology that this model has no table or column for: a property nobody has modelled yet, a second age, a fact about a class. They are carried word for word, counted as stated, and go back to her ontology unchanged; no rule here reads them. Give a property a column or a table (and a FactPatterns row) and its facts move there. | — |
| Name | subject、続いて 空白 1 つ、続いて property、続いて 空白 1 つ、続いて object text として計算。 | _The stated fact, in her ontology's own terms._ |
| Reasoning | 定義済みの属性。 | _The world this row belongs to._ |
| Subject | 定義済みの属性。 | _The subject's key in her ontology._ |
| Property | 定義済みの属性。 | _The property's key in her ontology._ |
| Object Text | 定義済みの属性。 | _The object's key, or the value._ |
| Stated Seq | 定義済みの属性。 | _When it was stated._ |
| Symmetric is on | リンクされた「reasoning」が「On」であるとき真。 | _The Symmetric rule's switch._ |
| Property is Symmetric | リンクされた「property」が「Symmetric」であるとき真。 | _Whether the fact's property is symmetric._ |
| Property is Individual | リンクされた「property」が「Individual」であるとき真。 | _Whether the fact's property takes individuals as its values (a link) and not a text or a number._ |
| Pair Key | property、続いて 「|」、続いて subject、続いて 「|」、続いて object text として計算。 | _The fact as one text: its property, its subject and its object._ |
| Reverse Key | property、続いて 「|」、続いて object text、続いて 「|」、続いて subject として計算。 | _The same fact read from the other end._ |
| Reverse Stated Count | Other factに関連する「other facts」の件数。 | _Facts stating the same link from the other end._ |
| Reverse is Stated | reverse stated count が 0 より大きいとき真。 | _The other end states it too._ |
| Mirror is Concluded | 次のすべてが成り立つ: フラグ「symmetric is on」が設定されている、フラグ「property is symmetric」が設定されている、フラグ「property is individual」が設定されている、およびフラグ「reverse is stated」が設定されていないとき真。 | _The mirrored fact is a conclusion: the property is a symmetric link, the Symmetric rule is on and the other end did not state it._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Subject | Property | Object Text | Stated Seq | Symmetric is on ƒ | Property is Symmetric ƒ | Property is Individual ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Shelly isJuggler true | Shelly | isJuggler | true | 13 | true | false | — | isJuggler\|Shelly\|true | isJuggler\|true\|Shelly | 0 | false | — |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Other Property** | Her properties that no FactPatterns row gives a table or a column: a property added in her ontology or its concept form (favoriteColor, say). Each is a row here, as her Properties table has it, so this model can say whatever her ontology can; the values stated with it are OtherFacts. The rows follow her ontology (it is where a property is added, renamed or removed). Give a property a column or a table and a FactPatterns row, and it leaves this table. | — |
| Name | label と同じ。 | _The property, as the page words it._ |
| Reasoning | 定義済みの属性。 | _The world this row belongs to._ |
| Label | 定義済みの属性。 | _How the page words the property._ |
| Property Kind | 定義済みの属性。 | _datatype (its value is a value, such as a colour) or object (its value is another individual)._ |
| Datatype | 定義済みの属性。 | _The kind of value a datatype property takes, as her ontology says it (xsd:string)._ |
| Domain Class | 定義済みの属性。 | _The class of what the property is about, if her ontology says one._ |
| Range Class | 定義済みの属性。 | _The class of the individual an object property points at, if her ontology says one._ |
| Has One Current Value | 空文字列とき真。 | _Her ontology keeps one current value of the property per individual._ |
| Is Symmetric | 空文字列とき真。 | _Whether the property is symmetric in her ontology: with the Symmetric rule on, a fact stated one way is concluded the other (OtherFacts MirrorIsConcluded)._ |
| Sort Order | 定義済みの属性。 | _Position among her properties._ |
| Value is Individual | property kind が 「object」 であるとき真。 | _Its values are individuals of the town (an object property), not values such as a colour._ |
| Count of Stated Facts | Other propertyに関連する「other facts」の件数。 | _Stated facts that use the property._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Label | Property Kind | Datatype | Domain Class | Range Class | Has One Current Value | Is Symmetric | Sort Order | Value is Individual ƒ | Count of Stated Facts ƒ |
|---|---|---|---|---|---|---|---|---|---|---|
| has favorite color | has favorite color | datatype | xsd:string | Person | — | true | false | 12 | — | 0 |
| has address | has address | datatype | xsd:string | Person | — | true | false | 13 | — | 0 |
| is juggler | is juggler | datatype | xsd:boolean | Person | — | true | false | 14 | — | 1 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Property Definition** | Each property a fact can be stated with, and whether it is part of the town's ontology now. | — |
| Name | label と同じ。 | _The property, as the page words it._ |
| Reasoning | 定義済みの属性。 | _The world this row belongs to._ |
| Label | 定義済みの属性。 | _How the page words the property._ |
| Is Defined | 空文字列とき真。 | _The property is part of the town's ontology. Switched off, its facts are kept in her ontology but none is in effect, so the town holds none of them and the pages do not offer it._ |
| Grandparent Defined Unit | 優先順位で決定: 次のすべてが成り立つ: フラグ「defined」が設定されているおよびproperty definition ID が 「isGrandparentOf」 である場合は 1; それ以外の場合は 0。 | _1 when this row is isGrandparentOf and it is in the town's ontology._ |
| Ancestor Defined Unit | 優先順位で決定: 次のすべてが成り立つ: フラグ「defined」が設定されているおよびproperty definition ID が 「isAncestorOf」 である場合は 1; それ以外の場合は 0。 | _1 when this row is isAncestorOf and it is in the town's ontology._ |
| Pick Group | 定義済みの属性。 | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Sort Order | 定義済みの属性。 | _Position among her properties._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Label | Is Defined | Grandparent Defined Unit ƒ | Ancestor Defined Unit ƒ | Pick Group | Sort Order |
|---|---|---|---|---|---|---|
| is parent of | is parent of | true | 0 | 0 | family | 1 |
| is child of | is child of | true | 0 | 0 | family | 2 |
| is spouse of | is spouse of | true | 0 | 0 | family | 3 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Pick Group** | The groups the town's pop-up sorts its picks into (a relationship, a rule and a defined class each belong to one, by their PickGroup): a new group is a row. A pick with no group (a property an AI just added) lands in Other. | — |
| Name | label と同じ。 | _The group, as the page words it._ |
| Label | 定義済みの属性。 | _How the pop-up words the group._ |
| Description | 定義済みの属性。 | _What the group is about, in plain words: the hover over its heading._ |
| Sort Order | 定義済みの属性。 | _Position of the group in the pop-up._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Family | Family | Who is whose: parents, children, spouses, and what follows down the generations. | 1 |
| Friends and siblings | Friends and siblings | Links that hold both ways: who plays with whom, who fights whom. | 2 |
| School | School | Who attends where, what that makes somebody (a Student) and somewhere (a School), and what a school is that the town works out. | 3 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Pick Link** | Connections between picks that no axiom column states (a class the closed world defines, the classes a rule produces); the others are read from ERBTables axioms and ERBFields OWL definitions, never stored here. | — |
| Name | pick link ID と同じ。 | _The connection's key._ |
| From Pick | 定義済みの属性。 | _A FactPatterns id (rule:domain, defined:isA:BigSchool), a PropertyDefinitions id (attends) or a class name (Student, School)._ |
| Relation | 定義済みの属性。 | _produces (a rule makes a class), reads (a class reads another class), counts (a class counts the rows of a relationship), needs (it cannot work without the other: ticking it switches the other on)._ |
| To Pick | 定義済みの属性。 | _The other end of the connection._ |
| Is Required | 空文字列とき真。 | _True when FromPick cannot work without ToPick: ticking FromPick switches ToPick on, and ToPick cannot be switched off while FromPick is on._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | From Pick | Relation | To Pick | Is Required |
|---|---|---|---|---|
| rule:domain\|produces\|Student | rule:domain | produces | Student | false |
| rule:domain\|produces\|School | rule:domain | produces | School | false |
| defined:isA:EmptyBuilding\|counts\|attends | defined:isA:EmptyBuilding | counts | attends | true |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Street Feature** | Everything the street can draw, one row each; whether it does now is the field of the one world row the row's SwitchField names. The street shows what it is given: it knows how to draw friends playing, a juggler, siblings fighting, a favorite color, an address, a student's cap, a big school with its bus, an empty school, and nothing of what gives somebody a sibling or makes them a juggler. A row switched off makes the street skip that drawing (the town still holds the fact), so the street can be shown with few of its features or all. The switches are the town's: an unsaved change, part of every version, and a template or a reset brings version 1's. | — |
| Name | label と同じ。 | _The drawing, as the page words it._ |
| Reasoning | 定義済みの属性。 | _The world this row belongs to._ |
| Label | 定義済みの属性。 | _How the page words the drawing._ |
| Description | 定義済みの属性。 | _What the street draws, in plain words, and which fact of the town it reads: the hover over the drawing's switch._ |
| Street Feature Group | 定義済みの属性。 | _The heading this feature is listed under in the street's settings (a StreetFeatureGroups row). Blank: listed under Other._ |
| Switch Field | 定義済みの属性。 | _The field of the one world row (Reasoning, and the ontology's Graphs row field of the same name) that says whether the street draws this feature. A feature is off only when that field is false._ |
| Sort Order | 定義済みの属性。 | _Position in the list._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Label | Description | Switch Field | Sort Order |
|---|---|---|---|---|
| Friends play at the park | Friends play at the park | Friends (is friend of, both ways) go to the park every afternoon, school or not, and play there together until it is time to go home. Reads the Friendships. | StreetFriendsPlayIsOn | 1 |
| A juggler juggles | A juggler juggles | Whoever is a juggler (is juggler: true) goes to the spot beside the park in a clown hat and juggles three balls, and ignores their friends. Off, they are a person like any other and play with their friends. | StreetJugglerIsOn | 2 |
| Siblings fight at night | Siblings fight at night | Two people of whom is sibling of is said (from either end) who live in one house fight each night: they shake in a cloud of dust and stars. Reads is sibling of. | StreetSiblingFightsIsOn | 3 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Street Feature Group** | The headings the street's settings group its features under. A catalog: which features are on is said by the world row (each feature's SwitchField). | — |
| Name | label と同じ。 | _The group's name._ |
| Label | 定義済みの属性。 | _The group's heading in the street's settings._ |
| Description | 定義済みの属性。 | _What the group's features have in common: the hover of its heading._ |
| Sort Order | 定義済みの属性。 | _Order of the groups in the street's settings._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Out and about | Out and about | What people do on the street: play, juggle, fight. | 1 |
| Who they are | Who they are | What a person's picture and house say about them: a color, an address, a cap. | 2 |
| Schools | Schools | Whether children go to school, and how schools are drawn: big, with a bus, or empty. | 3 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Fact Pattern** | Where each kind of fact of her ontology lives in this model, and where each of her conclusions shows. This is the contract the two rulebooks are kept level by: tools/ontology-to-sdlaf.mjs fills this model's rows from her stated facts, tools/sdlaf-to-ontology.mjs states this model's rows as her facts, and a test holds the two to the same conclusions. Kinds: things (the table of individuals: its Label, SortOrder and Portrait are the thing's), portraits (the pictures, the same rows in both), class (an asserted class is a yes/no column), attribute (a value is a column), record (each statement is a row, the latest in effect), link (a row between two individuals; a flag when one table holds two properties, and when the table's rows are candidates: the flag then says which candidate is stated), other (carried word for word), properties (her properties no pattern names, as rows, so the model can say whatever her ontology can: its ObjectField words the property, its FlagField says its values are individuals), pairs (candidate rows: every ordered pair of another table's rows; with StartField and EndField, only two rows that meet, the first one's end being the second one's start; with WholeField, only where the source table has the row running from the first one's start to the second one's end, which the candidate then links to), lineage (the link the family tree is drawn by: its subject stands a generation above its object), conclusion and contradiction (the computed flag that says so), pending (a count of conclusions the rounds did not reach), switch (a rule's switch), total (a count of the whole town), setting (a value of the world row the rules read; ObjectField names the field, which the ontology's world row has under the same name), street (a setting of the street's picture, held the same way), features (the catalog of what the street can draw: its FlagField names the column that holds each row's switch, a field of the world row), featureGroups, groups and pickLinks (the catalogs the pages group and relate the picks by), defined (a class the model works out; SwitchField is its switch on the world row), definitions (her properties as rows). A conclusion or a contradiction also names the rule that answers for it and the count that rolls it up. | — |
| Name | fact pattern ID と同じ。 | _The pattern's key._ |
| Kind | 定義済みの属性。 | _things, portraits, class, attribute, record, link, other, properties, definitions, pairs, lineage, conclusion, contradiction, defined, pending, switch, total, setting, street, features, featureGroups, groups or pickLinks._ |
| Property | 定義済みの属性。 | _Her property (or, for a switch, her rule; for a contradiction, the two properties that exclude each other)._ |
| Object Class | 定義済みの属性。 | _For isA: the class._ |
| Wording | 定義済みの属性。 | _The fact in words, between subject and object._ |
| Inverse Wording | 定義済みの属性。 | _How the fact reads from its object's side, for a card that lists it there (South Park Elementary: is attended by Stan). Blank: the object's card does not list it._ |
| Table Name | 定義済みの属性。 | _The table of this model that holds it._ |
| Subject Field | 定義済みの属性。 | _The field holding the fact's subject. Blank: the row itself is the subject._ |
| Object Field | 定義済みの属性。 | _The field holding the fact's object or value._ |
| Flag Field | 定義済みの属性。 | _The yes/no field that says the fact is stated (class, link), switched on (record), concluded (conclusion) or contradicted (contradiction). Blank on a link: a row is a stated fact. On the features row: the column of the catalog that names each feature's switch, a field of the world row._ |
| In Effect Field | 定義済みの属性。 | _For a record: the yes/no field that says this is the one in effect._ |
| Seq Field | 定義済みの属性。 | _The field holding when it was stated (record, other), or the candidate's number (pairs)._ |
| Property Field | 定義済みの属性。 | _For other facts: the field holding her property._ |
| Source Table | 定義済みの属性。 | _For pairs: the table whose rows are paired._ |
| Start Field | 定義済みの属性。 | _For pairs of rows that meet: the source table's field where a row starts._ |
| End Field | 定義済みの属性。 | _For pairs of rows that meet: the source table's field where a row ends. Two rows are paired when the first one's end is the second one's start._ |
| Whole Field | 定義済みの属性。 | _For pairs of rows that meet: the field of this table that links to the source row running from the first one's start to the second one's end. Where the source table has no such row there is no candidate._ |
| Rule | 定義済みの属性。 | _For a conclusion or a contradiction: her rule that answers for it (the Property of that rule's switch)._ |
| Count Field | 定義済みの属性。 | _For a conclusion or a contradiction: the field of Reasoning that counts it._ |
| Badge | 定義済みの属性。 | _For a class (kind class or defined): the badge an individual wears on the town's graph beside a stop while the class holds of them, as the street draws it: student (a graduation cap), bus (goes to a big school: the bus takes them), big (a big school's BIG sign), empty (an empty building's EMPTY sign). Blank: no badge._ |
| Switch Field | 定義済みの属性。 | _For a defined class: the field of the one world row (the switch rows' TableName) that switches the class on and off; the town's pop-up draws it as the class's checkbox, like a rule's._ |
| Axiom Column | 定義済みの属性。 | _For a switch (a rule): the column of ERBTables or ERBFields the rule reads (InverseLabel, IsSymmetric, ChainOf, DomainClass, RangeClass, DisjointWith, SubPropertyOf, IsTransitive, SubClassOf), so a page can say which relationships a rule touches and which rules touch a relationship, from rows._ |
| Is Required | 空文字列とき真。 | _For a switch (a rule): a relationship whose axiom this rule's AxiomColumn reads is incomplete without the rule (Inverse: a child link without its parent link; Symmetric: a friend link only one way). Ticking such a relationship switches the rule on with it; a rule that only enriches (Subproperty, Transitive...) is not required._ |
| Rule Glyph | 定義済みの属性。 | _For a switch (a rule): the one character drawn in front of the rule's line in the town's panel (⇄ inverse, ↔ symmetric, ⊂ subproperty, ∘ chain, ⊥ disjoint, ⁺ transitive, ⊑ subclass, ⇥ domain and range). A rule an AI adds names its own._ |
| Pick Group | 定義済みの属性。 | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Is Addition | 空文字列とき真。 | _For a switch: TRUE for a rule this rebuild added. Her page has the five where it is FALSE._ |
| Sort Order | 定義済みの属性。 | _Order of the patterns._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Kind | Property | Object Class | Wording | Inverse Wording | Table Name | Subject Field | Object Field | Flag Field | In Effect Field | Seq Field | Property Field | Source Table | Start Field | End Field | Whole Field | Rule | Count Field | Badge | Switch Field | Axiom Column | Is Required | Rule Glyph | Pick Group | Is Addition | Sort Order |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| individuals | things | — | — | — | — | Individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 1 |
| portraits | portraits | — | — | — | — | Portraits | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 2 |
| isA:Person | class | isA | Person | is a | — | Individuals | — | — | IsAssertedPerson | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 3 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Page Text** | The wording of this model's own pages in the South Park app (headings, button labels, hints). A page shows no word that is not a row here or a name in this rulebook. | — |
| Name | page text ID と同じ。 | _The text's key._ |
| Text | 定義済みの属性。 | _The words._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Text |
|---|---|
| title | South Park, from the other side of the coin |
| lede | The same town as Talisman's explainer, said only as what it is: people, parenthoods, marriages, friendships and enrollments, as a rulebook. Each of her rules is a field, and everything that follows about each person is computed. Change anything here and her explainer, on the other side of the coin, changes with it. |
| engine-label | Computed by |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Table** | The Schema module's row per table, with what each table is in the ontology: the town model says here how rulebook-to-ontology reads it (as her ontology's classes, properties and facts). | — |
| Table Name | 定義済みの属性。 | _The table this row is about._ |
| Ontology Role | 定義済みの属性。 | _What the table is in the ontology: class, individuals, relationship, records, property or none (rulebook-to-ontology)._ |
| Pick Kind | 定義済みの属性。 | _What this table is in the town's pop-up: relationship (a link between two individuals) or values (a property with a value, the one stated last current). Blank: not a pick._ |
| Ontology Label | 定義済みの属性。 | _The class or property the table is in the ontology, and so its IRI._ |
| Subject Field | 定義済みの属性。 | _For a relationship or records table: the field naming who the fact is about._ |
| Object Field | 定義済みの属性。 | _For a relationship table: the field naming the other individual._ |
| Value Field | 定義済みの属性。 | _For a records table: the field holding the value._ |
| Stated Field | 定義済みの属性。 | _A yes/no field: a row is a stated fact only when it is TRUE._ |
| Current by | 定義済みの属性。 | _A records table's stored field that orders a subject's records: of the rows switched on, only each subject's greatest is in effect, so a value that was replaced is not stated in the ontology._ |
| Inverse Label | 定義済みの属性。 | _The property read from the other end (owl:inverseOf)._ |
| Inverse Stated Field | 定義済みの属性。 | _A yes/no field: the row is stated as the inverse property when it is TRUE._ |
| Is Symmetric | 空文字列とき真。 | _The relationship holds both ways (owl:SymmetricProperty)._ |
| Is Transitive | 空文字列とき真。 | _The relationship carries through (owl:TransitiveProperty)._ |
| Sub Property of | 定義済みの属性。 | _The broader property (rdfs:subPropertyOf)._ |
| Disjoint With | 定義済みの属性。 | _A property that never links the same pair (owl:propertyDisjointWith)._ |
| Chain of | 定義済みの属性。 | _The two properties whose chain gives this one (owl:propertyChainAxiom), comma-separated._ |
| Domain Class | 定義済みの属性。 | _The class of what the property is said of (rdfs:domain)._ |
| Range Class | 定義済みの属性。 | _The class of what the property links to (rdfs:range)._ |
| Is Irreflexive | 空文字列とき真。 | _rulebook-to-ontology column IsIrreflexive._ |
| Is Asymmetric | 空文字列とき真。 | _rulebook-to-ontology column IsAsymmetric._ |
| Rows are Distinct | 空文字列とき真。 | _rulebook-to-ontology column RowsAreDistinct._ |

<details open>
<summary>サンプルデータ</summary>

| Table Name | Ontology Role | Pick Kind | Ontology Label | Subject Field | Object Field | Value Field | Stated Field | Current by | Inverse Label | Inverse Stated Field | Is Symmetric | Is Transitive | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class | Is Irreflexive | Is Asymmetric | Rows are Distinct |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Parenthoods | relationship | relationship | isParentOf | Parent | Child | — | IsStatedAsParentOf | — | isChildOf | IsStatedAsChildOf | — | — | isAncestorOf | isSpouseOf | — | — | — | true | true | — |
| Marriages | relationship | relationship | isSpouseOf | PartnerA | PartnerB | — | — | — | — | — | true | — | — | — | — | — | — | true | — | — |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Field** | The Schema module's row per field, with what each field is in the ontology, where the structure does not say it. | — |
| ERB Table | 定義済みの属性。 | _The table of the field._ |
| Field Name | 定義済みの属性。 | _The field this row is about._ |
| Ontology Role | 定義済みの属性。 | _What the field is in the ontology: property, type, label, seeAlso or none (rulebook-to-ontology)._ |
| Pick Kind | 定義済みの属性。 | _What this field is in the town's pop-up, when it is one of the things a reader can pick: rule (the switch of one of her rules or ours), defined (a class the town works out: a calculated field with its OWL definition on this row), or setting (a value the rules read). Blank: not a pick. The pop-up's picks are these rows and the ERBTables rows with a PickKind, never a list in code._ |
| Ontology Note | 定義済みの属性。 | _For a defined field the OWL does not carry: why, in one sentence. Shown in the field's hover._ |
| Ontology Label | 定義済みの属性。 | _The property the field is in the ontology, and so its IRI._ |
| Type of | 定義済みの属性。 | _For a type field: the class a TRUE value says the individual belongs to._ |
| Value Field | 定義済みの属性。 | _For a seeAlso link: the field of the linked row holding the page._ |
| Sub Class of | 定義済みの属性。 | _For a type field: the class its class is a kind of (rdfs:subClassOf)._ |
| Intersection of | 定義済みの属性。 | _rulebook-to-ontology column IntersectionOf._ |
| On Property | 定義済みの属性。 | _rulebook-to-ontology column OnProperty._ |
| On Inverse | 空文字列とき真。 | _rulebook-to-ontology column OnInverse._ |
| Has Value | 定義済みの属性。 | _rulebook-to-ontology column HasValue._ |
| Some Values From | 定義済みの属性。 | _rulebook-to-ontology column SomeValuesFrom._ |
| Min Count From | 定義済みの属性。 | _rulebook-to-ontology column MinCountFrom: at least the number in this stored field of a one-row settings table (written in OWL as at least that number)._ |
| On Class | 定義済みの属性。 | _rulebook-to-ontology column OnClass._ |
| Disjoint Classes | 定義済みの属性。 | _rulebook-to-ontology column DisjointClasses: classes this field's class shares no member with._ |
| Include | 空文字列とき真。 | _Whether the field is conceptual: part of the town as an ontology, and so in the OWL and every export. A field with no row here, or whose row does not say TRUE, is administrative (a label for the page, a count for a card, the scaffolding of a rule) and is left out._ |

<details open>
<summary>サンプルデータ</summary>

| ERB Table | Field Name | Ontology Role | Pick Kind | Ontology Note | Ontology Label | Type of | Value Field | Sub Class of | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count From | On Class | Disjoint Classes | Include |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Individuals | IsAssertedPerson | type | — | — | — | Person | — | — | — | — | — | — | — | — | — | School | true |
| Individuals | IsAssertedSchool | type | — | — | — | School | — | — | — | — | — | — | — | — | — | — | true |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | 定義済みの属性。 | _The vocabulary's name._ |
| Namespace | 定義済みの属性。 | _The IRI every term of the vocabulary starts with._ |
| Homepage | 定義済みの属性。 | _Where the vocabulary is described._ |
| Sort Order | 定義済みの属性。 | _Position in the list._ |
| Omits Ontology Header | 空文字列とき真。 | _TRUE when the vocabulary's published model has no owl:Ontology header, so the town's copy of it (rulebook-to-ontology -p profile=exact-source) has none either._ |
| Omits Labels | 空文字列とき真。 | _TRUE when the published model gives its terms no rdfs:label, so the town's copy of it gives none._ |
| Omits Individual Declarations | 空文字列とき真。 | _TRUE when the published model types its individuals by their class without declaring them owl:NamedIndividual, so the town's copy declares none._ |

<details open>
<summary>サンプルデータ</summary>

| Label | Namespace | Homepage | Sort Order | Omits Ontology Header | Omits Labels | Omits Individual Declarations |
|---|---|---|---|---|---|---|
| Jessica Talisman's explainer model | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/ | 1 | true | true | true |
| Schema.org | https://schema.org/ | https://schema.org/ | 2 | false | false | false |
| FOAF (Friend of a Friend) | http://xmlns.com/foaf/0.1/ | http://xmlns.com/foaf/spec/ | 3 | false | false | false |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | 定義済みの属性。 | _The class or individual of the ontology this links, by its name in the ontology (a class is a type field's TypeOf; an individual an Individuals row)._ |
| Property | 定義済みの属性。 | _The property of the ontology this links, by its name in the ontology (a relationship table's or a field's OntologyLabel)._ |
| Relation | 定義済みの属性。 | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | 定義済みの属性。 | _The outside vocabulary._ |
| Local Name | 定義済みの属性。 | _The outside term's name within its vocabulary._ |
| Sort Order | 定義済みの属性。 | _Position in the list._ |

<details open>
<summary>サンプルデータ</summary>

| Thing | Property | Relation | Local Name | Sort Order |
|---|---|---|---|---|
| Person | — | is | Person | 1 |
| School | — | is | School | 2 |
| Stan | — | is | Stan | 3 |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **World Case** | Cases that show the town read in the open world (OWL 2 RL) and in the closed world (SHACL over the rows in hand), each on a copy of the town with its Edits made. | — |
| Title | 定義済みの属性。 | _The case in a few words._ |
| Question | 定義済みの属性。 | _What is asked of the town._ |
| Edits | 定義済みの属性。 | _The change made to a copy of the town before both readings are taken, as JSON: [{op: insert \| patch \| remove, table, key, values}]. Empty: the town as it is._ |
| Open World Says | 定義済みの属性。 | _What the open-world reading (OWL 2 RL over the town as an ontology) answers, in plain words._ |
| Closed World Says | 定義済みの属性。 | _What the closed-world reading (SHACL, or a query over the rows in hand) answers, in plain words._ |
| Lesson | 定義済みの属性。 | _Why the two differ, or why they agree._ |
| Sort Order | 定義済みの属性。 | _The order the cases are shown in._ |

<details open>
<summary>サンプルデータ</summary>

| Title | Question | Edits | Open World Says | Closed World Says | Lesson | Sort Order |
|---|---|---|---|---|---|---|
| A school nobody said was a school | Say Stan is a Student. Is South Park Elementary, which he attends, a school? | [{"op": "patch", "table": "Individuals", "key": "Stan", "values": {"IsAssertedStudent": true}}] | Yes. attends has the range School, so whatever Stan attends is a school. | Not as stated: the shapes check that what a Student attends is a School, and nothing states it of South Park Elementary. (In the town as it is, nobody is stated to be a Student, so that check has nobody to look at: Student is concluded, from attends.) | The same range is a conclusion in the open world and a check in the closed one. After the conclusion is added, the check passes. | 1 |
| Absence is not a no | Is Kyle an only child? | — | Not known. Nothing states or concludes a sibling of Kyle, and nothing follows from a fact being absent. | Yes, of the rows in hand: Kyle has no parent row, so a count of his siblings is 0. | A count over the rows in hand answers for the data, not for the world. The ontology never turns "not stated" into "false". | 2 |
| A new grade replaces the old one | What if Stan is put in grade 6? | [{"op": "insert", "table": "GradeLevelRecords", "values": {"GradeLevelRecordId": "Stan\|hasGradeLevel\|case-6", "Individual": "Stan", "GradeLevel": 6, "StatedSeq": 999, "IsOn": true, "Reasoning": "south-park"}}] | Stan has grade 6, and his earlier grade is no longer stated: the town writes a person's latest grade only (the model says so). That choice is made when the town is written out; the reasoner itself only adds. | One current grade per person, so the check passes. | Which value is current is a policy of the data you keep, applied before anything is reasoned over. Inside the ontology nothing is ever taken back, and one current value stays a check (sh:maxCount 1), never an OWL axiom. | 3 |

</details>

## 2 ファクトタイプ

- **individual**は**portrait**を 1 件参照できます
- **parenthood**は**individual**をちょうど 1 件参照します
- **marriage**は**individual**をちょうど 1 件参照します
- **friendship**は**individual**をちょうど 1 件参照します
- **enrollment**は**individual**をちょうど 1 件参照します
- **grandparenthood**は**parenthood**をちょうど 1 件参照します
- **ancestry**は**individual**をちょうど 1 件参照します
- **ancestry path**は**ancestry**をちょうど 1 件参照します
- **grade level record**は**individual**をちょうど 1 件参照します
- **role record**は**individual**をちょうど 1 件参照します
- **street feature**は**street feature group**を 1 件参照できます
- **vocabulary link**は**vocabulary**をちょうど 1 件参照します

## 3 運用ルール

_運用ルールは、ビジネスが**義務付ける**こと、**禁止する**こと、
**推奨する**ことを述べます。構造ルールは必須フィールドと外部キーから、
意味ルールは Constraints テーブルから得られ、いずれもルールブックが既に計算する
ブール値に基づきます(下の定義ルールで DR-N として相互参照)。_

### 構造的制約(スキーマ由来)

- reasoningは label、big school min size、およびstreet speed を持た、かつ 「On」であるかどうか、「On」であるかどうか、「On」であるかどうか、「On」であるかどうか、「On」であるかどうか、「On」であるかどうか、「On」であるかどうか、「On」であるかどうか、「On」であるかどうか、「On」であるかどうか、「On」であるかどうか、「On」であるかどうか、「On」であるかどうか、「Closed」であるかどうか、「On」であるかどうか、「On」であるかどうか、「On」であるかどうか、「On」であるかどうか、「On」であるかどうか、「On」であるかどうか、「On」であるかどうか、および「On」であるかどうかを記録し**なければなりません**。
- portraitは display name、page、image、およびsort order を持た**なければなりません**。
- individualは「reasoning」をちょうど 1 件参照し**なければなりません**。
- individualは labelおよびsort order を持た、かつ 「Asserted Person」であるかどうか、「Asserted School」であるかどうか、および「Asserted Student」であるかどうかを記録し**なければなりません**。
- parenthoodは「reasoning」をちょうど 1 件参照し**なければなりません**。
- parenthoodは、parentとして「individual」をちょうど 1 件参照し**なければなりません**。
- parenthoodは、childとして「individual」をちょうど 1 件参照し**なければなりません**。
- parenthoodは 「Stated As Parent of」であるかどうかおよび「Stated As Child of」であるかどうかを記録し**なければなりません**。
- marriageは「reasoning」をちょうど 1 件参照し**なければなりません**。
- marriageは、partner aとして「individual」をちょうど 1 件参照し**なければなりません**。
- marriageは、partner bとして「individual」をちょうど 1 件参照し**なければなりません**。
- friendshipは「reasoning」をちょうど 1 件参照し**なければなりません**。
- friendshipは、friend aとして「individual」をちょうど 1 件参照し**なければなりません**。
- friendshipは、friend bとして「individual」をちょうど 1 件参照し**なければなりません**。
- enrollmentは「reasoning」をちょうど 1 件参照し**なければなりません**。
- enrollmentは、studentとして「individual」をちょうど 1 件参照し**なければなりません**。
- enrollmentは、schoolとして「individual」をちょうど 1 件参照し**なければなりません**。
- grandparenthoodは「reasoning」をちょうど 1 件参照し**なければなりません**。
- grandparenthoodは、upper linkとして「parenthood」をちょうど 1 件参照し**なければなりません**。
- grandparenthoodは、lower linkとして「parenthood」をちょうど 1 件参照し**なければなりません**。
- grandparenthoodは path number を持た**なければなりません**。
- ancestryは「reasoning」をちょうど 1 件参照し**なければなりません**。
- ancestryは、ancestorとして「individual」をちょうど 1 件参照し**なければなりません**。
- ancestryは、descendantとして「individual」をちょうど 1 件参照し**なければなりません**。
- ancestryは pair number を持た、かつ 「Stated」であるかどうかを記録し**なければなりません**。
- ancestry pathは「reasoning」をちょうど 1 件参照し**なければなりません**。
- ancestry pathは、upperとして「ancestry」をちょうど 1 件参照し**なければなりません**。
- ancestry pathは、lowerとして「ancestry」をちょうど 1 件参照し**なければなりません**。
- ancestry pathは、wholeとして「ancestry」をちょうど 1 件参照し**なければなりません**。
- ancestry pathは path number を持た**なければなりません**。
- grade level recordは「reasoning」をちょうど 1 件参照し**なければなりません**。
- grade level recordは「individual」をちょうど 1 件参照し**なければなりません**。
- grade level recordは grade levelおよびstated seq を持た、かつ 「On」であるかどうかを記録し**なければなりません**。
- role recordは「reasoning」をちょうど 1 件参照し**なければなりません**。
- role recordは「individual」をちょうど 1 件参照し**なければなりません**。
- role recordは roleおよびstated seq を持た、かつ 「On」であるかどうかを記録し**なければなりません**。
- other factは「reasoning」をちょうど 1 件参照し**なければなりません**。
- other factは subject、property、object text、およびstated seq を持た**なければなりません**。
- other propertyは「reasoning」をちょうど 1 件参照し**なければなりません**。
- other propertyは label、property kind、およびsort order を持た、かつ 「One Current Value」を持つかどうかを記録し**なければなりません**。
- property definitionは「reasoning」をちょうど 1 件参照し**なければなりません**。
- property definitionは labelおよびsort order を持た、かつ 「Defined」であるかどうかを記録し**なければなりません**。
- pick groupは label、description、およびsort order を持た**なければなりません**。
- pick linkは from pick、relation、およびto pick を持た、かつ 「Required」であるかどうかを記録し**なければなりません**。
- street featureは「reasoning」をちょうど 1 件参照し**なければなりません**。
- street featureは label、description、switch field、およびsort order を持た**なければなりません**。
- street feature groupは label、description、およびsort order を持た**なければなりません**。
- fact patternは kind、table name、およびsort order を持た、かつ 「Addition」であるかどうかを記録し**なければなりません**。
- page textは text を持た**なければなりません**。
- vocabularyは label、namespace、およびsort order を持た、かつ 「Omits Ontology Header」であるかどうか、「Omits Labels」であるかどうか、および「Omits Individual Declarations」であるかどうかを記録し**なければなりません**。
- vocabulary linkは「vocabulary」をちょうど 1 件参照し**なければなりません**。
- vocabulary linkは relation、local name、およびsort order を持た**なければなりません**。

## 4 定義ルール

_すべての文はビジネスドメインの真実を表し、手続きでも命令でもありません。
一方向の必要条件を同値と取り違えないよう、「〜の場合に限り」を用います。
**⚠︎ 機械的** マークは、決定的な文言が忠実ながらぎこちないルールを示します —
任意の書き直しの合図であり、欠陥ではありません。_

| ID | 宣言的ルール |
|----|------------------|
| **DR-1 Name** | reasoningの「name」は label と同じです。 |
| **DR-2 Count of People** | reasoningの「count of people」は reasoningの「individuals」のうち、「Person」であるものの件数 です。 |
| **DR-3 Count of Schools** | reasoningの「count of schools」は reasoningの「individuals」のうち、「School」であるものの件数 です。 |
| **DR-4 Count of Stated Parent of** | reasoningの「count of stated parent of」は reasoningの「parenthoods」のうち、「Stated As Parent of」であるものの件数 です。 |
| **DR-5 Count of Stated Child of** | reasoningの「count of stated child of」は reasoningの「parenthoods」のうち、「Stated As Child of」であるものの件数 です。 |
| **DR-6 Count of Stated Marriages** | reasoningの「count of stated marriages」は reasoningに関連する「marriages」の件数 です。 |
| **DR-7 Count of Stated Friendships** | reasoningの「count of stated friendships」は reasoningに関連する「friendships」の件数 です。 |
| **DR-8 Count of Stated Enrollments** | reasoningの「count of stated enrollments」は reasoningに関連する「enrollments」の件数 です。 |
| **DR-9 Count of Stated Individual Facts** | reasoningの「count of stated individual facts」は reasoningに関連する「individuals」全体での「stated fact count」の合計 です。 |
| **DR-10 Count of Current Grade Levels** | reasoningの「count of current grade levels」は reasoningの「grade level records」のうち、「Current」であるものの件数 です。 |
| **DR-11 Count of Current Roles** | reasoningの「count of current roles」は reasoningの「role records」のうち、「Current」であるものの件数 です。 |
| **DR-12 Count of Other Facts** | reasoningの「count of other facts」は reasoningに関連する「other facts」の件数 です。 |
| **DR-13 Count of Stated Ancestries** | reasoningの「count of stated ancestries」は reasoningの「ancestries」のうち、「Stated」であるものの件数 です。 |
| **DR-14 Count of Stated Facts** | reasoningの「count of stated facts」は count of stated parent of たす count of stated child of たす count of stated marriages たす count of stated friendships たす count of stated enrollments たす count of stated ancestries たす count of stated individual facts たす count of current grade levels たす count of current roles たす count of other facts として計算されます。 |
| **DR-15 Count of Child of Conclusions** | reasoningの「count of child of conclusions」は reasoningの「parenthoods」のうち、「Child of is Concluded」であるものの件数 です。 |
| **DR-16 Count of Parent of Conclusions** | reasoningの「count of parent of conclusions」は reasoningの「parenthoods」のうち、「Parent of is Concluded」であるものの件数 です。 |
| **DR-17 Count of Mirrored Marriages** | reasoningの「count of mirrored marriages」は reasoningの「marriages」のうち、「Mirror is Concluded」であるものの件数 です。 |
| **DR-18 Count of Mirrored Friendships** | reasoningの「count of mirrored friendships」は reasoningの「friendships」のうち、「Mirror is Concluded」であるものの件数 です。 |
| **DR-19 Count of Mirrored Other Facts** | reasoningの「count of mirrored other facts」は reasoningの「other facts」のうち、「Mirror is Concluded」であるものの件数 です。 |
| **DR-20 Count of Grandparent Conclusions** | reasoningの「count of grandparent conclusions」は reasoningの「grandparenthoods」のうち、「Concluded」であるものの件数 です。 |
| **DR-21 Count of Person Conclusions** | reasoningの「count of person conclusions」は reasoningの「individuals」のうち、「Person Concluded」であるものの件数 です。 |
| **DR-22 Count of Student Conclusions** | reasoningの「count of student conclusions」は reasoningの「individuals」のうち、「Student Concluded」であるものの件数 です。 |
| **DR-23 Count of School Conclusions** | reasoningの「count of school conclusions」は reasoningの「individuals」のうち、「School Concluded」であるものの件数 です。 |
| **DR-24 Count of Ancestors From Parenthoods** | reasoningの「count of ancestors from parenthoods」は reasoningの「ancestries」のうち、「Concluded From Parenthood」であるものの件数 です。 |
| **DR-25 Count of Ancestors Through Others** | reasoningの「count of ancestors through others」は reasoningの「ancestries」のうち、「Concluded Through Others」であるものの件数 です。 |
| **DR-26 Count of Conclusions** | reasoningの「count of conclusions」は count of child of conclusions たす count of parent of conclusions たす count of mirrored marriages たす count of mirrored friendships たす count of grandparent conclusions たす count of ancestors from parenthoods たす count of ancestors through others たす count of person conclusions たす count of student conclusions たす count of school conclusions たす count of mirrored other facts として計算されます。 |
| **DR-27 Count of Contradictions** | reasoningの「count of contradictions」は reasoningの「parenthoods」のうち、「Contradiction」であるものの件数 です。 |
| **DR-28 Count of Person Schools** | reasoningの「count of person schools」は reasoningの「individuals」のうち、「Person and School」であるものの件数 です。 |
| **DR-29 Count of Axiom Violations** | reasoningの「count of axiom violations」は count of self parenthoods たす count of reversed parenthoods たす count of self marriages たす count of self friendships たす count of person schools として計算されます。 |
| **DR-30 Count of Self Friendships** | reasoningの「count of self friendships」は reasoningの「friendships」のうち、「Self Link」であるものの件数 です。 |
| **DR-31 Count of Self Marriages** | reasoningの「count of self marriages」は reasoningの「marriages」のうち、「Self Link」であるものの件数 です。 |
| **DR-32 Count of Reversed Parenthoods** | reasoningの「count of reversed parenthoods」は reasoningの「parenthoods」のうち、「Reversed」であるものの件数 です。 |
| **DR-33 Count of Self Parenthoods** | reasoningの「count of self parenthoods」は reasoningの「parenthoods」のうち、「Self Link」であるものの件数 です。 |
| **DR-34 Count of Big Schools** | reasoningの「count of big schools」は reasoningの「individuals」のうち、「Big School」であるものの件数 です。 |
| **DR-35 Is Consistent** | 次のすべてが成り立つ: count of contradictions が 0 であるおよびcount of axiom violations が 0 である場合、reasoningは「Consistent」と見なされます。 |
| **DR-36 Count of Pending Ancestries** | reasoningの「count of pending ancestries」は reasoningの「ancestries」のうち、「Pending」であるものの件数 です。 |
| **DR-37 Count of Defined Grandparent** | reasoningの「count of defined grandparent」は reasoningに関連する「property definitions」全体での「grandparent defined unit」の合計 です。 |
| **DR-38 Grandparent is Defined** | count of defined grandparent が 0 より大きい場合、reasoningは「Grandparent is Defined」と記録されます。 |
| **DR-39 Count of Defined Ancestor** | reasoningの「count of defined ancestor」は reasoningに関連する「property definitions」全体での「ancestor defined unit」の合計 です。 |
| **DR-40 Ancestor is Defined** | count of defined ancestor が 0 より大きい場合、reasoningは「Ancestor is Defined」と記録されます。 |
| **DR-41 Is Complete** | count of pending ancestries が 0 である場合、reasoningは「Complete」と見なされます。 |
| **DR-42 Summary** | reasoningの「summary」は count of stated facts、続いて 「 stated facts, 」、続いて count of conclusions、続いて 「 conclusions, 」、続いて count of contradictions、続いて 「 contradictions」 として計算されます。 |
| **DR-43 Name** | portraitの「name」は display name と同じです。 |
| **DR-44 Name** | individualの「name」は label と同じです。 |
| **DR-45 Portrait Image** | individualの「portrait image」— リンクされた「portrait」から取得されます。 |
| **DR-46 Portrait Name** | individualの「portrait name」は、リンクされた「portrait」の「display name」です。 |
| **DR-47 Portrait Page** | individualの「portrait page」— リンクされた「portrait」から取得されます。 |
| **DR-48 Symmetric is on** | individualの「symmetric is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-49 Domain Range is on** | individualの「domain range is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-50 Subclass is on** | individualの「subclass is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-51 Has Age** | age に値がある場合、individualは「Age」を持つと見なされます。 |
| **DR-52 Stated Fact Count** | individualの「stated fact count」は 次の条件のうち成り立つものの数: フラグ「asserted person」が設定されている、フラグ「asserted student」が設定されている、フラグ「asserted school」が設定されている、およびフラグ「age」が設定されている として計算されます。 |
| **DR-53 Count of Grade Level Records** | individualの「count of grade level records」は individualに関連する「grade level records」の件数 です。 |
| **DR-54 Latest Grade Level Seq** | individualの「latest grade level seq」は individualに関連する「grade level records」全体での「stated seq」の最大値 です。 |
| **DR-55 Latest Grade Level Record** | Individualの「latest grade level record」は、次の優先順位で決まります:<br>1. count of grade level records が 0 より大きい場合は individual ID、続いて 「|hasGradeLevel|」、続いて latest grade level seq;<br>2. それ以外の場合は 空文字列。 |
| **DR-56 Has Grade Level** | individualの「has grade level」は、リンクされた「latest grade level record」が「On」であるとき真になります。 |
| **DR-57 Current Grade Level Record** | Individualの「current grade level record」は、次の優先順位で決まります:<br>1. フラグ「grade level」が設定されている場合は latest grade level record;<br>2. それ以外の場合は 空文字列。 |
| **DR-58 Grade Level** | individualの「grade level」— リンクされた「current grade level record」から取得されます。 |
| **DR-59 Count of Role Records** | individualの「count of role records」は individualに関連する「role records」の件数 です。 |
| **DR-60 Latest Role Seq** | individualの「latest role seq」は individualに関連する「role records」全体での「stated seq」の最大値 です。 |
| **DR-61 Latest Role Record** | Individualの「latest role record」は、次の優先順位で決まります:<br>1. count of role records が 0 より大きい場合は individual ID、続いて 「|hasRole|」、続いて latest role seq;<br>2. それ以外の場合は 空文字列。 |
| **DR-62 Has Role** | individualの「has role」は、リンクされた「latest role record」が「On」であるとき真になります。 |
| **DR-63 Current Role Record** | Individualの「current role record」は、次の優先順位で決まります:<br>1. フラグ「role」が設定されている場合は latest role record;<br>2. それ以外の場合は 空文字列。 |
| **DR-64 Role** | individualの「role」— リンクされた「current role record」から取得されます。 |
| **DR-65 School Count** | individualの「school count」は individualに関連する「enrollments」の件数 です。 |
| **DR-66 Student Count** | individualの「student count」は individualに関連する「enrollments」の件数 です。 |
| **DR-67 Has Student Evidence** | 次のいずれかが成り立つ: school count が 0 より大きい、フラグ「grade level」が設定されている、またはフラグ「role」が設定されている場合、individualは「Student Evidence」を持つと見なされます。 |
| **DR-68 Is Student by Domain** | 次のすべてが成り立つ: フラグ「domain range is on」が設定されているおよびフラグ「student evidence」が設定されている場合、individualは「Student by Domain」と見なされます。 |
| **DR-69 Is Student** | 次のいずれかが成り立つ: フラグ「asserted student」が設定されているまたはフラグ「student by domain」が設定されている場合、individualは「Student」と見なされます。 |
| **DR-70 Is Student Concluded** | 次のすべてが成り立つ: フラグ「student by domain」が設定されているおよびフラグ「asserted student」が設定されていない場合、individualは「Student Concluded」と見なされます。 |
| **DR-71 Is Person by Subclass** | 次のすべてが成り立つ: フラグ「subclass is on」が設定されているおよびフラグ「student」が設定されている場合、individualは「Person by Subclass」と見なされます。 |
| **DR-72 Is Person** | 次のいずれかが成り立つ: フラグ「asserted person」が設定されているまたはフラグ「person by subclass」が設定されている場合、individualは「Person」と見なされます。 |
| **DR-73 Is Person Concluded** | 次のすべてが成り立つ: フラグ「person by subclass」が設定されているおよびフラグ「asserted person」が設定されていない場合、individualは「Person Concluded」と見なされます。 |
| **DR-74 Is School by Range** | 次のすべてが成り立つ: フラグ「domain range is on」が設定されているおよびstudent count が 0 より大きい場合、individualは「School by Range」と見なされます。 |
| **DR-75 Is School** | 次のいずれかが成り立つ: フラグ「asserted school」が設定されているまたはフラグ「school by range」が設定されている場合、individualは「School」と見なされます。 |
| **DR-76 Is School Concluded** | 次のすべてが成り立つ: フラグ「school by range」が設定されているおよびフラグ「asserted school」が設定されていない場合、individualは「School Concluded」と見なされます。 |
| **DR-77 Classes** | Individualの「classes」は、次の優先順位で決まります:<br>1. フラグ「person」が設定されている場合は フラグ「student」が設定されている場合は フラグ「school」が設定されている場合は 「Person, Student, School」、それ以外の場合は 「Person, Student」、それ以外の場合は フラグ「school」が設定されている場合は 「Person, School」、それ以外の場合は 「Person」;<br>2. フラグ「student」が設定されている場合は フラグ「school」が設定されている場合は 「Student, School」、それ以外の場合は 「Student」;<br>3. フラグ「school」が設定されている場合は 「School」;<br>4. それ以外の場合は 空文字列。 |
| **DR-78 Child Count** | individualの「child count」は individualの「parenthoods」のうち、「Parent of Holds」であるものの件数 です。 |
| **DR-79 Parent Count** | individualの「parent count」は individualの「parenthoods」のうち、「Child of Holds」であるものの件数 です。 |
| **DR-80 Grandchild Count** | individualの「grandchild count」は individualの「grandparenthoods」のうち、「Concluded」であるものの件数 です。 |
| **DR-81 Grandparent Count** | individualの「grandparent count」は individualの「grandparenthoods」のうち、「Concluded」であるものの件数 です。 |
| **DR-82 Descendant Count** | individualの「descendant count」は individualの「ancestries」のうち、「」を満たすものの件数 です。 |
| **DR-83 Ancestor Count** | individualの「ancestor count」は individualの「ancestries」のうち、「」を満たすものの件数 です。 |
| **DR-84 Stated Spouse Count** | individualの「stated spouse count」は individualに関連する「marriages」の件数 です。 |
| **DR-85 Mirrored Spouse Count** | individualの「mirrored spouse count」は individualの「marriages」のうち、「Mirror is Concluded」であるものの件数 です。 |
| **DR-86 Spouse Count** | individualの「spouse count」は stated spouse count たす mirrored spouse count として計算されます。 |
| **DR-87 Stated Friend Count** | individualの「stated friend count」は individualに関連する「friendships」の件数 です。 |
| **DR-88 Mirrored Friend Count** | individualの「mirrored friend count」は individualの「friendships」のうち、「Mirror is Concluded」であるものの件数 です。 |
| **DR-89 Friend Count** | individualの「friend count」は stated friend count たす mirrored friend count として計算されます。 |
| **DR-90 Big School Min Size** | individualの「big school min size」— リンクされた「reasoning」から取得されます。 |
| **DR-91 Is Big School** | 次のすべてが成り立つ: フラグ「school」が設定されているおよびstudent count が big school min size 以上である場合、individualは「Big School」と見なされます。 |
| **DR-92 Is Empty Building** | 次のすべてが成り立つ: フラグ「school」が設定されているおよびstudent count が 0 である場合、individualは「Empty Building」と見なされます。 |
| **DR-93 Big School Enrollment Count** | individualの「big school enrollment count」は individualの「enrollments」のうち、「School is Big」であるものの件数 です。 |
| **DR-94 Attends Big School** | big school enrollment count が 0 より大きい場合、individualは「Big School」を満たすと見なされます。 |
| **DR-95 Is Person and School** | 次のすべてが成り立つ: 次のいずれかが成り立つ: フラグ「person」が設定されているまたはフラグ「student」が設定されているおよびフラグ「school」が設定されている場合、individualは「Person and School」と見なされます。 |
| **DR-96 Name** | parenthoodの「name」は parent label、続いて 「 is parent of 」、続いて child label として計算されます。 |
| **DR-97 Parent Label** | parenthoodの「parent label」— リンクされた「parent」から取得されます。 |
| **DR-98 Child Label** | parenthoodの「child label」— リンクされた「child」から取得されます。 |
| **DR-99 Inverse is on** | parenthoodの「inverse is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-100 Symmetric is on** | parenthoodの「symmetric is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-101 Disjoint is on** | parenthoodの「disjoint is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-102 Parent of Holds** | 次のいずれかが成り立つ: フラグ「stated as parent of」が設定されているまたは次のすべてが成り立つ: フラグ「inverse is on」が設定されているおよびフラグ「stated as child of」が設定されている場合、parenthoodは「Parent of Holds」と記録されます。 |
| **DR-103 Child of Holds** | 次のいずれかが成り立つ: フラグ「stated as child of」が設定されているまたは次のすべてが成り立つ: フラグ「inverse is on」が設定されているおよびフラグ「stated as parent of」が設定されている場合、parenthoodは「Child of Holds」と記録されます。 |
| **DR-104 Parent of is Concluded** | 次のすべてが成り立つ: フラグ「parent of holds」が設定されているおよびフラグ「stated as parent of」が設定されていない場合、parenthoodは「Parent of is Concluded」と記録されます。 |
| **DR-105 Child of is Concluded** | 次のすべてが成り立つ: フラグ「child of holds」が設定されているおよびフラグ「stated as child of」が設定されていない場合、parenthoodは「Child of is Concluded」と記録されます。 |
| **DR-106 Parent Child Key** | parenthoodの「parent child key」は parent、続いて 「|」、続いて child として計算されます。 |
| **DR-107 Child Parent Key** | parenthoodの「child parent key」は child、続いて 「|」、続いて parent として計算されます。 |
| **DR-108 Spouse As Stated Count** | parenthoodの「spouse as stated count」は parenthoodに関連する「marriages」の件数 です。 |
| **DR-109 Spouse As Mirrored Count** | parenthoodの「spouse as mirrored count」は parenthoodに関連する「marriages」の件数 です。 |
| **DR-110 Parent is Spouse of Child** | 次のいずれかが成り立つ: spouse as stated count が 0 より大きいまたは次のすべてが成り立つ: フラグ「symmetric is on」が設定されているおよびspouse as mirrored count が 0 より大きい場合、parenthoodは「Parent is Spouse of Child」と記録されます。 |
| **DR-111 Is Contradiction** | 次のすべてが成り立つ: フラグ「disjoint is on」が設定されている、フラグ「parent of holds」が設定されている、およびフラグ「parent is spouse of child」が設定されている場合、parenthoodは「Contradiction」と見なされます。 |
| **DR-112 Is Self Link** | 次のすべてが成り立つ: フラグ「parent of holds」が設定されているおよびparent が child である場合、parenthoodは「Self Link」と見なされます。 |
| **DR-113 Reverse Row Count** | parenthoodの「reverse row count」は parenthoodの「parenthoods」のうち、「Parent of Holds」であるものの件数 です。 |
| **DR-114 Is Reversed** | 次のすべてが成り立つ: フラグ「parent of holds」が設定されている、reverse row count が 0 より大きい、およびparent が child でない場合、parenthoodは「Reversed」と見なされます。 |
| **DR-115 Name** | marriageの「name」は partner a label、続いて 「 is spouse of 」、続いて partner b label として計算されます。 |
| **DR-116 Partner a Label** | marriageの「partner a label」— リンクされた「partner a」から取得されます。 |
| **DR-117 Partner B Label** | marriageの「partner b label」— リンクされた「partner b」から取得されます。 |
| **DR-118 Symmetric is on** | marriageの「symmetric is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-119 Pair Key** | marriageの「pair key」は partner a、続いて 「|」、続いて partner b として計算されます。 |
| **DR-120 Reverse Key** | marriageの「reverse key」は partner b、続いて 「|」、続いて partner a として計算されます。 |
| **DR-121 Reverse Stated Count** | marriageの「reverse stated count」は marriageに関連する「marriages」の件数 です。 |
| **DR-122 Reverse is Stated** | reverse stated count が 0 より大きい場合、marriageは「Reverse is Stated」と記録されます。 |
| **DR-123 Mirror is Concluded** | 次のすべてが成り立つ: フラグ「symmetric is on」が設定されているおよびフラグ「reverse is stated」が設定されていない場合、marriageは「Mirror is Concluded」と記録されます。 |
| **DR-124 Is Self Link** | partner a が partner b である場合、marriageは「Self Link」と見なされます。 |
| **DR-125 Name** | friendshipの「name」は friend a label、続いて 「 is friend of 」、続いて friend b label として計算されます。 |
| **DR-126 Friend a Label** | friendshipの「friend a label」— リンクされた「friend a」から取得されます。 |
| **DR-127 Friend B Label** | friendshipの「friend b label」— リンクされた「friend b」から取得されます。 |
| **DR-128 Symmetric is on** | friendshipの「symmetric is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-129 Pair Key** | friendshipの「pair key」は friend a、続いて 「|」、続いて friend b として計算されます。 |
| **DR-130 Reverse Key** | friendshipの「reverse key」は friend b、続いて 「|」、続いて friend a として計算されます。 |
| **DR-131 Reverse Stated Count** | friendshipの「reverse stated count」は friendshipに関連する「friendships」の件数 です。 |
| **DR-132 Reverse is Stated** | reverse stated count が 0 より大きい場合、friendshipは「Reverse is Stated」と記録されます。 |
| **DR-133 Mirror is Concluded** | 次のすべてが成り立つ: フラグ「symmetric is on」が設定されているおよびフラグ「reverse is stated」が設定されていない場合、friendshipは「Mirror is Concluded」と記録されます。 |
| **DR-134 Is Self Link** | friend a が friend b である場合、friendshipは「Self Link」と見なされます。 |
| **DR-135 Name** | enrollmentの「name」は student label、続いて 「 attends 」、続いて school label として計算されます。 |
| **DR-136 Student Label** | enrollmentの「student label」— リンクされた「student」から取得されます。 |
| **DR-137 School Label** | enrollmentの「school label」— リンクされた「school」から取得されます。 |
| **DR-138 School is Big** | enrollmentの「school is big」は、リンクされた「school」が「Big School」であるとき真になります。 |
| **DR-139 Name** | Grandparenthoodの「name」は、次の優先順位で決まります:<br>1. フラグ「links」が設定されている場合は grandparent label、続いて 「 is grandparent of 」、続いて grandchild label;<br>2. それ以外の場合は 「(」、続いて upper link、続いて 「 does not lead to 」、続いて lower link、続いて 「)」。 |
| **DR-140 Grandparent** | grandparenthoodの「grandparent」— リンクされた「upper link」から取得されます。 |
| **DR-141 Upper Child** | grandparenthoodの「upper child」— リンクされた「upper link」から取得されます。 |
| **DR-142 Lower Parent** | grandparenthoodの「lower parent」— リンクされた「lower link」から取得されます。 |
| **DR-143 Grandchild** | grandparenthoodの「grandchild」— リンクされた「lower link」から取得されます。 |
| **DR-144 Grandparent Label** | grandparenthoodの「grandparent label」— リンクされた「upper link」から取得されます。 |
| **DR-145 Grandchild Label** | grandparenthoodの「grandchild label」— リンクされた「lower link」から取得されます。 |
| **DR-146 Upper Holds** | grandparenthoodの「upper holds」は、リンクされた「upper link」が「Parent of Holds」であるとき真になります。 |
| **DR-147 Lower Holds** | grandparenthoodの「lower holds」は、リンクされた「lower link」が「Parent of Holds」であるとき真になります。 |
| **DR-148 Links** | 次のすべてが成り立つ: upper child が lower parent であるおよびgrandparent が grandchild でない場合、grandparenthoodは「」を満たすと見なされます。 |
| **DR-149 Chain is on** | grandparenthoodの「chain is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-150 Grandparent is Defined** | grandparenthoodの「grandparent is defined」は、リンクされた「reasoning」が「Defined」であるとき真になります。 |
| **DR-151 Holds** | 次のすべてが成り立つ: フラグ「links」が設定されている、フラグ「chain is on」が設定されている、フラグ「grandparent is defined」が設定されている、フラグ「upper holds」が設定されている、およびフラグ「lower holds」が設定されている場合、grandparenthoodは「」を満たすと見なされます。 |
| **DR-152 Holds Unit** | Grandparenthoodの「holds unit」は、次の優先順位で決まります:<br>1. フラグ「holds」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-153 Pair Key** | Grandparenthoodの「pair key」は、次の優先順位で決まります:<br>1. フラグ「links」が設定されている場合は grandparent、続いて 「|isGrandparentOf|」、続いて grandchild;<br>2. それ以外の場合は 空文字列。 |
| **DR-154 First Holding Path** | grandparenthoodの「first holding path」は grandparenthoodの「grandparenthoods」のうち「Unit」を満たすものについての「path number」の最小値 です。 |
| **DR-155 Is Concluded** | 次のすべてが成り立つ: フラグ「holds」が設定されているおよびpath number が first holding path である場合、grandparenthoodは「Concluded」と見なされます。 |
| **DR-156 Name** | ancestryの「name」は ancestor label、続いて 「 is ancestor of 」、続いて descendant label として計算されます。 |
| **DR-157 Ancestor Label** | ancestryの「ancestor label」— リンクされた「ancestor」から取得されます。 |
| **DR-158 Descendant Label** | ancestryの「descendant label」— リンクされた「descendant」から取得されます。 |
| **DR-159 Subproperty is on** | ancestryの「subproperty is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-160 Ancestor is Defined** | ancestryの「ancestor is defined」は、リンクされた「reasoning」が「Defined」であるとき真になります。 |
| **DR-161 Pair Key** | ancestryの「pair key」は ancestor、続いて 「|」、続いて descendant として計算されます。 |
| **DR-162 Holding Parenthood Count** | ancestryの「holding parenthood count」は ancestryの「parenthoods」のうち、「Parent of Holds」であるものの件数 です。 |
| **DR-163 Follows From Parenthood** | 次のすべてが成り立つ: フラグ「subproperty is on」が設定されている、フラグ「ancestor is defined」が設定されている、およびholding parenthood count が 0 より大きい場合、ancestryは「From Parenthood」を満たすと見なされます。 |
| **DR-164 Holds Directly** | 次のいずれかが成り立つ: フラグ「stated」が設定されているまたはフラグ「follows from parenthood」が設定されている場合、ancestryは「Directly」を満たすと見なされます。 |
| **DR-165 Count of Paths in Round1** | ancestryの「count of paths in round1」は ancestryに関連する「ancestry paths」全体での「fires in round1 unit」の合計 です。 |
| **DR-166 Holds After Round1** | 次のいずれかが成り立つ: フラグ「holds directly」が設定されているまたはcount of paths in round1 が 0 より大きい場合、ancestryは「After Round1」を満たすと見なされます。 |
| **DR-167 Count of Paths in Round2** | ancestryの「count of paths in round2」は ancestryに関連する「ancestry paths」全体での「fires in round2 unit」の合計 です。 |
| **DR-168 Holds After Round2** | 次のいずれかが成り立つ: フラグ「holds after round1」が設定されているまたはcount of paths in round2 が 0 より大きい場合、ancestryは「After Round2」を満たすと見なされます。 |
| **DR-169 Count of Paths in Round3** | ancestryの「count of paths in round3」は ancestryに関連する「ancestry paths」全体での「fires in round3 unit」の合計 です。 |
| **DR-170 Holds After Round3** | 次のいずれかが成り立つ: フラグ「holds after round2」が設定されているまたはcount of paths in round3 が 0 より大きい場合、ancestryは「After Round3」を満たすと見なされます。 |
| **DR-171 Holds** | ancestryがは「After Round3」を満たすと見なされます場合に限り、ancestryは「」を満たすと見なされます。 |
| **DR-172 Is Concluded** | 次のすべてが成り立つ: フラグ「holds」が設定されているおよびフラグ「stated」が設定されていない場合、ancestryは「Concluded」と見なされます。 |
| **DR-173 Is Concluded From Parenthood** | 次のすべてが成り立つ: フラグ「concluded」が設定されているおよびフラグ「follows from parenthood」が設定されている場合、ancestryは「Concluded From Parenthood」と見なされます。 |
| **DR-174 Is Concluded Through Others** | 次のすべてが成り立つ: フラグ「concluded」が設定されているおよびフラグ「follows from parenthood」が設定されていない場合、ancestryは「Concluded Through Others」と見なされます。 |
| **DR-175 Count of Pending Paths** | ancestryの「count of pending paths」は ancestryに関連する「ancestry paths」全体での「pending unit」の合計 です。 |
| **DR-176 Is Pending** | count of pending paths が 0 より大きい場合、ancestryは「Pending」と見なされます。 |
| **DR-177 Name** | ancestry pathの「name」は ancestor label、続いて 「 is ancestor of 」、続いて descendant label、続いて 「 through 」、続いて middle label として計算されます。 |
| **DR-178 Ancestor Label** | ancestry pathの「ancestor label」— リンクされた「upper」から取得されます。 |
| **DR-179 Middle Label** | ancestry pathの「middle label」は、リンクされた「upper」の「descendant label」です。 |
| **DR-180 Descendant Label** | ancestry pathの「descendant label」— リンクされた「lower」から取得されます。 |
| **DR-181 Transitive is on** | ancestry pathの「transitive is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-182 Upper Holds Directly** | ancestry pathの「upper holds directly」は、リンクされた「upper」が「Holds Directly」であるとき真になります。 |
| **DR-183 Lower Holds Directly** | ancestry pathの「lower holds directly」は、リンクされた「lower」が「Holds Directly」であるとき真になります。 |
| **DR-184 Upper Holds After Round1** | ancestry pathの「upper holds after round1」は、リンクされた「upper」が「Holds After Round1」であるとき真になります。 |
| **DR-185 Lower Holds After Round1** | ancestry pathの「lower holds after round1」は、リンクされた「lower」が「Holds After Round1」であるとき真になります。 |
| **DR-186 Upper Holds After Round2** | ancestry pathの「upper holds after round2」は、リンクされた「upper」が「Holds After Round2」であるとき真になります。 |
| **DR-187 Lower Holds After Round2** | ancestry pathの「lower holds after round2」は、リンクされた「lower」が「Holds After Round2」であるとき真になります。 |
| **DR-188 Upper Holds** | ancestry pathの「upper holds」は、リンクされた「upper」が「Holds」であるとき真になります。 |
| **DR-189 Lower Holds** | ancestry pathの「lower holds」は、リンクされた「lower」が「Holds」であるとき真になります。 |
| **DR-190 Whole Holds** | ancestry pathの「whole holds」は、リンクされた「whole」が「Holds」であるとき真になります。 |
| **DR-191 Fires in Round1 Unit** | Ancestry pathの「fires in round1 unit」は、次の優先順位で決まります:<br>1. 次のすべてが成り立つ: フラグ「transitive is on」が設定されている、フラグ「upper holds directly」が設定されている、およびフラグ「lower holds directly」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-192 Fires in Round2 Unit** | Ancestry pathの「fires in round2 unit」は、次の優先順位で決まります:<br>1. 次のすべてが成り立つ: フラグ「transitive is on」が設定されている、フラグ「upper holds after round1」が設定されている、およびフラグ「lower holds after round1」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-193 Fires in Round3 Unit** | Ancestry pathの「fires in round3 unit」は、次の優先順位で決まります:<br>1. 次のすべてが成り立つ: フラグ「transitive is on」が設定されている、フラグ「upper holds after round2」が設定されている、およびフラグ「lower holds after round2」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-194 Pending Unit** | Ancestry pathの「pending unit」は、次の優先順位で決まります:<br>1. 次のすべてが成り立つ: フラグ「transitive is on」が設定されている、フラグ「upper holds」が設定されている、フラグ「lower holds」が設定されている、およびフラグ「whole holds」が設定されていない場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-195 Name** | grade level recordの「name」は individual label、続いて 「 has grade level 」、続いて grade level として計算されます。 |
| **DR-196 Individual Label** | grade level recordの「individual label」— リンクされた「individual」から取得されます。 |
| **DR-197 Individual Latest Seq** | grade level recordの「individual latest seq」は、リンクされた「individual」の「latest grade level seq」です。 |
| **DR-198 Is Current** | 次のすべてが成り立つ: フラグ「on」が設定されているおよびstated seq が individual latest seq である場合、grade level recordは「Current」と見なされます。 |
| **DR-199 Name** | role recordの「name」は individual label、続いて 「 has role 」、続いて role として計算されます。 |
| **DR-200 Individual Label** | role recordの「individual label」— リンクされた「individual」から取得されます。 |
| **DR-201 Individual Latest Seq** | role recordの「individual latest seq」は、リンクされた「individual」の「latest role seq」です。 |
| **DR-202 Is Current** | 次のすべてが成り立つ: フラグ「on」が設定されているおよびstated seq が individual latest seq である場合、role recordは「Current」と見なされます。 |
| **DR-203 Name** | other factの「name」は subject、続いて 空白 1 つ、続いて property、続いて 空白 1 つ、続いて object text として計算されます。 |
| **DR-204 Symmetric is on** | other factの「symmetric is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-205 Property is Symmetric** | other factの「property is symmetric」は、リンクされた「property」が「Symmetric」であるとき真になります。 |
| **DR-206 Property is Individual** | other factの「property is individual」は、リンクされた「property」が「Individual」であるとき真になります。 |
| **DR-207 Pair Key** | other factの「pair key」は property、続いて 「|」、続いて subject、続いて 「|」、続いて object text として計算されます。 |
| **DR-208 Reverse Key** | other factの「reverse key」は property、続いて 「|」、続いて object text、続いて 「|」、続いて subject として計算されます。 |
| **DR-209 Reverse Stated Count** | other factの「reverse stated count」は other factに関連する「other facts」の件数 です。 |
| **DR-210 Reverse is Stated** | reverse stated count が 0 より大きい場合、other factは「Reverse is Stated」と記録されます。 |
| **DR-211 Mirror is Concluded** | 次のすべてが成り立つ: フラグ「symmetric is on」が設定されている、フラグ「property is symmetric」が設定されている、フラグ「property is individual」が設定されている、およびフラグ「reverse is stated」が設定されていない場合、other factは「Mirror is Concluded」と記録されます。 |
| **DR-212 Name** | other propertyの「name」は label と同じです。 |
| **DR-213 Value is Individual** | property kind が 「object」 である場合、other propertyは「Value is Individual」と記録されます。 |
| **DR-214 Count of Stated Facts** | other propertyの「count of stated facts」は other propertyに関連する「other facts」の件数 です。 |
| **DR-215 Name** | property definitionの「name」は label と同じです。 |
| **DR-216 Grandparent Defined Unit** | Property definitionの「grandparent defined unit」は、次の優先順位で決まります:<br>1. 次のすべてが成り立つ: フラグ「defined」が設定されているおよびproperty definition ID が 「isGrandparentOf」 である場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-217 Ancestor Defined Unit** | Property definitionの「ancestor defined unit」は、次の優先順位で決まります:<br>1. 次のすべてが成り立つ: フラグ「defined」が設定されているおよびproperty definition ID が 「isAncestorOf」 である場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-218 Name** | pick groupの「name」は label と同じです。 |
| **DR-219 Name** | pick linkの「name」は pick link ID と同じです。 |
| **DR-220 Name** | street featureの「name」は label と同じです。 |
| **DR-221 Name** | street feature groupの「name」は label と同じです。 |
| **DR-222 Name** | fact patternの「name」は fact pattern ID と同じです。 |
| **DR-223 Name** | page textの「name」は page text ID と同じです。 |

## 5 スキーマへのトレーサビリティ

_式の列は ドキュメント 記法によるルールの定義です —
ルールブックが保持するのと同じロジックを、ビジネス読者向けに記したものです。_

| スキーマ要素 | 種別 | 式 |
|----------------|------|------------|
| **Reasoning.Name** | 数式 | `Label` |
| **Reasoning.CountOfPeople** | 集計 | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfSchools** | 集計 | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedParentOf** | 集計 | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfStatedChildOf** | 集計 | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfStatedMarriages** | 集計 | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfStatedFriendships** | 集計 | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfStatedEnrollments** | 集計 | `Count(Enrollments via Reasoning)` |
| **Reasoning.CountOfStatedIndividualFacts** | 集計 | `Sum(Individuals.StatedFactCount via Reasoning)` |
| **Reasoning.CountOfCurrentGradeLevels** | 集計 | `Count(GradeLevelRecords via Reasoning)` |
| **Reasoning.CountOfCurrentRoles** | 集計 | `Count(RoleRecords via Reasoning)` |
| **Reasoning.CountOfOtherFacts** | 集計 | `Count(OtherFacts via Reasoning)` |
| **Reasoning.CountOfStatedAncestries** | 集計 | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | 数式 | `CountOfStatedParentOf + CountOfStatedChildOf + CountOfStatedMarriages + CountOfStatedFriendships + CountOfStatedEnrollments + CountOfStatedAncestries + CountOfStatedIndividualFacts + CountOfCurrentGradeLevels + CountOfCurrentRoles + CountOfOtherFacts` |
| **Reasoning.CountOfChildOfConclusions** | 集計 | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfParentOfConclusions** | 集計 | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfMirroredMarriages** | 集計 | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfMirroredFriendships** | 集計 | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfMirroredOtherFacts** | 集計 | `Count(OtherFacts via Reasoning)` |
| **Reasoning.CountOfGrandparentConclusions** | 集計 | `Count(Grandparenthoods via Reasoning)` |
| **Reasoning.CountOfPersonConclusions** | 集計 | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStudentConclusions** | 集計 | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfSchoolConclusions** | 集計 | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfAncestorsFromParenthoods** | 集計 | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfAncestorsThroughOthers** | 集計 | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfConclusions** | 数式 | `CountOfChildOfConclusions + CountOfParentOfConclusions + CountOfMirroredMarriages + CountOfMirroredFriendships + CountOfGrandparentConclusions + CountOfAncestorsFromParenthoods + CountOfAncestorsThroughOthers + CountOfPersonConclusions + CountOfStudentConclusions + CountOfSchoolConclusions + CountOfMirroredOtherFacts` |
| **Reasoning.CountOfContradictions** | 集計 | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfPersonSchools** | 集計 | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfAxiomViolations** | 数式 | `CountOfSelfParenthoods + CountOfReversedParenthoods + CountOfSelfMarriages + CountOfSelfFriendships + CountOfPersonSchools` |
| **Reasoning.CountOfSelfFriendships** | 集計 | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfSelfMarriages** | 集計 | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfReversedParenthoods** | 集計 | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfSelfParenthoods** | 集計 | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfBigSchools** | 集計 | `Count(Individuals via Reasoning)` |
| **Reasoning.IsConsistent** | 数式 | `And(CountOfContradictions = 0, CountOfAxiomViolations = 0)` |
| **Reasoning.CountOfPendingAncestries** | 集計 | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfDefinedGrandparent** | 集計 | `Sum(PropertyDefinitions.GrandparentDefinedUnit via Reasoning)` |
| **Reasoning.GrandparentIsDefined** | 数式 | `CountOfDefinedGrandparent > 0` |
| **Reasoning.CountOfDefinedAncestor** | 集計 | `Sum(PropertyDefinitions.AncestorDefinedUnit via Reasoning)` |
| **Reasoning.AncestorIsDefined** | 数式 | `CountOfDefinedAncestor > 0` |
| **Reasoning.IsComplete** | 数式 | `CountOfPendingAncestries = 0` |
| **Reasoning.Summary** | 数式 | `Concat(CountOfStatedFacts, " stated facts, ", CountOfConclusions, " conclusions, ", CountOfContradictions, " contradictions")` |
| **Portraits.Name** | 数式 | `DisplayName` |
| **Individuals.Name** | 数式 | `Label` |
| **Individuals.PortraitImage** | 参照 | `Lookup(Portraits.Image via Portrait)` |
| **Individuals.PortraitName** | 参照 | `Lookup(Portraits.DisplayName via Portrait)` |
| **Individuals.PortraitPage** | 参照 | `Lookup(Portraits.Page via Portrait)` |
| **Individuals.SymmetricIsOn** | 参照 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Individuals.DomainRangeIsOn** | 参照 | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.SubclassIsOn** | 参照 | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.HasAge** | 数式 | `Age <> ""` |
| **Individuals.StatedFactCount** | 数式 | `If(IsAssertedPerson, 1, 0) + If(IsAssertedStudent, 1, 0) + If(IsAssertedSchool, 1, 0) + If(HasAge, 1, 0)` |
| **Individuals.CountOfGradeLevelRecords** | 集計 | `Count(GradeLevelRecords via Individual)` |
| **Individuals.LatestGradeLevelSeq** | 集計 | `Max(GradeLevelRecords.StatedSeq via Individual)` |
| **Individuals.LatestGradeLevelRecord** | 数式 | `If(CountOfGradeLevelRecords > 0, Concat(IndividualId, "\|hasGradeLevel\|", LatestGradeLevelSeq), "")` |
| **Individuals.HasGradeLevel** | 参照 | `Lookup(GradeLevelRecords.IsOn via LatestGradeLevelRecord)` |
| **Individuals.CurrentGradeLevelRecord** | 数式 | `If(HasGradeLevel, LatestGradeLevelRecord, "")` |
| **Individuals.GradeLevel** | 参照 | `Lookup(GradeLevelRecords.GradeLevel via CurrentGradeLevelRecord)` |
| **Individuals.CountOfRoleRecords** | 集計 | `Count(RoleRecords via Individual)` |
| **Individuals.LatestRoleSeq** | 集計 | `Max(RoleRecords.StatedSeq via Individual)` |
| **Individuals.LatestRoleRecord** | 数式 | `If(CountOfRoleRecords > 0, Concat(IndividualId, "\|hasRole\|", LatestRoleSeq), "")` |
| **Individuals.HasRole** | 参照 | `Lookup(RoleRecords.IsOn via LatestRoleRecord)` |
| **Individuals.CurrentRoleRecord** | 数式 | `If(HasRole, LatestRoleRecord, "")` |
| **Individuals.Role** | 参照 | `Lookup(RoleRecords.Role via CurrentRoleRecord)` |
| **Individuals.SchoolCount** | 集計 | `Count(Enrollments via Student)` |
| **Individuals.StudentCount** | 集計 | `Count(Enrollments via School)` |
| **Individuals.HasStudentEvidence** | 数式 | `Or(SchoolCount > 0, HasGradeLevel, HasRole)` |
| **Individuals.IsStudentByDomain** | 数式 | `And(DomainRangeIsOn, HasStudentEvidence)` |
| **Individuals.IsStudent** | 数式 | `If(Or(IsAssertedStudent, IsStudentByDomain), True())` |
| **Individuals.IsStudentConcluded** | 数式 | `If(And(IsStudentByDomain, Not(IsAssertedStudent)), True())` |
| **Individuals.IsPersonBySubclass** | 数式 | `And(SubclassIsOn, IsStudent)` |
| **Individuals.IsPerson** | 数式 | `If(Or(IsAssertedPerson, IsPersonBySubclass), True())` |
| **Individuals.IsPersonConcluded** | 数式 | `If(And(IsPersonBySubclass, Not(IsAssertedPerson)), True())` |
| **Individuals.IsSchoolByRange** | 数式 | `And(DomainRangeIsOn, StudentCount > 0)` |
| **Individuals.IsSchool** | 数式 | `If(Or(IsAssertedSchool, IsSchoolByRange), True())` |
| **Individuals.IsSchoolConcluded** | 数式 | `If(And(IsSchoolByRange, Not(IsAssertedSchool)), True())` |
| **Individuals.Classes** | 数式 | `If(IsPerson, If(IsStudent, If(IsSchool, "Person, Student, School", "Person, Student"), If(IsSchool, "Person, School", "Person")), If(IsStudent, If(IsSchool, "Student, School", "Student"), If(IsSchool, "School", "")))` |
| **Individuals.ChildCount** | 集計 | `Count(Parenthoods via Parent)` |
| **Individuals.ParentCount** | 集計 | `Count(Parenthoods via Child)` |
| **Individuals.GrandchildCount** | 集計 | `Count(Grandparenthoods via Grandparent)` |
| **Individuals.GrandparentCount** | 集計 | `Count(Grandparenthoods via Grandchild)` |
| **Individuals.DescendantCount** | 集計 | `Count(Ancestries via Ancestor)` |
| **Individuals.AncestorCount** | 集計 | `Count(Ancestries via Descendant)` |
| **Individuals.StatedSpouseCount** | 集計 | `Count(Marriages via PartnerA)` |
| **Individuals.MirroredSpouseCount** | 集計 | `Count(Marriages via PartnerB)` |
| **Individuals.SpouseCount** | 数式 | `StatedSpouseCount + MirroredSpouseCount` |
| **Individuals.StatedFriendCount** | 集計 | `Count(Friendships via FriendA)` |
| **Individuals.MirroredFriendCount** | 集計 | `Count(Friendships via FriendB)` |
| **Individuals.FriendCount** | 数式 | `StatedFriendCount + MirroredFriendCount` |
| **Individuals.BigSchoolMinSize** | 参照 | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.IsBigSchool** | 数式 | `If(And(IsSchool, StudentCount >= BigSchoolMinSize), True())` |
| **Individuals.IsEmptyBuilding** | 数式 | `If(And(IsSchool, StudentCount = 0), True())` |
| **Individuals.BigSchoolEnrollmentCount** | 集計 | `Count(Enrollments via Student)` |
| **Individuals.AttendsBigSchool** | 数式 | `If(BigSchoolEnrollmentCount > 0, True())` |
| **Individuals.IsPersonAndSchool** | 数式 | `If(And(Or(IsPerson, IsStudent), IsSchool), True())` |
| **Parenthoods.Name** | 数式 | `Concat(ParentLabel, " is parent of ", ChildLabel)` |
| **Parenthoods.ParentLabel** | 参照 | `Lookup(Individuals.Label via Parent)` |
| **Parenthoods.ChildLabel** | 参照 | `Lookup(Individuals.Label via Child)` |
| **Parenthoods.InverseIsOn** | 参照 | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **Parenthoods.SymmetricIsOn** | 参照 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Parenthoods.DisjointIsOn** | 参照 | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **Parenthoods.ParentOfHolds** | 数式 | `If(Or(IsStatedAsParentOf, And(InverseIsOn, IsStatedAsChildOf)), True())` |
| **Parenthoods.ChildOfHolds** | 数式 | `If(Or(IsStatedAsChildOf, And(InverseIsOn, IsStatedAsParentOf)), True())` |
| **Parenthoods.ParentOfIsConcluded** | 数式 | `If(And(ParentOfHolds, Not(IsStatedAsParentOf)), True())` |
| **Parenthoods.ChildOfIsConcluded** | 数式 | `If(And(ChildOfHolds, Not(IsStatedAsChildOf)), True())` |
| **Parenthoods.ParentChildKey** | 数式 | `Concat(Parent, "\|", Child)` |
| **Parenthoods.ChildParentKey** | 数式 | `Concat(Child, "\|", Parent)` |
| **Parenthoods.SpouseAsStatedCount** | 集計 | `Count(Marriages via PairKey)` |
| **Parenthoods.SpouseAsMirroredCount** | 集計 | `Count(Marriages via PairKey)` |
| **Parenthoods.ParentIsSpouseOfChild** | 数式 | `Or(SpouseAsStatedCount > 0, And(SymmetricIsOn, SpouseAsMirroredCount > 0))` |
| **Parenthoods.IsContradiction** | 数式 | `If(And(DisjointIsOn, ParentOfHolds, ParentIsSpouseOfChild), True())` |
| **Parenthoods.IsSelfLink** | 数式 | `If(And(ParentOfHolds, Parent = Child), True())` |
| **Parenthoods.ReverseRowCount** | 集計 | `Count(Parenthoods via ParentChildKey)` |
| **Parenthoods.IsReversed** | 数式 | `If(And(ParentOfHolds, ReverseRowCount > 0, Parent <> Child), True())` |
| **Marriages.Name** | 数式 | `Concat(PartnerALabel, " is spouse of ", PartnerBLabel)` |
| **Marriages.PartnerALabel** | 参照 | `Lookup(Individuals.Label via PartnerA)` |
| **Marriages.PartnerBLabel** | 参照 | `Lookup(Individuals.Label via PartnerB)` |
| **Marriages.SymmetricIsOn** | 参照 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Marriages.PairKey** | 数式 | `Concat(PartnerA, "\|", PartnerB)` |
| **Marriages.ReverseKey** | 数式 | `Concat(PartnerB, "\|", PartnerA)` |
| **Marriages.ReverseStatedCount** | 集計 | `Count(Marriages via PairKey)` |
| **Marriages.ReverseIsStated** | 数式 | `ReverseStatedCount > 0` |
| **Marriages.MirrorIsConcluded** | 数式 | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Marriages.IsSelfLink** | 数式 | `If(PartnerA = PartnerB, True())` |
| **Friendships.Name** | 数式 | `Concat(FriendALabel, " is friend of ", FriendBLabel)` |
| **Friendships.FriendALabel** | 参照 | `Lookup(Individuals.Label via FriendA)` |
| **Friendships.FriendBLabel** | 参照 | `Lookup(Individuals.Label via FriendB)` |
| **Friendships.SymmetricIsOn** | 参照 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Friendships.PairKey** | 数式 | `Concat(FriendA, "\|", FriendB)` |
| **Friendships.ReverseKey** | 数式 | `Concat(FriendB, "\|", FriendA)` |
| **Friendships.ReverseStatedCount** | 集計 | `Count(Friendships via PairKey)` |
| **Friendships.ReverseIsStated** | 数式 | `ReverseStatedCount > 0` |
| **Friendships.MirrorIsConcluded** | 数式 | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Friendships.IsSelfLink** | 数式 | `If(FriendA = FriendB, True())` |
| **Enrollments.Name** | 数式 | `Concat(StudentLabel, " attends ", SchoolLabel)` |
| **Enrollments.StudentLabel** | 参照 | `Lookup(Individuals.Label via Student)` |
| **Enrollments.SchoolLabel** | 参照 | `Lookup(Individuals.Label via School)` |
| **Enrollments.SchoolIsBig** | 参照 | `Lookup(Individuals.IsBigSchool via School)` |
| **Grandparenthoods.Name** | 数式 | `If(Links, Concat(GrandparentLabel, " is grandparent of ", GrandchildLabel), Concat("(", UpperLink, " does not lead to ", LowerLink, ")"))` |
| **Grandparenthoods.Grandparent** | 参照 | `Lookup(Parenthoods.Parent via UpperLink)` |
| **Grandparenthoods.UpperChild** | 参照 | `Lookup(Parenthoods.Child via UpperLink)` |
| **Grandparenthoods.LowerParent** | 参照 | `Lookup(Parenthoods.Parent via LowerLink)` |
| **Grandparenthoods.Grandchild** | 参照 | `Lookup(Parenthoods.Child via LowerLink)` |
| **Grandparenthoods.GrandparentLabel** | 参照 | `Lookup(Parenthoods.ParentLabel via UpperLink)` |
| **Grandparenthoods.GrandchildLabel** | 参照 | `Lookup(Parenthoods.ChildLabel via LowerLink)` |
| **Grandparenthoods.UpperHolds** | 参照 | `Lookup(Parenthoods.ParentOfHolds via UpperLink)` |
| **Grandparenthoods.LowerHolds** | 参照 | `Lookup(Parenthoods.ParentOfHolds via LowerLink)` |
| **Grandparenthoods.Links** | 数式 | `And(UpperChild = LowerParent, Grandparent <> Grandchild)` |
| **Grandparenthoods.ChainIsOn** | 参照 | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **Grandparenthoods.GrandparentIsDefined** | 参照 | `Lookup(Reasoning.GrandparentIsDefined via Reasoning)` |
| **Grandparenthoods.Holds** | 数式 | `If(And(Links, ChainIsOn, GrandparentIsDefined, UpperHolds, LowerHolds), True())` |
| **Grandparenthoods.HoldsUnit** | 数式 | `If(Holds, 1, 0)` |
| **Grandparenthoods.PairKey** | 数式 | `If(Links, Concat(Grandparent, "\|isGrandparentOf\|", Grandchild), "")` |
| **Grandparenthoods.FirstHoldingPath** | 集計 | `Min(Grandparenthoods.PathNumber via PairKey)` |
| **Grandparenthoods.IsConcluded** | 数式 | `If(And(Holds, PathNumber = FirstHoldingPath), True())` |
| **Ancestries.Name** | 数式 | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel)` |
| **Ancestries.AncestorLabel** | 参照 | `Lookup(Individuals.Label via Ancestor)` |
| **Ancestries.DescendantLabel** | 参照 | `Lookup(Individuals.Label via Descendant)` |
| **Ancestries.SubpropertyIsOn** | 参照 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **Ancestries.AncestorIsDefined** | 参照 | `Lookup(Reasoning.AncestorIsDefined via Reasoning)` |
| **Ancestries.PairKey** | 数式 | `Concat(Ancestor, "\|", Descendant)` |
| **Ancestries.HoldingParenthoodCount** | 集計 | `Count(Parenthoods via ParentChildKey)` |
| **Ancestries.FollowsFromParenthood** | 数式 | `And(SubpropertyIsOn, AncestorIsDefined, HoldingParenthoodCount > 0)` |
| **Ancestries.HoldsDirectly** | 数式 | `If(Or(IsStated, FollowsFromParenthood), True())` |
| **Ancestries.CountOfPathsInRound1** | 集計 | `Sum(AncestryPaths.FiresInRound1Unit via Whole)` |
| **Ancestries.HoldsAfterRound1** | 数式 | `If(Or(HoldsDirectly, CountOfPathsInRound1 > 0), True())` |
| **Ancestries.CountOfPathsInRound2** | 集計 | `Sum(AncestryPaths.FiresInRound2Unit via Whole)` |
| **Ancestries.HoldsAfterRound2** | 数式 | `If(Or(HoldsAfterRound1, CountOfPathsInRound2 > 0), True())` |
| **Ancestries.CountOfPathsInRound3** | 集計 | `Sum(AncestryPaths.FiresInRound3Unit via Whole)` |
| **Ancestries.HoldsAfterRound3** | 数式 | `If(Or(HoldsAfterRound2, CountOfPathsInRound3 > 0), True())` |
| **Ancestries.Holds** | 数式 | `If(HoldsAfterRound3, True())` |
| **Ancestries.IsConcluded** | 数式 | `If(And(Holds, Not(IsStated)), True())` |
| **Ancestries.IsConcludedFromParenthood** | 数式 | `If(And(IsConcluded, FollowsFromParenthood), True())` |
| **Ancestries.IsConcludedThroughOthers** | 数式 | `If(And(IsConcluded, Not(FollowsFromParenthood)), True())` |
| **Ancestries.CountOfPendingPaths** | 集計 | `Sum(AncestryPaths.PendingUnit via Whole)` |
| **Ancestries.IsPending** | 数式 | `CountOfPendingPaths > 0` |
| **AncestryPaths.Name** | 数式 | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel, " through ", MiddleLabel)` |
| **AncestryPaths.AncestorLabel** | 参照 | `Lookup(Ancestries.AncestorLabel via Upper)` |
| **AncestryPaths.MiddleLabel** | 参照 | `Lookup(Ancestries.DescendantLabel via Upper)` |
| **AncestryPaths.DescendantLabel** | 参照 | `Lookup(Ancestries.DescendantLabel via Lower)` |
| **AncestryPaths.TransitiveIsOn** | 参照 | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **AncestryPaths.UpperHoldsDirectly** | 参照 | `Lookup(Ancestries.HoldsDirectly via Upper)` |
| **AncestryPaths.LowerHoldsDirectly** | 参照 | `Lookup(Ancestries.HoldsDirectly via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound1** | 参照 | `Lookup(Ancestries.HoldsAfterRound1 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound1** | 参照 | `Lookup(Ancestries.HoldsAfterRound1 via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound2** | 参照 | `Lookup(Ancestries.HoldsAfterRound2 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound2** | 参照 | `Lookup(Ancestries.HoldsAfterRound2 via Lower)` |
| **AncestryPaths.UpperHolds** | 参照 | `Lookup(Ancestries.Holds via Upper)` |
| **AncestryPaths.LowerHolds** | 参照 | `Lookup(Ancestries.Holds via Lower)` |
| **AncestryPaths.WholeHolds** | 参照 | `Lookup(Ancestries.Holds via Whole)` |
| **AncestryPaths.FiresInRound1Unit** | 数式 | `If(And(TransitiveIsOn, UpperHoldsDirectly, LowerHoldsDirectly), 1, 0)` |
| **AncestryPaths.FiresInRound2Unit** | 数式 | `If(And(TransitiveIsOn, UpperHoldsAfterRound1, LowerHoldsAfterRound1), 1, 0)` |
| **AncestryPaths.FiresInRound3Unit** | 数式 | `If(And(TransitiveIsOn, UpperHoldsAfterRound2, LowerHoldsAfterRound2), 1, 0)` |
| **AncestryPaths.PendingUnit** | 数式 | `If(And(TransitiveIsOn, UpperHolds, LowerHolds, Not(WholeHolds)), 1, 0)` |
| **GradeLevelRecords.Name** | 数式 | `Concat(IndividualLabel, " has grade level ", GradeLevel)` |
| **GradeLevelRecords.IndividualLabel** | 参照 | `Lookup(Individuals.Label via Individual)` |
| **GradeLevelRecords.IndividualLatestSeq** | 参照 | `Lookup(Individuals.LatestGradeLevelSeq via Individual)` |
| **GradeLevelRecords.IsCurrent** | 数式 | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **RoleRecords.Name** | 数式 | `Concat(IndividualLabel, " has role ", Role)` |
| **RoleRecords.IndividualLabel** | 参照 | `Lookup(Individuals.Label via Individual)` |
| **RoleRecords.IndividualLatestSeq** | 参照 | `Lookup(Individuals.LatestRoleSeq via Individual)` |
| **RoleRecords.IsCurrent** | 数式 | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **OtherFacts.Name** | 数式 | `Concat(Subject, " ", Property, " ", ObjectText)` |
| **OtherFacts.SymmetricIsOn** | 参照 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **OtherFacts.PropertyIsSymmetric** | 参照 | `Lookup(OtherProperties.IsSymmetric via Property)` |
| **OtherFacts.PropertyIsIndividual** | 参照 | `Lookup(OtherProperties.ValueIsIndividual via Property)` |
| **OtherFacts.PairKey** | 数式 | `Concat(Property, "\|", Subject, "\|", ObjectText)` |
| **OtherFacts.ReverseKey** | 数式 | `Concat(Property, "\|", ObjectText, "\|", Subject)` |
| **OtherFacts.ReverseStatedCount** | 集計 | `Count(OtherFacts via PairKey)` |
| **OtherFacts.ReverseIsStated** | 数式 | `ReverseStatedCount > 0` |
| **OtherFacts.MirrorIsConcluded** | 数式 | `If(And(SymmetricIsOn, PropertyIsSymmetric, PropertyIsIndividual, Not(ReverseIsStated)), True())` |
| **OtherProperties.Name** | 数式 | `Label` |
| **OtherProperties.ValueIsIndividual** | 数式 | `If(PropertyKind = "object", True())` |
| **OtherProperties.CountOfStatedFacts** | 集計 | `Count(OtherFacts via Property)` |
| **PropertyDefinitions.Name** | 数式 | `Label` |
| **PropertyDefinitions.GrandparentDefinedUnit** | 数式 | `If(And(IsDefined, PropertyDefinitionId = "isGrandparentOf"), 1, 0)` |
| **PropertyDefinitions.AncestorDefinedUnit** | 数式 | `If(And(IsDefined, PropertyDefinitionId = "isAncestorOf"), 1, 0)` |
| **PickGroups.Name** | 数式 | `Label` |
| **PickLinks.Name** | 数式 | `PickLinkId` |
| **StreetFeatures.Name** | 数式 | `Label` |
| **StreetFeatureGroups.Name** | 数式 | `Label` |
| **FactPatterns.Name** | 数式 | `FactPatternId` |
| **PageTexts.Name** | 数式 | `PageTextId` |

---

> **RuleSpeak®** — **Ronald G. Ross** が考案し、**SBVR** の慣例に従う宣言的なビジネスルール表記 — は近日対応予定です。それまでは、このページに通常のドキュメントを表示します。 [www.RonRoss.info](https://www.RonRoss.info)
