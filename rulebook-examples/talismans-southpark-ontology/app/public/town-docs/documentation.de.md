# 📘 South Park ontology, in SDLAF — Dokumentation

_Jessica Talisman's South Park ontology as an ordinary rulebook: Schema, Data, Lookups, Aggregations and side-effect-free Functions. Every fact her page can state is a row or a column of the table it is about (a person, a parenthood, a marriage, a friendship, an enrollment, a grade level), every one of her five rules is a field, and FactPatterns says where each kind of fact lives, so the same facts go to her ontology and come back. This rebuild added two rules to her five, here as in the ontology: Subproperty (a parent is an ancestor) and Transitive (an ancestor of an ancestor is an ancestor), in Ancestries and AncestryPaths._

> Deklarative Geschäftsregeln, aus dem Regelbuch gerendert. Jede Aussage
> unten drückt eine Wahrheit der Geschäftsdomäne aus — sie ist weder eine
> Prozedur noch ein Imperativ. Die Formeln des Regelbuchs sind die einzige
> Quelle der Wahrheit; dieses Dokument ist ihre klarsprachliche Lesart.

## 1 Geschäftsvokabular

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Reasoning** | The one world the rules reason over, and the switch of each rule: her five, and the two this rebuild added (Subproperty and Transitive). Every table links here, so each rule's switch is one lookup away from the field it gates, and every count of the world rolls up to this row. | — |
| Name | Entspricht Label. | _The world's name._ |
| Label | Ein definiertes Attribut. | _The name the page shows._ |
| Big School Min Size | Ein definiertes Attribut. | _A setting of the town: a school with at least this many students is a big school._ |
| Big School is on | Wahr, wenn eine leere Zeichenkette. | _A switch of the pages, never of the town: whether the pages show the class Big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Big School Student is on | Wahr, wenn eine leere Zeichenkette. | _A switch of the pages, never of the town: whether the pages show the class At a big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Empty Building is on | Wahr, wenn eine leere Zeichenkette. | _A switch of the pages, never of the town: whether the pages show the class Empty building (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Street Friends Play is on | Wahr, wenn eine leere Zeichenkette. | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Juggler is on | Wahr, wenn eine leere Zeichenkette. | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Sibling Fights is on | Wahr, wenn eine leere Zeichenkette. | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Favorite Color is on | Wahr, wenn eine leere Zeichenkette. | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Address is on | Wahr, wenn eine leere Zeichenkette. | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Student Cap is on | Wahr, wenn eine leere Zeichenkette. | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Go to School is on | Wahr, wenn eine leere Zeichenkette. | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Big School is on | Wahr, wenn eine leere Zeichenkette. | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street School Bus is on | Wahr, wenn eine leere Zeichenkette. | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Empty School is on | Wahr, wenn eine leere Zeichenkette. | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Speed | Ein definiertes Attribut. | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Street Note is Closed | Wahr, wenn eine leere Zeichenkette. | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Inverse is on | Wahr, wenn eine leere Zeichenkette. | _Her Inverse rule: a parenthood stated from one end is also true from the other._ |
| Symmetric is on | Wahr, wenn eine leere Zeichenkette. | _Her Symmetric rule: a marriage or a friendship is true for both people._ |
| Chain is on | Wahr, wenn eine leere Zeichenkette. | _Her Property chain rule: a parent of a parent is a grandparent._ |
| Domain Range is on | Wahr, wenn eine leere Zeichenkette. | _Her Domain and range rule, as this rebuild tells it: who attends, or has a grade level or a role, is a Student (her explainer concludes Person there); the place attended is a School._ |
| Disjoint is on | Wahr, wenn eine leere Zeichenkette. | _Her Disjoint rule: nobody is both the parent and the spouse of the same person._ |
| Subproperty is on | Wahr, wenn eine leere Zeichenkette. | _The Subproperty rule, which this rebuild added: a parent is also an ancestor (isParentOf is a subproperty of isAncestorOf)._ |
| Transitive is on | Wahr, wenn eine leere Zeichenkette. | _The Transitive rule, which this rebuild added: an ancestor of an ancestor is an ancestor (isAncestorOf is transitive)._ |
| Subclass is on | Wahr, wenn eine leere Zeichenkette. | _The Subclass rule, which this rebuild added: a member of a class is a member of the class it is a kind of (a Student is a Person)._ |
| Count of People | Die Anzahl der Individuals des Reasoning, die person sind. | _Individuals known to be a Person, asserted or concluded._ |
| Count of Schools | Die Anzahl der Individuals des Reasoning, die school sind. | _Individuals known to be a School, asserted or concluded._ |
| Count of Stated Parent of | Die Anzahl der Parenthoods des Reasoning, die stated as parent of sind. | _Stated isParentOf facts._ |
| Count of Stated Child of | Die Anzahl der Parenthoods des Reasoning, die stated as child of sind. | _Stated isChildOf facts._ |
| Count of Stated Marriages | Die Anzahl der mit dem Reasoning verbundenen Marriages. | _Stated isSpouseOf facts._ |
| Count of Stated Friendships | Die Anzahl der mit dem Reasoning verbundenen Friendships. | _Stated isFriendOf facts._ |
| Count of Stated Enrollments | Die Anzahl der mit dem Reasoning verbundenen Enrollments. | _Stated attends facts._ |
| Count of Stated Individual Facts | Die Gesamtsumme von Stated Fact Count über die mit dem Reasoning verbundenen Individuals. | _Facts stated on an individual's own row: its asserted classes and its age._ |
| Count of Current Grade Levels | Die Anzahl der Grade Level Records des Reasoning, die current sind. | _Grade levels in effect (one per individual)._ |
| Count of Current Roles | Die Anzahl der Role Records des Reasoning, die current sind. | _Roles in effect (one per individual)._ |
| Count of Other Facts | Die Anzahl der mit dem Reasoning verbundenen Other Facts. | _Stated facts this model has no table or column for._ |
| Count of Stated Ancestries | Die Anzahl der Ancestries des Reasoning, die stated sind. | _Ancestor facts somebody stated outright._ |
| Count of Stated Facts | Berechnet als der Count of Stated Parent of plus der Count of Stated Child of plus der Count of Stated Marriages plus der Count of Stated Friendships plus der Count of Stated Enrollments plus der Count of Stated Ancestries plus der Count of Stated Individual Facts plus der Count of Current Grade Levels plus der Count of Current Roles plus der Count of Other Facts. | _Every stated fact in effect: what her page counts as stated._ |
| Count of Child of Conclusions | Die Anzahl der Parenthoods des Reasoning, die Child of is Concluded sind. | _isChildOf facts the Inverse rule concludes._ |
| Count of Parent of Conclusions | Die Anzahl der Parenthoods des Reasoning, die Parent of is Concluded sind. | _isParentOf facts the Inverse rule concludes._ |
| Count of Mirrored Marriages | Die Anzahl der Marriages des Reasoning, die Mirror is Concluded sind. | _isSpouseOf facts the Symmetric rule concludes._ |
| Count of Mirrored Friendships | Die Anzahl der Friendships des Reasoning, die Mirror is Concluded sind. | _isFriendOf facts the Symmetric rule concludes._ |
| Count of Mirrored Other Facts | Die Anzahl der Other Facts des Reasoning, die Mirror is Concluded sind. | _Facts about her other properties that the Symmetric rule concludes._ |
| Count of Grandparent Conclusions | Die Anzahl der Grandparenthoods des Reasoning, die concluded sind. | _isGrandparentOf facts the Property chain rule concludes, each pair once._ |
| Count of Person Conclusions | Die Anzahl der Individuals des Reasoning, die person concluded sind. | _Individuals concluded (not asserted) to be a Person: by the Subclass rule, from being a Student._ |
| Count of Student Conclusions | Die Anzahl der Individuals des Reasoning, die student concluded sind. | _Individuals concluded (not asserted) to be a Student: by the Domain and range rule._ |
| Count of School Conclusions | Die Anzahl der Individuals des Reasoning, die school concluded sind. | _Individuals concluded (not asserted) to be a School._ |
| Count of Ancestors From Parenthoods | Die Anzahl der Ancestries des Reasoning, die concluded from parenthood sind. | _Ancestors the Subproperty rule concludes: a parent, whom nobody stated to be an ancestor._ |
| Count of Ancestors Through Others | Die Anzahl der Ancestries des Reasoning, die concluded through others sind. | _Ancestors the Transitive rule concludes: an ancestor of an ancestor._ |
| Count of Conclusions | Berechnet als der Count of Child of Conclusions plus der Count of Parent of Conclusions plus der Count of Mirrored Marriages plus der Count of Mirrored Friendships plus der Count of Grandparent Conclusions plus der Count of Ancestors From Parenthoods plus der Count of Ancestors Through Others plus der Count of Person Conclusions plus der Count of Student Conclusions plus der Count of School Conclusions plus der Count of Mirrored Other Facts. | _Every fact the rules conclude that nobody stated._ |
| Count of Contradictions | Die Anzahl der Parenthoods des Reasoning, die contradiction sind. | _Parenthoods the Disjoint rule objects to._ |
| Count of Person Schools | Die Anzahl der Individuals des Reasoning, die person and school sind. | _Individuals that are both a person and a school._ |
| Count of Axiom Violations | Berechnet als der Count of Self Parenthoods plus der Count of Reversed Parenthoods plus der Count of Self Marriages plus der Count of Self Friendships plus der Count of Person Schools. | _What the ontology's own axioms forbid and the rows state anyway: self links, parenthoods both ways, a person that is a school. Her explainer refuses a self link without a word; here it is counted._ |
| Count of Self Friendships | Die Anzahl der Friendships des Reasoning, die self link sind. | _Friendships of someone with themselves._ |
| Count of Self Marriages | Die Anzahl der Marriages des Reasoning, die self link sind. | _Marriages of someone with themselves._ |
| Count of Reversed Parenthoods | Die Anzahl der Parenthoods des Reasoning, die reversed sind. | _Parenthoods that run both ways between two people._ |
| Count of Self Parenthoods | Die Anzahl der Parenthoods des Reasoning, die self link sind. | _Parenthoods of someone with themselves._ |
| Count of Big Schools | Die Anzahl der Individuals des Reasoning, die big school sind. | _How many big schools the town has._ |
| Is Consistent | Wahr, wenn alles Folgende gilt: der Count of Contradictions 0 ist und der Count of Axiom Violations 0 ist. | _No contradiction of her disjoint rule, and nothing the ontology's axioms forbid._ |
| Count of Pending Ancestries | Die Anzahl der Ancestries des Reasoning, die pending sind. | _Ancestors the Transitive rule concludes and three rounds did not reach (a line of more than 8 links)._ |
| Count of Defined Grandparent | Die Gesamtsumme von Grandparent Defined Unit über die mit dem Reasoning verbundenen Property Definitions. | _1 when isGrandparentOf is in the town's ontology._ |
| Grandparent is Defined | Wahr, wenn der Count of Defined Grandparent größer ist als 0. | _isGrandparentOf is in the town's ontology: switched off, the Property chain concludes no grandparent._ |
| Count of Defined Ancestor | Die Gesamtsumme von Ancestor Defined Unit über die mit dem Reasoning verbundenen Property Definitions. | _1 when isAncestorOf is in the town's ontology._ |
| Ancestor is Defined | Wahr, wenn der Count of Defined Ancestor größer ist als 0. | _isAncestorOf is in the town's ontology: switched off, the Subproperty rule concludes no ancestor (and so Transitive none either)._ |
| Is Complete | Wahr, wenn der Count of Pending Ancestries 0 ist. | _True when nothing is left to conclude: no two ancestries that hold meet without the ancestry they make up holding too._ |
| Summary | Berechnet als der Count of Stated Facts, gefolgt von „ stated facts, “, gefolgt von der Count of Conclusions, gefolgt von „ conclusions, “, gefolgt von der Count of Contradictions, gefolgt von „ contradictions“. | _The whole world in one line._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Label | Big School Min Size | Big School is on | Big School Student is on | Empty Building is on | Street Friends Play is on | Street Juggler is on | Street Sibling Fights is on | Street Favorite Color is on | Street Address is on | Street Student Cap is on | Street Go to School is on | Street Big School is on | Street School Bus is on | Street Empty School is on | Street Speed | Street Note is Closed | Inverse is on | Symmetric is on | Chain is on | Domain Range is on | Disjoint is on | Subproperty is on | Transitive is on | Subclass is on | Count of People ƒ | Count of Schools ƒ | Count of Stated Parent of ƒ | Count of Stated Child of ƒ | Count of Stated Marriages ƒ | Count of Stated Friendships ƒ | Count of Stated Enrollments ƒ | Count of Stated Individual Facts ƒ | Count of Current Grade Levels ƒ | Count of Current Roles ƒ | Count of Other Facts ƒ | Count of Stated Ancestries ƒ | Count of Stated Facts ƒ | Count of Child of Conclusions ƒ | Count of Parent of Conclusions ƒ | Count of Mirrored Marriages ƒ | Count of Mirrored Friendships ƒ | Count of Mirrored Other Facts ƒ | Count of Grandparent Conclusions ƒ | Count of Person Conclusions ƒ | Count of Student Conclusions ƒ | Count of School Conclusions ƒ | Count of Ancestors From Parenthoods ƒ | Count of Ancestors Through Others ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Person Schools ƒ | Count of Axiom Violations ƒ | Count of Self Friendships ƒ | Count of Self Marriages ƒ | Count of Reversed Parenthoods ƒ | Count of Self Parenthoods ƒ | Count of Big Schools ƒ | Is Consistent ƒ | Count of Pending Ancestries ƒ | Count of Defined Grandparent ƒ | Grandparent is Defined ƒ | Count of Defined Ancestor ƒ | Ancestor is Defined ƒ | Is Complete ƒ | Summary ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| South Park | South Park | 2 | true | true | true | true | true | true | true | true | true | true | true | true | true | 2 | true | true | true | false | true | false | false | false | false | 1 | 1 | 2 | 0 | 1 | 1 | 2 | 1 | 1 | 1 | 1 | 0 | 10 | 2 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | 1 | 0 | 0 | 7 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | true | 0 | 0 | false | 0 | false | true | 10 stated facts, 7 conclusions, 0 contradictions |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Portrait** | The picture of each individual, linked from its Fandom page (never downloaded). | — |
| Name | Entspricht Display Name. | _Order 1. The portrait's name._ |
| Display Name | Ein definiertes Attribut. | _The name on the portrait's Fandom page._ |
| Page | Ein definiertes Attribut. | _The Fandom page credited for the portrait._ |
| Image | Ein definiertes Attribut. | _The original Fandom image._ |
| Sort Order | Ein definiertes Attribut. | _Position in the credits._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Display Name | Page | Image | Sort Order |
|---|---|---|---|---|
| Marvin Marsh | Marvin Marsh | https://southpark.fandom.com/wiki/Marvin_Marsh | https://static.wikia.nocookie.net/southpark/images/d/db/Marsh-family-grandpa-marsh-w-purple-blanket.png/revision/latest | 1 |
| Randy Marsh | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | 2 |
| Sharon Marsh | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | 3 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Individual** | Every individual of the world (owl:Thing). What is said about one individual alone is a column of its row: its age, and whether it is asserted to be a Person or a School. Whether it IS a Person or a School is a formula, because the Domain and range rule can conclude it. Everything it is linked to (parents, children, grandchildren, descendants, spouses, friends, schools, students) rolls up here. | — |
| Name | Entspricht Label. | _The individual's name._ |
| Label | Ein definiertes Attribut. | _The name the page shows._ |
| Sort Order | Ein definiertes Attribut. | _Position in the cast._ |
| Reasoning | Ein definiertes Attribut. | _The world this row belongs to._ |
| Portrait | Ein definiertes Attribut. | _The individual's picture._ |
| Portrait Image | Aus dem zugehörigen Portrait übernommen. | _The picture's address._ |
| Portrait Name | Der Display Name des zugehörigen Portrait des Individual. | _Whose picture it is._ |
| Portrait Page | Aus dem zugehörigen Portrait übernommen. | _The page the picture is linked from._ |
| Symmetric is on | Wahr, wenn der zugehörige Reasoning des Individual ist on. | _The Symmetric rule's switch._ |
| Domain Range is on | Wahr, wenn der zugehörige Reasoning des Individual ist on. | _The Domain and range rule's switch._ |
| Subclass is on | Wahr, wenn der zugehörige Reasoning des Individual ist on. | _The Subclass rule's switch._ |
| Is Asserted Person | Wahr, wenn eine leere Zeichenkette. | _Stated: this individual is a Person (her isA Person)._ |
| Is Asserted School | Wahr, wenn eine leere Zeichenkette. | _Stated: this individual is a School (her isA School)._ |
| Is Asserted Student | Wahr, wenn eine leere Zeichenkette. | _Stated: this individual is a Student (her isA Student, a class this rebuild added: a kind of Person)._ |
| Age | Ein definiertes Attribut. | _Stated age (her hasAge)._ |
| Has Age | Wahr, wenn die Age einen Wert hat. | _An age is stated._ |
| Stated Fact Count | Berechnet als die Anzahl der folgenden zutreffenden Bedingungen: das Kennzeichen „Is Asserted Person“ gesetzt ist; das Kennzeichen „Is Asserted Student“ gesetzt ist; das Kennzeichen „Is Asserted School“ gesetzt ist; und das Kennzeichen „Has Age“ gesetzt ist. | _Facts stated on this row itself._ |
| Count of Grade Level Records | Die Anzahl der mit dem Individual verbundenen Grade Level Records. | _How many hasGradeLevel records this individual has, switched on or off._ |
| Latest Grade Level Seq | Der größte Wert von Stated Seq über die mit dem Individual verbundenen Grade Level Records. | _When the latest hasGradeLevel record was stated._ |
| Latest Grade Level Record | Nach Priorität bestimmt: der Individual ID, gefolgt von „|hasGradeLevel|“, gefolgt von der Latest Grade Level Seq, wenn der Count of Grade Level Records größer ist als 0; andernfalls eine leere Zeichenkette. | _Key of the latest hasGradeLevel record._ |
| Has Grade Level | Wahr, wenn der zugehörige Latest Grade Level Record des Individual ist on. | _A hasGradeLevel value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Grade Level Record | Nach Priorität bestimmt: der Latest Grade Level Record, wenn das Kennzeichen „Has Grade Level“ gesetzt ist; andernfalls eine leere Zeichenkette. | _Key of the hasGradeLevel record in effect, when there is one._ |
| Grade Level | Aus dem zugehörigen Current Grade Level Record übernommen. | _The hasGradeLevel value in effect._ |
| Count of Role Records | Die Anzahl der mit dem Individual verbundenen Role Records. | _How many hasRole records this individual has, switched on or off._ |
| Latest Role Seq | Der größte Wert von Stated Seq über die mit dem Individual verbundenen Role Records. | _When the latest hasRole record was stated._ |
| Latest Role Record | Nach Priorität bestimmt: der Individual ID, gefolgt von „|hasRole|“, gefolgt von der Latest Role Seq, wenn der Count of Role Records größer ist als 0; andernfalls eine leere Zeichenkette. | _Key of the latest hasRole record._ |
| Has Role | Wahr, wenn der zugehörige Latest Role Record des Individual ist on. | _A hasRole value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Role Record | Nach Priorität bestimmt: der Latest Role Record, wenn das Kennzeichen „Has Role“ gesetzt ist; andernfalls eine leere Zeichenkette. | _Key of the hasRole record in effect, when there is one._ |
| Role | Aus dem zugehörigen Current Role Record übernommen. | _The hasRole value in effect._ |
| School Count | Die Anzahl der mit dem Individual verbundenen Enrollments. | _Places this individual attends._ |
| Student Count | Die Anzahl der mit dem Individual verbundenen Enrollments. | _Individuals who attend this one._ |
| Has Student Evidence | Wahr, wenn mindestens eines des Folgenden gilt: der School Count größer ist als 0; das Kennzeichen „Has Grade Level“ gesetzt ist; oder das Kennzeichen „Has Role“ gesetzt ist. | _Something is stated that only a Student has: it attends a place, or has a grade level or a role (the domain of attends, hasGradeLevel and hasRole)._ |
| Is Student by Domain | Wahr, wenn alles Folgende gilt: das Kennzeichen „Domain Range is on“ gesetzt ist und das Kennzeichen „Has Student Evidence“ gesetzt ist. | _The Domain and range rule makes this individual a Student._ |
| Is Student | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Asserted Student“ gesetzt ist oder das Kennzeichen „Is Student by Domain“ gesetzt ist. | _Known to be a Student: asserted, or concluded by the Domain and range rule. Not known otherwise (never false)._ |
| Is Student Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Student by Domain“ gesetzt ist und das Kennzeichen „Is Asserted Student“ nicht gesetzt ist. | _Concluded to be a Student, with nobody having stated it._ |
| Is Person by Subclass | Wahr, wenn alles Folgende gilt: das Kennzeichen „Subclass is on“ gesetzt ist und das Kennzeichen „Is Student“ gesetzt ist. | _The Subclass rule makes this individual a Person: it is a Student, and a Student is a kind of Person._ |
| Is Person | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Asserted Person“ gesetzt ist oder das Kennzeichen „Is Person by Subclass“ gesetzt ist. | _Known to be a Person: asserted, or concluded from being a Student by the Subclass rule. Not known otherwise (never false)._ |
| Is Person Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Person by Subclass“ gesetzt ist und das Kennzeichen „Is Asserted Person“ nicht gesetzt ist. | _Concluded to be a Person (by the Subclass rule, from being a Student), with nobody having stated it._ |
| Is School by Range | Wahr, wenn alles Folgende gilt: das Kennzeichen „Domain Range is on“ gesetzt ist und der Student Count größer ist als 0. | _The Domain and range rule makes this individual a School: somebody attends it._ |
| Is School | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Asserted School“ gesetzt ist oder das Kennzeichen „Is School by Range“ gesetzt ist. | _Known to be a School: asserted or concluded. Not known otherwise._ |
| Is School Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is School by Range“ gesetzt ist und das Kennzeichen „Is Asserted School“ nicht gesetzt ist. | _Concluded to be a School, with nobody having stated it._ |
| Classes | Nach Priorität bestimmt: „Person, Student, School“, wenn das Kennzeichen „Is School“ gesetzt ist, andernfalls „Person, Student“, wenn das Kennzeichen „Is Student“ gesetzt ist, andernfalls „Person, School“, wenn das Kennzeichen „Is School“ gesetzt ist, andernfalls „Person“, wenn das Kennzeichen „Is Person“ gesetzt ist; „Student, School“, wenn das Kennzeichen „Is School“ gesetzt ist, andernfalls „Student“, wenn das Kennzeichen „Is Student“ gesetzt ist; „School“, wenn das Kennzeichen „Is School“ gesetzt ist; andernfalls eine leere Zeichenkette. | _What this individual is known to be._ |
| Child Count | Die Anzahl der Parenthoods des Individual, die Parent of Holds sind. | _The is parent of links this individual's card lists: parenthoods in which it is the parent, stated that way, or concluded by the Inverse rule from an is child of._ |
| Parent Count | Die Anzahl der Parenthoods des Individual, die Child of Holds sind. | _The is child of links this individual's card lists: parenthoods in which it is the child, stated that way, or concluded by the Inverse rule from an is parent of. A parenthood stated only as is parent of is not counted here until the Inverse rule is on._ |
| Grandchild Count | Die Anzahl der Grandparenthoods des Individual, die concluded sind. | _Grandchildren the Property chain rule concludes._ |
| Grandparent Count | Die Anzahl der Grandparenthoods des Individual, die concluded sind. | _Grandparents the Property chain rule concludes._ |
| Descendant Count | Die Anzahl der Ancestries des Individual, die halten. | _Everybody this individual is an ancestor of, stated or concluded by the Subproperty and Transitive rules: with both off and nothing stated, nobody._ |
| Ancestor Count | Die Anzahl der Ancestries des Individual, die halten. | _Everybody who is an ancestor of this individual, stated or concluded by the Subproperty and Transitive rules._ |
| Stated Spouse Count | Die Anzahl der mit dem Individual verbundenen Marriages. | _Marriages this individual stated._ |
| Mirrored Spouse Count | Die Anzahl der Marriages des Individual, die Mirror is Concluded sind. | _Marriages stated by the other partner that the Symmetric rule mirrors to this one._ |
| Spouse Count | Berechnet als der Stated Spouse Count plus der Mirrored Spouse Count. | _The is spouse of links this individual's card lists: the marriages it stated, and those stated by the other partner that the Symmetric rule concludes for it._ |
| Stated Friend Count | Die Anzahl der mit dem Individual verbundenen Friendships. | _Friendships this individual stated._ |
| Mirrored Friend Count | Die Anzahl der Friendships des Individual, die Mirror is Concluded sind. | _Friendships stated by the other friend that the Symmetric rule mirrors to this one._ |
| Friend Count | Berechnet als der Stated Friend Count plus der Mirrored Friend Count. | _The is friend of links this individual's card lists: the friendships it stated, and those stated by the other friend that the Symmetric rule concludes for it._ |
| Big School Min Size | Aus dem zugehörigen Reasoning übernommen. | _The town's setting BigSchoolMinSize, from the one Reasoning row._ |
| Is Big School | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is School“ gesetzt ist und der Student Count mindestens die Big School Min Size ist. | _A big school: a school with at least as many students as the town's setting (each who attends it is a Student, by the domain of attends). Open world: TRUE, or not known._ |
| Is Empty Building | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is School“ gesetzt ist und der Student Count 0 ist. | _An empty building: a school nobody attends. Defined by the town from what is stated, so it follows the students, and never stated._ |
| Big School Enrollment Count | Die Anzahl der Enrollments des Individual, die School is Big sind. | _How many big schools this individual attends._ |
| Attends Big School | Wahr, wenn der Big School Enrollment Count größer ist als 0. | _Attends at least one big school._ |
| Is Person and School | Wahr, wenn alles Folgende gilt: mindestens eines des Folgenden gilt: das Kennzeichen „Is Person“ gesetzt ist oder das Kennzeichen „Is Student“ gesetzt ist und das Kennzeichen „Is School“ gesetzt ist. | _A contradiction: nothing is both a person and a school (the classes are disjoint, and a Student is a kind of Person, so a student that is a school counts too)._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Label | Sort Order | Portrait Image ƒ | Portrait Name ƒ | Portrait Page ƒ | Symmetric is on ƒ | Domain Range is on ƒ | Subclass is on ƒ | Is Asserted Person | Is Asserted School | Is Asserted Student | Age | Has Age ƒ | Stated Fact Count ƒ | Count of Grade Level Records ƒ | Latest Grade Level Seq ƒ | Latest Grade Level Record ƒ | Has Grade Level ƒ | Current Grade Level Record ƒ | Grade Level ƒ | Count of Role Records ƒ | Latest Role Seq ƒ | Latest Role Record ƒ | Has Role ƒ | Current Role Record ƒ | Role ƒ | School Count ƒ | Student Count ƒ | Has Student Evidence ƒ | Is Student by Domain ƒ | Is Student ƒ | Is Student Concluded ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Person Concluded ƒ | Is School by Range ƒ | Is School ƒ | Is School Concluded ƒ | Classes ƒ | Child Count ƒ | Parent Count ƒ | Grandchild Count ƒ | Grandparent Count ƒ | Descendant Count ƒ | Ancestor Count ƒ | Stated Spouse Count ƒ | Mirrored Spouse Count ƒ | Spouse Count ƒ | Stated Friend Count ƒ | Mirrored Friend Count ƒ | Friend Count ƒ | Big School Min Size ƒ | Is Big School ƒ | Is Empty Building ƒ | Big School Enrollment Count ƒ | Attends Big School ƒ | Is Person and School ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy | Randy | 2 | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 2 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |
| Stan | Stan | 3 | https://static.wikia.nocookie.net/southpark/images/c/c6/Stan-marsh-0.png/revision/latest | Stan Marsh | https://southpark.fandom.com/wiki/Stan_Marsh | true | true | false | true | false | false | — | false | 1 | 1 | 8 | Stan\|hasGradeLevel\|8 | true | Stan\|hasGradeLevel\|8 | 4 | 1 | 9 | Stan\|hasRole\|9 | true | Stan\|hasRole\|9 | Student | 1 | 0 | true | true | true | true | false | true | — | false | — | — | Person, Student | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 2 | — | — | 1 | true | — |
| Sharon | Sharon | 4 | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Parenthood** | One row per parenthood: a parent and a child. Her ontology states it from either end (isParentOf, isChildOf), so the row says which end stated it, and her Inverse rule is the row read from the other end: nothing more is stored. A person has many children and a child more than one parent, so the link is an entity of its own. | — |
| Name | Berechnet als der Parent Label, gefolgt von „ is parent of “, gefolgt von der Child Label. | _The parenthood in words, from the parent's end._ |
| Reasoning | Ein definiertes Attribut. | _The world this row belongs to._ |
| Parent | Ein definiertes Attribut. | _The parent._ |
| Child | Ein definiertes Attribut. | _The child._ |
| Is Stated As Parent of | Wahr, wenn eine leere Zeichenkette. | _Stated from the parent's end (her isParentOf)._ |
| Is Stated As Child of | Wahr, wenn eine leere Zeichenkette. | _Stated from the child's end (her isChildOf)._ |
| Parent Label | Aus dem zugehörigen Parent übernommen. | _The parent's name._ |
| Child Label | Aus dem zugehörigen Child übernommen. | _The child's name._ |
| Inverse is on | Wahr, wenn der zugehörige Reasoning des Parenthood ist on. | _The Inverse rule's switch._ |
| Symmetric is on | Wahr, wenn der zugehörige Reasoning des Parenthood ist on. | _The Symmetric rule's switch._ |
| Disjoint is on | Wahr, wenn der zugehörige Reasoning des Parenthood ist on. | _The Disjoint rule's switch._ |
| Parent of Holds | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Stated As Parent of“ gesetzt ist oder alles Folgende gilt: das Kennzeichen „Inverse is on“ gesetzt ist und das Kennzeichen „Is Stated As Child of“ gesetzt ist. | _Her isParentOf fact holds: stated, or the Inverse rule reads it from the child's statement._ |
| Child of Holds | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Stated As Child of“ gesetzt ist oder alles Folgende gilt: das Kennzeichen „Inverse is on“ gesetzt ist und das Kennzeichen „Is Stated As Parent of“ gesetzt ist. | _Her isChildOf fact holds: stated, or the Inverse rule reads it from the parent's statement._ |
| Parent of is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Parent of Holds“ gesetzt ist und das Kennzeichen „Is Stated As Parent of“ nicht gesetzt ist. | _isParentOf is a conclusion here: it holds and nobody stated it._ |
| Child of is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Child of Holds“ gesetzt ist und das Kennzeichen „Is Stated As Child of“ nicht gesetzt ist. | _isChildOf is a conclusion here: it holds and nobody stated it._ |
| Parent Child Key | Berechnet als der Parent, gefolgt von „|“, gefolgt von der Child. | _The pair, parent first._ |
| Child Parent Key | Berechnet als der Child, gefolgt von „|“, gefolgt von der Parent. | _The pair, child first._ |
| Spouse As Stated Count | Die Anzahl der mit dem Parenthood verbundenen Marriages. | _Marriages stated from this parent to this child._ |
| Spouse As Mirrored Count | Die Anzahl der mit dem Parenthood verbundenen Marriages. | _Marriages stated from this child to this parent, which the Symmetric rule mirrors._ |
| Parent is Spouse of Child | Wahr, wenn mindestens eines des Folgenden gilt: der Spouse As Stated Count größer ist als 0 oder alles Folgende gilt: das Kennzeichen „Symmetric is on“ gesetzt ist und der Spouse As Mirrored Count größer ist als 0. | _The parent is also the child's spouse: stated, or mirrored by the Symmetric rule._ |
| Is Contradiction | Wahr, wenn alles Folgende gilt: das Kennzeichen „Disjoint is on“ gesetzt ist; das Kennzeichen „Parent of Holds“ gesetzt ist; und das Kennzeichen „Parent is Spouse of Child“ gesetzt ist. | _The Disjoint rule objects: the parent is also the spouse of the same person._ |
| Is Self Link | Wahr, wenn alles Folgende gilt: das Kennzeichen „Parent of Holds“ gesetzt ist und der Parent der Child ist. | _A contradiction: nobody is their own parent (isParentOf is irreflexive)._ |
| Reverse Row Count | Die Anzahl der Parenthoods des Parenthood, die Parent of Holds sind. | _How many parenthoods run the other way between the same two people and hold as parent of._ |
| Is Reversed | Wahr, wenn alles Folgende gilt: das Kennzeichen „Parent of Holds“ gesetzt ist; der Reverse Row Count größer ist als 0; und der Parent nicht der Child ist. | _A contradiction: two people cannot each be the other's parent (isParentOf is asymmetric)._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Is Stated As Parent of | Is Stated As Child of | Parent Label ƒ | Child Label ƒ | Inverse is on ƒ | Symmetric is on ƒ | Disjoint is on ƒ | Parent of Holds ƒ | Child of Holds ƒ | Parent of is Concluded ƒ | Child of is Concluded ƒ | Parent Child Key ƒ | Child Parent Key ƒ | Spouse As Stated Count ƒ | Spouse As Mirrored Count ƒ | Parent is Spouse of Child ƒ | Is Contradiction ƒ | Is Self Link ƒ | Reverse Row Count ƒ | Is Reversed ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is parent of Stan | true | false | Randy | Stan | true | true | false | true | true | — | true | Randy\|Stan | Stan\|Randy | 0 | 0 | false | — | — | 0 | — |
| Randy is parent of Shelly | true | false | Randy | Shelly | true | true | false | true | true | — | true | Randy\|Shelly | Shelly\|Randy | 0 | 0 | false | — | — | 0 | — |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Marriage** | One row per stated isSpouseOf fact. A marriage has no direction: her Symmetric rule is the same row read from its second partner's end, a conclusion unless that partner stated it too. | — |
| Name | Berechnet als der Partner a Label, gefolgt von „ is spouse of “, gefolgt von der Partner B Label. | _The stated fact in words._ |
| Reasoning | Ein definiertes Attribut. | _The world this row belongs to._ |
| Partner a | Ein definiertes Attribut. | _Who stated it (the subject of isSpouseOf)._ |
| Partner B | Ein definiertes Attribut. | _The other one (the object of isSpouseOf)._ |
| Partner a Label | Aus dem zugehörigen Partner a übernommen. | _The first one's name._ |
| Partner B Label | Aus dem zugehörigen Partner B übernommen. | _The other one's name._ |
| Symmetric is on | Wahr, wenn der zugehörige Reasoning der Marriage ist on. | _The Symmetric rule's switch._ |
| Pair Key | Berechnet als der Partner a, gefolgt von „|“, gefolgt von der Partner B. | _The pair as stated._ |
| Reverse Key | Berechnet als der Partner B, gefolgt von „|“, gefolgt von der Partner a. | _The same pair from the other end._ |
| Reverse Stated Count | Die Anzahl der mit der Marriage verbundenen Marriages. | _Rows stating the same link from the other end._ |
| Reverse is Stated | Wahr, wenn der Reverse Stated Count größer ist als 0. | _The other one stated it too._ |
| Mirror is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Symmetric is on“ gesetzt ist und das Kennzeichen „Reverse is Stated“ nicht gesetzt ist. | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | Wahr, wenn der Partner a der Partner B ist. | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Partner a Label ƒ | Partner B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Randy is spouse of Sharon | Randy | Sharon | true | Randy\|Sharon | Sharon\|Randy | 0 | false | true | — |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Friendship** | One row per stated isFriendOf fact, read both ways by the Symmetric rule, like a marriage. | — |
| Name | Berechnet als der Friend a Label, gefolgt von „ is friend of “, gefolgt von der Friend B Label. | _The stated fact in words._ |
| Reasoning | Ein definiertes Attribut. | _The world this row belongs to._ |
| Friend a | Ein definiertes Attribut. | _Who stated it (the subject of isFriendOf)._ |
| Friend B | Ein definiertes Attribut. | _The other one (the object of isFriendOf)._ |
| Friend a Label | Aus dem zugehörigen Friend a übernommen. | _The first one's name._ |
| Friend B Label | Aus dem zugehörigen Friend B übernommen. | _The other one's name._ |
| Symmetric is on | Wahr, wenn der zugehörige Reasoning des Friendship ist on. | _The Symmetric rule's switch._ |
| Pair Key | Berechnet als der Friend a, gefolgt von „|“, gefolgt von der Friend B. | _The pair as stated._ |
| Reverse Key | Berechnet als der Friend B, gefolgt von „|“, gefolgt von der Friend a. | _The same pair from the other end._ |
| Reverse Stated Count | Die Anzahl der mit dem Friendship verbundenen Friendships. | _Rows stating the same link from the other end._ |
| Reverse is Stated | Wahr, wenn der Reverse Stated Count größer ist als 0. | _The other one stated it too._ |
| Mirror is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Symmetric is on“ gesetzt ist und das Kennzeichen „Reverse is Stated“ nicht gesetzt ist. | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | Wahr, wenn der Friend a der Friend B ist. | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Friend a Label ƒ | Friend B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Stan is friend of Kyle | Stan | Kyle | true | Stan\|Kyle | Kyle\|Stan | 0 | false | true | — |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Enrollment** | One row per stated attends fact: who attends which place. Her Domain and range rule reads both ends: the one who attends is a Person, the place attended is a School. | — |
| Name | Berechnet als der Student Label, gefolgt von „ attends “, gefolgt von der School Label. | _The stated fact in words._ |
| Reasoning | Ein definiertes Attribut. | _The world this row belongs to._ |
| Student | Ein definiertes Attribut. | _Who attends._ |
| School | Ein definiertes Attribut. | _The place attended._ |
| Student Label | Aus dem zugehörigen Student übernommen. | _The student's name._ |
| School Label | Aus dem zugehörigen School übernommen. | _The place's name._ |
| School is Big | Wahr, wenn der zugehörige School des Enrollment ist ein Big School. | _Whether the school attended is a big school._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Student Label ƒ | School Label ƒ | School is Big ƒ |
|---|---|---|---|
| Stan attends South Park Elementary | Stan | South Park Elementary | true |
| Kyle attends South Park Elementary | Kyle | South Park Elementary | true |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Grandparenthood** | Her Property chain rule (a parent of a parent is a grandparent), as rows: every ordered pair of parenthoods is a candidate, and it holds when both parenthoods hold and the first one's child is the second one's parent. A formula cannot add a row, so the candidates are rows; which of them hold is computed. Two paths between the same two people are one conclusion. | — |
| Name | Nach Priorität bestimmt: der Grandparent Label, gefolgt von „ is grandparent of “, gefolgt von der Grandchild Label, wenn das Kennzeichen „Links“ gesetzt ist; andernfalls „(“, gefolgt von der Upper Link, gefolgt von „ does not lead to “, gefolgt von der Lower Link, gefolgt von „)“. | _The grandparenthood in words, or why this pair is none._ |
| Reasoning | Ein definiertes Attribut. | _The world this row belongs to._ |
| Upper Link | Ein definiertes Attribut. | _The parenthood nearer the grandparent._ |
| Lower Link | Ein definiertes Attribut. | _The parenthood nearer the grandchild._ |
| Path Number | Ein definiertes Attribut. | _A number of its own for each candidate, to tell two paths between the same two people apart._ |
| Grandparent | Aus dem zugehörigen Upper Link übernommen. | _The upper parenthood's parent._ |
| Upper Child | Aus dem zugehörigen Upper Link übernommen. | _The upper parenthood's child._ |
| Lower Parent | Aus dem zugehörigen Lower Link übernommen. | _The lower parenthood's parent._ |
| Grandchild | Aus dem zugehörigen Lower Link übernommen. | _The lower parenthood's child._ |
| Grandparent Label | Aus dem zugehörigen Upper Link übernommen. | _The grandparent's name._ |
| Grandchild Label | Aus dem zugehörigen Lower Link übernommen. | _The grandchild's name._ |
| Upper Holds | Wahr, wenn der zugehörige Upper Link des Grandparenthood ist Parent of Holds. | _The upper isParentOf fact holds._ |
| Lower Holds | Wahr, wenn der zugehörige Lower Link des Grandparenthood ist Parent of Holds. | _The lower isParentOf fact holds._ |
| Links | Wahr, wenn alles Folgende gilt: der Upper Child der Lower Parent ist und der Grandparent nicht der Grandchild ist. | _The two parenthoods meet in one person, and lead from one person to another._ |
| Chain is on | Wahr, wenn der zugehörige Reasoning des Grandparenthood ist on. | _The Property chain rule's switch._ |
| Grandparent is Defined | Wahr, wenn der zugehörige Reasoning des Grandparenthood ist defined. | _Whether isGrandparentOf is in the town's ontology._ |
| Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Links“ gesetzt ist; das Kennzeichen „Chain is on“ gesetzt ist; das Kennzeichen „Grandparent is Defined“ gesetzt ist; das Kennzeichen „Upper Holds“ gesetzt ist; und das Kennzeichen „Lower Holds“ gesetzt ist. | _This path makes a grandparent: the rule is on, grandparent is in the ontology, both parenthoods hold and they meet._ |
| Holds Unit | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Holds“ gesetzt ist; andernfalls 0. | _1 when the path holds._ |
| Pair Key | Nach Priorität bestimmt: der Grandparent, gefolgt von „|isGrandparentOf|“, gefolgt von der Grandchild, wenn das Kennzeichen „Links“ gesetzt ist; andernfalls eine leere Zeichenkette. | _Her isGrandparentOf fact this path would conclude._ |
| First Holding Path | Der kleinste Wert von Path Number über die Grandparenthoods des Grandparenthood, die Unit halten. | _The lowest-numbered path that holds between the same two people._ |
| Is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist und der Path Number der First Holding Path ist. | _The grandparenthood as one conclusion: this path holds and is the first that does._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Path Number | Grandparent ƒ | Upper Child ƒ | Lower Parent ƒ | Grandchild ƒ | Grandparent Label ƒ | Grandchild Label ƒ | Upper Holds ƒ | Lower Holds ƒ | Links ƒ | Chain is on ƒ | Grandparent is Defined ƒ | Holds ƒ | Holds Unit ƒ | Pair Key ƒ | First Holding Path ƒ | Is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| (Randy\|isParentOf\|Stan does not lead to Randy\|isParentOf\|Shelly) | 2 | Randy | Stan | Randy | Shelly | Randy | Shelly | true | true | false | false | false | — | 0 | — | 0 | — |
| (Randy\|isParentOf\|Shelly does not lead to Randy\|isParentOf\|Stan) | 3 | Randy | Shelly | Randy | Stan | Randy | Stan | true | true | false | false | false | — | 0 | — | 0 | — |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Ancestry** | Her fact isAncestorOf, which this rebuild added: one candidate row for every ordered pair of individuals (a formula cannot add a row). The pair holds when somebody stated it (IsStated), when the Subproperty rule is on and the first is known to be the second's parent, or when the Transitive rule joins two ancestries that meet (AncestryPaths). The Transitive rule is applied in three rounds, each doubling the reach, and Reasoning.IsComplete says whether a fourth would add anything. A closure field would say the same in one line, but its edges would have to be the parenthoods that hold, which is computed, and a workbook cannot close over a computed column. | — |
| Name | Berechnet als der Ancestor Label, gefolgt von „ is ancestor of “, gefolgt von der Descendant Label. | _The ancestry in words._ |
| Reasoning | Ein definiertes Attribut. | _The world this row belongs to._ |
| Ancestor | Ein definiertes Attribut. | _The one who would be the ancestor._ |
| Descendant | Ein definiertes Attribut. | _The one who would be the descendant._ |
| Pair Number | Ein definiertes Attribut. | _A number of its own for each candidate._ |
| Is Stated | Wahr, wenn eine leere Zeichenkette. | _Her fact isAncestorOf, stated outright. Nobody has to state one: the Subproperty and Transitive rules conclude them._ |
| Ancestor Label | Aus dem zugehörigen Ancestor übernommen. | _The ancestor's name._ |
| Descendant Label | Aus dem zugehörigen Descendant übernommen. | _The descendant's name._ |
| Subproperty is on | Wahr, wenn der zugehörige Reasoning des Ancestry ist on. | _The Subproperty rule's switch._ |
| Ancestor is Defined | Wahr, wenn der zugehörige Reasoning des Ancestry ist defined. | _Whether isAncestorOf is in the town's ontology._ |
| Pair Key | Berechnet als der Ancestor, gefolgt von „|“, gefolgt von der Descendant. | _The pair as a parenthood names it: ancestor\|descendant._ |
| Holding Parenthood Count | Die Anzahl der Parenthoods des Ancestry, die Parent of Holds sind. | _Parenthoods between the two that hold as parent-of: stated from the parent's end, or from the child's with the Inverse rule on._ |
| Follows From Parenthood | Wahr, wenn alles Folgende gilt: das Kennzeichen „Subproperty is on“ gesetzt ist; das Kennzeichen „Ancestor is Defined“ gesetzt ist; und der Holding Parenthood Count größer ist als 0. | _The Subproperty rule: a parent is also an ancestor. True when the rule is on, ancestor is in the ontology and the first is known to be the second's parent._ |
| Holds Directly | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Stated“ gesetzt ist oder das Kennzeichen „Follows From Parenthood“ gesetzt ist. | _TRUE when the ancestry is stated or follows from a parenthood: what the Transitive rule starts from. TRUE or not known, never FALSE._ |
| Count of Paths in Round1 | Die Gesamtsumme von Fires in Round1 Unit über die mit dem Ancestry verbundenen Ancestry Paths. | _Paths that conclude this ancestry in the first round._ |
| Holds After Round1 | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Holds Directly“ gesetzt ist oder der Count of Paths in Round1 größer ist als 0. | _TRUE when the ancestry holds by the end of the first round: every line of up to 2 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round2 | Die Gesamtsumme von Fires in Round2 Unit über die mit dem Ancestry verbundenen Ancestry Paths. | _Paths that conclude this ancestry in the second round._ |
| Holds After Round2 | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Holds After Round1“ gesetzt ist oder der Count of Paths in Round2 größer ist als 0. | _TRUE when the ancestry holds by the end of the second round: every line of up to 4 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round3 | Die Gesamtsumme von Fires in Round3 Unit über die mit dem Ancestry verbundenen Ancestry Paths. | _Paths that conclude this ancestry in the third round._ |
| Holds After Round3 | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Holds After Round2“ gesetzt ist oder der Count of Paths in Round3 größer ist als 0. | _TRUE when the ancestry holds by the end of the third round: every line of up to 8 links. TRUE or not known, never FALSE._ |
| Holds | Wahr, wenn das Kennzeichen „Holds After Round3“ gesetzt ist. | _Her fact isAncestorOf: TRUE when stated, or concluded by the Subproperty or the Transitive rule. TRUE or not known, never FALSE._ |
| Is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when the ancestry holds and nobody stated it._ |
| Is Concluded From Parenthood | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Concluded“ gesetzt ist und das Kennzeichen „Follows From Parenthood“ gesetzt ist. | _A conclusion of the Subproperty rule: the ancestor is the descendant's parent._ |
| Is Concluded Through Others | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Concluded“ gesetzt ist und das Kennzeichen „Follows From Parenthood“ nicht gesetzt ist. | _A conclusion of the Transitive rule: an ancestor of an ancestor._ |
| Count of Pending Paths | Die Gesamtsumme von Pending Unit über die mit dem Ancestry verbundenen Ancestry Paths. | _Paths whose two halves hold while this ancestry does not: what a further round would conclude._ |
| Is Pending | Wahr, wenn der Count of Pending Paths größer ist als 0. | _True when the Transitive rule concludes this ancestry and three rounds did not reach it._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Pair Number | Is Stated | Ancestor Label ƒ | Descendant Label ƒ | Subproperty is on ƒ | Ancestor is Defined ƒ | Pair Key ƒ | Holding Parenthood Count ƒ | Follows From Parenthood ƒ | Holds Directly ƒ | Count of Paths in Round1 ƒ | Holds After Round1 ƒ | Count of Paths in Round2 ƒ | Holds After Round2 ƒ | Count of Paths in Round3 ƒ | Holds After Round3 ƒ | Holds ƒ | Is Concluded ƒ | Is Concluded From Parenthood ƒ | Is Concluded Through Others ƒ | Count of Pending Paths ƒ | Is Pending ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Stan | 2 | false | Randy | Stan | false | false | Randy\|Stan | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Sharon | 3 | false | Randy | Sharon | false | false | Randy\|Sharon | 0 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Shelly | 4 | false | Randy | Shelly | false | false | Randy\|Shelly | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Ancestry Path** | Her Transitive rule (an ancestor of an ancestor is an ancestor), as rows: two ancestries that meet in the middle are a candidate for the ancestry they make up. Each round reads what held after the round before, so the reach doubles: two links after the first, four after the second, up to 8 after the third. A path whose halves hold while its whole does not is pending, and Reasoning counts those. | — |
| Name | Berechnet als der Ancestor Label, gefolgt von „ is ancestor of “, gefolgt von der Descendant Label, gefolgt von „ through “, gefolgt von der Middle Label. | _The path in words._ |
| Reasoning | Ein definiertes Attribut. | _The world this row belongs to._ |
| Upper | Ein definiertes Attribut. | _The ancestry nearer the ancestor: from the ancestor to the one in the middle._ |
| Lower | Ein definiertes Attribut. | _The ancestry nearer the descendant: from the one in the middle to the descendant._ |
| Whole | Ein definiertes Attribut. | _The ancestry the two make up: from the upper one's ancestor to the lower one's descendant._ |
| Path Number | Ein definiertes Attribut. | _A number of its own for each candidate._ |
| Ancestor Label | Aus dem zugehörigen Upper übernommen. | _The ancestor's name._ |
| Middle Label | Der Descendant Label des zugehörigen Upper des Ancestry Path. | _The name of the one in the middle._ |
| Descendant Label | Aus dem zugehörigen Lower übernommen. | _The descendant's name._ |
| Transitive is on | Wahr, wenn der zugehörige Reasoning des Ancestry Path ist on. | _The Transitive rule's switch._ |
| Upper Holds Directly | Wahr, wenn der zugehörige Upper des Ancestry Path ist Holds Directly. | _Whether the upper ancestry holds before the first round._ |
| Lower Holds Directly | Wahr, wenn der zugehörige Lower des Ancestry Path ist Holds Directly. | _Whether the lower ancestry holds before the first round._ |
| Upper Holds After Round1 | Wahr, wenn der zugehörige Upper des Ancestry Path ist Holds After Round1. | _Whether the upper ancestry holds after the first round._ |
| Lower Holds After Round1 | Wahr, wenn der zugehörige Lower des Ancestry Path ist Holds After Round1. | _Whether the lower ancestry holds after the first round._ |
| Upper Holds After Round2 | Wahr, wenn der zugehörige Upper des Ancestry Path ist Holds After Round2. | _Whether the upper ancestry holds after the second round._ |
| Lower Holds After Round2 | Wahr, wenn der zugehörige Lower des Ancestry Path ist Holds After Round2. | _Whether the lower ancestry holds after the second round._ |
| Upper Holds | Wahr, wenn der zugehörige Upper des Ancestry Path ist Holds. | _Whether the upper ancestry holds._ |
| Lower Holds | Wahr, wenn der zugehörige Lower des Ancestry Path ist Holds. | _Whether the lower ancestry holds._ |
| Whole Holds | Wahr, wenn der zugehörige Whole des Ancestry Path ist Holds. | _Whether the ancestry the two make up holds._ |
| Fires in Round1 Unit | Nach Priorität bestimmt: 1, wenn alles Folgende gilt: das Kennzeichen „Transitive is on“ gesetzt ist; das Kennzeichen „Upper Holds Directly“ gesetzt ist; und das Kennzeichen „Lower Holds Directly“ gesetzt ist; andernfalls 0. | _1 when the Transitive rule is on and both halves hold going into the first round._ |
| Fires in Round2 Unit | Nach Priorität bestimmt: 1, wenn alles Folgende gilt: das Kennzeichen „Transitive is on“ gesetzt ist; das Kennzeichen „Upper Holds After Round1“ gesetzt ist; und das Kennzeichen „Lower Holds After Round1“ gesetzt ist; andernfalls 0. | _1 when the Transitive rule is on and both halves hold going into the second round._ |
| Fires in Round3 Unit | Nach Priorität bestimmt: 1, wenn alles Folgende gilt: das Kennzeichen „Transitive is on“ gesetzt ist; das Kennzeichen „Upper Holds After Round2“ gesetzt ist; und das Kennzeichen „Lower Holds After Round2“ gesetzt ist; andernfalls 0. | _1 when the Transitive rule is on and both halves hold going into the third round._ |
| Pending Unit | Nach Priorität bestimmt: 1, wenn alles Folgende gilt: das Kennzeichen „Transitive is on“ gesetzt ist; das Kennzeichen „Upper Holds“ gesetzt ist; das Kennzeichen „Lower Holds“ gesetzt ist; und das Kennzeichen „Whole Holds“ nicht gesetzt ist; andernfalls 0. | _1 when the Transitive rule is on and both halves hold, and the whole does not: three rounds were not enough to reach it._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Path Number | Ancestor Label ƒ | Middle Label ƒ | Descendant Label ƒ | Transitive is on ƒ | Upper Holds Directly ƒ | Lower Holds Directly ƒ | Upper Holds After Round1 ƒ | Lower Holds After Round1 ƒ | Upper Holds After Round2 ƒ | Lower Holds After Round2 ƒ | Upper Holds ƒ | Lower Holds ƒ | Whole Holds ƒ | Fires in Round1 Unit ƒ | Fires in Round2 Unit ƒ | Fires in Round3 Unit ƒ | Pending Unit ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Sharon through Stan | 7 | Randy | Stan | Sharon | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Shelly through Stan | 8 | Randy | Stan | Shelly | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Kyle through Stan | 9 | Randy | Stan | Kyle | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Grade Level Record** | Every grade level stated for an individual, kept when a later one replaces it: her page keeps one current grade. Which one is in effect is time (which was stated last); a record can also be switched off. | — |
| Name | Berechnet als der Individual Label, gefolgt von „ has grade level “, gefolgt von der Grade Level. | _The stated fact in words._ |
| Reasoning | Ein definiertes Attribut. | _The world this row belongs to._ |
| Individual | Ein definiertes Attribut. | _Whose record this is._ |
| Individual Label | Aus dem zugehörigen Individual übernommen. | _The individual's name._ |
| Grade Level | Ein definiertes Attribut. | _The value stated._ |
| Stated Seq | Ein definiertes Attribut. | _When it was stated: a later statement has a higher number._ |
| Is on | Wahr, wenn eine leere Zeichenkette. | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | Der Latest Grade Level Seq des zugehörigen Individual des Grade Level Record. | _When the individual's latest record of this kind was stated._ |
| Is Current | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is on“ gesetzt ist und der Stated Seq der Individual Latest Seq ist. | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Individual Label ƒ | Grade Level | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has grade level 4 | Stan | 4 | 8 | true | 8 | true |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Role Record** | Every role stated for an individual; the latest one stated is in effect, like a grade level. | — |
| Name | Berechnet als der Individual Label, gefolgt von „ has role “, gefolgt von die Role. | _The stated fact in words._ |
| Reasoning | Ein definiertes Attribut. | _The world this row belongs to._ |
| Individual | Ein definiertes Attribut. | _Whose record this is._ |
| Individual Label | Aus dem zugehörigen Individual übernommen. | _The individual's name._ |
| Role | Ein definiertes Attribut. | _The value stated._ |
| Stated Seq | Ein definiertes Attribut. | _When it was stated: a later statement has a higher number._ |
| Is on | Wahr, wenn eine leere Zeichenkette. | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | Der Latest Role Seq des zugehörigen Individual des Role Record. | _When the individual's latest record of this kind was stated._ |
| Is Current | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is on“ gesetzt ist und der Stated Seq der Individual Latest Seq ist. | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Individual Label ƒ | Role | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has role Student | Stan | Student | 9 | true | 9 | true |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Other Fact** | Stated facts of her ontology that this model has no table or column for: a property nobody has modelled yet, a second age, a fact about a class. They are carried word for word, counted as stated, and go back to her ontology unchanged; no rule here reads them. Give a property a column or a table (and a FactPatterns row) and its facts move there. | — |
| Name | Berechnet als der Subject, gefolgt von ein Leerzeichen, gefolgt von der Property, gefolgt von ein Leerzeichen, gefolgt von der Object Text. | _The stated fact, in her ontology's own terms._ |
| Reasoning | Ein definiertes Attribut. | _The world this row belongs to._ |
| Subject | Ein definiertes Attribut. | _The subject's key in her ontology._ |
| Property | Ein definiertes Attribut. | _The property's key in her ontology._ |
| Object Text | Ein definiertes Attribut. | _The object's key, or the value._ |
| Stated Seq | Ein definiertes Attribut. | _When it was stated._ |
| Symmetric is on | Wahr, wenn der zugehörige Reasoning des Other Fact ist on. | _The Symmetric rule's switch._ |
| Property is Symmetric | Wahr, wenn der zugehörige Property des Other Fact ist ein Symmetric. | _Whether the fact's property is symmetric._ |
| Property is Individual | Wahr, wenn der zugehörige Property des Other Fact ist ein Individual. | _Whether the fact's property takes individuals as its values (a link) and not a text or a number._ |
| Pair Key | Berechnet als der Property, gefolgt von „|“, gefolgt von der Subject, gefolgt von „|“, gefolgt von der Object Text. | _The fact as one text: its property, its subject and its object._ |
| Reverse Key | Berechnet als der Property, gefolgt von „|“, gefolgt von der Object Text, gefolgt von „|“, gefolgt von der Subject. | _The same fact read from the other end._ |
| Reverse Stated Count | Die Anzahl der mit dem Other Fact verbundenen Other Facts. | _Facts stating the same link from the other end._ |
| Reverse is Stated | Wahr, wenn der Reverse Stated Count größer ist als 0. | _The other end states it too._ |
| Mirror is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Symmetric is on“ gesetzt ist; das Kennzeichen „Property is Symmetric“ gesetzt ist; das Kennzeichen „Property is Individual“ gesetzt ist; und das Kennzeichen „Reverse is Stated“ nicht gesetzt ist. | _The mirrored fact is a conclusion: the property is a symmetric link, the Symmetric rule is on and the other end did not state it._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Subject | Property | Object Text | Stated Seq | Symmetric is on ƒ | Property is Symmetric ƒ | Property is Individual ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Shelly isJuggler true | Shelly | isJuggler | true | 13 | true | false | — | isJuggler\|Shelly\|true | isJuggler\|true\|Shelly | 0 | false | — |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Other Property** | Her properties that no FactPatterns row gives a table or a column: a property added in her ontology or its concept form (favoriteColor, say). Each is a row here, as her Properties table has it, so this model can say whatever her ontology can; the values stated with it are OtherFacts. The rows follow her ontology (it is where a property is added, renamed or removed). Give a property a column or a table and a FactPatterns row, and it leaves this table. | — |
| Name | Entspricht Label. | _The property, as the page words it._ |
| Reasoning | Ein definiertes Attribut. | _The world this row belongs to._ |
| Label | Ein definiertes Attribut. | _How the page words the property._ |
| Property Kind | Ein definiertes Attribut. | _datatype (its value is a value, such as a colour) or object (its value is another individual)._ |
| Datatype | Ein definiertes Attribut. | _The kind of value a datatype property takes, as her ontology says it (xsd:string)._ |
| Domain Class | Ein definiertes Attribut. | _The class of what the property is about, if her ontology says one._ |
| Range Class | Ein definiertes Attribut. | _The class of the individual an object property points at, if her ontology says one._ |
| Has One Current Value | Wahr, wenn eine leere Zeichenkette. | _Her ontology keeps one current value of the property per individual._ |
| Is Symmetric | Wahr, wenn eine leere Zeichenkette. | _Whether the property is symmetric in her ontology: with the Symmetric rule on, a fact stated one way is concluded the other (OtherFacts MirrorIsConcluded)._ |
| Sort Order | Ein definiertes Attribut. | _Position among her properties._ |
| Value is Individual | Wahr, wenn der Property Kind „object“ ist. | _Its values are individuals of the town (an object property), not values such as a colour._ |
| Count of Stated Facts | Die Anzahl der mit dem Other Property verbundenen Other Facts. | _Stated facts that use the property._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Label | Property Kind | Datatype | Domain Class | Range Class | Has One Current Value | Is Symmetric | Sort Order | Value is Individual ƒ | Count of Stated Facts ƒ |
|---|---|---|---|---|---|---|---|---|---|---|
| has favorite color | has favorite color | datatype | xsd:string | Person | — | true | false | 12 | — | 0 |
| has address | has address | datatype | xsd:string | Person | — | true | false | 13 | — | 0 |
| is juggler | is juggler | datatype | xsd:boolean | Person | — | true | false | 14 | — | 1 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Property Definition** | Each property a fact can be stated with, and whether it is part of the town's ontology now. | — |
| Name | Entspricht Label. | _The property, as the page words it._ |
| Reasoning | Ein definiertes Attribut. | _The world this row belongs to._ |
| Label | Ein definiertes Attribut. | _How the page words the property._ |
| Is Defined | Wahr, wenn eine leere Zeichenkette. | _The property is part of the town's ontology. Switched off, its facts are kept in her ontology but none is in effect, so the town holds none of them and the pages do not offer it._ |
| Grandparent Defined Unit | Nach Priorität bestimmt: 1, wenn alles Folgende gilt: das Kennzeichen „Is Defined“ gesetzt ist und der Property Definition ID „isGrandparentOf“ ist; andernfalls 0. | _1 when this row is isGrandparentOf and it is in the town's ontology._ |
| Ancestor Defined Unit | Nach Priorität bestimmt: 1, wenn alles Folgende gilt: das Kennzeichen „Is Defined“ gesetzt ist und der Property Definition ID „isAncestorOf“ ist; andernfalls 0. | _1 when this row is isAncestorOf and it is in the town's ontology._ |
| Pick Group | Ein definiertes Attribut. | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Sort Order | Ein definiertes Attribut. | _Position among her properties._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Label | Is Defined | Grandparent Defined Unit ƒ | Ancestor Defined Unit ƒ | Pick Group | Sort Order |
|---|---|---|---|---|---|---|
| is parent of | is parent of | true | 0 | 0 | family | 1 |
| is child of | is child of | true | 0 | 0 | family | 2 |
| is spouse of | is spouse of | true | 0 | 0 | family | 3 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Pick Group** | The groups the town's pop-up sorts its picks into (a relationship, a rule and a defined class each belong to one, by their PickGroup): a new group is a row. A pick with no group (a property an AI just added) lands in Other. | — |
| Name | Entspricht Label. | _The group, as the page words it._ |
| Label | Ein definiertes Attribut. | _How the pop-up words the group._ |
| Description | Ein definiertes Attribut. | _What the group is about, in plain words: the hover over its heading._ |
| Sort Order | Ein definiertes Attribut. | _Position of the group in the pop-up._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Family | Family | Who is whose: parents, children, spouses, and what follows down the generations. | 1 |
| Friends and siblings | Friends and siblings | Links that hold both ways: who plays with whom, who fights whom. | 2 |
| School | School | Who attends where, what that makes somebody (a Student) and somewhere (a School), and what a school is that the town works out. | 3 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Pick Link** | Connections between picks that no axiom column states (a class the closed world defines, the classes a rule produces); the others are read from ERBTables axioms and ERBFields OWL definitions, never stored here. | — |
| Name | Entspricht Pick Link ID. | _The connection's key._ |
| From Pick | Ein definiertes Attribut. | _A FactPatterns id (rule:domain, defined:isA:BigSchool), a PropertyDefinitions id (attends) or a class name (Student, School)._ |
| Relation | Ein definiertes Attribut. | _produces (a rule makes a class), reads (a class reads another class), counts (a class counts the rows of a relationship), needs (it cannot work without the other: ticking it switches the other on)._ |
| To Pick | Ein definiertes Attribut. | _The other end of the connection._ |
| Is Required | Wahr, wenn eine leere Zeichenkette. | _True when FromPick cannot work without ToPick: ticking FromPick switches ToPick on, and ToPick cannot be switched off while FromPick is on._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | From Pick | Relation | To Pick | Is Required |
|---|---|---|---|---|
| rule:domain\|produces\|Student | rule:domain | produces | Student | false |
| rule:domain\|produces\|School | rule:domain | produces | School | false |
| defined:isA:EmptyBuilding\|counts\|attends | defined:isA:EmptyBuilding | counts | attends | true |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Street Feature** | Everything the street can draw, one row each; whether it does now is the field of the one world row the row's SwitchField names. The street shows what it is given: it knows how to draw friends playing, a juggler, siblings fighting, a favorite color, an address, a student's cap, a big school with its bus, an empty school, and nothing of what gives somebody a sibling or makes them a juggler. A row switched off makes the street skip that drawing (the town still holds the fact), so the street can be shown with few of its features or all. The switches are the town's: an unsaved change, part of every version, and a template or a reset brings version 1's. | — |
| Name | Entspricht Label. | _The drawing, as the page words it._ |
| Reasoning | Ein definiertes Attribut. | _The world this row belongs to._ |
| Label | Ein definiertes Attribut. | _How the page words the drawing._ |
| Description | Ein definiertes Attribut. | _What the street draws, in plain words, and which fact of the town it reads: the hover over the drawing's switch._ |
| Street Feature Group | Ein definiertes Attribut. | _The heading this feature is listed under in the street's settings (a StreetFeatureGroups row). Blank: listed under Other._ |
| Switch Field | Ein definiertes Attribut. | _The field of the one world row (Reasoning, and the ontology's Graphs row field of the same name) that says whether the street draws this feature. A feature is off only when that field is false._ |
| Sort Order | Ein definiertes Attribut. | _Position in the list._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Label | Description | Switch Field | Sort Order |
|---|---|---|---|---|
| Friends play at the park | Friends play at the park | Friends (is friend of, both ways) go to the park every afternoon, school or not, and play there together until it is time to go home. Reads the Friendships. | StreetFriendsPlayIsOn | 1 |
| A juggler juggles | A juggler juggles | Whoever is a juggler (is juggler: true) goes to the spot beside the park in a clown hat and juggles three balls, and ignores their friends. Off, they are a person like any other and play with their friends. | StreetJugglerIsOn | 2 |
| Siblings fight at night | Siblings fight at night | Two people of whom is sibling of is said (from either end) who live in one house fight each night: they shake in a cloud of dust and stars. Reads is sibling of. | StreetSiblingFightsIsOn | 3 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Street Feature Group** | The headings the street's settings group its features under. A catalog: which features are on is said by the world row (each feature's SwitchField). | — |
| Name | Entspricht Label. | _The group's name._ |
| Label | Ein definiertes Attribut. | _The group's heading in the street's settings._ |
| Description | Ein definiertes Attribut. | _What the group's features have in common: the hover of its heading._ |
| Sort Order | Ein definiertes Attribut. | _Order of the groups in the street's settings._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Out and about | Out and about | What people do on the street: play, juggle, fight. | 1 |
| Who they are | Who they are | What a person's picture and house say about them: a color, an address, a cap. | 2 |
| Schools | Schools | Whether children go to school, and how schools are drawn: big, with a bus, or empty. | 3 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Fact Pattern** | Where each kind of fact of her ontology lives in this model, and where each of her conclusions shows. This is the contract the two rulebooks are kept level by: tools/ontology-to-sdlaf.mjs fills this model's rows from her stated facts, tools/sdlaf-to-ontology.mjs states this model's rows as her facts, and a test holds the two to the same conclusions. Kinds: things (the table of individuals: its Label, SortOrder and Portrait are the thing's), portraits (the pictures, the same rows in both), class (an asserted class is a yes/no column), attribute (a value is a column), record (each statement is a row, the latest in effect), link (a row between two individuals; a flag when one table holds two properties, and when the table's rows are candidates: the flag then says which candidate is stated), other (carried word for word), properties (her properties no pattern names, as rows, so the model can say whatever her ontology can: its ObjectField words the property, its FlagField says its values are individuals), pairs (candidate rows: every ordered pair of another table's rows; with StartField and EndField, only two rows that meet, the first one's end being the second one's start; with WholeField, only where the source table has the row running from the first one's start to the second one's end, which the candidate then links to), lineage (the link the family tree is drawn by: its subject stands a generation above its object), conclusion and contradiction (the computed flag that says so), pending (a count of conclusions the rounds did not reach), switch (a rule's switch), total (a count of the whole town), setting (a value of the world row the rules read; ObjectField names the field, which the ontology's world row has under the same name), street (a setting of the street's picture, held the same way), features (the catalog of what the street can draw: its FlagField names the column that holds each row's switch, a field of the world row), featureGroups, groups and pickLinks (the catalogs the pages group and relate the picks by), defined (a class the model works out; SwitchField is its switch on the world row), definitions (her properties as rows). A conclusion or a contradiction also names the rule that answers for it and the count that rolls it up. | — |
| Name | Entspricht Fact Pattern ID. | _The pattern's key._ |
| Kind | Ein definiertes Attribut. | _things, portraits, class, attribute, record, link, other, properties, definitions, pairs, lineage, conclusion, contradiction, defined, pending, switch, total, setting, street, features, featureGroups, groups or pickLinks._ |
| Property | Ein definiertes Attribut. | _Her property (or, for a switch, her rule; for a contradiction, the two properties that exclude each other)._ |
| Object Class | Ein definiertes Attribut. | _For isA: the class._ |
| Wording | Ein definiertes Attribut. | _The fact in words, between subject and object._ |
| Inverse Wording | Ein definiertes Attribut. | _How the fact reads from its object's side, for a card that lists it there (South Park Elementary: is attended by Stan). Blank: the object's card does not list it._ |
| Table Name | Ein definiertes Attribut. | _The table of this model that holds it._ |
| Subject Field | Ein definiertes Attribut. | _The field holding the fact's subject. Blank: the row itself is the subject._ |
| Object Field | Ein definiertes Attribut. | _The field holding the fact's object or value._ |
| Flag Field | Ein definiertes Attribut. | _The yes/no field that says the fact is stated (class, link), switched on (record), concluded (conclusion) or contradicted (contradiction). Blank on a link: a row is a stated fact. On the features row: the column of the catalog that names each feature's switch, a field of the world row._ |
| In Effect Field | Ein definiertes Attribut. | _For a record: the yes/no field that says this is the one in effect._ |
| Seq Field | Ein definiertes Attribut. | _The field holding when it was stated (record, other), or the candidate's number (pairs)._ |
| Property Field | Ein definiertes Attribut. | _For other facts: the field holding her property._ |
| Source Table | Ein definiertes Attribut. | _For pairs: the table whose rows are paired._ |
| Start Field | Ein definiertes Attribut. | _For pairs of rows that meet: the source table's field where a row starts._ |
| End Field | Ein definiertes Attribut. | _For pairs of rows that meet: the source table's field where a row ends. Two rows are paired when the first one's end is the second one's start._ |
| Whole Field | Ein definiertes Attribut. | _For pairs of rows that meet: the field of this table that links to the source row running from the first one's start to the second one's end. Where the source table has no such row there is no candidate._ |
| Rule | Ein definiertes Attribut. | _For a conclusion or a contradiction: her rule that answers for it (the Property of that rule's switch)._ |
| Count Field | Ein definiertes Attribut. | _For a conclusion or a contradiction: the field of Reasoning that counts it._ |
| Badge | Ein definiertes Attribut. | _For a class (kind class or defined): the badge an individual wears on the town's graph beside a stop while the class holds of them, as the street draws it: student (a graduation cap), bus (goes to a big school: the bus takes them), big (a big school's BIG sign), empty (an empty building's EMPTY sign). Blank: no badge._ |
| Switch Field | Ein definiertes Attribut. | _For a defined class: the field of the one world row (the switch rows' TableName) that switches the class on and off; the town's pop-up draws it as the class's checkbox, like a rule's._ |
| Axiom Column | Ein definiertes Attribut. | _For a switch (a rule): the column of ERBTables or ERBFields the rule reads (InverseLabel, IsSymmetric, ChainOf, DomainClass, RangeClass, DisjointWith, SubPropertyOf, IsTransitive, SubClassOf), so a page can say which relationships a rule touches and which rules touch a relationship, from rows._ |
| Is Required | Wahr, wenn eine leere Zeichenkette. | _For a switch (a rule): a relationship whose axiom this rule's AxiomColumn reads is incomplete without the rule (Inverse: a child link without its parent link; Symmetric: a friend link only one way). Ticking such a relationship switches the rule on with it; a rule that only enriches (Subproperty, Transitive...) is not required._ |
| Rule Glyph | Ein definiertes Attribut. | _For a switch (a rule): the one character drawn in front of the rule's line in the town's panel (⇄ inverse, ↔ symmetric, ⊂ subproperty, ∘ chain, ⊥ disjoint, ⁺ transitive, ⊑ subclass, ⇥ domain and range). A rule an AI adds names its own._ |
| Pick Group | Ein definiertes Attribut. | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Is Addition | Wahr, wenn eine leere Zeichenkette. | _For a switch: TRUE for a rule this rebuild added. Her page has the five where it is FALSE._ |
| Sort Order | Ein definiertes Attribut. | _Order of the patterns._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Kind | Property | Object Class | Wording | Inverse Wording | Table Name | Subject Field | Object Field | Flag Field | In Effect Field | Seq Field | Property Field | Source Table | Start Field | End Field | Whole Field | Rule | Count Field | Badge | Switch Field | Axiom Column | Is Required | Rule Glyph | Pick Group | Is Addition | Sort Order |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| individuals | things | — | — | — | — | Individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 1 |
| portraits | portraits | — | — | — | — | Portraits | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 2 |
| isA:Person | class | isA | Person | is a | — | Individuals | — | — | IsAssertedPerson | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 3 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Page Text** | The wording of this model's own pages in the South Park app (headings, button labels, hints). A page shows no word that is not a row here or a name in this rulebook. | — |
| Name | Entspricht Page Text ID. | _The text's key._ |
| Text | Ein definiertes Attribut. | _The words._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Text |
|---|---|
| title | South Park, from the other side of the coin |
| lede | The same town as Talisman's explainer, said only as what it is: people, parenthoods, marriages, friendships and enrollments, as a rulebook. Each of her rules is a field, and everything that follows about each person is computed. Change anything here and her explainer, on the other side of the coin, changes with it. |
| engine-label | Computed by |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Table** | The Schema module's row per table, with what each table is in the ontology: the town model says here how rulebook-to-ontology reads it (as her ontology's classes, properties and facts). | — |
| Table Name | Ein definiertes Attribut. | _The table this row is about._ |
| Ontology Role | Ein definiertes Attribut. | _What the table is in the ontology: class, individuals, relationship, records, property or none (rulebook-to-ontology)._ |
| Pick Kind | Ein definiertes Attribut. | _What this table is in the town's pop-up: relationship (a link between two individuals) or values (a property with a value, the one stated last current). Blank: not a pick._ |
| Ontology Label | Ein definiertes Attribut. | _The class or property the table is in the ontology, and so its IRI._ |
| Subject Field | Ein definiertes Attribut. | _For a relationship or records table: the field naming who the fact is about._ |
| Object Field | Ein definiertes Attribut. | _For a relationship table: the field naming the other individual._ |
| Value Field | Ein definiertes Attribut. | _For a records table: the field holding the value._ |
| Stated Field | Ein definiertes Attribut. | _A yes/no field: a row is a stated fact only when it is TRUE._ |
| Current by | Ein definiertes Attribut. | _A records table's stored field that orders a subject's records: of the rows switched on, only each subject's greatest is in effect, so a value that was replaced is not stated in the ontology._ |
| Inverse Label | Ein definiertes Attribut. | _The property read from the other end (owl:inverseOf)._ |
| Inverse Stated Field | Ein definiertes Attribut. | _A yes/no field: the row is stated as the inverse property when it is TRUE._ |
| Is Symmetric | Wahr, wenn eine leere Zeichenkette. | _The relationship holds both ways (owl:SymmetricProperty)._ |
| Is Transitive | Wahr, wenn eine leere Zeichenkette. | _The relationship carries through (owl:TransitiveProperty)._ |
| Sub Property of | Ein definiertes Attribut. | _The broader property (rdfs:subPropertyOf)._ |
| Disjoint With | Ein definiertes Attribut. | _A property that never links the same pair (owl:propertyDisjointWith)._ |
| Chain of | Ein definiertes Attribut. | _The two properties whose chain gives this one (owl:propertyChainAxiom), comma-separated._ |
| Domain Class | Ein definiertes Attribut. | _The class of what the property is said of (rdfs:domain)._ |
| Range Class | Ein definiertes Attribut. | _The class of what the property links to (rdfs:range)._ |
| Is Irreflexive | Wahr, wenn eine leere Zeichenkette. | _rulebook-to-ontology column IsIrreflexive._ |
| Is Asymmetric | Wahr, wenn eine leere Zeichenkette. | _rulebook-to-ontology column IsAsymmetric._ |
| Rows are Distinct | Wahr, wenn eine leere Zeichenkette. | _rulebook-to-ontology column RowsAreDistinct._ |

<details open>
<summary>Beispieldaten</summary>

| Table Name | Ontology Role | Pick Kind | Ontology Label | Subject Field | Object Field | Value Field | Stated Field | Current by | Inverse Label | Inverse Stated Field | Is Symmetric | Is Transitive | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class | Is Irreflexive | Is Asymmetric | Rows are Distinct |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Parenthoods | relationship | relationship | isParentOf | Parent | Child | — | IsStatedAsParentOf | — | isChildOf | IsStatedAsChildOf | — | — | isAncestorOf | isSpouseOf | — | — | — | true | true | — |
| Marriages | relationship | relationship | isSpouseOf | PartnerA | PartnerB | — | — | — | — | — | true | — | — | — | — | — | — | true | — | — |

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Field** | The Schema module's row per field, with what each field is in the ontology, where the structure does not say it. | — |
| ERB Table | Ein definiertes Attribut. | _The table of the field._ |
| Field Name | Ein definiertes Attribut. | _The field this row is about._ |
| Ontology Role | Ein definiertes Attribut. | _What the field is in the ontology: property, type, label, seeAlso or none (rulebook-to-ontology)._ |
| Pick Kind | Ein definiertes Attribut. | _What this field is in the town's pop-up, when it is one of the things a reader can pick: rule (the switch of one of her rules or ours), defined (a class the town works out: a calculated field with its OWL definition on this row), or setting (a value the rules read). Blank: not a pick. The pop-up's picks are these rows and the ERBTables rows with a PickKind, never a list in code._ |
| Ontology Note | Ein definiertes Attribut. | _For a defined field the OWL does not carry: why, in one sentence. Shown in the field's hover._ |
| Ontology Label | Ein definiertes Attribut. | _The property the field is in the ontology, and so its IRI._ |
| Type of | Ein definiertes Attribut. | _For a type field: the class a TRUE value says the individual belongs to._ |
| Value Field | Ein definiertes Attribut. | _For a seeAlso link: the field of the linked row holding the page._ |
| Sub Class of | Ein definiertes Attribut. | _For a type field: the class its class is a kind of (rdfs:subClassOf)._ |
| Intersection of | Ein definiertes Attribut. | _rulebook-to-ontology column IntersectionOf._ |
| On Property | Ein definiertes Attribut. | _rulebook-to-ontology column OnProperty._ |
| On Inverse | Wahr, wenn eine leere Zeichenkette. | _rulebook-to-ontology column OnInverse._ |
| Has Value | Ein definiertes Attribut. | _rulebook-to-ontology column HasValue._ |
| Some Values From | Ein definiertes Attribut. | _rulebook-to-ontology column SomeValuesFrom._ |
| Min Count From | Ein definiertes Attribut. | _rulebook-to-ontology column MinCountFrom: at least the number in this stored field of a one-row settings table (written in OWL as at least that number)._ |
| On Class | Ein definiertes Attribut. | _rulebook-to-ontology column OnClass._ |
| Disjoint Classes | Ein definiertes Attribut. | _rulebook-to-ontology column DisjointClasses: classes this field's class shares no member with._ |
| Include | Wahr, wenn eine leere Zeichenkette. | _Whether the field is conceptual: part of the town as an ontology, and so in the OWL and every export. A field with no row here, or whose row does not say TRUE, is administrative (a label for the page, a count for a card, the scaffolding of a rule) and is left out._ |

<details open>
<summary>Beispieldaten</summary>

| ERB Table | Field Name | Ontology Role | Pick Kind | Ontology Note | Ontology Label | Type of | Value Field | Sub Class of | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count From | On Class | Disjoint Classes | Include |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Individuals | IsAssertedPerson | type | — | — | — | Person | — | — | — | — | — | — | — | — | — | School | true |
| Individuals | IsAssertedSchool | type | — | — | — | School | — | — | — | — | — | — | — | — | — | — | true |

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | Ein definiertes Attribut. | _The vocabulary's name._ |
| Namespace | Ein definiertes Attribut. | _The IRI every term of the vocabulary starts with._ |
| Homepage | Ein definiertes Attribut. | _Where the vocabulary is described._ |
| Sort Order | Ein definiertes Attribut. | _Position in the list._ |
| Omits Ontology Header | Wahr, wenn eine leere Zeichenkette. | _TRUE when the vocabulary's published model has no owl:Ontology header, so the town's copy of it (rulebook-to-ontology -p profile=exact-source) has none either._ |
| Omits Labels | Wahr, wenn eine leere Zeichenkette. | _TRUE when the published model gives its terms no rdfs:label, so the town's copy of it gives none._ |
| Omits Individual Declarations | Wahr, wenn eine leere Zeichenkette. | _TRUE when the published model types its individuals by their class without declaring them owl:NamedIndividual, so the town's copy declares none._ |

<details open>
<summary>Beispieldaten</summary>

| Label | Namespace | Homepage | Sort Order | Omits Ontology Header | Omits Labels | Omits Individual Declarations |
|---|---|---|---|---|---|---|
| Jessica Talisman's explainer model | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/ | 1 | true | true | true |
| Schema.org | https://schema.org/ | https://schema.org/ | 2 | false | false | false |
| FOAF (Friend of a Friend) | http://xmlns.com/foaf/0.1/ | http://xmlns.com/foaf/spec/ | 3 | false | false | false |

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | Ein definiertes Attribut. | _The class or individual of the ontology this links, by its name in the ontology (a class is a type field's TypeOf; an individual an Individuals row)._ |
| Property | Ein definiertes Attribut. | _The property of the ontology this links, by its name in the ontology (a relationship table's or a field's OntologyLabel)._ |
| Relation | Ein definiertes Attribut. | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | Ein definiertes Attribut. | _The outside vocabulary._ |
| Local Name | Ein definiertes Attribut. | _The outside term's name within its vocabulary._ |
| Sort Order | Ein definiertes Attribut. | _Position in the list._ |

<details open>
<summary>Beispieldaten</summary>

| Thing | Property | Relation | Local Name | Sort Order |
|---|---|---|---|---|
| Person | — | is | Person | 1 |
| School | — | is | School | 2 |
| Stan | — | is | Stan | 3 |

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **World Case** | Cases that show the town read in the open world (OWL 2 RL) and in the closed world (SHACL over the rows in hand), each on a copy of the town with its Edits made. | — |
| Title | Ein definiertes Attribut. | _The case in a few words._ |
| Question | Ein definiertes Attribut. | _What is asked of the town._ |
| Edits | Ein definiertes Attribut. | _The change made to a copy of the town before both readings are taken, as JSON: [{op: insert \| patch \| remove, table, key, values}]. Empty: the town as it is._ |
| Open World Says | Ein definiertes Attribut. | _What the open-world reading (OWL 2 RL over the town as an ontology) answers, in plain words._ |
| Closed World Says | Ein definiertes Attribut. | _What the closed-world reading (SHACL, or a query over the rows in hand) answers, in plain words._ |
| Lesson | Ein definiertes Attribut. | _Why the two differ, or why they agree._ |
| Sort Order | Ein definiertes Attribut. | _The order the cases are shown in._ |

<details open>
<summary>Beispieldaten</summary>

| Title | Question | Edits | Open World Says | Closed World Says | Lesson | Sort Order |
|---|---|---|---|---|---|---|
| A school nobody said was a school | Say Stan is a Student. Is South Park Elementary, which he attends, a school? | [{"op": "patch", "table": "Individuals", "key": "Stan", "values": {"IsAssertedStudent": true}}] | Yes. attends has the range School, so whatever Stan attends is a school. | Not as stated: the shapes check that what a Student attends is a School, and nothing states it of South Park Elementary. (In the town as it is, nobody is stated to be a Student, so that check has nobody to look at: Student is concluded, from attends.) | The same range is a conclusion in the open world and a check in the closed one. After the conclusion is added, the check passes. | 1 |
| Absence is not a no | Is Kyle an only child? | — | Not known. Nothing states or concludes a sibling of Kyle, and nothing follows from a fact being absent. | Yes, of the rows in hand: Kyle has no parent row, so a count of his siblings is 0. | A count over the rows in hand answers for the data, not for the world. The ontology never turns "not stated" into "false". | 2 |
| A new grade replaces the old one | What if Stan is put in grade 6? | [{"op": "insert", "table": "GradeLevelRecords", "values": {"GradeLevelRecordId": "Stan\|hasGradeLevel\|case-6", "Individual": "Stan", "GradeLevel": 6, "StatedSeq": 999, "IsOn": true, "Reasoning": "south-park"}}] | Stan has grade 6, and his earlier grade is no longer stated: the town writes a person's latest grade only (the model says so). That choice is made when the town is written out; the reasoner itself only adds. | One current grade per person, so the check passes. | Which value is current is a policy of the data you keep, applied before anything is reasoned over. Inside the ontology nothing is ever taken back, and one current value stays a check (sh:maxCount 1), never an OWL axiom. | 3 |

</details>

## 2 Faktentypen

- ein **Individual** kann auf ein **Portrait** verweisen
- ein **Parenthood** verweist auf genau ein **Individual**
- eine **Marriage** verweist auf genau ein **Individual**
- ein **Friendship** verweist auf genau ein **Individual**
- ein **Enrollment** verweist auf genau ein **Individual**
- ein **Grandparenthood** verweist auf genau ein **Parenthood**
- ein **Ancestry** verweist auf genau ein **Individual**
- ein **Ancestry Path** verweist auf genau ein **Ancestry**
- ein **Grade Level Record** verweist auf genau ein **Individual**
- ein **Role Record** verweist auf genau ein **Individual**
- eine **Street Feature** kann auf ein **Street Feature Group** verweisen
- ein **Vocabulary Link** verweist auf genau ein **Vocabulary**

## 3 Operative Regeln

_Operative Regeln besagen, was das Geschäft **verpflichtet**, **verbietet** oder
empfiehlt (**sollte**). Strukturelle Regeln stammen aus Pflichtfeldern und Fremdschlüsseln;
semantische Regeln stammen aus der Constraints-Tabelle, jede gestützt auf einen booleschen Wert,
den das Regelbuch bereits berechnet (querverwiesen als DR-N in den definitorischen Regeln unten)._

### Strukturelle Einschränkungen (aus dem Schema)

- Ein Reasoning **muss** ein Label; eine Big School Min Size; und ein Street Speed haben und erfassen, ob es ist on; ob es ist on; ob es ist on; ob es ist on; ob es ist on; ob es ist on; ob es ist on; ob es ist on; ob es ist on; ob es ist on; ob es ist on; ob es ist on; ob es ist on; ob es ist closed; ob es ist on; ob es ist on; ob es ist on; ob es ist on; ob es ist on; ob es ist on; ob es ist on; und ob es ist on.
- Ein Portrait **muss** eine Display Name; eine Page; eine Image; und ein Sort Order haben.
- Ein Individual **muss** auf genau einen Reasoning verweisen.
- Ein Individual **muss** ein Label und ein Sort Order haben und erfassen, ob es ist ein Asserted Person; ob es ist ein Asserted School; und ob es ist ein Asserted Student.
- Ein Parenthood **muss** auf genau einen Reasoning verweisen.
- Ein Parenthood **muss** auf genau einen Individual als seinen Parent verweisen.
- Ein Parenthood **muss** auf genau einen Individual als seinen Child verweisen.
- Ein Parenthood **muss** erfassen, ob es ist ein Stated As Parent of und ob es ist ein Stated As Child of.
- Eine Marriage **muss** auf genau einen Reasoning verweisen.
- Eine Marriage **muss** auf genau einen Individual als seinen Partner a verweisen.
- Eine Marriage **muss** auf genau einen Individual als seinen Partner B verweisen.
- Ein Friendship **muss** auf genau einen Reasoning verweisen.
- Ein Friendship **muss** auf genau einen Individual als seinen Friend a verweisen.
- Ein Friendship **muss** auf genau einen Individual als seinen Friend B verweisen.
- Ein Enrollment **muss** auf genau einen Reasoning verweisen.
- Ein Enrollment **muss** auf genau einen Individual als seinen Student verweisen.
- Ein Enrollment **muss** auf genau einen Individual als seinen School verweisen.
- Ein Grandparenthood **muss** auf genau einen Reasoning verweisen.
- Ein Grandparenthood **muss** auf genau einen Parenthood als seinen Upper Link verweisen.
- Ein Grandparenthood **muss** auf genau einen Parenthood als seinen Lower Link verweisen.
- Ein Grandparenthood **muss** ein Path Number haben.
- Ein Ancestry **muss** auf genau einen Reasoning verweisen.
- Ein Ancestry **muss** auf genau einen Individual als seinen Ancestor verweisen.
- Ein Ancestry **muss** auf genau einen Individual als seinen Descendant verweisen.
- Ein Ancestry **muss** ein Pair Number haben und erfassen, ob es ist stated.
- Ein Ancestry Path **muss** auf genau einen Reasoning verweisen.
- Ein Ancestry Path **muss** auf genau einen Ancestry als seinen Upper verweisen.
- Ein Ancestry Path **muss** auf genau einen Ancestry als seinen Lower verweisen.
- Ein Ancestry Path **muss** auf genau einen Ancestry als seinen Whole verweisen.
- Ein Ancestry Path **muss** ein Path Number haben.
- Ein Grade Level Record **muss** auf genau einen Reasoning verweisen.
- Ein Grade Level Record **muss** auf genau einen Individual verweisen.
- Ein Grade Level Record **muss** ein Grade Level und ein Stated Seq haben und erfassen, ob es ist on.
- Ein Role Record **muss** auf genau einen Reasoning verweisen.
- Ein Role Record **muss** auf genau einen Individual verweisen.
- Ein Role Record **muss** eine Role und ein Stated Seq haben und erfassen, ob es ist on.
- Ein Other Fact **muss** auf genau einen Reasoning verweisen.
- Ein Other Fact **muss** ein Subject; ein Property; ein Object Text; und ein Stated Seq haben.
- Ein Other Property **muss** auf genau einen Reasoning verweisen.
- Ein Other Property **muss** ein Label; ein Property Kind; und ein Sort Order haben und erfassen, ob es hat eine One Current Value.
- Eine Property Definition **muss** auf genau einen Reasoning verweisen.
- Eine Property Definition **muss** ein Label und ein Sort Order haben und erfassen, ob es ist defined.
- Ein Pick Group **muss** ein Label; eine Description; und ein Sort Order haben.
- Ein Pick Link **muss** ein From Pick; eine Relation; und ein To Pick haben und erfassen, ob es ist required.
- Eine Street Feature **muss** auf genau einen Reasoning verweisen.
- Eine Street Feature **muss** ein Label; eine Description; ein Switch Field; und ein Sort Order haben.
- Ein Street Feature Group **muss** ein Label; eine Description; und ein Sort Order haben.
- Ein Fact Pattern **muss** ein Kind; eine Table Name; und ein Sort Order haben und erfassen, ob es ist eine Addition.
- Ein Page Text **muss** ein Text haben.
- Ein Vocabulary **muss** ein Label; eine Namespace; und ein Sort Order haben und erfassen, ob es ist Omits Ontology Header; ob es ist Omits Labels; und ob es ist Omits Individual Declarations.
- Ein Vocabulary Link **muss** auf genau einen Vocabulary verweisen.
- Ein Vocabulary Link **muss** eine Relation; eine Local Name; und ein Sort Order haben.

## 4 Definitorische Regeln

_Alle Aussagen drücken Wahrheiten der Geschäftsdomäne aus; sie sind weder Prozeduren
noch Imperative. Statt „genau dann, wenn“ wird „nur dann, wenn“ verwendet, damit eine
einseitige Notwendigkeit nicht mit einer Äquivalenz verwechselt wird. Ein
**⚠︎ mechanisch**-Hinweis markiert eine Regel, deren deterministische Formulierung treu,
aber hölzern ist — ein Signal für eine optionale Umformulierung, kein Fehler._

| ID | Deklarative Regel |
|----|------------------|
| **DR-1 Name** | Ein Reasoning: Name entspricht Label. |
| **DR-2 Count of People** | Ein Reasoning: Count of People ist die Anzahl der Individuals des Reasoning, die person sind. |
| **DR-3 Count of Schools** | Ein Reasoning: Count of Schools ist die Anzahl der Individuals des Reasoning, die school sind. |
| **DR-4 Count of Stated Parent of** | Ein Reasoning: Count of Stated Parent of ist die Anzahl der Parenthoods des Reasoning, die stated as parent of sind. |
| **DR-5 Count of Stated Child of** | Ein Reasoning: Count of Stated Child of ist die Anzahl der Parenthoods des Reasoning, die stated as child of sind. |
| **DR-6 Count of Stated Marriages** | Ein Reasoning: Count of Stated Marriages ist die Anzahl der mit dem Reasoning verbundenen Marriages. |
| **DR-7 Count of Stated Friendships** | Ein Reasoning: Count of Stated Friendships ist die Anzahl der mit dem Reasoning verbundenen Friendships. |
| **DR-8 Count of Stated Enrollments** | Ein Reasoning: Count of Stated Enrollments ist die Anzahl der mit dem Reasoning verbundenen Enrollments. |
| **DR-9 Count of Stated Individual Facts** | Ein Reasoning: Count of Stated Individual Facts ist die Gesamtsumme von Stated Fact Count über die mit dem Reasoning verbundenen Individuals. |
| **DR-10 Count of Current Grade Levels** | Ein Reasoning: Count of Current Grade Levels ist die Anzahl der Grade Level Records des Reasoning, die current sind. |
| **DR-11 Count of Current Roles** | Ein Reasoning: Count of Current Roles ist die Anzahl der Role Records des Reasoning, die current sind. |
| **DR-12 Count of Other Facts** | Ein Reasoning: Count of Other Facts ist die Anzahl der mit dem Reasoning verbundenen Other Facts. |
| **DR-13 Count of Stated Ancestries** | Ein Reasoning: Count of Stated Ancestries ist die Anzahl der Ancestries des Reasoning, die stated sind. |
| **DR-14 Count of Stated Facts** | Ein Reasoning: Count of Stated Facts wird berechnet als der Count of Stated Parent of plus der Count of Stated Child of plus der Count of Stated Marriages plus der Count of Stated Friendships plus der Count of Stated Enrollments plus der Count of Stated Ancestries plus der Count of Stated Individual Facts plus der Count of Current Grade Levels plus der Count of Current Roles plus der Count of Other Facts. |
| **DR-15 Count of Child of Conclusions** | Ein Reasoning: Count of Child of Conclusions ist die Anzahl der Parenthoods des Reasoning, die Child of is Concluded sind. |
| **DR-16 Count of Parent of Conclusions** | Ein Reasoning: Count of Parent of Conclusions ist die Anzahl der Parenthoods des Reasoning, die Parent of is Concluded sind. |
| **DR-17 Count of Mirrored Marriages** | Ein Reasoning: Count of Mirrored Marriages ist die Anzahl der Marriages des Reasoning, die Mirror is Concluded sind. |
| **DR-18 Count of Mirrored Friendships** | Ein Reasoning: Count of Mirrored Friendships ist die Anzahl der Friendships des Reasoning, die Mirror is Concluded sind. |
| **DR-19 Count of Mirrored Other Facts** | Ein Reasoning: Count of Mirrored Other Facts ist die Anzahl der Other Facts des Reasoning, die Mirror is Concluded sind. |
| **DR-20 Count of Grandparent Conclusions** | Ein Reasoning: Count of Grandparent Conclusions ist die Anzahl der Grandparenthoods des Reasoning, die concluded sind. |
| **DR-21 Count of Person Conclusions** | Ein Reasoning: Count of Person Conclusions ist die Anzahl der Individuals des Reasoning, die person concluded sind. |
| **DR-22 Count of Student Conclusions** | Ein Reasoning: Count of Student Conclusions ist die Anzahl der Individuals des Reasoning, die student concluded sind. |
| **DR-23 Count of School Conclusions** | Ein Reasoning: Count of School Conclusions ist die Anzahl der Individuals des Reasoning, die school concluded sind. |
| **DR-24 Count of Ancestors From Parenthoods** | Ein Reasoning: Count of Ancestors From Parenthoods ist die Anzahl der Ancestries des Reasoning, die concluded from parenthood sind. |
| **DR-25 Count of Ancestors Through Others** | Ein Reasoning: Count of Ancestors Through Others ist die Anzahl der Ancestries des Reasoning, die concluded through others sind. |
| **DR-26 Count of Conclusions** | Ein Reasoning: Count of Conclusions wird berechnet als der Count of Child of Conclusions plus der Count of Parent of Conclusions plus der Count of Mirrored Marriages plus der Count of Mirrored Friendships plus der Count of Grandparent Conclusions plus der Count of Ancestors From Parenthoods plus der Count of Ancestors Through Others plus der Count of Person Conclusions plus der Count of Student Conclusions plus der Count of School Conclusions plus der Count of Mirrored Other Facts. |
| **DR-27 Count of Contradictions** | Ein Reasoning: Count of Contradictions ist die Anzahl der Parenthoods des Reasoning, die contradiction sind. |
| **DR-28 Count of Person Schools** | Ein Reasoning: Count of Person Schools ist die Anzahl der Individuals des Reasoning, die person and school sind. |
| **DR-29 Count of Axiom Violations** | Ein Reasoning: Count of Axiom Violations wird berechnet als der Count of Self Parenthoods plus der Count of Reversed Parenthoods plus der Count of Self Marriages plus der Count of Self Friendships plus der Count of Person Schools. |
| **DR-30 Count of Self Friendships** | Ein Reasoning: Count of Self Friendships ist die Anzahl der Friendships des Reasoning, die self link sind. |
| **DR-31 Count of Self Marriages** | Ein Reasoning: Count of Self Marriages ist die Anzahl der Marriages des Reasoning, die self link sind. |
| **DR-32 Count of Reversed Parenthoods** | Ein Reasoning: Count of Reversed Parenthoods ist die Anzahl der Parenthoods des Reasoning, die reversed sind. |
| **DR-33 Count of Self Parenthoods** | Ein Reasoning: Count of Self Parenthoods ist die Anzahl der Parenthoods des Reasoning, die self link sind. |
| **DR-34 Count of Big Schools** | Ein Reasoning: Count of Big Schools ist die Anzahl der Individuals des Reasoning, die big school sind. |
| **DR-35 Is Consistent** | Ein Reasoning gilt als ein Consistent, wenn alles Folgende gilt: der Count of Contradictions 0 ist und der Count of Axiom Violations 0 ist. |
| **DR-36 Count of Pending Ancestries** | Ein Reasoning: Count of Pending Ancestries ist die Anzahl der Ancestries des Reasoning, die pending sind. |
| **DR-37 Count of Defined Grandparent** | Ein Reasoning: Count of Defined Grandparent ist die Gesamtsumme von Grandparent Defined Unit über die mit dem Reasoning verbundenen Property Definitions. |
| **DR-38 Grandparent is Defined** | Ein Reasoning ist markiert als Grandparent is Defined, wenn der Count of Defined Grandparent größer ist als 0. |
| **DR-39 Count of Defined Ancestor** | Ein Reasoning: Count of Defined Ancestor ist die Gesamtsumme von Ancestor Defined Unit über die mit dem Reasoning verbundenen Property Definitions. |
| **DR-40 Ancestor is Defined** | Ein Reasoning ist markiert als Ancestor is Defined, wenn der Count of Defined Ancestor größer ist als 0. |
| **DR-41 Is Complete** | Ein Reasoning gilt als eine Complete, wenn der Count of Pending Ancestries 0 ist. |
| **DR-42 Summary** | Ein Reasoning: Summary wird berechnet als der Count of Stated Facts, gefolgt von „ stated facts, “, gefolgt von der Count of Conclusions, gefolgt von „ conclusions, “, gefolgt von der Count of Contradictions, gefolgt von „ contradictions“. |
| **DR-43 Name** | Ein Portrait: Name entspricht Display Name. |
| **DR-44 Name** | Ein Individual: Name entspricht Label. |
| **DR-45 Portrait Image** | Ein Individual: Portrait Image — aus dem zugehörigen Portrait übernommen. |
| **DR-46 Portrait Name** | Ein Individual: Portrait Name ist der Display Name des zugehörigen Portrait des Individual. |
| **DR-47 Portrait Page** | Ein Individual: Portrait Page — aus dem zugehörigen Portrait übernommen. |
| **DR-48 Symmetric is on** | Ein Individual: Symmetric is on ist wahr, wenn der zugehörige Reasoning des Individual ist on. |
| **DR-49 Domain Range is on** | Ein Individual: Domain Range is on ist wahr, wenn der zugehörige Reasoning des Individual ist on. |
| **DR-50 Subclass is on** | Ein Individual: Subclass is on ist wahr, wenn der zugehörige Reasoning des Individual ist on. |
| **DR-51 Has Age** | Ein Individual gilt als über eine Age verfügend, wenn die Age einen Wert hat. |
| **DR-52 Stated Fact Count** | Ein Individual: Stated Fact Count wird berechnet als die Anzahl der folgenden zutreffenden Bedingungen: das Kennzeichen „Is Asserted Person“ gesetzt ist; das Kennzeichen „Is Asserted Student“ gesetzt ist; das Kennzeichen „Is Asserted School“ gesetzt ist; und das Kennzeichen „Has Age“ gesetzt ist. |
| **DR-53 Count of Grade Level Records** | Ein Individual: Count of Grade Level Records ist die Anzahl der mit dem Individual verbundenen Grade Level Records. |
| **DR-54 Latest Grade Level Seq** | Ein Individual: Latest Grade Level Seq ist der größte Wert von Stated Seq über die mit dem Individual verbundenen Grade Level Records. |
| **DR-55 Latest Grade Level Record** | Das Feld „Latest Grade Level Record“ des Individual wird nach folgender Priorität bestimmt:<br>1. der Individual ID, gefolgt von „|hasGradeLevel|“, gefolgt von der Latest Grade Level Seq, wenn der Count of Grade Level Records größer ist als 0;<br>2. andernfalls eine leere Zeichenkette. |
| **DR-56 Has Grade Level** | Ein Individual: Has Grade Level ist wahr, wenn der zugehörige Latest Grade Level Record des Individual ist on. |
| **DR-57 Current Grade Level Record** | Das Feld „Current Grade Level Record“ des Individual wird nach folgender Priorität bestimmt:<br>1. der Latest Grade Level Record, wenn das Kennzeichen „Has Grade Level“ gesetzt ist;<br>2. andernfalls eine leere Zeichenkette. |
| **DR-58 Grade Level** | Ein Individual: Grade Level — aus dem zugehörigen Current Grade Level Record übernommen. |
| **DR-59 Count of Role Records** | Ein Individual: Count of Role Records ist die Anzahl der mit dem Individual verbundenen Role Records. |
| **DR-60 Latest Role Seq** | Ein Individual: Latest Role Seq ist der größte Wert von Stated Seq über die mit dem Individual verbundenen Role Records. |
| **DR-61 Latest Role Record** | Das Feld „Latest Role Record“ des Individual wird nach folgender Priorität bestimmt:<br>1. der Individual ID, gefolgt von „|hasRole|“, gefolgt von der Latest Role Seq, wenn der Count of Role Records größer ist als 0;<br>2. andernfalls eine leere Zeichenkette. |
| **DR-62 Has Role** | Ein Individual: Has Role ist wahr, wenn der zugehörige Latest Role Record des Individual ist on. |
| **DR-63 Current Role Record** | Das Feld „Current Role Record“ des Individual wird nach folgender Priorität bestimmt:<br>1. der Latest Role Record, wenn das Kennzeichen „Has Role“ gesetzt ist;<br>2. andernfalls eine leere Zeichenkette. |
| **DR-64 Role** | Ein Individual: Role — aus dem zugehörigen Current Role Record übernommen. |
| **DR-65 School Count** | Ein Individual: School Count ist die Anzahl der mit dem Individual verbundenen Enrollments. |
| **DR-66 Student Count** | Ein Individual: Student Count ist die Anzahl der mit dem Individual verbundenen Enrollments. |
| **DR-67 Has Student Evidence** | Ein Individual gilt als über eine Student Evidence verfügend, wenn mindestens eines des Folgenden gilt: der School Count größer ist als 0; das Kennzeichen „Has Grade Level“ gesetzt ist; oder das Kennzeichen „Has Role“ gesetzt ist. |
| **DR-68 Is Student by Domain** | Ein Individual gilt als ein Student by Domain, wenn alles Folgende gilt: das Kennzeichen „Domain Range is on“ gesetzt ist und das Kennzeichen „Has Student Evidence“ gesetzt ist. |
| **DR-69 Is Student** | Ein Individual gilt als ein Student, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Asserted Student“ gesetzt ist oder das Kennzeichen „Is Student by Domain“ gesetzt ist. |
| **DR-70 Is Student Concluded** | Ein Individual gilt als student concluded, wenn alles Folgende gilt: das Kennzeichen „Is Student by Domain“ gesetzt ist und das Kennzeichen „Is Asserted Student“ nicht gesetzt ist. |
| **DR-71 Is Person by Subclass** | Ein Individual gilt als ein Person by Subclass, wenn alles Folgende gilt: das Kennzeichen „Subclass is on“ gesetzt ist und das Kennzeichen „Is Student“ gesetzt ist. |
| **DR-72 Is Person** | Ein Individual gilt als ein Person, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Asserted Person“ gesetzt ist oder das Kennzeichen „Is Person by Subclass“ gesetzt ist. |
| **DR-73 Is Person Concluded** | Ein Individual gilt als person concluded, wenn alles Folgende gilt: das Kennzeichen „Is Person by Subclass“ gesetzt ist und das Kennzeichen „Is Asserted Person“ nicht gesetzt ist. |
| **DR-74 Is School by Range** | Ein Individual gilt als eine School by Range, wenn alles Folgende gilt: das Kennzeichen „Domain Range is on“ gesetzt ist und der Student Count größer ist als 0. |
| **DR-75 Is School** | Ein Individual gilt als ein School, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Asserted School“ gesetzt ist oder das Kennzeichen „Is School by Range“ gesetzt ist. |
| **DR-76 Is School Concluded** | Ein Individual gilt als school concluded, wenn alles Folgende gilt: das Kennzeichen „Is School by Range“ gesetzt ist und das Kennzeichen „Is Asserted School“ nicht gesetzt ist. |
| **DR-77 Classes** | Das Feld „Classes“ des Individual wird nach folgender Priorität bestimmt:<br>1. „Person, Student, School“, wenn das Kennzeichen „Is School“ gesetzt ist, andernfalls „Person, Student“, wenn das Kennzeichen „Is Student“ gesetzt ist, andernfalls „Person, School“, wenn das Kennzeichen „Is School“ gesetzt ist, andernfalls „Person“, wenn das Kennzeichen „Is Person“ gesetzt ist;<br>2. „Student, School“, wenn das Kennzeichen „Is School“ gesetzt ist, andernfalls „Student“, wenn das Kennzeichen „Is Student“ gesetzt ist;<br>3. „School“, wenn das Kennzeichen „Is School“ gesetzt ist;<br>4. andernfalls eine leere Zeichenkette. |
| **DR-78 Child Count** | Ein Individual: Child Count ist die Anzahl der Parenthoods des Individual, die Parent of Holds sind. |
| **DR-79 Parent Count** | Ein Individual: Parent Count ist die Anzahl der Parenthoods des Individual, die Child of Holds sind. |
| **DR-80 Grandchild Count** | Ein Individual: Grandchild Count ist die Anzahl der Grandparenthoods des Individual, die concluded sind. |
| **DR-81 Grandparent Count** | Ein Individual: Grandparent Count ist die Anzahl der Grandparenthoods des Individual, die concluded sind. |
| **DR-82 Descendant Count** | Ein Individual: Descendant Count ist die Anzahl der Ancestries des Individual, die halten. |
| **DR-83 Ancestor Count** | Ein Individual: Ancestor Count ist die Anzahl der Ancestries des Individual, die halten. |
| **DR-84 Stated Spouse Count** | Ein Individual: Stated Spouse Count ist die Anzahl der mit dem Individual verbundenen Marriages. |
| **DR-85 Mirrored Spouse Count** | Ein Individual: Mirrored Spouse Count ist die Anzahl der Marriages des Individual, die Mirror is Concluded sind. |
| **DR-86 Spouse Count** | Ein Individual: Spouse Count wird berechnet als der Stated Spouse Count plus der Mirrored Spouse Count. |
| **DR-87 Stated Friend Count** | Ein Individual: Stated Friend Count ist die Anzahl der mit dem Individual verbundenen Friendships. |
| **DR-88 Mirrored Friend Count** | Ein Individual: Mirrored Friend Count ist die Anzahl der Friendships des Individual, die Mirror is Concluded sind. |
| **DR-89 Friend Count** | Ein Individual: Friend Count wird berechnet als der Stated Friend Count plus der Mirrored Friend Count. |
| **DR-90 Big School Min Size** | Ein Individual: Big School Min Size — aus dem zugehörigen Reasoning übernommen. |
| **DR-91 Is Big School** | Ein Individual gilt als ein Big School, wenn alles Folgende gilt: das Kennzeichen „Is School“ gesetzt ist und der Student Count mindestens die Big School Min Size ist. |
| **DR-92 Is Empty Building** | Ein Individual gilt als empty building, wenn alles Folgende gilt: das Kennzeichen „Is School“ gesetzt ist und der Student Count 0 ist. |
| **DR-93 Big School Enrollment Count** | Ein Individual: Big School Enrollment Count ist die Anzahl der Enrollments des Individual, die School is Big sind. |
| **DR-94 Attends Big School** | Ein Individual gilt als Big School erfüllend, wenn der Big School Enrollment Count größer ist als 0. |
| **DR-95 Is Person and School** | Ein Individual gilt als ein Person and School, wenn alles Folgende gilt: mindestens eines des Folgenden gilt: das Kennzeichen „Is Person“ gesetzt ist oder das Kennzeichen „Is Student“ gesetzt ist und das Kennzeichen „Is School“ gesetzt ist. |
| **DR-96 Name** | Ein Parenthood: Name wird berechnet als der Parent Label, gefolgt von „ is parent of “, gefolgt von der Child Label. |
| **DR-97 Parent Label** | Ein Parenthood: Parent Label — aus dem zugehörigen Parent übernommen. |
| **DR-98 Child Label** | Ein Parenthood: Child Label — aus dem zugehörigen Child übernommen. |
| **DR-99 Inverse is on** | Ein Parenthood: Inverse is on ist wahr, wenn der zugehörige Reasoning des Parenthood ist on. |
| **DR-100 Symmetric is on** | Ein Parenthood: Symmetric is on ist wahr, wenn der zugehörige Reasoning des Parenthood ist on. |
| **DR-101 Disjoint is on** | Ein Parenthood: Disjoint is on ist wahr, wenn der zugehörige Reasoning des Parenthood ist on. |
| **DR-102 Parent of Holds** | Ein Parenthood ist markiert als Parent of Holds, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Stated As Parent of“ gesetzt ist oder alles Folgende gilt: das Kennzeichen „Inverse is on“ gesetzt ist und das Kennzeichen „Is Stated As Child of“ gesetzt ist. |
| **DR-103 Child of Holds** | Ein Parenthood ist markiert als Child of Holds, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Stated As Child of“ gesetzt ist oder alles Folgende gilt: das Kennzeichen „Inverse is on“ gesetzt ist und das Kennzeichen „Is Stated As Parent of“ gesetzt ist. |
| **DR-104 Parent of is Concluded** | Ein Parenthood ist markiert als Parent of is Concluded, wenn alles Folgende gilt: das Kennzeichen „Parent of Holds“ gesetzt ist und das Kennzeichen „Is Stated As Parent of“ nicht gesetzt ist. |
| **DR-105 Child of is Concluded** | Ein Parenthood ist markiert als Child of is Concluded, wenn alles Folgende gilt: das Kennzeichen „Child of Holds“ gesetzt ist und das Kennzeichen „Is Stated As Child of“ nicht gesetzt ist. |
| **DR-106 Parent Child Key** | Ein Parenthood: Parent Child Key wird berechnet als der Parent, gefolgt von „|“, gefolgt von der Child. |
| **DR-107 Child Parent Key** | Ein Parenthood: Child Parent Key wird berechnet als der Child, gefolgt von „|“, gefolgt von der Parent. |
| **DR-108 Spouse As Stated Count** | Ein Parenthood: Spouse As Stated Count ist die Anzahl der mit dem Parenthood verbundenen Marriages. |
| **DR-109 Spouse As Mirrored Count** | Ein Parenthood: Spouse As Mirrored Count ist die Anzahl der mit dem Parenthood verbundenen Marriages. |
| **DR-110 Parent is Spouse of Child** | Ein Parenthood ist markiert als Parent is Spouse of Child, wenn mindestens eines des Folgenden gilt: der Spouse As Stated Count größer ist als 0 oder alles Folgende gilt: das Kennzeichen „Symmetric is on“ gesetzt ist und der Spouse As Mirrored Count größer ist als 0. |
| **DR-111 Is Contradiction** | Ein Parenthood gilt als eine Contradiction, wenn alles Folgende gilt: das Kennzeichen „Disjoint is on“ gesetzt ist; das Kennzeichen „Parent of Holds“ gesetzt ist; und das Kennzeichen „Parent is Spouse of Child“ gesetzt ist. |
| **DR-112 Is Self Link** | Ein Parenthood gilt als ein Self Link, wenn alles Folgende gilt: das Kennzeichen „Parent of Holds“ gesetzt ist und der Parent der Child ist. |
| **DR-113 Reverse Row Count** | Ein Parenthood: Reverse Row Count ist die Anzahl der Parenthoods des Parenthood, die Parent of Holds sind. |
| **DR-114 Is Reversed** | Ein Parenthood gilt als reversed, wenn alles Folgende gilt: das Kennzeichen „Parent of Holds“ gesetzt ist; der Reverse Row Count größer ist als 0; und der Parent nicht der Child ist. |
| **DR-115 Name** | Eine Marriage: Name wird berechnet als der Partner a Label, gefolgt von „ is spouse of “, gefolgt von der Partner B Label. |
| **DR-116 Partner a Label** | Eine Marriage: Partner a Label — aus dem zugehörigen Partner a übernommen. |
| **DR-117 Partner B Label** | Eine Marriage: Partner B Label — aus dem zugehörigen Partner B übernommen. |
| **DR-118 Symmetric is on** | Eine Marriage: Symmetric is on ist wahr, wenn der zugehörige Reasoning der Marriage ist on. |
| **DR-119 Pair Key** | Eine Marriage: Pair Key wird berechnet als der Partner a, gefolgt von „|“, gefolgt von der Partner B. |
| **DR-120 Reverse Key** | Eine Marriage: Reverse Key wird berechnet als der Partner B, gefolgt von „|“, gefolgt von der Partner a. |
| **DR-121 Reverse Stated Count** | Eine Marriage: Reverse Stated Count ist die Anzahl der mit der Marriage verbundenen Marriages. |
| **DR-122 Reverse is Stated** | Eine Marriage ist markiert als Reverse is Stated, wenn der Reverse Stated Count größer ist als 0. |
| **DR-123 Mirror is Concluded** | Eine Marriage ist markiert als Mirror is Concluded, wenn alles Folgende gilt: das Kennzeichen „Symmetric is on“ gesetzt ist und das Kennzeichen „Reverse is Stated“ nicht gesetzt ist. |
| **DR-124 Is Self Link** | Eine Marriage gilt als ein Self Link, wenn der Partner a der Partner B ist. |
| **DR-125 Name** | Ein Friendship: Name wird berechnet als der Friend a Label, gefolgt von „ is friend of “, gefolgt von der Friend B Label. |
| **DR-126 Friend a Label** | Ein Friendship: Friend a Label — aus dem zugehörigen Friend a übernommen. |
| **DR-127 Friend B Label** | Ein Friendship: Friend B Label — aus dem zugehörigen Friend B übernommen. |
| **DR-128 Symmetric is on** | Ein Friendship: Symmetric is on ist wahr, wenn der zugehörige Reasoning des Friendship ist on. |
| **DR-129 Pair Key** | Ein Friendship: Pair Key wird berechnet als der Friend a, gefolgt von „|“, gefolgt von der Friend B. |
| **DR-130 Reverse Key** | Ein Friendship: Reverse Key wird berechnet als der Friend B, gefolgt von „|“, gefolgt von der Friend a. |
| **DR-131 Reverse Stated Count** | Ein Friendship: Reverse Stated Count ist die Anzahl der mit dem Friendship verbundenen Friendships. |
| **DR-132 Reverse is Stated** | Ein Friendship ist markiert als Reverse is Stated, wenn der Reverse Stated Count größer ist als 0. |
| **DR-133 Mirror is Concluded** | Ein Friendship ist markiert als Mirror is Concluded, wenn alles Folgende gilt: das Kennzeichen „Symmetric is on“ gesetzt ist und das Kennzeichen „Reverse is Stated“ nicht gesetzt ist. |
| **DR-134 Is Self Link** | Ein Friendship gilt als ein Self Link, wenn der Friend a der Friend B ist. |
| **DR-135 Name** | Ein Enrollment: Name wird berechnet als der Student Label, gefolgt von „ attends “, gefolgt von der School Label. |
| **DR-136 Student Label** | Ein Enrollment: Student Label — aus dem zugehörigen Student übernommen. |
| **DR-137 School Label** | Ein Enrollment: School Label — aus dem zugehörigen School übernommen. |
| **DR-138 School is Big** | Ein Enrollment: School is Big ist wahr, wenn der zugehörige School des Enrollment ist ein Big School. |
| **DR-139 Name** | Das Feld „Name“ des Grandparenthood wird nach folgender Priorität bestimmt:<br>1. der Grandparent Label, gefolgt von „ is grandparent of “, gefolgt von der Grandchild Label, wenn das Kennzeichen „Links“ gesetzt ist;<br>2. andernfalls „(“, gefolgt von der Upper Link, gefolgt von „ does not lead to “, gefolgt von der Lower Link, gefolgt von „)“. |
| **DR-140 Grandparent** | Ein Grandparenthood: Grandparent — aus dem zugehörigen Upper Link übernommen. |
| **DR-141 Upper Child** | Ein Grandparenthood: Upper Child — aus dem zugehörigen Upper Link übernommen. |
| **DR-142 Lower Parent** | Ein Grandparenthood: Lower Parent — aus dem zugehörigen Lower Link übernommen. |
| **DR-143 Grandchild** | Ein Grandparenthood: Grandchild — aus dem zugehörigen Lower Link übernommen. |
| **DR-144 Grandparent Label** | Ein Grandparenthood: Grandparent Label — aus dem zugehörigen Upper Link übernommen. |
| **DR-145 Grandchild Label** | Ein Grandparenthood: Grandchild Label — aus dem zugehörigen Lower Link übernommen. |
| **DR-146 Upper Holds** | Ein Grandparenthood: Upper Holds ist wahr, wenn der zugehörige Upper Link des Grandparenthood ist Parent of Holds. |
| **DR-147 Lower Holds** | Ein Grandparenthood: Lower Holds ist wahr, wenn der zugehörige Lower Link des Grandparenthood ist Parent of Holds. |
| **DR-148 Links** | Ein Grandparenthood gilt als erfüllend, wenn alles Folgende gilt: der Upper Child der Lower Parent ist und der Grandparent nicht der Grandchild ist. |
| **DR-149 Chain is on** | Ein Grandparenthood: Chain is on ist wahr, wenn der zugehörige Reasoning des Grandparenthood ist on. |
| **DR-150 Grandparent is Defined** | Ein Grandparenthood: Grandparent is Defined ist wahr, wenn der zugehörige Reasoning des Grandparenthood ist defined. |
| **DR-151 Holds** | Ein Grandparenthood gilt als haltend, wenn alles Folgende gilt: das Kennzeichen „Links“ gesetzt ist; das Kennzeichen „Chain is on“ gesetzt ist; das Kennzeichen „Grandparent is Defined“ gesetzt ist; das Kennzeichen „Upper Holds“ gesetzt ist; und das Kennzeichen „Lower Holds“ gesetzt ist. |
| **DR-152 Holds Unit** | Das Feld „Holds Unit“ des Grandparenthood wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Holds“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-153 Pair Key** | Das Feld „Pair Key“ des Grandparenthood wird nach folgender Priorität bestimmt:<br>1. der Grandparent, gefolgt von „|isGrandparentOf|“, gefolgt von der Grandchild, wenn das Kennzeichen „Links“ gesetzt ist;<br>2. andernfalls eine leere Zeichenkette. |
| **DR-154 First Holding Path** | Ein Grandparenthood: First Holding Path ist der kleinste Wert von Path Number über die Grandparenthoods des Grandparenthood, die Unit halten. |
| **DR-155 Is Concluded** | Ein Grandparenthood gilt als concluded, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist und der Path Number der First Holding Path ist. |
| **DR-156 Name** | Ein Ancestry: Name wird berechnet als der Ancestor Label, gefolgt von „ is ancestor of “, gefolgt von der Descendant Label. |
| **DR-157 Ancestor Label** | Ein Ancestry: Ancestor Label — aus dem zugehörigen Ancestor übernommen. |
| **DR-158 Descendant Label** | Ein Ancestry: Descendant Label — aus dem zugehörigen Descendant übernommen. |
| **DR-159 Subproperty is on** | Ein Ancestry: Subproperty is on ist wahr, wenn der zugehörige Reasoning des Ancestry ist on. |
| **DR-160 Ancestor is Defined** | Ein Ancestry: Ancestor is Defined ist wahr, wenn der zugehörige Reasoning des Ancestry ist defined. |
| **DR-161 Pair Key** | Ein Ancestry: Pair Key wird berechnet als der Ancestor, gefolgt von „|“, gefolgt von der Descendant. |
| **DR-162 Holding Parenthood Count** | Ein Ancestry: Holding Parenthood Count ist die Anzahl der Parenthoods des Ancestry, die Parent of Holds sind. |
| **DR-163 Follows From Parenthood** | Ein Ancestry gilt als From Parenthood erfüllend, wenn alles Folgende gilt: das Kennzeichen „Subproperty is on“ gesetzt ist; das Kennzeichen „Ancestor is Defined“ gesetzt ist; und der Holding Parenthood Count größer ist als 0. |
| **DR-164 Holds Directly** | Ein Ancestry gilt als Directly haltend, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Stated“ gesetzt ist oder das Kennzeichen „Follows From Parenthood“ gesetzt ist. |
| **DR-165 Count of Paths in Round1** | Ein Ancestry: Count of Paths in Round1 ist die Gesamtsumme von Fires in Round1 Unit über die mit dem Ancestry verbundenen Ancestry Paths. |
| **DR-166 Holds After Round1** | Ein Ancestry gilt als After Round1 haltend, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Holds Directly“ gesetzt ist oder der Count of Paths in Round1 größer ist als 0. |
| **DR-167 Count of Paths in Round2** | Ein Ancestry: Count of Paths in Round2 ist die Gesamtsumme von Fires in Round2 Unit über die mit dem Ancestry verbundenen Ancestry Paths. |
| **DR-168 Holds After Round2** | Ein Ancestry gilt als After Round2 haltend, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Holds After Round1“ gesetzt ist oder der Count of Paths in Round2 größer ist als 0. |
| **DR-169 Count of Paths in Round3** | Ein Ancestry: Count of Paths in Round3 ist die Gesamtsumme von Fires in Round3 Unit über die mit dem Ancestry verbundenen Ancestry Paths. |
| **DR-170 Holds After Round3** | Ein Ancestry gilt als After Round3 haltend, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Holds After Round2“ gesetzt ist oder der Count of Paths in Round3 größer ist als 0. |
| **DR-171 Holds** | Ein Ancestry gilt als haltend nur dann, wenn der Ancestry gilt als After Round3 haltend. |
| **DR-172 Is Concluded** | Ein Ancestry gilt als concluded, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-173 Is Concluded From Parenthood** | Ein Ancestry gilt als ein Concluded From Parenthood, wenn alles Folgende gilt: das Kennzeichen „Is Concluded“ gesetzt ist und das Kennzeichen „Follows From Parenthood“ gesetzt ist. |
| **DR-174 Is Concluded Through Others** | Ein Ancestry gilt als ein Concluded Through Others, wenn alles Folgende gilt: das Kennzeichen „Is Concluded“ gesetzt ist und das Kennzeichen „Follows From Parenthood“ nicht gesetzt ist. |
| **DR-175 Count of Pending Paths** | Ein Ancestry: Count of Pending Paths ist die Gesamtsumme von Pending Unit über die mit dem Ancestry verbundenen Ancestry Paths. |
| **DR-176 Is Pending** | Ein Ancestry gilt als pending, wenn der Count of Pending Paths größer ist als 0. |
| **DR-177 Name** | Ein Ancestry Path: Name wird berechnet als der Ancestor Label, gefolgt von „ is ancestor of “, gefolgt von der Descendant Label, gefolgt von „ through “, gefolgt von der Middle Label. |
| **DR-178 Ancestor Label** | Ein Ancestry Path: Ancestor Label — aus dem zugehörigen Upper übernommen. |
| **DR-179 Middle Label** | Ein Ancestry Path: Middle Label ist der Descendant Label des zugehörigen Upper des Ancestry Path. |
| **DR-180 Descendant Label** | Ein Ancestry Path: Descendant Label — aus dem zugehörigen Lower übernommen. |
| **DR-181 Transitive is on** | Ein Ancestry Path: Transitive is on ist wahr, wenn der zugehörige Reasoning des Ancestry Path ist on. |
| **DR-182 Upper Holds Directly** | Ein Ancestry Path: Upper Holds Directly ist wahr, wenn der zugehörige Upper des Ancestry Path ist Holds Directly. |
| **DR-183 Lower Holds Directly** | Ein Ancestry Path: Lower Holds Directly ist wahr, wenn der zugehörige Lower des Ancestry Path ist Holds Directly. |
| **DR-184 Upper Holds After Round1** | Ein Ancestry Path: Upper Holds After Round1 ist wahr, wenn der zugehörige Upper des Ancestry Path ist Holds After Round1. |
| **DR-185 Lower Holds After Round1** | Ein Ancestry Path: Lower Holds After Round1 ist wahr, wenn der zugehörige Lower des Ancestry Path ist Holds After Round1. |
| **DR-186 Upper Holds After Round2** | Ein Ancestry Path: Upper Holds After Round2 ist wahr, wenn der zugehörige Upper des Ancestry Path ist Holds After Round2. |
| **DR-187 Lower Holds After Round2** | Ein Ancestry Path: Lower Holds After Round2 ist wahr, wenn der zugehörige Lower des Ancestry Path ist Holds After Round2. |
| **DR-188 Upper Holds** | Ein Ancestry Path: Upper Holds ist wahr, wenn der zugehörige Upper des Ancestry Path ist Holds. |
| **DR-189 Lower Holds** | Ein Ancestry Path: Lower Holds ist wahr, wenn der zugehörige Lower des Ancestry Path ist Holds. |
| **DR-190 Whole Holds** | Ein Ancestry Path: Whole Holds ist wahr, wenn der zugehörige Whole des Ancestry Path ist Holds. |
| **DR-191 Fires in Round1 Unit** | Das Feld „Fires in Round1 Unit“ des Ancestry Path wird nach folgender Priorität bestimmt:<br>1. 1, wenn alles Folgende gilt: das Kennzeichen „Transitive is on“ gesetzt ist; das Kennzeichen „Upper Holds Directly“ gesetzt ist; und das Kennzeichen „Lower Holds Directly“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-192 Fires in Round2 Unit** | Das Feld „Fires in Round2 Unit“ des Ancestry Path wird nach folgender Priorität bestimmt:<br>1. 1, wenn alles Folgende gilt: das Kennzeichen „Transitive is on“ gesetzt ist; das Kennzeichen „Upper Holds After Round1“ gesetzt ist; und das Kennzeichen „Lower Holds After Round1“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-193 Fires in Round3 Unit** | Das Feld „Fires in Round3 Unit“ des Ancestry Path wird nach folgender Priorität bestimmt:<br>1. 1, wenn alles Folgende gilt: das Kennzeichen „Transitive is on“ gesetzt ist; das Kennzeichen „Upper Holds After Round2“ gesetzt ist; und das Kennzeichen „Lower Holds After Round2“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-194 Pending Unit** | Das Feld „Pending Unit“ des Ancestry Path wird nach folgender Priorität bestimmt:<br>1. 1, wenn alles Folgende gilt: das Kennzeichen „Transitive is on“ gesetzt ist; das Kennzeichen „Upper Holds“ gesetzt ist; das Kennzeichen „Lower Holds“ gesetzt ist; und das Kennzeichen „Whole Holds“ nicht gesetzt ist;<br>2. andernfalls 0. |
| **DR-195 Name** | Ein Grade Level Record: Name wird berechnet als der Individual Label, gefolgt von „ has grade level “, gefolgt von der Grade Level. |
| **DR-196 Individual Label** | Ein Grade Level Record: Individual Label — aus dem zugehörigen Individual übernommen. |
| **DR-197 Individual Latest Seq** | Ein Grade Level Record: Individual Latest Seq ist der Latest Grade Level Seq des zugehörigen Individual des Grade Level Record. |
| **DR-198 Is Current** | Ein Grade Level Record gilt als ein Current, wenn alles Folgende gilt: das Kennzeichen „Is on“ gesetzt ist und der Stated Seq der Individual Latest Seq ist. |
| **DR-199 Name** | Ein Role Record: Name wird berechnet als der Individual Label, gefolgt von „ has role “, gefolgt von die Role. |
| **DR-200 Individual Label** | Ein Role Record: Individual Label — aus dem zugehörigen Individual übernommen. |
| **DR-201 Individual Latest Seq** | Ein Role Record: Individual Latest Seq ist der Latest Role Seq des zugehörigen Individual des Role Record. |
| **DR-202 Is Current** | Ein Role Record gilt als ein Current, wenn alles Folgende gilt: das Kennzeichen „Is on“ gesetzt ist und der Stated Seq der Individual Latest Seq ist. |
| **DR-203 Name** | Ein Other Fact: Name wird berechnet als der Subject, gefolgt von ein Leerzeichen, gefolgt von der Property, gefolgt von ein Leerzeichen, gefolgt von der Object Text. |
| **DR-204 Symmetric is on** | Ein Other Fact: Symmetric is on ist wahr, wenn der zugehörige Reasoning des Other Fact ist on. |
| **DR-205 Property is Symmetric** | Ein Other Fact: Property is Symmetric ist wahr, wenn der zugehörige Property des Other Fact ist ein Symmetric. |
| **DR-206 Property is Individual** | Ein Other Fact: Property is Individual ist wahr, wenn der zugehörige Property des Other Fact ist ein Individual. |
| **DR-207 Pair Key** | Ein Other Fact: Pair Key wird berechnet als der Property, gefolgt von „|“, gefolgt von der Subject, gefolgt von „|“, gefolgt von der Object Text. |
| **DR-208 Reverse Key** | Ein Other Fact: Reverse Key wird berechnet als der Property, gefolgt von „|“, gefolgt von der Object Text, gefolgt von „|“, gefolgt von der Subject. |
| **DR-209 Reverse Stated Count** | Ein Other Fact: Reverse Stated Count ist die Anzahl der mit dem Other Fact verbundenen Other Facts. |
| **DR-210 Reverse is Stated** | Ein Other Fact ist markiert als Reverse is Stated, wenn der Reverse Stated Count größer ist als 0. |
| **DR-211 Mirror is Concluded** | Ein Other Fact ist markiert als Mirror is Concluded, wenn alles Folgende gilt: das Kennzeichen „Symmetric is on“ gesetzt ist; das Kennzeichen „Property is Symmetric“ gesetzt ist; das Kennzeichen „Property is Individual“ gesetzt ist; und das Kennzeichen „Reverse is Stated“ nicht gesetzt ist. |
| **DR-212 Name** | Ein Other Property: Name entspricht Label. |
| **DR-213 Value is Individual** | Ein Other Property ist markiert als Value is Individual, wenn der Property Kind „object“ ist. |
| **DR-214 Count of Stated Facts** | Ein Other Property: Count of Stated Facts ist die Anzahl der mit dem Other Property verbundenen Other Facts. |
| **DR-215 Name** | Eine Property Definition: Name entspricht Label. |
| **DR-216 Grandparent Defined Unit** | Das Feld „Grandparent Defined Unit“ der Property Definition wird nach folgender Priorität bestimmt:<br>1. 1, wenn alles Folgende gilt: das Kennzeichen „Is Defined“ gesetzt ist und der Property Definition ID „isGrandparentOf“ ist;<br>2. andernfalls 0. |
| **DR-217 Ancestor Defined Unit** | Das Feld „Ancestor Defined Unit“ der Property Definition wird nach folgender Priorität bestimmt:<br>1. 1, wenn alles Folgende gilt: das Kennzeichen „Is Defined“ gesetzt ist und der Property Definition ID „isAncestorOf“ ist;<br>2. andernfalls 0. |
| **DR-218 Name** | Ein Pick Group: Name entspricht Label. |
| **DR-219 Name** | Ein Pick Link: Name entspricht Pick Link ID. |
| **DR-220 Name** | Eine Street Feature: Name entspricht Label. |
| **DR-221 Name** | Ein Street Feature Group: Name entspricht Label. |
| **DR-222 Name** | Ein Fact Pattern: Name entspricht Fact Pattern ID. |
| **DR-223 Name** | Ein Page Text: Name entspricht Page Text ID. |

## 5 Rückverfolgbarkeit zum Schema

_Die Ausdrucksspalte ist die Definition der Regel in Dokumentation-Notation —
dieselbe Logik, die das Regelbuch speichert, geschrieben für Fachleser._

| Schema-Element | Art | Ausdruck |
|----------------|------|------------|
| **Reasoning.Name** | Formel | `Label` |
| **Reasoning.CountOfPeople** | Rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfSchools** | Rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedParentOf** | Rollup | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfStatedChildOf** | Rollup | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfStatedMarriages** | Rollup | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfStatedFriendships** | Rollup | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfStatedEnrollments** | Rollup | `Count(Enrollments via Reasoning)` |
| **Reasoning.CountOfStatedIndividualFacts** | Rollup | `Sum(Individuals.StatedFactCount via Reasoning)` |
| **Reasoning.CountOfCurrentGradeLevels** | Rollup | `Count(GradeLevelRecords via Reasoning)` |
| **Reasoning.CountOfCurrentRoles** | Rollup | `Count(RoleRecords via Reasoning)` |
| **Reasoning.CountOfOtherFacts** | Rollup | `Count(OtherFacts via Reasoning)` |
| **Reasoning.CountOfStatedAncestries** | Rollup | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | Formel | `CountOfStatedParentOf + CountOfStatedChildOf + CountOfStatedMarriages + CountOfStatedFriendships + CountOfStatedEnrollments + CountOfStatedAncestries + CountOfStatedIndividualFacts + CountOfCurrentGradeLevels + CountOfCurrentRoles + CountOfOtherFacts` |
| **Reasoning.CountOfChildOfConclusions** | Rollup | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfParentOfConclusions** | Rollup | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfMirroredMarriages** | Rollup | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfMirroredFriendships** | Rollup | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfMirroredOtherFacts** | Rollup | `Count(OtherFacts via Reasoning)` |
| **Reasoning.CountOfGrandparentConclusions** | Rollup | `Count(Grandparenthoods via Reasoning)` |
| **Reasoning.CountOfPersonConclusions** | Rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStudentConclusions** | Rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfSchoolConclusions** | Rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfAncestorsFromParenthoods** | Rollup | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfAncestorsThroughOthers** | Rollup | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfConclusions** | Formel | `CountOfChildOfConclusions + CountOfParentOfConclusions + CountOfMirroredMarriages + CountOfMirroredFriendships + CountOfGrandparentConclusions + CountOfAncestorsFromParenthoods + CountOfAncestorsThroughOthers + CountOfPersonConclusions + CountOfStudentConclusions + CountOfSchoolConclusions + CountOfMirroredOtherFacts` |
| **Reasoning.CountOfContradictions** | Rollup | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfPersonSchools** | Rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfAxiomViolations** | Formel | `CountOfSelfParenthoods + CountOfReversedParenthoods + CountOfSelfMarriages + CountOfSelfFriendships + CountOfPersonSchools` |
| **Reasoning.CountOfSelfFriendships** | Rollup | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfSelfMarriages** | Rollup | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfReversedParenthoods** | Rollup | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfSelfParenthoods** | Rollup | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfBigSchools** | Rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.IsConsistent** | Formel | `And(CountOfContradictions = 0, CountOfAxiomViolations = 0)` |
| **Reasoning.CountOfPendingAncestries** | Rollup | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfDefinedGrandparent** | Rollup | `Sum(PropertyDefinitions.GrandparentDefinedUnit via Reasoning)` |
| **Reasoning.GrandparentIsDefined** | Formel | `CountOfDefinedGrandparent > 0` |
| **Reasoning.CountOfDefinedAncestor** | Rollup | `Sum(PropertyDefinitions.AncestorDefinedUnit via Reasoning)` |
| **Reasoning.AncestorIsDefined** | Formel | `CountOfDefinedAncestor > 0` |
| **Reasoning.IsComplete** | Formel | `CountOfPendingAncestries = 0` |
| **Reasoning.Summary** | Formel | `Concat(CountOfStatedFacts, " stated facts, ", CountOfConclusions, " conclusions, ", CountOfContradictions, " contradictions")` |
| **Portraits.Name** | Formel | `DisplayName` |
| **Individuals.Name** | Formel | `Label` |
| **Individuals.PortraitImage** | Nachschlagewert | `Lookup(Portraits.Image via Portrait)` |
| **Individuals.PortraitName** | Nachschlagewert | `Lookup(Portraits.DisplayName via Portrait)` |
| **Individuals.PortraitPage** | Nachschlagewert | `Lookup(Portraits.Page via Portrait)` |
| **Individuals.SymmetricIsOn** | Nachschlagewert | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Individuals.DomainRangeIsOn** | Nachschlagewert | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.SubclassIsOn** | Nachschlagewert | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.HasAge** | Formel | `Age <> ""` |
| **Individuals.StatedFactCount** | Formel | `If(IsAssertedPerson, 1, 0) + If(IsAssertedStudent, 1, 0) + If(IsAssertedSchool, 1, 0) + If(HasAge, 1, 0)` |
| **Individuals.CountOfGradeLevelRecords** | Rollup | `Count(GradeLevelRecords via Individual)` |
| **Individuals.LatestGradeLevelSeq** | Rollup | `Max(GradeLevelRecords.StatedSeq via Individual)` |
| **Individuals.LatestGradeLevelRecord** | Formel | `If(CountOfGradeLevelRecords > 0, Concat(IndividualId, "\|hasGradeLevel\|", LatestGradeLevelSeq), "")` |
| **Individuals.HasGradeLevel** | Nachschlagewert | `Lookup(GradeLevelRecords.IsOn via LatestGradeLevelRecord)` |
| **Individuals.CurrentGradeLevelRecord** | Formel | `If(HasGradeLevel, LatestGradeLevelRecord, "")` |
| **Individuals.GradeLevel** | Nachschlagewert | `Lookup(GradeLevelRecords.GradeLevel via CurrentGradeLevelRecord)` |
| **Individuals.CountOfRoleRecords** | Rollup | `Count(RoleRecords via Individual)` |
| **Individuals.LatestRoleSeq** | Rollup | `Max(RoleRecords.StatedSeq via Individual)` |
| **Individuals.LatestRoleRecord** | Formel | `If(CountOfRoleRecords > 0, Concat(IndividualId, "\|hasRole\|", LatestRoleSeq), "")` |
| **Individuals.HasRole** | Nachschlagewert | `Lookup(RoleRecords.IsOn via LatestRoleRecord)` |
| **Individuals.CurrentRoleRecord** | Formel | `If(HasRole, LatestRoleRecord, "")` |
| **Individuals.Role** | Nachschlagewert | `Lookup(RoleRecords.Role via CurrentRoleRecord)` |
| **Individuals.SchoolCount** | Rollup | `Count(Enrollments via Student)` |
| **Individuals.StudentCount** | Rollup | `Count(Enrollments via School)` |
| **Individuals.HasStudentEvidence** | Formel | `Or(SchoolCount > 0, HasGradeLevel, HasRole)` |
| **Individuals.IsStudentByDomain** | Formel | `And(DomainRangeIsOn, HasStudentEvidence)` |
| **Individuals.IsStudent** | Formel | `If(Or(IsAssertedStudent, IsStudentByDomain), True())` |
| **Individuals.IsStudentConcluded** | Formel | `If(And(IsStudentByDomain, Not(IsAssertedStudent)), True())` |
| **Individuals.IsPersonBySubclass** | Formel | `And(SubclassIsOn, IsStudent)` |
| **Individuals.IsPerson** | Formel | `If(Or(IsAssertedPerson, IsPersonBySubclass), True())` |
| **Individuals.IsPersonConcluded** | Formel | `If(And(IsPersonBySubclass, Not(IsAssertedPerson)), True())` |
| **Individuals.IsSchoolByRange** | Formel | `And(DomainRangeIsOn, StudentCount > 0)` |
| **Individuals.IsSchool** | Formel | `If(Or(IsAssertedSchool, IsSchoolByRange), True())` |
| **Individuals.IsSchoolConcluded** | Formel | `If(And(IsSchoolByRange, Not(IsAssertedSchool)), True())` |
| **Individuals.Classes** | Formel | `If(IsPerson, If(IsStudent, If(IsSchool, "Person, Student, School", "Person, Student"), If(IsSchool, "Person, School", "Person")), If(IsStudent, If(IsSchool, "Student, School", "Student"), If(IsSchool, "School", "")))` |
| **Individuals.ChildCount** | Rollup | `Count(Parenthoods via Parent)` |
| **Individuals.ParentCount** | Rollup | `Count(Parenthoods via Child)` |
| **Individuals.GrandchildCount** | Rollup | `Count(Grandparenthoods via Grandparent)` |
| **Individuals.GrandparentCount** | Rollup | `Count(Grandparenthoods via Grandchild)` |
| **Individuals.DescendantCount** | Rollup | `Count(Ancestries via Ancestor)` |
| **Individuals.AncestorCount** | Rollup | `Count(Ancestries via Descendant)` |
| **Individuals.StatedSpouseCount** | Rollup | `Count(Marriages via PartnerA)` |
| **Individuals.MirroredSpouseCount** | Rollup | `Count(Marriages via PartnerB)` |
| **Individuals.SpouseCount** | Formel | `StatedSpouseCount + MirroredSpouseCount` |
| **Individuals.StatedFriendCount** | Rollup | `Count(Friendships via FriendA)` |
| **Individuals.MirroredFriendCount** | Rollup | `Count(Friendships via FriendB)` |
| **Individuals.FriendCount** | Formel | `StatedFriendCount + MirroredFriendCount` |
| **Individuals.BigSchoolMinSize** | Nachschlagewert | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.IsBigSchool** | Formel | `If(And(IsSchool, StudentCount >= BigSchoolMinSize), True())` |
| **Individuals.IsEmptyBuilding** | Formel | `If(And(IsSchool, StudentCount = 0), True())` |
| **Individuals.BigSchoolEnrollmentCount** | Rollup | `Count(Enrollments via Student)` |
| **Individuals.AttendsBigSchool** | Formel | `If(BigSchoolEnrollmentCount > 0, True())` |
| **Individuals.IsPersonAndSchool** | Formel | `If(And(Or(IsPerson, IsStudent), IsSchool), True())` |
| **Parenthoods.Name** | Formel | `Concat(ParentLabel, " is parent of ", ChildLabel)` |
| **Parenthoods.ParentLabel** | Nachschlagewert | `Lookup(Individuals.Label via Parent)` |
| **Parenthoods.ChildLabel** | Nachschlagewert | `Lookup(Individuals.Label via Child)` |
| **Parenthoods.InverseIsOn** | Nachschlagewert | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **Parenthoods.SymmetricIsOn** | Nachschlagewert | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Parenthoods.DisjointIsOn** | Nachschlagewert | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **Parenthoods.ParentOfHolds** | Formel | `If(Or(IsStatedAsParentOf, And(InverseIsOn, IsStatedAsChildOf)), True())` |
| **Parenthoods.ChildOfHolds** | Formel | `If(Or(IsStatedAsChildOf, And(InverseIsOn, IsStatedAsParentOf)), True())` |
| **Parenthoods.ParentOfIsConcluded** | Formel | `If(And(ParentOfHolds, Not(IsStatedAsParentOf)), True())` |
| **Parenthoods.ChildOfIsConcluded** | Formel | `If(And(ChildOfHolds, Not(IsStatedAsChildOf)), True())` |
| **Parenthoods.ParentChildKey** | Formel | `Concat(Parent, "\|", Child)` |
| **Parenthoods.ChildParentKey** | Formel | `Concat(Child, "\|", Parent)` |
| **Parenthoods.SpouseAsStatedCount** | Rollup | `Count(Marriages via PairKey)` |
| **Parenthoods.SpouseAsMirroredCount** | Rollup | `Count(Marriages via PairKey)` |
| **Parenthoods.ParentIsSpouseOfChild** | Formel | `Or(SpouseAsStatedCount > 0, And(SymmetricIsOn, SpouseAsMirroredCount > 0))` |
| **Parenthoods.IsContradiction** | Formel | `If(And(DisjointIsOn, ParentOfHolds, ParentIsSpouseOfChild), True())` |
| **Parenthoods.IsSelfLink** | Formel | `If(And(ParentOfHolds, Parent = Child), True())` |
| **Parenthoods.ReverseRowCount** | Rollup | `Count(Parenthoods via ParentChildKey)` |
| **Parenthoods.IsReversed** | Formel | `If(And(ParentOfHolds, ReverseRowCount > 0, Parent <> Child), True())` |
| **Marriages.Name** | Formel | `Concat(PartnerALabel, " is spouse of ", PartnerBLabel)` |
| **Marriages.PartnerALabel** | Nachschlagewert | `Lookup(Individuals.Label via PartnerA)` |
| **Marriages.PartnerBLabel** | Nachschlagewert | `Lookup(Individuals.Label via PartnerB)` |
| **Marriages.SymmetricIsOn** | Nachschlagewert | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Marriages.PairKey** | Formel | `Concat(PartnerA, "\|", PartnerB)` |
| **Marriages.ReverseKey** | Formel | `Concat(PartnerB, "\|", PartnerA)` |
| **Marriages.ReverseStatedCount** | Rollup | `Count(Marriages via PairKey)` |
| **Marriages.ReverseIsStated** | Formel | `ReverseStatedCount > 0` |
| **Marriages.MirrorIsConcluded** | Formel | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Marriages.IsSelfLink** | Formel | `If(PartnerA = PartnerB, True())` |
| **Friendships.Name** | Formel | `Concat(FriendALabel, " is friend of ", FriendBLabel)` |
| **Friendships.FriendALabel** | Nachschlagewert | `Lookup(Individuals.Label via FriendA)` |
| **Friendships.FriendBLabel** | Nachschlagewert | `Lookup(Individuals.Label via FriendB)` |
| **Friendships.SymmetricIsOn** | Nachschlagewert | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Friendships.PairKey** | Formel | `Concat(FriendA, "\|", FriendB)` |
| **Friendships.ReverseKey** | Formel | `Concat(FriendB, "\|", FriendA)` |
| **Friendships.ReverseStatedCount** | Rollup | `Count(Friendships via PairKey)` |
| **Friendships.ReverseIsStated** | Formel | `ReverseStatedCount > 0` |
| **Friendships.MirrorIsConcluded** | Formel | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Friendships.IsSelfLink** | Formel | `If(FriendA = FriendB, True())` |
| **Enrollments.Name** | Formel | `Concat(StudentLabel, " attends ", SchoolLabel)` |
| **Enrollments.StudentLabel** | Nachschlagewert | `Lookup(Individuals.Label via Student)` |
| **Enrollments.SchoolLabel** | Nachschlagewert | `Lookup(Individuals.Label via School)` |
| **Enrollments.SchoolIsBig** | Nachschlagewert | `Lookup(Individuals.IsBigSchool via School)` |
| **Grandparenthoods.Name** | Formel | `If(Links, Concat(GrandparentLabel, " is grandparent of ", GrandchildLabel), Concat("(", UpperLink, " does not lead to ", LowerLink, ")"))` |
| **Grandparenthoods.Grandparent** | Nachschlagewert | `Lookup(Parenthoods.Parent via UpperLink)` |
| **Grandparenthoods.UpperChild** | Nachschlagewert | `Lookup(Parenthoods.Child via UpperLink)` |
| **Grandparenthoods.LowerParent** | Nachschlagewert | `Lookup(Parenthoods.Parent via LowerLink)` |
| **Grandparenthoods.Grandchild** | Nachschlagewert | `Lookup(Parenthoods.Child via LowerLink)` |
| **Grandparenthoods.GrandparentLabel** | Nachschlagewert | `Lookup(Parenthoods.ParentLabel via UpperLink)` |
| **Grandparenthoods.GrandchildLabel** | Nachschlagewert | `Lookup(Parenthoods.ChildLabel via LowerLink)` |
| **Grandparenthoods.UpperHolds** | Nachschlagewert | `Lookup(Parenthoods.ParentOfHolds via UpperLink)` |
| **Grandparenthoods.LowerHolds** | Nachschlagewert | `Lookup(Parenthoods.ParentOfHolds via LowerLink)` |
| **Grandparenthoods.Links** | Formel | `And(UpperChild = LowerParent, Grandparent <> Grandchild)` |
| **Grandparenthoods.ChainIsOn** | Nachschlagewert | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **Grandparenthoods.GrandparentIsDefined** | Nachschlagewert | `Lookup(Reasoning.GrandparentIsDefined via Reasoning)` |
| **Grandparenthoods.Holds** | Formel | `If(And(Links, ChainIsOn, GrandparentIsDefined, UpperHolds, LowerHolds), True())` |
| **Grandparenthoods.HoldsUnit** | Formel | `If(Holds, 1, 0)` |
| **Grandparenthoods.PairKey** | Formel | `If(Links, Concat(Grandparent, "\|isGrandparentOf\|", Grandchild), "")` |
| **Grandparenthoods.FirstHoldingPath** | Rollup | `Min(Grandparenthoods.PathNumber via PairKey)` |
| **Grandparenthoods.IsConcluded** | Formel | `If(And(Holds, PathNumber = FirstHoldingPath), True())` |
| **Ancestries.Name** | Formel | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel)` |
| **Ancestries.AncestorLabel** | Nachschlagewert | `Lookup(Individuals.Label via Ancestor)` |
| **Ancestries.DescendantLabel** | Nachschlagewert | `Lookup(Individuals.Label via Descendant)` |
| **Ancestries.SubpropertyIsOn** | Nachschlagewert | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **Ancestries.AncestorIsDefined** | Nachschlagewert | `Lookup(Reasoning.AncestorIsDefined via Reasoning)` |
| **Ancestries.PairKey** | Formel | `Concat(Ancestor, "\|", Descendant)` |
| **Ancestries.HoldingParenthoodCount** | Rollup | `Count(Parenthoods via ParentChildKey)` |
| **Ancestries.FollowsFromParenthood** | Formel | `And(SubpropertyIsOn, AncestorIsDefined, HoldingParenthoodCount > 0)` |
| **Ancestries.HoldsDirectly** | Formel | `If(Or(IsStated, FollowsFromParenthood), True())` |
| **Ancestries.CountOfPathsInRound1** | Rollup | `Sum(AncestryPaths.FiresInRound1Unit via Whole)` |
| **Ancestries.HoldsAfterRound1** | Formel | `If(Or(HoldsDirectly, CountOfPathsInRound1 > 0), True())` |
| **Ancestries.CountOfPathsInRound2** | Rollup | `Sum(AncestryPaths.FiresInRound2Unit via Whole)` |
| **Ancestries.HoldsAfterRound2** | Formel | `If(Or(HoldsAfterRound1, CountOfPathsInRound2 > 0), True())` |
| **Ancestries.CountOfPathsInRound3** | Rollup | `Sum(AncestryPaths.FiresInRound3Unit via Whole)` |
| **Ancestries.HoldsAfterRound3** | Formel | `If(Or(HoldsAfterRound2, CountOfPathsInRound3 > 0), True())` |
| **Ancestries.Holds** | Formel | `If(HoldsAfterRound3, True())` |
| **Ancestries.IsConcluded** | Formel | `If(And(Holds, Not(IsStated)), True())` |
| **Ancestries.IsConcludedFromParenthood** | Formel | `If(And(IsConcluded, FollowsFromParenthood), True())` |
| **Ancestries.IsConcludedThroughOthers** | Formel | `If(And(IsConcluded, Not(FollowsFromParenthood)), True())` |
| **Ancestries.CountOfPendingPaths** | Rollup | `Sum(AncestryPaths.PendingUnit via Whole)` |
| **Ancestries.IsPending** | Formel | `CountOfPendingPaths > 0` |
| **AncestryPaths.Name** | Formel | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel, " through ", MiddleLabel)` |
| **AncestryPaths.AncestorLabel** | Nachschlagewert | `Lookup(Ancestries.AncestorLabel via Upper)` |
| **AncestryPaths.MiddleLabel** | Nachschlagewert | `Lookup(Ancestries.DescendantLabel via Upper)` |
| **AncestryPaths.DescendantLabel** | Nachschlagewert | `Lookup(Ancestries.DescendantLabel via Lower)` |
| **AncestryPaths.TransitiveIsOn** | Nachschlagewert | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **AncestryPaths.UpperHoldsDirectly** | Nachschlagewert | `Lookup(Ancestries.HoldsDirectly via Upper)` |
| **AncestryPaths.LowerHoldsDirectly** | Nachschlagewert | `Lookup(Ancestries.HoldsDirectly via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound1** | Nachschlagewert | `Lookup(Ancestries.HoldsAfterRound1 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound1** | Nachschlagewert | `Lookup(Ancestries.HoldsAfterRound1 via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound2** | Nachschlagewert | `Lookup(Ancestries.HoldsAfterRound2 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound2** | Nachschlagewert | `Lookup(Ancestries.HoldsAfterRound2 via Lower)` |
| **AncestryPaths.UpperHolds** | Nachschlagewert | `Lookup(Ancestries.Holds via Upper)` |
| **AncestryPaths.LowerHolds** | Nachschlagewert | `Lookup(Ancestries.Holds via Lower)` |
| **AncestryPaths.WholeHolds** | Nachschlagewert | `Lookup(Ancestries.Holds via Whole)` |
| **AncestryPaths.FiresInRound1Unit** | Formel | `If(And(TransitiveIsOn, UpperHoldsDirectly, LowerHoldsDirectly), 1, 0)` |
| **AncestryPaths.FiresInRound2Unit** | Formel | `If(And(TransitiveIsOn, UpperHoldsAfterRound1, LowerHoldsAfterRound1), 1, 0)` |
| **AncestryPaths.FiresInRound3Unit** | Formel | `If(And(TransitiveIsOn, UpperHoldsAfterRound2, LowerHoldsAfterRound2), 1, 0)` |
| **AncestryPaths.PendingUnit** | Formel | `If(And(TransitiveIsOn, UpperHolds, LowerHolds, Not(WholeHolds)), 1, 0)` |
| **GradeLevelRecords.Name** | Formel | `Concat(IndividualLabel, " has grade level ", GradeLevel)` |
| **GradeLevelRecords.IndividualLabel** | Nachschlagewert | `Lookup(Individuals.Label via Individual)` |
| **GradeLevelRecords.IndividualLatestSeq** | Nachschlagewert | `Lookup(Individuals.LatestGradeLevelSeq via Individual)` |
| **GradeLevelRecords.IsCurrent** | Formel | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **RoleRecords.Name** | Formel | `Concat(IndividualLabel, " has role ", Role)` |
| **RoleRecords.IndividualLabel** | Nachschlagewert | `Lookup(Individuals.Label via Individual)` |
| **RoleRecords.IndividualLatestSeq** | Nachschlagewert | `Lookup(Individuals.LatestRoleSeq via Individual)` |
| **RoleRecords.IsCurrent** | Formel | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **OtherFacts.Name** | Formel | `Concat(Subject, " ", Property, " ", ObjectText)` |
| **OtherFacts.SymmetricIsOn** | Nachschlagewert | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **OtherFacts.PropertyIsSymmetric** | Nachschlagewert | `Lookup(OtherProperties.IsSymmetric via Property)` |
| **OtherFacts.PropertyIsIndividual** | Nachschlagewert | `Lookup(OtherProperties.ValueIsIndividual via Property)` |
| **OtherFacts.PairKey** | Formel | `Concat(Property, "\|", Subject, "\|", ObjectText)` |
| **OtherFacts.ReverseKey** | Formel | `Concat(Property, "\|", ObjectText, "\|", Subject)` |
| **OtherFacts.ReverseStatedCount** | Rollup | `Count(OtherFacts via PairKey)` |
| **OtherFacts.ReverseIsStated** | Formel | `ReverseStatedCount > 0` |
| **OtherFacts.MirrorIsConcluded** | Formel | `If(And(SymmetricIsOn, PropertyIsSymmetric, PropertyIsIndividual, Not(ReverseIsStated)), True())` |
| **OtherProperties.Name** | Formel | `Label` |
| **OtherProperties.ValueIsIndividual** | Formel | `If(PropertyKind = "object", True())` |
| **OtherProperties.CountOfStatedFacts** | Rollup | `Count(OtherFacts via Property)` |
| **PropertyDefinitions.Name** | Formel | `Label` |
| **PropertyDefinitions.GrandparentDefinedUnit** | Formel | `If(And(IsDefined, PropertyDefinitionId = "isGrandparentOf"), 1, 0)` |
| **PropertyDefinitions.AncestorDefinedUnit** | Formel | `If(And(IsDefined, PropertyDefinitionId = "isAncestorOf"), 1, 0)` |
| **PickGroups.Name** | Formel | `Label` |
| **PickLinks.Name** | Formel | `PickLinkId` |
| **StreetFeatures.Name** | Formel | `Label` |
| **StreetFeatureGroups.Name** | Formel | `Label` |
| **FactPatterns.Name** | Formel | `FactPatternId` |
| **PageTexts.Name** | Formel | `PageTextId` |

---

> **RuleSpeak®** — die von **Ronald G. Ross** geschaffene deklarative Geschäftsregel-Notation nach den Konventionen von **SBVR** — kommt bald. Bis dahin zeigt diese Seite die reguläre Dokumentation. [www.RonRoss.info](https://www.RonRoss.info)
