# 📘 South Park ontology, in SDLAF — Dokumentasi

_Jessica Talisman's South Park ontology as an ordinary rulebook: Schema, Data, Lookups, Aggregations and side-effect-free Functions. Every fact her page can state is a row or a column of the table it is about (a person, a parenthood, a marriage, a friendship, an enrollment, a grade level), every one of her five rules is a field, and FactPatterns says where each kind of fact lives, so the same facts go to her ontology and come back. This rebuild added two rules to her five, here as in the ontology: Subproperty (a parent is an ancestor) and Transitive (an ancestor of an ancestor is an ancestor), in Ancestries and AncestryPaths._

> Aturan bisnis deklaratif yang disusun dari buku aturan. Setiap pernyataan
> di bawah ini mengungkapkan kebenaran dalam domain bisnis — bukan prosedur
> dan bukan pula perintah. Rumus dalam buku aturan merupakan satu-satunya sumber kebenaran;
> dokumen ini adalah pembacaannya dalam bahasa sehari-hari.

## 1 Kosakata Bisnis

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Reasoning** | The one world the rules reason over, and the switch of each rule: her five, and the two this rebuild added (Subproperty and Transitive). Every table links here, so each rule's switch is one lookup away from the field it gates, and every count of the world rolls up to this row. | — |
| Name | Sama dengan label. | _The world's name._ |
| Label | Atribut terdefinisi. | _The name the page shows._ |
| Big School Min Size | Atribut terdefinisi. | _A setting of the town: a school with at least this many students is a big school._ |
| Big School is on | Bernilai benar jika teks kosong. | _A switch of the pages, never of the town: whether the pages show the class Big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Big School Student is on | Bernilai benar jika teks kosong. | _A switch of the pages, never of the town: whether the pages show the class At a big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Empty Building is on | Bernilai benar jika teks kosong. | _A switch of the pages, never of the town: whether the pages show the class Empty building (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Street Friends Play is on | Bernilai benar jika teks kosong. | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Juggler is on | Bernilai benar jika teks kosong. | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Sibling Fights is on | Bernilai benar jika teks kosong. | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Favorite Color is on | Bernilai benar jika teks kosong. | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Address is on | Bernilai benar jika teks kosong. | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Student Cap is on | Bernilai benar jika teks kosong. | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Go to School is on | Bernilai benar jika teks kosong. | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Big School is on | Bernilai benar jika teks kosong. | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street School Bus is on | Bernilai benar jika teks kosong. | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Empty School is on | Bernilai benar jika teks kosong. | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Speed | Atribut terdefinisi. | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Street Note is Closed | Bernilai benar jika teks kosong. | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Inverse is on | Bernilai benar jika teks kosong. | _Her Inverse rule: a parenthood stated from one end is also true from the other._ |
| Symmetric is on | Bernilai benar jika teks kosong. | _Her Symmetric rule: a marriage or a friendship is true for both people._ |
| Chain is on | Bernilai benar jika teks kosong. | _Her Property chain rule: a parent of a parent is a grandparent._ |
| Domain Range is on | Bernilai benar jika teks kosong. | _Her Domain and range rule, as this rebuild tells it: who attends, or has a grade level or a role, is a Student (her explainer concludes Person there); the place attended is a School._ |
| Disjoint is on | Bernilai benar jika teks kosong. | _Her Disjoint rule: nobody is both the parent and the spouse of the same person._ |
| Subproperty is on | Bernilai benar jika teks kosong. | _The Subproperty rule, which this rebuild added: a parent is also an ancestor (isParentOf is a subproperty of isAncestorOf)._ |
| Transitive is on | Bernilai benar jika teks kosong. | _The Transitive rule, which this rebuild added: an ancestor of an ancestor is an ancestor (isAncestorOf is transitive)._ |
| Subclass is on | Bernilai benar jika teks kosong. | _The Subclass rule, which this rebuild added: a member of a class is a member of the class it is a kind of (a Student is a Person)._ |
| Count of People | Jumlah individuals dari reasoning tersebut yang tergolong “person”. | _Individuals known to be a Person, asserted or concluded._ |
| Count of Schools | Jumlah individuals dari reasoning tersebut yang tergolong “school”. | _Individuals known to be a School, asserted or concluded._ |
| Count of Stated Parent of | Jumlah parenthoods dari reasoning tersebut yang tergolong “stated as parent of”. | _Stated isParentOf facts._ |
| Count of Stated Child of | Jumlah parenthoods dari reasoning tersebut yang tergolong “stated as child of”. | _Stated isChildOf facts._ |
| Count of Stated Marriages | Jumlah marriages yang terkait dengan reasoning tersebut. | _Stated isSpouseOf facts._ |
| Count of Stated Friendships | Jumlah friendships yang terkait dengan reasoning tersebut. | _Stated isFriendOf facts._ |
| Count of Stated Enrollments | Jumlah enrollments yang terkait dengan reasoning tersebut. | _Stated attends facts._ |
| Count of Stated Individual Facts | Nilai total stated fact count pada seluruh individuals yang terkait dengan reasoning tersebut. | _Facts stated on an individual's own row: its asserted classes and its age._ |
| Count of Current Grade Levels | Jumlah grade level records dari reasoning tersebut yang tergolong “current”. | _Grade levels in effect (one per individual)._ |
| Count of Current Roles | Jumlah role records dari reasoning tersebut yang tergolong “current”. | _Roles in effect (one per individual)._ |
| Count of Other Facts | Jumlah other facts yang terkait dengan reasoning tersebut. | _Stated facts this model has no table or column for._ |
| Count of Stated Ancestries | Jumlah ancestries dari reasoning tersebut yang tergolong “stated”. | _Ancestor facts somebody stated outright._ |
| Count of Stated Facts | Dihitung sebagai count of stated parent of ditambah count of stated child of ditambah count of stated marriages ditambah count of stated friendships ditambah count of stated enrollments ditambah count of stated ancestries ditambah count of stated individual facts ditambah count of current grade levels ditambah count of current roles ditambah count of other facts. | _Every stated fact in effect: what her page counts as stated._ |
| Count of Child of Conclusions | Jumlah parenthoods dari reasoning tersebut yang tergolong “child of is concluded”. | _isChildOf facts the Inverse rule concludes._ |
| Count of Parent of Conclusions | Jumlah parenthoods dari reasoning tersebut yang tergolong “parent of is concluded”. | _isParentOf facts the Inverse rule concludes._ |
| Count of Mirrored Marriages | Jumlah marriages dari reasoning tersebut yang tergolong “mirror is concluded”. | _isSpouseOf facts the Symmetric rule concludes._ |
| Count of Mirrored Friendships | Jumlah friendships dari reasoning tersebut yang tergolong “mirror is concluded”. | _isFriendOf facts the Symmetric rule concludes._ |
| Count of Mirrored Other Facts | Jumlah other facts dari reasoning tersebut yang tergolong “mirror is concluded”. | _Facts about her other properties that the Symmetric rule concludes._ |
| Count of Grandparent Conclusions | Jumlah grandparenthoods dari reasoning tersebut yang tergolong “concluded”. | _isGrandparentOf facts the Property chain rule concludes, each pair once._ |
| Count of Person Conclusions | Jumlah individuals dari reasoning tersebut yang tergolong “person concluded”. | _Individuals concluded (not asserted) to be a Person: by the Subclass rule, from being a Student._ |
| Count of Student Conclusions | Jumlah individuals dari reasoning tersebut yang tergolong “student concluded”. | _Individuals concluded (not asserted) to be a Student: by the Domain and range rule._ |
| Count of School Conclusions | Jumlah individuals dari reasoning tersebut yang tergolong “school concluded”. | _Individuals concluded (not asserted) to be a School._ |
| Count of Ancestors From Parenthoods | Jumlah ancestries dari reasoning tersebut yang tergolong “concluded from parenthood”. | _Ancestors the Subproperty rule concludes: a parent, whom nobody stated to be an ancestor._ |
| Count of Ancestors Through Others | Jumlah ancestries dari reasoning tersebut yang tergolong “concluded through others”. | _Ancestors the Transitive rule concludes: an ancestor of an ancestor._ |
| Count of Conclusions | Dihitung sebagai count of child of conclusions ditambah count of parent of conclusions ditambah count of mirrored marriages ditambah count of mirrored friendships ditambah count of grandparent conclusions ditambah count of ancestors from parenthoods ditambah count of ancestors through others ditambah count of person conclusions ditambah count of student conclusions ditambah count of school conclusions ditambah count of mirrored other facts. | _Every fact the rules conclude that nobody stated._ |
| Count of Contradictions | Jumlah parenthoods dari reasoning tersebut yang tergolong “contradiction”. | _Parenthoods the Disjoint rule objects to._ |
| Count of Person Schools | Jumlah individuals dari reasoning tersebut yang tergolong “person and school”. | _Individuals that are both a person and a school._ |
| Count of Axiom Violations | Dihitung sebagai count of self parenthoods ditambah count of reversed parenthoods ditambah count of self marriages ditambah count of self friendships ditambah count of person schools. | _What the ontology's own axioms forbid and the rows state anyway: self links, parenthoods both ways, a person that is a school. Her explainer refuses a self link without a word; here it is counted._ |
| Count of Self Friendships | Jumlah friendships dari reasoning tersebut yang tergolong “self link”. | _Friendships of someone with themselves._ |
| Count of Self Marriages | Jumlah marriages dari reasoning tersebut yang tergolong “self link”. | _Marriages of someone with themselves._ |
| Count of Reversed Parenthoods | Jumlah parenthoods dari reasoning tersebut yang tergolong “reversed”. | _Parenthoods that run both ways between two people._ |
| Count of Self Parenthoods | Jumlah parenthoods dari reasoning tersebut yang tergolong “self link”. | _Parenthoods of someone with themselves._ |
| Count of Big Schools | Jumlah individuals dari reasoning tersebut yang tergolong “big school”. | _How many big schools the town has._ |
| Is Consistent | Bernilai benar jika semua kondisi berikut terpenuhi: count of contradictions adalah 0 dan count of axiom violations adalah 0. | _No contradiction of her disjoint rule, and nothing the ontology's axioms forbid._ |
| Count of Pending Ancestries | Jumlah ancestries dari reasoning tersebut yang tergolong “pending”. | _Ancestors the Transitive rule concludes and three rounds did not reach (a line of more than 8 links)._ |
| Count of Defined Grandparent | Nilai total grandparent defined unit pada seluruh property definitions yang terkait dengan reasoning tersebut. | _1 when isGrandparentOf is in the town's ontology._ |
| Grandparent is Defined | Bernilai benar jika count of defined grandparent lebih dari 0. | _isGrandparentOf is in the town's ontology: switched off, the Property chain concludes no grandparent._ |
| Count of Defined Ancestor | Nilai total ancestor defined unit pada seluruh property definitions yang terkait dengan reasoning tersebut. | _1 when isAncestorOf is in the town's ontology._ |
| Ancestor is Defined | Bernilai benar jika count of defined ancestor lebih dari 0. | _isAncestorOf is in the town's ontology: switched off, the Subproperty rule concludes no ancestor (and so Transitive none either)._ |
| Is Complete | Bernilai benar jika count of pending ancestries adalah 0. | _True when nothing is left to conclude: no two ancestries that hold meet without the ancestry they make up holding too._ |
| Summary | Dihitung sebagai count of stated facts, diikuti “ stated facts, ”, diikuti count of conclusions, diikuti “ conclusions, ”, diikuti count of contradictions, diikuti “ contradictions”. | _The whole world in one line._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Label | Big School Min Size | Big School is on | Big School Student is on | Empty Building is on | Street Friends Play is on | Street Juggler is on | Street Sibling Fights is on | Street Favorite Color is on | Street Address is on | Street Student Cap is on | Street Go to School is on | Street Big School is on | Street School Bus is on | Street Empty School is on | Street Speed | Street Note is Closed | Inverse is on | Symmetric is on | Chain is on | Domain Range is on | Disjoint is on | Subproperty is on | Transitive is on | Subclass is on | Count of People ƒ | Count of Schools ƒ | Count of Stated Parent of ƒ | Count of Stated Child of ƒ | Count of Stated Marriages ƒ | Count of Stated Friendships ƒ | Count of Stated Enrollments ƒ | Count of Stated Individual Facts ƒ | Count of Current Grade Levels ƒ | Count of Current Roles ƒ | Count of Other Facts ƒ | Count of Stated Ancestries ƒ | Count of Stated Facts ƒ | Count of Child of Conclusions ƒ | Count of Parent of Conclusions ƒ | Count of Mirrored Marriages ƒ | Count of Mirrored Friendships ƒ | Count of Mirrored Other Facts ƒ | Count of Grandparent Conclusions ƒ | Count of Person Conclusions ƒ | Count of Student Conclusions ƒ | Count of School Conclusions ƒ | Count of Ancestors From Parenthoods ƒ | Count of Ancestors Through Others ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Person Schools ƒ | Count of Axiom Violations ƒ | Count of Self Friendships ƒ | Count of Self Marriages ƒ | Count of Reversed Parenthoods ƒ | Count of Self Parenthoods ƒ | Count of Big Schools ƒ | Is Consistent ƒ | Count of Pending Ancestries ƒ | Count of Defined Grandparent ƒ | Grandparent is Defined ƒ | Count of Defined Ancestor ƒ | Ancestor is Defined ƒ | Is Complete ƒ | Summary ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| South Park | South Park | 2 | true | true | true | true | true | true | true | true | true | true | true | true | true | 2 | true | true | true | false | true | false | false | false | false | 1 | 1 | 2 | 0 | 1 | 1 | 2 | 1 | 1 | 1 | 1 | 0 | 10 | 2 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | 1 | 0 | 0 | 7 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | true | 0 | 0 | false | 0 | false | true | 10 stated facts, 7 conclusions, 0 contradictions |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Portrait** | The picture of each individual, linked from its Fandom page (never downloaded). | — |
| Name | Sama dengan display name. | _Order 1. The portrait's name._ |
| Display Name | Atribut terdefinisi. | _The name on the portrait's Fandom page._ |
| Page | Atribut terdefinisi. | _The Fandom page credited for the portrait._ |
| Image | Atribut terdefinisi. | _The original Fandom image._ |
| Sort Order | Atribut terdefinisi. | _Position in the credits._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Display Name | Page | Image | Sort Order |
|---|---|---|---|---|
| Marvin Marsh | Marvin Marsh | https://southpark.fandom.com/wiki/Marvin_Marsh | https://static.wikia.nocookie.net/southpark/images/d/db/Marsh-family-grandpa-marsh-w-purple-blanket.png/revision/latest | 1 |
| Randy Marsh | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | 2 |
| Sharon Marsh | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | 3 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Individual** | Every individual of the world (owl:Thing). What is said about one individual alone is a column of its row: its age, and whether it is asserted to be a Person or a School. Whether it IS a Person or a School is a formula, because the Domain and range rule can conclude it. Everything it is linked to (parents, children, grandchildren, descendants, spouses, friends, schools, students) rolls up here. | — |
| Name | Sama dengan label. | _The individual's name._ |
| Label | Atribut terdefinisi. | _The name the page shows._ |
| Sort Order | Atribut terdefinisi. | _Position in the cast._ |
| Reasoning | Atribut terdefinisi. | _The world this row belongs to._ |
| Portrait | Atribut terdefinisi. | _The individual's picture._ |
| Portrait Image | Diambil dari portrait yang tertaut. | _The picture's address._ |
| Portrait Name | Nilai display name dari portrait yang tertaut pada individual tersebut. | _Whose picture it is._ |
| Portrait Page | Diambil dari portrait yang tertaut. | _The page the picture is linked from._ |
| Symmetric is on | Bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “on”. | _The Symmetric rule's switch._ |
| Domain Range is on | Bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “on”. | _The Domain and range rule's switch._ |
| Subclass is on | Bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “on”. | _The Subclass rule's switch._ |
| Is Asserted Person | Bernilai benar jika teks kosong. | _Stated: this individual is a Person (her isA Person)._ |
| Is Asserted School | Bernilai benar jika teks kosong. | _Stated: this individual is a School (her isA School)._ |
| Is Asserted Student | Bernilai benar jika teks kosong. | _Stated: this individual is a Student (her isA Student, a class this rebuild added: a kind of Person)._ |
| Age | Atribut terdefinisi. | _Stated age (her hasAge)._ |
| Has Age | Bernilai benar jika age memiliki nilai. | _An age is stated._ |
| Stated Fact Count | Dihitung sebagai jumlah kondisi berikut yang terpenuhi: penanda “asserted person” aktif, penanda “asserted student” aktif, penanda “asserted school” aktif, dan penanda “age” aktif. | _Facts stated on this row itself._ |
| Count of Grade Level Records | Jumlah grade level records yang terkait dengan individual tersebut. | _How many hasGradeLevel records this individual has, switched on or off._ |
| Latest Grade Level Seq | Nilai maksimum stated seq pada seluruh grade level records yang terkait dengan individual tersebut. | _When the latest hasGradeLevel record was stated._ |
| Latest Grade Level Record | Ditentukan menurut prioritas: individual ID, diikuti “|hasGradeLevel|”, diikuti latest grade level seq jika count of grade level records lebih dari 0; dalam semua kasus lainnya, teks kosong. | _Key of the latest hasGradeLevel record._ |
| Has Grade Level | Bernilai benar jika latest grade level record yang tertaut pada individual tersebut tergolong “on”. | _A hasGradeLevel value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Grade Level Record | Ditentukan menurut prioritas: latest grade level record jika penanda “grade level” aktif; dalam semua kasus lainnya, teks kosong. | _Key of the hasGradeLevel record in effect, when there is one._ |
| Grade Level | Diambil dari current grade level record yang tertaut. | _The hasGradeLevel value in effect._ |
| Count of Role Records | Jumlah role records yang terkait dengan individual tersebut. | _How many hasRole records this individual has, switched on or off._ |
| Latest Role Seq | Nilai maksimum stated seq pada seluruh role records yang terkait dengan individual tersebut. | _When the latest hasRole record was stated._ |
| Latest Role Record | Ditentukan menurut prioritas: individual ID, diikuti “|hasRole|”, diikuti latest role seq jika count of role records lebih dari 0; dalam semua kasus lainnya, teks kosong. | _Key of the latest hasRole record._ |
| Has Role | Bernilai benar jika latest role record yang tertaut pada individual tersebut tergolong “on”. | _A hasRole value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Role Record | Ditentukan menurut prioritas: latest role record jika penanda “role” aktif; dalam semua kasus lainnya, teks kosong. | _Key of the hasRole record in effect, when there is one._ |
| Role | Diambil dari current role record yang tertaut. | _The hasRole value in effect._ |
| School Count | Jumlah enrollments yang terkait dengan individual tersebut. | _Places this individual attends._ |
| Student Count | Jumlah enrollments yang terkait dengan individual tersebut. | _Individuals who attend this one._ |
| Has Student Evidence | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: school count lebih dari 0, penanda “grade level” aktif, atau penanda “role” aktif. | _Something is stated that only a Student has: it attends a place, or has a grade level or a role (the domain of attends, hasGradeLevel and hasRole)._ |
| Is Student by Domain | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “domain range is on” aktif dan penanda “student evidence” aktif. | _The Domain and range rule makes this individual a Student._ |
| Is Student | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “asserted student” aktif atau penanda “student by domain” aktif. | _Known to be a Student: asserted, or concluded by the Domain and range rule. Not known otherwise (never false)._ |
| Is Student Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “student by domain” aktif dan penanda “asserted student” tidak aktif. | _Concluded to be a Student, with nobody having stated it._ |
| Is Person by Subclass | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “subclass is on” aktif dan penanda “student” aktif. | _The Subclass rule makes this individual a Person: it is a Student, and a Student is a kind of Person._ |
| Is Person | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “asserted person” aktif atau penanda “person by subclass” aktif. | _Known to be a Person: asserted, or concluded from being a Student by the Subclass rule. Not known otherwise (never false)._ |
| Is Person Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “person by subclass” aktif dan penanda “asserted person” tidak aktif. | _Concluded to be a Person (by the Subclass rule, from being a Student), with nobody having stated it._ |
| Is School by Range | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “domain range is on” aktif dan student count lebih dari 0. | _The Domain and range rule makes this individual a School: somebody attends it._ |
| Is School | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “asserted school” aktif atau penanda “school by range” aktif. | _Known to be a School: asserted or concluded. Not known otherwise._ |
| Is School Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “school by range” aktif dan penanda “asserted school” tidak aktif. | _Concluded to be a School, with nobody having stated it._ |
| Classes | Ditentukan menurut prioritas: “Person, Student, School” jika penanda “school” aktif, dan dalam semua kasus lainnya “Person, Student” jika penanda “student” aktif, dan dalam semua kasus lainnya “Person, School” jika penanda “school” aktif, dan dalam semua kasus lainnya “Person” jika penanda “person” aktif; “Student, School” jika penanda “school” aktif, dan dalam semua kasus lainnya “Student” jika penanda “student” aktif; “School” jika penanda “school” aktif; dalam semua kasus lainnya, teks kosong. | _What this individual is known to be._ |
| Child Count | Jumlah parenthoods dari individual tersebut yang tergolong “parent of holds”. | _The is parent of links this individual's card lists: parenthoods in which it is the parent, stated that way, or concluded by the Inverse rule from an is child of._ |
| Parent Count | Jumlah parenthoods dari individual tersebut yang tergolong “child of holds”. | _The is child of links this individual's card lists: parenthoods in which it is the child, stated that way, or concluded by the Inverse rule from an is parent of. A parenthood stated only as is parent of is not counted here until the Inverse rule is on._ |
| Grandchild Count | Jumlah grandparenthoods dari individual tersebut yang tergolong “concluded”. | _Grandchildren the Property chain rule concludes._ |
| Grandparent Count | Jumlah grandparenthoods dari individual tersebut yang tergolong “concluded”. | _Grandparents the Property chain rule concludes._ |
| Descendant Count | Jumlah ancestries dari individual tersebut yang memenuhi kondisi “holds”. | _Everybody this individual is an ancestor of, stated or concluded by the Subproperty and Transitive rules: with both off and nothing stated, nobody._ |
| Ancestor Count | Jumlah ancestries dari individual tersebut yang memenuhi kondisi “holds”. | _Everybody who is an ancestor of this individual, stated or concluded by the Subproperty and Transitive rules._ |
| Stated Spouse Count | Jumlah marriages yang terkait dengan individual tersebut. | _Marriages this individual stated._ |
| Mirrored Spouse Count | Jumlah marriages dari individual tersebut yang tergolong “mirror is concluded”. | _Marriages stated by the other partner that the Symmetric rule mirrors to this one._ |
| Spouse Count | Dihitung sebagai stated spouse count ditambah mirrored spouse count. | _The is spouse of links this individual's card lists: the marriages it stated, and those stated by the other partner that the Symmetric rule concludes for it._ |
| Stated Friend Count | Jumlah friendships yang terkait dengan individual tersebut. | _Friendships this individual stated._ |
| Mirrored Friend Count | Jumlah friendships dari individual tersebut yang tergolong “mirror is concluded”. | _Friendships stated by the other friend that the Symmetric rule mirrors to this one._ |
| Friend Count | Dihitung sebagai stated friend count ditambah mirrored friend count. | _The is friend of links this individual's card lists: the friendships it stated, and those stated by the other friend that the Symmetric rule concludes for it._ |
| Big School Min Size | Diambil dari reasoning yang tertaut. | _The town's setting BigSchoolMinSize, from the one Reasoning row._ |
| Is Big School | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “school” aktif dan student count tidak kurang dari big school min size. | _A big school: a school with at least as many students as the town's setting (each who attends it is a Student, by the domain of attends). Open world: TRUE, or not known._ |
| Is Empty Building | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “school” aktif dan student count adalah 0. | _An empty building: a school nobody attends. Defined by the town from what is stated, so it follows the students, and never stated._ |
| Big School Enrollment Count | Jumlah enrollments dari individual tersebut yang tergolong “school is big”. | _How many big schools this individual attends._ |
| Attends Big School | Bernilai benar jika big school enrollment count lebih dari 0. | _Attends at least one big school._ |
| Is Person and School | Bernilai benar jika semua kondisi berikut terpenuhi: paling sedikit satu dari kondisi berikut terpenuhi: penanda “person” aktif atau penanda “student” aktif dan penanda “school” aktif. | _A contradiction: nothing is both a person and a school (the classes are disjoint, and a Student is a kind of Person, so a student that is a school counts too)._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Label | Sort Order | Portrait Image ƒ | Portrait Name ƒ | Portrait Page ƒ | Symmetric is on ƒ | Domain Range is on ƒ | Subclass is on ƒ | Is Asserted Person | Is Asserted School | Is Asserted Student | Age | Has Age ƒ | Stated Fact Count ƒ | Count of Grade Level Records ƒ | Latest Grade Level Seq ƒ | Latest Grade Level Record ƒ | Has Grade Level ƒ | Current Grade Level Record ƒ | Grade Level ƒ | Count of Role Records ƒ | Latest Role Seq ƒ | Latest Role Record ƒ | Has Role ƒ | Current Role Record ƒ | Role ƒ | School Count ƒ | Student Count ƒ | Has Student Evidence ƒ | Is Student by Domain ƒ | Is Student ƒ | Is Student Concluded ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Person Concluded ƒ | Is School by Range ƒ | Is School ƒ | Is School Concluded ƒ | Classes ƒ | Child Count ƒ | Parent Count ƒ | Grandchild Count ƒ | Grandparent Count ƒ | Descendant Count ƒ | Ancestor Count ƒ | Stated Spouse Count ƒ | Mirrored Spouse Count ƒ | Spouse Count ƒ | Stated Friend Count ƒ | Mirrored Friend Count ƒ | Friend Count ƒ | Big School Min Size ƒ | Is Big School ƒ | Is Empty Building ƒ | Big School Enrollment Count ƒ | Attends Big School ƒ | Is Person and School ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy | Randy | 2 | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 2 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |
| Stan | Stan | 3 | https://static.wikia.nocookie.net/southpark/images/c/c6/Stan-marsh-0.png/revision/latest | Stan Marsh | https://southpark.fandom.com/wiki/Stan_Marsh | true | true | false | true | false | false | — | false | 1 | 1 | 8 | Stan\|hasGradeLevel\|8 | true | Stan\|hasGradeLevel\|8 | 4 | 1 | 9 | Stan\|hasRole\|9 | true | Stan\|hasRole\|9 | Student | 1 | 0 | true | true | true | true | false | true | — | false | — | — | Person, Student | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 2 | — | — | 1 | true | — |
| Sharon | Sharon | 4 | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Parenthood** | One row per parenthood: a parent and a child. Her ontology states it from either end (isParentOf, isChildOf), so the row says which end stated it, and her Inverse rule is the row read from the other end: nothing more is stored. A person has many children and a child more than one parent, so the link is an entity of its own. | — |
| Name | Dihitung sebagai parent label, diikuti “ is parent of ”, diikuti child label. | _The parenthood in words, from the parent's end._ |
| Reasoning | Atribut terdefinisi. | _The world this row belongs to._ |
| Parent | Atribut terdefinisi. | _The parent._ |
| Child | Atribut terdefinisi. | _The child._ |
| Is Stated As Parent of | Bernilai benar jika teks kosong. | _Stated from the parent's end (her isParentOf)._ |
| Is Stated As Child of | Bernilai benar jika teks kosong. | _Stated from the child's end (her isChildOf)._ |
| Parent Label | Diambil dari parent yang tertaut. | _The parent's name._ |
| Child Label | Diambil dari child yang tertaut. | _The child's name._ |
| Inverse is on | Bernilai benar jika reasoning yang tertaut pada parenthood tersebut tergolong “on”. | _The Inverse rule's switch._ |
| Symmetric is on | Bernilai benar jika reasoning yang tertaut pada parenthood tersebut tergolong “on”. | _The Symmetric rule's switch._ |
| Disjoint is on | Bernilai benar jika reasoning yang tertaut pada parenthood tersebut tergolong “on”. | _The Disjoint rule's switch._ |
| Parent of Holds | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated as parent of” aktif atau semua kondisi berikut terpenuhi: penanda “inverse is on” aktif dan penanda “stated as child of” aktif. | _Her isParentOf fact holds: stated, or the Inverse rule reads it from the child's statement._ |
| Child of Holds | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated as child of” aktif atau semua kondisi berikut terpenuhi: penanda “inverse is on” aktif dan penanda “stated as parent of” aktif. | _Her isChildOf fact holds: stated, or the Inverse rule reads it from the parent's statement._ |
| Parent of is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “parent of holds” aktif dan penanda “stated as parent of” tidak aktif. | _isParentOf is a conclusion here: it holds and nobody stated it._ |
| Child of is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “child of holds” aktif dan penanda “stated as child of” tidak aktif. | _isChildOf is a conclusion here: it holds and nobody stated it._ |
| Parent Child Key | Dihitung sebagai parent, diikuti “|”, diikuti child. | _The pair, parent first._ |
| Child Parent Key | Dihitung sebagai child, diikuti “|”, diikuti parent. | _The pair, child first._ |
| Spouse As Stated Count | Jumlah marriages yang terkait dengan parenthood tersebut. | _Marriages stated from this parent to this child._ |
| Spouse As Mirrored Count | Jumlah marriages yang terkait dengan parenthood tersebut. | _Marriages stated from this child to this parent, which the Symmetric rule mirrors._ |
| Parent is Spouse of Child | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: spouse as stated count lebih dari 0 atau semua kondisi berikut terpenuhi: penanda “symmetric is on” aktif dan spouse as mirrored count lebih dari 0. | _The parent is also the child's spouse: stated, or mirrored by the Symmetric rule._ |
| Is Contradiction | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “disjoint is on” aktif, penanda “parent of holds” aktif, dan penanda “parent is spouse of child” aktif. | _The Disjoint rule objects: the parent is also the spouse of the same person._ |
| Is Self Link | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “parent of holds” aktif dan parent adalah child. | _A contradiction: nobody is their own parent (isParentOf is irreflexive)._ |
| Reverse Row Count | Jumlah parenthoods dari parenthood tersebut yang tergolong “parent of holds”. | _How many parenthoods run the other way between the same two people and hold as parent of._ |
| Is Reversed | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “parent of holds” aktif, reverse row count lebih dari 0, dan parent bukan child. | _A contradiction: two people cannot each be the other's parent (isParentOf is asymmetric)._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Is Stated As Parent of | Is Stated As Child of | Parent Label ƒ | Child Label ƒ | Inverse is on ƒ | Symmetric is on ƒ | Disjoint is on ƒ | Parent of Holds ƒ | Child of Holds ƒ | Parent of is Concluded ƒ | Child of is Concluded ƒ | Parent Child Key ƒ | Child Parent Key ƒ | Spouse As Stated Count ƒ | Spouse As Mirrored Count ƒ | Parent is Spouse of Child ƒ | Is Contradiction ƒ | Is Self Link ƒ | Reverse Row Count ƒ | Is Reversed ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is parent of Stan | true | false | Randy | Stan | true | true | false | true | true | — | true | Randy\|Stan | Stan\|Randy | 0 | 0 | false | — | — | 0 | — |
| Randy is parent of Shelly | true | false | Randy | Shelly | true | true | false | true | true | — | true | Randy\|Shelly | Shelly\|Randy | 0 | 0 | false | — | — | 0 | — |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Marriage** | One row per stated isSpouseOf fact. A marriage has no direction: her Symmetric rule is the same row read from its second partner's end, a conclusion unless that partner stated it too. | — |
| Name | Dihitung sebagai partner a label, diikuti “ is spouse of ”, diikuti partner b label. | _The stated fact in words._ |
| Reasoning | Atribut terdefinisi. | _The world this row belongs to._ |
| Partner a | Atribut terdefinisi. | _Who stated it (the subject of isSpouseOf)._ |
| Partner B | Atribut terdefinisi. | _The other one (the object of isSpouseOf)._ |
| Partner a Label | Diambil dari partner a yang tertaut. | _The first one's name._ |
| Partner B Label | Diambil dari partner b yang tertaut. | _The other one's name._ |
| Symmetric is on | Bernilai benar jika reasoning yang tertaut pada marriage tersebut tergolong “on”. | _The Symmetric rule's switch._ |
| Pair Key | Dihitung sebagai partner a, diikuti “|”, diikuti partner b. | _The pair as stated._ |
| Reverse Key | Dihitung sebagai partner b, diikuti “|”, diikuti partner a. | _The same pair from the other end._ |
| Reverse Stated Count | Jumlah marriages yang terkait dengan marriage tersebut. | _Rows stating the same link from the other end._ |
| Reverse is Stated | Bernilai benar jika reverse stated count lebih dari 0. | _The other one stated it too._ |
| Mirror is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “symmetric is on” aktif dan penanda “reverse is stated” tidak aktif. | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | Bernilai benar jika partner a adalah partner b. | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Partner a Label ƒ | Partner B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Randy is spouse of Sharon | Randy | Sharon | true | Randy\|Sharon | Sharon\|Randy | 0 | false | true | — |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Friendship** | One row per stated isFriendOf fact, read both ways by the Symmetric rule, like a marriage. | — |
| Name | Dihitung sebagai friend a label, diikuti “ is friend of ”, diikuti friend b label. | _The stated fact in words._ |
| Reasoning | Atribut terdefinisi. | _The world this row belongs to._ |
| Friend a | Atribut terdefinisi. | _Who stated it (the subject of isFriendOf)._ |
| Friend B | Atribut terdefinisi. | _The other one (the object of isFriendOf)._ |
| Friend a Label | Diambil dari friend a yang tertaut. | _The first one's name._ |
| Friend B Label | Diambil dari friend b yang tertaut. | _The other one's name._ |
| Symmetric is on | Bernilai benar jika reasoning yang tertaut pada friendship tersebut tergolong “on”. | _The Symmetric rule's switch._ |
| Pair Key | Dihitung sebagai friend a, diikuti “|”, diikuti friend b. | _The pair as stated._ |
| Reverse Key | Dihitung sebagai friend b, diikuti “|”, diikuti friend a. | _The same pair from the other end._ |
| Reverse Stated Count | Jumlah friendships yang terkait dengan friendship tersebut. | _Rows stating the same link from the other end._ |
| Reverse is Stated | Bernilai benar jika reverse stated count lebih dari 0. | _The other one stated it too._ |
| Mirror is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “symmetric is on” aktif dan penanda “reverse is stated” tidak aktif. | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | Bernilai benar jika friend a adalah friend b. | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Friend a Label ƒ | Friend B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Stan is friend of Kyle | Stan | Kyle | true | Stan\|Kyle | Kyle\|Stan | 0 | false | true | — |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Enrollment** | One row per stated attends fact: who attends which place. Her Domain and range rule reads both ends: the one who attends is a Person, the place attended is a School. | — |
| Name | Dihitung sebagai student label, diikuti “ attends ”, diikuti school label. | _The stated fact in words._ |
| Reasoning | Atribut terdefinisi. | _The world this row belongs to._ |
| Student | Atribut terdefinisi. | _Who attends._ |
| School | Atribut terdefinisi. | _The place attended._ |
| Student Label | Diambil dari student yang tertaut. | _The student's name._ |
| School Label | Diambil dari school yang tertaut. | _The place's name._ |
| School is Big | Bernilai benar jika school yang tertaut pada enrollment tersebut tergolong “big school”. | _Whether the school attended is a big school._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Student Label ƒ | School Label ƒ | School is Big ƒ |
|---|---|---|---|
| Stan attends South Park Elementary | Stan | South Park Elementary | true |
| Kyle attends South Park Elementary | Kyle | South Park Elementary | true |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Grandparenthood** | Her Property chain rule (a parent of a parent is a grandparent), as rows: every ordered pair of parenthoods is a candidate, and it holds when both parenthoods hold and the first one's child is the second one's parent. A formula cannot add a row, so the candidates are rows; which of them hold is computed. Two paths between the same two people are one conclusion. | — |
| Name | Ditentukan menurut prioritas: grandparent label, diikuti “ is grandparent of ”, diikuti grandchild label jika penanda “links” aktif; dalam semua kasus lainnya, “(”, diikuti upper link, diikuti “ does not lead to ”, diikuti lower link, diikuti “)”. | _The grandparenthood in words, or why this pair is none._ |
| Reasoning | Atribut terdefinisi. | _The world this row belongs to._ |
| Upper Link | Atribut terdefinisi. | _The parenthood nearer the grandparent._ |
| Lower Link | Atribut terdefinisi. | _The parenthood nearer the grandchild._ |
| Path Number | Atribut terdefinisi. | _A number of its own for each candidate, to tell two paths between the same two people apart._ |
| Grandparent | Diambil dari upper link yang tertaut. | _The upper parenthood's parent._ |
| Upper Child | Diambil dari upper link yang tertaut. | _The upper parenthood's child._ |
| Lower Parent | Diambil dari lower link yang tertaut. | _The lower parenthood's parent._ |
| Grandchild | Diambil dari lower link yang tertaut. | _The lower parenthood's child._ |
| Grandparent Label | Diambil dari upper link yang tertaut. | _The grandparent's name._ |
| Grandchild Label | Diambil dari lower link yang tertaut. | _The grandchild's name._ |
| Upper Holds | Bernilai benar jika upper link yang tertaut pada grandparenthood tersebut tergolong “parent of holds”. | _The upper isParentOf fact holds._ |
| Lower Holds | Bernilai benar jika lower link yang tertaut pada grandparenthood tersebut tergolong “parent of holds”. | _The lower isParentOf fact holds._ |
| Links | Bernilai benar jika semua kondisi berikut terpenuhi: upper child adalah lower parent dan grandparent bukan grandchild. | _The two parenthoods meet in one person, and lead from one person to another._ |
| Chain is on | Bernilai benar jika reasoning yang tertaut pada grandparenthood tersebut tergolong “on”. | _The Property chain rule's switch._ |
| Grandparent is Defined | Bernilai benar jika reasoning yang tertaut pada grandparenthood tersebut tergolong “defined”. | _Whether isGrandparentOf is in the town's ontology._ |
| Holds | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “links” aktif, penanda “chain is on” aktif, penanda “grandparent is defined” aktif, penanda “upper holds” aktif, dan penanda “lower holds” aktif. | _This path makes a grandparent: the rule is on, grandparent is in the ontology, both parenthoods hold and they meet._ |
| Holds Unit | Ditentukan menurut prioritas: 1 jika penanda “holds” aktif; dalam semua kasus lainnya, 0. | _1 when the path holds._ |
| Pair Key | Ditentukan menurut prioritas: grandparent, diikuti “|isGrandparentOf|”, diikuti grandchild jika penanda “links” aktif; dalam semua kasus lainnya, teks kosong. | _Her isGrandparentOf fact this path would conclude._ |
| First Holding Path | Nilai minimum path number pada seluruh grandparenthoods dari grandparenthood tersebut yang memenuhi kondisi “holds unit”. | _The lowest-numbered path that holds between the same two people._ |
| Is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan path number adalah first holding path. | _The grandparenthood as one conclusion: this path holds and is the first that does._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Path Number | Grandparent ƒ | Upper Child ƒ | Lower Parent ƒ | Grandchild ƒ | Grandparent Label ƒ | Grandchild Label ƒ | Upper Holds ƒ | Lower Holds ƒ | Links ƒ | Chain is on ƒ | Grandparent is Defined ƒ | Holds ƒ | Holds Unit ƒ | Pair Key ƒ | First Holding Path ƒ | Is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| (Randy\|isParentOf\|Stan does not lead to Randy\|isParentOf\|Shelly) | 2 | Randy | Stan | Randy | Shelly | Randy | Shelly | true | true | false | false | false | — | 0 | — | 0 | — |
| (Randy\|isParentOf\|Shelly does not lead to Randy\|isParentOf\|Stan) | 3 | Randy | Shelly | Randy | Stan | Randy | Stan | true | true | false | false | false | — | 0 | — | 0 | — |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Ancestry** | Her fact isAncestorOf, which this rebuild added: one candidate row for every ordered pair of individuals (a formula cannot add a row). The pair holds when somebody stated it (IsStated), when the Subproperty rule is on and the first is known to be the second's parent, or when the Transitive rule joins two ancestries that meet (AncestryPaths). The Transitive rule is applied in three rounds, each doubling the reach, and Reasoning.IsComplete says whether a fourth would add anything. A closure field would say the same in one line, but its edges would have to be the parenthoods that hold, which is computed, and a workbook cannot close over a computed column. | — |
| Name | Dihitung sebagai ancestor label, diikuti “ is ancestor of ”, diikuti descendant label. | _The ancestry in words._ |
| Reasoning | Atribut terdefinisi. | _The world this row belongs to._ |
| Ancestor | Atribut terdefinisi. | _The one who would be the ancestor._ |
| Descendant | Atribut terdefinisi. | _The one who would be the descendant._ |
| Pair Number | Atribut terdefinisi. | _A number of its own for each candidate._ |
| Is Stated | Bernilai benar jika teks kosong. | _Her fact isAncestorOf, stated outright. Nobody has to state one: the Subproperty and Transitive rules conclude them._ |
| Ancestor Label | Diambil dari ancestor yang tertaut. | _The ancestor's name._ |
| Descendant Label | Diambil dari descendant yang tertaut. | _The descendant's name._ |
| Subproperty is on | Bernilai benar jika reasoning yang tertaut pada ancestry tersebut tergolong “on”. | _The Subproperty rule's switch._ |
| Ancestor is Defined | Bernilai benar jika reasoning yang tertaut pada ancestry tersebut tergolong “defined”. | _Whether isAncestorOf is in the town's ontology._ |
| Pair Key | Dihitung sebagai ancestor, diikuti “|”, diikuti descendant. | _The pair as a parenthood names it: ancestor\|descendant._ |
| Holding Parenthood Count | Jumlah parenthoods dari ancestry tersebut yang tergolong “parent of holds”. | _Parenthoods between the two that hold as parent-of: stated from the parent's end, or from the child's with the Inverse rule on._ |
| Follows From Parenthood | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “subproperty is on” aktif, penanda “ancestor is defined” aktif, dan holding parenthood count lebih dari 0. | _The Subproperty rule: a parent is also an ancestor. True when the rule is on, ancestor is in the ontology and the first is known to be the second's parent._ |
| Holds Directly | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated” aktif atau penanda “follows from parenthood” aktif. | _TRUE when the ancestry is stated or follows from a parenthood: what the Transitive rule starts from. TRUE or not known, never FALSE._ |
| Count of Paths in Round1 | Nilai total fires in round1 unit pada seluruh ancestry paths yang terkait dengan ancestry tersebut. | _Paths that conclude this ancestry in the first round._ |
| Holds After Round1 | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “holds directly” aktif atau count of paths in round1 lebih dari 0. | _TRUE when the ancestry holds by the end of the first round: every line of up to 2 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round2 | Nilai total fires in round2 unit pada seluruh ancestry paths yang terkait dengan ancestry tersebut. | _Paths that conclude this ancestry in the second round._ |
| Holds After Round2 | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “holds after round1” aktif atau count of paths in round2 lebih dari 0. | _TRUE when the ancestry holds by the end of the second round: every line of up to 4 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round3 | Nilai total fires in round3 unit pada seluruh ancestry paths yang terkait dengan ancestry tersebut. | _Paths that conclude this ancestry in the third round._ |
| Holds After Round3 | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “holds after round2” aktif atau count of paths in round3 lebih dari 0. | _TRUE when the ancestry holds by the end of the third round: every line of up to 8 links. TRUE or not known, never FALSE._ |
| Holds | Bernilai benar jika penanda “holds after round3” aktif. | _Her fact isAncestorOf: TRUE when stated, or concluded by the Subproperty or the Transitive rule. TRUE or not known, never FALSE._ |
| Is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan penanda “stated” tidak aktif. | _TRUE when the ancestry holds and nobody stated it._ |
| Is Concluded From Parenthood | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “concluded” aktif dan penanda “follows from parenthood” aktif. | _A conclusion of the Subproperty rule: the ancestor is the descendant's parent._ |
| Is Concluded Through Others | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “concluded” aktif dan penanda “follows from parenthood” tidak aktif. | _A conclusion of the Transitive rule: an ancestor of an ancestor._ |
| Count of Pending Paths | Nilai total pending unit pada seluruh ancestry paths yang terkait dengan ancestry tersebut. | _Paths whose two halves hold while this ancestry does not: what a further round would conclude._ |
| Is Pending | Bernilai benar jika count of pending paths lebih dari 0. | _True when the Transitive rule concludes this ancestry and three rounds did not reach it._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Pair Number | Is Stated | Ancestor Label ƒ | Descendant Label ƒ | Subproperty is on ƒ | Ancestor is Defined ƒ | Pair Key ƒ | Holding Parenthood Count ƒ | Follows From Parenthood ƒ | Holds Directly ƒ | Count of Paths in Round1 ƒ | Holds After Round1 ƒ | Count of Paths in Round2 ƒ | Holds After Round2 ƒ | Count of Paths in Round3 ƒ | Holds After Round3 ƒ | Holds ƒ | Is Concluded ƒ | Is Concluded From Parenthood ƒ | Is Concluded Through Others ƒ | Count of Pending Paths ƒ | Is Pending ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Stan | 2 | false | Randy | Stan | false | false | Randy\|Stan | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Sharon | 3 | false | Randy | Sharon | false | false | Randy\|Sharon | 0 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Shelly | 4 | false | Randy | Shelly | false | false | Randy\|Shelly | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Ancestry Path** | Her Transitive rule (an ancestor of an ancestor is an ancestor), as rows: two ancestries that meet in the middle are a candidate for the ancestry they make up. Each round reads what held after the round before, so the reach doubles: two links after the first, four after the second, up to 8 after the third. A path whose halves hold while its whole does not is pending, and Reasoning counts those. | — |
| Name | Dihitung sebagai ancestor label, diikuti “ is ancestor of ”, diikuti descendant label, diikuti “ through ”, diikuti middle label. | _The path in words._ |
| Reasoning | Atribut terdefinisi. | _The world this row belongs to._ |
| Upper | Atribut terdefinisi. | _The ancestry nearer the ancestor: from the ancestor to the one in the middle._ |
| Lower | Atribut terdefinisi. | _The ancestry nearer the descendant: from the one in the middle to the descendant._ |
| Whole | Atribut terdefinisi. | _The ancestry the two make up: from the upper one's ancestor to the lower one's descendant._ |
| Path Number | Atribut terdefinisi. | _A number of its own for each candidate._ |
| Ancestor Label | Diambil dari upper yang tertaut. | _The ancestor's name._ |
| Middle Label | Nilai descendant label dari upper yang tertaut pada ancestry path tersebut. | _The name of the one in the middle._ |
| Descendant Label | Diambil dari lower yang tertaut. | _The descendant's name._ |
| Transitive is on | Bernilai benar jika reasoning yang tertaut pada ancestry path tersebut tergolong “on”. | _The Transitive rule's switch._ |
| Upper Holds Directly | Bernilai benar jika upper yang tertaut pada ancestry path tersebut memenuhi kondisi “holds directly”. | _Whether the upper ancestry holds before the first round._ |
| Lower Holds Directly | Bernilai benar jika lower yang tertaut pada ancestry path tersebut memenuhi kondisi “holds directly”. | _Whether the lower ancestry holds before the first round._ |
| Upper Holds After Round1 | Bernilai benar jika upper yang tertaut pada ancestry path tersebut memenuhi kondisi “holds after round1”. | _Whether the upper ancestry holds after the first round._ |
| Lower Holds After Round1 | Bernilai benar jika lower yang tertaut pada ancestry path tersebut memenuhi kondisi “holds after round1”. | _Whether the lower ancestry holds after the first round._ |
| Upper Holds After Round2 | Bernilai benar jika upper yang tertaut pada ancestry path tersebut memenuhi kondisi “holds after round2”. | _Whether the upper ancestry holds after the second round._ |
| Lower Holds After Round2 | Bernilai benar jika lower yang tertaut pada ancestry path tersebut memenuhi kondisi “holds after round2”. | _Whether the lower ancestry holds after the second round._ |
| Upper Holds | Bernilai benar jika upper yang tertaut pada ancestry path tersebut memenuhi kondisi “holds”. | _Whether the upper ancestry holds._ |
| Lower Holds | Bernilai benar jika lower yang tertaut pada ancestry path tersebut memenuhi kondisi “holds”. | _Whether the lower ancestry holds._ |
| Whole Holds | Bernilai benar jika whole yang tertaut pada ancestry path tersebut memenuhi kondisi “holds”. | _Whether the ancestry the two make up holds._ |
| Fires in Round1 Unit | Ditentukan menurut prioritas: 1 jika semua kondisi berikut terpenuhi: penanda “transitive is on” aktif, penanda “upper holds directly” aktif, dan penanda “lower holds directly” aktif; dalam semua kasus lainnya, 0. | _1 when the Transitive rule is on and both halves hold going into the first round._ |
| Fires in Round2 Unit | Ditentukan menurut prioritas: 1 jika semua kondisi berikut terpenuhi: penanda “transitive is on” aktif, penanda “upper holds after round1” aktif, dan penanda “lower holds after round1” aktif; dalam semua kasus lainnya, 0. | _1 when the Transitive rule is on and both halves hold going into the second round._ |
| Fires in Round3 Unit | Ditentukan menurut prioritas: 1 jika semua kondisi berikut terpenuhi: penanda “transitive is on” aktif, penanda “upper holds after round2” aktif, dan penanda “lower holds after round2” aktif; dalam semua kasus lainnya, 0. | _1 when the Transitive rule is on and both halves hold going into the third round._ |
| Pending Unit | Ditentukan menurut prioritas: 1 jika semua kondisi berikut terpenuhi: penanda “transitive is on” aktif, penanda “upper holds” aktif, penanda “lower holds” aktif, dan penanda “whole holds” tidak aktif; dalam semua kasus lainnya, 0. | _1 when the Transitive rule is on and both halves hold, and the whole does not: three rounds were not enough to reach it._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Path Number | Ancestor Label ƒ | Middle Label ƒ | Descendant Label ƒ | Transitive is on ƒ | Upper Holds Directly ƒ | Lower Holds Directly ƒ | Upper Holds After Round1 ƒ | Lower Holds After Round1 ƒ | Upper Holds After Round2 ƒ | Lower Holds After Round2 ƒ | Upper Holds ƒ | Lower Holds ƒ | Whole Holds ƒ | Fires in Round1 Unit ƒ | Fires in Round2 Unit ƒ | Fires in Round3 Unit ƒ | Pending Unit ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Sharon through Stan | 7 | Randy | Stan | Sharon | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Shelly through Stan | 8 | Randy | Stan | Shelly | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Kyle through Stan | 9 | Randy | Stan | Kyle | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Grade Level Record** | Every grade level stated for an individual, kept when a later one replaces it: her page keeps one current grade. Which one is in effect is time (which was stated last); a record can also be switched off. | — |
| Name | Dihitung sebagai individual label, diikuti “ has grade level ”, diikuti grade level. | _The stated fact in words._ |
| Reasoning | Atribut terdefinisi. | _The world this row belongs to._ |
| Individual | Atribut terdefinisi. | _Whose record this is._ |
| Individual Label | Diambil dari individual yang tertaut. | _The individual's name._ |
| Grade Level | Atribut terdefinisi. | _The value stated._ |
| Stated Seq | Atribut terdefinisi. | _When it was stated: a later statement has a higher number._ |
| Is on | Bernilai benar jika teks kosong. | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | Nilai latest grade level seq dari individual yang tertaut pada grade level record tersebut. | _When the individual's latest record of this kind was stated._ |
| Is Current | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “on” aktif dan stated seq adalah individual latest seq. | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Individual Label ƒ | Grade Level | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has grade level 4 | Stan | 4 | 8 | true | 8 | true |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Role Record** | Every role stated for an individual; the latest one stated is in effect, like a grade level. | — |
| Name | Dihitung sebagai individual label, diikuti “ has role ”, diikuti role. | _The stated fact in words._ |
| Reasoning | Atribut terdefinisi. | _The world this row belongs to._ |
| Individual | Atribut terdefinisi. | _Whose record this is._ |
| Individual Label | Diambil dari individual yang tertaut. | _The individual's name._ |
| Role | Atribut terdefinisi. | _The value stated._ |
| Stated Seq | Atribut terdefinisi. | _When it was stated: a later statement has a higher number._ |
| Is on | Bernilai benar jika teks kosong. | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | Nilai latest role seq dari individual yang tertaut pada role record tersebut. | _When the individual's latest record of this kind was stated._ |
| Is Current | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “on” aktif dan stated seq adalah individual latest seq. | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Individual Label ƒ | Role | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has role Student | Stan | Student | 9 | true | 9 | true |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Other Fact** | Stated facts of her ontology that this model has no table or column for: a property nobody has modelled yet, a second age, a fact about a class. They are carried word for word, counted as stated, and go back to her ontology unchanged; no rule here reads them. Give a property a column or a table (and a FactPatterns row) and its facts move there. | — |
| Name | Dihitung sebagai subject, diikuti spasi, diikuti property, diikuti spasi, diikuti object text. | _The stated fact, in her ontology's own terms._ |
| Reasoning | Atribut terdefinisi. | _The world this row belongs to._ |
| Subject | Atribut terdefinisi. | _The subject's key in her ontology._ |
| Property | Atribut terdefinisi. | _The property's key in her ontology._ |
| Object Text | Atribut terdefinisi. | _The object's key, or the value._ |
| Stated Seq | Atribut terdefinisi. | _When it was stated._ |
| Symmetric is on | Bernilai benar jika reasoning yang tertaut pada other fact tersebut tergolong “on”. | _The Symmetric rule's switch._ |
| Property is Symmetric | Bernilai benar jika property yang tertaut pada other fact tersebut tergolong “symmetric”. | _Whether the fact's property is symmetric._ |
| Property is Individual | Bernilai benar jika property yang tertaut pada other fact tersebut tergolong “individual”. | _Whether the fact's property takes individuals as its values (a link) and not a text or a number._ |
| Pair Key | Dihitung sebagai property, diikuti “|”, diikuti subject, diikuti “|”, diikuti object text. | _The fact as one text: its property, its subject and its object._ |
| Reverse Key | Dihitung sebagai property, diikuti “|”, diikuti object text, diikuti “|”, diikuti subject. | _The same fact read from the other end._ |
| Reverse Stated Count | Jumlah other facts yang terkait dengan other fact tersebut. | _Facts stating the same link from the other end._ |
| Reverse is Stated | Bernilai benar jika reverse stated count lebih dari 0. | _The other end states it too._ |
| Mirror is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “symmetric is on” aktif, penanda “property is symmetric” aktif, penanda “property is individual” aktif, dan penanda “reverse is stated” tidak aktif. | _The mirrored fact is a conclusion: the property is a symmetric link, the Symmetric rule is on and the other end did not state it._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Subject | Property | Object Text | Stated Seq | Symmetric is on ƒ | Property is Symmetric ƒ | Property is Individual ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Shelly isJuggler true | Shelly | isJuggler | true | 13 | true | false | — | isJuggler\|Shelly\|true | isJuggler\|true\|Shelly | 0 | false | — |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Other Property** | Her properties that no FactPatterns row gives a table or a column: a property added in her ontology or its concept form (favoriteColor, say). Each is a row here, as her Properties table has it, so this model can say whatever her ontology can; the values stated with it are OtherFacts. The rows follow her ontology (it is where a property is added, renamed or removed). Give a property a column or a table and a FactPatterns row, and it leaves this table. | — |
| Name | Sama dengan label. | _The property, as the page words it._ |
| Reasoning | Atribut terdefinisi. | _The world this row belongs to._ |
| Label | Atribut terdefinisi. | _How the page words the property._ |
| Property Kind | Atribut terdefinisi. | _datatype (its value is a value, such as a colour) or object (its value is another individual)._ |
| Datatype | Atribut terdefinisi. | _The kind of value a datatype property takes, as her ontology says it (xsd:string)._ |
| Domain Class | Atribut terdefinisi. | _The class of what the property is about, if her ontology says one._ |
| Range Class | Atribut terdefinisi. | _The class of the individual an object property points at, if her ontology says one._ |
| Has One Current Value | Bernilai benar jika teks kosong. | _Her ontology keeps one current value of the property per individual._ |
| Is Symmetric | Bernilai benar jika teks kosong. | _Whether the property is symmetric in her ontology: with the Symmetric rule on, a fact stated one way is concluded the other (OtherFacts MirrorIsConcluded)._ |
| Sort Order | Atribut terdefinisi. | _Position among her properties._ |
| Value is Individual | Bernilai benar jika property kind adalah “object”. | _Its values are individuals of the town (an object property), not values such as a colour._ |
| Count of Stated Facts | Jumlah other facts yang terkait dengan other property tersebut. | _Stated facts that use the property._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Label | Property Kind | Datatype | Domain Class | Range Class | Has One Current Value | Is Symmetric | Sort Order | Value is Individual ƒ | Count of Stated Facts ƒ |
|---|---|---|---|---|---|---|---|---|---|---|
| has favorite color | has favorite color | datatype | xsd:string | Person | — | true | false | 12 | — | 0 |
| has address | has address | datatype | xsd:string | Person | — | true | false | 13 | — | 0 |
| is juggler | is juggler | datatype | xsd:boolean | Person | — | true | false | 14 | — | 1 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Property Definition** | Each property a fact can be stated with, and whether it is part of the town's ontology now. | — |
| Name | Sama dengan label. | _The property, as the page words it._ |
| Reasoning | Atribut terdefinisi. | _The world this row belongs to._ |
| Label | Atribut terdefinisi. | _How the page words the property._ |
| Is Defined | Bernilai benar jika teks kosong. | _The property is part of the town's ontology. Switched off, its facts are kept in her ontology but none is in effect, so the town holds none of them and the pages do not offer it._ |
| Grandparent Defined Unit | Ditentukan menurut prioritas: 1 jika semua kondisi berikut terpenuhi: penanda “defined” aktif dan property definition ID adalah “isGrandparentOf”; dalam semua kasus lainnya, 0. | _1 when this row is isGrandparentOf and it is in the town's ontology._ |
| Ancestor Defined Unit | Ditentukan menurut prioritas: 1 jika semua kondisi berikut terpenuhi: penanda “defined” aktif dan property definition ID adalah “isAncestorOf”; dalam semua kasus lainnya, 0. | _1 when this row is isAncestorOf and it is in the town's ontology._ |
| Pick Group | Atribut terdefinisi. | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Sort Order | Atribut terdefinisi. | _Position among her properties._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Label | Is Defined | Grandparent Defined Unit ƒ | Ancestor Defined Unit ƒ | Pick Group | Sort Order |
|---|---|---|---|---|---|---|
| is parent of | is parent of | true | 0 | 0 | family | 1 |
| is child of | is child of | true | 0 | 0 | family | 2 |
| is spouse of | is spouse of | true | 0 | 0 | family | 3 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Pick Group** | The groups the town's pop-up sorts its picks into (a relationship, a rule and a defined class each belong to one, by their PickGroup): a new group is a row. A pick with no group (a property an AI just added) lands in Other. | — |
| Name | Sama dengan label. | _The group, as the page words it._ |
| Label | Atribut terdefinisi. | _How the pop-up words the group._ |
| Description | Atribut terdefinisi. | _What the group is about, in plain words: the hover over its heading._ |
| Sort Order | Atribut terdefinisi. | _Position of the group in the pop-up._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Family | Family | Who is whose: parents, children, spouses, and what follows down the generations. | 1 |
| Friends and siblings | Friends and siblings | Links that hold both ways: who plays with whom, who fights whom. | 2 |
| School | School | Who attends where, what that makes somebody (a Student) and somewhere (a School), and what a school is that the town works out. | 3 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Pick Link** | Connections between picks that no axiom column states (a class the closed world defines, the classes a rule produces); the others are read from ERBTables axioms and ERBFields OWL definitions, never stored here. | — |
| Name | Sama dengan pick link ID. | _The connection's key._ |
| From Pick | Atribut terdefinisi. | _A FactPatterns id (rule:domain, defined:isA:BigSchool), a PropertyDefinitions id (attends) or a class name (Student, School)._ |
| Relation | Atribut terdefinisi. | _produces (a rule makes a class), reads (a class reads another class), counts (a class counts the rows of a relationship), needs (it cannot work without the other: ticking it switches the other on)._ |
| To Pick | Atribut terdefinisi. | _The other end of the connection._ |
| Is Required | Bernilai benar jika teks kosong. | _True when FromPick cannot work without ToPick: ticking FromPick switches ToPick on, and ToPick cannot be switched off while FromPick is on._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | From Pick | Relation | To Pick | Is Required |
|---|---|---|---|---|
| rule:domain\|produces\|Student | rule:domain | produces | Student | false |
| rule:domain\|produces\|School | rule:domain | produces | School | false |
| defined:isA:EmptyBuilding\|counts\|attends | defined:isA:EmptyBuilding | counts | attends | true |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Street Feature** | Everything the street can draw, one row each; whether it does now is the field of the one world row the row's SwitchField names. The street shows what it is given: it knows how to draw friends playing, a juggler, siblings fighting, a favorite color, an address, a student's cap, a big school with its bus, an empty school, and nothing of what gives somebody a sibling or makes them a juggler. A row switched off makes the street skip that drawing (the town still holds the fact), so the street can be shown with few of its features or all. The switches are the town's: an unsaved change, part of every version, and a template or a reset brings version 1's. | — |
| Name | Sama dengan label. | _The drawing, as the page words it._ |
| Reasoning | Atribut terdefinisi. | _The world this row belongs to._ |
| Label | Atribut terdefinisi. | _How the page words the drawing._ |
| Description | Atribut terdefinisi. | _What the street draws, in plain words, and which fact of the town it reads: the hover over the drawing's switch._ |
| Street Feature Group | Atribut terdefinisi. | _The heading this feature is listed under in the street's settings (a StreetFeatureGroups row). Blank: listed under Other._ |
| Switch Field | Atribut terdefinisi. | _The field of the one world row (Reasoning, and the ontology's Graphs row field of the same name) that says whether the street draws this feature. A feature is off only when that field is false._ |
| Sort Order | Atribut terdefinisi. | _Position in the list._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Label | Description | Switch Field | Sort Order |
|---|---|---|---|---|
| Friends play at the park | Friends play at the park | Friends (is friend of, both ways) go to the park every afternoon, school or not, and play there together until it is time to go home. Reads the Friendships. | StreetFriendsPlayIsOn | 1 |
| A juggler juggles | A juggler juggles | Whoever is a juggler (is juggler: true) goes to the spot beside the park in a clown hat and juggles three balls, and ignores their friends. Off, they are a person like any other and play with their friends. | StreetJugglerIsOn | 2 |
| Siblings fight at night | Siblings fight at night | Two people of whom is sibling of is said (from either end) who live in one house fight each night: they shake in a cloud of dust and stars. Reads is sibling of. | StreetSiblingFightsIsOn | 3 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Street Feature Group** | The headings the street's settings group its features under. A catalog: which features are on is said by the world row (each feature's SwitchField). | — |
| Name | Sama dengan label. | _The group's name._ |
| Label | Atribut terdefinisi. | _The group's heading in the street's settings._ |
| Description | Atribut terdefinisi. | _What the group's features have in common: the hover of its heading._ |
| Sort Order | Atribut terdefinisi. | _Order of the groups in the street's settings._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Out and about | Out and about | What people do on the street: play, juggle, fight. | 1 |
| Who they are | Who they are | What a person's picture and house say about them: a color, an address, a cap. | 2 |
| Schools | Schools | Whether children go to school, and how schools are drawn: big, with a bus, or empty. | 3 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Fact Pattern** | Where each kind of fact of her ontology lives in this model, and where each of her conclusions shows. This is the contract the two rulebooks are kept level by: tools/ontology-to-sdlaf.mjs fills this model's rows from her stated facts, tools/sdlaf-to-ontology.mjs states this model's rows as her facts, and a test holds the two to the same conclusions. Kinds: things (the table of individuals: its Label, SortOrder and Portrait are the thing's), portraits (the pictures, the same rows in both), class (an asserted class is a yes/no column), attribute (a value is a column), record (each statement is a row, the latest in effect), link (a row between two individuals; a flag when one table holds two properties, and when the table's rows are candidates: the flag then says which candidate is stated), other (carried word for word), properties (her properties no pattern names, as rows, so the model can say whatever her ontology can: its ObjectField words the property, its FlagField says its values are individuals), pairs (candidate rows: every ordered pair of another table's rows; with StartField and EndField, only two rows that meet, the first one's end being the second one's start; with WholeField, only where the source table has the row running from the first one's start to the second one's end, which the candidate then links to), lineage (the link the family tree is drawn by: its subject stands a generation above its object), conclusion and contradiction (the computed flag that says so), pending (a count of conclusions the rounds did not reach), switch (a rule's switch), total (a count of the whole town), setting (a value of the world row the rules read; ObjectField names the field, which the ontology's world row has under the same name), street (a setting of the street's picture, held the same way), features (the catalog of what the street can draw: its FlagField names the column that holds each row's switch, a field of the world row), featureGroups, groups and pickLinks (the catalogs the pages group and relate the picks by), defined (a class the model works out; SwitchField is its switch on the world row), definitions (her properties as rows). A conclusion or a contradiction also names the rule that answers for it and the count that rolls it up. | — |
| Name | Sama dengan fact pattern ID. | _The pattern's key._ |
| Kind | Atribut terdefinisi. | _things, portraits, class, attribute, record, link, other, properties, definitions, pairs, lineage, conclusion, contradiction, defined, pending, switch, total, setting, street, features, featureGroups, groups or pickLinks._ |
| Property | Atribut terdefinisi. | _Her property (or, for a switch, her rule; for a contradiction, the two properties that exclude each other)._ |
| Object Class | Atribut terdefinisi. | _For isA: the class._ |
| Wording | Atribut terdefinisi. | _The fact in words, between subject and object._ |
| Inverse Wording | Atribut terdefinisi. | _How the fact reads from its object's side, for a card that lists it there (South Park Elementary: is attended by Stan). Blank: the object's card does not list it._ |
| Table Name | Atribut terdefinisi. | _The table of this model that holds it._ |
| Subject Field | Atribut terdefinisi. | _The field holding the fact's subject. Blank: the row itself is the subject._ |
| Object Field | Atribut terdefinisi. | _The field holding the fact's object or value._ |
| Flag Field | Atribut terdefinisi. | _The yes/no field that says the fact is stated (class, link), switched on (record), concluded (conclusion) or contradicted (contradiction). Blank on a link: a row is a stated fact. On the features row: the column of the catalog that names each feature's switch, a field of the world row._ |
| In Effect Field | Atribut terdefinisi. | _For a record: the yes/no field that says this is the one in effect._ |
| Seq Field | Atribut terdefinisi. | _The field holding when it was stated (record, other), or the candidate's number (pairs)._ |
| Property Field | Atribut terdefinisi. | _For other facts: the field holding her property._ |
| Source Table | Atribut terdefinisi. | _For pairs: the table whose rows are paired._ |
| Start Field | Atribut terdefinisi. | _For pairs of rows that meet: the source table's field where a row starts._ |
| End Field | Atribut terdefinisi. | _For pairs of rows that meet: the source table's field where a row ends. Two rows are paired when the first one's end is the second one's start._ |
| Whole Field | Atribut terdefinisi. | _For pairs of rows that meet: the field of this table that links to the source row running from the first one's start to the second one's end. Where the source table has no such row there is no candidate._ |
| Rule | Atribut terdefinisi. | _For a conclusion or a contradiction: her rule that answers for it (the Property of that rule's switch)._ |
| Count Field | Atribut terdefinisi. | _For a conclusion or a contradiction: the field of Reasoning that counts it._ |
| Badge | Atribut terdefinisi. | _For a class (kind class or defined): the badge an individual wears on the town's graph beside a stop while the class holds of them, as the street draws it: student (a graduation cap), bus (goes to a big school: the bus takes them), big (a big school's BIG sign), empty (an empty building's EMPTY sign). Blank: no badge._ |
| Switch Field | Atribut terdefinisi. | _For a defined class: the field of the one world row (the switch rows' TableName) that switches the class on and off; the town's pop-up draws it as the class's checkbox, like a rule's._ |
| Axiom Column | Atribut terdefinisi. | _For a switch (a rule): the column of ERBTables or ERBFields the rule reads (InverseLabel, IsSymmetric, ChainOf, DomainClass, RangeClass, DisjointWith, SubPropertyOf, IsTransitive, SubClassOf), so a page can say which relationships a rule touches and which rules touch a relationship, from rows._ |
| Is Required | Bernilai benar jika teks kosong. | _For a switch (a rule): a relationship whose axiom this rule's AxiomColumn reads is incomplete without the rule (Inverse: a child link without its parent link; Symmetric: a friend link only one way). Ticking such a relationship switches the rule on with it; a rule that only enriches (Subproperty, Transitive...) is not required._ |
| Rule Glyph | Atribut terdefinisi. | _For a switch (a rule): the one character drawn in front of the rule's line in the town's panel (⇄ inverse, ↔ symmetric, ⊂ subproperty, ∘ chain, ⊥ disjoint, ⁺ transitive, ⊑ subclass, ⇥ domain and range). A rule an AI adds names its own._ |
| Pick Group | Atribut terdefinisi. | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Is Addition | Bernilai benar jika teks kosong. | _For a switch: TRUE for a rule this rebuild added. Her page has the five where it is FALSE._ |
| Sort Order | Atribut terdefinisi. | _Order of the patterns._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Kind | Property | Object Class | Wording | Inverse Wording | Table Name | Subject Field | Object Field | Flag Field | In Effect Field | Seq Field | Property Field | Source Table | Start Field | End Field | Whole Field | Rule | Count Field | Badge | Switch Field | Axiom Column | Is Required | Rule Glyph | Pick Group | Is Addition | Sort Order |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| individuals | things | — | — | — | — | Individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 1 |
| portraits | portraits | — | — | — | — | Portraits | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 2 |
| isA:Person | class | isA | Person | is a | — | Individuals | — | — | IsAssertedPerson | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 3 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Page Text** | The wording of this model's own pages in the South Park app (headings, button labels, hints). A page shows no word that is not a row here or a name in this rulebook. | — |
| Name | Sama dengan page text ID. | _The text's key._ |
| Text | Atribut terdefinisi. | _The words._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Text |
|---|---|
| title | South Park, from the other side of the coin |
| lede | The same town as Talisman's explainer, said only as what it is: people, parenthoods, marriages, friendships and enrollments, as a rulebook. Each of her rules is a field, and everything that follows about each person is computed. Change anything here and her explainer, on the other side of the coin, changes with it. |
| engine-label | Computed by |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Table** | The Schema module's row per table, with what each table is in the ontology: the town model says here how rulebook-to-ontology reads it (as her ontology's classes, properties and facts). | — |
| Table Name | Atribut terdefinisi. | _The table this row is about._ |
| Ontology Role | Atribut terdefinisi. | _What the table is in the ontology: class, individuals, relationship, records, property or none (rulebook-to-ontology)._ |
| Pick Kind | Atribut terdefinisi. | _What this table is in the town's pop-up: relationship (a link between two individuals) or values (a property with a value, the one stated last current). Blank: not a pick._ |
| Ontology Label | Atribut terdefinisi. | _The class or property the table is in the ontology, and so its IRI._ |
| Subject Field | Atribut terdefinisi. | _For a relationship or records table: the field naming who the fact is about._ |
| Object Field | Atribut terdefinisi. | _For a relationship table: the field naming the other individual._ |
| Value Field | Atribut terdefinisi. | _For a records table: the field holding the value._ |
| Stated Field | Atribut terdefinisi. | _A yes/no field: a row is a stated fact only when it is TRUE._ |
| Current by | Atribut terdefinisi. | _A records table's stored field that orders a subject's records: of the rows switched on, only each subject's greatest is in effect, so a value that was replaced is not stated in the ontology._ |
| Inverse Label | Atribut terdefinisi. | _The property read from the other end (owl:inverseOf)._ |
| Inverse Stated Field | Atribut terdefinisi. | _A yes/no field: the row is stated as the inverse property when it is TRUE._ |
| Is Symmetric | Bernilai benar jika teks kosong. | _The relationship holds both ways (owl:SymmetricProperty)._ |
| Is Transitive | Bernilai benar jika teks kosong. | _The relationship carries through (owl:TransitiveProperty)._ |
| Sub Property of | Atribut terdefinisi. | _The broader property (rdfs:subPropertyOf)._ |
| Disjoint With | Atribut terdefinisi. | _A property that never links the same pair (owl:propertyDisjointWith)._ |
| Chain of | Atribut terdefinisi. | _The two properties whose chain gives this one (owl:propertyChainAxiom), comma-separated._ |
| Domain Class | Atribut terdefinisi. | _The class of what the property is said of (rdfs:domain)._ |
| Range Class | Atribut terdefinisi. | _The class of what the property links to (rdfs:range)._ |
| Is Irreflexive | Bernilai benar jika teks kosong. | _rulebook-to-ontology column IsIrreflexive._ |
| Is Asymmetric | Bernilai benar jika teks kosong. | _rulebook-to-ontology column IsAsymmetric._ |
| Rows are Distinct | Bernilai benar jika teks kosong. | _rulebook-to-ontology column RowsAreDistinct._ |

<details open>
<summary>Contoh data</summary>

| Table Name | Ontology Role | Pick Kind | Ontology Label | Subject Field | Object Field | Value Field | Stated Field | Current by | Inverse Label | Inverse Stated Field | Is Symmetric | Is Transitive | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class | Is Irreflexive | Is Asymmetric | Rows are Distinct |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Parenthoods | relationship | relationship | isParentOf | Parent | Child | — | IsStatedAsParentOf | — | isChildOf | IsStatedAsChildOf | — | — | isAncestorOf | isSpouseOf | — | — | — | true | true | — |
| Marriages | relationship | relationship | isSpouseOf | PartnerA | PartnerB | — | — | — | — | — | true | — | — | — | — | — | — | true | — | — |

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Field** | The Schema module's row per field, with what each field is in the ontology, where the structure does not say it. | — |
| ERB Table | Atribut terdefinisi. | _The table of the field._ |
| Field Name | Atribut terdefinisi. | _The field this row is about._ |
| Ontology Role | Atribut terdefinisi. | _What the field is in the ontology: property, type, label, seeAlso or none (rulebook-to-ontology)._ |
| Pick Kind | Atribut terdefinisi. | _What this field is in the town's pop-up, when it is one of the things a reader can pick: rule (the switch of one of her rules or ours), defined (a class the town works out: a calculated field with its OWL definition on this row), or setting (a value the rules read). Blank: not a pick. The pop-up's picks are these rows and the ERBTables rows with a PickKind, never a list in code._ |
| Ontology Note | Atribut terdefinisi. | _For a defined field the OWL does not carry: why, in one sentence. Shown in the field's hover._ |
| Ontology Label | Atribut terdefinisi. | _The property the field is in the ontology, and so its IRI._ |
| Type of | Atribut terdefinisi. | _For a type field: the class a TRUE value says the individual belongs to._ |
| Value Field | Atribut terdefinisi. | _For a seeAlso link: the field of the linked row holding the page._ |
| Sub Class of | Atribut terdefinisi. | _For a type field: the class its class is a kind of (rdfs:subClassOf)._ |
| Intersection of | Atribut terdefinisi. | _rulebook-to-ontology column IntersectionOf._ |
| On Property | Atribut terdefinisi. | _rulebook-to-ontology column OnProperty._ |
| On Inverse | Bernilai benar jika teks kosong. | _rulebook-to-ontology column OnInverse._ |
| Has Value | Atribut terdefinisi. | _rulebook-to-ontology column HasValue._ |
| Some Values From | Atribut terdefinisi. | _rulebook-to-ontology column SomeValuesFrom._ |
| Min Count From | Atribut terdefinisi. | _rulebook-to-ontology column MinCountFrom: at least the number in this stored field of a one-row settings table (written in OWL as at least that number)._ |
| On Class | Atribut terdefinisi. | _rulebook-to-ontology column OnClass._ |
| Disjoint Classes | Atribut terdefinisi. | _rulebook-to-ontology column DisjointClasses: classes this field's class shares no member with._ |
| Include | Bernilai benar jika teks kosong. | _Whether the field is conceptual: part of the town as an ontology, and so in the OWL and every export. A field with no row here, or whose row does not say TRUE, is administrative (a label for the page, a count for a card, the scaffolding of a rule) and is left out._ |

<details open>
<summary>Contoh data</summary>

| ERB Table | Field Name | Ontology Role | Pick Kind | Ontology Note | Ontology Label | Type of | Value Field | Sub Class of | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count From | On Class | Disjoint Classes | Include |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Individuals | IsAssertedPerson | type | — | — | — | Person | — | — | — | — | — | — | — | — | — | School | true |
| Individuals | IsAssertedSchool | type | — | — | — | School | — | — | — | — | — | — | — | — | — | — | true |

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | Atribut terdefinisi. | _The vocabulary's name._ |
| Namespace | Atribut terdefinisi. | _The IRI every term of the vocabulary starts with._ |
| Homepage | Atribut terdefinisi. | _Where the vocabulary is described._ |
| Sort Order | Atribut terdefinisi. | _Position in the list._ |
| Omits Ontology Header | Bernilai benar jika teks kosong. | _TRUE when the vocabulary's published model has no owl:Ontology header, so the town's copy of it (rulebook-to-ontology -p profile=exact-source) has none either._ |
| Omits Labels | Bernilai benar jika teks kosong. | _TRUE when the published model gives its terms no rdfs:label, so the town's copy of it gives none._ |
| Omits Individual Declarations | Bernilai benar jika teks kosong. | _TRUE when the published model types its individuals by their class without declaring them owl:NamedIndividual, so the town's copy declares none._ |

<details open>
<summary>Contoh data</summary>

| Label | Namespace | Homepage | Sort Order | Omits Ontology Header | Omits Labels | Omits Individual Declarations |
|---|---|---|---|---|---|---|
| Jessica Talisman's explainer model | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/ | 1 | true | true | true |
| Schema.org | https://schema.org/ | https://schema.org/ | 2 | false | false | false |
| FOAF (Friend of a Friend) | http://xmlns.com/foaf/0.1/ | http://xmlns.com/foaf/spec/ | 3 | false | false | false |

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | Atribut terdefinisi. | _The class or individual of the ontology this links, by its name in the ontology (a class is a type field's TypeOf; an individual an Individuals row)._ |
| Property | Atribut terdefinisi. | _The property of the ontology this links, by its name in the ontology (a relationship table's or a field's OntologyLabel)._ |
| Relation | Atribut terdefinisi. | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | Atribut terdefinisi. | _The outside vocabulary._ |
| Local Name | Atribut terdefinisi. | _The outside term's name within its vocabulary._ |
| Sort Order | Atribut terdefinisi. | _Position in the list._ |

<details open>
<summary>Contoh data</summary>

| Thing | Property | Relation | Local Name | Sort Order |
|---|---|---|---|---|
| Person | — | is | Person | 1 |
| School | — | is | School | 2 |
| Stan | — | is | Stan | 3 |

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **World Case** | Cases that show the town read in the open world (OWL 2 RL) and in the closed world (SHACL over the rows in hand), each on a copy of the town with its Edits made. | — |
| Title | Atribut terdefinisi. | _The case in a few words._ |
| Question | Atribut terdefinisi. | _What is asked of the town._ |
| Edits | Atribut terdefinisi. | _The change made to a copy of the town before both readings are taken, as JSON: [{op: insert \| patch \| remove, table, key, values}]. Empty: the town as it is._ |
| Open World Says | Atribut terdefinisi. | _What the open-world reading (OWL 2 RL over the town as an ontology) answers, in plain words._ |
| Closed World Says | Atribut terdefinisi. | _What the closed-world reading (SHACL, or a query over the rows in hand) answers, in plain words._ |
| Lesson | Atribut terdefinisi. | _Why the two differ, or why they agree._ |
| Sort Order | Atribut terdefinisi. | _The order the cases are shown in._ |

<details open>
<summary>Contoh data</summary>

| Title | Question | Edits | Open World Says | Closed World Says | Lesson | Sort Order |
|---|---|---|---|---|---|---|
| A school nobody said was a school | Say Stan is a Student. Is South Park Elementary, which he attends, a school? | [{"op": "patch", "table": "Individuals", "key": "Stan", "values": {"IsAssertedStudent": true}}] | Yes. attends has the range School, so whatever Stan attends is a school. | Not as stated: the shapes check that what a Student attends is a School, and nothing states it of South Park Elementary. (In the town as it is, nobody is stated to be a Student, so that check has nobody to look at: Student is concluded, from attends.) | The same range is a conclusion in the open world and a check in the closed one. After the conclusion is added, the check passes. | 1 |
| Absence is not a no | Is Kyle an only child? | — | Not known. Nothing states or concludes a sibling of Kyle, and nothing follows from a fact being absent. | Yes, of the rows in hand: Kyle has no parent row, so a count of his siblings is 0. | A count over the rows in hand answers for the data, not for the world. The ontology never turns "not stated" into "false". | 2 |
| A new grade replaces the old one | What if Stan is put in grade 6? | [{"op": "insert", "table": "GradeLevelRecords", "values": {"GradeLevelRecordId": "Stan\|hasGradeLevel\|case-6", "Individual": "Stan", "GradeLevel": 6, "StatedSeq": 999, "IsOn": true, "Reasoning": "south-park"}}] | Stan has grade 6, and his earlier grade is no longer stated: the town writes a person's latest grade only (the model says so). That choice is made when the town is written out; the reasoner itself only adds. | One current grade per person, so the check passes. | Which value is current is a policy of the data you keep, applied before anything is reasoned over. Inside the ontology nothing is ever taken back, and one current value stays a check (sh:maxCount 1), never an OWL axiom. | 3 |

</details>

## 2 Jenis Fakta

- Setiap **individual** dapat merujuk pada satu **portrait**
- Setiap **parenthood** merujuk pada tepat satu **individual**
- Setiap **marriage** merujuk pada tepat satu **individual**
- Setiap **friendship** merujuk pada tepat satu **individual**
- Setiap **enrollment** merujuk pada tepat satu **individual**
- Setiap **grandparenthood** merujuk pada tepat satu **parenthood**
- Setiap **ancestry** merujuk pada tepat satu **individual**
- Setiap **ancestry path** merujuk pada tepat satu **ancestry**
- Setiap **grade level record** merujuk pada tepat satu **individual**
- Setiap **role record** merujuk pada tepat satu **individual**
- Setiap **street feature** dapat merujuk pada satu **street feature group**
- Setiap **vocabulary link** merujuk pada tepat satu **vocabulary**

## 3 Aturan Operatif

_Aturan operatif menyatakan apa yang **diwajibkan**, **dilarang**, atau
dianjurkan (**sebaiknya**) oleh bisnis. Aturan struktural berasal dari kolom wajib dan kunci asing;
aturan semantik berasal dari tabel Constraints, masing-masing didasarkan pada nilai boolean yang sudah
dihitung oleh buku aturan (dirujuk silang sebagai DR-N dalam Aturan Definisional di bawah)._

### Batasan Struktural (dari skema)

- Setiap reasoning **harus** memiliki label, big school min size, dan street speed, serta menyatakan apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “closed”, apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, apakah tergolong “on”, dan apakah tergolong “on”.
- Setiap portrait **harus** memiliki display name, page, image, dan sort order.
- Setiap individual **harus** merujuk pada tepat satu reasoning.
- Setiap individual **harus** memiliki label dan sort order, serta menyatakan apakah tergolong “asserted person”, apakah tergolong “asserted school”, dan apakah tergolong “asserted student”.
- Setiap parenthood **harus** merujuk pada tepat satu reasoning.
- Setiap parenthood **harus** merujuk pada tepat satu individual sebagai parent.
- Setiap parenthood **harus** merujuk pada tepat satu individual sebagai child.
- Setiap parenthood **harus** menyatakan apakah tergolong “stated as parent of” dan apakah tergolong “stated as child of”.
- Setiap marriage **harus** merujuk pada tepat satu reasoning.
- Setiap marriage **harus** merujuk pada tepat satu individual sebagai partner a.
- Setiap marriage **harus** merujuk pada tepat satu individual sebagai partner b.
- Setiap friendship **harus** merujuk pada tepat satu reasoning.
- Setiap friendship **harus** merujuk pada tepat satu individual sebagai friend a.
- Setiap friendship **harus** merujuk pada tepat satu individual sebagai friend b.
- Setiap enrollment **harus** merujuk pada tepat satu reasoning.
- Setiap enrollment **harus** merujuk pada tepat satu individual sebagai student.
- Setiap enrollment **harus** merujuk pada tepat satu individual sebagai school.
- Setiap grandparenthood **harus** merujuk pada tepat satu reasoning.
- Setiap grandparenthood **harus** merujuk pada tepat satu parenthood sebagai upper link.
- Setiap grandparenthood **harus** merujuk pada tepat satu parenthood sebagai lower link.
- Setiap grandparenthood **harus** memiliki path number.
- Setiap ancestry **harus** merujuk pada tepat satu reasoning.
- Setiap ancestry **harus** merujuk pada tepat satu individual sebagai ancestor.
- Setiap ancestry **harus** merujuk pada tepat satu individual sebagai descendant.
- Setiap ancestry **harus** memiliki pair number, serta menyatakan apakah tergolong “stated”.
- Setiap ancestry path **harus** merujuk pada tepat satu reasoning.
- Setiap ancestry path **harus** merujuk pada tepat satu ancestry sebagai upper.
- Setiap ancestry path **harus** merujuk pada tepat satu ancestry sebagai lower.
- Setiap ancestry path **harus** merujuk pada tepat satu ancestry sebagai whole.
- Setiap ancestry path **harus** memiliki path number.
- Setiap grade level record **harus** merujuk pada tepat satu reasoning.
- Setiap grade level record **harus** merujuk pada tepat satu individual.
- Setiap grade level record **harus** memiliki grade level dan stated seq, serta menyatakan apakah tergolong “on”.
- Setiap role record **harus** merujuk pada tepat satu reasoning.
- Setiap role record **harus** merujuk pada tepat satu individual.
- Setiap role record **harus** memiliki role dan stated seq, serta menyatakan apakah tergolong “on”.
- Setiap other fact **harus** merujuk pada tepat satu reasoning.
- Setiap other fact **harus** memiliki subject, property, object text, dan stated seq.
- Setiap other property **harus** merujuk pada tepat satu reasoning.
- Setiap other property **harus** memiliki label, property kind, dan sort order, serta menyatakan apakah memiliki “one current value”.
- Setiap property definition **harus** merujuk pada tepat satu reasoning.
- Setiap property definition **harus** memiliki label dan sort order, serta menyatakan apakah tergolong “defined”.
- Setiap pick group **harus** memiliki label, description, dan sort order.
- Setiap pick link **harus** memiliki from pick, relation, dan to pick, serta menyatakan apakah tergolong “required”.
- Setiap street feature **harus** merujuk pada tepat satu reasoning.
- Setiap street feature **harus** memiliki label, description, switch field, dan sort order.
- Setiap street feature group **harus** memiliki label, description, dan sort order.
- Setiap fact pattern **harus** memiliki kind, table name, dan sort order, serta menyatakan apakah tergolong “addition”.
- Setiap page text **harus** memiliki text.
- Setiap vocabulary **harus** memiliki label, namespace, dan sort order, serta menyatakan apakah memenuhi kondisi “omits ontology header”, apakah memenuhi kondisi “omits labels”, dan apakah memenuhi kondisi “omits individual declarations”.
- Setiap vocabulary link **harus** merujuk pada tepat satu vocabulary.
- Setiap vocabulary link **harus** memiliki relation, local name, dan sort order.

## 4 Aturan Definisional

_Semua pernyataan mengungkapkan kebenaran dalam domain bisnis; bukan prosedur
dan bukan pula perintah. “Jika dan hanya jika” dihindari dan diganti dengan “hanya jika” agar
syarat perlu yang searah tidak disalahartikan sebagai kesetaraan. Tanda
**⚠︎ mekanis** menandai aturan yang rumusan deterministiknya setia pada rumus
tetapi kaku — isyarat untuk penyuntingan ulang yang opsional, bukan suatu cacat._

| ID | Aturan deklaratif |
|----|------------------|
| **DR-1 Name** | Untuk setiap reasoning, name sama dengan label. |
| **DR-2 Count of People** | Untuk setiap reasoning, count of people adalah jumlah individuals dari reasoning tersebut yang tergolong “person”. |
| **DR-3 Count of Schools** | Untuk setiap reasoning, count of schools adalah jumlah individuals dari reasoning tersebut yang tergolong “school”. |
| **DR-4 Count of Stated Parent of** | Untuk setiap reasoning, count of stated parent of adalah jumlah parenthoods dari reasoning tersebut yang tergolong “stated as parent of”. |
| **DR-5 Count of Stated Child of** | Untuk setiap reasoning, count of stated child of adalah jumlah parenthoods dari reasoning tersebut yang tergolong “stated as child of”. |
| **DR-6 Count of Stated Marriages** | Untuk setiap reasoning, count of stated marriages adalah jumlah marriages yang terkait dengan reasoning tersebut. |
| **DR-7 Count of Stated Friendships** | Untuk setiap reasoning, count of stated friendships adalah jumlah friendships yang terkait dengan reasoning tersebut. |
| **DR-8 Count of Stated Enrollments** | Untuk setiap reasoning, count of stated enrollments adalah jumlah enrollments yang terkait dengan reasoning tersebut. |
| **DR-9 Count of Stated Individual Facts** | Untuk setiap reasoning, count of stated individual facts adalah nilai total stated fact count pada seluruh individuals yang terkait dengan reasoning tersebut. |
| **DR-10 Count of Current Grade Levels** | Untuk setiap reasoning, count of current grade levels adalah jumlah grade level records dari reasoning tersebut yang tergolong “current”. |
| **DR-11 Count of Current Roles** | Untuk setiap reasoning, count of current roles adalah jumlah role records dari reasoning tersebut yang tergolong “current”. |
| **DR-12 Count of Other Facts** | Untuk setiap reasoning, count of other facts adalah jumlah other facts yang terkait dengan reasoning tersebut. |
| **DR-13 Count of Stated Ancestries** | Untuk setiap reasoning, count of stated ancestries adalah jumlah ancestries dari reasoning tersebut yang tergolong “stated”. |
| **DR-14 Count of Stated Facts** | Untuk setiap reasoning, count of stated facts dihitung sebagai count of stated parent of ditambah count of stated child of ditambah count of stated marriages ditambah count of stated friendships ditambah count of stated enrollments ditambah count of stated ancestries ditambah count of stated individual facts ditambah count of current grade levels ditambah count of current roles ditambah count of other facts. |
| **DR-15 Count of Child of Conclusions** | Untuk setiap reasoning, count of child of conclusions adalah jumlah parenthoods dari reasoning tersebut yang tergolong “child of is concluded”. |
| **DR-16 Count of Parent of Conclusions** | Untuk setiap reasoning, count of parent of conclusions adalah jumlah parenthoods dari reasoning tersebut yang tergolong “parent of is concluded”. |
| **DR-17 Count of Mirrored Marriages** | Untuk setiap reasoning, count of mirrored marriages adalah jumlah marriages dari reasoning tersebut yang tergolong “mirror is concluded”. |
| **DR-18 Count of Mirrored Friendships** | Untuk setiap reasoning, count of mirrored friendships adalah jumlah friendships dari reasoning tersebut yang tergolong “mirror is concluded”. |
| **DR-19 Count of Mirrored Other Facts** | Untuk setiap reasoning, count of mirrored other facts adalah jumlah other facts dari reasoning tersebut yang tergolong “mirror is concluded”. |
| **DR-20 Count of Grandparent Conclusions** | Untuk setiap reasoning, count of grandparent conclusions adalah jumlah grandparenthoods dari reasoning tersebut yang tergolong “concluded”. |
| **DR-21 Count of Person Conclusions** | Untuk setiap reasoning, count of person conclusions adalah jumlah individuals dari reasoning tersebut yang tergolong “person concluded”. |
| **DR-22 Count of Student Conclusions** | Untuk setiap reasoning, count of student conclusions adalah jumlah individuals dari reasoning tersebut yang tergolong “student concluded”. |
| **DR-23 Count of School Conclusions** | Untuk setiap reasoning, count of school conclusions adalah jumlah individuals dari reasoning tersebut yang tergolong “school concluded”. |
| **DR-24 Count of Ancestors From Parenthoods** | Untuk setiap reasoning, count of ancestors from parenthoods adalah jumlah ancestries dari reasoning tersebut yang tergolong “concluded from parenthood”. |
| **DR-25 Count of Ancestors Through Others** | Untuk setiap reasoning, count of ancestors through others adalah jumlah ancestries dari reasoning tersebut yang tergolong “concluded through others”. |
| **DR-26 Count of Conclusions** | Untuk setiap reasoning, count of conclusions dihitung sebagai count of child of conclusions ditambah count of parent of conclusions ditambah count of mirrored marriages ditambah count of mirrored friendships ditambah count of grandparent conclusions ditambah count of ancestors from parenthoods ditambah count of ancestors through others ditambah count of person conclusions ditambah count of student conclusions ditambah count of school conclusions ditambah count of mirrored other facts. |
| **DR-27 Count of Contradictions** | Untuk setiap reasoning, count of contradictions adalah jumlah parenthoods dari reasoning tersebut yang tergolong “contradiction”. |
| **DR-28 Count of Person Schools** | Untuk setiap reasoning, count of person schools adalah jumlah individuals dari reasoning tersebut yang tergolong “person and school”. |
| **DR-29 Count of Axiom Violations** | Untuk setiap reasoning, count of axiom violations dihitung sebagai count of self parenthoods ditambah count of reversed parenthoods ditambah count of self marriages ditambah count of self friendships ditambah count of person schools. |
| **DR-30 Count of Self Friendships** | Untuk setiap reasoning, count of self friendships adalah jumlah friendships dari reasoning tersebut yang tergolong “self link”. |
| **DR-31 Count of Self Marriages** | Untuk setiap reasoning, count of self marriages adalah jumlah marriages dari reasoning tersebut yang tergolong “self link”. |
| **DR-32 Count of Reversed Parenthoods** | Untuk setiap reasoning, count of reversed parenthoods adalah jumlah parenthoods dari reasoning tersebut yang tergolong “reversed”. |
| **DR-33 Count of Self Parenthoods** | Untuk setiap reasoning, count of self parenthoods adalah jumlah parenthoods dari reasoning tersebut yang tergolong “self link”. |
| **DR-34 Count of Big Schools** | Untuk setiap reasoning, count of big schools adalah jumlah individuals dari reasoning tersebut yang tergolong “big school”. |
| **DR-35 Is Consistent** | Setiap reasoning dianggap “consistent” jika semua kondisi berikut terpenuhi: count of contradictions adalah 0 dan count of axiom violations adalah 0. |
| **DR-36 Count of Pending Ancestries** | Untuk setiap reasoning, count of pending ancestries adalah jumlah ancestries dari reasoning tersebut yang tergolong “pending”. |
| **DR-37 Count of Defined Grandparent** | Untuk setiap reasoning, count of defined grandparent adalah nilai total grandparent defined unit pada seluruh property definitions yang terkait dengan reasoning tersebut. |
| **DR-38 Grandparent is Defined** | Setiap reasoning ditandai sebagai “grandparent is defined” jika count of defined grandparent lebih dari 0. |
| **DR-39 Count of Defined Ancestor** | Untuk setiap reasoning, count of defined ancestor adalah nilai total ancestor defined unit pada seluruh property definitions yang terkait dengan reasoning tersebut. |
| **DR-40 Ancestor is Defined** | Setiap reasoning ditandai sebagai “ancestor is defined” jika count of defined ancestor lebih dari 0. |
| **DR-41 Is Complete** | Setiap reasoning dianggap “complete” jika count of pending ancestries adalah 0. |
| **DR-42 Summary** | Untuk setiap reasoning, summary dihitung sebagai count of stated facts, diikuti “ stated facts, ”, diikuti count of conclusions, diikuti “ conclusions, ”, diikuti count of contradictions, diikuti “ contradictions”. |
| **DR-43 Name** | Untuk setiap portrait, name sama dengan display name. |
| **DR-44 Name** | Untuk setiap individual, name sama dengan label. |
| **DR-45 Portrait Image** | Untuk setiap individual, portrait image diambil dari portrait yang tertaut. |
| **DR-46 Portrait Name** | Untuk setiap individual, portrait name adalah display name dari portrait yang tertaut pada individual tersebut. |
| **DR-47 Portrait Page** | Untuk setiap individual, portrait page diambil dari portrait yang tertaut. |
| **DR-48 Symmetric is on** | Untuk setiap individual, symmetric is on bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “on”. |
| **DR-49 Domain Range is on** | Untuk setiap individual, domain range is on bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “on”. |
| **DR-50 Subclass is on** | Untuk setiap individual, subclass is on bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “on”. |
| **DR-51 Has Age** | Setiap individual dianggap memiliki “age” jika age memiliki nilai. |
| **DR-52 Stated Fact Count** | Untuk setiap individual, stated fact count dihitung sebagai jumlah kondisi berikut yang terpenuhi: penanda “asserted person” aktif, penanda “asserted student” aktif, penanda “asserted school” aktif, dan penanda “age” aktif. |
| **DR-53 Count of Grade Level Records** | Untuk setiap individual, count of grade level records adalah jumlah grade level records yang terkait dengan individual tersebut. |
| **DR-54 Latest Grade Level Seq** | Untuk setiap individual, latest grade level seq adalah nilai maksimum stated seq pada seluruh grade level records yang terkait dengan individual tersebut. |
| **DR-55 Latest Grade Level Record** | Untuk setiap individual, latest grade level record ditentukan menurut urutan prioritas berikut:<br>1. individual ID, diikuti “|hasGradeLevel|”, diikuti latest grade level seq, jika count of grade level records lebih dari 0;<br>2. dalam semua kasus lainnya, teks kosong. |
| **DR-56 Has Grade Level** | Untuk setiap individual, has grade level bernilai benar jika latest grade level record yang tertaut pada individual tersebut tergolong “on”. |
| **DR-57 Current Grade Level Record** | Untuk setiap individual, current grade level record ditentukan menurut urutan prioritas berikut:<br>1. latest grade level record, jika penanda “grade level” aktif;<br>2. dalam semua kasus lainnya, teks kosong. |
| **DR-58 Grade Level** | Untuk setiap individual, grade level diambil dari current grade level record yang tertaut. |
| **DR-59 Count of Role Records** | Untuk setiap individual, count of role records adalah jumlah role records yang terkait dengan individual tersebut. |
| **DR-60 Latest Role Seq** | Untuk setiap individual, latest role seq adalah nilai maksimum stated seq pada seluruh role records yang terkait dengan individual tersebut. |
| **DR-61 Latest Role Record** | Untuk setiap individual, latest role record ditentukan menurut urutan prioritas berikut:<br>1. individual ID, diikuti “|hasRole|”, diikuti latest role seq, jika count of role records lebih dari 0;<br>2. dalam semua kasus lainnya, teks kosong. |
| **DR-62 Has Role** | Untuk setiap individual, has role bernilai benar jika latest role record yang tertaut pada individual tersebut tergolong “on”. |
| **DR-63 Current Role Record** | Untuk setiap individual, current role record ditentukan menurut urutan prioritas berikut:<br>1. latest role record, jika penanda “role” aktif;<br>2. dalam semua kasus lainnya, teks kosong. |
| **DR-64 Role** | Untuk setiap individual, role diambil dari current role record yang tertaut. |
| **DR-65 School Count** | Untuk setiap individual, school count adalah jumlah enrollments yang terkait dengan individual tersebut. |
| **DR-66 Student Count** | Untuk setiap individual, student count adalah jumlah enrollments yang terkait dengan individual tersebut. |
| **DR-67 Has Student Evidence** | Setiap individual dianggap memiliki “student evidence” jika paling sedikit satu dari kondisi berikut terpenuhi: school count lebih dari 0, penanda “grade level” aktif, atau penanda “role” aktif. |
| **DR-68 Is Student by Domain** | Setiap individual dianggap “student by domain” jika semua kondisi berikut terpenuhi: penanda “domain range is on” aktif dan penanda “student evidence” aktif. |
| **DR-69 Is Student** | Setiap individual dianggap “student” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “asserted student” aktif atau penanda “student by domain” aktif. |
| **DR-70 Is Student Concluded** | Setiap individual dianggap “student concluded” jika semua kondisi berikut terpenuhi: penanda “student by domain” aktif dan penanda “asserted student” tidak aktif. |
| **DR-71 Is Person by Subclass** | Setiap individual dianggap “person by subclass” jika semua kondisi berikut terpenuhi: penanda “subclass is on” aktif dan penanda “student” aktif. |
| **DR-72 Is Person** | Setiap individual dianggap “person” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “asserted person” aktif atau penanda “person by subclass” aktif. |
| **DR-73 Is Person Concluded** | Setiap individual dianggap “person concluded” jika semua kondisi berikut terpenuhi: penanda “person by subclass” aktif dan penanda “asserted person” tidak aktif. |
| **DR-74 Is School by Range** | Setiap individual dianggap “school by range” jika semua kondisi berikut terpenuhi: penanda “domain range is on” aktif dan student count lebih dari 0. |
| **DR-75 Is School** | Setiap individual dianggap “school” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “asserted school” aktif atau penanda “school by range” aktif. |
| **DR-76 Is School Concluded** | Setiap individual dianggap “school concluded” jika semua kondisi berikut terpenuhi: penanda “school by range” aktif dan penanda “asserted school” tidak aktif. |
| **DR-77 Classes** | Untuk setiap individual, classes ditentukan menurut urutan prioritas berikut:<br>1. “Person, Student, School” jika penanda “school” aktif, dan dalam semua kasus lainnya “Person, Student” jika penanda “student” aktif, dan dalam semua kasus lainnya “Person, School” jika penanda “school” aktif, dan dalam semua kasus lainnya “Person”, jika penanda “person” aktif;<br>2. “Student, School” jika penanda “school” aktif, dan dalam semua kasus lainnya “Student”, jika penanda “student” aktif;<br>3. “School”, jika penanda “school” aktif;<br>4. dalam semua kasus lainnya, teks kosong. |
| **DR-78 Child Count** | Untuk setiap individual, child count adalah jumlah parenthoods dari individual tersebut yang tergolong “parent of holds”. |
| **DR-79 Parent Count** | Untuk setiap individual, parent count adalah jumlah parenthoods dari individual tersebut yang tergolong “child of holds”. |
| **DR-80 Grandchild Count** | Untuk setiap individual, grandchild count adalah jumlah grandparenthoods dari individual tersebut yang tergolong “concluded”. |
| **DR-81 Grandparent Count** | Untuk setiap individual, grandparent count adalah jumlah grandparenthoods dari individual tersebut yang tergolong “concluded”. |
| **DR-82 Descendant Count** | Untuk setiap individual, descendant count adalah jumlah ancestries dari individual tersebut yang memenuhi kondisi “holds”. |
| **DR-83 Ancestor Count** | Untuk setiap individual, ancestor count adalah jumlah ancestries dari individual tersebut yang memenuhi kondisi “holds”. |
| **DR-84 Stated Spouse Count** | Untuk setiap individual, stated spouse count adalah jumlah marriages yang terkait dengan individual tersebut. |
| **DR-85 Mirrored Spouse Count** | Untuk setiap individual, mirrored spouse count adalah jumlah marriages dari individual tersebut yang tergolong “mirror is concluded”. |
| **DR-86 Spouse Count** | Untuk setiap individual, spouse count dihitung sebagai stated spouse count ditambah mirrored spouse count. |
| **DR-87 Stated Friend Count** | Untuk setiap individual, stated friend count adalah jumlah friendships yang terkait dengan individual tersebut. |
| **DR-88 Mirrored Friend Count** | Untuk setiap individual, mirrored friend count adalah jumlah friendships dari individual tersebut yang tergolong “mirror is concluded”. |
| **DR-89 Friend Count** | Untuk setiap individual, friend count dihitung sebagai stated friend count ditambah mirrored friend count. |
| **DR-90 Big School Min Size** | Untuk setiap individual, big school min size diambil dari reasoning yang tertaut. |
| **DR-91 Is Big School** | Setiap individual dianggap “big school” jika semua kondisi berikut terpenuhi: penanda “school” aktif dan student count tidak kurang dari big school min size. |
| **DR-92 Is Empty Building** | Setiap individual dianggap “empty building” jika semua kondisi berikut terpenuhi: penanda “school” aktif dan student count adalah 0. |
| **DR-93 Big School Enrollment Count** | Untuk setiap individual, big school enrollment count adalah jumlah enrollments dari individual tersebut yang tergolong “school is big”. |
| **DR-94 Attends Big School** | Setiap individual dianggap memenuhi kondisi “attends big school” jika big school enrollment count lebih dari 0. |
| **DR-95 Is Person and School** | Setiap individual dianggap “person and school” jika semua kondisi berikut terpenuhi: paling sedikit satu dari kondisi berikut terpenuhi: penanda “person” aktif atau penanda “student” aktif dan penanda “school” aktif. |
| **DR-96 Name** | Untuk setiap parenthood, name dihitung sebagai parent label, diikuti “ is parent of ”, diikuti child label. |
| **DR-97 Parent Label** | Untuk setiap parenthood, parent label diambil dari parent yang tertaut. |
| **DR-98 Child Label** | Untuk setiap parenthood, child label diambil dari child yang tertaut. |
| **DR-99 Inverse is on** | Untuk setiap parenthood, inverse is on bernilai benar jika reasoning yang tertaut pada parenthood tersebut tergolong “on”. |
| **DR-100 Symmetric is on** | Untuk setiap parenthood, symmetric is on bernilai benar jika reasoning yang tertaut pada parenthood tersebut tergolong “on”. |
| **DR-101 Disjoint is on** | Untuk setiap parenthood, disjoint is on bernilai benar jika reasoning yang tertaut pada parenthood tersebut tergolong “on”. |
| **DR-102 Parent of Holds** | Setiap parenthood ditandai sebagai “parent of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated as parent of” aktif atau semua kondisi berikut terpenuhi: penanda “inverse is on” aktif dan penanda “stated as child of” aktif. |
| **DR-103 Child of Holds** | Setiap parenthood ditandai sebagai “child of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated as child of” aktif atau semua kondisi berikut terpenuhi: penanda “inverse is on” aktif dan penanda “stated as parent of” aktif. |
| **DR-104 Parent of is Concluded** | Setiap parenthood ditandai sebagai “parent of is concluded” jika semua kondisi berikut terpenuhi: penanda “parent of holds” aktif dan penanda “stated as parent of” tidak aktif. |
| **DR-105 Child of is Concluded** | Setiap parenthood ditandai sebagai “child of is concluded” jika semua kondisi berikut terpenuhi: penanda “child of holds” aktif dan penanda “stated as child of” tidak aktif. |
| **DR-106 Parent Child Key** | Untuk setiap parenthood, parent child key dihitung sebagai parent, diikuti “|”, diikuti child. |
| **DR-107 Child Parent Key** | Untuk setiap parenthood, child parent key dihitung sebagai child, diikuti “|”, diikuti parent. |
| **DR-108 Spouse As Stated Count** | Untuk setiap parenthood, spouse as stated count adalah jumlah marriages yang terkait dengan parenthood tersebut. |
| **DR-109 Spouse As Mirrored Count** | Untuk setiap parenthood, spouse as mirrored count adalah jumlah marriages yang terkait dengan parenthood tersebut. |
| **DR-110 Parent is Spouse of Child** | Setiap parenthood ditandai sebagai “parent is spouse of child” jika paling sedikit satu dari kondisi berikut terpenuhi: spouse as stated count lebih dari 0 atau semua kondisi berikut terpenuhi: penanda “symmetric is on” aktif dan spouse as mirrored count lebih dari 0. |
| **DR-111 Is Contradiction** | Setiap parenthood dianggap “contradiction” jika semua kondisi berikut terpenuhi: penanda “disjoint is on” aktif, penanda “parent of holds” aktif, dan penanda “parent is spouse of child” aktif. |
| **DR-112 Is Self Link** | Setiap parenthood dianggap “self link” jika semua kondisi berikut terpenuhi: penanda “parent of holds” aktif dan parent adalah child. |
| **DR-113 Reverse Row Count** | Untuk setiap parenthood, reverse row count adalah jumlah parenthoods dari parenthood tersebut yang tergolong “parent of holds”. |
| **DR-114 Is Reversed** | Setiap parenthood dianggap “reversed” jika semua kondisi berikut terpenuhi: penanda “parent of holds” aktif, reverse row count lebih dari 0, dan parent bukan child. |
| **DR-115 Name** | Untuk setiap marriage, name dihitung sebagai partner a label, diikuti “ is spouse of ”, diikuti partner b label. |
| **DR-116 Partner a Label** | Untuk setiap marriage, partner a label diambil dari partner a yang tertaut. |
| **DR-117 Partner B Label** | Untuk setiap marriage, partner b label diambil dari partner b yang tertaut. |
| **DR-118 Symmetric is on** | Untuk setiap marriage, symmetric is on bernilai benar jika reasoning yang tertaut pada marriage tersebut tergolong “on”. |
| **DR-119 Pair Key** | Untuk setiap marriage, pair key dihitung sebagai partner a, diikuti “|”, diikuti partner b. |
| **DR-120 Reverse Key** | Untuk setiap marriage, reverse key dihitung sebagai partner b, diikuti “|”, diikuti partner a. |
| **DR-121 Reverse Stated Count** | Untuk setiap marriage, reverse stated count adalah jumlah marriages yang terkait dengan marriage tersebut. |
| **DR-122 Reverse is Stated** | Setiap marriage ditandai sebagai “reverse is stated” jika reverse stated count lebih dari 0. |
| **DR-123 Mirror is Concluded** | Setiap marriage ditandai sebagai “mirror is concluded” jika semua kondisi berikut terpenuhi: penanda “symmetric is on” aktif dan penanda “reverse is stated” tidak aktif. |
| **DR-124 Is Self Link** | Setiap marriage dianggap “self link” jika partner a adalah partner b. |
| **DR-125 Name** | Untuk setiap friendship, name dihitung sebagai friend a label, diikuti “ is friend of ”, diikuti friend b label. |
| **DR-126 Friend a Label** | Untuk setiap friendship, friend a label diambil dari friend a yang tertaut. |
| **DR-127 Friend B Label** | Untuk setiap friendship, friend b label diambil dari friend b yang tertaut. |
| **DR-128 Symmetric is on** | Untuk setiap friendship, symmetric is on bernilai benar jika reasoning yang tertaut pada friendship tersebut tergolong “on”. |
| **DR-129 Pair Key** | Untuk setiap friendship, pair key dihitung sebagai friend a, diikuti “|”, diikuti friend b. |
| **DR-130 Reverse Key** | Untuk setiap friendship, reverse key dihitung sebagai friend b, diikuti “|”, diikuti friend a. |
| **DR-131 Reverse Stated Count** | Untuk setiap friendship, reverse stated count adalah jumlah friendships yang terkait dengan friendship tersebut. |
| **DR-132 Reverse is Stated** | Setiap friendship ditandai sebagai “reverse is stated” jika reverse stated count lebih dari 0. |
| **DR-133 Mirror is Concluded** | Setiap friendship ditandai sebagai “mirror is concluded” jika semua kondisi berikut terpenuhi: penanda “symmetric is on” aktif dan penanda “reverse is stated” tidak aktif. |
| **DR-134 Is Self Link** | Setiap friendship dianggap “self link” jika friend a adalah friend b. |
| **DR-135 Name** | Untuk setiap enrollment, name dihitung sebagai student label, diikuti “ attends ”, diikuti school label. |
| **DR-136 Student Label** | Untuk setiap enrollment, student label diambil dari student yang tertaut. |
| **DR-137 School Label** | Untuk setiap enrollment, school label diambil dari school yang tertaut. |
| **DR-138 School is Big** | Untuk setiap enrollment, school is big bernilai benar jika school yang tertaut pada enrollment tersebut tergolong “big school”. |
| **DR-139 Name** | Untuk setiap grandparenthood, name ditentukan menurut urutan prioritas berikut:<br>1. grandparent label, diikuti “ is grandparent of ”, diikuti grandchild label, jika penanda “links” aktif;<br>2. dalam semua kasus lainnya, “(”, diikuti upper link, diikuti “ does not lead to ”, diikuti lower link, diikuti “)”. |
| **DR-140 Grandparent** | Untuk setiap grandparenthood, grandparent diambil dari upper link yang tertaut. |
| **DR-141 Upper Child** | Untuk setiap grandparenthood, upper child diambil dari upper link yang tertaut. |
| **DR-142 Lower Parent** | Untuk setiap grandparenthood, lower parent diambil dari lower link yang tertaut. |
| **DR-143 Grandchild** | Untuk setiap grandparenthood, grandchild diambil dari lower link yang tertaut. |
| **DR-144 Grandparent Label** | Untuk setiap grandparenthood, grandparent label diambil dari upper link yang tertaut. |
| **DR-145 Grandchild Label** | Untuk setiap grandparenthood, grandchild label diambil dari lower link yang tertaut. |
| **DR-146 Upper Holds** | Untuk setiap grandparenthood, upper holds bernilai benar jika upper link yang tertaut pada grandparenthood tersebut tergolong “parent of holds”. |
| **DR-147 Lower Holds** | Untuk setiap grandparenthood, lower holds bernilai benar jika lower link yang tertaut pada grandparenthood tersebut tergolong “parent of holds”. |
| **DR-148 Links** | Setiap grandparenthood dianggap memenuhi kondisi “links” jika semua kondisi berikut terpenuhi: upper child adalah lower parent dan grandparent bukan grandchild. |
| **DR-149 Chain is on** | Untuk setiap grandparenthood, chain is on bernilai benar jika reasoning yang tertaut pada grandparenthood tersebut tergolong “on”. |
| **DR-150 Grandparent is Defined** | Untuk setiap grandparenthood, grandparent is defined bernilai benar jika reasoning yang tertaut pada grandparenthood tersebut tergolong “defined”. |
| **DR-151 Holds** | Setiap grandparenthood dianggap memenuhi kondisi “holds” jika semua kondisi berikut terpenuhi: penanda “links” aktif, penanda “chain is on” aktif, penanda “grandparent is defined” aktif, penanda “upper holds” aktif, dan penanda “lower holds” aktif. |
| **DR-152 Holds Unit** | Untuk setiap grandparenthood, holds unit ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “holds” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-153 Pair Key** | Untuk setiap grandparenthood, pair key ditentukan menurut urutan prioritas berikut:<br>1. grandparent, diikuti “|isGrandparentOf|”, diikuti grandchild, jika penanda “links” aktif;<br>2. dalam semua kasus lainnya, teks kosong. |
| **DR-154 First Holding Path** | Untuk setiap grandparenthood, first holding path adalah nilai minimum path number pada seluruh grandparenthoods dari grandparenthood tersebut yang memenuhi kondisi “holds unit”. |
| **DR-155 Is Concluded** | Setiap grandparenthood dianggap “concluded” jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan path number adalah first holding path. |
| **DR-156 Name** | Untuk setiap ancestry, name dihitung sebagai ancestor label, diikuti “ is ancestor of ”, diikuti descendant label. |
| **DR-157 Ancestor Label** | Untuk setiap ancestry, ancestor label diambil dari ancestor yang tertaut. |
| **DR-158 Descendant Label** | Untuk setiap ancestry, descendant label diambil dari descendant yang tertaut. |
| **DR-159 Subproperty is on** | Untuk setiap ancestry, subproperty is on bernilai benar jika reasoning yang tertaut pada ancestry tersebut tergolong “on”. |
| **DR-160 Ancestor is Defined** | Untuk setiap ancestry, ancestor is defined bernilai benar jika reasoning yang tertaut pada ancestry tersebut tergolong “defined”. |
| **DR-161 Pair Key** | Untuk setiap ancestry, pair key dihitung sebagai ancestor, diikuti “|”, diikuti descendant. |
| **DR-162 Holding Parenthood Count** | Untuk setiap ancestry, holding parenthood count adalah jumlah parenthoods dari ancestry tersebut yang tergolong “parent of holds”. |
| **DR-163 Follows From Parenthood** | Setiap ancestry dianggap memenuhi kondisi “follows from parenthood” jika semua kondisi berikut terpenuhi: penanda “subproperty is on” aktif, penanda “ancestor is defined” aktif, dan holding parenthood count lebih dari 0. |
| **DR-164 Holds Directly** | Setiap ancestry dianggap memenuhi kondisi “holds directly” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated” aktif atau penanda “follows from parenthood” aktif. |
| **DR-165 Count of Paths in Round1** | Untuk setiap ancestry, count of paths in round1 adalah nilai total fires in round1 unit pada seluruh ancestry paths yang terkait dengan ancestry tersebut. |
| **DR-166 Holds After Round1** | Setiap ancestry dianggap memenuhi kondisi “holds after round1” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “holds directly” aktif atau count of paths in round1 lebih dari 0. |
| **DR-167 Count of Paths in Round2** | Untuk setiap ancestry, count of paths in round2 adalah nilai total fires in round2 unit pada seluruh ancestry paths yang terkait dengan ancestry tersebut. |
| **DR-168 Holds After Round2** | Setiap ancestry dianggap memenuhi kondisi “holds after round2” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “holds after round1” aktif atau count of paths in round2 lebih dari 0. |
| **DR-169 Count of Paths in Round3** | Untuk setiap ancestry, count of paths in round3 adalah nilai total fires in round3 unit pada seluruh ancestry paths yang terkait dengan ancestry tersebut. |
| **DR-170 Holds After Round3** | Setiap ancestry dianggap memenuhi kondisi “holds after round3” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “holds after round2” aktif atau count of paths in round3 lebih dari 0. |
| **DR-171 Holds** | Setiap ancestry dianggap memenuhi kondisi “holds” hanya jika ancestry tersebut dianggap memenuhi kondisi “holds after round3”. |
| **DR-172 Is Concluded** | Setiap ancestry dianggap “concluded” jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan penanda “stated” tidak aktif. |
| **DR-173 Is Concluded From Parenthood** | Setiap ancestry dianggap “concluded from parenthood” jika semua kondisi berikut terpenuhi: penanda “concluded” aktif dan penanda “follows from parenthood” aktif. |
| **DR-174 Is Concluded Through Others** | Setiap ancestry dianggap “concluded through others” jika semua kondisi berikut terpenuhi: penanda “concluded” aktif dan penanda “follows from parenthood” tidak aktif. |
| **DR-175 Count of Pending Paths** | Untuk setiap ancestry, count of pending paths adalah nilai total pending unit pada seluruh ancestry paths yang terkait dengan ancestry tersebut. |
| **DR-176 Is Pending** | Setiap ancestry dianggap “pending” jika count of pending paths lebih dari 0. |
| **DR-177 Name** | Untuk setiap ancestry path, name dihitung sebagai ancestor label, diikuti “ is ancestor of ”, diikuti descendant label, diikuti “ through ”, diikuti middle label. |
| **DR-178 Ancestor Label** | Untuk setiap ancestry path, ancestor label diambil dari upper yang tertaut. |
| **DR-179 Middle Label** | Untuk setiap ancestry path, middle label adalah descendant label dari upper yang tertaut pada ancestry path tersebut. |
| **DR-180 Descendant Label** | Untuk setiap ancestry path, descendant label diambil dari lower yang tertaut. |
| **DR-181 Transitive is on** | Untuk setiap ancestry path, transitive is on bernilai benar jika reasoning yang tertaut pada ancestry path tersebut tergolong “on”. |
| **DR-182 Upper Holds Directly** | Untuk setiap ancestry path, upper holds directly bernilai benar jika upper yang tertaut pada ancestry path tersebut memenuhi kondisi “holds directly”. |
| **DR-183 Lower Holds Directly** | Untuk setiap ancestry path, lower holds directly bernilai benar jika lower yang tertaut pada ancestry path tersebut memenuhi kondisi “holds directly”. |
| **DR-184 Upper Holds After Round1** | Untuk setiap ancestry path, upper holds after round1 bernilai benar jika upper yang tertaut pada ancestry path tersebut memenuhi kondisi “holds after round1”. |
| **DR-185 Lower Holds After Round1** | Untuk setiap ancestry path, lower holds after round1 bernilai benar jika lower yang tertaut pada ancestry path tersebut memenuhi kondisi “holds after round1”. |
| **DR-186 Upper Holds After Round2** | Untuk setiap ancestry path, upper holds after round2 bernilai benar jika upper yang tertaut pada ancestry path tersebut memenuhi kondisi “holds after round2”. |
| **DR-187 Lower Holds After Round2** | Untuk setiap ancestry path, lower holds after round2 bernilai benar jika lower yang tertaut pada ancestry path tersebut memenuhi kondisi “holds after round2”. |
| **DR-188 Upper Holds** | Untuk setiap ancestry path, upper holds bernilai benar jika upper yang tertaut pada ancestry path tersebut memenuhi kondisi “holds”. |
| **DR-189 Lower Holds** | Untuk setiap ancestry path, lower holds bernilai benar jika lower yang tertaut pada ancestry path tersebut memenuhi kondisi “holds”. |
| **DR-190 Whole Holds** | Untuk setiap ancestry path, whole holds bernilai benar jika whole yang tertaut pada ancestry path tersebut memenuhi kondisi “holds”. |
| **DR-191 Fires in Round1 Unit** | Untuk setiap ancestry path, fires in round1 unit ditentukan menurut urutan prioritas berikut:<br>1. 1, jika semua kondisi berikut terpenuhi: penanda “transitive is on” aktif, penanda “upper holds directly” aktif, dan penanda “lower holds directly” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-192 Fires in Round2 Unit** | Untuk setiap ancestry path, fires in round2 unit ditentukan menurut urutan prioritas berikut:<br>1. 1, jika semua kondisi berikut terpenuhi: penanda “transitive is on” aktif, penanda “upper holds after round1” aktif, dan penanda “lower holds after round1” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-193 Fires in Round3 Unit** | Untuk setiap ancestry path, fires in round3 unit ditentukan menurut urutan prioritas berikut:<br>1. 1, jika semua kondisi berikut terpenuhi: penanda “transitive is on” aktif, penanda “upper holds after round2” aktif, dan penanda “lower holds after round2” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-194 Pending Unit** | Untuk setiap ancestry path, pending unit ditentukan menurut urutan prioritas berikut:<br>1. 1, jika semua kondisi berikut terpenuhi: penanda “transitive is on” aktif, penanda “upper holds” aktif, penanda “lower holds” aktif, dan penanda “whole holds” tidak aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-195 Name** | Untuk setiap grade level record, name dihitung sebagai individual label, diikuti “ has grade level ”, diikuti grade level. |
| **DR-196 Individual Label** | Untuk setiap grade level record, individual label diambil dari individual yang tertaut. |
| **DR-197 Individual Latest Seq** | Untuk setiap grade level record, individual latest seq adalah latest grade level seq dari individual yang tertaut pada grade level record tersebut. |
| **DR-198 Is Current** | Setiap grade level record dianggap “current” jika semua kondisi berikut terpenuhi: penanda “on” aktif dan stated seq adalah individual latest seq. |
| **DR-199 Name** | Untuk setiap role record, name dihitung sebagai individual label, diikuti “ has role ”, diikuti role. |
| **DR-200 Individual Label** | Untuk setiap role record, individual label diambil dari individual yang tertaut. |
| **DR-201 Individual Latest Seq** | Untuk setiap role record, individual latest seq adalah latest role seq dari individual yang tertaut pada role record tersebut. |
| **DR-202 Is Current** | Setiap role record dianggap “current” jika semua kondisi berikut terpenuhi: penanda “on” aktif dan stated seq adalah individual latest seq. |
| **DR-203 Name** | Untuk setiap other fact, name dihitung sebagai subject, diikuti spasi, diikuti property, diikuti spasi, diikuti object text. |
| **DR-204 Symmetric is on** | Untuk setiap other fact, symmetric is on bernilai benar jika reasoning yang tertaut pada other fact tersebut tergolong “on”. |
| **DR-205 Property is Symmetric** | Untuk setiap other fact, property is symmetric bernilai benar jika property yang tertaut pada other fact tersebut tergolong “symmetric”. |
| **DR-206 Property is Individual** | Untuk setiap other fact, property is individual bernilai benar jika property yang tertaut pada other fact tersebut tergolong “individual”. |
| **DR-207 Pair Key** | Untuk setiap other fact, pair key dihitung sebagai property, diikuti “|”, diikuti subject, diikuti “|”, diikuti object text. |
| **DR-208 Reverse Key** | Untuk setiap other fact, reverse key dihitung sebagai property, diikuti “|”, diikuti object text, diikuti “|”, diikuti subject. |
| **DR-209 Reverse Stated Count** | Untuk setiap other fact, reverse stated count adalah jumlah other facts yang terkait dengan other fact tersebut. |
| **DR-210 Reverse is Stated** | Setiap other fact ditandai sebagai “reverse is stated” jika reverse stated count lebih dari 0. |
| **DR-211 Mirror is Concluded** | Setiap other fact ditandai sebagai “mirror is concluded” jika semua kondisi berikut terpenuhi: penanda “symmetric is on” aktif, penanda “property is symmetric” aktif, penanda “property is individual” aktif, dan penanda “reverse is stated” tidak aktif. |
| **DR-212 Name** | Untuk setiap other property, name sama dengan label. |
| **DR-213 Value is Individual** | Setiap other property ditandai sebagai “value is individual” jika property kind adalah “object”. |
| **DR-214 Count of Stated Facts** | Untuk setiap other property, count of stated facts adalah jumlah other facts yang terkait dengan other property tersebut. |
| **DR-215 Name** | Untuk setiap property definition, name sama dengan label. |
| **DR-216 Grandparent Defined Unit** | Untuk setiap property definition, grandparent defined unit ditentukan menurut urutan prioritas berikut:<br>1. 1, jika semua kondisi berikut terpenuhi: penanda “defined” aktif dan property definition ID adalah “isGrandparentOf”;<br>2. dalam semua kasus lainnya, 0. |
| **DR-217 Ancestor Defined Unit** | Untuk setiap property definition, ancestor defined unit ditentukan menurut urutan prioritas berikut:<br>1. 1, jika semua kondisi berikut terpenuhi: penanda “defined” aktif dan property definition ID adalah “isAncestorOf”;<br>2. dalam semua kasus lainnya, 0. |
| **DR-218 Name** | Untuk setiap pick group, name sama dengan label. |
| **DR-219 Name** | Untuk setiap pick link, name sama dengan pick link ID. |
| **DR-220 Name** | Untuk setiap street feature, name sama dengan label. |
| **DR-221 Name** | Untuk setiap street feature group, name sama dengan label. |
| **DR-222 Name** | Untuk setiap fact pattern, name sama dengan fact pattern ID. |
| **DR-223 Name** | Untuk setiap page text, name sama dengan page text ID. |

## 5 Ketertelusuran ke Skema

_Kolom ekspresi memuat definisi aturan dalam notasi Dokumentasi —
logika yang sama dengan yang disimpan dalam buku aturan, ditulis untuk pembaca bisnis._

| Elemen skema | Jenis | Ekspresi |
|----------------|------|------------|
| **Reasoning.Name** | rumus | `Label` |
| **Reasoning.CountOfPeople** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfSchools** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedParentOf** | agregasi | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfStatedChildOf** | agregasi | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfStatedMarriages** | agregasi | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfStatedFriendships** | agregasi | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfStatedEnrollments** | agregasi | `Count(Enrollments via Reasoning)` |
| **Reasoning.CountOfStatedIndividualFacts** | agregasi | `Sum(Individuals.StatedFactCount via Reasoning)` |
| **Reasoning.CountOfCurrentGradeLevels** | agregasi | `Count(GradeLevelRecords via Reasoning)` |
| **Reasoning.CountOfCurrentRoles** | agregasi | `Count(RoleRecords via Reasoning)` |
| **Reasoning.CountOfOtherFacts** | agregasi | `Count(OtherFacts via Reasoning)` |
| **Reasoning.CountOfStatedAncestries** | agregasi | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | rumus | `CountOfStatedParentOf + CountOfStatedChildOf + CountOfStatedMarriages + CountOfStatedFriendships + CountOfStatedEnrollments + CountOfStatedAncestries + CountOfStatedIndividualFacts + CountOfCurrentGradeLevels + CountOfCurrentRoles + CountOfOtherFacts` |
| **Reasoning.CountOfChildOfConclusions** | agregasi | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfParentOfConclusions** | agregasi | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfMirroredMarriages** | agregasi | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfMirroredFriendships** | agregasi | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfMirroredOtherFacts** | agregasi | `Count(OtherFacts via Reasoning)` |
| **Reasoning.CountOfGrandparentConclusions** | agregasi | `Count(Grandparenthoods via Reasoning)` |
| **Reasoning.CountOfPersonConclusions** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStudentConclusions** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfSchoolConclusions** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfAncestorsFromParenthoods** | agregasi | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfAncestorsThroughOthers** | agregasi | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfConclusions** | rumus | `CountOfChildOfConclusions + CountOfParentOfConclusions + CountOfMirroredMarriages + CountOfMirroredFriendships + CountOfGrandparentConclusions + CountOfAncestorsFromParenthoods + CountOfAncestorsThroughOthers + CountOfPersonConclusions + CountOfStudentConclusions + CountOfSchoolConclusions + CountOfMirroredOtherFacts` |
| **Reasoning.CountOfContradictions** | agregasi | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfPersonSchools** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfAxiomViolations** | rumus | `CountOfSelfParenthoods + CountOfReversedParenthoods + CountOfSelfMarriages + CountOfSelfFriendships + CountOfPersonSchools` |
| **Reasoning.CountOfSelfFriendships** | agregasi | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfSelfMarriages** | agregasi | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfReversedParenthoods** | agregasi | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfSelfParenthoods** | agregasi | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfBigSchools** | agregasi | `Count(Individuals via Reasoning)` |
| **Reasoning.IsConsistent** | rumus | `And(CountOfContradictions = 0, CountOfAxiomViolations = 0)` |
| **Reasoning.CountOfPendingAncestries** | agregasi | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfDefinedGrandparent** | agregasi | `Sum(PropertyDefinitions.GrandparentDefinedUnit via Reasoning)` |
| **Reasoning.GrandparentIsDefined** | rumus | `CountOfDefinedGrandparent > 0` |
| **Reasoning.CountOfDefinedAncestor** | agregasi | `Sum(PropertyDefinitions.AncestorDefinedUnit via Reasoning)` |
| **Reasoning.AncestorIsDefined** | rumus | `CountOfDefinedAncestor > 0` |
| **Reasoning.IsComplete** | rumus | `CountOfPendingAncestries = 0` |
| **Reasoning.Summary** | rumus | `Concat(CountOfStatedFacts, " stated facts, ", CountOfConclusions, " conclusions, ", CountOfContradictions, " contradictions")` |
| **Portraits.Name** | rumus | `DisplayName` |
| **Individuals.Name** | rumus | `Label` |
| **Individuals.PortraitImage** | pencarian | `Lookup(Portraits.Image via Portrait)` |
| **Individuals.PortraitName** | pencarian | `Lookup(Portraits.DisplayName via Portrait)` |
| **Individuals.PortraitPage** | pencarian | `Lookup(Portraits.Page via Portrait)` |
| **Individuals.SymmetricIsOn** | pencarian | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Individuals.DomainRangeIsOn** | pencarian | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.SubclassIsOn** | pencarian | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.HasAge** | rumus | `Age <> ""` |
| **Individuals.StatedFactCount** | rumus | `If(IsAssertedPerson, 1, 0) + If(IsAssertedStudent, 1, 0) + If(IsAssertedSchool, 1, 0) + If(HasAge, 1, 0)` |
| **Individuals.CountOfGradeLevelRecords** | agregasi | `Count(GradeLevelRecords via Individual)` |
| **Individuals.LatestGradeLevelSeq** | agregasi | `Max(GradeLevelRecords.StatedSeq via Individual)` |
| **Individuals.LatestGradeLevelRecord** | rumus | `If(CountOfGradeLevelRecords > 0, Concat(IndividualId, "\|hasGradeLevel\|", LatestGradeLevelSeq), "")` |
| **Individuals.HasGradeLevel** | pencarian | `Lookup(GradeLevelRecords.IsOn via LatestGradeLevelRecord)` |
| **Individuals.CurrentGradeLevelRecord** | rumus | `If(HasGradeLevel, LatestGradeLevelRecord, "")` |
| **Individuals.GradeLevel** | pencarian | `Lookup(GradeLevelRecords.GradeLevel via CurrentGradeLevelRecord)` |
| **Individuals.CountOfRoleRecords** | agregasi | `Count(RoleRecords via Individual)` |
| **Individuals.LatestRoleSeq** | agregasi | `Max(RoleRecords.StatedSeq via Individual)` |
| **Individuals.LatestRoleRecord** | rumus | `If(CountOfRoleRecords > 0, Concat(IndividualId, "\|hasRole\|", LatestRoleSeq), "")` |
| **Individuals.HasRole** | pencarian | `Lookup(RoleRecords.IsOn via LatestRoleRecord)` |
| **Individuals.CurrentRoleRecord** | rumus | `If(HasRole, LatestRoleRecord, "")` |
| **Individuals.Role** | pencarian | `Lookup(RoleRecords.Role via CurrentRoleRecord)` |
| **Individuals.SchoolCount** | agregasi | `Count(Enrollments via Student)` |
| **Individuals.StudentCount** | agregasi | `Count(Enrollments via School)` |
| **Individuals.HasStudentEvidence** | rumus | `Or(SchoolCount > 0, HasGradeLevel, HasRole)` |
| **Individuals.IsStudentByDomain** | rumus | `And(DomainRangeIsOn, HasStudentEvidence)` |
| **Individuals.IsStudent** | rumus | `If(Or(IsAssertedStudent, IsStudentByDomain), True())` |
| **Individuals.IsStudentConcluded** | rumus | `If(And(IsStudentByDomain, Not(IsAssertedStudent)), True())` |
| **Individuals.IsPersonBySubclass** | rumus | `And(SubclassIsOn, IsStudent)` |
| **Individuals.IsPerson** | rumus | `If(Or(IsAssertedPerson, IsPersonBySubclass), True())` |
| **Individuals.IsPersonConcluded** | rumus | `If(And(IsPersonBySubclass, Not(IsAssertedPerson)), True())` |
| **Individuals.IsSchoolByRange** | rumus | `And(DomainRangeIsOn, StudentCount > 0)` |
| **Individuals.IsSchool** | rumus | `If(Or(IsAssertedSchool, IsSchoolByRange), True())` |
| **Individuals.IsSchoolConcluded** | rumus | `If(And(IsSchoolByRange, Not(IsAssertedSchool)), True())` |
| **Individuals.Classes** | rumus | `If(IsPerson, If(IsStudent, If(IsSchool, "Person, Student, School", "Person, Student"), If(IsSchool, "Person, School", "Person")), If(IsStudent, If(IsSchool, "Student, School", "Student"), If(IsSchool, "School", "")))` |
| **Individuals.ChildCount** | agregasi | `Count(Parenthoods via Parent)` |
| **Individuals.ParentCount** | agregasi | `Count(Parenthoods via Child)` |
| **Individuals.GrandchildCount** | agregasi | `Count(Grandparenthoods via Grandparent)` |
| **Individuals.GrandparentCount** | agregasi | `Count(Grandparenthoods via Grandchild)` |
| **Individuals.DescendantCount** | agregasi | `Count(Ancestries via Ancestor)` |
| **Individuals.AncestorCount** | agregasi | `Count(Ancestries via Descendant)` |
| **Individuals.StatedSpouseCount** | agregasi | `Count(Marriages via PartnerA)` |
| **Individuals.MirroredSpouseCount** | agregasi | `Count(Marriages via PartnerB)` |
| **Individuals.SpouseCount** | rumus | `StatedSpouseCount + MirroredSpouseCount` |
| **Individuals.StatedFriendCount** | agregasi | `Count(Friendships via FriendA)` |
| **Individuals.MirroredFriendCount** | agregasi | `Count(Friendships via FriendB)` |
| **Individuals.FriendCount** | rumus | `StatedFriendCount + MirroredFriendCount` |
| **Individuals.BigSchoolMinSize** | pencarian | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.IsBigSchool** | rumus | `If(And(IsSchool, StudentCount >= BigSchoolMinSize), True())` |
| **Individuals.IsEmptyBuilding** | rumus | `If(And(IsSchool, StudentCount = 0), True())` |
| **Individuals.BigSchoolEnrollmentCount** | agregasi | `Count(Enrollments via Student)` |
| **Individuals.AttendsBigSchool** | rumus | `If(BigSchoolEnrollmentCount > 0, True())` |
| **Individuals.IsPersonAndSchool** | rumus | `If(And(Or(IsPerson, IsStudent), IsSchool), True())` |
| **Parenthoods.Name** | rumus | `Concat(ParentLabel, " is parent of ", ChildLabel)` |
| **Parenthoods.ParentLabel** | pencarian | `Lookup(Individuals.Label via Parent)` |
| **Parenthoods.ChildLabel** | pencarian | `Lookup(Individuals.Label via Child)` |
| **Parenthoods.InverseIsOn** | pencarian | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **Parenthoods.SymmetricIsOn** | pencarian | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Parenthoods.DisjointIsOn** | pencarian | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **Parenthoods.ParentOfHolds** | rumus | `If(Or(IsStatedAsParentOf, And(InverseIsOn, IsStatedAsChildOf)), True())` |
| **Parenthoods.ChildOfHolds** | rumus | `If(Or(IsStatedAsChildOf, And(InverseIsOn, IsStatedAsParentOf)), True())` |
| **Parenthoods.ParentOfIsConcluded** | rumus | `If(And(ParentOfHolds, Not(IsStatedAsParentOf)), True())` |
| **Parenthoods.ChildOfIsConcluded** | rumus | `If(And(ChildOfHolds, Not(IsStatedAsChildOf)), True())` |
| **Parenthoods.ParentChildKey** | rumus | `Concat(Parent, "\|", Child)` |
| **Parenthoods.ChildParentKey** | rumus | `Concat(Child, "\|", Parent)` |
| **Parenthoods.SpouseAsStatedCount** | agregasi | `Count(Marriages via PairKey)` |
| **Parenthoods.SpouseAsMirroredCount** | agregasi | `Count(Marriages via PairKey)` |
| **Parenthoods.ParentIsSpouseOfChild** | rumus | `Or(SpouseAsStatedCount > 0, And(SymmetricIsOn, SpouseAsMirroredCount > 0))` |
| **Parenthoods.IsContradiction** | rumus | `If(And(DisjointIsOn, ParentOfHolds, ParentIsSpouseOfChild), True())` |
| **Parenthoods.IsSelfLink** | rumus | `If(And(ParentOfHolds, Parent = Child), True())` |
| **Parenthoods.ReverseRowCount** | agregasi | `Count(Parenthoods via ParentChildKey)` |
| **Parenthoods.IsReversed** | rumus | `If(And(ParentOfHolds, ReverseRowCount > 0, Parent <> Child), True())` |
| **Marriages.Name** | rumus | `Concat(PartnerALabel, " is spouse of ", PartnerBLabel)` |
| **Marriages.PartnerALabel** | pencarian | `Lookup(Individuals.Label via PartnerA)` |
| **Marriages.PartnerBLabel** | pencarian | `Lookup(Individuals.Label via PartnerB)` |
| **Marriages.SymmetricIsOn** | pencarian | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Marriages.PairKey** | rumus | `Concat(PartnerA, "\|", PartnerB)` |
| **Marriages.ReverseKey** | rumus | `Concat(PartnerB, "\|", PartnerA)` |
| **Marriages.ReverseStatedCount** | agregasi | `Count(Marriages via PairKey)` |
| **Marriages.ReverseIsStated** | rumus | `ReverseStatedCount > 0` |
| **Marriages.MirrorIsConcluded** | rumus | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Marriages.IsSelfLink** | rumus | `If(PartnerA = PartnerB, True())` |
| **Friendships.Name** | rumus | `Concat(FriendALabel, " is friend of ", FriendBLabel)` |
| **Friendships.FriendALabel** | pencarian | `Lookup(Individuals.Label via FriendA)` |
| **Friendships.FriendBLabel** | pencarian | `Lookup(Individuals.Label via FriendB)` |
| **Friendships.SymmetricIsOn** | pencarian | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Friendships.PairKey** | rumus | `Concat(FriendA, "\|", FriendB)` |
| **Friendships.ReverseKey** | rumus | `Concat(FriendB, "\|", FriendA)` |
| **Friendships.ReverseStatedCount** | agregasi | `Count(Friendships via PairKey)` |
| **Friendships.ReverseIsStated** | rumus | `ReverseStatedCount > 0` |
| **Friendships.MirrorIsConcluded** | rumus | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Friendships.IsSelfLink** | rumus | `If(FriendA = FriendB, True())` |
| **Enrollments.Name** | rumus | `Concat(StudentLabel, " attends ", SchoolLabel)` |
| **Enrollments.StudentLabel** | pencarian | `Lookup(Individuals.Label via Student)` |
| **Enrollments.SchoolLabel** | pencarian | `Lookup(Individuals.Label via School)` |
| **Enrollments.SchoolIsBig** | pencarian | `Lookup(Individuals.IsBigSchool via School)` |
| **Grandparenthoods.Name** | rumus | `If(Links, Concat(GrandparentLabel, " is grandparent of ", GrandchildLabel), Concat("(", UpperLink, " does not lead to ", LowerLink, ")"))` |
| **Grandparenthoods.Grandparent** | pencarian | `Lookup(Parenthoods.Parent via UpperLink)` |
| **Grandparenthoods.UpperChild** | pencarian | `Lookup(Parenthoods.Child via UpperLink)` |
| **Grandparenthoods.LowerParent** | pencarian | `Lookup(Parenthoods.Parent via LowerLink)` |
| **Grandparenthoods.Grandchild** | pencarian | `Lookup(Parenthoods.Child via LowerLink)` |
| **Grandparenthoods.GrandparentLabel** | pencarian | `Lookup(Parenthoods.ParentLabel via UpperLink)` |
| **Grandparenthoods.GrandchildLabel** | pencarian | `Lookup(Parenthoods.ChildLabel via LowerLink)` |
| **Grandparenthoods.UpperHolds** | pencarian | `Lookup(Parenthoods.ParentOfHolds via UpperLink)` |
| **Grandparenthoods.LowerHolds** | pencarian | `Lookup(Parenthoods.ParentOfHolds via LowerLink)` |
| **Grandparenthoods.Links** | rumus | `And(UpperChild = LowerParent, Grandparent <> Grandchild)` |
| **Grandparenthoods.ChainIsOn** | pencarian | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **Grandparenthoods.GrandparentIsDefined** | pencarian | `Lookup(Reasoning.GrandparentIsDefined via Reasoning)` |
| **Grandparenthoods.Holds** | rumus | `If(And(Links, ChainIsOn, GrandparentIsDefined, UpperHolds, LowerHolds), True())` |
| **Grandparenthoods.HoldsUnit** | rumus | `If(Holds, 1, 0)` |
| **Grandparenthoods.PairKey** | rumus | `If(Links, Concat(Grandparent, "\|isGrandparentOf\|", Grandchild), "")` |
| **Grandparenthoods.FirstHoldingPath** | agregasi | `Min(Grandparenthoods.PathNumber via PairKey)` |
| **Grandparenthoods.IsConcluded** | rumus | `If(And(Holds, PathNumber = FirstHoldingPath), True())` |
| **Ancestries.Name** | rumus | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel)` |
| **Ancestries.AncestorLabel** | pencarian | `Lookup(Individuals.Label via Ancestor)` |
| **Ancestries.DescendantLabel** | pencarian | `Lookup(Individuals.Label via Descendant)` |
| **Ancestries.SubpropertyIsOn** | pencarian | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **Ancestries.AncestorIsDefined** | pencarian | `Lookup(Reasoning.AncestorIsDefined via Reasoning)` |
| **Ancestries.PairKey** | rumus | `Concat(Ancestor, "\|", Descendant)` |
| **Ancestries.HoldingParenthoodCount** | agregasi | `Count(Parenthoods via ParentChildKey)` |
| **Ancestries.FollowsFromParenthood** | rumus | `And(SubpropertyIsOn, AncestorIsDefined, HoldingParenthoodCount > 0)` |
| **Ancestries.HoldsDirectly** | rumus | `If(Or(IsStated, FollowsFromParenthood), True())` |
| **Ancestries.CountOfPathsInRound1** | agregasi | `Sum(AncestryPaths.FiresInRound1Unit via Whole)` |
| **Ancestries.HoldsAfterRound1** | rumus | `If(Or(HoldsDirectly, CountOfPathsInRound1 > 0), True())` |
| **Ancestries.CountOfPathsInRound2** | agregasi | `Sum(AncestryPaths.FiresInRound2Unit via Whole)` |
| **Ancestries.HoldsAfterRound2** | rumus | `If(Or(HoldsAfterRound1, CountOfPathsInRound2 > 0), True())` |
| **Ancestries.CountOfPathsInRound3** | agregasi | `Sum(AncestryPaths.FiresInRound3Unit via Whole)` |
| **Ancestries.HoldsAfterRound3** | rumus | `If(Or(HoldsAfterRound2, CountOfPathsInRound3 > 0), True())` |
| **Ancestries.Holds** | rumus | `If(HoldsAfterRound3, True())` |
| **Ancestries.IsConcluded** | rumus | `If(And(Holds, Not(IsStated)), True())` |
| **Ancestries.IsConcludedFromParenthood** | rumus | `If(And(IsConcluded, FollowsFromParenthood), True())` |
| **Ancestries.IsConcludedThroughOthers** | rumus | `If(And(IsConcluded, Not(FollowsFromParenthood)), True())` |
| **Ancestries.CountOfPendingPaths** | agregasi | `Sum(AncestryPaths.PendingUnit via Whole)` |
| **Ancestries.IsPending** | rumus | `CountOfPendingPaths > 0` |
| **AncestryPaths.Name** | rumus | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel, " through ", MiddleLabel)` |
| **AncestryPaths.AncestorLabel** | pencarian | `Lookup(Ancestries.AncestorLabel via Upper)` |
| **AncestryPaths.MiddleLabel** | pencarian | `Lookup(Ancestries.DescendantLabel via Upper)` |
| **AncestryPaths.DescendantLabel** | pencarian | `Lookup(Ancestries.DescendantLabel via Lower)` |
| **AncestryPaths.TransitiveIsOn** | pencarian | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **AncestryPaths.UpperHoldsDirectly** | pencarian | `Lookup(Ancestries.HoldsDirectly via Upper)` |
| **AncestryPaths.LowerHoldsDirectly** | pencarian | `Lookup(Ancestries.HoldsDirectly via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound1** | pencarian | `Lookup(Ancestries.HoldsAfterRound1 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound1** | pencarian | `Lookup(Ancestries.HoldsAfterRound1 via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound2** | pencarian | `Lookup(Ancestries.HoldsAfterRound2 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound2** | pencarian | `Lookup(Ancestries.HoldsAfterRound2 via Lower)` |
| **AncestryPaths.UpperHolds** | pencarian | `Lookup(Ancestries.Holds via Upper)` |
| **AncestryPaths.LowerHolds** | pencarian | `Lookup(Ancestries.Holds via Lower)` |
| **AncestryPaths.WholeHolds** | pencarian | `Lookup(Ancestries.Holds via Whole)` |
| **AncestryPaths.FiresInRound1Unit** | rumus | `If(And(TransitiveIsOn, UpperHoldsDirectly, LowerHoldsDirectly), 1, 0)` |
| **AncestryPaths.FiresInRound2Unit** | rumus | `If(And(TransitiveIsOn, UpperHoldsAfterRound1, LowerHoldsAfterRound1), 1, 0)` |
| **AncestryPaths.FiresInRound3Unit** | rumus | `If(And(TransitiveIsOn, UpperHoldsAfterRound2, LowerHoldsAfterRound2), 1, 0)` |
| **AncestryPaths.PendingUnit** | rumus | `If(And(TransitiveIsOn, UpperHolds, LowerHolds, Not(WholeHolds)), 1, 0)` |
| **GradeLevelRecords.Name** | rumus | `Concat(IndividualLabel, " has grade level ", GradeLevel)` |
| **GradeLevelRecords.IndividualLabel** | pencarian | `Lookup(Individuals.Label via Individual)` |
| **GradeLevelRecords.IndividualLatestSeq** | pencarian | `Lookup(Individuals.LatestGradeLevelSeq via Individual)` |
| **GradeLevelRecords.IsCurrent** | rumus | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **RoleRecords.Name** | rumus | `Concat(IndividualLabel, " has role ", Role)` |
| **RoleRecords.IndividualLabel** | pencarian | `Lookup(Individuals.Label via Individual)` |
| **RoleRecords.IndividualLatestSeq** | pencarian | `Lookup(Individuals.LatestRoleSeq via Individual)` |
| **RoleRecords.IsCurrent** | rumus | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **OtherFacts.Name** | rumus | `Concat(Subject, " ", Property, " ", ObjectText)` |
| **OtherFacts.SymmetricIsOn** | pencarian | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **OtherFacts.PropertyIsSymmetric** | pencarian | `Lookup(OtherProperties.IsSymmetric via Property)` |
| **OtherFacts.PropertyIsIndividual** | pencarian | `Lookup(OtherProperties.ValueIsIndividual via Property)` |
| **OtherFacts.PairKey** | rumus | `Concat(Property, "\|", Subject, "\|", ObjectText)` |
| **OtherFacts.ReverseKey** | rumus | `Concat(Property, "\|", ObjectText, "\|", Subject)` |
| **OtherFacts.ReverseStatedCount** | agregasi | `Count(OtherFacts via PairKey)` |
| **OtherFacts.ReverseIsStated** | rumus | `ReverseStatedCount > 0` |
| **OtherFacts.MirrorIsConcluded** | rumus | `If(And(SymmetricIsOn, PropertyIsSymmetric, PropertyIsIndividual, Not(ReverseIsStated)), True())` |
| **OtherProperties.Name** | rumus | `Label` |
| **OtherProperties.ValueIsIndividual** | rumus | `If(PropertyKind = "object", True())` |
| **OtherProperties.CountOfStatedFacts** | agregasi | `Count(OtherFacts via Property)` |
| **PropertyDefinitions.Name** | rumus | `Label` |
| **PropertyDefinitions.GrandparentDefinedUnit** | rumus | `If(And(IsDefined, PropertyDefinitionId = "isGrandparentOf"), 1, 0)` |
| **PropertyDefinitions.AncestorDefinedUnit** | rumus | `If(And(IsDefined, PropertyDefinitionId = "isAncestorOf"), 1, 0)` |
| **PickGroups.Name** | rumus | `Label` |
| **PickLinks.Name** | rumus | `PickLinkId` |
| **StreetFeatures.Name** | rumus | `Label` |
| **StreetFeatureGroups.Name** | rumus | `Label` |
| **FactPatterns.Name** | rumus | `FactPatternId` |
| **PageTexts.Name** | rumus | `PageTextId` |

---

> **RuleSpeak®** — notasi aturan bisnis deklaratif ciptaan **Ronald G. Ross** yang mengikuti konvensi **SBVR** — segera hadir. Sampai saat itu, halaman ini menampilkan dokumentasi biasa. [www.RonRoss.info](https://www.RonRoss.info)
