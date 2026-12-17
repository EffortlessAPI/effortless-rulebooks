# 📘 South Park ontology, in SDLAF — Documentation

_Jessica Talisman's South Park ontology as an ordinary rulebook: Schema, Data, Lookups, Aggregations and side-effect-free Functions. Every fact her page can state is a row or a column of the table it is about (a person, a parenthood, a marriage, a friendship, an enrollment, a grade level), every one of her five rules is a field, and FactPatterns says where each kind of fact lives, so the same facts go to her ontology and come back. This rebuild added two rules to her five, here as in the ontology: Subproperty (a parent is an ancestor) and Transitive (an ancestor of an ancestor is an ancestor), in Ancestries and AncestryPaths._

> Règles métier déclaratives générées à partir du livre de règles. Chaque énoncé
> exprime une vérité du domaine métier — ce n'est ni une procédure ni un impératif.
> Les formules du livre de règles sont l'unique source de vérité ; ce document en
> est la lecture en langage clair.

## 1 Vocabulaire métier

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Reasoning** | The one world the rules reason over, and the switch of each rule: her five, and the two this rebuild added (Subproperty and Transitive). Every table links here, so each rule's switch is one lookup away from the field it gates, and every count of the world rolls up to this row. | — |
| Name | Identique à label. | _The world's name._ |
| Label | Un attribut défini. | _The name the page shows._ |
| Big School Min Size | Un attribut défini. | _A setting of the town: a school with at least this many students is a big school._ |
| Big School is on | Vrai lorsque une chaîne vide. | _A switch of the pages, never of the town: whether the pages show the class Big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Big School Student is on | Vrai lorsque une chaîne vide. | _A switch of the pages, never of the town: whether the pages show the class At a big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Empty Building is on | Vrai lorsque une chaîne vide. | _A switch of the pages, never of the town: whether the pages show the class Empty building (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Street Friends Play is on | Vrai lorsque une chaîne vide. | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Juggler is on | Vrai lorsque une chaîne vide. | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Sibling Fights is on | Vrai lorsque une chaîne vide. | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Favorite Color is on | Vrai lorsque une chaîne vide. | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Address is on | Vrai lorsque une chaîne vide. | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Student Cap is on | Vrai lorsque une chaîne vide. | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Go to School is on | Vrai lorsque une chaîne vide. | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Big School is on | Vrai lorsque une chaîne vide. | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street School Bus is on | Vrai lorsque une chaîne vide. | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Empty School is on | Vrai lorsque une chaîne vide. | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Speed | Un attribut défini. | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Street Note is Closed | Vrai lorsque une chaîne vide. | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Inverse is on | Vrai lorsque une chaîne vide. | _Her Inverse rule: a parenthood stated from one end is also true from the other._ |
| Symmetric is on | Vrai lorsque une chaîne vide. | _Her Symmetric rule: a marriage or a friendship is true for both people._ |
| Chain is on | Vrai lorsque une chaîne vide. | _Her Property chain rule: a parent of a parent is a grandparent._ |
| Domain Range is on | Vrai lorsque une chaîne vide. | _Her Domain and range rule, as this rebuild tells it: who attends, or has a grade level or a role, is a Student (her explainer concludes Person there); the place attended is a School._ |
| Disjoint is on | Vrai lorsque une chaîne vide. | _Her Disjoint rule: nobody is both the parent and the spouse of the same person._ |
| Subproperty is on | Vrai lorsque une chaîne vide. | _The Subproperty rule, which this rebuild added: a parent is also an ancestor (isParentOf is a subproperty of isAncestorOf)._ |
| Transitive is on | Vrai lorsque une chaîne vide. | _The Transitive rule, which this rebuild added: an ancestor of an ancestor is an ancestor (isAncestorOf is transitive)._ |
| Subclass is on | Vrai lorsque une chaîne vide. | _The Subclass rule, which this rebuild added: a member of a class is a member of the class it is a kind of (a Student is a Person)._ |
| Count of People | Le nombre de individuals du reasoning qui sont person. | _Individuals known to be a Person, asserted or concluded._ |
| Count of Schools | Le nombre de individuals du reasoning qui sont school. | _Individuals known to be a School, asserted or concluded._ |
| Count of Stated Parent of | Le nombre de parenthoods du reasoning qui sont stated as parent of. | _Stated isParentOf facts._ |
| Count of Stated Child of | Le nombre de parenthoods du reasoning qui sont stated as child of. | _Stated isChildOf facts._ |
| Count of Stated Marriages | Le nombre de marriages liés à le reasoning. | _Stated isSpouseOf facts._ |
| Count of Stated Friendships | Le nombre de friendships liés à le reasoning. | _Stated isFriendOf facts._ |
| Count of Stated Enrollments | Le nombre de enrollments liés à le reasoning. | _Stated attends facts._ |
| Count of Stated Individual Facts | Le total de stated fact count sur les individuals liés à le reasoning. | _Facts stated on an individual's own row: its asserted classes and its age._ |
| Count of Current Grade Levels | Le nombre de grade level records du reasoning qui sont current. | _Grade levels in effect (one per individual)._ |
| Count of Current Roles | Le nombre de role records du reasoning qui sont current. | _Roles in effect (one per individual)._ |
| Count of Other Facts | Le nombre de other facts liés à le reasoning. | _Stated facts this model has no table or column for._ |
| Count of Stated Ancestries | Le nombre de ancestries du reasoning qui sont stated. | _Ancestor facts somebody stated outright._ |
| Count of Stated Facts | Calculé comme le count of stated parent of plus le count of stated child of plus le count of stated marriages plus le count of stated friendships plus le count of stated enrollments plus le count of stated ancestries plus le count of stated individual facts plus le count of current grade levels plus le count of current roles plus le count of other facts. | _Every stated fact in effect: what her page counts as stated._ |
| Count of Child of Conclusions | Le nombre de parenthoods du reasoning qui sont child of is concluded. | _isChildOf facts the Inverse rule concludes._ |
| Count of Parent of Conclusions | Le nombre de parenthoods du reasoning qui sont parent of is concluded. | _isParentOf facts the Inverse rule concludes._ |
| Count of Mirrored Marriages | Le nombre de marriages du reasoning qui sont mirror is concluded. | _isSpouseOf facts the Symmetric rule concludes._ |
| Count of Mirrored Friendships | Le nombre de friendships du reasoning qui sont mirror is concluded. | _isFriendOf facts the Symmetric rule concludes._ |
| Count of Mirrored Other Facts | Le nombre de other facts du reasoning qui sont mirror is concluded. | _Facts about her other properties that the Symmetric rule concludes._ |
| Count of Grandparent Conclusions | Le nombre de grandparenthoods du reasoning qui sont concluded. | _isGrandparentOf facts the Property chain rule concludes, each pair once._ |
| Count of Person Conclusions | Le nombre de individuals du reasoning qui sont person concluded. | _Individuals concluded (not asserted) to be a Person: by the Subclass rule, from being a Student._ |
| Count of Student Conclusions | Le nombre de individuals du reasoning qui sont student concluded. | _Individuals concluded (not asserted) to be a Student: by the Domain and range rule._ |
| Count of School Conclusions | Le nombre de individuals du reasoning qui sont school concluded. | _Individuals concluded (not asserted) to be a School._ |
| Count of Ancestors From Parenthoods | Le nombre de ancestries du reasoning qui sont concluded from parenthood. | _Ancestors the Subproperty rule concludes: a parent, whom nobody stated to be an ancestor._ |
| Count of Ancestors Through Others | Le nombre de ancestries du reasoning qui sont concluded through others. | _Ancestors the Transitive rule concludes: an ancestor of an ancestor._ |
| Count of Conclusions | Calculé comme le count of child of conclusions plus le count of parent of conclusions plus le count of mirrored marriages plus le count of mirrored friendships plus le count of grandparent conclusions plus le count of ancestors from parenthoods plus le count of ancestors through others plus le count of person conclusions plus le count of student conclusions plus le count of school conclusions plus le count of mirrored other facts. | _Every fact the rules conclude that nobody stated._ |
| Count of Contradictions | Le nombre de parenthoods du reasoning qui sont contradiction. | _Parenthoods the Disjoint rule objects to._ |
| Count of Person Schools | Le nombre de individuals du reasoning qui sont person and school. | _Individuals that are both a person and a school._ |
| Count of Axiom Violations | Calculé comme le count of self parenthoods plus le count of reversed parenthoods plus le count of self marriages plus le count of self friendships plus le count of person schools. | _What the ontology's own axioms forbid and the rows state anyway: self links, parenthoods both ways, a person that is a school. Her explainer refuses a self link without a word; here it is counted._ |
| Count of Self Friendships | Le nombre de friendships du reasoning qui sont self link. | _Friendships of someone with themselves._ |
| Count of Self Marriages | Le nombre de marriages du reasoning qui sont self link. | _Marriages of someone with themselves._ |
| Count of Reversed Parenthoods | Le nombre de parenthoods du reasoning qui sont reversed. | _Parenthoods that run both ways between two people._ |
| Count of Self Parenthoods | Le nombre de parenthoods du reasoning qui sont self link. | _Parenthoods of someone with themselves._ |
| Count of Big Schools | Le nombre de individuals du reasoning qui sont big school. | _How many big schools the town has._ |
| Is Consistent | Vrai lorsque tout ce qui suit est vrai : le count of contradictions est 0 et le count of axiom violations est 0. | _No contradiction of her disjoint rule, and nothing the ontology's axioms forbid._ |
| Count of Pending Ancestries | Le nombre de ancestries du reasoning qui sont pending. | _Ancestors the Transitive rule concludes and three rounds did not reach (a line of more than 8 links)._ |
| Count of Defined Grandparent | Le total de grandparent defined unit sur les property definitions liés à le reasoning. | _1 when isGrandparentOf is in the town's ontology._ |
| Grandparent is Defined | Vrai lorsque le count of defined grandparent est supérieur à 0. | _isGrandparentOf is in the town's ontology: switched off, the Property chain concludes no grandparent._ |
| Count of Defined Ancestor | Le total de ancestor defined unit sur les property definitions liés à le reasoning. | _1 when isAncestorOf is in the town's ontology._ |
| Ancestor is Defined | Vrai lorsque le count of defined ancestor est supérieur à 0. | _isAncestorOf is in the town's ontology: switched off, the Subproperty rule concludes no ancestor (and so Transitive none either)._ |
| Is Complete | Vrai lorsque le count of pending ancestries est 0. | _True when nothing is left to conclude: no two ancestries that hold meet without the ancestry they make up holding too._ |
| Summary | Calculé comme le count of stated facts, suivi de « stated facts, », suivi de le count of conclusions, suivi de « conclusions, », suivi de le count of contradictions, suivi de « contradictions ». | _The whole world in one line._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Label | Big School Min Size | Big School is on | Big School Student is on | Empty Building is on | Street Friends Play is on | Street Juggler is on | Street Sibling Fights is on | Street Favorite Color is on | Street Address is on | Street Student Cap is on | Street Go to School is on | Street Big School is on | Street School Bus is on | Street Empty School is on | Street Speed | Street Note is Closed | Inverse is on | Symmetric is on | Chain is on | Domain Range is on | Disjoint is on | Subproperty is on | Transitive is on | Subclass is on | Count of People ƒ | Count of Schools ƒ | Count of Stated Parent of ƒ | Count of Stated Child of ƒ | Count of Stated Marriages ƒ | Count of Stated Friendships ƒ | Count of Stated Enrollments ƒ | Count of Stated Individual Facts ƒ | Count of Current Grade Levels ƒ | Count of Current Roles ƒ | Count of Other Facts ƒ | Count of Stated Ancestries ƒ | Count of Stated Facts ƒ | Count of Child of Conclusions ƒ | Count of Parent of Conclusions ƒ | Count of Mirrored Marriages ƒ | Count of Mirrored Friendships ƒ | Count of Mirrored Other Facts ƒ | Count of Grandparent Conclusions ƒ | Count of Person Conclusions ƒ | Count of Student Conclusions ƒ | Count of School Conclusions ƒ | Count of Ancestors From Parenthoods ƒ | Count of Ancestors Through Others ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Person Schools ƒ | Count of Axiom Violations ƒ | Count of Self Friendships ƒ | Count of Self Marriages ƒ | Count of Reversed Parenthoods ƒ | Count of Self Parenthoods ƒ | Count of Big Schools ƒ | Is Consistent ƒ | Count of Pending Ancestries ƒ | Count of Defined Grandparent ƒ | Grandparent is Defined ƒ | Count of Defined Ancestor ƒ | Ancestor is Defined ƒ | Is Complete ƒ | Summary ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| South Park | South Park | 2 | true | true | true | true | true | true | true | true | true | true | true | true | true | 2 | true | true | true | false | true | false | false | false | false | 1 | 1 | 2 | 0 | 1 | 1 | 2 | 1 | 1 | 1 | 1 | 0 | 10 | 2 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | 1 | 0 | 0 | 7 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | true | 0 | 0 | false | 0 | false | true | 10 stated facts, 7 conclusions, 0 contradictions |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Portrait** | The picture of each individual, linked from its Fandom page (never downloaded). | — |
| Name | Identique à display name. | _Order 1. The portrait's name._ |
| Display Name | Un attribut défini. | _The name on the portrait's Fandom page._ |
| Page | Un attribut défini. | _The Fandom page credited for the portrait._ |
| Image | Un attribut défini. | _The original Fandom image._ |
| Sort Order | Un attribut défini. | _Position in the credits._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Display Name | Page | Image | Sort Order |
|---|---|---|---|---|
| Marvin Marsh | Marvin Marsh | https://southpark.fandom.com/wiki/Marvin_Marsh | https://static.wikia.nocookie.net/southpark/images/d/db/Marsh-family-grandpa-marsh-w-purple-blanket.png/revision/latest | 1 |
| Randy Marsh | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | 2 |
| Sharon Marsh | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | 3 |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Individual** | Every individual of the world (owl:Thing). What is said about one individual alone is a column of its row: its age, and whether it is asserted to be a Person or a School. Whether it IS a Person or a School is a formula, because the Domain and range rule can conclude it. Everything it is linked to (parents, children, grandchildren, descendants, spouses, friends, schools, students) rolls up here. | — |
| Name | Identique à label. | _The individual's name._ |
| Label | Un attribut défini. | _The name the page shows._ |
| Sort Order | Un attribut défini. | _Position in the cast._ |
| Reasoning | Un attribut défini. | _The world this row belongs to._ |
| Portrait | Un attribut défini. | _The individual's picture._ |
| Portrait Image | Repris du portrait lié. | _The picture's address._ |
| Portrait Name | Le display name du portrait lié de l'individual. | _Whose picture it is._ |
| Portrait Page | Repris du portrait lié. | _The page the picture is linked from._ |
| Symmetric is on | Vrai lorsque le reasoning lié est on. | _The Symmetric rule's switch._ |
| Domain Range is on | Vrai lorsque le reasoning lié est on. | _The Domain and range rule's switch._ |
| Subclass is on | Vrai lorsque le reasoning lié est on. | _The Subclass rule's switch._ |
| Is Asserted Person | Vrai lorsque une chaîne vide. | _Stated: this individual is a Person (her isA Person)._ |
| Is Asserted School | Vrai lorsque une chaîne vide. | _Stated: this individual is a School (her isA School)._ |
| Is Asserted Student | Vrai lorsque une chaîne vide. | _Stated: this individual is a Student (her isA Student, a class this rebuild added: a kind of Person)._ |
| Age | Un attribut défini. | _Stated age (her hasAge)._ |
| Has Age | Vrai lorsque l'age a une valeur. | _An age is stated._ |
| Stated Fact Count | Calculé comme le nombre des conditions suivantes qui sont remplies : l'indicateur « asserted person » est activé; l'indicateur « asserted student » est activé; l'indicateur « asserted school » est activé; et l'indicateur « age » est activé. | _Facts stated on this row itself._ |
| Count of Grade Level Records | Le nombre de grade level records liés à l'individual. | _How many hasGradeLevel records this individual has, switched on or off._ |
| Latest Grade Level Seq | La plus grande valeur de stated seq sur les grade level records liés à l'individual. | _When the latest hasGradeLevel record was stated._ |
| Latest Grade Level Record | Déterminé par priorité : l'individual ID, suivi de « |hasGradeLevel| », suivi de le latest grade level seq si le count of grade level records est supérieur à 0 ; dans tous les autres cas, une chaîne vide. | _Key of the latest hasGradeLevel record._ |
| Has Grade Level | Vrai lorsque le latest grade level record lié est on. | _A hasGradeLevel value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Grade Level Record | Déterminé par priorité : le latest grade level record si l'indicateur « grade level » est activé ; dans tous les autres cas, une chaîne vide. | _Key of the hasGradeLevel record in effect, when there is one._ |
| Grade Level | Repris du current grade level record lié. | _The hasGradeLevel value in effect._ |
| Count of Role Records | Le nombre de role records liés à l'individual. | _How many hasRole records this individual has, switched on or off._ |
| Latest Role Seq | La plus grande valeur de stated seq sur les role records liés à l'individual. | _When the latest hasRole record was stated._ |
| Latest Role Record | Déterminé par priorité : l'individual ID, suivi de « |hasRole| », suivi de le latest role seq si le count of role records est supérieur à 0 ; dans tous les autres cas, une chaîne vide. | _Key of the latest hasRole record._ |
| Has Role | Vrai lorsque le latest role record lié est on. | _A hasRole value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Role Record | Déterminé par priorité : le latest role record si l'indicateur « role » est activé ; dans tous les autres cas, une chaîne vide. | _Key of the hasRole record in effect, when there is one._ |
| Role | Repris du current role record lié. | _The hasRole value in effect._ |
| School Count | Le nombre de enrollments liés à l'individual. | _Places this individual attends._ |
| Student Count | Le nombre de enrollments liés à l'individual. | _Individuals who attend this one._ |
| Has Student Evidence | Vrai lorsque au moins une des conditions suivantes est vraie : le school count est supérieur à 0; l'indicateur « grade level » est activé; ou l'indicateur « role » est activé. | _Something is stated that only a Student has: it attends a place, or has a grade level or a role (the domain of attends, hasGradeLevel and hasRole)._ |
| Is Student by Domain | Vrai lorsque tout ce qui suit est vrai : l'indicateur « domain range is on » est activé et l'indicateur « student evidence » est activé. | _The Domain and range rule makes this individual a Student._ |
| Is Student | Vrai lorsque au moins une des conditions suivantes est vraie : l'indicateur « asserted student » est activé ou l'indicateur « student by domain » est activé. | _Known to be a Student: asserted, or concluded by the Domain and range rule. Not known otherwise (never false)._ |
| Is Student Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « student by domain » est activé et l'indicateur « asserted student » n'est pas activé. | _Concluded to be a Student, with nobody having stated it._ |
| Is Person by Subclass | Vrai lorsque tout ce qui suit est vrai : l'indicateur « subclass is on » est activé et l'indicateur « student » est activé. | _The Subclass rule makes this individual a Person: it is a Student, and a Student is a kind of Person._ |
| Is Person | Vrai lorsque au moins une des conditions suivantes est vraie : l'indicateur « asserted person » est activé ou l'indicateur « person by subclass » est activé. | _Known to be a Person: asserted, or concluded from being a Student by the Subclass rule. Not known otherwise (never false)._ |
| Is Person Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « person by subclass » est activé et l'indicateur « asserted person » n'est pas activé. | _Concluded to be a Person (by the Subclass rule, from being a Student), with nobody having stated it._ |
| Is School by Range | Vrai lorsque tout ce qui suit est vrai : l'indicateur « domain range is on » est activé et le student count est supérieur à 0. | _The Domain and range rule makes this individual a School: somebody attends it._ |
| Is School | Vrai lorsque au moins une des conditions suivantes est vraie : l'indicateur « asserted school » est activé ou l'indicateur « school by range » est activé. | _Known to be a School: asserted or concluded. Not known otherwise._ |
| Is School Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « school by range » est activé et l'indicateur « asserted school » n'est pas activé. | _Concluded to be a School, with nobody having stated it._ |
| Classes | Déterminé par priorité : « Person, Student, School » si l'indicateur « school » est activé, dans tous les autres cas « Person, Student » si l'indicateur « student » est activé, dans tous les autres cas « Person, School » si l'indicateur « school » est activé, dans tous les autres cas « Person » si l'indicateur « person » est activé; « Student, School » si l'indicateur « school » est activé, dans tous les autres cas « Student » si l'indicateur « student » est activé; « School » si l'indicateur « school » est activé ; dans tous les autres cas, une chaîne vide. | _What this individual is known to be._ |
| Child Count | Le nombre de parenthoods de l'individual qui sont parent of holds. | _The is parent of links this individual's card lists: parenthoods in which it is the parent, stated that way, or concluded by the Inverse rule from an is child of._ |
| Parent Count | Le nombre de parenthoods de l'individual qui sont child of holds. | _The is child of links this individual's card lists: parenthoods in which it is the child, stated that way, or concluded by the Inverse rule from an is parent of. A parenthood stated only as is parent of is not counted here until the Inverse rule is on._ |
| Grandchild Count | Le nombre de grandparenthoods de l'individual qui sont concluded. | _Grandchildren the Property chain rule concludes._ |
| Grandparent Count | Le nombre de grandparenthoods de l'individual qui sont concluded. | _Grandparents the Property chain rule concludes._ |
| Descendant Count | Le nombre de ancestries de l'individual qui satisfont : . | _Everybody this individual is an ancestor of, stated or concluded by the Subproperty and Transitive rules: with both off and nothing stated, nobody._ |
| Ancestor Count | Le nombre de ancestries de l'individual qui satisfont : . | _Everybody who is an ancestor of this individual, stated or concluded by the Subproperty and Transitive rules._ |
| Stated Spouse Count | Le nombre de marriages liés à l'individual. | _Marriages this individual stated._ |
| Mirrored Spouse Count | Le nombre de marriages de l'individual qui sont mirror is concluded. | _Marriages stated by the other partner that the Symmetric rule mirrors to this one._ |
| Spouse Count | Calculé comme le stated spouse count plus le mirrored spouse count. | _The is spouse of links this individual's card lists: the marriages it stated, and those stated by the other partner that the Symmetric rule concludes for it._ |
| Stated Friend Count | Le nombre de friendships liés à l'individual. | _Friendships this individual stated._ |
| Mirrored Friend Count | Le nombre de friendships de l'individual qui sont mirror is concluded. | _Friendships stated by the other friend that the Symmetric rule mirrors to this one._ |
| Friend Count | Calculé comme le stated friend count plus le mirrored friend count. | _The is friend of links this individual's card lists: the friendships it stated, and those stated by the other friend that the Symmetric rule concludes for it._ |
| Big School Min Size | Repris du reasoning lié. | _The town's setting BigSchoolMinSize, from the one Reasoning row._ |
| Is Big School | Vrai lorsque tout ce qui suit est vrai : l'indicateur « school » est activé et le student count est au moins le big school min size. | _A big school: a school with at least as many students as the town's setting (each who attends it is a Student, by the domain of attends). Open world: TRUE, or not known._ |
| Is Empty Building | Vrai lorsque tout ce qui suit est vrai : l'indicateur « school » est activé et le student count est 0. | _An empty building: a school nobody attends. Defined by the town from what is stated, so it follows the students, and never stated._ |
| Big School Enrollment Count | Le nombre de enrollments de l'individual qui sont school is big. | _How many big schools this individual attends._ |
| Attends Big School | Vrai lorsque le big school enrollment count est supérieur à 0. | _Attends at least one big school._ |
| Is Person and School | Vrai lorsque tout ce qui suit est vrai : au moins une des conditions suivantes est vraie : l'indicateur « person » est activé ou l'indicateur « student » est activé et l'indicateur « school » est activé. | _A contradiction: nothing is both a person and a school (the classes are disjoint, and a Student is a kind of Person, so a student that is a school counts too)._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Label | Sort Order | Portrait Image ƒ | Portrait Name ƒ | Portrait Page ƒ | Symmetric is on ƒ | Domain Range is on ƒ | Subclass is on ƒ | Is Asserted Person | Is Asserted School | Is Asserted Student | Age | Has Age ƒ | Stated Fact Count ƒ | Count of Grade Level Records ƒ | Latest Grade Level Seq ƒ | Latest Grade Level Record ƒ | Has Grade Level ƒ | Current Grade Level Record ƒ | Grade Level ƒ | Count of Role Records ƒ | Latest Role Seq ƒ | Latest Role Record ƒ | Has Role ƒ | Current Role Record ƒ | Role ƒ | School Count ƒ | Student Count ƒ | Has Student Evidence ƒ | Is Student by Domain ƒ | Is Student ƒ | Is Student Concluded ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Person Concluded ƒ | Is School by Range ƒ | Is School ƒ | Is School Concluded ƒ | Classes ƒ | Child Count ƒ | Parent Count ƒ | Grandchild Count ƒ | Grandparent Count ƒ | Descendant Count ƒ | Ancestor Count ƒ | Stated Spouse Count ƒ | Mirrored Spouse Count ƒ | Spouse Count ƒ | Stated Friend Count ƒ | Mirrored Friend Count ƒ | Friend Count ƒ | Big School Min Size ƒ | Is Big School ƒ | Is Empty Building ƒ | Big School Enrollment Count ƒ | Attends Big School ƒ | Is Person and School ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy | Randy | 2 | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 2 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |
| Stan | Stan | 3 | https://static.wikia.nocookie.net/southpark/images/c/c6/Stan-marsh-0.png/revision/latest | Stan Marsh | https://southpark.fandom.com/wiki/Stan_Marsh | true | true | false | true | false | false | — | false | 1 | 1 | 8 | Stan\|hasGradeLevel\|8 | true | Stan\|hasGradeLevel\|8 | 4 | 1 | 9 | Stan\|hasRole\|9 | true | Stan\|hasRole\|9 | Student | 1 | 0 | true | true | true | true | false | true | — | false | — | — | Person, Student | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 2 | — | — | 1 | true | — |
| Sharon | Sharon | 4 | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Parenthood** | One row per parenthood: a parent and a child. Her ontology states it from either end (isParentOf, isChildOf), so the row says which end stated it, and her Inverse rule is the row read from the other end: nothing more is stored. A person has many children and a child more than one parent, so the link is an entity of its own. | — |
| Name | Calculé comme le parent label, suivi de « is parent of », suivi de le child label. | _The parenthood in words, from the parent's end._ |
| Reasoning | Un attribut défini. | _The world this row belongs to._ |
| Parent | Un attribut défini. | _The parent._ |
| Child | Un attribut défini. | _The child._ |
| Is Stated As Parent of | Vrai lorsque une chaîne vide. | _Stated from the parent's end (her isParentOf)._ |
| Is Stated As Child of | Vrai lorsque une chaîne vide. | _Stated from the child's end (her isChildOf)._ |
| Parent Label | Repris du parent lié. | _The parent's name._ |
| Child Label | Repris du child lié. | _The child's name._ |
| Inverse is on | Vrai lorsque le reasoning lié est on. | _The Inverse rule's switch._ |
| Symmetric is on | Vrai lorsque le reasoning lié est on. | _The Symmetric rule's switch._ |
| Disjoint is on | Vrai lorsque le reasoning lié est on. | _The Disjoint rule's switch._ |
| Parent of Holds | Vrai lorsque au moins une des conditions suivantes est vraie : l'indicateur « stated as parent of » est activé ou tout ce qui suit est vrai : l'indicateur « inverse is on » est activé et l'indicateur « stated as child of » est activé. | _Her isParentOf fact holds: stated, or the Inverse rule reads it from the child's statement._ |
| Child of Holds | Vrai lorsque au moins une des conditions suivantes est vraie : l'indicateur « stated as child of » est activé ou tout ce qui suit est vrai : l'indicateur « inverse is on » est activé et l'indicateur « stated as parent of » est activé. | _Her isChildOf fact holds: stated, or the Inverse rule reads it from the parent's statement._ |
| Parent of is Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « parent of holds » est activé et l'indicateur « stated as parent of » n'est pas activé. | _isParentOf is a conclusion here: it holds and nobody stated it._ |
| Child of is Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « child of holds » est activé et l'indicateur « stated as child of » n'est pas activé. | _isChildOf is a conclusion here: it holds and nobody stated it._ |
| Parent Child Key | Calculé comme le parent, suivi de « | », suivi de le child. | _The pair, parent first._ |
| Child Parent Key | Calculé comme le child, suivi de « | », suivi de le parent. | _The pair, child first._ |
| Spouse As Stated Count | Le nombre de marriages liés à le parenthood. | _Marriages stated from this parent to this child._ |
| Spouse As Mirrored Count | Le nombre de marriages liés à le parenthood. | _Marriages stated from this child to this parent, which the Symmetric rule mirrors._ |
| Parent is Spouse of Child | Vrai lorsque au moins une des conditions suivantes est vraie : le spouse as stated count est supérieur à 0 ou tout ce qui suit est vrai : l'indicateur « symmetric is on » est activé et le spouse as mirrored count est supérieur à 0. | _The parent is also the child's spouse: stated, or mirrored by the Symmetric rule._ |
| Is Contradiction | Vrai lorsque tout ce qui suit est vrai : l'indicateur « disjoint is on » est activé; l'indicateur « parent of holds » est activé; et l'indicateur « parent is spouse of child » est activé. | _The Disjoint rule objects: the parent is also the spouse of the same person._ |
| Is Self Link | Vrai lorsque tout ce qui suit est vrai : l'indicateur « parent of holds » est activé et le parent est le child. | _A contradiction: nobody is their own parent (isParentOf is irreflexive)._ |
| Reverse Row Count | Le nombre de parenthoods du parenthood qui sont parent of holds. | _How many parenthoods run the other way between the same two people and hold as parent of._ |
| Is Reversed | Vrai lorsque tout ce qui suit est vrai : l'indicateur « parent of holds » est activé; le reverse row count est supérieur à 0; et le parent n'est pas le child. | _A contradiction: two people cannot each be the other's parent (isParentOf is asymmetric)._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Is Stated As Parent of | Is Stated As Child of | Parent Label ƒ | Child Label ƒ | Inverse is on ƒ | Symmetric is on ƒ | Disjoint is on ƒ | Parent of Holds ƒ | Child of Holds ƒ | Parent of is Concluded ƒ | Child of is Concluded ƒ | Parent Child Key ƒ | Child Parent Key ƒ | Spouse As Stated Count ƒ | Spouse As Mirrored Count ƒ | Parent is Spouse of Child ƒ | Is Contradiction ƒ | Is Self Link ƒ | Reverse Row Count ƒ | Is Reversed ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is parent of Stan | true | false | Randy | Stan | true | true | false | true | true | — | true | Randy\|Stan | Stan\|Randy | 0 | 0 | false | — | — | 0 | — |
| Randy is parent of Shelly | true | false | Randy | Shelly | true | true | false | true | true | — | true | Randy\|Shelly | Shelly\|Randy | 0 | 0 | false | — | — | 0 | — |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Marriage** | One row per stated isSpouseOf fact. A marriage has no direction: her Symmetric rule is the same row read from its second partner's end, a conclusion unless that partner stated it too. | — |
| Name | Calculé comme le partner a label, suivi de « is spouse of », suivi de le partner b label. | _The stated fact in words._ |
| Reasoning | Un attribut défini. | _The world this row belongs to._ |
| Partner a | Un attribut défini. | _Who stated it (the subject of isSpouseOf)._ |
| Partner B | Un attribut défini. | _The other one (the object of isSpouseOf)._ |
| Partner a Label | Repris du partner a lié. | _The first one's name._ |
| Partner B Label | Repris du partner b lié. | _The other one's name._ |
| Symmetric is on | Vrai lorsque le reasoning lié est on. | _The Symmetric rule's switch._ |
| Pair Key | Calculé comme le partner a, suivi de « | », suivi de le partner b. | _The pair as stated._ |
| Reverse Key | Calculé comme le partner b, suivi de « | », suivi de le partner a. | _The same pair from the other end._ |
| Reverse Stated Count | Le nombre de marriages liés à le marriage. | _Rows stating the same link from the other end._ |
| Reverse is Stated | Vrai lorsque le reverse stated count est supérieur à 0. | _The other one stated it too._ |
| Mirror is Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « symmetric is on » est activé et l'indicateur « reverse is stated » n'est pas activé. | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | Vrai lorsque le partner a est le partner b. | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Partner a Label ƒ | Partner B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Randy is spouse of Sharon | Randy | Sharon | true | Randy\|Sharon | Sharon\|Randy | 0 | false | true | — |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Friendship** | One row per stated isFriendOf fact, read both ways by the Symmetric rule, like a marriage. | — |
| Name | Calculé comme le friend a label, suivi de « is friend of », suivi de le friend b label. | _The stated fact in words._ |
| Reasoning | Un attribut défini. | _The world this row belongs to._ |
| Friend a | Un attribut défini. | _Who stated it (the subject of isFriendOf)._ |
| Friend B | Un attribut défini. | _The other one (the object of isFriendOf)._ |
| Friend a Label | Repris du friend a lié. | _The first one's name._ |
| Friend B Label | Repris du friend b lié. | _The other one's name._ |
| Symmetric is on | Vrai lorsque le reasoning lié est on. | _The Symmetric rule's switch._ |
| Pair Key | Calculé comme le friend a, suivi de « | », suivi de le friend b. | _The pair as stated._ |
| Reverse Key | Calculé comme le friend b, suivi de « | », suivi de le friend a. | _The same pair from the other end._ |
| Reverse Stated Count | Le nombre de friendships liés à le friendship. | _Rows stating the same link from the other end._ |
| Reverse is Stated | Vrai lorsque le reverse stated count est supérieur à 0. | _The other one stated it too._ |
| Mirror is Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « symmetric is on » est activé et l'indicateur « reverse is stated » n'est pas activé. | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | Vrai lorsque le friend a est le friend b. | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Friend a Label ƒ | Friend B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Stan is friend of Kyle | Stan | Kyle | true | Stan\|Kyle | Kyle\|Stan | 0 | false | true | — |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Enrollment** | One row per stated attends fact: who attends which place. Her Domain and range rule reads both ends: the one who attends is a Person, the place attended is a School. | — |
| Name | Calculé comme le student label, suivi de « attends », suivi de le school label. | _The stated fact in words._ |
| Reasoning | Un attribut défini. | _The world this row belongs to._ |
| Student | Un attribut défini. | _Who attends._ |
| School | Un attribut défini. | _The place attended._ |
| Student Label | Repris du student lié. | _The student's name._ |
| School Label | Repris du school lié. | _The place's name._ |
| School is Big | Vrai lorsque le school lié est un big school. | _Whether the school attended is a big school._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Student Label ƒ | School Label ƒ | School is Big ƒ |
|---|---|---|---|
| Stan attends South Park Elementary | Stan | South Park Elementary | true |
| Kyle attends South Park Elementary | Kyle | South Park Elementary | true |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Grandparenthood** | Her Property chain rule (a parent of a parent is a grandparent), as rows: every ordered pair of parenthoods is a candidate, and it holds when both parenthoods hold and the first one's child is the second one's parent. A formula cannot add a row, so the candidates are rows; which of them hold is computed. Two paths between the same two people are one conclusion. | — |
| Name | Déterminé par priorité : le grandparent label, suivi de « is grandparent of », suivi de le grandchild label si l'indicateur « links » est activé ; dans tous les autres cas, « ( », suivi de l'upper link, suivi de « does not lead to », suivi de le lower link, suivi de « ) ». | _The grandparenthood in words, or why this pair is none._ |
| Reasoning | Un attribut défini. | _The world this row belongs to._ |
| Upper Link | Un attribut défini. | _The parenthood nearer the grandparent._ |
| Lower Link | Un attribut défini. | _The parenthood nearer the grandchild._ |
| Path Number | Un attribut défini. | _A number of its own for each candidate, to tell two paths between the same two people apart._ |
| Grandparent | Repris du upper link lié. | _The upper parenthood's parent._ |
| Upper Child | Repris du upper link lié. | _The upper parenthood's child._ |
| Lower Parent | Repris du lower link lié. | _The lower parenthood's parent._ |
| Grandchild | Repris du lower link lié. | _The lower parenthood's child._ |
| Grandparent Label | Repris du upper link lié. | _The grandparent's name._ |
| Grandchild Label | Repris du lower link lié. | _The grandchild's name._ |
| Upper Holds | Vrai lorsque le upper link lié est parent of holds. | _The upper isParentOf fact holds._ |
| Lower Holds | Vrai lorsque le lower link lié est parent of holds. | _The lower isParentOf fact holds._ |
| Links | Vrai lorsque tout ce qui suit est vrai : l'upper child est le lower parent et le grandparent n'est pas le grandchild. | _The two parenthoods meet in one person, and lead from one person to another._ |
| Chain is on | Vrai lorsque le reasoning lié est on. | _The Property chain rule's switch._ |
| Grandparent is Defined | Vrai lorsque le reasoning lié est defined. | _Whether isGrandparentOf is in the town's ontology._ |
| Holds | Vrai lorsque tout ce qui suit est vrai : l'indicateur « links » est activé; l'indicateur « chain is on » est activé; l'indicateur « grandparent is defined » est activé; l'indicateur « upper holds » est activé; et l'indicateur « lower holds » est activé. | _This path makes a grandparent: the rule is on, grandparent is in the ontology, both parenthoods hold and they meet._ |
| Holds Unit | Déterminé par priorité : 1 si l'indicateur « holds » est activé ; dans tous les autres cas, 0. | _1 when the path holds._ |
| Pair Key | Déterminé par priorité : le grandparent, suivi de « |isGrandparentOf| », suivi de le grandchild si l'indicateur « links » est activé ; dans tous les autres cas, une chaîne vide. | _Her isGrandparentOf fact this path would conclude._ |
| First Holding Path | La plus petite valeur de path number sur les grandparenthoods du grandparenthood qui satisfont : unit. | _The lowest-numbered path that holds between the same two people._ |
| Is Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « holds » est activé et le path number est le first holding path. | _The grandparenthood as one conclusion: this path holds and is the first that does._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Path Number | Grandparent ƒ | Upper Child ƒ | Lower Parent ƒ | Grandchild ƒ | Grandparent Label ƒ | Grandchild Label ƒ | Upper Holds ƒ | Lower Holds ƒ | Links ƒ | Chain is on ƒ | Grandparent is Defined ƒ | Holds ƒ | Holds Unit ƒ | Pair Key ƒ | First Holding Path ƒ | Is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| (Randy\|isParentOf\|Stan does not lead to Randy\|isParentOf\|Shelly) | 2 | Randy | Stan | Randy | Shelly | Randy | Shelly | true | true | false | false | false | — | 0 | — | 0 | — |
| (Randy\|isParentOf\|Shelly does not lead to Randy\|isParentOf\|Stan) | 3 | Randy | Shelly | Randy | Stan | Randy | Stan | true | true | false | false | false | — | 0 | — | 0 | — |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Ancestry** | Her fact isAncestorOf, which this rebuild added: one candidate row for every ordered pair of individuals (a formula cannot add a row). The pair holds when somebody stated it (IsStated), when the Subproperty rule is on and the first is known to be the second's parent, or when the Transitive rule joins two ancestries that meet (AncestryPaths). The Transitive rule is applied in three rounds, each doubling the reach, and Reasoning.IsComplete says whether a fourth would add anything. A closure field would say the same in one line, but its edges would have to be the parenthoods that hold, which is computed, and a workbook cannot close over a computed column. | — |
| Name | Calculé comme l'ancestor label, suivi de « is ancestor of », suivi de le descendant label. | _The ancestry in words._ |
| Reasoning | Un attribut défini. | _The world this row belongs to._ |
| Ancestor | Un attribut défini. | _The one who would be the ancestor._ |
| Descendant | Un attribut défini. | _The one who would be the descendant._ |
| Pair Number | Un attribut défini. | _A number of its own for each candidate._ |
| Is Stated | Vrai lorsque une chaîne vide. | _Her fact isAncestorOf, stated outright. Nobody has to state one: the Subproperty and Transitive rules conclude them._ |
| Ancestor Label | Repris du ancestor lié. | _The ancestor's name._ |
| Descendant Label | Repris du descendant lié. | _The descendant's name._ |
| Subproperty is on | Vrai lorsque le reasoning lié est on. | _The Subproperty rule's switch._ |
| Ancestor is Defined | Vrai lorsque le reasoning lié est defined. | _Whether isAncestorOf is in the town's ontology._ |
| Pair Key | Calculé comme l'ancestor, suivi de « | », suivi de le descendant. | _The pair as a parenthood names it: ancestor\|descendant._ |
| Holding Parenthood Count | Le nombre de parenthoods de l'ancestry qui sont parent of holds. | _Parenthoods between the two that hold as parent-of: stated from the parent's end, or from the child's with the Inverse rule on._ |
| Follows From Parenthood | Vrai lorsque tout ce qui suit est vrai : l'indicateur « subproperty is on » est activé; l'indicateur « ancestor is defined » est activé; et l'holding parenthood count est supérieur à 0. | _The Subproperty rule: a parent is also an ancestor. True when the rule is on, ancestor is in the ontology and the first is known to be the second's parent._ |
| Holds Directly | Vrai lorsque au moins une des conditions suivantes est vraie : l'indicateur « stated » est activé ou l'indicateur « follows from parenthood » est activé. | _TRUE when the ancestry is stated or follows from a parenthood: what the Transitive rule starts from. TRUE or not known, never FALSE._ |
| Count of Paths in Round1 | Le total de fires in round1 unit sur les ancestry paths liés à l'ancestry. | _Paths that conclude this ancestry in the first round._ |
| Holds After Round1 | Vrai lorsque au moins une des conditions suivantes est vraie : l'indicateur « holds directly » est activé ou le count of paths in round1 est supérieur à 0. | _TRUE when the ancestry holds by the end of the first round: every line of up to 2 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round2 | Le total de fires in round2 unit sur les ancestry paths liés à l'ancestry. | _Paths that conclude this ancestry in the second round._ |
| Holds After Round2 | Vrai lorsque au moins une des conditions suivantes est vraie : l'indicateur « holds after round1 » est activé ou le count of paths in round2 est supérieur à 0. | _TRUE when the ancestry holds by the end of the second round: every line of up to 4 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round3 | Le total de fires in round3 unit sur les ancestry paths liés à l'ancestry. | _Paths that conclude this ancestry in the third round._ |
| Holds After Round3 | Vrai lorsque au moins une des conditions suivantes est vraie : l'indicateur « holds after round2 » est activé ou le count of paths in round3 est supérieur à 0. | _TRUE when the ancestry holds by the end of the third round: every line of up to 8 links. TRUE or not known, never FALSE._ |
| Holds | Vrai lorsque l'indicateur « holds after round3 » est activé. | _Her fact isAncestorOf: TRUE when stated, or concluded by the Subproperty or the Transitive rule. TRUE or not known, never FALSE._ |
| Is Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « holds » est activé et l'indicateur « stated » n'est pas activé. | _TRUE when the ancestry holds and nobody stated it._ |
| Is Concluded From Parenthood | Vrai lorsque tout ce qui suit est vrai : l'indicateur « concluded » est activé et l'indicateur « follows from parenthood » est activé. | _A conclusion of the Subproperty rule: the ancestor is the descendant's parent._ |
| Is Concluded Through Others | Vrai lorsque tout ce qui suit est vrai : l'indicateur « concluded » est activé et l'indicateur « follows from parenthood » n'est pas activé. | _A conclusion of the Transitive rule: an ancestor of an ancestor._ |
| Count of Pending Paths | Le total de pending unit sur les ancestry paths liés à l'ancestry. | _Paths whose two halves hold while this ancestry does not: what a further round would conclude._ |
| Is Pending | Vrai lorsque le count of pending paths est supérieur à 0. | _True when the Transitive rule concludes this ancestry and three rounds did not reach it._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Pair Number | Is Stated | Ancestor Label ƒ | Descendant Label ƒ | Subproperty is on ƒ | Ancestor is Defined ƒ | Pair Key ƒ | Holding Parenthood Count ƒ | Follows From Parenthood ƒ | Holds Directly ƒ | Count of Paths in Round1 ƒ | Holds After Round1 ƒ | Count of Paths in Round2 ƒ | Holds After Round2 ƒ | Count of Paths in Round3 ƒ | Holds After Round3 ƒ | Holds ƒ | Is Concluded ƒ | Is Concluded From Parenthood ƒ | Is Concluded Through Others ƒ | Count of Pending Paths ƒ | Is Pending ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Stan | 2 | false | Randy | Stan | false | false | Randy\|Stan | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Sharon | 3 | false | Randy | Sharon | false | false | Randy\|Sharon | 0 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Shelly | 4 | false | Randy | Shelly | false | false | Randy\|Shelly | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Ancestry Path** | Her Transitive rule (an ancestor of an ancestor is an ancestor), as rows: two ancestries that meet in the middle are a candidate for the ancestry they make up. Each round reads what held after the round before, so the reach doubles: two links after the first, four after the second, up to 8 after the third. A path whose halves hold while its whole does not is pending, and Reasoning counts those. | — |
| Name | Calculé comme l'ancestor label, suivi de « is ancestor of », suivi de le descendant label, suivi de « through », suivi de le middle label. | _The path in words._ |
| Reasoning | Un attribut défini. | _The world this row belongs to._ |
| Upper | Un attribut défini. | _The ancestry nearer the ancestor: from the ancestor to the one in the middle._ |
| Lower | Un attribut défini. | _The ancestry nearer the descendant: from the one in the middle to the descendant._ |
| Whole | Un attribut défini. | _The ancestry the two make up: from the upper one's ancestor to the lower one's descendant._ |
| Path Number | Un attribut défini. | _A number of its own for each candidate._ |
| Ancestor Label | Repris du upper lié. | _The ancestor's name._ |
| Middle Label | Le descendant label du upper lié de l'ancestry path. | _The name of the one in the middle._ |
| Descendant Label | Repris du lower lié. | _The descendant's name._ |
| Transitive is on | Vrai lorsque le reasoning lié est on. | _The Transitive rule's switch._ |
| Upper Holds Directly | Vrai lorsque le upper lié est holds directly. | _Whether the upper ancestry holds before the first round._ |
| Lower Holds Directly | Vrai lorsque le lower lié est holds directly. | _Whether the lower ancestry holds before the first round._ |
| Upper Holds After Round1 | Vrai lorsque le upper lié est holds after round1. | _Whether the upper ancestry holds after the first round._ |
| Lower Holds After Round1 | Vrai lorsque le lower lié est holds after round1. | _Whether the lower ancestry holds after the first round._ |
| Upper Holds After Round2 | Vrai lorsque le upper lié est holds after round2. | _Whether the upper ancestry holds after the second round._ |
| Lower Holds After Round2 | Vrai lorsque le lower lié est holds after round2. | _Whether the lower ancestry holds after the second round._ |
| Upper Holds | Vrai lorsque le upper lié est holds. | _Whether the upper ancestry holds._ |
| Lower Holds | Vrai lorsque le lower lié est holds. | _Whether the lower ancestry holds._ |
| Whole Holds | Vrai lorsque le whole lié est holds. | _Whether the ancestry the two make up holds._ |
| Fires in Round1 Unit | Déterminé par priorité : 1 si tout ce qui suit est vrai : l'indicateur « transitive is on » est activé; l'indicateur « upper holds directly » est activé; et l'indicateur « lower holds directly » est activé ; dans tous les autres cas, 0. | _1 when the Transitive rule is on and both halves hold going into the first round._ |
| Fires in Round2 Unit | Déterminé par priorité : 1 si tout ce qui suit est vrai : l'indicateur « transitive is on » est activé; l'indicateur « upper holds after round1 » est activé; et l'indicateur « lower holds after round1 » est activé ; dans tous les autres cas, 0. | _1 when the Transitive rule is on and both halves hold going into the second round._ |
| Fires in Round3 Unit | Déterminé par priorité : 1 si tout ce qui suit est vrai : l'indicateur « transitive is on » est activé; l'indicateur « upper holds after round2 » est activé; et l'indicateur « lower holds after round2 » est activé ; dans tous les autres cas, 0. | _1 when the Transitive rule is on and both halves hold going into the third round._ |
| Pending Unit | Déterminé par priorité : 1 si tout ce qui suit est vrai : l'indicateur « transitive is on » est activé; l'indicateur « upper holds » est activé; l'indicateur « lower holds » est activé; et l'indicateur « whole holds » n'est pas activé ; dans tous les autres cas, 0. | _1 when the Transitive rule is on and both halves hold, and the whole does not: three rounds were not enough to reach it._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Path Number | Ancestor Label ƒ | Middle Label ƒ | Descendant Label ƒ | Transitive is on ƒ | Upper Holds Directly ƒ | Lower Holds Directly ƒ | Upper Holds After Round1 ƒ | Lower Holds After Round1 ƒ | Upper Holds After Round2 ƒ | Lower Holds After Round2 ƒ | Upper Holds ƒ | Lower Holds ƒ | Whole Holds ƒ | Fires in Round1 Unit ƒ | Fires in Round2 Unit ƒ | Fires in Round3 Unit ƒ | Pending Unit ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Sharon through Stan | 7 | Randy | Stan | Sharon | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Shelly through Stan | 8 | Randy | Stan | Shelly | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Kyle through Stan | 9 | Randy | Stan | Kyle | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Grade Level Record** | Every grade level stated for an individual, kept when a later one replaces it: her page keeps one current grade. Which one is in effect is time (which was stated last); a record can also be switched off. | — |
| Name | Calculé comme l'individual label, suivi de « has grade level », suivi de le grade level. | _The stated fact in words._ |
| Reasoning | Un attribut défini. | _The world this row belongs to._ |
| Individual | Un attribut défini. | _Whose record this is._ |
| Individual Label | Repris du individual lié. | _The individual's name._ |
| Grade Level | Un attribut défini. | _The value stated._ |
| Stated Seq | Un attribut défini. | _When it was stated: a later statement has a higher number._ |
| Is on | Vrai lorsque une chaîne vide. | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | Le latest grade level seq du individual lié du grade level record. | _When the individual's latest record of this kind was stated._ |
| Is Current | Vrai lorsque tout ce qui suit est vrai : l'indicateur « on » est activé et le stated seq est l'individual latest seq. | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Individual Label ƒ | Grade Level | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has grade level 4 | Stan | 4 | 8 | true | 8 | true |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Role Record** | Every role stated for an individual; the latest one stated is in effect, like a grade level. | — |
| Name | Calculé comme l'individual label, suivi de « has role », suivi de le role. | _The stated fact in words._ |
| Reasoning | Un attribut défini. | _The world this row belongs to._ |
| Individual | Un attribut défini. | _Whose record this is._ |
| Individual Label | Repris du individual lié. | _The individual's name._ |
| Role | Un attribut défini. | _The value stated._ |
| Stated Seq | Un attribut défini. | _When it was stated: a later statement has a higher number._ |
| Is on | Vrai lorsque une chaîne vide. | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | Le latest role seq du individual lié du role record. | _When the individual's latest record of this kind was stated._ |
| Is Current | Vrai lorsque tout ce qui suit est vrai : l'indicateur « on » est activé et le stated seq est l'individual latest seq. | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Individual Label ƒ | Role | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has role Student | Stan | Student | 9 | true | 9 | true |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Other Fact** | Stated facts of her ontology that this model has no table or column for: a property nobody has modelled yet, a second age, a fact about a class. They are carried word for word, counted as stated, and go back to her ontology unchanged; no rule here reads them. Give a property a column or a table (and a FactPatterns row) and its facts move there. | — |
| Name | Calculé comme le subject, suivi de une espace, suivi de le property, suivi de une espace, suivi de l'object text. | _The stated fact, in her ontology's own terms._ |
| Reasoning | Un attribut défini. | _The world this row belongs to._ |
| Subject | Un attribut défini. | _The subject's key in her ontology._ |
| Property | Un attribut défini. | _The property's key in her ontology._ |
| Object Text | Un attribut défini. | _The object's key, or the value._ |
| Stated Seq | Un attribut défini. | _When it was stated._ |
| Symmetric is on | Vrai lorsque le reasoning lié est on. | _The Symmetric rule's switch._ |
| Property is Symmetric | Vrai lorsque le property lié est symmetric. | _Whether the fact's property is symmetric._ |
| Property is Individual | Vrai lorsque le property lié est un individual. | _Whether the fact's property takes individuals as its values (a link) and not a text or a number._ |
| Pair Key | Calculé comme le property, suivi de « | », suivi de le subject, suivi de « | », suivi de l'object text. | _The fact as one text: its property, its subject and its object._ |
| Reverse Key | Calculé comme le property, suivi de « | », suivi de l'object text, suivi de « | », suivi de le subject. | _The same fact read from the other end._ |
| Reverse Stated Count | Le nombre de other facts liés à l'other fact. | _Facts stating the same link from the other end._ |
| Reverse is Stated | Vrai lorsque le reverse stated count est supérieur à 0. | _The other end states it too._ |
| Mirror is Concluded | Vrai lorsque tout ce qui suit est vrai : l'indicateur « symmetric is on » est activé; l'indicateur « property is symmetric » est activé; l'indicateur « property is individual » est activé; et l'indicateur « reverse is stated » n'est pas activé. | _The mirrored fact is a conclusion: the property is a symmetric link, the Symmetric rule is on and the other end did not state it._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Subject | Property | Object Text | Stated Seq | Symmetric is on ƒ | Property is Symmetric ƒ | Property is Individual ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Shelly isJuggler true | Shelly | isJuggler | true | 13 | true | false | — | isJuggler\|Shelly\|true | isJuggler\|true\|Shelly | 0 | false | — |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Other Property** | Her properties that no FactPatterns row gives a table or a column: a property added in her ontology or its concept form (favoriteColor, say). Each is a row here, as her Properties table has it, so this model can say whatever her ontology can; the values stated with it are OtherFacts. The rows follow her ontology (it is where a property is added, renamed or removed). Give a property a column or a table and a FactPatterns row, and it leaves this table. | — |
| Name | Identique à label. | _The property, as the page words it._ |
| Reasoning | Un attribut défini. | _The world this row belongs to._ |
| Label | Un attribut défini. | _How the page words the property._ |
| Property Kind | Un attribut défini. | _datatype (its value is a value, such as a colour) or object (its value is another individual)._ |
| Datatype | Un attribut défini. | _The kind of value a datatype property takes, as her ontology says it (xsd:string)._ |
| Domain Class | Un attribut défini. | _The class of what the property is about, if her ontology says one._ |
| Range Class | Un attribut défini. | _The class of the individual an object property points at, if her ontology says one._ |
| Has One Current Value | Vrai lorsque une chaîne vide. | _Her ontology keeps one current value of the property per individual._ |
| Is Symmetric | Vrai lorsque une chaîne vide. | _Whether the property is symmetric in her ontology: with the Symmetric rule on, a fact stated one way is concluded the other (OtherFacts MirrorIsConcluded)._ |
| Sort Order | Un attribut défini. | _Position among her properties._ |
| Value is Individual | Vrai lorsque le property kind est « object ». | _Its values are individuals of the town (an object property), not values such as a colour._ |
| Count of Stated Facts | Le nombre de other facts liés à l'other property. | _Stated facts that use the property._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Label | Property Kind | Datatype | Domain Class | Range Class | Has One Current Value | Is Symmetric | Sort Order | Value is Individual ƒ | Count of Stated Facts ƒ |
|---|---|---|---|---|---|---|---|---|---|---|
| has favorite color | has favorite color | datatype | xsd:string | Person | — | true | false | 12 | — | 0 |
| has address | has address | datatype | xsd:string | Person | — | true | false | 13 | — | 0 |
| is juggler | is juggler | datatype | xsd:boolean | Person | — | true | false | 14 | — | 1 |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Property Definition** | Each property a fact can be stated with, and whether it is part of the town's ontology now. | — |
| Name | Identique à label. | _The property, as the page words it._ |
| Reasoning | Un attribut défini. | _The world this row belongs to._ |
| Label | Un attribut défini. | _How the page words the property._ |
| Is Defined | Vrai lorsque une chaîne vide. | _The property is part of the town's ontology. Switched off, its facts are kept in her ontology but none is in effect, so the town holds none of them and the pages do not offer it._ |
| Grandparent Defined Unit | Déterminé par priorité : 1 si tout ce qui suit est vrai : l'indicateur « defined » est activé et le property definition ID est « isGrandparentOf » ; dans tous les autres cas, 0. | _1 when this row is isGrandparentOf and it is in the town's ontology._ |
| Ancestor Defined Unit | Déterminé par priorité : 1 si tout ce qui suit est vrai : l'indicateur « defined » est activé et le property definition ID est « isAncestorOf » ; dans tous les autres cas, 0. | _1 when this row is isAncestorOf and it is in the town's ontology._ |
| Pick Group | Un attribut défini. | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Sort Order | Un attribut défini. | _Position among her properties._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Label | Is Defined | Grandparent Defined Unit ƒ | Ancestor Defined Unit ƒ | Pick Group | Sort Order |
|---|---|---|---|---|---|---|
| is parent of | is parent of | true | 0 | 0 | family | 1 |
| is child of | is child of | true | 0 | 0 | family | 2 |
| is spouse of | is spouse of | true | 0 | 0 | family | 3 |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Pick Group** | The groups the town's pop-up sorts its picks into (a relationship, a rule and a defined class each belong to one, by their PickGroup): a new group is a row. A pick with no group (a property an AI just added) lands in Other. | — |
| Name | Identique à label. | _The group, as the page words it._ |
| Label | Un attribut défini. | _How the pop-up words the group._ |
| Description | Un attribut défini. | _What the group is about, in plain words: the hover over its heading._ |
| Sort Order | Un attribut défini. | _Position of the group in the pop-up._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Family | Family | Who is whose: parents, children, spouses, and what follows down the generations. | 1 |
| Friends and siblings | Friends and siblings | Links that hold both ways: who plays with whom, who fights whom. | 2 |
| School | School | Who attends where, what that makes somebody (a Student) and somewhere (a School), and what a school is that the town works out. | 3 |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Pick Link** | Connections between picks that no axiom column states (a class the closed world defines, the classes a rule produces); the others are read from ERBTables axioms and ERBFields OWL definitions, never stored here. | — |
| Name | Identique à pick link ID. | _The connection's key._ |
| From Pick | Un attribut défini. | _A FactPatterns id (rule:domain, defined:isA:BigSchool), a PropertyDefinitions id (attends) or a class name (Student, School)._ |
| Relation | Un attribut défini. | _produces (a rule makes a class), reads (a class reads another class), counts (a class counts the rows of a relationship), needs (it cannot work without the other: ticking it switches the other on)._ |
| To Pick | Un attribut défini. | _The other end of the connection._ |
| Is Required | Vrai lorsque une chaîne vide. | _True when FromPick cannot work without ToPick: ticking FromPick switches ToPick on, and ToPick cannot be switched off while FromPick is on._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | From Pick | Relation | To Pick | Is Required |
|---|---|---|---|---|
| rule:domain\|produces\|Student | rule:domain | produces | Student | false |
| rule:domain\|produces\|School | rule:domain | produces | School | false |
| defined:isA:EmptyBuilding\|counts\|attends | defined:isA:EmptyBuilding | counts | attends | true |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Street Feature** | Everything the street can draw, one row each; whether it does now is the field of the one world row the row's SwitchField names. The street shows what it is given: it knows how to draw friends playing, a juggler, siblings fighting, a favorite color, an address, a student's cap, a big school with its bus, an empty school, and nothing of what gives somebody a sibling or makes them a juggler. A row switched off makes the street skip that drawing (the town still holds the fact), so the street can be shown with few of its features or all. The switches are the town's: an unsaved change, part of every version, and a template or a reset brings version 1's. | — |
| Name | Identique à label. | _The drawing, as the page words it._ |
| Reasoning | Un attribut défini. | _The world this row belongs to._ |
| Label | Un attribut défini. | _How the page words the drawing._ |
| Description | Un attribut défini. | _What the street draws, in plain words, and which fact of the town it reads: the hover over the drawing's switch._ |
| Street Feature Group | Un attribut défini. | _The heading this feature is listed under in the street's settings (a StreetFeatureGroups row). Blank: listed under Other._ |
| Switch Field | Un attribut défini. | _The field of the one world row (Reasoning, and the ontology's Graphs row field of the same name) that says whether the street draws this feature. A feature is off only when that field is false._ |
| Sort Order | Un attribut défini. | _Position in the list._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Label | Description | Switch Field | Sort Order |
|---|---|---|---|---|
| Friends play at the park | Friends play at the park | Friends (is friend of, both ways) go to the park every afternoon, school or not, and play there together until it is time to go home. Reads the Friendships. | StreetFriendsPlayIsOn | 1 |
| A juggler juggles | A juggler juggles | Whoever is a juggler (is juggler: true) goes to the spot beside the park in a clown hat and juggles three balls, and ignores their friends. Off, they are a person like any other and play with their friends. | StreetJugglerIsOn | 2 |
| Siblings fight at night | Siblings fight at night | Two people of whom is sibling of is said (from either end) who live in one house fight each night: they shake in a cloud of dust and stars. Reads is sibling of. | StreetSiblingFightsIsOn | 3 |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Street Feature Group** | The headings the street's settings group its features under. A catalog: which features are on is said by the world row (each feature's SwitchField). | — |
| Name | Identique à label. | _The group's name._ |
| Label | Un attribut défini. | _The group's heading in the street's settings._ |
| Description | Un attribut défini. | _What the group's features have in common: the hover of its heading._ |
| Sort Order | Un attribut défini. | _Order of the groups in the street's settings._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Out and about | Out and about | What people do on the street: play, juggle, fight. | 1 |
| Who they are | Who they are | What a person's picture and house say about them: a color, an address, a cap. | 2 |
| Schools | Schools | Whether children go to school, and how schools are drawn: big, with a bus, or empty. | 3 |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Fact Pattern** | Where each kind of fact of her ontology lives in this model, and where each of her conclusions shows. This is the contract the two rulebooks are kept level by: tools/ontology-to-sdlaf.mjs fills this model's rows from her stated facts, tools/sdlaf-to-ontology.mjs states this model's rows as her facts, and a test holds the two to the same conclusions. Kinds: things (the table of individuals: its Label, SortOrder and Portrait are the thing's), portraits (the pictures, the same rows in both), class (an asserted class is a yes/no column), attribute (a value is a column), record (each statement is a row, the latest in effect), link (a row between two individuals; a flag when one table holds two properties, and when the table's rows are candidates: the flag then says which candidate is stated), other (carried word for word), properties (her properties no pattern names, as rows, so the model can say whatever her ontology can: its ObjectField words the property, its FlagField says its values are individuals), pairs (candidate rows: every ordered pair of another table's rows; with StartField and EndField, only two rows that meet, the first one's end being the second one's start; with WholeField, only where the source table has the row running from the first one's start to the second one's end, which the candidate then links to), lineage (the link the family tree is drawn by: its subject stands a generation above its object), conclusion and contradiction (the computed flag that says so), pending (a count of conclusions the rounds did not reach), switch (a rule's switch), total (a count of the whole town), setting (a value of the world row the rules read; ObjectField names the field, which the ontology's world row has under the same name), street (a setting of the street's picture, held the same way), features (the catalog of what the street can draw: its FlagField names the column that holds each row's switch, a field of the world row), featureGroups, groups and pickLinks (the catalogs the pages group and relate the picks by), defined (a class the model works out; SwitchField is its switch on the world row), definitions (her properties as rows). A conclusion or a contradiction also names the rule that answers for it and the count that rolls it up. | — |
| Name | Identique à fact pattern ID. | _The pattern's key._ |
| Kind | Un attribut défini. | _things, portraits, class, attribute, record, link, other, properties, definitions, pairs, lineage, conclusion, contradiction, defined, pending, switch, total, setting, street, features, featureGroups, groups or pickLinks._ |
| Property | Un attribut défini. | _Her property (or, for a switch, her rule; for a contradiction, the two properties that exclude each other)._ |
| Object Class | Un attribut défini. | _For isA: the class._ |
| Wording | Un attribut défini. | _The fact in words, between subject and object._ |
| Inverse Wording | Un attribut défini. | _How the fact reads from its object's side, for a card that lists it there (South Park Elementary: is attended by Stan). Blank: the object's card does not list it._ |
| Table Name | Un attribut défini. | _The table of this model that holds it._ |
| Subject Field | Un attribut défini. | _The field holding the fact's subject. Blank: the row itself is the subject._ |
| Object Field | Un attribut défini. | _The field holding the fact's object or value._ |
| Flag Field | Un attribut défini. | _The yes/no field that says the fact is stated (class, link), switched on (record), concluded (conclusion) or contradicted (contradiction). Blank on a link: a row is a stated fact. On the features row: the column of the catalog that names each feature's switch, a field of the world row._ |
| In Effect Field | Un attribut défini. | _For a record: the yes/no field that says this is the one in effect._ |
| Seq Field | Un attribut défini. | _The field holding when it was stated (record, other), or the candidate's number (pairs)._ |
| Property Field | Un attribut défini. | _For other facts: the field holding her property._ |
| Source Table | Un attribut défini. | _For pairs: the table whose rows are paired._ |
| Start Field | Un attribut défini. | _For pairs of rows that meet: the source table's field where a row starts._ |
| End Field | Un attribut défini. | _For pairs of rows that meet: the source table's field where a row ends. Two rows are paired when the first one's end is the second one's start._ |
| Whole Field | Un attribut défini. | _For pairs of rows that meet: the field of this table that links to the source row running from the first one's start to the second one's end. Where the source table has no such row there is no candidate._ |
| Rule | Un attribut défini. | _For a conclusion or a contradiction: her rule that answers for it (the Property of that rule's switch)._ |
| Count Field | Un attribut défini. | _For a conclusion or a contradiction: the field of Reasoning that counts it._ |
| Badge | Un attribut défini. | _For a class (kind class or defined): the badge an individual wears on the town's graph beside a stop while the class holds of them, as the street draws it: student (a graduation cap), bus (goes to a big school: the bus takes them), big (a big school's BIG sign), empty (an empty building's EMPTY sign). Blank: no badge._ |
| Switch Field | Un attribut défini. | _For a defined class: the field of the one world row (the switch rows' TableName) that switches the class on and off; the town's pop-up draws it as the class's checkbox, like a rule's._ |
| Axiom Column | Un attribut défini. | _For a switch (a rule): the column of ERBTables or ERBFields the rule reads (InverseLabel, IsSymmetric, ChainOf, DomainClass, RangeClass, DisjointWith, SubPropertyOf, IsTransitive, SubClassOf), so a page can say which relationships a rule touches and which rules touch a relationship, from rows._ |
| Is Required | Vrai lorsque une chaîne vide. | _For a switch (a rule): a relationship whose axiom this rule's AxiomColumn reads is incomplete without the rule (Inverse: a child link without its parent link; Symmetric: a friend link only one way). Ticking such a relationship switches the rule on with it; a rule that only enriches (Subproperty, Transitive...) is not required._ |
| Rule Glyph | Un attribut défini. | _For a switch (a rule): the one character drawn in front of the rule's line in the town's panel (⇄ inverse, ↔ symmetric, ⊂ subproperty, ∘ chain, ⊥ disjoint, ⁺ transitive, ⊑ subclass, ⇥ domain and range). A rule an AI adds names its own._ |
| Pick Group | Un attribut défini. | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Is Addition | Vrai lorsque une chaîne vide. | _For a switch: TRUE for a rule this rebuild added. Her page has the five where it is FALSE._ |
| Sort Order | Un attribut défini. | _Order of the patterns._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Kind | Property | Object Class | Wording | Inverse Wording | Table Name | Subject Field | Object Field | Flag Field | In Effect Field | Seq Field | Property Field | Source Table | Start Field | End Field | Whole Field | Rule | Count Field | Badge | Switch Field | Axiom Column | Is Required | Rule Glyph | Pick Group | Is Addition | Sort Order |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| individuals | things | — | — | — | — | Individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 1 |
| portraits | portraits | — | — | — | — | Portraits | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 2 |
| isA:Person | class | isA | Person | is a | — | Individuals | — | — | IsAssertedPerson | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 3 |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Page Text** | The wording of this model's own pages in the South Park app (headings, button labels, hints). A page shows no word that is not a row here or a name in this rulebook. | — |
| Name | Identique à page text ID. | _The text's key._ |
| Text | Un attribut défini. | _The words._ |

<details open>
<summary>Données d'exemple</summary>

| Name ƒ | Text |
|---|---|
| title | South Park, from the other side of the coin |
| lede | The same town as Talisman's explainer, said only as what it is: people, parenthoods, marriages, friendships and enrollments, as a rulebook. Each of her rules is a field, and everything that follows about each person is computed. Change anything here and her explainer, on the other side of the coin, changes with it. |
| engine-label | Computed by |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **ERB Table** | The Schema module's row per table, with what each table is in the ontology: the town model says here how rulebook-to-ontology reads it (as her ontology's classes, properties and facts). | — |
| Table Name | Un attribut défini. | _The table this row is about._ |
| Ontology Role | Un attribut défini. | _What the table is in the ontology: class, individuals, relationship, records, property or none (rulebook-to-ontology)._ |
| Pick Kind | Un attribut défini. | _What this table is in the town's pop-up: relationship (a link between two individuals) or values (a property with a value, the one stated last current). Blank: not a pick._ |
| Ontology Label | Un attribut défini. | _The class or property the table is in the ontology, and so its IRI._ |
| Subject Field | Un attribut défini. | _For a relationship or records table: the field naming who the fact is about._ |
| Object Field | Un attribut défini. | _For a relationship table: the field naming the other individual._ |
| Value Field | Un attribut défini. | _For a records table: the field holding the value._ |
| Stated Field | Un attribut défini. | _A yes/no field: a row is a stated fact only when it is TRUE._ |
| Current by | Un attribut défini. | _A records table's stored field that orders a subject's records: of the rows switched on, only each subject's greatest is in effect, so a value that was replaced is not stated in the ontology._ |
| Inverse Label | Un attribut défini. | _The property read from the other end (owl:inverseOf)._ |
| Inverse Stated Field | Un attribut défini. | _A yes/no field: the row is stated as the inverse property when it is TRUE._ |
| Is Symmetric | Vrai lorsque une chaîne vide. | _The relationship holds both ways (owl:SymmetricProperty)._ |
| Is Transitive | Vrai lorsque une chaîne vide. | _The relationship carries through (owl:TransitiveProperty)._ |
| Sub Property of | Un attribut défini. | _The broader property (rdfs:subPropertyOf)._ |
| Disjoint With | Un attribut défini. | _A property that never links the same pair (owl:propertyDisjointWith)._ |
| Chain of | Un attribut défini. | _The two properties whose chain gives this one (owl:propertyChainAxiom), comma-separated._ |
| Domain Class | Un attribut défini. | _The class of what the property is said of (rdfs:domain)._ |
| Range Class | Un attribut défini. | _The class of what the property links to (rdfs:range)._ |
| Is Irreflexive | Vrai lorsque une chaîne vide. | _rulebook-to-ontology column IsIrreflexive._ |
| Is Asymmetric | Vrai lorsque une chaîne vide. | _rulebook-to-ontology column IsAsymmetric._ |
| Rows are Distinct | Vrai lorsque une chaîne vide. | _rulebook-to-ontology column RowsAreDistinct._ |

<details open>
<summary>Données d'exemple</summary>

| Table Name | Ontology Role | Pick Kind | Ontology Label | Subject Field | Object Field | Value Field | Stated Field | Current by | Inverse Label | Inverse Stated Field | Is Symmetric | Is Transitive | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class | Is Irreflexive | Is Asymmetric | Rows are Distinct |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Parenthoods | relationship | relationship | isParentOf | Parent | Child | — | IsStatedAsParentOf | — | isChildOf | IsStatedAsChildOf | — | — | isAncestorOf | isSpouseOf | — | — | — | true | true | — |
| Marriages | relationship | relationship | isSpouseOf | PartnerA | PartnerB | — | — | — | — | — | true | — | — | — | — | — | — | true | — | — |

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **ERB Field** | The Schema module's row per field, with what each field is in the ontology, where the structure does not say it. | — |
| ERB Table | Un attribut défini. | _The table of the field._ |
| Field Name | Un attribut défini. | _The field this row is about._ |
| Ontology Role | Un attribut défini. | _What the field is in the ontology: property, type, label, seeAlso or none (rulebook-to-ontology)._ |
| Pick Kind | Un attribut défini. | _What this field is in the town's pop-up, when it is one of the things a reader can pick: rule (the switch of one of her rules or ours), defined (a class the town works out: a calculated field with its OWL definition on this row), or setting (a value the rules read). Blank: not a pick. The pop-up's picks are these rows and the ERBTables rows with a PickKind, never a list in code._ |
| Ontology Note | Un attribut défini. | _For a defined field the OWL does not carry: why, in one sentence. Shown in the field's hover._ |
| Ontology Label | Un attribut défini. | _The property the field is in the ontology, and so its IRI._ |
| Type of | Un attribut défini. | _For a type field: the class a TRUE value says the individual belongs to._ |
| Value Field | Un attribut défini. | _For a seeAlso link: the field of the linked row holding the page._ |
| Sub Class of | Un attribut défini. | _For a type field: the class its class is a kind of (rdfs:subClassOf)._ |
| Intersection of | Un attribut défini. | _rulebook-to-ontology column IntersectionOf._ |
| On Property | Un attribut défini. | _rulebook-to-ontology column OnProperty._ |
| On Inverse | Vrai lorsque une chaîne vide. | _rulebook-to-ontology column OnInverse._ |
| Has Value | Un attribut défini. | _rulebook-to-ontology column HasValue._ |
| Some Values From | Un attribut défini. | _rulebook-to-ontology column SomeValuesFrom._ |
| Min Count From | Un attribut défini. | _rulebook-to-ontology column MinCountFrom: at least the number in this stored field of a one-row settings table (written in OWL as at least that number)._ |
| On Class | Un attribut défini. | _rulebook-to-ontology column OnClass._ |
| Disjoint Classes | Un attribut défini. | _rulebook-to-ontology column DisjointClasses: classes this field's class shares no member with._ |
| Include | Vrai lorsque une chaîne vide. | _Whether the field is conceptual: part of the town as an ontology, and so in the OWL and every export. A field with no row here, or whose row does not say TRUE, is administrative (a label for the page, a count for a card, the scaffolding of a rule) and is left out._ |

<details open>
<summary>Données d'exemple</summary>

| ERB Table | Field Name | Ontology Role | Pick Kind | Ontology Note | Ontology Label | Type of | Value Field | Sub Class of | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count From | On Class | Disjoint Classes | Include |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Individuals | IsAssertedPerson | type | — | — | — | Person | — | — | — | — | — | — | — | — | — | School | true |
| Individuals | IsAssertedSchool | type | — | — | — | School | — | — | — | — | — | — | — | — | — | — | true |

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | Un attribut défini. | _The vocabulary's name._ |
| Namespace | Un attribut défini. | _The IRI every term of the vocabulary starts with._ |
| Homepage | Un attribut défini. | _Where the vocabulary is described._ |
| Sort Order | Un attribut défini. | _Position in the list._ |
| Omits Ontology Header | Vrai lorsque une chaîne vide. | _TRUE when the vocabulary's published model has no owl:Ontology header, so the town's copy of it (rulebook-to-ontology -p profile=exact-source) has none either._ |
| Omits Labels | Vrai lorsque une chaîne vide. | _TRUE when the published model gives its terms no rdfs:label, so the town's copy of it gives none._ |
| Omits Individual Declarations | Vrai lorsque une chaîne vide. | _TRUE when the published model types its individuals by their class without declaring them owl:NamedIndividual, so the town's copy declares none._ |

<details open>
<summary>Données d'exemple</summary>

| Label | Namespace | Homepage | Sort Order | Omits Ontology Header | Omits Labels | Omits Individual Declarations |
|---|---|---|---|---|---|---|
| Jessica Talisman's explainer model | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/ | 1 | true | true | true |
| Schema.org | https://schema.org/ | https://schema.org/ | 2 | false | false | false |
| FOAF (Friend of a Friend) | http://xmlns.com/foaf/0.1/ | http://xmlns.com/foaf/spec/ | 3 | false | false | false |

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | Un attribut défini. | _The class or individual of the ontology this links, by its name in the ontology (a class is a type field's TypeOf; an individual an Individuals row)._ |
| Property | Un attribut défini. | _The property of the ontology this links, by its name in the ontology (a relationship table's or a field's OntologyLabel)._ |
| Relation | Un attribut défini. | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | Un attribut défini. | _The outside vocabulary._ |
| Local Name | Un attribut défini. | _The outside term's name within its vocabulary._ |
| Sort Order | Un attribut défini. | _Position in the list._ |

<details open>
<summary>Données d'exemple</summary>

| Thing | Property | Relation | Local Name | Sort Order |
|---|---|---|---|---|
| Person | — | is | Person | 1 |
| School | — | is | School | 2 |
| Stan | — | is | Stan | 3 |

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **World Case** | Cases that show the town read in the open world (OWL 2 RL) and in the closed world (SHACL over the rows in hand), each on a copy of the town with its Edits made. | — |
| Title | Un attribut défini. | _The case in a few words._ |
| Question | Un attribut défini. | _What is asked of the town._ |
| Edits | Un attribut défini. | _The change made to a copy of the town before both readings are taken, as JSON: [{op: insert \| patch \| remove, table, key, values}]. Empty: the town as it is._ |
| Open World Says | Un attribut défini. | _What the open-world reading (OWL 2 RL over the town as an ontology) answers, in plain words._ |
| Closed World Says | Un attribut défini. | _What the closed-world reading (SHACL, or a query over the rows in hand) answers, in plain words._ |
| Lesson | Un attribut défini. | _Why the two differ, or why they agree._ |
| Sort Order | Un attribut défini. | _The order the cases are shown in._ |

<details open>
<summary>Données d'exemple</summary>

| Title | Question | Edits | Open World Says | Closed World Says | Lesson | Sort Order |
|---|---|---|---|---|---|---|
| A school nobody said was a school | Say Stan is a Student. Is South Park Elementary, which he attends, a school? | [{"op": "patch", "table": "Individuals", "key": "Stan", "values": {"IsAssertedStudent": true}}] | Yes. attends has the range School, so whatever Stan attends is a school. | Not as stated: the shapes check that what a Student attends is a School, and nothing states it of South Park Elementary. (In the town as it is, nobody is stated to be a Student, so that check has nobody to look at: Student is concluded, from attends.) | The same range is a conclusion in the open world and a check in the closed one. After the conclusion is added, the check passes. | 1 |
| Absence is not a no | Is Kyle an only child? | — | Not known. Nothing states or concludes a sibling of Kyle, and nothing follows from a fact being absent. | Yes, of the rows in hand: Kyle has no parent row, so a count of his siblings is 0. | A count over the rows in hand answers for the data, not for the world. The ontology never turns "not stated" into "false". | 2 |
| A new grade replaces the old one | What if Stan is put in grade 6? | [{"op": "insert", "table": "GradeLevelRecords", "values": {"GradeLevelRecordId": "Stan\|hasGradeLevel\|case-6", "Individual": "Stan", "GradeLevel": 6, "StatedSeq": 999, "IsOn": true, "Reasoning": "south-park"}}] | Stan has grade 6, and his earlier grade is no longer stated: the town writes a person's latest grade only (the model says so). That choice is made when the town is written out; the reasoner itself only adds. | One current grade per person, so the check passes. | Which value is current is a policy of the data you keep, applied before anything is reasoned over. Inside the ontology nothing is ever taken back, and one current value stays a check (sh:maxCount 1), never an OWL axiom. | 3 |

</details>

## 2 Types de faits

- un **individual** peut référencer un **portrait**
- un **parenthood** référence exactement un **individual**
- un **marriage** référence exactement un **individual**
- un **friendship** référence exactement un **individual**
- un **enrollment** référence exactement un **individual**
- un **grandparenthood** référence exactement un **parenthood**
- un **ancestry** référence exactement un **individual**
- un **ancestry path** référence exactement un **ancestry**
- un **grade level record** référence exactement un **individual**
- un **role record** référence exactement un **individual**
- une **street feature** peut référencer un **street feature group**
- un **vocabulary link** référence exactement un **vocabulary**

## 3 Règles opératives

_Les règles opératives énoncent ce que le métier **oblige**, **interdit** ou
conseille (**devrait**). Les règles structurelles proviennent des champs obligatoires et
des clés étrangères ; les règles sémantiques proviennent de la table Constraints, chacune
s'appuyant sur un booléen déjà calculé (référencé DR-N dans les règles définitionnelles)._

### Contraintes structurelles (issues du schéma)

- Un reasoning **doit** avoir un label; un big school min size; et un street speed, et consigner si il est on; si il est on; si il est on; si il est on; si il est on; si il est on; si il est on; si il est on; si il est on; si il est on; si il est on; si il est on; si il est on; si il est closed; si il est on; si il est on; si il est on; si il est on; si il est on; si il est on; si il est on; et si il est on.
- Un portrait **doit** avoir un display name; un page; un image; et un sort order.
- Un individual **doit** référencer exactement un reasoning.
- Un individual **doit** avoir un label et un sort order, et consigner si il est un asserted person; si il est un asserted school; et si il est un asserted student.
- Un parenthood **doit** référencer exactement un reasoning.
- Un parenthood **doit** référencer exactement un individual comme son parent.
- Un parenthood **doit** référencer exactement un individual comme son child.
- Un parenthood **doit** consigner si il est un stated as parent of et si il est un stated as child of.
- Un marriage **doit** référencer exactement un reasoning.
- Un marriage **doit** référencer exactement un individual comme son partner a.
- Un marriage **doit** référencer exactement un individual comme son partner b.
- Un friendship **doit** référencer exactement un reasoning.
- Un friendship **doit** référencer exactement un individual comme son friend a.
- Un friendship **doit** référencer exactement un individual comme son friend b.
- Un enrollment **doit** référencer exactement un reasoning.
- Un enrollment **doit** référencer exactement un individual comme son student.
- Un enrollment **doit** référencer exactement un individual comme son school.
- Un grandparenthood **doit** référencer exactement un reasoning.
- Un grandparenthood **doit** référencer exactement un parenthood comme son upper link.
- Un grandparenthood **doit** référencer exactement un parenthood comme son lower link.
- Un grandparenthood **doit** avoir un path number.
- Un ancestry **doit** référencer exactement un reasoning.
- Un ancestry **doit** référencer exactement un individual comme son ancestor.
- Un ancestry **doit** référencer exactement un individual comme son descendant.
- Un ancestry **doit** avoir un pair number, et consigner si il est stated.
- Un ancestry path **doit** référencer exactement un reasoning.
- Un ancestry path **doit** référencer exactement un ancestry comme son upper.
- Un ancestry path **doit** référencer exactement un ancestry comme son lower.
- Un ancestry path **doit** référencer exactement un ancestry comme son whole.
- Un ancestry path **doit** avoir un path number.
- Un grade level record **doit** référencer exactement un reasoning.
- Un grade level record **doit** référencer exactement un individual.
- Un grade level record **doit** avoir un grade level et un stated seq, et consigner si il est on.
- Un role record **doit** référencer exactement un reasoning.
- Un role record **doit** référencer exactement un individual.
- Un role record **doit** avoir un role et un stated seq, et consigner si il est on.
- Un other fact **doit** référencer exactement un reasoning.
- Un other fact **doit** avoir un subject; un property; un object text; et un stated seq.
- Un other property **doit** référencer exactement un reasoning.
- Un other property **doit** avoir un label; un property kind; et un sort order, et consigner si il a un one current value.
- Une property definition **doit** référencer exactement un reasoning.
- Une property definition **doit** avoir un label et un sort order, et consigner si il est defined.
- Un pick group **doit** avoir un label; une description; et un sort order.
- Un pick link **doit** avoir un from pick; une relation; et un to pick, et consigner si il est required.
- Une street feature **doit** référencer exactement un reasoning.
- Une street feature **doit** avoir un label; une description; un switch field; et un sort order.
- Un street feature group **doit** avoir un label; une description; et un sort order.
- Un fact pattern **doit** avoir un kind; un table name; et un sort order, et consigner si il est une addition.
- Un page text **doit** avoir un text.
- Un vocabulary **doit** avoir un label; un namespace; et un sort order, et consigner si il est omits ontology header; si il est omits labels; et si il est omits individual declarations.
- Un vocabulary link **doit** référencer exactement un vocabulary.
- Un vocabulary link **doit** avoir une relation; un local name; et un sort order.

## 4 Règles définitionnelles

_Tous les énoncés expriment des vérités du domaine métier ; ce ne sont ni des procédures
ni des impératifs. « si et seulement si » est évité au profit de « seulement si », afin
qu'une nécessité unidirectionnelle ne soit pas confondue avec une équivalence. Une puce
**⚠︎ mécanique** signale une règle dont la formulation déterministe est fidèle mais
lourde — un signal pour une reformulation optionnelle, pas un défaut._

| ID | Règle déclarative |
|----|------------------|
| **DR-1 Name** | Un reasoning : name est identique à label. |
| **DR-2 Count of People** | Un reasoning : count of people est le nombre de individuals du reasoning qui sont person. |
| **DR-3 Count of Schools** | Un reasoning : count of schools est le nombre de individuals du reasoning qui sont school. |
| **DR-4 Count of Stated Parent of** | Un reasoning : count of stated parent of est le nombre de parenthoods du reasoning qui sont stated as parent of. |
| **DR-5 Count of Stated Child of** | Un reasoning : count of stated child of est le nombre de parenthoods du reasoning qui sont stated as child of. |
| **DR-6 Count of Stated Marriages** | Un reasoning : count of stated marriages est le nombre de marriages liés à le reasoning. |
| **DR-7 Count of Stated Friendships** | Un reasoning : count of stated friendships est le nombre de friendships liés à le reasoning. |
| **DR-8 Count of Stated Enrollments** | Un reasoning : count of stated enrollments est le nombre de enrollments liés à le reasoning. |
| **DR-9 Count of Stated Individual Facts** | Un reasoning : count of stated individual facts est le total de stated fact count sur les individuals liés à le reasoning. |
| **DR-10 Count of Current Grade Levels** | Un reasoning : count of current grade levels est le nombre de grade level records du reasoning qui sont current. |
| **DR-11 Count of Current Roles** | Un reasoning : count of current roles est le nombre de role records du reasoning qui sont current. |
| **DR-12 Count of Other Facts** | Un reasoning : count of other facts est le nombre de other facts liés à le reasoning. |
| **DR-13 Count of Stated Ancestries** | Un reasoning : count of stated ancestries est le nombre de ancestries du reasoning qui sont stated. |
| **DR-14 Count of Stated Facts** | Un reasoning : count of stated facts est calculé comme le count of stated parent of plus le count of stated child of plus le count of stated marriages plus le count of stated friendships plus le count of stated enrollments plus le count of stated ancestries plus le count of stated individual facts plus le count of current grade levels plus le count of current roles plus le count of other facts. |
| **DR-15 Count of Child of Conclusions** | Un reasoning : count of child of conclusions est le nombre de parenthoods du reasoning qui sont child of is concluded. |
| **DR-16 Count of Parent of Conclusions** | Un reasoning : count of parent of conclusions est le nombre de parenthoods du reasoning qui sont parent of is concluded. |
| **DR-17 Count of Mirrored Marriages** | Un reasoning : count of mirrored marriages est le nombre de marriages du reasoning qui sont mirror is concluded. |
| **DR-18 Count of Mirrored Friendships** | Un reasoning : count of mirrored friendships est le nombre de friendships du reasoning qui sont mirror is concluded. |
| **DR-19 Count of Mirrored Other Facts** | Un reasoning : count of mirrored other facts est le nombre de other facts du reasoning qui sont mirror is concluded. |
| **DR-20 Count of Grandparent Conclusions** | Un reasoning : count of grandparent conclusions est le nombre de grandparenthoods du reasoning qui sont concluded. |
| **DR-21 Count of Person Conclusions** | Un reasoning : count of person conclusions est le nombre de individuals du reasoning qui sont person concluded. |
| **DR-22 Count of Student Conclusions** | Un reasoning : count of student conclusions est le nombre de individuals du reasoning qui sont student concluded. |
| **DR-23 Count of School Conclusions** | Un reasoning : count of school conclusions est le nombre de individuals du reasoning qui sont school concluded. |
| **DR-24 Count of Ancestors From Parenthoods** | Un reasoning : count of ancestors from parenthoods est le nombre de ancestries du reasoning qui sont concluded from parenthood. |
| **DR-25 Count of Ancestors Through Others** | Un reasoning : count of ancestors through others est le nombre de ancestries du reasoning qui sont concluded through others. |
| **DR-26 Count of Conclusions** | Un reasoning : count of conclusions est calculé comme le count of child of conclusions plus le count of parent of conclusions plus le count of mirrored marriages plus le count of mirrored friendships plus le count of grandparent conclusions plus le count of ancestors from parenthoods plus le count of ancestors through others plus le count of person conclusions plus le count of student conclusions plus le count of school conclusions plus le count of mirrored other facts. |
| **DR-27 Count of Contradictions** | Un reasoning : count of contradictions est le nombre de parenthoods du reasoning qui sont contradiction. |
| **DR-28 Count of Person Schools** | Un reasoning : count of person schools est le nombre de individuals du reasoning qui sont person and school. |
| **DR-29 Count of Axiom Violations** | Un reasoning : count of axiom violations est calculé comme le count of self parenthoods plus le count of reversed parenthoods plus le count of self marriages plus le count of self friendships plus le count of person schools. |
| **DR-30 Count of Self Friendships** | Un reasoning : count of self friendships est le nombre de friendships du reasoning qui sont self link. |
| **DR-31 Count of Self Marriages** | Un reasoning : count of self marriages est le nombre de marriages du reasoning qui sont self link. |
| **DR-32 Count of Reversed Parenthoods** | Un reasoning : count of reversed parenthoods est le nombre de parenthoods du reasoning qui sont reversed. |
| **DR-33 Count of Self Parenthoods** | Un reasoning : count of self parenthoods est le nombre de parenthoods du reasoning qui sont self link. |
| **DR-34 Count of Big Schools** | Un reasoning : count of big schools est le nombre de individuals du reasoning qui sont big school. |
| **DR-35 Is Consistent** | Un reasoning est considéré comme consistent si tout ce qui suit est vrai : le count of contradictions est 0 et le count of axiom violations est 0. |
| **DR-36 Count of Pending Ancestries** | Un reasoning : count of pending ancestries est le nombre de ancestries du reasoning qui sont pending. |
| **DR-37 Count of Defined Grandparent** | Un reasoning : count of defined grandparent est le total de grandparent defined unit sur les property definitions liés à le reasoning. |
| **DR-38 Grandparent is Defined** | Un reasoning est marqué comme grandparent is defined si le count of defined grandparent est supérieur à 0. |
| **DR-39 Count of Defined Ancestor** | Un reasoning : count of defined ancestor est le total de ancestor defined unit sur les property definitions liés à le reasoning. |
| **DR-40 Ancestor is Defined** | Un reasoning est marqué comme ancestor is defined si le count of defined ancestor est supérieur à 0. |
| **DR-41 Is Complete** | Un reasoning est considéré comme un complete si le count of pending ancestries est 0. |
| **DR-42 Summary** | Un reasoning : summary est calculé comme le count of stated facts, suivi de « stated facts, », suivi de le count of conclusions, suivi de « conclusions, », suivi de le count of contradictions, suivi de « contradictions ». |
| **DR-43 Name** | Un portrait : name est identique à display name. |
| **DR-44 Name** | Un individual : name est identique à label. |
| **DR-45 Portrait Image** | Un individual : portrait image — repris du portrait lié. |
| **DR-46 Portrait Name** | Un individual : portrait name est le display name du portrait lié. |
| **DR-47 Portrait Page** | Un individual : portrait page — repris du portrait lié. |
| **DR-48 Symmetric is on** | Un individual : symmetric is on est vrai lorsque le reasoning lié est on. |
| **DR-49 Domain Range is on** | Un individual : domain range is on est vrai lorsque le reasoning lié est on. |
| **DR-50 Subclass is on** | Un individual : subclass is on est vrai lorsque le reasoning lié est on. |
| **DR-51 Has Age** | Un individual est considéré comme disposant de un age si l'age a une valeur. |
| **DR-52 Stated Fact Count** | Un individual : stated fact count est calculé comme le nombre des conditions suivantes qui sont remplies : l'indicateur « asserted person » est activé; l'indicateur « asserted student » est activé; l'indicateur « asserted school » est activé; et l'indicateur « age » est activé. |
| **DR-53 Count of Grade Level Records** | Un individual : count of grade level records est le nombre de grade level records liés à l'individual. |
| **DR-54 Latest Grade Level Seq** | Un individual : latest grade level seq est la plus grande valeur de stated seq sur les grade level records liés à l'individual. |
| **DR-55 Latest Grade Level Record** | Le champ « latest grade level record » de l'individual est déterminé selon la priorité suivante :<br>1. l'individual ID, suivi de « |hasGradeLevel| », suivi de le latest grade level seq, si le count of grade level records est supérieur à 0 ;<br>2. dans tous les autres cas, une chaîne vide. |
| **DR-56 Has Grade Level** | Un individual : has grade level est vrai lorsque le latest grade level record lié est on. |
| **DR-57 Current Grade Level Record** | Le champ « current grade level record » de l'individual est déterminé selon la priorité suivante :<br>1. le latest grade level record, si l'indicateur « grade level » est activé ;<br>2. dans tous les autres cas, une chaîne vide. |
| **DR-58 Grade Level** | Un individual : grade level — repris du current grade level record lié. |
| **DR-59 Count of Role Records** | Un individual : count of role records est le nombre de role records liés à l'individual. |
| **DR-60 Latest Role Seq** | Un individual : latest role seq est la plus grande valeur de stated seq sur les role records liés à l'individual. |
| **DR-61 Latest Role Record** | Le champ « latest role record » de l'individual est déterminé selon la priorité suivante :<br>1. l'individual ID, suivi de « |hasRole| », suivi de le latest role seq, si le count of role records est supérieur à 0 ;<br>2. dans tous les autres cas, une chaîne vide. |
| **DR-62 Has Role** | Un individual : has role est vrai lorsque le latest role record lié est on. |
| **DR-63 Current Role Record** | Le champ « current role record » de l'individual est déterminé selon la priorité suivante :<br>1. le latest role record, si l'indicateur « role » est activé ;<br>2. dans tous les autres cas, une chaîne vide. |
| **DR-64 Role** | Un individual : role — repris du current role record lié. |
| **DR-65 School Count** | Un individual : school count est le nombre de enrollments liés à l'individual. |
| **DR-66 Student Count** | Un individual : student count est le nombre de enrollments liés à l'individual. |
| **DR-67 Has Student Evidence** | Un individual est considéré comme disposant de une student evidence si au moins une des conditions suivantes est vraie : le school count est supérieur à 0; l'indicateur « grade level » est activé; ou l'indicateur « role » est activé. |
| **DR-68 Is Student by Domain** | Un individual est considéré comme un student by domain si tout ce qui suit est vrai : l'indicateur « domain range is on » est activé et l'indicateur « student evidence » est activé. |
| **DR-69 Is Student** | Un individual est considéré comme un student si au moins une des conditions suivantes est vraie : l'indicateur « asserted student » est activé ou l'indicateur « student by domain » est activé. |
| **DR-70 Is Student Concluded** | Un individual est considéré comme student concluded si tout ce qui suit est vrai : l'indicateur « student by domain » est activé et l'indicateur « asserted student » n'est pas activé. |
| **DR-71 Is Person by Subclass** | Un individual est considéré comme un person by subclass si tout ce qui suit est vrai : l'indicateur « subclass is on » est activé et l'indicateur « student » est activé. |
| **DR-72 Is Person** | Un individual est considéré comme un person si au moins une des conditions suivantes est vraie : l'indicateur « asserted person » est activé ou l'indicateur « person by subclass » est activé. |
| **DR-73 Is Person Concluded** | Un individual est considéré comme person concluded si tout ce qui suit est vrai : l'indicateur « person by subclass » est activé et l'indicateur « asserted person » n'est pas activé. |
| **DR-74 Is School by Range** | Un individual est considéré comme un school by range si tout ce qui suit est vrai : l'indicateur « domain range is on » est activé et le student count est supérieur à 0. |
| **DR-75 Is School** | Un individual est considéré comme un school si au moins une des conditions suivantes est vraie : l'indicateur « asserted school » est activé ou l'indicateur « school by range » est activé. |
| **DR-76 Is School Concluded** | Un individual est considéré comme school concluded si tout ce qui suit est vrai : l'indicateur « school by range » est activé et l'indicateur « asserted school » n'est pas activé. |
| **DR-77 Classes** | Le champ « classes » de l'individual est déterminé selon la priorité suivante :<br>1. « Person, Student, School » si l'indicateur « school » est activé, dans tous les autres cas « Person, Student » si l'indicateur « student » est activé, dans tous les autres cas « Person, School » si l'indicateur « school » est activé, dans tous les autres cas « Person », si l'indicateur « person » est activé ;<br>2. « Student, School » si l'indicateur « school » est activé, dans tous les autres cas « Student », si l'indicateur « student » est activé ;<br>3. « School », si l'indicateur « school » est activé ;<br>4. dans tous les autres cas, une chaîne vide. |
| **DR-78 Child Count** | Un individual : child count est le nombre de parenthoods de l'individual qui sont parent of holds. |
| **DR-79 Parent Count** | Un individual : parent count est le nombre de parenthoods de l'individual qui sont child of holds. |
| **DR-80 Grandchild Count** | Un individual : grandchild count est le nombre de grandparenthoods de l'individual qui sont concluded. |
| **DR-81 Grandparent Count** | Un individual : grandparent count est le nombre de grandparenthoods de l'individual qui sont concluded. |
| **DR-82 Descendant Count** | Un individual : descendant count est le nombre de ancestries de l'individual qui satisfont : . |
| **DR-83 Ancestor Count** | Un individual : ancestor count est le nombre de ancestries de l'individual qui satisfont : . |
| **DR-84 Stated Spouse Count** | Un individual : stated spouse count est le nombre de marriages liés à l'individual. |
| **DR-85 Mirrored Spouse Count** | Un individual : mirrored spouse count est le nombre de marriages de l'individual qui sont mirror is concluded. |
| **DR-86 Spouse Count** | Un individual : spouse count est calculé comme le stated spouse count plus le mirrored spouse count. |
| **DR-87 Stated Friend Count** | Un individual : stated friend count est le nombre de friendships liés à l'individual. |
| **DR-88 Mirrored Friend Count** | Un individual : mirrored friend count est le nombre de friendships de l'individual qui sont mirror is concluded. |
| **DR-89 Friend Count** | Un individual : friend count est calculé comme le stated friend count plus le mirrored friend count. |
| **DR-90 Big School Min Size** | Un individual : big school min size — repris du reasoning lié. |
| **DR-91 Is Big School** | Un individual est considéré comme un big school si tout ce qui suit est vrai : l'indicateur « school » est activé et le student count est au moins le big school min size. |
| **DR-92 Is Empty Building** | Un individual est considéré comme empty building si tout ce qui suit est vrai : l'indicateur « school » est activé et le student count est 0. |
| **DR-93 Big School Enrollment Count** | Un individual : big school enrollment count est le nombre de enrollments de l'individual qui sont school is big. |
| **DR-94 Attends Big School** | Un individual est considéré comme satisfaisant : big school si le big school enrollment count est supérieur à 0. |
| **DR-95 Is Person and School** | Un individual est considéré comme un person and school si tout ce qui suit est vrai : au moins une des conditions suivantes est vraie : l'indicateur « person » est activé ou l'indicateur « student » est activé et l'indicateur « school » est activé. |
| **DR-96 Name** | Un parenthood : name est calculé comme le parent label, suivi de « is parent of », suivi de le child label. |
| **DR-97 Parent Label** | Un parenthood : parent label — repris du parent lié. |
| **DR-98 Child Label** | Un parenthood : child label — repris du child lié. |
| **DR-99 Inverse is on** | Un parenthood : inverse is on est vrai lorsque le reasoning lié est on. |
| **DR-100 Symmetric is on** | Un parenthood : symmetric is on est vrai lorsque le reasoning lié est on. |
| **DR-101 Disjoint is on** | Un parenthood : disjoint is on est vrai lorsque le reasoning lié est on. |
| **DR-102 Parent of Holds** | Un parenthood est marqué comme parent of holds si au moins une des conditions suivantes est vraie : l'indicateur « stated as parent of » est activé ou tout ce qui suit est vrai : l'indicateur « inverse is on » est activé et l'indicateur « stated as child of » est activé. |
| **DR-103 Child of Holds** | Un parenthood est marqué comme child of holds si au moins une des conditions suivantes est vraie : l'indicateur « stated as child of » est activé ou tout ce qui suit est vrai : l'indicateur « inverse is on » est activé et l'indicateur « stated as parent of » est activé. |
| **DR-104 Parent of is Concluded** | Un parenthood est marqué comme parent of is concluded si tout ce qui suit est vrai : l'indicateur « parent of holds » est activé et l'indicateur « stated as parent of » n'est pas activé. |
| **DR-105 Child of is Concluded** | Un parenthood est marqué comme child of is concluded si tout ce qui suit est vrai : l'indicateur « child of holds » est activé et l'indicateur « stated as child of » n'est pas activé. |
| **DR-106 Parent Child Key** | Un parenthood : parent child key est calculé comme le parent, suivi de « | », suivi de le child. |
| **DR-107 Child Parent Key** | Un parenthood : child parent key est calculé comme le child, suivi de « | », suivi de le parent. |
| **DR-108 Spouse As Stated Count** | Un parenthood : spouse as stated count est le nombre de marriages liés à le parenthood. |
| **DR-109 Spouse As Mirrored Count** | Un parenthood : spouse as mirrored count est le nombre de marriages liés à le parenthood. |
| **DR-110 Parent is Spouse of Child** | Un parenthood est marqué comme parent is spouse of child si au moins une des conditions suivantes est vraie : le spouse as stated count est supérieur à 0 ou tout ce qui suit est vrai : l'indicateur « symmetric is on » est activé et le spouse as mirrored count est supérieur à 0. |
| **DR-111 Is Contradiction** | Un parenthood est considéré comme une contradiction si tout ce qui suit est vrai : l'indicateur « disjoint is on » est activé; l'indicateur « parent of holds » est activé; et l'indicateur « parent is spouse of child » est activé. |
| **DR-112 Is Self Link** | Un parenthood est considéré comme un self link si tout ce qui suit est vrai : l'indicateur « parent of holds » est activé et le parent est le child. |
| **DR-113 Reverse Row Count** | Un parenthood : reverse row count est le nombre de parenthoods du parenthood qui sont parent of holds. |
| **DR-114 Is Reversed** | Un parenthood est considéré comme reversed si tout ce qui suit est vrai : l'indicateur « parent of holds » est activé; le reverse row count est supérieur à 0; et le parent n'est pas le child. |
| **DR-115 Name** | Un marriage : name est calculé comme le partner a label, suivi de « is spouse of », suivi de le partner b label. |
| **DR-116 Partner a Label** | Un marriage : partner a label — repris du partner a lié. |
| **DR-117 Partner B Label** | Un marriage : partner b label — repris du partner b lié. |
| **DR-118 Symmetric is on** | Un marriage : symmetric is on est vrai lorsque le reasoning lié est on. |
| **DR-119 Pair Key** | Un marriage : pair key est calculé comme le partner a, suivi de « | », suivi de le partner b. |
| **DR-120 Reverse Key** | Un marriage : reverse key est calculé comme le partner b, suivi de « | », suivi de le partner a. |
| **DR-121 Reverse Stated Count** | Un marriage : reverse stated count est le nombre de marriages liés à le marriage. |
| **DR-122 Reverse is Stated** | Un marriage est marqué comme reverse is stated si le reverse stated count est supérieur à 0. |
| **DR-123 Mirror is Concluded** | Un marriage est marqué comme mirror is concluded si tout ce qui suit est vrai : l'indicateur « symmetric is on » est activé et l'indicateur « reverse is stated » n'est pas activé. |
| **DR-124 Is Self Link** | Un marriage est considéré comme un self link si le partner a est le partner b. |
| **DR-125 Name** | Un friendship : name est calculé comme le friend a label, suivi de « is friend of », suivi de le friend b label. |
| **DR-126 Friend a Label** | Un friendship : friend a label — repris du friend a lié. |
| **DR-127 Friend B Label** | Un friendship : friend b label — repris du friend b lié. |
| **DR-128 Symmetric is on** | Un friendship : symmetric is on est vrai lorsque le reasoning lié est on. |
| **DR-129 Pair Key** | Un friendship : pair key est calculé comme le friend a, suivi de « | », suivi de le friend b. |
| **DR-130 Reverse Key** | Un friendship : reverse key est calculé comme le friend b, suivi de « | », suivi de le friend a. |
| **DR-131 Reverse Stated Count** | Un friendship : reverse stated count est le nombre de friendships liés à le friendship. |
| **DR-132 Reverse is Stated** | Un friendship est marqué comme reverse is stated si le reverse stated count est supérieur à 0. |
| **DR-133 Mirror is Concluded** | Un friendship est marqué comme mirror is concluded si tout ce qui suit est vrai : l'indicateur « symmetric is on » est activé et l'indicateur « reverse is stated » n'est pas activé. |
| **DR-134 Is Self Link** | Un friendship est considéré comme un self link si le friend a est le friend b. |
| **DR-135 Name** | Un enrollment : name est calculé comme le student label, suivi de « attends », suivi de le school label. |
| **DR-136 Student Label** | Un enrollment : student label — repris du student lié. |
| **DR-137 School Label** | Un enrollment : school label — repris du school lié. |
| **DR-138 School is Big** | Un enrollment : school is big est vrai lorsque le school lié est un big school. |
| **DR-139 Name** | Le champ « name » du grandparenthood est déterminé selon la priorité suivante :<br>1. le grandparent label, suivi de « is grandparent of », suivi de le grandchild label, si l'indicateur « links » est activé ;<br>2. dans tous les autres cas, « ( », suivi de l'upper link, suivi de « does not lead to », suivi de le lower link, suivi de « ) ». |
| **DR-140 Grandparent** | Un grandparenthood : grandparent — repris du upper link lié. |
| **DR-141 Upper Child** | Un grandparenthood : upper child — repris du upper link lié. |
| **DR-142 Lower Parent** | Un grandparenthood : lower parent — repris du lower link lié. |
| **DR-143 Grandchild** | Un grandparenthood : grandchild — repris du lower link lié. |
| **DR-144 Grandparent Label** | Un grandparenthood : grandparent label — repris du upper link lié. |
| **DR-145 Grandchild Label** | Un grandparenthood : grandchild label — repris du lower link lié. |
| **DR-146 Upper Holds** | Un grandparenthood : upper holds est vrai lorsque le upper link lié est parent of holds. |
| **DR-147 Lower Holds** | Un grandparenthood : lower holds est vrai lorsque le lower link lié est parent of holds. |
| **DR-148 Links** | Un grandparenthood est considéré comme satisfaisant : si tout ce qui suit est vrai : l'upper child est le lower parent et le grandparent n'est pas le grandchild. |
| **DR-149 Chain is on** | Un grandparenthood : chain is on est vrai lorsque le reasoning lié est on. |
| **DR-150 Grandparent is Defined** | Un grandparenthood : grandparent is defined est vrai lorsque le reasoning lié est defined. |
| **DR-151 Holds** | Un grandparenthood est considéré comme satisfaisant : si tout ce qui suit est vrai : l'indicateur « links » est activé; l'indicateur « chain is on » est activé; l'indicateur « grandparent is defined » est activé; l'indicateur « upper holds » est activé; et l'indicateur « lower holds » est activé. |
| **DR-152 Holds Unit** | Le champ « holds unit » du grandparenthood est déterminé selon la priorité suivante :<br>1. 1, si l'indicateur « holds » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-153 Pair Key** | Le champ « pair key » du grandparenthood est déterminé selon la priorité suivante :<br>1. le grandparent, suivi de « |isGrandparentOf| », suivi de le grandchild, si l'indicateur « links » est activé ;<br>2. dans tous les autres cas, une chaîne vide. |
| **DR-154 First Holding Path** | Un grandparenthood : first holding path est la plus petite valeur de path number sur les grandparenthoods du grandparenthood qui satisfont : unit. |
| **DR-155 Is Concluded** | Un grandparenthood est considéré comme concluded si tout ce qui suit est vrai : l'indicateur « holds » est activé et le path number est le first holding path. |
| **DR-156 Name** | Un ancestry : name est calculé comme l'ancestor label, suivi de « is ancestor of », suivi de le descendant label. |
| **DR-157 Ancestor Label** | Un ancestry : ancestor label — repris du ancestor lié. |
| **DR-158 Descendant Label** | Un ancestry : descendant label — repris du descendant lié. |
| **DR-159 Subproperty is on** | Un ancestry : subproperty is on est vrai lorsque le reasoning lié est on. |
| **DR-160 Ancestor is Defined** | Un ancestry : ancestor is defined est vrai lorsque le reasoning lié est defined. |
| **DR-161 Pair Key** | Un ancestry : pair key est calculé comme l'ancestor, suivi de « | », suivi de le descendant. |
| **DR-162 Holding Parenthood Count** | Un ancestry : holding parenthood count est le nombre de parenthoods de l'ancestry qui sont parent of holds. |
| **DR-163 Follows From Parenthood** | Un ancestry est considéré comme satisfaisant : from parenthood si tout ce qui suit est vrai : l'indicateur « subproperty is on » est activé; l'indicateur « ancestor is defined » est activé; et l'holding parenthood count est supérieur à 0. |
| **DR-164 Holds Directly** | Un ancestry est considéré comme satisfaisant : directly si au moins une des conditions suivantes est vraie : l'indicateur « stated » est activé ou l'indicateur « follows from parenthood » est activé. |
| **DR-165 Count of Paths in Round1** | Un ancestry : count of paths in round1 est le total de fires in round1 unit sur les ancestry paths liés à l'ancestry. |
| **DR-166 Holds After Round1** | Un ancestry est considéré comme satisfaisant : after round1 si au moins une des conditions suivantes est vraie : l'indicateur « holds directly » est activé ou le count of paths in round1 est supérieur à 0. |
| **DR-167 Count of Paths in Round2** | Un ancestry : count of paths in round2 est le total de fires in round2 unit sur les ancestry paths liés à l'ancestry. |
| **DR-168 Holds After Round2** | Un ancestry est considéré comme satisfaisant : after round2 si au moins une des conditions suivantes est vraie : l'indicateur « holds after round1 » est activé ou le count of paths in round2 est supérieur à 0. |
| **DR-169 Count of Paths in Round3** | Un ancestry : count of paths in round3 est le total de fires in round3 unit sur les ancestry paths liés à l'ancestry. |
| **DR-170 Holds After Round3** | Un ancestry est considéré comme satisfaisant : after round3 si au moins une des conditions suivantes est vraie : l'indicateur « holds after round2 » est activé ou le count of paths in round3 est supérieur à 0. |
| **DR-171 Holds** | Un ancestry est considéré comme satisfaisant : seulement si l'ancestry est considéré comme satisfaisant : after round3. |
| **DR-172 Is Concluded** | Un ancestry est considéré comme concluded si tout ce qui suit est vrai : l'indicateur « holds » est activé et l'indicateur « stated » n'est pas activé. |
| **DR-173 Is Concluded From Parenthood** | Un ancestry est considéré comme un concluded from parenthood si tout ce qui suit est vrai : l'indicateur « concluded » est activé et l'indicateur « follows from parenthood » est activé. |
| **DR-174 Is Concluded Through Others** | Un ancestry est considéré comme un concluded through others si tout ce qui suit est vrai : l'indicateur « concluded » est activé et l'indicateur « follows from parenthood » n'est pas activé. |
| **DR-175 Count of Pending Paths** | Un ancestry : count of pending paths est le total de pending unit sur les ancestry paths liés à l'ancestry. |
| **DR-176 Is Pending** | Un ancestry est considéré comme pending si le count of pending paths est supérieur à 0. |
| **DR-177 Name** | Un ancestry path : name est calculé comme l'ancestor label, suivi de « is ancestor of », suivi de le descendant label, suivi de « through », suivi de le middle label. |
| **DR-178 Ancestor Label** | Un ancestry path : ancestor label — repris du upper lié. |
| **DR-179 Middle Label** | Un ancestry path : middle label est le descendant label du upper lié. |
| **DR-180 Descendant Label** | Un ancestry path : descendant label — repris du lower lié. |
| **DR-181 Transitive is on** | Un ancestry path : transitive is on est vrai lorsque le reasoning lié est on. |
| **DR-182 Upper Holds Directly** | Un ancestry path : upper holds directly est vrai lorsque le upper lié est holds directly. |
| **DR-183 Lower Holds Directly** | Un ancestry path : lower holds directly est vrai lorsque le lower lié est holds directly. |
| **DR-184 Upper Holds After Round1** | Un ancestry path : upper holds after round1 est vrai lorsque le upper lié est holds after round1. |
| **DR-185 Lower Holds After Round1** | Un ancestry path : lower holds after round1 est vrai lorsque le lower lié est holds after round1. |
| **DR-186 Upper Holds After Round2** | Un ancestry path : upper holds after round2 est vrai lorsque le upper lié est holds after round2. |
| **DR-187 Lower Holds After Round2** | Un ancestry path : lower holds after round2 est vrai lorsque le lower lié est holds after round2. |
| **DR-188 Upper Holds** | Un ancestry path : upper holds est vrai lorsque le upper lié est holds. |
| **DR-189 Lower Holds** | Un ancestry path : lower holds est vrai lorsque le lower lié est holds. |
| **DR-190 Whole Holds** | Un ancestry path : whole holds est vrai lorsque le whole lié est holds. |
| **DR-191 Fires in Round1 Unit** | Le champ « fires in round1 unit » de l'ancestry path est déterminé selon la priorité suivante :<br>1. 1, si tout ce qui suit est vrai : l'indicateur « transitive is on » est activé; l'indicateur « upper holds directly » est activé; et l'indicateur « lower holds directly » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-192 Fires in Round2 Unit** | Le champ « fires in round2 unit » de l'ancestry path est déterminé selon la priorité suivante :<br>1. 1, si tout ce qui suit est vrai : l'indicateur « transitive is on » est activé; l'indicateur « upper holds after round1 » est activé; et l'indicateur « lower holds after round1 » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-193 Fires in Round3 Unit** | Le champ « fires in round3 unit » de l'ancestry path est déterminé selon la priorité suivante :<br>1. 1, si tout ce qui suit est vrai : l'indicateur « transitive is on » est activé; l'indicateur « upper holds after round2 » est activé; et l'indicateur « lower holds after round2 » est activé ;<br>2. dans tous les autres cas, 0. |
| **DR-194 Pending Unit** | Le champ « pending unit » de l'ancestry path est déterminé selon la priorité suivante :<br>1. 1, si tout ce qui suit est vrai : l'indicateur « transitive is on » est activé; l'indicateur « upper holds » est activé; l'indicateur « lower holds » est activé; et l'indicateur « whole holds » n'est pas activé ;<br>2. dans tous les autres cas, 0. |
| **DR-195 Name** | Un grade level record : name est calculé comme l'individual label, suivi de « has grade level », suivi de le grade level. |
| **DR-196 Individual Label** | Un grade level record : individual label — repris du individual lié. |
| **DR-197 Individual Latest Seq** | Un grade level record : individual latest seq est le latest grade level seq du individual lié. |
| **DR-198 Is Current** | Un grade level record est considéré comme current si tout ce qui suit est vrai : l'indicateur « on » est activé et le stated seq est l'individual latest seq. |
| **DR-199 Name** | Un role record : name est calculé comme l'individual label, suivi de « has role », suivi de le role. |
| **DR-200 Individual Label** | Un role record : individual label — repris du individual lié. |
| **DR-201 Individual Latest Seq** | Un role record : individual latest seq est le latest role seq du individual lié. |
| **DR-202 Is Current** | Un role record est considéré comme current si tout ce qui suit est vrai : l'indicateur « on » est activé et le stated seq est l'individual latest seq. |
| **DR-203 Name** | Un other fact : name est calculé comme le subject, suivi de une espace, suivi de le property, suivi de une espace, suivi de l'object text. |
| **DR-204 Symmetric is on** | Un other fact : symmetric is on est vrai lorsque le reasoning lié est on. |
| **DR-205 Property is Symmetric** | Un other fact : property is symmetric est vrai lorsque le property lié est symmetric. |
| **DR-206 Property is Individual** | Un other fact : property is individual est vrai lorsque le property lié est un individual. |
| **DR-207 Pair Key** | Un other fact : pair key est calculé comme le property, suivi de « | », suivi de le subject, suivi de « | », suivi de l'object text. |
| **DR-208 Reverse Key** | Un other fact : reverse key est calculé comme le property, suivi de « | », suivi de l'object text, suivi de « | », suivi de le subject. |
| **DR-209 Reverse Stated Count** | Un other fact : reverse stated count est le nombre de other facts liés à l'other fact. |
| **DR-210 Reverse is Stated** | Un other fact est marqué comme reverse is stated si le reverse stated count est supérieur à 0. |
| **DR-211 Mirror is Concluded** | Un other fact est marqué comme mirror is concluded si tout ce qui suit est vrai : l'indicateur « symmetric is on » est activé; l'indicateur « property is symmetric » est activé; l'indicateur « property is individual » est activé; et l'indicateur « reverse is stated » n'est pas activé. |
| **DR-212 Name** | Un other property : name est identique à label. |
| **DR-213 Value is Individual** | Un other property est marqué comme value is individual si le property kind est « object ». |
| **DR-214 Count of Stated Facts** | Un other property : count of stated facts est le nombre de other facts liés à l'other property. |
| **DR-215 Name** | Une property definition : name est identique à label. |
| **DR-216 Grandparent Defined Unit** | Le champ « grandparent defined unit » de la property definition est déterminé selon la priorité suivante :<br>1. 1, si tout ce qui suit est vrai : l'indicateur « defined » est activé et le property definition ID est « isGrandparentOf » ;<br>2. dans tous les autres cas, 0. |
| **DR-217 Ancestor Defined Unit** | Le champ « ancestor defined unit » de la property definition est déterminé selon la priorité suivante :<br>1. 1, si tout ce qui suit est vrai : l'indicateur « defined » est activé et le property definition ID est « isAncestorOf » ;<br>2. dans tous les autres cas, 0. |
| **DR-218 Name** | Un pick group : name est identique à label. |
| **DR-219 Name** | Un pick link : name est identique à pick link ID. |
| **DR-220 Name** | Une street feature : name est identique à label. |
| **DR-221 Name** | Un street feature group : name est identique à label. |
| **DR-222 Name** | Un fact pattern : name est identique à fact pattern ID. |
| **DR-223 Name** | Un page text : name est identique à page text ID. |

## 5 Traçabilité vers le schéma

_La colonne expression est la définition de la règle en notation Documentation —
la même logique que stocke le livre de règles, écrite pour un lecteur métier._

| Élément du schéma | Type | Expression |
|----------------|------|------------|
| **Reasoning.Name** | formule | `Label` |
| **Reasoning.CountOfPeople** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfSchools** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedParentOf** | agrégat | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfStatedChildOf** | agrégat | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfStatedMarriages** | agrégat | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfStatedFriendships** | agrégat | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfStatedEnrollments** | agrégat | `Count(Enrollments via Reasoning)` |
| **Reasoning.CountOfStatedIndividualFacts** | agrégat | `Sum(Individuals.StatedFactCount via Reasoning)` |
| **Reasoning.CountOfCurrentGradeLevels** | agrégat | `Count(GradeLevelRecords via Reasoning)` |
| **Reasoning.CountOfCurrentRoles** | agrégat | `Count(RoleRecords via Reasoning)` |
| **Reasoning.CountOfOtherFacts** | agrégat | `Count(OtherFacts via Reasoning)` |
| **Reasoning.CountOfStatedAncestries** | agrégat | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | formule | `CountOfStatedParentOf + CountOfStatedChildOf + CountOfStatedMarriages + CountOfStatedFriendships + CountOfStatedEnrollments + CountOfStatedAncestries + CountOfStatedIndividualFacts + CountOfCurrentGradeLevels + CountOfCurrentRoles + CountOfOtherFacts` |
| **Reasoning.CountOfChildOfConclusions** | agrégat | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfParentOfConclusions** | agrégat | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfMirroredMarriages** | agrégat | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfMirroredFriendships** | agrégat | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfMirroredOtherFacts** | agrégat | `Count(OtherFacts via Reasoning)` |
| **Reasoning.CountOfGrandparentConclusions** | agrégat | `Count(Grandparenthoods via Reasoning)` |
| **Reasoning.CountOfPersonConclusions** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStudentConclusions** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfSchoolConclusions** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfAncestorsFromParenthoods** | agrégat | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfAncestorsThroughOthers** | agrégat | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfConclusions** | formule | `CountOfChildOfConclusions + CountOfParentOfConclusions + CountOfMirroredMarriages + CountOfMirroredFriendships + CountOfGrandparentConclusions + CountOfAncestorsFromParenthoods + CountOfAncestorsThroughOthers + CountOfPersonConclusions + CountOfStudentConclusions + CountOfSchoolConclusions + CountOfMirroredOtherFacts` |
| **Reasoning.CountOfContradictions** | agrégat | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfPersonSchools** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfAxiomViolations** | formule | `CountOfSelfParenthoods + CountOfReversedParenthoods + CountOfSelfMarriages + CountOfSelfFriendships + CountOfPersonSchools` |
| **Reasoning.CountOfSelfFriendships** | agrégat | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfSelfMarriages** | agrégat | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfReversedParenthoods** | agrégat | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfSelfParenthoods** | agrégat | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfBigSchools** | agrégat | `Count(Individuals via Reasoning)` |
| **Reasoning.IsConsistent** | formule | `And(CountOfContradictions = 0, CountOfAxiomViolations = 0)` |
| **Reasoning.CountOfPendingAncestries** | agrégat | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfDefinedGrandparent** | agrégat | `Sum(PropertyDefinitions.GrandparentDefinedUnit via Reasoning)` |
| **Reasoning.GrandparentIsDefined** | formule | `CountOfDefinedGrandparent > 0` |
| **Reasoning.CountOfDefinedAncestor** | agrégat | `Sum(PropertyDefinitions.AncestorDefinedUnit via Reasoning)` |
| **Reasoning.AncestorIsDefined** | formule | `CountOfDefinedAncestor > 0` |
| **Reasoning.IsComplete** | formule | `CountOfPendingAncestries = 0` |
| **Reasoning.Summary** | formule | `Concat(CountOfStatedFacts, " stated facts, ", CountOfConclusions, " conclusions, ", CountOfContradictions, " contradictions")` |
| **Portraits.Name** | formule | `DisplayName` |
| **Individuals.Name** | formule | `Label` |
| **Individuals.PortraitImage** | recherche | `Lookup(Portraits.Image via Portrait)` |
| **Individuals.PortraitName** | recherche | `Lookup(Portraits.DisplayName via Portrait)` |
| **Individuals.PortraitPage** | recherche | `Lookup(Portraits.Page via Portrait)` |
| **Individuals.SymmetricIsOn** | recherche | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Individuals.DomainRangeIsOn** | recherche | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.SubclassIsOn** | recherche | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.HasAge** | formule | `Age <> ""` |
| **Individuals.StatedFactCount** | formule | `If(IsAssertedPerson, 1, 0) + If(IsAssertedStudent, 1, 0) + If(IsAssertedSchool, 1, 0) + If(HasAge, 1, 0)` |
| **Individuals.CountOfGradeLevelRecords** | agrégat | `Count(GradeLevelRecords via Individual)` |
| **Individuals.LatestGradeLevelSeq** | agrégat | `Max(GradeLevelRecords.StatedSeq via Individual)` |
| **Individuals.LatestGradeLevelRecord** | formule | `If(CountOfGradeLevelRecords > 0, Concat(IndividualId, "\|hasGradeLevel\|", LatestGradeLevelSeq), "")` |
| **Individuals.HasGradeLevel** | recherche | `Lookup(GradeLevelRecords.IsOn via LatestGradeLevelRecord)` |
| **Individuals.CurrentGradeLevelRecord** | formule | `If(HasGradeLevel, LatestGradeLevelRecord, "")` |
| **Individuals.GradeLevel** | recherche | `Lookup(GradeLevelRecords.GradeLevel via CurrentGradeLevelRecord)` |
| **Individuals.CountOfRoleRecords** | agrégat | `Count(RoleRecords via Individual)` |
| **Individuals.LatestRoleSeq** | agrégat | `Max(RoleRecords.StatedSeq via Individual)` |
| **Individuals.LatestRoleRecord** | formule | `If(CountOfRoleRecords > 0, Concat(IndividualId, "\|hasRole\|", LatestRoleSeq), "")` |
| **Individuals.HasRole** | recherche | `Lookup(RoleRecords.IsOn via LatestRoleRecord)` |
| **Individuals.CurrentRoleRecord** | formule | `If(HasRole, LatestRoleRecord, "")` |
| **Individuals.Role** | recherche | `Lookup(RoleRecords.Role via CurrentRoleRecord)` |
| **Individuals.SchoolCount** | agrégat | `Count(Enrollments via Student)` |
| **Individuals.StudentCount** | agrégat | `Count(Enrollments via School)` |
| **Individuals.HasStudentEvidence** | formule | `Or(SchoolCount > 0, HasGradeLevel, HasRole)` |
| **Individuals.IsStudentByDomain** | formule | `And(DomainRangeIsOn, HasStudentEvidence)` |
| **Individuals.IsStudent** | formule | `If(Or(IsAssertedStudent, IsStudentByDomain), True())` |
| **Individuals.IsStudentConcluded** | formule | `If(And(IsStudentByDomain, Not(IsAssertedStudent)), True())` |
| **Individuals.IsPersonBySubclass** | formule | `And(SubclassIsOn, IsStudent)` |
| **Individuals.IsPerson** | formule | `If(Or(IsAssertedPerson, IsPersonBySubclass), True())` |
| **Individuals.IsPersonConcluded** | formule | `If(And(IsPersonBySubclass, Not(IsAssertedPerson)), True())` |
| **Individuals.IsSchoolByRange** | formule | `And(DomainRangeIsOn, StudentCount > 0)` |
| **Individuals.IsSchool** | formule | `If(Or(IsAssertedSchool, IsSchoolByRange), True())` |
| **Individuals.IsSchoolConcluded** | formule | `If(And(IsSchoolByRange, Not(IsAssertedSchool)), True())` |
| **Individuals.Classes** | formule | `If(IsPerson, If(IsStudent, If(IsSchool, "Person, Student, School", "Person, Student"), If(IsSchool, "Person, School", "Person")), If(IsStudent, If(IsSchool, "Student, School", "Student"), If(IsSchool, "School", "")))` |
| **Individuals.ChildCount** | agrégat | `Count(Parenthoods via Parent)` |
| **Individuals.ParentCount** | agrégat | `Count(Parenthoods via Child)` |
| **Individuals.GrandchildCount** | agrégat | `Count(Grandparenthoods via Grandparent)` |
| **Individuals.GrandparentCount** | agrégat | `Count(Grandparenthoods via Grandchild)` |
| **Individuals.DescendantCount** | agrégat | `Count(Ancestries via Ancestor)` |
| **Individuals.AncestorCount** | agrégat | `Count(Ancestries via Descendant)` |
| **Individuals.StatedSpouseCount** | agrégat | `Count(Marriages via PartnerA)` |
| **Individuals.MirroredSpouseCount** | agrégat | `Count(Marriages via PartnerB)` |
| **Individuals.SpouseCount** | formule | `StatedSpouseCount + MirroredSpouseCount` |
| **Individuals.StatedFriendCount** | agrégat | `Count(Friendships via FriendA)` |
| **Individuals.MirroredFriendCount** | agrégat | `Count(Friendships via FriendB)` |
| **Individuals.FriendCount** | formule | `StatedFriendCount + MirroredFriendCount` |
| **Individuals.BigSchoolMinSize** | recherche | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.IsBigSchool** | formule | `If(And(IsSchool, StudentCount >= BigSchoolMinSize), True())` |
| **Individuals.IsEmptyBuilding** | formule | `If(And(IsSchool, StudentCount = 0), True())` |
| **Individuals.BigSchoolEnrollmentCount** | agrégat | `Count(Enrollments via Student)` |
| **Individuals.AttendsBigSchool** | formule | `If(BigSchoolEnrollmentCount > 0, True())` |
| **Individuals.IsPersonAndSchool** | formule | `If(And(Or(IsPerson, IsStudent), IsSchool), True())` |
| **Parenthoods.Name** | formule | `Concat(ParentLabel, " is parent of ", ChildLabel)` |
| **Parenthoods.ParentLabel** | recherche | `Lookup(Individuals.Label via Parent)` |
| **Parenthoods.ChildLabel** | recherche | `Lookup(Individuals.Label via Child)` |
| **Parenthoods.InverseIsOn** | recherche | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **Parenthoods.SymmetricIsOn** | recherche | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Parenthoods.DisjointIsOn** | recherche | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **Parenthoods.ParentOfHolds** | formule | `If(Or(IsStatedAsParentOf, And(InverseIsOn, IsStatedAsChildOf)), True())` |
| **Parenthoods.ChildOfHolds** | formule | `If(Or(IsStatedAsChildOf, And(InverseIsOn, IsStatedAsParentOf)), True())` |
| **Parenthoods.ParentOfIsConcluded** | formule | `If(And(ParentOfHolds, Not(IsStatedAsParentOf)), True())` |
| **Parenthoods.ChildOfIsConcluded** | formule | `If(And(ChildOfHolds, Not(IsStatedAsChildOf)), True())` |
| **Parenthoods.ParentChildKey** | formule | `Concat(Parent, "\|", Child)` |
| **Parenthoods.ChildParentKey** | formule | `Concat(Child, "\|", Parent)` |
| **Parenthoods.SpouseAsStatedCount** | agrégat | `Count(Marriages via PairKey)` |
| **Parenthoods.SpouseAsMirroredCount** | agrégat | `Count(Marriages via PairKey)` |
| **Parenthoods.ParentIsSpouseOfChild** | formule | `Or(SpouseAsStatedCount > 0, And(SymmetricIsOn, SpouseAsMirroredCount > 0))` |
| **Parenthoods.IsContradiction** | formule | `If(And(DisjointIsOn, ParentOfHolds, ParentIsSpouseOfChild), True())` |
| **Parenthoods.IsSelfLink** | formule | `If(And(ParentOfHolds, Parent = Child), True())` |
| **Parenthoods.ReverseRowCount** | agrégat | `Count(Parenthoods via ParentChildKey)` |
| **Parenthoods.IsReversed** | formule | `If(And(ParentOfHolds, ReverseRowCount > 0, Parent <> Child), True())` |
| **Marriages.Name** | formule | `Concat(PartnerALabel, " is spouse of ", PartnerBLabel)` |
| **Marriages.PartnerALabel** | recherche | `Lookup(Individuals.Label via PartnerA)` |
| **Marriages.PartnerBLabel** | recherche | `Lookup(Individuals.Label via PartnerB)` |
| **Marriages.SymmetricIsOn** | recherche | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Marriages.PairKey** | formule | `Concat(PartnerA, "\|", PartnerB)` |
| **Marriages.ReverseKey** | formule | `Concat(PartnerB, "\|", PartnerA)` |
| **Marriages.ReverseStatedCount** | agrégat | `Count(Marriages via PairKey)` |
| **Marriages.ReverseIsStated** | formule | `ReverseStatedCount > 0` |
| **Marriages.MirrorIsConcluded** | formule | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Marriages.IsSelfLink** | formule | `If(PartnerA = PartnerB, True())` |
| **Friendships.Name** | formule | `Concat(FriendALabel, " is friend of ", FriendBLabel)` |
| **Friendships.FriendALabel** | recherche | `Lookup(Individuals.Label via FriendA)` |
| **Friendships.FriendBLabel** | recherche | `Lookup(Individuals.Label via FriendB)` |
| **Friendships.SymmetricIsOn** | recherche | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Friendships.PairKey** | formule | `Concat(FriendA, "\|", FriendB)` |
| **Friendships.ReverseKey** | formule | `Concat(FriendB, "\|", FriendA)` |
| **Friendships.ReverseStatedCount** | agrégat | `Count(Friendships via PairKey)` |
| **Friendships.ReverseIsStated** | formule | `ReverseStatedCount > 0` |
| **Friendships.MirrorIsConcluded** | formule | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Friendships.IsSelfLink** | formule | `If(FriendA = FriendB, True())` |
| **Enrollments.Name** | formule | `Concat(StudentLabel, " attends ", SchoolLabel)` |
| **Enrollments.StudentLabel** | recherche | `Lookup(Individuals.Label via Student)` |
| **Enrollments.SchoolLabel** | recherche | `Lookup(Individuals.Label via School)` |
| **Enrollments.SchoolIsBig** | recherche | `Lookup(Individuals.IsBigSchool via School)` |
| **Grandparenthoods.Name** | formule | `If(Links, Concat(GrandparentLabel, " is grandparent of ", GrandchildLabel), Concat("(", UpperLink, " does not lead to ", LowerLink, ")"))` |
| **Grandparenthoods.Grandparent** | recherche | `Lookup(Parenthoods.Parent via UpperLink)` |
| **Grandparenthoods.UpperChild** | recherche | `Lookup(Parenthoods.Child via UpperLink)` |
| **Grandparenthoods.LowerParent** | recherche | `Lookup(Parenthoods.Parent via LowerLink)` |
| **Grandparenthoods.Grandchild** | recherche | `Lookup(Parenthoods.Child via LowerLink)` |
| **Grandparenthoods.GrandparentLabel** | recherche | `Lookup(Parenthoods.ParentLabel via UpperLink)` |
| **Grandparenthoods.GrandchildLabel** | recherche | `Lookup(Parenthoods.ChildLabel via LowerLink)` |
| **Grandparenthoods.UpperHolds** | recherche | `Lookup(Parenthoods.ParentOfHolds via UpperLink)` |
| **Grandparenthoods.LowerHolds** | recherche | `Lookup(Parenthoods.ParentOfHolds via LowerLink)` |
| **Grandparenthoods.Links** | formule | `And(UpperChild = LowerParent, Grandparent <> Grandchild)` |
| **Grandparenthoods.ChainIsOn** | recherche | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **Grandparenthoods.GrandparentIsDefined** | recherche | `Lookup(Reasoning.GrandparentIsDefined via Reasoning)` |
| **Grandparenthoods.Holds** | formule | `If(And(Links, ChainIsOn, GrandparentIsDefined, UpperHolds, LowerHolds), True())` |
| **Grandparenthoods.HoldsUnit** | formule | `If(Holds, 1, 0)` |
| **Grandparenthoods.PairKey** | formule | `If(Links, Concat(Grandparent, "\|isGrandparentOf\|", Grandchild), "")` |
| **Grandparenthoods.FirstHoldingPath** | agrégat | `Min(Grandparenthoods.PathNumber via PairKey)` |
| **Grandparenthoods.IsConcluded** | formule | `If(And(Holds, PathNumber = FirstHoldingPath), True())` |
| **Ancestries.Name** | formule | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel)` |
| **Ancestries.AncestorLabel** | recherche | `Lookup(Individuals.Label via Ancestor)` |
| **Ancestries.DescendantLabel** | recherche | `Lookup(Individuals.Label via Descendant)` |
| **Ancestries.SubpropertyIsOn** | recherche | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **Ancestries.AncestorIsDefined** | recherche | `Lookup(Reasoning.AncestorIsDefined via Reasoning)` |
| **Ancestries.PairKey** | formule | `Concat(Ancestor, "\|", Descendant)` |
| **Ancestries.HoldingParenthoodCount** | agrégat | `Count(Parenthoods via ParentChildKey)` |
| **Ancestries.FollowsFromParenthood** | formule | `And(SubpropertyIsOn, AncestorIsDefined, HoldingParenthoodCount > 0)` |
| **Ancestries.HoldsDirectly** | formule | `If(Or(IsStated, FollowsFromParenthood), True())` |
| **Ancestries.CountOfPathsInRound1** | agrégat | `Sum(AncestryPaths.FiresInRound1Unit via Whole)` |
| **Ancestries.HoldsAfterRound1** | formule | `If(Or(HoldsDirectly, CountOfPathsInRound1 > 0), True())` |
| **Ancestries.CountOfPathsInRound2** | agrégat | `Sum(AncestryPaths.FiresInRound2Unit via Whole)` |
| **Ancestries.HoldsAfterRound2** | formule | `If(Or(HoldsAfterRound1, CountOfPathsInRound2 > 0), True())` |
| **Ancestries.CountOfPathsInRound3** | agrégat | `Sum(AncestryPaths.FiresInRound3Unit via Whole)` |
| **Ancestries.HoldsAfterRound3** | formule | `If(Or(HoldsAfterRound2, CountOfPathsInRound3 > 0), True())` |
| **Ancestries.Holds** | formule | `If(HoldsAfterRound3, True())` |
| **Ancestries.IsConcluded** | formule | `If(And(Holds, Not(IsStated)), True())` |
| **Ancestries.IsConcludedFromParenthood** | formule | `If(And(IsConcluded, FollowsFromParenthood), True())` |
| **Ancestries.IsConcludedThroughOthers** | formule | `If(And(IsConcluded, Not(FollowsFromParenthood)), True())` |
| **Ancestries.CountOfPendingPaths** | agrégat | `Sum(AncestryPaths.PendingUnit via Whole)` |
| **Ancestries.IsPending** | formule | `CountOfPendingPaths > 0` |
| **AncestryPaths.Name** | formule | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel, " through ", MiddleLabel)` |
| **AncestryPaths.AncestorLabel** | recherche | `Lookup(Ancestries.AncestorLabel via Upper)` |
| **AncestryPaths.MiddleLabel** | recherche | `Lookup(Ancestries.DescendantLabel via Upper)` |
| **AncestryPaths.DescendantLabel** | recherche | `Lookup(Ancestries.DescendantLabel via Lower)` |
| **AncestryPaths.TransitiveIsOn** | recherche | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **AncestryPaths.UpperHoldsDirectly** | recherche | `Lookup(Ancestries.HoldsDirectly via Upper)` |
| **AncestryPaths.LowerHoldsDirectly** | recherche | `Lookup(Ancestries.HoldsDirectly via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound1** | recherche | `Lookup(Ancestries.HoldsAfterRound1 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound1** | recherche | `Lookup(Ancestries.HoldsAfterRound1 via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound2** | recherche | `Lookup(Ancestries.HoldsAfterRound2 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound2** | recherche | `Lookup(Ancestries.HoldsAfterRound2 via Lower)` |
| **AncestryPaths.UpperHolds** | recherche | `Lookup(Ancestries.Holds via Upper)` |
| **AncestryPaths.LowerHolds** | recherche | `Lookup(Ancestries.Holds via Lower)` |
| **AncestryPaths.WholeHolds** | recherche | `Lookup(Ancestries.Holds via Whole)` |
| **AncestryPaths.FiresInRound1Unit** | formule | `If(And(TransitiveIsOn, UpperHoldsDirectly, LowerHoldsDirectly), 1, 0)` |
| **AncestryPaths.FiresInRound2Unit** | formule | `If(And(TransitiveIsOn, UpperHoldsAfterRound1, LowerHoldsAfterRound1), 1, 0)` |
| **AncestryPaths.FiresInRound3Unit** | formule | `If(And(TransitiveIsOn, UpperHoldsAfterRound2, LowerHoldsAfterRound2), 1, 0)` |
| **AncestryPaths.PendingUnit** | formule | `If(And(TransitiveIsOn, UpperHolds, LowerHolds, Not(WholeHolds)), 1, 0)` |
| **GradeLevelRecords.Name** | formule | `Concat(IndividualLabel, " has grade level ", GradeLevel)` |
| **GradeLevelRecords.IndividualLabel** | recherche | `Lookup(Individuals.Label via Individual)` |
| **GradeLevelRecords.IndividualLatestSeq** | recherche | `Lookup(Individuals.LatestGradeLevelSeq via Individual)` |
| **GradeLevelRecords.IsCurrent** | formule | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **RoleRecords.Name** | formule | `Concat(IndividualLabel, " has role ", Role)` |
| **RoleRecords.IndividualLabel** | recherche | `Lookup(Individuals.Label via Individual)` |
| **RoleRecords.IndividualLatestSeq** | recherche | `Lookup(Individuals.LatestRoleSeq via Individual)` |
| **RoleRecords.IsCurrent** | formule | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **OtherFacts.Name** | formule | `Concat(Subject, " ", Property, " ", ObjectText)` |
| **OtherFacts.SymmetricIsOn** | recherche | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **OtherFacts.PropertyIsSymmetric** | recherche | `Lookup(OtherProperties.IsSymmetric via Property)` |
| **OtherFacts.PropertyIsIndividual** | recherche | `Lookup(OtherProperties.ValueIsIndividual via Property)` |
| **OtherFacts.PairKey** | formule | `Concat(Property, "\|", Subject, "\|", ObjectText)` |
| **OtherFacts.ReverseKey** | formule | `Concat(Property, "\|", ObjectText, "\|", Subject)` |
| **OtherFacts.ReverseStatedCount** | agrégat | `Count(OtherFacts via PairKey)` |
| **OtherFacts.ReverseIsStated** | formule | `ReverseStatedCount > 0` |
| **OtherFacts.MirrorIsConcluded** | formule | `If(And(SymmetricIsOn, PropertyIsSymmetric, PropertyIsIndividual, Not(ReverseIsStated)), True())` |
| **OtherProperties.Name** | formule | `Label` |
| **OtherProperties.ValueIsIndividual** | formule | `If(PropertyKind = "object", True())` |
| **OtherProperties.CountOfStatedFacts** | agrégat | `Count(OtherFacts via Property)` |
| **PropertyDefinitions.Name** | formule | `Label` |
| **PropertyDefinitions.GrandparentDefinedUnit** | formule | `If(And(IsDefined, PropertyDefinitionId = "isGrandparentOf"), 1, 0)` |
| **PropertyDefinitions.AncestorDefinedUnit** | formule | `If(And(IsDefined, PropertyDefinitionId = "isAncestorOf"), 1, 0)` |
| **PickGroups.Name** | formule | `Label` |
| **PickLinks.Name** | formule | `PickLinkId` |
| **StreetFeatures.Name** | formule | `Label` |
| **StreetFeatureGroups.Name** | formule | `Label` |
| **FactPatterns.Name** | formule | `FactPatternId` |
| **PageTexts.Name** | formule | `PageTextId` |

---

> **RuleSpeak®** — la notation déclarative de règles métier créée par **Ronald G. Ross**, selon les conventions de **SBVR** — arrive bientôt. D’ici là, cette page présente la documentation habituelle. [www.RonRoss.info](https://www.RonRoss.info)
