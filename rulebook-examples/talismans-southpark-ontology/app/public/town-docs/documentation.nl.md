# 📘 South Park ontology, in SDLAF — Documentatie

_Jessica Talisman's South Park ontology as an ordinary rulebook: Schema, Data, Lookups, Aggregations and side-effect-free Functions. Every fact her page can state is a row or a column of the table it is about (a person, a parenthood, a marriage, a friendship, an enrollment, a grade level), every one of her five rules is a field, and FactPatterns says where each kind of fact lives, so the same facts go to her ontology and come back. This rebuild added two rules to her five, here as in the ontology: Subproperty (a parent is an ancestor) and Transitive (an ancestor of an ancestor is an ancestor), in Ancestries and AncestryPaths._

> Declaratieve bedrijfsregels, gegenereerd uit het regelboek. Elke uitspraak
> drukt een waarheid van het bedrijfsdomein uit — het is geen procedure en geen
> imperatief. De formules van het regelboek zijn de enige bron van waarheid;
> dit document is hun lezing in klare taal.

## 1 Bedrijfsvocabulaire

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Reasoning** | The one world the rules reason over, and the switch of each rule: her five, and the two this rebuild added (Subproperty and Transitive). Every table links here, so each rule's switch is one lookup away from the field it gates, and every count of the world rolls up to this row. | — |
| Name | Gelijk aan label. | _The world's name._ |
| Label | Een gedefinieerd attribuut. | _The name the page shows._ |
| Big School Min Size | Een gedefinieerd attribuut. | _A setting of the town: a school with at least this many students is a big school._ |
| Big School is on | Waar wanneer een lege tekenreeks. | _A switch of the pages, never of the town: whether the pages show the class Big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Big School Student is on | Waar wanneer een lege tekenreeks. | _A switch of the pages, never of the town: whether the pages show the class At a big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Empty Building is on | Waar wanneer een lege tekenreeks. | _A switch of the pages, never of the town: whether the pages show the class Empty building (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Street Friends Play is on | Waar wanneer een lege tekenreeks. | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Juggler is on | Waar wanneer een lege tekenreeks. | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Sibling Fights is on | Waar wanneer een lege tekenreeks. | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Favorite Color is on | Waar wanneer een lege tekenreeks. | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Address is on | Waar wanneer een lege tekenreeks. | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Student Cap is on | Waar wanneer een lege tekenreeks. | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Go to School is on | Waar wanneer een lege tekenreeks. | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Big School is on | Waar wanneer een lege tekenreeks. | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street School Bus is on | Waar wanneer een lege tekenreeks. | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Empty School is on | Waar wanneer een lege tekenreeks. | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Speed | Een gedefinieerd attribuut. | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Street Note is Closed | Waar wanneer een lege tekenreeks. | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Inverse is on | Waar wanneer een lege tekenreeks. | _Her Inverse rule: a parenthood stated from one end is also true from the other._ |
| Symmetric is on | Waar wanneer een lege tekenreeks. | _Her Symmetric rule: a marriage or a friendship is true for both people._ |
| Chain is on | Waar wanneer een lege tekenreeks. | _Her Property chain rule: a parent of a parent is a grandparent._ |
| Domain Range is on | Waar wanneer een lege tekenreeks. | _Her Domain and range rule, as this rebuild tells it: who attends, or has a grade level or a role, is a Student (her explainer concludes Person there); the place attended is a School._ |
| Disjoint is on | Waar wanneer een lege tekenreeks. | _Her Disjoint rule: nobody is both the parent and the spouse of the same person._ |
| Subproperty is on | Waar wanneer een lege tekenreeks. | _The Subproperty rule, which this rebuild added: a parent is also an ancestor (isParentOf is a subproperty of isAncestorOf)._ |
| Transitive is on | Waar wanneer een lege tekenreeks. | _The Transitive rule, which this rebuild added: an ancestor of an ancestor is an ancestor (isAncestorOf is transitive)._ |
| Subclass is on | Waar wanneer een lege tekenreeks. | _The Subclass rule, which this rebuild added: a member of a class is a member of the class it is a kind of (a Student is a Person)._ |
| Count of People | Het aantal individuals van de reasoning dat person zijn. | _Individuals known to be a Person, asserted or concluded._ |
| Count of Schools | Het aantal individuals van de reasoning dat school zijn. | _Individuals known to be a School, asserted or concluded._ |
| Count of Stated Parent of | Het aantal parenthoods van de reasoning dat stated as parent of zijn. | _Stated isParentOf facts._ |
| Count of Stated Child of | Het aantal parenthoods van de reasoning dat stated as child of zijn. | _Stated isChildOf facts._ |
| Count of Stated Marriages | Het aantal marriages dat is gekoppeld aan de reasoning. | _Stated isSpouseOf facts._ |
| Count of Stated Friendships | Het aantal friendships dat is gekoppeld aan de reasoning. | _Stated isFriendOf facts._ |
| Count of Stated Enrollments | Het aantal enrollments dat is gekoppeld aan de reasoning. | _Stated attends facts._ |
| Count of Stated Individual Facts | Het totaal van stated fact count over de individuals gekoppeld aan de reasoning. | _Facts stated on an individual's own row: its asserted classes and its age._ |
| Count of Current Grade Levels | Het aantal grade level records van de reasoning dat current zijn. | _Grade levels in effect (one per individual)._ |
| Count of Current Roles | Het aantal role records van de reasoning dat current zijn. | _Roles in effect (one per individual)._ |
| Count of Other Facts | Het aantal other facts dat is gekoppeld aan de reasoning. | _Stated facts this model has no table or column for._ |
| Count of Stated Ancestries | Het aantal ancestries van de reasoning dat stated zijn. | _Ancestor facts somebody stated outright._ |
| Count of Stated Facts | Berekend als de count of stated parent of plus de count of stated child of plus de count of stated marriages plus de count of stated friendships plus de count of stated enrollments plus de count of stated ancestries plus de count of stated individual facts plus de count of current grade levels plus de count of current roles plus de count of other facts. | _Every stated fact in effect: what her page counts as stated._ |
| Count of Child of Conclusions | Het aantal parenthoods van de reasoning dat child of is concluded zijn. | _isChildOf facts the Inverse rule concludes._ |
| Count of Parent of Conclusions | Het aantal parenthoods van de reasoning dat parent of is concluded zijn. | _isParentOf facts the Inverse rule concludes._ |
| Count of Mirrored Marriages | Het aantal marriages van de reasoning dat mirror is concluded zijn. | _isSpouseOf facts the Symmetric rule concludes._ |
| Count of Mirrored Friendships | Het aantal friendships van de reasoning dat mirror is concluded zijn. | _isFriendOf facts the Symmetric rule concludes._ |
| Count of Mirrored Other Facts | Het aantal other facts van de reasoning dat mirror is concluded zijn. | _Facts about her other properties that the Symmetric rule concludes._ |
| Count of Grandparent Conclusions | Het aantal grandparenthoods van de reasoning dat concluded zijn. | _isGrandparentOf facts the Property chain rule concludes, each pair once._ |
| Count of Person Conclusions | Het aantal individuals van de reasoning dat person concluded zijn. | _Individuals concluded (not asserted) to be a Person: by the Subclass rule, from being a Student._ |
| Count of Student Conclusions | Het aantal individuals van de reasoning dat student concluded zijn. | _Individuals concluded (not asserted) to be a Student: by the Domain and range rule._ |
| Count of School Conclusions | Het aantal individuals van de reasoning dat school concluded zijn. | _Individuals concluded (not asserted) to be a School._ |
| Count of Ancestors From Parenthoods | Het aantal ancestries van de reasoning dat concluded from parenthood zijn. | _Ancestors the Subproperty rule concludes: a parent, whom nobody stated to be an ancestor._ |
| Count of Ancestors Through Others | Het aantal ancestries van de reasoning dat concluded through others zijn. | _Ancestors the Transitive rule concludes: an ancestor of an ancestor._ |
| Count of Conclusions | Berekend als de count of child of conclusions plus de count of parent of conclusions plus de count of mirrored marriages plus de count of mirrored friendships plus de count of grandparent conclusions plus de count of ancestors from parenthoods plus de count of ancestors through others plus de count of person conclusions plus de count of student conclusions plus de count of school conclusions plus de count of mirrored other facts. | _Every fact the rules conclude that nobody stated._ |
| Count of Contradictions | Het aantal parenthoods van de reasoning dat contradiction zijn. | _Parenthoods the Disjoint rule objects to._ |
| Count of Person Schools | Het aantal individuals van de reasoning dat person and school zijn. | _Individuals that are both a person and a school._ |
| Count of Axiom Violations | Berekend als de count of self parenthoods plus de count of reversed parenthoods plus de count of self marriages plus de count of self friendships plus de count of person schools. | _What the ontology's own axioms forbid and the rows state anyway: self links, parenthoods both ways, a person that is a school. Her explainer refuses a self link without a word; here it is counted._ |
| Count of Self Friendships | Het aantal friendships van de reasoning dat self link zijn. | _Friendships of someone with themselves._ |
| Count of Self Marriages | Het aantal marriages van de reasoning dat self link zijn. | _Marriages of someone with themselves._ |
| Count of Reversed Parenthoods | Het aantal parenthoods van de reasoning dat reversed zijn. | _Parenthoods that run both ways between two people._ |
| Count of Self Parenthoods | Het aantal parenthoods van de reasoning dat self link zijn. | _Parenthoods of someone with themselves._ |
| Count of Big Schools | Het aantal individuals van de reasoning dat big school zijn. | _How many big schools the town has._ |
| Is Consistent | Waar wanneer al het volgende geldt: de count of contradictions 0 is en de count of axiom violations 0 is. | _No contradiction of her disjoint rule, and nothing the ontology's axioms forbid._ |
| Count of Pending Ancestries | Het aantal ancestries van de reasoning dat pending zijn. | _Ancestors the Transitive rule concludes and three rounds did not reach (a line of more than 8 links)._ |
| Count of Defined Grandparent | Het totaal van grandparent defined unit over de property definitions gekoppeld aan de reasoning. | _1 when isGrandparentOf is in the town's ontology._ |
| Grandparent is Defined | Waar wanneer de count of defined grandparent groter is dan 0. | _isGrandparentOf is in the town's ontology: switched off, the Property chain concludes no grandparent._ |
| Count of Defined Ancestor | Het totaal van ancestor defined unit over de property definitions gekoppeld aan de reasoning. | _1 when isAncestorOf is in the town's ontology._ |
| Ancestor is Defined | Waar wanneer de count of defined ancestor groter is dan 0. | _isAncestorOf is in the town's ontology: switched off, the Subproperty rule concludes no ancestor (and so Transitive none either)._ |
| Is Complete | Waar wanneer de count of pending ancestries 0 is. | _True when nothing is left to conclude: no two ancestries that hold meet without the ancestry they make up holding too._ |
| Summary | Berekend als de count of stated facts, gevolgd door ‘ stated facts, ’, gevolgd door de count of conclusions, gevolgd door ‘ conclusions, ’, gevolgd door de count of contradictions, gevolgd door ‘ contradictions’. | _The whole world in one line._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Label | Big School Min Size | Big School is on | Big School Student is on | Empty Building is on | Street Friends Play is on | Street Juggler is on | Street Sibling Fights is on | Street Favorite Color is on | Street Address is on | Street Student Cap is on | Street Go to School is on | Street Big School is on | Street School Bus is on | Street Empty School is on | Street Speed | Street Note is Closed | Inverse is on | Symmetric is on | Chain is on | Domain Range is on | Disjoint is on | Subproperty is on | Transitive is on | Subclass is on | Count of People ƒ | Count of Schools ƒ | Count of Stated Parent of ƒ | Count of Stated Child of ƒ | Count of Stated Marriages ƒ | Count of Stated Friendships ƒ | Count of Stated Enrollments ƒ | Count of Stated Individual Facts ƒ | Count of Current Grade Levels ƒ | Count of Current Roles ƒ | Count of Other Facts ƒ | Count of Stated Ancestries ƒ | Count of Stated Facts ƒ | Count of Child of Conclusions ƒ | Count of Parent of Conclusions ƒ | Count of Mirrored Marriages ƒ | Count of Mirrored Friendships ƒ | Count of Mirrored Other Facts ƒ | Count of Grandparent Conclusions ƒ | Count of Person Conclusions ƒ | Count of Student Conclusions ƒ | Count of School Conclusions ƒ | Count of Ancestors From Parenthoods ƒ | Count of Ancestors Through Others ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Person Schools ƒ | Count of Axiom Violations ƒ | Count of Self Friendships ƒ | Count of Self Marriages ƒ | Count of Reversed Parenthoods ƒ | Count of Self Parenthoods ƒ | Count of Big Schools ƒ | Is Consistent ƒ | Count of Pending Ancestries ƒ | Count of Defined Grandparent ƒ | Grandparent is Defined ƒ | Count of Defined Ancestor ƒ | Ancestor is Defined ƒ | Is Complete ƒ | Summary ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| South Park | South Park | 2 | true | true | true | true | true | true | true | true | true | true | true | true | true | 2 | true | true | true | false | true | false | false | false | false | 1 | 1 | 2 | 0 | 1 | 1 | 2 | 1 | 1 | 1 | 1 | 0 | 10 | 2 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | 1 | 0 | 0 | 7 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | true | 0 | 0 | false | 0 | false | true | 10 stated facts, 7 conclusions, 0 contradictions |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Portrait** | The picture of each individual, linked from its Fandom page (never downloaded). | — |
| Name | Gelijk aan display name. | _Order 1. The portrait's name._ |
| Display Name | Een gedefinieerd attribuut. | _The name on the portrait's Fandom page._ |
| Page | Een gedefinieerd attribuut. | _The Fandom page credited for the portrait._ |
| Image | Een gedefinieerd attribuut. | _The original Fandom image._ |
| Sort Order | Een gedefinieerd attribuut. | _Position in the credits._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Display Name | Page | Image | Sort Order |
|---|---|---|---|---|
| Marvin Marsh | Marvin Marsh | https://southpark.fandom.com/wiki/Marvin_Marsh | https://static.wikia.nocookie.net/southpark/images/d/db/Marsh-family-grandpa-marsh-w-purple-blanket.png/revision/latest | 1 |
| Randy Marsh | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | 2 |
| Sharon Marsh | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | 3 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Individual** | Every individual of the world (owl:Thing). What is said about one individual alone is a column of its row: its age, and whether it is asserted to be a Person or a School. Whether it IS a Person or a School is a formula, because the Domain and range rule can conclude it. Everything it is linked to (parents, children, grandchildren, descendants, spouses, friends, schools, students) rolls up here. | — |
| Name | Gelijk aan label. | _The individual's name._ |
| Label | Een gedefinieerd attribuut. | _The name the page shows._ |
| Sort Order | Een gedefinieerd attribuut. | _Position in the cast._ |
| Reasoning | Een gedefinieerd attribuut. | _The world this row belongs to._ |
| Portrait | Een gedefinieerd attribuut. | _The individual's picture._ |
| Portrait Image | Overgenomen van de gekoppelde portrait. | _The picture's address._ |
| Portrait Name | De display name van de gekoppelde portrait van de individual. | _Whose picture it is._ |
| Portrait Page | Overgenomen van de gekoppelde portrait. | _The page the picture is linked from._ |
| Symmetric is on | Waar wanneer de gekoppelde reasoning is on. | _The Symmetric rule's switch._ |
| Domain Range is on | Waar wanneer de gekoppelde reasoning is on. | _The Domain and range rule's switch._ |
| Subclass is on | Waar wanneer de gekoppelde reasoning is on. | _The Subclass rule's switch._ |
| Is Asserted Person | Waar wanneer een lege tekenreeks. | _Stated: this individual is a Person (her isA Person)._ |
| Is Asserted School | Waar wanneer een lege tekenreeks. | _Stated: this individual is a School (her isA School)._ |
| Is Asserted Student | Waar wanneer een lege tekenreeks. | _Stated: this individual is a Student (her isA Student, a class this rebuild added: a kind of Person)._ |
| Age | Een gedefinieerd attribuut. | _Stated age (her hasAge)._ |
| Has Age | Waar wanneer de age een waarde heeft. | _An age is stated._ |
| Stated Fact Count | Berekend als het aantal van de volgende voorwaarden dat geldt: de vlag ‘asserted person’ is gezet; de vlag ‘asserted student’ is gezet; de vlag ‘asserted school’ is gezet; en de vlag ‘age’ is gezet. | _Facts stated on this row itself._ |
| Count of Grade Level Records | Het aantal grade level records dat is gekoppeld aan de individual. | _How many hasGradeLevel records this individual has, switched on or off._ |
| Latest Grade Level Seq | De hoogste waarde van stated seq over de grade level records gekoppeld aan de individual. | _When the latest hasGradeLevel record was stated._ |
| Latest Grade Level Record | Bepaald op prioriteit: de individual ID, gevolgd door ‘|hasGradeLevel|’, gevolgd door de latest grade level seq als de count of grade level records groter is dan 0; in alle andere gevallen een lege tekenreeks. | _Key of the latest hasGradeLevel record._ |
| Has Grade Level | Waar wanneer de gekoppelde latest grade level record is on. | _A hasGradeLevel value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Grade Level Record | Bepaald op prioriteit: de latest grade level record als de vlag ‘grade level’ is gezet; in alle andere gevallen een lege tekenreeks. | _Key of the hasGradeLevel record in effect, when there is one._ |
| Grade Level | Overgenomen van de gekoppelde current grade level record. | _The hasGradeLevel value in effect._ |
| Count of Role Records | Het aantal role records dat is gekoppeld aan de individual. | _How many hasRole records this individual has, switched on or off._ |
| Latest Role Seq | De hoogste waarde van stated seq over de role records gekoppeld aan de individual. | _When the latest hasRole record was stated._ |
| Latest Role Record | Bepaald op prioriteit: de individual ID, gevolgd door ‘|hasRole|’, gevolgd door de latest role seq als de count of role records groter is dan 0; in alle andere gevallen een lege tekenreeks. | _Key of the latest hasRole record._ |
| Has Role | Waar wanneer de gekoppelde latest role record is on. | _A hasRole value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Role Record | Bepaald op prioriteit: de latest role record als de vlag ‘role’ is gezet; in alle andere gevallen een lege tekenreeks. | _Key of the hasRole record in effect, when there is one._ |
| Role | Overgenomen van de gekoppelde current role record. | _The hasRole value in effect._ |
| School Count | Het aantal enrollments dat is gekoppeld aan de individual. | _Places this individual attends._ |
| Student Count | Het aantal enrollments dat is gekoppeld aan de individual. | _Individuals who attend this one._ |
| Has Student Evidence | Waar wanneer ten minste één van het volgende geldt: de school count groter is dan 0; de vlag ‘grade level’ is gezet; of de vlag ‘role’ is gezet. | _Something is stated that only a Student has: it attends a place, or has a grade level or a role (the domain of attends, hasGradeLevel and hasRole)._ |
| Is Student by Domain | Waar wanneer al het volgende geldt: de vlag ‘domain range is on’ is gezet en de vlag ‘student evidence’ is gezet. | _The Domain and range rule makes this individual a Student._ |
| Is Student | Waar wanneer ten minste één van het volgende geldt: de vlag ‘asserted student’ is gezet of de vlag ‘student by domain’ is gezet. | _Known to be a Student: asserted, or concluded by the Domain and range rule. Not known otherwise (never false)._ |
| Is Student Concluded | Waar wanneer al het volgende geldt: de vlag ‘student by domain’ is gezet en de vlag ‘asserted student’ niet is gezet. | _Concluded to be a Student, with nobody having stated it._ |
| Is Person by Subclass | Waar wanneer al het volgende geldt: de vlag ‘subclass is on’ is gezet en de vlag ‘student’ is gezet. | _The Subclass rule makes this individual a Person: it is a Student, and a Student is a kind of Person._ |
| Is Person | Waar wanneer ten minste één van het volgende geldt: de vlag ‘asserted person’ is gezet of de vlag ‘person by subclass’ is gezet. | _Known to be a Person: asserted, or concluded from being a Student by the Subclass rule. Not known otherwise (never false)._ |
| Is Person Concluded | Waar wanneer al het volgende geldt: de vlag ‘person by subclass’ is gezet en de vlag ‘asserted person’ niet is gezet. | _Concluded to be a Person (by the Subclass rule, from being a Student), with nobody having stated it._ |
| Is School by Range | Waar wanneer al het volgende geldt: de vlag ‘domain range is on’ is gezet en de student count groter is dan 0. | _The Domain and range rule makes this individual a School: somebody attends it._ |
| Is School | Waar wanneer ten minste één van het volgende geldt: de vlag ‘asserted school’ is gezet of de vlag ‘school by range’ is gezet. | _Known to be a School: asserted or concluded. Not known otherwise._ |
| Is School Concluded | Waar wanneer al het volgende geldt: de vlag ‘school by range’ is gezet en de vlag ‘asserted school’ niet is gezet. | _Concluded to be a School, with nobody having stated it._ |
| Classes | Bepaald op prioriteit: ‘Person, Student, School’ als de vlag ‘school’ is gezet, in alle andere gevallen ‘Person, Student’ als de vlag ‘student’ is gezet, in alle andere gevallen ‘Person, School’ als de vlag ‘school’ is gezet, in alle andere gevallen ‘Person’ als de vlag ‘person’ is gezet; ‘Student, School’ als de vlag ‘school’ is gezet, in alle andere gevallen ‘Student’ als de vlag ‘student’ is gezet; ‘School’ als de vlag ‘school’ is gezet; in alle andere gevallen een lege tekenreeks. | _What this individual is known to be._ |
| Child Count | Het aantal parenthoods van de individual dat parent of holds zijn. | _The is parent of links this individual's card lists: parenthoods in which it is the parent, stated that way, or concluded by the Inverse rule from an is child of._ |
| Parent Count | Het aantal parenthoods van de individual dat child of holds zijn. | _The is child of links this individual's card lists: parenthoods in which it is the child, stated that way, or concluded by the Inverse rule from an is parent of. A parenthood stated only as is parent of is not counted here until the Inverse rule is on._ |
| Grandchild Count | Het aantal grandparenthoods van de individual dat concluded zijn. | _Grandchildren the Property chain rule concludes._ |
| Grandparent Count | Het aantal grandparenthoods van de individual dat concluded zijn. | _Grandparents the Property chain rule concludes._ |
| Descendant Count | Het aantal ancestries van de individual dat voldoen aan: . | _Everybody this individual is an ancestor of, stated or concluded by the Subproperty and Transitive rules: with both off and nothing stated, nobody._ |
| Ancestor Count | Het aantal ancestries van de individual dat voldoen aan: . | _Everybody who is an ancestor of this individual, stated or concluded by the Subproperty and Transitive rules._ |
| Stated Spouse Count | Het aantal marriages dat is gekoppeld aan de individual. | _Marriages this individual stated._ |
| Mirrored Spouse Count | Het aantal marriages van de individual dat mirror is concluded zijn. | _Marriages stated by the other partner that the Symmetric rule mirrors to this one._ |
| Spouse Count | Berekend als de stated spouse count plus de mirrored spouse count. | _The is spouse of links this individual's card lists: the marriages it stated, and those stated by the other partner that the Symmetric rule concludes for it._ |
| Stated Friend Count | Het aantal friendships dat is gekoppeld aan de individual. | _Friendships this individual stated._ |
| Mirrored Friend Count | Het aantal friendships van de individual dat mirror is concluded zijn. | _Friendships stated by the other friend that the Symmetric rule mirrors to this one._ |
| Friend Count | Berekend als de stated friend count plus de mirrored friend count. | _The is friend of links this individual's card lists: the friendships it stated, and those stated by the other friend that the Symmetric rule concludes for it._ |
| Big School Min Size | Overgenomen van de gekoppelde reasoning. | _The town's setting BigSchoolMinSize, from the one Reasoning row._ |
| Is Big School | Waar wanneer al het volgende geldt: de vlag ‘school’ is gezet en de student count ten minste de big school min size is. | _A big school: a school with at least as many students as the town's setting (each who attends it is a Student, by the domain of attends). Open world: TRUE, or not known._ |
| Is Empty Building | Waar wanneer al het volgende geldt: de vlag ‘school’ is gezet en de student count 0 is. | _An empty building: a school nobody attends. Defined by the town from what is stated, so it follows the students, and never stated._ |
| Big School Enrollment Count | Het aantal enrollments van de individual dat school is big zijn. | _How many big schools this individual attends._ |
| Attends Big School | Waar wanneer de big school enrollment count groter is dan 0. | _Attends at least one big school._ |
| Is Person and School | Waar wanneer al het volgende geldt: ten minste één van het volgende geldt: de vlag ‘person’ is gezet of de vlag ‘student’ is gezet en de vlag ‘school’ is gezet. | _A contradiction: nothing is both a person and a school (the classes are disjoint, and a Student is a kind of Person, so a student that is a school counts too)._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Label | Sort Order | Portrait Image ƒ | Portrait Name ƒ | Portrait Page ƒ | Symmetric is on ƒ | Domain Range is on ƒ | Subclass is on ƒ | Is Asserted Person | Is Asserted School | Is Asserted Student | Age | Has Age ƒ | Stated Fact Count ƒ | Count of Grade Level Records ƒ | Latest Grade Level Seq ƒ | Latest Grade Level Record ƒ | Has Grade Level ƒ | Current Grade Level Record ƒ | Grade Level ƒ | Count of Role Records ƒ | Latest Role Seq ƒ | Latest Role Record ƒ | Has Role ƒ | Current Role Record ƒ | Role ƒ | School Count ƒ | Student Count ƒ | Has Student Evidence ƒ | Is Student by Domain ƒ | Is Student ƒ | Is Student Concluded ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Person Concluded ƒ | Is School by Range ƒ | Is School ƒ | Is School Concluded ƒ | Classes ƒ | Child Count ƒ | Parent Count ƒ | Grandchild Count ƒ | Grandparent Count ƒ | Descendant Count ƒ | Ancestor Count ƒ | Stated Spouse Count ƒ | Mirrored Spouse Count ƒ | Spouse Count ƒ | Stated Friend Count ƒ | Mirrored Friend Count ƒ | Friend Count ƒ | Big School Min Size ƒ | Is Big School ƒ | Is Empty Building ƒ | Big School Enrollment Count ƒ | Attends Big School ƒ | Is Person and School ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy | Randy | 2 | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 2 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |
| Stan | Stan | 3 | https://static.wikia.nocookie.net/southpark/images/c/c6/Stan-marsh-0.png/revision/latest | Stan Marsh | https://southpark.fandom.com/wiki/Stan_Marsh | true | true | false | true | false | false | — | false | 1 | 1 | 8 | Stan\|hasGradeLevel\|8 | true | Stan\|hasGradeLevel\|8 | 4 | 1 | 9 | Stan\|hasRole\|9 | true | Stan\|hasRole\|9 | Student | 1 | 0 | true | true | true | true | false | true | — | false | — | — | Person, Student | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 2 | — | — | 1 | true | — |
| Sharon | Sharon | 4 | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Parenthood** | One row per parenthood: a parent and a child. Her ontology states it from either end (isParentOf, isChildOf), so the row says which end stated it, and her Inverse rule is the row read from the other end: nothing more is stored. A person has many children and a child more than one parent, so the link is an entity of its own. | — |
| Name | Berekend als de parent label, gevolgd door ‘ is parent of ’, gevolgd door de child label. | _The parenthood in words, from the parent's end._ |
| Reasoning | Een gedefinieerd attribuut. | _The world this row belongs to._ |
| Parent | Een gedefinieerd attribuut. | _The parent._ |
| Child | Een gedefinieerd attribuut. | _The child._ |
| Is Stated As Parent of | Waar wanneer een lege tekenreeks. | _Stated from the parent's end (her isParentOf)._ |
| Is Stated As Child of | Waar wanneer een lege tekenreeks. | _Stated from the child's end (her isChildOf)._ |
| Parent Label | Overgenomen van de gekoppelde parent. | _The parent's name._ |
| Child Label | Overgenomen van de gekoppelde child. | _The child's name._ |
| Inverse is on | Waar wanneer de gekoppelde reasoning is on. | _The Inverse rule's switch._ |
| Symmetric is on | Waar wanneer de gekoppelde reasoning is on. | _The Symmetric rule's switch._ |
| Disjoint is on | Waar wanneer de gekoppelde reasoning is on. | _The Disjoint rule's switch._ |
| Parent of Holds | Waar wanneer ten minste één van het volgende geldt: de vlag ‘stated as parent of’ is gezet of al het volgende geldt: de vlag ‘inverse is on’ is gezet en de vlag ‘stated as child of’ is gezet. | _Her isParentOf fact holds: stated, or the Inverse rule reads it from the child's statement._ |
| Child of Holds | Waar wanneer ten minste één van het volgende geldt: de vlag ‘stated as child of’ is gezet of al het volgende geldt: de vlag ‘inverse is on’ is gezet en de vlag ‘stated as parent of’ is gezet. | _Her isChildOf fact holds: stated, or the Inverse rule reads it from the parent's statement._ |
| Parent of is Concluded | Waar wanneer al het volgende geldt: de vlag ‘parent of holds’ is gezet en de vlag ‘stated as parent of’ niet is gezet. | _isParentOf is a conclusion here: it holds and nobody stated it._ |
| Child of is Concluded | Waar wanneer al het volgende geldt: de vlag ‘child of holds’ is gezet en de vlag ‘stated as child of’ niet is gezet. | _isChildOf is a conclusion here: it holds and nobody stated it._ |
| Parent Child Key | Berekend als de parent, gevolgd door ‘|’, gevolgd door de child. | _The pair, parent first._ |
| Child Parent Key | Berekend als de child, gevolgd door ‘|’, gevolgd door de parent. | _The pair, child first._ |
| Spouse As Stated Count | Het aantal marriages dat is gekoppeld aan de parenthood. | _Marriages stated from this parent to this child._ |
| Spouse As Mirrored Count | Het aantal marriages dat is gekoppeld aan de parenthood. | _Marriages stated from this child to this parent, which the Symmetric rule mirrors._ |
| Parent is Spouse of Child | Waar wanneer ten minste één van het volgende geldt: de spouse as stated count groter is dan 0 of al het volgende geldt: de vlag ‘symmetric is on’ is gezet en de spouse as mirrored count groter is dan 0. | _The parent is also the child's spouse: stated, or mirrored by the Symmetric rule._ |
| Is Contradiction | Waar wanneer al het volgende geldt: de vlag ‘disjoint is on’ is gezet; de vlag ‘parent of holds’ is gezet; en de vlag ‘parent is spouse of child’ is gezet. | _The Disjoint rule objects: the parent is also the spouse of the same person._ |
| Is Self Link | Waar wanneer al het volgende geldt: de vlag ‘parent of holds’ is gezet en de parent de child is. | _A contradiction: nobody is their own parent (isParentOf is irreflexive)._ |
| Reverse Row Count | Het aantal parenthoods van de parenthood dat parent of holds zijn. | _How many parenthoods run the other way between the same two people and hold as parent of._ |
| Is Reversed | Waar wanneer al het volgende geldt: de vlag ‘parent of holds’ is gezet; de reverse row count groter is dan 0; en de parent niet de child is. | _A contradiction: two people cannot each be the other's parent (isParentOf is asymmetric)._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Is Stated As Parent of | Is Stated As Child of | Parent Label ƒ | Child Label ƒ | Inverse is on ƒ | Symmetric is on ƒ | Disjoint is on ƒ | Parent of Holds ƒ | Child of Holds ƒ | Parent of is Concluded ƒ | Child of is Concluded ƒ | Parent Child Key ƒ | Child Parent Key ƒ | Spouse As Stated Count ƒ | Spouse As Mirrored Count ƒ | Parent is Spouse of Child ƒ | Is Contradiction ƒ | Is Self Link ƒ | Reverse Row Count ƒ | Is Reversed ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is parent of Stan | true | false | Randy | Stan | true | true | false | true | true | — | true | Randy\|Stan | Stan\|Randy | 0 | 0 | false | — | — | 0 | — |
| Randy is parent of Shelly | true | false | Randy | Shelly | true | true | false | true | true | — | true | Randy\|Shelly | Shelly\|Randy | 0 | 0 | false | — | — | 0 | — |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Marriage** | One row per stated isSpouseOf fact. A marriage has no direction: her Symmetric rule is the same row read from its second partner's end, a conclusion unless that partner stated it too. | — |
| Name | Berekend als de partner a label, gevolgd door ‘ is spouse of ’, gevolgd door de partner b label. | _The stated fact in words._ |
| Reasoning | Een gedefinieerd attribuut. | _The world this row belongs to._ |
| Partner a | Een gedefinieerd attribuut. | _Who stated it (the subject of isSpouseOf)._ |
| Partner B | Een gedefinieerd attribuut. | _The other one (the object of isSpouseOf)._ |
| Partner a Label | Overgenomen van de gekoppelde partner a. | _The first one's name._ |
| Partner B Label | Overgenomen van de gekoppelde partner b. | _The other one's name._ |
| Symmetric is on | Waar wanneer de gekoppelde reasoning is on. | _The Symmetric rule's switch._ |
| Pair Key | Berekend als de partner a, gevolgd door ‘|’, gevolgd door de partner b. | _The pair as stated._ |
| Reverse Key | Berekend als de partner b, gevolgd door ‘|’, gevolgd door de partner a. | _The same pair from the other end._ |
| Reverse Stated Count | Het aantal marriages dat is gekoppeld aan de marriage. | _Rows stating the same link from the other end._ |
| Reverse is Stated | Waar wanneer de reverse stated count groter is dan 0. | _The other one stated it too._ |
| Mirror is Concluded | Waar wanneer al het volgende geldt: de vlag ‘symmetric is on’ is gezet en de vlag ‘reverse is stated’ niet is gezet. | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | Waar wanneer de partner a de partner b is. | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Partner a Label ƒ | Partner B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Randy is spouse of Sharon | Randy | Sharon | true | Randy\|Sharon | Sharon\|Randy | 0 | false | true | — |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Friendship** | One row per stated isFriendOf fact, read both ways by the Symmetric rule, like a marriage. | — |
| Name | Berekend als de friend a label, gevolgd door ‘ is friend of ’, gevolgd door de friend b label. | _The stated fact in words._ |
| Reasoning | Een gedefinieerd attribuut. | _The world this row belongs to._ |
| Friend a | Een gedefinieerd attribuut. | _Who stated it (the subject of isFriendOf)._ |
| Friend B | Een gedefinieerd attribuut. | _The other one (the object of isFriendOf)._ |
| Friend a Label | Overgenomen van de gekoppelde friend a. | _The first one's name._ |
| Friend B Label | Overgenomen van de gekoppelde friend b. | _The other one's name._ |
| Symmetric is on | Waar wanneer de gekoppelde reasoning is on. | _The Symmetric rule's switch._ |
| Pair Key | Berekend als de friend a, gevolgd door ‘|’, gevolgd door de friend b. | _The pair as stated._ |
| Reverse Key | Berekend als de friend b, gevolgd door ‘|’, gevolgd door de friend a. | _The same pair from the other end._ |
| Reverse Stated Count | Het aantal friendships dat is gekoppeld aan de friendship. | _Rows stating the same link from the other end._ |
| Reverse is Stated | Waar wanneer de reverse stated count groter is dan 0. | _The other one stated it too._ |
| Mirror is Concluded | Waar wanneer al het volgende geldt: de vlag ‘symmetric is on’ is gezet en de vlag ‘reverse is stated’ niet is gezet. | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | Waar wanneer de friend a de friend b is. | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Friend a Label ƒ | Friend B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Stan is friend of Kyle | Stan | Kyle | true | Stan\|Kyle | Kyle\|Stan | 0 | false | true | — |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Enrollment** | One row per stated attends fact: who attends which place. Her Domain and range rule reads both ends: the one who attends is a Person, the place attended is a School. | — |
| Name | Berekend als de student label, gevolgd door ‘ attends ’, gevolgd door de school label. | _The stated fact in words._ |
| Reasoning | Een gedefinieerd attribuut. | _The world this row belongs to._ |
| Student | Een gedefinieerd attribuut. | _Who attends._ |
| School | Een gedefinieerd attribuut. | _The place attended._ |
| Student Label | Overgenomen van de gekoppelde student. | _The student's name._ |
| School Label | Overgenomen van de gekoppelde school. | _The place's name._ |
| School is Big | Waar wanneer de gekoppelde school is een big school. | _Whether the school attended is a big school._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Student Label ƒ | School Label ƒ | School is Big ƒ |
|---|---|---|---|
| Stan attends South Park Elementary | Stan | South Park Elementary | true |
| Kyle attends South Park Elementary | Kyle | South Park Elementary | true |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Grandparenthood** | Her Property chain rule (a parent of a parent is a grandparent), as rows: every ordered pair of parenthoods is a candidate, and it holds when both parenthoods hold and the first one's child is the second one's parent. A formula cannot add a row, so the candidates are rows; which of them hold is computed. Two paths between the same two people are one conclusion. | — |
| Name | Bepaald op prioriteit: de grandparent label, gevolgd door ‘ is grandparent of ’, gevolgd door de grandchild label als de vlag ‘links’ is gezet; in alle andere gevallen ‘(’, gevolgd door de upper link, gevolgd door ‘ does not lead to ’, gevolgd door de lower link, gevolgd door ‘)’. | _The grandparenthood in words, or why this pair is none._ |
| Reasoning | Een gedefinieerd attribuut. | _The world this row belongs to._ |
| Upper Link | Een gedefinieerd attribuut. | _The parenthood nearer the grandparent._ |
| Lower Link | Een gedefinieerd attribuut. | _The parenthood nearer the grandchild._ |
| Path Number | Een gedefinieerd attribuut. | _A number of its own for each candidate, to tell two paths between the same two people apart._ |
| Grandparent | Overgenomen van de gekoppelde upper link. | _The upper parenthood's parent._ |
| Upper Child | Overgenomen van de gekoppelde upper link. | _The upper parenthood's child._ |
| Lower Parent | Overgenomen van de gekoppelde lower link. | _The lower parenthood's parent._ |
| Grandchild | Overgenomen van de gekoppelde lower link. | _The lower parenthood's child._ |
| Grandparent Label | Overgenomen van de gekoppelde upper link. | _The grandparent's name._ |
| Grandchild Label | Overgenomen van de gekoppelde lower link. | _The grandchild's name._ |
| Upper Holds | Waar wanneer de gekoppelde upper link is parent of holds. | _The upper isParentOf fact holds._ |
| Lower Holds | Waar wanneer de gekoppelde lower link is parent of holds. | _The lower isParentOf fact holds._ |
| Links | Waar wanneer al het volgende geldt: de upper child de lower parent is en de grandparent niet de grandchild is. | _The two parenthoods meet in one person, and lead from one person to another._ |
| Chain is on | Waar wanneer de gekoppelde reasoning is on. | _The Property chain rule's switch._ |
| Grandparent is Defined | Waar wanneer de gekoppelde reasoning is defined. | _Whether isGrandparentOf is in the town's ontology._ |
| Holds | Waar wanneer al het volgende geldt: de vlag ‘links’ is gezet; de vlag ‘chain is on’ is gezet; de vlag ‘grandparent is defined’ is gezet; de vlag ‘upper holds’ is gezet; en de vlag ‘lower holds’ is gezet. | _This path makes a grandparent: the rule is on, grandparent is in the ontology, both parenthoods hold and they meet._ |
| Holds Unit | Bepaald op prioriteit: 1 als de vlag ‘holds’ is gezet; in alle andere gevallen 0. | _1 when the path holds._ |
| Pair Key | Bepaald op prioriteit: de grandparent, gevolgd door ‘|isGrandparentOf|’, gevolgd door de grandchild als de vlag ‘links’ is gezet; in alle andere gevallen een lege tekenreeks. | _Her isGrandparentOf fact this path would conclude._ |
| First Holding Path | De laagste waarde van path number over de grandparenthoods van de grandparenthood die voldoen aan: unit. | _The lowest-numbered path that holds between the same two people._ |
| Is Concluded | Waar wanneer al het volgende geldt: de vlag ‘holds’ is gezet en de path number de first holding path is. | _The grandparenthood as one conclusion: this path holds and is the first that does._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Path Number | Grandparent ƒ | Upper Child ƒ | Lower Parent ƒ | Grandchild ƒ | Grandparent Label ƒ | Grandchild Label ƒ | Upper Holds ƒ | Lower Holds ƒ | Links ƒ | Chain is on ƒ | Grandparent is Defined ƒ | Holds ƒ | Holds Unit ƒ | Pair Key ƒ | First Holding Path ƒ | Is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| (Randy\|isParentOf\|Stan does not lead to Randy\|isParentOf\|Shelly) | 2 | Randy | Stan | Randy | Shelly | Randy | Shelly | true | true | false | false | false | — | 0 | — | 0 | — |
| (Randy\|isParentOf\|Shelly does not lead to Randy\|isParentOf\|Stan) | 3 | Randy | Shelly | Randy | Stan | Randy | Stan | true | true | false | false | false | — | 0 | — | 0 | — |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Ancestry** | Her fact isAncestorOf, which this rebuild added: one candidate row for every ordered pair of individuals (a formula cannot add a row). The pair holds when somebody stated it (IsStated), when the Subproperty rule is on and the first is known to be the second's parent, or when the Transitive rule joins two ancestries that meet (AncestryPaths). The Transitive rule is applied in three rounds, each doubling the reach, and Reasoning.IsComplete says whether a fourth would add anything. A closure field would say the same in one line, but its edges would have to be the parenthoods that hold, which is computed, and a workbook cannot close over a computed column. | — |
| Name | Berekend als de ancestor label, gevolgd door ‘ is ancestor of ’, gevolgd door de descendant label. | _The ancestry in words._ |
| Reasoning | Een gedefinieerd attribuut. | _The world this row belongs to._ |
| Ancestor | Een gedefinieerd attribuut. | _The one who would be the ancestor._ |
| Descendant | Een gedefinieerd attribuut. | _The one who would be the descendant._ |
| Pair Number | Een gedefinieerd attribuut. | _A number of its own for each candidate._ |
| Is Stated | Waar wanneer een lege tekenreeks. | _Her fact isAncestorOf, stated outright. Nobody has to state one: the Subproperty and Transitive rules conclude them._ |
| Ancestor Label | Overgenomen van de gekoppelde ancestor. | _The ancestor's name._ |
| Descendant Label | Overgenomen van de gekoppelde descendant. | _The descendant's name._ |
| Subproperty is on | Waar wanneer de gekoppelde reasoning is on. | _The Subproperty rule's switch._ |
| Ancestor is Defined | Waar wanneer de gekoppelde reasoning is defined. | _Whether isAncestorOf is in the town's ontology._ |
| Pair Key | Berekend als de ancestor, gevolgd door ‘|’, gevolgd door de descendant. | _The pair as a parenthood names it: ancestor\|descendant._ |
| Holding Parenthood Count | Het aantal parenthoods van de ancestry dat parent of holds zijn. | _Parenthoods between the two that hold as parent-of: stated from the parent's end, or from the child's with the Inverse rule on._ |
| Follows From Parenthood | Waar wanneer al het volgende geldt: de vlag ‘subproperty is on’ is gezet; de vlag ‘ancestor is defined’ is gezet; en de holding parenthood count groter is dan 0. | _The Subproperty rule: a parent is also an ancestor. True when the rule is on, ancestor is in the ontology and the first is known to be the second's parent._ |
| Holds Directly | Waar wanneer ten minste één van het volgende geldt: de vlag ‘stated’ is gezet of de vlag ‘follows from parenthood’ is gezet. | _TRUE when the ancestry is stated or follows from a parenthood: what the Transitive rule starts from. TRUE or not known, never FALSE._ |
| Count of Paths in Round1 | Het totaal van fires in round1 unit over de ancestry paths gekoppeld aan de ancestry. | _Paths that conclude this ancestry in the first round._ |
| Holds After Round1 | Waar wanneer ten minste één van het volgende geldt: de vlag ‘holds directly’ is gezet of de count of paths in round1 groter is dan 0. | _TRUE when the ancestry holds by the end of the first round: every line of up to 2 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round2 | Het totaal van fires in round2 unit over de ancestry paths gekoppeld aan de ancestry. | _Paths that conclude this ancestry in the second round._ |
| Holds After Round2 | Waar wanneer ten minste één van het volgende geldt: de vlag ‘holds after round1’ is gezet of de count of paths in round2 groter is dan 0. | _TRUE when the ancestry holds by the end of the second round: every line of up to 4 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round3 | Het totaal van fires in round3 unit over de ancestry paths gekoppeld aan de ancestry. | _Paths that conclude this ancestry in the third round._ |
| Holds After Round3 | Waar wanneer ten minste één van het volgende geldt: de vlag ‘holds after round2’ is gezet of de count of paths in round3 groter is dan 0. | _TRUE when the ancestry holds by the end of the third round: every line of up to 8 links. TRUE or not known, never FALSE._ |
| Holds | Waar wanneer de vlag ‘holds after round3’ is gezet. | _Her fact isAncestorOf: TRUE when stated, or concluded by the Subproperty or the Transitive rule. TRUE or not known, never FALSE._ |
| Is Concluded | Waar wanneer al het volgende geldt: de vlag ‘holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when the ancestry holds and nobody stated it._ |
| Is Concluded From Parenthood | Waar wanneer al het volgende geldt: de vlag ‘concluded’ is gezet en de vlag ‘follows from parenthood’ is gezet. | _A conclusion of the Subproperty rule: the ancestor is the descendant's parent._ |
| Is Concluded Through Others | Waar wanneer al het volgende geldt: de vlag ‘concluded’ is gezet en de vlag ‘follows from parenthood’ niet is gezet. | _A conclusion of the Transitive rule: an ancestor of an ancestor._ |
| Count of Pending Paths | Het totaal van pending unit over de ancestry paths gekoppeld aan de ancestry. | _Paths whose two halves hold while this ancestry does not: what a further round would conclude._ |
| Is Pending | Waar wanneer de count of pending paths groter is dan 0. | _True when the Transitive rule concludes this ancestry and three rounds did not reach it._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Pair Number | Is Stated | Ancestor Label ƒ | Descendant Label ƒ | Subproperty is on ƒ | Ancestor is Defined ƒ | Pair Key ƒ | Holding Parenthood Count ƒ | Follows From Parenthood ƒ | Holds Directly ƒ | Count of Paths in Round1 ƒ | Holds After Round1 ƒ | Count of Paths in Round2 ƒ | Holds After Round2 ƒ | Count of Paths in Round3 ƒ | Holds After Round3 ƒ | Holds ƒ | Is Concluded ƒ | Is Concluded From Parenthood ƒ | Is Concluded Through Others ƒ | Count of Pending Paths ƒ | Is Pending ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Stan | 2 | false | Randy | Stan | false | false | Randy\|Stan | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Sharon | 3 | false | Randy | Sharon | false | false | Randy\|Sharon | 0 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Shelly | 4 | false | Randy | Shelly | false | false | Randy\|Shelly | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Ancestry Path** | Her Transitive rule (an ancestor of an ancestor is an ancestor), as rows: two ancestries that meet in the middle are a candidate for the ancestry they make up. Each round reads what held after the round before, so the reach doubles: two links after the first, four after the second, up to 8 after the third. A path whose halves hold while its whole does not is pending, and Reasoning counts those. | — |
| Name | Berekend als de ancestor label, gevolgd door ‘ is ancestor of ’, gevolgd door de descendant label, gevolgd door ‘ through ’, gevolgd door de middle label. | _The path in words._ |
| Reasoning | Een gedefinieerd attribuut. | _The world this row belongs to._ |
| Upper | Een gedefinieerd attribuut. | _The ancestry nearer the ancestor: from the ancestor to the one in the middle._ |
| Lower | Een gedefinieerd attribuut. | _The ancestry nearer the descendant: from the one in the middle to the descendant._ |
| Whole | Een gedefinieerd attribuut. | _The ancestry the two make up: from the upper one's ancestor to the lower one's descendant._ |
| Path Number | Een gedefinieerd attribuut. | _A number of its own for each candidate._ |
| Ancestor Label | Overgenomen van de gekoppelde upper. | _The ancestor's name._ |
| Middle Label | De descendant label van de gekoppelde upper van de ancestry path. | _The name of the one in the middle._ |
| Descendant Label | Overgenomen van de gekoppelde lower. | _The descendant's name._ |
| Transitive is on | Waar wanneer de gekoppelde reasoning is on. | _The Transitive rule's switch._ |
| Upper Holds Directly | Waar wanneer de gekoppelde upper is holds directly. | _Whether the upper ancestry holds before the first round._ |
| Lower Holds Directly | Waar wanneer de gekoppelde lower is holds directly. | _Whether the lower ancestry holds before the first round._ |
| Upper Holds After Round1 | Waar wanneer de gekoppelde upper is holds after round1. | _Whether the upper ancestry holds after the first round._ |
| Lower Holds After Round1 | Waar wanneer de gekoppelde lower is holds after round1. | _Whether the lower ancestry holds after the first round._ |
| Upper Holds After Round2 | Waar wanneer de gekoppelde upper is holds after round2. | _Whether the upper ancestry holds after the second round._ |
| Lower Holds After Round2 | Waar wanneer de gekoppelde lower is holds after round2. | _Whether the lower ancestry holds after the second round._ |
| Upper Holds | Waar wanneer de gekoppelde upper is holds. | _Whether the upper ancestry holds._ |
| Lower Holds | Waar wanneer de gekoppelde lower is holds. | _Whether the lower ancestry holds._ |
| Whole Holds | Waar wanneer de gekoppelde whole is holds. | _Whether the ancestry the two make up holds._ |
| Fires in Round1 Unit | Bepaald op prioriteit: 1 als al het volgende geldt: de vlag ‘transitive is on’ is gezet; de vlag ‘upper holds directly’ is gezet; en de vlag ‘lower holds directly’ is gezet; in alle andere gevallen 0. | _1 when the Transitive rule is on and both halves hold going into the first round._ |
| Fires in Round2 Unit | Bepaald op prioriteit: 1 als al het volgende geldt: de vlag ‘transitive is on’ is gezet; de vlag ‘upper holds after round1’ is gezet; en de vlag ‘lower holds after round1’ is gezet; in alle andere gevallen 0. | _1 when the Transitive rule is on and both halves hold going into the second round._ |
| Fires in Round3 Unit | Bepaald op prioriteit: 1 als al het volgende geldt: de vlag ‘transitive is on’ is gezet; de vlag ‘upper holds after round2’ is gezet; en de vlag ‘lower holds after round2’ is gezet; in alle andere gevallen 0. | _1 when the Transitive rule is on and both halves hold going into the third round._ |
| Pending Unit | Bepaald op prioriteit: 1 als al het volgende geldt: de vlag ‘transitive is on’ is gezet; de vlag ‘upper holds’ is gezet; de vlag ‘lower holds’ is gezet; en de vlag ‘whole holds’ niet is gezet; in alle andere gevallen 0. | _1 when the Transitive rule is on and both halves hold, and the whole does not: three rounds were not enough to reach it._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Path Number | Ancestor Label ƒ | Middle Label ƒ | Descendant Label ƒ | Transitive is on ƒ | Upper Holds Directly ƒ | Lower Holds Directly ƒ | Upper Holds After Round1 ƒ | Lower Holds After Round1 ƒ | Upper Holds After Round2 ƒ | Lower Holds After Round2 ƒ | Upper Holds ƒ | Lower Holds ƒ | Whole Holds ƒ | Fires in Round1 Unit ƒ | Fires in Round2 Unit ƒ | Fires in Round3 Unit ƒ | Pending Unit ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Sharon through Stan | 7 | Randy | Stan | Sharon | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Shelly through Stan | 8 | Randy | Stan | Shelly | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Kyle through Stan | 9 | Randy | Stan | Kyle | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Grade Level Record** | Every grade level stated for an individual, kept when a later one replaces it: her page keeps one current grade. Which one is in effect is time (which was stated last); a record can also be switched off. | — |
| Name | Berekend als de individual label, gevolgd door ‘ has grade level ’, gevolgd door de grade level. | _The stated fact in words._ |
| Reasoning | Een gedefinieerd attribuut. | _The world this row belongs to._ |
| Individual | Een gedefinieerd attribuut. | _Whose record this is._ |
| Individual Label | Overgenomen van de gekoppelde individual. | _The individual's name._ |
| Grade Level | Een gedefinieerd attribuut. | _The value stated._ |
| Stated Seq | Een gedefinieerd attribuut. | _When it was stated: a later statement has a higher number._ |
| Is on | Waar wanneer een lege tekenreeks. | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | De latest grade level seq van de gekoppelde individual van de grade level record. | _When the individual's latest record of this kind was stated._ |
| Is Current | Waar wanneer al het volgende geldt: de vlag ‘on’ is gezet en de stated seq de individual latest seq is. | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Individual Label ƒ | Grade Level | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has grade level 4 | Stan | 4 | 8 | true | 8 | true |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Role Record** | Every role stated for an individual; the latest one stated is in effect, like a grade level. | — |
| Name | Berekend als de individual label, gevolgd door ‘ has role ’, gevolgd door de role. | _The stated fact in words._ |
| Reasoning | Een gedefinieerd attribuut. | _The world this row belongs to._ |
| Individual | Een gedefinieerd attribuut. | _Whose record this is._ |
| Individual Label | Overgenomen van de gekoppelde individual. | _The individual's name._ |
| Role | Een gedefinieerd attribuut. | _The value stated._ |
| Stated Seq | Een gedefinieerd attribuut. | _When it was stated: a later statement has a higher number._ |
| Is on | Waar wanneer een lege tekenreeks. | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | De latest role seq van de gekoppelde individual van de role record. | _When the individual's latest record of this kind was stated._ |
| Is Current | Waar wanneer al het volgende geldt: de vlag ‘on’ is gezet en de stated seq de individual latest seq is. | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Individual Label ƒ | Role | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has role Student | Stan | Student | 9 | true | 9 | true |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Other Fact** | Stated facts of her ontology that this model has no table or column for: a property nobody has modelled yet, a second age, a fact about a class. They are carried word for word, counted as stated, and go back to her ontology unchanged; no rule here reads them. Give a property a column or a table (and a FactPatterns row) and its facts move there. | — |
| Name | Berekend als de subject, gevolgd door een spatie, gevolgd door de property, gevolgd door een spatie, gevolgd door de object text. | _The stated fact, in her ontology's own terms._ |
| Reasoning | Een gedefinieerd attribuut. | _The world this row belongs to._ |
| Subject | Een gedefinieerd attribuut. | _The subject's key in her ontology._ |
| Property | Een gedefinieerd attribuut. | _The property's key in her ontology._ |
| Object Text | Een gedefinieerd attribuut. | _The object's key, or the value._ |
| Stated Seq | Een gedefinieerd attribuut. | _When it was stated._ |
| Symmetric is on | Waar wanneer de gekoppelde reasoning is on. | _The Symmetric rule's switch._ |
| Property is Symmetric | Waar wanneer de gekoppelde property is symmetric. | _Whether the fact's property is symmetric._ |
| Property is Individual | Waar wanneer de gekoppelde property is een individual. | _Whether the fact's property takes individuals as its values (a link) and not a text or a number._ |
| Pair Key | Berekend als de property, gevolgd door ‘|’, gevolgd door de subject, gevolgd door ‘|’, gevolgd door de object text. | _The fact as one text: its property, its subject and its object._ |
| Reverse Key | Berekend als de property, gevolgd door ‘|’, gevolgd door de object text, gevolgd door ‘|’, gevolgd door de subject. | _The same fact read from the other end._ |
| Reverse Stated Count | Het aantal other facts dat is gekoppeld aan de other fact. | _Facts stating the same link from the other end._ |
| Reverse is Stated | Waar wanneer de reverse stated count groter is dan 0. | _The other end states it too._ |
| Mirror is Concluded | Waar wanneer al het volgende geldt: de vlag ‘symmetric is on’ is gezet; de vlag ‘property is symmetric’ is gezet; de vlag ‘property is individual’ is gezet; en de vlag ‘reverse is stated’ niet is gezet. | _The mirrored fact is a conclusion: the property is a symmetric link, the Symmetric rule is on and the other end did not state it._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Subject | Property | Object Text | Stated Seq | Symmetric is on ƒ | Property is Symmetric ƒ | Property is Individual ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Shelly isJuggler true | Shelly | isJuggler | true | 13 | true | false | — | isJuggler\|Shelly\|true | isJuggler\|true\|Shelly | 0 | false | — |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Other Property** | Her properties that no FactPatterns row gives a table or a column: a property added in her ontology or its concept form (favoriteColor, say). Each is a row here, as her Properties table has it, so this model can say whatever her ontology can; the values stated with it are OtherFacts. The rows follow her ontology (it is where a property is added, renamed or removed). Give a property a column or a table and a FactPatterns row, and it leaves this table. | — |
| Name | Gelijk aan label. | _The property, as the page words it._ |
| Reasoning | Een gedefinieerd attribuut. | _The world this row belongs to._ |
| Label | Een gedefinieerd attribuut. | _How the page words the property._ |
| Property Kind | Een gedefinieerd attribuut. | _datatype (its value is a value, such as a colour) or object (its value is another individual)._ |
| Datatype | Een gedefinieerd attribuut. | _The kind of value a datatype property takes, as her ontology says it (xsd:string)._ |
| Domain Class | Een gedefinieerd attribuut. | _The class of what the property is about, if her ontology says one._ |
| Range Class | Een gedefinieerd attribuut. | _The class of the individual an object property points at, if her ontology says one._ |
| Has One Current Value | Waar wanneer een lege tekenreeks. | _Her ontology keeps one current value of the property per individual._ |
| Is Symmetric | Waar wanneer een lege tekenreeks. | _Whether the property is symmetric in her ontology: with the Symmetric rule on, a fact stated one way is concluded the other (OtherFacts MirrorIsConcluded)._ |
| Sort Order | Een gedefinieerd attribuut. | _Position among her properties._ |
| Value is Individual | Waar wanneer de property kind ‘object’ is. | _Its values are individuals of the town (an object property), not values such as a colour._ |
| Count of Stated Facts | Het aantal other facts dat is gekoppeld aan de other property. | _Stated facts that use the property._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Label | Property Kind | Datatype | Domain Class | Range Class | Has One Current Value | Is Symmetric | Sort Order | Value is Individual ƒ | Count of Stated Facts ƒ |
|---|---|---|---|---|---|---|---|---|---|---|
| has favorite color | has favorite color | datatype | xsd:string | Person | — | true | false | 12 | — | 0 |
| has address | has address | datatype | xsd:string | Person | — | true | false | 13 | — | 0 |
| is juggler | is juggler | datatype | xsd:boolean | Person | — | true | false | 14 | — | 1 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Property Definition** | Each property a fact can be stated with, and whether it is part of the town's ontology now. | — |
| Name | Gelijk aan label. | _The property, as the page words it._ |
| Reasoning | Een gedefinieerd attribuut. | _The world this row belongs to._ |
| Label | Een gedefinieerd attribuut. | _How the page words the property._ |
| Is Defined | Waar wanneer een lege tekenreeks. | _The property is part of the town's ontology. Switched off, its facts are kept in her ontology but none is in effect, so the town holds none of them and the pages do not offer it._ |
| Grandparent Defined Unit | Bepaald op prioriteit: 1 als al het volgende geldt: de vlag ‘defined’ is gezet en de property definition ID ‘isGrandparentOf’ is; in alle andere gevallen 0. | _1 when this row is isGrandparentOf and it is in the town's ontology._ |
| Ancestor Defined Unit | Bepaald op prioriteit: 1 als al het volgende geldt: de vlag ‘defined’ is gezet en de property definition ID ‘isAncestorOf’ is; in alle andere gevallen 0. | _1 when this row is isAncestorOf and it is in the town's ontology._ |
| Pick Group | Een gedefinieerd attribuut. | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Sort Order | Een gedefinieerd attribuut. | _Position among her properties._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Label | Is Defined | Grandparent Defined Unit ƒ | Ancestor Defined Unit ƒ | Pick Group | Sort Order |
|---|---|---|---|---|---|---|
| is parent of | is parent of | true | 0 | 0 | family | 1 |
| is child of | is child of | true | 0 | 0 | family | 2 |
| is spouse of | is spouse of | true | 0 | 0 | family | 3 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Pick Group** | The groups the town's pop-up sorts its picks into (a relationship, a rule and a defined class each belong to one, by their PickGroup): a new group is a row. A pick with no group (a property an AI just added) lands in Other. | — |
| Name | Gelijk aan label. | _The group, as the page words it._ |
| Label | Een gedefinieerd attribuut. | _How the pop-up words the group._ |
| Description | Een gedefinieerd attribuut. | _What the group is about, in plain words: the hover over its heading._ |
| Sort Order | Een gedefinieerd attribuut. | _Position of the group in the pop-up._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Family | Family | Who is whose: parents, children, spouses, and what follows down the generations. | 1 |
| Friends and siblings | Friends and siblings | Links that hold both ways: who plays with whom, who fights whom. | 2 |
| School | School | Who attends where, what that makes somebody (a Student) and somewhere (a School), and what a school is that the town works out. | 3 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Pick Link** | Connections between picks that no axiom column states (a class the closed world defines, the classes a rule produces); the others are read from ERBTables axioms and ERBFields OWL definitions, never stored here. | — |
| Name | Gelijk aan pick link ID. | _The connection's key._ |
| From Pick | Een gedefinieerd attribuut. | _A FactPatterns id (rule:domain, defined:isA:BigSchool), a PropertyDefinitions id (attends) or a class name (Student, School)._ |
| Relation | Een gedefinieerd attribuut. | _produces (a rule makes a class), reads (a class reads another class), counts (a class counts the rows of a relationship), needs (it cannot work without the other: ticking it switches the other on)._ |
| To Pick | Een gedefinieerd attribuut. | _The other end of the connection._ |
| Is Required | Waar wanneer een lege tekenreeks. | _True when FromPick cannot work without ToPick: ticking FromPick switches ToPick on, and ToPick cannot be switched off while FromPick is on._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | From Pick | Relation | To Pick | Is Required |
|---|---|---|---|---|
| rule:domain\|produces\|Student | rule:domain | produces | Student | false |
| rule:domain\|produces\|School | rule:domain | produces | School | false |
| defined:isA:EmptyBuilding\|counts\|attends | defined:isA:EmptyBuilding | counts | attends | true |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Street Feature** | Everything the street can draw, one row each; whether it does now is the field of the one world row the row's SwitchField names. The street shows what it is given: it knows how to draw friends playing, a juggler, siblings fighting, a favorite color, an address, a student's cap, a big school with its bus, an empty school, and nothing of what gives somebody a sibling or makes them a juggler. A row switched off makes the street skip that drawing (the town still holds the fact), so the street can be shown with few of its features or all. The switches are the town's: an unsaved change, part of every version, and a template or a reset brings version 1's. | — |
| Name | Gelijk aan label. | _The drawing, as the page words it._ |
| Reasoning | Een gedefinieerd attribuut. | _The world this row belongs to._ |
| Label | Een gedefinieerd attribuut. | _How the page words the drawing._ |
| Description | Een gedefinieerd attribuut. | _What the street draws, in plain words, and which fact of the town it reads: the hover over the drawing's switch._ |
| Street Feature Group | Een gedefinieerd attribuut. | _The heading this feature is listed under in the street's settings (a StreetFeatureGroups row). Blank: listed under Other._ |
| Switch Field | Een gedefinieerd attribuut. | _The field of the one world row (Reasoning, and the ontology's Graphs row field of the same name) that says whether the street draws this feature. A feature is off only when that field is false._ |
| Sort Order | Een gedefinieerd attribuut. | _Position in the list._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Label | Description | Switch Field | Sort Order |
|---|---|---|---|---|
| Friends play at the park | Friends play at the park | Friends (is friend of, both ways) go to the park every afternoon, school or not, and play there together until it is time to go home. Reads the Friendships. | StreetFriendsPlayIsOn | 1 |
| A juggler juggles | A juggler juggles | Whoever is a juggler (is juggler: true) goes to the spot beside the park in a clown hat and juggles three balls, and ignores their friends. Off, they are a person like any other and play with their friends. | StreetJugglerIsOn | 2 |
| Siblings fight at night | Siblings fight at night | Two people of whom is sibling of is said (from either end) who live in one house fight each night: they shake in a cloud of dust and stars. Reads is sibling of. | StreetSiblingFightsIsOn | 3 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Street Feature Group** | The headings the street's settings group its features under. A catalog: which features are on is said by the world row (each feature's SwitchField). | — |
| Name | Gelijk aan label. | _The group's name._ |
| Label | Een gedefinieerd attribuut. | _The group's heading in the street's settings._ |
| Description | Een gedefinieerd attribuut. | _What the group's features have in common: the hover of its heading._ |
| Sort Order | Een gedefinieerd attribuut. | _Order of the groups in the street's settings._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Out and about | Out and about | What people do on the street: play, juggle, fight. | 1 |
| Who they are | Who they are | What a person's picture and house say about them: a color, an address, a cap. | 2 |
| Schools | Schools | Whether children go to school, and how schools are drawn: big, with a bus, or empty. | 3 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Fact Pattern** | Where each kind of fact of her ontology lives in this model, and where each of her conclusions shows. This is the contract the two rulebooks are kept level by: tools/ontology-to-sdlaf.mjs fills this model's rows from her stated facts, tools/sdlaf-to-ontology.mjs states this model's rows as her facts, and a test holds the two to the same conclusions. Kinds: things (the table of individuals: its Label, SortOrder and Portrait are the thing's), portraits (the pictures, the same rows in both), class (an asserted class is a yes/no column), attribute (a value is a column), record (each statement is a row, the latest in effect), link (a row between two individuals; a flag when one table holds two properties, and when the table's rows are candidates: the flag then says which candidate is stated), other (carried word for word), properties (her properties no pattern names, as rows, so the model can say whatever her ontology can: its ObjectField words the property, its FlagField says its values are individuals), pairs (candidate rows: every ordered pair of another table's rows; with StartField and EndField, only two rows that meet, the first one's end being the second one's start; with WholeField, only where the source table has the row running from the first one's start to the second one's end, which the candidate then links to), lineage (the link the family tree is drawn by: its subject stands a generation above its object), conclusion and contradiction (the computed flag that says so), pending (a count of conclusions the rounds did not reach), switch (a rule's switch), total (a count of the whole town), setting (a value of the world row the rules read; ObjectField names the field, which the ontology's world row has under the same name), street (a setting of the street's picture, held the same way), features (the catalog of what the street can draw: its FlagField names the column that holds each row's switch, a field of the world row), featureGroups, groups and pickLinks (the catalogs the pages group and relate the picks by), defined (a class the model works out; SwitchField is its switch on the world row), definitions (her properties as rows). A conclusion or a contradiction also names the rule that answers for it and the count that rolls it up. | — |
| Name | Gelijk aan fact pattern ID. | _The pattern's key._ |
| Kind | Een gedefinieerd attribuut. | _things, portraits, class, attribute, record, link, other, properties, definitions, pairs, lineage, conclusion, contradiction, defined, pending, switch, total, setting, street, features, featureGroups, groups or pickLinks._ |
| Property | Een gedefinieerd attribuut. | _Her property (or, for a switch, her rule; for a contradiction, the two properties that exclude each other)._ |
| Object Class | Een gedefinieerd attribuut. | _For isA: the class._ |
| Wording | Een gedefinieerd attribuut. | _The fact in words, between subject and object._ |
| Inverse Wording | Een gedefinieerd attribuut. | _How the fact reads from its object's side, for a card that lists it there (South Park Elementary: is attended by Stan). Blank: the object's card does not list it._ |
| Table Name | Een gedefinieerd attribuut. | _The table of this model that holds it._ |
| Subject Field | Een gedefinieerd attribuut. | _The field holding the fact's subject. Blank: the row itself is the subject._ |
| Object Field | Een gedefinieerd attribuut. | _The field holding the fact's object or value._ |
| Flag Field | Een gedefinieerd attribuut. | _The yes/no field that says the fact is stated (class, link), switched on (record), concluded (conclusion) or contradicted (contradiction). Blank on a link: a row is a stated fact. On the features row: the column of the catalog that names each feature's switch, a field of the world row._ |
| In Effect Field | Een gedefinieerd attribuut. | _For a record: the yes/no field that says this is the one in effect._ |
| Seq Field | Een gedefinieerd attribuut. | _The field holding when it was stated (record, other), or the candidate's number (pairs)._ |
| Property Field | Een gedefinieerd attribuut. | _For other facts: the field holding her property._ |
| Source Table | Een gedefinieerd attribuut. | _For pairs: the table whose rows are paired._ |
| Start Field | Een gedefinieerd attribuut. | _For pairs of rows that meet: the source table's field where a row starts._ |
| End Field | Een gedefinieerd attribuut. | _For pairs of rows that meet: the source table's field where a row ends. Two rows are paired when the first one's end is the second one's start._ |
| Whole Field | Een gedefinieerd attribuut. | _For pairs of rows that meet: the field of this table that links to the source row running from the first one's start to the second one's end. Where the source table has no such row there is no candidate._ |
| Rule | Een gedefinieerd attribuut. | _For a conclusion or a contradiction: her rule that answers for it (the Property of that rule's switch)._ |
| Count Field | Een gedefinieerd attribuut. | _For a conclusion or a contradiction: the field of Reasoning that counts it._ |
| Badge | Een gedefinieerd attribuut. | _For a class (kind class or defined): the badge an individual wears on the town's graph beside a stop while the class holds of them, as the street draws it: student (a graduation cap), bus (goes to a big school: the bus takes them), big (a big school's BIG sign), empty (an empty building's EMPTY sign). Blank: no badge._ |
| Switch Field | Een gedefinieerd attribuut. | _For a defined class: the field of the one world row (the switch rows' TableName) that switches the class on and off; the town's pop-up draws it as the class's checkbox, like a rule's._ |
| Axiom Column | Een gedefinieerd attribuut. | _For a switch (a rule): the column of ERBTables or ERBFields the rule reads (InverseLabel, IsSymmetric, ChainOf, DomainClass, RangeClass, DisjointWith, SubPropertyOf, IsTransitive, SubClassOf), so a page can say which relationships a rule touches and which rules touch a relationship, from rows._ |
| Is Required | Waar wanneer een lege tekenreeks. | _For a switch (a rule): a relationship whose axiom this rule's AxiomColumn reads is incomplete without the rule (Inverse: a child link without its parent link; Symmetric: a friend link only one way). Ticking such a relationship switches the rule on with it; a rule that only enriches (Subproperty, Transitive...) is not required._ |
| Rule Glyph | Een gedefinieerd attribuut. | _For a switch (a rule): the one character drawn in front of the rule's line in the town's panel (⇄ inverse, ↔ symmetric, ⊂ subproperty, ∘ chain, ⊥ disjoint, ⁺ transitive, ⊑ subclass, ⇥ domain and range). A rule an AI adds names its own._ |
| Pick Group | Een gedefinieerd attribuut. | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Is Addition | Waar wanneer een lege tekenreeks. | _For a switch: TRUE for a rule this rebuild added. Her page has the five where it is FALSE._ |
| Sort Order | Een gedefinieerd attribuut. | _Order of the patterns._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Kind | Property | Object Class | Wording | Inverse Wording | Table Name | Subject Field | Object Field | Flag Field | In Effect Field | Seq Field | Property Field | Source Table | Start Field | End Field | Whole Field | Rule | Count Field | Badge | Switch Field | Axiom Column | Is Required | Rule Glyph | Pick Group | Is Addition | Sort Order |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| individuals | things | — | — | — | — | Individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 1 |
| portraits | portraits | — | — | — | — | Portraits | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 2 |
| isA:Person | class | isA | Person | is a | — | Individuals | — | — | IsAssertedPerson | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 3 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Page Text** | The wording of this model's own pages in the South Park app (headings, button labels, hints). A page shows no word that is not a row here or a name in this rulebook. | — |
| Name | Gelijk aan page text ID. | _The text's key._ |
| Text | Een gedefinieerd attribuut. | _The words._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Text |
|---|---|
| title | South Park, from the other side of the coin |
| lede | The same town as Talisman's explainer, said only as what it is: people, parenthoods, marriages, friendships and enrollments, as a rulebook. Each of her rules is a field, and everything that follows about each person is computed. Change anything here and her explainer, on the other side of the coin, changes with it. |
| engine-label | Computed by |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Table** | The Schema module's row per table, with what each table is in the ontology: the town model says here how rulebook-to-ontology reads it (as her ontology's classes, properties and facts). | — |
| Table Name | Een gedefinieerd attribuut. | _The table this row is about._ |
| Ontology Role | Een gedefinieerd attribuut. | _What the table is in the ontology: class, individuals, relationship, records, property or none (rulebook-to-ontology)._ |
| Pick Kind | Een gedefinieerd attribuut. | _What this table is in the town's pop-up: relationship (a link between two individuals) or values (a property with a value, the one stated last current). Blank: not a pick._ |
| Ontology Label | Een gedefinieerd attribuut. | _The class or property the table is in the ontology, and so its IRI._ |
| Subject Field | Een gedefinieerd attribuut. | _For a relationship or records table: the field naming who the fact is about._ |
| Object Field | Een gedefinieerd attribuut. | _For a relationship table: the field naming the other individual._ |
| Value Field | Een gedefinieerd attribuut. | _For a records table: the field holding the value._ |
| Stated Field | Een gedefinieerd attribuut. | _A yes/no field: a row is a stated fact only when it is TRUE._ |
| Current by | Een gedefinieerd attribuut. | _A records table's stored field that orders a subject's records: of the rows switched on, only each subject's greatest is in effect, so a value that was replaced is not stated in the ontology._ |
| Inverse Label | Een gedefinieerd attribuut. | _The property read from the other end (owl:inverseOf)._ |
| Inverse Stated Field | Een gedefinieerd attribuut. | _A yes/no field: the row is stated as the inverse property when it is TRUE._ |
| Is Symmetric | Waar wanneer een lege tekenreeks. | _The relationship holds both ways (owl:SymmetricProperty)._ |
| Is Transitive | Waar wanneer een lege tekenreeks. | _The relationship carries through (owl:TransitiveProperty)._ |
| Sub Property of | Een gedefinieerd attribuut. | _The broader property (rdfs:subPropertyOf)._ |
| Disjoint With | Een gedefinieerd attribuut. | _A property that never links the same pair (owl:propertyDisjointWith)._ |
| Chain of | Een gedefinieerd attribuut. | _The two properties whose chain gives this one (owl:propertyChainAxiom), comma-separated._ |
| Domain Class | Een gedefinieerd attribuut. | _The class of what the property is said of (rdfs:domain)._ |
| Range Class | Een gedefinieerd attribuut. | _The class of what the property links to (rdfs:range)._ |
| Is Irreflexive | Waar wanneer een lege tekenreeks. | _rulebook-to-ontology column IsIrreflexive._ |
| Is Asymmetric | Waar wanneer een lege tekenreeks. | _rulebook-to-ontology column IsAsymmetric._ |
| Rows are Distinct | Waar wanneer een lege tekenreeks. | _rulebook-to-ontology column RowsAreDistinct._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Table Name | Ontology Role | Pick Kind | Ontology Label | Subject Field | Object Field | Value Field | Stated Field | Current by | Inverse Label | Inverse Stated Field | Is Symmetric | Is Transitive | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class | Is Irreflexive | Is Asymmetric | Rows are Distinct |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Parenthoods | relationship | relationship | isParentOf | Parent | Child | — | IsStatedAsParentOf | — | isChildOf | IsStatedAsChildOf | — | — | isAncestorOf | isSpouseOf | — | — | — | true | true | — |
| Marriages | relationship | relationship | isSpouseOf | PartnerA | PartnerB | — | — | — | — | — | true | — | — | — | — | — | — | true | — | — |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Field** | The Schema module's row per field, with what each field is in the ontology, where the structure does not say it. | — |
| ERB Table | Een gedefinieerd attribuut. | _The table of the field._ |
| Field Name | Een gedefinieerd attribuut. | _The field this row is about._ |
| Ontology Role | Een gedefinieerd attribuut. | _What the field is in the ontology: property, type, label, seeAlso or none (rulebook-to-ontology)._ |
| Pick Kind | Een gedefinieerd attribuut. | _What this field is in the town's pop-up, when it is one of the things a reader can pick: rule (the switch of one of her rules or ours), defined (a class the town works out: a calculated field with its OWL definition on this row), or setting (a value the rules read). Blank: not a pick. The pop-up's picks are these rows and the ERBTables rows with a PickKind, never a list in code._ |
| Ontology Note | Een gedefinieerd attribuut. | _For a defined field the OWL does not carry: why, in one sentence. Shown in the field's hover._ |
| Ontology Label | Een gedefinieerd attribuut. | _The property the field is in the ontology, and so its IRI._ |
| Type of | Een gedefinieerd attribuut. | _For a type field: the class a TRUE value says the individual belongs to._ |
| Value Field | Een gedefinieerd attribuut. | _For a seeAlso link: the field of the linked row holding the page._ |
| Sub Class of | Een gedefinieerd attribuut. | _For a type field: the class its class is a kind of (rdfs:subClassOf)._ |
| Intersection of | Een gedefinieerd attribuut. | _rulebook-to-ontology column IntersectionOf._ |
| On Property | Een gedefinieerd attribuut. | _rulebook-to-ontology column OnProperty._ |
| On Inverse | Waar wanneer een lege tekenreeks. | _rulebook-to-ontology column OnInverse._ |
| Has Value | Een gedefinieerd attribuut. | _rulebook-to-ontology column HasValue._ |
| Some Values From | Een gedefinieerd attribuut. | _rulebook-to-ontology column SomeValuesFrom._ |
| Min Count From | Een gedefinieerd attribuut. | _rulebook-to-ontology column MinCountFrom: at least the number in this stored field of a one-row settings table (written in OWL as at least that number)._ |
| On Class | Een gedefinieerd attribuut. | _rulebook-to-ontology column OnClass._ |
| Disjoint Classes | Een gedefinieerd attribuut. | _rulebook-to-ontology column DisjointClasses: classes this field's class shares no member with._ |
| Include | Waar wanneer een lege tekenreeks. | _Whether the field is conceptual: part of the town as an ontology, and so in the OWL and every export. A field with no row here, or whose row does not say TRUE, is administrative (a label for the page, a count for a card, the scaffolding of a rule) and is left out._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| ERB Table | Field Name | Ontology Role | Pick Kind | Ontology Note | Ontology Label | Type of | Value Field | Sub Class of | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count From | On Class | Disjoint Classes | Include |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Individuals | IsAssertedPerson | type | — | — | — | Person | — | — | — | — | — | — | — | — | — | School | true |
| Individuals | IsAssertedSchool | type | — | — | — | School | — | — | — | — | — | — | — | — | — | — | true |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | Een gedefinieerd attribuut. | _The vocabulary's name._ |
| Namespace | Een gedefinieerd attribuut. | _The IRI every term of the vocabulary starts with._ |
| Homepage | Een gedefinieerd attribuut. | _Where the vocabulary is described._ |
| Sort Order | Een gedefinieerd attribuut. | _Position in the list._ |
| Omits Ontology Header | Waar wanneer een lege tekenreeks. | _TRUE when the vocabulary's published model has no owl:Ontology header, so the town's copy of it (rulebook-to-ontology -p profile=exact-source) has none either._ |
| Omits Labels | Waar wanneer een lege tekenreeks. | _TRUE when the published model gives its terms no rdfs:label, so the town's copy of it gives none._ |
| Omits Individual Declarations | Waar wanneer een lege tekenreeks. | _TRUE when the published model types its individuals by their class without declaring them owl:NamedIndividual, so the town's copy declares none._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Label | Namespace | Homepage | Sort Order | Omits Ontology Header | Omits Labels | Omits Individual Declarations |
|---|---|---|---|---|---|---|
| Jessica Talisman's explainer model | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/ | 1 | true | true | true |
| Schema.org | https://schema.org/ | https://schema.org/ | 2 | false | false | false |
| FOAF (Friend of a Friend) | http://xmlns.com/foaf/0.1/ | http://xmlns.com/foaf/spec/ | 3 | false | false | false |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | Een gedefinieerd attribuut. | _The class or individual of the ontology this links, by its name in the ontology (a class is a type field's TypeOf; an individual an Individuals row)._ |
| Property | Een gedefinieerd attribuut. | _The property of the ontology this links, by its name in the ontology (a relationship table's or a field's OntologyLabel)._ |
| Relation | Een gedefinieerd attribuut. | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | Een gedefinieerd attribuut. | _The outside vocabulary._ |
| Local Name | Een gedefinieerd attribuut. | _The outside term's name within its vocabulary._ |
| Sort Order | Een gedefinieerd attribuut. | _Position in the list._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Thing | Property | Relation | Local Name | Sort Order |
|---|---|---|---|---|
| Person | — | is | Person | 1 |
| School | — | is | School | 2 |
| Stan | — | is | Stan | 3 |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **World Case** | Cases that show the town read in the open world (OWL 2 RL) and in the closed world (SHACL over the rows in hand), each on a copy of the town with its Edits made. | — |
| Title | Een gedefinieerd attribuut. | _The case in a few words._ |
| Question | Een gedefinieerd attribuut. | _What is asked of the town._ |
| Edits | Een gedefinieerd attribuut. | _The change made to a copy of the town before both readings are taken, as JSON: [{op: insert \| patch \| remove, table, key, values}]. Empty: the town as it is._ |
| Open World Says | Een gedefinieerd attribuut. | _What the open-world reading (OWL 2 RL over the town as an ontology) answers, in plain words._ |
| Closed World Says | Een gedefinieerd attribuut. | _What the closed-world reading (SHACL, or a query over the rows in hand) answers, in plain words._ |
| Lesson | Een gedefinieerd attribuut. | _Why the two differ, or why they agree._ |
| Sort Order | Een gedefinieerd attribuut. | _The order the cases are shown in._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Title | Question | Edits | Open World Says | Closed World Says | Lesson | Sort Order |
|---|---|---|---|---|---|---|
| A school nobody said was a school | Say Stan is a Student. Is South Park Elementary, which he attends, a school? | [{"op": "patch", "table": "Individuals", "key": "Stan", "values": {"IsAssertedStudent": true}}] | Yes. attends has the range School, so whatever Stan attends is a school. | Not as stated: the shapes check that what a Student attends is a School, and nothing states it of South Park Elementary. (In the town as it is, nobody is stated to be a Student, so that check has nobody to look at: Student is concluded, from attends.) | The same range is a conclusion in the open world and a check in the closed one. After the conclusion is added, the check passes. | 1 |
| Absence is not a no | Is Kyle an only child? | — | Not known. Nothing states or concludes a sibling of Kyle, and nothing follows from a fact being absent. | Yes, of the rows in hand: Kyle has no parent row, so a count of his siblings is 0. | A count over the rows in hand answers for the data, not for the world. The ontology never turns "not stated" into "false". | 2 |
| A new grade replaces the old one | What if Stan is put in grade 6? | [{"op": "insert", "table": "GradeLevelRecords", "values": {"GradeLevelRecordId": "Stan\|hasGradeLevel\|case-6", "Individual": "Stan", "GradeLevel": 6, "StatedSeq": 999, "IsOn": true, "Reasoning": "south-park"}}] | Stan has grade 6, and his earlier grade is no longer stated: the town writes a person's latest grade only (the model says so). That choice is made when the town is written out; the reasoner itself only adds. | One current grade per person, so the check passes. | Which value is current is a policy of the data you keep, applied before anything is reasoned over. Inside the ontology nothing is ever taken back, and one current value stays a check (sh:maxCount 1), never an OWL axiom. | 3 |

</details>

## 2 Feittypen

- een **individual** kan naar één **portrait** verwijzen
- een **parenthood** verwijst naar precies één **individual**
- een **marriage** verwijst naar precies één **individual**
- een **friendship** verwijst naar precies één **individual**
- een **enrollment** verwijst naar precies één **individual**
- een **grandparenthood** verwijst naar precies één **parenthood**
- een **ancestry** verwijst naar precies één **individual**
- een **ancestry path** verwijst naar precies één **ancestry**
- een **grade level record** verwijst naar precies één **individual**
- een **role record** verwijst naar precies één **individual**
- een **street feature** kan naar één **street feature group** verwijzen
- een **vocabulary link** verwijst naar precies één **vocabulary**

## 3 Operationele regels

_Operationele regels benoemen wat het bedrijf **verplicht**, **verbiedt** of
aanraadt (**zou moeten**). Structurele regels komen uit verplichte velden en
vreemde sleutels; semantische regels uit de Constraints-tabel, elk steunend op een
boolean die het regelboek al berekent (verwezen als DR-N in de definitieregels)._

### Structurele beperkingen (uit het schema)

- Een reasoning **moet** een label; een big school min size; en een street speed hebben, en vastleggen of het is on; of het is on; of het is on; of het is on; of het is on; of het is on; of het is on; of het is on; of het is on; of het is on; of het is on; of het is on; of het is on; of het is closed; of het is on; of het is on; of het is on; of het is on; of het is on; of het is on; of het is on; en of het is on.
- Een portrait **moet** een display name; een page; een image; en een sort order hebben.
- Een individual **moet** naar precies één reasoning verwijzen.
- Een individual **moet** een label en een sort order hebben, en vastleggen of het is een asserted person; of het is een asserted school; en of het is een asserted student.
- Een parenthood **moet** naar precies één reasoning verwijzen.
- Een parenthood **moet** naar precies één individual verwijzen als zijn parent.
- Een parenthood **moet** naar precies één individual verwijzen als zijn child.
- Een parenthood **moet** vastleggen of het is een stated as parent of en of het is een stated as child of.
- Een marriage **moet** naar precies één reasoning verwijzen.
- Een marriage **moet** naar precies één individual verwijzen als zijn partner a.
- Een marriage **moet** naar precies één individual verwijzen als zijn partner b.
- Een friendship **moet** naar precies één reasoning verwijzen.
- Een friendship **moet** naar precies één individual verwijzen als zijn friend a.
- Een friendship **moet** naar precies één individual verwijzen als zijn friend b.
- Een enrollment **moet** naar precies één reasoning verwijzen.
- Een enrollment **moet** naar precies één individual verwijzen als zijn student.
- Een enrollment **moet** naar precies één individual verwijzen als zijn school.
- Een grandparenthood **moet** naar precies één reasoning verwijzen.
- Een grandparenthood **moet** naar precies één parenthood verwijzen als zijn upper link.
- Een grandparenthood **moet** naar precies één parenthood verwijzen als zijn lower link.
- Een grandparenthood **moet** een path number hebben.
- Een ancestry **moet** naar precies één reasoning verwijzen.
- Een ancestry **moet** naar precies één individual verwijzen als zijn ancestor.
- Een ancestry **moet** naar precies één individual verwijzen als zijn descendant.
- Een ancestry **moet** een pair number hebben, en vastleggen of het is stated.
- Een ancestry path **moet** naar precies één reasoning verwijzen.
- Een ancestry path **moet** naar precies één ancestry verwijzen als zijn upper.
- Een ancestry path **moet** naar precies één ancestry verwijzen als zijn lower.
- Een ancestry path **moet** naar precies één ancestry verwijzen als zijn whole.
- Een ancestry path **moet** een path number hebben.
- Een grade level record **moet** naar precies één reasoning verwijzen.
- Een grade level record **moet** naar precies één individual verwijzen.
- Een grade level record **moet** een grade level en een stated seq hebben, en vastleggen of het is on.
- Een role record **moet** naar precies één reasoning verwijzen.
- Een role record **moet** naar precies één individual verwijzen.
- Een role record **moet** een role en een stated seq hebben, en vastleggen of het is on.
- Een other fact **moet** naar precies één reasoning verwijzen.
- Een other fact **moet** een subject; een property; een object text; en een stated seq hebben.
- Een other property **moet** naar precies één reasoning verwijzen.
- Een other property **moet** een label; een property kind; en een sort order hebben, en vastleggen of het heeft een one current value.
- Een property definition **moet** naar precies één reasoning verwijzen.
- Een property definition **moet** een label en een sort order hebben, en vastleggen of het is defined.
- Een pick group **moet** een label; een description; en een sort order hebben.
- Een pick link **moet** een from pick; een relation; en een to pick hebben, en vastleggen of het is required.
- Een street feature **moet** naar precies één reasoning verwijzen.
- Een street feature **moet** een label; een description; een switch field; en een sort order hebben.
- Een street feature group **moet** een label; een description; en een sort order hebben.
- Een fact pattern **moet** een kind; een table name; en een sort order hebben, en vastleggen of het is een addition.
- Een page text **moet** een text hebben.
- Een vocabulary **moet** een label; een namespace; en een sort order hebben, en vastleggen of het is omits ontology header; of het is omits labels; en of het is omits individual declarations.
- Een vocabulary link **moet** naar precies één vocabulary verwijzen.
- Een vocabulary link **moet** een relation; een local name; en een sort order hebben.

## 4 Definitieregels

_Alle uitspraken drukken waarheden van het bedrijfsdomein uit; het zijn geen
procedures en geen imperatieven. ‘dan en slechts dan’ wordt vermeden ten gunste van
‘alleen als’, zodat een eenzijdige noodzaak niet wordt aangezien voor een equivalentie.
Een **⚠︎ mechanisch**-markering duidt een regel aan waarvan de deterministische
formulering trouw maar houterig is — een signaal voor optionele herformulering, geen fout._

| ID | Declaratieve regel |
|----|------------------|
| **DR-1 Name** | Een reasoning: name is gelijk aan label. |
| **DR-2 Count of People** | Een reasoning: count of people is het aantal individuals van de reasoning dat person zijn. |
| **DR-3 Count of Schools** | Een reasoning: count of schools is het aantal individuals van de reasoning dat school zijn. |
| **DR-4 Count of Stated Parent of** | Een reasoning: count of stated parent of is het aantal parenthoods van de reasoning dat stated as parent of zijn. |
| **DR-5 Count of Stated Child of** | Een reasoning: count of stated child of is het aantal parenthoods van de reasoning dat stated as child of zijn. |
| **DR-6 Count of Stated Marriages** | Een reasoning: count of stated marriages is het aantal marriages dat is gekoppeld aan de reasoning. |
| **DR-7 Count of Stated Friendships** | Een reasoning: count of stated friendships is het aantal friendships dat is gekoppeld aan de reasoning. |
| **DR-8 Count of Stated Enrollments** | Een reasoning: count of stated enrollments is het aantal enrollments dat is gekoppeld aan de reasoning. |
| **DR-9 Count of Stated Individual Facts** | Een reasoning: count of stated individual facts is het totaal van stated fact count over de individuals gekoppeld aan de reasoning. |
| **DR-10 Count of Current Grade Levels** | Een reasoning: count of current grade levels is het aantal grade level records van de reasoning dat current zijn. |
| **DR-11 Count of Current Roles** | Een reasoning: count of current roles is het aantal role records van de reasoning dat current zijn. |
| **DR-12 Count of Other Facts** | Een reasoning: count of other facts is het aantal other facts dat is gekoppeld aan de reasoning. |
| **DR-13 Count of Stated Ancestries** | Een reasoning: count of stated ancestries is het aantal ancestries van de reasoning dat stated zijn. |
| **DR-14 Count of Stated Facts** | Een reasoning: count of stated facts wordt berekend als de count of stated parent of plus de count of stated child of plus de count of stated marriages plus de count of stated friendships plus de count of stated enrollments plus de count of stated ancestries plus de count of stated individual facts plus de count of current grade levels plus de count of current roles plus de count of other facts. |
| **DR-15 Count of Child of Conclusions** | Een reasoning: count of child of conclusions is het aantal parenthoods van de reasoning dat child of is concluded zijn. |
| **DR-16 Count of Parent of Conclusions** | Een reasoning: count of parent of conclusions is het aantal parenthoods van de reasoning dat parent of is concluded zijn. |
| **DR-17 Count of Mirrored Marriages** | Een reasoning: count of mirrored marriages is het aantal marriages van de reasoning dat mirror is concluded zijn. |
| **DR-18 Count of Mirrored Friendships** | Een reasoning: count of mirrored friendships is het aantal friendships van de reasoning dat mirror is concluded zijn. |
| **DR-19 Count of Mirrored Other Facts** | Een reasoning: count of mirrored other facts is het aantal other facts van de reasoning dat mirror is concluded zijn. |
| **DR-20 Count of Grandparent Conclusions** | Een reasoning: count of grandparent conclusions is het aantal grandparenthoods van de reasoning dat concluded zijn. |
| **DR-21 Count of Person Conclusions** | Een reasoning: count of person conclusions is het aantal individuals van de reasoning dat person concluded zijn. |
| **DR-22 Count of Student Conclusions** | Een reasoning: count of student conclusions is het aantal individuals van de reasoning dat student concluded zijn. |
| **DR-23 Count of School Conclusions** | Een reasoning: count of school conclusions is het aantal individuals van de reasoning dat school concluded zijn. |
| **DR-24 Count of Ancestors From Parenthoods** | Een reasoning: count of ancestors from parenthoods is het aantal ancestries van de reasoning dat concluded from parenthood zijn. |
| **DR-25 Count of Ancestors Through Others** | Een reasoning: count of ancestors through others is het aantal ancestries van de reasoning dat concluded through others zijn. |
| **DR-26 Count of Conclusions** | Een reasoning: count of conclusions wordt berekend als de count of child of conclusions plus de count of parent of conclusions plus de count of mirrored marriages plus de count of mirrored friendships plus de count of grandparent conclusions plus de count of ancestors from parenthoods plus de count of ancestors through others plus de count of person conclusions plus de count of student conclusions plus de count of school conclusions plus de count of mirrored other facts. |
| **DR-27 Count of Contradictions** | Een reasoning: count of contradictions is het aantal parenthoods van de reasoning dat contradiction zijn. |
| **DR-28 Count of Person Schools** | Een reasoning: count of person schools is het aantal individuals van de reasoning dat person and school zijn. |
| **DR-29 Count of Axiom Violations** | Een reasoning: count of axiom violations wordt berekend als de count of self parenthoods plus de count of reversed parenthoods plus de count of self marriages plus de count of self friendships plus de count of person schools. |
| **DR-30 Count of Self Friendships** | Een reasoning: count of self friendships is het aantal friendships van de reasoning dat self link zijn. |
| **DR-31 Count of Self Marriages** | Een reasoning: count of self marriages is het aantal marriages van de reasoning dat self link zijn. |
| **DR-32 Count of Reversed Parenthoods** | Een reasoning: count of reversed parenthoods is het aantal parenthoods van de reasoning dat reversed zijn. |
| **DR-33 Count of Self Parenthoods** | Een reasoning: count of self parenthoods is het aantal parenthoods van de reasoning dat self link zijn. |
| **DR-34 Count of Big Schools** | Een reasoning: count of big schools is het aantal individuals van de reasoning dat big school zijn. |
| **DR-35 Is Consistent** | Een reasoning geldt als consistent als al het volgende geldt: de count of contradictions 0 is en de count of axiom violations 0 is. |
| **DR-36 Count of Pending Ancestries** | Een reasoning: count of pending ancestries is het aantal ancestries van de reasoning dat pending zijn. |
| **DR-37 Count of Defined Grandparent** | Een reasoning: count of defined grandparent is het totaal van grandparent defined unit over de property definitions gekoppeld aan de reasoning. |
| **DR-38 Grandparent is Defined** | Een reasoning is gemarkeerd als grandparent is defined als de count of defined grandparent groter is dan 0. |
| **DR-39 Count of Defined Ancestor** | Een reasoning: count of defined ancestor is het totaal van ancestor defined unit over de property definitions gekoppeld aan de reasoning. |
| **DR-40 Ancestor is Defined** | Een reasoning is gemarkeerd als ancestor is defined als de count of defined ancestor groter is dan 0. |
| **DR-41 Is Complete** | Een reasoning geldt als een complete als de count of pending ancestries 0 is. |
| **DR-42 Summary** | Een reasoning: summary wordt berekend als de count of stated facts, gevolgd door ‘ stated facts, ’, gevolgd door de count of conclusions, gevolgd door ‘ conclusions, ’, gevolgd door de count of contradictions, gevolgd door ‘ contradictions’. |
| **DR-43 Name** | Een portrait: name is gelijk aan display name. |
| **DR-44 Name** | Een individual: name is gelijk aan label. |
| **DR-45 Portrait Image** | Een individual: portrait image — overgenomen van de gekoppelde portrait. |
| **DR-46 Portrait Name** | Een individual: portrait name is de display name van de gekoppelde portrait. |
| **DR-47 Portrait Page** | Een individual: portrait page — overgenomen van de gekoppelde portrait. |
| **DR-48 Symmetric is on** | Een individual: symmetric is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-49 Domain Range is on** | Een individual: domain range is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-50 Subclass is on** | Een individual: subclass is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-51 Has Age** | Een individual geldt als beschikkend over een age als de age een waarde heeft. |
| **DR-52 Stated Fact Count** | Een individual: stated fact count wordt berekend als het aantal van de volgende voorwaarden dat geldt: de vlag ‘asserted person’ is gezet; de vlag ‘asserted student’ is gezet; de vlag ‘asserted school’ is gezet; en de vlag ‘age’ is gezet. |
| **DR-53 Count of Grade Level Records** | Een individual: count of grade level records is het aantal grade level records dat is gekoppeld aan de individual. |
| **DR-54 Latest Grade Level Seq** | Een individual: latest grade level seq is de hoogste waarde van stated seq over de grade level records gekoppeld aan de individual. |
| **DR-55 Latest Grade Level Record** | Het veld ‘latest grade level record’ van de individual wordt bepaald volgens de volgende prioriteit:<br>1. de individual ID, gevolgd door ‘|hasGradeLevel|’, gevolgd door de latest grade level seq, als de count of grade level records groter is dan 0;<br>2. in alle andere gevallen een lege tekenreeks. |
| **DR-56 Has Grade Level** | Een individual: has grade level is waar wanneer de gekoppelde latest grade level record is on. |
| **DR-57 Current Grade Level Record** | Het veld ‘current grade level record’ van de individual wordt bepaald volgens de volgende prioriteit:<br>1. de latest grade level record, als de vlag ‘grade level’ is gezet;<br>2. in alle andere gevallen een lege tekenreeks. |
| **DR-58 Grade Level** | Een individual: grade level — overgenomen van de gekoppelde current grade level record. |
| **DR-59 Count of Role Records** | Een individual: count of role records is het aantal role records dat is gekoppeld aan de individual. |
| **DR-60 Latest Role Seq** | Een individual: latest role seq is de hoogste waarde van stated seq over de role records gekoppeld aan de individual. |
| **DR-61 Latest Role Record** | Het veld ‘latest role record’ van de individual wordt bepaald volgens de volgende prioriteit:<br>1. de individual ID, gevolgd door ‘|hasRole|’, gevolgd door de latest role seq, als de count of role records groter is dan 0;<br>2. in alle andere gevallen een lege tekenreeks. |
| **DR-62 Has Role** | Een individual: has role is waar wanneer de gekoppelde latest role record is on. |
| **DR-63 Current Role Record** | Het veld ‘current role record’ van de individual wordt bepaald volgens de volgende prioriteit:<br>1. de latest role record, als de vlag ‘role’ is gezet;<br>2. in alle andere gevallen een lege tekenreeks. |
| **DR-64 Role** | Een individual: role — overgenomen van de gekoppelde current role record. |
| **DR-65 School Count** | Een individual: school count is het aantal enrollments dat is gekoppeld aan de individual. |
| **DR-66 Student Count** | Een individual: student count is het aantal enrollments dat is gekoppeld aan de individual. |
| **DR-67 Has Student Evidence** | Een individual geldt als beschikkend over een student evidence als ten minste één van het volgende geldt: de school count groter is dan 0; de vlag ‘grade level’ is gezet; of de vlag ‘role’ is gezet. |
| **DR-68 Is Student by Domain** | Een individual geldt als een student by domain als al het volgende geldt: de vlag ‘domain range is on’ is gezet en de vlag ‘student evidence’ is gezet. |
| **DR-69 Is Student** | Een individual geldt als een student als ten minste één van het volgende geldt: de vlag ‘asserted student’ is gezet of de vlag ‘student by domain’ is gezet. |
| **DR-70 Is Student Concluded** | Een individual geldt als student concluded als al het volgende geldt: de vlag ‘student by domain’ is gezet en de vlag ‘asserted student’ niet is gezet. |
| **DR-71 Is Person by Subclass** | Een individual geldt als een person by subclass als al het volgende geldt: de vlag ‘subclass is on’ is gezet en de vlag ‘student’ is gezet. |
| **DR-72 Is Person** | Een individual geldt als een person als ten minste één van het volgende geldt: de vlag ‘asserted person’ is gezet of de vlag ‘person by subclass’ is gezet. |
| **DR-73 Is Person Concluded** | Een individual geldt als person concluded als al het volgende geldt: de vlag ‘person by subclass’ is gezet en de vlag ‘asserted person’ niet is gezet. |
| **DR-74 Is School by Range** | Een individual geldt als een school by range als al het volgende geldt: de vlag ‘domain range is on’ is gezet en de student count groter is dan 0. |
| **DR-75 Is School** | Een individual geldt als een school als ten minste één van het volgende geldt: de vlag ‘asserted school’ is gezet of de vlag ‘school by range’ is gezet. |
| **DR-76 Is School Concluded** | Een individual geldt als school concluded als al het volgende geldt: de vlag ‘school by range’ is gezet en de vlag ‘asserted school’ niet is gezet. |
| **DR-77 Classes** | Het veld ‘classes’ van de individual wordt bepaald volgens de volgende prioriteit:<br>1. ‘Person, Student, School’ als de vlag ‘school’ is gezet, in alle andere gevallen ‘Person, Student’ als de vlag ‘student’ is gezet, in alle andere gevallen ‘Person, School’ als de vlag ‘school’ is gezet, in alle andere gevallen ‘Person’, als de vlag ‘person’ is gezet;<br>2. ‘Student, School’ als de vlag ‘school’ is gezet, in alle andere gevallen ‘Student’, als de vlag ‘student’ is gezet;<br>3. ‘School’, als de vlag ‘school’ is gezet;<br>4. in alle andere gevallen een lege tekenreeks. |
| **DR-78 Child Count** | Een individual: child count is het aantal parenthoods van de individual dat parent of holds zijn. |
| **DR-79 Parent Count** | Een individual: parent count is het aantal parenthoods van de individual dat child of holds zijn. |
| **DR-80 Grandchild Count** | Een individual: grandchild count is het aantal grandparenthoods van de individual dat concluded zijn. |
| **DR-81 Grandparent Count** | Een individual: grandparent count is het aantal grandparenthoods van de individual dat concluded zijn. |
| **DR-82 Descendant Count** | Een individual: descendant count is het aantal ancestries van de individual dat voldoen aan: . |
| **DR-83 Ancestor Count** | Een individual: ancestor count is het aantal ancestries van de individual dat voldoen aan: . |
| **DR-84 Stated Spouse Count** | Een individual: stated spouse count is het aantal marriages dat is gekoppeld aan de individual. |
| **DR-85 Mirrored Spouse Count** | Een individual: mirrored spouse count is het aantal marriages van de individual dat mirror is concluded zijn. |
| **DR-86 Spouse Count** | Een individual: spouse count wordt berekend als de stated spouse count plus de mirrored spouse count. |
| **DR-87 Stated Friend Count** | Een individual: stated friend count is het aantal friendships dat is gekoppeld aan de individual. |
| **DR-88 Mirrored Friend Count** | Een individual: mirrored friend count is het aantal friendships van de individual dat mirror is concluded zijn. |
| **DR-89 Friend Count** | Een individual: friend count wordt berekend als de stated friend count plus de mirrored friend count. |
| **DR-90 Big School Min Size** | Een individual: big school min size — overgenomen van de gekoppelde reasoning. |
| **DR-91 Is Big School** | Een individual geldt als een big school als al het volgende geldt: de vlag ‘school’ is gezet en de student count ten minste de big school min size is. |
| **DR-92 Is Empty Building** | Een individual geldt als empty building als al het volgende geldt: de vlag ‘school’ is gezet en de student count 0 is. |
| **DR-93 Big School Enrollment Count** | Een individual: big school enrollment count is het aantal enrollments van de individual dat school is big zijn. |
| **DR-94 Attends Big School** | Een individual geldt als voldoend aan: big school als de big school enrollment count groter is dan 0. |
| **DR-95 Is Person and School** | Een individual geldt als een person and school als al het volgende geldt: ten minste één van het volgende geldt: de vlag ‘person’ is gezet of de vlag ‘student’ is gezet en de vlag ‘school’ is gezet. |
| **DR-96 Name** | Een parenthood: name wordt berekend als de parent label, gevolgd door ‘ is parent of ’, gevolgd door de child label. |
| **DR-97 Parent Label** | Een parenthood: parent label — overgenomen van de gekoppelde parent. |
| **DR-98 Child Label** | Een parenthood: child label — overgenomen van de gekoppelde child. |
| **DR-99 Inverse is on** | Een parenthood: inverse is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-100 Symmetric is on** | Een parenthood: symmetric is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-101 Disjoint is on** | Een parenthood: disjoint is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-102 Parent of Holds** | Een parenthood is gemarkeerd als parent of holds als ten minste één van het volgende geldt: de vlag ‘stated as parent of’ is gezet of al het volgende geldt: de vlag ‘inverse is on’ is gezet en de vlag ‘stated as child of’ is gezet. |
| **DR-103 Child of Holds** | Een parenthood is gemarkeerd als child of holds als ten minste één van het volgende geldt: de vlag ‘stated as child of’ is gezet of al het volgende geldt: de vlag ‘inverse is on’ is gezet en de vlag ‘stated as parent of’ is gezet. |
| **DR-104 Parent of is Concluded** | Een parenthood is gemarkeerd als parent of is concluded als al het volgende geldt: de vlag ‘parent of holds’ is gezet en de vlag ‘stated as parent of’ niet is gezet. |
| **DR-105 Child of is Concluded** | Een parenthood is gemarkeerd als child of is concluded als al het volgende geldt: de vlag ‘child of holds’ is gezet en de vlag ‘stated as child of’ niet is gezet. |
| **DR-106 Parent Child Key** | Een parenthood: parent child key wordt berekend als de parent, gevolgd door ‘|’, gevolgd door de child. |
| **DR-107 Child Parent Key** | Een parenthood: child parent key wordt berekend als de child, gevolgd door ‘|’, gevolgd door de parent. |
| **DR-108 Spouse As Stated Count** | Een parenthood: spouse as stated count is het aantal marriages dat is gekoppeld aan de parenthood. |
| **DR-109 Spouse As Mirrored Count** | Een parenthood: spouse as mirrored count is het aantal marriages dat is gekoppeld aan de parenthood. |
| **DR-110 Parent is Spouse of Child** | Een parenthood is gemarkeerd als parent is spouse of child als ten minste één van het volgende geldt: de spouse as stated count groter is dan 0 of al het volgende geldt: de vlag ‘symmetric is on’ is gezet en de spouse as mirrored count groter is dan 0. |
| **DR-111 Is Contradiction** | Een parenthood geldt als een contradiction als al het volgende geldt: de vlag ‘disjoint is on’ is gezet; de vlag ‘parent of holds’ is gezet; en de vlag ‘parent is spouse of child’ is gezet. |
| **DR-112 Is Self Link** | Een parenthood geldt als een self link als al het volgende geldt: de vlag ‘parent of holds’ is gezet en de parent de child is. |
| **DR-113 Reverse Row Count** | Een parenthood: reverse row count is het aantal parenthoods van de parenthood dat parent of holds zijn. |
| **DR-114 Is Reversed** | Een parenthood geldt als reversed als al het volgende geldt: de vlag ‘parent of holds’ is gezet; de reverse row count groter is dan 0; en de parent niet de child is. |
| **DR-115 Name** | Een marriage: name wordt berekend als de partner a label, gevolgd door ‘ is spouse of ’, gevolgd door de partner b label. |
| **DR-116 Partner a Label** | Een marriage: partner a label — overgenomen van de gekoppelde partner a. |
| **DR-117 Partner B Label** | Een marriage: partner b label — overgenomen van de gekoppelde partner b. |
| **DR-118 Symmetric is on** | Een marriage: symmetric is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-119 Pair Key** | Een marriage: pair key wordt berekend als de partner a, gevolgd door ‘|’, gevolgd door de partner b. |
| **DR-120 Reverse Key** | Een marriage: reverse key wordt berekend als de partner b, gevolgd door ‘|’, gevolgd door de partner a. |
| **DR-121 Reverse Stated Count** | Een marriage: reverse stated count is het aantal marriages dat is gekoppeld aan de marriage. |
| **DR-122 Reverse is Stated** | Een marriage is gemarkeerd als reverse is stated als de reverse stated count groter is dan 0. |
| **DR-123 Mirror is Concluded** | Een marriage is gemarkeerd als mirror is concluded als al het volgende geldt: de vlag ‘symmetric is on’ is gezet en de vlag ‘reverse is stated’ niet is gezet. |
| **DR-124 Is Self Link** | Een marriage geldt als een self link als de partner a de partner b is. |
| **DR-125 Name** | Een friendship: name wordt berekend als de friend a label, gevolgd door ‘ is friend of ’, gevolgd door de friend b label. |
| **DR-126 Friend a Label** | Een friendship: friend a label — overgenomen van de gekoppelde friend a. |
| **DR-127 Friend B Label** | Een friendship: friend b label — overgenomen van de gekoppelde friend b. |
| **DR-128 Symmetric is on** | Een friendship: symmetric is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-129 Pair Key** | Een friendship: pair key wordt berekend als de friend a, gevolgd door ‘|’, gevolgd door de friend b. |
| **DR-130 Reverse Key** | Een friendship: reverse key wordt berekend als de friend b, gevolgd door ‘|’, gevolgd door de friend a. |
| **DR-131 Reverse Stated Count** | Een friendship: reverse stated count is het aantal friendships dat is gekoppeld aan de friendship. |
| **DR-132 Reverse is Stated** | Een friendship is gemarkeerd als reverse is stated als de reverse stated count groter is dan 0. |
| **DR-133 Mirror is Concluded** | Een friendship is gemarkeerd als mirror is concluded als al het volgende geldt: de vlag ‘symmetric is on’ is gezet en de vlag ‘reverse is stated’ niet is gezet. |
| **DR-134 Is Self Link** | Een friendship geldt als een self link als de friend a de friend b is. |
| **DR-135 Name** | Een enrollment: name wordt berekend als de student label, gevolgd door ‘ attends ’, gevolgd door de school label. |
| **DR-136 Student Label** | Een enrollment: student label — overgenomen van de gekoppelde student. |
| **DR-137 School Label** | Een enrollment: school label — overgenomen van de gekoppelde school. |
| **DR-138 School is Big** | Een enrollment: school is big is waar wanneer de gekoppelde school is een big school. |
| **DR-139 Name** | Het veld ‘name’ van de grandparenthood wordt bepaald volgens de volgende prioriteit:<br>1. de grandparent label, gevolgd door ‘ is grandparent of ’, gevolgd door de grandchild label, als de vlag ‘links’ is gezet;<br>2. in alle andere gevallen ‘(’, gevolgd door de upper link, gevolgd door ‘ does not lead to ’, gevolgd door de lower link, gevolgd door ‘)’. |
| **DR-140 Grandparent** | Een grandparenthood: grandparent — overgenomen van de gekoppelde upper link. |
| **DR-141 Upper Child** | Een grandparenthood: upper child — overgenomen van de gekoppelde upper link. |
| **DR-142 Lower Parent** | Een grandparenthood: lower parent — overgenomen van de gekoppelde lower link. |
| **DR-143 Grandchild** | Een grandparenthood: grandchild — overgenomen van de gekoppelde lower link. |
| **DR-144 Grandparent Label** | Een grandparenthood: grandparent label — overgenomen van de gekoppelde upper link. |
| **DR-145 Grandchild Label** | Een grandparenthood: grandchild label — overgenomen van de gekoppelde lower link. |
| **DR-146 Upper Holds** | Een grandparenthood: upper holds is waar wanneer de gekoppelde upper link is parent of holds. |
| **DR-147 Lower Holds** | Een grandparenthood: lower holds is waar wanneer de gekoppelde lower link is parent of holds. |
| **DR-148 Links** | Een grandparenthood geldt als voldoend aan: als al het volgende geldt: de upper child de lower parent is en de grandparent niet de grandchild is. |
| **DR-149 Chain is on** | Een grandparenthood: chain is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-150 Grandparent is Defined** | Een grandparenthood: grandparent is defined geldt wanneer de gekoppelde reasoning is defined. |
| **DR-151 Holds** | Een grandparenthood geldt als voldoend aan: als al het volgende geldt: de vlag ‘links’ is gezet; de vlag ‘chain is on’ is gezet; de vlag ‘grandparent is defined’ is gezet; de vlag ‘upper holds’ is gezet; en de vlag ‘lower holds’ is gezet. |
| **DR-152 Holds Unit** | Het veld ‘holds unit’ van de grandparenthood wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘holds’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-153 Pair Key** | Het veld ‘pair key’ van de grandparenthood wordt bepaald volgens de volgende prioriteit:<br>1. de grandparent, gevolgd door ‘|isGrandparentOf|’, gevolgd door de grandchild, als de vlag ‘links’ is gezet;<br>2. in alle andere gevallen een lege tekenreeks. |
| **DR-154 First Holding Path** | Een grandparenthood: first holding path is de laagste waarde van path number over de grandparenthoods van de grandparenthood die voldoen aan: unit. |
| **DR-155 Is Concluded** | Een grandparenthood geldt als concluded als al het volgende geldt: de vlag ‘holds’ is gezet en de path number de first holding path is. |
| **DR-156 Name** | Een ancestry: name wordt berekend als de ancestor label, gevolgd door ‘ is ancestor of ’, gevolgd door de descendant label. |
| **DR-157 Ancestor Label** | Een ancestry: ancestor label — overgenomen van de gekoppelde ancestor. |
| **DR-158 Descendant Label** | Een ancestry: descendant label — overgenomen van de gekoppelde descendant. |
| **DR-159 Subproperty is on** | Een ancestry: subproperty is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-160 Ancestor is Defined** | Een ancestry: ancestor is defined geldt wanneer de gekoppelde reasoning is defined. |
| **DR-161 Pair Key** | Een ancestry: pair key wordt berekend als de ancestor, gevolgd door ‘|’, gevolgd door de descendant. |
| **DR-162 Holding Parenthood Count** | Een ancestry: holding parenthood count is het aantal parenthoods van de ancestry dat parent of holds zijn. |
| **DR-163 Follows From Parenthood** | Een ancestry geldt als voldoend aan: from parenthood als al het volgende geldt: de vlag ‘subproperty is on’ is gezet; de vlag ‘ancestor is defined’ is gezet; en de holding parenthood count groter is dan 0. |
| **DR-164 Holds Directly** | Een ancestry geldt als voldoend aan: directly als ten minste één van het volgende geldt: de vlag ‘stated’ is gezet of de vlag ‘follows from parenthood’ is gezet. |
| **DR-165 Count of Paths in Round1** | Een ancestry: count of paths in round1 is het totaal van fires in round1 unit over de ancestry paths gekoppeld aan de ancestry. |
| **DR-166 Holds After Round1** | Een ancestry geldt als voldoend aan: after round1 als ten minste één van het volgende geldt: de vlag ‘holds directly’ is gezet of de count of paths in round1 groter is dan 0. |
| **DR-167 Count of Paths in Round2** | Een ancestry: count of paths in round2 is het totaal van fires in round2 unit over de ancestry paths gekoppeld aan de ancestry. |
| **DR-168 Holds After Round2** | Een ancestry geldt als voldoend aan: after round2 als ten minste één van het volgende geldt: de vlag ‘holds after round1’ is gezet of de count of paths in round2 groter is dan 0. |
| **DR-169 Count of Paths in Round3** | Een ancestry: count of paths in round3 is het totaal van fires in round3 unit over de ancestry paths gekoppeld aan de ancestry. |
| **DR-170 Holds After Round3** | Een ancestry geldt als voldoend aan: after round3 als ten minste één van het volgende geldt: de vlag ‘holds after round2’ is gezet of de count of paths in round3 groter is dan 0. |
| **DR-171 Holds** | Een ancestry geldt als voldoend aan: alleen als de ancestry geldt als voldoend aan: after round3. |
| **DR-172 Is Concluded** | Een ancestry geldt als concluded als al het volgende geldt: de vlag ‘holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-173 Is Concluded From Parenthood** | Een ancestry geldt als een concluded from parenthood als al het volgende geldt: de vlag ‘concluded’ is gezet en de vlag ‘follows from parenthood’ is gezet. |
| **DR-174 Is Concluded Through Others** | Een ancestry geldt als een concluded through others als al het volgende geldt: de vlag ‘concluded’ is gezet en de vlag ‘follows from parenthood’ niet is gezet. |
| **DR-175 Count of Pending Paths** | Een ancestry: count of pending paths is het totaal van pending unit over de ancestry paths gekoppeld aan de ancestry. |
| **DR-176 Is Pending** | Een ancestry geldt als pending als de count of pending paths groter is dan 0. |
| **DR-177 Name** | Een ancestry path: name wordt berekend als de ancestor label, gevolgd door ‘ is ancestor of ’, gevolgd door de descendant label, gevolgd door ‘ through ’, gevolgd door de middle label. |
| **DR-178 Ancestor Label** | Een ancestry path: ancestor label — overgenomen van de gekoppelde upper. |
| **DR-179 Middle Label** | Een ancestry path: middle label is de descendant label van de gekoppelde upper. |
| **DR-180 Descendant Label** | Een ancestry path: descendant label — overgenomen van de gekoppelde lower. |
| **DR-181 Transitive is on** | Een ancestry path: transitive is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-182 Upper Holds Directly** | Een ancestry path: upper holds directly geldt wanneer de gekoppelde upper is holds directly. |
| **DR-183 Lower Holds Directly** | Een ancestry path: lower holds directly geldt wanneer de gekoppelde lower is holds directly. |
| **DR-184 Upper Holds After Round1** | Een ancestry path: upper holds after round1 geldt wanneer de gekoppelde upper is holds after round1. |
| **DR-185 Lower Holds After Round1** | Een ancestry path: lower holds after round1 geldt wanneer de gekoppelde lower is holds after round1. |
| **DR-186 Upper Holds After Round2** | Een ancestry path: upper holds after round2 geldt wanneer de gekoppelde upper is holds after round2. |
| **DR-187 Lower Holds After Round2** | Een ancestry path: lower holds after round2 geldt wanneer de gekoppelde lower is holds after round2. |
| **DR-188 Upper Holds** | Een ancestry path: upper holds geldt wanneer de gekoppelde upper is holds. |
| **DR-189 Lower Holds** | Een ancestry path: lower holds geldt wanneer de gekoppelde lower is holds. |
| **DR-190 Whole Holds** | Een ancestry path: whole holds geldt wanneer de gekoppelde whole is holds. |
| **DR-191 Fires in Round1 Unit** | Het veld ‘fires in round1 unit’ van de ancestry path wordt bepaald volgens de volgende prioriteit:<br>1. 1, als al het volgende geldt: de vlag ‘transitive is on’ is gezet; de vlag ‘upper holds directly’ is gezet; en de vlag ‘lower holds directly’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-192 Fires in Round2 Unit** | Het veld ‘fires in round2 unit’ van de ancestry path wordt bepaald volgens de volgende prioriteit:<br>1. 1, als al het volgende geldt: de vlag ‘transitive is on’ is gezet; de vlag ‘upper holds after round1’ is gezet; en de vlag ‘lower holds after round1’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-193 Fires in Round3 Unit** | Het veld ‘fires in round3 unit’ van de ancestry path wordt bepaald volgens de volgende prioriteit:<br>1. 1, als al het volgende geldt: de vlag ‘transitive is on’ is gezet; de vlag ‘upper holds after round2’ is gezet; en de vlag ‘lower holds after round2’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-194 Pending Unit** | Het veld ‘pending unit’ van de ancestry path wordt bepaald volgens de volgende prioriteit:<br>1. 1, als al het volgende geldt: de vlag ‘transitive is on’ is gezet; de vlag ‘upper holds’ is gezet; de vlag ‘lower holds’ is gezet; en de vlag ‘whole holds’ niet is gezet;<br>2. in alle andere gevallen 0. |
| **DR-195 Name** | Een grade level record: name wordt berekend als de individual label, gevolgd door ‘ has grade level ’, gevolgd door de grade level. |
| **DR-196 Individual Label** | Een grade level record: individual label — overgenomen van de gekoppelde individual. |
| **DR-197 Individual Latest Seq** | Een grade level record: individual latest seq is de latest grade level seq van de gekoppelde individual. |
| **DR-198 Is Current** | Een grade level record geldt als current als al het volgende geldt: de vlag ‘on’ is gezet en de stated seq de individual latest seq is. |
| **DR-199 Name** | Een role record: name wordt berekend als de individual label, gevolgd door ‘ has role ’, gevolgd door de role. |
| **DR-200 Individual Label** | Een role record: individual label — overgenomen van de gekoppelde individual. |
| **DR-201 Individual Latest Seq** | Een role record: individual latest seq is de latest role seq van de gekoppelde individual. |
| **DR-202 Is Current** | Een role record geldt als current als al het volgende geldt: de vlag ‘on’ is gezet en de stated seq de individual latest seq is. |
| **DR-203 Name** | Een other fact: name wordt berekend als de subject, gevolgd door een spatie, gevolgd door de property, gevolgd door een spatie, gevolgd door de object text. |
| **DR-204 Symmetric is on** | Een other fact: symmetric is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-205 Property is Symmetric** | Een other fact: property is symmetric geldt wanneer de gekoppelde property is symmetric. |
| **DR-206 Property is Individual** | Een other fact: property is individual is waar wanneer de gekoppelde property is een individual. |
| **DR-207 Pair Key** | Een other fact: pair key wordt berekend als de property, gevolgd door ‘|’, gevolgd door de subject, gevolgd door ‘|’, gevolgd door de object text. |
| **DR-208 Reverse Key** | Een other fact: reverse key wordt berekend als de property, gevolgd door ‘|’, gevolgd door de object text, gevolgd door ‘|’, gevolgd door de subject. |
| **DR-209 Reverse Stated Count** | Een other fact: reverse stated count is het aantal other facts dat is gekoppeld aan de other fact. |
| **DR-210 Reverse is Stated** | Een other fact is gemarkeerd als reverse is stated als de reverse stated count groter is dan 0. |
| **DR-211 Mirror is Concluded** | Een other fact is gemarkeerd als mirror is concluded als al het volgende geldt: de vlag ‘symmetric is on’ is gezet; de vlag ‘property is symmetric’ is gezet; de vlag ‘property is individual’ is gezet; en de vlag ‘reverse is stated’ niet is gezet. |
| **DR-212 Name** | Een other property: name is gelijk aan label. |
| **DR-213 Value is Individual** | Een other property is gemarkeerd als value is individual als de property kind ‘object’ is. |
| **DR-214 Count of Stated Facts** | Een other property: count of stated facts is het aantal other facts dat is gekoppeld aan de other property. |
| **DR-215 Name** | Een property definition: name is gelijk aan label. |
| **DR-216 Grandparent Defined Unit** | Het veld ‘grandparent defined unit’ van de property definition wordt bepaald volgens de volgende prioriteit:<br>1. 1, als al het volgende geldt: de vlag ‘defined’ is gezet en de property definition ID ‘isGrandparentOf’ is;<br>2. in alle andere gevallen 0. |
| **DR-217 Ancestor Defined Unit** | Het veld ‘ancestor defined unit’ van de property definition wordt bepaald volgens de volgende prioriteit:<br>1. 1, als al het volgende geldt: de vlag ‘defined’ is gezet en de property definition ID ‘isAncestorOf’ is;<br>2. in alle andere gevallen 0. |
| **DR-218 Name** | Een pick group: name is gelijk aan label. |
| **DR-219 Name** | Een pick link: name is gelijk aan pick link ID. |
| **DR-220 Name** | Een street feature: name is gelijk aan label. |
| **DR-221 Name** | Een street feature group: name is gelijk aan label. |
| **DR-222 Name** | Een fact pattern: name is gelijk aan fact pattern ID. |
| **DR-223 Name** | Een page text: name is gelijk aan page text ID. |

## 5 Herleidbaarheid naar het schema

_De expressiekolom is de definitie van de regel in Documentatie-notatie —
dezelfde logica die het regelboek opslaat, geschreven voor een zakelijke lezer._

| Schema-element | Soort | Expressie |
|----------------|------|------------|
| **Reasoning.Name** | formule | `Label` |
| **Reasoning.CountOfPeople** | rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfSchools** | rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedParentOf** | rollup | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfStatedChildOf** | rollup | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfStatedMarriages** | rollup | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfStatedFriendships** | rollup | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfStatedEnrollments** | rollup | `Count(Enrollments via Reasoning)` |
| **Reasoning.CountOfStatedIndividualFacts** | rollup | `Sum(Individuals.StatedFactCount via Reasoning)` |
| **Reasoning.CountOfCurrentGradeLevels** | rollup | `Count(GradeLevelRecords via Reasoning)` |
| **Reasoning.CountOfCurrentRoles** | rollup | `Count(RoleRecords via Reasoning)` |
| **Reasoning.CountOfOtherFacts** | rollup | `Count(OtherFacts via Reasoning)` |
| **Reasoning.CountOfStatedAncestries** | rollup | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | formule | `CountOfStatedParentOf + CountOfStatedChildOf + CountOfStatedMarriages + CountOfStatedFriendships + CountOfStatedEnrollments + CountOfStatedAncestries + CountOfStatedIndividualFacts + CountOfCurrentGradeLevels + CountOfCurrentRoles + CountOfOtherFacts` |
| **Reasoning.CountOfChildOfConclusions** | rollup | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfParentOfConclusions** | rollup | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfMirroredMarriages** | rollup | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfMirroredFriendships** | rollup | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfMirroredOtherFacts** | rollup | `Count(OtherFacts via Reasoning)` |
| **Reasoning.CountOfGrandparentConclusions** | rollup | `Count(Grandparenthoods via Reasoning)` |
| **Reasoning.CountOfPersonConclusions** | rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStudentConclusions** | rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfSchoolConclusions** | rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfAncestorsFromParenthoods** | rollup | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfAncestorsThroughOthers** | rollup | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfConclusions** | formule | `CountOfChildOfConclusions + CountOfParentOfConclusions + CountOfMirroredMarriages + CountOfMirroredFriendships + CountOfGrandparentConclusions + CountOfAncestorsFromParenthoods + CountOfAncestorsThroughOthers + CountOfPersonConclusions + CountOfStudentConclusions + CountOfSchoolConclusions + CountOfMirroredOtherFacts` |
| **Reasoning.CountOfContradictions** | rollup | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfPersonSchools** | rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfAxiomViolations** | formule | `CountOfSelfParenthoods + CountOfReversedParenthoods + CountOfSelfMarriages + CountOfSelfFriendships + CountOfPersonSchools` |
| **Reasoning.CountOfSelfFriendships** | rollup | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfSelfMarriages** | rollup | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfReversedParenthoods** | rollup | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfSelfParenthoods** | rollup | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfBigSchools** | rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.IsConsistent** | formule | `And(CountOfContradictions = 0, CountOfAxiomViolations = 0)` |
| **Reasoning.CountOfPendingAncestries** | rollup | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfDefinedGrandparent** | rollup | `Sum(PropertyDefinitions.GrandparentDefinedUnit via Reasoning)` |
| **Reasoning.GrandparentIsDefined** | formule | `CountOfDefinedGrandparent > 0` |
| **Reasoning.CountOfDefinedAncestor** | rollup | `Sum(PropertyDefinitions.AncestorDefinedUnit via Reasoning)` |
| **Reasoning.AncestorIsDefined** | formule | `CountOfDefinedAncestor > 0` |
| **Reasoning.IsComplete** | formule | `CountOfPendingAncestries = 0` |
| **Reasoning.Summary** | formule | `Concat(CountOfStatedFacts, " stated facts, ", CountOfConclusions, " conclusions, ", CountOfContradictions, " contradictions")` |
| **Portraits.Name** | formule | `DisplayName` |
| **Individuals.Name** | formule | `Label` |
| **Individuals.PortraitImage** | opzoekwaarde | `Lookup(Portraits.Image via Portrait)` |
| **Individuals.PortraitName** | opzoekwaarde | `Lookup(Portraits.DisplayName via Portrait)` |
| **Individuals.PortraitPage** | opzoekwaarde | `Lookup(Portraits.Page via Portrait)` |
| **Individuals.SymmetricIsOn** | opzoekwaarde | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Individuals.DomainRangeIsOn** | opzoekwaarde | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.SubclassIsOn** | opzoekwaarde | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.HasAge** | formule | `Age <> ""` |
| **Individuals.StatedFactCount** | formule | `If(IsAssertedPerson, 1, 0) + If(IsAssertedStudent, 1, 0) + If(IsAssertedSchool, 1, 0) + If(HasAge, 1, 0)` |
| **Individuals.CountOfGradeLevelRecords** | rollup | `Count(GradeLevelRecords via Individual)` |
| **Individuals.LatestGradeLevelSeq** | rollup | `Max(GradeLevelRecords.StatedSeq via Individual)` |
| **Individuals.LatestGradeLevelRecord** | formule | `If(CountOfGradeLevelRecords > 0, Concat(IndividualId, "\|hasGradeLevel\|", LatestGradeLevelSeq), "")` |
| **Individuals.HasGradeLevel** | opzoekwaarde | `Lookup(GradeLevelRecords.IsOn via LatestGradeLevelRecord)` |
| **Individuals.CurrentGradeLevelRecord** | formule | `If(HasGradeLevel, LatestGradeLevelRecord, "")` |
| **Individuals.GradeLevel** | opzoekwaarde | `Lookup(GradeLevelRecords.GradeLevel via CurrentGradeLevelRecord)` |
| **Individuals.CountOfRoleRecords** | rollup | `Count(RoleRecords via Individual)` |
| **Individuals.LatestRoleSeq** | rollup | `Max(RoleRecords.StatedSeq via Individual)` |
| **Individuals.LatestRoleRecord** | formule | `If(CountOfRoleRecords > 0, Concat(IndividualId, "\|hasRole\|", LatestRoleSeq), "")` |
| **Individuals.HasRole** | opzoekwaarde | `Lookup(RoleRecords.IsOn via LatestRoleRecord)` |
| **Individuals.CurrentRoleRecord** | formule | `If(HasRole, LatestRoleRecord, "")` |
| **Individuals.Role** | opzoekwaarde | `Lookup(RoleRecords.Role via CurrentRoleRecord)` |
| **Individuals.SchoolCount** | rollup | `Count(Enrollments via Student)` |
| **Individuals.StudentCount** | rollup | `Count(Enrollments via School)` |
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
| **Individuals.ChildCount** | rollup | `Count(Parenthoods via Parent)` |
| **Individuals.ParentCount** | rollup | `Count(Parenthoods via Child)` |
| **Individuals.GrandchildCount** | rollup | `Count(Grandparenthoods via Grandparent)` |
| **Individuals.GrandparentCount** | rollup | `Count(Grandparenthoods via Grandchild)` |
| **Individuals.DescendantCount** | rollup | `Count(Ancestries via Ancestor)` |
| **Individuals.AncestorCount** | rollup | `Count(Ancestries via Descendant)` |
| **Individuals.StatedSpouseCount** | rollup | `Count(Marriages via PartnerA)` |
| **Individuals.MirroredSpouseCount** | rollup | `Count(Marriages via PartnerB)` |
| **Individuals.SpouseCount** | formule | `StatedSpouseCount + MirroredSpouseCount` |
| **Individuals.StatedFriendCount** | rollup | `Count(Friendships via FriendA)` |
| **Individuals.MirroredFriendCount** | rollup | `Count(Friendships via FriendB)` |
| **Individuals.FriendCount** | formule | `StatedFriendCount + MirroredFriendCount` |
| **Individuals.BigSchoolMinSize** | opzoekwaarde | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.IsBigSchool** | formule | `If(And(IsSchool, StudentCount >= BigSchoolMinSize), True())` |
| **Individuals.IsEmptyBuilding** | formule | `If(And(IsSchool, StudentCount = 0), True())` |
| **Individuals.BigSchoolEnrollmentCount** | rollup | `Count(Enrollments via Student)` |
| **Individuals.AttendsBigSchool** | formule | `If(BigSchoolEnrollmentCount > 0, True())` |
| **Individuals.IsPersonAndSchool** | formule | `If(And(Or(IsPerson, IsStudent), IsSchool), True())` |
| **Parenthoods.Name** | formule | `Concat(ParentLabel, " is parent of ", ChildLabel)` |
| **Parenthoods.ParentLabel** | opzoekwaarde | `Lookup(Individuals.Label via Parent)` |
| **Parenthoods.ChildLabel** | opzoekwaarde | `Lookup(Individuals.Label via Child)` |
| **Parenthoods.InverseIsOn** | opzoekwaarde | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **Parenthoods.SymmetricIsOn** | opzoekwaarde | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Parenthoods.DisjointIsOn** | opzoekwaarde | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **Parenthoods.ParentOfHolds** | formule | `If(Or(IsStatedAsParentOf, And(InverseIsOn, IsStatedAsChildOf)), True())` |
| **Parenthoods.ChildOfHolds** | formule | `If(Or(IsStatedAsChildOf, And(InverseIsOn, IsStatedAsParentOf)), True())` |
| **Parenthoods.ParentOfIsConcluded** | formule | `If(And(ParentOfHolds, Not(IsStatedAsParentOf)), True())` |
| **Parenthoods.ChildOfIsConcluded** | formule | `If(And(ChildOfHolds, Not(IsStatedAsChildOf)), True())` |
| **Parenthoods.ParentChildKey** | formule | `Concat(Parent, "\|", Child)` |
| **Parenthoods.ChildParentKey** | formule | `Concat(Child, "\|", Parent)` |
| **Parenthoods.SpouseAsStatedCount** | rollup | `Count(Marriages via PairKey)` |
| **Parenthoods.SpouseAsMirroredCount** | rollup | `Count(Marriages via PairKey)` |
| **Parenthoods.ParentIsSpouseOfChild** | formule | `Or(SpouseAsStatedCount > 0, And(SymmetricIsOn, SpouseAsMirroredCount > 0))` |
| **Parenthoods.IsContradiction** | formule | `If(And(DisjointIsOn, ParentOfHolds, ParentIsSpouseOfChild), True())` |
| **Parenthoods.IsSelfLink** | formule | `If(And(ParentOfHolds, Parent = Child), True())` |
| **Parenthoods.ReverseRowCount** | rollup | `Count(Parenthoods via ParentChildKey)` |
| **Parenthoods.IsReversed** | formule | `If(And(ParentOfHolds, ReverseRowCount > 0, Parent <> Child), True())` |
| **Marriages.Name** | formule | `Concat(PartnerALabel, " is spouse of ", PartnerBLabel)` |
| **Marriages.PartnerALabel** | opzoekwaarde | `Lookup(Individuals.Label via PartnerA)` |
| **Marriages.PartnerBLabel** | opzoekwaarde | `Lookup(Individuals.Label via PartnerB)` |
| **Marriages.SymmetricIsOn** | opzoekwaarde | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Marriages.PairKey** | formule | `Concat(PartnerA, "\|", PartnerB)` |
| **Marriages.ReverseKey** | formule | `Concat(PartnerB, "\|", PartnerA)` |
| **Marriages.ReverseStatedCount** | rollup | `Count(Marriages via PairKey)` |
| **Marriages.ReverseIsStated** | formule | `ReverseStatedCount > 0` |
| **Marriages.MirrorIsConcluded** | formule | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Marriages.IsSelfLink** | formule | `If(PartnerA = PartnerB, True())` |
| **Friendships.Name** | formule | `Concat(FriendALabel, " is friend of ", FriendBLabel)` |
| **Friendships.FriendALabel** | opzoekwaarde | `Lookup(Individuals.Label via FriendA)` |
| **Friendships.FriendBLabel** | opzoekwaarde | `Lookup(Individuals.Label via FriendB)` |
| **Friendships.SymmetricIsOn** | opzoekwaarde | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Friendships.PairKey** | formule | `Concat(FriendA, "\|", FriendB)` |
| **Friendships.ReverseKey** | formule | `Concat(FriendB, "\|", FriendA)` |
| **Friendships.ReverseStatedCount** | rollup | `Count(Friendships via PairKey)` |
| **Friendships.ReverseIsStated** | formule | `ReverseStatedCount > 0` |
| **Friendships.MirrorIsConcluded** | formule | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Friendships.IsSelfLink** | formule | `If(FriendA = FriendB, True())` |
| **Enrollments.Name** | formule | `Concat(StudentLabel, " attends ", SchoolLabel)` |
| **Enrollments.StudentLabel** | opzoekwaarde | `Lookup(Individuals.Label via Student)` |
| **Enrollments.SchoolLabel** | opzoekwaarde | `Lookup(Individuals.Label via School)` |
| **Enrollments.SchoolIsBig** | opzoekwaarde | `Lookup(Individuals.IsBigSchool via School)` |
| **Grandparenthoods.Name** | formule | `If(Links, Concat(GrandparentLabel, " is grandparent of ", GrandchildLabel), Concat("(", UpperLink, " does not lead to ", LowerLink, ")"))` |
| **Grandparenthoods.Grandparent** | opzoekwaarde | `Lookup(Parenthoods.Parent via UpperLink)` |
| **Grandparenthoods.UpperChild** | opzoekwaarde | `Lookup(Parenthoods.Child via UpperLink)` |
| **Grandparenthoods.LowerParent** | opzoekwaarde | `Lookup(Parenthoods.Parent via LowerLink)` |
| **Grandparenthoods.Grandchild** | opzoekwaarde | `Lookup(Parenthoods.Child via LowerLink)` |
| **Grandparenthoods.GrandparentLabel** | opzoekwaarde | `Lookup(Parenthoods.ParentLabel via UpperLink)` |
| **Grandparenthoods.GrandchildLabel** | opzoekwaarde | `Lookup(Parenthoods.ChildLabel via LowerLink)` |
| **Grandparenthoods.UpperHolds** | opzoekwaarde | `Lookup(Parenthoods.ParentOfHolds via UpperLink)` |
| **Grandparenthoods.LowerHolds** | opzoekwaarde | `Lookup(Parenthoods.ParentOfHolds via LowerLink)` |
| **Grandparenthoods.Links** | formule | `And(UpperChild = LowerParent, Grandparent <> Grandchild)` |
| **Grandparenthoods.ChainIsOn** | opzoekwaarde | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **Grandparenthoods.GrandparentIsDefined** | opzoekwaarde | `Lookup(Reasoning.GrandparentIsDefined via Reasoning)` |
| **Grandparenthoods.Holds** | formule | `If(And(Links, ChainIsOn, GrandparentIsDefined, UpperHolds, LowerHolds), True())` |
| **Grandparenthoods.HoldsUnit** | formule | `If(Holds, 1, 0)` |
| **Grandparenthoods.PairKey** | formule | `If(Links, Concat(Grandparent, "\|isGrandparentOf\|", Grandchild), "")` |
| **Grandparenthoods.FirstHoldingPath** | rollup | `Min(Grandparenthoods.PathNumber via PairKey)` |
| **Grandparenthoods.IsConcluded** | formule | `If(And(Holds, PathNumber = FirstHoldingPath), True())` |
| **Ancestries.Name** | formule | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel)` |
| **Ancestries.AncestorLabel** | opzoekwaarde | `Lookup(Individuals.Label via Ancestor)` |
| **Ancestries.DescendantLabel** | opzoekwaarde | `Lookup(Individuals.Label via Descendant)` |
| **Ancestries.SubpropertyIsOn** | opzoekwaarde | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **Ancestries.AncestorIsDefined** | opzoekwaarde | `Lookup(Reasoning.AncestorIsDefined via Reasoning)` |
| **Ancestries.PairKey** | formule | `Concat(Ancestor, "\|", Descendant)` |
| **Ancestries.HoldingParenthoodCount** | rollup | `Count(Parenthoods via ParentChildKey)` |
| **Ancestries.FollowsFromParenthood** | formule | `And(SubpropertyIsOn, AncestorIsDefined, HoldingParenthoodCount > 0)` |
| **Ancestries.HoldsDirectly** | formule | `If(Or(IsStated, FollowsFromParenthood), True())` |
| **Ancestries.CountOfPathsInRound1** | rollup | `Sum(AncestryPaths.FiresInRound1Unit via Whole)` |
| **Ancestries.HoldsAfterRound1** | formule | `If(Or(HoldsDirectly, CountOfPathsInRound1 > 0), True())` |
| **Ancestries.CountOfPathsInRound2** | rollup | `Sum(AncestryPaths.FiresInRound2Unit via Whole)` |
| **Ancestries.HoldsAfterRound2** | formule | `If(Or(HoldsAfterRound1, CountOfPathsInRound2 > 0), True())` |
| **Ancestries.CountOfPathsInRound3** | rollup | `Sum(AncestryPaths.FiresInRound3Unit via Whole)` |
| **Ancestries.HoldsAfterRound3** | formule | `If(Or(HoldsAfterRound2, CountOfPathsInRound3 > 0), True())` |
| **Ancestries.Holds** | formule | `If(HoldsAfterRound3, True())` |
| **Ancestries.IsConcluded** | formule | `If(And(Holds, Not(IsStated)), True())` |
| **Ancestries.IsConcludedFromParenthood** | formule | `If(And(IsConcluded, FollowsFromParenthood), True())` |
| **Ancestries.IsConcludedThroughOthers** | formule | `If(And(IsConcluded, Not(FollowsFromParenthood)), True())` |
| **Ancestries.CountOfPendingPaths** | rollup | `Sum(AncestryPaths.PendingUnit via Whole)` |
| **Ancestries.IsPending** | formule | `CountOfPendingPaths > 0` |
| **AncestryPaths.Name** | formule | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel, " through ", MiddleLabel)` |
| **AncestryPaths.AncestorLabel** | opzoekwaarde | `Lookup(Ancestries.AncestorLabel via Upper)` |
| **AncestryPaths.MiddleLabel** | opzoekwaarde | `Lookup(Ancestries.DescendantLabel via Upper)` |
| **AncestryPaths.DescendantLabel** | opzoekwaarde | `Lookup(Ancestries.DescendantLabel via Lower)` |
| **AncestryPaths.TransitiveIsOn** | opzoekwaarde | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **AncestryPaths.UpperHoldsDirectly** | opzoekwaarde | `Lookup(Ancestries.HoldsDirectly via Upper)` |
| **AncestryPaths.LowerHoldsDirectly** | opzoekwaarde | `Lookup(Ancestries.HoldsDirectly via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound1** | opzoekwaarde | `Lookup(Ancestries.HoldsAfterRound1 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound1** | opzoekwaarde | `Lookup(Ancestries.HoldsAfterRound1 via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound2** | opzoekwaarde | `Lookup(Ancestries.HoldsAfterRound2 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound2** | opzoekwaarde | `Lookup(Ancestries.HoldsAfterRound2 via Lower)` |
| **AncestryPaths.UpperHolds** | opzoekwaarde | `Lookup(Ancestries.Holds via Upper)` |
| **AncestryPaths.LowerHolds** | opzoekwaarde | `Lookup(Ancestries.Holds via Lower)` |
| **AncestryPaths.WholeHolds** | opzoekwaarde | `Lookup(Ancestries.Holds via Whole)` |
| **AncestryPaths.FiresInRound1Unit** | formule | `If(And(TransitiveIsOn, UpperHoldsDirectly, LowerHoldsDirectly), 1, 0)` |
| **AncestryPaths.FiresInRound2Unit** | formule | `If(And(TransitiveIsOn, UpperHoldsAfterRound1, LowerHoldsAfterRound1), 1, 0)` |
| **AncestryPaths.FiresInRound3Unit** | formule | `If(And(TransitiveIsOn, UpperHoldsAfterRound2, LowerHoldsAfterRound2), 1, 0)` |
| **AncestryPaths.PendingUnit** | formule | `If(And(TransitiveIsOn, UpperHolds, LowerHolds, Not(WholeHolds)), 1, 0)` |
| **GradeLevelRecords.Name** | formule | `Concat(IndividualLabel, " has grade level ", GradeLevel)` |
| **GradeLevelRecords.IndividualLabel** | opzoekwaarde | `Lookup(Individuals.Label via Individual)` |
| **GradeLevelRecords.IndividualLatestSeq** | opzoekwaarde | `Lookup(Individuals.LatestGradeLevelSeq via Individual)` |
| **GradeLevelRecords.IsCurrent** | formule | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **RoleRecords.Name** | formule | `Concat(IndividualLabel, " has role ", Role)` |
| **RoleRecords.IndividualLabel** | opzoekwaarde | `Lookup(Individuals.Label via Individual)` |
| **RoleRecords.IndividualLatestSeq** | opzoekwaarde | `Lookup(Individuals.LatestRoleSeq via Individual)` |
| **RoleRecords.IsCurrent** | formule | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **OtherFacts.Name** | formule | `Concat(Subject, " ", Property, " ", ObjectText)` |
| **OtherFacts.SymmetricIsOn** | opzoekwaarde | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **OtherFacts.PropertyIsSymmetric** | opzoekwaarde | `Lookup(OtherProperties.IsSymmetric via Property)` |
| **OtherFacts.PropertyIsIndividual** | opzoekwaarde | `Lookup(OtherProperties.ValueIsIndividual via Property)` |
| **OtherFacts.PairKey** | formule | `Concat(Property, "\|", Subject, "\|", ObjectText)` |
| **OtherFacts.ReverseKey** | formule | `Concat(Property, "\|", ObjectText, "\|", Subject)` |
| **OtherFacts.ReverseStatedCount** | rollup | `Count(OtherFacts via PairKey)` |
| **OtherFacts.ReverseIsStated** | formule | `ReverseStatedCount > 0` |
| **OtherFacts.MirrorIsConcluded** | formule | `If(And(SymmetricIsOn, PropertyIsSymmetric, PropertyIsIndividual, Not(ReverseIsStated)), True())` |
| **OtherProperties.Name** | formule | `Label` |
| **OtherProperties.ValueIsIndividual** | formule | `If(PropertyKind = "object", True())` |
| **OtherProperties.CountOfStatedFacts** | rollup | `Count(OtherFacts via Property)` |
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

> **RuleSpeak®** — de declaratieve notatie voor bedrijfsregels van **Ronald G. Ross**, volgens de conventies van **SBVR** — komt binnenkort. Tot die tijd toont deze pagina de gewone documentatie. [www.RonRoss.info](https://www.RonRoss.info)
