# 📘 South Park ontology, in SDLAF — Dokümantasyon

_Jessica Talisman's South Park ontology as an ordinary rulebook: Schema, Data, Lookups, Aggregations and side-effect-free Functions. Every fact her page can state is a row or a column of the table it is about (a person, a parenthood, a marriage, a friendship, an enrollment, a grade level), every one of her five rules is a field, and FactPatterns says where each kind of fact lives, so the same facts go to her ontology and come back. This rebuild added two rules to her five, here as in the ontology: Subproperty (a parent is an ancestor) and Transitive (an ancestor of an ancestor is an ancestor), in Ancestries and AncestryPaths._

> Kural kitabından üretilmiş bildirimsel iş kuralları. Aşağıdaki her ifade
> iş bağlamındaki bir doğruyu dile getirir; ne bir prosedürdür ne de bir buyruk.
> Kural kitabındaki formüller tek doğruluk kaynağıdır;
> bu belge onların yalın dildeki okunuşudur.

## 1 İş Terimleri Sözlüğü

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Reasoning** | The one world the rules reason over, and the switch of each rule: her five, and the two this rebuild added (Subproperty and Transitive). Every table links here, so each rule's switch is one lookup away from the field it gates, and every count of the world rolls up to this row. | — |
| Name | “label” alanı ile aynı değeri taşır. | _The world's name._ |
| Label | Tanımlı bir öznitelik. | _The name the page shows._ |
| Big School Min Size | Tanımlı bir öznitelik. | _A setting of the town: a school with at least this many students is a big school._ |
| Big School is on | Doğru olma koşulu: boş metin. | _A switch of the pages, never of the town: whether the pages show the class Big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Big School Student is on | Doğru olma koşulu: boş metin. | _A switch of the pages, never of the town: whether the pages show the class At a big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Empty Building is on | Doğru olma koşulu: boş metin. | _A switch of the pages, never of the town: whether the pages show the class Empty building (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Street Friends Play is on | Doğru olma koşulu: boş metin. | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Juggler is on | Doğru olma koşulu: boş metin. | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Sibling Fights is on | Doğru olma koşulu: boş metin. | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Favorite Color is on | Doğru olma koşulu: boş metin. | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Address is on | Doğru olma koşulu: boş metin. | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Student Cap is on | Doğru olma koşulu: boş metin. | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Go to School is on | Doğru olma koşulu: boş metin. | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Big School is on | Doğru olma koşulu: boş metin. | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street School Bus is on | Doğru olma koşulu: boş metin. | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Empty School is on | Doğru olma koşulu: boş metin. | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Speed | Tanımlı bir öznitelik. | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Street Note is Closed | Doğru olma koşulu: boş metin. | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Inverse is on | Doğru olma koşulu: boş metin. | _Her Inverse rule: a parenthood stated from one end is also true from the other._ |
| Symmetric is on | Doğru olma koşulu: boş metin. | _Her Symmetric rule: a marriage or a friendship is true for both people._ |
| Chain is on | Doğru olma koşulu: boş metin. | _Her Property chain rule: a parent of a parent is a grandparent._ |
| Domain Range is on | Doğru olma koşulu: boş metin. | _Her Domain and range rule, as this rebuild tells it: who attends, or has a grade level or a role, is a Student (her explainer concludes Person there); the place attended is a School._ |
| Disjoint is on | Doğru olma koşulu: boş metin. | _Her Disjoint rule: nobody is both the parent and the spouse of the same person._ |
| Subproperty is on | Doğru olma koşulu: boş metin. | _The Subproperty rule, which this rebuild added: a parent is also an ancestor (isParentOf is a subproperty of isAncestorOf)._ |
| Transitive is on | Doğru olma koşulu: boş metin. | _The Transitive rule, which this rebuild added: an ancestor of an ancestor is an ancestor (isAncestorOf is transitive)._ |
| Subclass is on | Doğru olma koşulu: boş metin. | _The Subclass rule, which this rebuild added: a member of a class is a member of the class it is a kind of (a Student is a Person)._ |
| Count of People | “reasoning” kaydıyla ilişkili, “person” olan “individuals” kayıtlarının sayısı. | _Individuals known to be a Person, asserted or concluded._ |
| Count of Schools | “reasoning” kaydıyla ilişkili, “school” olan “individuals” kayıtlarının sayısı. | _Individuals known to be a School, asserted or concluded._ |
| Count of Stated Parent of | “reasoning” kaydıyla ilişkili, “stated as parent of” olan “parenthoods” kayıtlarının sayısı. | _Stated isParentOf facts._ |
| Count of Stated Child of | “reasoning” kaydıyla ilişkili, “stated as child of” olan “parenthoods” kayıtlarının sayısı. | _Stated isChildOf facts._ |
| Count of Stated Marriages | “reasoning” kaydıyla ilişkili “marriages” kayıtlarının sayısı. | _Stated isSpouseOf facts._ |
| Count of Stated Friendships | “reasoning” kaydıyla ilişkili “friendships” kayıtlarının sayısı. | _Stated isFriendOf facts._ |
| Count of Stated Enrollments | “reasoning” kaydıyla ilişkili “enrollments” kayıtlarının sayısı. | _Stated attends facts._ |
| Count of Stated Individual Facts | “reasoning” kaydıyla ilişkili “individuals” kayıtları üzerinden hesaplanan toplam “stated fact count” değeri. | _Facts stated on an individual's own row: its asserted classes and its age._ |
| Count of Current Grade Levels | “reasoning” kaydıyla ilişkili, “current” olan “grade level records” kayıtlarının sayısı. | _Grade levels in effect (one per individual)._ |
| Count of Current Roles | “reasoning” kaydıyla ilişkili, “current” olan “role records” kayıtlarının sayısı. | _Roles in effect (one per individual)._ |
| Count of Other Facts | “reasoning” kaydıyla ilişkili “other facts” kayıtlarının sayısı. | _Stated facts this model has no table or column for._ |
| Count of Stated Ancestries | “reasoning” kaydıyla ilişkili, “stated” olan “ancestries” kayıtlarının sayısı. | _Ancestor facts somebody stated outright._ |
| Count of Stated Facts | Hesaplanan değer: “count of stated parent of” alanı artı “count of stated child of” alanı artı “count of stated marriages” alanı artı “count of stated friendships” alanı artı “count of stated enrollments” alanı artı “count of stated ancestries” alanı artı “count of stated individual facts” alanı artı “count of current grade levels” alanı artı “count of current roles” alanı artı “count of other facts” alanı. | _Every stated fact in effect: what her page counts as stated._ |
| Count of Child of Conclusions | “reasoning” kaydıyla ilişkili, “child of is concluded” olarak işaretli olan “parenthoods” kayıtlarının sayısı. | _isChildOf facts the Inverse rule concludes._ |
| Count of Parent of Conclusions | “reasoning” kaydıyla ilişkili, “parent of is concluded” olarak işaretli olan “parenthoods” kayıtlarının sayısı. | _isParentOf facts the Inverse rule concludes._ |
| Count of Mirrored Marriages | “reasoning” kaydıyla ilişkili, “mirror is concluded” olarak işaretli olan “marriages” kayıtlarının sayısı. | _isSpouseOf facts the Symmetric rule concludes._ |
| Count of Mirrored Friendships | “reasoning” kaydıyla ilişkili, “mirror is concluded” olarak işaretli olan “friendships” kayıtlarının sayısı. | _isFriendOf facts the Symmetric rule concludes._ |
| Count of Mirrored Other Facts | “reasoning” kaydıyla ilişkili, “mirror is concluded” olarak işaretli olan “other facts” kayıtlarının sayısı. | _Facts about her other properties that the Symmetric rule concludes._ |
| Count of Grandparent Conclusions | “reasoning” kaydıyla ilişkili, “concluded” olan “grandparenthoods” kayıtlarının sayısı. | _isGrandparentOf facts the Property chain rule concludes, each pair once._ |
| Count of Person Conclusions | “reasoning” kaydıyla ilişkili, “person concluded” olan “individuals” kayıtlarının sayısı. | _Individuals concluded (not asserted) to be a Person: by the Subclass rule, from being a Student._ |
| Count of Student Conclusions | “reasoning” kaydıyla ilişkili, “student concluded” olan “individuals” kayıtlarının sayısı. | _Individuals concluded (not asserted) to be a Student: by the Domain and range rule._ |
| Count of School Conclusions | “reasoning” kaydıyla ilişkili, “school concluded” olan “individuals” kayıtlarının sayısı. | _Individuals concluded (not asserted) to be a School._ |
| Count of Ancestors From Parenthoods | “reasoning” kaydıyla ilişkili, “concluded from parenthood” olan “ancestries” kayıtlarının sayısı. | _Ancestors the Subproperty rule concludes: a parent, whom nobody stated to be an ancestor._ |
| Count of Ancestors Through Others | “reasoning” kaydıyla ilişkili, “concluded through others” olan “ancestries” kayıtlarının sayısı. | _Ancestors the Transitive rule concludes: an ancestor of an ancestor._ |
| Count of Conclusions | Hesaplanan değer: “count of child of conclusions” alanı artı “count of parent of conclusions” alanı artı “count of mirrored marriages” alanı artı “count of mirrored friendships” alanı artı “count of grandparent conclusions” alanı artı “count of ancestors from parenthoods” alanı artı “count of ancestors through others” alanı artı “count of person conclusions” alanı artı “count of student conclusions” alanı artı “count of school conclusions” alanı artı “count of mirrored other facts” alanı. | _Every fact the rules conclude that nobody stated._ |
| Count of Contradictions | “reasoning” kaydıyla ilişkili, “contradiction” olan “parenthoods” kayıtlarının sayısı. | _Parenthoods the Disjoint rule objects to._ |
| Count of Person Schools | “reasoning” kaydıyla ilişkili, “person and school” olan “individuals” kayıtlarının sayısı. | _Individuals that are both a person and a school._ |
| Count of Axiom Violations | Hesaplanan değer: “count of self parenthoods” alanı artı “count of reversed parenthoods” alanı artı “count of self marriages” alanı artı “count of self friendships” alanı artı “count of person schools” alanı. | _What the ontology's own axioms forbid and the rows state anyway: self links, parenthoods both ways, a person that is a school. Her explainer refuses a self link without a word; here it is counted._ |
| Count of Self Friendships | “reasoning” kaydıyla ilişkili, “self link” olan “friendships” kayıtlarının sayısı. | _Friendships of someone with themselves._ |
| Count of Self Marriages | “reasoning” kaydıyla ilişkili, “self link” olan “marriages” kayıtlarının sayısı. | _Marriages of someone with themselves._ |
| Count of Reversed Parenthoods | “reasoning” kaydıyla ilişkili, “reversed” olan “parenthoods” kayıtlarının sayısı. | _Parenthoods that run both ways between two people._ |
| Count of Self Parenthoods | “reasoning” kaydıyla ilişkili, “self link” olan “parenthoods” kayıtlarının sayısı. | _Parenthoods of someone with themselves._ |
| Count of Big Schools | “reasoning” kaydıyla ilişkili, “big school” olan “individuals” kayıtlarının sayısı. | _How many big schools the town has._ |
| Is Consistent | Doğru olma koşulu: “count of contradictions” alanı 0 değerine eşit ve “count of axiom violations” alanı 0 değerine eşit. | _No contradiction of her disjoint rule, and nothing the ontology's axioms forbid._ |
| Count of Pending Ancestries | “reasoning” kaydıyla ilişkili, “pending” olan “ancestries” kayıtlarının sayısı. | _Ancestors the Transitive rule concludes and three rounds did not reach (a line of more than 8 links)._ |
| Count of Defined Grandparent | “reasoning” kaydıyla ilişkili “property definitions” kayıtları üzerinden hesaplanan toplam “grandparent defined unit” değeri. | _1 when isGrandparentOf is in the town's ontology._ |
| Grandparent is Defined | Doğru olma koşulu: “count of defined grandparent” alanı 0 değerinden büyük. | _isGrandparentOf is in the town's ontology: switched off, the Property chain concludes no grandparent._ |
| Count of Defined Ancestor | “reasoning” kaydıyla ilişkili “property definitions” kayıtları üzerinden hesaplanan toplam “ancestor defined unit” değeri. | _1 when isAncestorOf is in the town's ontology._ |
| Ancestor is Defined | Doğru olma koşulu: “count of defined ancestor” alanı 0 değerinden büyük. | _isAncestorOf is in the town's ontology: switched off, the Subproperty rule concludes no ancestor (and so Transitive none either)._ |
| Is Complete | Doğru olma koşulu: “count of pending ancestries” alanı 0 değerine eşit. | _True when nothing is left to conclude: no two ancestries that hold meet without the ancestry they make up holding too._ |
| Summary | Hesaplanan değer: “count of stated facts” alanı, ardından “ stated facts, ”, ardından “count of conclusions” alanı, ardından “ conclusions, ”, ardından “count of contradictions” alanı, ardından “ contradictions”. | _The whole world in one line._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Label | Big School Min Size | Big School is on | Big School Student is on | Empty Building is on | Street Friends Play is on | Street Juggler is on | Street Sibling Fights is on | Street Favorite Color is on | Street Address is on | Street Student Cap is on | Street Go to School is on | Street Big School is on | Street School Bus is on | Street Empty School is on | Street Speed | Street Note is Closed | Inverse is on | Symmetric is on | Chain is on | Domain Range is on | Disjoint is on | Subproperty is on | Transitive is on | Subclass is on | Count of People ƒ | Count of Schools ƒ | Count of Stated Parent of ƒ | Count of Stated Child of ƒ | Count of Stated Marriages ƒ | Count of Stated Friendships ƒ | Count of Stated Enrollments ƒ | Count of Stated Individual Facts ƒ | Count of Current Grade Levels ƒ | Count of Current Roles ƒ | Count of Other Facts ƒ | Count of Stated Ancestries ƒ | Count of Stated Facts ƒ | Count of Child of Conclusions ƒ | Count of Parent of Conclusions ƒ | Count of Mirrored Marriages ƒ | Count of Mirrored Friendships ƒ | Count of Mirrored Other Facts ƒ | Count of Grandparent Conclusions ƒ | Count of Person Conclusions ƒ | Count of Student Conclusions ƒ | Count of School Conclusions ƒ | Count of Ancestors From Parenthoods ƒ | Count of Ancestors Through Others ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Person Schools ƒ | Count of Axiom Violations ƒ | Count of Self Friendships ƒ | Count of Self Marriages ƒ | Count of Reversed Parenthoods ƒ | Count of Self Parenthoods ƒ | Count of Big Schools ƒ | Is Consistent ƒ | Count of Pending Ancestries ƒ | Count of Defined Grandparent ƒ | Grandparent is Defined ƒ | Count of Defined Ancestor ƒ | Ancestor is Defined ƒ | Is Complete ƒ | Summary ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| South Park | South Park | 2 | true | true | true | true | true | true | true | true | true | true | true | true | true | 2 | true | true | true | false | true | false | false | false | false | 1 | 1 | 2 | 0 | 1 | 1 | 2 | 1 | 1 | 1 | 1 | 0 | 10 | 2 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | 1 | 0 | 0 | 7 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | true | 0 | 0 | false | 0 | false | true | 10 stated facts, 7 conclusions, 0 contradictions |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Portrait** | The picture of each individual, linked from its Fandom page (never downloaded). | — |
| Name | “display name” alanı ile aynı değeri taşır. | _Order 1. The portrait's name._ |
| Display Name | Tanımlı bir öznitelik. | _The name on the portrait's Fandom page._ |
| Page | Tanımlı bir öznitelik. | _The Fandom page credited for the portrait._ |
| Image | Tanımlı bir öznitelik. | _The original Fandom image._ |
| Sort Order | Tanımlı bir öznitelik. | _Position in the credits._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Display Name | Page | Image | Sort Order |
|---|---|---|---|---|
| Marvin Marsh | Marvin Marsh | https://southpark.fandom.com/wiki/Marvin_Marsh | https://static.wikia.nocookie.net/southpark/images/d/db/Marsh-family-grandpa-marsh-w-purple-blanket.png/revision/latest | 1 |
| Randy Marsh | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | 2 |
| Sharon Marsh | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | 3 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Individual** | Every individual of the world (owl:Thing). What is said about one individual alone is a column of its row: its age, and whether it is asserted to be a Person or a School. Whether it IS a Person or a School is a formula, because the Domain and range rule can conclude it. Everything it is linked to (parents, children, grandchildren, descendants, spouses, friends, schools, students) rolls up here. | — |
| Name | “label” alanı ile aynı değeri taşır. | _The individual's name._ |
| Label | Tanımlı bir öznitelik. | _The name the page shows._ |
| Sort Order | Tanımlı bir öznitelik. | _Position in the cast._ |
| Reasoning | Tanımlı bir öznitelik. | _The world this row belongs to._ |
| Portrait | Tanımlı bir öznitelik. | _The individual's picture._ |
| Portrait Image | “portrait” alanı üzerinden bağlı kayıttan alınır. | _The picture's address._ |
| Portrait Name | “portrait” alanı üzerinden bağlı kaydın “display name” alanı. | _Whose picture it is._ |
| Portrait Page | “portrait” alanı üzerinden bağlı kayıttan alınır. | _The page the picture is linked from._ |
| Symmetric is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _The Symmetric rule's switch._ |
| Domain Range is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _The Domain and range rule's switch._ |
| Subclass is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _The Subclass rule's switch._ |
| Is Asserted Person | Doğru olma koşulu: boş metin. | _Stated: this individual is a Person (her isA Person)._ |
| Is Asserted School | Doğru olma koşulu: boş metin. | _Stated: this individual is a School (her isA School)._ |
| Is Asserted Student | Doğru olma koşulu: boş metin. | _Stated: this individual is a Student (her isA Student, a class this rebuild added: a kind of Person)._ |
| Age | Tanımlı bir öznitelik. | _Stated age (her hasAge)._ |
| Has Age | Doğru olma koşulu: “age” alanı boş değil. | _An age is stated._ |
| Stated Fact Count | Hesaplanan değer: (“asserted person” bayrağı etkin, “asserted student” bayrağı etkin, “asserted school” bayrağı etkin ve “age” bayrağı etkin) koşullarından sağlananların sayısı. | _Facts stated on this row itself._ |
| Count of Grade Level Records | “individual” kaydıyla ilişkili “grade level records” kayıtlarının sayısı. | _How many hasGradeLevel records this individual has, switched on or off._ |
| Latest Grade Level Seq | “individual” kaydıyla ilişkili “grade level records” kayıtları üzerinden hesaplanan en büyük “stated seq” değeri. | _When the latest hasGradeLevel record was stated._ |
| Latest Grade Level Record | Öncelik sırasına göre belirlenir: “count of grade level records” alanı 0 değerinden büyük ise “individual ID”, ardından “|hasGradeLevel|”, ardından “latest grade level seq” alanı; diğer tüm durumlarda boş metin. | _Key of the latest hasGradeLevel record._ |
| Has Grade Level | “latest grade level record” alanı üzerinden bağlı kayıt “on” ise doğru. | _A hasGradeLevel value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Grade Level Record | Öncelik sırasına göre belirlenir: “grade level” bayrağı etkin ise “latest grade level record” alanı; diğer tüm durumlarda boş metin. | _Key of the hasGradeLevel record in effect, when there is one._ |
| Grade Level | “current grade level record” alanı üzerinden bağlı kayıttan alınır. | _The hasGradeLevel value in effect._ |
| Count of Role Records | “individual” kaydıyla ilişkili “role records” kayıtlarının sayısı. | _How many hasRole records this individual has, switched on or off._ |
| Latest Role Seq | “individual” kaydıyla ilişkili “role records” kayıtları üzerinden hesaplanan en büyük “stated seq” değeri. | _When the latest hasRole record was stated._ |
| Latest Role Record | Öncelik sırasına göre belirlenir: “count of role records” alanı 0 değerinden büyük ise “individual ID”, ardından “|hasRole|”, ardından “latest role seq” alanı; diğer tüm durumlarda boş metin. | _Key of the latest hasRole record._ |
| Has Role | “latest role record” alanı üzerinden bağlı kayıt “on” ise doğru. | _A hasRole value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Role Record | Öncelik sırasına göre belirlenir: “role” bayrağı etkin ise “latest role record” alanı; diğer tüm durumlarda boş metin. | _Key of the hasRole record in effect, when there is one._ |
| Role | “current role record” alanı üzerinden bağlı kayıttan alınır. | _The hasRole value in effect._ |
| School Count | “individual” kaydıyla ilişkili “enrollments” kayıtlarının sayısı. | _Places this individual attends._ |
| Student Count | “individual” kaydıyla ilişkili “enrollments” kayıtlarının sayısı. | _Individuals who attend this one._ |
| Has Student Evidence | Doğru olma koşulu: “school count” alanı 0 değerinden büyük, “grade level” bayrağı etkin veya “role” bayrağı etkin. | _Something is stated that only a Student has: it attends a place, or has a grade level or a role (the domain of attends, hasGradeLevel and hasRole)._ |
| Is Student by Domain | Doğru olma koşulu: “domain range is on” bayrağı etkin ve “student evidence” bayrağı etkin. | _The Domain and range rule makes this individual a Student._ |
| Is Student | Doğru olma koşulu: “asserted student” bayrağı etkin veya “student by domain” bayrağı etkin. | _Known to be a Student: asserted, or concluded by the Domain and range rule. Not known otherwise (never false)._ |
| Is Student Concluded | Doğru olma koşulu: “student by domain” bayrağı etkin ve “asserted student” bayrağı etkin değil. | _Concluded to be a Student, with nobody having stated it._ |
| Is Person by Subclass | Doğru olma koşulu: “subclass is on” bayrağı etkin ve “student” bayrağı etkin. | _The Subclass rule makes this individual a Person: it is a Student, and a Student is a kind of Person._ |
| Is Person | Doğru olma koşulu: “asserted person” bayrağı etkin veya “person by subclass” bayrağı etkin. | _Known to be a Person: asserted, or concluded from being a Student by the Subclass rule. Not known otherwise (never false)._ |
| Is Person Concluded | Doğru olma koşulu: “person by subclass” bayrağı etkin ve “asserted person” bayrağı etkin değil. | _Concluded to be a Person (by the Subclass rule, from being a Student), with nobody having stated it._ |
| Is School by Range | Doğru olma koşulu: “domain range is on” bayrağı etkin ve “student count” alanı 0 değerinden büyük. | _The Domain and range rule makes this individual a School: somebody attends it._ |
| Is School | Doğru olma koşulu: “asserted school” bayrağı etkin veya “school by range” bayrağı etkin. | _Known to be a School: asserted or concluded. Not known otherwise._ |
| Is School Concluded | Doğru olma koşulu: “school by range” bayrağı etkin ve “asserted school” bayrağı etkin değil. | _Concluded to be a School, with nobody having stated it._ |
| Classes | Öncelik sırasına göre belirlenir: “person” bayrağı etkin ise “student” bayrağı etkin ise “school” bayrağı etkin ise “Person, Student, School”, diğer tüm durumlarda “Person, Student”, diğer tüm durumlarda “school” bayrağı etkin ise “Person, School”, diğer tüm durumlarda “Person”; “student” bayrağı etkin ise “school” bayrağı etkin ise “Student, School”, diğer tüm durumlarda “Student”; “school” bayrağı etkin ise “School”; diğer tüm durumlarda boş metin. | _What this individual is known to be._ |
| Child Count | “individual” kaydıyla ilişkili, “parent of holds” olarak işaretli olan “parenthoods” kayıtlarının sayısı. | _The is parent of links this individual's card lists: parenthoods in which it is the parent, stated that way, or concluded by the Inverse rule from an is child of._ |
| Parent Count | “individual” kaydıyla ilişkili, “child of holds” olarak işaretli olan “parenthoods” kayıtlarının sayısı. | _The is child of links this individual's card lists: parenthoods in which it is the child, stated that way, or concluded by the Inverse rule from an is parent of. A parenthood stated only as is parent of is not counted here until the Inverse rule is on._ |
| Grandchild Count | “individual” kaydıyla ilişkili, “concluded” olan “grandparenthoods” kayıtlarının sayısı. | _Grandchildren the Property chain rule concludes._ |
| Grandparent Count | “individual” kaydıyla ilişkili, “concluded” olan “grandparenthoods” kayıtlarının sayısı. | _Grandparents the Property chain rule concludes._ |
| Descendant Count | “individual” kaydıyla ilişkili, “holds” koşulunu sağlayan “ancestries” kayıtlarının sayısı. | _Everybody this individual is an ancestor of, stated or concluded by the Subproperty and Transitive rules: with both off and nothing stated, nobody._ |
| Ancestor Count | “individual” kaydıyla ilişkili, “holds” koşulunu sağlayan “ancestries” kayıtlarının sayısı. | _Everybody who is an ancestor of this individual, stated or concluded by the Subproperty and Transitive rules._ |
| Stated Spouse Count | “individual” kaydıyla ilişkili “marriages” kayıtlarının sayısı. | _Marriages this individual stated._ |
| Mirrored Spouse Count | “individual” kaydıyla ilişkili, “mirror is concluded” olarak işaretli olan “marriages” kayıtlarının sayısı. | _Marriages stated by the other partner that the Symmetric rule mirrors to this one._ |
| Spouse Count | Hesaplanan değer: “stated spouse count” alanı artı “mirrored spouse count” alanı. | _The is spouse of links this individual's card lists: the marriages it stated, and those stated by the other partner that the Symmetric rule concludes for it._ |
| Stated Friend Count | “individual” kaydıyla ilişkili “friendships” kayıtlarının sayısı. | _Friendships this individual stated._ |
| Mirrored Friend Count | “individual” kaydıyla ilişkili, “mirror is concluded” olarak işaretli olan “friendships” kayıtlarının sayısı. | _Friendships stated by the other friend that the Symmetric rule mirrors to this one._ |
| Friend Count | Hesaplanan değer: “stated friend count” alanı artı “mirrored friend count” alanı. | _The is friend of links this individual's card lists: the friendships it stated, and those stated by the other friend that the Symmetric rule concludes for it._ |
| Big School Min Size | “reasoning” alanı üzerinden bağlı kayıttan alınır. | _The town's setting BigSchoolMinSize, from the one Reasoning row._ |
| Is Big School | Doğru olma koşulu: “school” bayrağı etkin ve “student count” alanı en az “big school min size” alanı değerinde. | _A big school: a school with at least as many students as the town's setting (each who attends it is a Student, by the domain of attends). Open world: TRUE, or not known._ |
| Is Empty Building | Doğru olma koşulu: “school” bayrağı etkin ve “student count” alanı 0 değerine eşit. | _An empty building: a school nobody attends. Defined by the town from what is stated, so it follows the students, and never stated._ |
| Big School Enrollment Count | “individual” kaydıyla ilişkili, “school is big” olarak işaretli olan “enrollments” kayıtlarının sayısı. | _How many big schools this individual attends._ |
| Attends Big School | Doğru olma koşulu: “big school enrollment count” alanı 0 değerinden büyük. | _Attends at least one big school._ |
| Is Person and School | Doğru olma koşulu: (“person” bayrağı etkin veya “student” bayrağı etkin) ve “school” bayrağı etkin. | _A contradiction: nothing is both a person and a school (the classes are disjoint, and a Student is a kind of Person, so a student that is a school counts too)._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Label | Sort Order | Portrait Image ƒ | Portrait Name ƒ | Portrait Page ƒ | Symmetric is on ƒ | Domain Range is on ƒ | Subclass is on ƒ | Is Asserted Person | Is Asserted School | Is Asserted Student | Age | Has Age ƒ | Stated Fact Count ƒ | Count of Grade Level Records ƒ | Latest Grade Level Seq ƒ | Latest Grade Level Record ƒ | Has Grade Level ƒ | Current Grade Level Record ƒ | Grade Level ƒ | Count of Role Records ƒ | Latest Role Seq ƒ | Latest Role Record ƒ | Has Role ƒ | Current Role Record ƒ | Role ƒ | School Count ƒ | Student Count ƒ | Has Student Evidence ƒ | Is Student by Domain ƒ | Is Student ƒ | Is Student Concluded ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Person Concluded ƒ | Is School by Range ƒ | Is School ƒ | Is School Concluded ƒ | Classes ƒ | Child Count ƒ | Parent Count ƒ | Grandchild Count ƒ | Grandparent Count ƒ | Descendant Count ƒ | Ancestor Count ƒ | Stated Spouse Count ƒ | Mirrored Spouse Count ƒ | Spouse Count ƒ | Stated Friend Count ƒ | Mirrored Friend Count ƒ | Friend Count ƒ | Big School Min Size ƒ | Is Big School ƒ | Is Empty Building ƒ | Big School Enrollment Count ƒ | Attends Big School ƒ | Is Person and School ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy | Randy | 2 | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 2 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |
| Stan | Stan | 3 | https://static.wikia.nocookie.net/southpark/images/c/c6/Stan-marsh-0.png/revision/latest | Stan Marsh | https://southpark.fandom.com/wiki/Stan_Marsh | true | true | false | true | false | false | — | false | 1 | 1 | 8 | Stan\|hasGradeLevel\|8 | true | Stan\|hasGradeLevel\|8 | 4 | 1 | 9 | Stan\|hasRole\|9 | true | Stan\|hasRole\|9 | Student | 1 | 0 | true | true | true | true | false | true | — | false | — | — | Person, Student | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 2 | — | — | 1 | true | — |
| Sharon | Sharon | 4 | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Parenthood** | One row per parenthood: a parent and a child. Her ontology states it from either end (isParentOf, isChildOf), so the row says which end stated it, and her Inverse rule is the row read from the other end: nothing more is stored. A person has many children and a child more than one parent, so the link is an entity of its own. | — |
| Name | Hesaplanan değer: “parent label” alanı, ardından “ is parent of ”, ardından “child label” alanı. | _The parenthood in words, from the parent's end._ |
| Reasoning | Tanımlı bir öznitelik. | _The world this row belongs to._ |
| Parent | Tanımlı bir öznitelik. | _The parent._ |
| Child | Tanımlı bir öznitelik. | _The child._ |
| Is Stated As Parent of | Doğru olma koşulu: boş metin. | _Stated from the parent's end (her isParentOf)._ |
| Is Stated As Child of | Doğru olma koşulu: boş metin. | _Stated from the child's end (her isChildOf)._ |
| Parent Label | “parent” alanı üzerinden bağlı kayıttan alınır. | _The parent's name._ |
| Child Label | “child” alanı üzerinden bağlı kayıttan alınır. | _The child's name._ |
| Inverse is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _The Inverse rule's switch._ |
| Symmetric is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _The Symmetric rule's switch._ |
| Disjoint is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _The Disjoint rule's switch._ |
| Parent of Holds | Doğru olma koşulu: “stated as parent of” bayrağı etkin veya (“inverse is on” bayrağı etkin ve “stated as child of” bayrağı etkin). | _Her isParentOf fact holds: stated, or the Inverse rule reads it from the child's statement._ |
| Child of Holds | Doğru olma koşulu: “stated as child of” bayrağı etkin veya (“inverse is on” bayrağı etkin ve “stated as parent of” bayrağı etkin). | _Her isChildOf fact holds: stated, or the Inverse rule reads it from the parent's statement._ |
| Parent of is Concluded | Doğru olma koşulu: “parent of holds” bayrağı etkin ve “stated as parent of” bayrağı etkin değil. | _isParentOf is a conclusion here: it holds and nobody stated it._ |
| Child of is Concluded | Doğru olma koşulu: “child of holds” bayrağı etkin ve “stated as child of” bayrağı etkin değil. | _isChildOf is a conclusion here: it holds and nobody stated it._ |
| Parent Child Key | Hesaplanan değer: “parent” alanı, ardından “|”, ardından “child” alanı. | _The pair, parent first._ |
| Child Parent Key | Hesaplanan değer: “child” alanı, ardından “|”, ardından “parent” alanı. | _The pair, child first._ |
| Spouse As Stated Count | “parenthood” kaydıyla ilişkili “marriages” kayıtlarının sayısı. | _Marriages stated from this parent to this child._ |
| Spouse As Mirrored Count | “parenthood” kaydıyla ilişkili “marriages” kayıtlarının sayısı. | _Marriages stated from this child to this parent, which the Symmetric rule mirrors._ |
| Parent is Spouse of Child | Doğru olma koşulu: “spouse as stated count” alanı 0 değerinden büyük veya (“symmetric is on” bayrağı etkin ve “spouse as mirrored count” alanı 0 değerinden büyük). | _The parent is also the child's spouse: stated, or mirrored by the Symmetric rule._ |
| Is Contradiction | Doğru olma koşulu: “disjoint is on” bayrağı etkin, “parent of holds” bayrağı etkin ve “parent is spouse of child” bayrağı etkin. | _The Disjoint rule objects: the parent is also the spouse of the same person._ |
| Is Self Link | Doğru olma koşulu: “parent of holds” bayrağı etkin ve “parent” alanı “child” alanı değerine eşit. | _A contradiction: nobody is their own parent (isParentOf is irreflexive)._ |
| Reverse Row Count | “parenthood” kaydıyla ilişkili, “parent of holds” olarak işaretli olan “parenthoods” kayıtlarının sayısı. | _How many parenthoods run the other way between the same two people and hold as parent of._ |
| Is Reversed | Doğru olma koşulu: “parent of holds” bayrağı etkin, “reverse row count” alanı 0 değerinden büyük ve “parent” alanı “child” alanı değerine eşit değil. | _A contradiction: two people cannot each be the other's parent (isParentOf is asymmetric)._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Is Stated As Parent of | Is Stated As Child of | Parent Label ƒ | Child Label ƒ | Inverse is on ƒ | Symmetric is on ƒ | Disjoint is on ƒ | Parent of Holds ƒ | Child of Holds ƒ | Parent of is Concluded ƒ | Child of is Concluded ƒ | Parent Child Key ƒ | Child Parent Key ƒ | Spouse As Stated Count ƒ | Spouse As Mirrored Count ƒ | Parent is Spouse of Child ƒ | Is Contradiction ƒ | Is Self Link ƒ | Reverse Row Count ƒ | Is Reversed ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is parent of Stan | true | false | Randy | Stan | true | true | false | true | true | — | true | Randy\|Stan | Stan\|Randy | 0 | 0 | false | — | — | 0 | — |
| Randy is parent of Shelly | true | false | Randy | Shelly | true | true | false | true | true | — | true | Randy\|Shelly | Shelly\|Randy | 0 | 0 | false | — | — | 0 | — |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Marriage** | One row per stated isSpouseOf fact. A marriage has no direction: her Symmetric rule is the same row read from its second partner's end, a conclusion unless that partner stated it too. | — |
| Name | Hesaplanan değer: “partner a label” alanı, ardından “ is spouse of ”, ardından “partner b label” alanı. | _The stated fact in words._ |
| Reasoning | Tanımlı bir öznitelik. | _The world this row belongs to._ |
| Partner a | Tanımlı bir öznitelik. | _Who stated it (the subject of isSpouseOf)._ |
| Partner B | Tanımlı bir öznitelik. | _The other one (the object of isSpouseOf)._ |
| Partner a Label | “partner a” alanı üzerinden bağlı kayıttan alınır. | _The first one's name._ |
| Partner B Label | “partner b” alanı üzerinden bağlı kayıttan alınır. | _The other one's name._ |
| Symmetric is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _The Symmetric rule's switch._ |
| Pair Key | Hesaplanan değer: “partner a” alanı, ardından “|”, ardından “partner b” alanı. | _The pair as stated._ |
| Reverse Key | Hesaplanan değer: “partner b” alanı, ardından “|”, ardından “partner a” alanı. | _The same pair from the other end._ |
| Reverse Stated Count | “marriage” kaydıyla ilişkili “marriages” kayıtlarının sayısı. | _Rows stating the same link from the other end._ |
| Reverse is Stated | Doğru olma koşulu: “reverse stated count” alanı 0 değerinden büyük. | _The other one stated it too._ |
| Mirror is Concluded | Doğru olma koşulu: “symmetric is on” bayrağı etkin ve “reverse is stated” bayrağı etkin değil. | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | Doğru olma koşulu: “partner a” alanı “partner b” alanı değerine eşit. | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Partner a Label ƒ | Partner B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Randy is spouse of Sharon | Randy | Sharon | true | Randy\|Sharon | Sharon\|Randy | 0 | false | true | — |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Friendship** | One row per stated isFriendOf fact, read both ways by the Symmetric rule, like a marriage. | — |
| Name | Hesaplanan değer: “friend a label” alanı, ardından “ is friend of ”, ardından “friend b label” alanı. | _The stated fact in words._ |
| Reasoning | Tanımlı bir öznitelik. | _The world this row belongs to._ |
| Friend a | Tanımlı bir öznitelik. | _Who stated it (the subject of isFriendOf)._ |
| Friend B | Tanımlı bir öznitelik. | _The other one (the object of isFriendOf)._ |
| Friend a Label | “friend a” alanı üzerinden bağlı kayıttan alınır. | _The first one's name._ |
| Friend B Label | “friend b” alanı üzerinden bağlı kayıttan alınır. | _The other one's name._ |
| Symmetric is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _The Symmetric rule's switch._ |
| Pair Key | Hesaplanan değer: “friend a” alanı, ardından “|”, ardından “friend b” alanı. | _The pair as stated._ |
| Reverse Key | Hesaplanan değer: “friend b” alanı, ardından “|”, ardından “friend a” alanı. | _The same pair from the other end._ |
| Reverse Stated Count | “friendship” kaydıyla ilişkili “friendships” kayıtlarının sayısı. | _Rows stating the same link from the other end._ |
| Reverse is Stated | Doğru olma koşulu: “reverse stated count” alanı 0 değerinden büyük. | _The other one stated it too._ |
| Mirror is Concluded | Doğru olma koşulu: “symmetric is on” bayrağı etkin ve “reverse is stated” bayrağı etkin değil. | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | Doğru olma koşulu: “friend a” alanı “friend b” alanı değerine eşit. | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Friend a Label ƒ | Friend B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Stan is friend of Kyle | Stan | Kyle | true | Stan\|Kyle | Kyle\|Stan | 0 | false | true | — |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Enrollment** | One row per stated attends fact: who attends which place. Her Domain and range rule reads both ends: the one who attends is a Person, the place attended is a School. | — |
| Name | Hesaplanan değer: “student label” alanı, ardından “ attends ”, ardından “school label” alanı. | _The stated fact in words._ |
| Reasoning | Tanımlı bir öznitelik. | _The world this row belongs to._ |
| Student | Tanımlı bir öznitelik. | _Who attends._ |
| School | Tanımlı bir öznitelik. | _The place attended._ |
| Student Label | “student” alanı üzerinden bağlı kayıttan alınır. | _The student's name._ |
| School Label | “school” alanı üzerinden bağlı kayıttan alınır. | _The place's name._ |
| School is Big | “school” alanı üzerinden bağlı kayıt “big school” ise doğru. | _Whether the school attended is a big school._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Student Label ƒ | School Label ƒ | School is Big ƒ |
|---|---|---|---|
| Stan attends South Park Elementary | Stan | South Park Elementary | true |
| Kyle attends South Park Elementary | Kyle | South Park Elementary | true |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Grandparenthood** | Her Property chain rule (a parent of a parent is a grandparent), as rows: every ordered pair of parenthoods is a candidate, and it holds when both parenthoods hold and the first one's child is the second one's parent. A formula cannot add a row, so the candidates are rows; which of them hold is computed. Two paths between the same two people are one conclusion. | — |
| Name | Öncelik sırasına göre belirlenir: “links” bayrağı etkin ise “grandparent label” alanı, ardından “ is grandparent of ”, ardından “grandchild label” alanı; diğer tüm durumlarda “(”, ardından “upper link” alanı, ardından “ does not lead to ”, ardından “lower link” alanı, ardından “)”. | _The grandparenthood in words, or why this pair is none._ |
| Reasoning | Tanımlı bir öznitelik. | _The world this row belongs to._ |
| Upper Link | Tanımlı bir öznitelik. | _The parenthood nearer the grandparent._ |
| Lower Link | Tanımlı bir öznitelik. | _The parenthood nearer the grandchild._ |
| Path Number | Tanımlı bir öznitelik. | _A number of its own for each candidate, to tell two paths between the same two people apart._ |
| Grandparent | “upper link” alanı üzerinden bağlı kayıttan alınır. | _The upper parenthood's parent._ |
| Upper Child | “upper link” alanı üzerinden bağlı kayıttan alınır. | _The upper parenthood's child._ |
| Lower Parent | “lower link” alanı üzerinden bağlı kayıttan alınır. | _The lower parenthood's parent._ |
| Grandchild | “lower link” alanı üzerinden bağlı kayıttan alınır. | _The lower parenthood's child._ |
| Grandparent Label | “upper link” alanı üzerinden bağlı kayıttan alınır. | _The grandparent's name._ |
| Grandchild Label | “lower link” alanı üzerinden bağlı kayıttan alınır. | _The grandchild's name._ |
| Upper Holds | “upper link” alanı üzerinden bağlı kayıt “parent of holds” olarak işaretli ise doğru. | _The upper isParentOf fact holds._ |
| Lower Holds | “lower link” alanı üzerinden bağlı kayıt “parent of holds” olarak işaretli ise doğru. | _The lower isParentOf fact holds._ |
| Links | Doğru olma koşulu: “upper child” alanı “lower parent” alanı değerine eşit ve “grandparent” alanı “grandchild” alanı değerine eşit değil. | _The two parenthoods meet in one person, and lead from one person to another._ |
| Chain is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _The Property chain rule's switch._ |
| Grandparent is Defined | “reasoning” alanı üzerinden bağlı kayıt “defined” ise doğru. | _Whether isGrandparentOf is in the town's ontology._ |
| Holds | Doğru olma koşulu: “links” bayrağı etkin, “chain is on” bayrağı etkin, “grandparent is defined” bayrağı etkin, “upper holds” bayrağı etkin ve “lower holds” bayrağı etkin. | _This path makes a grandparent: the rule is on, grandparent is in the ontology, both parenthoods hold and they meet._ |
| Holds Unit | Öncelik sırasına göre belirlenir: “holds” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _1 when the path holds._ |
| Pair Key | Öncelik sırasına göre belirlenir: “links” bayrağı etkin ise “grandparent” alanı, ardından “|isGrandparentOf|”, ardından “grandchild” alanı; diğer tüm durumlarda boş metin. | _Her isGrandparentOf fact this path would conclude._ |
| First Holding Path | “grandparenthood” kaydıyla ilişkili, “holds unit” koşulunu sağlayan “grandparenthoods” kayıtları üzerinden hesaplanan en küçük “path number” değeri. | _The lowest-numbered path that holds between the same two people._ |
| Is Concluded | Doğru olma koşulu: “holds” bayrağı etkin ve “path number” alanı “first holding path” alanı değerine eşit. | _The grandparenthood as one conclusion: this path holds and is the first that does._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Path Number | Grandparent ƒ | Upper Child ƒ | Lower Parent ƒ | Grandchild ƒ | Grandparent Label ƒ | Grandchild Label ƒ | Upper Holds ƒ | Lower Holds ƒ | Links ƒ | Chain is on ƒ | Grandparent is Defined ƒ | Holds ƒ | Holds Unit ƒ | Pair Key ƒ | First Holding Path ƒ | Is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| (Randy\|isParentOf\|Stan does not lead to Randy\|isParentOf\|Shelly) | 2 | Randy | Stan | Randy | Shelly | Randy | Shelly | true | true | false | false | false | — | 0 | — | 0 | — |
| (Randy\|isParentOf\|Shelly does not lead to Randy\|isParentOf\|Stan) | 3 | Randy | Shelly | Randy | Stan | Randy | Stan | true | true | false | false | false | — | 0 | — | 0 | — |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Ancestry** | Her fact isAncestorOf, which this rebuild added: one candidate row for every ordered pair of individuals (a formula cannot add a row). The pair holds when somebody stated it (IsStated), when the Subproperty rule is on and the first is known to be the second's parent, or when the Transitive rule joins two ancestries that meet (AncestryPaths). The Transitive rule is applied in three rounds, each doubling the reach, and Reasoning.IsComplete says whether a fourth would add anything. A closure field would say the same in one line, but its edges would have to be the parenthoods that hold, which is computed, and a workbook cannot close over a computed column. | — |
| Name | Hesaplanan değer: “ancestor label” alanı, ardından “ is ancestor of ”, ardından “descendant label” alanı. | _The ancestry in words._ |
| Reasoning | Tanımlı bir öznitelik. | _The world this row belongs to._ |
| Ancestor | Tanımlı bir öznitelik. | _The one who would be the ancestor._ |
| Descendant | Tanımlı bir öznitelik. | _The one who would be the descendant._ |
| Pair Number | Tanımlı bir öznitelik. | _A number of its own for each candidate._ |
| Is Stated | Doğru olma koşulu: boş metin. | _Her fact isAncestorOf, stated outright. Nobody has to state one: the Subproperty and Transitive rules conclude them._ |
| Ancestor Label | “ancestor” alanı üzerinden bağlı kayıttan alınır. | _The ancestor's name._ |
| Descendant Label | “descendant” alanı üzerinden bağlı kayıttan alınır. | _The descendant's name._ |
| Subproperty is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _The Subproperty rule's switch._ |
| Ancestor is Defined | “reasoning” alanı üzerinden bağlı kayıt “defined” ise doğru. | _Whether isAncestorOf is in the town's ontology._ |
| Pair Key | Hesaplanan değer: “ancestor” alanı, ardından “|”, ardından “descendant” alanı. | _The pair as a parenthood names it: ancestor\|descendant._ |
| Holding Parenthood Count | “ancestry” kaydıyla ilişkili, “parent of holds” olarak işaretli olan “parenthoods” kayıtlarının sayısı. | _Parenthoods between the two that hold as parent-of: stated from the parent's end, or from the child's with the Inverse rule on._ |
| Follows From Parenthood | Doğru olma koşulu: “subproperty is on” bayrağı etkin, “ancestor is defined” bayrağı etkin ve “holding parenthood count” alanı 0 değerinden büyük. | _The Subproperty rule: a parent is also an ancestor. True when the rule is on, ancestor is in the ontology and the first is known to be the second's parent._ |
| Holds Directly | Doğru olma koşulu: “stated” bayrağı etkin veya “follows from parenthood” bayrağı etkin. | _TRUE when the ancestry is stated or follows from a parenthood: what the Transitive rule starts from. TRUE or not known, never FALSE._ |
| Count of Paths in Round1 | “ancestry” kaydıyla ilişkili “ancestry paths” kayıtları üzerinden hesaplanan toplam “fires in round1 unit” değeri. | _Paths that conclude this ancestry in the first round._ |
| Holds After Round1 | Doğru olma koşulu: “holds directly” bayrağı etkin veya “count of paths in round1” alanı 0 değerinden büyük. | _TRUE when the ancestry holds by the end of the first round: every line of up to 2 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round2 | “ancestry” kaydıyla ilişkili “ancestry paths” kayıtları üzerinden hesaplanan toplam “fires in round2 unit” değeri. | _Paths that conclude this ancestry in the second round._ |
| Holds After Round2 | Doğru olma koşulu: “holds after round1” bayrağı etkin veya “count of paths in round2” alanı 0 değerinden büyük. | _TRUE when the ancestry holds by the end of the second round: every line of up to 4 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round3 | “ancestry” kaydıyla ilişkili “ancestry paths” kayıtları üzerinden hesaplanan toplam “fires in round3 unit” değeri. | _Paths that conclude this ancestry in the third round._ |
| Holds After Round3 | Doğru olma koşulu: “holds after round2” bayrağı etkin veya “count of paths in round3” alanı 0 değerinden büyük. | _TRUE when the ancestry holds by the end of the third round: every line of up to 8 links. TRUE or not known, never FALSE._ |
| Holds | Doğru olma koşulu: “holds after round3” bayrağı etkin. | _Her fact isAncestorOf: TRUE when stated, or concluded by the Subproperty or the Transitive rule. TRUE or not known, never FALSE._ |
| Is Concluded | Doğru olma koşulu: “holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when the ancestry holds and nobody stated it._ |
| Is Concluded From Parenthood | Doğru olma koşulu: “concluded” bayrağı etkin ve “follows from parenthood” bayrağı etkin. | _A conclusion of the Subproperty rule: the ancestor is the descendant's parent._ |
| Is Concluded Through Others | Doğru olma koşulu: “concluded” bayrağı etkin ve “follows from parenthood” bayrağı etkin değil. | _A conclusion of the Transitive rule: an ancestor of an ancestor._ |
| Count of Pending Paths | “ancestry” kaydıyla ilişkili “ancestry paths” kayıtları üzerinden hesaplanan toplam “pending unit” değeri. | _Paths whose two halves hold while this ancestry does not: what a further round would conclude._ |
| Is Pending | Doğru olma koşulu: “count of pending paths” alanı 0 değerinden büyük. | _True when the Transitive rule concludes this ancestry and three rounds did not reach it._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Pair Number | Is Stated | Ancestor Label ƒ | Descendant Label ƒ | Subproperty is on ƒ | Ancestor is Defined ƒ | Pair Key ƒ | Holding Parenthood Count ƒ | Follows From Parenthood ƒ | Holds Directly ƒ | Count of Paths in Round1 ƒ | Holds After Round1 ƒ | Count of Paths in Round2 ƒ | Holds After Round2 ƒ | Count of Paths in Round3 ƒ | Holds After Round3 ƒ | Holds ƒ | Is Concluded ƒ | Is Concluded From Parenthood ƒ | Is Concluded Through Others ƒ | Count of Pending Paths ƒ | Is Pending ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Stan | 2 | false | Randy | Stan | false | false | Randy\|Stan | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Sharon | 3 | false | Randy | Sharon | false | false | Randy\|Sharon | 0 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Shelly | 4 | false | Randy | Shelly | false | false | Randy\|Shelly | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Ancestry Path** | Her Transitive rule (an ancestor of an ancestor is an ancestor), as rows: two ancestries that meet in the middle are a candidate for the ancestry they make up. Each round reads what held after the round before, so the reach doubles: two links after the first, four after the second, up to 8 after the third. A path whose halves hold while its whole does not is pending, and Reasoning counts those. | — |
| Name | Hesaplanan değer: “ancestor label” alanı, ardından “ is ancestor of ”, ardından “descendant label” alanı, ardından “ through ”, ardından “middle label” alanı. | _The path in words._ |
| Reasoning | Tanımlı bir öznitelik. | _The world this row belongs to._ |
| Upper | Tanımlı bir öznitelik. | _The ancestry nearer the ancestor: from the ancestor to the one in the middle._ |
| Lower | Tanımlı bir öznitelik. | _The ancestry nearer the descendant: from the one in the middle to the descendant._ |
| Whole | Tanımlı bir öznitelik. | _The ancestry the two make up: from the upper one's ancestor to the lower one's descendant._ |
| Path Number | Tanımlı bir öznitelik. | _A number of its own for each candidate._ |
| Ancestor Label | “upper” alanı üzerinden bağlı kayıttan alınır. | _The ancestor's name._ |
| Middle Label | “upper” alanı üzerinden bağlı kaydın “descendant label” alanı. | _The name of the one in the middle._ |
| Descendant Label | “lower” alanı üzerinden bağlı kayıttan alınır. | _The descendant's name._ |
| Transitive is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _The Transitive rule's switch._ |
| Upper Holds Directly | “upper” alanı üzerinden bağlı kayıt “holds directly” olarak işaretli ise doğru. | _Whether the upper ancestry holds before the first round._ |
| Lower Holds Directly | “lower” alanı üzerinden bağlı kayıt “holds directly” olarak işaretli ise doğru. | _Whether the lower ancestry holds before the first round._ |
| Upper Holds After Round1 | “upper” alanı üzerinden bağlı kayıt “holds after round1” olarak işaretli ise doğru. | _Whether the upper ancestry holds after the first round._ |
| Lower Holds After Round1 | “lower” alanı üzerinden bağlı kayıt “holds after round1” olarak işaretli ise doğru. | _Whether the lower ancestry holds after the first round._ |
| Upper Holds After Round2 | “upper” alanı üzerinden bağlı kayıt “holds after round2” olarak işaretli ise doğru. | _Whether the upper ancestry holds after the second round._ |
| Lower Holds After Round2 | “lower” alanı üzerinden bağlı kayıt “holds after round2” olarak işaretli ise doğru. | _Whether the lower ancestry holds after the second round._ |
| Upper Holds | “upper” alanı üzerinden bağlı kayıt “holds” olarak işaretli ise doğru. | _Whether the upper ancestry holds._ |
| Lower Holds | “lower” alanı üzerinden bağlı kayıt “holds” olarak işaretli ise doğru. | _Whether the lower ancestry holds._ |
| Whole Holds | “whole” alanı üzerinden bağlı kayıt “holds” olarak işaretli ise doğru. | _Whether the ancestry the two make up holds._ |
| Fires in Round1 Unit | Öncelik sırasına göre belirlenir: “transitive is on” bayrağı etkin, “upper holds directly” bayrağı etkin ve “lower holds directly” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _1 when the Transitive rule is on and both halves hold going into the first round._ |
| Fires in Round2 Unit | Öncelik sırasına göre belirlenir: “transitive is on” bayrağı etkin, “upper holds after round1” bayrağı etkin ve “lower holds after round1” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _1 when the Transitive rule is on and both halves hold going into the second round._ |
| Fires in Round3 Unit | Öncelik sırasına göre belirlenir: “transitive is on” bayrağı etkin, “upper holds after round2” bayrağı etkin ve “lower holds after round2” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _1 when the Transitive rule is on and both halves hold going into the third round._ |
| Pending Unit | Öncelik sırasına göre belirlenir: “transitive is on” bayrağı etkin, “upper holds” bayrağı etkin, “lower holds” bayrağı etkin ve “whole holds” bayrağı etkin değil ise 1; diğer tüm durumlarda 0. | _1 when the Transitive rule is on and both halves hold, and the whole does not: three rounds were not enough to reach it._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Path Number | Ancestor Label ƒ | Middle Label ƒ | Descendant Label ƒ | Transitive is on ƒ | Upper Holds Directly ƒ | Lower Holds Directly ƒ | Upper Holds After Round1 ƒ | Lower Holds After Round1 ƒ | Upper Holds After Round2 ƒ | Lower Holds After Round2 ƒ | Upper Holds ƒ | Lower Holds ƒ | Whole Holds ƒ | Fires in Round1 Unit ƒ | Fires in Round2 Unit ƒ | Fires in Round3 Unit ƒ | Pending Unit ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Sharon through Stan | 7 | Randy | Stan | Sharon | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Shelly through Stan | 8 | Randy | Stan | Shelly | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Kyle through Stan | 9 | Randy | Stan | Kyle | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Grade Level Record** | Every grade level stated for an individual, kept when a later one replaces it: her page keeps one current grade. Which one is in effect is time (which was stated last); a record can also be switched off. | — |
| Name | Hesaplanan değer: “individual label” alanı, ardından “ has grade level ”, ardından “grade level” alanı. | _The stated fact in words._ |
| Reasoning | Tanımlı bir öznitelik. | _The world this row belongs to._ |
| Individual | Tanımlı bir öznitelik. | _Whose record this is._ |
| Individual Label | “individual” alanı üzerinden bağlı kayıttan alınır. | _The individual's name._ |
| Grade Level | Tanımlı bir öznitelik. | _The value stated._ |
| Stated Seq | Tanımlı bir öznitelik. | _When it was stated: a later statement has a higher number._ |
| Is on | Doğru olma koşulu: boş metin. | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | “individual” alanı üzerinden bağlı kaydın “latest grade level seq” alanı. | _When the individual's latest record of this kind was stated._ |
| Is Current | Doğru olma koşulu: “on” bayrağı etkin ve “stated seq” alanı “individual latest seq” alanı değerine eşit. | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Individual Label ƒ | Grade Level | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has grade level 4 | Stan | 4 | 8 | true | 8 | true |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Role Record** | Every role stated for an individual; the latest one stated is in effect, like a grade level. | — |
| Name | Hesaplanan değer: “individual label” alanı, ardından “ has role ”, ardından “role” alanı. | _The stated fact in words._ |
| Reasoning | Tanımlı bir öznitelik. | _The world this row belongs to._ |
| Individual | Tanımlı bir öznitelik. | _Whose record this is._ |
| Individual Label | “individual” alanı üzerinden bağlı kayıttan alınır. | _The individual's name._ |
| Role | Tanımlı bir öznitelik. | _The value stated._ |
| Stated Seq | Tanımlı bir öznitelik. | _When it was stated: a later statement has a higher number._ |
| Is on | Doğru olma koşulu: boş metin. | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | “individual” alanı üzerinden bağlı kaydın “latest role seq” alanı. | _When the individual's latest record of this kind was stated._ |
| Is Current | Doğru olma koşulu: “on” bayrağı etkin ve “stated seq” alanı “individual latest seq” alanı değerine eşit. | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Individual Label ƒ | Role | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has role Student | Stan | Student | 9 | true | 9 | true |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Other Fact** | Stated facts of her ontology that this model has no table or column for: a property nobody has modelled yet, a second age, a fact about a class. They are carried word for word, counted as stated, and go back to her ontology unchanged; no rule here reads them. Give a property a column or a table (and a FactPatterns row) and its facts move there. | — |
| Name | Hesaplanan değer: “subject” alanı, ardından bir boşluk, ardından “property” alanı, ardından bir boşluk, ardından “object text” alanı. | _The stated fact, in her ontology's own terms._ |
| Reasoning | Tanımlı bir öznitelik. | _The world this row belongs to._ |
| Subject | Tanımlı bir öznitelik. | _The subject's key in her ontology._ |
| Property | Tanımlı bir öznitelik. | _The property's key in her ontology._ |
| Object Text | Tanımlı bir öznitelik. | _The object's key, or the value._ |
| Stated Seq | Tanımlı bir öznitelik. | _When it was stated._ |
| Symmetric is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _The Symmetric rule's switch._ |
| Property is Symmetric | “property” alanı üzerinden bağlı kayıt “symmetric” ise doğru. | _Whether the fact's property is symmetric._ |
| Property is Individual | “property” alanı üzerinden bağlı kayıt “individual” ise doğru. | _Whether the fact's property takes individuals as its values (a link) and not a text or a number._ |
| Pair Key | Hesaplanan değer: “property” alanı, ardından “|”, ardından “subject” alanı, ardından “|”, ardından “object text” alanı. | _The fact as one text: its property, its subject and its object._ |
| Reverse Key | Hesaplanan değer: “property” alanı, ardından “|”, ardından “object text” alanı, ardından “|”, ardından “subject” alanı. | _The same fact read from the other end._ |
| Reverse Stated Count | “other fact” kaydıyla ilişkili “other facts” kayıtlarının sayısı. | _Facts stating the same link from the other end._ |
| Reverse is Stated | Doğru olma koşulu: “reverse stated count” alanı 0 değerinden büyük. | _The other end states it too._ |
| Mirror is Concluded | Doğru olma koşulu: “symmetric is on” bayrağı etkin, “property is symmetric” bayrağı etkin, “property is individual” bayrağı etkin ve “reverse is stated” bayrağı etkin değil. | _The mirrored fact is a conclusion: the property is a symmetric link, the Symmetric rule is on and the other end did not state it._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Subject | Property | Object Text | Stated Seq | Symmetric is on ƒ | Property is Symmetric ƒ | Property is Individual ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Shelly isJuggler true | Shelly | isJuggler | true | 13 | true | false | — | isJuggler\|Shelly\|true | isJuggler\|true\|Shelly | 0 | false | — |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Other Property** | Her properties that no FactPatterns row gives a table or a column: a property added in her ontology or its concept form (favoriteColor, say). Each is a row here, as her Properties table has it, so this model can say whatever her ontology can; the values stated with it are OtherFacts. The rows follow her ontology (it is where a property is added, renamed or removed). Give a property a column or a table and a FactPatterns row, and it leaves this table. | — |
| Name | “label” alanı ile aynı değeri taşır. | _The property, as the page words it._ |
| Reasoning | Tanımlı bir öznitelik. | _The world this row belongs to._ |
| Label | Tanımlı bir öznitelik. | _How the page words the property._ |
| Property Kind | Tanımlı bir öznitelik. | _datatype (its value is a value, such as a colour) or object (its value is another individual)._ |
| Datatype | Tanımlı bir öznitelik. | _The kind of value a datatype property takes, as her ontology says it (xsd:string)._ |
| Domain Class | Tanımlı bir öznitelik. | _The class of what the property is about, if her ontology says one._ |
| Range Class | Tanımlı bir öznitelik. | _The class of the individual an object property points at, if her ontology says one._ |
| Has One Current Value | Doğru olma koşulu: boş metin. | _Her ontology keeps one current value of the property per individual._ |
| Is Symmetric | Doğru olma koşulu: boş metin. | _Whether the property is symmetric in her ontology: with the Symmetric rule on, a fact stated one way is concluded the other (OtherFacts MirrorIsConcluded)._ |
| Sort Order | Tanımlı bir öznitelik. | _Position among her properties._ |
| Value is Individual | Doğru olma koşulu: “property kind” alanı “object” değerine eşit. | _Its values are individuals of the town (an object property), not values such as a colour._ |
| Count of Stated Facts | “other property” kaydıyla ilişkili “other facts” kayıtlarının sayısı. | _Stated facts that use the property._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Label | Property Kind | Datatype | Domain Class | Range Class | Has One Current Value | Is Symmetric | Sort Order | Value is Individual ƒ | Count of Stated Facts ƒ |
|---|---|---|---|---|---|---|---|---|---|---|
| has favorite color | has favorite color | datatype | xsd:string | Person | — | true | false | 12 | — | 0 |
| has address | has address | datatype | xsd:string | Person | — | true | false | 13 | — | 0 |
| is juggler | is juggler | datatype | xsd:boolean | Person | — | true | false | 14 | — | 1 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Property Definition** | Each property a fact can be stated with, and whether it is part of the town's ontology now. | — |
| Name | “label” alanı ile aynı değeri taşır. | _The property, as the page words it._ |
| Reasoning | Tanımlı bir öznitelik. | _The world this row belongs to._ |
| Label | Tanımlı bir öznitelik. | _How the page words the property._ |
| Is Defined | Doğru olma koşulu: boş metin. | _The property is part of the town's ontology. Switched off, its facts are kept in her ontology but none is in effect, so the town holds none of them and the pages do not offer it._ |
| Grandparent Defined Unit | Öncelik sırasına göre belirlenir: “defined” bayrağı etkin ve “property definition ID” “isGrandparentOf” değerine eşit ise 1; diğer tüm durumlarda 0. | _1 when this row is isGrandparentOf and it is in the town's ontology._ |
| Ancestor Defined Unit | Öncelik sırasına göre belirlenir: “defined” bayrağı etkin ve “property definition ID” “isAncestorOf” değerine eşit ise 1; diğer tüm durumlarda 0. | _1 when this row is isAncestorOf and it is in the town's ontology._ |
| Pick Group | Tanımlı bir öznitelik. | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Sort Order | Tanımlı bir öznitelik. | _Position among her properties._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Label | Is Defined | Grandparent Defined Unit ƒ | Ancestor Defined Unit ƒ | Pick Group | Sort Order |
|---|---|---|---|---|---|---|
| is parent of | is parent of | true | 0 | 0 | family | 1 |
| is child of | is child of | true | 0 | 0 | family | 2 |
| is spouse of | is spouse of | true | 0 | 0 | family | 3 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Pick Group** | The groups the town's pop-up sorts its picks into (a relationship, a rule and a defined class each belong to one, by their PickGroup): a new group is a row. A pick with no group (a property an AI just added) lands in Other. | — |
| Name | “label” alanı ile aynı değeri taşır. | _The group, as the page words it._ |
| Label | Tanımlı bir öznitelik. | _How the pop-up words the group._ |
| Description | Tanımlı bir öznitelik. | _What the group is about, in plain words: the hover over its heading._ |
| Sort Order | Tanımlı bir öznitelik. | _Position of the group in the pop-up._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Family | Family | Who is whose: parents, children, spouses, and what follows down the generations. | 1 |
| Friends and siblings | Friends and siblings | Links that hold both ways: who plays with whom, who fights whom. | 2 |
| School | School | Who attends where, what that makes somebody (a Student) and somewhere (a School), and what a school is that the town works out. | 3 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Pick Link** | Connections between picks that no axiom column states (a class the closed world defines, the classes a rule produces); the others are read from ERBTables axioms and ERBFields OWL definitions, never stored here. | — |
| Name | “pick link ID” alanı ile aynı değeri taşır. | _The connection's key._ |
| From Pick | Tanımlı bir öznitelik. | _A FactPatterns id (rule:domain, defined:isA:BigSchool), a PropertyDefinitions id (attends) or a class name (Student, School)._ |
| Relation | Tanımlı bir öznitelik. | _produces (a rule makes a class), reads (a class reads another class), counts (a class counts the rows of a relationship), needs (it cannot work without the other: ticking it switches the other on)._ |
| To Pick | Tanımlı bir öznitelik. | _The other end of the connection._ |
| Is Required | Doğru olma koşulu: boş metin. | _True when FromPick cannot work without ToPick: ticking FromPick switches ToPick on, and ToPick cannot be switched off while FromPick is on._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | From Pick | Relation | To Pick | Is Required |
|---|---|---|---|---|
| rule:domain\|produces\|Student | rule:domain | produces | Student | false |
| rule:domain\|produces\|School | rule:domain | produces | School | false |
| defined:isA:EmptyBuilding\|counts\|attends | defined:isA:EmptyBuilding | counts | attends | true |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Street Feature** | Everything the street can draw, one row each; whether it does now is the field of the one world row the row's SwitchField names. The street shows what it is given: it knows how to draw friends playing, a juggler, siblings fighting, a favorite color, an address, a student's cap, a big school with its bus, an empty school, and nothing of what gives somebody a sibling or makes them a juggler. A row switched off makes the street skip that drawing (the town still holds the fact), so the street can be shown with few of its features or all. The switches are the town's: an unsaved change, part of every version, and a template or a reset brings version 1's. | — |
| Name | “label” alanı ile aynı değeri taşır. | _The drawing, as the page words it._ |
| Reasoning | Tanımlı bir öznitelik. | _The world this row belongs to._ |
| Label | Tanımlı bir öznitelik. | _How the page words the drawing._ |
| Description | Tanımlı bir öznitelik. | _What the street draws, in plain words, and which fact of the town it reads: the hover over the drawing's switch._ |
| Street Feature Group | Tanımlı bir öznitelik. | _The heading this feature is listed under in the street's settings (a StreetFeatureGroups row). Blank: listed under Other._ |
| Switch Field | Tanımlı bir öznitelik. | _The field of the one world row (Reasoning, and the ontology's Graphs row field of the same name) that says whether the street draws this feature. A feature is off only when that field is false._ |
| Sort Order | Tanımlı bir öznitelik. | _Position in the list._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Label | Description | Switch Field | Sort Order |
|---|---|---|---|---|
| Friends play at the park | Friends play at the park | Friends (is friend of, both ways) go to the park every afternoon, school or not, and play there together until it is time to go home. Reads the Friendships. | StreetFriendsPlayIsOn | 1 |
| A juggler juggles | A juggler juggles | Whoever is a juggler (is juggler: true) goes to the spot beside the park in a clown hat and juggles three balls, and ignores their friends. Off, they are a person like any other and play with their friends. | StreetJugglerIsOn | 2 |
| Siblings fight at night | Siblings fight at night | Two people of whom is sibling of is said (from either end) who live in one house fight each night: they shake in a cloud of dust and stars. Reads is sibling of. | StreetSiblingFightsIsOn | 3 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Street Feature Group** | The headings the street's settings group its features under. A catalog: which features are on is said by the world row (each feature's SwitchField). | — |
| Name | “label” alanı ile aynı değeri taşır. | _The group's name._ |
| Label | Tanımlı bir öznitelik. | _The group's heading in the street's settings._ |
| Description | Tanımlı bir öznitelik. | _What the group's features have in common: the hover of its heading._ |
| Sort Order | Tanımlı bir öznitelik. | _Order of the groups in the street's settings._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Out and about | Out and about | What people do on the street: play, juggle, fight. | 1 |
| Who they are | Who they are | What a person's picture and house say about them: a color, an address, a cap. | 2 |
| Schools | Schools | Whether children go to school, and how schools are drawn: big, with a bus, or empty. | 3 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Fact Pattern** | Where each kind of fact of her ontology lives in this model, and where each of her conclusions shows. This is the contract the two rulebooks are kept level by: tools/ontology-to-sdlaf.mjs fills this model's rows from her stated facts, tools/sdlaf-to-ontology.mjs states this model's rows as her facts, and a test holds the two to the same conclusions. Kinds: things (the table of individuals: its Label, SortOrder and Portrait are the thing's), portraits (the pictures, the same rows in both), class (an asserted class is a yes/no column), attribute (a value is a column), record (each statement is a row, the latest in effect), link (a row between two individuals; a flag when one table holds two properties, and when the table's rows are candidates: the flag then says which candidate is stated), other (carried word for word), properties (her properties no pattern names, as rows, so the model can say whatever her ontology can: its ObjectField words the property, its FlagField says its values are individuals), pairs (candidate rows: every ordered pair of another table's rows; with StartField and EndField, only two rows that meet, the first one's end being the second one's start; with WholeField, only where the source table has the row running from the first one's start to the second one's end, which the candidate then links to), lineage (the link the family tree is drawn by: its subject stands a generation above its object), conclusion and contradiction (the computed flag that says so), pending (a count of conclusions the rounds did not reach), switch (a rule's switch), total (a count of the whole town), setting (a value of the world row the rules read; ObjectField names the field, which the ontology's world row has under the same name), street (a setting of the street's picture, held the same way), features (the catalog of what the street can draw: its FlagField names the column that holds each row's switch, a field of the world row), featureGroups, groups and pickLinks (the catalogs the pages group and relate the picks by), defined (a class the model works out; SwitchField is its switch on the world row), definitions (her properties as rows). A conclusion or a contradiction also names the rule that answers for it and the count that rolls it up. | — |
| Name | “fact pattern ID” alanı ile aynı değeri taşır. | _The pattern's key._ |
| Kind | Tanımlı bir öznitelik. | _things, portraits, class, attribute, record, link, other, properties, definitions, pairs, lineage, conclusion, contradiction, defined, pending, switch, total, setting, street, features, featureGroups, groups or pickLinks._ |
| Property | Tanımlı bir öznitelik. | _Her property (or, for a switch, her rule; for a contradiction, the two properties that exclude each other)._ |
| Object Class | Tanımlı bir öznitelik. | _For isA: the class._ |
| Wording | Tanımlı bir öznitelik. | _The fact in words, between subject and object._ |
| Inverse Wording | Tanımlı bir öznitelik. | _How the fact reads from its object's side, for a card that lists it there (South Park Elementary: is attended by Stan). Blank: the object's card does not list it._ |
| Table Name | Tanımlı bir öznitelik. | _The table of this model that holds it._ |
| Subject Field | Tanımlı bir öznitelik. | _The field holding the fact's subject. Blank: the row itself is the subject._ |
| Object Field | Tanımlı bir öznitelik. | _The field holding the fact's object or value._ |
| Flag Field | Tanımlı bir öznitelik. | _The yes/no field that says the fact is stated (class, link), switched on (record), concluded (conclusion) or contradicted (contradiction). Blank on a link: a row is a stated fact. On the features row: the column of the catalog that names each feature's switch, a field of the world row._ |
| In Effect Field | Tanımlı bir öznitelik. | _For a record: the yes/no field that says this is the one in effect._ |
| Seq Field | Tanımlı bir öznitelik. | _The field holding when it was stated (record, other), or the candidate's number (pairs)._ |
| Property Field | Tanımlı bir öznitelik. | _For other facts: the field holding her property._ |
| Source Table | Tanımlı bir öznitelik. | _For pairs: the table whose rows are paired._ |
| Start Field | Tanımlı bir öznitelik. | _For pairs of rows that meet: the source table's field where a row starts._ |
| End Field | Tanımlı bir öznitelik. | _For pairs of rows that meet: the source table's field where a row ends. Two rows are paired when the first one's end is the second one's start._ |
| Whole Field | Tanımlı bir öznitelik. | _For pairs of rows that meet: the field of this table that links to the source row running from the first one's start to the second one's end. Where the source table has no such row there is no candidate._ |
| Rule | Tanımlı bir öznitelik. | _For a conclusion or a contradiction: her rule that answers for it (the Property of that rule's switch)._ |
| Count Field | Tanımlı bir öznitelik. | _For a conclusion or a contradiction: the field of Reasoning that counts it._ |
| Badge | Tanımlı bir öznitelik. | _For a class (kind class or defined): the badge an individual wears on the town's graph beside a stop while the class holds of them, as the street draws it: student (a graduation cap), bus (goes to a big school: the bus takes them), big (a big school's BIG sign), empty (an empty building's EMPTY sign). Blank: no badge._ |
| Switch Field | Tanımlı bir öznitelik. | _For a defined class: the field of the one world row (the switch rows' TableName) that switches the class on and off; the town's pop-up draws it as the class's checkbox, like a rule's._ |
| Axiom Column | Tanımlı bir öznitelik. | _For a switch (a rule): the column of ERBTables or ERBFields the rule reads (InverseLabel, IsSymmetric, ChainOf, DomainClass, RangeClass, DisjointWith, SubPropertyOf, IsTransitive, SubClassOf), so a page can say which relationships a rule touches and which rules touch a relationship, from rows._ |
| Is Required | Doğru olma koşulu: boş metin. | _For a switch (a rule): a relationship whose axiom this rule's AxiomColumn reads is incomplete without the rule (Inverse: a child link without its parent link; Symmetric: a friend link only one way). Ticking such a relationship switches the rule on with it; a rule that only enriches (Subproperty, Transitive...) is not required._ |
| Rule Glyph | Tanımlı bir öznitelik. | _For a switch (a rule): the one character drawn in front of the rule's line in the town's panel (⇄ inverse, ↔ symmetric, ⊂ subproperty, ∘ chain, ⊥ disjoint, ⁺ transitive, ⊑ subclass, ⇥ domain and range). A rule an AI adds names its own._ |
| Pick Group | Tanımlı bir öznitelik. | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Is Addition | Doğru olma koşulu: boş metin. | _For a switch: TRUE for a rule this rebuild added. Her page has the five where it is FALSE._ |
| Sort Order | Tanımlı bir öznitelik. | _Order of the patterns._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Kind | Property | Object Class | Wording | Inverse Wording | Table Name | Subject Field | Object Field | Flag Field | In Effect Field | Seq Field | Property Field | Source Table | Start Field | End Field | Whole Field | Rule | Count Field | Badge | Switch Field | Axiom Column | Is Required | Rule Glyph | Pick Group | Is Addition | Sort Order |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| individuals | things | — | — | — | — | Individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 1 |
| portraits | portraits | — | — | — | — | Portraits | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 2 |
| isA:Person | class | isA | Person | is a | — | Individuals | — | — | IsAssertedPerson | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 3 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Page Text** | The wording of this model's own pages in the South Park app (headings, button labels, hints). A page shows no word that is not a row here or a name in this rulebook. | — |
| Name | “page text ID” alanı ile aynı değeri taşır. | _The text's key._ |
| Text | Tanımlı bir öznitelik. | _The words._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Text |
|---|---|
| title | South Park, from the other side of the coin |
| lede | The same town as Talisman's explainer, said only as what it is: people, parenthoods, marriages, friendships and enrollments, as a rulebook. Each of her rules is a field, and everything that follows about each person is computed. Change anything here and her explainer, on the other side of the coin, changes with it. |
| engine-label | Computed by |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Table** | The Schema module's row per table, with what each table is in the ontology: the town model says here how rulebook-to-ontology reads it (as her ontology's classes, properties and facts). | — |
| Table Name | Tanımlı bir öznitelik. | _The table this row is about._ |
| Ontology Role | Tanımlı bir öznitelik. | _What the table is in the ontology: class, individuals, relationship, records, property or none (rulebook-to-ontology)._ |
| Pick Kind | Tanımlı bir öznitelik. | _What this table is in the town's pop-up: relationship (a link between two individuals) or values (a property with a value, the one stated last current). Blank: not a pick._ |
| Ontology Label | Tanımlı bir öznitelik. | _The class or property the table is in the ontology, and so its IRI._ |
| Subject Field | Tanımlı bir öznitelik. | _For a relationship or records table: the field naming who the fact is about._ |
| Object Field | Tanımlı bir öznitelik. | _For a relationship table: the field naming the other individual._ |
| Value Field | Tanımlı bir öznitelik. | _For a records table: the field holding the value._ |
| Stated Field | Tanımlı bir öznitelik. | _A yes/no field: a row is a stated fact only when it is TRUE._ |
| Current by | Tanımlı bir öznitelik. | _A records table's stored field that orders a subject's records: of the rows switched on, only each subject's greatest is in effect, so a value that was replaced is not stated in the ontology._ |
| Inverse Label | Tanımlı bir öznitelik. | _The property read from the other end (owl:inverseOf)._ |
| Inverse Stated Field | Tanımlı bir öznitelik. | _A yes/no field: the row is stated as the inverse property when it is TRUE._ |
| Is Symmetric | Doğru olma koşulu: boş metin. | _The relationship holds both ways (owl:SymmetricProperty)._ |
| Is Transitive | Doğru olma koşulu: boş metin. | _The relationship carries through (owl:TransitiveProperty)._ |
| Sub Property of | Tanımlı bir öznitelik. | _The broader property (rdfs:subPropertyOf)._ |
| Disjoint With | Tanımlı bir öznitelik. | _A property that never links the same pair (owl:propertyDisjointWith)._ |
| Chain of | Tanımlı bir öznitelik. | _The two properties whose chain gives this one (owl:propertyChainAxiom), comma-separated._ |
| Domain Class | Tanımlı bir öznitelik. | _The class of what the property is said of (rdfs:domain)._ |
| Range Class | Tanımlı bir öznitelik. | _The class of what the property links to (rdfs:range)._ |
| Is Irreflexive | Doğru olma koşulu: boş metin. | _rulebook-to-ontology column IsIrreflexive._ |
| Is Asymmetric | Doğru olma koşulu: boş metin. | _rulebook-to-ontology column IsAsymmetric._ |
| Rows are Distinct | Doğru olma koşulu: boş metin. | _rulebook-to-ontology column RowsAreDistinct._ |

<details open>
<summary>Örnek veri</summary>

| Table Name | Ontology Role | Pick Kind | Ontology Label | Subject Field | Object Field | Value Field | Stated Field | Current by | Inverse Label | Inverse Stated Field | Is Symmetric | Is Transitive | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class | Is Irreflexive | Is Asymmetric | Rows are Distinct |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Parenthoods | relationship | relationship | isParentOf | Parent | Child | — | IsStatedAsParentOf | — | isChildOf | IsStatedAsChildOf | — | — | isAncestorOf | isSpouseOf | — | — | — | true | true | — |
| Marriages | relationship | relationship | isSpouseOf | PartnerA | PartnerB | — | — | — | — | — | true | — | — | — | — | — | — | true | — | — |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Field** | The Schema module's row per field, with what each field is in the ontology, where the structure does not say it. | — |
| ERB Table | Tanımlı bir öznitelik. | _The table of the field._ |
| Field Name | Tanımlı bir öznitelik. | _The field this row is about._ |
| Ontology Role | Tanımlı bir öznitelik. | _What the field is in the ontology: property, type, label, seeAlso or none (rulebook-to-ontology)._ |
| Pick Kind | Tanımlı bir öznitelik. | _What this field is in the town's pop-up, when it is one of the things a reader can pick: rule (the switch of one of her rules or ours), defined (a class the town works out: a calculated field with its OWL definition on this row), or setting (a value the rules read). Blank: not a pick. The pop-up's picks are these rows and the ERBTables rows with a PickKind, never a list in code._ |
| Ontology Note | Tanımlı bir öznitelik. | _For a defined field the OWL does not carry: why, in one sentence. Shown in the field's hover._ |
| Ontology Label | Tanımlı bir öznitelik. | _The property the field is in the ontology, and so its IRI._ |
| Type of | Tanımlı bir öznitelik. | _For a type field: the class a TRUE value says the individual belongs to._ |
| Value Field | Tanımlı bir öznitelik. | _For a seeAlso link: the field of the linked row holding the page._ |
| Sub Class of | Tanımlı bir öznitelik. | _For a type field: the class its class is a kind of (rdfs:subClassOf)._ |
| Intersection of | Tanımlı bir öznitelik. | _rulebook-to-ontology column IntersectionOf._ |
| On Property | Tanımlı bir öznitelik. | _rulebook-to-ontology column OnProperty._ |
| On Inverse | Doğru olma koşulu: boş metin. | _rulebook-to-ontology column OnInverse._ |
| Has Value | Tanımlı bir öznitelik. | _rulebook-to-ontology column HasValue._ |
| Some Values From | Tanımlı bir öznitelik. | _rulebook-to-ontology column SomeValuesFrom._ |
| Min Count From | Tanımlı bir öznitelik. | _rulebook-to-ontology column MinCountFrom: at least the number in this stored field of a one-row settings table (written in OWL as at least that number)._ |
| On Class | Tanımlı bir öznitelik. | _rulebook-to-ontology column OnClass._ |
| Disjoint Classes | Tanımlı bir öznitelik. | _rulebook-to-ontology column DisjointClasses: classes this field's class shares no member with._ |
| Include | Doğru olma koşulu: boş metin. | _Whether the field is conceptual: part of the town as an ontology, and so in the OWL and every export. A field with no row here, or whose row does not say TRUE, is administrative (a label for the page, a count for a card, the scaffolding of a rule) and is left out._ |

<details open>
<summary>Örnek veri</summary>

| ERB Table | Field Name | Ontology Role | Pick Kind | Ontology Note | Ontology Label | Type of | Value Field | Sub Class of | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count From | On Class | Disjoint Classes | Include |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Individuals | IsAssertedPerson | type | — | — | — | Person | — | — | — | — | — | — | — | — | — | School | true |
| Individuals | IsAssertedSchool | type | — | — | — | School | — | — | — | — | — | — | — | — | — | — | true |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | Tanımlı bir öznitelik. | _The vocabulary's name._ |
| Namespace | Tanımlı bir öznitelik. | _The IRI every term of the vocabulary starts with._ |
| Homepage | Tanımlı bir öznitelik. | _Where the vocabulary is described._ |
| Sort Order | Tanımlı bir öznitelik. | _Position in the list._ |
| Omits Ontology Header | Doğru olma koşulu: boş metin. | _TRUE when the vocabulary's published model has no owl:Ontology header, so the town's copy of it (rulebook-to-ontology -p profile=exact-source) has none either._ |
| Omits Labels | Doğru olma koşulu: boş metin. | _TRUE when the published model gives its terms no rdfs:label, so the town's copy of it gives none._ |
| Omits Individual Declarations | Doğru olma koşulu: boş metin. | _TRUE when the published model types its individuals by their class without declaring them owl:NamedIndividual, so the town's copy declares none._ |

<details open>
<summary>Örnek veri</summary>

| Label | Namespace | Homepage | Sort Order | Omits Ontology Header | Omits Labels | Omits Individual Declarations |
|---|---|---|---|---|---|---|
| Jessica Talisman's explainer model | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/ | 1 | true | true | true |
| Schema.org | https://schema.org/ | https://schema.org/ | 2 | false | false | false |
| FOAF (Friend of a Friend) | http://xmlns.com/foaf/0.1/ | http://xmlns.com/foaf/spec/ | 3 | false | false | false |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | Tanımlı bir öznitelik. | _The class or individual of the ontology this links, by its name in the ontology (a class is a type field's TypeOf; an individual an Individuals row)._ |
| Property | Tanımlı bir öznitelik. | _The property of the ontology this links, by its name in the ontology (a relationship table's or a field's OntologyLabel)._ |
| Relation | Tanımlı bir öznitelik. | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | Tanımlı bir öznitelik. | _The outside vocabulary._ |
| Local Name | Tanımlı bir öznitelik. | _The outside term's name within its vocabulary._ |
| Sort Order | Tanımlı bir öznitelik. | _Position in the list._ |

<details open>
<summary>Örnek veri</summary>

| Thing | Property | Relation | Local Name | Sort Order |
|---|---|---|---|---|
| Person | — | is | Person | 1 |
| School | — | is | School | 2 |
| Stan | — | is | Stan | 3 |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **World Case** | Cases that show the town read in the open world (OWL 2 RL) and in the closed world (SHACL over the rows in hand), each on a copy of the town with its Edits made. | — |
| Title | Tanımlı bir öznitelik. | _The case in a few words._ |
| Question | Tanımlı bir öznitelik. | _What is asked of the town._ |
| Edits | Tanımlı bir öznitelik. | _The change made to a copy of the town before both readings are taken, as JSON: [{op: insert \| patch \| remove, table, key, values}]. Empty: the town as it is._ |
| Open World Says | Tanımlı bir öznitelik. | _What the open-world reading (OWL 2 RL over the town as an ontology) answers, in plain words._ |
| Closed World Says | Tanımlı bir öznitelik. | _What the closed-world reading (SHACL, or a query over the rows in hand) answers, in plain words._ |
| Lesson | Tanımlı bir öznitelik. | _Why the two differ, or why they agree._ |
| Sort Order | Tanımlı bir öznitelik. | _The order the cases are shown in._ |

<details open>
<summary>Örnek veri</summary>

| Title | Question | Edits | Open World Says | Closed World Says | Lesson | Sort Order |
|---|---|---|---|---|---|---|
| A school nobody said was a school | Say Stan is a Student. Is South Park Elementary, which he attends, a school? | [{"op": "patch", "table": "Individuals", "key": "Stan", "values": {"IsAssertedStudent": true}}] | Yes. attends has the range School, so whatever Stan attends is a school. | Not as stated: the shapes check that what a Student attends is a School, and nothing states it of South Park Elementary. (In the town as it is, nobody is stated to be a Student, so that check has nobody to look at: Student is concluded, from attends.) | The same range is a conclusion in the open world and a check in the closed one. After the conclusion is added, the check passes. | 1 |
| Absence is not a no | Is Kyle an only child? | — | Not known. Nothing states or concludes a sibling of Kyle, and nothing follows from a fact being absent. | Yes, of the rows in hand: Kyle has no parent row, so a count of his siblings is 0. | A count over the rows in hand answers for the data, not for the world. The ontology never turns "not stated" into "false". | 2 |
| A new grade replaces the old one | What if Stan is put in grade 6? | [{"op": "insert", "table": "GradeLevelRecords", "values": {"GradeLevelRecordId": "Stan\|hasGradeLevel\|case-6", "Individual": "Stan", "GradeLevel": 6, "StatedSeq": 999, "IsOn": true, "Reasoning": "south-park"}}] | Stan has grade 6, and his earlier grade is no longer stated: the town writes a person's latest grade only (the model says so). That choice is made when the town is written out; the reasoner itself only adds. | One current grade per person, so the check passes. | Which value is current is a policy of the data you keep, applied before anything is reasoned over. Inside the ontology nothing is ever taken back, and one current value stays a check (sh:maxCount 1), never an OWL axiom. | 3 |

</details>

## 2 Olgu Türleri

- Her **individual** kaydı bir **portrait** kaydına referans verebilir
- Her **parenthood** kaydı tam olarak bir **individual** kaydına referans verir
- Her **marriage** kaydı tam olarak bir **individual** kaydına referans verir
- Her **friendship** kaydı tam olarak bir **individual** kaydına referans verir
- Her **enrollment** kaydı tam olarak bir **individual** kaydına referans verir
- Her **grandparenthood** kaydı tam olarak bir **parenthood** kaydına referans verir
- Her **ancestry** kaydı tam olarak bir **individual** kaydına referans verir
- Her **ancestry path** kaydı tam olarak bir **ancestry** kaydına referans verir
- Her **grade level record** kaydı tam olarak bir **individual** kaydına referans verir
- Her **role record** kaydı tam olarak bir **individual** kaydına referans verir
- Her **street feature** kaydı bir **street feature group** kaydına referans verebilir
- Her **vocabulary link** kaydı tam olarak bir **vocabulary** kaydına referans verir

## 3 İşletimsel Kurallar

_İşletimsel kurallar, işletmenin neyi **zorunlu kıldığını**, neyi **yasakladığını** ve neyi
tavsiye ettiğini (**önerilir**) belirtir. Yapısal kurallar zorunlu alanlardan ve yabancı anahtarlardan türetilir;
anlamsal kurallar Constraints tablosundan gelir ve her biri kural kitabının zaten hesapladığı
bir mantıksal değere dayanır (aşağıdaki Tanımsal Kurallar bölümünde DR-N olarak çapraz başvurulur)._

### Yapısal Kısıtlar (şemadan)

- “reasoning” kaydı, “label” alanı, “big school min size” alanı ve “street speed” alanı dolu olmak, ayrıca “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “closed” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini, “on” olup olmadığı bilgisini ve “on” olup olmadığı bilgisini kaydetmek **zorundadır**.
- “portrait” kaydı, “display name” alanı, “page” alanı, “image” alanı ve “sort order” alanı dolu olmak **zorundadır**.
- “individual” kaydı, tam olarak bir “reasoning” kaydına referans vermek **zorundadır**.
- “individual” kaydı, “label” alanı ve “sort order” alanı dolu olmak, ayrıca “asserted person” olup olmadığı bilgisini, “asserted school” olup olmadığı bilgisini ve “asserted student” olup olmadığı bilgisini kaydetmek **zorundadır**.
- “parenthood” kaydı, tam olarak bir “reasoning” kaydına referans vermek **zorundadır**.
- “parenthood” kaydı, “parent” alanı aracılığıyla tam olarak bir “individual” kaydına referans vermek **zorundadır**.
- “parenthood” kaydı, “child” alanı aracılığıyla tam olarak bir “individual” kaydına referans vermek **zorundadır**.
- “parenthood” kaydı, “stated as parent of” olup olmadığı bilgisini ve “stated as child of” olup olmadığı bilgisini kaydetmek **zorundadır**.
- “marriage” kaydı, tam olarak bir “reasoning” kaydına referans vermek **zorundadır**.
- “marriage” kaydı, “partner a” alanı aracılığıyla tam olarak bir “individual” kaydına referans vermek **zorundadır**.
- “marriage” kaydı, “partner b” alanı aracılığıyla tam olarak bir “individual” kaydına referans vermek **zorundadır**.
- “friendship” kaydı, tam olarak bir “reasoning” kaydına referans vermek **zorundadır**.
- “friendship” kaydı, “friend a” alanı aracılığıyla tam olarak bir “individual” kaydına referans vermek **zorundadır**.
- “friendship” kaydı, “friend b” alanı aracılığıyla tam olarak bir “individual” kaydına referans vermek **zorundadır**.
- “enrollment” kaydı, tam olarak bir “reasoning” kaydına referans vermek **zorundadır**.
- “enrollment” kaydı, “student” alanı aracılığıyla tam olarak bir “individual” kaydına referans vermek **zorundadır**.
- “enrollment” kaydı, “school” alanı aracılığıyla tam olarak bir “individual” kaydına referans vermek **zorundadır**.
- “grandparenthood” kaydı, tam olarak bir “reasoning” kaydına referans vermek **zorundadır**.
- “grandparenthood” kaydı, “upper link” alanı aracılığıyla tam olarak bir “parenthood” kaydına referans vermek **zorundadır**.
- “grandparenthood” kaydı, “lower link” alanı aracılığıyla tam olarak bir “parenthood” kaydına referans vermek **zorundadır**.
- “grandparenthood” kaydı, “path number” alanı dolu olmak **zorundadır**.
- “ancestry” kaydı, tam olarak bir “reasoning” kaydına referans vermek **zorundadır**.
- “ancestry” kaydı, “ancestor” alanı aracılığıyla tam olarak bir “individual” kaydına referans vermek **zorundadır**.
- “ancestry” kaydı, “descendant” alanı aracılığıyla tam olarak bir “individual” kaydına referans vermek **zorundadır**.
- “ancestry” kaydı, “pair number” alanı dolu olmak, ayrıca “stated” olup olmadığı bilgisini kaydetmek **zorundadır**.
- “ancestry path” kaydı, tam olarak bir “reasoning” kaydına referans vermek **zorundadır**.
- “ancestry path” kaydı, “upper” alanı aracılığıyla tam olarak bir “ancestry” kaydına referans vermek **zorundadır**.
- “ancestry path” kaydı, “lower” alanı aracılığıyla tam olarak bir “ancestry” kaydına referans vermek **zorundadır**.
- “ancestry path” kaydı, “whole” alanı aracılığıyla tam olarak bir “ancestry” kaydına referans vermek **zorundadır**.
- “ancestry path” kaydı, “path number” alanı dolu olmak **zorundadır**.
- “grade level record” kaydı, tam olarak bir “reasoning” kaydına referans vermek **zorundadır**.
- “grade level record” kaydı, tam olarak bir “individual” kaydına referans vermek **zorundadır**.
- “grade level record” kaydı, “grade level” alanı ve “stated seq” alanı dolu olmak, ayrıca “on” olup olmadığı bilgisini kaydetmek **zorundadır**.
- “role record” kaydı, tam olarak bir “reasoning” kaydına referans vermek **zorundadır**.
- “role record” kaydı, tam olarak bir “individual” kaydına referans vermek **zorundadır**.
- “role record” kaydı, “role” alanı ve “stated seq” alanı dolu olmak, ayrıca “on” olup olmadığı bilgisini kaydetmek **zorundadır**.
- “other fact” kaydı, tam olarak bir “reasoning” kaydına referans vermek **zorundadır**.
- “other fact” kaydı, “subject” alanı, “property” alanı, “object text” alanı ve “stated seq” alanı dolu olmak **zorundadır**.
- “other property” kaydı, tam olarak bir “reasoning” kaydına referans vermek **zorundadır**.
- “other property” kaydı, “label” alanı, “property kind” alanı ve “sort order” alanı dolu olmak, ayrıca “one current value” sahibi olup olmadığı bilgisini kaydetmek **zorundadır**.
- “property definition” kaydı, tam olarak bir “reasoning” kaydına referans vermek **zorundadır**.
- “property definition” kaydı, “label” alanı ve “sort order” alanı dolu olmak, ayrıca “defined” olup olmadığı bilgisini kaydetmek **zorundadır**.
- “pick group” kaydı, “label” alanı, “description” alanı ve “sort order” alanı dolu olmak **zorundadır**.
- “pick link” kaydı, “from pick” alanı, “relation” alanı ve “to pick” alanı dolu olmak, ayrıca “required” olup olmadığı bilgisini kaydetmek **zorundadır**.
- “street feature” kaydı, tam olarak bir “reasoning” kaydına referans vermek **zorundadır**.
- “street feature” kaydı, “label” alanı, “description” alanı, “switch field” alanı ve “sort order” alanı dolu olmak **zorundadır**.
- “street feature group” kaydı, “label” alanı, “description” alanı ve “sort order” alanı dolu olmak **zorundadır**.
- “fact pattern” kaydı, “kind” alanı, “table name” alanı ve “sort order” alanı dolu olmak, ayrıca “addition” olup olmadığı bilgisini kaydetmek **zorundadır**.
- “page text” kaydı, “text” alanı dolu olmak **zorundadır**.
- “vocabulary” kaydı, “label” alanı, “namespace” alanı ve “sort order” alanı dolu olmak, ayrıca “omits ontology header” olarak işaretli olup olmadığı bilgisini, “omits labels” olarak işaretli olup olmadığı bilgisini ve “omits individual declarations” olarak işaretli olup olmadığı bilgisini kaydetmek **zorundadır**.
- “vocabulary link” kaydı, tam olarak bir “vocabulary” kaydına referans vermek **zorundadır**.
- “vocabulary link” kaydı, “relation” alanı, “local name” alanı ve “sort order” alanı dolu olmak **zorundadır**.

## 4 Tanımsal Kurallar

_Tüm ifadeler iş bağlamındaki bir doğruyu dile getirir; ne prosedürdür ne de buyruk.
Tek yönlü bir gereklilik denklik sanılmasın diye “ancak ve ancak” yerine
“yalnızca … ise” kullanılır. **⚠︎ mekanik** etiketi, belirlenimci ifadesi aslına sadık
ama hantal olan bir kuralı gösterir — isteğe bağlı bir yeniden yazım turu için
bir işarettir, kusur değildir._

| Kural No | Bildirimsel kural |
|----|------------------|
| **DR-1 Name** | “reasoning” kaydının “name” alanı, “label” alanı ile aynı değeri taşır. |
| **DR-2 Count of People** | “reasoning” kaydının “count of people” alanı, “reasoning” kaydıyla ilişkili, “person” olan “individuals” kayıtlarının sayısı olarak belirlenir. |
| **DR-3 Count of Schools** | “reasoning” kaydının “count of schools” alanı, “reasoning” kaydıyla ilişkili, “school” olan “individuals” kayıtlarının sayısı olarak belirlenir. |
| **DR-4 Count of Stated Parent of** | “reasoning” kaydının “count of stated parent of” alanı, “reasoning” kaydıyla ilişkili, “stated as parent of” olan “parenthoods” kayıtlarının sayısı olarak belirlenir. |
| **DR-5 Count of Stated Child of** | “reasoning” kaydının “count of stated child of” alanı, “reasoning” kaydıyla ilişkili, “stated as child of” olan “parenthoods” kayıtlarının sayısı olarak belirlenir. |
| **DR-6 Count of Stated Marriages** | “reasoning” kaydının “count of stated marriages” alanı, “reasoning” kaydıyla ilişkili “marriages” kayıtlarının sayısı olarak belirlenir. |
| **DR-7 Count of Stated Friendships** | “reasoning” kaydının “count of stated friendships” alanı, “reasoning” kaydıyla ilişkili “friendships” kayıtlarının sayısı olarak belirlenir. |
| **DR-8 Count of Stated Enrollments** | “reasoning” kaydının “count of stated enrollments” alanı, “reasoning” kaydıyla ilişkili “enrollments” kayıtlarının sayısı olarak belirlenir. |
| **DR-9 Count of Stated Individual Facts** | “reasoning” kaydının “count of stated individual facts” alanı, “reasoning” kaydıyla ilişkili “individuals” kayıtları üzerinden hesaplanan toplam “stated fact count” değeri olarak belirlenir. |
| **DR-10 Count of Current Grade Levels** | “reasoning” kaydının “count of current grade levels” alanı, “reasoning” kaydıyla ilişkili, “current” olan “grade level records” kayıtlarının sayısı olarak belirlenir. |
| **DR-11 Count of Current Roles** | “reasoning” kaydının “count of current roles” alanı, “reasoning” kaydıyla ilişkili, “current” olan “role records” kayıtlarının sayısı olarak belirlenir. |
| **DR-12 Count of Other Facts** | “reasoning” kaydının “count of other facts” alanı, “reasoning” kaydıyla ilişkili “other facts” kayıtlarının sayısı olarak belirlenir. |
| **DR-13 Count of Stated Ancestries** | “reasoning” kaydının “count of stated ancestries” alanı, “reasoning” kaydıyla ilişkili, “stated” olan “ancestries” kayıtlarının sayısı olarak belirlenir. |
| **DR-14 Count of Stated Facts** | “reasoning” kaydının “count of stated facts” alanı, “count of stated parent of” alanı artı “count of stated child of” alanı artı “count of stated marriages” alanı artı “count of stated friendships” alanı artı “count of stated enrollments” alanı artı “count of stated ancestries” alanı artı “count of stated individual facts” alanı artı “count of current grade levels” alanı artı “count of current roles” alanı artı “count of other facts” alanı olarak hesaplanır. |
| **DR-15 Count of Child of Conclusions** | “reasoning” kaydının “count of child of conclusions” alanı, “reasoning” kaydıyla ilişkili, “child of is concluded” olarak işaretli olan “parenthoods” kayıtlarının sayısı olarak belirlenir. |
| **DR-16 Count of Parent of Conclusions** | “reasoning” kaydının “count of parent of conclusions” alanı, “reasoning” kaydıyla ilişkili, “parent of is concluded” olarak işaretli olan “parenthoods” kayıtlarının sayısı olarak belirlenir. |
| **DR-17 Count of Mirrored Marriages** | “reasoning” kaydının “count of mirrored marriages” alanı, “reasoning” kaydıyla ilişkili, “mirror is concluded” olarak işaretli olan “marriages” kayıtlarının sayısı olarak belirlenir. |
| **DR-18 Count of Mirrored Friendships** | “reasoning” kaydının “count of mirrored friendships” alanı, “reasoning” kaydıyla ilişkili, “mirror is concluded” olarak işaretli olan “friendships” kayıtlarının sayısı olarak belirlenir. |
| **DR-19 Count of Mirrored Other Facts** | “reasoning” kaydının “count of mirrored other facts” alanı, “reasoning” kaydıyla ilişkili, “mirror is concluded” olarak işaretli olan “other facts” kayıtlarının sayısı olarak belirlenir. |
| **DR-20 Count of Grandparent Conclusions** | “reasoning” kaydının “count of grandparent conclusions” alanı, “reasoning” kaydıyla ilişkili, “concluded” olan “grandparenthoods” kayıtlarının sayısı olarak belirlenir. |
| **DR-21 Count of Person Conclusions** | “reasoning” kaydının “count of person conclusions” alanı, “reasoning” kaydıyla ilişkili, “person concluded” olan “individuals” kayıtlarının sayısı olarak belirlenir. |
| **DR-22 Count of Student Conclusions** | “reasoning” kaydının “count of student conclusions” alanı, “reasoning” kaydıyla ilişkili, “student concluded” olan “individuals” kayıtlarının sayısı olarak belirlenir. |
| **DR-23 Count of School Conclusions** | “reasoning” kaydının “count of school conclusions” alanı, “reasoning” kaydıyla ilişkili, “school concluded” olan “individuals” kayıtlarının sayısı olarak belirlenir. |
| **DR-24 Count of Ancestors From Parenthoods** | “reasoning” kaydının “count of ancestors from parenthoods” alanı, “reasoning” kaydıyla ilişkili, “concluded from parenthood” olan “ancestries” kayıtlarının sayısı olarak belirlenir. |
| **DR-25 Count of Ancestors Through Others** | “reasoning” kaydının “count of ancestors through others” alanı, “reasoning” kaydıyla ilişkili, “concluded through others” olan “ancestries” kayıtlarının sayısı olarak belirlenir. |
| **DR-26 Count of Conclusions** | “reasoning” kaydının “count of conclusions” alanı, “count of child of conclusions” alanı artı “count of parent of conclusions” alanı artı “count of mirrored marriages” alanı artı “count of mirrored friendships” alanı artı “count of grandparent conclusions” alanı artı “count of ancestors from parenthoods” alanı artı “count of ancestors through others” alanı artı “count of person conclusions” alanı artı “count of student conclusions” alanı artı “count of school conclusions” alanı artı “count of mirrored other facts” alanı olarak hesaplanır. |
| **DR-27 Count of Contradictions** | “reasoning” kaydının “count of contradictions” alanı, “reasoning” kaydıyla ilişkili, “contradiction” olan “parenthoods” kayıtlarının sayısı olarak belirlenir. |
| **DR-28 Count of Person Schools** | “reasoning” kaydının “count of person schools” alanı, “reasoning” kaydıyla ilişkili, “person and school” olan “individuals” kayıtlarının sayısı olarak belirlenir. |
| **DR-29 Count of Axiom Violations** | “reasoning” kaydının “count of axiom violations” alanı, “count of self parenthoods” alanı artı “count of reversed parenthoods” alanı artı “count of self marriages” alanı artı “count of self friendships” alanı artı “count of person schools” alanı olarak hesaplanır. |
| **DR-30 Count of Self Friendships** | “reasoning” kaydının “count of self friendships” alanı, “reasoning” kaydıyla ilişkili, “self link” olan “friendships” kayıtlarının sayısı olarak belirlenir. |
| **DR-31 Count of Self Marriages** | “reasoning” kaydının “count of self marriages” alanı, “reasoning” kaydıyla ilişkili, “self link” olan “marriages” kayıtlarının sayısı olarak belirlenir. |
| **DR-32 Count of Reversed Parenthoods** | “reasoning” kaydının “count of reversed parenthoods” alanı, “reasoning” kaydıyla ilişkili, “reversed” olan “parenthoods” kayıtlarının sayısı olarak belirlenir. |
| **DR-33 Count of Self Parenthoods** | “reasoning” kaydının “count of self parenthoods” alanı, “reasoning” kaydıyla ilişkili, “self link” olan “parenthoods” kayıtlarının sayısı olarak belirlenir. |
| **DR-34 Count of Big Schools** | “reasoning” kaydının “count of big schools” alanı, “reasoning” kaydıyla ilişkili, “big school” olan “individuals” kayıtlarının sayısı olarak belirlenir. |
| **DR-35 Is Consistent** | “reasoning” kaydı, “count of contradictions” alanı 0 değerine eşit ve “count of axiom violations” alanı 0 değerine eşit ise “consistent” sayılır. |
| **DR-36 Count of Pending Ancestries** | “reasoning” kaydının “count of pending ancestries” alanı, “reasoning” kaydıyla ilişkili, “pending” olan “ancestries” kayıtlarının sayısı olarak belirlenir. |
| **DR-37 Count of Defined Grandparent** | “reasoning” kaydının “count of defined grandparent” alanı, “reasoning” kaydıyla ilişkili “property definitions” kayıtları üzerinden hesaplanan toplam “grandparent defined unit” değeri olarak belirlenir. |
| **DR-38 Grandparent is Defined** | “reasoning” kaydı, “count of defined grandparent” alanı 0 değerinden büyük ise “grandparent is defined” olarak işaretlenir. |
| **DR-39 Count of Defined Ancestor** | “reasoning” kaydının “count of defined ancestor” alanı, “reasoning” kaydıyla ilişkili “property definitions” kayıtları üzerinden hesaplanan toplam “ancestor defined unit” değeri olarak belirlenir. |
| **DR-40 Ancestor is Defined** | “reasoning” kaydı, “count of defined ancestor” alanı 0 değerinden büyük ise “ancestor is defined” olarak işaretlenir. |
| **DR-41 Is Complete** | “reasoning” kaydı, “count of pending ancestries” alanı 0 değerine eşit ise “complete” sayılır. |
| **DR-42 Summary** | “reasoning” kaydının “summary” alanı, “count of stated facts” alanı, ardından “ stated facts, ”, ardından “count of conclusions” alanı, ardından “ conclusions, ”, ardından “count of contradictions” alanı, ardından “ contradictions” olarak hesaplanır. |
| **DR-43 Name** | “portrait” kaydının “name” alanı, “display name” alanı ile aynı değeri taşır. |
| **DR-44 Name** | “individual” kaydının “name” alanı, “label” alanı ile aynı değeri taşır. |
| **DR-45 Portrait Image** | “individual” kaydının “portrait image” alanı, “portrait” alanı üzerinden bağlı kayıttan alınır. |
| **DR-46 Portrait Name** | “individual” kaydının “portrait name” alanı, “portrait” alanı üzerinden bağlı kaydın “display name” alanından alınır. |
| **DR-47 Portrait Page** | “individual” kaydının “portrait page” alanı, “portrait” alanı üzerinden bağlı kayıttan alınır. |
| **DR-48 Symmetric is on** | “individual” kaydının “symmetric is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-49 Domain Range is on** | “individual” kaydının “domain range is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-50 Subclass is on** | “individual” kaydının “subclass is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-51 Has Age** | “individual” kaydı, “age” alanı boş değil ise “age” sahibi sayılır. |
| **DR-52 Stated Fact Count** | “individual” kaydının “stated fact count” alanı, (“asserted person” bayrağı etkin, “asserted student” bayrağı etkin, “asserted school” bayrağı etkin ve “age” bayrağı etkin) koşullarından sağlananların sayısı olarak hesaplanır. |
| **DR-53 Count of Grade Level Records** | “individual” kaydının “count of grade level records” alanı, “individual” kaydıyla ilişkili “grade level records” kayıtlarının sayısı olarak belirlenir. |
| **DR-54 Latest Grade Level Seq** | “individual” kaydının “latest grade level seq” alanı, “individual” kaydıyla ilişkili “grade level records” kayıtları üzerinden hesaplanan en büyük “stated seq” değeri olarak belirlenir. |
| **DR-55 Latest Grade Level Record** | “individual” kaydının “latest grade level record” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “count of grade level records” alanı 0 değerinden büyük ise “individual ID”, ardından “|hasGradeLevel|”, ardından “latest grade level seq” alanı;<br>2. diğer tüm durumlarda boş metin. |
| **DR-56 Has Grade Level** | “individual” kaydının “has grade level” alanı, “latest grade level record” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-57 Current Grade Level Record** | “individual” kaydının “current grade level record” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “grade level” bayrağı etkin ise “latest grade level record” alanı;<br>2. diğer tüm durumlarda boş metin. |
| **DR-58 Grade Level** | “individual” kaydının “grade level” alanı, “current grade level record” alanı üzerinden bağlı kayıttan alınır. |
| **DR-59 Count of Role Records** | “individual” kaydının “count of role records” alanı, “individual” kaydıyla ilişkili “role records” kayıtlarının sayısı olarak belirlenir. |
| **DR-60 Latest Role Seq** | “individual” kaydının “latest role seq” alanı, “individual” kaydıyla ilişkili “role records” kayıtları üzerinden hesaplanan en büyük “stated seq” değeri olarak belirlenir. |
| **DR-61 Latest Role Record** | “individual” kaydının “latest role record” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “count of role records” alanı 0 değerinden büyük ise “individual ID”, ardından “|hasRole|”, ardından “latest role seq” alanı;<br>2. diğer tüm durumlarda boş metin. |
| **DR-62 Has Role** | “individual” kaydının “has role” alanı, “latest role record” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-63 Current Role Record** | “individual” kaydının “current role record” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “role” bayrağı etkin ise “latest role record” alanı;<br>2. diğer tüm durumlarda boş metin. |
| **DR-64 Role** | “individual” kaydının “role” alanı, “current role record” alanı üzerinden bağlı kayıttan alınır. |
| **DR-65 School Count** | “individual” kaydının “school count” alanı, “individual” kaydıyla ilişkili “enrollments” kayıtlarının sayısı olarak belirlenir. |
| **DR-66 Student Count** | “individual” kaydının “student count” alanı, “individual” kaydıyla ilişkili “enrollments” kayıtlarının sayısı olarak belirlenir. |
| **DR-67 Has Student Evidence** | “individual” kaydı, “school count” alanı 0 değerinden büyük, “grade level” bayrağı etkin veya “role” bayrağı etkin ise “student evidence” sahibi sayılır. |
| **DR-68 Is Student by Domain** | “individual” kaydı, “domain range is on” bayrağı etkin ve “student evidence” bayrağı etkin ise “student by domain” sayılır. |
| **DR-69 Is Student** | “individual” kaydı, “asserted student” bayrağı etkin veya “student by domain” bayrağı etkin ise “student” sayılır. |
| **DR-70 Is Student Concluded** | “individual” kaydı, “student by domain” bayrağı etkin ve “asserted student” bayrağı etkin değil ise “student concluded” sayılır. |
| **DR-71 Is Person by Subclass** | “individual” kaydı, “subclass is on” bayrağı etkin ve “student” bayrağı etkin ise “person by subclass” sayılır. |
| **DR-72 Is Person** | “individual” kaydı, “asserted person” bayrağı etkin veya “person by subclass” bayrağı etkin ise “person” sayılır. |
| **DR-73 Is Person Concluded** | “individual” kaydı, “person by subclass” bayrağı etkin ve “asserted person” bayrağı etkin değil ise “person concluded” sayılır. |
| **DR-74 Is School by Range** | “individual” kaydı, “domain range is on” bayrağı etkin ve “student count” alanı 0 değerinden büyük ise “school by range” sayılır. |
| **DR-75 Is School** | “individual” kaydı, “asserted school” bayrağı etkin veya “school by range” bayrağı etkin ise “school” sayılır. |
| **DR-76 Is School Concluded** | “individual” kaydı, “school by range” bayrağı etkin ve “asserted school” bayrağı etkin değil ise “school concluded” sayılır. |
| **DR-77 Classes** | “individual” kaydının “classes” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “person” bayrağı etkin ise “student” bayrağı etkin ise “school” bayrağı etkin ise “Person, Student, School”, diğer tüm durumlarda “Person, Student”, diğer tüm durumlarda “school” bayrağı etkin ise “Person, School”, diğer tüm durumlarda “Person”;<br>2. “student” bayrağı etkin ise “school” bayrağı etkin ise “Student, School”, diğer tüm durumlarda “Student”;<br>3. “school” bayrağı etkin ise “School”;<br>4. diğer tüm durumlarda boş metin. |
| **DR-78 Child Count** | “individual” kaydının “child count” alanı, “individual” kaydıyla ilişkili, “parent of holds” olarak işaretli olan “parenthoods” kayıtlarının sayısı olarak belirlenir. |
| **DR-79 Parent Count** | “individual” kaydının “parent count” alanı, “individual” kaydıyla ilişkili, “child of holds” olarak işaretli olan “parenthoods” kayıtlarının sayısı olarak belirlenir. |
| **DR-80 Grandchild Count** | “individual” kaydının “grandchild count” alanı, “individual” kaydıyla ilişkili, “concluded” olan “grandparenthoods” kayıtlarının sayısı olarak belirlenir. |
| **DR-81 Grandparent Count** | “individual” kaydının “grandparent count” alanı, “individual” kaydıyla ilişkili, “concluded” olan “grandparenthoods” kayıtlarının sayısı olarak belirlenir. |
| **DR-82 Descendant Count** | “individual” kaydının “descendant count” alanı, “individual” kaydıyla ilişkili, “holds” koşulunu sağlayan “ancestries” kayıtlarının sayısı olarak belirlenir. |
| **DR-83 Ancestor Count** | “individual” kaydının “ancestor count” alanı, “individual” kaydıyla ilişkili, “holds” koşulunu sağlayan “ancestries” kayıtlarının sayısı olarak belirlenir. |
| **DR-84 Stated Spouse Count** | “individual” kaydının “stated spouse count” alanı, “individual” kaydıyla ilişkili “marriages” kayıtlarının sayısı olarak belirlenir. |
| **DR-85 Mirrored Spouse Count** | “individual” kaydının “mirrored spouse count” alanı, “individual” kaydıyla ilişkili, “mirror is concluded” olarak işaretli olan “marriages” kayıtlarının sayısı olarak belirlenir. |
| **DR-86 Spouse Count** | “individual” kaydının “spouse count” alanı, “stated spouse count” alanı artı “mirrored spouse count” alanı olarak hesaplanır. |
| **DR-87 Stated Friend Count** | “individual” kaydının “stated friend count” alanı, “individual” kaydıyla ilişkili “friendships” kayıtlarının sayısı olarak belirlenir. |
| **DR-88 Mirrored Friend Count** | “individual” kaydının “mirrored friend count” alanı, “individual” kaydıyla ilişkili, “mirror is concluded” olarak işaretli olan “friendships” kayıtlarının sayısı olarak belirlenir. |
| **DR-89 Friend Count** | “individual” kaydının “friend count” alanı, “stated friend count” alanı artı “mirrored friend count” alanı olarak hesaplanır. |
| **DR-90 Big School Min Size** | “individual” kaydının “big school min size” alanı, “reasoning” alanı üzerinden bağlı kayıttan alınır. |
| **DR-91 Is Big School** | “individual” kaydı, “school” bayrağı etkin ve “student count” alanı en az “big school min size” alanı değerinde ise “big school” sayılır. |
| **DR-92 Is Empty Building** | “individual” kaydı, “school” bayrağı etkin ve “student count” alanı 0 değerine eşit ise “empty building” sayılır. |
| **DR-93 Big School Enrollment Count** | “individual” kaydının “big school enrollment count” alanı, “individual” kaydıyla ilişkili, “school is big” olarak işaretli olan “enrollments” kayıtlarının sayısı olarak belirlenir. |
| **DR-94 Attends Big School** | “individual” kaydı, “big school enrollment count” alanı 0 değerinden büyük ise “attends big school” koşulunu sağlamış sayılır. |
| **DR-95 Is Person and School** | “individual” kaydı, (“person” bayrağı etkin veya “student” bayrağı etkin) ve “school” bayrağı etkin ise “person and school” sayılır. |
| **DR-96 Name** | “parenthood” kaydının “name” alanı, “parent label” alanı, ardından “ is parent of ”, ardından “child label” alanı olarak hesaplanır. |
| **DR-97 Parent Label** | “parenthood” kaydının “parent label” alanı, “parent” alanı üzerinden bağlı kayıttan alınır. |
| **DR-98 Child Label** | “parenthood” kaydının “child label” alanı, “child” alanı üzerinden bağlı kayıttan alınır. |
| **DR-99 Inverse is on** | “parenthood” kaydının “inverse is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-100 Symmetric is on** | “parenthood” kaydının “symmetric is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-101 Disjoint is on** | “parenthood” kaydının “disjoint is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-102 Parent of Holds** | “parenthood” kaydı, “stated as parent of” bayrağı etkin veya (“inverse is on” bayrağı etkin ve “stated as child of” bayrağı etkin) ise “parent of holds” olarak işaretlenir. |
| **DR-103 Child of Holds** | “parenthood” kaydı, “stated as child of” bayrağı etkin veya (“inverse is on” bayrağı etkin ve “stated as parent of” bayrağı etkin) ise “child of holds” olarak işaretlenir. |
| **DR-104 Parent of is Concluded** | “parenthood” kaydı, “parent of holds” bayrağı etkin ve “stated as parent of” bayrağı etkin değil ise “parent of is concluded” olarak işaretlenir. |
| **DR-105 Child of is Concluded** | “parenthood” kaydı, “child of holds” bayrağı etkin ve “stated as child of” bayrağı etkin değil ise “child of is concluded” olarak işaretlenir. |
| **DR-106 Parent Child Key** | “parenthood” kaydının “parent child key” alanı, “parent” alanı, ardından “|”, ardından “child” alanı olarak hesaplanır. |
| **DR-107 Child Parent Key** | “parenthood” kaydının “child parent key” alanı, “child” alanı, ardından “|”, ardından “parent” alanı olarak hesaplanır. |
| **DR-108 Spouse As Stated Count** | “parenthood” kaydının “spouse as stated count” alanı, “parenthood” kaydıyla ilişkili “marriages” kayıtlarının sayısı olarak belirlenir. |
| **DR-109 Spouse As Mirrored Count** | “parenthood” kaydının “spouse as mirrored count” alanı, “parenthood” kaydıyla ilişkili “marriages” kayıtlarının sayısı olarak belirlenir. |
| **DR-110 Parent is Spouse of Child** | “parenthood” kaydı, “spouse as stated count” alanı 0 değerinden büyük veya (“symmetric is on” bayrağı etkin ve “spouse as mirrored count” alanı 0 değerinden büyük) ise “parent is spouse of child” olarak işaretlenir. |
| **DR-111 Is Contradiction** | “parenthood” kaydı, “disjoint is on” bayrağı etkin, “parent of holds” bayrağı etkin ve “parent is spouse of child” bayrağı etkin ise “contradiction” sayılır. |
| **DR-112 Is Self Link** | “parenthood” kaydı, “parent of holds” bayrağı etkin ve “parent” alanı “child” alanı değerine eşit ise “self link” sayılır. |
| **DR-113 Reverse Row Count** | “parenthood” kaydının “reverse row count” alanı, “parenthood” kaydıyla ilişkili, “parent of holds” olarak işaretli olan “parenthoods” kayıtlarının sayısı olarak belirlenir. |
| **DR-114 Is Reversed** | “parenthood” kaydı, “parent of holds” bayrağı etkin, “reverse row count” alanı 0 değerinden büyük ve “parent” alanı “child” alanı değerine eşit değil ise “reversed” sayılır. |
| **DR-115 Name** | “marriage” kaydının “name” alanı, “partner a label” alanı, ardından “ is spouse of ”, ardından “partner b label” alanı olarak hesaplanır. |
| **DR-116 Partner a Label** | “marriage” kaydının “partner a label” alanı, “partner a” alanı üzerinden bağlı kayıttan alınır. |
| **DR-117 Partner B Label** | “marriage” kaydının “partner b label” alanı, “partner b” alanı üzerinden bağlı kayıttan alınır. |
| **DR-118 Symmetric is on** | “marriage” kaydının “symmetric is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-119 Pair Key** | “marriage” kaydının “pair key” alanı, “partner a” alanı, ardından “|”, ardından “partner b” alanı olarak hesaplanır. |
| **DR-120 Reverse Key** | “marriage” kaydının “reverse key” alanı, “partner b” alanı, ardından “|”, ardından “partner a” alanı olarak hesaplanır. |
| **DR-121 Reverse Stated Count** | “marriage” kaydının “reverse stated count” alanı, “marriage” kaydıyla ilişkili “marriages” kayıtlarının sayısı olarak belirlenir. |
| **DR-122 Reverse is Stated** | “marriage” kaydı, “reverse stated count” alanı 0 değerinden büyük ise “reverse is stated” olarak işaretlenir. |
| **DR-123 Mirror is Concluded** | “marriage” kaydı, “symmetric is on” bayrağı etkin ve “reverse is stated” bayrağı etkin değil ise “mirror is concluded” olarak işaretlenir. |
| **DR-124 Is Self Link** | “marriage” kaydı, “partner a” alanı “partner b” alanı değerine eşit ise “self link” sayılır. |
| **DR-125 Name** | “friendship” kaydının “name” alanı, “friend a label” alanı, ardından “ is friend of ”, ardından “friend b label” alanı olarak hesaplanır. |
| **DR-126 Friend a Label** | “friendship” kaydının “friend a label” alanı, “friend a” alanı üzerinden bağlı kayıttan alınır. |
| **DR-127 Friend B Label** | “friendship” kaydının “friend b label” alanı, “friend b” alanı üzerinden bağlı kayıttan alınır. |
| **DR-128 Symmetric is on** | “friendship” kaydının “symmetric is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-129 Pair Key** | “friendship” kaydının “pair key” alanı, “friend a” alanı, ardından “|”, ardından “friend b” alanı olarak hesaplanır. |
| **DR-130 Reverse Key** | “friendship” kaydının “reverse key” alanı, “friend b” alanı, ardından “|”, ardından “friend a” alanı olarak hesaplanır. |
| **DR-131 Reverse Stated Count** | “friendship” kaydının “reverse stated count” alanı, “friendship” kaydıyla ilişkili “friendships” kayıtlarının sayısı olarak belirlenir. |
| **DR-132 Reverse is Stated** | “friendship” kaydı, “reverse stated count” alanı 0 değerinden büyük ise “reverse is stated” olarak işaretlenir. |
| **DR-133 Mirror is Concluded** | “friendship” kaydı, “symmetric is on” bayrağı etkin ve “reverse is stated” bayrağı etkin değil ise “mirror is concluded” olarak işaretlenir. |
| **DR-134 Is Self Link** | “friendship” kaydı, “friend a” alanı “friend b” alanı değerine eşit ise “self link” sayılır. |
| **DR-135 Name** | “enrollment” kaydının “name” alanı, “student label” alanı, ardından “ attends ”, ardından “school label” alanı olarak hesaplanır. |
| **DR-136 Student Label** | “enrollment” kaydının “student label” alanı, “student” alanı üzerinden bağlı kayıttan alınır. |
| **DR-137 School Label** | “enrollment” kaydının “school label” alanı, “school” alanı üzerinden bağlı kayıttan alınır. |
| **DR-138 School is Big** | “enrollment” kaydının “school is big” alanı, “school” alanı üzerinden bağlı kayıt “big school” ise doğrudur. |
| **DR-139 Name** | “grandparenthood” kaydının “name” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “links” bayrağı etkin ise “grandparent label” alanı, ardından “ is grandparent of ”, ardından “grandchild label” alanı;<br>2. diğer tüm durumlarda “(”, ardından “upper link” alanı, ardından “ does not lead to ”, ardından “lower link” alanı, ardından “)”. |
| **DR-140 Grandparent** | “grandparenthood” kaydının “grandparent” alanı, “upper link” alanı üzerinden bağlı kayıttan alınır. |
| **DR-141 Upper Child** | “grandparenthood” kaydının “upper child” alanı, “upper link” alanı üzerinden bağlı kayıttan alınır. |
| **DR-142 Lower Parent** | “grandparenthood” kaydının “lower parent” alanı, “lower link” alanı üzerinden bağlı kayıttan alınır. |
| **DR-143 Grandchild** | “grandparenthood” kaydının “grandchild” alanı, “lower link” alanı üzerinden bağlı kayıttan alınır. |
| **DR-144 Grandparent Label** | “grandparenthood” kaydının “grandparent label” alanı, “upper link” alanı üzerinden bağlı kayıttan alınır. |
| **DR-145 Grandchild Label** | “grandparenthood” kaydının “grandchild label” alanı, “lower link” alanı üzerinden bağlı kayıttan alınır. |
| **DR-146 Upper Holds** | “grandparenthood” kaydının “upper holds” alanı, “upper link” alanı üzerinden bağlı kayıt “parent of holds” olarak işaretli ise doğrudur. |
| **DR-147 Lower Holds** | “grandparenthood” kaydının “lower holds” alanı, “lower link” alanı üzerinden bağlı kayıt “parent of holds” olarak işaretli ise doğrudur. |
| **DR-148 Links** | “grandparenthood” kaydı, “upper child” alanı “lower parent” alanı değerine eşit ve “grandparent” alanı “grandchild” alanı değerine eşit değil ise “links” koşulunu sağlamış sayılır. |
| **DR-149 Chain is on** | “grandparenthood” kaydının “chain is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-150 Grandparent is Defined** | “grandparenthood” kaydının “grandparent is defined” alanı, “reasoning” alanı üzerinden bağlı kayıt “defined” ise doğrudur. |
| **DR-151 Holds** | “grandparenthood” kaydı, “links” bayrağı etkin, “chain is on” bayrağı etkin, “grandparent is defined” bayrağı etkin, “upper holds” bayrağı etkin ve “lower holds” bayrağı etkin ise “holds” koşulunu sağlamış sayılır. |
| **DR-152 Holds Unit** | “grandparenthood” kaydının “holds unit” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “holds” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-153 Pair Key** | “grandparenthood” kaydının “pair key” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “links” bayrağı etkin ise “grandparent” alanı, ardından “|isGrandparentOf|”, ardından “grandchild” alanı;<br>2. diğer tüm durumlarda boş metin. |
| **DR-154 First Holding Path** | “grandparenthood” kaydının “first holding path” alanı, “grandparenthood” kaydıyla ilişkili, “holds unit” koşulunu sağlayan “grandparenthoods” kayıtları üzerinden hesaplanan en küçük “path number” değeri olarak belirlenir. |
| **DR-155 Is Concluded** | “grandparenthood” kaydı, “holds” bayrağı etkin ve “path number” alanı “first holding path” alanı değerine eşit ise “concluded” sayılır. |
| **DR-156 Name** | “ancestry” kaydının “name” alanı, “ancestor label” alanı, ardından “ is ancestor of ”, ardından “descendant label” alanı olarak hesaplanır. |
| **DR-157 Ancestor Label** | “ancestry” kaydının “ancestor label” alanı, “ancestor” alanı üzerinden bağlı kayıttan alınır. |
| **DR-158 Descendant Label** | “ancestry” kaydının “descendant label” alanı, “descendant” alanı üzerinden bağlı kayıttan alınır. |
| **DR-159 Subproperty is on** | “ancestry” kaydının “subproperty is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-160 Ancestor is Defined** | “ancestry” kaydının “ancestor is defined” alanı, “reasoning” alanı üzerinden bağlı kayıt “defined” ise doğrudur. |
| **DR-161 Pair Key** | “ancestry” kaydının “pair key” alanı, “ancestor” alanı, ardından “|”, ardından “descendant” alanı olarak hesaplanır. |
| **DR-162 Holding Parenthood Count** | “ancestry” kaydının “holding parenthood count” alanı, “ancestry” kaydıyla ilişkili, “parent of holds” olarak işaretli olan “parenthoods” kayıtlarının sayısı olarak belirlenir. |
| **DR-163 Follows From Parenthood** | “ancestry” kaydı, “subproperty is on” bayrağı etkin, “ancestor is defined” bayrağı etkin ve “holding parenthood count” alanı 0 değerinden büyük ise “follows from parenthood” koşulunu sağlamış sayılır. |
| **DR-164 Holds Directly** | “ancestry” kaydı, “stated” bayrağı etkin veya “follows from parenthood” bayrağı etkin ise “holds directly” koşulunu sağlamış sayılır. |
| **DR-165 Count of Paths in Round1** | “ancestry” kaydının “count of paths in round1” alanı, “ancestry” kaydıyla ilişkili “ancestry paths” kayıtları üzerinden hesaplanan toplam “fires in round1 unit” değeri olarak belirlenir. |
| **DR-166 Holds After Round1** | “ancestry” kaydı, “holds directly” bayrağı etkin veya “count of paths in round1” alanı 0 değerinden büyük ise “holds after round1” koşulunu sağlamış sayılır. |
| **DR-167 Count of Paths in Round2** | “ancestry” kaydının “count of paths in round2” alanı, “ancestry” kaydıyla ilişkili “ancestry paths” kayıtları üzerinden hesaplanan toplam “fires in round2 unit” değeri olarak belirlenir. |
| **DR-168 Holds After Round2** | “ancestry” kaydı, “holds after round1” bayrağı etkin veya “count of paths in round2” alanı 0 değerinden büyük ise “holds after round2” koşulunu sağlamış sayılır. |
| **DR-169 Count of Paths in Round3** | “ancestry” kaydının “count of paths in round3” alanı, “ancestry” kaydıyla ilişkili “ancestry paths” kayıtları üzerinden hesaplanan toplam “fires in round3 unit” değeri olarak belirlenir. |
| **DR-170 Holds After Round3** | “ancestry” kaydı, “holds after round2” bayrağı etkin veya “count of paths in round3” alanı 0 değerinden büyük ise “holds after round3” koşulunu sağlamış sayılır. |
| **DR-171 Holds** | “ancestry” kaydı, yalnızca “ancestry” kaydı “holds after round3” koşulunu sağlamış sayılır ise “holds” koşulunu sağlamış sayılır. |
| **DR-172 Is Concluded** | “ancestry” kaydı, “holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “concluded” sayılır. |
| **DR-173 Is Concluded From Parenthood** | “ancestry” kaydı, “concluded” bayrağı etkin ve “follows from parenthood” bayrağı etkin ise “concluded from parenthood” sayılır. |
| **DR-174 Is Concluded Through Others** | “ancestry” kaydı, “concluded” bayrağı etkin ve “follows from parenthood” bayrağı etkin değil ise “concluded through others” sayılır. |
| **DR-175 Count of Pending Paths** | “ancestry” kaydının “count of pending paths” alanı, “ancestry” kaydıyla ilişkili “ancestry paths” kayıtları üzerinden hesaplanan toplam “pending unit” değeri olarak belirlenir. |
| **DR-176 Is Pending** | “ancestry” kaydı, “count of pending paths” alanı 0 değerinden büyük ise “pending” sayılır. |
| **DR-177 Name** | “ancestry path” kaydının “name” alanı, “ancestor label” alanı, ardından “ is ancestor of ”, ardından “descendant label” alanı, ardından “ through ”, ardından “middle label” alanı olarak hesaplanır. |
| **DR-178 Ancestor Label** | “ancestry path” kaydının “ancestor label” alanı, “upper” alanı üzerinden bağlı kayıttan alınır. |
| **DR-179 Middle Label** | “ancestry path” kaydının “middle label” alanı, “upper” alanı üzerinden bağlı kaydın “descendant label” alanından alınır. |
| **DR-180 Descendant Label** | “ancestry path” kaydının “descendant label” alanı, “lower” alanı üzerinden bağlı kayıttan alınır. |
| **DR-181 Transitive is on** | “ancestry path” kaydının “transitive is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-182 Upper Holds Directly** | “ancestry path” kaydının “upper holds directly” alanı, “upper” alanı üzerinden bağlı kayıt “holds directly” olarak işaretli ise doğrudur. |
| **DR-183 Lower Holds Directly** | “ancestry path” kaydının “lower holds directly” alanı, “lower” alanı üzerinden bağlı kayıt “holds directly” olarak işaretli ise doğrudur. |
| **DR-184 Upper Holds After Round1** | “ancestry path” kaydının “upper holds after round1” alanı, “upper” alanı üzerinden bağlı kayıt “holds after round1” olarak işaretli ise doğrudur. |
| **DR-185 Lower Holds After Round1** | “ancestry path” kaydının “lower holds after round1” alanı, “lower” alanı üzerinden bağlı kayıt “holds after round1” olarak işaretli ise doğrudur. |
| **DR-186 Upper Holds After Round2** | “ancestry path” kaydının “upper holds after round2” alanı, “upper” alanı üzerinden bağlı kayıt “holds after round2” olarak işaretli ise doğrudur. |
| **DR-187 Lower Holds After Round2** | “ancestry path” kaydının “lower holds after round2” alanı, “lower” alanı üzerinden bağlı kayıt “holds after round2” olarak işaretli ise doğrudur. |
| **DR-188 Upper Holds** | “ancestry path” kaydının “upper holds” alanı, “upper” alanı üzerinden bağlı kayıt “holds” olarak işaretli ise doğrudur. |
| **DR-189 Lower Holds** | “ancestry path” kaydının “lower holds” alanı, “lower” alanı üzerinden bağlı kayıt “holds” olarak işaretli ise doğrudur. |
| **DR-190 Whole Holds** | “ancestry path” kaydının “whole holds” alanı, “whole” alanı üzerinden bağlı kayıt “holds” olarak işaretli ise doğrudur. |
| **DR-191 Fires in Round1 Unit** | “ancestry path” kaydının “fires in round1 unit” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “transitive is on” bayrağı etkin, “upper holds directly” bayrağı etkin ve “lower holds directly” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-192 Fires in Round2 Unit** | “ancestry path” kaydının “fires in round2 unit” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “transitive is on” bayrağı etkin, “upper holds after round1” bayrağı etkin ve “lower holds after round1” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-193 Fires in Round3 Unit** | “ancestry path” kaydının “fires in round3 unit” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “transitive is on” bayrağı etkin, “upper holds after round2” bayrağı etkin ve “lower holds after round2” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-194 Pending Unit** | “ancestry path” kaydının “pending unit” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “transitive is on” bayrağı etkin, “upper holds” bayrağı etkin, “lower holds” bayrağı etkin ve “whole holds” bayrağı etkin değil ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-195 Name** | “grade level record” kaydının “name” alanı, “individual label” alanı, ardından “ has grade level ”, ardından “grade level” alanı olarak hesaplanır. |
| **DR-196 Individual Label** | “grade level record” kaydının “individual label” alanı, “individual” alanı üzerinden bağlı kayıttan alınır. |
| **DR-197 Individual Latest Seq** | “grade level record” kaydının “individual latest seq” alanı, “individual” alanı üzerinden bağlı kaydın “latest grade level seq” alanından alınır. |
| **DR-198 Is Current** | “grade level record” kaydı, “on” bayrağı etkin ve “stated seq” alanı “individual latest seq” alanı değerine eşit ise “current” sayılır. |
| **DR-199 Name** | “role record” kaydının “name” alanı, “individual label” alanı, ardından “ has role ”, ardından “role” alanı olarak hesaplanır. |
| **DR-200 Individual Label** | “role record” kaydının “individual label” alanı, “individual” alanı üzerinden bağlı kayıttan alınır. |
| **DR-201 Individual Latest Seq** | “role record” kaydının “individual latest seq” alanı, “individual” alanı üzerinden bağlı kaydın “latest role seq” alanından alınır. |
| **DR-202 Is Current** | “role record” kaydı, “on” bayrağı etkin ve “stated seq” alanı “individual latest seq” alanı değerine eşit ise “current” sayılır. |
| **DR-203 Name** | “other fact” kaydının “name” alanı, “subject” alanı, ardından bir boşluk, ardından “property” alanı, ardından bir boşluk, ardından “object text” alanı olarak hesaplanır. |
| **DR-204 Symmetric is on** | “other fact” kaydının “symmetric is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-205 Property is Symmetric** | “other fact” kaydının “property is symmetric” alanı, “property” alanı üzerinden bağlı kayıt “symmetric” ise doğrudur. |
| **DR-206 Property is Individual** | “other fact” kaydının “property is individual” alanı, “property” alanı üzerinden bağlı kayıt “individual” ise doğrudur. |
| **DR-207 Pair Key** | “other fact” kaydının “pair key” alanı, “property” alanı, ardından “|”, ardından “subject” alanı, ardından “|”, ardından “object text” alanı olarak hesaplanır. |
| **DR-208 Reverse Key** | “other fact” kaydının “reverse key” alanı, “property” alanı, ardından “|”, ardından “object text” alanı, ardından “|”, ardından “subject” alanı olarak hesaplanır. |
| **DR-209 Reverse Stated Count** | “other fact” kaydının “reverse stated count” alanı, “other fact” kaydıyla ilişkili “other facts” kayıtlarının sayısı olarak belirlenir. |
| **DR-210 Reverse is Stated** | “other fact” kaydı, “reverse stated count” alanı 0 değerinden büyük ise “reverse is stated” olarak işaretlenir. |
| **DR-211 Mirror is Concluded** | “other fact” kaydı, “symmetric is on” bayrağı etkin, “property is symmetric” bayrağı etkin, “property is individual” bayrağı etkin ve “reverse is stated” bayrağı etkin değil ise “mirror is concluded” olarak işaretlenir. |
| **DR-212 Name** | “other property” kaydının “name” alanı, “label” alanı ile aynı değeri taşır. |
| **DR-213 Value is Individual** | “other property” kaydı, “property kind” alanı “object” değerine eşit ise “value is individual” olarak işaretlenir. |
| **DR-214 Count of Stated Facts** | “other property” kaydının “count of stated facts” alanı, “other property” kaydıyla ilişkili “other facts” kayıtlarının sayısı olarak belirlenir. |
| **DR-215 Name** | “property definition” kaydının “name” alanı, “label” alanı ile aynı değeri taşır. |
| **DR-216 Grandparent Defined Unit** | “property definition” kaydının “grandparent defined unit” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “defined” bayrağı etkin ve “property definition ID” “isGrandparentOf” değerine eşit ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-217 Ancestor Defined Unit** | “property definition” kaydının “ancestor defined unit” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “defined” bayrağı etkin ve “property definition ID” “isAncestorOf” değerine eşit ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-218 Name** | “pick group” kaydının “name” alanı, “label” alanı ile aynı değeri taşır. |
| **DR-219 Name** | “pick link” kaydının “name” alanı, “pick link ID” alanı ile aynı değeri taşır. |
| **DR-220 Name** | “street feature” kaydının “name” alanı, “label” alanı ile aynı değeri taşır. |
| **DR-221 Name** | “street feature group” kaydının “name” alanı, “label” alanı ile aynı değeri taşır. |
| **DR-222 Name** | “fact pattern” kaydının “name” alanı, “fact pattern ID” alanı ile aynı değeri taşır. |
| **DR-223 Name** | “page text” kaydının “name” alanı, “page text ID” alanı ile aynı değeri taşır. |

## 5 Şemaya İzlenebilirlik

_İfade sütunu, kuralın Dokümantasyon gösterimindeki tanımıdır —
kural kitabının sakladığı mantığın aynısı, iş okuru için yazılmış biçimiyle._

| Şema öğesi | Tür | İfade |
|----------------|------|------------|
| **Reasoning.Name** | formül | `Label` |
| **Reasoning.CountOfPeople** | özet | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfSchools** | özet | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedParentOf** | özet | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfStatedChildOf** | özet | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfStatedMarriages** | özet | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfStatedFriendships** | özet | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfStatedEnrollments** | özet | `Count(Enrollments via Reasoning)` |
| **Reasoning.CountOfStatedIndividualFacts** | özet | `Sum(Individuals.StatedFactCount via Reasoning)` |
| **Reasoning.CountOfCurrentGradeLevels** | özet | `Count(GradeLevelRecords via Reasoning)` |
| **Reasoning.CountOfCurrentRoles** | özet | `Count(RoleRecords via Reasoning)` |
| **Reasoning.CountOfOtherFacts** | özet | `Count(OtherFacts via Reasoning)` |
| **Reasoning.CountOfStatedAncestries** | özet | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | formül | `CountOfStatedParentOf + CountOfStatedChildOf + CountOfStatedMarriages + CountOfStatedFriendships + CountOfStatedEnrollments + CountOfStatedAncestries + CountOfStatedIndividualFacts + CountOfCurrentGradeLevels + CountOfCurrentRoles + CountOfOtherFacts` |
| **Reasoning.CountOfChildOfConclusions** | özet | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfParentOfConclusions** | özet | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfMirroredMarriages** | özet | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfMirroredFriendships** | özet | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfMirroredOtherFacts** | özet | `Count(OtherFacts via Reasoning)` |
| **Reasoning.CountOfGrandparentConclusions** | özet | `Count(Grandparenthoods via Reasoning)` |
| **Reasoning.CountOfPersonConclusions** | özet | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStudentConclusions** | özet | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfSchoolConclusions** | özet | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfAncestorsFromParenthoods** | özet | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfAncestorsThroughOthers** | özet | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfConclusions** | formül | `CountOfChildOfConclusions + CountOfParentOfConclusions + CountOfMirroredMarriages + CountOfMirroredFriendships + CountOfGrandparentConclusions + CountOfAncestorsFromParenthoods + CountOfAncestorsThroughOthers + CountOfPersonConclusions + CountOfStudentConclusions + CountOfSchoolConclusions + CountOfMirroredOtherFacts` |
| **Reasoning.CountOfContradictions** | özet | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfPersonSchools** | özet | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfAxiomViolations** | formül | `CountOfSelfParenthoods + CountOfReversedParenthoods + CountOfSelfMarriages + CountOfSelfFriendships + CountOfPersonSchools` |
| **Reasoning.CountOfSelfFriendships** | özet | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfSelfMarriages** | özet | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfReversedParenthoods** | özet | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfSelfParenthoods** | özet | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfBigSchools** | özet | `Count(Individuals via Reasoning)` |
| **Reasoning.IsConsistent** | formül | `And(CountOfContradictions = 0, CountOfAxiomViolations = 0)` |
| **Reasoning.CountOfPendingAncestries** | özet | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfDefinedGrandparent** | özet | `Sum(PropertyDefinitions.GrandparentDefinedUnit via Reasoning)` |
| **Reasoning.GrandparentIsDefined** | formül | `CountOfDefinedGrandparent > 0` |
| **Reasoning.CountOfDefinedAncestor** | özet | `Sum(PropertyDefinitions.AncestorDefinedUnit via Reasoning)` |
| **Reasoning.AncestorIsDefined** | formül | `CountOfDefinedAncestor > 0` |
| **Reasoning.IsComplete** | formül | `CountOfPendingAncestries = 0` |
| **Reasoning.Summary** | formül | `Concat(CountOfStatedFacts, " stated facts, ", CountOfConclusions, " conclusions, ", CountOfContradictions, " contradictions")` |
| **Portraits.Name** | formül | `DisplayName` |
| **Individuals.Name** | formül | `Label` |
| **Individuals.PortraitImage** | arama | `Lookup(Portraits.Image via Portrait)` |
| **Individuals.PortraitName** | arama | `Lookup(Portraits.DisplayName via Portrait)` |
| **Individuals.PortraitPage** | arama | `Lookup(Portraits.Page via Portrait)` |
| **Individuals.SymmetricIsOn** | arama | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Individuals.DomainRangeIsOn** | arama | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.SubclassIsOn** | arama | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.HasAge** | formül | `Age <> ""` |
| **Individuals.StatedFactCount** | formül | `If(IsAssertedPerson, 1, 0) + If(IsAssertedStudent, 1, 0) + If(IsAssertedSchool, 1, 0) + If(HasAge, 1, 0)` |
| **Individuals.CountOfGradeLevelRecords** | özet | `Count(GradeLevelRecords via Individual)` |
| **Individuals.LatestGradeLevelSeq** | özet | `Max(GradeLevelRecords.StatedSeq via Individual)` |
| **Individuals.LatestGradeLevelRecord** | formül | `If(CountOfGradeLevelRecords > 0, Concat(IndividualId, "\|hasGradeLevel\|", LatestGradeLevelSeq), "")` |
| **Individuals.HasGradeLevel** | arama | `Lookup(GradeLevelRecords.IsOn via LatestGradeLevelRecord)` |
| **Individuals.CurrentGradeLevelRecord** | formül | `If(HasGradeLevel, LatestGradeLevelRecord, "")` |
| **Individuals.GradeLevel** | arama | `Lookup(GradeLevelRecords.GradeLevel via CurrentGradeLevelRecord)` |
| **Individuals.CountOfRoleRecords** | özet | `Count(RoleRecords via Individual)` |
| **Individuals.LatestRoleSeq** | özet | `Max(RoleRecords.StatedSeq via Individual)` |
| **Individuals.LatestRoleRecord** | formül | `If(CountOfRoleRecords > 0, Concat(IndividualId, "\|hasRole\|", LatestRoleSeq), "")` |
| **Individuals.HasRole** | arama | `Lookup(RoleRecords.IsOn via LatestRoleRecord)` |
| **Individuals.CurrentRoleRecord** | formül | `If(HasRole, LatestRoleRecord, "")` |
| **Individuals.Role** | arama | `Lookup(RoleRecords.Role via CurrentRoleRecord)` |
| **Individuals.SchoolCount** | özet | `Count(Enrollments via Student)` |
| **Individuals.StudentCount** | özet | `Count(Enrollments via School)` |
| **Individuals.HasStudentEvidence** | formül | `Or(SchoolCount > 0, HasGradeLevel, HasRole)` |
| **Individuals.IsStudentByDomain** | formül | `And(DomainRangeIsOn, HasStudentEvidence)` |
| **Individuals.IsStudent** | formül | `If(Or(IsAssertedStudent, IsStudentByDomain), True())` |
| **Individuals.IsStudentConcluded** | formül | `If(And(IsStudentByDomain, Not(IsAssertedStudent)), True())` |
| **Individuals.IsPersonBySubclass** | formül | `And(SubclassIsOn, IsStudent)` |
| **Individuals.IsPerson** | formül | `If(Or(IsAssertedPerson, IsPersonBySubclass), True())` |
| **Individuals.IsPersonConcluded** | formül | `If(And(IsPersonBySubclass, Not(IsAssertedPerson)), True())` |
| **Individuals.IsSchoolByRange** | formül | `And(DomainRangeIsOn, StudentCount > 0)` |
| **Individuals.IsSchool** | formül | `If(Or(IsAssertedSchool, IsSchoolByRange), True())` |
| **Individuals.IsSchoolConcluded** | formül | `If(And(IsSchoolByRange, Not(IsAssertedSchool)), True())` |
| **Individuals.Classes** | formül | `If(IsPerson, If(IsStudent, If(IsSchool, "Person, Student, School", "Person, Student"), If(IsSchool, "Person, School", "Person")), If(IsStudent, If(IsSchool, "Student, School", "Student"), If(IsSchool, "School", "")))` |
| **Individuals.ChildCount** | özet | `Count(Parenthoods via Parent)` |
| **Individuals.ParentCount** | özet | `Count(Parenthoods via Child)` |
| **Individuals.GrandchildCount** | özet | `Count(Grandparenthoods via Grandparent)` |
| **Individuals.GrandparentCount** | özet | `Count(Grandparenthoods via Grandchild)` |
| **Individuals.DescendantCount** | özet | `Count(Ancestries via Ancestor)` |
| **Individuals.AncestorCount** | özet | `Count(Ancestries via Descendant)` |
| **Individuals.StatedSpouseCount** | özet | `Count(Marriages via PartnerA)` |
| **Individuals.MirroredSpouseCount** | özet | `Count(Marriages via PartnerB)` |
| **Individuals.SpouseCount** | formül | `StatedSpouseCount + MirroredSpouseCount` |
| **Individuals.StatedFriendCount** | özet | `Count(Friendships via FriendA)` |
| **Individuals.MirroredFriendCount** | özet | `Count(Friendships via FriendB)` |
| **Individuals.FriendCount** | formül | `StatedFriendCount + MirroredFriendCount` |
| **Individuals.BigSchoolMinSize** | arama | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.IsBigSchool** | formül | `If(And(IsSchool, StudentCount >= BigSchoolMinSize), True())` |
| **Individuals.IsEmptyBuilding** | formül | `If(And(IsSchool, StudentCount = 0), True())` |
| **Individuals.BigSchoolEnrollmentCount** | özet | `Count(Enrollments via Student)` |
| **Individuals.AttendsBigSchool** | formül | `If(BigSchoolEnrollmentCount > 0, True())` |
| **Individuals.IsPersonAndSchool** | formül | `If(And(Or(IsPerson, IsStudent), IsSchool), True())` |
| **Parenthoods.Name** | formül | `Concat(ParentLabel, " is parent of ", ChildLabel)` |
| **Parenthoods.ParentLabel** | arama | `Lookup(Individuals.Label via Parent)` |
| **Parenthoods.ChildLabel** | arama | `Lookup(Individuals.Label via Child)` |
| **Parenthoods.InverseIsOn** | arama | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **Parenthoods.SymmetricIsOn** | arama | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Parenthoods.DisjointIsOn** | arama | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **Parenthoods.ParentOfHolds** | formül | `If(Or(IsStatedAsParentOf, And(InverseIsOn, IsStatedAsChildOf)), True())` |
| **Parenthoods.ChildOfHolds** | formül | `If(Or(IsStatedAsChildOf, And(InverseIsOn, IsStatedAsParentOf)), True())` |
| **Parenthoods.ParentOfIsConcluded** | formül | `If(And(ParentOfHolds, Not(IsStatedAsParentOf)), True())` |
| **Parenthoods.ChildOfIsConcluded** | formül | `If(And(ChildOfHolds, Not(IsStatedAsChildOf)), True())` |
| **Parenthoods.ParentChildKey** | formül | `Concat(Parent, "\|", Child)` |
| **Parenthoods.ChildParentKey** | formül | `Concat(Child, "\|", Parent)` |
| **Parenthoods.SpouseAsStatedCount** | özet | `Count(Marriages via PairKey)` |
| **Parenthoods.SpouseAsMirroredCount** | özet | `Count(Marriages via PairKey)` |
| **Parenthoods.ParentIsSpouseOfChild** | formül | `Or(SpouseAsStatedCount > 0, And(SymmetricIsOn, SpouseAsMirroredCount > 0))` |
| **Parenthoods.IsContradiction** | formül | `If(And(DisjointIsOn, ParentOfHolds, ParentIsSpouseOfChild), True())` |
| **Parenthoods.IsSelfLink** | formül | `If(And(ParentOfHolds, Parent = Child), True())` |
| **Parenthoods.ReverseRowCount** | özet | `Count(Parenthoods via ParentChildKey)` |
| **Parenthoods.IsReversed** | formül | `If(And(ParentOfHolds, ReverseRowCount > 0, Parent <> Child), True())` |
| **Marriages.Name** | formül | `Concat(PartnerALabel, " is spouse of ", PartnerBLabel)` |
| **Marriages.PartnerALabel** | arama | `Lookup(Individuals.Label via PartnerA)` |
| **Marriages.PartnerBLabel** | arama | `Lookup(Individuals.Label via PartnerB)` |
| **Marriages.SymmetricIsOn** | arama | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Marriages.PairKey** | formül | `Concat(PartnerA, "\|", PartnerB)` |
| **Marriages.ReverseKey** | formül | `Concat(PartnerB, "\|", PartnerA)` |
| **Marriages.ReverseStatedCount** | özet | `Count(Marriages via PairKey)` |
| **Marriages.ReverseIsStated** | formül | `ReverseStatedCount > 0` |
| **Marriages.MirrorIsConcluded** | formül | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Marriages.IsSelfLink** | formül | `If(PartnerA = PartnerB, True())` |
| **Friendships.Name** | formül | `Concat(FriendALabel, " is friend of ", FriendBLabel)` |
| **Friendships.FriendALabel** | arama | `Lookup(Individuals.Label via FriendA)` |
| **Friendships.FriendBLabel** | arama | `Lookup(Individuals.Label via FriendB)` |
| **Friendships.SymmetricIsOn** | arama | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Friendships.PairKey** | formül | `Concat(FriendA, "\|", FriendB)` |
| **Friendships.ReverseKey** | formül | `Concat(FriendB, "\|", FriendA)` |
| **Friendships.ReverseStatedCount** | özet | `Count(Friendships via PairKey)` |
| **Friendships.ReverseIsStated** | formül | `ReverseStatedCount > 0` |
| **Friendships.MirrorIsConcluded** | formül | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Friendships.IsSelfLink** | formül | `If(FriendA = FriendB, True())` |
| **Enrollments.Name** | formül | `Concat(StudentLabel, " attends ", SchoolLabel)` |
| **Enrollments.StudentLabel** | arama | `Lookup(Individuals.Label via Student)` |
| **Enrollments.SchoolLabel** | arama | `Lookup(Individuals.Label via School)` |
| **Enrollments.SchoolIsBig** | arama | `Lookup(Individuals.IsBigSchool via School)` |
| **Grandparenthoods.Name** | formül | `If(Links, Concat(GrandparentLabel, " is grandparent of ", GrandchildLabel), Concat("(", UpperLink, " does not lead to ", LowerLink, ")"))` |
| **Grandparenthoods.Grandparent** | arama | `Lookup(Parenthoods.Parent via UpperLink)` |
| **Grandparenthoods.UpperChild** | arama | `Lookup(Parenthoods.Child via UpperLink)` |
| **Grandparenthoods.LowerParent** | arama | `Lookup(Parenthoods.Parent via LowerLink)` |
| **Grandparenthoods.Grandchild** | arama | `Lookup(Parenthoods.Child via LowerLink)` |
| **Grandparenthoods.GrandparentLabel** | arama | `Lookup(Parenthoods.ParentLabel via UpperLink)` |
| **Grandparenthoods.GrandchildLabel** | arama | `Lookup(Parenthoods.ChildLabel via LowerLink)` |
| **Grandparenthoods.UpperHolds** | arama | `Lookup(Parenthoods.ParentOfHolds via UpperLink)` |
| **Grandparenthoods.LowerHolds** | arama | `Lookup(Parenthoods.ParentOfHolds via LowerLink)` |
| **Grandparenthoods.Links** | formül | `And(UpperChild = LowerParent, Grandparent <> Grandchild)` |
| **Grandparenthoods.ChainIsOn** | arama | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **Grandparenthoods.GrandparentIsDefined** | arama | `Lookup(Reasoning.GrandparentIsDefined via Reasoning)` |
| **Grandparenthoods.Holds** | formül | `If(And(Links, ChainIsOn, GrandparentIsDefined, UpperHolds, LowerHolds), True())` |
| **Grandparenthoods.HoldsUnit** | formül | `If(Holds, 1, 0)` |
| **Grandparenthoods.PairKey** | formül | `If(Links, Concat(Grandparent, "\|isGrandparentOf\|", Grandchild), "")` |
| **Grandparenthoods.FirstHoldingPath** | özet | `Min(Grandparenthoods.PathNumber via PairKey)` |
| **Grandparenthoods.IsConcluded** | formül | `If(And(Holds, PathNumber = FirstHoldingPath), True())` |
| **Ancestries.Name** | formül | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel)` |
| **Ancestries.AncestorLabel** | arama | `Lookup(Individuals.Label via Ancestor)` |
| **Ancestries.DescendantLabel** | arama | `Lookup(Individuals.Label via Descendant)` |
| **Ancestries.SubpropertyIsOn** | arama | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **Ancestries.AncestorIsDefined** | arama | `Lookup(Reasoning.AncestorIsDefined via Reasoning)` |
| **Ancestries.PairKey** | formül | `Concat(Ancestor, "\|", Descendant)` |
| **Ancestries.HoldingParenthoodCount** | özet | `Count(Parenthoods via ParentChildKey)` |
| **Ancestries.FollowsFromParenthood** | formül | `And(SubpropertyIsOn, AncestorIsDefined, HoldingParenthoodCount > 0)` |
| **Ancestries.HoldsDirectly** | formül | `If(Or(IsStated, FollowsFromParenthood), True())` |
| **Ancestries.CountOfPathsInRound1** | özet | `Sum(AncestryPaths.FiresInRound1Unit via Whole)` |
| **Ancestries.HoldsAfterRound1** | formül | `If(Or(HoldsDirectly, CountOfPathsInRound1 > 0), True())` |
| **Ancestries.CountOfPathsInRound2** | özet | `Sum(AncestryPaths.FiresInRound2Unit via Whole)` |
| **Ancestries.HoldsAfterRound2** | formül | `If(Or(HoldsAfterRound1, CountOfPathsInRound2 > 0), True())` |
| **Ancestries.CountOfPathsInRound3** | özet | `Sum(AncestryPaths.FiresInRound3Unit via Whole)` |
| **Ancestries.HoldsAfterRound3** | formül | `If(Or(HoldsAfterRound2, CountOfPathsInRound3 > 0), True())` |
| **Ancestries.Holds** | formül | `If(HoldsAfterRound3, True())` |
| **Ancestries.IsConcluded** | formül | `If(And(Holds, Not(IsStated)), True())` |
| **Ancestries.IsConcludedFromParenthood** | formül | `If(And(IsConcluded, FollowsFromParenthood), True())` |
| **Ancestries.IsConcludedThroughOthers** | formül | `If(And(IsConcluded, Not(FollowsFromParenthood)), True())` |
| **Ancestries.CountOfPendingPaths** | özet | `Sum(AncestryPaths.PendingUnit via Whole)` |
| **Ancestries.IsPending** | formül | `CountOfPendingPaths > 0` |
| **AncestryPaths.Name** | formül | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel, " through ", MiddleLabel)` |
| **AncestryPaths.AncestorLabel** | arama | `Lookup(Ancestries.AncestorLabel via Upper)` |
| **AncestryPaths.MiddleLabel** | arama | `Lookup(Ancestries.DescendantLabel via Upper)` |
| **AncestryPaths.DescendantLabel** | arama | `Lookup(Ancestries.DescendantLabel via Lower)` |
| **AncestryPaths.TransitiveIsOn** | arama | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **AncestryPaths.UpperHoldsDirectly** | arama | `Lookup(Ancestries.HoldsDirectly via Upper)` |
| **AncestryPaths.LowerHoldsDirectly** | arama | `Lookup(Ancestries.HoldsDirectly via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound1** | arama | `Lookup(Ancestries.HoldsAfterRound1 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound1** | arama | `Lookup(Ancestries.HoldsAfterRound1 via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound2** | arama | `Lookup(Ancestries.HoldsAfterRound2 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound2** | arama | `Lookup(Ancestries.HoldsAfterRound2 via Lower)` |
| **AncestryPaths.UpperHolds** | arama | `Lookup(Ancestries.Holds via Upper)` |
| **AncestryPaths.LowerHolds** | arama | `Lookup(Ancestries.Holds via Lower)` |
| **AncestryPaths.WholeHolds** | arama | `Lookup(Ancestries.Holds via Whole)` |
| **AncestryPaths.FiresInRound1Unit** | formül | `If(And(TransitiveIsOn, UpperHoldsDirectly, LowerHoldsDirectly), 1, 0)` |
| **AncestryPaths.FiresInRound2Unit** | formül | `If(And(TransitiveIsOn, UpperHoldsAfterRound1, LowerHoldsAfterRound1), 1, 0)` |
| **AncestryPaths.FiresInRound3Unit** | formül | `If(And(TransitiveIsOn, UpperHoldsAfterRound2, LowerHoldsAfterRound2), 1, 0)` |
| **AncestryPaths.PendingUnit** | formül | `If(And(TransitiveIsOn, UpperHolds, LowerHolds, Not(WholeHolds)), 1, 0)` |
| **GradeLevelRecords.Name** | formül | `Concat(IndividualLabel, " has grade level ", GradeLevel)` |
| **GradeLevelRecords.IndividualLabel** | arama | `Lookup(Individuals.Label via Individual)` |
| **GradeLevelRecords.IndividualLatestSeq** | arama | `Lookup(Individuals.LatestGradeLevelSeq via Individual)` |
| **GradeLevelRecords.IsCurrent** | formül | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **RoleRecords.Name** | formül | `Concat(IndividualLabel, " has role ", Role)` |
| **RoleRecords.IndividualLabel** | arama | `Lookup(Individuals.Label via Individual)` |
| **RoleRecords.IndividualLatestSeq** | arama | `Lookup(Individuals.LatestRoleSeq via Individual)` |
| **RoleRecords.IsCurrent** | formül | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **OtherFacts.Name** | formül | `Concat(Subject, " ", Property, " ", ObjectText)` |
| **OtherFacts.SymmetricIsOn** | arama | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **OtherFacts.PropertyIsSymmetric** | arama | `Lookup(OtherProperties.IsSymmetric via Property)` |
| **OtherFacts.PropertyIsIndividual** | arama | `Lookup(OtherProperties.ValueIsIndividual via Property)` |
| **OtherFacts.PairKey** | formül | `Concat(Property, "\|", Subject, "\|", ObjectText)` |
| **OtherFacts.ReverseKey** | formül | `Concat(Property, "\|", ObjectText, "\|", Subject)` |
| **OtherFacts.ReverseStatedCount** | özet | `Count(OtherFacts via PairKey)` |
| **OtherFacts.ReverseIsStated** | formül | `ReverseStatedCount > 0` |
| **OtherFacts.MirrorIsConcluded** | formül | `If(And(SymmetricIsOn, PropertyIsSymmetric, PropertyIsIndividual, Not(ReverseIsStated)), True())` |
| **OtherProperties.Name** | formül | `Label` |
| **OtherProperties.ValueIsIndividual** | formül | `If(PropertyKind = "object", True())` |
| **OtherProperties.CountOfStatedFacts** | özet | `Count(OtherFacts via Property)` |
| **PropertyDefinitions.Name** | formül | `Label` |
| **PropertyDefinitions.GrandparentDefinedUnit** | formül | `If(And(IsDefined, PropertyDefinitionId = "isGrandparentOf"), 1, 0)` |
| **PropertyDefinitions.AncestorDefinedUnit** | formül | `If(And(IsDefined, PropertyDefinitionId = "isAncestorOf"), 1, 0)` |
| **PickGroups.Name** | formül | `Label` |
| **PickLinks.Name** | formül | `PickLinkId` |
| **StreetFeatures.Name** | formül | `Label` |
| **StreetFeatureGroups.Name** | formül | `Label` |
| **FactPatterns.Name** | formül | `FactPatternId` |
| **PageTexts.Name** | formül | `PageTextId` |

---

> **RuleSpeak®** — **Ronald G. Ross** tarafından geliştirilen, **SBVR** kurallarına uyan bildirimsel iş kuralı gösterimi — yakında geliyor. O zamana kadar bu sayfa olağan dokümantasyonu gösterir. [www.RonRoss.info](https://www.RonRoss.info)
