# 📘 South Park ontology, in SDLAF — Documentación

_Jessica Talisman's South Park ontology as an ordinary rulebook: Schema, Data, Lookups, Aggregations and side-effect-free Functions. Every fact her page can state is a row or a column of the table it is about (a person, a parenthood, a marriage, a friendship, an enrollment, a grade level), every one of her five rules is a field, and FactPatterns says where each kind of fact lives, so the same facts go to her ontology and come back. This rebuild added two rules to her five, here as in the ontology: Subproperty (a parent is an ancestor) and Transitive (an ancestor of an ancestor is an ancestor), in Ancestries and AncestryPaths._

> Reglas de negocio declarativas generadas a partir del libro de reglas. Cada
> enunciado expresa una verdad del dominio de negocio — no es un procedimiento
> ni un imperativo. Las fórmulas del libro de reglas son la única fuente de la
> verdad; este documento es su lectura en lenguaje claro.

## 1 Vocabulario de negocio

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Reasoning** | The one world the rules reason over, and the switch of each rule: her five, and the two this rebuild added (Subproperty and Transitive). Every table links here, so each rule's switch is one lookup away from the field it gates, and every count of the world rolls up to this row. | — |
| Name | Igual a label. | _The world's name._ |
| Label | Un atributo definido. | _The name the page shows._ |
| Big School Min Size | Un atributo definido. | _A setting of the town: a school with at least this many students is a big school._ |
| Big School is on | Verdadero cuando una cadena vacía. | _A switch of the pages, never of the town: whether the pages show the class Big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Big School Student is on | Verdadero cuando una cadena vacía. | _A switch of the pages, never of the town: whether the pages show the class At a big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Empty Building is on | Verdadero cuando una cadena vacía. | _A switch of the pages, never of the town: whether the pages show the class Empty building (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Street Friends Play is on | Verdadero cuando una cadena vacía. | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Juggler is on | Verdadero cuando una cadena vacía. | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Sibling Fights is on | Verdadero cuando una cadena vacía. | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Favorite Color is on | Verdadero cuando una cadena vacía. | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Address is on | Verdadero cuando una cadena vacía. | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Student Cap is on | Verdadero cuando una cadena vacía. | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Go to School is on | Verdadero cuando una cadena vacía. | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Big School is on | Verdadero cuando una cadena vacía. | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street School Bus is on | Verdadero cuando una cadena vacía. | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Empty School is on | Verdadero cuando una cadena vacía. | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Speed | Un atributo definido. | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Street Note is Closed | Verdadero cuando una cadena vacía. | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Inverse is on | Verdadero cuando una cadena vacía. | _Her Inverse rule: a parenthood stated from one end is also true from the other._ |
| Symmetric is on | Verdadero cuando una cadena vacía. | _Her Symmetric rule: a marriage or a friendship is true for both people._ |
| Chain is on | Verdadero cuando una cadena vacía. | _Her Property chain rule: a parent of a parent is a grandparent._ |
| Domain Range is on | Verdadero cuando una cadena vacía. | _Her Domain and range rule, as this rebuild tells it: who attends, or has a grade level or a role, is a Student (her explainer concludes Person there); the place attended is a School._ |
| Disjoint is on | Verdadero cuando una cadena vacía. | _Her Disjoint rule: nobody is both the parent and the spouse of the same person._ |
| Subproperty is on | Verdadero cuando una cadena vacía. | _The Subproperty rule, which this rebuild added: a parent is also an ancestor (isParentOf is a subproperty of isAncestorOf)._ |
| Transitive is on | Verdadero cuando una cadena vacía. | _The Transitive rule, which this rebuild added: an ancestor of an ancestor is an ancestor (isAncestorOf is transitive)._ |
| Subclass is on | Verdadero cuando una cadena vacía. | _The Subclass rule, which this rebuild added: a member of a class is a member of the class it is a kind of (a Student is a Person)._ |
| Count of People | El número de individuals del reasoning que son person. | _Individuals known to be a Person, asserted or concluded._ |
| Count of Schools | El número de individuals del reasoning que son school. | _Individuals known to be a School, asserted or concluded._ |
| Count of Stated Parent of | El número de parenthoods del reasoning que son stated as parent of. | _Stated isParentOf facts._ |
| Count of Stated Child of | El número de parenthoods del reasoning que son stated as child of. | _Stated isChildOf facts._ |
| Count of Stated Marriages | El número de marriages relacionados con el reasoning. | _Stated isSpouseOf facts._ |
| Count of Stated Friendships | El número de friendships relacionados con el reasoning. | _Stated isFriendOf facts._ |
| Count of Stated Enrollments | El número de enrollments relacionados con el reasoning. | _Stated attends facts._ |
| Count of Stated Individual Facts | El total de stated fact count entre los individuals relacionados con el reasoning. | _Facts stated on an individual's own row: its asserted classes and its age._ |
| Count of Current Grade Levels | El número de grade level records del reasoning que son current. | _Grade levels in effect (one per individual)._ |
| Count of Current Roles | El número de role records del reasoning que son current. | _Roles in effect (one per individual)._ |
| Count of Other Facts | El número de other facts relacionados con el reasoning. | _Stated facts this model has no table or column for._ |
| Count of Stated Ancestries | El número de ancestries del reasoning que son stated. | _Ancestor facts somebody stated outright._ |
| Count of Stated Facts | Calculado como el count of stated parent of más el count of stated child of más el count of stated marriages más el count of stated friendships más el count of stated enrollments más el count of stated ancestries más el count of stated individual facts más el count of current grade levels más el count of current roles más el count of other facts. | _Every stated fact in effect: what her page counts as stated._ |
| Count of Child of Conclusions | El número de parenthoods del reasoning que son child of is concluded. | _isChildOf facts the Inverse rule concludes._ |
| Count of Parent of Conclusions | El número de parenthoods del reasoning que son parent of is concluded. | _isParentOf facts the Inverse rule concludes._ |
| Count of Mirrored Marriages | El número de marriages del reasoning que son mirror is concluded. | _isSpouseOf facts the Symmetric rule concludes._ |
| Count of Mirrored Friendships | El número de friendships del reasoning que son mirror is concluded. | _isFriendOf facts the Symmetric rule concludes._ |
| Count of Mirrored Other Facts | El número de other facts del reasoning que son mirror is concluded. | _Facts about her other properties that the Symmetric rule concludes._ |
| Count of Grandparent Conclusions | El número de grandparenthoods del reasoning que son concluded. | _isGrandparentOf facts the Property chain rule concludes, each pair once._ |
| Count of Person Conclusions | El número de individuals del reasoning que son person concluded. | _Individuals concluded (not asserted) to be a Person: by the Subclass rule, from being a Student._ |
| Count of Student Conclusions | El número de individuals del reasoning que son student concluded. | _Individuals concluded (not asserted) to be a Student: by the Domain and range rule._ |
| Count of School Conclusions | El número de individuals del reasoning que son school concluded. | _Individuals concluded (not asserted) to be a School._ |
| Count of Ancestors From Parenthoods | El número de ancestries del reasoning que son concluded from parenthood. | _Ancestors the Subproperty rule concludes: a parent, whom nobody stated to be an ancestor._ |
| Count of Ancestors Through Others | El número de ancestries del reasoning que son concluded through others. | _Ancestors the Transitive rule concludes: an ancestor of an ancestor._ |
| Count of Conclusions | Calculado como el count of child of conclusions más el count of parent of conclusions más el count of mirrored marriages más el count of mirrored friendships más el count of grandparent conclusions más el count of ancestors from parenthoods más el count of ancestors through others más el count of person conclusions más el count of student conclusions más el count of school conclusions más el count of mirrored other facts. | _Every fact the rules conclude that nobody stated._ |
| Count of Contradictions | El número de parenthoods del reasoning que son contradiction. | _Parenthoods the Disjoint rule objects to._ |
| Count of Person Schools | El número de individuals del reasoning que son person and school. | _Individuals that are both a person and a school._ |
| Count of Axiom Violations | Calculado como el count of self parenthoods más el count of reversed parenthoods más el count of self marriages más el count of self friendships más el count of person schools. | _What the ontology's own axioms forbid and the rows state anyway: self links, parenthoods both ways, a person that is a school. Her explainer refuses a self link without a word; here it is counted._ |
| Count of Self Friendships | El número de friendships del reasoning que son self link. | _Friendships of someone with themselves._ |
| Count of Self Marriages | El número de marriages del reasoning que son self link. | _Marriages of someone with themselves._ |
| Count of Reversed Parenthoods | El número de parenthoods del reasoning que son reversed. | _Parenthoods that run both ways between two people._ |
| Count of Self Parenthoods | El número de parenthoods del reasoning que son self link. | _Parenthoods of someone with themselves._ |
| Count of Big Schools | El número de individuals del reasoning que son big school. | _How many big schools the town has._ |
| Is Consistent | Verdadero cuando se cumple todo lo siguiente: el count of contradictions es 0 y el count of axiom violations es 0. | _No contradiction of her disjoint rule, and nothing the ontology's axioms forbid._ |
| Count of Pending Ancestries | El número de ancestries del reasoning que son pending. | _Ancestors the Transitive rule concludes and three rounds did not reach (a line of more than 8 links)._ |
| Count of Defined Grandparent | El total de grandparent defined unit entre los property definitions relacionados con el reasoning. | _1 when isGrandparentOf is in the town's ontology._ |
| Grandparent is Defined | Verdadero cuando el count of defined grandparent es mayor que 0. | _isGrandparentOf is in the town's ontology: switched off, the Property chain concludes no grandparent._ |
| Count of Defined Ancestor | El total de ancestor defined unit entre los property definitions relacionados con el reasoning. | _1 when isAncestorOf is in the town's ontology._ |
| Ancestor is Defined | Verdadero cuando el count of defined ancestor es mayor que 0. | _isAncestorOf is in the town's ontology: switched off, the Subproperty rule concludes no ancestor (and so Transitive none either)._ |
| Is Complete | Verdadero cuando el count of pending ancestries es 0. | _True when nothing is left to conclude: no two ancestries that hold meet without the ancestry they make up holding too._ |
| Summary | Calculado como el count of stated facts, seguido de « stated facts, », seguido de el count of conclusions, seguido de « conclusions, », seguido de el count of contradictions, seguido de « contradictions». | _The whole world in one line._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Label | Big School Min Size | Big School is on | Big School Student is on | Empty Building is on | Street Friends Play is on | Street Juggler is on | Street Sibling Fights is on | Street Favorite Color is on | Street Address is on | Street Student Cap is on | Street Go to School is on | Street Big School is on | Street School Bus is on | Street Empty School is on | Street Speed | Street Note is Closed | Inverse is on | Symmetric is on | Chain is on | Domain Range is on | Disjoint is on | Subproperty is on | Transitive is on | Subclass is on | Count of People ƒ | Count of Schools ƒ | Count of Stated Parent of ƒ | Count of Stated Child of ƒ | Count of Stated Marriages ƒ | Count of Stated Friendships ƒ | Count of Stated Enrollments ƒ | Count of Stated Individual Facts ƒ | Count of Current Grade Levels ƒ | Count of Current Roles ƒ | Count of Other Facts ƒ | Count of Stated Ancestries ƒ | Count of Stated Facts ƒ | Count of Child of Conclusions ƒ | Count of Parent of Conclusions ƒ | Count of Mirrored Marriages ƒ | Count of Mirrored Friendships ƒ | Count of Mirrored Other Facts ƒ | Count of Grandparent Conclusions ƒ | Count of Person Conclusions ƒ | Count of Student Conclusions ƒ | Count of School Conclusions ƒ | Count of Ancestors From Parenthoods ƒ | Count of Ancestors Through Others ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Person Schools ƒ | Count of Axiom Violations ƒ | Count of Self Friendships ƒ | Count of Self Marriages ƒ | Count of Reversed Parenthoods ƒ | Count of Self Parenthoods ƒ | Count of Big Schools ƒ | Is Consistent ƒ | Count of Pending Ancestries ƒ | Count of Defined Grandparent ƒ | Grandparent is Defined ƒ | Count of Defined Ancestor ƒ | Ancestor is Defined ƒ | Is Complete ƒ | Summary ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| South Park | South Park | 2 | true | true | true | true | true | true | true | true | true | true | true | true | true | 2 | true | true | true | false | true | false | false | false | false | 1 | 1 | 2 | 0 | 1 | 1 | 2 | 1 | 1 | 1 | 1 | 0 | 10 | 2 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | 1 | 0 | 0 | 7 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | true | 0 | 0 | false | 0 | false | true | 10 stated facts, 7 conclusions, 0 contradictions |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Portrait** | The picture of each individual, linked from its Fandom page (never downloaded). | — |
| Name | Igual a display name. | _Order 1. The portrait's name._ |
| Display Name | Un atributo definido. | _The name on the portrait's Fandom page._ |
| Page | Un atributo definido. | _The Fandom page credited for the portrait._ |
| Image | Un atributo definido. | _The original Fandom image._ |
| Sort Order | Un atributo definido. | _Position in the credits._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Display Name | Page | Image | Sort Order |
|---|---|---|---|---|
| Marvin Marsh | Marvin Marsh | https://southpark.fandom.com/wiki/Marvin_Marsh | https://static.wikia.nocookie.net/southpark/images/d/db/Marsh-family-grandpa-marsh-w-purple-blanket.png/revision/latest | 1 |
| Randy Marsh | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | 2 |
| Sharon Marsh | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | 3 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Individual** | Every individual of the world (owl:Thing). What is said about one individual alone is a column of its row: its age, and whether it is asserted to be a Person or a School. Whether it IS a Person or a School is a formula, because the Domain and range rule can conclude it. Everything it is linked to (parents, children, grandchildren, descendants, spouses, friends, schools, students) rolls up here. | — |
| Name | Igual a label. | _The individual's name._ |
| Label | Un atributo definido. | _The name the page shows._ |
| Sort Order | Un atributo definido. | _Position in the cast._ |
| Reasoning | Un atributo definido. | _The world this row belongs to._ |
| Portrait | Un atributo definido. | _The individual's picture._ |
| Portrait Image | Tomado del portrait vinculado. | _The picture's address._ |
| Portrait Name | El display name del portrait vinculado del individual. | _Whose picture it is._ |
| Portrait Page | Tomado del portrait vinculado. | _The page the picture is linked from._ |
| Symmetric is on | Verdadero cuando el reasoning vinculado es on. | _The Symmetric rule's switch._ |
| Domain Range is on | Verdadero cuando el reasoning vinculado es on. | _The Domain and range rule's switch._ |
| Subclass is on | Verdadero cuando el reasoning vinculado es on. | _The Subclass rule's switch._ |
| Is Asserted Person | Verdadero cuando una cadena vacía. | _Stated: this individual is a Person (her isA Person)._ |
| Is Asserted School | Verdadero cuando una cadena vacía. | _Stated: this individual is a School (her isA School)._ |
| Is Asserted Student | Verdadero cuando una cadena vacía. | _Stated: this individual is a Student (her isA Student, a class this rebuild added: a kind of Person)._ |
| Age | Un atributo definido. | _Stated age (her hasAge)._ |
| Has Age | Verdadero cuando el age tiene valor. | _An age is stated._ |
| Stated Fact Count | Calculado como el número de las siguientes condiciones que se cumplen: el indicador «asserted person» está activado; el indicador «asserted student» está activado; el indicador «asserted school» está activado; y el indicador «age» está activado. | _Facts stated on this row itself._ |
| Count of Grade Level Records | El número de grade level records relacionados con el individual. | _How many hasGradeLevel records this individual has, switched on or off._ |
| Latest Grade Level Seq | El mayor valor de stated seq entre los grade level records relacionados con el individual. | _When the latest hasGradeLevel record was stated._ |
| Latest Grade Level Record | Determinado por prioridad: el individual ID, seguido de «|hasGradeLevel|», seguido de el latest grade level seq si el count of grade level records es mayor que 0; en todos los demás casos, una cadena vacía. | _Key of the latest hasGradeLevel record._ |
| Has Grade Level | Verdadero cuando el latest grade level record vinculado es on. | _A hasGradeLevel value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Grade Level Record | Determinado por prioridad: el latest grade level record si el indicador «grade level» está activado; en todos los demás casos, una cadena vacía. | _Key of the hasGradeLevel record in effect, when there is one._ |
| Grade Level | Tomado del current grade level record vinculado. | _The hasGradeLevel value in effect._ |
| Count of Role Records | El número de role records relacionados con el individual. | _How many hasRole records this individual has, switched on or off._ |
| Latest Role Seq | El mayor valor de stated seq entre los role records relacionados con el individual. | _When the latest hasRole record was stated._ |
| Latest Role Record | Determinado por prioridad: el individual ID, seguido de «|hasRole|», seguido de el latest role seq si el count of role records es mayor que 0; en todos los demás casos, una cadena vacía. | _Key of the latest hasRole record._ |
| Has Role | Verdadero cuando el latest role record vinculado es on. | _A hasRole value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Role Record | Determinado por prioridad: el latest role record si el indicador «role» está activado; en todos los demás casos, una cadena vacía. | _Key of the hasRole record in effect, when there is one._ |
| Role | Tomado del current role record vinculado. | _The hasRole value in effect._ |
| School Count | El número de enrollments relacionados con el individual. | _Places this individual attends._ |
| Student Count | El número de enrollments relacionados con el individual. | _Individuals who attend this one._ |
| Has Student Evidence | Verdadero cuando se cumple al menos una de las siguientes: el school count es mayor que 0; el indicador «grade level» está activado; o el indicador «role» está activado. | _Something is stated that only a Student has: it attends a place, or has a grade level or a role (the domain of attends, hasGradeLevel and hasRole)._ |
| Is Student by Domain | Verdadero cuando se cumple todo lo siguiente: el indicador «domain range is on» está activado y el indicador «student evidence» está activado. | _The Domain and range rule makes this individual a Student._ |
| Is Student | Verdadero cuando se cumple al menos una de las siguientes: el indicador «asserted student» está activado o el indicador «student by domain» está activado. | _Known to be a Student: asserted, or concluded by the Domain and range rule. Not known otherwise (never false)._ |
| Is Student Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «student by domain» está activado y el indicador «asserted student» no está activado. | _Concluded to be a Student, with nobody having stated it._ |
| Is Person by Subclass | Verdadero cuando se cumple todo lo siguiente: el indicador «subclass is on» está activado y el indicador «student» está activado. | _The Subclass rule makes this individual a Person: it is a Student, and a Student is a kind of Person._ |
| Is Person | Verdadero cuando se cumple al menos una de las siguientes: el indicador «asserted person» está activado o el indicador «person by subclass» está activado. | _Known to be a Person: asserted, or concluded from being a Student by the Subclass rule. Not known otherwise (never false)._ |
| Is Person Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «person by subclass» está activado y el indicador «asserted person» no está activado. | _Concluded to be a Person (by the Subclass rule, from being a Student), with nobody having stated it._ |
| Is School by Range | Verdadero cuando se cumple todo lo siguiente: el indicador «domain range is on» está activado y el student count es mayor que 0. | _The Domain and range rule makes this individual a School: somebody attends it._ |
| Is School | Verdadero cuando se cumple al menos una de las siguientes: el indicador «asserted school» está activado o el indicador «school by range» está activado. | _Known to be a School: asserted or concluded. Not known otherwise._ |
| Is School Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «school by range» está activado y el indicador «asserted school» no está activado. | _Concluded to be a School, with nobody having stated it._ |
| Classes | Determinado por prioridad: «Person, Student, School» si el indicador «school» está activado, en todos los demás casos «Person, Student» si el indicador «student» está activado, en todos los demás casos «Person, School» si el indicador «school» está activado, en todos los demás casos «Person» si el indicador «person» está activado; «Student, School» si el indicador «school» está activado, en todos los demás casos «Student» si el indicador «student» está activado; «School» si el indicador «school» está activado; en todos los demás casos, una cadena vacía. | _What this individual is known to be._ |
| Child Count | El número de parenthoods del individual que son parent of holds. | _The is parent of links this individual's card lists: parenthoods in which it is the parent, stated that way, or concluded by the Inverse rule from an is child of._ |
| Parent Count | El número de parenthoods del individual que son child of holds. | _The is child of links this individual's card lists: parenthoods in which it is the child, stated that way, or concluded by the Inverse rule from an is parent of. A parenthood stated only as is parent of is not counted here until the Inverse rule is on._ |
| Grandchild Count | El número de grandparenthoods del individual que son concluded. | _Grandchildren the Property chain rule concludes._ |
| Grandparent Count | El número de grandparenthoods del individual que son concluded. | _Grandparents the Property chain rule concludes._ |
| Descendant Count | El número de ancestries del individual que cumplen: . | _Everybody this individual is an ancestor of, stated or concluded by the Subproperty and Transitive rules: with both off and nothing stated, nobody._ |
| Ancestor Count | El número de ancestries del individual que cumplen: . | _Everybody who is an ancestor of this individual, stated or concluded by the Subproperty and Transitive rules._ |
| Stated Spouse Count | El número de marriages relacionados con el individual. | _Marriages this individual stated._ |
| Mirrored Spouse Count | El número de marriages del individual que son mirror is concluded. | _Marriages stated by the other partner that the Symmetric rule mirrors to this one._ |
| Spouse Count | Calculado como el stated spouse count más el mirrored spouse count. | _The is spouse of links this individual's card lists: the marriages it stated, and those stated by the other partner that the Symmetric rule concludes for it._ |
| Stated Friend Count | El número de friendships relacionados con el individual. | _Friendships this individual stated._ |
| Mirrored Friend Count | El número de friendships del individual que son mirror is concluded. | _Friendships stated by the other friend that the Symmetric rule mirrors to this one._ |
| Friend Count | Calculado como el stated friend count más el mirrored friend count. | _The is friend of links this individual's card lists: the friendships it stated, and those stated by the other friend that the Symmetric rule concludes for it._ |
| Big School Min Size | Tomado del reasoning vinculado. | _The town's setting BigSchoolMinSize, from the one Reasoning row._ |
| Is Big School | Verdadero cuando se cumple todo lo siguiente: el indicador «school» está activado y el student count es al menos el big school min size. | _A big school: a school with at least as many students as the town's setting (each who attends it is a Student, by the domain of attends). Open world: TRUE, or not known._ |
| Is Empty Building | Verdadero cuando se cumple todo lo siguiente: el indicador «school» está activado y el student count es 0. | _An empty building: a school nobody attends. Defined by the town from what is stated, so it follows the students, and never stated._ |
| Big School Enrollment Count | El número de enrollments del individual que son school is big. | _How many big schools this individual attends._ |
| Attends Big School | Verdadero cuando el big school enrollment count es mayor que 0. | _Attends at least one big school._ |
| Is Person and School | Verdadero cuando se cumple todo lo siguiente: se cumple al menos una de las siguientes: el indicador «person» está activado o el indicador «student» está activado y el indicador «school» está activado. | _A contradiction: nothing is both a person and a school (the classes are disjoint, and a Student is a kind of Person, so a student that is a school counts too)._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Label | Sort Order | Portrait Image ƒ | Portrait Name ƒ | Portrait Page ƒ | Symmetric is on ƒ | Domain Range is on ƒ | Subclass is on ƒ | Is Asserted Person | Is Asserted School | Is Asserted Student | Age | Has Age ƒ | Stated Fact Count ƒ | Count of Grade Level Records ƒ | Latest Grade Level Seq ƒ | Latest Grade Level Record ƒ | Has Grade Level ƒ | Current Grade Level Record ƒ | Grade Level ƒ | Count of Role Records ƒ | Latest Role Seq ƒ | Latest Role Record ƒ | Has Role ƒ | Current Role Record ƒ | Role ƒ | School Count ƒ | Student Count ƒ | Has Student Evidence ƒ | Is Student by Domain ƒ | Is Student ƒ | Is Student Concluded ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Person Concluded ƒ | Is School by Range ƒ | Is School ƒ | Is School Concluded ƒ | Classes ƒ | Child Count ƒ | Parent Count ƒ | Grandchild Count ƒ | Grandparent Count ƒ | Descendant Count ƒ | Ancestor Count ƒ | Stated Spouse Count ƒ | Mirrored Spouse Count ƒ | Spouse Count ƒ | Stated Friend Count ƒ | Mirrored Friend Count ƒ | Friend Count ƒ | Big School Min Size ƒ | Is Big School ƒ | Is Empty Building ƒ | Big School Enrollment Count ƒ | Attends Big School ƒ | Is Person and School ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy | Randy | 2 | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 2 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |
| Stan | Stan | 3 | https://static.wikia.nocookie.net/southpark/images/c/c6/Stan-marsh-0.png/revision/latest | Stan Marsh | https://southpark.fandom.com/wiki/Stan_Marsh | true | true | false | true | false | false | — | false | 1 | 1 | 8 | Stan\|hasGradeLevel\|8 | true | Stan\|hasGradeLevel\|8 | 4 | 1 | 9 | Stan\|hasRole\|9 | true | Stan\|hasRole\|9 | Student | 1 | 0 | true | true | true | true | false | true | — | false | — | — | Person, Student | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 2 | — | — | 1 | true | — |
| Sharon | Sharon | 4 | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Parenthood** | One row per parenthood: a parent and a child. Her ontology states it from either end (isParentOf, isChildOf), so the row says which end stated it, and her Inverse rule is the row read from the other end: nothing more is stored. A person has many children and a child more than one parent, so the link is an entity of its own. | — |
| Name | Calculado como el parent label, seguido de « is parent of », seguido de el child label. | _The parenthood in words, from the parent's end._ |
| Reasoning | Un atributo definido. | _The world this row belongs to._ |
| Parent | Un atributo definido. | _The parent._ |
| Child | Un atributo definido. | _The child._ |
| Is Stated As Parent of | Verdadero cuando una cadena vacía. | _Stated from the parent's end (her isParentOf)._ |
| Is Stated As Child of | Verdadero cuando una cadena vacía. | _Stated from the child's end (her isChildOf)._ |
| Parent Label | Tomado del parent vinculado. | _The parent's name._ |
| Child Label | Tomado del child vinculado. | _The child's name._ |
| Inverse is on | Verdadero cuando el reasoning vinculado es on. | _The Inverse rule's switch._ |
| Symmetric is on | Verdadero cuando el reasoning vinculado es on. | _The Symmetric rule's switch._ |
| Disjoint is on | Verdadero cuando el reasoning vinculado es on. | _The Disjoint rule's switch._ |
| Parent of Holds | Verdadero cuando se cumple al menos una de las siguientes: el indicador «stated as parent of» está activado o se cumple todo lo siguiente: el indicador «inverse is on» está activado y el indicador «stated as child of» está activado. | _Her isParentOf fact holds: stated, or the Inverse rule reads it from the child's statement._ |
| Child of Holds | Verdadero cuando se cumple al menos una de las siguientes: el indicador «stated as child of» está activado o se cumple todo lo siguiente: el indicador «inverse is on» está activado y el indicador «stated as parent of» está activado. | _Her isChildOf fact holds: stated, or the Inverse rule reads it from the parent's statement._ |
| Parent of is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «parent of holds» está activado y el indicador «stated as parent of» no está activado. | _isParentOf is a conclusion here: it holds and nobody stated it._ |
| Child of is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «child of holds» está activado y el indicador «stated as child of» no está activado. | _isChildOf is a conclusion here: it holds and nobody stated it._ |
| Parent Child Key | Calculado como el parent, seguido de «|», seguido de el child. | _The pair, parent first._ |
| Child Parent Key | Calculado como el child, seguido de «|», seguido de el parent. | _The pair, child first._ |
| Spouse As Stated Count | El número de marriages relacionados con el parenthood. | _Marriages stated from this parent to this child._ |
| Spouse As Mirrored Count | El número de marriages relacionados con el parenthood. | _Marriages stated from this child to this parent, which the Symmetric rule mirrors._ |
| Parent is Spouse of Child | Verdadero cuando se cumple al menos una de las siguientes: el spouse as stated count es mayor que 0 o se cumple todo lo siguiente: el indicador «symmetric is on» está activado y el spouse as mirrored count es mayor que 0. | _The parent is also the child's spouse: stated, or mirrored by the Symmetric rule._ |
| Is Contradiction | Verdadero cuando se cumple todo lo siguiente: el indicador «disjoint is on» está activado; el indicador «parent of holds» está activado; y el indicador «parent is spouse of child» está activado. | _The Disjoint rule objects: the parent is also the spouse of the same person._ |
| Is Self Link | Verdadero cuando se cumple todo lo siguiente: el indicador «parent of holds» está activado y el parent es el child. | _A contradiction: nobody is their own parent (isParentOf is irreflexive)._ |
| Reverse Row Count | El número de parenthoods del parenthood que son parent of holds. | _How many parenthoods run the other way between the same two people and hold as parent of._ |
| Is Reversed | Verdadero cuando se cumple todo lo siguiente: el indicador «parent of holds» está activado; el reverse row count es mayor que 0; y el parent no es el child. | _A contradiction: two people cannot each be the other's parent (isParentOf is asymmetric)._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Is Stated As Parent of | Is Stated As Child of | Parent Label ƒ | Child Label ƒ | Inverse is on ƒ | Symmetric is on ƒ | Disjoint is on ƒ | Parent of Holds ƒ | Child of Holds ƒ | Parent of is Concluded ƒ | Child of is Concluded ƒ | Parent Child Key ƒ | Child Parent Key ƒ | Spouse As Stated Count ƒ | Spouse As Mirrored Count ƒ | Parent is Spouse of Child ƒ | Is Contradiction ƒ | Is Self Link ƒ | Reverse Row Count ƒ | Is Reversed ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is parent of Stan | true | false | Randy | Stan | true | true | false | true | true | — | true | Randy\|Stan | Stan\|Randy | 0 | 0 | false | — | — | 0 | — |
| Randy is parent of Shelly | true | false | Randy | Shelly | true | true | false | true | true | — | true | Randy\|Shelly | Shelly\|Randy | 0 | 0 | false | — | — | 0 | — |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Marriage** | One row per stated isSpouseOf fact. A marriage has no direction: her Symmetric rule is the same row read from its second partner's end, a conclusion unless that partner stated it too. | — |
| Name | Calculado como el partner a label, seguido de « is spouse of », seguido de el partner b label. | _The stated fact in words._ |
| Reasoning | Un atributo definido. | _The world this row belongs to._ |
| Partner a | Un atributo definido. | _Who stated it (the subject of isSpouseOf)._ |
| Partner B | Un atributo definido. | _The other one (the object of isSpouseOf)._ |
| Partner a Label | Tomado del partner a vinculado. | _The first one's name._ |
| Partner B Label | Tomado del partner b vinculado. | _The other one's name._ |
| Symmetric is on | Verdadero cuando el reasoning vinculado es on. | _The Symmetric rule's switch._ |
| Pair Key | Calculado como la partner a, seguido de «|», seguido de el partner b. | _The pair as stated._ |
| Reverse Key | Calculado como el partner b, seguido de «|», seguido de la partner a. | _The same pair from the other end._ |
| Reverse Stated Count | El número de marriages relacionados con el marriage. | _Rows stating the same link from the other end._ |
| Reverse is Stated | Verdadero cuando el reverse stated count es mayor que 0. | _The other one stated it too._ |
| Mirror is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «symmetric is on» está activado y el indicador «reverse is stated» no está activado. | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | Verdadero cuando la partner a es el partner b. | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Partner a Label ƒ | Partner B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Randy is spouse of Sharon | Randy | Sharon | true | Randy\|Sharon | Sharon\|Randy | 0 | false | true | — |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Friendship** | One row per stated isFriendOf fact, read both ways by the Symmetric rule, like a marriage. | — |
| Name | Calculado como el friend a label, seguido de « is friend of », seguido de el friend b label. | _The stated fact in words._ |
| Reasoning | Un atributo definido. | _The world this row belongs to._ |
| Friend a | Un atributo definido. | _Who stated it (the subject of isFriendOf)._ |
| Friend B | Un atributo definido. | _The other one (the object of isFriendOf)._ |
| Friend a Label | Tomado del friend a vinculado. | _The first one's name._ |
| Friend B Label | Tomado del friend b vinculado. | _The other one's name._ |
| Symmetric is on | Verdadero cuando el reasoning vinculado es on. | _The Symmetric rule's switch._ |
| Pair Key | Calculado como la friend a, seguido de «|», seguido de el friend b. | _The pair as stated._ |
| Reverse Key | Calculado como el friend b, seguido de «|», seguido de la friend a. | _The same pair from the other end._ |
| Reverse Stated Count | El número de friendships relacionados con el friendship. | _Rows stating the same link from the other end._ |
| Reverse is Stated | Verdadero cuando el reverse stated count es mayor que 0. | _The other one stated it too._ |
| Mirror is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «symmetric is on» está activado y el indicador «reverse is stated» no está activado. | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | Verdadero cuando la friend a es el friend b. | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Friend a Label ƒ | Friend B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Stan is friend of Kyle | Stan | Kyle | true | Stan\|Kyle | Kyle\|Stan | 0 | false | true | — |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Enrollment** | One row per stated attends fact: who attends which place. Her Domain and range rule reads both ends: the one who attends is a Person, the place attended is a School. | — |
| Name | Calculado como el student label, seguido de « attends », seguido de el school label. | _The stated fact in words._ |
| Reasoning | Un atributo definido. | _The world this row belongs to._ |
| Student | Un atributo definido. | _Who attends._ |
| School | Un atributo definido. | _The place attended._ |
| Student Label | Tomado del student vinculado. | _The student's name._ |
| School Label | Tomado del school vinculado. | _The place's name._ |
| School is Big | Verdadero cuando el school vinculado es un big school. | _Whether the school attended is a big school._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Student Label ƒ | School Label ƒ | School is Big ƒ |
|---|---|---|---|
| Stan attends South Park Elementary | Stan | South Park Elementary | true |
| Kyle attends South Park Elementary | Kyle | South Park Elementary | true |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Grandparenthood** | Her Property chain rule (a parent of a parent is a grandparent), as rows: every ordered pair of parenthoods is a candidate, and it holds when both parenthoods hold and the first one's child is the second one's parent. A formula cannot add a row, so the candidates are rows; which of them hold is computed. Two paths between the same two people are one conclusion. | — |
| Name | Determinado por prioridad: el grandparent label, seguido de « is grandparent of », seguido de el grandchild label si el indicador «links» está activado; en todos los demás casos, «(», seguido de el upper link, seguido de « does not lead to », seguido de el lower link, seguido de «)». | _The grandparenthood in words, or why this pair is none._ |
| Reasoning | Un atributo definido. | _The world this row belongs to._ |
| Upper Link | Un atributo definido. | _The parenthood nearer the grandparent._ |
| Lower Link | Un atributo definido. | _The parenthood nearer the grandchild._ |
| Path Number | Un atributo definido. | _A number of its own for each candidate, to tell two paths between the same two people apart._ |
| Grandparent | Tomado del upper link vinculado. | _The upper parenthood's parent._ |
| Upper Child | Tomado del upper link vinculado. | _The upper parenthood's child._ |
| Lower Parent | Tomado del lower link vinculado. | _The lower parenthood's parent._ |
| Grandchild | Tomado del lower link vinculado. | _The lower parenthood's child._ |
| Grandparent Label | Tomado del upper link vinculado. | _The grandparent's name._ |
| Grandchild Label | Tomado del lower link vinculado. | _The grandchild's name._ |
| Upper Holds | Verdadero cuando el upper link vinculado es parent of holds. | _The upper isParentOf fact holds._ |
| Lower Holds | Verdadero cuando el lower link vinculado es parent of holds. | _The lower isParentOf fact holds._ |
| Links | Verdadero cuando se cumple todo lo siguiente: el upper child es el lower parent y el grandparent no es el grandchild. | _The two parenthoods meet in one person, and lead from one person to another._ |
| Chain is on | Verdadero cuando el reasoning vinculado es on. | _The Property chain rule's switch._ |
| Grandparent is Defined | Verdadero cuando el reasoning vinculado es defined. | _Whether isGrandparentOf is in the town's ontology._ |
| Holds | Verdadero cuando se cumple todo lo siguiente: el indicador «links» está activado; el indicador «chain is on» está activado; el indicador «grandparent is defined» está activado; el indicador «upper holds» está activado; y el indicador «lower holds» está activado. | _This path makes a grandparent: the rule is on, grandparent is in the ontology, both parenthoods hold and they meet._ |
| Holds Unit | Determinado por prioridad: 1 si el indicador «holds» está activado; en todos los demás casos, 0. | _1 when the path holds._ |
| Pair Key | Determinado por prioridad: el grandparent, seguido de «|isGrandparentOf|», seguido de el grandchild si el indicador «links» está activado; en todos los demás casos, una cadena vacía. | _Her isGrandparentOf fact this path would conclude._ |
| First Holding Path | El menor valor de path number entre los grandparenthoods del grandparenthood que cumplen: unit. | _The lowest-numbered path that holds between the same two people._ |
| Is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «holds» está activado y el path number es el first holding path. | _The grandparenthood as one conclusion: this path holds and is the first that does._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Path Number | Grandparent ƒ | Upper Child ƒ | Lower Parent ƒ | Grandchild ƒ | Grandparent Label ƒ | Grandchild Label ƒ | Upper Holds ƒ | Lower Holds ƒ | Links ƒ | Chain is on ƒ | Grandparent is Defined ƒ | Holds ƒ | Holds Unit ƒ | Pair Key ƒ | First Holding Path ƒ | Is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| (Randy\|isParentOf\|Stan does not lead to Randy\|isParentOf\|Shelly) | 2 | Randy | Stan | Randy | Shelly | Randy | Shelly | true | true | false | false | false | — | 0 | — | 0 | — |
| (Randy\|isParentOf\|Shelly does not lead to Randy\|isParentOf\|Stan) | 3 | Randy | Shelly | Randy | Stan | Randy | Stan | true | true | false | false | false | — | 0 | — | 0 | — |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Ancestry** | Her fact isAncestorOf, which this rebuild added: one candidate row for every ordered pair of individuals (a formula cannot add a row). The pair holds when somebody stated it (IsStated), when the Subproperty rule is on and the first is known to be the second's parent, or when the Transitive rule joins two ancestries that meet (AncestryPaths). The Transitive rule is applied in three rounds, each doubling the reach, and Reasoning.IsComplete says whether a fourth would add anything. A closure field would say the same in one line, but its edges would have to be the parenthoods that hold, which is computed, and a workbook cannot close over a computed column. | — |
| Name | Calculado como el ancestor label, seguido de « is ancestor of », seguido de el descendant label. | _The ancestry in words._ |
| Reasoning | Un atributo definido. | _The world this row belongs to._ |
| Ancestor | Un atributo definido. | _The one who would be the ancestor._ |
| Descendant | Un atributo definido. | _The one who would be the descendant._ |
| Pair Number | Un atributo definido. | _A number of its own for each candidate._ |
| Is Stated | Verdadero cuando una cadena vacía. | _Her fact isAncestorOf, stated outright. Nobody has to state one: the Subproperty and Transitive rules conclude them._ |
| Ancestor Label | Tomado del ancestor vinculado. | _The ancestor's name._ |
| Descendant Label | Tomado del descendant vinculado. | _The descendant's name._ |
| Subproperty is on | Verdadero cuando el reasoning vinculado es on. | _The Subproperty rule's switch._ |
| Ancestor is Defined | Verdadero cuando el reasoning vinculado es defined. | _Whether isAncestorOf is in the town's ontology._ |
| Pair Key | Calculado como el ancestor, seguido de «|», seguido de el descendant. | _The pair as a parenthood names it: ancestor\|descendant._ |
| Holding Parenthood Count | El número de parenthoods del ancestry que son parent of holds. | _Parenthoods between the two that hold as parent-of: stated from the parent's end, or from the child's with the Inverse rule on._ |
| Follows From Parenthood | Verdadero cuando se cumple todo lo siguiente: el indicador «subproperty is on» está activado; el indicador «ancestor is defined» está activado; y el holding parenthood count es mayor que 0. | _The Subproperty rule: a parent is also an ancestor. True when the rule is on, ancestor is in the ontology and the first is known to be the second's parent._ |
| Holds Directly | Verdadero cuando se cumple al menos una de las siguientes: el indicador «stated» está activado o el indicador «follows from parenthood» está activado. | _TRUE when the ancestry is stated or follows from a parenthood: what the Transitive rule starts from. TRUE or not known, never FALSE._ |
| Count of Paths in Round1 | El total de fires in round1 unit entre los ancestry paths relacionados con el ancestry. | _Paths that conclude this ancestry in the first round._ |
| Holds After Round1 | Verdadero cuando se cumple al menos una de las siguientes: el indicador «holds directly» está activado o el count of paths in round1 es mayor que 0. | _TRUE when the ancestry holds by the end of the first round: every line of up to 2 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round2 | El total de fires in round2 unit entre los ancestry paths relacionados con el ancestry. | _Paths that conclude this ancestry in the second round._ |
| Holds After Round2 | Verdadero cuando se cumple al menos una de las siguientes: el indicador «holds after round1» está activado o el count of paths in round2 es mayor que 0. | _TRUE when the ancestry holds by the end of the second round: every line of up to 4 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round3 | El total de fires in round3 unit entre los ancestry paths relacionados con el ancestry. | _Paths that conclude this ancestry in the third round._ |
| Holds After Round3 | Verdadero cuando se cumple al menos una de las siguientes: el indicador «holds after round2» está activado o el count of paths in round3 es mayor que 0. | _TRUE when the ancestry holds by the end of the third round: every line of up to 8 links. TRUE or not known, never FALSE._ |
| Holds | Verdadero cuando el indicador «holds after round3» está activado. | _Her fact isAncestorOf: TRUE when stated, or concluded by the Subproperty or the Transitive rule. TRUE or not known, never FALSE._ |
| Is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «holds» está activado y el indicador «stated» no está activado. | _TRUE when the ancestry holds and nobody stated it._ |
| Is Concluded From Parenthood | Verdadero cuando se cumple todo lo siguiente: el indicador «concluded» está activado y el indicador «follows from parenthood» está activado. | _A conclusion of the Subproperty rule: the ancestor is the descendant's parent._ |
| Is Concluded Through Others | Verdadero cuando se cumple todo lo siguiente: el indicador «concluded» está activado y el indicador «follows from parenthood» no está activado. | _A conclusion of the Transitive rule: an ancestor of an ancestor._ |
| Count of Pending Paths | El total de pending unit entre los ancestry paths relacionados con el ancestry. | _Paths whose two halves hold while this ancestry does not: what a further round would conclude._ |
| Is Pending | Verdadero cuando el count of pending paths es mayor que 0. | _True when the Transitive rule concludes this ancestry and three rounds did not reach it._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Pair Number | Is Stated | Ancestor Label ƒ | Descendant Label ƒ | Subproperty is on ƒ | Ancestor is Defined ƒ | Pair Key ƒ | Holding Parenthood Count ƒ | Follows From Parenthood ƒ | Holds Directly ƒ | Count of Paths in Round1 ƒ | Holds After Round1 ƒ | Count of Paths in Round2 ƒ | Holds After Round2 ƒ | Count of Paths in Round3 ƒ | Holds After Round3 ƒ | Holds ƒ | Is Concluded ƒ | Is Concluded From Parenthood ƒ | Is Concluded Through Others ƒ | Count of Pending Paths ƒ | Is Pending ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Stan | 2 | false | Randy | Stan | false | false | Randy\|Stan | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Sharon | 3 | false | Randy | Sharon | false | false | Randy\|Sharon | 0 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Shelly | 4 | false | Randy | Shelly | false | false | Randy\|Shelly | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Ancestry Path** | Her Transitive rule (an ancestor of an ancestor is an ancestor), as rows: two ancestries that meet in the middle are a candidate for the ancestry they make up. Each round reads what held after the round before, so the reach doubles: two links after the first, four after the second, up to 8 after the third. A path whose halves hold while its whole does not is pending, and Reasoning counts those. | — |
| Name | Calculado como el ancestor label, seguido de « is ancestor of », seguido de el descendant label, seguido de « through », seguido de el middle label. | _The path in words._ |
| Reasoning | Un atributo definido. | _The world this row belongs to._ |
| Upper | Un atributo definido. | _The ancestry nearer the ancestor: from the ancestor to the one in the middle._ |
| Lower | Un atributo definido. | _The ancestry nearer the descendant: from the one in the middle to the descendant._ |
| Whole | Un atributo definido. | _The ancestry the two make up: from the upper one's ancestor to the lower one's descendant._ |
| Path Number | Un atributo definido. | _A number of its own for each candidate._ |
| Ancestor Label | Tomado del upper vinculado. | _The ancestor's name._ |
| Middle Label | El descendant label del upper vinculado del ancestry path. | _The name of the one in the middle._ |
| Descendant Label | Tomado del lower vinculado. | _The descendant's name._ |
| Transitive is on | Verdadero cuando el reasoning vinculado es on. | _The Transitive rule's switch._ |
| Upper Holds Directly | Verdadero cuando el upper vinculado es holds directly. | _Whether the upper ancestry holds before the first round._ |
| Lower Holds Directly | Verdadero cuando el lower vinculado es holds directly. | _Whether the lower ancestry holds before the first round._ |
| Upper Holds After Round1 | Verdadero cuando el upper vinculado es holds after round1. | _Whether the upper ancestry holds after the first round._ |
| Lower Holds After Round1 | Verdadero cuando el lower vinculado es holds after round1. | _Whether the lower ancestry holds after the first round._ |
| Upper Holds After Round2 | Verdadero cuando el upper vinculado es holds after round2. | _Whether the upper ancestry holds after the second round._ |
| Lower Holds After Round2 | Verdadero cuando el lower vinculado es holds after round2. | _Whether the lower ancestry holds after the second round._ |
| Upper Holds | Verdadero cuando el upper vinculado es holds. | _Whether the upper ancestry holds._ |
| Lower Holds | Verdadero cuando el lower vinculado es holds. | _Whether the lower ancestry holds._ |
| Whole Holds | Verdadero cuando el whole vinculado es holds. | _Whether the ancestry the two make up holds._ |
| Fires in Round1 Unit | Determinado por prioridad: 1 si se cumple todo lo siguiente: el indicador «transitive is on» está activado; el indicador «upper holds directly» está activado; y el indicador «lower holds directly» está activado; en todos los demás casos, 0. | _1 when the Transitive rule is on and both halves hold going into the first round._ |
| Fires in Round2 Unit | Determinado por prioridad: 1 si se cumple todo lo siguiente: el indicador «transitive is on» está activado; el indicador «upper holds after round1» está activado; y el indicador «lower holds after round1» está activado; en todos los demás casos, 0. | _1 when the Transitive rule is on and both halves hold going into the second round._ |
| Fires in Round3 Unit | Determinado por prioridad: 1 si se cumple todo lo siguiente: el indicador «transitive is on» está activado; el indicador «upper holds after round2» está activado; y el indicador «lower holds after round2» está activado; en todos los demás casos, 0. | _1 when the Transitive rule is on and both halves hold going into the third round._ |
| Pending Unit | Determinado por prioridad: 1 si se cumple todo lo siguiente: el indicador «transitive is on» está activado; el indicador «upper holds» está activado; el indicador «lower holds» está activado; y el indicador «whole holds» no está activado; en todos los demás casos, 0. | _1 when the Transitive rule is on and both halves hold, and the whole does not: three rounds were not enough to reach it._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Path Number | Ancestor Label ƒ | Middle Label ƒ | Descendant Label ƒ | Transitive is on ƒ | Upper Holds Directly ƒ | Lower Holds Directly ƒ | Upper Holds After Round1 ƒ | Lower Holds After Round1 ƒ | Upper Holds After Round2 ƒ | Lower Holds After Round2 ƒ | Upper Holds ƒ | Lower Holds ƒ | Whole Holds ƒ | Fires in Round1 Unit ƒ | Fires in Round2 Unit ƒ | Fires in Round3 Unit ƒ | Pending Unit ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Sharon through Stan | 7 | Randy | Stan | Sharon | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Shelly through Stan | 8 | Randy | Stan | Shelly | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Kyle through Stan | 9 | Randy | Stan | Kyle | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Grade Level Record** | Every grade level stated for an individual, kept when a later one replaces it: her page keeps one current grade. Which one is in effect is time (which was stated last); a record can also be switched off. | — |
| Name | Calculado como el individual label, seguido de « has grade level », seguido de el grade level. | _The stated fact in words._ |
| Reasoning | Un atributo definido. | _The world this row belongs to._ |
| Individual | Un atributo definido. | _Whose record this is._ |
| Individual Label | Tomado del individual vinculado. | _The individual's name._ |
| Grade Level | Un atributo definido. | _The value stated._ |
| Stated Seq | Un atributo definido. | _When it was stated: a later statement has a higher number._ |
| Is on | Verdadero cuando una cadena vacía. | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | El latest grade level seq del individual vinculado del grade level record. | _When the individual's latest record of this kind was stated._ |
| Is Current | Verdadero cuando se cumple todo lo siguiente: el indicador «on» está activado y el stated seq es el individual latest seq. | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Individual Label ƒ | Grade Level | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has grade level 4 | Stan | 4 | 8 | true | 8 | true |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Role Record** | Every role stated for an individual; the latest one stated is in effect, like a grade level. | — |
| Name | Calculado como el individual label, seguido de « has role », seguido de el role. | _The stated fact in words._ |
| Reasoning | Un atributo definido. | _The world this row belongs to._ |
| Individual | Un atributo definido. | _Whose record this is._ |
| Individual Label | Tomado del individual vinculado. | _The individual's name._ |
| Role | Un atributo definido. | _The value stated._ |
| Stated Seq | Un atributo definido. | _When it was stated: a later statement has a higher number._ |
| Is on | Verdadero cuando una cadena vacía. | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | El latest role seq del individual vinculado del role record. | _When the individual's latest record of this kind was stated._ |
| Is Current | Verdadero cuando se cumple todo lo siguiente: el indicador «on» está activado y el stated seq es el individual latest seq. | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Individual Label ƒ | Role | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has role Student | Stan | Student | 9 | true | 9 | true |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Other Fact** | Stated facts of her ontology that this model has no table or column for: a property nobody has modelled yet, a second age, a fact about a class. They are carried word for word, counted as stated, and go back to her ontology unchanged; no rule here reads them. Give a property a column or a table (and a FactPatterns row) and its facts move there. | — |
| Name | Calculado como el subject, seguido de un espacio, seguido de el property, seguido de un espacio, seguido de el object text. | _The stated fact, in her ontology's own terms._ |
| Reasoning | Un atributo definido. | _The world this row belongs to._ |
| Subject | Un atributo definido. | _The subject's key in her ontology._ |
| Property | Un atributo definido. | _The property's key in her ontology._ |
| Object Text | Un atributo definido. | _The object's key, or the value._ |
| Stated Seq | Un atributo definido. | _When it was stated._ |
| Symmetric is on | Verdadero cuando el reasoning vinculado es on. | _The Symmetric rule's switch._ |
| Property is Symmetric | Verdadero cuando el property vinculado es symmetric. | _Whether the fact's property is symmetric._ |
| Property is Individual | Verdadero cuando el property vinculado es un individual. | _Whether the fact's property takes individuals as its values (a link) and not a text or a number._ |
| Pair Key | Calculado como el property, seguido de «|», seguido de el subject, seguido de «|», seguido de el object text. | _The fact as one text: its property, its subject and its object._ |
| Reverse Key | Calculado como el property, seguido de «|», seguido de el object text, seguido de «|», seguido de el subject. | _The same fact read from the other end._ |
| Reverse Stated Count | El número de other facts relacionados con el other fact. | _Facts stating the same link from the other end._ |
| Reverse is Stated | Verdadero cuando el reverse stated count es mayor que 0. | _The other end states it too._ |
| Mirror is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «symmetric is on» está activado; el indicador «property is symmetric» está activado; el indicador «property is individual» está activado; y el indicador «reverse is stated» no está activado. | _The mirrored fact is a conclusion: the property is a symmetric link, the Symmetric rule is on and the other end did not state it._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Subject | Property | Object Text | Stated Seq | Symmetric is on ƒ | Property is Symmetric ƒ | Property is Individual ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Shelly isJuggler true | Shelly | isJuggler | true | 13 | true | false | — | isJuggler\|Shelly\|true | isJuggler\|true\|Shelly | 0 | false | — |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Other Property** | Her properties that no FactPatterns row gives a table or a column: a property added in her ontology or its concept form (favoriteColor, say). Each is a row here, as her Properties table has it, so this model can say whatever her ontology can; the values stated with it are OtherFacts. The rows follow her ontology (it is where a property is added, renamed or removed). Give a property a column or a table and a FactPatterns row, and it leaves this table. | — |
| Name | Igual a label. | _The property, as the page words it._ |
| Reasoning | Un atributo definido. | _The world this row belongs to._ |
| Label | Un atributo definido. | _How the page words the property._ |
| Property Kind | Un atributo definido. | _datatype (its value is a value, such as a colour) or object (its value is another individual)._ |
| Datatype | Un atributo definido. | _The kind of value a datatype property takes, as her ontology says it (xsd:string)._ |
| Domain Class | Un atributo definido. | _The class of what the property is about, if her ontology says one._ |
| Range Class | Un atributo definido. | _The class of the individual an object property points at, if her ontology says one._ |
| Has One Current Value | Verdadero cuando una cadena vacía. | _Her ontology keeps one current value of the property per individual._ |
| Is Symmetric | Verdadero cuando una cadena vacía. | _Whether the property is symmetric in her ontology: with the Symmetric rule on, a fact stated one way is concluded the other (OtherFacts MirrorIsConcluded)._ |
| Sort Order | Un atributo definido. | _Position among her properties._ |
| Value is Individual | Verdadero cuando el property kind es «object». | _Its values are individuals of the town (an object property), not values such as a colour._ |
| Count of Stated Facts | El número de other facts relacionados con el other property. | _Stated facts that use the property._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Label | Property Kind | Datatype | Domain Class | Range Class | Has One Current Value | Is Symmetric | Sort Order | Value is Individual ƒ | Count of Stated Facts ƒ |
|---|---|---|---|---|---|---|---|---|---|---|
| has favorite color | has favorite color | datatype | xsd:string | Person | — | true | false | 12 | — | 0 |
| has address | has address | datatype | xsd:string | Person | — | true | false | 13 | — | 0 |
| is juggler | is juggler | datatype | xsd:boolean | Person | — | true | false | 14 | — | 1 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Property Definition** | Each property a fact can be stated with, and whether it is part of the town's ontology now. | — |
| Name | Igual a label. | _The property, as the page words it._ |
| Reasoning | Un atributo definido. | _The world this row belongs to._ |
| Label | Un atributo definido. | _How the page words the property._ |
| Is Defined | Verdadero cuando una cadena vacía. | _The property is part of the town's ontology. Switched off, its facts are kept in her ontology but none is in effect, so the town holds none of them and the pages do not offer it._ |
| Grandparent Defined Unit | Determinado por prioridad: 1 si se cumple todo lo siguiente: el indicador «defined» está activado y el property definition ID es «isGrandparentOf»; en todos los demás casos, 0. | _1 when this row is isGrandparentOf and it is in the town's ontology._ |
| Ancestor Defined Unit | Determinado por prioridad: 1 si se cumple todo lo siguiente: el indicador «defined» está activado y el property definition ID es «isAncestorOf»; en todos los demás casos, 0. | _1 when this row is isAncestorOf and it is in the town's ontology._ |
| Pick Group | Un atributo definido. | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Sort Order | Un atributo definido. | _Position among her properties._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Label | Is Defined | Grandparent Defined Unit ƒ | Ancestor Defined Unit ƒ | Pick Group | Sort Order |
|---|---|---|---|---|---|---|
| is parent of | is parent of | true | 0 | 0 | family | 1 |
| is child of | is child of | true | 0 | 0 | family | 2 |
| is spouse of | is spouse of | true | 0 | 0 | family | 3 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Pick Group** | The groups the town's pop-up sorts its picks into (a relationship, a rule and a defined class each belong to one, by their PickGroup): a new group is a row. A pick with no group (a property an AI just added) lands in Other. | — |
| Name | Igual a label. | _The group, as the page words it._ |
| Label | Un atributo definido. | _How the pop-up words the group._ |
| Description | Un atributo definido. | _What the group is about, in plain words: the hover over its heading._ |
| Sort Order | Un atributo definido. | _Position of the group in the pop-up._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Family | Family | Who is whose: parents, children, spouses, and what follows down the generations. | 1 |
| Friends and siblings | Friends and siblings | Links that hold both ways: who plays with whom, who fights whom. | 2 |
| School | School | Who attends where, what that makes somebody (a Student) and somewhere (a School), and what a school is that the town works out. | 3 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Pick Link** | Connections between picks that no axiom column states (a class the closed world defines, the classes a rule produces); the others are read from ERBTables axioms and ERBFields OWL definitions, never stored here. | — |
| Name | Igual a pick link ID. | _The connection's key._ |
| From Pick | Un atributo definido. | _A FactPatterns id (rule:domain, defined:isA:BigSchool), a PropertyDefinitions id (attends) or a class name (Student, School)._ |
| Relation | Un atributo definido. | _produces (a rule makes a class), reads (a class reads another class), counts (a class counts the rows of a relationship), needs (it cannot work without the other: ticking it switches the other on)._ |
| To Pick | Un atributo definido. | _The other end of the connection._ |
| Is Required | Verdadero cuando una cadena vacía. | _True when FromPick cannot work without ToPick: ticking FromPick switches ToPick on, and ToPick cannot be switched off while FromPick is on._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | From Pick | Relation | To Pick | Is Required |
|---|---|---|---|---|
| rule:domain\|produces\|Student | rule:domain | produces | Student | false |
| rule:domain\|produces\|School | rule:domain | produces | School | false |
| defined:isA:EmptyBuilding\|counts\|attends | defined:isA:EmptyBuilding | counts | attends | true |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Street Feature** | Everything the street can draw, one row each; whether it does now is the field of the one world row the row's SwitchField names. The street shows what it is given: it knows how to draw friends playing, a juggler, siblings fighting, a favorite color, an address, a student's cap, a big school with its bus, an empty school, and nothing of what gives somebody a sibling or makes them a juggler. A row switched off makes the street skip that drawing (the town still holds the fact), so the street can be shown with few of its features or all. The switches are the town's: an unsaved change, part of every version, and a template or a reset brings version 1's. | — |
| Name | Igual a label. | _The drawing, as the page words it._ |
| Reasoning | Un atributo definido. | _The world this row belongs to._ |
| Label | Un atributo definido. | _How the page words the drawing._ |
| Description | Un atributo definido. | _What the street draws, in plain words, and which fact of the town it reads: the hover over the drawing's switch._ |
| Street Feature Group | Un atributo definido. | _The heading this feature is listed under in the street's settings (a StreetFeatureGroups row). Blank: listed under Other._ |
| Switch Field | Un atributo definido. | _The field of the one world row (Reasoning, and the ontology's Graphs row field of the same name) that says whether the street draws this feature. A feature is off only when that field is false._ |
| Sort Order | Un atributo definido. | _Position in the list._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Label | Description | Switch Field | Sort Order |
|---|---|---|---|---|
| Friends play at the park | Friends play at the park | Friends (is friend of, both ways) go to the park every afternoon, school or not, and play there together until it is time to go home. Reads the Friendships. | StreetFriendsPlayIsOn | 1 |
| A juggler juggles | A juggler juggles | Whoever is a juggler (is juggler: true) goes to the spot beside the park in a clown hat and juggles three balls, and ignores their friends. Off, they are a person like any other and play with their friends. | StreetJugglerIsOn | 2 |
| Siblings fight at night | Siblings fight at night | Two people of whom is sibling of is said (from either end) who live in one house fight each night: they shake in a cloud of dust and stars. Reads is sibling of. | StreetSiblingFightsIsOn | 3 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Street Feature Group** | The headings the street's settings group its features under. A catalog: which features are on is said by the world row (each feature's SwitchField). | — |
| Name | Igual a label. | _The group's name._ |
| Label | Un atributo definido. | _The group's heading in the street's settings._ |
| Description | Un atributo definido. | _What the group's features have in common: the hover of its heading._ |
| Sort Order | Un atributo definido. | _Order of the groups in the street's settings._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Out and about | Out and about | What people do on the street: play, juggle, fight. | 1 |
| Who they are | Who they are | What a person's picture and house say about them: a color, an address, a cap. | 2 |
| Schools | Schools | Whether children go to school, and how schools are drawn: big, with a bus, or empty. | 3 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Fact Pattern** | Where each kind of fact of her ontology lives in this model, and where each of her conclusions shows. This is the contract the two rulebooks are kept level by: tools/ontology-to-sdlaf.mjs fills this model's rows from her stated facts, tools/sdlaf-to-ontology.mjs states this model's rows as her facts, and a test holds the two to the same conclusions. Kinds: things (the table of individuals: its Label, SortOrder and Portrait are the thing's), portraits (the pictures, the same rows in both), class (an asserted class is a yes/no column), attribute (a value is a column), record (each statement is a row, the latest in effect), link (a row between two individuals; a flag when one table holds two properties, and when the table's rows are candidates: the flag then says which candidate is stated), other (carried word for word), properties (her properties no pattern names, as rows, so the model can say whatever her ontology can: its ObjectField words the property, its FlagField says its values are individuals), pairs (candidate rows: every ordered pair of another table's rows; with StartField and EndField, only two rows that meet, the first one's end being the second one's start; with WholeField, only where the source table has the row running from the first one's start to the second one's end, which the candidate then links to), lineage (the link the family tree is drawn by: its subject stands a generation above its object), conclusion and contradiction (the computed flag that says so), pending (a count of conclusions the rounds did not reach), switch (a rule's switch), total (a count of the whole town), setting (a value of the world row the rules read; ObjectField names the field, which the ontology's world row has under the same name), street (a setting of the street's picture, held the same way), features (the catalog of what the street can draw: its FlagField names the column that holds each row's switch, a field of the world row), featureGroups, groups and pickLinks (the catalogs the pages group and relate the picks by), defined (a class the model works out; SwitchField is its switch on the world row), definitions (her properties as rows). A conclusion or a contradiction also names the rule that answers for it and the count that rolls it up. | — |
| Name | Igual a fact pattern ID. | _The pattern's key._ |
| Kind | Un atributo definido. | _things, portraits, class, attribute, record, link, other, properties, definitions, pairs, lineage, conclusion, contradiction, defined, pending, switch, total, setting, street, features, featureGroups, groups or pickLinks._ |
| Property | Un atributo definido. | _Her property (or, for a switch, her rule; for a contradiction, the two properties that exclude each other)._ |
| Object Class | Un atributo definido. | _For isA: the class._ |
| Wording | Un atributo definido. | _The fact in words, between subject and object._ |
| Inverse Wording | Un atributo definido. | _How the fact reads from its object's side, for a card that lists it there (South Park Elementary: is attended by Stan). Blank: the object's card does not list it._ |
| Table Name | Un atributo definido. | _The table of this model that holds it._ |
| Subject Field | Un atributo definido. | _The field holding the fact's subject. Blank: the row itself is the subject._ |
| Object Field | Un atributo definido. | _The field holding the fact's object or value._ |
| Flag Field | Un atributo definido. | _The yes/no field that says the fact is stated (class, link), switched on (record), concluded (conclusion) or contradicted (contradiction). Blank on a link: a row is a stated fact. On the features row: the column of the catalog that names each feature's switch, a field of the world row._ |
| In Effect Field | Un atributo definido. | _For a record: the yes/no field that says this is the one in effect._ |
| Seq Field | Un atributo definido. | _The field holding when it was stated (record, other), or the candidate's number (pairs)._ |
| Property Field | Un atributo definido. | _For other facts: the field holding her property._ |
| Source Table | Un atributo definido. | _For pairs: the table whose rows are paired._ |
| Start Field | Un atributo definido. | _For pairs of rows that meet: the source table's field where a row starts._ |
| End Field | Un atributo definido. | _For pairs of rows that meet: the source table's field where a row ends. Two rows are paired when the first one's end is the second one's start._ |
| Whole Field | Un atributo definido. | _For pairs of rows that meet: the field of this table that links to the source row running from the first one's start to the second one's end. Where the source table has no such row there is no candidate._ |
| Rule | Un atributo definido. | _For a conclusion or a contradiction: her rule that answers for it (the Property of that rule's switch)._ |
| Count Field | Un atributo definido. | _For a conclusion or a contradiction: the field of Reasoning that counts it._ |
| Badge | Un atributo definido. | _For a class (kind class or defined): the badge an individual wears on the town's graph beside a stop while the class holds of them, as the street draws it: student (a graduation cap), bus (goes to a big school: the bus takes them), big (a big school's BIG sign), empty (an empty building's EMPTY sign). Blank: no badge._ |
| Switch Field | Un atributo definido. | _For a defined class: the field of the one world row (the switch rows' TableName) that switches the class on and off; the town's pop-up draws it as the class's checkbox, like a rule's._ |
| Axiom Column | Un atributo definido. | _For a switch (a rule): the column of ERBTables or ERBFields the rule reads (InverseLabel, IsSymmetric, ChainOf, DomainClass, RangeClass, DisjointWith, SubPropertyOf, IsTransitive, SubClassOf), so a page can say which relationships a rule touches and which rules touch a relationship, from rows._ |
| Is Required | Verdadero cuando una cadena vacía. | _For a switch (a rule): a relationship whose axiom this rule's AxiomColumn reads is incomplete without the rule (Inverse: a child link without its parent link; Symmetric: a friend link only one way). Ticking such a relationship switches the rule on with it; a rule that only enriches (Subproperty, Transitive...) is not required._ |
| Rule Glyph | Un atributo definido. | _For a switch (a rule): the one character drawn in front of the rule's line in the town's panel (⇄ inverse, ↔ symmetric, ⊂ subproperty, ∘ chain, ⊥ disjoint, ⁺ transitive, ⊑ subclass, ⇥ domain and range). A rule an AI adds names its own._ |
| Pick Group | Un atributo definido. | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Is Addition | Verdadero cuando una cadena vacía. | _For a switch: TRUE for a rule this rebuild added. Her page has the five where it is FALSE._ |
| Sort Order | Un atributo definido. | _Order of the patterns._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Kind | Property | Object Class | Wording | Inverse Wording | Table Name | Subject Field | Object Field | Flag Field | In Effect Field | Seq Field | Property Field | Source Table | Start Field | End Field | Whole Field | Rule | Count Field | Badge | Switch Field | Axiom Column | Is Required | Rule Glyph | Pick Group | Is Addition | Sort Order |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| individuals | things | — | — | — | — | Individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 1 |
| portraits | portraits | — | — | — | — | Portraits | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 2 |
| isA:Person | class | isA | Person | is a | — | Individuals | — | — | IsAssertedPerson | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 3 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Page Text** | The wording of this model's own pages in the South Park app (headings, button labels, hints). A page shows no word that is not a row here or a name in this rulebook. | — |
| Name | Igual a page text ID. | _The text's key._ |
| Text | Un atributo definido. | _The words._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Text |
|---|---|
| title | South Park, from the other side of the coin |
| lede | The same town as Talisman's explainer, said only as what it is: people, parenthoods, marriages, friendships and enrollments, as a rulebook. Each of her rules is a field, and everything that follows about each person is computed. Change anything here and her explainer, on the other side of the coin, changes with it. |
| engine-label | Computed by |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Table** | The Schema module's row per table, with what each table is in the ontology: the town model says here how rulebook-to-ontology reads it (as her ontology's classes, properties and facts). | — |
| Table Name | Un atributo definido. | _The table this row is about._ |
| Ontology Role | Un atributo definido. | _What the table is in the ontology: class, individuals, relationship, records, property or none (rulebook-to-ontology)._ |
| Pick Kind | Un atributo definido. | _What this table is in the town's pop-up: relationship (a link between two individuals) or values (a property with a value, the one stated last current). Blank: not a pick._ |
| Ontology Label | Un atributo definido. | _The class or property the table is in the ontology, and so its IRI._ |
| Subject Field | Un atributo definido. | _For a relationship or records table: the field naming who the fact is about._ |
| Object Field | Un atributo definido. | _For a relationship table: the field naming the other individual._ |
| Value Field | Un atributo definido. | _For a records table: the field holding the value._ |
| Stated Field | Un atributo definido. | _A yes/no field: a row is a stated fact only when it is TRUE._ |
| Current by | Un atributo definido. | _A records table's stored field that orders a subject's records: of the rows switched on, only each subject's greatest is in effect, so a value that was replaced is not stated in the ontology._ |
| Inverse Label | Un atributo definido. | _The property read from the other end (owl:inverseOf)._ |
| Inverse Stated Field | Un atributo definido. | _A yes/no field: the row is stated as the inverse property when it is TRUE._ |
| Is Symmetric | Verdadero cuando una cadena vacía. | _The relationship holds both ways (owl:SymmetricProperty)._ |
| Is Transitive | Verdadero cuando una cadena vacía. | _The relationship carries through (owl:TransitiveProperty)._ |
| Sub Property of | Un atributo definido. | _The broader property (rdfs:subPropertyOf)._ |
| Disjoint With | Un atributo definido. | _A property that never links the same pair (owl:propertyDisjointWith)._ |
| Chain of | Un atributo definido. | _The two properties whose chain gives this one (owl:propertyChainAxiom), comma-separated._ |
| Domain Class | Un atributo definido. | _The class of what the property is said of (rdfs:domain)._ |
| Range Class | Un atributo definido. | _The class of what the property links to (rdfs:range)._ |
| Is Irreflexive | Verdadero cuando una cadena vacía. | _rulebook-to-ontology column IsIrreflexive._ |
| Is Asymmetric | Verdadero cuando una cadena vacía. | _rulebook-to-ontology column IsAsymmetric._ |
| Rows are Distinct | Verdadero cuando una cadena vacía. | _rulebook-to-ontology column RowsAreDistinct._ |

<details open>
<summary>Datos de ejemplo</summary>

| Table Name | Ontology Role | Pick Kind | Ontology Label | Subject Field | Object Field | Value Field | Stated Field | Current by | Inverse Label | Inverse Stated Field | Is Symmetric | Is Transitive | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class | Is Irreflexive | Is Asymmetric | Rows are Distinct |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Parenthoods | relationship | relationship | isParentOf | Parent | Child | — | IsStatedAsParentOf | — | isChildOf | IsStatedAsChildOf | — | — | isAncestorOf | isSpouseOf | — | — | — | true | true | — |
| Marriages | relationship | relationship | isSpouseOf | PartnerA | PartnerB | — | — | — | — | — | true | — | — | — | — | — | — | true | — | — |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Field** | The Schema module's row per field, with what each field is in the ontology, where the structure does not say it. | — |
| ERB Table | Un atributo definido. | _The table of the field._ |
| Field Name | Un atributo definido. | _The field this row is about._ |
| Ontology Role | Un atributo definido. | _What the field is in the ontology: property, type, label, seeAlso or none (rulebook-to-ontology)._ |
| Pick Kind | Un atributo definido. | _What this field is in the town's pop-up, when it is one of the things a reader can pick: rule (the switch of one of her rules or ours), defined (a class the town works out: a calculated field with its OWL definition on this row), or setting (a value the rules read). Blank: not a pick. The pop-up's picks are these rows and the ERBTables rows with a PickKind, never a list in code._ |
| Ontology Note | Un atributo definido. | _For a defined field the OWL does not carry: why, in one sentence. Shown in the field's hover._ |
| Ontology Label | Un atributo definido. | _The property the field is in the ontology, and so its IRI._ |
| Type of | Un atributo definido. | _For a type field: the class a TRUE value says the individual belongs to._ |
| Value Field | Un atributo definido. | _For a seeAlso link: the field of the linked row holding the page._ |
| Sub Class of | Un atributo definido. | _For a type field: the class its class is a kind of (rdfs:subClassOf)._ |
| Intersection of | Un atributo definido. | _rulebook-to-ontology column IntersectionOf._ |
| On Property | Un atributo definido. | _rulebook-to-ontology column OnProperty._ |
| On Inverse | Verdadero cuando una cadena vacía. | _rulebook-to-ontology column OnInverse._ |
| Has Value | Un atributo definido. | _rulebook-to-ontology column HasValue._ |
| Some Values From | Un atributo definido. | _rulebook-to-ontology column SomeValuesFrom._ |
| Min Count From | Un atributo definido. | _rulebook-to-ontology column MinCountFrom: at least the number in this stored field of a one-row settings table (written in OWL as at least that number)._ |
| On Class | Un atributo definido. | _rulebook-to-ontology column OnClass._ |
| Disjoint Classes | Un atributo definido. | _rulebook-to-ontology column DisjointClasses: classes this field's class shares no member with._ |
| Include | Verdadero cuando una cadena vacía. | _Whether the field is conceptual: part of the town as an ontology, and so in the OWL and every export. A field with no row here, or whose row does not say TRUE, is administrative (a label for the page, a count for a card, the scaffolding of a rule) and is left out._ |

<details open>
<summary>Datos de ejemplo</summary>

| ERB Table | Field Name | Ontology Role | Pick Kind | Ontology Note | Ontology Label | Type of | Value Field | Sub Class of | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count From | On Class | Disjoint Classes | Include |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Individuals | IsAssertedPerson | type | — | — | — | Person | — | — | — | — | — | — | — | — | — | School | true |
| Individuals | IsAssertedSchool | type | — | — | — | School | — | — | — | — | — | — | — | — | — | — | true |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | Un atributo definido. | _The vocabulary's name._ |
| Namespace | Un atributo definido. | _The IRI every term of the vocabulary starts with._ |
| Homepage | Un atributo definido. | _Where the vocabulary is described._ |
| Sort Order | Un atributo definido. | _Position in the list._ |
| Omits Ontology Header | Verdadero cuando una cadena vacía. | _TRUE when the vocabulary's published model has no owl:Ontology header, so the town's copy of it (rulebook-to-ontology -p profile=exact-source) has none either._ |
| Omits Labels | Verdadero cuando una cadena vacía. | _TRUE when the published model gives its terms no rdfs:label, so the town's copy of it gives none._ |
| Omits Individual Declarations | Verdadero cuando una cadena vacía. | _TRUE when the published model types its individuals by their class without declaring them owl:NamedIndividual, so the town's copy declares none._ |

<details open>
<summary>Datos de ejemplo</summary>

| Label | Namespace | Homepage | Sort Order | Omits Ontology Header | Omits Labels | Omits Individual Declarations |
|---|---|---|---|---|---|---|
| Jessica Talisman's explainer model | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/ | 1 | true | true | true |
| Schema.org | https://schema.org/ | https://schema.org/ | 2 | false | false | false |
| FOAF (Friend of a Friend) | http://xmlns.com/foaf/0.1/ | http://xmlns.com/foaf/spec/ | 3 | false | false | false |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | Un atributo definido. | _The class or individual of the ontology this links, by its name in the ontology (a class is a type field's TypeOf; an individual an Individuals row)._ |
| Property | Un atributo definido. | _The property of the ontology this links, by its name in the ontology (a relationship table's or a field's OntologyLabel)._ |
| Relation | Un atributo definido. | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | Un atributo definido. | _The outside vocabulary._ |
| Local Name | Un atributo definido. | _The outside term's name within its vocabulary._ |
| Sort Order | Un atributo definido. | _Position in the list._ |

<details open>
<summary>Datos de ejemplo</summary>

| Thing | Property | Relation | Local Name | Sort Order |
|---|---|---|---|---|
| Person | — | is | Person | 1 |
| School | — | is | School | 2 |
| Stan | — | is | Stan | 3 |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **World Case** | Cases that show the town read in the open world (OWL 2 RL) and in the closed world (SHACL over the rows in hand), each on a copy of the town with its Edits made. | — |
| Title | Un atributo definido. | _The case in a few words._ |
| Question | Un atributo definido. | _What is asked of the town._ |
| Edits | Un atributo definido. | _The change made to a copy of the town before both readings are taken, as JSON: [{op: insert \| patch \| remove, table, key, values}]. Empty: the town as it is._ |
| Open World Says | Un atributo definido. | _What the open-world reading (OWL 2 RL over the town as an ontology) answers, in plain words._ |
| Closed World Says | Un atributo definido. | _What the closed-world reading (SHACL, or a query over the rows in hand) answers, in plain words._ |
| Lesson | Un atributo definido. | _Why the two differ, or why they agree._ |
| Sort Order | Un atributo definido. | _The order the cases are shown in._ |

<details open>
<summary>Datos de ejemplo</summary>

| Title | Question | Edits | Open World Says | Closed World Says | Lesson | Sort Order |
|---|---|---|---|---|---|---|
| A school nobody said was a school | Say Stan is a Student. Is South Park Elementary, which he attends, a school? | [{"op": "patch", "table": "Individuals", "key": "Stan", "values": {"IsAssertedStudent": true}}] | Yes. attends has the range School, so whatever Stan attends is a school. | Not as stated: the shapes check that what a Student attends is a School, and nothing states it of South Park Elementary. (In the town as it is, nobody is stated to be a Student, so that check has nobody to look at: Student is concluded, from attends.) | The same range is a conclusion in the open world and a check in the closed one. After the conclusion is added, the check passes. | 1 |
| Absence is not a no | Is Kyle an only child? | — | Not known. Nothing states or concludes a sibling of Kyle, and nothing follows from a fact being absent. | Yes, of the rows in hand: Kyle has no parent row, so a count of his siblings is 0. | A count over the rows in hand answers for the data, not for the world. The ontology never turns "not stated" into "false". | 2 |
| A new grade replaces the old one | What if Stan is put in grade 6? | [{"op": "insert", "table": "GradeLevelRecords", "values": {"GradeLevelRecordId": "Stan\|hasGradeLevel\|case-6", "Individual": "Stan", "GradeLevel": 6, "StatedSeq": 999, "IsOn": true, "Reasoning": "south-park"}}] | Stan has grade 6, and his earlier grade is no longer stated: the town writes a person's latest grade only (the model says so). That choice is made when the town is written out; the reasoner itself only adds. | One current grade per person, so the check passes. | Which value is current is a policy of the data you keep, applied before anything is reasoned over. Inside the ontology nothing is ever taken back, and one current value stays a check (sh:maxCount 1), never an OWL axiom. | 3 |

</details>

## 2 Tipos de hechos

- un **individual** puede referenciar un **portrait**
- un **parenthood** referencia exactamente un **individual**
- un **marriage** referencia exactamente un **individual**
- un **friendship** referencia exactamente un **individual**
- un **enrollment** referencia exactamente un **individual**
- un **grandparenthood** referencia exactamente un **parenthood**
- un **ancestry** referencia exactamente un **individual**
- un **ancestry path** referencia exactamente un **ancestry**
- un **grade level record** referencia exactamente un **individual**
- un **role record** referencia exactamente un **individual**
- un **street feature** puede referenciar un **street feature group**
- un **vocabulary link** referencia exactamente un **vocabulary**

## 3 Reglas operativas

_Las reglas operativas enuncian lo que el negocio **obliga**, **prohíbe** o
aconseja (**debería**). Las reglas estructurales provienen de campos obligatorios y claves
foráneas; las semánticas provienen de la tabla Constraints, cada una apoyada en un booleano
que el libro de reglas ya calcula (referenciado como DR-N en las reglas definitorias)._

### Restricciones estructurales (del esquema)

- Un reasoning **debe** tener un label; un big school min size; y un street speed, y registrar si es on; si es on; si es on; si es on; si es on; si es on; si es on; si es on; si es on; si es on; si es on; si es on; si es on; si es closed; si es on; si es on; si es on; si es on; si es on; si es on; si es on; y si es on.
- Un portrait **debe** tener un display name; un page; un image; y un sort order.
- Un individual **debe** referenciar exactamente un reasoning.
- Un individual **debe** tener un label y un sort order, y registrar si es un asserted person; si es un asserted school; y si es un asserted student.
- Un parenthood **debe** referenciar exactamente un reasoning.
- Un parenthood **debe** referenciar exactamente un individual como su parent.
- Un parenthood **debe** referenciar exactamente un individual como su child.
- Un parenthood **debe** registrar si es un stated as parent of y si es un stated as child of.
- Un marriage **debe** referenciar exactamente un reasoning.
- Un marriage **debe** referenciar exactamente un individual como su partner a.
- Un marriage **debe** referenciar exactamente un individual como su partner b.
- Un friendship **debe** referenciar exactamente un reasoning.
- Un friendship **debe** referenciar exactamente un individual como su friend a.
- Un friendship **debe** referenciar exactamente un individual como su friend b.
- Un enrollment **debe** referenciar exactamente un reasoning.
- Un enrollment **debe** referenciar exactamente un individual como su student.
- Un enrollment **debe** referenciar exactamente un individual como su school.
- Un grandparenthood **debe** referenciar exactamente un reasoning.
- Un grandparenthood **debe** referenciar exactamente un parenthood como su upper link.
- Un grandparenthood **debe** referenciar exactamente un parenthood como su lower link.
- Un grandparenthood **debe** tener un path number.
- Un ancestry **debe** referenciar exactamente un reasoning.
- Un ancestry **debe** referenciar exactamente un individual como su ancestor.
- Un ancestry **debe** referenciar exactamente un individual como su descendant.
- Un ancestry **debe** tener un pair number, y registrar si es stated.
- Un ancestry path **debe** referenciar exactamente un reasoning.
- Un ancestry path **debe** referenciar exactamente un ancestry como su upper.
- Un ancestry path **debe** referenciar exactamente un ancestry como su lower.
- Un ancestry path **debe** referenciar exactamente un ancestry como su whole.
- Un ancestry path **debe** tener un path number.
- Un grade level record **debe** referenciar exactamente un reasoning.
- Un grade level record **debe** referenciar exactamente un individual.
- Un grade level record **debe** tener un grade level y un stated seq, y registrar si es on.
- Un role record **debe** referenciar exactamente un reasoning.
- Un role record **debe** referenciar exactamente un individual.
- Un role record **debe** tener un role y un stated seq, y registrar si es on.
- Un other fact **debe** referenciar exactamente un reasoning.
- Un other fact **debe** tener un subject; un property; un object text; y un stated seq.
- Un other property **debe** referenciar exactamente un reasoning.
- Un other property **debe** tener un label; un property kind; y un sort order, y registrar si tiene un one current value.
- Un property definition **debe** referenciar exactamente un reasoning.
- Un property definition **debe** tener un label y un sort order, y registrar si es defined.
- Un pick group **debe** tener un label; un description; y un sort order.
- Un pick link **debe** tener un from pick; un relation; y un to pick, y registrar si es required.
- Un street feature **debe** referenciar exactamente un reasoning.
- Un street feature **debe** tener un label; un description; un switch field; y un sort order.
- Un street feature group **debe** tener un label; un description; y un sort order.
- Un fact pattern **debe** tener un kind; un table name; y un sort order, y registrar si es un addition.
- Un page text **debe** tener un text.
- Un vocabulary **debe** tener un label; un namespace; y un sort order, y registrar si es omits ontology header; si es omits labels; y si es omits individual declarations.
- Un vocabulary link **debe** referenciar exactamente un vocabulary.
- Un vocabulary link **debe** tener un relation; un local name; y un sort order.

## 4 Reglas definitorias

_Todos los enunciados expresan verdades del dominio de negocio; no son procedimientos
ni imperativos. Se evita «si y solo si» en favor de «solo si» para que una necesidad
unidireccional no se confunda con una equivalencia. Una marca
**⚠︎ mecánica** señala una regla cuya redacción determinista es fiel pero
tosca — una señal para una reescritura opcional, no un defecto._

| ID | Regla declarativa |
|----|------------------|
| **DR-1 Name** | Un reasoning: name es igual a label. |
| **DR-2 Count of People** | Un reasoning: count of people es el número de individuals del reasoning que son person. |
| **DR-3 Count of Schools** | Un reasoning: count of schools es el número de individuals del reasoning que son school. |
| **DR-4 Count of Stated Parent of** | Un reasoning: count of stated parent of es el número de parenthoods del reasoning que son stated as parent of. |
| **DR-5 Count of Stated Child of** | Un reasoning: count of stated child of es el número de parenthoods del reasoning que son stated as child of. |
| **DR-6 Count of Stated Marriages** | Un reasoning: count of stated marriages es el número de marriages relacionados con el reasoning. |
| **DR-7 Count of Stated Friendships** | Un reasoning: count of stated friendships es el número de friendships relacionados con el reasoning. |
| **DR-8 Count of Stated Enrollments** | Un reasoning: count of stated enrollments es el número de enrollments relacionados con el reasoning. |
| **DR-9 Count of Stated Individual Facts** | Un reasoning: count of stated individual facts es el total de stated fact count entre los individuals relacionados con el reasoning. |
| **DR-10 Count of Current Grade Levels** | Un reasoning: count of current grade levels es el número de grade level records del reasoning que son current. |
| **DR-11 Count of Current Roles** | Un reasoning: count of current roles es el número de role records del reasoning que son current. |
| **DR-12 Count of Other Facts** | Un reasoning: count of other facts es el número de other facts relacionados con el reasoning. |
| **DR-13 Count of Stated Ancestries** | Un reasoning: count of stated ancestries es el número de ancestries del reasoning que son stated. |
| **DR-14 Count of Stated Facts** | Un reasoning: count of stated facts se calcula como el count of stated parent of más el count of stated child of más el count of stated marriages más el count of stated friendships más el count of stated enrollments más el count of stated ancestries más el count of stated individual facts más el count of current grade levels más el count of current roles más el count of other facts. |
| **DR-15 Count of Child of Conclusions** | Un reasoning: count of child of conclusions es el número de parenthoods del reasoning que son child of is concluded. |
| **DR-16 Count of Parent of Conclusions** | Un reasoning: count of parent of conclusions es el número de parenthoods del reasoning que son parent of is concluded. |
| **DR-17 Count of Mirrored Marriages** | Un reasoning: count of mirrored marriages es el número de marriages del reasoning que son mirror is concluded. |
| **DR-18 Count of Mirrored Friendships** | Un reasoning: count of mirrored friendships es el número de friendships del reasoning que son mirror is concluded. |
| **DR-19 Count of Mirrored Other Facts** | Un reasoning: count of mirrored other facts es el número de other facts del reasoning que son mirror is concluded. |
| **DR-20 Count of Grandparent Conclusions** | Un reasoning: count of grandparent conclusions es el número de grandparenthoods del reasoning que son concluded. |
| **DR-21 Count of Person Conclusions** | Un reasoning: count of person conclusions es el número de individuals del reasoning que son person concluded. |
| **DR-22 Count of Student Conclusions** | Un reasoning: count of student conclusions es el número de individuals del reasoning que son student concluded. |
| **DR-23 Count of School Conclusions** | Un reasoning: count of school conclusions es el número de individuals del reasoning que son school concluded. |
| **DR-24 Count of Ancestors From Parenthoods** | Un reasoning: count of ancestors from parenthoods es el número de ancestries del reasoning que son concluded from parenthood. |
| **DR-25 Count of Ancestors Through Others** | Un reasoning: count of ancestors through others es el número de ancestries del reasoning que son concluded through others. |
| **DR-26 Count of Conclusions** | Un reasoning: count of conclusions se calcula como el count of child of conclusions más el count of parent of conclusions más el count of mirrored marriages más el count of mirrored friendships más el count of grandparent conclusions más el count of ancestors from parenthoods más el count of ancestors through others más el count of person conclusions más el count of student conclusions más el count of school conclusions más el count of mirrored other facts. |
| **DR-27 Count of Contradictions** | Un reasoning: count of contradictions es el número de parenthoods del reasoning que son contradiction. |
| **DR-28 Count of Person Schools** | Un reasoning: count of person schools es el número de individuals del reasoning que son person and school. |
| **DR-29 Count of Axiom Violations** | Un reasoning: count of axiom violations se calcula como el count of self parenthoods más el count of reversed parenthoods más el count of self marriages más el count of self friendships más el count of person schools. |
| **DR-30 Count of Self Friendships** | Un reasoning: count of self friendships es el número de friendships del reasoning que son self link. |
| **DR-31 Count of Self Marriages** | Un reasoning: count of self marriages es el número de marriages del reasoning que son self link. |
| **DR-32 Count of Reversed Parenthoods** | Un reasoning: count of reversed parenthoods es el número de parenthoods del reasoning que son reversed. |
| **DR-33 Count of Self Parenthoods** | Un reasoning: count of self parenthoods es el número de parenthoods del reasoning que son self link. |
| **DR-34 Count of Big Schools** | Un reasoning: count of big schools es el número de individuals del reasoning que son big school. |
| **DR-35 Is Consistent** | Un reasoning se considera consistent si se cumple todo lo siguiente: el count of contradictions es 0 y el count of axiom violations es 0. |
| **DR-36 Count of Pending Ancestries** | Un reasoning: count of pending ancestries es el número de ancestries del reasoning que son pending. |
| **DR-37 Count of Defined Grandparent** | Un reasoning: count of defined grandparent es el total de grandparent defined unit entre los property definitions relacionados con el reasoning. |
| **DR-38 Grandparent is Defined** | Un reasoning está marcado como grandparent is defined si el count of defined grandparent es mayor que 0. |
| **DR-39 Count of Defined Ancestor** | Un reasoning: count of defined ancestor es el total de ancestor defined unit entre los property definitions relacionados con el reasoning. |
| **DR-40 Ancestor is Defined** | Un reasoning está marcado como ancestor is defined si el count of defined ancestor es mayor que 0. |
| **DR-41 Is Complete** | Un reasoning se considera un complete si el count of pending ancestries es 0. |
| **DR-42 Summary** | Un reasoning: summary se calcula como el count of stated facts, seguido de « stated facts, », seguido de el count of conclusions, seguido de « conclusions, », seguido de el count of contradictions, seguido de « contradictions». |
| **DR-43 Name** | Un portrait: name es igual a display name. |
| **DR-44 Name** | Un individual: name es igual a label. |
| **DR-45 Portrait Image** | Un individual: portrait image — tomado del portrait vinculado. |
| **DR-46 Portrait Name** | Un individual: portrait name es el display name del portrait vinculado. |
| **DR-47 Portrait Page** | Un individual: portrait page — tomado del portrait vinculado. |
| **DR-48 Symmetric is on** | Un individual: symmetric is on es verdadero cuando el reasoning vinculado es on. |
| **DR-49 Domain Range is on** | Un individual: domain range is on es verdadero cuando el reasoning vinculado es on. |
| **DR-50 Subclass is on** | Un individual: subclass is on es verdadero cuando el reasoning vinculado es on. |
| **DR-51 Has Age** | Un individual se considera que tiene un age si el age tiene valor. |
| **DR-52 Stated Fact Count** | Un individual: stated fact count se calcula como el número de las siguientes condiciones que se cumplen: el indicador «asserted person» está activado; el indicador «asserted student» está activado; el indicador «asserted school» está activado; y el indicador «age» está activado. |
| **DR-53 Count of Grade Level Records** | Un individual: count of grade level records es el número de grade level records relacionados con el individual. |
| **DR-54 Latest Grade Level Seq** | Un individual: latest grade level seq es el mayor valor de stated seq entre los grade level records relacionados con el individual. |
| **DR-55 Latest Grade Level Record** | El campo «latest grade level record» del individual se determina según la siguiente prioridad:<br>1. el individual ID, seguido de «|hasGradeLevel|», seguido de el latest grade level seq, si el count of grade level records es mayor que 0;<br>2. en todos los demás casos, una cadena vacía. |
| **DR-56 Has Grade Level** | Un individual: has grade level es verdadero cuando el latest grade level record vinculado es on. |
| **DR-57 Current Grade Level Record** | El campo «current grade level record» del individual se determina según la siguiente prioridad:<br>1. el latest grade level record, si el indicador «grade level» está activado;<br>2. en todos los demás casos, una cadena vacía. |
| **DR-58 Grade Level** | Un individual: grade level — tomado del current grade level record vinculado. |
| **DR-59 Count of Role Records** | Un individual: count of role records es el número de role records relacionados con el individual. |
| **DR-60 Latest Role Seq** | Un individual: latest role seq es el mayor valor de stated seq entre los role records relacionados con el individual. |
| **DR-61 Latest Role Record** | El campo «latest role record» del individual se determina según la siguiente prioridad:<br>1. el individual ID, seguido de «|hasRole|», seguido de el latest role seq, si el count of role records es mayor que 0;<br>2. en todos los demás casos, una cadena vacía. |
| **DR-62 Has Role** | Un individual: has role es verdadero cuando el latest role record vinculado es on. |
| **DR-63 Current Role Record** | El campo «current role record» del individual se determina según la siguiente prioridad:<br>1. el latest role record, si el indicador «role» está activado;<br>2. en todos los demás casos, una cadena vacía. |
| **DR-64 Role** | Un individual: role — tomado del current role record vinculado. |
| **DR-65 School Count** | Un individual: school count es el número de enrollments relacionados con el individual. |
| **DR-66 Student Count** | Un individual: student count es el número de enrollments relacionados con el individual. |
| **DR-67 Has Student Evidence** | Un individual se considera que tiene un student evidence si se cumple al menos una de las siguientes: el school count es mayor que 0; el indicador «grade level» está activado; o el indicador «role» está activado. |
| **DR-68 Is Student by Domain** | Un individual se considera un student by domain si se cumple todo lo siguiente: el indicador «domain range is on» está activado y el indicador «student evidence» está activado. |
| **DR-69 Is Student** | Un individual se considera un student si se cumple al menos una de las siguientes: el indicador «asserted student» está activado o el indicador «student by domain» está activado. |
| **DR-70 Is Student Concluded** | Un individual se considera student concluded si se cumple todo lo siguiente: el indicador «student by domain» está activado y el indicador «asserted student» no está activado. |
| **DR-71 Is Person by Subclass** | Un individual se considera un person by subclass si se cumple todo lo siguiente: el indicador «subclass is on» está activado y el indicador «student» está activado. |
| **DR-72 Is Person** | Un individual se considera un person si se cumple al menos una de las siguientes: el indicador «asserted person» está activado o el indicador «person by subclass» está activado. |
| **DR-73 Is Person Concluded** | Un individual se considera person concluded si se cumple todo lo siguiente: el indicador «person by subclass» está activado y el indicador «asserted person» no está activado. |
| **DR-74 Is School by Range** | Un individual se considera un school by range si se cumple todo lo siguiente: el indicador «domain range is on» está activado y el student count es mayor que 0. |
| **DR-75 Is School** | Un individual se considera un school si se cumple al menos una de las siguientes: el indicador «asserted school» está activado o el indicador «school by range» está activado. |
| **DR-76 Is School Concluded** | Un individual se considera school concluded si se cumple todo lo siguiente: el indicador «school by range» está activado y el indicador «asserted school» no está activado. |
| **DR-77 Classes** | El campo «classes» del individual se determina según la siguiente prioridad:<br>1. «Person, Student, School» si el indicador «school» está activado, en todos los demás casos «Person, Student» si el indicador «student» está activado, en todos los demás casos «Person, School» si el indicador «school» está activado, en todos los demás casos «Person», si el indicador «person» está activado;<br>2. «Student, School» si el indicador «school» está activado, en todos los demás casos «Student», si el indicador «student» está activado;<br>3. «School», si el indicador «school» está activado;<br>4. en todos los demás casos, una cadena vacía. |
| **DR-78 Child Count** | Un individual: child count es el número de parenthoods del individual que son parent of holds. |
| **DR-79 Parent Count** | Un individual: parent count es el número de parenthoods del individual que son child of holds. |
| **DR-80 Grandchild Count** | Un individual: grandchild count es el número de grandparenthoods del individual que son concluded. |
| **DR-81 Grandparent Count** | Un individual: grandparent count es el número de grandparenthoods del individual que son concluded. |
| **DR-82 Descendant Count** | Un individual: descendant count es el número de ancestries del individual que cumplen: . |
| **DR-83 Ancestor Count** | Un individual: ancestor count es el número de ancestries del individual que cumplen: . |
| **DR-84 Stated Spouse Count** | Un individual: stated spouse count es el número de marriages relacionados con el individual. |
| **DR-85 Mirrored Spouse Count** | Un individual: mirrored spouse count es el número de marriages del individual que son mirror is concluded. |
| **DR-86 Spouse Count** | Un individual: spouse count se calcula como el stated spouse count más el mirrored spouse count. |
| **DR-87 Stated Friend Count** | Un individual: stated friend count es el número de friendships relacionados con el individual. |
| **DR-88 Mirrored Friend Count** | Un individual: mirrored friend count es el número de friendships del individual que son mirror is concluded. |
| **DR-89 Friend Count** | Un individual: friend count se calcula como el stated friend count más el mirrored friend count. |
| **DR-90 Big School Min Size** | Un individual: big school min size — tomado del reasoning vinculado. |
| **DR-91 Is Big School** | Un individual se considera un big school si se cumple todo lo siguiente: el indicador «school» está activado y el student count es al menos el big school min size. |
| **DR-92 Is Empty Building** | Un individual se considera empty building si se cumple todo lo siguiente: el indicador «school» está activado y el student count es 0. |
| **DR-93 Big School Enrollment Count** | Un individual: big school enrollment count es el número de enrollments del individual que son school is big. |
| **DR-94 Attends Big School** | Un individual se considera que cumple: big school si el big school enrollment count es mayor que 0. |
| **DR-95 Is Person and School** | Un individual se considera un person and school si se cumple todo lo siguiente: se cumple al menos una de las siguientes: el indicador «person» está activado o el indicador «student» está activado y el indicador «school» está activado. |
| **DR-96 Name** | Un parenthood: name se calcula como el parent label, seguido de « is parent of », seguido de el child label. |
| **DR-97 Parent Label** | Un parenthood: parent label — tomado del parent vinculado. |
| **DR-98 Child Label** | Un parenthood: child label — tomado del child vinculado. |
| **DR-99 Inverse is on** | Un parenthood: inverse is on es verdadero cuando el reasoning vinculado es on. |
| **DR-100 Symmetric is on** | Un parenthood: symmetric is on es verdadero cuando el reasoning vinculado es on. |
| **DR-101 Disjoint is on** | Un parenthood: disjoint is on es verdadero cuando el reasoning vinculado es on. |
| **DR-102 Parent of Holds** | Un parenthood está marcado como parent of holds si se cumple al menos una de las siguientes: el indicador «stated as parent of» está activado o se cumple todo lo siguiente: el indicador «inverse is on» está activado y el indicador «stated as child of» está activado. |
| **DR-103 Child of Holds** | Un parenthood está marcado como child of holds si se cumple al menos una de las siguientes: el indicador «stated as child of» está activado o se cumple todo lo siguiente: el indicador «inverse is on» está activado y el indicador «stated as parent of» está activado. |
| **DR-104 Parent of is Concluded** | Un parenthood está marcado como parent of is concluded si se cumple todo lo siguiente: el indicador «parent of holds» está activado y el indicador «stated as parent of» no está activado. |
| **DR-105 Child of is Concluded** | Un parenthood está marcado como child of is concluded si se cumple todo lo siguiente: el indicador «child of holds» está activado y el indicador «stated as child of» no está activado. |
| **DR-106 Parent Child Key** | Un parenthood: parent child key se calcula como el parent, seguido de «|», seguido de el child. |
| **DR-107 Child Parent Key** | Un parenthood: child parent key se calcula como el child, seguido de «|», seguido de el parent. |
| **DR-108 Spouse As Stated Count** | Un parenthood: spouse as stated count es el número de marriages relacionados con el parenthood. |
| **DR-109 Spouse As Mirrored Count** | Un parenthood: spouse as mirrored count es el número de marriages relacionados con el parenthood. |
| **DR-110 Parent is Spouse of Child** | Un parenthood está marcado como parent is spouse of child si se cumple al menos una de las siguientes: el spouse as stated count es mayor que 0 o se cumple todo lo siguiente: el indicador «symmetric is on» está activado y el spouse as mirrored count es mayor que 0. |
| **DR-111 Is Contradiction** | Un parenthood se considera un contradiction si se cumple todo lo siguiente: el indicador «disjoint is on» está activado; el indicador «parent of holds» está activado; y el indicador «parent is spouse of child» está activado. |
| **DR-112 Is Self Link** | Un parenthood se considera un self link si se cumple todo lo siguiente: el indicador «parent of holds» está activado y el parent es el child. |
| **DR-113 Reverse Row Count** | Un parenthood: reverse row count es el número de parenthoods del parenthood que son parent of holds. |
| **DR-114 Is Reversed** | Un parenthood se considera reversed si se cumple todo lo siguiente: el indicador «parent of holds» está activado; el reverse row count es mayor que 0; y el parent no es el child. |
| **DR-115 Name** | Un marriage: name se calcula como el partner a label, seguido de « is spouse of », seguido de el partner b label. |
| **DR-116 Partner a Label** | Un marriage: partner a label — tomado del partner a vinculado. |
| **DR-117 Partner B Label** | Un marriage: partner b label — tomado del partner b vinculado. |
| **DR-118 Symmetric is on** | Un marriage: symmetric is on es verdadero cuando el reasoning vinculado es on. |
| **DR-119 Pair Key** | Un marriage: pair key se calcula como la partner a, seguido de «|», seguido de el partner b. |
| **DR-120 Reverse Key** | Un marriage: reverse key se calcula como el partner b, seguido de «|», seguido de la partner a. |
| **DR-121 Reverse Stated Count** | Un marriage: reverse stated count es el número de marriages relacionados con el marriage. |
| **DR-122 Reverse is Stated** | Un marriage está marcado como reverse is stated si el reverse stated count es mayor que 0. |
| **DR-123 Mirror is Concluded** | Un marriage está marcado como mirror is concluded si se cumple todo lo siguiente: el indicador «symmetric is on» está activado y el indicador «reverse is stated» no está activado. |
| **DR-124 Is Self Link** | Un marriage se considera un self link si la partner a es el partner b. |
| **DR-125 Name** | Un friendship: name se calcula como el friend a label, seguido de « is friend of », seguido de el friend b label. |
| **DR-126 Friend a Label** | Un friendship: friend a label — tomado del friend a vinculado. |
| **DR-127 Friend B Label** | Un friendship: friend b label — tomado del friend b vinculado. |
| **DR-128 Symmetric is on** | Un friendship: symmetric is on es verdadero cuando el reasoning vinculado es on. |
| **DR-129 Pair Key** | Un friendship: pair key se calcula como la friend a, seguido de «|», seguido de el friend b. |
| **DR-130 Reverse Key** | Un friendship: reverse key se calcula como el friend b, seguido de «|», seguido de la friend a. |
| **DR-131 Reverse Stated Count** | Un friendship: reverse stated count es el número de friendships relacionados con el friendship. |
| **DR-132 Reverse is Stated** | Un friendship está marcado como reverse is stated si el reverse stated count es mayor que 0. |
| **DR-133 Mirror is Concluded** | Un friendship está marcado como mirror is concluded si se cumple todo lo siguiente: el indicador «symmetric is on» está activado y el indicador «reverse is stated» no está activado. |
| **DR-134 Is Self Link** | Un friendship se considera un self link si la friend a es el friend b. |
| **DR-135 Name** | Un enrollment: name se calcula como el student label, seguido de « attends », seguido de el school label. |
| **DR-136 Student Label** | Un enrollment: student label — tomado del student vinculado. |
| **DR-137 School Label** | Un enrollment: school label — tomado del school vinculado. |
| **DR-138 School is Big** | Un enrollment: school is big es verdadero cuando el school vinculado es un big school. |
| **DR-139 Name** | El campo «name» del grandparenthood se determina según la siguiente prioridad:<br>1. el grandparent label, seguido de « is grandparent of », seguido de el grandchild label, si el indicador «links» está activado;<br>2. en todos los demás casos, «(», seguido de el upper link, seguido de « does not lead to », seguido de el lower link, seguido de «)». |
| **DR-140 Grandparent** | Un grandparenthood: grandparent — tomado del upper link vinculado. |
| **DR-141 Upper Child** | Un grandparenthood: upper child — tomado del upper link vinculado. |
| **DR-142 Lower Parent** | Un grandparenthood: lower parent — tomado del lower link vinculado. |
| **DR-143 Grandchild** | Un grandparenthood: grandchild — tomado del lower link vinculado. |
| **DR-144 Grandparent Label** | Un grandparenthood: grandparent label — tomado del upper link vinculado. |
| **DR-145 Grandchild Label** | Un grandparenthood: grandchild label — tomado del lower link vinculado. |
| **DR-146 Upper Holds** | Un grandparenthood: upper holds es verdadero cuando el upper link vinculado es parent of holds. |
| **DR-147 Lower Holds** | Un grandparenthood: lower holds es verdadero cuando el lower link vinculado es parent of holds. |
| **DR-148 Links** | Un grandparenthood se considera que cumple: si se cumple todo lo siguiente: el upper child es el lower parent y el grandparent no es el grandchild. |
| **DR-149 Chain is on** | Un grandparenthood: chain is on es verdadero cuando el reasoning vinculado es on. |
| **DR-150 Grandparent is Defined** | Un grandparenthood: grandparent is defined es verdadero cuando el reasoning vinculado es defined. |
| **DR-151 Holds** | Un grandparenthood se considera que cumple: si se cumple todo lo siguiente: el indicador «links» está activado; el indicador «chain is on» está activado; el indicador «grandparent is defined» está activado; el indicador «upper holds» está activado; y el indicador «lower holds» está activado. |
| **DR-152 Holds Unit** | El campo «holds unit» del grandparenthood se determina según la siguiente prioridad:<br>1. 1, si el indicador «holds» está activado;<br>2. en todos los demás casos, 0. |
| **DR-153 Pair Key** | El campo «pair key» del grandparenthood se determina según la siguiente prioridad:<br>1. el grandparent, seguido de «|isGrandparentOf|», seguido de el grandchild, si el indicador «links» está activado;<br>2. en todos los demás casos, una cadena vacía. |
| **DR-154 First Holding Path** | Un grandparenthood: first holding path es el menor valor de path number entre los grandparenthoods del grandparenthood que cumplen: unit. |
| **DR-155 Is Concluded** | Un grandparenthood se considera concluded si se cumple todo lo siguiente: el indicador «holds» está activado y el path number es el first holding path. |
| **DR-156 Name** | Un ancestry: name se calcula como el ancestor label, seguido de « is ancestor of », seguido de el descendant label. |
| **DR-157 Ancestor Label** | Un ancestry: ancestor label — tomado del ancestor vinculado. |
| **DR-158 Descendant Label** | Un ancestry: descendant label — tomado del descendant vinculado. |
| **DR-159 Subproperty is on** | Un ancestry: subproperty is on es verdadero cuando el reasoning vinculado es on. |
| **DR-160 Ancestor is Defined** | Un ancestry: ancestor is defined se cumple cuando el reasoning vinculado es defined. |
| **DR-161 Pair Key** | Un ancestry: pair key se calcula como el ancestor, seguido de «|», seguido de el descendant. |
| **DR-162 Holding Parenthood Count** | Un ancestry: holding parenthood count es el número de parenthoods del ancestry que son parent of holds. |
| **DR-163 Follows From Parenthood** | Un ancestry se considera que cumple: from parenthood si se cumple todo lo siguiente: el indicador «subproperty is on» está activado; el indicador «ancestor is defined» está activado; y el holding parenthood count es mayor que 0. |
| **DR-164 Holds Directly** | Un ancestry se considera que cumple: directly si se cumple al menos una de las siguientes: el indicador «stated» está activado o el indicador «follows from parenthood» está activado. |
| **DR-165 Count of Paths in Round1** | Un ancestry: count of paths in round1 es el total de fires in round1 unit entre los ancestry paths relacionados con el ancestry. |
| **DR-166 Holds After Round1** | Un ancestry se considera que cumple: after round1 si se cumple al menos una de las siguientes: el indicador «holds directly» está activado o el count of paths in round1 es mayor que 0. |
| **DR-167 Count of Paths in Round2** | Un ancestry: count of paths in round2 es el total de fires in round2 unit entre los ancestry paths relacionados con el ancestry. |
| **DR-168 Holds After Round2** | Un ancestry se considera que cumple: after round2 si se cumple al menos una de las siguientes: el indicador «holds after round1» está activado o el count of paths in round2 es mayor que 0. |
| **DR-169 Count of Paths in Round3** | Un ancestry: count of paths in round3 es el total de fires in round3 unit entre los ancestry paths relacionados con el ancestry. |
| **DR-170 Holds After Round3** | Un ancestry se considera que cumple: after round3 si se cumple al menos una de las siguientes: el indicador «holds after round2» está activado o el count of paths in round3 es mayor que 0. |
| **DR-171 Holds** | Un ancestry se considera que cumple: solo si el ancestry se considera que cumple: after round3. |
| **DR-172 Is Concluded** | Un ancestry se considera concluded si se cumple todo lo siguiente: el indicador «holds» está activado y el indicador «stated» no está activado. |
| **DR-173 Is Concluded From Parenthood** | Un ancestry se considera un concluded from parenthood si se cumple todo lo siguiente: el indicador «concluded» está activado y el indicador «follows from parenthood» está activado. |
| **DR-174 Is Concluded Through Others** | Un ancestry se considera un concluded through others si se cumple todo lo siguiente: el indicador «concluded» está activado y el indicador «follows from parenthood» no está activado. |
| **DR-175 Count of Pending Paths** | Un ancestry: count of pending paths es el total de pending unit entre los ancestry paths relacionados con el ancestry. |
| **DR-176 Is Pending** | Un ancestry se considera pending si el count of pending paths es mayor que 0. |
| **DR-177 Name** | Un ancestry path: name se calcula como el ancestor label, seguido de « is ancestor of », seguido de el descendant label, seguido de « through », seguido de el middle label. |
| **DR-178 Ancestor Label** | Un ancestry path: ancestor label — tomado del upper vinculado. |
| **DR-179 Middle Label** | Un ancestry path: middle label es el descendant label del upper vinculado. |
| **DR-180 Descendant Label** | Un ancestry path: descendant label — tomado del lower vinculado. |
| **DR-181 Transitive is on** | Un ancestry path: transitive is on es verdadero cuando el reasoning vinculado es on. |
| **DR-182 Upper Holds Directly** | Un ancestry path: upper holds directly es verdadero cuando el upper vinculado es holds directly. |
| **DR-183 Lower Holds Directly** | Un ancestry path: lower holds directly es verdadero cuando el lower vinculado es holds directly. |
| **DR-184 Upper Holds After Round1** | Un ancestry path: upper holds after round1 es verdadero cuando el upper vinculado es holds after round1. |
| **DR-185 Lower Holds After Round1** | Un ancestry path: lower holds after round1 es verdadero cuando el lower vinculado es holds after round1. |
| **DR-186 Upper Holds After Round2** | Un ancestry path: upper holds after round2 es verdadero cuando el upper vinculado es holds after round2. |
| **DR-187 Lower Holds After Round2** | Un ancestry path: lower holds after round2 es verdadero cuando el lower vinculado es holds after round2. |
| **DR-188 Upper Holds** | Un ancestry path: upper holds es verdadero cuando el upper vinculado es holds. |
| **DR-189 Lower Holds** | Un ancestry path: lower holds es verdadero cuando el lower vinculado es holds. |
| **DR-190 Whole Holds** | Un ancestry path: whole holds es verdadero cuando el whole vinculado es holds. |
| **DR-191 Fires in Round1 Unit** | El campo «fires in round1 unit» del ancestry path se determina según la siguiente prioridad:<br>1. 1, si se cumple todo lo siguiente: el indicador «transitive is on» está activado; el indicador «upper holds directly» está activado; y el indicador «lower holds directly» está activado;<br>2. en todos los demás casos, 0. |
| **DR-192 Fires in Round2 Unit** | El campo «fires in round2 unit» del ancestry path se determina según la siguiente prioridad:<br>1. 1, si se cumple todo lo siguiente: el indicador «transitive is on» está activado; el indicador «upper holds after round1» está activado; y el indicador «lower holds after round1» está activado;<br>2. en todos los demás casos, 0. |
| **DR-193 Fires in Round3 Unit** | El campo «fires in round3 unit» del ancestry path se determina según la siguiente prioridad:<br>1. 1, si se cumple todo lo siguiente: el indicador «transitive is on» está activado; el indicador «upper holds after round2» está activado; y el indicador «lower holds after round2» está activado;<br>2. en todos los demás casos, 0. |
| **DR-194 Pending Unit** | El campo «pending unit» del ancestry path se determina según la siguiente prioridad:<br>1. 1, si se cumple todo lo siguiente: el indicador «transitive is on» está activado; el indicador «upper holds» está activado; el indicador «lower holds» está activado; y el indicador «whole holds» no está activado;<br>2. en todos los demás casos, 0. |
| **DR-195 Name** | Un grade level record: name se calcula como el individual label, seguido de « has grade level », seguido de el grade level. |
| **DR-196 Individual Label** | Un grade level record: individual label — tomado del individual vinculado. |
| **DR-197 Individual Latest Seq** | Un grade level record: individual latest seq es el latest grade level seq del individual vinculado. |
| **DR-198 Is Current** | Un grade level record se considera current si se cumple todo lo siguiente: el indicador «on» está activado y el stated seq es el individual latest seq. |
| **DR-199 Name** | Un role record: name se calcula como el individual label, seguido de « has role », seguido de el role. |
| **DR-200 Individual Label** | Un role record: individual label — tomado del individual vinculado. |
| **DR-201 Individual Latest Seq** | Un role record: individual latest seq es el latest role seq del individual vinculado. |
| **DR-202 Is Current** | Un role record se considera current si se cumple todo lo siguiente: el indicador «on» está activado y el stated seq es el individual latest seq. |
| **DR-203 Name** | Un other fact: name se calcula como el subject, seguido de un espacio, seguido de el property, seguido de un espacio, seguido de el object text. |
| **DR-204 Symmetric is on** | Un other fact: symmetric is on es verdadero cuando el reasoning vinculado es on. |
| **DR-205 Property is Symmetric** | Un other fact: property is symmetric es verdadero cuando el property vinculado es symmetric. |
| **DR-206 Property is Individual** | Un other fact: property is individual es verdadero cuando el property vinculado es un individual. |
| **DR-207 Pair Key** | Un other fact: pair key se calcula como el property, seguido de «|», seguido de el subject, seguido de «|», seguido de el object text. |
| **DR-208 Reverse Key** | Un other fact: reverse key se calcula como el property, seguido de «|», seguido de el object text, seguido de «|», seguido de el subject. |
| **DR-209 Reverse Stated Count** | Un other fact: reverse stated count es el número de other facts relacionados con el other fact. |
| **DR-210 Reverse is Stated** | Un other fact está marcado como reverse is stated si el reverse stated count es mayor que 0. |
| **DR-211 Mirror is Concluded** | Un other fact está marcado como mirror is concluded si se cumple todo lo siguiente: el indicador «symmetric is on» está activado; el indicador «property is symmetric» está activado; el indicador «property is individual» está activado; y el indicador «reverse is stated» no está activado. |
| **DR-212 Name** | Un other property: name es igual a label. |
| **DR-213 Value is Individual** | Un other property está marcado como value is individual si el property kind es «object». |
| **DR-214 Count of Stated Facts** | Un other property: count of stated facts es el número de other facts relacionados con el other property. |
| **DR-215 Name** | Un property definition: name es igual a label. |
| **DR-216 Grandparent Defined Unit** | El campo «grandparent defined unit» del property definition se determina según la siguiente prioridad:<br>1. 1, si se cumple todo lo siguiente: el indicador «defined» está activado y el property definition ID es «isGrandparentOf»;<br>2. en todos los demás casos, 0. |
| **DR-217 Ancestor Defined Unit** | El campo «ancestor defined unit» del property definition se determina según la siguiente prioridad:<br>1. 1, si se cumple todo lo siguiente: el indicador «defined» está activado y el property definition ID es «isAncestorOf»;<br>2. en todos los demás casos, 0. |
| **DR-218 Name** | Un pick group: name es igual a label. |
| **DR-219 Name** | Un pick link: name es igual a pick link ID. |
| **DR-220 Name** | Un street feature: name es igual a label. |
| **DR-221 Name** | Un street feature group: name es igual a label. |
| **DR-222 Name** | Un fact pattern: name es igual a fact pattern ID. |
| **DR-223 Name** | Un page text: name es igual a page text ID. |

## 5 Trazabilidad al esquema

_La columna de expresión es la definición de la regla en notación Documentación —
la misma lógica que almacena el libro de reglas, escrita para un lector de negocio._

| Elemento del esquema | Tipo | Expresión |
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
| **Individuals.PortraitImage** | búsqueda | `Lookup(Portraits.Image via Portrait)` |
| **Individuals.PortraitName** | búsqueda | `Lookup(Portraits.DisplayName via Portrait)` |
| **Individuals.PortraitPage** | búsqueda | `Lookup(Portraits.Page via Portrait)` |
| **Individuals.SymmetricIsOn** | búsqueda | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Individuals.DomainRangeIsOn** | búsqueda | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.SubclassIsOn** | búsqueda | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.HasAge** | fórmula | `Age <> ""` |
| **Individuals.StatedFactCount** | fórmula | `If(IsAssertedPerson, 1, 0) + If(IsAssertedStudent, 1, 0) + If(IsAssertedSchool, 1, 0) + If(HasAge, 1, 0)` |
| **Individuals.CountOfGradeLevelRecords** | agregado | `Count(GradeLevelRecords via Individual)` |
| **Individuals.LatestGradeLevelSeq** | agregado | `Max(GradeLevelRecords.StatedSeq via Individual)` |
| **Individuals.LatestGradeLevelRecord** | fórmula | `If(CountOfGradeLevelRecords > 0, Concat(IndividualId, "\|hasGradeLevel\|", LatestGradeLevelSeq), "")` |
| **Individuals.HasGradeLevel** | búsqueda | `Lookup(GradeLevelRecords.IsOn via LatestGradeLevelRecord)` |
| **Individuals.CurrentGradeLevelRecord** | fórmula | `If(HasGradeLevel, LatestGradeLevelRecord, "")` |
| **Individuals.GradeLevel** | búsqueda | `Lookup(GradeLevelRecords.GradeLevel via CurrentGradeLevelRecord)` |
| **Individuals.CountOfRoleRecords** | agregado | `Count(RoleRecords via Individual)` |
| **Individuals.LatestRoleSeq** | agregado | `Max(RoleRecords.StatedSeq via Individual)` |
| **Individuals.LatestRoleRecord** | fórmula | `If(CountOfRoleRecords > 0, Concat(IndividualId, "\|hasRole\|", LatestRoleSeq), "")` |
| **Individuals.HasRole** | búsqueda | `Lookup(RoleRecords.IsOn via LatestRoleRecord)` |
| **Individuals.CurrentRoleRecord** | fórmula | `If(HasRole, LatestRoleRecord, "")` |
| **Individuals.Role** | búsqueda | `Lookup(RoleRecords.Role via CurrentRoleRecord)` |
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
| **Individuals.BigSchoolMinSize** | búsqueda | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.IsBigSchool** | fórmula | `If(And(IsSchool, StudentCount >= BigSchoolMinSize), True())` |
| **Individuals.IsEmptyBuilding** | fórmula | `If(And(IsSchool, StudentCount = 0), True())` |
| **Individuals.BigSchoolEnrollmentCount** | agregado | `Count(Enrollments via Student)` |
| **Individuals.AttendsBigSchool** | fórmula | `If(BigSchoolEnrollmentCount > 0, True())` |
| **Individuals.IsPersonAndSchool** | fórmula | `If(And(Or(IsPerson, IsStudent), IsSchool), True())` |
| **Parenthoods.Name** | fórmula | `Concat(ParentLabel, " is parent of ", ChildLabel)` |
| **Parenthoods.ParentLabel** | búsqueda | `Lookup(Individuals.Label via Parent)` |
| **Parenthoods.ChildLabel** | búsqueda | `Lookup(Individuals.Label via Child)` |
| **Parenthoods.InverseIsOn** | búsqueda | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **Parenthoods.SymmetricIsOn** | búsqueda | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Parenthoods.DisjointIsOn** | búsqueda | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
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
| **Marriages.PartnerALabel** | búsqueda | `Lookup(Individuals.Label via PartnerA)` |
| **Marriages.PartnerBLabel** | búsqueda | `Lookup(Individuals.Label via PartnerB)` |
| **Marriages.SymmetricIsOn** | búsqueda | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Marriages.PairKey** | fórmula | `Concat(PartnerA, "\|", PartnerB)` |
| **Marriages.ReverseKey** | fórmula | `Concat(PartnerB, "\|", PartnerA)` |
| **Marriages.ReverseStatedCount** | agregado | `Count(Marriages via PairKey)` |
| **Marriages.ReverseIsStated** | fórmula | `ReverseStatedCount > 0` |
| **Marriages.MirrorIsConcluded** | fórmula | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Marriages.IsSelfLink** | fórmula | `If(PartnerA = PartnerB, True())` |
| **Friendships.Name** | fórmula | `Concat(FriendALabel, " is friend of ", FriendBLabel)` |
| **Friendships.FriendALabel** | búsqueda | `Lookup(Individuals.Label via FriendA)` |
| **Friendships.FriendBLabel** | búsqueda | `Lookup(Individuals.Label via FriendB)` |
| **Friendships.SymmetricIsOn** | búsqueda | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Friendships.PairKey** | fórmula | `Concat(FriendA, "\|", FriendB)` |
| **Friendships.ReverseKey** | fórmula | `Concat(FriendB, "\|", FriendA)` |
| **Friendships.ReverseStatedCount** | agregado | `Count(Friendships via PairKey)` |
| **Friendships.ReverseIsStated** | fórmula | `ReverseStatedCount > 0` |
| **Friendships.MirrorIsConcluded** | fórmula | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Friendships.IsSelfLink** | fórmula | `If(FriendA = FriendB, True())` |
| **Enrollments.Name** | fórmula | `Concat(StudentLabel, " attends ", SchoolLabel)` |
| **Enrollments.StudentLabel** | búsqueda | `Lookup(Individuals.Label via Student)` |
| **Enrollments.SchoolLabel** | búsqueda | `Lookup(Individuals.Label via School)` |
| **Enrollments.SchoolIsBig** | búsqueda | `Lookup(Individuals.IsBigSchool via School)` |
| **Grandparenthoods.Name** | fórmula | `If(Links, Concat(GrandparentLabel, " is grandparent of ", GrandchildLabel), Concat("(", UpperLink, " does not lead to ", LowerLink, ")"))` |
| **Grandparenthoods.Grandparent** | búsqueda | `Lookup(Parenthoods.Parent via UpperLink)` |
| **Grandparenthoods.UpperChild** | búsqueda | `Lookup(Parenthoods.Child via UpperLink)` |
| **Grandparenthoods.LowerParent** | búsqueda | `Lookup(Parenthoods.Parent via LowerLink)` |
| **Grandparenthoods.Grandchild** | búsqueda | `Lookup(Parenthoods.Child via LowerLink)` |
| **Grandparenthoods.GrandparentLabel** | búsqueda | `Lookup(Parenthoods.ParentLabel via UpperLink)` |
| **Grandparenthoods.GrandchildLabel** | búsqueda | `Lookup(Parenthoods.ChildLabel via LowerLink)` |
| **Grandparenthoods.UpperHolds** | búsqueda | `Lookup(Parenthoods.ParentOfHolds via UpperLink)` |
| **Grandparenthoods.LowerHolds** | búsqueda | `Lookup(Parenthoods.ParentOfHolds via LowerLink)` |
| **Grandparenthoods.Links** | fórmula | `And(UpperChild = LowerParent, Grandparent <> Grandchild)` |
| **Grandparenthoods.ChainIsOn** | búsqueda | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **Grandparenthoods.GrandparentIsDefined** | búsqueda | `Lookup(Reasoning.GrandparentIsDefined via Reasoning)` |
| **Grandparenthoods.Holds** | fórmula | `If(And(Links, ChainIsOn, GrandparentIsDefined, UpperHolds, LowerHolds), True())` |
| **Grandparenthoods.HoldsUnit** | fórmula | `If(Holds, 1, 0)` |
| **Grandparenthoods.PairKey** | fórmula | `If(Links, Concat(Grandparent, "\|isGrandparentOf\|", Grandchild), "")` |
| **Grandparenthoods.FirstHoldingPath** | agregado | `Min(Grandparenthoods.PathNumber via PairKey)` |
| **Grandparenthoods.IsConcluded** | fórmula | `If(And(Holds, PathNumber = FirstHoldingPath), True())` |
| **Ancestries.Name** | fórmula | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel)` |
| **Ancestries.AncestorLabel** | búsqueda | `Lookup(Individuals.Label via Ancestor)` |
| **Ancestries.DescendantLabel** | búsqueda | `Lookup(Individuals.Label via Descendant)` |
| **Ancestries.SubpropertyIsOn** | búsqueda | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **Ancestries.AncestorIsDefined** | búsqueda | `Lookup(Reasoning.AncestorIsDefined via Reasoning)` |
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
| **AncestryPaths.AncestorLabel** | búsqueda | `Lookup(Ancestries.AncestorLabel via Upper)` |
| **AncestryPaths.MiddleLabel** | búsqueda | `Lookup(Ancestries.DescendantLabel via Upper)` |
| **AncestryPaths.DescendantLabel** | búsqueda | `Lookup(Ancestries.DescendantLabel via Lower)` |
| **AncestryPaths.TransitiveIsOn** | búsqueda | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **AncestryPaths.UpperHoldsDirectly** | búsqueda | `Lookup(Ancestries.HoldsDirectly via Upper)` |
| **AncestryPaths.LowerHoldsDirectly** | búsqueda | `Lookup(Ancestries.HoldsDirectly via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound1** | búsqueda | `Lookup(Ancestries.HoldsAfterRound1 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound1** | búsqueda | `Lookup(Ancestries.HoldsAfterRound1 via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound2** | búsqueda | `Lookup(Ancestries.HoldsAfterRound2 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound2** | búsqueda | `Lookup(Ancestries.HoldsAfterRound2 via Lower)` |
| **AncestryPaths.UpperHolds** | búsqueda | `Lookup(Ancestries.Holds via Upper)` |
| **AncestryPaths.LowerHolds** | búsqueda | `Lookup(Ancestries.Holds via Lower)` |
| **AncestryPaths.WholeHolds** | búsqueda | `Lookup(Ancestries.Holds via Whole)` |
| **AncestryPaths.FiresInRound1Unit** | fórmula | `If(And(TransitiveIsOn, UpperHoldsDirectly, LowerHoldsDirectly), 1, 0)` |
| **AncestryPaths.FiresInRound2Unit** | fórmula | `If(And(TransitiveIsOn, UpperHoldsAfterRound1, LowerHoldsAfterRound1), 1, 0)` |
| **AncestryPaths.FiresInRound3Unit** | fórmula | `If(And(TransitiveIsOn, UpperHoldsAfterRound2, LowerHoldsAfterRound2), 1, 0)` |
| **AncestryPaths.PendingUnit** | fórmula | `If(And(TransitiveIsOn, UpperHolds, LowerHolds, Not(WholeHolds)), 1, 0)` |
| **GradeLevelRecords.Name** | fórmula | `Concat(IndividualLabel, " has grade level ", GradeLevel)` |
| **GradeLevelRecords.IndividualLabel** | búsqueda | `Lookup(Individuals.Label via Individual)` |
| **GradeLevelRecords.IndividualLatestSeq** | búsqueda | `Lookup(Individuals.LatestGradeLevelSeq via Individual)` |
| **GradeLevelRecords.IsCurrent** | fórmula | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **RoleRecords.Name** | fórmula | `Concat(IndividualLabel, " has role ", Role)` |
| **RoleRecords.IndividualLabel** | búsqueda | `Lookup(Individuals.Label via Individual)` |
| **RoleRecords.IndividualLatestSeq** | búsqueda | `Lookup(Individuals.LatestRoleSeq via Individual)` |
| **RoleRecords.IsCurrent** | fórmula | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **OtherFacts.Name** | fórmula | `Concat(Subject, " ", Property, " ", ObjectText)` |
| **OtherFacts.SymmetricIsOn** | búsqueda | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **OtherFacts.PropertyIsSymmetric** | búsqueda | `Lookup(OtherProperties.IsSymmetric via Property)` |
| **OtherFacts.PropertyIsIndividual** | búsqueda | `Lookup(OtherProperties.ValueIsIndividual via Property)` |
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

> **RuleSpeak®** — la notación declarativa de reglas de negocio creada por **Ronald G. Ross**, conforme a las convenciones de **SBVR** — llegará pronto. Mientras tanto, esta página muestra la documentación habitual. [www.RonRoss.info](https://www.RonRoss.info)
