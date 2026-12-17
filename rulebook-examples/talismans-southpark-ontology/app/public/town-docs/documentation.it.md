# 📘 South Park ontology, in SDLAF — Documentazione

_Jessica Talisman's South Park ontology as an ordinary rulebook: Schema, Data, Lookups, Aggregations and side-effect-free Functions. Every fact her page can state is a row or a column of the table it is about (a person, a parenthood, a marriage, a friendship, an enrollment, a grade level), every one of her five rules is a field, and FactPatterns says where each kind of fact lives, so the same facts go to her ontology and come back. This rebuild added two rules to her five, here as in the ontology: Subproperty (a parent is an ancestor) and Transitive (an ancestor of an ancestor is an ancestor), in Ancestries and AncestryPaths._

> Regole di business dichiarative generate dal libro delle regole. Ogni enunciato
> esprime una verità del dominio di business — non è una procedura né un imperativo.
> Le formule del libro delle regole sono l'unica fonte di verità; questo documento
> ne è la lettura in linguaggio chiaro.

## 1 Vocabolario di business

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Reasoning** | The one world the rules reason over, and the switch of each rule: her five, and the two this rebuild added (Subproperty and Transitive). Every table links here, so each rule's switch is one lookup away from the field it gates, and every count of the world rolls up to this row. | — |
| Name | Uguale a label. | _The world's name._ |
| Label | Un attributo definito. | _The name the page shows._ |
| Big School Min Size | Un attributo definito. | _A setting of the town: a school with at least this many students is a big school._ |
| Big School is on | Vero quando una stringa vuota. | _A switch of the pages, never of the town: whether the pages show the class Big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Big School Student is on | Vero quando una stringa vuota. | _A switch of the pages, never of the town: whether the pages show the class At a big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Empty Building is on | Vero quando una stringa vuota. | _A switch of the pages, never of the town: whether the pages show the class Empty building (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Street Friends Play is on | Vero quando una stringa vuota. | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Juggler is on | Vero quando una stringa vuota. | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Sibling Fights is on | Vero quando una stringa vuota. | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Favorite Color is on | Vero quando una stringa vuota. | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Address is on | Vero quando una stringa vuota. | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Student Cap is on | Vero quando una stringa vuota. | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Go to School is on | Vero quando una stringa vuota. | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Big School is on | Vero quando una stringa vuota. | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street School Bus is on | Vero quando una stringa vuota. | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Empty School is on | Vero quando una stringa vuota. | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Speed | Un attributo definito. | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Street Note is Closed | Vero quando una stringa vuota. | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Inverse is on | Vero quando una stringa vuota. | _Her Inverse rule: a parenthood stated from one end is also true from the other._ |
| Symmetric is on | Vero quando una stringa vuota. | _Her Symmetric rule: a marriage or a friendship is true for both people._ |
| Chain is on | Vero quando una stringa vuota. | _Her Property chain rule: a parent of a parent is a grandparent._ |
| Domain Range is on | Vero quando una stringa vuota. | _Her Domain and range rule, as this rebuild tells it: who attends, or has a grade level or a role, is a Student (her explainer concludes Person there); the place attended is a School._ |
| Disjoint is on | Vero quando una stringa vuota. | _Her Disjoint rule: nobody is both the parent and the spouse of the same person._ |
| Subproperty is on | Vero quando una stringa vuota. | _The Subproperty rule, which this rebuild added: a parent is also an ancestor (isParentOf is a subproperty of isAncestorOf)._ |
| Transitive is on | Vero quando una stringa vuota. | _The Transitive rule, which this rebuild added: an ancestor of an ancestor is an ancestor (isAncestorOf is transitive)._ |
| Subclass is on | Vero quando una stringa vuota. | _The Subclass rule, which this rebuild added: a member of a class is a member of the class it is a kind of (a Student is a Person)._ |
| Count of People | Il numero di individuals del reasoning che sono person. | _Individuals known to be a Person, asserted or concluded._ |
| Count of Schools | Il numero di individuals del reasoning che sono school. | _Individuals known to be a School, asserted or concluded._ |
| Count of Stated Parent of | Il numero di parenthoods del reasoning che sono stated as parent of. | _Stated isParentOf facts._ |
| Count of Stated Child of | Il numero di parenthoods del reasoning che sono stated as child of. | _Stated isChildOf facts._ |
| Count of Stated Marriages | Il numero di marriages collegati a il reasoning. | _Stated isSpouseOf facts._ |
| Count of Stated Friendships | Il numero di friendships collegati a il reasoning. | _Stated isFriendOf facts._ |
| Count of Stated Enrollments | Il numero di enrollments collegati a il reasoning. | _Stated attends facts._ |
| Count of Stated Individual Facts | Il totale di stated fact count tra i individuals collegati a il reasoning. | _Facts stated on an individual's own row: its asserted classes and its age._ |
| Count of Current Grade Levels | Il numero di grade level records del reasoning che sono current. | _Grade levels in effect (one per individual)._ |
| Count of Current Roles | Il numero di role records del reasoning che sono current. | _Roles in effect (one per individual)._ |
| Count of Other Facts | Il numero di other facts collegati a il reasoning. | _Stated facts this model has no table or column for._ |
| Count of Stated Ancestries | Il numero di ancestries del reasoning che sono stated. | _Ancestor facts somebody stated outright._ |
| Count of Stated Facts | Calcolato come il count of stated parent of più il count of stated child of più il count of stated marriages più il count of stated friendships più il count of stated enrollments più il count of stated ancestries più il count of stated individual facts più il count of current grade levels più il count of current roles più il count of other facts. | _Every stated fact in effect: what her page counts as stated._ |
| Count of Child of Conclusions | Il numero di parenthoods del reasoning che sono child of is concluded. | _isChildOf facts the Inverse rule concludes._ |
| Count of Parent of Conclusions | Il numero di parenthoods del reasoning che sono parent of is concluded. | _isParentOf facts the Inverse rule concludes._ |
| Count of Mirrored Marriages | Il numero di marriages del reasoning che sono mirror is concluded. | _isSpouseOf facts the Symmetric rule concludes._ |
| Count of Mirrored Friendships | Il numero di friendships del reasoning che sono mirror is concluded. | _isFriendOf facts the Symmetric rule concludes._ |
| Count of Mirrored Other Facts | Il numero di other facts del reasoning che sono mirror is concluded. | _Facts about her other properties that the Symmetric rule concludes._ |
| Count of Grandparent Conclusions | Il numero di grandparenthoods del reasoning che sono concluded. | _isGrandparentOf facts the Property chain rule concludes, each pair once._ |
| Count of Person Conclusions | Il numero di individuals del reasoning che sono person concluded. | _Individuals concluded (not asserted) to be a Person: by the Subclass rule, from being a Student._ |
| Count of Student Conclusions | Il numero di individuals del reasoning che sono student concluded. | _Individuals concluded (not asserted) to be a Student: by the Domain and range rule._ |
| Count of School Conclusions | Il numero di individuals del reasoning che sono school concluded. | _Individuals concluded (not asserted) to be a School._ |
| Count of Ancestors From Parenthoods | Il numero di ancestries del reasoning che sono concluded from parenthood. | _Ancestors the Subproperty rule concludes: a parent, whom nobody stated to be an ancestor._ |
| Count of Ancestors Through Others | Il numero di ancestries del reasoning che sono concluded through others. | _Ancestors the Transitive rule concludes: an ancestor of an ancestor._ |
| Count of Conclusions | Calcolato come il count of child of conclusions più il count of parent of conclusions più il count of mirrored marriages più il count of mirrored friendships più il count of grandparent conclusions più il count of ancestors from parenthoods più il count of ancestors through others più il count of person conclusions più il count of student conclusions più il count of school conclusions più il count of mirrored other facts. | _Every fact the rules conclude that nobody stated._ |
| Count of Contradictions | Il numero di parenthoods del reasoning che sono contradiction. | _Parenthoods the Disjoint rule objects to._ |
| Count of Person Schools | Il numero di individuals del reasoning che sono person and school. | _Individuals that are both a person and a school._ |
| Count of Axiom Violations | Calcolato come il count of self parenthoods più il count of reversed parenthoods più il count of self marriages più il count of self friendships più il count of person schools. | _What the ontology's own axioms forbid and the rows state anyway: self links, parenthoods both ways, a person that is a school. Her explainer refuses a self link without a word; here it is counted._ |
| Count of Self Friendships | Il numero di friendships del reasoning che sono self link. | _Friendships of someone with themselves._ |
| Count of Self Marriages | Il numero di marriages del reasoning che sono self link. | _Marriages of someone with themselves._ |
| Count of Reversed Parenthoods | Il numero di parenthoods del reasoning che sono reversed. | _Parenthoods that run both ways between two people._ |
| Count of Self Parenthoods | Il numero di parenthoods del reasoning che sono self link. | _Parenthoods of someone with themselves._ |
| Count of Big Schools | Il numero di individuals del reasoning che sono big school. | _How many big schools the town has._ |
| Is Consistent | Vero quando vale tutto quanto segue: il count of contradictions è 0 e il count of axiom violations è 0. | _No contradiction of her disjoint rule, and nothing the ontology's axioms forbid._ |
| Count of Pending Ancestries | Il numero di ancestries del reasoning che sono pending. | _Ancestors the Transitive rule concludes and three rounds did not reach (a line of more than 8 links)._ |
| Count of Defined Grandparent | Il totale di grandparent defined unit tra i property definitions collegati a il reasoning. | _1 when isGrandparentOf is in the town's ontology._ |
| Grandparent is Defined | Vero quando il count of defined grandparent è maggiore di 0. | _isGrandparentOf is in the town's ontology: switched off, the Property chain concludes no grandparent._ |
| Count of Defined Ancestor | Il totale di ancestor defined unit tra i property definitions collegati a il reasoning. | _1 when isAncestorOf is in the town's ontology._ |
| Ancestor is Defined | Vero quando il count of defined ancestor è maggiore di 0. | _isAncestorOf is in the town's ontology: switched off, the Subproperty rule concludes no ancestor (and so Transitive none either)._ |
| Is Complete | Vero quando il count of pending ancestries è 0. | _True when nothing is left to conclude: no two ancestries that hold meet without the ancestry they make up holding too._ |
| Summary | Calcolato come il count of stated facts, seguito da « stated facts, », seguito da il count of conclusions, seguito da « conclusions, », seguito da il count of contradictions, seguito da « contradictions». | _The whole world in one line._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Label | Big School Min Size | Big School is on | Big School Student is on | Empty Building is on | Street Friends Play is on | Street Juggler is on | Street Sibling Fights is on | Street Favorite Color is on | Street Address is on | Street Student Cap is on | Street Go to School is on | Street Big School is on | Street School Bus is on | Street Empty School is on | Street Speed | Street Note is Closed | Inverse is on | Symmetric is on | Chain is on | Domain Range is on | Disjoint is on | Subproperty is on | Transitive is on | Subclass is on | Count of People ƒ | Count of Schools ƒ | Count of Stated Parent of ƒ | Count of Stated Child of ƒ | Count of Stated Marriages ƒ | Count of Stated Friendships ƒ | Count of Stated Enrollments ƒ | Count of Stated Individual Facts ƒ | Count of Current Grade Levels ƒ | Count of Current Roles ƒ | Count of Other Facts ƒ | Count of Stated Ancestries ƒ | Count of Stated Facts ƒ | Count of Child of Conclusions ƒ | Count of Parent of Conclusions ƒ | Count of Mirrored Marriages ƒ | Count of Mirrored Friendships ƒ | Count of Mirrored Other Facts ƒ | Count of Grandparent Conclusions ƒ | Count of Person Conclusions ƒ | Count of Student Conclusions ƒ | Count of School Conclusions ƒ | Count of Ancestors From Parenthoods ƒ | Count of Ancestors Through Others ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Person Schools ƒ | Count of Axiom Violations ƒ | Count of Self Friendships ƒ | Count of Self Marriages ƒ | Count of Reversed Parenthoods ƒ | Count of Self Parenthoods ƒ | Count of Big Schools ƒ | Is Consistent ƒ | Count of Pending Ancestries ƒ | Count of Defined Grandparent ƒ | Grandparent is Defined ƒ | Count of Defined Ancestor ƒ | Ancestor is Defined ƒ | Is Complete ƒ | Summary ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| South Park | South Park | 2 | true | true | true | true | true | true | true | true | true | true | true | true | true | 2 | true | true | true | false | true | false | false | false | false | 1 | 1 | 2 | 0 | 1 | 1 | 2 | 1 | 1 | 1 | 1 | 0 | 10 | 2 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | 1 | 0 | 0 | 7 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | true | 0 | 0 | false | 0 | false | true | 10 stated facts, 7 conclusions, 0 contradictions |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Portrait** | The picture of each individual, linked from its Fandom page (never downloaded). | — |
| Name | Uguale a display name. | _Order 1. The portrait's name._ |
| Display Name | Un attributo definito. | _The name on the portrait's Fandom page._ |
| Page | Un attributo definito. | _The Fandom page credited for the portrait._ |
| Image | Un attributo definito. | _The original Fandom image._ |
| Sort Order | Un attributo definito. | _Position in the credits._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Display Name | Page | Image | Sort Order |
|---|---|---|---|---|
| Marvin Marsh | Marvin Marsh | https://southpark.fandom.com/wiki/Marvin_Marsh | https://static.wikia.nocookie.net/southpark/images/d/db/Marsh-family-grandpa-marsh-w-purple-blanket.png/revision/latest | 1 |
| Randy Marsh | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | 2 |
| Sharon Marsh | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | 3 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Individual** | Every individual of the world (owl:Thing). What is said about one individual alone is a column of its row: its age, and whether it is asserted to be a Person or a School. Whether it IS a Person or a School is a formula, because the Domain and range rule can conclude it. Everything it is linked to (parents, children, grandchildren, descendants, spouses, friends, schools, students) rolls up here. | — |
| Name | Uguale a label. | _The individual's name._ |
| Label | Un attributo definito. | _The name the page shows._ |
| Sort Order | Un attributo definito. | _Position in the cast._ |
| Reasoning | Un attributo definito. | _The world this row belongs to._ |
| Portrait | Un attributo definito. | _The individual's picture._ |
| Portrait Image | Ripreso dal portrait collegato. | _The picture's address._ |
| Portrait Name | Il display name del portrait collegato dell'individual. | _Whose picture it is._ |
| Portrait Page | Ripreso dal portrait collegato. | _The page the picture is linked from._ |
| Symmetric is on | Vero quando il reasoning collegato è on. | _The Symmetric rule's switch._ |
| Domain Range is on | Vero quando il reasoning collegato è on. | _The Domain and range rule's switch._ |
| Subclass is on | Vero quando il reasoning collegato è on. | _The Subclass rule's switch._ |
| Is Asserted Person | Vero quando una stringa vuota. | _Stated: this individual is a Person (her isA Person)._ |
| Is Asserted School | Vero quando una stringa vuota. | _Stated: this individual is a School (her isA School)._ |
| Is Asserted Student | Vero quando una stringa vuota. | _Stated: this individual is a Student (her isA Student, a class this rebuild added: a kind of Person)._ |
| Age | Un attributo definito. | _Stated age (her hasAge)._ |
| Has Age | Vero quando l'age ha un valore. | _An age is stated._ |
| Stated Fact Count | Calcolato come il numero delle seguenti condizioni soddisfatte: l'indicatore “asserted person” è attivo; l'indicatore “asserted student” è attivo; l'indicatore “asserted school” è attivo; e l'indicatore “age” è attivo. | _Facts stated on this row itself._ |
| Count of Grade Level Records | Il numero di grade level records collegati a l'individual. | _How many hasGradeLevel records this individual has, switched on or off._ |
| Latest Grade Level Seq | Il valore massimo di stated seq tra i grade level records collegati a l'individual. | _When the latest hasGradeLevel record was stated._ |
| Latest Grade Level Record | Determinato per priorità: l'individual ID, seguito da «|hasGradeLevel|», seguito da il latest grade level seq se il count of grade level records è maggiore di 0; in tutti gli altri casi, una stringa vuota. | _Key of the latest hasGradeLevel record._ |
| Has Grade Level | Vero quando il latest grade level record collegato è on. | _A hasGradeLevel value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Grade Level Record | Determinato per priorità: il latest grade level record se l'indicatore “grade level” è attivo; in tutti gli altri casi, una stringa vuota. | _Key of the hasGradeLevel record in effect, when there is one._ |
| Grade Level | Ripreso dal current grade level record collegato. | _The hasGradeLevel value in effect._ |
| Count of Role Records | Il numero di role records collegati a l'individual. | _How many hasRole records this individual has, switched on or off._ |
| Latest Role Seq | Il valore massimo di stated seq tra i role records collegati a l'individual. | _When the latest hasRole record was stated._ |
| Latest Role Record | Determinato per priorità: l'individual ID, seguito da «|hasRole|», seguito da il latest role seq se il count of role records è maggiore di 0; in tutti gli altri casi, una stringa vuota. | _Key of the latest hasRole record._ |
| Has Role | Vero quando il latest role record collegato è on. | _A hasRole value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Role Record | Determinato per priorità: il latest role record se l'indicatore “role” è attivo; in tutti gli altri casi, una stringa vuota. | _Key of the hasRole record in effect, when there is one._ |
| Role | Ripreso dal current role record collegato. | _The hasRole value in effect._ |
| School Count | Il numero di enrollments collegati a l'individual. | _Places this individual attends._ |
| Student Count | Il numero di enrollments collegati a l'individual. | _Individuals who attend this one._ |
| Has Student Evidence | Vero quando vale almeno una delle seguenti: il school count è maggiore di 0; l'indicatore “grade level” è attivo; o l'indicatore “role” è attivo. | _Something is stated that only a Student has: it attends a place, or has a grade level or a role (the domain of attends, hasGradeLevel and hasRole)._ |
| Is Student by Domain | Vero quando vale tutto quanto segue: l'indicatore “domain range is on” è attivo e l'indicatore “student evidence” è attivo. | _The Domain and range rule makes this individual a Student._ |
| Is Student | Vero quando vale almeno una delle seguenti: l'indicatore “asserted student” è attivo o l'indicatore “student by domain” è attivo. | _Known to be a Student: asserted, or concluded by the Domain and range rule. Not known otherwise (never false)._ |
| Is Student Concluded | Vero quando vale tutto quanto segue: l'indicatore “student by domain” è attivo e l'indicatore “asserted student” non è attivo. | _Concluded to be a Student, with nobody having stated it._ |
| Is Person by Subclass | Vero quando vale tutto quanto segue: l'indicatore “subclass is on” è attivo e l'indicatore “student” è attivo. | _The Subclass rule makes this individual a Person: it is a Student, and a Student is a kind of Person._ |
| Is Person | Vero quando vale almeno una delle seguenti: l'indicatore “asserted person” è attivo o l'indicatore “person by subclass” è attivo. | _Known to be a Person: asserted, or concluded from being a Student by the Subclass rule. Not known otherwise (never false)._ |
| Is Person Concluded | Vero quando vale tutto quanto segue: l'indicatore “person by subclass” è attivo e l'indicatore “asserted person” non è attivo. | _Concluded to be a Person (by the Subclass rule, from being a Student), with nobody having stated it._ |
| Is School by Range | Vero quando vale tutto quanto segue: l'indicatore “domain range is on” è attivo e il student count è maggiore di 0. | _The Domain and range rule makes this individual a School: somebody attends it._ |
| Is School | Vero quando vale almeno una delle seguenti: l'indicatore “asserted school” è attivo o l'indicatore “school by range” è attivo. | _Known to be a School: asserted or concluded. Not known otherwise._ |
| Is School Concluded | Vero quando vale tutto quanto segue: l'indicatore “school by range” è attivo e l'indicatore “asserted school” non è attivo. | _Concluded to be a School, with nobody having stated it._ |
| Classes | Determinato per priorità: «Person, Student, School» se l'indicatore “school” è attivo, in tutti gli altri casi «Person, Student» se l'indicatore “student” è attivo, in tutti gli altri casi «Person, School» se l'indicatore “school” è attivo, in tutti gli altri casi «Person» se l'indicatore “person” è attivo; «Student, School» se l'indicatore “school” è attivo, in tutti gli altri casi «Student» se l'indicatore “student” è attivo; «School» se l'indicatore “school” è attivo; in tutti gli altri casi, una stringa vuota. | _What this individual is known to be._ |
| Child Count | Il numero di parenthoods dell'individual che sono parent of holds. | _The is parent of links this individual's card lists: parenthoods in which it is the parent, stated that way, or concluded by the Inverse rule from an is child of._ |
| Parent Count | Il numero di parenthoods dell'individual che sono child of holds. | _The is child of links this individual's card lists: parenthoods in which it is the child, stated that way, or concluded by the Inverse rule from an is parent of. A parenthood stated only as is parent of is not counted here until the Inverse rule is on._ |
| Grandchild Count | Il numero di grandparenthoods dell'individual che sono concluded. | _Grandchildren the Property chain rule concludes._ |
| Grandparent Count | Il numero di grandparenthoods dell'individual che sono concluded. | _Grandparents the Property chain rule concludes._ |
| Descendant Count | Il numero di ancestries dell'individual che soddisfano: . | _Everybody this individual is an ancestor of, stated or concluded by the Subproperty and Transitive rules: with both off and nothing stated, nobody._ |
| Ancestor Count | Il numero di ancestries dell'individual che soddisfano: . | _Everybody who is an ancestor of this individual, stated or concluded by the Subproperty and Transitive rules._ |
| Stated Spouse Count | Il numero di marriages collegati a l'individual. | _Marriages this individual stated._ |
| Mirrored Spouse Count | Il numero di marriages dell'individual che sono mirror is concluded. | _Marriages stated by the other partner that the Symmetric rule mirrors to this one._ |
| Spouse Count | Calcolato come il stated spouse count più il mirrored spouse count. | _The is spouse of links this individual's card lists: the marriages it stated, and those stated by the other partner that the Symmetric rule concludes for it._ |
| Stated Friend Count | Il numero di friendships collegati a l'individual. | _Friendships this individual stated._ |
| Mirrored Friend Count | Il numero di friendships dell'individual che sono mirror is concluded. | _Friendships stated by the other friend that the Symmetric rule mirrors to this one._ |
| Friend Count | Calcolato come il stated friend count più il mirrored friend count. | _The is friend of links this individual's card lists: the friendships it stated, and those stated by the other friend that the Symmetric rule concludes for it._ |
| Big School Min Size | Ripreso dal reasoning collegato. | _The town's setting BigSchoolMinSize, from the one Reasoning row._ |
| Is Big School | Vero quando vale tutto quanto segue: l'indicatore “school” è attivo e il student count è almeno il big school min size. | _A big school: a school with at least as many students as the town's setting (each who attends it is a Student, by the domain of attends). Open world: TRUE, or not known._ |
| Is Empty Building | Vero quando vale tutto quanto segue: l'indicatore “school” è attivo e il student count è 0. | _An empty building: a school nobody attends. Defined by the town from what is stated, so it follows the students, and never stated._ |
| Big School Enrollment Count | Il numero di enrollments dell'individual che sono school is big. | _How many big schools this individual attends._ |
| Attends Big School | Vero quando il big school enrollment count è maggiore di 0. | _Attends at least one big school._ |
| Is Person and School | Vero quando vale tutto quanto segue: vale almeno una delle seguenti: l'indicatore “person” è attivo o l'indicatore “student” è attivo e l'indicatore “school” è attivo. | _A contradiction: nothing is both a person and a school (the classes are disjoint, and a Student is a kind of Person, so a student that is a school counts too)._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Label | Sort Order | Portrait Image ƒ | Portrait Name ƒ | Portrait Page ƒ | Symmetric is on ƒ | Domain Range is on ƒ | Subclass is on ƒ | Is Asserted Person | Is Asserted School | Is Asserted Student | Age | Has Age ƒ | Stated Fact Count ƒ | Count of Grade Level Records ƒ | Latest Grade Level Seq ƒ | Latest Grade Level Record ƒ | Has Grade Level ƒ | Current Grade Level Record ƒ | Grade Level ƒ | Count of Role Records ƒ | Latest Role Seq ƒ | Latest Role Record ƒ | Has Role ƒ | Current Role Record ƒ | Role ƒ | School Count ƒ | Student Count ƒ | Has Student Evidence ƒ | Is Student by Domain ƒ | Is Student ƒ | Is Student Concluded ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Person Concluded ƒ | Is School by Range ƒ | Is School ƒ | Is School Concluded ƒ | Classes ƒ | Child Count ƒ | Parent Count ƒ | Grandchild Count ƒ | Grandparent Count ƒ | Descendant Count ƒ | Ancestor Count ƒ | Stated Spouse Count ƒ | Mirrored Spouse Count ƒ | Spouse Count ƒ | Stated Friend Count ƒ | Mirrored Friend Count ƒ | Friend Count ƒ | Big School Min Size ƒ | Is Big School ƒ | Is Empty Building ƒ | Big School Enrollment Count ƒ | Attends Big School ƒ | Is Person and School ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy | Randy | 2 | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 2 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |
| Stan | Stan | 3 | https://static.wikia.nocookie.net/southpark/images/c/c6/Stan-marsh-0.png/revision/latest | Stan Marsh | https://southpark.fandom.com/wiki/Stan_Marsh | true | true | false | true | false | false | — | false | 1 | 1 | 8 | Stan\|hasGradeLevel\|8 | true | Stan\|hasGradeLevel\|8 | 4 | 1 | 9 | Stan\|hasRole\|9 | true | Stan\|hasRole\|9 | Student | 1 | 0 | true | true | true | true | false | true | — | false | — | — | Person, Student | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 2 | — | — | 1 | true | — |
| Sharon | Sharon | 4 | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Parenthood** | One row per parenthood: a parent and a child. Her ontology states it from either end (isParentOf, isChildOf), so the row says which end stated it, and her Inverse rule is the row read from the other end: nothing more is stored. A person has many children and a child more than one parent, so the link is an entity of its own. | — |
| Name | Calcolato come il parent label, seguito da « is parent of », seguito da il child label. | _The parenthood in words, from the parent's end._ |
| Reasoning | Un attributo definito. | _The world this row belongs to._ |
| Parent | Un attributo definito. | _The parent._ |
| Child | Un attributo definito. | _The child._ |
| Is Stated As Parent of | Vero quando una stringa vuota. | _Stated from the parent's end (her isParentOf)._ |
| Is Stated As Child of | Vero quando una stringa vuota. | _Stated from the child's end (her isChildOf)._ |
| Parent Label | Ripreso dal parent collegato. | _The parent's name._ |
| Child Label | Ripreso dal child collegato. | _The child's name._ |
| Inverse is on | Vero quando il reasoning collegato è on. | _The Inverse rule's switch._ |
| Symmetric is on | Vero quando il reasoning collegato è on. | _The Symmetric rule's switch._ |
| Disjoint is on | Vero quando il reasoning collegato è on. | _The Disjoint rule's switch._ |
| Parent of Holds | Vero quando vale almeno una delle seguenti: l'indicatore “stated as parent of” è attivo o vale tutto quanto segue: l'indicatore “inverse is on” è attivo e l'indicatore “stated as child of” è attivo. | _Her isParentOf fact holds: stated, or the Inverse rule reads it from the child's statement._ |
| Child of Holds | Vero quando vale almeno una delle seguenti: l'indicatore “stated as child of” è attivo o vale tutto quanto segue: l'indicatore “inverse is on” è attivo e l'indicatore “stated as parent of” è attivo. | _Her isChildOf fact holds: stated, or the Inverse rule reads it from the parent's statement._ |
| Parent of is Concluded | Vero quando vale tutto quanto segue: l'indicatore “parent of holds” è attivo e l'indicatore “stated as parent of” non è attivo. | _isParentOf is a conclusion here: it holds and nobody stated it._ |
| Child of is Concluded | Vero quando vale tutto quanto segue: l'indicatore “child of holds” è attivo e l'indicatore “stated as child of” non è attivo. | _isChildOf is a conclusion here: it holds and nobody stated it._ |
| Parent Child Key | Calcolato come il parent, seguito da «|», seguito da il child. | _The pair, parent first._ |
| Child Parent Key | Calcolato come il child, seguito da «|», seguito da il parent. | _The pair, child first._ |
| Spouse As Stated Count | Il numero di marriages collegati a il parenthood. | _Marriages stated from this parent to this child._ |
| Spouse As Mirrored Count | Il numero di marriages collegati a il parenthood. | _Marriages stated from this child to this parent, which the Symmetric rule mirrors._ |
| Parent is Spouse of Child | Vero quando vale almeno una delle seguenti: il spouse as stated count è maggiore di 0 o vale tutto quanto segue: l'indicatore “symmetric is on” è attivo e il spouse as mirrored count è maggiore di 0. | _The parent is also the child's spouse: stated, or mirrored by the Symmetric rule._ |
| Is Contradiction | Vero quando vale tutto quanto segue: l'indicatore “disjoint is on” è attivo; l'indicatore “parent of holds” è attivo; e l'indicatore “parent is spouse of child” è attivo. | _The Disjoint rule objects: the parent is also the spouse of the same person._ |
| Is Self Link | Vero quando vale tutto quanto segue: l'indicatore “parent of holds” è attivo e il parent è il child. | _A contradiction: nobody is their own parent (isParentOf is irreflexive)._ |
| Reverse Row Count | Il numero di parenthoods del parenthood che sono parent of holds. | _How many parenthoods run the other way between the same two people and hold as parent of._ |
| Is Reversed | Vero quando vale tutto quanto segue: l'indicatore “parent of holds” è attivo; il reverse row count è maggiore di 0; e il parent non è il child. | _A contradiction: two people cannot each be the other's parent (isParentOf is asymmetric)._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Is Stated As Parent of | Is Stated As Child of | Parent Label ƒ | Child Label ƒ | Inverse is on ƒ | Symmetric is on ƒ | Disjoint is on ƒ | Parent of Holds ƒ | Child of Holds ƒ | Parent of is Concluded ƒ | Child of is Concluded ƒ | Parent Child Key ƒ | Child Parent Key ƒ | Spouse As Stated Count ƒ | Spouse As Mirrored Count ƒ | Parent is Spouse of Child ƒ | Is Contradiction ƒ | Is Self Link ƒ | Reverse Row Count ƒ | Is Reversed ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is parent of Stan | true | false | Randy | Stan | true | true | false | true | true | — | true | Randy\|Stan | Stan\|Randy | 0 | 0 | false | — | — | 0 | — |
| Randy is parent of Shelly | true | false | Randy | Shelly | true | true | false | true | true | — | true | Randy\|Shelly | Shelly\|Randy | 0 | 0 | false | — | — | 0 | — |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Marriage** | One row per stated isSpouseOf fact. A marriage has no direction: her Symmetric rule is the same row read from its second partner's end, a conclusion unless that partner stated it too. | — |
| Name | Calcolato come il partner a label, seguito da « is spouse of », seguito da il partner b label. | _The stated fact in words._ |
| Reasoning | Un attributo definito. | _The world this row belongs to._ |
| Partner a | Un attributo definito. | _Who stated it (the subject of isSpouseOf)._ |
| Partner B | Un attributo definito. | _The other one (the object of isSpouseOf)._ |
| Partner a Label | Ripreso dal partner a collegato. | _The first one's name._ |
| Partner B Label | Ripreso dal partner b collegato. | _The other one's name._ |
| Symmetric is on | Vero quando il reasoning collegato è on. | _The Symmetric rule's switch._ |
| Pair Key | Calcolato come la partner a, seguito da «|», seguito da il partner b. | _The pair as stated._ |
| Reverse Key | Calcolato come il partner b, seguito da «|», seguito da la partner a. | _The same pair from the other end._ |
| Reverse Stated Count | Il numero di marriages collegati a il marriage. | _Rows stating the same link from the other end._ |
| Reverse is Stated | Vero quando il reverse stated count è maggiore di 0. | _The other one stated it too._ |
| Mirror is Concluded | Vero quando vale tutto quanto segue: l'indicatore “symmetric is on” è attivo e l'indicatore “reverse is stated” non è attivo. | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | Vero quando la partner a è il partner b. | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Partner a Label ƒ | Partner B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Randy is spouse of Sharon | Randy | Sharon | true | Randy\|Sharon | Sharon\|Randy | 0 | false | true | — |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Friendship** | One row per stated isFriendOf fact, read both ways by the Symmetric rule, like a marriage. | — |
| Name | Calcolato come il friend a label, seguito da « is friend of », seguito da il friend b label. | _The stated fact in words._ |
| Reasoning | Un attributo definito. | _The world this row belongs to._ |
| Friend a | Un attributo definito. | _Who stated it (the subject of isFriendOf)._ |
| Friend B | Un attributo definito. | _The other one (the object of isFriendOf)._ |
| Friend a Label | Ripreso dal friend a collegato. | _The first one's name._ |
| Friend B Label | Ripreso dal friend b collegato. | _The other one's name._ |
| Symmetric is on | Vero quando il reasoning collegato è on. | _The Symmetric rule's switch._ |
| Pair Key | Calcolato come la friend a, seguito da «|», seguito da il friend b. | _The pair as stated._ |
| Reverse Key | Calcolato come il friend b, seguito da «|», seguito da la friend a. | _The same pair from the other end._ |
| Reverse Stated Count | Il numero di friendships collegati a il friendship. | _Rows stating the same link from the other end._ |
| Reverse is Stated | Vero quando il reverse stated count è maggiore di 0. | _The other one stated it too._ |
| Mirror is Concluded | Vero quando vale tutto quanto segue: l'indicatore “symmetric is on” è attivo e l'indicatore “reverse is stated” non è attivo. | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | Vero quando la friend a è il friend b. | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Friend a Label ƒ | Friend B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Stan is friend of Kyle | Stan | Kyle | true | Stan\|Kyle | Kyle\|Stan | 0 | false | true | — |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Enrollment** | One row per stated attends fact: who attends which place. Her Domain and range rule reads both ends: the one who attends is a Person, the place attended is a School. | — |
| Name | Calcolato come il student label, seguito da « attends », seguito da il school label. | _The stated fact in words._ |
| Reasoning | Un attributo definito. | _The world this row belongs to._ |
| Student | Un attributo definito. | _Who attends._ |
| School | Un attributo definito. | _The place attended._ |
| Student Label | Ripreso dal student collegato. | _The student's name._ |
| School Label | Ripreso dal school collegato. | _The place's name._ |
| School is Big | Vero quando il school collegato è un big school. | _Whether the school attended is a big school._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Student Label ƒ | School Label ƒ | School is Big ƒ |
|---|---|---|---|
| Stan attends South Park Elementary | Stan | South Park Elementary | true |
| Kyle attends South Park Elementary | Kyle | South Park Elementary | true |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Grandparenthood** | Her Property chain rule (a parent of a parent is a grandparent), as rows: every ordered pair of parenthoods is a candidate, and it holds when both parenthoods hold and the first one's child is the second one's parent. A formula cannot add a row, so the candidates are rows; which of them hold is computed. Two paths between the same two people are one conclusion. | — |
| Name | Determinato per priorità: il grandparent label, seguito da « is grandparent of », seguito da il grandchild label se l'indicatore “links” è attivo; in tutti gli altri casi, «(», seguito da l'upper link, seguito da « does not lead to », seguito da il lower link, seguito da «)». | _The grandparenthood in words, or why this pair is none._ |
| Reasoning | Un attributo definito. | _The world this row belongs to._ |
| Upper Link | Un attributo definito. | _The parenthood nearer the grandparent._ |
| Lower Link | Un attributo definito. | _The parenthood nearer the grandchild._ |
| Path Number | Un attributo definito. | _A number of its own for each candidate, to tell two paths between the same two people apart._ |
| Grandparent | Ripreso dal upper link collegato. | _The upper parenthood's parent._ |
| Upper Child | Ripreso dal upper link collegato. | _The upper parenthood's child._ |
| Lower Parent | Ripreso dal lower link collegato. | _The lower parenthood's parent._ |
| Grandchild | Ripreso dal lower link collegato. | _The lower parenthood's child._ |
| Grandparent Label | Ripreso dal upper link collegato. | _The grandparent's name._ |
| Grandchild Label | Ripreso dal lower link collegato. | _The grandchild's name._ |
| Upper Holds | Vero quando il upper link collegato è parent of holds. | _The upper isParentOf fact holds._ |
| Lower Holds | Vero quando il lower link collegato è parent of holds. | _The lower isParentOf fact holds._ |
| Links | Vero quando vale tutto quanto segue: l'upper child è il lower parent e il grandparent non è il grandchild. | _The two parenthoods meet in one person, and lead from one person to another._ |
| Chain is on | Vero quando il reasoning collegato è on. | _The Property chain rule's switch._ |
| Grandparent is Defined | Vero quando il reasoning collegato è defined. | _Whether isGrandparentOf is in the town's ontology._ |
| Holds | Vero quando vale tutto quanto segue: l'indicatore “links” è attivo; l'indicatore “chain is on” è attivo; l'indicatore “grandparent is defined” è attivo; l'indicatore “upper holds” è attivo; e l'indicatore “lower holds” è attivo. | _This path makes a grandparent: the rule is on, grandparent is in the ontology, both parenthoods hold and they meet._ |
| Holds Unit | Determinato per priorità: 1 se l'indicatore “holds” è attivo; in tutti gli altri casi, 0. | _1 when the path holds._ |
| Pair Key | Determinato per priorità: il grandparent, seguito da «|isGrandparentOf|», seguito da il grandchild se l'indicatore “links” è attivo; in tutti gli altri casi, una stringa vuota. | _Her isGrandparentOf fact this path would conclude._ |
| First Holding Path | Il valore minimo di path number tra i grandparenthoods del grandparenthood che soddisfano: unit. | _The lowest-numbered path that holds between the same two people._ |
| Is Concluded | Vero quando vale tutto quanto segue: l'indicatore “holds” è attivo e il path number è il first holding path. | _The grandparenthood as one conclusion: this path holds and is the first that does._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Path Number | Grandparent ƒ | Upper Child ƒ | Lower Parent ƒ | Grandchild ƒ | Grandparent Label ƒ | Grandchild Label ƒ | Upper Holds ƒ | Lower Holds ƒ | Links ƒ | Chain is on ƒ | Grandparent is Defined ƒ | Holds ƒ | Holds Unit ƒ | Pair Key ƒ | First Holding Path ƒ | Is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| (Randy\|isParentOf\|Stan does not lead to Randy\|isParentOf\|Shelly) | 2 | Randy | Stan | Randy | Shelly | Randy | Shelly | true | true | false | false | false | — | 0 | — | 0 | — |
| (Randy\|isParentOf\|Shelly does not lead to Randy\|isParentOf\|Stan) | 3 | Randy | Shelly | Randy | Stan | Randy | Stan | true | true | false | false | false | — | 0 | — | 0 | — |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Ancestry** | Her fact isAncestorOf, which this rebuild added: one candidate row for every ordered pair of individuals (a formula cannot add a row). The pair holds when somebody stated it (IsStated), when the Subproperty rule is on and the first is known to be the second's parent, or when the Transitive rule joins two ancestries that meet (AncestryPaths). The Transitive rule is applied in three rounds, each doubling the reach, and Reasoning.IsComplete says whether a fourth would add anything. A closure field would say the same in one line, but its edges would have to be the parenthoods that hold, which is computed, and a workbook cannot close over a computed column. | — |
| Name | Calcolato come l'ancestor label, seguito da « is ancestor of », seguito da il descendant label. | _The ancestry in words._ |
| Reasoning | Un attributo definito. | _The world this row belongs to._ |
| Ancestor | Un attributo definito. | _The one who would be the ancestor._ |
| Descendant | Un attributo definito. | _The one who would be the descendant._ |
| Pair Number | Un attributo definito. | _A number of its own for each candidate._ |
| Is Stated | Vero quando una stringa vuota. | _Her fact isAncestorOf, stated outright. Nobody has to state one: the Subproperty and Transitive rules conclude them._ |
| Ancestor Label | Ripreso dal ancestor collegato. | _The ancestor's name._ |
| Descendant Label | Ripreso dal descendant collegato. | _The descendant's name._ |
| Subproperty is on | Vero quando il reasoning collegato è on. | _The Subproperty rule's switch._ |
| Ancestor is Defined | Vero quando il reasoning collegato è defined. | _Whether isAncestorOf is in the town's ontology._ |
| Pair Key | Calcolato come l'ancestor, seguito da «|», seguito da il descendant. | _The pair as a parenthood names it: ancestor\|descendant._ |
| Holding Parenthood Count | Il numero di parenthoods dell'ancestry che sono parent of holds. | _Parenthoods between the two that hold as parent-of: stated from the parent's end, or from the child's with the Inverse rule on._ |
| Follows From Parenthood | Vero quando vale tutto quanto segue: l'indicatore “subproperty is on” è attivo; l'indicatore “ancestor is defined” è attivo; e il holding parenthood count è maggiore di 0. | _The Subproperty rule: a parent is also an ancestor. True when the rule is on, ancestor is in the ontology and the first is known to be the second's parent._ |
| Holds Directly | Vero quando vale almeno una delle seguenti: l'indicatore “stated” è attivo o l'indicatore “follows from parenthood” è attivo. | _TRUE when the ancestry is stated or follows from a parenthood: what the Transitive rule starts from. TRUE or not known, never FALSE._ |
| Count of Paths in Round1 | Il totale di fires in round1 unit tra i ancestry paths collegati a l'ancestry. | _Paths that conclude this ancestry in the first round._ |
| Holds After Round1 | Vero quando vale almeno una delle seguenti: l'indicatore “holds directly” è attivo o il count of paths in round1 è maggiore di 0. | _TRUE when the ancestry holds by the end of the first round: every line of up to 2 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round2 | Il totale di fires in round2 unit tra i ancestry paths collegati a l'ancestry. | _Paths that conclude this ancestry in the second round._ |
| Holds After Round2 | Vero quando vale almeno una delle seguenti: l'indicatore “holds after round1” è attivo o il count of paths in round2 è maggiore di 0. | _TRUE when the ancestry holds by the end of the second round: every line of up to 4 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round3 | Il totale di fires in round3 unit tra i ancestry paths collegati a l'ancestry. | _Paths that conclude this ancestry in the third round._ |
| Holds After Round3 | Vero quando vale almeno una delle seguenti: l'indicatore “holds after round2” è attivo o il count of paths in round3 è maggiore di 0. | _TRUE when the ancestry holds by the end of the third round: every line of up to 8 links. TRUE or not known, never FALSE._ |
| Holds | Vero quando l'indicatore “holds after round3” è attivo. | _Her fact isAncestorOf: TRUE when stated, or concluded by the Subproperty or the Transitive rule. TRUE or not known, never FALSE._ |
| Is Concluded | Vero quando vale tutto quanto segue: l'indicatore “holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when the ancestry holds and nobody stated it._ |
| Is Concluded From Parenthood | Vero quando vale tutto quanto segue: l'indicatore “concluded” è attivo e l'indicatore “follows from parenthood” è attivo. | _A conclusion of the Subproperty rule: the ancestor is the descendant's parent._ |
| Is Concluded Through Others | Vero quando vale tutto quanto segue: l'indicatore “concluded” è attivo e l'indicatore “follows from parenthood” non è attivo. | _A conclusion of the Transitive rule: an ancestor of an ancestor._ |
| Count of Pending Paths | Il totale di pending unit tra i ancestry paths collegati a l'ancestry. | _Paths whose two halves hold while this ancestry does not: what a further round would conclude._ |
| Is Pending | Vero quando il count of pending paths è maggiore di 0. | _True when the Transitive rule concludes this ancestry and three rounds did not reach it._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Pair Number | Is Stated | Ancestor Label ƒ | Descendant Label ƒ | Subproperty is on ƒ | Ancestor is Defined ƒ | Pair Key ƒ | Holding Parenthood Count ƒ | Follows From Parenthood ƒ | Holds Directly ƒ | Count of Paths in Round1 ƒ | Holds After Round1 ƒ | Count of Paths in Round2 ƒ | Holds After Round2 ƒ | Count of Paths in Round3 ƒ | Holds After Round3 ƒ | Holds ƒ | Is Concluded ƒ | Is Concluded From Parenthood ƒ | Is Concluded Through Others ƒ | Count of Pending Paths ƒ | Is Pending ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Stan | 2 | false | Randy | Stan | false | false | Randy\|Stan | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Sharon | 3 | false | Randy | Sharon | false | false | Randy\|Sharon | 0 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Shelly | 4 | false | Randy | Shelly | false | false | Randy\|Shelly | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Ancestry Path** | Her Transitive rule (an ancestor of an ancestor is an ancestor), as rows: two ancestries that meet in the middle are a candidate for the ancestry they make up. Each round reads what held after the round before, so the reach doubles: two links after the first, four after the second, up to 8 after the third. A path whose halves hold while its whole does not is pending, and Reasoning counts those. | — |
| Name | Calcolato come l'ancestor label, seguito da « is ancestor of », seguito da il descendant label, seguito da « through », seguito da il middle label. | _The path in words._ |
| Reasoning | Un attributo definito. | _The world this row belongs to._ |
| Upper | Un attributo definito. | _The ancestry nearer the ancestor: from the ancestor to the one in the middle._ |
| Lower | Un attributo definito. | _The ancestry nearer the descendant: from the one in the middle to the descendant._ |
| Whole | Un attributo definito. | _The ancestry the two make up: from the upper one's ancestor to the lower one's descendant._ |
| Path Number | Un attributo definito. | _A number of its own for each candidate._ |
| Ancestor Label | Ripreso dal upper collegato. | _The ancestor's name._ |
| Middle Label | Il descendant label del upper collegato dell'ancestry path. | _The name of the one in the middle._ |
| Descendant Label | Ripreso dal lower collegato. | _The descendant's name._ |
| Transitive is on | Vero quando il reasoning collegato è on. | _The Transitive rule's switch._ |
| Upper Holds Directly | Vero quando il upper collegato è holds directly. | _Whether the upper ancestry holds before the first round._ |
| Lower Holds Directly | Vero quando il lower collegato è holds directly. | _Whether the lower ancestry holds before the first round._ |
| Upper Holds After Round1 | Vero quando il upper collegato è holds after round1. | _Whether the upper ancestry holds after the first round._ |
| Lower Holds After Round1 | Vero quando il lower collegato è holds after round1. | _Whether the lower ancestry holds after the first round._ |
| Upper Holds After Round2 | Vero quando il upper collegato è holds after round2. | _Whether the upper ancestry holds after the second round._ |
| Lower Holds After Round2 | Vero quando il lower collegato è holds after round2. | _Whether the lower ancestry holds after the second round._ |
| Upper Holds | Vero quando il upper collegato è holds. | _Whether the upper ancestry holds._ |
| Lower Holds | Vero quando il lower collegato è holds. | _Whether the lower ancestry holds._ |
| Whole Holds | Vero quando il whole collegato è holds. | _Whether the ancestry the two make up holds._ |
| Fires in Round1 Unit | Determinato per priorità: 1 se vale tutto quanto segue: l'indicatore “transitive is on” è attivo; l'indicatore “upper holds directly” è attivo; e l'indicatore “lower holds directly” è attivo; in tutti gli altri casi, 0. | _1 when the Transitive rule is on and both halves hold going into the first round._ |
| Fires in Round2 Unit | Determinato per priorità: 1 se vale tutto quanto segue: l'indicatore “transitive is on” è attivo; l'indicatore “upper holds after round1” è attivo; e l'indicatore “lower holds after round1” è attivo; in tutti gli altri casi, 0. | _1 when the Transitive rule is on and both halves hold going into the second round._ |
| Fires in Round3 Unit | Determinato per priorità: 1 se vale tutto quanto segue: l'indicatore “transitive is on” è attivo; l'indicatore “upper holds after round2” è attivo; e l'indicatore “lower holds after round2” è attivo; in tutti gli altri casi, 0. | _1 when the Transitive rule is on and both halves hold going into the third round._ |
| Pending Unit | Determinato per priorità: 1 se vale tutto quanto segue: l'indicatore “transitive is on” è attivo; l'indicatore “upper holds” è attivo; l'indicatore “lower holds” è attivo; e l'indicatore “whole holds” non è attivo; in tutti gli altri casi, 0. | _1 when the Transitive rule is on and both halves hold, and the whole does not: three rounds were not enough to reach it._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Path Number | Ancestor Label ƒ | Middle Label ƒ | Descendant Label ƒ | Transitive is on ƒ | Upper Holds Directly ƒ | Lower Holds Directly ƒ | Upper Holds After Round1 ƒ | Lower Holds After Round1 ƒ | Upper Holds After Round2 ƒ | Lower Holds After Round2 ƒ | Upper Holds ƒ | Lower Holds ƒ | Whole Holds ƒ | Fires in Round1 Unit ƒ | Fires in Round2 Unit ƒ | Fires in Round3 Unit ƒ | Pending Unit ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Sharon through Stan | 7 | Randy | Stan | Sharon | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Shelly through Stan | 8 | Randy | Stan | Shelly | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Kyle through Stan | 9 | Randy | Stan | Kyle | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Grade Level Record** | Every grade level stated for an individual, kept when a later one replaces it: her page keeps one current grade. Which one is in effect is time (which was stated last); a record can also be switched off. | — |
| Name | Calcolato come l'individual label, seguito da « has grade level », seguito da il grade level. | _The stated fact in words._ |
| Reasoning | Un attributo definito. | _The world this row belongs to._ |
| Individual | Un attributo definito. | _Whose record this is._ |
| Individual Label | Ripreso dal individual collegato. | _The individual's name._ |
| Grade Level | Un attributo definito. | _The value stated._ |
| Stated Seq | Un attributo definito. | _When it was stated: a later statement has a higher number._ |
| Is on | Vero quando una stringa vuota. | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | Il latest grade level seq del individual collegato del grade level record. | _When the individual's latest record of this kind was stated._ |
| Is Current | Vero quando vale tutto quanto segue: l'indicatore “on” è attivo e il stated seq è l'individual latest seq. | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Individual Label ƒ | Grade Level | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has grade level 4 | Stan | 4 | 8 | true | 8 | true |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Role Record** | Every role stated for an individual; the latest one stated is in effect, like a grade level. | — |
| Name | Calcolato come l'individual label, seguito da « has role », seguito da il role. | _The stated fact in words._ |
| Reasoning | Un attributo definito. | _The world this row belongs to._ |
| Individual | Un attributo definito. | _Whose record this is._ |
| Individual Label | Ripreso dal individual collegato. | _The individual's name._ |
| Role | Un attributo definito. | _The value stated._ |
| Stated Seq | Un attributo definito. | _When it was stated: a later statement has a higher number._ |
| Is on | Vero quando una stringa vuota. | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | Il latest role seq del individual collegato del role record. | _When the individual's latest record of this kind was stated._ |
| Is Current | Vero quando vale tutto quanto segue: l'indicatore “on” è attivo e il stated seq è l'individual latest seq. | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Individual Label ƒ | Role | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has role Student | Stan | Student | 9 | true | 9 | true |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Other Fact** | Stated facts of her ontology that this model has no table or column for: a property nobody has modelled yet, a second age, a fact about a class. They are carried word for word, counted as stated, and go back to her ontology unchanged; no rule here reads them. Give a property a column or a table (and a FactPatterns row) and its facts move there. | — |
| Name | Calcolato come il subject, seguito da uno spazio, seguito da il property, seguito da uno spazio, seguito da l'object text. | _The stated fact, in her ontology's own terms._ |
| Reasoning | Un attributo definito. | _The world this row belongs to._ |
| Subject | Un attributo definito. | _The subject's key in her ontology._ |
| Property | Un attributo definito. | _The property's key in her ontology._ |
| Object Text | Un attributo definito. | _The object's key, or the value._ |
| Stated Seq | Un attributo definito. | _When it was stated._ |
| Symmetric is on | Vero quando il reasoning collegato è on. | _The Symmetric rule's switch._ |
| Property is Symmetric | Vero quando il property collegato è symmetric. | _Whether the fact's property is symmetric._ |
| Property is Individual | Vero quando il property collegato è un individual. | _Whether the fact's property takes individuals as its values (a link) and not a text or a number._ |
| Pair Key | Calcolato come il property, seguito da «|», seguito da il subject, seguito da «|», seguito da l'object text. | _The fact as one text: its property, its subject and its object._ |
| Reverse Key | Calcolato come il property, seguito da «|», seguito da l'object text, seguito da «|», seguito da il subject. | _The same fact read from the other end._ |
| Reverse Stated Count | Il numero di other facts collegati a l'other fact. | _Facts stating the same link from the other end._ |
| Reverse is Stated | Vero quando il reverse stated count è maggiore di 0. | _The other end states it too._ |
| Mirror is Concluded | Vero quando vale tutto quanto segue: l'indicatore “symmetric is on” è attivo; l'indicatore “property is symmetric” è attivo; l'indicatore “property is individual” è attivo; e l'indicatore “reverse is stated” non è attivo. | _The mirrored fact is a conclusion: the property is a symmetric link, the Symmetric rule is on and the other end did not state it._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Subject | Property | Object Text | Stated Seq | Symmetric is on ƒ | Property is Symmetric ƒ | Property is Individual ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Shelly isJuggler true | Shelly | isJuggler | true | 13 | true | false | — | isJuggler\|Shelly\|true | isJuggler\|true\|Shelly | 0 | false | — |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Other Property** | Her properties that no FactPatterns row gives a table or a column: a property added in her ontology or its concept form (favoriteColor, say). Each is a row here, as her Properties table has it, so this model can say whatever her ontology can; the values stated with it are OtherFacts. The rows follow her ontology (it is where a property is added, renamed or removed). Give a property a column or a table and a FactPatterns row, and it leaves this table. | — |
| Name | Uguale a label. | _The property, as the page words it._ |
| Reasoning | Un attributo definito. | _The world this row belongs to._ |
| Label | Un attributo definito. | _How the page words the property._ |
| Property Kind | Un attributo definito. | _datatype (its value is a value, such as a colour) or object (its value is another individual)._ |
| Datatype | Un attributo definito. | _The kind of value a datatype property takes, as her ontology says it (xsd:string)._ |
| Domain Class | Un attributo definito. | _The class of what the property is about, if her ontology says one._ |
| Range Class | Un attributo definito. | _The class of the individual an object property points at, if her ontology says one._ |
| Has One Current Value | Vero quando una stringa vuota. | _Her ontology keeps one current value of the property per individual._ |
| Is Symmetric | Vero quando una stringa vuota. | _Whether the property is symmetric in her ontology: with the Symmetric rule on, a fact stated one way is concluded the other (OtherFacts MirrorIsConcluded)._ |
| Sort Order | Un attributo definito. | _Position among her properties._ |
| Value is Individual | Vero quando il property kind è «object». | _Its values are individuals of the town (an object property), not values such as a colour._ |
| Count of Stated Facts | Il numero di other facts collegati a l'other property. | _Stated facts that use the property._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Label | Property Kind | Datatype | Domain Class | Range Class | Has One Current Value | Is Symmetric | Sort Order | Value is Individual ƒ | Count of Stated Facts ƒ |
|---|---|---|---|---|---|---|---|---|---|---|
| has favorite color | has favorite color | datatype | xsd:string | Person | — | true | false | 12 | — | 0 |
| has address | has address | datatype | xsd:string | Person | — | true | false | 13 | — | 0 |
| is juggler | is juggler | datatype | xsd:boolean | Person | — | true | false | 14 | — | 1 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Property Definition** | Each property a fact can be stated with, and whether it is part of the town's ontology now. | — |
| Name | Uguale a label. | _The property, as the page words it._ |
| Reasoning | Un attributo definito. | _The world this row belongs to._ |
| Label | Un attributo definito. | _How the page words the property._ |
| Is Defined | Vero quando una stringa vuota. | _The property is part of the town's ontology. Switched off, its facts are kept in her ontology but none is in effect, so the town holds none of them and the pages do not offer it._ |
| Grandparent Defined Unit | Determinato per priorità: 1 se vale tutto quanto segue: l'indicatore “defined” è attivo e il property definition ID è «isGrandparentOf»; in tutti gli altri casi, 0. | _1 when this row is isGrandparentOf and it is in the town's ontology._ |
| Ancestor Defined Unit | Determinato per priorità: 1 se vale tutto quanto segue: l'indicatore “defined” è attivo e il property definition ID è «isAncestorOf»; in tutti gli altri casi, 0. | _1 when this row is isAncestorOf and it is in the town's ontology._ |
| Pick Group | Un attributo definito. | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Sort Order | Un attributo definito. | _Position among her properties._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Label | Is Defined | Grandparent Defined Unit ƒ | Ancestor Defined Unit ƒ | Pick Group | Sort Order |
|---|---|---|---|---|---|---|
| is parent of | is parent of | true | 0 | 0 | family | 1 |
| is child of | is child of | true | 0 | 0 | family | 2 |
| is spouse of | is spouse of | true | 0 | 0 | family | 3 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Pick Group** | The groups the town's pop-up sorts its picks into (a relationship, a rule and a defined class each belong to one, by their PickGroup): a new group is a row. A pick with no group (a property an AI just added) lands in Other. | — |
| Name | Uguale a label. | _The group, as the page words it._ |
| Label | Un attributo definito. | _How the pop-up words the group._ |
| Description | Un attributo definito. | _What the group is about, in plain words: the hover over its heading._ |
| Sort Order | Un attributo definito. | _Position of the group in the pop-up._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Family | Family | Who is whose: parents, children, spouses, and what follows down the generations. | 1 |
| Friends and siblings | Friends and siblings | Links that hold both ways: who plays with whom, who fights whom. | 2 |
| School | School | Who attends where, what that makes somebody (a Student) and somewhere (a School), and what a school is that the town works out. | 3 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Pick Link** | Connections between picks that no axiom column states (a class the closed world defines, the classes a rule produces); the others are read from ERBTables axioms and ERBFields OWL definitions, never stored here. | — |
| Name | Uguale a pick link ID. | _The connection's key._ |
| From Pick | Un attributo definito. | _A FactPatterns id (rule:domain, defined:isA:BigSchool), a PropertyDefinitions id (attends) or a class name (Student, School)._ |
| Relation | Un attributo definito. | _produces (a rule makes a class), reads (a class reads another class), counts (a class counts the rows of a relationship), needs (it cannot work without the other: ticking it switches the other on)._ |
| To Pick | Un attributo definito. | _The other end of the connection._ |
| Is Required | Vero quando una stringa vuota. | _True when FromPick cannot work without ToPick: ticking FromPick switches ToPick on, and ToPick cannot be switched off while FromPick is on._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | From Pick | Relation | To Pick | Is Required |
|---|---|---|---|---|
| rule:domain\|produces\|Student | rule:domain | produces | Student | false |
| rule:domain\|produces\|School | rule:domain | produces | School | false |
| defined:isA:EmptyBuilding\|counts\|attends | defined:isA:EmptyBuilding | counts | attends | true |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Street Feature** | Everything the street can draw, one row each; whether it does now is the field of the one world row the row's SwitchField names. The street shows what it is given: it knows how to draw friends playing, a juggler, siblings fighting, a favorite color, an address, a student's cap, a big school with its bus, an empty school, and nothing of what gives somebody a sibling or makes them a juggler. A row switched off makes the street skip that drawing (the town still holds the fact), so the street can be shown with few of its features or all. The switches are the town's: an unsaved change, part of every version, and a template or a reset brings version 1's. | — |
| Name | Uguale a label. | _The drawing, as the page words it._ |
| Reasoning | Un attributo definito. | _The world this row belongs to._ |
| Label | Un attributo definito. | _How the page words the drawing._ |
| Description | Un attributo definito. | _What the street draws, in plain words, and which fact of the town it reads: the hover over the drawing's switch._ |
| Street Feature Group | Un attributo definito. | _The heading this feature is listed under in the street's settings (a StreetFeatureGroups row). Blank: listed under Other._ |
| Switch Field | Un attributo definito. | _The field of the one world row (Reasoning, and the ontology's Graphs row field of the same name) that says whether the street draws this feature. A feature is off only when that field is false._ |
| Sort Order | Un attributo definito. | _Position in the list._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Label | Description | Switch Field | Sort Order |
|---|---|---|---|---|
| Friends play at the park | Friends play at the park | Friends (is friend of, both ways) go to the park every afternoon, school or not, and play there together until it is time to go home. Reads the Friendships. | StreetFriendsPlayIsOn | 1 |
| A juggler juggles | A juggler juggles | Whoever is a juggler (is juggler: true) goes to the spot beside the park in a clown hat and juggles three balls, and ignores their friends. Off, they are a person like any other and play with their friends. | StreetJugglerIsOn | 2 |
| Siblings fight at night | Siblings fight at night | Two people of whom is sibling of is said (from either end) who live in one house fight each night: they shake in a cloud of dust and stars. Reads is sibling of. | StreetSiblingFightsIsOn | 3 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Street Feature Group** | The headings the street's settings group its features under. A catalog: which features are on is said by the world row (each feature's SwitchField). | — |
| Name | Uguale a label. | _The group's name._ |
| Label | Un attributo definito. | _The group's heading in the street's settings._ |
| Description | Un attributo definito. | _What the group's features have in common: the hover of its heading._ |
| Sort Order | Un attributo definito. | _Order of the groups in the street's settings._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Out and about | Out and about | What people do on the street: play, juggle, fight. | 1 |
| Who they are | Who they are | What a person's picture and house say about them: a color, an address, a cap. | 2 |
| Schools | Schools | Whether children go to school, and how schools are drawn: big, with a bus, or empty. | 3 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Fact Pattern** | Where each kind of fact of her ontology lives in this model, and where each of her conclusions shows. This is the contract the two rulebooks are kept level by: tools/ontology-to-sdlaf.mjs fills this model's rows from her stated facts, tools/sdlaf-to-ontology.mjs states this model's rows as her facts, and a test holds the two to the same conclusions. Kinds: things (the table of individuals: its Label, SortOrder and Portrait are the thing's), portraits (the pictures, the same rows in both), class (an asserted class is a yes/no column), attribute (a value is a column), record (each statement is a row, the latest in effect), link (a row between two individuals; a flag when one table holds two properties, and when the table's rows are candidates: the flag then says which candidate is stated), other (carried word for word), properties (her properties no pattern names, as rows, so the model can say whatever her ontology can: its ObjectField words the property, its FlagField says its values are individuals), pairs (candidate rows: every ordered pair of another table's rows; with StartField and EndField, only two rows that meet, the first one's end being the second one's start; with WholeField, only where the source table has the row running from the first one's start to the second one's end, which the candidate then links to), lineage (the link the family tree is drawn by: its subject stands a generation above its object), conclusion and contradiction (the computed flag that says so), pending (a count of conclusions the rounds did not reach), switch (a rule's switch), total (a count of the whole town), setting (a value of the world row the rules read; ObjectField names the field, which the ontology's world row has under the same name), street (a setting of the street's picture, held the same way), features (the catalog of what the street can draw: its FlagField names the column that holds each row's switch, a field of the world row), featureGroups, groups and pickLinks (the catalogs the pages group and relate the picks by), defined (a class the model works out; SwitchField is its switch on the world row), definitions (her properties as rows). A conclusion or a contradiction also names the rule that answers for it and the count that rolls it up. | — |
| Name | Uguale a fact pattern ID. | _The pattern's key._ |
| Kind | Un attributo definito. | _things, portraits, class, attribute, record, link, other, properties, definitions, pairs, lineage, conclusion, contradiction, defined, pending, switch, total, setting, street, features, featureGroups, groups or pickLinks._ |
| Property | Un attributo definito. | _Her property (or, for a switch, her rule; for a contradiction, the two properties that exclude each other)._ |
| Object Class | Un attributo definito. | _For isA: the class._ |
| Wording | Un attributo definito. | _The fact in words, between subject and object._ |
| Inverse Wording | Un attributo definito. | _How the fact reads from its object's side, for a card that lists it there (South Park Elementary: is attended by Stan). Blank: the object's card does not list it._ |
| Table Name | Un attributo definito. | _The table of this model that holds it._ |
| Subject Field | Un attributo definito. | _The field holding the fact's subject. Blank: the row itself is the subject._ |
| Object Field | Un attributo definito. | _The field holding the fact's object or value._ |
| Flag Field | Un attributo definito. | _The yes/no field that says the fact is stated (class, link), switched on (record), concluded (conclusion) or contradicted (contradiction). Blank on a link: a row is a stated fact. On the features row: the column of the catalog that names each feature's switch, a field of the world row._ |
| In Effect Field | Un attributo definito. | _For a record: the yes/no field that says this is the one in effect._ |
| Seq Field | Un attributo definito. | _The field holding when it was stated (record, other), or the candidate's number (pairs)._ |
| Property Field | Un attributo definito. | _For other facts: the field holding her property._ |
| Source Table | Un attributo definito. | _For pairs: the table whose rows are paired._ |
| Start Field | Un attributo definito. | _For pairs of rows that meet: the source table's field where a row starts._ |
| End Field | Un attributo definito. | _For pairs of rows that meet: the source table's field where a row ends. Two rows are paired when the first one's end is the second one's start._ |
| Whole Field | Un attributo definito. | _For pairs of rows that meet: the field of this table that links to the source row running from the first one's start to the second one's end. Where the source table has no such row there is no candidate._ |
| Rule | Un attributo definito. | _For a conclusion or a contradiction: her rule that answers for it (the Property of that rule's switch)._ |
| Count Field | Un attributo definito. | _For a conclusion or a contradiction: the field of Reasoning that counts it._ |
| Badge | Un attributo definito. | _For a class (kind class or defined): the badge an individual wears on the town's graph beside a stop while the class holds of them, as the street draws it: student (a graduation cap), bus (goes to a big school: the bus takes them), big (a big school's BIG sign), empty (an empty building's EMPTY sign). Blank: no badge._ |
| Switch Field | Un attributo definito. | _For a defined class: the field of the one world row (the switch rows' TableName) that switches the class on and off; the town's pop-up draws it as the class's checkbox, like a rule's._ |
| Axiom Column | Un attributo definito. | _For a switch (a rule): the column of ERBTables or ERBFields the rule reads (InverseLabel, IsSymmetric, ChainOf, DomainClass, RangeClass, DisjointWith, SubPropertyOf, IsTransitive, SubClassOf), so a page can say which relationships a rule touches and which rules touch a relationship, from rows._ |
| Is Required | Vero quando una stringa vuota. | _For a switch (a rule): a relationship whose axiom this rule's AxiomColumn reads is incomplete without the rule (Inverse: a child link without its parent link; Symmetric: a friend link only one way). Ticking such a relationship switches the rule on with it; a rule that only enriches (Subproperty, Transitive...) is not required._ |
| Rule Glyph | Un attributo definito. | _For a switch (a rule): the one character drawn in front of the rule's line in the town's panel (⇄ inverse, ↔ symmetric, ⊂ subproperty, ∘ chain, ⊥ disjoint, ⁺ transitive, ⊑ subclass, ⇥ domain and range). A rule an AI adds names its own._ |
| Pick Group | Un attributo definito. | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Is Addition | Vero quando una stringa vuota. | _For a switch: TRUE for a rule this rebuild added. Her page has the five where it is FALSE._ |
| Sort Order | Un attributo definito. | _Order of the patterns._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Kind | Property | Object Class | Wording | Inverse Wording | Table Name | Subject Field | Object Field | Flag Field | In Effect Field | Seq Field | Property Field | Source Table | Start Field | End Field | Whole Field | Rule | Count Field | Badge | Switch Field | Axiom Column | Is Required | Rule Glyph | Pick Group | Is Addition | Sort Order |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| individuals | things | — | — | — | — | Individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 1 |
| portraits | portraits | — | — | — | — | Portraits | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 2 |
| isA:Person | class | isA | Person | is a | — | Individuals | — | — | IsAssertedPerson | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 3 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Page Text** | The wording of this model's own pages in the South Park app (headings, button labels, hints). A page shows no word that is not a row here or a name in this rulebook. | — |
| Name | Uguale a page text ID. | _The text's key._ |
| Text | Un attributo definito. | _The words._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Text |
|---|---|
| title | South Park, from the other side of the coin |
| lede | The same town as Talisman's explainer, said only as what it is: people, parenthoods, marriages, friendships and enrollments, as a rulebook. Each of her rules is a field, and everything that follows about each person is computed. Change anything here and her explainer, on the other side of the coin, changes with it. |
| engine-label | Computed by |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Table** | The Schema module's row per table, with what each table is in the ontology: the town model says here how rulebook-to-ontology reads it (as her ontology's classes, properties and facts). | — |
| Table Name | Un attributo definito. | _The table this row is about._ |
| Ontology Role | Un attributo definito. | _What the table is in the ontology: class, individuals, relationship, records, property or none (rulebook-to-ontology)._ |
| Pick Kind | Un attributo definito. | _What this table is in the town's pop-up: relationship (a link between two individuals) or values (a property with a value, the one stated last current). Blank: not a pick._ |
| Ontology Label | Un attributo definito. | _The class or property the table is in the ontology, and so its IRI._ |
| Subject Field | Un attributo definito. | _For a relationship or records table: the field naming who the fact is about._ |
| Object Field | Un attributo definito. | _For a relationship table: the field naming the other individual._ |
| Value Field | Un attributo definito. | _For a records table: the field holding the value._ |
| Stated Field | Un attributo definito. | _A yes/no field: a row is a stated fact only when it is TRUE._ |
| Current by | Un attributo definito. | _A records table's stored field that orders a subject's records: of the rows switched on, only each subject's greatest is in effect, so a value that was replaced is not stated in the ontology._ |
| Inverse Label | Un attributo definito. | _The property read from the other end (owl:inverseOf)._ |
| Inverse Stated Field | Un attributo definito. | _A yes/no field: the row is stated as the inverse property when it is TRUE._ |
| Is Symmetric | Vero quando una stringa vuota. | _The relationship holds both ways (owl:SymmetricProperty)._ |
| Is Transitive | Vero quando una stringa vuota. | _The relationship carries through (owl:TransitiveProperty)._ |
| Sub Property of | Un attributo definito. | _The broader property (rdfs:subPropertyOf)._ |
| Disjoint With | Un attributo definito. | _A property that never links the same pair (owl:propertyDisjointWith)._ |
| Chain of | Un attributo definito. | _The two properties whose chain gives this one (owl:propertyChainAxiom), comma-separated._ |
| Domain Class | Un attributo definito. | _The class of what the property is said of (rdfs:domain)._ |
| Range Class | Un attributo definito. | _The class of what the property links to (rdfs:range)._ |
| Is Irreflexive | Vero quando una stringa vuota. | _rulebook-to-ontology column IsIrreflexive._ |
| Is Asymmetric | Vero quando una stringa vuota. | _rulebook-to-ontology column IsAsymmetric._ |
| Rows are Distinct | Vero quando una stringa vuota. | _rulebook-to-ontology column RowsAreDistinct._ |

<details open>
<summary>Dati di esempio</summary>

| Table Name | Ontology Role | Pick Kind | Ontology Label | Subject Field | Object Field | Value Field | Stated Field | Current by | Inverse Label | Inverse Stated Field | Is Symmetric | Is Transitive | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class | Is Irreflexive | Is Asymmetric | Rows are Distinct |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Parenthoods | relationship | relationship | isParentOf | Parent | Child | — | IsStatedAsParentOf | — | isChildOf | IsStatedAsChildOf | — | — | isAncestorOf | isSpouseOf | — | — | — | true | true | — |
| Marriages | relationship | relationship | isSpouseOf | PartnerA | PartnerB | — | — | — | — | — | true | — | — | — | — | — | — | true | — | — |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Field** | The Schema module's row per field, with what each field is in the ontology, where the structure does not say it. | — |
| ERB Table | Un attributo definito. | _The table of the field._ |
| Field Name | Un attributo definito. | _The field this row is about._ |
| Ontology Role | Un attributo definito. | _What the field is in the ontology: property, type, label, seeAlso or none (rulebook-to-ontology)._ |
| Pick Kind | Un attributo definito. | _What this field is in the town's pop-up, when it is one of the things a reader can pick: rule (the switch of one of her rules or ours), defined (a class the town works out: a calculated field with its OWL definition on this row), or setting (a value the rules read). Blank: not a pick. The pop-up's picks are these rows and the ERBTables rows with a PickKind, never a list in code._ |
| Ontology Note | Un attributo definito. | _For a defined field the OWL does not carry: why, in one sentence. Shown in the field's hover._ |
| Ontology Label | Un attributo definito. | _The property the field is in the ontology, and so its IRI._ |
| Type of | Un attributo definito. | _For a type field: the class a TRUE value says the individual belongs to._ |
| Value Field | Un attributo definito. | _For a seeAlso link: the field of the linked row holding the page._ |
| Sub Class of | Un attributo definito. | _For a type field: the class its class is a kind of (rdfs:subClassOf)._ |
| Intersection of | Un attributo definito. | _rulebook-to-ontology column IntersectionOf._ |
| On Property | Un attributo definito. | _rulebook-to-ontology column OnProperty._ |
| On Inverse | Vero quando una stringa vuota. | _rulebook-to-ontology column OnInverse._ |
| Has Value | Un attributo definito. | _rulebook-to-ontology column HasValue._ |
| Some Values From | Un attributo definito. | _rulebook-to-ontology column SomeValuesFrom._ |
| Min Count From | Un attributo definito. | _rulebook-to-ontology column MinCountFrom: at least the number in this stored field of a one-row settings table (written in OWL as at least that number)._ |
| On Class | Un attributo definito. | _rulebook-to-ontology column OnClass._ |
| Disjoint Classes | Un attributo definito. | _rulebook-to-ontology column DisjointClasses: classes this field's class shares no member with._ |
| Include | Vero quando una stringa vuota. | _Whether the field is conceptual: part of the town as an ontology, and so in the OWL and every export. A field with no row here, or whose row does not say TRUE, is administrative (a label for the page, a count for a card, the scaffolding of a rule) and is left out._ |

<details open>
<summary>Dati di esempio</summary>

| ERB Table | Field Name | Ontology Role | Pick Kind | Ontology Note | Ontology Label | Type of | Value Field | Sub Class of | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count From | On Class | Disjoint Classes | Include |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Individuals | IsAssertedPerson | type | — | — | — | Person | — | — | — | — | — | — | — | — | — | School | true |
| Individuals | IsAssertedSchool | type | — | — | — | School | — | — | — | — | — | — | — | — | — | — | true |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | Un attributo definito. | _The vocabulary's name._ |
| Namespace | Un attributo definito. | _The IRI every term of the vocabulary starts with._ |
| Homepage | Un attributo definito. | _Where the vocabulary is described._ |
| Sort Order | Un attributo definito. | _Position in the list._ |
| Omits Ontology Header | Vero quando una stringa vuota. | _TRUE when the vocabulary's published model has no owl:Ontology header, so the town's copy of it (rulebook-to-ontology -p profile=exact-source) has none either._ |
| Omits Labels | Vero quando una stringa vuota. | _TRUE when the published model gives its terms no rdfs:label, so the town's copy of it gives none._ |
| Omits Individual Declarations | Vero quando una stringa vuota. | _TRUE when the published model types its individuals by their class without declaring them owl:NamedIndividual, so the town's copy declares none._ |

<details open>
<summary>Dati di esempio</summary>

| Label | Namespace | Homepage | Sort Order | Omits Ontology Header | Omits Labels | Omits Individual Declarations |
|---|---|---|---|---|---|---|
| Jessica Talisman's explainer model | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/ | 1 | true | true | true |
| Schema.org | https://schema.org/ | https://schema.org/ | 2 | false | false | false |
| FOAF (Friend of a Friend) | http://xmlns.com/foaf/0.1/ | http://xmlns.com/foaf/spec/ | 3 | false | false | false |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | Un attributo definito. | _The class or individual of the ontology this links, by its name in the ontology (a class is a type field's TypeOf; an individual an Individuals row)._ |
| Property | Un attributo definito. | _The property of the ontology this links, by its name in the ontology (a relationship table's or a field's OntologyLabel)._ |
| Relation | Un attributo definito. | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | Un attributo definito. | _The outside vocabulary._ |
| Local Name | Un attributo definito. | _The outside term's name within its vocabulary._ |
| Sort Order | Un attributo definito. | _Position in the list._ |

<details open>
<summary>Dati di esempio</summary>

| Thing | Property | Relation | Local Name | Sort Order |
|---|---|---|---|---|
| Person | — | is | Person | 1 |
| School | — | is | School | 2 |
| Stan | — | is | Stan | 3 |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **World Case** | Cases that show the town read in the open world (OWL 2 RL) and in the closed world (SHACL over the rows in hand), each on a copy of the town with its Edits made. | — |
| Title | Un attributo definito. | _The case in a few words._ |
| Question | Un attributo definito. | _What is asked of the town._ |
| Edits | Un attributo definito. | _The change made to a copy of the town before both readings are taken, as JSON: [{op: insert \| patch \| remove, table, key, values}]. Empty: the town as it is._ |
| Open World Says | Un attributo definito. | _What the open-world reading (OWL 2 RL over the town as an ontology) answers, in plain words._ |
| Closed World Says | Un attributo definito. | _What the closed-world reading (SHACL, or a query over the rows in hand) answers, in plain words._ |
| Lesson | Un attributo definito. | _Why the two differ, or why they agree._ |
| Sort Order | Un attributo definito. | _The order the cases are shown in._ |

<details open>
<summary>Dati di esempio</summary>

| Title | Question | Edits | Open World Says | Closed World Says | Lesson | Sort Order |
|---|---|---|---|---|---|---|
| A school nobody said was a school | Say Stan is a Student. Is South Park Elementary, which he attends, a school? | [{"op": "patch", "table": "Individuals", "key": "Stan", "values": {"IsAssertedStudent": true}}] | Yes. attends has the range School, so whatever Stan attends is a school. | Not as stated: the shapes check that what a Student attends is a School, and nothing states it of South Park Elementary. (In the town as it is, nobody is stated to be a Student, so that check has nobody to look at: Student is concluded, from attends.) | The same range is a conclusion in the open world and a check in the closed one. After the conclusion is added, the check passes. | 1 |
| Absence is not a no | Is Kyle an only child? | — | Not known. Nothing states or concludes a sibling of Kyle, and nothing follows from a fact being absent. | Yes, of the rows in hand: Kyle has no parent row, so a count of his siblings is 0. | A count over the rows in hand answers for the data, not for the world. The ontology never turns "not stated" into "false". | 2 |
| A new grade replaces the old one | What if Stan is put in grade 6? | [{"op": "insert", "table": "GradeLevelRecords", "values": {"GradeLevelRecordId": "Stan\|hasGradeLevel\|case-6", "Individual": "Stan", "GradeLevel": 6, "StatedSeq": 999, "IsOn": true, "Reasoning": "south-park"}}] | Stan has grade 6, and his earlier grade is no longer stated: the town writes a person's latest grade only (the model says so). That choice is made when the town is written out; the reasoner itself only adds. | One current grade per person, so the check passes. | Which value is current is a policy of the data you keep, applied before anything is reasoned over. Inside the ontology nothing is ever taken back, and one current value stays a check (sh:maxCount 1), never an OWL axiom. | 3 |

</details>

## 2 Tipi di fatto

- un **individual** può referenziare un **portrait**
- un **parenthood** referenzia esattamente un **individual**
- un **marriage** referenzia esattamente un **individual**
- un **friendship** referenzia esattamente un **individual**
- un **enrollment** referenzia esattamente un **individual**
- un **grandparenthood** referenzia esattamente un **parenthood**
- un **ancestry** referenzia esattamente un **individual**
- un **ancestry path** referenzia esattamente un **ancestry**
- un **grade level record** referenzia esattamente un **individual**
- un **role record** referenzia esattamente un **individual**
- un **street feature** può referenziare un **street feature group**
- un **vocabulary link** referenzia esattamente un **vocabulary**

## 3 Regole operative

_Le regole operative enunciano ciò che il business **obbliga**, **vieta** o
consiglia (**dovrebbe**). Le regole strutturali derivano da campi obbligatori e chiavi
esterne; quelle semantiche dalla tabella Constraints, ognuna basata su un booleano che
il libro delle regole già calcola (referenziato come DR-N nelle regole definitorie)._

### Vincoli strutturali (dallo schema)

- Un reasoning **deve** avere un label; un big school min size; e un street speed, e registrare se è on; se è on; se è on; se è on; se è on; se è on; se è on; se è on; se è on; se è on; se è on; se è on; se è on; se è closed; se è on; se è on; se è on; se è on; se è on; se è on; se è on; e se è on.
- Un portrait **deve** avere un display name; un page; un image; e un sort order.
- Un individual **deve** referenziare esattamente un reasoning.
- Un individual **deve** avere un label e un sort order, e registrare se è un asserted person; se è un asserted school; e se è un asserted student.
- Un parenthood **deve** referenziare esattamente un reasoning.
- Un parenthood **deve** referenziare esattamente un individual come suo parent.
- Un parenthood **deve** referenziare esattamente un individual come suo child.
- Un parenthood **deve** registrare se è un stated as parent of e se è un stated as child of.
- Un marriage **deve** referenziare esattamente un reasoning.
- Un marriage **deve** referenziare esattamente un individual come suo partner a.
- Un marriage **deve** referenziare esattamente un individual come suo partner b.
- Un friendship **deve** referenziare esattamente un reasoning.
- Un friendship **deve** referenziare esattamente un individual come suo friend a.
- Un friendship **deve** referenziare esattamente un individual come suo friend b.
- Un enrollment **deve** referenziare esattamente un reasoning.
- Un enrollment **deve** referenziare esattamente un individual come suo student.
- Un enrollment **deve** referenziare esattamente un individual come suo school.
- Un grandparenthood **deve** referenziare esattamente un reasoning.
- Un grandparenthood **deve** referenziare esattamente un parenthood come suo upper link.
- Un grandparenthood **deve** referenziare esattamente un parenthood come suo lower link.
- Un grandparenthood **deve** avere un path number.
- Un ancestry **deve** referenziare esattamente un reasoning.
- Un ancestry **deve** referenziare esattamente un individual come suo ancestor.
- Un ancestry **deve** referenziare esattamente un individual come suo descendant.
- Un ancestry **deve** avere un pair number, e registrare se è stated.
- Un ancestry path **deve** referenziare esattamente un reasoning.
- Un ancestry path **deve** referenziare esattamente un ancestry come suo upper.
- Un ancestry path **deve** referenziare esattamente un ancestry come suo lower.
- Un ancestry path **deve** referenziare esattamente un ancestry come suo whole.
- Un ancestry path **deve** avere un path number.
- Un grade level record **deve** referenziare esattamente un reasoning.
- Un grade level record **deve** referenziare esattamente un individual.
- Un grade level record **deve** avere un grade level e un stated seq, e registrare se è on.
- Un role record **deve** referenziare esattamente un reasoning.
- Un role record **deve** referenziare esattamente un individual.
- Un role record **deve** avere un role e un stated seq, e registrare se è on.
- Un other fact **deve** referenziare esattamente un reasoning.
- Un other fact **deve** avere un subject; un property; un object text; e un stated seq.
- Un other property **deve** referenziare esattamente un reasoning.
- Un other property **deve** avere un label; un property kind; e un sort order, e registrare se ha un one current value.
- Un property definition **deve** referenziare esattamente un reasoning.
- Un property definition **deve** avere un label e un sort order, e registrare se è defined.
- Un pick group **deve** avere un label; un description; e un sort order.
- Un pick link **deve** avere un from pick; un relation; e un to pick, e registrare se è required.
- Un street feature **deve** referenziare esattamente un reasoning.
- Un street feature **deve** avere un label; un description; un switch field; e un sort order.
- Un street feature group **deve** avere un label; un description; e un sort order.
- Un fact pattern **deve** avere un kind; un table name; e un sort order, e registrare se è un addition.
- Un page text **deve** avere un text.
- Un vocabulary **deve** avere un label; un namespace; e un sort order, e registrare se è omits ontology header; se è omits labels; e se è omits individual declarations.
- Un vocabulary link **deve** referenziare esattamente un vocabulary.
- Un vocabulary link **deve** avere un relation; un local name; e un sort order.

## 4 Regole definitorie

_Tutti gli enunciati esprimono verità del dominio di business; non sono procedure
né imperativi. Si evita «se e solo se» a favore di «solo se», affinché una necessità
unidirezionale non venga scambiata per un'equivalenza. Un contrassegno
**⚠︎ meccanica** segnala una regola la cui formulazione deterministica è fedele ma
legnosa — un segnale per una riscrittura opzionale, non un difetto._

| ID | Regola dichiarativa |
|----|------------------|
| **DR-1 Name** | Un reasoning: name è uguale a label. |
| **DR-2 Count of People** | Un reasoning: count of people è il numero di individuals del reasoning che sono person. |
| **DR-3 Count of Schools** | Un reasoning: count of schools è il numero di individuals del reasoning che sono school. |
| **DR-4 Count of Stated Parent of** | Un reasoning: count of stated parent of è il numero di parenthoods del reasoning che sono stated as parent of. |
| **DR-5 Count of Stated Child of** | Un reasoning: count of stated child of è il numero di parenthoods del reasoning che sono stated as child of. |
| **DR-6 Count of Stated Marriages** | Un reasoning: count of stated marriages è il numero di marriages collegati a il reasoning. |
| **DR-7 Count of Stated Friendships** | Un reasoning: count of stated friendships è il numero di friendships collegati a il reasoning. |
| **DR-8 Count of Stated Enrollments** | Un reasoning: count of stated enrollments è il numero di enrollments collegati a il reasoning. |
| **DR-9 Count of Stated Individual Facts** | Un reasoning: count of stated individual facts è il totale di stated fact count tra i individuals collegati a il reasoning. |
| **DR-10 Count of Current Grade Levels** | Un reasoning: count of current grade levels è il numero di grade level records del reasoning che sono current. |
| **DR-11 Count of Current Roles** | Un reasoning: count of current roles è il numero di role records del reasoning che sono current. |
| **DR-12 Count of Other Facts** | Un reasoning: count of other facts è il numero di other facts collegati a il reasoning. |
| **DR-13 Count of Stated Ancestries** | Un reasoning: count of stated ancestries è il numero di ancestries del reasoning che sono stated. |
| **DR-14 Count of Stated Facts** | Un reasoning: count of stated facts è calcolato come il count of stated parent of più il count of stated child of più il count of stated marriages più il count of stated friendships più il count of stated enrollments più il count of stated ancestries più il count of stated individual facts più il count of current grade levels più il count of current roles più il count of other facts. |
| **DR-15 Count of Child of Conclusions** | Un reasoning: count of child of conclusions è il numero di parenthoods del reasoning che sono child of is concluded. |
| **DR-16 Count of Parent of Conclusions** | Un reasoning: count of parent of conclusions è il numero di parenthoods del reasoning che sono parent of is concluded. |
| **DR-17 Count of Mirrored Marriages** | Un reasoning: count of mirrored marriages è il numero di marriages del reasoning che sono mirror is concluded. |
| **DR-18 Count of Mirrored Friendships** | Un reasoning: count of mirrored friendships è il numero di friendships del reasoning che sono mirror is concluded. |
| **DR-19 Count of Mirrored Other Facts** | Un reasoning: count of mirrored other facts è il numero di other facts del reasoning che sono mirror is concluded. |
| **DR-20 Count of Grandparent Conclusions** | Un reasoning: count of grandparent conclusions è il numero di grandparenthoods del reasoning che sono concluded. |
| **DR-21 Count of Person Conclusions** | Un reasoning: count of person conclusions è il numero di individuals del reasoning che sono person concluded. |
| **DR-22 Count of Student Conclusions** | Un reasoning: count of student conclusions è il numero di individuals del reasoning che sono student concluded. |
| **DR-23 Count of School Conclusions** | Un reasoning: count of school conclusions è il numero di individuals del reasoning che sono school concluded. |
| **DR-24 Count of Ancestors From Parenthoods** | Un reasoning: count of ancestors from parenthoods è il numero di ancestries del reasoning che sono concluded from parenthood. |
| **DR-25 Count of Ancestors Through Others** | Un reasoning: count of ancestors through others è il numero di ancestries del reasoning che sono concluded through others. |
| **DR-26 Count of Conclusions** | Un reasoning: count of conclusions è calcolato come il count of child of conclusions più il count of parent of conclusions più il count of mirrored marriages più il count of mirrored friendships più il count of grandparent conclusions più il count of ancestors from parenthoods più il count of ancestors through others più il count of person conclusions più il count of student conclusions più il count of school conclusions più il count of mirrored other facts. |
| **DR-27 Count of Contradictions** | Un reasoning: count of contradictions è il numero di parenthoods del reasoning che sono contradiction. |
| **DR-28 Count of Person Schools** | Un reasoning: count of person schools è il numero di individuals del reasoning che sono person and school. |
| **DR-29 Count of Axiom Violations** | Un reasoning: count of axiom violations è calcolato come il count of self parenthoods più il count of reversed parenthoods più il count of self marriages più il count of self friendships più il count of person schools. |
| **DR-30 Count of Self Friendships** | Un reasoning: count of self friendships è il numero di friendships del reasoning che sono self link. |
| **DR-31 Count of Self Marriages** | Un reasoning: count of self marriages è il numero di marriages del reasoning che sono self link. |
| **DR-32 Count of Reversed Parenthoods** | Un reasoning: count of reversed parenthoods è il numero di parenthoods del reasoning che sono reversed. |
| **DR-33 Count of Self Parenthoods** | Un reasoning: count of self parenthoods è il numero di parenthoods del reasoning che sono self link. |
| **DR-34 Count of Big Schools** | Un reasoning: count of big schools è il numero di individuals del reasoning che sono big school. |
| **DR-35 Is Consistent** | Un reasoning è considerato consistent se vale tutto quanto segue: il count of contradictions è 0 e il count of axiom violations è 0. |
| **DR-36 Count of Pending Ancestries** | Un reasoning: count of pending ancestries è il numero di ancestries del reasoning che sono pending. |
| **DR-37 Count of Defined Grandparent** | Un reasoning: count of defined grandparent è il totale di grandparent defined unit tra i property definitions collegati a il reasoning. |
| **DR-38 Grandparent is Defined** | Un reasoning è contrassegnato come grandparent is defined se il count of defined grandparent è maggiore di 0. |
| **DR-39 Count of Defined Ancestor** | Un reasoning: count of defined ancestor è il totale di ancestor defined unit tra i property definitions collegati a il reasoning. |
| **DR-40 Ancestor is Defined** | Un reasoning è contrassegnato come ancestor is defined se il count of defined ancestor è maggiore di 0. |
| **DR-41 Is Complete** | Un reasoning è considerato un complete se il count of pending ancestries è 0. |
| **DR-42 Summary** | Un reasoning: summary è calcolato come il count of stated facts, seguito da « stated facts, », seguito da il count of conclusions, seguito da « conclusions, », seguito da il count of contradictions, seguito da « contradictions». |
| **DR-43 Name** | Un portrait: name è uguale a display name. |
| **DR-44 Name** | Un individual: name è uguale a label. |
| **DR-45 Portrait Image** | Un individual: portrait image — ripreso dal portrait collegato. |
| **DR-46 Portrait Name** | Un individual: portrait name è il display name del portrait collegato. |
| **DR-47 Portrait Page** | Un individual: portrait page — ripreso dal portrait collegato. |
| **DR-48 Symmetric is on** | Un individual: symmetric is on è vero quando il reasoning collegato è on. |
| **DR-49 Domain Range is on** | Un individual: domain range is on è vero quando il reasoning collegato è on. |
| **DR-50 Subclass is on** | Un individual: subclass is on è vero quando il reasoning collegato è on. |
| **DR-51 Has Age** | Un individual è considerato come dotato di un age se l'age ha un valore. |
| **DR-52 Stated Fact Count** | Un individual: stated fact count è calcolato come il numero delle seguenti condizioni soddisfatte: l'indicatore “asserted person” è attivo; l'indicatore “asserted student” è attivo; l'indicatore “asserted school” è attivo; e l'indicatore “age” è attivo. |
| **DR-53 Count of Grade Level Records** | Un individual: count of grade level records è il numero di grade level records collegati a l'individual. |
| **DR-54 Latest Grade Level Seq** | Un individual: latest grade level seq è il valore massimo di stated seq tra i grade level records collegati a l'individual. |
| **DR-55 Latest Grade Level Record** | Il campo “latest grade level record” dell'individual è determinato secondo la seguente priorità:<br>1. l'individual ID, seguito da «|hasGradeLevel|», seguito da il latest grade level seq, se il count of grade level records è maggiore di 0;<br>2. in tutti gli altri casi, una stringa vuota. |
| **DR-56 Has Grade Level** | Un individual: has grade level è vero quando il latest grade level record collegato è on. |
| **DR-57 Current Grade Level Record** | Il campo “current grade level record” dell'individual è determinato secondo la seguente priorità:<br>1. il latest grade level record, se l'indicatore “grade level” è attivo;<br>2. in tutti gli altri casi, una stringa vuota. |
| **DR-58 Grade Level** | Un individual: grade level — ripreso dal current grade level record collegato. |
| **DR-59 Count of Role Records** | Un individual: count of role records è il numero di role records collegati a l'individual. |
| **DR-60 Latest Role Seq** | Un individual: latest role seq è il valore massimo di stated seq tra i role records collegati a l'individual. |
| **DR-61 Latest Role Record** | Il campo “latest role record” dell'individual è determinato secondo la seguente priorità:<br>1. l'individual ID, seguito da «|hasRole|», seguito da il latest role seq, se il count of role records è maggiore di 0;<br>2. in tutti gli altri casi, una stringa vuota. |
| **DR-62 Has Role** | Un individual: has role è vero quando il latest role record collegato è on. |
| **DR-63 Current Role Record** | Il campo “current role record” dell'individual è determinato secondo la seguente priorità:<br>1. il latest role record, se l'indicatore “role” è attivo;<br>2. in tutti gli altri casi, una stringa vuota. |
| **DR-64 Role** | Un individual: role — ripreso dal current role record collegato. |
| **DR-65 School Count** | Un individual: school count è il numero di enrollments collegati a l'individual. |
| **DR-66 Student Count** | Un individual: student count è il numero di enrollments collegati a l'individual. |
| **DR-67 Has Student Evidence** | Un individual è considerato come dotato di un student evidence se vale almeno una delle seguenti: il school count è maggiore di 0; l'indicatore “grade level” è attivo; o l'indicatore “role” è attivo. |
| **DR-68 Is Student by Domain** | Un individual è considerato un student by domain se vale tutto quanto segue: l'indicatore “domain range is on” è attivo e l'indicatore “student evidence” è attivo. |
| **DR-69 Is Student** | Un individual è considerato un student se vale almeno una delle seguenti: l'indicatore “asserted student” è attivo o l'indicatore “student by domain” è attivo. |
| **DR-70 Is Student Concluded** | Un individual è considerato student concluded se vale tutto quanto segue: l'indicatore “student by domain” è attivo e l'indicatore “asserted student” non è attivo. |
| **DR-71 Is Person by Subclass** | Un individual è considerato un person by subclass se vale tutto quanto segue: l'indicatore “subclass is on” è attivo e l'indicatore “student” è attivo. |
| **DR-72 Is Person** | Un individual è considerato un person se vale almeno una delle seguenti: l'indicatore “asserted person” è attivo o l'indicatore “person by subclass” è attivo. |
| **DR-73 Is Person Concluded** | Un individual è considerato person concluded se vale tutto quanto segue: l'indicatore “person by subclass” è attivo e l'indicatore “asserted person” non è attivo. |
| **DR-74 Is School by Range** | Un individual è considerato un school by range se vale tutto quanto segue: l'indicatore “domain range is on” è attivo e il student count è maggiore di 0. |
| **DR-75 Is School** | Un individual è considerato un school se vale almeno una delle seguenti: l'indicatore “asserted school” è attivo o l'indicatore “school by range” è attivo. |
| **DR-76 Is School Concluded** | Un individual è considerato school concluded se vale tutto quanto segue: l'indicatore “school by range” è attivo e l'indicatore “asserted school” non è attivo. |
| **DR-77 Classes** | Il campo “classes” dell'individual è determinato secondo la seguente priorità:<br>1. «Person, Student, School» se l'indicatore “school” è attivo, in tutti gli altri casi «Person, Student» se l'indicatore “student” è attivo, in tutti gli altri casi «Person, School» se l'indicatore “school” è attivo, in tutti gli altri casi «Person», se l'indicatore “person” è attivo;<br>2. «Student, School» se l'indicatore “school” è attivo, in tutti gli altri casi «Student», se l'indicatore “student” è attivo;<br>3. «School», se l'indicatore “school” è attivo;<br>4. in tutti gli altri casi, una stringa vuota. |
| **DR-78 Child Count** | Un individual: child count è il numero di parenthoods dell'individual che sono parent of holds. |
| **DR-79 Parent Count** | Un individual: parent count è il numero di parenthoods dell'individual che sono child of holds. |
| **DR-80 Grandchild Count** | Un individual: grandchild count è il numero di grandparenthoods dell'individual che sono concluded. |
| **DR-81 Grandparent Count** | Un individual: grandparent count è il numero di grandparenthoods dell'individual che sono concluded. |
| **DR-82 Descendant Count** | Un individual: descendant count è il numero di ancestries dell'individual che soddisfano: . |
| **DR-83 Ancestor Count** | Un individual: ancestor count è il numero di ancestries dell'individual che soddisfano: . |
| **DR-84 Stated Spouse Count** | Un individual: stated spouse count è il numero di marriages collegati a l'individual. |
| **DR-85 Mirrored Spouse Count** | Un individual: mirrored spouse count è il numero di marriages dell'individual che sono mirror is concluded. |
| **DR-86 Spouse Count** | Un individual: spouse count è calcolato come il stated spouse count più il mirrored spouse count. |
| **DR-87 Stated Friend Count** | Un individual: stated friend count è il numero di friendships collegati a l'individual. |
| **DR-88 Mirrored Friend Count** | Un individual: mirrored friend count è il numero di friendships dell'individual che sono mirror is concluded. |
| **DR-89 Friend Count** | Un individual: friend count è calcolato come il stated friend count più il mirrored friend count. |
| **DR-90 Big School Min Size** | Un individual: big school min size — ripreso dal reasoning collegato. |
| **DR-91 Is Big School** | Un individual è considerato un big school se vale tutto quanto segue: l'indicatore “school” è attivo e il student count è almeno il big school min size. |
| **DR-92 Is Empty Building** | Un individual è considerato empty building se vale tutto quanto segue: l'indicatore “school” è attivo e il student count è 0. |
| **DR-93 Big School Enrollment Count** | Un individual: big school enrollment count è il numero di enrollments dell'individual che sono school is big. |
| **DR-94 Attends Big School** | Un individual è considerato come soddisfacente: big school se il big school enrollment count è maggiore di 0. |
| **DR-95 Is Person and School** | Un individual è considerato un person and school se vale tutto quanto segue: vale almeno una delle seguenti: l'indicatore “person” è attivo o l'indicatore “student” è attivo e l'indicatore “school” è attivo. |
| **DR-96 Name** | Un parenthood: name è calcolato come il parent label, seguito da « is parent of », seguito da il child label. |
| **DR-97 Parent Label** | Un parenthood: parent label — ripreso dal parent collegato. |
| **DR-98 Child Label** | Un parenthood: child label — ripreso dal child collegato. |
| **DR-99 Inverse is on** | Un parenthood: inverse is on è vero quando il reasoning collegato è on. |
| **DR-100 Symmetric is on** | Un parenthood: symmetric is on è vero quando il reasoning collegato è on. |
| **DR-101 Disjoint is on** | Un parenthood: disjoint is on è vero quando il reasoning collegato è on. |
| **DR-102 Parent of Holds** | Un parenthood è contrassegnato come parent of holds se vale almeno una delle seguenti: l'indicatore “stated as parent of” è attivo o vale tutto quanto segue: l'indicatore “inverse is on” è attivo e l'indicatore “stated as child of” è attivo. |
| **DR-103 Child of Holds** | Un parenthood è contrassegnato come child of holds se vale almeno una delle seguenti: l'indicatore “stated as child of” è attivo o vale tutto quanto segue: l'indicatore “inverse is on” è attivo e l'indicatore “stated as parent of” è attivo. |
| **DR-104 Parent of is Concluded** | Un parenthood è contrassegnato come parent of is concluded se vale tutto quanto segue: l'indicatore “parent of holds” è attivo e l'indicatore “stated as parent of” non è attivo. |
| **DR-105 Child of is Concluded** | Un parenthood è contrassegnato come child of is concluded se vale tutto quanto segue: l'indicatore “child of holds” è attivo e l'indicatore “stated as child of” non è attivo. |
| **DR-106 Parent Child Key** | Un parenthood: parent child key è calcolato come il parent, seguito da «|», seguito da il child. |
| **DR-107 Child Parent Key** | Un parenthood: child parent key è calcolato come il child, seguito da «|», seguito da il parent. |
| **DR-108 Spouse As Stated Count** | Un parenthood: spouse as stated count è il numero di marriages collegati a il parenthood. |
| **DR-109 Spouse As Mirrored Count** | Un parenthood: spouse as mirrored count è il numero di marriages collegati a il parenthood. |
| **DR-110 Parent is Spouse of Child** | Un parenthood è contrassegnato come parent is spouse of child se vale almeno una delle seguenti: il spouse as stated count è maggiore di 0 o vale tutto quanto segue: l'indicatore “symmetric is on” è attivo e il spouse as mirrored count è maggiore di 0. |
| **DR-111 Is Contradiction** | Un parenthood è considerato un contradiction se vale tutto quanto segue: l'indicatore “disjoint is on” è attivo; l'indicatore “parent of holds” è attivo; e l'indicatore “parent is spouse of child” è attivo. |
| **DR-112 Is Self Link** | Un parenthood è considerato un self link se vale tutto quanto segue: l'indicatore “parent of holds” è attivo e il parent è il child. |
| **DR-113 Reverse Row Count** | Un parenthood: reverse row count è il numero di parenthoods del parenthood che sono parent of holds. |
| **DR-114 Is Reversed** | Un parenthood è considerato reversed se vale tutto quanto segue: l'indicatore “parent of holds” è attivo; il reverse row count è maggiore di 0; e il parent non è il child. |
| **DR-115 Name** | Un marriage: name è calcolato come il partner a label, seguito da « is spouse of », seguito da il partner b label. |
| **DR-116 Partner a Label** | Un marriage: partner a label — ripreso dal partner a collegato. |
| **DR-117 Partner B Label** | Un marriage: partner b label — ripreso dal partner b collegato. |
| **DR-118 Symmetric is on** | Un marriage: symmetric is on è vero quando il reasoning collegato è on. |
| **DR-119 Pair Key** | Un marriage: pair key è calcolato come la partner a, seguito da «|», seguito da il partner b. |
| **DR-120 Reverse Key** | Un marriage: reverse key è calcolato come il partner b, seguito da «|», seguito da la partner a. |
| **DR-121 Reverse Stated Count** | Un marriage: reverse stated count è il numero di marriages collegati a il marriage. |
| **DR-122 Reverse is Stated** | Un marriage è contrassegnato come reverse is stated se il reverse stated count è maggiore di 0. |
| **DR-123 Mirror is Concluded** | Un marriage è contrassegnato come mirror is concluded se vale tutto quanto segue: l'indicatore “symmetric is on” è attivo e l'indicatore “reverse is stated” non è attivo. |
| **DR-124 Is Self Link** | Un marriage è considerato un self link se la partner a è il partner b. |
| **DR-125 Name** | Un friendship: name è calcolato come il friend a label, seguito da « is friend of », seguito da il friend b label. |
| **DR-126 Friend a Label** | Un friendship: friend a label — ripreso dal friend a collegato. |
| **DR-127 Friend B Label** | Un friendship: friend b label — ripreso dal friend b collegato. |
| **DR-128 Symmetric is on** | Un friendship: symmetric is on è vero quando il reasoning collegato è on. |
| **DR-129 Pair Key** | Un friendship: pair key è calcolato come la friend a, seguito da «|», seguito da il friend b. |
| **DR-130 Reverse Key** | Un friendship: reverse key è calcolato come il friend b, seguito da «|», seguito da la friend a. |
| **DR-131 Reverse Stated Count** | Un friendship: reverse stated count è il numero di friendships collegati a il friendship. |
| **DR-132 Reverse is Stated** | Un friendship è contrassegnato come reverse is stated se il reverse stated count è maggiore di 0. |
| **DR-133 Mirror is Concluded** | Un friendship è contrassegnato come mirror is concluded se vale tutto quanto segue: l'indicatore “symmetric is on” è attivo e l'indicatore “reverse is stated” non è attivo. |
| **DR-134 Is Self Link** | Un friendship è considerato un self link se la friend a è il friend b. |
| **DR-135 Name** | Un enrollment: name è calcolato come il student label, seguito da « attends », seguito da il school label. |
| **DR-136 Student Label** | Un enrollment: student label — ripreso dal student collegato. |
| **DR-137 School Label** | Un enrollment: school label — ripreso dal school collegato. |
| **DR-138 School is Big** | Un enrollment: school is big è vero quando il school collegato è un big school. |
| **DR-139 Name** | Il campo “name” del grandparenthood è determinato secondo la seguente priorità:<br>1. il grandparent label, seguito da « is grandparent of », seguito da il grandchild label, se l'indicatore “links” è attivo;<br>2. in tutti gli altri casi, «(», seguito da l'upper link, seguito da « does not lead to », seguito da il lower link, seguito da «)». |
| **DR-140 Grandparent** | Un grandparenthood: grandparent — ripreso dal upper link collegato. |
| **DR-141 Upper Child** | Un grandparenthood: upper child — ripreso dal upper link collegato. |
| **DR-142 Lower Parent** | Un grandparenthood: lower parent — ripreso dal lower link collegato. |
| **DR-143 Grandchild** | Un grandparenthood: grandchild — ripreso dal lower link collegato. |
| **DR-144 Grandparent Label** | Un grandparenthood: grandparent label — ripreso dal upper link collegato. |
| **DR-145 Grandchild Label** | Un grandparenthood: grandchild label — ripreso dal lower link collegato. |
| **DR-146 Upper Holds** | Un grandparenthood: upper holds è vero quando il upper link collegato è parent of holds. |
| **DR-147 Lower Holds** | Un grandparenthood: lower holds è vero quando il lower link collegato è parent of holds. |
| **DR-148 Links** | Un grandparenthood è considerato come soddisfacente: se vale tutto quanto segue: l'upper child è il lower parent e il grandparent non è il grandchild. |
| **DR-149 Chain is on** | Un grandparenthood: chain is on è vero quando il reasoning collegato è on. |
| **DR-150 Grandparent is Defined** | Un grandparenthood: grandparent is defined è vero quando il reasoning collegato è defined. |
| **DR-151 Holds** | Un grandparenthood è considerato come soddisfacente: se vale tutto quanto segue: l'indicatore “links” è attivo; l'indicatore “chain is on” è attivo; l'indicatore “grandparent is defined” è attivo; l'indicatore “upper holds” è attivo; e l'indicatore “lower holds” è attivo. |
| **DR-152 Holds Unit** | Il campo “holds unit” del grandparenthood è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “holds” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-153 Pair Key** | Il campo “pair key” del grandparenthood è determinato secondo la seguente priorità:<br>1. il grandparent, seguito da «|isGrandparentOf|», seguito da il grandchild, se l'indicatore “links” è attivo;<br>2. in tutti gli altri casi, una stringa vuota. |
| **DR-154 First Holding Path** | Un grandparenthood: first holding path è il valore minimo di path number tra i grandparenthoods del grandparenthood che soddisfano: unit. |
| **DR-155 Is Concluded** | Un grandparenthood è considerato concluded se vale tutto quanto segue: l'indicatore “holds” è attivo e il path number è il first holding path. |
| **DR-156 Name** | Un ancestry: name è calcolato come l'ancestor label, seguito da « is ancestor of », seguito da il descendant label. |
| **DR-157 Ancestor Label** | Un ancestry: ancestor label — ripreso dal ancestor collegato. |
| **DR-158 Descendant Label** | Un ancestry: descendant label — ripreso dal descendant collegato. |
| **DR-159 Subproperty is on** | Un ancestry: subproperty is on è vero quando il reasoning collegato è on. |
| **DR-160 Ancestor is Defined** | Un ancestry: ancestor is defined è vero quando il reasoning collegato è defined. |
| **DR-161 Pair Key** | Un ancestry: pair key è calcolato come l'ancestor, seguito da «|», seguito da il descendant. |
| **DR-162 Holding Parenthood Count** | Un ancestry: holding parenthood count è il numero di parenthoods dell'ancestry che sono parent of holds. |
| **DR-163 Follows From Parenthood** | Un ancestry è considerato come soddisfacente: from parenthood se vale tutto quanto segue: l'indicatore “subproperty is on” è attivo; l'indicatore “ancestor is defined” è attivo; e il holding parenthood count è maggiore di 0. |
| **DR-164 Holds Directly** | Un ancestry è considerato come soddisfacente: directly se vale almeno una delle seguenti: l'indicatore “stated” è attivo o l'indicatore “follows from parenthood” è attivo. |
| **DR-165 Count of Paths in Round1** | Un ancestry: count of paths in round1 è il totale di fires in round1 unit tra i ancestry paths collegati a l'ancestry. |
| **DR-166 Holds After Round1** | Un ancestry è considerato come soddisfacente: after round1 se vale almeno una delle seguenti: l'indicatore “holds directly” è attivo o il count of paths in round1 è maggiore di 0. |
| **DR-167 Count of Paths in Round2** | Un ancestry: count of paths in round2 è il totale di fires in round2 unit tra i ancestry paths collegati a l'ancestry. |
| **DR-168 Holds After Round2** | Un ancestry è considerato come soddisfacente: after round2 se vale almeno una delle seguenti: l'indicatore “holds after round1” è attivo o il count of paths in round2 è maggiore di 0. |
| **DR-169 Count of Paths in Round3** | Un ancestry: count of paths in round3 è il totale di fires in round3 unit tra i ancestry paths collegati a l'ancestry. |
| **DR-170 Holds After Round3** | Un ancestry è considerato come soddisfacente: after round3 se vale almeno una delle seguenti: l'indicatore “holds after round2” è attivo o il count of paths in round3 è maggiore di 0. |
| **DR-171 Holds** | Un ancestry è considerato come soddisfacente: solo se l'ancestry è considerato come soddisfacente: after round3. |
| **DR-172 Is Concluded** | Un ancestry è considerato concluded se vale tutto quanto segue: l'indicatore “holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-173 Is Concluded From Parenthood** | Un ancestry è considerato un concluded from parenthood se vale tutto quanto segue: l'indicatore “concluded” è attivo e l'indicatore “follows from parenthood” è attivo. |
| **DR-174 Is Concluded Through Others** | Un ancestry è considerato un concluded through others se vale tutto quanto segue: l'indicatore “concluded” è attivo e l'indicatore “follows from parenthood” non è attivo. |
| **DR-175 Count of Pending Paths** | Un ancestry: count of pending paths è il totale di pending unit tra i ancestry paths collegati a l'ancestry. |
| **DR-176 Is Pending** | Un ancestry è considerato pending se il count of pending paths è maggiore di 0. |
| **DR-177 Name** | Un ancestry path: name è calcolato come l'ancestor label, seguito da « is ancestor of », seguito da il descendant label, seguito da « through », seguito da il middle label. |
| **DR-178 Ancestor Label** | Un ancestry path: ancestor label — ripreso dal upper collegato. |
| **DR-179 Middle Label** | Un ancestry path: middle label è il descendant label del upper collegato. |
| **DR-180 Descendant Label** | Un ancestry path: descendant label — ripreso dal lower collegato. |
| **DR-181 Transitive is on** | Un ancestry path: transitive is on è vero quando il reasoning collegato è on. |
| **DR-182 Upper Holds Directly** | Un ancestry path: upper holds directly è vero quando il upper collegato è holds directly. |
| **DR-183 Lower Holds Directly** | Un ancestry path: lower holds directly è vero quando il lower collegato è holds directly. |
| **DR-184 Upper Holds After Round1** | Un ancestry path: upper holds after round1 è vero quando il upper collegato è holds after round1. |
| **DR-185 Lower Holds After Round1** | Un ancestry path: lower holds after round1 è vero quando il lower collegato è holds after round1. |
| **DR-186 Upper Holds After Round2** | Un ancestry path: upper holds after round2 è vero quando il upper collegato è holds after round2. |
| **DR-187 Lower Holds After Round2** | Un ancestry path: lower holds after round2 è vero quando il lower collegato è holds after round2. |
| **DR-188 Upper Holds** | Un ancestry path: upper holds è vero quando il upper collegato è holds. |
| **DR-189 Lower Holds** | Un ancestry path: lower holds è vero quando il lower collegato è holds. |
| **DR-190 Whole Holds** | Un ancestry path: whole holds è vero quando il whole collegato è holds. |
| **DR-191 Fires in Round1 Unit** | Il campo “fires in round1 unit” dell'ancestry path è determinato secondo la seguente priorità:<br>1. 1, se vale tutto quanto segue: l'indicatore “transitive is on” è attivo; l'indicatore “upper holds directly” è attivo; e l'indicatore “lower holds directly” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-192 Fires in Round2 Unit** | Il campo “fires in round2 unit” dell'ancestry path è determinato secondo la seguente priorità:<br>1. 1, se vale tutto quanto segue: l'indicatore “transitive is on” è attivo; l'indicatore “upper holds after round1” è attivo; e l'indicatore “lower holds after round1” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-193 Fires in Round3 Unit** | Il campo “fires in round3 unit” dell'ancestry path è determinato secondo la seguente priorità:<br>1. 1, se vale tutto quanto segue: l'indicatore “transitive is on” è attivo; l'indicatore “upper holds after round2” è attivo; e l'indicatore “lower holds after round2” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-194 Pending Unit** | Il campo “pending unit” dell'ancestry path è determinato secondo la seguente priorità:<br>1. 1, se vale tutto quanto segue: l'indicatore “transitive is on” è attivo; l'indicatore “upper holds” è attivo; l'indicatore “lower holds” è attivo; e l'indicatore “whole holds” non è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-195 Name** | Un grade level record: name è calcolato come l'individual label, seguito da « has grade level », seguito da il grade level. |
| **DR-196 Individual Label** | Un grade level record: individual label — ripreso dal individual collegato. |
| **DR-197 Individual Latest Seq** | Un grade level record: individual latest seq è il latest grade level seq del individual collegato. |
| **DR-198 Is Current** | Un grade level record è considerato current se vale tutto quanto segue: l'indicatore “on” è attivo e il stated seq è l'individual latest seq. |
| **DR-199 Name** | Un role record: name è calcolato come l'individual label, seguito da « has role », seguito da il role. |
| **DR-200 Individual Label** | Un role record: individual label — ripreso dal individual collegato. |
| **DR-201 Individual Latest Seq** | Un role record: individual latest seq è il latest role seq del individual collegato. |
| **DR-202 Is Current** | Un role record è considerato current se vale tutto quanto segue: l'indicatore “on” è attivo e il stated seq è l'individual latest seq. |
| **DR-203 Name** | Un other fact: name è calcolato come il subject, seguito da uno spazio, seguito da il property, seguito da uno spazio, seguito da l'object text. |
| **DR-204 Symmetric is on** | Un other fact: symmetric is on è vero quando il reasoning collegato è on. |
| **DR-205 Property is Symmetric** | Un other fact: property is symmetric è vero quando il property collegato è symmetric. |
| **DR-206 Property is Individual** | Un other fact: property is individual è vero quando il property collegato è un individual. |
| **DR-207 Pair Key** | Un other fact: pair key è calcolato come il property, seguito da «|», seguito da il subject, seguito da «|», seguito da l'object text. |
| **DR-208 Reverse Key** | Un other fact: reverse key è calcolato come il property, seguito da «|», seguito da l'object text, seguito da «|», seguito da il subject. |
| **DR-209 Reverse Stated Count** | Un other fact: reverse stated count è il numero di other facts collegati a l'other fact. |
| **DR-210 Reverse is Stated** | Un other fact è contrassegnato come reverse is stated se il reverse stated count è maggiore di 0. |
| **DR-211 Mirror is Concluded** | Un other fact è contrassegnato come mirror is concluded se vale tutto quanto segue: l'indicatore “symmetric is on” è attivo; l'indicatore “property is symmetric” è attivo; l'indicatore “property is individual” è attivo; e l'indicatore “reverse is stated” non è attivo. |
| **DR-212 Name** | Un other property: name è uguale a label. |
| **DR-213 Value is Individual** | Un other property è contrassegnato come value is individual se il property kind è «object». |
| **DR-214 Count of Stated Facts** | Un other property: count of stated facts è il numero di other facts collegati a l'other property. |
| **DR-215 Name** | Un property definition: name è uguale a label. |
| **DR-216 Grandparent Defined Unit** | Il campo “grandparent defined unit” del property definition è determinato secondo la seguente priorità:<br>1. 1, se vale tutto quanto segue: l'indicatore “defined” è attivo e il property definition ID è «isGrandparentOf»;<br>2. in tutti gli altri casi, 0. |
| **DR-217 Ancestor Defined Unit** | Il campo “ancestor defined unit” del property definition è determinato secondo la seguente priorità:<br>1. 1, se vale tutto quanto segue: l'indicatore “defined” è attivo e il property definition ID è «isAncestorOf»;<br>2. in tutti gli altri casi, 0. |
| **DR-218 Name** | Un pick group: name è uguale a label. |
| **DR-219 Name** | Un pick link: name è uguale a pick link ID. |
| **DR-220 Name** | Un street feature: name è uguale a label. |
| **DR-221 Name** | Un street feature group: name è uguale a label. |
| **DR-222 Name** | Un fact pattern: name è uguale a fact pattern ID. |
| **DR-223 Name** | Un page text: name è uguale a page text ID. |

## 5 Tracciabilità allo schema

_La colonna espressione è la definizione della regola in notazione Documentazione —
la stessa logica che il libro delle regole memorizza, scritta per un lettore di business._

| Elemento dello schema | Tipo | Espressione |
|----------------|------|------------|
| **Reasoning.Name** | formula | `Label` |
| **Reasoning.CountOfPeople** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfSchools** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedParentOf** | aggregato | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfStatedChildOf** | aggregato | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfStatedMarriages** | aggregato | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfStatedFriendships** | aggregato | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfStatedEnrollments** | aggregato | `Count(Enrollments via Reasoning)` |
| **Reasoning.CountOfStatedIndividualFacts** | aggregato | `Sum(Individuals.StatedFactCount via Reasoning)` |
| **Reasoning.CountOfCurrentGradeLevels** | aggregato | `Count(GradeLevelRecords via Reasoning)` |
| **Reasoning.CountOfCurrentRoles** | aggregato | `Count(RoleRecords via Reasoning)` |
| **Reasoning.CountOfOtherFacts** | aggregato | `Count(OtherFacts via Reasoning)` |
| **Reasoning.CountOfStatedAncestries** | aggregato | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | formula | `CountOfStatedParentOf + CountOfStatedChildOf + CountOfStatedMarriages + CountOfStatedFriendships + CountOfStatedEnrollments + CountOfStatedAncestries + CountOfStatedIndividualFacts + CountOfCurrentGradeLevels + CountOfCurrentRoles + CountOfOtherFacts` |
| **Reasoning.CountOfChildOfConclusions** | aggregato | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfParentOfConclusions** | aggregato | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfMirroredMarriages** | aggregato | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfMirroredFriendships** | aggregato | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfMirroredOtherFacts** | aggregato | `Count(OtherFacts via Reasoning)` |
| **Reasoning.CountOfGrandparentConclusions** | aggregato | `Count(Grandparenthoods via Reasoning)` |
| **Reasoning.CountOfPersonConclusions** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStudentConclusions** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfSchoolConclusions** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfAncestorsFromParenthoods** | aggregato | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfAncestorsThroughOthers** | aggregato | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfConclusions** | formula | `CountOfChildOfConclusions + CountOfParentOfConclusions + CountOfMirroredMarriages + CountOfMirroredFriendships + CountOfGrandparentConclusions + CountOfAncestorsFromParenthoods + CountOfAncestorsThroughOthers + CountOfPersonConclusions + CountOfStudentConclusions + CountOfSchoolConclusions + CountOfMirroredOtherFacts` |
| **Reasoning.CountOfContradictions** | aggregato | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfPersonSchools** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfAxiomViolations** | formula | `CountOfSelfParenthoods + CountOfReversedParenthoods + CountOfSelfMarriages + CountOfSelfFriendships + CountOfPersonSchools` |
| **Reasoning.CountOfSelfFriendships** | aggregato | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfSelfMarriages** | aggregato | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfReversedParenthoods** | aggregato | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfSelfParenthoods** | aggregato | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfBigSchools** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.IsConsistent** | formula | `And(CountOfContradictions = 0, CountOfAxiomViolations = 0)` |
| **Reasoning.CountOfPendingAncestries** | aggregato | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfDefinedGrandparent** | aggregato | `Sum(PropertyDefinitions.GrandparentDefinedUnit via Reasoning)` |
| **Reasoning.GrandparentIsDefined** | formula | `CountOfDefinedGrandparent > 0` |
| **Reasoning.CountOfDefinedAncestor** | aggregato | `Sum(PropertyDefinitions.AncestorDefinedUnit via Reasoning)` |
| **Reasoning.AncestorIsDefined** | formula | `CountOfDefinedAncestor > 0` |
| **Reasoning.IsComplete** | formula | `CountOfPendingAncestries = 0` |
| **Reasoning.Summary** | formula | `Concat(CountOfStatedFacts, " stated facts, ", CountOfConclusions, " conclusions, ", CountOfContradictions, " contradictions")` |
| **Portraits.Name** | formula | `DisplayName` |
| **Individuals.Name** | formula | `Label` |
| **Individuals.PortraitImage** | ricerca | `Lookup(Portraits.Image via Portrait)` |
| **Individuals.PortraitName** | ricerca | `Lookup(Portraits.DisplayName via Portrait)` |
| **Individuals.PortraitPage** | ricerca | `Lookup(Portraits.Page via Portrait)` |
| **Individuals.SymmetricIsOn** | ricerca | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Individuals.DomainRangeIsOn** | ricerca | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.SubclassIsOn** | ricerca | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.HasAge** | formula | `Age <> ""` |
| **Individuals.StatedFactCount** | formula | `If(IsAssertedPerson, 1, 0) + If(IsAssertedStudent, 1, 0) + If(IsAssertedSchool, 1, 0) + If(HasAge, 1, 0)` |
| **Individuals.CountOfGradeLevelRecords** | aggregato | `Count(GradeLevelRecords via Individual)` |
| **Individuals.LatestGradeLevelSeq** | aggregato | `Max(GradeLevelRecords.StatedSeq via Individual)` |
| **Individuals.LatestGradeLevelRecord** | formula | `If(CountOfGradeLevelRecords > 0, Concat(IndividualId, "\|hasGradeLevel\|", LatestGradeLevelSeq), "")` |
| **Individuals.HasGradeLevel** | ricerca | `Lookup(GradeLevelRecords.IsOn via LatestGradeLevelRecord)` |
| **Individuals.CurrentGradeLevelRecord** | formula | `If(HasGradeLevel, LatestGradeLevelRecord, "")` |
| **Individuals.GradeLevel** | ricerca | `Lookup(GradeLevelRecords.GradeLevel via CurrentGradeLevelRecord)` |
| **Individuals.CountOfRoleRecords** | aggregato | `Count(RoleRecords via Individual)` |
| **Individuals.LatestRoleSeq** | aggregato | `Max(RoleRecords.StatedSeq via Individual)` |
| **Individuals.LatestRoleRecord** | formula | `If(CountOfRoleRecords > 0, Concat(IndividualId, "\|hasRole\|", LatestRoleSeq), "")` |
| **Individuals.HasRole** | ricerca | `Lookup(RoleRecords.IsOn via LatestRoleRecord)` |
| **Individuals.CurrentRoleRecord** | formula | `If(HasRole, LatestRoleRecord, "")` |
| **Individuals.Role** | ricerca | `Lookup(RoleRecords.Role via CurrentRoleRecord)` |
| **Individuals.SchoolCount** | aggregato | `Count(Enrollments via Student)` |
| **Individuals.StudentCount** | aggregato | `Count(Enrollments via School)` |
| **Individuals.HasStudentEvidence** | formula | `Or(SchoolCount > 0, HasGradeLevel, HasRole)` |
| **Individuals.IsStudentByDomain** | formula | `And(DomainRangeIsOn, HasStudentEvidence)` |
| **Individuals.IsStudent** | formula | `If(Or(IsAssertedStudent, IsStudentByDomain), True())` |
| **Individuals.IsStudentConcluded** | formula | `If(And(IsStudentByDomain, Not(IsAssertedStudent)), True())` |
| **Individuals.IsPersonBySubclass** | formula | `And(SubclassIsOn, IsStudent)` |
| **Individuals.IsPerson** | formula | `If(Or(IsAssertedPerson, IsPersonBySubclass), True())` |
| **Individuals.IsPersonConcluded** | formula | `If(And(IsPersonBySubclass, Not(IsAssertedPerson)), True())` |
| **Individuals.IsSchoolByRange** | formula | `And(DomainRangeIsOn, StudentCount > 0)` |
| **Individuals.IsSchool** | formula | `If(Or(IsAssertedSchool, IsSchoolByRange), True())` |
| **Individuals.IsSchoolConcluded** | formula | `If(And(IsSchoolByRange, Not(IsAssertedSchool)), True())` |
| **Individuals.Classes** | formula | `If(IsPerson, If(IsStudent, If(IsSchool, "Person, Student, School", "Person, Student"), If(IsSchool, "Person, School", "Person")), If(IsStudent, If(IsSchool, "Student, School", "Student"), If(IsSchool, "School", "")))` |
| **Individuals.ChildCount** | aggregato | `Count(Parenthoods via Parent)` |
| **Individuals.ParentCount** | aggregato | `Count(Parenthoods via Child)` |
| **Individuals.GrandchildCount** | aggregato | `Count(Grandparenthoods via Grandparent)` |
| **Individuals.GrandparentCount** | aggregato | `Count(Grandparenthoods via Grandchild)` |
| **Individuals.DescendantCount** | aggregato | `Count(Ancestries via Ancestor)` |
| **Individuals.AncestorCount** | aggregato | `Count(Ancestries via Descendant)` |
| **Individuals.StatedSpouseCount** | aggregato | `Count(Marriages via PartnerA)` |
| **Individuals.MirroredSpouseCount** | aggregato | `Count(Marriages via PartnerB)` |
| **Individuals.SpouseCount** | formula | `StatedSpouseCount + MirroredSpouseCount` |
| **Individuals.StatedFriendCount** | aggregato | `Count(Friendships via FriendA)` |
| **Individuals.MirroredFriendCount** | aggregato | `Count(Friendships via FriendB)` |
| **Individuals.FriendCount** | formula | `StatedFriendCount + MirroredFriendCount` |
| **Individuals.BigSchoolMinSize** | ricerca | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.IsBigSchool** | formula | `If(And(IsSchool, StudentCount >= BigSchoolMinSize), True())` |
| **Individuals.IsEmptyBuilding** | formula | `If(And(IsSchool, StudentCount = 0), True())` |
| **Individuals.BigSchoolEnrollmentCount** | aggregato | `Count(Enrollments via Student)` |
| **Individuals.AttendsBigSchool** | formula | `If(BigSchoolEnrollmentCount > 0, True())` |
| **Individuals.IsPersonAndSchool** | formula | `If(And(Or(IsPerson, IsStudent), IsSchool), True())` |
| **Parenthoods.Name** | formula | `Concat(ParentLabel, " is parent of ", ChildLabel)` |
| **Parenthoods.ParentLabel** | ricerca | `Lookup(Individuals.Label via Parent)` |
| **Parenthoods.ChildLabel** | ricerca | `Lookup(Individuals.Label via Child)` |
| **Parenthoods.InverseIsOn** | ricerca | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **Parenthoods.SymmetricIsOn** | ricerca | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Parenthoods.DisjointIsOn** | ricerca | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **Parenthoods.ParentOfHolds** | formula | `If(Or(IsStatedAsParentOf, And(InverseIsOn, IsStatedAsChildOf)), True())` |
| **Parenthoods.ChildOfHolds** | formula | `If(Or(IsStatedAsChildOf, And(InverseIsOn, IsStatedAsParentOf)), True())` |
| **Parenthoods.ParentOfIsConcluded** | formula | `If(And(ParentOfHolds, Not(IsStatedAsParentOf)), True())` |
| **Parenthoods.ChildOfIsConcluded** | formula | `If(And(ChildOfHolds, Not(IsStatedAsChildOf)), True())` |
| **Parenthoods.ParentChildKey** | formula | `Concat(Parent, "\|", Child)` |
| **Parenthoods.ChildParentKey** | formula | `Concat(Child, "\|", Parent)` |
| **Parenthoods.SpouseAsStatedCount** | aggregato | `Count(Marriages via PairKey)` |
| **Parenthoods.SpouseAsMirroredCount** | aggregato | `Count(Marriages via PairKey)` |
| **Parenthoods.ParentIsSpouseOfChild** | formula | `Or(SpouseAsStatedCount > 0, And(SymmetricIsOn, SpouseAsMirroredCount > 0))` |
| **Parenthoods.IsContradiction** | formula | `If(And(DisjointIsOn, ParentOfHolds, ParentIsSpouseOfChild), True())` |
| **Parenthoods.IsSelfLink** | formula | `If(And(ParentOfHolds, Parent = Child), True())` |
| **Parenthoods.ReverseRowCount** | aggregato | `Count(Parenthoods via ParentChildKey)` |
| **Parenthoods.IsReversed** | formula | `If(And(ParentOfHolds, ReverseRowCount > 0, Parent <> Child), True())` |
| **Marriages.Name** | formula | `Concat(PartnerALabel, " is spouse of ", PartnerBLabel)` |
| **Marriages.PartnerALabel** | ricerca | `Lookup(Individuals.Label via PartnerA)` |
| **Marriages.PartnerBLabel** | ricerca | `Lookup(Individuals.Label via PartnerB)` |
| **Marriages.SymmetricIsOn** | ricerca | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Marriages.PairKey** | formula | `Concat(PartnerA, "\|", PartnerB)` |
| **Marriages.ReverseKey** | formula | `Concat(PartnerB, "\|", PartnerA)` |
| **Marriages.ReverseStatedCount** | aggregato | `Count(Marriages via PairKey)` |
| **Marriages.ReverseIsStated** | formula | `ReverseStatedCount > 0` |
| **Marriages.MirrorIsConcluded** | formula | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Marriages.IsSelfLink** | formula | `If(PartnerA = PartnerB, True())` |
| **Friendships.Name** | formula | `Concat(FriendALabel, " is friend of ", FriendBLabel)` |
| **Friendships.FriendALabel** | ricerca | `Lookup(Individuals.Label via FriendA)` |
| **Friendships.FriendBLabel** | ricerca | `Lookup(Individuals.Label via FriendB)` |
| **Friendships.SymmetricIsOn** | ricerca | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Friendships.PairKey** | formula | `Concat(FriendA, "\|", FriendB)` |
| **Friendships.ReverseKey** | formula | `Concat(FriendB, "\|", FriendA)` |
| **Friendships.ReverseStatedCount** | aggregato | `Count(Friendships via PairKey)` |
| **Friendships.ReverseIsStated** | formula | `ReverseStatedCount > 0` |
| **Friendships.MirrorIsConcluded** | formula | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Friendships.IsSelfLink** | formula | `If(FriendA = FriendB, True())` |
| **Enrollments.Name** | formula | `Concat(StudentLabel, " attends ", SchoolLabel)` |
| **Enrollments.StudentLabel** | ricerca | `Lookup(Individuals.Label via Student)` |
| **Enrollments.SchoolLabel** | ricerca | `Lookup(Individuals.Label via School)` |
| **Enrollments.SchoolIsBig** | ricerca | `Lookup(Individuals.IsBigSchool via School)` |
| **Grandparenthoods.Name** | formula | `If(Links, Concat(GrandparentLabel, " is grandparent of ", GrandchildLabel), Concat("(", UpperLink, " does not lead to ", LowerLink, ")"))` |
| **Grandparenthoods.Grandparent** | ricerca | `Lookup(Parenthoods.Parent via UpperLink)` |
| **Grandparenthoods.UpperChild** | ricerca | `Lookup(Parenthoods.Child via UpperLink)` |
| **Grandparenthoods.LowerParent** | ricerca | `Lookup(Parenthoods.Parent via LowerLink)` |
| **Grandparenthoods.Grandchild** | ricerca | `Lookup(Parenthoods.Child via LowerLink)` |
| **Grandparenthoods.GrandparentLabel** | ricerca | `Lookup(Parenthoods.ParentLabel via UpperLink)` |
| **Grandparenthoods.GrandchildLabel** | ricerca | `Lookup(Parenthoods.ChildLabel via LowerLink)` |
| **Grandparenthoods.UpperHolds** | ricerca | `Lookup(Parenthoods.ParentOfHolds via UpperLink)` |
| **Grandparenthoods.LowerHolds** | ricerca | `Lookup(Parenthoods.ParentOfHolds via LowerLink)` |
| **Grandparenthoods.Links** | formula | `And(UpperChild = LowerParent, Grandparent <> Grandchild)` |
| **Grandparenthoods.ChainIsOn** | ricerca | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **Grandparenthoods.GrandparentIsDefined** | ricerca | `Lookup(Reasoning.GrandparentIsDefined via Reasoning)` |
| **Grandparenthoods.Holds** | formula | `If(And(Links, ChainIsOn, GrandparentIsDefined, UpperHolds, LowerHolds), True())` |
| **Grandparenthoods.HoldsUnit** | formula | `If(Holds, 1, 0)` |
| **Grandparenthoods.PairKey** | formula | `If(Links, Concat(Grandparent, "\|isGrandparentOf\|", Grandchild), "")` |
| **Grandparenthoods.FirstHoldingPath** | aggregato | `Min(Grandparenthoods.PathNumber via PairKey)` |
| **Grandparenthoods.IsConcluded** | formula | `If(And(Holds, PathNumber = FirstHoldingPath), True())` |
| **Ancestries.Name** | formula | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel)` |
| **Ancestries.AncestorLabel** | ricerca | `Lookup(Individuals.Label via Ancestor)` |
| **Ancestries.DescendantLabel** | ricerca | `Lookup(Individuals.Label via Descendant)` |
| **Ancestries.SubpropertyIsOn** | ricerca | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **Ancestries.AncestorIsDefined** | ricerca | `Lookup(Reasoning.AncestorIsDefined via Reasoning)` |
| **Ancestries.PairKey** | formula | `Concat(Ancestor, "\|", Descendant)` |
| **Ancestries.HoldingParenthoodCount** | aggregato | `Count(Parenthoods via ParentChildKey)` |
| **Ancestries.FollowsFromParenthood** | formula | `And(SubpropertyIsOn, AncestorIsDefined, HoldingParenthoodCount > 0)` |
| **Ancestries.HoldsDirectly** | formula | `If(Or(IsStated, FollowsFromParenthood), True())` |
| **Ancestries.CountOfPathsInRound1** | aggregato | `Sum(AncestryPaths.FiresInRound1Unit via Whole)` |
| **Ancestries.HoldsAfterRound1** | formula | `If(Or(HoldsDirectly, CountOfPathsInRound1 > 0), True())` |
| **Ancestries.CountOfPathsInRound2** | aggregato | `Sum(AncestryPaths.FiresInRound2Unit via Whole)` |
| **Ancestries.HoldsAfterRound2** | formula | `If(Or(HoldsAfterRound1, CountOfPathsInRound2 > 0), True())` |
| **Ancestries.CountOfPathsInRound3** | aggregato | `Sum(AncestryPaths.FiresInRound3Unit via Whole)` |
| **Ancestries.HoldsAfterRound3** | formula | `If(Or(HoldsAfterRound2, CountOfPathsInRound3 > 0), True())` |
| **Ancestries.Holds** | formula | `If(HoldsAfterRound3, True())` |
| **Ancestries.IsConcluded** | formula | `If(And(Holds, Not(IsStated)), True())` |
| **Ancestries.IsConcludedFromParenthood** | formula | `If(And(IsConcluded, FollowsFromParenthood), True())` |
| **Ancestries.IsConcludedThroughOthers** | formula | `If(And(IsConcluded, Not(FollowsFromParenthood)), True())` |
| **Ancestries.CountOfPendingPaths** | aggregato | `Sum(AncestryPaths.PendingUnit via Whole)` |
| **Ancestries.IsPending** | formula | `CountOfPendingPaths > 0` |
| **AncestryPaths.Name** | formula | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel, " through ", MiddleLabel)` |
| **AncestryPaths.AncestorLabel** | ricerca | `Lookup(Ancestries.AncestorLabel via Upper)` |
| **AncestryPaths.MiddleLabel** | ricerca | `Lookup(Ancestries.DescendantLabel via Upper)` |
| **AncestryPaths.DescendantLabel** | ricerca | `Lookup(Ancestries.DescendantLabel via Lower)` |
| **AncestryPaths.TransitiveIsOn** | ricerca | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **AncestryPaths.UpperHoldsDirectly** | ricerca | `Lookup(Ancestries.HoldsDirectly via Upper)` |
| **AncestryPaths.LowerHoldsDirectly** | ricerca | `Lookup(Ancestries.HoldsDirectly via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound1** | ricerca | `Lookup(Ancestries.HoldsAfterRound1 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound1** | ricerca | `Lookup(Ancestries.HoldsAfterRound1 via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound2** | ricerca | `Lookup(Ancestries.HoldsAfterRound2 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound2** | ricerca | `Lookup(Ancestries.HoldsAfterRound2 via Lower)` |
| **AncestryPaths.UpperHolds** | ricerca | `Lookup(Ancestries.Holds via Upper)` |
| **AncestryPaths.LowerHolds** | ricerca | `Lookup(Ancestries.Holds via Lower)` |
| **AncestryPaths.WholeHolds** | ricerca | `Lookup(Ancestries.Holds via Whole)` |
| **AncestryPaths.FiresInRound1Unit** | formula | `If(And(TransitiveIsOn, UpperHoldsDirectly, LowerHoldsDirectly), 1, 0)` |
| **AncestryPaths.FiresInRound2Unit** | formula | `If(And(TransitiveIsOn, UpperHoldsAfterRound1, LowerHoldsAfterRound1), 1, 0)` |
| **AncestryPaths.FiresInRound3Unit** | formula | `If(And(TransitiveIsOn, UpperHoldsAfterRound2, LowerHoldsAfterRound2), 1, 0)` |
| **AncestryPaths.PendingUnit** | formula | `If(And(TransitiveIsOn, UpperHolds, LowerHolds, Not(WholeHolds)), 1, 0)` |
| **GradeLevelRecords.Name** | formula | `Concat(IndividualLabel, " has grade level ", GradeLevel)` |
| **GradeLevelRecords.IndividualLabel** | ricerca | `Lookup(Individuals.Label via Individual)` |
| **GradeLevelRecords.IndividualLatestSeq** | ricerca | `Lookup(Individuals.LatestGradeLevelSeq via Individual)` |
| **GradeLevelRecords.IsCurrent** | formula | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **RoleRecords.Name** | formula | `Concat(IndividualLabel, " has role ", Role)` |
| **RoleRecords.IndividualLabel** | ricerca | `Lookup(Individuals.Label via Individual)` |
| **RoleRecords.IndividualLatestSeq** | ricerca | `Lookup(Individuals.LatestRoleSeq via Individual)` |
| **RoleRecords.IsCurrent** | formula | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **OtherFacts.Name** | formula | `Concat(Subject, " ", Property, " ", ObjectText)` |
| **OtherFacts.SymmetricIsOn** | ricerca | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **OtherFacts.PropertyIsSymmetric** | ricerca | `Lookup(OtherProperties.IsSymmetric via Property)` |
| **OtherFacts.PropertyIsIndividual** | ricerca | `Lookup(OtherProperties.ValueIsIndividual via Property)` |
| **OtherFacts.PairKey** | formula | `Concat(Property, "\|", Subject, "\|", ObjectText)` |
| **OtherFacts.ReverseKey** | formula | `Concat(Property, "\|", ObjectText, "\|", Subject)` |
| **OtherFacts.ReverseStatedCount** | aggregato | `Count(OtherFacts via PairKey)` |
| **OtherFacts.ReverseIsStated** | formula | `ReverseStatedCount > 0` |
| **OtherFacts.MirrorIsConcluded** | formula | `If(And(SymmetricIsOn, PropertyIsSymmetric, PropertyIsIndividual, Not(ReverseIsStated)), True())` |
| **OtherProperties.Name** | formula | `Label` |
| **OtherProperties.ValueIsIndividual** | formula | `If(PropertyKind = "object", True())` |
| **OtherProperties.CountOfStatedFacts** | aggregato | `Count(OtherFacts via Property)` |
| **PropertyDefinitions.Name** | formula | `Label` |
| **PropertyDefinitions.GrandparentDefinedUnit** | formula | `If(And(IsDefined, PropertyDefinitionId = "isGrandparentOf"), 1, 0)` |
| **PropertyDefinitions.AncestorDefinedUnit** | formula | `If(And(IsDefined, PropertyDefinitionId = "isAncestorOf"), 1, 0)` |
| **PickGroups.Name** | formula | `Label` |
| **PickLinks.Name** | formula | `PickLinkId` |
| **StreetFeatures.Name** | formula | `Label` |
| **StreetFeatureGroups.Name** | formula | `Label` |
| **FactPatterns.Name** | formula | `FactPatternId` |
| **PageTexts.Name** | formula | `PageTextId` |

---

> **RuleSpeak®** — la notazione dichiarativa delle regole di business creata da **Ronald G. Ross**, secondo le convenzioni di **SBVR** — arriverà presto. Fino ad allora questa pagina mostra la documentazione normale. [www.RonRoss.info](https://www.RonRoss.info)
