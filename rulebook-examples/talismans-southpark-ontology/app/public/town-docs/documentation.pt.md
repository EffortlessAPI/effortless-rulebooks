# 📘 South Park ontology, in SDLAF — Documentação

_Jessica Talisman's South Park ontology as an ordinary rulebook: Schema, Data, Lookups, Aggregations and side-effect-free Functions. Every fact her page can state is a row or a column of the table it is about (a person, a parenthood, a marriage, a friendship, an enrollment, a grade level), every one of her five rules is a field, and FactPatterns says where each kind of fact lives, so the same facts go to her ontology and come back. This rebuild added two rules to her five, here as in the ontology: Subproperty (a parent is an ancestor) and Transitive (an ancestor of an ancestor is an ancestor), in Ancestries and AncestryPaths._

> Regras de negócio declarativas geradas a partir do livro de regras. Cada
> enunciado expressa uma verdade do domínio de negócio — não é um procedimento
> nem um imperativo. As fórmulas do livro de regras são a única fonte da verdade;
> este documento é a sua leitura em linguagem clara.

## 1 Vocabulário de negócio

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Reasoning** | The one world the rules reason over, and the switch of each rule: her five, and the two this rebuild added (Subproperty and Transitive). Every table links here, so each rule's switch is one lookup away from the field it gates, and every count of the world rolls up to this row. | — |
| Name | Igual a label. | _The world's name._ |
| Label | Um atributo definido. | _The name the page shows._ |
| Big School Min Size | Um atributo definido. | _A setting of the town: a school with at least this many students is a big school._ |
| Big School is on | Verdadeiro quando uma cadeia vazia. | _A switch of the pages, never of the town: whether the pages show the class Big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Big School Student is on | Verdadeiro quando uma cadeia vazia. | _A switch of the pages, never of the town: whether the pages show the class At a big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Empty Building is on | Verdadeiro quando uma cadeia vazia. | _A switch of the pages, never of the town: whether the pages show the class Empty building (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Street Friends Play is on | Verdadeiro quando uma cadeia vazia. | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Juggler is on | Verdadeiro quando uma cadeia vazia. | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Sibling Fights is on | Verdadeiro quando uma cadeia vazia. | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Favorite Color is on | Verdadeiro quando uma cadeia vazia. | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Address is on | Verdadeiro quando uma cadeia vazia. | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Student Cap is on | Verdadeiro quando uma cadeia vazia. | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Go to School is on | Verdadeiro quando uma cadeia vazia. | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Big School is on | Verdadeiro quando uma cadeia vazia. | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street School Bus is on | Verdadeiro quando uma cadeia vazia. | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Empty School is on | Verdadeiro quando uma cadeia vazia. | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Speed | Um atributo definido. | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Street Note is Closed | Verdadeiro quando uma cadeia vazia. | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Inverse is on | Verdadeiro quando uma cadeia vazia. | _Her Inverse rule: a parenthood stated from one end is also true from the other._ |
| Symmetric is on | Verdadeiro quando uma cadeia vazia. | _Her Symmetric rule: a marriage or a friendship is true for both people._ |
| Chain is on | Verdadeiro quando uma cadeia vazia. | _Her Property chain rule: a parent of a parent is a grandparent._ |
| Domain Range is on | Verdadeiro quando uma cadeia vazia. | _Her Domain and range rule, as this rebuild tells it: who attends, or has a grade level or a role, is a Student (her explainer concludes Person there); the place attended is a School._ |
| Disjoint is on | Verdadeiro quando uma cadeia vazia. | _Her Disjoint rule: nobody is both the parent and the spouse of the same person._ |
| Subproperty is on | Verdadeiro quando uma cadeia vazia. | _The Subproperty rule, which this rebuild added: a parent is also an ancestor (isParentOf is a subproperty of isAncestorOf)._ |
| Transitive is on | Verdadeiro quando uma cadeia vazia. | _The Transitive rule, which this rebuild added: an ancestor of an ancestor is an ancestor (isAncestorOf is transitive)._ |
| Subclass is on | Verdadeiro quando uma cadeia vazia. | _The Subclass rule, which this rebuild added: a member of a class is a member of the class it is a kind of (a Student is a Person)._ |
| Count of People | O número de individuals do reasoning que são person. | _Individuals known to be a Person, asserted or concluded._ |
| Count of Schools | O número de individuals do reasoning que são school. | _Individuals known to be a School, asserted or concluded._ |
| Count of Stated Parent of | O número de parenthoods do reasoning que são stated as parent of. | _Stated isParentOf facts._ |
| Count of Stated Child of | O número de parenthoods do reasoning que são stated as child of. | _Stated isChildOf facts._ |
| Count of Stated Marriages | O número de marriages relacionados a o reasoning. | _Stated isSpouseOf facts._ |
| Count of Stated Friendships | O número de friendships relacionados a o reasoning. | _Stated isFriendOf facts._ |
| Count of Stated Enrollments | O número de enrollments relacionados a o reasoning. | _Stated attends facts._ |
| Count of Stated Individual Facts | O total de stated fact count entre os individuals relacionados a o reasoning. | _Facts stated on an individual's own row: its asserted classes and its age._ |
| Count of Current Grade Levels | O número de grade level records do reasoning que são current. | _Grade levels in effect (one per individual)._ |
| Count of Current Roles | O número de role records do reasoning que são current. | _Roles in effect (one per individual)._ |
| Count of Other Facts | O número de other facts relacionados a o reasoning. | _Stated facts this model has no table or column for._ |
| Count of Stated Ancestries | O número de ancestries do reasoning que são stated. | _Ancestor facts somebody stated outright._ |
| Count of Stated Facts | Calculado como o count of stated parent of mais o count of stated child of mais o count of stated marriages mais o count of stated friendships mais o count of stated enrollments mais o count of stated ancestries mais o count of stated individual facts mais o count of current grade levels mais o count of current roles mais o count of other facts. | _Every stated fact in effect: what her page counts as stated._ |
| Count of Child of Conclusions | O número de parenthoods do reasoning que são child of is concluded. | _isChildOf facts the Inverse rule concludes._ |
| Count of Parent of Conclusions | O número de parenthoods do reasoning que são parent of is concluded. | _isParentOf facts the Inverse rule concludes._ |
| Count of Mirrored Marriages | O número de marriages do reasoning que são mirror is concluded. | _isSpouseOf facts the Symmetric rule concludes._ |
| Count of Mirrored Friendships | O número de friendships do reasoning que são mirror is concluded. | _isFriendOf facts the Symmetric rule concludes._ |
| Count of Mirrored Other Facts | O número de other facts do reasoning que são mirror is concluded. | _Facts about her other properties that the Symmetric rule concludes._ |
| Count of Grandparent Conclusions | O número de grandparenthoods do reasoning que são concluded. | _isGrandparentOf facts the Property chain rule concludes, each pair once._ |
| Count of Person Conclusions | O número de individuals do reasoning que são person concluded. | _Individuals concluded (not asserted) to be a Person: by the Subclass rule, from being a Student._ |
| Count of Student Conclusions | O número de individuals do reasoning que são student concluded. | _Individuals concluded (not asserted) to be a Student: by the Domain and range rule._ |
| Count of School Conclusions | O número de individuals do reasoning que são school concluded. | _Individuals concluded (not asserted) to be a School._ |
| Count of Ancestors From Parenthoods | O número de ancestries do reasoning que são concluded from parenthood. | _Ancestors the Subproperty rule concludes: a parent, whom nobody stated to be an ancestor._ |
| Count of Ancestors Through Others | O número de ancestries do reasoning que são concluded through others. | _Ancestors the Transitive rule concludes: an ancestor of an ancestor._ |
| Count of Conclusions | Calculado como o count of child of conclusions mais o count of parent of conclusions mais o count of mirrored marriages mais o count of mirrored friendships mais o count of grandparent conclusions mais o count of ancestors from parenthoods mais o count of ancestors through others mais o count of person conclusions mais o count of student conclusions mais o count of school conclusions mais o count of mirrored other facts. | _Every fact the rules conclude that nobody stated._ |
| Count of Contradictions | O número de parenthoods do reasoning que são contradiction. | _Parenthoods the Disjoint rule objects to._ |
| Count of Person Schools | O número de individuals do reasoning que são person and school. | _Individuals that are both a person and a school._ |
| Count of Axiom Violations | Calculado como o count of self parenthoods mais o count of reversed parenthoods mais o count of self marriages mais o count of self friendships mais o count of person schools. | _What the ontology's own axioms forbid and the rows state anyway: self links, parenthoods both ways, a person that is a school. Her explainer refuses a self link without a word; here it is counted._ |
| Count of Self Friendships | O número de friendships do reasoning que são self link. | _Friendships of someone with themselves._ |
| Count of Self Marriages | O número de marriages do reasoning que são self link. | _Marriages of someone with themselves._ |
| Count of Reversed Parenthoods | O número de parenthoods do reasoning que são reversed. | _Parenthoods that run both ways between two people._ |
| Count of Self Parenthoods | O número de parenthoods do reasoning que são self link. | _Parenthoods of someone with themselves._ |
| Count of Big Schools | O número de individuals do reasoning que são big school. | _How many big schools the town has._ |
| Is Consistent | Verdadeiro quando tudo o que segue é verdadeiro: o count of contradictions é 0 e o count of axiom violations é 0. | _No contradiction of her disjoint rule, and nothing the ontology's axioms forbid._ |
| Count of Pending Ancestries | O número de ancestries do reasoning que são pending. | _Ancestors the Transitive rule concludes and three rounds did not reach (a line of more than 8 links)._ |
| Count of Defined Grandparent | O total de grandparent defined unit entre os property definitions relacionados a o reasoning. | _1 when isGrandparentOf is in the town's ontology._ |
| Grandparent is Defined | Verdadeiro quando o count of defined grandparent é maior que 0. | _isGrandparentOf is in the town's ontology: switched off, the Property chain concludes no grandparent._ |
| Count of Defined Ancestor | O total de ancestor defined unit entre os property definitions relacionados a o reasoning. | _1 when isAncestorOf is in the town's ontology._ |
| Ancestor is Defined | Verdadeiro quando o count of defined ancestor é maior que 0. | _isAncestorOf is in the town's ontology: switched off, the Subproperty rule concludes no ancestor (and so Transitive none either)._ |
| Is Complete | Verdadeiro quando o count of pending ancestries é 0. | _True when nothing is left to conclude: no two ancestries that hold meet without the ancestry they make up holding too._ |
| Summary | Calculado como o count of stated facts, seguido de “ stated facts, ”, seguido de o count of conclusions, seguido de “ conclusions, ”, seguido de o count of contradictions, seguido de “ contradictions”. | _The whole world in one line._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Label | Big School Min Size | Big School is on | Big School Student is on | Empty Building is on | Street Friends Play is on | Street Juggler is on | Street Sibling Fights is on | Street Favorite Color is on | Street Address is on | Street Student Cap is on | Street Go to School is on | Street Big School is on | Street School Bus is on | Street Empty School is on | Street Speed | Street Note is Closed | Inverse is on | Symmetric is on | Chain is on | Domain Range is on | Disjoint is on | Subproperty is on | Transitive is on | Subclass is on | Count of People ƒ | Count of Schools ƒ | Count of Stated Parent of ƒ | Count of Stated Child of ƒ | Count of Stated Marriages ƒ | Count of Stated Friendships ƒ | Count of Stated Enrollments ƒ | Count of Stated Individual Facts ƒ | Count of Current Grade Levels ƒ | Count of Current Roles ƒ | Count of Other Facts ƒ | Count of Stated Ancestries ƒ | Count of Stated Facts ƒ | Count of Child of Conclusions ƒ | Count of Parent of Conclusions ƒ | Count of Mirrored Marriages ƒ | Count of Mirrored Friendships ƒ | Count of Mirrored Other Facts ƒ | Count of Grandparent Conclusions ƒ | Count of Person Conclusions ƒ | Count of Student Conclusions ƒ | Count of School Conclusions ƒ | Count of Ancestors From Parenthoods ƒ | Count of Ancestors Through Others ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Person Schools ƒ | Count of Axiom Violations ƒ | Count of Self Friendships ƒ | Count of Self Marriages ƒ | Count of Reversed Parenthoods ƒ | Count of Self Parenthoods ƒ | Count of Big Schools ƒ | Is Consistent ƒ | Count of Pending Ancestries ƒ | Count of Defined Grandparent ƒ | Grandparent is Defined ƒ | Count of Defined Ancestor ƒ | Ancestor is Defined ƒ | Is Complete ƒ | Summary ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| South Park | South Park | 2 | true | true | true | true | true | true | true | true | true | true | true | true | true | 2 | true | true | true | false | true | false | false | false | false | 1 | 1 | 2 | 0 | 1 | 1 | 2 | 1 | 1 | 1 | 1 | 0 | 10 | 2 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | 1 | 0 | 0 | 7 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | true | 0 | 0 | false | 0 | false | true | 10 stated facts, 7 conclusions, 0 contradictions |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Portrait** | The picture of each individual, linked from its Fandom page (never downloaded). | — |
| Name | Igual a display name. | _Order 1. The portrait's name._ |
| Display Name | Um atributo definido. | _The name on the portrait's Fandom page._ |
| Page | Um atributo definido. | _The Fandom page credited for the portrait._ |
| Image | Um atributo definido. | _The original Fandom image._ |
| Sort Order | Um atributo definido. | _Position in the credits._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Display Name | Page | Image | Sort Order |
|---|---|---|---|---|
| Marvin Marsh | Marvin Marsh | https://southpark.fandom.com/wiki/Marvin_Marsh | https://static.wikia.nocookie.net/southpark/images/d/db/Marsh-family-grandpa-marsh-w-purple-blanket.png/revision/latest | 1 |
| Randy Marsh | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | 2 |
| Sharon Marsh | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | 3 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Individual** | Every individual of the world (owl:Thing). What is said about one individual alone is a column of its row: its age, and whether it is asserted to be a Person or a School. Whether it IS a Person or a School is a formula, because the Domain and range rule can conclude it. Everything it is linked to (parents, children, grandchildren, descendants, spouses, friends, schools, students) rolls up here. | — |
| Name | Igual a label. | _The individual's name._ |
| Label | Um atributo definido. | _The name the page shows._ |
| Sort Order | Um atributo definido. | _Position in the cast._ |
| Reasoning | Um atributo definido. | _The world this row belongs to._ |
| Portrait | Um atributo definido. | _The individual's picture._ |
| Portrait Image | Obtido do portrait vinculado. | _The picture's address._ |
| Portrait Name | O display name do portrait vinculado do individual. | _Whose picture it is._ |
| Portrait Page | Obtido do portrait vinculado. | _The page the picture is linked from._ |
| Symmetric is on | Verdadeiro quando o reasoning vinculado é on. | _The Symmetric rule's switch._ |
| Domain Range is on | Verdadeiro quando o reasoning vinculado é on. | _The Domain and range rule's switch._ |
| Subclass is on | Verdadeiro quando o reasoning vinculado é on. | _The Subclass rule's switch._ |
| Is Asserted Person | Verdadeiro quando uma cadeia vazia. | _Stated: this individual is a Person (her isA Person)._ |
| Is Asserted School | Verdadeiro quando uma cadeia vazia. | _Stated: this individual is a School (her isA School)._ |
| Is Asserted Student | Verdadeiro quando uma cadeia vazia. | _Stated: this individual is a Student (her isA Student, a class this rebuild added: a kind of Person)._ |
| Age | Um atributo definido. | _Stated age (her hasAge)._ |
| Has Age | Verdadeiro quando o age tem valor. | _An age is stated._ |
| Stated Fact Count | Calculado como o número das seguintes condições que se verificam: o indicador “asserted person” está ativado; o indicador “asserted student” está ativado; o indicador “asserted school” está ativado; e o indicador “age” está ativado. | _Facts stated on this row itself._ |
| Count of Grade Level Records | O número de grade level records relacionados a o individual. | _How many hasGradeLevel records this individual has, switched on or off._ |
| Latest Grade Level Seq | O maior valor de stated seq entre os grade level records relacionados a o individual. | _When the latest hasGradeLevel record was stated._ |
| Latest Grade Level Record | Determinado por prioridade: o individual ID, seguido de “|hasGradeLevel|”, seguido de o latest grade level seq se o count of grade level records é maior que 0; em todos os outros casos, uma cadeia vazia. | _Key of the latest hasGradeLevel record._ |
| Has Grade Level | Verdadeiro quando o latest grade level record vinculado é on. | _A hasGradeLevel value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Grade Level Record | Determinado por prioridade: o latest grade level record se o indicador “grade level” está ativado; em todos os outros casos, uma cadeia vazia. | _Key of the hasGradeLevel record in effect, when there is one._ |
| Grade Level | Obtido do current grade level record vinculado. | _The hasGradeLevel value in effect._ |
| Count of Role Records | O número de role records relacionados a o individual. | _How many hasRole records this individual has, switched on or off._ |
| Latest Role Seq | O maior valor de stated seq entre os role records relacionados a o individual. | _When the latest hasRole record was stated._ |
| Latest Role Record | Determinado por prioridade: o individual ID, seguido de “|hasRole|”, seguido de o latest role seq se o count of role records é maior que 0; em todos os outros casos, uma cadeia vazia. | _Key of the latest hasRole record._ |
| Has Role | Verdadeiro quando o latest role record vinculado é on. | _A hasRole value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Role Record | Determinado por prioridade: o latest role record se o indicador “role” está ativado; em todos os outros casos, uma cadeia vazia. | _Key of the hasRole record in effect, when there is one._ |
| Role | Obtido do current role record vinculado. | _The hasRole value in effect._ |
| School Count | O número de enrollments relacionados a o individual. | _Places this individual attends._ |
| Student Count | O número de enrollments relacionados a o individual. | _Individuals who attend this one._ |
| Has Student Evidence | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o school count é maior que 0; o indicador “grade level” está ativado; ou o indicador “role” está ativado. | _Something is stated that only a Student has: it attends a place, or has a grade level or a role (the domain of attends, hasGradeLevel and hasRole)._ |
| Is Student by Domain | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “domain range is on” está ativado e o indicador “student evidence” está ativado. | _The Domain and range rule makes this individual a Student._ |
| Is Student | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “asserted student” está ativado ou o indicador “student by domain” está ativado. | _Known to be a Student: asserted, or concluded by the Domain and range rule. Not known otherwise (never false)._ |
| Is Student Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “student by domain” está ativado e o indicador “asserted student” não está ativado. | _Concluded to be a Student, with nobody having stated it._ |
| Is Person by Subclass | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “subclass is on” está ativado e o indicador “student” está ativado. | _The Subclass rule makes this individual a Person: it is a Student, and a Student is a kind of Person._ |
| Is Person | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “asserted person” está ativado ou o indicador “person by subclass” está ativado. | _Known to be a Person: asserted, or concluded from being a Student by the Subclass rule. Not known otherwise (never false)._ |
| Is Person Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “person by subclass” está ativado e o indicador “asserted person” não está ativado. | _Concluded to be a Person (by the Subclass rule, from being a Student), with nobody having stated it._ |
| Is School by Range | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “domain range is on” está ativado e o student count é maior que 0. | _The Domain and range rule makes this individual a School: somebody attends it._ |
| Is School | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “asserted school” está ativado ou o indicador “school by range” está ativado. | _Known to be a School: asserted or concluded. Not known otherwise._ |
| Is School Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “school by range” está ativado e o indicador “asserted school” não está ativado. | _Concluded to be a School, with nobody having stated it._ |
| Classes | Determinado por prioridade: “Person, Student, School” se o indicador “school” está ativado, em todos os outros casos “Person, Student” se o indicador “student” está ativado, em todos os outros casos “Person, School” se o indicador “school” está ativado, em todos os outros casos “Person” se o indicador “person” está ativado; “Student, School” se o indicador “school” está ativado, em todos os outros casos “Student” se o indicador “student” está ativado; “School” se o indicador “school” está ativado; em todos os outros casos, uma cadeia vazia. | _What this individual is known to be._ |
| Child Count | O número de parenthoods do individual que são parent of holds. | _The is parent of links this individual's card lists: parenthoods in which it is the parent, stated that way, or concluded by the Inverse rule from an is child of._ |
| Parent Count | O número de parenthoods do individual que são child of holds. | _The is child of links this individual's card lists: parenthoods in which it is the child, stated that way, or concluded by the Inverse rule from an is parent of. A parenthood stated only as is parent of is not counted here until the Inverse rule is on._ |
| Grandchild Count | O número de grandparenthoods do individual que são concluded. | _Grandchildren the Property chain rule concludes._ |
| Grandparent Count | O número de grandparenthoods do individual que são concluded. | _Grandparents the Property chain rule concludes._ |
| Descendant Count | O número de ancestries do individual que satisfazem: . | _Everybody this individual is an ancestor of, stated or concluded by the Subproperty and Transitive rules: with both off and nothing stated, nobody._ |
| Ancestor Count | O número de ancestries do individual que satisfazem: . | _Everybody who is an ancestor of this individual, stated or concluded by the Subproperty and Transitive rules._ |
| Stated Spouse Count | O número de marriages relacionados a o individual. | _Marriages this individual stated._ |
| Mirrored Spouse Count | O número de marriages do individual que são mirror is concluded. | _Marriages stated by the other partner that the Symmetric rule mirrors to this one._ |
| Spouse Count | Calculado como o stated spouse count mais o mirrored spouse count. | _The is spouse of links this individual's card lists: the marriages it stated, and those stated by the other partner that the Symmetric rule concludes for it._ |
| Stated Friend Count | O número de friendships relacionados a o individual. | _Friendships this individual stated._ |
| Mirrored Friend Count | O número de friendships do individual que são mirror is concluded. | _Friendships stated by the other friend that the Symmetric rule mirrors to this one._ |
| Friend Count | Calculado como o stated friend count mais o mirrored friend count. | _The is friend of links this individual's card lists: the friendships it stated, and those stated by the other friend that the Symmetric rule concludes for it._ |
| Big School Min Size | Obtido do reasoning vinculado. | _The town's setting BigSchoolMinSize, from the one Reasoning row._ |
| Is Big School | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “school” está ativado e o student count é pelo menos o big school min size. | _A big school: a school with at least as many students as the town's setting (each who attends it is a Student, by the domain of attends). Open world: TRUE, or not known._ |
| Is Empty Building | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “school” está ativado e o student count é 0. | _An empty building: a school nobody attends. Defined by the town from what is stated, so it follows the students, and never stated._ |
| Big School Enrollment Count | O número de enrollments do individual que são school is big. | _How many big schools this individual attends._ |
| Attends Big School | Verdadeiro quando o big school enrollment count é maior que 0. | _Attends at least one big school._ |
| Is Person and School | Verdadeiro quando tudo o que segue é verdadeiro: pelo menos uma das seguintes é verdadeira: o indicador “person” está ativado ou o indicador “student” está ativado e o indicador “school” está ativado. | _A contradiction: nothing is both a person and a school (the classes are disjoint, and a Student is a kind of Person, so a student that is a school counts too)._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Label | Sort Order | Portrait Image ƒ | Portrait Name ƒ | Portrait Page ƒ | Symmetric is on ƒ | Domain Range is on ƒ | Subclass is on ƒ | Is Asserted Person | Is Asserted School | Is Asserted Student | Age | Has Age ƒ | Stated Fact Count ƒ | Count of Grade Level Records ƒ | Latest Grade Level Seq ƒ | Latest Grade Level Record ƒ | Has Grade Level ƒ | Current Grade Level Record ƒ | Grade Level ƒ | Count of Role Records ƒ | Latest Role Seq ƒ | Latest Role Record ƒ | Has Role ƒ | Current Role Record ƒ | Role ƒ | School Count ƒ | Student Count ƒ | Has Student Evidence ƒ | Is Student by Domain ƒ | Is Student ƒ | Is Student Concluded ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Person Concluded ƒ | Is School by Range ƒ | Is School ƒ | Is School Concluded ƒ | Classes ƒ | Child Count ƒ | Parent Count ƒ | Grandchild Count ƒ | Grandparent Count ƒ | Descendant Count ƒ | Ancestor Count ƒ | Stated Spouse Count ƒ | Mirrored Spouse Count ƒ | Spouse Count ƒ | Stated Friend Count ƒ | Mirrored Friend Count ƒ | Friend Count ƒ | Big School Min Size ƒ | Is Big School ƒ | Is Empty Building ƒ | Big School Enrollment Count ƒ | Attends Big School ƒ | Is Person and School ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy | Randy | 2 | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 2 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |
| Stan | Stan | 3 | https://static.wikia.nocookie.net/southpark/images/c/c6/Stan-marsh-0.png/revision/latest | Stan Marsh | https://southpark.fandom.com/wiki/Stan_Marsh | true | true | false | true | false | false | — | false | 1 | 1 | 8 | Stan\|hasGradeLevel\|8 | true | Stan\|hasGradeLevel\|8 | 4 | 1 | 9 | Stan\|hasRole\|9 | true | Stan\|hasRole\|9 | Student | 1 | 0 | true | true | true | true | false | true | — | false | — | — | Person, Student | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 2 | — | — | 1 | true | — |
| Sharon | Sharon | 4 | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Parenthood** | One row per parenthood: a parent and a child. Her ontology states it from either end (isParentOf, isChildOf), so the row says which end stated it, and her Inverse rule is the row read from the other end: nothing more is stored. A person has many children and a child more than one parent, so the link is an entity of its own. | — |
| Name | Calculado como o parent label, seguido de “ is parent of ”, seguido de o child label. | _The parenthood in words, from the parent's end._ |
| Reasoning | Um atributo definido. | _The world this row belongs to._ |
| Parent | Um atributo definido. | _The parent._ |
| Child | Um atributo definido. | _The child._ |
| Is Stated As Parent of | Verdadeiro quando uma cadeia vazia. | _Stated from the parent's end (her isParentOf)._ |
| Is Stated As Child of | Verdadeiro quando uma cadeia vazia. | _Stated from the child's end (her isChildOf)._ |
| Parent Label | Obtido do parent vinculado. | _The parent's name._ |
| Child Label | Obtido do child vinculado. | _The child's name._ |
| Inverse is on | Verdadeiro quando o reasoning vinculado é on. | _The Inverse rule's switch._ |
| Symmetric is on | Verdadeiro quando o reasoning vinculado é on. | _The Symmetric rule's switch._ |
| Disjoint is on | Verdadeiro quando o reasoning vinculado é on. | _The Disjoint rule's switch._ |
| Parent of Holds | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “stated as parent of” está ativado ou tudo o que segue é verdadeiro: o indicador “inverse is on” está ativado e o indicador “stated as child of” está ativado. | _Her isParentOf fact holds: stated, or the Inverse rule reads it from the child's statement._ |
| Child of Holds | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “stated as child of” está ativado ou tudo o que segue é verdadeiro: o indicador “inverse is on” está ativado e o indicador “stated as parent of” está ativado. | _Her isChildOf fact holds: stated, or the Inverse rule reads it from the parent's statement._ |
| Parent of is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “parent of holds” está ativado e o indicador “stated as parent of” não está ativado. | _isParentOf is a conclusion here: it holds and nobody stated it._ |
| Child of is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “child of holds” está ativado e o indicador “stated as child of” não está ativado. | _isChildOf is a conclusion here: it holds and nobody stated it._ |
| Parent Child Key | Calculado como o parent, seguido de “|”, seguido de o child. | _The pair, parent first._ |
| Child Parent Key | Calculado como o child, seguido de “|”, seguido de o parent. | _The pair, child first._ |
| Spouse As Stated Count | O número de marriages relacionados a o parenthood. | _Marriages stated from this parent to this child._ |
| Spouse As Mirrored Count | O número de marriages relacionados a o parenthood. | _Marriages stated from this child to this parent, which the Symmetric rule mirrors._ |
| Parent is Spouse of Child | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o spouse as stated count é maior que 0 ou tudo o que segue é verdadeiro: o indicador “symmetric is on” está ativado e o spouse as mirrored count é maior que 0. | _The parent is also the child's spouse: stated, or mirrored by the Symmetric rule._ |
| Is Contradiction | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “disjoint is on” está ativado; o indicador “parent of holds” está ativado; e o indicador “parent is spouse of child” está ativado. | _The Disjoint rule objects: the parent is also the spouse of the same person._ |
| Is Self Link | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “parent of holds” está ativado e o parent é o child. | _A contradiction: nobody is their own parent (isParentOf is irreflexive)._ |
| Reverse Row Count | O número de parenthoods do parenthood que são parent of holds. | _How many parenthoods run the other way between the same two people and hold as parent of._ |
| Is Reversed | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “parent of holds” está ativado; o reverse row count é maior que 0; e o parent não é o child. | _A contradiction: two people cannot each be the other's parent (isParentOf is asymmetric)._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Is Stated As Parent of | Is Stated As Child of | Parent Label ƒ | Child Label ƒ | Inverse is on ƒ | Symmetric is on ƒ | Disjoint is on ƒ | Parent of Holds ƒ | Child of Holds ƒ | Parent of is Concluded ƒ | Child of is Concluded ƒ | Parent Child Key ƒ | Child Parent Key ƒ | Spouse As Stated Count ƒ | Spouse As Mirrored Count ƒ | Parent is Spouse of Child ƒ | Is Contradiction ƒ | Is Self Link ƒ | Reverse Row Count ƒ | Is Reversed ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is parent of Stan | true | false | Randy | Stan | true | true | false | true | true | — | true | Randy\|Stan | Stan\|Randy | 0 | 0 | false | — | — | 0 | — |
| Randy is parent of Shelly | true | false | Randy | Shelly | true | true | false | true | true | — | true | Randy\|Shelly | Shelly\|Randy | 0 | 0 | false | — | — | 0 | — |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Marriage** | One row per stated isSpouseOf fact. A marriage has no direction: her Symmetric rule is the same row read from its second partner's end, a conclusion unless that partner stated it too. | — |
| Name | Calculado como o partner a label, seguido de “ is spouse of ”, seguido de o partner b label. | _The stated fact in words._ |
| Reasoning | Um atributo definido. | _The world this row belongs to._ |
| Partner a | Um atributo definido. | _Who stated it (the subject of isSpouseOf)._ |
| Partner B | Um atributo definido. | _The other one (the object of isSpouseOf)._ |
| Partner a Label | Obtido do partner a vinculado. | _The first one's name._ |
| Partner B Label | Obtido do partner b vinculado. | _The other one's name._ |
| Symmetric is on | Verdadeiro quando o reasoning vinculado é on. | _The Symmetric rule's switch._ |
| Pair Key | Calculado como a partner a, seguido de “|”, seguido de o partner b. | _The pair as stated._ |
| Reverse Key | Calculado como o partner b, seguido de “|”, seguido de a partner a. | _The same pair from the other end._ |
| Reverse Stated Count | O número de marriages relacionados a o marriage. | _Rows stating the same link from the other end._ |
| Reverse is Stated | Verdadeiro quando o reverse stated count é maior que 0. | _The other one stated it too._ |
| Mirror is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “symmetric is on” está ativado e o indicador “reverse is stated” não está ativado. | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | Verdadeiro quando a partner a é o partner b. | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Partner a Label ƒ | Partner B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Randy is spouse of Sharon | Randy | Sharon | true | Randy\|Sharon | Sharon\|Randy | 0 | false | true | — |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Friendship** | One row per stated isFriendOf fact, read both ways by the Symmetric rule, like a marriage. | — |
| Name | Calculado como o friend a label, seguido de “ is friend of ”, seguido de o friend b label. | _The stated fact in words._ |
| Reasoning | Um atributo definido. | _The world this row belongs to._ |
| Friend a | Um atributo definido. | _Who stated it (the subject of isFriendOf)._ |
| Friend B | Um atributo definido. | _The other one (the object of isFriendOf)._ |
| Friend a Label | Obtido do friend a vinculado. | _The first one's name._ |
| Friend B Label | Obtido do friend b vinculado. | _The other one's name._ |
| Symmetric is on | Verdadeiro quando o reasoning vinculado é on. | _The Symmetric rule's switch._ |
| Pair Key | Calculado como a friend a, seguido de “|”, seguido de o friend b. | _The pair as stated._ |
| Reverse Key | Calculado como o friend b, seguido de “|”, seguido de a friend a. | _The same pair from the other end._ |
| Reverse Stated Count | O número de friendships relacionados a o friendship. | _Rows stating the same link from the other end._ |
| Reverse is Stated | Verdadeiro quando o reverse stated count é maior que 0. | _The other one stated it too._ |
| Mirror is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “symmetric is on” está ativado e o indicador “reverse is stated” não está ativado. | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | Verdadeiro quando a friend a é o friend b. | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Friend a Label ƒ | Friend B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Stan is friend of Kyle | Stan | Kyle | true | Stan\|Kyle | Kyle\|Stan | 0 | false | true | — |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Enrollment** | One row per stated attends fact: who attends which place. Her Domain and range rule reads both ends: the one who attends is a Person, the place attended is a School. | — |
| Name | Calculado como o student label, seguido de “ attends ”, seguido de o school label. | _The stated fact in words._ |
| Reasoning | Um atributo definido. | _The world this row belongs to._ |
| Student | Um atributo definido. | _Who attends._ |
| School | Um atributo definido. | _The place attended._ |
| Student Label | Obtido do student vinculado. | _The student's name._ |
| School Label | Obtido do school vinculado. | _The place's name._ |
| School is Big | Verdadeiro quando o school vinculado é um big school. | _Whether the school attended is a big school._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Student Label ƒ | School Label ƒ | School is Big ƒ |
|---|---|---|---|
| Stan attends South Park Elementary | Stan | South Park Elementary | true |
| Kyle attends South Park Elementary | Kyle | South Park Elementary | true |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Grandparenthood** | Her Property chain rule (a parent of a parent is a grandparent), as rows: every ordered pair of parenthoods is a candidate, and it holds when both parenthoods hold and the first one's child is the second one's parent. A formula cannot add a row, so the candidates are rows; which of them hold is computed. Two paths between the same two people are one conclusion. | — |
| Name | Determinado por prioridade: o grandparent label, seguido de “ is grandparent of ”, seguido de o grandchild label se o indicador “links” está ativado; em todos os outros casos, “(”, seguido de o upper link, seguido de “ does not lead to ”, seguido de o lower link, seguido de “)”. | _The grandparenthood in words, or why this pair is none._ |
| Reasoning | Um atributo definido. | _The world this row belongs to._ |
| Upper Link | Um atributo definido. | _The parenthood nearer the grandparent._ |
| Lower Link | Um atributo definido. | _The parenthood nearer the grandchild._ |
| Path Number | Um atributo definido. | _A number of its own for each candidate, to tell two paths between the same two people apart._ |
| Grandparent | Obtido do upper link vinculado. | _The upper parenthood's parent._ |
| Upper Child | Obtido do upper link vinculado. | _The upper parenthood's child._ |
| Lower Parent | Obtido do lower link vinculado. | _The lower parenthood's parent._ |
| Grandchild | Obtido do lower link vinculado. | _The lower parenthood's child._ |
| Grandparent Label | Obtido do upper link vinculado. | _The grandparent's name._ |
| Grandchild Label | Obtido do lower link vinculado. | _The grandchild's name._ |
| Upper Holds | Verdadeiro quando o upper link vinculado é parent of holds. | _The upper isParentOf fact holds._ |
| Lower Holds | Verdadeiro quando o lower link vinculado é parent of holds. | _The lower isParentOf fact holds._ |
| Links | Verdadeiro quando tudo o que segue é verdadeiro: o upper child é o lower parent e o grandparent não é o grandchild. | _The two parenthoods meet in one person, and lead from one person to another._ |
| Chain is on | Verdadeiro quando o reasoning vinculado é on. | _The Property chain rule's switch._ |
| Grandparent is Defined | Verdadeiro quando o reasoning vinculado é defined. | _Whether isGrandparentOf is in the town's ontology._ |
| Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “links” está ativado; o indicador “chain is on” está ativado; o indicador “grandparent is defined” está ativado; o indicador “upper holds” está ativado; e o indicador “lower holds” está ativado. | _This path makes a grandparent: the rule is on, grandparent is in the ontology, both parenthoods hold and they meet._ |
| Holds Unit | Determinado por prioridade: 1 se o indicador “holds” está ativado; em todos os outros casos, 0. | _1 when the path holds._ |
| Pair Key | Determinado por prioridade: o grandparent, seguido de “|isGrandparentOf|”, seguido de o grandchild se o indicador “links” está ativado; em todos os outros casos, uma cadeia vazia. | _Her isGrandparentOf fact this path would conclude._ |
| First Holding Path | O menor valor de path number entre os grandparenthoods do grandparenthood que satisfazem: unit. | _The lowest-numbered path that holds between the same two people._ |
| Is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “holds” está ativado e o path number é o first holding path. | _The grandparenthood as one conclusion: this path holds and is the first that does._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Path Number | Grandparent ƒ | Upper Child ƒ | Lower Parent ƒ | Grandchild ƒ | Grandparent Label ƒ | Grandchild Label ƒ | Upper Holds ƒ | Lower Holds ƒ | Links ƒ | Chain is on ƒ | Grandparent is Defined ƒ | Holds ƒ | Holds Unit ƒ | Pair Key ƒ | First Holding Path ƒ | Is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| (Randy\|isParentOf\|Stan does not lead to Randy\|isParentOf\|Shelly) | 2 | Randy | Stan | Randy | Shelly | Randy | Shelly | true | true | false | false | false | — | 0 | — | 0 | — |
| (Randy\|isParentOf\|Shelly does not lead to Randy\|isParentOf\|Stan) | 3 | Randy | Shelly | Randy | Stan | Randy | Stan | true | true | false | false | false | — | 0 | — | 0 | — |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Ancestry** | Her fact isAncestorOf, which this rebuild added: one candidate row for every ordered pair of individuals (a formula cannot add a row). The pair holds when somebody stated it (IsStated), when the Subproperty rule is on and the first is known to be the second's parent, or when the Transitive rule joins two ancestries that meet (AncestryPaths). The Transitive rule is applied in three rounds, each doubling the reach, and Reasoning.IsComplete says whether a fourth would add anything. A closure field would say the same in one line, but its edges would have to be the parenthoods that hold, which is computed, and a workbook cannot close over a computed column. | — |
| Name | Calculado como o ancestor label, seguido de “ is ancestor of ”, seguido de o descendant label. | _The ancestry in words._ |
| Reasoning | Um atributo definido. | _The world this row belongs to._ |
| Ancestor | Um atributo definido. | _The one who would be the ancestor._ |
| Descendant | Um atributo definido. | _The one who would be the descendant._ |
| Pair Number | Um atributo definido. | _A number of its own for each candidate._ |
| Is Stated | Verdadeiro quando uma cadeia vazia. | _Her fact isAncestorOf, stated outright. Nobody has to state one: the Subproperty and Transitive rules conclude them._ |
| Ancestor Label | Obtido do ancestor vinculado. | _The ancestor's name._ |
| Descendant Label | Obtido do descendant vinculado. | _The descendant's name._ |
| Subproperty is on | Verdadeiro quando o reasoning vinculado é on. | _The Subproperty rule's switch._ |
| Ancestor is Defined | Verdadeiro quando o reasoning vinculado é defined. | _Whether isAncestorOf is in the town's ontology._ |
| Pair Key | Calculado como o ancestor, seguido de “|”, seguido de o descendant. | _The pair as a parenthood names it: ancestor\|descendant._ |
| Holding Parenthood Count | O número de parenthoods do ancestry que são parent of holds. | _Parenthoods between the two that hold as parent-of: stated from the parent's end, or from the child's with the Inverse rule on._ |
| Follows From Parenthood | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “subproperty is on” está ativado; o indicador “ancestor is defined” está ativado; e o holding parenthood count é maior que 0. | _The Subproperty rule: a parent is also an ancestor. True when the rule is on, ancestor is in the ontology and the first is known to be the second's parent._ |
| Holds Directly | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “stated” está ativado ou o indicador “follows from parenthood” está ativado. | _TRUE when the ancestry is stated or follows from a parenthood: what the Transitive rule starts from. TRUE or not known, never FALSE._ |
| Count of Paths in Round1 | O total de fires in round1 unit entre os ancestry paths relacionados a o ancestry. | _Paths that conclude this ancestry in the first round._ |
| Holds After Round1 | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “holds directly” está ativado ou o count of paths in round1 é maior que 0. | _TRUE when the ancestry holds by the end of the first round: every line of up to 2 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round2 | O total de fires in round2 unit entre os ancestry paths relacionados a o ancestry. | _Paths that conclude this ancestry in the second round._ |
| Holds After Round2 | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “holds after round1” está ativado ou o count of paths in round2 é maior que 0. | _TRUE when the ancestry holds by the end of the second round: every line of up to 4 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round3 | O total de fires in round3 unit entre os ancestry paths relacionados a o ancestry. | _Paths that conclude this ancestry in the third round._ |
| Holds After Round3 | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “holds after round2” está ativado ou o count of paths in round3 é maior que 0. | _TRUE when the ancestry holds by the end of the third round: every line of up to 8 links. TRUE or not known, never FALSE._ |
| Holds | Verdadeiro quando o indicador “holds after round3” está ativado. | _Her fact isAncestorOf: TRUE when stated, or concluded by the Subproperty or the Transitive rule. TRUE or not known, never FALSE._ |
| Is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “holds” está ativado e o indicador “stated” não está ativado. | _TRUE when the ancestry holds and nobody stated it._ |
| Is Concluded From Parenthood | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “concluded” está ativado e o indicador “follows from parenthood” está ativado. | _A conclusion of the Subproperty rule: the ancestor is the descendant's parent._ |
| Is Concluded Through Others | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “concluded” está ativado e o indicador “follows from parenthood” não está ativado. | _A conclusion of the Transitive rule: an ancestor of an ancestor._ |
| Count of Pending Paths | O total de pending unit entre os ancestry paths relacionados a o ancestry. | _Paths whose two halves hold while this ancestry does not: what a further round would conclude._ |
| Is Pending | Verdadeiro quando o count of pending paths é maior que 0. | _True when the Transitive rule concludes this ancestry and three rounds did not reach it._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Pair Number | Is Stated | Ancestor Label ƒ | Descendant Label ƒ | Subproperty is on ƒ | Ancestor is Defined ƒ | Pair Key ƒ | Holding Parenthood Count ƒ | Follows From Parenthood ƒ | Holds Directly ƒ | Count of Paths in Round1 ƒ | Holds After Round1 ƒ | Count of Paths in Round2 ƒ | Holds After Round2 ƒ | Count of Paths in Round3 ƒ | Holds After Round3 ƒ | Holds ƒ | Is Concluded ƒ | Is Concluded From Parenthood ƒ | Is Concluded Through Others ƒ | Count of Pending Paths ƒ | Is Pending ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Stan | 2 | false | Randy | Stan | false | false | Randy\|Stan | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Sharon | 3 | false | Randy | Sharon | false | false | Randy\|Sharon | 0 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Shelly | 4 | false | Randy | Shelly | false | false | Randy\|Shelly | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Ancestry Path** | Her Transitive rule (an ancestor of an ancestor is an ancestor), as rows: two ancestries that meet in the middle are a candidate for the ancestry they make up. Each round reads what held after the round before, so the reach doubles: two links after the first, four after the second, up to 8 after the third. A path whose halves hold while its whole does not is pending, and Reasoning counts those. | — |
| Name | Calculado como o ancestor label, seguido de “ is ancestor of ”, seguido de o descendant label, seguido de “ through ”, seguido de o middle label. | _The path in words._ |
| Reasoning | Um atributo definido. | _The world this row belongs to._ |
| Upper | Um atributo definido. | _The ancestry nearer the ancestor: from the ancestor to the one in the middle._ |
| Lower | Um atributo definido. | _The ancestry nearer the descendant: from the one in the middle to the descendant._ |
| Whole | Um atributo definido. | _The ancestry the two make up: from the upper one's ancestor to the lower one's descendant._ |
| Path Number | Um atributo definido. | _A number of its own for each candidate._ |
| Ancestor Label | Obtido do upper vinculado. | _The ancestor's name._ |
| Middle Label | O descendant label do upper vinculado do ancestry path. | _The name of the one in the middle._ |
| Descendant Label | Obtido do lower vinculado. | _The descendant's name._ |
| Transitive is on | Verdadeiro quando o reasoning vinculado é on. | _The Transitive rule's switch._ |
| Upper Holds Directly | Verdadeiro quando o upper vinculado é holds directly. | _Whether the upper ancestry holds before the first round._ |
| Lower Holds Directly | Verdadeiro quando o lower vinculado é holds directly. | _Whether the lower ancestry holds before the first round._ |
| Upper Holds After Round1 | Verdadeiro quando o upper vinculado é holds after round1. | _Whether the upper ancestry holds after the first round._ |
| Lower Holds After Round1 | Verdadeiro quando o lower vinculado é holds after round1. | _Whether the lower ancestry holds after the first round._ |
| Upper Holds After Round2 | Verdadeiro quando o upper vinculado é holds after round2. | _Whether the upper ancestry holds after the second round._ |
| Lower Holds After Round2 | Verdadeiro quando o lower vinculado é holds after round2. | _Whether the lower ancestry holds after the second round._ |
| Upper Holds | Verdadeiro quando o upper vinculado é holds. | _Whether the upper ancestry holds._ |
| Lower Holds | Verdadeiro quando o lower vinculado é holds. | _Whether the lower ancestry holds._ |
| Whole Holds | Verdadeiro quando o whole vinculado é holds. | _Whether the ancestry the two make up holds._ |
| Fires in Round1 Unit | Determinado por prioridade: 1 se tudo o que segue é verdadeiro: o indicador “transitive is on” está ativado; o indicador “upper holds directly” está ativado; e o indicador “lower holds directly” está ativado; em todos os outros casos, 0. | _1 when the Transitive rule is on and both halves hold going into the first round._ |
| Fires in Round2 Unit | Determinado por prioridade: 1 se tudo o que segue é verdadeiro: o indicador “transitive is on” está ativado; o indicador “upper holds after round1” está ativado; e o indicador “lower holds after round1” está ativado; em todos os outros casos, 0. | _1 when the Transitive rule is on and both halves hold going into the second round._ |
| Fires in Round3 Unit | Determinado por prioridade: 1 se tudo o que segue é verdadeiro: o indicador “transitive is on” está ativado; o indicador “upper holds after round2” está ativado; e o indicador “lower holds after round2” está ativado; em todos os outros casos, 0. | _1 when the Transitive rule is on and both halves hold going into the third round._ |
| Pending Unit | Determinado por prioridade: 1 se tudo o que segue é verdadeiro: o indicador “transitive is on” está ativado; o indicador “upper holds” está ativado; o indicador “lower holds” está ativado; e o indicador “whole holds” não está ativado; em todos os outros casos, 0. | _1 when the Transitive rule is on and both halves hold, and the whole does not: three rounds were not enough to reach it._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Path Number | Ancestor Label ƒ | Middle Label ƒ | Descendant Label ƒ | Transitive is on ƒ | Upper Holds Directly ƒ | Lower Holds Directly ƒ | Upper Holds After Round1 ƒ | Lower Holds After Round1 ƒ | Upper Holds After Round2 ƒ | Lower Holds After Round2 ƒ | Upper Holds ƒ | Lower Holds ƒ | Whole Holds ƒ | Fires in Round1 Unit ƒ | Fires in Round2 Unit ƒ | Fires in Round3 Unit ƒ | Pending Unit ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Sharon through Stan | 7 | Randy | Stan | Sharon | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Shelly through Stan | 8 | Randy | Stan | Shelly | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Kyle through Stan | 9 | Randy | Stan | Kyle | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Grade Level Record** | Every grade level stated for an individual, kept when a later one replaces it: her page keeps one current grade. Which one is in effect is time (which was stated last); a record can also be switched off. | — |
| Name | Calculado como o individual label, seguido de “ has grade level ”, seguido de o grade level. | _The stated fact in words._ |
| Reasoning | Um atributo definido. | _The world this row belongs to._ |
| Individual | Um atributo definido. | _Whose record this is._ |
| Individual Label | Obtido do individual vinculado. | _The individual's name._ |
| Grade Level | Um atributo definido. | _The value stated._ |
| Stated Seq | Um atributo definido. | _When it was stated: a later statement has a higher number._ |
| Is on | Verdadeiro quando uma cadeia vazia. | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | O latest grade level seq do individual vinculado do grade level record. | _When the individual's latest record of this kind was stated._ |
| Is Current | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “on” está ativado e o stated seq é o individual latest seq. | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Individual Label ƒ | Grade Level | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has grade level 4 | Stan | 4 | 8 | true | 8 | true |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Role Record** | Every role stated for an individual; the latest one stated is in effect, like a grade level. | — |
| Name | Calculado como o individual label, seguido de “ has role ”, seguido de o role. | _The stated fact in words._ |
| Reasoning | Um atributo definido. | _The world this row belongs to._ |
| Individual | Um atributo definido. | _Whose record this is._ |
| Individual Label | Obtido do individual vinculado. | _The individual's name._ |
| Role | Um atributo definido. | _The value stated._ |
| Stated Seq | Um atributo definido. | _When it was stated: a later statement has a higher number._ |
| Is on | Verdadeiro quando uma cadeia vazia. | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | O latest role seq do individual vinculado do role record. | _When the individual's latest record of this kind was stated._ |
| Is Current | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “on” está ativado e o stated seq é o individual latest seq. | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Individual Label ƒ | Role | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has role Student | Stan | Student | 9 | true | 9 | true |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Other Fact** | Stated facts of her ontology that this model has no table or column for: a property nobody has modelled yet, a second age, a fact about a class. They are carried word for word, counted as stated, and go back to her ontology unchanged; no rule here reads them. Give a property a column or a table (and a FactPatterns row) and its facts move there. | — |
| Name | Calculado como o subject, seguido de um espaço, seguido de o property, seguido de um espaço, seguido de o object text. | _The stated fact, in her ontology's own terms._ |
| Reasoning | Um atributo definido. | _The world this row belongs to._ |
| Subject | Um atributo definido. | _The subject's key in her ontology._ |
| Property | Um atributo definido. | _The property's key in her ontology._ |
| Object Text | Um atributo definido. | _The object's key, or the value._ |
| Stated Seq | Um atributo definido. | _When it was stated._ |
| Symmetric is on | Verdadeiro quando o reasoning vinculado é on. | _The Symmetric rule's switch._ |
| Property is Symmetric | Verdadeiro quando o property vinculado é symmetric. | _Whether the fact's property is symmetric._ |
| Property is Individual | Verdadeiro quando o property vinculado é um individual. | _Whether the fact's property takes individuals as its values (a link) and not a text or a number._ |
| Pair Key | Calculado como o property, seguido de “|”, seguido de o subject, seguido de “|”, seguido de o object text. | _The fact as one text: its property, its subject and its object._ |
| Reverse Key | Calculado como o property, seguido de “|”, seguido de o object text, seguido de “|”, seguido de o subject. | _The same fact read from the other end._ |
| Reverse Stated Count | O número de other facts relacionados a o other fact. | _Facts stating the same link from the other end._ |
| Reverse is Stated | Verdadeiro quando o reverse stated count é maior que 0. | _The other end states it too._ |
| Mirror is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “symmetric is on” está ativado; o indicador “property is symmetric” está ativado; o indicador “property is individual” está ativado; e o indicador “reverse is stated” não está ativado. | _The mirrored fact is a conclusion: the property is a symmetric link, the Symmetric rule is on and the other end did not state it._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Subject | Property | Object Text | Stated Seq | Symmetric is on ƒ | Property is Symmetric ƒ | Property is Individual ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Shelly isJuggler true | Shelly | isJuggler | true | 13 | true | false | — | isJuggler\|Shelly\|true | isJuggler\|true\|Shelly | 0 | false | — |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Other Property** | Her properties that no FactPatterns row gives a table or a column: a property added in her ontology or its concept form (favoriteColor, say). Each is a row here, as her Properties table has it, so this model can say whatever her ontology can; the values stated with it are OtherFacts. The rows follow her ontology (it is where a property is added, renamed or removed). Give a property a column or a table and a FactPatterns row, and it leaves this table. | — |
| Name | Igual a label. | _The property, as the page words it._ |
| Reasoning | Um atributo definido. | _The world this row belongs to._ |
| Label | Um atributo definido. | _How the page words the property._ |
| Property Kind | Um atributo definido. | _datatype (its value is a value, such as a colour) or object (its value is another individual)._ |
| Datatype | Um atributo definido. | _The kind of value a datatype property takes, as her ontology says it (xsd:string)._ |
| Domain Class | Um atributo definido. | _The class of what the property is about, if her ontology says one._ |
| Range Class | Um atributo definido. | _The class of the individual an object property points at, if her ontology says one._ |
| Has One Current Value | Verdadeiro quando uma cadeia vazia. | _Her ontology keeps one current value of the property per individual._ |
| Is Symmetric | Verdadeiro quando uma cadeia vazia. | _Whether the property is symmetric in her ontology: with the Symmetric rule on, a fact stated one way is concluded the other (OtherFacts MirrorIsConcluded)._ |
| Sort Order | Um atributo definido. | _Position among her properties._ |
| Value is Individual | Verdadeiro quando o property kind é “object”. | _Its values are individuals of the town (an object property), not values such as a colour._ |
| Count of Stated Facts | O número de other facts relacionados a o other property. | _Stated facts that use the property._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Label | Property Kind | Datatype | Domain Class | Range Class | Has One Current Value | Is Symmetric | Sort Order | Value is Individual ƒ | Count of Stated Facts ƒ |
|---|---|---|---|---|---|---|---|---|---|---|
| has favorite color | has favorite color | datatype | xsd:string | Person | — | true | false | 12 | — | 0 |
| has address | has address | datatype | xsd:string | Person | — | true | false | 13 | — | 0 |
| is juggler | is juggler | datatype | xsd:boolean | Person | — | true | false | 14 | — | 1 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Property Definition** | Each property a fact can be stated with, and whether it is part of the town's ontology now. | — |
| Name | Igual a label. | _The property, as the page words it._ |
| Reasoning | Um atributo definido. | _The world this row belongs to._ |
| Label | Um atributo definido. | _How the page words the property._ |
| Is Defined | Verdadeiro quando uma cadeia vazia. | _The property is part of the town's ontology. Switched off, its facts are kept in her ontology but none is in effect, so the town holds none of them and the pages do not offer it._ |
| Grandparent Defined Unit | Determinado por prioridade: 1 se tudo o que segue é verdadeiro: o indicador “defined” está ativado e o property definition ID é “isGrandparentOf”; em todos os outros casos, 0. | _1 when this row is isGrandparentOf and it is in the town's ontology._ |
| Ancestor Defined Unit | Determinado por prioridade: 1 se tudo o que segue é verdadeiro: o indicador “defined” está ativado e o property definition ID é “isAncestorOf”; em todos os outros casos, 0. | _1 when this row is isAncestorOf and it is in the town's ontology._ |
| Pick Group | Um atributo definido. | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Sort Order | Um atributo definido. | _Position among her properties._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Label | Is Defined | Grandparent Defined Unit ƒ | Ancestor Defined Unit ƒ | Pick Group | Sort Order |
|---|---|---|---|---|---|---|
| is parent of | is parent of | true | 0 | 0 | family | 1 |
| is child of | is child of | true | 0 | 0 | family | 2 |
| is spouse of | is spouse of | true | 0 | 0 | family | 3 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Pick Group** | The groups the town's pop-up sorts its picks into (a relationship, a rule and a defined class each belong to one, by their PickGroup): a new group is a row. A pick with no group (a property an AI just added) lands in Other. | — |
| Name | Igual a label. | _The group, as the page words it._ |
| Label | Um atributo definido. | _How the pop-up words the group._ |
| Description | Um atributo definido. | _What the group is about, in plain words: the hover over its heading._ |
| Sort Order | Um atributo definido. | _Position of the group in the pop-up._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Family | Family | Who is whose: parents, children, spouses, and what follows down the generations. | 1 |
| Friends and siblings | Friends and siblings | Links that hold both ways: who plays with whom, who fights whom. | 2 |
| School | School | Who attends where, what that makes somebody (a Student) and somewhere (a School), and what a school is that the town works out. | 3 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Pick Link** | Connections between picks that no axiom column states (a class the closed world defines, the classes a rule produces); the others are read from ERBTables axioms and ERBFields OWL definitions, never stored here. | — |
| Name | Igual a pick link ID. | _The connection's key._ |
| From Pick | Um atributo definido. | _A FactPatterns id (rule:domain, defined:isA:BigSchool), a PropertyDefinitions id (attends) or a class name (Student, School)._ |
| Relation | Um atributo definido. | _produces (a rule makes a class), reads (a class reads another class), counts (a class counts the rows of a relationship), needs (it cannot work without the other: ticking it switches the other on)._ |
| To Pick | Um atributo definido. | _The other end of the connection._ |
| Is Required | Verdadeiro quando uma cadeia vazia. | _True when FromPick cannot work without ToPick: ticking FromPick switches ToPick on, and ToPick cannot be switched off while FromPick is on._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | From Pick | Relation | To Pick | Is Required |
|---|---|---|---|---|
| rule:domain\|produces\|Student | rule:domain | produces | Student | false |
| rule:domain\|produces\|School | rule:domain | produces | School | false |
| defined:isA:EmptyBuilding\|counts\|attends | defined:isA:EmptyBuilding | counts | attends | true |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Street Feature** | Everything the street can draw, one row each; whether it does now is the field of the one world row the row's SwitchField names. The street shows what it is given: it knows how to draw friends playing, a juggler, siblings fighting, a favorite color, an address, a student's cap, a big school with its bus, an empty school, and nothing of what gives somebody a sibling or makes them a juggler. A row switched off makes the street skip that drawing (the town still holds the fact), so the street can be shown with few of its features or all. The switches are the town's: an unsaved change, part of every version, and a template or a reset brings version 1's. | — |
| Name | Igual a label. | _The drawing, as the page words it._ |
| Reasoning | Um atributo definido. | _The world this row belongs to._ |
| Label | Um atributo definido. | _How the page words the drawing._ |
| Description | Um atributo definido. | _What the street draws, in plain words, and which fact of the town it reads: the hover over the drawing's switch._ |
| Street Feature Group | Um atributo definido. | _The heading this feature is listed under in the street's settings (a StreetFeatureGroups row). Blank: listed under Other._ |
| Switch Field | Um atributo definido. | _The field of the one world row (Reasoning, and the ontology's Graphs row field of the same name) that says whether the street draws this feature. A feature is off only when that field is false._ |
| Sort Order | Um atributo definido. | _Position in the list._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Label | Description | Switch Field | Sort Order |
|---|---|---|---|---|
| Friends play at the park | Friends play at the park | Friends (is friend of, both ways) go to the park every afternoon, school or not, and play there together until it is time to go home. Reads the Friendships. | StreetFriendsPlayIsOn | 1 |
| A juggler juggles | A juggler juggles | Whoever is a juggler (is juggler: true) goes to the spot beside the park in a clown hat and juggles three balls, and ignores their friends. Off, they are a person like any other and play with their friends. | StreetJugglerIsOn | 2 |
| Siblings fight at night | Siblings fight at night | Two people of whom is sibling of is said (from either end) who live in one house fight each night: they shake in a cloud of dust and stars. Reads is sibling of. | StreetSiblingFightsIsOn | 3 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Street Feature Group** | The headings the street's settings group its features under. A catalog: which features are on is said by the world row (each feature's SwitchField). | — |
| Name | Igual a label. | _The group's name._ |
| Label | Um atributo definido. | _The group's heading in the street's settings._ |
| Description | Um atributo definido. | _What the group's features have in common: the hover of its heading._ |
| Sort Order | Um atributo definido. | _Order of the groups in the street's settings._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Out and about | Out and about | What people do on the street: play, juggle, fight. | 1 |
| Who they are | Who they are | What a person's picture and house say about them: a color, an address, a cap. | 2 |
| Schools | Schools | Whether children go to school, and how schools are drawn: big, with a bus, or empty. | 3 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Fact Pattern** | Where each kind of fact of her ontology lives in this model, and where each of her conclusions shows. This is the contract the two rulebooks are kept level by: tools/ontology-to-sdlaf.mjs fills this model's rows from her stated facts, tools/sdlaf-to-ontology.mjs states this model's rows as her facts, and a test holds the two to the same conclusions. Kinds: things (the table of individuals: its Label, SortOrder and Portrait are the thing's), portraits (the pictures, the same rows in both), class (an asserted class is a yes/no column), attribute (a value is a column), record (each statement is a row, the latest in effect), link (a row between two individuals; a flag when one table holds two properties, and when the table's rows are candidates: the flag then says which candidate is stated), other (carried word for word), properties (her properties no pattern names, as rows, so the model can say whatever her ontology can: its ObjectField words the property, its FlagField says its values are individuals), pairs (candidate rows: every ordered pair of another table's rows; with StartField and EndField, only two rows that meet, the first one's end being the second one's start; with WholeField, only where the source table has the row running from the first one's start to the second one's end, which the candidate then links to), lineage (the link the family tree is drawn by: its subject stands a generation above its object), conclusion and contradiction (the computed flag that says so), pending (a count of conclusions the rounds did not reach), switch (a rule's switch), total (a count of the whole town), setting (a value of the world row the rules read; ObjectField names the field, which the ontology's world row has under the same name), street (a setting of the street's picture, held the same way), features (the catalog of what the street can draw: its FlagField names the column that holds each row's switch, a field of the world row), featureGroups, groups and pickLinks (the catalogs the pages group and relate the picks by), defined (a class the model works out; SwitchField is its switch on the world row), definitions (her properties as rows). A conclusion or a contradiction also names the rule that answers for it and the count that rolls it up. | — |
| Name | Igual a fact pattern ID. | _The pattern's key._ |
| Kind | Um atributo definido. | _things, portraits, class, attribute, record, link, other, properties, definitions, pairs, lineage, conclusion, contradiction, defined, pending, switch, total, setting, street, features, featureGroups, groups or pickLinks._ |
| Property | Um atributo definido. | _Her property (or, for a switch, her rule; for a contradiction, the two properties that exclude each other)._ |
| Object Class | Um atributo definido. | _For isA: the class._ |
| Wording | Um atributo definido. | _The fact in words, between subject and object._ |
| Inverse Wording | Um atributo definido. | _How the fact reads from its object's side, for a card that lists it there (South Park Elementary: is attended by Stan). Blank: the object's card does not list it._ |
| Table Name | Um atributo definido. | _The table of this model that holds it._ |
| Subject Field | Um atributo definido. | _The field holding the fact's subject. Blank: the row itself is the subject._ |
| Object Field | Um atributo definido. | _The field holding the fact's object or value._ |
| Flag Field | Um atributo definido. | _The yes/no field that says the fact is stated (class, link), switched on (record), concluded (conclusion) or contradicted (contradiction). Blank on a link: a row is a stated fact. On the features row: the column of the catalog that names each feature's switch, a field of the world row._ |
| In Effect Field | Um atributo definido. | _For a record: the yes/no field that says this is the one in effect._ |
| Seq Field | Um atributo definido. | _The field holding when it was stated (record, other), or the candidate's number (pairs)._ |
| Property Field | Um atributo definido. | _For other facts: the field holding her property._ |
| Source Table | Um atributo definido. | _For pairs: the table whose rows are paired._ |
| Start Field | Um atributo definido. | _For pairs of rows that meet: the source table's field where a row starts._ |
| End Field | Um atributo definido. | _For pairs of rows that meet: the source table's field where a row ends. Two rows are paired when the first one's end is the second one's start._ |
| Whole Field | Um atributo definido. | _For pairs of rows that meet: the field of this table that links to the source row running from the first one's start to the second one's end. Where the source table has no such row there is no candidate._ |
| Rule | Um atributo definido. | _For a conclusion or a contradiction: her rule that answers for it (the Property of that rule's switch)._ |
| Count Field | Um atributo definido. | _For a conclusion or a contradiction: the field of Reasoning that counts it._ |
| Badge | Um atributo definido. | _For a class (kind class or defined): the badge an individual wears on the town's graph beside a stop while the class holds of them, as the street draws it: student (a graduation cap), bus (goes to a big school: the bus takes them), big (a big school's BIG sign), empty (an empty building's EMPTY sign). Blank: no badge._ |
| Switch Field | Um atributo definido. | _For a defined class: the field of the one world row (the switch rows' TableName) that switches the class on and off; the town's pop-up draws it as the class's checkbox, like a rule's._ |
| Axiom Column | Um atributo definido. | _For a switch (a rule): the column of ERBTables or ERBFields the rule reads (InverseLabel, IsSymmetric, ChainOf, DomainClass, RangeClass, DisjointWith, SubPropertyOf, IsTransitive, SubClassOf), so a page can say which relationships a rule touches and which rules touch a relationship, from rows._ |
| Is Required | Verdadeiro quando uma cadeia vazia. | _For a switch (a rule): a relationship whose axiom this rule's AxiomColumn reads is incomplete without the rule (Inverse: a child link without its parent link; Symmetric: a friend link only one way). Ticking such a relationship switches the rule on with it; a rule that only enriches (Subproperty, Transitive...) is not required._ |
| Rule Glyph | Um atributo definido. | _For a switch (a rule): the one character drawn in front of the rule's line in the town's panel (⇄ inverse, ↔ symmetric, ⊂ subproperty, ∘ chain, ⊥ disjoint, ⁺ transitive, ⊑ subclass, ⇥ domain and range). A rule an AI adds names its own._ |
| Pick Group | Um atributo definido. | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Is Addition | Verdadeiro quando uma cadeia vazia. | _For a switch: TRUE for a rule this rebuild added. Her page has the five where it is FALSE._ |
| Sort Order | Um atributo definido. | _Order of the patterns._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Kind | Property | Object Class | Wording | Inverse Wording | Table Name | Subject Field | Object Field | Flag Field | In Effect Field | Seq Field | Property Field | Source Table | Start Field | End Field | Whole Field | Rule | Count Field | Badge | Switch Field | Axiom Column | Is Required | Rule Glyph | Pick Group | Is Addition | Sort Order |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| individuals | things | — | — | — | — | Individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 1 |
| portraits | portraits | — | — | — | — | Portraits | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 2 |
| isA:Person | class | isA | Person | is a | — | Individuals | — | — | IsAssertedPerson | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 3 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Page Text** | The wording of this model's own pages in the South Park app (headings, button labels, hints). A page shows no word that is not a row here or a name in this rulebook. | — |
| Name | Igual a page text ID. | _The text's key._ |
| Text | Um atributo definido. | _The words._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Text |
|---|---|
| title | South Park, from the other side of the coin |
| lede | The same town as Talisman's explainer, said only as what it is: people, parenthoods, marriages, friendships and enrollments, as a rulebook. Each of her rules is a field, and everything that follows about each person is computed. Change anything here and her explainer, on the other side of the coin, changes with it. |
| engine-label | Computed by |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Table** | The Schema module's row per table, with what each table is in the ontology: the town model says here how rulebook-to-ontology reads it (as her ontology's classes, properties and facts). | — |
| Table Name | Um atributo definido. | _The table this row is about._ |
| Ontology Role | Um atributo definido. | _What the table is in the ontology: class, individuals, relationship, records, property or none (rulebook-to-ontology)._ |
| Pick Kind | Um atributo definido. | _What this table is in the town's pop-up: relationship (a link between two individuals) or values (a property with a value, the one stated last current). Blank: not a pick._ |
| Ontology Label | Um atributo definido. | _The class or property the table is in the ontology, and so its IRI._ |
| Subject Field | Um atributo definido. | _For a relationship or records table: the field naming who the fact is about._ |
| Object Field | Um atributo definido. | _For a relationship table: the field naming the other individual._ |
| Value Field | Um atributo definido. | _For a records table: the field holding the value._ |
| Stated Field | Um atributo definido. | _A yes/no field: a row is a stated fact only when it is TRUE._ |
| Current by | Um atributo definido. | _A records table's stored field that orders a subject's records: of the rows switched on, only each subject's greatest is in effect, so a value that was replaced is not stated in the ontology._ |
| Inverse Label | Um atributo definido. | _The property read from the other end (owl:inverseOf)._ |
| Inverse Stated Field | Um atributo definido. | _A yes/no field: the row is stated as the inverse property when it is TRUE._ |
| Is Symmetric | Verdadeiro quando uma cadeia vazia. | _The relationship holds both ways (owl:SymmetricProperty)._ |
| Is Transitive | Verdadeiro quando uma cadeia vazia. | _The relationship carries through (owl:TransitiveProperty)._ |
| Sub Property of | Um atributo definido. | _The broader property (rdfs:subPropertyOf)._ |
| Disjoint With | Um atributo definido. | _A property that never links the same pair (owl:propertyDisjointWith)._ |
| Chain of | Um atributo definido. | _The two properties whose chain gives this one (owl:propertyChainAxiom), comma-separated._ |
| Domain Class | Um atributo definido. | _The class of what the property is said of (rdfs:domain)._ |
| Range Class | Um atributo definido. | _The class of what the property links to (rdfs:range)._ |
| Is Irreflexive | Verdadeiro quando uma cadeia vazia. | _rulebook-to-ontology column IsIrreflexive._ |
| Is Asymmetric | Verdadeiro quando uma cadeia vazia. | _rulebook-to-ontology column IsAsymmetric._ |
| Rows are Distinct | Verdadeiro quando uma cadeia vazia. | _rulebook-to-ontology column RowsAreDistinct._ |

<details open>
<summary>Dados de exemplo</summary>

| Table Name | Ontology Role | Pick Kind | Ontology Label | Subject Field | Object Field | Value Field | Stated Field | Current by | Inverse Label | Inverse Stated Field | Is Symmetric | Is Transitive | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class | Is Irreflexive | Is Asymmetric | Rows are Distinct |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Parenthoods | relationship | relationship | isParentOf | Parent | Child | — | IsStatedAsParentOf | — | isChildOf | IsStatedAsChildOf | — | — | isAncestorOf | isSpouseOf | — | — | — | true | true | — |
| Marriages | relationship | relationship | isSpouseOf | PartnerA | PartnerB | — | — | — | — | — | true | — | — | — | — | — | — | true | — | — |

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Field** | The Schema module's row per field, with what each field is in the ontology, where the structure does not say it. | — |
| ERB Table | Um atributo definido. | _The table of the field._ |
| Field Name | Um atributo definido. | _The field this row is about._ |
| Ontology Role | Um atributo definido. | _What the field is in the ontology: property, type, label, seeAlso or none (rulebook-to-ontology)._ |
| Pick Kind | Um atributo definido. | _What this field is in the town's pop-up, when it is one of the things a reader can pick: rule (the switch of one of her rules or ours), defined (a class the town works out: a calculated field with its OWL definition on this row), or setting (a value the rules read). Blank: not a pick. The pop-up's picks are these rows and the ERBTables rows with a PickKind, never a list in code._ |
| Ontology Note | Um atributo definido. | _For a defined field the OWL does not carry: why, in one sentence. Shown in the field's hover._ |
| Ontology Label | Um atributo definido. | _The property the field is in the ontology, and so its IRI._ |
| Type of | Um atributo definido. | _For a type field: the class a TRUE value says the individual belongs to._ |
| Value Field | Um atributo definido. | _For a seeAlso link: the field of the linked row holding the page._ |
| Sub Class of | Um atributo definido. | _For a type field: the class its class is a kind of (rdfs:subClassOf)._ |
| Intersection of | Um atributo definido. | _rulebook-to-ontology column IntersectionOf._ |
| On Property | Um atributo definido. | _rulebook-to-ontology column OnProperty._ |
| On Inverse | Verdadeiro quando uma cadeia vazia. | _rulebook-to-ontology column OnInverse._ |
| Has Value | Um atributo definido. | _rulebook-to-ontology column HasValue._ |
| Some Values From | Um atributo definido. | _rulebook-to-ontology column SomeValuesFrom._ |
| Min Count From | Um atributo definido. | _rulebook-to-ontology column MinCountFrom: at least the number in this stored field of a one-row settings table (written in OWL as at least that number)._ |
| On Class | Um atributo definido. | _rulebook-to-ontology column OnClass._ |
| Disjoint Classes | Um atributo definido. | _rulebook-to-ontology column DisjointClasses: classes this field's class shares no member with._ |
| Include | Verdadeiro quando uma cadeia vazia. | _Whether the field is conceptual: part of the town as an ontology, and so in the OWL and every export. A field with no row here, or whose row does not say TRUE, is administrative (a label for the page, a count for a card, the scaffolding of a rule) and is left out._ |

<details open>
<summary>Dados de exemplo</summary>

| ERB Table | Field Name | Ontology Role | Pick Kind | Ontology Note | Ontology Label | Type of | Value Field | Sub Class of | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count From | On Class | Disjoint Classes | Include |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Individuals | IsAssertedPerson | type | — | — | — | Person | — | — | — | — | — | — | — | — | — | School | true |
| Individuals | IsAssertedSchool | type | — | — | — | School | — | — | — | — | — | — | — | — | — | — | true |

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | Um atributo definido. | _The vocabulary's name._ |
| Namespace | Um atributo definido. | _The IRI every term of the vocabulary starts with._ |
| Homepage | Um atributo definido. | _Where the vocabulary is described._ |
| Sort Order | Um atributo definido. | _Position in the list._ |
| Omits Ontology Header | Verdadeiro quando uma cadeia vazia. | _TRUE when the vocabulary's published model has no owl:Ontology header, so the town's copy of it (rulebook-to-ontology -p profile=exact-source) has none either._ |
| Omits Labels | Verdadeiro quando uma cadeia vazia. | _TRUE when the published model gives its terms no rdfs:label, so the town's copy of it gives none._ |
| Omits Individual Declarations | Verdadeiro quando uma cadeia vazia. | _TRUE when the published model types its individuals by their class without declaring them owl:NamedIndividual, so the town's copy declares none._ |

<details open>
<summary>Dados de exemplo</summary>

| Label | Namespace | Homepage | Sort Order | Omits Ontology Header | Omits Labels | Omits Individual Declarations |
|---|---|---|---|---|---|---|
| Jessica Talisman's explainer model | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/ | 1 | true | true | true |
| Schema.org | https://schema.org/ | https://schema.org/ | 2 | false | false | false |
| FOAF (Friend of a Friend) | http://xmlns.com/foaf/0.1/ | http://xmlns.com/foaf/spec/ | 3 | false | false | false |

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | Um atributo definido. | _The class or individual of the ontology this links, by its name in the ontology (a class is a type field's TypeOf; an individual an Individuals row)._ |
| Property | Um atributo definido. | _The property of the ontology this links, by its name in the ontology (a relationship table's or a field's OntologyLabel)._ |
| Relation | Um atributo definido. | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | Um atributo definido. | _The outside vocabulary._ |
| Local Name | Um atributo definido. | _The outside term's name within its vocabulary._ |
| Sort Order | Um atributo definido. | _Position in the list._ |

<details open>
<summary>Dados de exemplo</summary>

| Thing | Property | Relation | Local Name | Sort Order |
|---|---|---|---|---|
| Person | — | is | Person | 1 |
| School | — | is | School | 2 |
| Stan | — | is | Stan | 3 |

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **World Case** | Cases that show the town read in the open world (OWL 2 RL) and in the closed world (SHACL over the rows in hand), each on a copy of the town with its Edits made. | — |
| Title | Um atributo definido. | _The case in a few words._ |
| Question | Um atributo definido. | _What is asked of the town._ |
| Edits | Um atributo definido. | _The change made to a copy of the town before both readings are taken, as JSON: [{op: insert \| patch \| remove, table, key, values}]. Empty: the town as it is._ |
| Open World Says | Um atributo definido. | _What the open-world reading (OWL 2 RL over the town as an ontology) answers, in plain words._ |
| Closed World Says | Um atributo definido. | _What the closed-world reading (SHACL, or a query over the rows in hand) answers, in plain words._ |
| Lesson | Um atributo definido. | _Why the two differ, or why they agree._ |
| Sort Order | Um atributo definido. | _The order the cases are shown in._ |

<details open>
<summary>Dados de exemplo</summary>

| Title | Question | Edits | Open World Says | Closed World Says | Lesson | Sort Order |
|---|---|---|---|---|---|---|
| A school nobody said was a school | Say Stan is a Student. Is South Park Elementary, which he attends, a school? | [{"op": "patch", "table": "Individuals", "key": "Stan", "values": {"IsAssertedStudent": true}}] | Yes. attends has the range School, so whatever Stan attends is a school. | Not as stated: the shapes check that what a Student attends is a School, and nothing states it of South Park Elementary. (In the town as it is, nobody is stated to be a Student, so that check has nobody to look at: Student is concluded, from attends.) | The same range is a conclusion in the open world and a check in the closed one. After the conclusion is added, the check passes. | 1 |
| Absence is not a no | Is Kyle an only child? | — | Not known. Nothing states or concludes a sibling of Kyle, and nothing follows from a fact being absent. | Yes, of the rows in hand: Kyle has no parent row, so a count of his siblings is 0. | A count over the rows in hand answers for the data, not for the world. The ontology never turns "not stated" into "false". | 2 |
| A new grade replaces the old one | What if Stan is put in grade 6? | [{"op": "insert", "table": "GradeLevelRecords", "values": {"GradeLevelRecordId": "Stan\|hasGradeLevel\|case-6", "Individual": "Stan", "GradeLevel": 6, "StatedSeq": 999, "IsOn": true, "Reasoning": "south-park"}}] | Stan has grade 6, and his earlier grade is no longer stated: the town writes a person's latest grade only (the model says so). That choice is made when the town is written out; the reasoner itself only adds. | One current grade per person, so the check passes. | Which value is current is a policy of the data you keep, applied before anything is reasoned over. Inside the ontology nothing is ever taken back, and one current value stays a check (sh:maxCount 1), never an OWL axiom. | 3 |

</details>

## 2 Tipos de fatos

- um **individual** pode referenciar um **portrait**
- um **parenthood** referencia exatamente um **individual**
- um **marriage** referencia exatamente um **individual**
- um **friendship** referencia exatamente um **individual**
- um **enrollment** referencia exatamente um **individual**
- um **grandparenthood** referencia exatamente um **parenthood**
- um **ancestry** referencia exatamente um **individual**
- um **ancestry path** referencia exatamente um **ancestry**
- um **grade level record** referencia exatamente um **individual**
- um **role record** referencia exatamente um **individual**
- um **street feature** pode referenciar um **street feature group**
- um **vocabulary link** referencia exatamente um **vocabulary**

## 3 Regras operativas

_As regras operativas enunciam o que o negócio **obriga**, **proíbe** ou
aconselha (**deveria**). As regras estruturais vêm de campos obrigatórios e chaves
estrangeiras; as semânticas vêm da tabela Constraints, cada uma baseada num booleano
que o livro de regras já calcula (referenciado como DR-N nas regras definidoras)._

### Restrições estruturais (do esquema)

- Um reasoning **deve** ter um label; um big school min size; e um street speed, e registrar se é on; se é on; se é on; se é on; se é on; se é on; se é on; se é on; se é on; se é on; se é on; se é on; se é on; se é closed; se é on; se é on; se é on; se é on; se é on; se é on; se é on; e se é on.
- Um portrait **deve** ter um display name; um page; um image; e um sort order.
- Um individual **deve** referenciar exatamente um reasoning.
- Um individual **deve** ter um label e um sort order, e registrar se é um asserted person; se é um asserted school; e se é um asserted student.
- Um parenthood **deve** referenciar exatamente um reasoning.
- Um parenthood **deve** referenciar exatamente um individual como seu parent.
- Um parenthood **deve** referenciar exatamente um individual como seu child.
- Um parenthood **deve** registrar se é um stated as parent of e se é um stated as child of.
- Um marriage **deve** referenciar exatamente um reasoning.
- Um marriage **deve** referenciar exatamente um individual como seu partner a.
- Um marriage **deve** referenciar exatamente um individual como seu partner b.
- Um friendship **deve** referenciar exatamente um reasoning.
- Um friendship **deve** referenciar exatamente um individual como seu friend a.
- Um friendship **deve** referenciar exatamente um individual como seu friend b.
- Um enrollment **deve** referenciar exatamente um reasoning.
- Um enrollment **deve** referenciar exatamente um individual como seu student.
- Um enrollment **deve** referenciar exatamente um individual como seu school.
- Um grandparenthood **deve** referenciar exatamente um reasoning.
- Um grandparenthood **deve** referenciar exatamente um parenthood como seu upper link.
- Um grandparenthood **deve** referenciar exatamente um parenthood como seu lower link.
- Um grandparenthood **deve** ter um path number.
- Um ancestry **deve** referenciar exatamente um reasoning.
- Um ancestry **deve** referenciar exatamente um individual como seu ancestor.
- Um ancestry **deve** referenciar exatamente um individual como seu descendant.
- Um ancestry **deve** ter um pair number, e registrar se é stated.
- Um ancestry path **deve** referenciar exatamente um reasoning.
- Um ancestry path **deve** referenciar exatamente um ancestry como seu upper.
- Um ancestry path **deve** referenciar exatamente um ancestry como seu lower.
- Um ancestry path **deve** referenciar exatamente um ancestry como seu whole.
- Um ancestry path **deve** ter um path number.
- Um grade level record **deve** referenciar exatamente um reasoning.
- Um grade level record **deve** referenciar exatamente um individual.
- Um grade level record **deve** ter um grade level e um stated seq, e registrar se é on.
- Um role record **deve** referenciar exatamente um reasoning.
- Um role record **deve** referenciar exatamente um individual.
- Um role record **deve** ter um role e um stated seq, e registrar se é on.
- Um other fact **deve** referenciar exatamente um reasoning.
- Um other fact **deve** ter um subject; um property; um object text; e um stated seq.
- Um other property **deve** referenciar exatamente um reasoning.
- Um other property **deve** ter um label; um property kind; e um sort order, e registrar se tem um one current value.
- Um property definition **deve** referenciar exatamente um reasoning.
- Um property definition **deve** ter um label e um sort order, e registrar se é defined.
- Um pick group **deve** ter um label; um description; e um sort order.
- Um pick link **deve** ter um from pick; um relation; e um to pick, e registrar se é required.
- Um street feature **deve** referenciar exatamente um reasoning.
- Um street feature **deve** ter um label; um description; um switch field; e um sort order.
- Um street feature group **deve** ter um label; um description; e um sort order.
- Um fact pattern **deve** ter um kind; um table name; e um sort order, e registrar se é um addition.
- Um page text **deve** ter um text.
- Um vocabulary **deve** ter um label; um namespace; e um sort order, e registrar se é omits ontology header; se é omits labels; e se é omits individual declarations.
- Um vocabulary link **deve** referenciar exatamente um vocabulary.
- Um vocabulary link **deve** ter um relation; um local name; e um sort order.

## 4 Regras definidoras

_Todos os enunciados expressam verdades do domínio de negócio; não são procedimentos
nem imperativos. Evita-se «se e somente se» em favor de «somente se», para que uma
necessidade unidirecional não seja confundida com uma equivalência. Uma marca
**⚠︎ mecânica** sinaliza uma regra cuja redação determinista é fiel mas
dura — um sinal para uma reescrita opcional, não um defeito._

| ID | Regra declarativa |
|----|------------------|
| **DR-1 Name** | Um reasoning: name é igual a label. |
| **DR-2 Count of People** | Um reasoning: count of people é o número de individuals do reasoning que são person. |
| **DR-3 Count of Schools** | Um reasoning: count of schools é o número de individuals do reasoning que são school. |
| **DR-4 Count of Stated Parent of** | Um reasoning: count of stated parent of é o número de parenthoods do reasoning que são stated as parent of. |
| **DR-5 Count of Stated Child of** | Um reasoning: count of stated child of é o número de parenthoods do reasoning que são stated as child of. |
| **DR-6 Count of Stated Marriages** | Um reasoning: count of stated marriages é o número de marriages relacionados a o reasoning. |
| **DR-7 Count of Stated Friendships** | Um reasoning: count of stated friendships é o número de friendships relacionados a o reasoning. |
| **DR-8 Count of Stated Enrollments** | Um reasoning: count of stated enrollments é o número de enrollments relacionados a o reasoning. |
| **DR-9 Count of Stated Individual Facts** | Um reasoning: count of stated individual facts é o total de stated fact count entre os individuals relacionados a o reasoning. |
| **DR-10 Count of Current Grade Levels** | Um reasoning: count of current grade levels é o número de grade level records do reasoning que são current. |
| **DR-11 Count of Current Roles** | Um reasoning: count of current roles é o número de role records do reasoning que são current. |
| **DR-12 Count of Other Facts** | Um reasoning: count of other facts é o número de other facts relacionados a o reasoning. |
| **DR-13 Count of Stated Ancestries** | Um reasoning: count of stated ancestries é o número de ancestries do reasoning que são stated. |
| **DR-14 Count of Stated Facts** | Um reasoning: count of stated facts é calculado como o count of stated parent of mais o count of stated child of mais o count of stated marriages mais o count of stated friendships mais o count of stated enrollments mais o count of stated ancestries mais o count of stated individual facts mais o count of current grade levels mais o count of current roles mais o count of other facts. |
| **DR-15 Count of Child of Conclusions** | Um reasoning: count of child of conclusions é o número de parenthoods do reasoning que são child of is concluded. |
| **DR-16 Count of Parent of Conclusions** | Um reasoning: count of parent of conclusions é o número de parenthoods do reasoning que são parent of is concluded. |
| **DR-17 Count of Mirrored Marriages** | Um reasoning: count of mirrored marriages é o número de marriages do reasoning que são mirror is concluded. |
| **DR-18 Count of Mirrored Friendships** | Um reasoning: count of mirrored friendships é o número de friendships do reasoning que são mirror is concluded. |
| **DR-19 Count of Mirrored Other Facts** | Um reasoning: count of mirrored other facts é o número de other facts do reasoning que são mirror is concluded. |
| **DR-20 Count of Grandparent Conclusions** | Um reasoning: count of grandparent conclusions é o número de grandparenthoods do reasoning que são concluded. |
| **DR-21 Count of Person Conclusions** | Um reasoning: count of person conclusions é o número de individuals do reasoning que são person concluded. |
| **DR-22 Count of Student Conclusions** | Um reasoning: count of student conclusions é o número de individuals do reasoning que são student concluded. |
| **DR-23 Count of School Conclusions** | Um reasoning: count of school conclusions é o número de individuals do reasoning que são school concluded. |
| **DR-24 Count of Ancestors From Parenthoods** | Um reasoning: count of ancestors from parenthoods é o número de ancestries do reasoning que são concluded from parenthood. |
| **DR-25 Count of Ancestors Through Others** | Um reasoning: count of ancestors through others é o número de ancestries do reasoning que são concluded through others. |
| **DR-26 Count of Conclusions** | Um reasoning: count of conclusions é calculado como o count of child of conclusions mais o count of parent of conclusions mais o count of mirrored marriages mais o count of mirrored friendships mais o count of grandparent conclusions mais o count of ancestors from parenthoods mais o count of ancestors through others mais o count of person conclusions mais o count of student conclusions mais o count of school conclusions mais o count of mirrored other facts. |
| **DR-27 Count of Contradictions** | Um reasoning: count of contradictions é o número de parenthoods do reasoning que são contradiction. |
| **DR-28 Count of Person Schools** | Um reasoning: count of person schools é o número de individuals do reasoning que são person and school. |
| **DR-29 Count of Axiom Violations** | Um reasoning: count of axiom violations é calculado como o count of self parenthoods mais o count of reversed parenthoods mais o count of self marriages mais o count of self friendships mais o count of person schools. |
| **DR-30 Count of Self Friendships** | Um reasoning: count of self friendships é o número de friendships do reasoning que são self link. |
| **DR-31 Count of Self Marriages** | Um reasoning: count of self marriages é o número de marriages do reasoning que são self link. |
| **DR-32 Count of Reversed Parenthoods** | Um reasoning: count of reversed parenthoods é o número de parenthoods do reasoning que são reversed. |
| **DR-33 Count of Self Parenthoods** | Um reasoning: count of self parenthoods é o número de parenthoods do reasoning que são self link. |
| **DR-34 Count of Big Schools** | Um reasoning: count of big schools é o número de individuals do reasoning que são big school. |
| **DR-35 Is Consistent** | Um reasoning é considerado consistent se tudo o que segue é verdadeiro: o count of contradictions é 0 e o count of axiom violations é 0. |
| **DR-36 Count of Pending Ancestries** | Um reasoning: count of pending ancestries é o número de ancestries do reasoning que são pending. |
| **DR-37 Count of Defined Grandparent** | Um reasoning: count of defined grandparent é o total de grandparent defined unit entre os property definitions relacionados a o reasoning. |
| **DR-38 Grandparent is Defined** | Um reasoning está marcado como grandparent is defined se o count of defined grandparent é maior que 0. |
| **DR-39 Count of Defined Ancestor** | Um reasoning: count of defined ancestor é o total de ancestor defined unit entre os property definitions relacionados a o reasoning. |
| **DR-40 Ancestor is Defined** | Um reasoning está marcado como ancestor is defined se o count of defined ancestor é maior que 0. |
| **DR-41 Is Complete** | Um reasoning é considerado um complete se o count of pending ancestries é 0. |
| **DR-42 Summary** | Um reasoning: summary é calculado como o count of stated facts, seguido de “ stated facts, ”, seguido de o count of conclusions, seguido de “ conclusions, ”, seguido de o count of contradictions, seguido de “ contradictions”. |
| **DR-43 Name** | Um portrait: name é igual a display name. |
| **DR-44 Name** | Um individual: name é igual a label. |
| **DR-45 Portrait Image** | Um individual: portrait image — obtido do portrait vinculado. |
| **DR-46 Portrait Name** | Um individual: portrait name é o display name do portrait vinculado. |
| **DR-47 Portrait Page** | Um individual: portrait page — obtido do portrait vinculado. |
| **DR-48 Symmetric is on** | Um individual: symmetric is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-49 Domain Range is on** | Um individual: domain range is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-50 Subclass is on** | Um individual: subclass is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-51 Has Age** | Um individual é considerado como tendo um age se o age tem valor. |
| **DR-52 Stated Fact Count** | Um individual: stated fact count é calculado como o número das seguintes condições que se verificam: o indicador “asserted person” está ativado; o indicador “asserted student” está ativado; o indicador “asserted school” está ativado; e o indicador “age” está ativado. |
| **DR-53 Count of Grade Level Records** | Um individual: count of grade level records é o número de grade level records relacionados a o individual. |
| **DR-54 Latest Grade Level Seq** | Um individual: latest grade level seq é o maior valor de stated seq entre os grade level records relacionados a o individual. |
| **DR-55 Latest Grade Level Record** | O campo “latest grade level record” do individual é determinado pela seguinte prioridade:<br>1. o individual ID, seguido de “|hasGradeLevel|”, seguido de o latest grade level seq, se o count of grade level records é maior que 0;<br>2. em todos os outros casos, uma cadeia vazia. |
| **DR-56 Has Grade Level** | Um individual: has grade level é verdadeiro quando o latest grade level record vinculado é on. |
| **DR-57 Current Grade Level Record** | O campo “current grade level record” do individual é determinado pela seguinte prioridade:<br>1. o latest grade level record, se o indicador “grade level” está ativado;<br>2. em todos os outros casos, uma cadeia vazia. |
| **DR-58 Grade Level** | Um individual: grade level — obtido do current grade level record vinculado. |
| **DR-59 Count of Role Records** | Um individual: count of role records é o número de role records relacionados a o individual. |
| **DR-60 Latest Role Seq** | Um individual: latest role seq é o maior valor de stated seq entre os role records relacionados a o individual. |
| **DR-61 Latest Role Record** | O campo “latest role record” do individual é determinado pela seguinte prioridade:<br>1. o individual ID, seguido de “|hasRole|”, seguido de o latest role seq, se o count of role records é maior que 0;<br>2. em todos os outros casos, uma cadeia vazia. |
| **DR-62 Has Role** | Um individual: has role é verdadeiro quando o latest role record vinculado é on. |
| **DR-63 Current Role Record** | O campo “current role record” do individual é determinado pela seguinte prioridade:<br>1. o latest role record, se o indicador “role” está ativado;<br>2. em todos os outros casos, uma cadeia vazia. |
| **DR-64 Role** | Um individual: role — obtido do current role record vinculado. |
| **DR-65 School Count** | Um individual: school count é o número de enrollments relacionados a o individual. |
| **DR-66 Student Count** | Um individual: student count é o número de enrollments relacionados a o individual. |
| **DR-67 Has Student Evidence** | Um individual é considerado como tendo um student evidence se pelo menos uma das seguintes é verdadeira: o school count é maior que 0; o indicador “grade level” está ativado; ou o indicador “role” está ativado. |
| **DR-68 Is Student by Domain** | Um individual é considerado um student by domain se tudo o que segue é verdadeiro: o indicador “domain range is on” está ativado e o indicador “student evidence” está ativado. |
| **DR-69 Is Student** | Um individual é considerado um student se pelo menos uma das seguintes é verdadeira: o indicador “asserted student” está ativado ou o indicador “student by domain” está ativado. |
| **DR-70 Is Student Concluded** | Um individual é considerado student concluded se tudo o que segue é verdadeiro: o indicador “student by domain” está ativado e o indicador “asserted student” não está ativado. |
| **DR-71 Is Person by Subclass** | Um individual é considerado um person by subclass se tudo o que segue é verdadeiro: o indicador “subclass is on” está ativado e o indicador “student” está ativado. |
| **DR-72 Is Person** | Um individual é considerado um person se pelo menos uma das seguintes é verdadeira: o indicador “asserted person” está ativado ou o indicador “person by subclass” está ativado. |
| **DR-73 Is Person Concluded** | Um individual é considerado person concluded se tudo o que segue é verdadeiro: o indicador “person by subclass” está ativado e o indicador “asserted person” não está ativado. |
| **DR-74 Is School by Range** | Um individual é considerado um school by range se tudo o que segue é verdadeiro: o indicador “domain range is on” está ativado e o student count é maior que 0. |
| **DR-75 Is School** | Um individual é considerado um school se pelo menos uma das seguintes é verdadeira: o indicador “asserted school” está ativado ou o indicador “school by range” está ativado. |
| **DR-76 Is School Concluded** | Um individual é considerado school concluded se tudo o que segue é verdadeiro: o indicador “school by range” está ativado e o indicador “asserted school” não está ativado. |
| **DR-77 Classes** | O campo “classes” do individual é determinado pela seguinte prioridade:<br>1. “Person, Student, School” se o indicador “school” está ativado, em todos os outros casos “Person, Student” se o indicador “student” está ativado, em todos os outros casos “Person, School” se o indicador “school” está ativado, em todos os outros casos “Person”, se o indicador “person” está ativado;<br>2. “Student, School” se o indicador “school” está ativado, em todos os outros casos “Student”, se o indicador “student” está ativado;<br>3. “School”, se o indicador “school” está ativado;<br>4. em todos os outros casos, uma cadeia vazia. |
| **DR-78 Child Count** | Um individual: child count é o número de parenthoods do individual que são parent of holds. |
| **DR-79 Parent Count** | Um individual: parent count é o número de parenthoods do individual que são child of holds. |
| **DR-80 Grandchild Count** | Um individual: grandchild count é o número de grandparenthoods do individual que são concluded. |
| **DR-81 Grandparent Count** | Um individual: grandparent count é o número de grandparenthoods do individual que são concluded. |
| **DR-82 Descendant Count** | Um individual: descendant count é o número de ancestries do individual que satisfazem: . |
| **DR-83 Ancestor Count** | Um individual: ancestor count é o número de ancestries do individual que satisfazem: . |
| **DR-84 Stated Spouse Count** | Um individual: stated spouse count é o número de marriages relacionados a o individual. |
| **DR-85 Mirrored Spouse Count** | Um individual: mirrored spouse count é o número de marriages do individual que são mirror is concluded. |
| **DR-86 Spouse Count** | Um individual: spouse count é calculado como o stated spouse count mais o mirrored spouse count. |
| **DR-87 Stated Friend Count** | Um individual: stated friend count é o número de friendships relacionados a o individual. |
| **DR-88 Mirrored Friend Count** | Um individual: mirrored friend count é o número de friendships do individual que são mirror is concluded. |
| **DR-89 Friend Count** | Um individual: friend count é calculado como o stated friend count mais o mirrored friend count. |
| **DR-90 Big School Min Size** | Um individual: big school min size — obtido do reasoning vinculado. |
| **DR-91 Is Big School** | Um individual é considerado um big school se tudo o que segue é verdadeiro: o indicador “school” está ativado e o student count é pelo menos o big school min size. |
| **DR-92 Is Empty Building** | Um individual é considerado empty building se tudo o que segue é verdadeiro: o indicador “school” está ativado e o student count é 0. |
| **DR-93 Big School Enrollment Count** | Um individual: big school enrollment count é o número de enrollments do individual que são school is big. |
| **DR-94 Attends Big School** | Um individual é considerado como satisfazendo: big school se o big school enrollment count é maior que 0. |
| **DR-95 Is Person and School** | Um individual é considerado um person and school se tudo o que segue é verdadeiro: pelo menos uma das seguintes é verdadeira: o indicador “person” está ativado ou o indicador “student” está ativado e o indicador “school” está ativado. |
| **DR-96 Name** | Um parenthood: name é calculado como o parent label, seguido de “ is parent of ”, seguido de o child label. |
| **DR-97 Parent Label** | Um parenthood: parent label — obtido do parent vinculado. |
| **DR-98 Child Label** | Um parenthood: child label — obtido do child vinculado. |
| **DR-99 Inverse is on** | Um parenthood: inverse is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-100 Symmetric is on** | Um parenthood: symmetric is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-101 Disjoint is on** | Um parenthood: disjoint is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-102 Parent of Holds** | Um parenthood está marcado como parent of holds se pelo menos uma das seguintes é verdadeira: o indicador “stated as parent of” está ativado ou tudo o que segue é verdadeiro: o indicador “inverse is on” está ativado e o indicador “stated as child of” está ativado. |
| **DR-103 Child of Holds** | Um parenthood está marcado como child of holds se pelo menos uma das seguintes é verdadeira: o indicador “stated as child of” está ativado ou tudo o que segue é verdadeiro: o indicador “inverse is on” está ativado e o indicador “stated as parent of” está ativado. |
| **DR-104 Parent of is Concluded** | Um parenthood está marcado como parent of is concluded se tudo o que segue é verdadeiro: o indicador “parent of holds” está ativado e o indicador “stated as parent of” não está ativado. |
| **DR-105 Child of is Concluded** | Um parenthood está marcado como child of is concluded se tudo o que segue é verdadeiro: o indicador “child of holds” está ativado e o indicador “stated as child of” não está ativado. |
| **DR-106 Parent Child Key** | Um parenthood: parent child key é calculado como o parent, seguido de “|”, seguido de o child. |
| **DR-107 Child Parent Key** | Um parenthood: child parent key é calculado como o child, seguido de “|”, seguido de o parent. |
| **DR-108 Spouse As Stated Count** | Um parenthood: spouse as stated count é o número de marriages relacionados a o parenthood. |
| **DR-109 Spouse As Mirrored Count** | Um parenthood: spouse as mirrored count é o número de marriages relacionados a o parenthood. |
| **DR-110 Parent is Spouse of Child** | Um parenthood está marcado como parent is spouse of child se pelo menos uma das seguintes é verdadeira: o spouse as stated count é maior que 0 ou tudo o que segue é verdadeiro: o indicador “symmetric is on” está ativado e o spouse as mirrored count é maior que 0. |
| **DR-111 Is Contradiction** | Um parenthood é considerado um contradiction se tudo o que segue é verdadeiro: o indicador “disjoint is on” está ativado; o indicador “parent of holds” está ativado; e o indicador “parent is spouse of child” está ativado. |
| **DR-112 Is Self Link** | Um parenthood é considerado um self link se tudo o que segue é verdadeiro: o indicador “parent of holds” está ativado e o parent é o child. |
| **DR-113 Reverse Row Count** | Um parenthood: reverse row count é o número de parenthoods do parenthood que são parent of holds. |
| **DR-114 Is Reversed** | Um parenthood é considerado reversed se tudo o que segue é verdadeiro: o indicador “parent of holds” está ativado; o reverse row count é maior que 0; e o parent não é o child. |
| **DR-115 Name** | Um marriage: name é calculado como o partner a label, seguido de “ is spouse of ”, seguido de o partner b label. |
| **DR-116 Partner a Label** | Um marriage: partner a label — obtido do partner a vinculado. |
| **DR-117 Partner B Label** | Um marriage: partner b label — obtido do partner b vinculado. |
| **DR-118 Symmetric is on** | Um marriage: symmetric is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-119 Pair Key** | Um marriage: pair key é calculado como a partner a, seguido de “|”, seguido de o partner b. |
| **DR-120 Reverse Key** | Um marriage: reverse key é calculado como o partner b, seguido de “|”, seguido de a partner a. |
| **DR-121 Reverse Stated Count** | Um marriage: reverse stated count é o número de marriages relacionados a o marriage. |
| **DR-122 Reverse is Stated** | Um marriage está marcado como reverse is stated se o reverse stated count é maior que 0. |
| **DR-123 Mirror is Concluded** | Um marriage está marcado como mirror is concluded se tudo o que segue é verdadeiro: o indicador “symmetric is on” está ativado e o indicador “reverse is stated” não está ativado. |
| **DR-124 Is Self Link** | Um marriage é considerado um self link se a partner a é o partner b. |
| **DR-125 Name** | Um friendship: name é calculado como o friend a label, seguido de “ is friend of ”, seguido de o friend b label. |
| **DR-126 Friend a Label** | Um friendship: friend a label — obtido do friend a vinculado. |
| **DR-127 Friend B Label** | Um friendship: friend b label — obtido do friend b vinculado. |
| **DR-128 Symmetric is on** | Um friendship: symmetric is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-129 Pair Key** | Um friendship: pair key é calculado como a friend a, seguido de “|”, seguido de o friend b. |
| **DR-130 Reverse Key** | Um friendship: reverse key é calculado como o friend b, seguido de “|”, seguido de a friend a. |
| **DR-131 Reverse Stated Count** | Um friendship: reverse stated count é o número de friendships relacionados a o friendship. |
| **DR-132 Reverse is Stated** | Um friendship está marcado como reverse is stated se o reverse stated count é maior que 0. |
| **DR-133 Mirror is Concluded** | Um friendship está marcado como mirror is concluded se tudo o que segue é verdadeiro: o indicador “symmetric is on” está ativado e o indicador “reverse is stated” não está ativado. |
| **DR-134 Is Self Link** | Um friendship é considerado um self link se a friend a é o friend b. |
| **DR-135 Name** | Um enrollment: name é calculado como o student label, seguido de “ attends ”, seguido de o school label. |
| **DR-136 Student Label** | Um enrollment: student label — obtido do student vinculado. |
| **DR-137 School Label** | Um enrollment: school label — obtido do school vinculado. |
| **DR-138 School is Big** | Um enrollment: school is big é verdadeiro quando o school vinculado é um big school. |
| **DR-139 Name** | O campo “name” do grandparenthood é determinado pela seguinte prioridade:<br>1. o grandparent label, seguido de “ is grandparent of ”, seguido de o grandchild label, se o indicador “links” está ativado;<br>2. em todos os outros casos, “(”, seguido de o upper link, seguido de “ does not lead to ”, seguido de o lower link, seguido de “)”. |
| **DR-140 Grandparent** | Um grandparenthood: grandparent — obtido do upper link vinculado. |
| **DR-141 Upper Child** | Um grandparenthood: upper child — obtido do upper link vinculado. |
| **DR-142 Lower Parent** | Um grandparenthood: lower parent — obtido do lower link vinculado. |
| **DR-143 Grandchild** | Um grandparenthood: grandchild — obtido do lower link vinculado. |
| **DR-144 Grandparent Label** | Um grandparenthood: grandparent label — obtido do upper link vinculado. |
| **DR-145 Grandchild Label** | Um grandparenthood: grandchild label — obtido do lower link vinculado. |
| **DR-146 Upper Holds** | Um grandparenthood: upper holds é verdadeiro quando o upper link vinculado é parent of holds. |
| **DR-147 Lower Holds** | Um grandparenthood: lower holds é verdadeiro quando o lower link vinculado é parent of holds. |
| **DR-148 Links** | Um grandparenthood é considerado como satisfazendo: se tudo o que segue é verdadeiro: o upper child é o lower parent e o grandparent não é o grandchild. |
| **DR-149 Chain is on** | Um grandparenthood: chain is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-150 Grandparent is Defined** | Um grandparenthood: grandparent is defined é verdadeiro quando o reasoning vinculado é defined. |
| **DR-151 Holds** | Um grandparenthood é considerado como satisfazendo: se tudo o que segue é verdadeiro: o indicador “links” está ativado; o indicador “chain is on” está ativado; o indicador “grandparent is defined” está ativado; o indicador “upper holds” está ativado; e o indicador “lower holds” está ativado. |
| **DR-152 Holds Unit** | O campo “holds unit” do grandparenthood é determinado pela seguinte prioridade:<br>1. 1, se o indicador “holds” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-153 Pair Key** | O campo “pair key” do grandparenthood é determinado pela seguinte prioridade:<br>1. o grandparent, seguido de “|isGrandparentOf|”, seguido de o grandchild, se o indicador “links” está ativado;<br>2. em todos os outros casos, uma cadeia vazia. |
| **DR-154 First Holding Path** | Um grandparenthood: first holding path é o menor valor de path number entre os grandparenthoods do grandparenthood que satisfazem: unit. |
| **DR-155 Is Concluded** | Um grandparenthood é considerado concluded se tudo o que segue é verdadeiro: o indicador “holds” está ativado e o path number é o first holding path. |
| **DR-156 Name** | Um ancestry: name é calculado como o ancestor label, seguido de “ is ancestor of ”, seguido de o descendant label. |
| **DR-157 Ancestor Label** | Um ancestry: ancestor label — obtido do ancestor vinculado. |
| **DR-158 Descendant Label** | Um ancestry: descendant label — obtido do descendant vinculado. |
| **DR-159 Subproperty is on** | Um ancestry: subproperty is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-160 Ancestor is Defined** | Um ancestry: ancestor is defined é verdadeiro quando o reasoning vinculado é defined. |
| **DR-161 Pair Key** | Um ancestry: pair key é calculado como o ancestor, seguido de “|”, seguido de o descendant. |
| **DR-162 Holding Parenthood Count** | Um ancestry: holding parenthood count é o número de parenthoods do ancestry que são parent of holds. |
| **DR-163 Follows From Parenthood** | Um ancestry é considerado como satisfazendo: from parenthood se tudo o que segue é verdadeiro: o indicador “subproperty is on” está ativado; o indicador “ancestor is defined” está ativado; e o holding parenthood count é maior que 0. |
| **DR-164 Holds Directly** | Um ancestry é considerado como satisfazendo: directly se pelo menos uma das seguintes é verdadeira: o indicador “stated” está ativado ou o indicador “follows from parenthood” está ativado. |
| **DR-165 Count of Paths in Round1** | Um ancestry: count of paths in round1 é o total de fires in round1 unit entre os ancestry paths relacionados a o ancestry. |
| **DR-166 Holds After Round1** | Um ancestry é considerado como satisfazendo: after round1 se pelo menos uma das seguintes é verdadeira: o indicador “holds directly” está ativado ou o count of paths in round1 é maior que 0. |
| **DR-167 Count of Paths in Round2** | Um ancestry: count of paths in round2 é o total de fires in round2 unit entre os ancestry paths relacionados a o ancestry. |
| **DR-168 Holds After Round2** | Um ancestry é considerado como satisfazendo: after round2 se pelo menos uma das seguintes é verdadeira: o indicador “holds after round1” está ativado ou o count of paths in round2 é maior que 0. |
| **DR-169 Count of Paths in Round3** | Um ancestry: count of paths in round3 é o total de fires in round3 unit entre os ancestry paths relacionados a o ancestry. |
| **DR-170 Holds After Round3** | Um ancestry é considerado como satisfazendo: after round3 se pelo menos uma das seguintes é verdadeira: o indicador “holds after round2” está ativado ou o count of paths in round3 é maior que 0. |
| **DR-171 Holds** | Um ancestry é considerado como satisfazendo: somente se o ancestry é considerado como satisfazendo: after round3. |
| **DR-172 Is Concluded** | Um ancestry é considerado concluded se tudo o que segue é verdadeiro: o indicador “holds” está ativado e o indicador “stated” não está ativado. |
| **DR-173 Is Concluded From Parenthood** | Um ancestry é considerado um concluded from parenthood se tudo o que segue é verdadeiro: o indicador “concluded” está ativado e o indicador “follows from parenthood” está ativado. |
| **DR-174 Is Concluded Through Others** | Um ancestry é considerado um concluded through others se tudo o que segue é verdadeiro: o indicador “concluded” está ativado e o indicador “follows from parenthood” não está ativado. |
| **DR-175 Count of Pending Paths** | Um ancestry: count of pending paths é o total de pending unit entre os ancestry paths relacionados a o ancestry. |
| **DR-176 Is Pending** | Um ancestry é considerado pending se o count of pending paths é maior que 0. |
| **DR-177 Name** | Um ancestry path: name é calculado como o ancestor label, seguido de “ is ancestor of ”, seguido de o descendant label, seguido de “ through ”, seguido de o middle label. |
| **DR-178 Ancestor Label** | Um ancestry path: ancestor label — obtido do upper vinculado. |
| **DR-179 Middle Label** | Um ancestry path: middle label é o descendant label do upper vinculado. |
| **DR-180 Descendant Label** | Um ancestry path: descendant label — obtido do lower vinculado. |
| **DR-181 Transitive is on** | Um ancestry path: transitive is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-182 Upper Holds Directly** | Um ancestry path: upper holds directly é verdadeiro quando o upper vinculado é holds directly. |
| **DR-183 Lower Holds Directly** | Um ancestry path: lower holds directly é verdadeiro quando o lower vinculado é holds directly. |
| **DR-184 Upper Holds After Round1** | Um ancestry path: upper holds after round1 é verdadeiro quando o upper vinculado é holds after round1. |
| **DR-185 Lower Holds After Round1** | Um ancestry path: lower holds after round1 é verdadeiro quando o lower vinculado é holds after round1. |
| **DR-186 Upper Holds After Round2** | Um ancestry path: upper holds after round2 é verdadeiro quando o upper vinculado é holds after round2. |
| **DR-187 Lower Holds After Round2** | Um ancestry path: lower holds after round2 é verdadeiro quando o lower vinculado é holds after round2. |
| **DR-188 Upper Holds** | Um ancestry path: upper holds é verdadeiro quando o upper vinculado é holds. |
| **DR-189 Lower Holds** | Um ancestry path: lower holds é verdadeiro quando o lower vinculado é holds. |
| **DR-190 Whole Holds** | Um ancestry path: whole holds é verdadeiro quando o whole vinculado é holds. |
| **DR-191 Fires in Round1 Unit** | O campo “fires in round1 unit” do ancestry path é determinado pela seguinte prioridade:<br>1. 1, se tudo o que segue é verdadeiro: o indicador “transitive is on” está ativado; o indicador “upper holds directly” está ativado; e o indicador “lower holds directly” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-192 Fires in Round2 Unit** | O campo “fires in round2 unit” do ancestry path é determinado pela seguinte prioridade:<br>1. 1, se tudo o que segue é verdadeiro: o indicador “transitive is on” está ativado; o indicador “upper holds after round1” está ativado; e o indicador “lower holds after round1” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-193 Fires in Round3 Unit** | O campo “fires in round3 unit” do ancestry path é determinado pela seguinte prioridade:<br>1. 1, se tudo o que segue é verdadeiro: o indicador “transitive is on” está ativado; o indicador “upper holds after round2” está ativado; e o indicador “lower holds after round2” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-194 Pending Unit** | O campo “pending unit” do ancestry path é determinado pela seguinte prioridade:<br>1. 1, se tudo o que segue é verdadeiro: o indicador “transitive is on” está ativado; o indicador “upper holds” está ativado; o indicador “lower holds” está ativado; e o indicador “whole holds” não está ativado;<br>2. em todos os outros casos, 0. |
| **DR-195 Name** | Um grade level record: name é calculado como o individual label, seguido de “ has grade level ”, seguido de o grade level. |
| **DR-196 Individual Label** | Um grade level record: individual label — obtido do individual vinculado. |
| **DR-197 Individual Latest Seq** | Um grade level record: individual latest seq é o latest grade level seq do individual vinculado. |
| **DR-198 Is Current** | Um grade level record é considerado current se tudo o que segue é verdadeiro: o indicador “on” está ativado e o stated seq é o individual latest seq. |
| **DR-199 Name** | Um role record: name é calculado como o individual label, seguido de “ has role ”, seguido de o role. |
| **DR-200 Individual Label** | Um role record: individual label — obtido do individual vinculado. |
| **DR-201 Individual Latest Seq** | Um role record: individual latest seq é o latest role seq do individual vinculado. |
| **DR-202 Is Current** | Um role record é considerado current se tudo o que segue é verdadeiro: o indicador “on” está ativado e o stated seq é o individual latest seq. |
| **DR-203 Name** | Um other fact: name é calculado como o subject, seguido de um espaço, seguido de o property, seguido de um espaço, seguido de o object text. |
| **DR-204 Symmetric is on** | Um other fact: symmetric is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-205 Property is Symmetric** | Um other fact: property is symmetric é verdadeiro quando o property vinculado é symmetric. |
| **DR-206 Property is Individual** | Um other fact: property is individual é verdadeiro quando o property vinculado é um individual. |
| **DR-207 Pair Key** | Um other fact: pair key é calculado como o property, seguido de “|”, seguido de o subject, seguido de “|”, seguido de o object text. |
| **DR-208 Reverse Key** | Um other fact: reverse key é calculado como o property, seguido de “|”, seguido de o object text, seguido de “|”, seguido de o subject. |
| **DR-209 Reverse Stated Count** | Um other fact: reverse stated count é o número de other facts relacionados a o other fact. |
| **DR-210 Reverse is Stated** | Um other fact está marcado como reverse is stated se o reverse stated count é maior que 0. |
| **DR-211 Mirror is Concluded** | Um other fact está marcado como mirror is concluded se tudo o que segue é verdadeiro: o indicador “symmetric is on” está ativado; o indicador “property is symmetric” está ativado; o indicador “property is individual” está ativado; e o indicador “reverse is stated” não está ativado. |
| **DR-212 Name** | Um other property: name é igual a label. |
| **DR-213 Value is Individual** | Um other property está marcado como value is individual se o property kind é “object”. |
| **DR-214 Count of Stated Facts** | Um other property: count of stated facts é o número de other facts relacionados a o other property. |
| **DR-215 Name** | Um property definition: name é igual a label. |
| **DR-216 Grandparent Defined Unit** | O campo “grandparent defined unit” do property definition é determinado pela seguinte prioridade:<br>1. 1, se tudo o que segue é verdadeiro: o indicador “defined” está ativado e o property definition ID é “isGrandparentOf”;<br>2. em todos os outros casos, 0. |
| **DR-217 Ancestor Defined Unit** | O campo “ancestor defined unit” do property definition é determinado pela seguinte prioridade:<br>1. 1, se tudo o que segue é verdadeiro: o indicador “defined” está ativado e o property definition ID é “isAncestorOf”;<br>2. em todos os outros casos, 0. |
| **DR-218 Name** | Um pick group: name é igual a label. |
| **DR-219 Name** | Um pick link: name é igual a pick link ID. |
| **DR-220 Name** | Um street feature: name é igual a label. |
| **DR-221 Name** | Um street feature group: name é igual a label. |
| **DR-222 Name** | Um fact pattern: name é igual a fact pattern ID. |
| **DR-223 Name** | Um page text: name é igual a page text ID. |

## 5 Rastreabilidade ao esquema

_A coluna de expressão é a definição da regra em notação Documentação —
a mesma lógica que o livro de regras armazena, escrita para um leitor de negócio._

| Elemento do esquema | Tipo | Expressão |
|----------------|------|------------|
| **Reasoning.Name** | fórmula | `Label` |
| **Reasoning.CountOfPeople** | agregado | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfSchools** | agregado | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedParentOf** | agregado | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfStatedChildOf** | agregado | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfStatedMarriages** | agregado | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfStatedFriendships** | agregado | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfStatedEnrollments** | agregado | `Count(Enrollments via Reasoning)` |
| **Reasoning.CountOfStatedIndividualFacts** | agregado | `Sum(Individuals.StatedFactCount via Reasoning)` |
| **Reasoning.CountOfCurrentGradeLevels** | agregado | `Count(GradeLevelRecords via Reasoning)` |
| **Reasoning.CountOfCurrentRoles** | agregado | `Count(RoleRecords via Reasoning)` |
| **Reasoning.CountOfOtherFacts** | agregado | `Count(OtherFacts via Reasoning)` |
| **Reasoning.CountOfStatedAncestries** | agregado | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | fórmula | `CountOfStatedParentOf + CountOfStatedChildOf + CountOfStatedMarriages + CountOfStatedFriendships + CountOfStatedEnrollments + CountOfStatedAncestries + CountOfStatedIndividualFacts + CountOfCurrentGradeLevels + CountOfCurrentRoles + CountOfOtherFacts` |
| **Reasoning.CountOfChildOfConclusions** | agregado | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfParentOfConclusions** | agregado | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfMirroredMarriages** | agregado | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfMirroredFriendships** | agregado | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfMirroredOtherFacts** | agregado | `Count(OtherFacts via Reasoning)` |
| **Reasoning.CountOfGrandparentConclusions** | agregado | `Count(Grandparenthoods via Reasoning)` |
| **Reasoning.CountOfPersonConclusions** | agregado | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStudentConclusions** | agregado | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfSchoolConclusions** | agregado | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfAncestorsFromParenthoods** | agregado | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfAncestorsThroughOthers** | agregado | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfConclusions** | fórmula | `CountOfChildOfConclusions + CountOfParentOfConclusions + CountOfMirroredMarriages + CountOfMirroredFriendships + CountOfGrandparentConclusions + CountOfAncestorsFromParenthoods + CountOfAncestorsThroughOthers + CountOfPersonConclusions + CountOfStudentConclusions + CountOfSchoolConclusions + CountOfMirroredOtherFacts` |
| **Reasoning.CountOfContradictions** | agregado | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfPersonSchools** | agregado | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfAxiomViolations** | fórmula | `CountOfSelfParenthoods + CountOfReversedParenthoods + CountOfSelfMarriages + CountOfSelfFriendships + CountOfPersonSchools` |
| **Reasoning.CountOfSelfFriendships** | agregado | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfSelfMarriages** | agregado | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfReversedParenthoods** | agregado | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfSelfParenthoods** | agregado | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfBigSchools** | agregado | `Count(Individuals via Reasoning)` |
| **Reasoning.IsConsistent** | fórmula | `And(CountOfContradictions = 0, CountOfAxiomViolations = 0)` |
| **Reasoning.CountOfPendingAncestries** | agregado | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfDefinedGrandparent** | agregado | `Sum(PropertyDefinitions.GrandparentDefinedUnit via Reasoning)` |
| **Reasoning.GrandparentIsDefined** | fórmula | `CountOfDefinedGrandparent > 0` |
| **Reasoning.CountOfDefinedAncestor** | agregado | `Sum(PropertyDefinitions.AncestorDefinedUnit via Reasoning)` |
| **Reasoning.AncestorIsDefined** | fórmula | `CountOfDefinedAncestor > 0` |
| **Reasoning.IsComplete** | fórmula | `CountOfPendingAncestries = 0` |
| **Reasoning.Summary** | fórmula | `Concat(CountOfStatedFacts, " stated facts, ", CountOfConclusions, " conclusions, ", CountOfContradictions, " contradictions")` |
| **Portraits.Name** | fórmula | `DisplayName` |
| **Individuals.Name** | fórmula | `Label` |
| **Individuals.PortraitImage** | consulta | `Lookup(Portraits.Image via Portrait)` |
| **Individuals.PortraitName** | consulta | `Lookup(Portraits.DisplayName via Portrait)` |
| **Individuals.PortraitPage** | consulta | `Lookup(Portraits.Page via Portrait)` |
| **Individuals.SymmetricIsOn** | consulta | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Individuals.DomainRangeIsOn** | consulta | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.SubclassIsOn** | consulta | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.HasAge** | fórmula | `Age <> ""` |
| **Individuals.StatedFactCount** | fórmula | `If(IsAssertedPerson, 1, 0) + If(IsAssertedStudent, 1, 0) + If(IsAssertedSchool, 1, 0) + If(HasAge, 1, 0)` |
| **Individuals.CountOfGradeLevelRecords** | agregado | `Count(GradeLevelRecords via Individual)` |
| **Individuals.LatestGradeLevelSeq** | agregado | `Max(GradeLevelRecords.StatedSeq via Individual)` |
| **Individuals.LatestGradeLevelRecord** | fórmula | `If(CountOfGradeLevelRecords > 0, Concat(IndividualId, "\|hasGradeLevel\|", LatestGradeLevelSeq), "")` |
| **Individuals.HasGradeLevel** | consulta | `Lookup(GradeLevelRecords.IsOn via LatestGradeLevelRecord)` |
| **Individuals.CurrentGradeLevelRecord** | fórmula | `If(HasGradeLevel, LatestGradeLevelRecord, "")` |
| **Individuals.GradeLevel** | consulta | `Lookup(GradeLevelRecords.GradeLevel via CurrentGradeLevelRecord)` |
| **Individuals.CountOfRoleRecords** | agregado | `Count(RoleRecords via Individual)` |
| **Individuals.LatestRoleSeq** | agregado | `Max(RoleRecords.StatedSeq via Individual)` |
| **Individuals.LatestRoleRecord** | fórmula | `If(CountOfRoleRecords > 0, Concat(IndividualId, "\|hasRole\|", LatestRoleSeq), "")` |
| **Individuals.HasRole** | consulta | `Lookup(RoleRecords.IsOn via LatestRoleRecord)` |
| **Individuals.CurrentRoleRecord** | fórmula | `If(HasRole, LatestRoleRecord, "")` |
| **Individuals.Role** | consulta | `Lookup(RoleRecords.Role via CurrentRoleRecord)` |
| **Individuals.SchoolCount** | agregado | `Count(Enrollments via Student)` |
| **Individuals.StudentCount** | agregado | `Count(Enrollments via School)` |
| **Individuals.HasStudentEvidence** | fórmula | `Or(SchoolCount > 0, HasGradeLevel, HasRole)` |
| **Individuals.IsStudentByDomain** | fórmula | `And(DomainRangeIsOn, HasStudentEvidence)` |
| **Individuals.IsStudent** | fórmula | `If(Or(IsAssertedStudent, IsStudentByDomain), True())` |
| **Individuals.IsStudentConcluded** | fórmula | `If(And(IsStudentByDomain, Not(IsAssertedStudent)), True())` |
| **Individuals.IsPersonBySubclass** | fórmula | `And(SubclassIsOn, IsStudent)` |
| **Individuals.IsPerson** | fórmula | `If(Or(IsAssertedPerson, IsPersonBySubclass), True())` |
| **Individuals.IsPersonConcluded** | fórmula | `If(And(IsPersonBySubclass, Not(IsAssertedPerson)), True())` |
| **Individuals.IsSchoolByRange** | fórmula | `And(DomainRangeIsOn, StudentCount > 0)` |
| **Individuals.IsSchool** | fórmula | `If(Or(IsAssertedSchool, IsSchoolByRange), True())` |
| **Individuals.IsSchoolConcluded** | fórmula | `If(And(IsSchoolByRange, Not(IsAssertedSchool)), True())` |
| **Individuals.Classes** | fórmula | `If(IsPerson, If(IsStudent, If(IsSchool, "Person, Student, School", "Person, Student"), If(IsSchool, "Person, School", "Person")), If(IsStudent, If(IsSchool, "Student, School", "Student"), If(IsSchool, "School", "")))` |
| **Individuals.ChildCount** | agregado | `Count(Parenthoods via Parent)` |
| **Individuals.ParentCount** | agregado | `Count(Parenthoods via Child)` |
| **Individuals.GrandchildCount** | agregado | `Count(Grandparenthoods via Grandparent)` |
| **Individuals.GrandparentCount** | agregado | `Count(Grandparenthoods via Grandchild)` |
| **Individuals.DescendantCount** | agregado | `Count(Ancestries via Ancestor)` |
| **Individuals.AncestorCount** | agregado | `Count(Ancestries via Descendant)` |
| **Individuals.StatedSpouseCount** | agregado | `Count(Marriages via PartnerA)` |
| **Individuals.MirroredSpouseCount** | agregado | `Count(Marriages via PartnerB)` |
| **Individuals.SpouseCount** | fórmula | `StatedSpouseCount + MirroredSpouseCount` |
| **Individuals.StatedFriendCount** | agregado | `Count(Friendships via FriendA)` |
| **Individuals.MirroredFriendCount** | agregado | `Count(Friendships via FriendB)` |
| **Individuals.FriendCount** | fórmula | `StatedFriendCount + MirroredFriendCount` |
| **Individuals.BigSchoolMinSize** | consulta | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.IsBigSchool** | fórmula | `If(And(IsSchool, StudentCount >= BigSchoolMinSize), True())` |
| **Individuals.IsEmptyBuilding** | fórmula | `If(And(IsSchool, StudentCount = 0), True())` |
| **Individuals.BigSchoolEnrollmentCount** | agregado | `Count(Enrollments via Student)` |
| **Individuals.AttendsBigSchool** | fórmula | `If(BigSchoolEnrollmentCount > 0, True())` |
| **Individuals.IsPersonAndSchool** | fórmula | `If(And(Or(IsPerson, IsStudent), IsSchool), True())` |
| **Parenthoods.Name** | fórmula | `Concat(ParentLabel, " is parent of ", ChildLabel)` |
| **Parenthoods.ParentLabel** | consulta | `Lookup(Individuals.Label via Parent)` |
| **Parenthoods.ChildLabel** | consulta | `Lookup(Individuals.Label via Child)` |
| **Parenthoods.InverseIsOn** | consulta | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **Parenthoods.SymmetricIsOn** | consulta | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Parenthoods.DisjointIsOn** | consulta | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **Parenthoods.ParentOfHolds** | fórmula | `If(Or(IsStatedAsParentOf, And(InverseIsOn, IsStatedAsChildOf)), True())` |
| **Parenthoods.ChildOfHolds** | fórmula | `If(Or(IsStatedAsChildOf, And(InverseIsOn, IsStatedAsParentOf)), True())` |
| **Parenthoods.ParentOfIsConcluded** | fórmula | `If(And(ParentOfHolds, Not(IsStatedAsParentOf)), True())` |
| **Parenthoods.ChildOfIsConcluded** | fórmula | `If(And(ChildOfHolds, Not(IsStatedAsChildOf)), True())` |
| **Parenthoods.ParentChildKey** | fórmula | `Concat(Parent, "\|", Child)` |
| **Parenthoods.ChildParentKey** | fórmula | `Concat(Child, "\|", Parent)` |
| **Parenthoods.SpouseAsStatedCount** | agregado | `Count(Marriages via PairKey)` |
| **Parenthoods.SpouseAsMirroredCount** | agregado | `Count(Marriages via PairKey)` |
| **Parenthoods.ParentIsSpouseOfChild** | fórmula | `Or(SpouseAsStatedCount > 0, And(SymmetricIsOn, SpouseAsMirroredCount > 0))` |
| **Parenthoods.IsContradiction** | fórmula | `If(And(DisjointIsOn, ParentOfHolds, ParentIsSpouseOfChild), True())` |
| **Parenthoods.IsSelfLink** | fórmula | `If(And(ParentOfHolds, Parent = Child), True())` |
| **Parenthoods.ReverseRowCount** | agregado | `Count(Parenthoods via ParentChildKey)` |
| **Parenthoods.IsReversed** | fórmula | `If(And(ParentOfHolds, ReverseRowCount > 0, Parent <> Child), True())` |
| **Marriages.Name** | fórmula | `Concat(PartnerALabel, " is spouse of ", PartnerBLabel)` |
| **Marriages.PartnerALabel** | consulta | `Lookup(Individuals.Label via PartnerA)` |
| **Marriages.PartnerBLabel** | consulta | `Lookup(Individuals.Label via PartnerB)` |
| **Marriages.SymmetricIsOn** | consulta | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Marriages.PairKey** | fórmula | `Concat(PartnerA, "\|", PartnerB)` |
| **Marriages.ReverseKey** | fórmula | `Concat(PartnerB, "\|", PartnerA)` |
| **Marriages.ReverseStatedCount** | agregado | `Count(Marriages via PairKey)` |
| **Marriages.ReverseIsStated** | fórmula | `ReverseStatedCount > 0` |
| **Marriages.MirrorIsConcluded** | fórmula | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Marriages.IsSelfLink** | fórmula | `If(PartnerA = PartnerB, True())` |
| **Friendships.Name** | fórmula | `Concat(FriendALabel, " is friend of ", FriendBLabel)` |
| **Friendships.FriendALabel** | consulta | `Lookup(Individuals.Label via FriendA)` |
| **Friendships.FriendBLabel** | consulta | `Lookup(Individuals.Label via FriendB)` |
| **Friendships.SymmetricIsOn** | consulta | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Friendships.PairKey** | fórmula | `Concat(FriendA, "\|", FriendB)` |
| **Friendships.ReverseKey** | fórmula | `Concat(FriendB, "\|", FriendA)` |
| **Friendships.ReverseStatedCount** | agregado | `Count(Friendships via PairKey)` |
| **Friendships.ReverseIsStated** | fórmula | `ReverseStatedCount > 0` |
| **Friendships.MirrorIsConcluded** | fórmula | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Friendships.IsSelfLink** | fórmula | `If(FriendA = FriendB, True())` |
| **Enrollments.Name** | fórmula | `Concat(StudentLabel, " attends ", SchoolLabel)` |
| **Enrollments.StudentLabel** | consulta | `Lookup(Individuals.Label via Student)` |
| **Enrollments.SchoolLabel** | consulta | `Lookup(Individuals.Label via School)` |
| **Enrollments.SchoolIsBig** | consulta | `Lookup(Individuals.IsBigSchool via School)` |
| **Grandparenthoods.Name** | fórmula | `If(Links, Concat(GrandparentLabel, " is grandparent of ", GrandchildLabel), Concat("(", UpperLink, " does not lead to ", LowerLink, ")"))` |
| **Grandparenthoods.Grandparent** | consulta | `Lookup(Parenthoods.Parent via UpperLink)` |
| **Grandparenthoods.UpperChild** | consulta | `Lookup(Parenthoods.Child via UpperLink)` |
| **Grandparenthoods.LowerParent** | consulta | `Lookup(Parenthoods.Parent via LowerLink)` |
| **Grandparenthoods.Grandchild** | consulta | `Lookup(Parenthoods.Child via LowerLink)` |
| **Grandparenthoods.GrandparentLabel** | consulta | `Lookup(Parenthoods.ParentLabel via UpperLink)` |
| **Grandparenthoods.GrandchildLabel** | consulta | `Lookup(Parenthoods.ChildLabel via LowerLink)` |
| **Grandparenthoods.UpperHolds** | consulta | `Lookup(Parenthoods.ParentOfHolds via UpperLink)` |
| **Grandparenthoods.LowerHolds** | consulta | `Lookup(Parenthoods.ParentOfHolds via LowerLink)` |
| **Grandparenthoods.Links** | fórmula | `And(UpperChild = LowerParent, Grandparent <> Grandchild)` |
| **Grandparenthoods.ChainIsOn** | consulta | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **Grandparenthoods.GrandparentIsDefined** | consulta | `Lookup(Reasoning.GrandparentIsDefined via Reasoning)` |
| **Grandparenthoods.Holds** | fórmula | `If(And(Links, ChainIsOn, GrandparentIsDefined, UpperHolds, LowerHolds), True())` |
| **Grandparenthoods.HoldsUnit** | fórmula | `If(Holds, 1, 0)` |
| **Grandparenthoods.PairKey** | fórmula | `If(Links, Concat(Grandparent, "\|isGrandparentOf\|", Grandchild), "")` |
| **Grandparenthoods.FirstHoldingPath** | agregado | `Min(Grandparenthoods.PathNumber via PairKey)` |
| **Grandparenthoods.IsConcluded** | fórmula | `If(And(Holds, PathNumber = FirstHoldingPath), True())` |
| **Ancestries.Name** | fórmula | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel)` |
| **Ancestries.AncestorLabel** | consulta | `Lookup(Individuals.Label via Ancestor)` |
| **Ancestries.DescendantLabel** | consulta | `Lookup(Individuals.Label via Descendant)` |
| **Ancestries.SubpropertyIsOn** | consulta | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **Ancestries.AncestorIsDefined** | consulta | `Lookup(Reasoning.AncestorIsDefined via Reasoning)` |
| **Ancestries.PairKey** | fórmula | `Concat(Ancestor, "\|", Descendant)` |
| **Ancestries.HoldingParenthoodCount** | agregado | `Count(Parenthoods via ParentChildKey)` |
| **Ancestries.FollowsFromParenthood** | fórmula | `And(SubpropertyIsOn, AncestorIsDefined, HoldingParenthoodCount > 0)` |
| **Ancestries.HoldsDirectly** | fórmula | `If(Or(IsStated, FollowsFromParenthood), True())` |
| **Ancestries.CountOfPathsInRound1** | agregado | `Sum(AncestryPaths.FiresInRound1Unit via Whole)` |
| **Ancestries.HoldsAfterRound1** | fórmula | `If(Or(HoldsDirectly, CountOfPathsInRound1 > 0), True())` |
| **Ancestries.CountOfPathsInRound2** | agregado | `Sum(AncestryPaths.FiresInRound2Unit via Whole)` |
| **Ancestries.HoldsAfterRound2** | fórmula | `If(Or(HoldsAfterRound1, CountOfPathsInRound2 > 0), True())` |
| **Ancestries.CountOfPathsInRound3** | agregado | `Sum(AncestryPaths.FiresInRound3Unit via Whole)` |
| **Ancestries.HoldsAfterRound3** | fórmula | `If(Or(HoldsAfterRound2, CountOfPathsInRound3 > 0), True())` |
| **Ancestries.Holds** | fórmula | `If(HoldsAfterRound3, True())` |
| **Ancestries.IsConcluded** | fórmula | `If(And(Holds, Not(IsStated)), True())` |
| **Ancestries.IsConcludedFromParenthood** | fórmula | `If(And(IsConcluded, FollowsFromParenthood), True())` |
| **Ancestries.IsConcludedThroughOthers** | fórmula | `If(And(IsConcluded, Not(FollowsFromParenthood)), True())` |
| **Ancestries.CountOfPendingPaths** | agregado | `Sum(AncestryPaths.PendingUnit via Whole)` |
| **Ancestries.IsPending** | fórmula | `CountOfPendingPaths > 0` |
| **AncestryPaths.Name** | fórmula | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel, " through ", MiddleLabel)` |
| **AncestryPaths.AncestorLabel** | consulta | `Lookup(Ancestries.AncestorLabel via Upper)` |
| **AncestryPaths.MiddleLabel** | consulta | `Lookup(Ancestries.DescendantLabel via Upper)` |
| **AncestryPaths.DescendantLabel** | consulta | `Lookup(Ancestries.DescendantLabel via Lower)` |
| **AncestryPaths.TransitiveIsOn** | consulta | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **AncestryPaths.UpperHoldsDirectly** | consulta | `Lookup(Ancestries.HoldsDirectly via Upper)` |
| **AncestryPaths.LowerHoldsDirectly** | consulta | `Lookup(Ancestries.HoldsDirectly via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound1** | consulta | `Lookup(Ancestries.HoldsAfterRound1 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound1** | consulta | `Lookup(Ancestries.HoldsAfterRound1 via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound2** | consulta | `Lookup(Ancestries.HoldsAfterRound2 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound2** | consulta | `Lookup(Ancestries.HoldsAfterRound2 via Lower)` |
| **AncestryPaths.UpperHolds** | consulta | `Lookup(Ancestries.Holds via Upper)` |
| **AncestryPaths.LowerHolds** | consulta | `Lookup(Ancestries.Holds via Lower)` |
| **AncestryPaths.WholeHolds** | consulta | `Lookup(Ancestries.Holds via Whole)` |
| **AncestryPaths.FiresInRound1Unit** | fórmula | `If(And(TransitiveIsOn, UpperHoldsDirectly, LowerHoldsDirectly), 1, 0)` |
| **AncestryPaths.FiresInRound2Unit** | fórmula | `If(And(TransitiveIsOn, UpperHoldsAfterRound1, LowerHoldsAfterRound1), 1, 0)` |
| **AncestryPaths.FiresInRound3Unit** | fórmula | `If(And(TransitiveIsOn, UpperHoldsAfterRound2, LowerHoldsAfterRound2), 1, 0)` |
| **AncestryPaths.PendingUnit** | fórmula | `If(And(TransitiveIsOn, UpperHolds, LowerHolds, Not(WholeHolds)), 1, 0)` |
| **GradeLevelRecords.Name** | fórmula | `Concat(IndividualLabel, " has grade level ", GradeLevel)` |
| **GradeLevelRecords.IndividualLabel** | consulta | `Lookup(Individuals.Label via Individual)` |
| **GradeLevelRecords.IndividualLatestSeq** | consulta | `Lookup(Individuals.LatestGradeLevelSeq via Individual)` |
| **GradeLevelRecords.IsCurrent** | fórmula | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **RoleRecords.Name** | fórmula | `Concat(IndividualLabel, " has role ", Role)` |
| **RoleRecords.IndividualLabel** | consulta | `Lookup(Individuals.Label via Individual)` |
| **RoleRecords.IndividualLatestSeq** | consulta | `Lookup(Individuals.LatestRoleSeq via Individual)` |
| **RoleRecords.IsCurrent** | fórmula | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **OtherFacts.Name** | fórmula | `Concat(Subject, " ", Property, " ", ObjectText)` |
| **OtherFacts.SymmetricIsOn** | consulta | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **OtherFacts.PropertyIsSymmetric** | consulta | `Lookup(OtherProperties.IsSymmetric via Property)` |
| **OtherFacts.PropertyIsIndividual** | consulta | `Lookup(OtherProperties.ValueIsIndividual via Property)` |
| **OtherFacts.PairKey** | fórmula | `Concat(Property, "\|", Subject, "\|", ObjectText)` |
| **OtherFacts.ReverseKey** | fórmula | `Concat(Property, "\|", ObjectText, "\|", Subject)` |
| **OtherFacts.ReverseStatedCount** | agregado | `Count(OtherFacts via PairKey)` |
| **OtherFacts.ReverseIsStated** | fórmula | `ReverseStatedCount > 0` |
| **OtherFacts.MirrorIsConcluded** | fórmula | `If(And(SymmetricIsOn, PropertyIsSymmetric, PropertyIsIndividual, Not(ReverseIsStated)), True())` |
| **OtherProperties.Name** | fórmula | `Label` |
| **OtherProperties.ValueIsIndividual** | fórmula | `If(PropertyKind = "object", True())` |
| **OtherProperties.CountOfStatedFacts** | agregado | `Count(OtherFacts via Property)` |
| **PropertyDefinitions.Name** | fórmula | `Label` |
| **PropertyDefinitions.GrandparentDefinedUnit** | fórmula | `If(And(IsDefined, PropertyDefinitionId = "isGrandparentOf"), 1, 0)` |
| **PropertyDefinitions.AncestorDefinedUnit** | fórmula | `If(And(IsDefined, PropertyDefinitionId = "isAncestorOf"), 1, 0)` |
| **PickGroups.Name** | fórmula | `Label` |
| **PickLinks.Name** | fórmula | `PickLinkId` |
| **StreetFeatures.Name** | fórmula | `Label` |
| **StreetFeatureGroups.Name** | fórmula | `Label` |
| **FactPatterns.Name** | fórmula | `FactPatternId` |
| **PageTexts.Name** | fórmula | `PageTextId` |

---

> **RuleSpeak®** — a notação declarativa de regras de negócio criada por **Ronald G. Ross**, seguindo as convenções do **SBVR** — chegará em breve. Até lá, esta página mostra a documentação comum. [www.RonRoss.info](https://www.RonRoss.info)
