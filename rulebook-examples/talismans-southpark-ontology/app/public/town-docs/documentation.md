# 📘 South Park ontology, in SDLAF — Docs

_Jessica Talisman's South Park ontology as an ordinary rulebook: Schema, Data, Lookups, Aggregations and side-effect-free Functions. Every fact her page can state is a row or a column of the table it is about (a person, a parenthood, a marriage, a friendship, an enrollment, a grade level), every one of her five rules is a field, and FactPatterns says where each kind of fact lives, so the same facts go to her ontology and come back. This rebuild added two rules to her five, here as in the ontology: Subproperty (a parent is an ancestor) and Transitive (an ancestor of an ancestor is an ancestor), in Ancestries and AncestryPaths._

> Declarative business rules rendered from the rulebook. Every statement
> below expresses truth in the business domain — it is neither a procedure
> nor an imperative. The rulebook's formulas are the single source of truth;
> this document is their plain-language reading.

## 1 Business Vocabulary

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Reasoning** | The one world the rules reason over, and the switch of each rule: her five, and the two this rebuild added (Subproperty and Transitive). Every table links here, so each rule's switch is one lookup away from the field it gates, and every count of the world rolls up to this row. | — |
| Name | The same as its label. | _The world's name._ |
| Label | A defined attribute. | _The name the page shows._ |
| Big School Min Size | A defined attribute. | _A setting of the town: a school with at least this many students is a big school._ |
| Big School is on | True when an empty string. | _A switch of the pages, never of the town: whether the pages show the class Big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Big School Student is on | True when an empty string. | _A switch of the pages, never of the town: whether the pages show the class At a big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Empty Building is on | True when an empty string. | _A switch of the pages, never of the town: whether the pages show the class Empty building (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Street Friends Play is on | True when an empty string. | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Juggler is on | True when an empty string. | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Sibling Fights is on | True when an empty string. | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Favorite Color is on | True when an empty string. | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Address is on | True when an empty string. | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Student Cap is on | True when an empty string. | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Go to School is on | True when an empty string. | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Big School is on | True when an empty string. | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street School Bus is on | True when an empty string. | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Empty School is on | True when an empty string. | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Speed | A defined attribute. | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Street Note is Closed | True when an empty string. | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Inverse is on | True when an empty string. | _Her Inverse rule: a parenthood stated from one end is also true from the other._ |
| Symmetric is on | True when an empty string. | _Her Symmetric rule: a marriage or a friendship is true for both people._ |
| Chain is on | True when an empty string. | _Her Property chain rule: a parent of a parent is a grandparent._ |
| Domain Range is on | True when an empty string. | _Her Domain and range rule, as this rebuild tells it: who attends, or has a grade level or a role, is a Student (her explainer concludes Person there); the place attended is a School._ |
| Disjoint is on | True when an empty string. | _Her Disjoint rule: nobody is both the parent and the spouse of the same person._ |
| Subproperty is on | True when an empty string. | _The Subproperty rule, which this rebuild added: a parent is also an ancestor (isParentOf is a subproperty of isAncestorOf)._ |
| Transitive is on | True when an empty string. | _The Transitive rule, which this rebuild added: an ancestor of an ancestor is an ancestor (isAncestorOf is transitive)._ |
| Subclass is on | True when an empty string. | _The Subclass rule, which this rebuild added: a member of a class is a member of the class it is a kind of (a Student is a Person)._ |
| Count of People | The number of the reasoning's individuals that are people. | _Individuals known to be a Person, asserted or concluded._ |
| Count of Schools | The number of the reasoning's individuals that are schools. | _Individuals known to be a School, asserted or concluded._ |
| Count of Stated Parent of | The number of the reasoning's parenthoods that are stated as parent ofs. | _Stated isParentOf facts._ |
| Count of Stated Child of | The number of the reasoning's parenthoods that are stated as child ofs. | _Stated isChildOf facts._ |
| Count of Stated Marriages | The number of marriages related to the reasoning. | _Stated isSpouseOf facts._ |
| Count of Stated Friendships | The number of friendships related to the reasoning. | _Stated isFriendOf facts._ |
| Count of Stated Enrollments | The number of enrollments related to the reasoning. | _Stated attends facts._ |
| Count of Stated Individual Facts | The total stated fact count across the individuals related to the reasoning. | _Facts stated on an individual's own row: its asserted classes and its age._ |
| Count of Current Grade Levels | The number of the reasoning's grade level records that are current. | _Grade levels in effect (one per individual)._ |
| Count of Current Roles | The number of the reasoning's role records that are current. | _Roles in effect (one per individual)._ |
| Count of Other Facts | The number of other facts related to the reasoning. | _Stated facts this model has no table or column for._ |
| Count of Stated Ancestries | The number of the reasoning's ancestries that are stated. | _Ancestor facts somebody stated outright._ |
| Count of Stated Facts | Computed as the count of stated parent of plus the count of stated child of plus the count of stated marriages plus the count of stated friendships plus the count of stated enrollments plus the count of stated ancestries plus the count of stated individual facts plus the count of current grade levels plus the count of current roles plus the count of other facts. | _Every stated fact in effect: what her page counts as stated._ |
| Count of Child of Conclusions | The number of the reasoning's parenthoods that are child of is concluded. | _isChildOf facts the Inverse rule concludes._ |
| Count of Parent of Conclusions | The number of the reasoning's parenthoods that are parent of is concluded. | _isParentOf facts the Inverse rule concludes._ |
| Count of Mirrored Marriages | The number of the reasoning's marriages that are mirror is concluded. | _isSpouseOf facts the Symmetric rule concludes._ |
| Count of Mirrored Friendships | The number of the reasoning's friendships that are mirror is concluded. | _isFriendOf facts the Symmetric rule concludes._ |
| Count of Mirrored Other Facts | The number of the reasoning's other facts that are mirror is concluded. | _Facts about her other properties that the Symmetric rule concludes._ |
| Count of Grandparent Conclusions | The number of the reasoning's grandparenthoods that are concluded. | _isGrandparentOf facts the Property chain rule concludes, each pair once._ |
| Count of Person Conclusions | The number of the reasoning's individuals that are person-concluded. | _Individuals concluded (not asserted) to be a Person: by the Subclass rule, from being a Student._ |
| Count of Student Conclusions | The number of the reasoning's individuals that are student-concluded. | _Individuals concluded (not asserted) to be a Student: by the Domain and range rule._ |
| Count of School Conclusions | The number of the reasoning's individuals that are school-concluded. | _Individuals concluded (not asserted) to be a School._ |
| Count of Ancestors From Parenthoods | The number of the reasoning's ancestries that are concluded from parenthoods. | _Ancestors the Subproperty rule concludes: a parent, whom nobody stated to be an ancestor._ |
| Count of Ancestors Through Others | The number of the reasoning's ancestries that are concluded through otherses. | _Ancestors the Transitive rule concludes: an ancestor of an ancestor._ |
| Count of Conclusions | Computed as the count of child of conclusions plus the count of parent of conclusions plus the count of mirrored marriages plus the count of mirrored friendships plus the count of grandparent conclusions plus the count of ancestors from parenthoods plus the count of ancestors through others plus the count of person conclusions plus the count of student conclusions plus the count of school conclusions plus the count of mirrored other facts. | _Every fact the rules conclude that nobody stated._ |
| Count of Contradictions | The number of the reasoning's parenthoods that are contradictions. | _Parenthoods the Disjoint rule objects to._ |
| Count of Person Schools | The number of the reasoning's individuals that are person and schools. | _Individuals that are both a person and a school._ |
| Count of Axiom Violations | Computed as the count of self parenthoods plus the count of reversed parenthoods plus the count of self marriages plus the count of self friendships plus the count of person schools. | _What the ontology's own axioms forbid and the rows state anyway: self links, parenthoods both ways, a person that is a school. Her explainer refuses a self link without a word; here it is counted._ |
| Count of Self Friendships | The number of the reasoning's friendships that are self links. | _Friendships of someone with themselves._ |
| Count of Self Marriages | The number of the reasoning's marriages that are self links. | _Marriages of someone with themselves._ |
| Count of Reversed Parenthoods | The number of the reasoning's parenthoods that are reversed. | _Parenthoods that run both ways between two people._ |
| Count of Self Parenthoods | The number of the reasoning's parenthoods that are self links. | _Parenthoods of someone with themselves._ |
| Count of Big Schools | The number of the reasoning's individuals that are big schools. | _How many big schools the town has._ |
| Is Consistent | True when all of the following hold: the count of contradictions is 0 and the count of axiom violations is 0. | _No contradiction of her disjoint rule, and nothing the ontology's axioms forbid._ |
| Count of Pending Ancestries | The number of the reasoning's ancestries that are pending. | _Ancestors the Transitive rule concludes and three rounds did not reach (a line of more than 8 links)._ |
| Count of Defined Grandparent | The total grandparent defined unit across the property definitions related to the reasoning. | _1 when isGrandparentOf is in the town's ontology._ |
| Grandparent is Defined | True when the count of defined grandparent is greater than 0. | _isGrandparentOf is in the town's ontology: switched off, the Property chain concludes no grandparent._ |
| Count of Defined Ancestor | The total ancestor defined unit across the property definitions related to the reasoning. | _1 when isAncestorOf is in the town's ontology._ |
| Ancestor is Defined | True when the count of defined ancestor is greater than 0. | _isAncestorOf is in the town's ontology: switched off, the Subproperty rule concludes no ancestor (and so Transitive none either)._ |
| Is Complete | True when the count of pending ancestries is 0. | _True when nothing is left to conclude: no two ancestries that hold meet without the ancestry they make up holding too._ |
| Summary | Computed as the count of stated facts, followed by “ stated facts, ”, followed by the count of conclusions, followed by “ conclusions, ”, followed by the count of contradictions, followed by “ contradictions”. | _The whole world in one line._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Label | Big School Min Size | Big School is on | Big School Student is on | Empty Building is on | Street Friends Play is on | Street Juggler is on | Street Sibling Fights is on | Street Favorite Color is on | Street Address is on | Street Student Cap is on | Street Go to School is on | Street Big School is on | Street School Bus is on | Street Empty School is on | Street Speed | Street Note is Closed | Inverse is on | Symmetric is on | Chain is on | Domain Range is on | Disjoint is on | Subproperty is on | Transitive is on | Subclass is on | Count of People ƒ | Count of Schools ƒ | Count of Stated Parent of ƒ | Count of Stated Child of ƒ | Count of Stated Marriages ƒ | Count of Stated Friendships ƒ | Count of Stated Enrollments ƒ | Count of Stated Individual Facts ƒ | Count of Current Grade Levels ƒ | Count of Current Roles ƒ | Count of Other Facts ƒ | Count of Stated Ancestries ƒ | Count of Stated Facts ƒ | Count of Child of Conclusions ƒ | Count of Parent of Conclusions ƒ | Count of Mirrored Marriages ƒ | Count of Mirrored Friendships ƒ | Count of Mirrored Other Facts ƒ | Count of Grandparent Conclusions ƒ | Count of Person Conclusions ƒ | Count of Student Conclusions ƒ | Count of School Conclusions ƒ | Count of Ancestors From Parenthoods ƒ | Count of Ancestors Through Others ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Person Schools ƒ | Count of Axiom Violations ƒ | Count of Self Friendships ƒ | Count of Self Marriages ƒ | Count of Reversed Parenthoods ƒ | Count of Self Parenthoods ƒ | Count of Big Schools ƒ | Is Consistent ƒ | Count of Pending Ancestries ƒ | Count of Defined Grandparent ƒ | Grandparent is Defined ƒ | Count of Defined Ancestor ƒ | Ancestor is Defined ƒ | Is Complete ƒ | Summary ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| South Park | South Park | 2 | true | true | true | true | true | true | true | true | true | true | true | true | true | 2 | true | true | true | false | true | false | false | false | false | 1 | 1 | 2 | 0 | 1 | 1 | 2 | 1 | 1 | 1 | 1 | 0 | 10 | 2 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | 1 | 0 | 0 | 7 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | true | 0 | 0 | false | 0 | false | true | 10 stated facts, 7 conclusions, 0 contradictions |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Portrait** | The picture of each individual, linked from its Fandom page (never downloaded). | — |
| Name | The same as its display name. | _Order 1. The portrait's name._ |
| Display Name | A defined attribute. | _The name on the portrait's Fandom page._ |
| Page | A defined attribute. | _The Fandom page credited for the portrait._ |
| Image | A defined attribute. | _The original Fandom image._ |
| Sort Order | A defined attribute. | _Position in the credits._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Display Name | Page | Image | Sort Order |
|---|---|---|---|---|
| Marvin Marsh | Marvin Marsh | https://southpark.fandom.com/wiki/Marvin_Marsh | https://static.wikia.nocookie.net/southpark/images/d/db/Marsh-family-grandpa-marsh-w-purple-blanket.png/revision/latest | 1 |
| Randy Marsh | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | 2 |
| Sharon Marsh | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | 3 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Individual** | Every individual of the world (owl:Thing). What is said about one individual alone is a column of its row: its age, and whether it is asserted to be a Person or a School. Whether it IS a Person or a School is a formula, because the Domain and range rule can conclude it. Everything it is linked to (parents, children, grandchildren, descendants, spouses, friends, schools, students) rolls up here. | — |
| Name | The same as its label. | _The individual's name._ |
| Label | A defined attribute. | _The name the page shows._ |
| Sort Order | A defined attribute. | _Position in the cast._ |
| Reasoning | A defined attribute. | _The world this row belongs to._ |
| Portrait | A defined attribute. | _The individual's picture._ |
| Portrait Image | Taken from the linked portrait. | _The picture's address._ |
| Portrait Name | The display name of the individual's portrait. | _Whose picture it is._ |
| Portrait Page | Taken from the linked portrait. | _The page the picture is linked from._ |
| Symmetric is on | True when the linked reasoning is on. | _The Symmetric rule's switch._ |
| Domain Range is on | True when the linked reasoning is on. | _The Domain and range rule's switch._ |
| Subclass is on | True when the linked reasoning is on. | _The Subclass rule's switch._ |
| Is Asserted Person | True when an empty string. | _Stated: this individual is a Person (her isA Person)._ |
| Is Asserted School | True when an empty string. | _Stated: this individual is a School (her isA School)._ |
| Is Asserted Student | True when an empty string. | _Stated: this individual is a Student (her isA Student, a class this rebuild added: a kind of Person)._ |
| Age | A defined attribute. | _Stated age (her hasAge)._ |
| Has Age | True when the age has a value. | _An age is stated._ |
| Stated Fact Count | Computed as the count of the following that hold: the asserted person flag is set; the asserted student flag is set; the asserted school flag is set; and the age flag is set. | _Facts stated on this row itself._ |
| Count of Grade Level Records | The number of grade level records related to the individual. | _How many hasGradeLevel records this individual has, switched on or off._ |
| Latest Grade Level Seq | The largest stated seq across the grade level records related to the individual. | _When the latest hasGradeLevel record was stated._ |
| Latest Grade Level Record | Determined by priority: the individual ID, followed by “|hasGradeLevel|”, followed by the latest grade level seq if the count of grade level records is greater than 0; in all other cases, an empty string. | _Key of the latest hasGradeLevel record._ |
| Has Grade Level | True when the individual's latest grade level record is on. | _A hasGradeLevel value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Grade Level Record | Determined by priority: the latest grade level record if the grade level flag is set; in all other cases, an empty string. | _Key of the hasGradeLevel record in effect, when there is one._ |
| Grade Level | Taken from the linked current grade level record. | _The hasGradeLevel value in effect._ |
| Count of Role Records | The number of role records related to the individual. | _How many hasRole records this individual has, switched on or off._ |
| Latest Role Seq | The largest stated seq across the role records related to the individual. | _When the latest hasRole record was stated._ |
| Latest Role Record | Determined by priority: the individual ID, followed by “|hasRole|”, followed by the latest role seq if the count of role records is greater than 0; in all other cases, an empty string. | _Key of the latest hasRole record._ |
| Has Role | True when the individual's latest role record is on. | _A hasRole value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Role Record | Determined by priority: the latest role record if the role flag is set; in all other cases, an empty string. | _Key of the hasRole record in effect, when there is one._ |
| Role | Taken from the linked current role record. | _The hasRole value in effect._ |
| School Count | The number of enrollments related to the individual. | _Places this individual attends._ |
| Student Count | The number of enrollments related to the individual. | _Individuals who attend this one._ |
| Has Student Evidence | True when at least one of the following holds: the school count is greater than 0; the grade level flag is set; or the role flag is set. | _Something is stated that only a Student has: it attends a place, or has a grade level or a role (the domain of attends, hasGradeLevel and hasRole)._ |
| Is Student by Domain | True when all of the following hold: the domain range is on flag is set and the student evidence flag is set. | _The Domain and range rule makes this individual a Student._ |
| Is Student | True when at least one of the following holds: the asserted student flag is set or the student by domain flag is set. | _Known to be a Student: asserted, or concluded by the Domain and range rule. Not known otherwise (never false)._ |
| Is Student Concluded | True when all of the following hold: the student by domain flag is set and the asserted student flag is not set. | _Concluded to be a Student, with nobody having stated it._ |
| Is Person by Subclass | True when all of the following hold: the subclass is on flag is set and the student flag is set. | _The Subclass rule makes this individual a Person: it is a Student, and a Student is a kind of Person._ |
| Is Person | True when at least one of the following holds: the asserted person flag is set or the person by subclass flag is set. | _Known to be a Person: asserted, or concluded from being a Student by the Subclass rule. Not known otherwise (never false)._ |
| Is Person Concluded | True when all of the following hold: the person by subclass flag is set and the asserted person flag is not set. | _Concluded to be a Person (by the Subclass rule, from being a Student), with nobody having stated it._ |
| Is School by Range | True when all of the following hold: the domain range is on flag is set and the student count is greater than 0. | _The Domain and range rule makes this individual a School: somebody attends it._ |
| Is School | True when at least one of the following holds: the asserted school flag is set or the school by range flag is set. | _Known to be a School: asserted or concluded. Not known otherwise._ |
| Is School Concluded | True when all of the following hold: the school by range flag is set and the asserted school flag is not set. | _Concluded to be a School, with nobody having stated it._ |
| Classes | Determined by priority: “Person, Student, School” if the school flag is set, in all other cases “Person, Student” if the student flag is set, in all other cases “Person, School” if the school flag is set, in all other cases “Person” if the person flag is set; “Student, School” if the school flag is set, in all other cases “Student” if the student flag is set; “School” if the school flag is set; in all other cases, an empty string. | _What this individual is known to be._ |
| Child Count | The number of the individual's parenthoods that are parent of holds. | _The is parent of links this individual's card lists: parenthoods in which it is the parent, stated that way, or concluded by the Inverse rule from an is child of._ |
| Parent Count | The number of the individual's parenthoods that are child of holds. | _The is child of links this individual's card lists: parenthoods in which it is the child, stated that way, or concluded by the Inverse rule from an is parent of. A parenthood stated only as is parent of is not counted here until the Inverse rule is on._ |
| Grandchild Count | The number of the individual's grandparenthoods that are concluded. | _Grandchildren the Property chain rule concludes._ |
| Grandparent Count | The number of the individual's grandparenthoods that are concluded. | _Grandparents the Property chain rule concludes._ |
| Descendant Count | The number of the individual's ancestries that hold. | _Everybody this individual is an ancestor of, stated or concluded by the Subproperty and Transitive rules: with both off and nothing stated, nobody._ |
| Ancestor Count | The number of the individual's ancestries that hold. | _Everybody who is an ancestor of this individual, stated or concluded by the Subproperty and Transitive rules._ |
| Stated Spouse Count | The number of marriages related to the individual. | _Marriages this individual stated._ |
| Mirrored Spouse Count | The number of the individual's marriages that are mirror is concluded. | _Marriages stated by the other partner that the Symmetric rule mirrors to this one._ |
| Spouse Count | Computed as the stated spouse count plus the mirrored spouse count. | _The is spouse of links this individual's card lists: the marriages it stated, and those stated by the other partner that the Symmetric rule concludes for it._ |
| Stated Friend Count | The number of friendships related to the individual. | _Friendships this individual stated._ |
| Mirrored Friend Count | The number of the individual's friendships that are mirror is concluded. | _Friendships stated by the other friend that the Symmetric rule mirrors to this one._ |
| Friend Count | Computed as the stated friend count plus the mirrored friend count. | _The is friend of links this individual's card lists: the friendships it stated, and those stated by the other friend that the Symmetric rule concludes for it._ |
| Big School Min Size | Taken from the linked reasoning. | _The town's setting BigSchoolMinSize, from the one Reasoning row._ |
| Is Big School | True when all of the following hold: the school flag is set and the student count is at least the big school min size. | _A big school: a school with at least as many students as the town's setting (each who attends it is a Student, by the domain of attends). Open world: TRUE, or not known._ |
| Is Empty Building | True when all of the following hold: the school flag is set and the student count is 0. | _An empty building: a school nobody attends. Defined by the town from what is stated, so it follows the students, and never stated._ |
| Big School Enrollment Count | The number of the individual's enrollments that are school is big. | _How many big schools this individual attends._ |
| Attends Big School | True when the big school enrollment count is greater than 0. | _Attends at least one big school._ |
| Is Person and School | True when all of the following hold: at least one of the following holds: the person flag is set or the student flag is set and the school flag is set. | _A contradiction: nothing is both a person and a school (the classes are disjoint, and a Student is a kind of Person, so a student that is a school counts too)._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Label | Sort Order | Portrait Image ƒ | Portrait Name ƒ | Portrait Page ƒ | Symmetric is on ƒ | Domain Range is on ƒ | Subclass is on ƒ | Is Asserted Person | Is Asserted School | Is Asserted Student | Age | Has Age ƒ | Stated Fact Count ƒ | Count of Grade Level Records ƒ | Latest Grade Level Seq ƒ | Latest Grade Level Record ƒ | Has Grade Level ƒ | Current Grade Level Record ƒ | Grade Level ƒ | Count of Role Records ƒ | Latest Role Seq ƒ | Latest Role Record ƒ | Has Role ƒ | Current Role Record ƒ | Role ƒ | School Count ƒ | Student Count ƒ | Has Student Evidence ƒ | Is Student by Domain ƒ | Is Student ƒ | Is Student Concluded ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Person Concluded ƒ | Is School by Range ƒ | Is School ƒ | Is School Concluded ƒ | Classes ƒ | Child Count ƒ | Parent Count ƒ | Grandchild Count ƒ | Grandparent Count ƒ | Descendant Count ƒ | Ancestor Count ƒ | Stated Spouse Count ƒ | Mirrored Spouse Count ƒ | Spouse Count ƒ | Stated Friend Count ƒ | Mirrored Friend Count ƒ | Friend Count ƒ | Big School Min Size ƒ | Is Big School ƒ | Is Empty Building ƒ | Big School Enrollment Count ƒ | Attends Big School ƒ | Is Person and School ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy | Randy | 2 | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 2 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |
| Stan | Stan | 3 | https://static.wikia.nocookie.net/southpark/images/c/c6/Stan-marsh-0.png/revision/latest | Stan Marsh | https://southpark.fandom.com/wiki/Stan_Marsh | true | true | false | true | false | false | — | false | 1 | 1 | 8 | Stan\|hasGradeLevel\|8 | true | Stan\|hasGradeLevel\|8 | 4 | 1 | 9 | Stan\|hasRole\|9 | true | Stan\|hasRole\|9 | Student | 1 | 0 | true | true | true | true | false | true | — | false | — | — | Person, Student | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 2 | — | — | 1 | true | — |
| Sharon | Sharon | 4 | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Parenthood** | One row per parenthood: a parent and a child. Her ontology states it from either end (isParentOf, isChildOf), so the row says which end stated it, and her Inverse rule is the row read from the other end: nothing more is stored. A person has many children and a child more than one parent, so the link is an entity of its own. | — |
| Name | Computed as the parent label, followed by “ is parent of ”, followed by the child label. | _The parenthood in words, from the parent's end._ |
| Reasoning | A defined attribute. | _The world this row belongs to._ |
| Parent | A defined attribute. | _The parent._ |
| Child | A defined attribute. | _The child._ |
| Is Stated As Parent of | True when an empty string. | _Stated from the parent's end (her isParentOf)._ |
| Is Stated As Child of | True when an empty string. | _Stated from the child's end (her isChildOf)._ |
| Parent Label | Taken from the linked parent. | _The parent's name._ |
| Child Label | Taken from the linked child. | _The child's name._ |
| Inverse is on | True when the linked reasoning is on. | _The Inverse rule's switch._ |
| Symmetric is on | True when the linked reasoning is on. | _The Symmetric rule's switch._ |
| Disjoint is on | True when the linked reasoning is on. | _The Disjoint rule's switch._ |
| Parent of Holds | True when at least one of the following holds: the stated as parent of flag is set or all of the following hold: the inverse is on flag is set and the stated as child of flag is set. | _Her isParentOf fact holds: stated, or the Inverse rule reads it from the child's statement._ |
| Child of Holds | True when at least one of the following holds: the stated as child of flag is set or all of the following hold: the inverse is on flag is set and the stated as parent of flag is set. | _Her isChildOf fact holds: stated, or the Inverse rule reads it from the parent's statement._ |
| Parent of is Concluded | True when all of the following hold: the parent of holds flag is set and the stated as parent of flag is not set. | _isParentOf is a conclusion here: it holds and nobody stated it._ |
| Child of is Concluded | True when all of the following hold: the child of holds flag is set and the stated as child of flag is not set. | _isChildOf is a conclusion here: it holds and nobody stated it._ |
| Parent Child Key | Computed as the parent, followed by “|”, followed by the child. | _The pair, parent first._ |
| Child Parent Key | Computed as the child, followed by “|”, followed by the parent. | _The pair, child first._ |
| Spouse As Stated Count | The number of marriages related to the parenthood. | _Marriages stated from this parent to this child._ |
| Spouse As Mirrored Count | The number of marriages related to the parenthood. | _Marriages stated from this child to this parent, which the Symmetric rule mirrors._ |
| Parent is Spouse of Child | True when at least one of the following holds: the spouse as stated count is greater than 0 or all of the following hold: the symmetric is on flag is set and the spouse as mirrored count is greater than 0. | _The parent is also the child's spouse: stated, or mirrored by the Symmetric rule._ |
| Is Contradiction | True when all of the following hold: the disjoint is on flag is set; the parent of holds flag is set; and the parent is spouse of child flag is set. | _The Disjoint rule objects: the parent is also the spouse of the same person._ |
| Is Self Link | True when all of the following hold: the parent of holds flag is set and the parent is the child. | _A contradiction: nobody is their own parent (isParentOf is irreflexive)._ |
| Reverse Row Count | The number of the parenthood's parenthoods that are parent of holds. | _How many parenthoods run the other way between the same two people and hold as parent of._ |
| Is Reversed | True when all of the following hold: the parent of holds flag is set; the reverse row count is greater than 0; and the parent is not the child. | _A contradiction: two people cannot each be the other's parent (isParentOf is asymmetric)._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Is Stated As Parent of | Is Stated As Child of | Parent Label ƒ | Child Label ƒ | Inverse is on ƒ | Symmetric is on ƒ | Disjoint is on ƒ | Parent of Holds ƒ | Child of Holds ƒ | Parent of is Concluded ƒ | Child of is Concluded ƒ | Parent Child Key ƒ | Child Parent Key ƒ | Spouse As Stated Count ƒ | Spouse As Mirrored Count ƒ | Parent is Spouse of Child ƒ | Is Contradiction ƒ | Is Self Link ƒ | Reverse Row Count ƒ | Is Reversed ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is parent of Stan | true | false | Randy | Stan | true | true | false | true | true | — | true | Randy\|Stan | Stan\|Randy | 0 | 0 | false | — | — | 0 | — |
| Randy is parent of Shelly | true | false | Randy | Shelly | true | true | false | true | true | — | true | Randy\|Shelly | Shelly\|Randy | 0 | 0 | false | — | — | 0 | — |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Marriage** | One row per stated isSpouseOf fact. A marriage has no direction: her Symmetric rule is the same row read from its second partner's end, a conclusion unless that partner stated it too. | — |
| Name | Computed as the partner a label, followed by “ is spouse of ”, followed by the partner b label. | _The stated fact in words._ |
| Reasoning | A defined attribute. | _The world this row belongs to._ |
| Partner a | A defined attribute. | _Who stated it (the subject of isSpouseOf)._ |
| Partner B | A defined attribute. | _The other one (the object of isSpouseOf)._ |
| Partner a Label | Taken from the linked partner a. | _The first one's name._ |
| Partner B Label | Taken from the linked partner b. | _The other one's name._ |
| Symmetric is on | True when the linked reasoning is on. | _The Symmetric rule's switch._ |
| Pair Key | Computed as the partner a, followed by “|”, followed by the partner b. | _The pair as stated._ |
| Reverse Key | Computed as the partner b, followed by “|”, followed by the partner a. | _The same pair from the other end._ |
| Reverse Stated Count | The number of marriages related to the marriage. | _Rows stating the same link from the other end._ |
| Reverse is Stated | True when the reverse stated count is greater than 0. | _The other one stated it too._ |
| Mirror is Concluded | True when all of the following hold: the symmetric is on flag is set and the reverse is stated flag is not set. | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | True when the partner a is the partner b. | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Partner a Label ƒ | Partner B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Randy is spouse of Sharon | Randy | Sharon | true | Randy\|Sharon | Sharon\|Randy | 0 | false | true | — |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Friendship** | One row per stated isFriendOf fact, read both ways by the Symmetric rule, like a marriage. | — |
| Name | Computed as the friend a label, followed by “ is friend of ”, followed by the friend b label. | _The stated fact in words._ |
| Reasoning | A defined attribute. | _The world this row belongs to._ |
| Friend a | A defined attribute. | _Who stated it (the subject of isFriendOf)._ |
| Friend B | A defined attribute. | _The other one (the object of isFriendOf)._ |
| Friend a Label | Taken from the linked friend a. | _The first one's name._ |
| Friend B Label | Taken from the linked friend b. | _The other one's name._ |
| Symmetric is on | True when the linked reasoning is on. | _The Symmetric rule's switch._ |
| Pair Key | Computed as the friend a, followed by “|”, followed by the friend b. | _The pair as stated._ |
| Reverse Key | Computed as the friend b, followed by “|”, followed by the friend a. | _The same pair from the other end._ |
| Reverse Stated Count | The number of friendships related to the friendship. | _Rows stating the same link from the other end._ |
| Reverse is Stated | True when the reverse stated count is greater than 0. | _The other one stated it too._ |
| Mirror is Concluded | True when all of the following hold: the symmetric is on flag is set and the reverse is stated flag is not set. | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | True when the friend a is the friend b. | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Friend a Label ƒ | Friend B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Stan is friend of Kyle | Stan | Kyle | true | Stan\|Kyle | Kyle\|Stan | 0 | false | true | — |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Enrollment** | One row per stated attends fact: who attends which place. Her Domain and range rule reads both ends: the one who attends is a Person, the place attended is a School. | — |
| Name | Computed as the student label, followed by “ attends ”, followed by the school label. | _The stated fact in words._ |
| Reasoning | A defined attribute. | _The world this row belongs to._ |
| Student | A defined attribute. | _Who attends._ |
| School | A defined attribute. | _The place attended._ |
| Student Label | Taken from the linked student. | _The student's name._ |
| School Label | Taken from the linked school. | _The place's name._ |
| School is Big | True when the enrollment's school is a big school. | _Whether the school attended is a big school._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Student Label ƒ | School Label ƒ | School is Big ƒ |
|---|---|---|---|
| Stan attends South Park Elementary | Stan | South Park Elementary | true |
| Kyle attends South Park Elementary | Kyle | South Park Elementary | true |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Grandparenthood** | Her Property chain rule (a parent of a parent is a grandparent), as rows: every ordered pair of parenthoods is a candidate, and it holds when both parenthoods hold and the first one's child is the second one's parent. A formula cannot add a row, so the candidates are rows; which of them hold is computed. Two paths between the same two people are one conclusion. | — |
| Name | Determined by priority: the grandparent label, followed by “ is grandparent of ”, followed by the grandchild label if the links flag is set; in all other cases, “(”, followed by the upper link, followed by “ does not lead to ”, followed by the lower link, followed by “)”. | _The grandparenthood in words, or why this pair is none._ |
| Reasoning | A defined attribute. | _The world this row belongs to._ |
| Upper Link | A defined attribute. | _The parenthood nearer the grandparent._ |
| Lower Link | A defined attribute. | _The parenthood nearer the grandchild._ |
| Path Number | A defined attribute. | _A number of its own for each candidate, to tell two paths between the same two people apart._ |
| Grandparent | Taken from the linked upper link. | _The upper parenthood's parent._ |
| Upper Child | Taken from the linked upper link. | _The upper parenthood's child._ |
| Lower Parent | Taken from the linked lower link. | _The lower parenthood's parent._ |
| Grandchild | Taken from the linked lower link. | _The lower parenthood's child._ |
| Grandparent Label | Taken from the linked upper link. | _The grandparent's name._ |
| Grandchild Label | Taken from the linked lower link. | _The grandchild's name._ |
| Upper Holds | True when the grandparenthood's upper link is parent of holds. | _The upper isParentOf fact holds._ |
| Lower Holds | True when the grandparenthood's lower link is parent of holds. | _The lower isParentOf fact holds._ |
| Links | True when all of the following hold: the upper child is the lower parent and the grandparent is not the grandchild. | _The two parenthoods meet in one person, and lead from one person to another._ |
| Chain is on | True when the linked reasoning is on. | _The Property chain rule's switch._ |
| Grandparent is Defined | True when the linked reasoning is defined. | _Whether isGrandparentOf is in the town's ontology._ |
| Holds | True when all of the following hold: the links flag is set; the chain is on flag is set; the grandparent is defined flag is set; the upper holds flag is set; and the lower holds flag is set. | _This path makes a grandparent: the rule is on, grandparent is in the ontology, both parenthoods hold and they meet._ |
| Holds Unit | Determined by priority: 1 if the holds flag is set; in all other cases, 0. | _1 when the path holds._ |
| Pair Key | Determined by priority: the grandparent, followed by “|isGrandparentOf|”, followed by the grandchild if the links flag is set; in all other cases, an empty string. | _Her isGrandparentOf fact this path would conclude._ |
| First Holding Path | The smallest path number across the grandparenthood's grandparenthoods that hold a unit. | _The lowest-numbered path that holds between the same two people._ |
| Is Concluded | True when all of the following hold: the holds flag is set and the path number is the first holding path. | _The grandparenthood as one conclusion: this path holds and is the first that does._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Path Number | Grandparent ƒ | Upper Child ƒ | Lower Parent ƒ | Grandchild ƒ | Grandparent Label ƒ | Grandchild Label ƒ | Upper Holds ƒ | Lower Holds ƒ | Links ƒ | Chain is on ƒ | Grandparent is Defined ƒ | Holds ƒ | Holds Unit ƒ | Pair Key ƒ | First Holding Path ƒ | Is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| (Randy\|isParentOf\|Stan does not lead to Randy\|isParentOf\|Shelly) | 2 | Randy | Stan | Randy | Shelly | Randy | Shelly | true | true | false | false | false | — | 0 | — | 0 | — |
| (Randy\|isParentOf\|Shelly does not lead to Randy\|isParentOf\|Stan) | 3 | Randy | Shelly | Randy | Stan | Randy | Stan | true | true | false | false | false | — | 0 | — | 0 | — |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Ancestry** | Her fact isAncestorOf, which this rebuild added: one candidate row for every ordered pair of individuals (a formula cannot add a row). The pair holds when somebody stated it (IsStated), when the Subproperty rule is on and the first is known to be the second's parent, or when the Transitive rule joins two ancestries that meet (AncestryPaths). The Transitive rule is applied in three rounds, each doubling the reach, and Reasoning.IsComplete says whether a fourth would add anything. A closure field would say the same in one line, but its edges would have to be the parenthoods that hold, which is computed, and a workbook cannot close over a computed column. | — |
| Name | Computed as the ancestor label, followed by “ is ancestor of ”, followed by the descendant label. | _The ancestry in words._ |
| Reasoning | A defined attribute. | _The world this row belongs to._ |
| Ancestor | A defined attribute. | _The one who would be the ancestor._ |
| Descendant | A defined attribute. | _The one who would be the descendant._ |
| Pair Number | A defined attribute. | _A number of its own for each candidate._ |
| Is Stated | True when an empty string. | _Her fact isAncestorOf, stated outright. Nobody has to state one: the Subproperty and Transitive rules conclude them._ |
| Ancestor Label | Taken from the linked ancestor. | _The ancestor's name._ |
| Descendant Label | Taken from the linked descendant. | _The descendant's name._ |
| Subproperty is on | True when the linked reasoning is on. | _The Subproperty rule's switch._ |
| Ancestor is Defined | True when the linked reasoning is defined. | _Whether isAncestorOf is in the town's ontology._ |
| Pair Key | Computed as the ancestor, followed by “|”, followed by the descendant. | _The pair as a parenthood names it: ancestor\|descendant._ |
| Holding Parenthood Count | The number of the ancestry's parenthoods that are parent of holds. | _Parenthoods between the two that hold as parent-of: stated from the parent's end, or from the child's with the Inverse rule on._ |
| Follows From Parenthood | True when all of the following hold: the subproperty is on flag is set; the ancestor is defined flag is set; and the holding parenthood count is greater than 0. | _The Subproperty rule: a parent is also an ancestor. True when the rule is on, ancestor is in the ontology and the first is known to be the second's parent._ |
| Holds Directly | True when at least one of the following holds: the stated flag is set or the follows from parenthood flag is set. | _TRUE when the ancestry is stated or follows from a parenthood: what the Transitive rule starts from. TRUE or not known, never FALSE._ |
| Count of Paths in Round1 | The total fires in round1 unit across the ancestry paths related to the ancestry. | _Paths that conclude this ancestry in the first round._ |
| Holds After Round1 | True when at least one of the following holds: the holds directly flag is set or the count of paths in round1 is greater than 0. | _TRUE when the ancestry holds by the end of the first round: every line of up to 2 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round2 | The total fires in round2 unit across the ancestry paths related to the ancestry. | _Paths that conclude this ancestry in the second round._ |
| Holds After Round2 | True when at least one of the following holds: the holds after round1 flag is set or the count of paths in round2 is greater than 0. | _TRUE when the ancestry holds by the end of the second round: every line of up to 4 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round3 | The total fires in round3 unit across the ancestry paths related to the ancestry. | _Paths that conclude this ancestry in the third round._ |
| Holds After Round3 | True when at least one of the following holds: the holds after round2 flag is set or the count of paths in round3 is greater than 0. | _TRUE when the ancestry holds by the end of the third round: every line of up to 8 links. TRUE or not known, never FALSE._ |
| Holds | True when the holds after round3 flag is set. | _Her fact isAncestorOf: TRUE when stated, or concluded by the Subproperty or the Transitive rule. TRUE or not known, never FALSE._ |
| Is Concluded | True when all of the following hold: the holds flag is set and the stated flag is not set. | _TRUE when the ancestry holds and nobody stated it._ |
| Is Concluded From Parenthood | True when all of the following hold: the concluded flag is set and the follows from parenthood flag is set. | _A conclusion of the Subproperty rule: the ancestor is the descendant's parent._ |
| Is Concluded Through Others | True when all of the following hold: the concluded flag is set and the follows from parenthood flag is not set. | _A conclusion of the Transitive rule: an ancestor of an ancestor._ |
| Count of Pending Paths | The total pending unit across the ancestry paths related to the ancestry. | _Paths whose two halves hold while this ancestry does not: what a further round would conclude._ |
| Is Pending | True when the count of pending paths is greater than 0. | _True when the Transitive rule concludes this ancestry and three rounds did not reach it._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Pair Number | Is Stated | Ancestor Label ƒ | Descendant Label ƒ | Subproperty is on ƒ | Ancestor is Defined ƒ | Pair Key ƒ | Holding Parenthood Count ƒ | Follows From Parenthood ƒ | Holds Directly ƒ | Count of Paths in Round1 ƒ | Holds After Round1 ƒ | Count of Paths in Round2 ƒ | Holds After Round2 ƒ | Count of Paths in Round3 ƒ | Holds After Round3 ƒ | Holds ƒ | Is Concluded ƒ | Is Concluded From Parenthood ƒ | Is Concluded Through Others ƒ | Count of Pending Paths ƒ | Is Pending ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Stan | 2 | false | Randy | Stan | false | false | Randy\|Stan | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Sharon | 3 | false | Randy | Sharon | false | false | Randy\|Sharon | 0 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Shelly | 4 | false | Randy | Shelly | false | false | Randy\|Shelly | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Ancestry Path** | Her Transitive rule (an ancestor of an ancestor is an ancestor), as rows: two ancestries that meet in the middle are a candidate for the ancestry they make up. Each round reads what held after the round before, so the reach doubles: two links after the first, four after the second, up to 8 after the third. A path whose halves hold while its whole does not is pending, and Reasoning counts those. | — |
| Name | Computed as the ancestor label, followed by “ is ancestor of ”, followed by the descendant label, followed by “ through ”, followed by the middle label. | _The path in words._ |
| Reasoning | A defined attribute. | _The world this row belongs to._ |
| Upper | A defined attribute. | _The ancestry nearer the ancestor: from the ancestor to the one in the middle._ |
| Lower | A defined attribute. | _The ancestry nearer the descendant: from the one in the middle to the descendant._ |
| Whole | A defined attribute. | _The ancestry the two make up: from the upper one's ancestor to the lower one's descendant._ |
| Path Number | A defined attribute. | _A number of its own for each candidate._ |
| Ancestor Label | Taken from the linked upper. | _The ancestor's name._ |
| Middle Label | The descendant label of the ancestry path's upper. | _The name of the one in the middle._ |
| Descendant Label | Taken from the linked lower. | _The descendant's name._ |
| Transitive is on | True when the linked reasoning is on. | _The Transitive rule's switch._ |
| Upper Holds Directly | True when the linked upper is holds directly. | _Whether the upper ancestry holds before the first round._ |
| Lower Holds Directly | True when the linked lower is holds directly. | _Whether the lower ancestry holds before the first round._ |
| Upper Holds After Round1 | True when the linked upper is holds after round1. | _Whether the upper ancestry holds after the first round._ |
| Lower Holds After Round1 | True when the linked lower is holds after round1. | _Whether the lower ancestry holds after the first round._ |
| Upper Holds After Round2 | True when the linked upper is holds after round2. | _Whether the upper ancestry holds after the second round._ |
| Lower Holds After Round2 | True when the linked lower is holds after round2. | _Whether the lower ancestry holds after the second round._ |
| Upper Holds | True when the linked upper is holds. | _Whether the upper ancestry holds._ |
| Lower Holds | True when the linked lower is holds. | _Whether the lower ancestry holds._ |
| Whole Holds | True when the linked whole is holds. | _Whether the ancestry the two make up holds._ |
| Fires in Round1 Unit | Determined by priority: 1 if all of the following hold: the transitive is on flag is set; the upper holds directly flag is set; and the lower holds directly flag is set; in all other cases, 0. | _1 when the Transitive rule is on and both halves hold going into the first round._ |
| Fires in Round2 Unit | Determined by priority: 1 if all of the following hold: the transitive is on flag is set; the upper holds after round1 flag is set; and the lower holds after round1 flag is set; in all other cases, 0. | _1 when the Transitive rule is on and both halves hold going into the second round._ |
| Fires in Round3 Unit | Determined by priority: 1 if all of the following hold: the transitive is on flag is set; the upper holds after round2 flag is set; and the lower holds after round2 flag is set; in all other cases, 0. | _1 when the Transitive rule is on and both halves hold going into the third round._ |
| Pending Unit | Determined by priority: 1 if all of the following hold: the transitive is on flag is set; the upper holds flag is set; the lower holds flag is set; and the whole holds flag is not set; in all other cases, 0. | _1 when the Transitive rule is on and both halves hold, and the whole does not: three rounds were not enough to reach it._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Path Number | Ancestor Label ƒ | Middle Label ƒ | Descendant Label ƒ | Transitive is on ƒ | Upper Holds Directly ƒ | Lower Holds Directly ƒ | Upper Holds After Round1 ƒ | Lower Holds After Round1 ƒ | Upper Holds After Round2 ƒ | Lower Holds After Round2 ƒ | Upper Holds ƒ | Lower Holds ƒ | Whole Holds ƒ | Fires in Round1 Unit ƒ | Fires in Round2 Unit ƒ | Fires in Round3 Unit ƒ | Pending Unit ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Sharon through Stan | 7 | Randy | Stan | Sharon | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Shelly through Stan | 8 | Randy | Stan | Shelly | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Kyle through Stan | 9 | Randy | Stan | Kyle | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Grade Level Record** | Every grade level stated for an individual, kept when a later one replaces it: her page keeps one current grade. Which one is in effect is time (which was stated last); a record can also be switched off. | — |
| Name | Computed as the individual label, followed by “ has grade level ”, followed by the grade level. | _The stated fact in words._ |
| Reasoning | A defined attribute. | _The world this row belongs to._ |
| Individual | A defined attribute. | _Whose record this is._ |
| Individual Label | Taken from the linked individual. | _The individual's name._ |
| Grade Level | A defined attribute. | _The value stated._ |
| Stated Seq | A defined attribute. | _When it was stated: a later statement has a higher number._ |
| Is on | True when an empty string. | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | The latest grade level seq of the grade level record's individual. | _When the individual's latest record of this kind was stated._ |
| Is Current | True when all of the following hold: the on flag is set and the stated seq is the individual latest seq. | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Individual Label ƒ | Grade Level | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has grade level 4 | Stan | 4 | 8 | true | 8 | true |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Role Record** | Every role stated for an individual; the latest one stated is in effect, like a grade level. | — |
| Name | Computed as the individual label, followed by “ has role ”, followed by the role. | _The stated fact in words._ |
| Reasoning | A defined attribute. | _The world this row belongs to._ |
| Individual | A defined attribute. | _Whose record this is._ |
| Individual Label | Taken from the linked individual. | _The individual's name._ |
| Role | A defined attribute. | _The value stated._ |
| Stated Seq | A defined attribute. | _When it was stated: a later statement has a higher number._ |
| Is on | True when an empty string. | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | The latest role seq of the role record's individual. | _When the individual's latest record of this kind was stated._ |
| Is Current | True when all of the following hold: the on flag is set and the stated seq is the individual latest seq. | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Individual Label ƒ | Role | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has role Student | Stan | Student | 9 | true | 9 | true |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Other Fact** | Stated facts of her ontology that this model has no table or column for: a property nobody has modelled yet, a second age, a fact about a class. They are carried word for word, counted as stated, and go back to her ontology unchanged; no rule here reads them. Give a property a column or a table (and a FactPatterns row) and its facts move there. | — |
| Name | Computed as the subject, followed by a space, followed by the property, followed by a space, followed by the object text. | _The stated fact, in her ontology's own terms._ |
| Reasoning | A defined attribute. | _The world this row belongs to._ |
| Subject | A defined attribute. | _The subject's key in her ontology._ |
| Property | A defined attribute. | _The property's key in her ontology._ |
| Object Text | A defined attribute. | _The object's key, or the value._ |
| Stated Seq | A defined attribute. | _When it was stated._ |
| Symmetric is on | True when the linked reasoning is on. | _The Symmetric rule's switch._ |
| Property is Symmetric | True when the linked property is symmetric. | _Whether the fact's property is symmetric._ |
| Property is Individual | True when the other fact's property is an individual. | _Whether the fact's property takes individuals as its values (a link) and not a text or a number._ |
| Pair Key | Computed as the property, followed by “|”, followed by the subject, followed by “|”, followed by the object text. | _The fact as one text: its property, its subject and its object._ |
| Reverse Key | Computed as the property, followed by “|”, followed by the object text, followed by “|”, followed by the subject. | _The same fact read from the other end._ |
| Reverse Stated Count | The number of other facts related to the other fact. | _Facts stating the same link from the other end._ |
| Reverse is Stated | True when the reverse stated count is greater than 0. | _The other end states it too._ |
| Mirror is Concluded | True when all of the following hold: the symmetric is on flag is set; the property is symmetric flag is set; the property is individual flag is set; and the reverse is stated flag is not set. | _The mirrored fact is a conclusion: the property is a symmetric link, the Symmetric rule is on and the other end did not state it._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Subject | Property | Object Text | Stated Seq | Symmetric is on ƒ | Property is Symmetric ƒ | Property is Individual ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Shelly isJuggler true | Shelly | isJuggler | true | 13 | true | false | — | isJuggler\|Shelly\|true | isJuggler\|true\|Shelly | 0 | false | — |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Other Property** | Her properties that no FactPatterns row gives a table or a column: a property added in her ontology or its concept form (favoriteColor, say). Each is a row here, as her Properties table has it, so this model can say whatever her ontology can; the values stated with it are OtherFacts. The rows follow her ontology (it is where a property is added, renamed or removed). Give a property a column or a table and a FactPatterns row, and it leaves this table. | — |
| Name | The same as its label. | _The property, as the page words it._ |
| Reasoning | A defined attribute. | _The world this row belongs to._ |
| Label | A defined attribute. | _How the page words the property._ |
| Property Kind | A defined attribute. | _datatype (its value is a value, such as a colour) or object (its value is another individual)._ |
| Datatype | A defined attribute. | _The kind of value a datatype property takes, as her ontology says it (xsd:string)._ |
| Domain Class | A defined attribute. | _The class of what the property is about, if her ontology says one._ |
| Range Class | A defined attribute. | _The class of the individual an object property points at, if her ontology says one._ |
| Has One Current Value | True when an empty string. | _Her ontology keeps one current value of the property per individual._ |
| Is Symmetric | True when an empty string. | _Whether the property is symmetric in her ontology: with the Symmetric rule on, a fact stated one way is concluded the other (OtherFacts MirrorIsConcluded)._ |
| Sort Order | A defined attribute. | _Position among her properties._ |
| Value is Individual | True when the property kind is “object”. | _Its values are individuals of the town (an object property), not values such as a colour._ |
| Count of Stated Facts | The number of other facts related to the other property. | _Stated facts that use the property._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Label | Property Kind | Datatype | Domain Class | Range Class | Has One Current Value | Is Symmetric | Sort Order | Value is Individual ƒ | Count of Stated Facts ƒ |
|---|---|---|---|---|---|---|---|---|---|---|
| has favorite color | has favorite color | datatype | xsd:string | Person | — | true | false | 12 | — | 0 |
| has address | has address | datatype | xsd:string | Person | — | true | false | 13 | — | 0 |
| is juggler | is juggler | datatype | xsd:boolean | Person | — | true | false | 14 | — | 1 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Property Definition** | Each property a fact can be stated with, and whether it is part of the town's ontology now. | — |
| Name | The same as its label. | _The property, as the page words it._ |
| Reasoning | A defined attribute. | _The world this row belongs to._ |
| Label | A defined attribute. | _How the page words the property._ |
| Is Defined | True when an empty string. | _The property is part of the town's ontology. Switched off, its facts are kept in her ontology but none is in effect, so the town holds none of them and the pages do not offer it._ |
| Grandparent Defined Unit | Determined by priority: 1 if all of the following hold: the defined flag is set and the property definition ID is “isGrandparentOf”; in all other cases, 0. | _1 when this row is isGrandparentOf and it is in the town's ontology._ |
| Ancestor Defined Unit | Determined by priority: 1 if all of the following hold: the defined flag is set and the property definition ID is “isAncestorOf”; in all other cases, 0. | _1 when this row is isAncestorOf and it is in the town's ontology._ |
| Pick Group | A defined attribute. | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Sort Order | A defined attribute. | _Position among her properties._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Label | Is Defined | Grandparent Defined Unit ƒ | Ancestor Defined Unit ƒ | Pick Group | Sort Order |
|---|---|---|---|---|---|---|
| is parent of | is parent of | true | 0 | 0 | family | 1 |
| is child of | is child of | true | 0 | 0 | family | 2 |
| is spouse of | is spouse of | true | 0 | 0 | family | 3 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Pick Group** | The groups the town's pop-up sorts its picks into (a relationship, a rule and a defined class each belong to one, by their PickGroup): a new group is a row. A pick with no group (a property an AI just added) lands in Other. | — |
| Name | The same as its label. | _The group, as the page words it._ |
| Label | A defined attribute. | _How the pop-up words the group._ |
| Description | A defined attribute. | _What the group is about, in plain words: the hover over its heading._ |
| Sort Order | A defined attribute. | _Position of the group in the pop-up._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Family | Family | Who is whose: parents, children, spouses, and what follows down the generations. | 1 |
| Friends and siblings | Friends and siblings | Links that hold both ways: who plays with whom, who fights whom. | 2 |
| School | School | Who attends where, what that makes somebody (a Student) and somewhere (a School), and what a school is that the town works out. | 3 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Pick Link** | Connections between picks that no axiom column states (a class the closed world defines, the classes a rule produces); the others are read from ERBTables axioms and ERBFields OWL definitions, never stored here. | — |
| Name | The same as its pick link ID. | _The connection's key._ |
| From Pick | A defined attribute. | _A FactPatterns id (rule:domain, defined:isA:BigSchool), a PropertyDefinitions id (attends) or a class name (Student, School)._ |
| Relation | A defined attribute. | _produces (a rule makes a class), reads (a class reads another class), counts (a class counts the rows of a relationship), needs (it cannot work without the other: ticking it switches the other on)._ |
| To Pick | A defined attribute. | _The other end of the connection._ |
| Is Required | True when an empty string. | _True when FromPick cannot work without ToPick: ticking FromPick switches ToPick on, and ToPick cannot be switched off while FromPick is on._ |

<details open>
<summary>Example data</summary>

| Name ƒ | From Pick | Relation | To Pick | Is Required |
|---|---|---|---|---|
| rule:domain\|produces\|Student | rule:domain | produces | Student | false |
| rule:domain\|produces\|School | rule:domain | produces | School | false |
| defined:isA:EmptyBuilding\|counts\|attends | defined:isA:EmptyBuilding | counts | attends | true |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Street Feature** | Everything the street can draw, one row each; whether it does now is the field of the one world row the row's SwitchField names. The street shows what it is given: it knows how to draw friends playing, a juggler, siblings fighting, a favorite color, an address, a student's cap, a big school with its bus, an empty school, and nothing of what gives somebody a sibling or makes them a juggler. A row switched off makes the street skip that drawing (the town still holds the fact), so the street can be shown with few of its features or all. The switches are the town's: an unsaved change, part of every version, and a template or a reset brings version 1's. | — |
| Name | The same as its label. | _The drawing, as the page words it._ |
| Reasoning | A defined attribute. | _The world this row belongs to._ |
| Label | A defined attribute. | _How the page words the drawing._ |
| Description | A defined attribute. | _What the street draws, in plain words, and which fact of the town it reads: the hover over the drawing's switch._ |
| Street Feature Group | A defined attribute. | _The heading this feature is listed under in the street's settings (a StreetFeatureGroups row). Blank: listed under Other._ |
| Switch Field | A defined attribute. | _The field of the one world row (Reasoning, and the ontology's Graphs row field of the same name) that says whether the street draws this feature. A feature is off only when that field is false._ |
| Sort Order | A defined attribute. | _Position in the list._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Label | Description | Switch Field | Sort Order |
|---|---|---|---|---|
| Friends play at the park | Friends play at the park | Friends (is friend of, both ways) go to the park every afternoon, school or not, and play there together until it is time to go home. Reads the Friendships. | StreetFriendsPlayIsOn | 1 |
| A juggler juggles | A juggler juggles | Whoever is a juggler (is juggler: true) goes to the spot beside the park in a clown hat and juggles three balls, and ignores their friends. Off, they are a person like any other and play with their friends. | StreetJugglerIsOn | 2 |
| Siblings fight at night | Siblings fight at night | Two people of whom is sibling of is said (from either end) who live in one house fight each night: they shake in a cloud of dust and stars. Reads is sibling of. | StreetSiblingFightsIsOn | 3 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Street Feature Group** | The headings the street's settings group its features under. A catalog: which features are on is said by the world row (each feature's SwitchField). | — |
| Name | The same as its label. | _The group's name._ |
| Label | A defined attribute. | _The group's heading in the street's settings._ |
| Description | A defined attribute. | _What the group's features have in common: the hover of its heading._ |
| Sort Order | A defined attribute. | _Order of the groups in the street's settings._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Out and about | Out and about | What people do on the street: play, juggle, fight. | 1 |
| Who they are | Who they are | What a person's picture and house say about them: a color, an address, a cap. | 2 |
| Schools | Schools | Whether children go to school, and how schools are drawn: big, with a bus, or empty. | 3 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Fact Pattern** | Where each kind of fact of her ontology lives in this model, and where each of her conclusions shows. This is the contract the two rulebooks are kept level by: tools/ontology-to-sdlaf.mjs fills this model's rows from her stated facts, tools/sdlaf-to-ontology.mjs states this model's rows as her facts, and a test holds the two to the same conclusions. Kinds: things (the table of individuals: its Label, SortOrder and Portrait are the thing's), portraits (the pictures, the same rows in both), class (an asserted class is a yes/no column), attribute (a value is a column), record (each statement is a row, the latest in effect), link (a row between two individuals; a flag when one table holds two properties, and when the table's rows are candidates: the flag then says which candidate is stated), other (carried word for word), properties (her properties no pattern names, as rows, so the model can say whatever her ontology can: its ObjectField words the property, its FlagField says its values are individuals), pairs (candidate rows: every ordered pair of another table's rows; with StartField and EndField, only two rows that meet, the first one's end being the second one's start; with WholeField, only where the source table has the row running from the first one's start to the second one's end, which the candidate then links to), lineage (the link the family tree is drawn by: its subject stands a generation above its object), conclusion and contradiction (the computed flag that says so), pending (a count of conclusions the rounds did not reach), switch (a rule's switch), total (a count of the whole town), setting (a value of the world row the rules read; ObjectField names the field, which the ontology's world row has under the same name), street (a setting of the street's picture, held the same way), features (the catalog of what the street can draw: its FlagField names the column that holds each row's switch, a field of the world row), featureGroups, groups and pickLinks (the catalogs the pages group and relate the picks by), defined (a class the model works out; SwitchField is its switch on the world row), definitions (her properties as rows). A conclusion or a contradiction also names the rule that answers for it and the count that rolls it up. | — |
| Name | The same as its fact pattern ID. | _The pattern's key._ |
| Kind | A defined attribute. | _things, portraits, class, attribute, record, link, other, properties, definitions, pairs, lineage, conclusion, contradiction, defined, pending, switch, total, setting, street, features, featureGroups, groups or pickLinks._ |
| Property | A defined attribute. | _Her property (or, for a switch, her rule; for a contradiction, the two properties that exclude each other)._ |
| Object Class | A defined attribute. | _For isA: the class._ |
| Wording | A defined attribute. | _The fact in words, between subject and object._ |
| Inverse Wording | A defined attribute. | _How the fact reads from its object's side, for a card that lists it there (South Park Elementary: is attended by Stan). Blank: the object's card does not list it._ |
| Table Name | A defined attribute. | _The table of this model that holds it._ |
| Subject Field | A defined attribute. | _The field holding the fact's subject. Blank: the row itself is the subject._ |
| Object Field | A defined attribute. | _The field holding the fact's object or value._ |
| Flag Field | A defined attribute. | _The yes/no field that says the fact is stated (class, link), switched on (record), concluded (conclusion) or contradicted (contradiction). Blank on a link: a row is a stated fact. On the features row: the column of the catalog that names each feature's switch, a field of the world row._ |
| In Effect Field | A defined attribute. | _For a record: the yes/no field that says this is the one in effect._ |
| Seq Field | A defined attribute. | _The field holding when it was stated (record, other), or the candidate's number (pairs)._ |
| Property Field | A defined attribute. | _For other facts: the field holding her property._ |
| Source Table | A defined attribute. | _For pairs: the table whose rows are paired._ |
| Start Field | A defined attribute. | _For pairs of rows that meet: the source table's field where a row starts._ |
| End Field | A defined attribute. | _For pairs of rows that meet: the source table's field where a row ends. Two rows are paired when the first one's end is the second one's start._ |
| Whole Field | A defined attribute. | _For pairs of rows that meet: the field of this table that links to the source row running from the first one's start to the second one's end. Where the source table has no such row there is no candidate._ |
| Rule | A defined attribute. | _For a conclusion or a contradiction: her rule that answers for it (the Property of that rule's switch)._ |
| Count Field | A defined attribute. | _For a conclusion or a contradiction: the field of Reasoning that counts it._ |
| Badge | A defined attribute. | _For a class (kind class or defined): the badge an individual wears on the town's graph beside a stop while the class holds of them, as the street draws it: student (a graduation cap), bus (goes to a big school: the bus takes them), big (a big school's BIG sign), empty (an empty building's EMPTY sign). Blank: no badge._ |
| Switch Field | A defined attribute. | _For a defined class: the field of the one world row (the switch rows' TableName) that switches the class on and off; the town's pop-up draws it as the class's checkbox, like a rule's._ |
| Axiom Column | A defined attribute. | _For a switch (a rule): the column of ERBTables or ERBFields the rule reads (InverseLabel, IsSymmetric, ChainOf, DomainClass, RangeClass, DisjointWith, SubPropertyOf, IsTransitive, SubClassOf), so a page can say which relationships a rule touches and which rules touch a relationship, from rows._ |
| Is Required | True when an empty string. | _For a switch (a rule): a relationship whose axiom this rule's AxiomColumn reads is incomplete without the rule (Inverse: a child link without its parent link; Symmetric: a friend link only one way). Ticking such a relationship switches the rule on with it; a rule that only enriches (Subproperty, Transitive...) is not required._ |
| Rule Glyph | A defined attribute. | _For a switch (a rule): the one character drawn in front of the rule's line in the town's panel (⇄ inverse, ↔ symmetric, ⊂ subproperty, ∘ chain, ⊥ disjoint, ⁺ transitive, ⊑ subclass, ⇥ domain and range). A rule an AI adds names its own._ |
| Pick Group | A defined attribute. | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Is Addition | True when an empty string. | _For a switch: TRUE for a rule this rebuild added. Her page has the five where it is FALSE._ |
| Sort Order | A defined attribute. | _Order of the patterns._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Kind | Property | Object Class | Wording | Inverse Wording | Table Name | Subject Field | Object Field | Flag Field | In Effect Field | Seq Field | Property Field | Source Table | Start Field | End Field | Whole Field | Rule | Count Field | Badge | Switch Field | Axiom Column | Is Required | Rule Glyph | Pick Group | Is Addition | Sort Order |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| individuals | things | — | — | — | — | Individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 1 |
| portraits | portraits | — | — | — | — | Portraits | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 2 |
| isA:Person | class | isA | Person | is a | — | Individuals | — | — | IsAssertedPerson | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 3 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Page Text** | The wording of this model's own pages in the South Park app (headings, button labels, hints). A page shows no word that is not a row here or a name in this rulebook. | — |
| Name | The same as its page text ID. | _The text's key._ |
| Text | A defined attribute. | _The words._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Text |
|---|---|
| title | South Park, from the other side of the coin |
| lede | The same town as Talisman's explainer, said only as what it is: people, parenthoods, marriages, friendships and enrollments, as a rulebook. Each of her rules is a field, and everything that follows about each person is computed. Change anything here and her explainer, on the other side of the coin, changes with it. |
| engine-label | Computed by |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Table** | The Schema module's row per table, with what each table is in the ontology: the town model says here how rulebook-to-ontology reads it (as her ontology's classes, properties and facts). | — |
| Table Name | A defined attribute. | _The table this row is about._ |
| Ontology Role | A defined attribute. | _What the table is in the ontology: class, individuals, relationship, records, property or none (rulebook-to-ontology)._ |
| Pick Kind | A defined attribute. | _What this table is in the town's pop-up: relationship (a link between two individuals) or values (a property with a value, the one stated last current). Blank: not a pick._ |
| Ontology Label | A defined attribute. | _The class or property the table is in the ontology, and so its IRI._ |
| Subject Field | A defined attribute. | _For a relationship or records table: the field naming who the fact is about._ |
| Object Field | A defined attribute. | _For a relationship table: the field naming the other individual._ |
| Value Field | A defined attribute. | _For a records table: the field holding the value._ |
| Stated Field | A defined attribute. | _A yes/no field: a row is a stated fact only when it is TRUE._ |
| Current by | A defined attribute. | _A records table's stored field that orders a subject's records: of the rows switched on, only each subject's greatest is in effect, so a value that was replaced is not stated in the ontology._ |
| Inverse Label | A defined attribute. | _The property read from the other end (owl:inverseOf)._ |
| Inverse Stated Field | A defined attribute. | _A yes/no field: the row is stated as the inverse property when it is TRUE._ |
| Is Symmetric | True when an empty string. | _The relationship holds both ways (owl:SymmetricProperty)._ |
| Is Transitive | True when an empty string. | _The relationship carries through (owl:TransitiveProperty)._ |
| Sub Property of | A defined attribute. | _The broader property (rdfs:subPropertyOf)._ |
| Disjoint With | A defined attribute. | _A property that never links the same pair (owl:propertyDisjointWith)._ |
| Chain of | A defined attribute. | _The two properties whose chain gives this one (owl:propertyChainAxiom), comma-separated._ |
| Domain Class | A defined attribute. | _The class of what the property is said of (rdfs:domain)._ |
| Range Class | A defined attribute. | _The class of what the property links to (rdfs:range)._ |
| Is Irreflexive | True when an empty string. | _rulebook-to-ontology column IsIrreflexive._ |
| Is Asymmetric | True when an empty string. | _rulebook-to-ontology column IsAsymmetric._ |
| Rows are Distinct | True when an empty string. | _rulebook-to-ontology column RowsAreDistinct._ |

<details open>
<summary>Example data</summary>

| Table Name | Ontology Role | Pick Kind | Ontology Label | Subject Field | Object Field | Value Field | Stated Field | Current by | Inverse Label | Inverse Stated Field | Is Symmetric | Is Transitive | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class | Is Irreflexive | Is Asymmetric | Rows are Distinct |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Parenthoods | relationship | relationship | isParentOf | Parent | Child | — | IsStatedAsParentOf | — | isChildOf | IsStatedAsChildOf | — | — | isAncestorOf | isSpouseOf | — | — | — | true | true | — |
| Marriages | relationship | relationship | isSpouseOf | PartnerA | PartnerB | — | — | — | — | — | true | — | — | — | — | — | — | true | — | — |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Field** | The Schema module's row per field, with what each field is in the ontology, where the structure does not say it. | — |
| ERB Table | A defined attribute. | _The table of the field._ |
| Field Name | A defined attribute. | _The field this row is about._ |
| Ontology Role | A defined attribute. | _What the field is in the ontology: property, type, label, seeAlso or none (rulebook-to-ontology)._ |
| Pick Kind | A defined attribute. | _What this field is in the town's pop-up, when it is one of the things a reader can pick: rule (the switch of one of her rules or ours), defined (a class the town works out: a calculated field with its OWL definition on this row), or setting (a value the rules read). Blank: not a pick. The pop-up's picks are these rows and the ERBTables rows with a PickKind, never a list in code._ |
| Ontology Note | A defined attribute. | _For a defined field the OWL does not carry: why, in one sentence. Shown in the field's hover._ |
| Ontology Label | A defined attribute. | _The property the field is in the ontology, and so its IRI._ |
| Type of | A defined attribute. | _For a type field: the class a TRUE value says the individual belongs to._ |
| Value Field | A defined attribute. | _For a seeAlso link: the field of the linked row holding the page._ |
| Sub Class of | A defined attribute. | _For a type field: the class its class is a kind of (rdfs:subClassOf)._ |
| Intersection of | A defined attribute. | _rulebook-to-ontology column IntersectionOf._ |
| On Property | A defined attribute. | _rulebook-to-ontology column OnProperty._ |
| On Inverse | True when an empty string. | _rulebook-to-ontology column OnInverse._ |
| Has Value | A defined attribute. | _rulebook-to-ontology column HasValue._ |
| Some Values From | A defined attribute. | _rulebook-to-ontology column SomeValuesFrom._ |
| Min Count From | A defined attribute. | _rulebook-to-ontology column MinCountFrom: at least the number in this stored field of a one-row settings table (written in OWL as at least that number)._ |
| On Class | A defined attribute. | _rulebook-to-ontology column OnClass._ |
| Disjoint Classes | A defined attribute. | _rulebook-to-ontology column DisjointClasses: classes this field's class shares no member with._ |
| Include | True when an empty string. | _Whether the field is conceptual: part of the town as an ontology, and so in the OWL and every export. A field with no row here, or whose row does not say TRUE, is administrative (a label for the page, a count for a card, the scaffolding of a rule) and is left out._ |

<details open>
<summary>Example data</summary>

| ERB Table | Field Name | Ontology Role | Pick Kind | Ontology Note | Ontology Label | Type of | Value Field | Sub Class of | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count From | On Class | Disjoint Classes | Include |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Individuals | IsAssertedPerson | type | — | — | — | Person | — | — | — | — | — | — | — | — | — | School | true |
| Individuals | IsAssertedSchool | type | — | — | — | School | — | — | — | — | — | — | — | — | — | — | true |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | A defined attribute. | _The vocabulary's name._ |
| Namespace | A defined attribute. | _The IRI every term of the vocabulary starts with._ |
| Homepage | A defined attribute. | _Where the vocabulary is described._ |
| Sort Order | A defined attribute. | _Position in the list._ |
| Omits Ontology Header | True when an empty string. | _TRUE when the vocabulary's published model has no owl:Ontology header, so the town's copy of it (rulebook-to-ontology -p profile=exact-source) has none either._ |
| Omits Labels | True when an empty string. | _TRUE when the published model gives its terms no rdfs:label, so the town's copy of it gives none._ |
| Omits Individual Declarations | True when an empty string. | _TRUE when the published model types its individuals by their class without declaring them owl:NamedIndividual, so the town's copy declares none._ |

<details open>
<summary>Example data</summary>

| Label | Namespace | Homepage | Sort Order | Omits Ontology Header | Omits Labels | Omits Individual Declarations |
|---|---|---|---|---|---|---|
| Jessica Talisman's explainer model | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/ | 1 | true | true | true |
| Schema.org | https://schema.org/ | https://schema.org/ | 2 | false | false | false |
| FOAF (Friend of a Friend) | http://xmlns.com/foaf/0.1/ | http://xmlns.com/foaf/spec/ | 3 | false | false | false |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | A defined attribute. | _The class or individual of the ontology this links, by its name in the ontology (a class is a type field's TypeOf; an individual an Individuals row)._ |
| Property | A defined attribute. | _The property of the ontology this links, by its name in the ontology (a relationship table's or a field's OntologyLabel)._ |
| Relation | A defined attribute. | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | A defined attribute. | _The outside vocabulary._ |
| Local Name | A defined attribute. | _The outside term's name within its vocabulary._ |
| Sort Order | A defined attribute. | _Position in the list._ |

<details open>
<summary>Example data</summary>

| Thing | Property | Relation | Local Name | Sort Order |
|---|---|---|---|---|
| Person | — | is | Person | 1 |
| School | — | is | School | 2 |
| Stan | — | is | Stan | 3 |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **World Case** | Cases that show the town read in the open world (OWL 2 RL) and in the closed world (SHACL over the rows in hand), each on a copy of the town with its Edits made. | — |
| Title | A defined attribute. | _The case in a few words._ |
| Question | A defined attribute. | _What is asked of the town._ |
| Edits | A defined attribute. | _The change made to a copy of the town before both readings are taken, as JSON: [{op: insert \| patch \| remove, table, key, values}]. Empty: the town as it is._ |
| Open World Says | A defined attribute. | _What the open-world reading (OWL 2 RL over the town as an ontology) answers, in plain words._ |
| Closed World Says | A defined attribute. | _What the closed-world reading (SHACL, or a query over the rows in hand) answers, in plain words._ |
| Lesson | A defined attribute. | _Why the two differ, or why they agree._ |
| Sort Order | A defined attribute. | _The order the cases are shown in._ |

<details open>
<summary>Example data</summary>

| Title | Question | Edits | Open World Says | Closed World Says | Lesson | Sort Order |
|---|---|---|---|---|---|---|
| A school nobody said was a school | Say Stan is a Student. Is South Park Elementary, which he attends, a school? | [{"op": "patch", "table": "Individuals", "key": "Stan", "values": {"IsAssertedStudent": true}}] | Yes. attends has the range School, so whatever Stan attends is a school. | Not as stated: the shapes check that what a Student attends is a School, and nothing states it of South Park Elementary. (In the town as it is, nobody is stated to be a Student, so that check has nobody to look at: Student is concluded, from attends.) | The same range is a conclusion in the open world and a check in the closed one. After the conclusion is added, the check passes. | 1 |
| Absence is not a no | Is Kyle an only child? | — | Not known. Nothing states or concludes a sibling of Kyle, and nothing follows from a fact being absent. | Yes, of the rows in hand: Kyle has no parent row, so a count of his siblings is 0. | A count over the rows in hand answers for the data, not for the world. The ontology never turns "not stated" into "false". | 2 |
| A new grade replaces the old one | What if Stan is put in grade 6? | [{"op": "insert", "table": "GradeLevelRecords", "values": {"GradeLevelRecordId": "Stan\|hasGradeLevel\|case-6", "Individual": "Stan", "GradeLevel": 6, "StatedSeq": 999, "IsOn": true, "Reasoning": "south-park"}}] | Stan has grade 6, and his earlier grade is no longer stated: the town writes a person's latest grade only (the model says so). That choice is made when the town is written out; the reasoner itself only adds. | One current grade per person, so the check passes. | Which value is current is a policy of the data you keep, applied before anything is reasoned over. Inside the ontology nothing is ever taken back, and one current value stays a check (sh:maxCount 1), never an OWL axiom. | 3 |

</details>

## 2 Fact Types

- an **individual** may reference one **portrait**
- a **parenthood** references exactly one **individual**
- a **marriage** references exactly one **individual**
- a **friendship** references exactly one **individual**
- an **enrollment** references exactly one **individual**
- a **grandparenthood** references exactly one **parenthood**
- an **ancestry** references exactly one **individual**
- an **ancestry path** references exactly one **ancestry**
- a **grade level record** references exactly one **individual**
- a **role record** references exactly one **individual**
- a **street feature** may reference one **street feature group**
- a **vocabulary link** references exactly one **vocabulary**

## 3 Operative Rules

_Operative rules state what the business **obliges**, **prohibits**, or
advises (**should**). Structural rules come from required fields and foreign keys;
semantic rules come from the Constraints table, each keyed on a boolean the rulebook
already computes (cross-referenced as DR-N in the Definitional Rules below)._

### Structural Constraints (from the schema)

- A reasoning **must** have a label; a big school min size; and a street speed, and record whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is closed; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; and whether it is on.
- A portrait **must** have a display name; a page; an image; and a sort order.
- An individual **must** reference exactly one reasoning.
- An individual **must** have a label and a sort order, and record whether it is an asserted person; whether it is an asserted school; and whether it is an asserted student.
- A parenthood **must** reference exactly one reasoning.
- A parenthood **must** reference exactly one individual as its parent.
- A parenthood **must** reference exactly one individual as its child.
- A parenthood **must** record whether it is a stated as parent of and whether it is a stated as child of.
- A marriage **must** reference exactly one reasoning.
- A marriage **must** reference exactly one individual as its partner a.
- A marriage **must** reference exactly one individual as its partner b.
- A friendship **must** reference exactly one reasoning.
- A friendship **must** reference exactly one individual as its friend a.
- A friendship **must** reference exactly one individual as its friend b.
- An enrollment **must** reference exactly one reasoning.
- An enrollment **must** reference exactly one individual as its student.
- An enrollment **must** reference exactly one individual as its school.
- A grandparenthood **must** reference exactly one reasoning.
- A grandparenthood **must** reference exactly one parenthood as its upper link.
- A grandparenthood **must** reference exactly one parenthood as its lower link.
- A grandparenthood **must** have a path number.
- An ancestry **must** reference exactly one reasoning.
- An ancestry **must** reference exactly one individual as its ancestor.
- An ancestry **must** reference exactly one individual as its descendant.
- An ancestry **must** have a pair number, and record whether it is stated.
- An ancestry path **must** reference exactly one reasoning.
- An ancestry path **must** reference exactly one ancestry as its upper.
- An ancestry path **must** reference exactly one ancestry as its lower.
- An ancestry path **must** reference exactly one ancestry as its whole.
- An ancestry path **must** have a path number.
- A grade level record **must** reference exactly one reasoning.
- A grade level record **must** reference exactly one individual.
- A grade level record **must** have a grade level and a stated seq, and record whether it is on.
- A role record **must** reference exactly one reasoning.
- A role record **must** reference exactly one individual.
- A role record **must** have a role and a stated seq, and record whether it is on.
- An other fact **must** reference exactly one reasoning.
- An other fact **must** have a subject; a property; an object text; and a stated seq.
- An other property **must** reference exactly one reasoning.
- An other property **must** have a label; a property kind; and a sort order, and record whether it has a one current value.
- A property definition **must** reference exactly one reasoning.
- A property definition **must** have a label and a sort order, and record whether it is defined.
- A pick group **must** have a label; a description; and a sort order.
- A pick link **must** have a from pick; a relation; and a to pick, and record whether it is required.
- A street feature **must** reference exactly one reasoning.
- A street feature **must** have a label; a description; a switch field; and a sort order.
- A street feature group **must** have a label; a description; and a sort order.
- A fact pattern **must** have a kind; a table name; and a sort order, and record whether it is an addition.
- A page text **must** have a text.
- A vocabulary **must** have a label; a namespace; and a sort order, and record whether it is omits ontology header; whether it is omits labels; and whether it is omits individual declarations.
- A vocabulary link **must** reference exactly one vocabulary.
- A vocabulary link **must** have a relation; a local name; and a sort order.

## 4 Definitional Rules

_All statements express truth in the business domain; they are neither
procedures nor imperatives. "iff" is avoided in favor of "only if" so a
one-directional necessity is not mistaken for an equivalence. A
**⚠︎ mechanical** chip marks a rule whose deterministic wording is faithful
but clunky — a flag for an optional downstream reword pass, not a defect._

| ID | Declarative rule |
|----|------------------|
| **DR-1 Name** | A reasoning's name is the same as its label. |
| **DR-2 Count of People** | A reasoning's count of people is the number of the reasoning's individuals that are people. |
| **DR-3 Count of Schools** | A reasoning's count of schools is the number of the reasoning's individuals that are schools. |
| **DR-4 Count of Stated Parent of** | A reasoning's count of stated parent of is the number of the reasoning's parenthoods that are stated as parent ofs. |
| **DR-5 Count of Stated Child of** | A reasoning's count of stated child of is the number of the reasoning's parenthoods that are stated as child ofs. |
| **DR-6 Count of Stated Marriages** | A reasoning's count of stated marriages is the number of marriages related to the reasoning. |
| **DR-7 Count of Stated Friendships** | A reasoning's count of stated friendships is the number of friendships related to the reasoning. |
| **DR-8 Count of Stated Enrollments** | A reasoning's count of stated enrollments is the number of enrollments related to the reasoning. |
| **DR-9 Count of Stated Individual Facts** | A reasoning's count of stated individual facts is the total stated fact count across the individuals related to the reasoning. |
| **DR-10 Count of Current Grade Levels** | A reasoning's count of current grade levels is the number of the reasoning's grade level records that are current. |
| **DR-11 Count of Current Roles** | A reasoning's count of current roles is the number of the reasoning's role records that are current. |
| **DR-12 Count of Other Facts** | A reasoning's count of other facts is the number of other facts related to the reasoning. |
| **DR-13 Count of Stated Ancestries** | A reasoning's count of stated ancestries is the number of the reasoning's ancestries that are stated. |
| **DR-14 Count of Stated Facts** | A reasoning's count of stated facts is computed as the count of stated parent of plus the count of stated child of plus the count of stated marriages plus the count of stated friendships plus the count of stated enrollments plus the count of stated ancestries plus the count of stated individual facts plus the count of current grade levels plus the count of current roles plus the count of other facts. |
| **DR-15 Count of Child of Conclusions** | A reasoning's count of child of conclusions is the number of the reasoning's parenthoods that are child of is concluded. |
| **DR-16 Count of Parent of Conclusions** | A reasoning's count of parent of conclusions is the number of the reasoning's parenthoods that are parent of is concluded. |
| **DR-17 Count of Mirrored Marriages** | A reasoning's count of mirrored marriages is the number of the reasoning's marriages that are mirror is concluded. |
| **DR-18 Count of Mirrored Friendships** | A reasoning's count of mirrored friendships is the number of the reasoning's friendships that are mirror is concluded. |
| **DR-19 Count of Mirrored Other Facts** | A reasoning's count of mirrored other facts is the number of the reasoning's other facts that are mirror is concluded. |
| **DR-20 Count of Grandparent Conclusions** | A reasoning's count of grandparent conclusions is the number of the reasoning's grandparenthoods that are concluded. |
| **DR-21 Count of Person Conclusions** | A reasoning's count of person conclusions is the number of the reasoning's individuals that are person-concluded. |
| **DR-22 Count of Student Conclusions** | A reasoning's count of student conclusions is the number of the reasoning's individuals that are student-concluded. |
| **DR-23 Count of School Conclusions** | A reasoning's count of school conclusions is the number of the reasoning's individuals that are school-concluded. |
| **DR-24 Count of Ancestors From Parenthoods** | A reasoning's count of ancestors from parenthoods is the number of the reasoning's ancestries that are concluded from parenthoods. |
| **DR-25 Count of Ancestors Through Others** | A reasoning's count of ancestors through others is the number of the reasoning's ancestries that are concluded through otherses. |
| **DR-26 Count of Conclusions** | A reasoning's count of conclusions is computed as the count of child of conclusions plus the count of parent of conclusions plus the count of mirrored marriages plus the count of mirrored friendships plus the count of grandparent conclusions plus the count of ancestors from parenthoods plus the count of ancestors through others plus the count of person conclusions plus the count of student conclusions plus the count of school conclusions plus the count of mirrored other facts. |
| **DR-27 Count of Contradictions** | A reasoning's count of contradictions is the number of the reasoning's parenthoods that are contradictions. |
| **DR-28 Count of Person Schools** | A reasoning's count of person schools is the number of the reasoning's individuals that are person and schools. |
| **DR-29 Count of Axiom Violations** | A reasoning's count of axiom violations is computed as the count of self parenthoods plus the count of reversed parenthoods plus the count of self marriages plus the count of self friendships plus the count of person schools. |
| **DR-30 Count of Self Friendships** | A reasoning's count of self friendships is the number of the reasoning's friendships that are self links. |
| **DR-31 Count of Self Marriages** | A reasoning's count of self marriages is the number of the reasoning's marriages that are self links. |
| **DR-32 Count of Reversed Parenthoods** | A reasoning's count of reversed parenthoods is the number of the reasoning's parenthoods that are reversed. |
| **DR-33 Count of Self Parenthoods** | A reasoning's count of self parenthoods is the number of the reasoning's parenthoods that are self links. |
| **DR-34 Count of Big Schools** | A reasoning's count of big schools is the number of the reasoning's individuals that are big schools. |
| **DR-35 Is Consistent** | A reasoning is considered consistent if all of the following hold: the count of contradictions is 0 and the count of axiom violations is 0. |
| **DR-36 Count of Pending Ancestries** | A reasoning's count of pending ancestries is the number of the reasoning's ancestries that are pending. |
| **DR-37 Count of Defined Grandparent** | A reasoning's count of defined grandparent is the total grandparent defined unit across the property definitions related to the reasoning. |
| **DR-38 Grandparent is Defined** | A reasoning is flagged grandparent is defined if the count of defined grandparent is greater than 0. |
| **DR-39 Count of Defined Ancestor** | A reasoning's count of defined ancestor is the total ancestor defined unit across the property definitions related to the reasoning. |
| **DR-40 Ancestor is Defined** | A reasoning is flagged ancestor is defined if the count of defined ancestor is greater than 0. |
| **DR-41 Is Complete** | A reasoning is considered a complete if the count of pending ancestries is 0. |
| **DR-42 Summary** | A reasoning's summary is computed as the count of stated facts, followed by “ stated facts, ”, followed by the count of conclusions, followed by “ conclusions, ”, followed by the count of contradictions, followed by “ contradictions”. |
| **DR-43 Name** | A portrait's name is the same as its display name. |
| **DR-44 Name** | An individual's name is the same as its label. |
| **DR-45 Portrait Image** | An individual's portrait image — taken from the linked portrait. |
| **DR-46 Portrait Name** | An individual's portrait name is the display name of the individual's portrait. |
| **DR-47 Portrait Page** | An individual's portrait page — taken from the linked portrait. |
| **DR-48 Symmetric is on** | An individual's symmetric is on when the linked reasoning is on. |
| **DR-49 Domain Range is on** | An individual's domain range is on when the linked reasoning is on. |
| **DR-50 Subclass is on** | An individual's subclass is on when the linked reasoning is on. |
| **DR-51 Has Age** | An individual is considered to have an age if the age has a value. |
| **DR-52 Stated Fact Count** | An individual's stated fact count is computed as the count of the following that hold: the asserted person flag is set; the asserted student flag is set; the asserted school flag is set; and the age flag is set. |
| **DR-53 Count of Grade Level Records** | An individual's count of grade level records is the number of grade level records related to the individual. |
| **DR-54 Latest Grade Level Seq** | An individual's latest grade level seq is the largest stated seq across the grade level records related to the individual. |
| **DR-55 Latest Grade Level Record** | The individual's latest grade level record is determined by the following priority:<br>1. the individual ID, followed by “|hasGradeLevel|”, followed by the latest grade level seq, if the count of grade level records is greater than 0;<br>2. in all other cases, an empty string. |
| **DR-56 Has Grade Level** | An individual's has grade level is true when the individual's latest grade level record is on. |
| **DR-57 Current Grade Level Record** | The individual's current grade level record is determined by the following priority:<br>1. the latest grade level record, if the grade level flag is set;<br>2. in all other cases, an empty string. |
| **DR-58 Grade Level** | An individual's grade level — taken from the linked current grade level record. |
| **DR-59 Count of Role Records** | An individual's count of role records is the number of role records related to the individual. |
| **DR-60 Latest Role Seq** | An individual's latest role seq is the largest stated seq across the role records related to the individual. |
| **DR-61 Latest Role Record** | The individual's latest role record is determined by the following priority:<br>1. the individual ID, followed by “|hasRole|”, followed by the latest role seq, if the count of role records is greater than 0;<br>2. in all other cases, an empty string. |
| **DR-62 Has Role** | An individual's has role is true when the individual's latest role record is on. |
| **DR-63 Current Role Record** | The individual's current role record is determined by the following priority:<br>1. the latest role record, if the role flag is set;<br>2. in all other cases, an empty string. |
| **DR-64 Role** | An individual's role — taken from the linked current role record. |
| **DR-65 School Count** | An individual's school count is the number of enrollments related to the individual. |
| **DR-66 Student Count** | An individual's student count is the number of enrollments related to the individual. |
| **DR-67 Has Student Evidence** | An individual is considered to have a student evidence if at least one of the following holds: the school count is greater than 0; the grade level flag is set; or the role flag is set. |
| **DR-68 Is Student by Domain** | An individual is considered a student by domain if all of the following hold: the domain range is on flag is set and the student evidence flag is set. |
| **DR-69 Is Student** | An individual is considered a student if at least one of the following holds: the asserted student flag is set or the student by domain flag is set. |
| **DR-70 Is Student Concluded** | An individual is considered student-concluded if all of the following hold: the student by domain flag is set and the asserted student flag is not set. |
| **DR-71 Is Person by Subclass** | An individual is considered a person by subclass if all of the following hold: the subclass is on flag is set and the student flag is set. |
| **DR-72 Is Person** | An individual is considered a person if at least one of the following holds: the asserted person flag is set or the person by subclass flag is set. |
| **DR-73 Is Person Concluded** | An individual is considered person-concluded if all of the following hold: the person by subclass flag is set and the asserted person flag is not set. |
| **DR-74 Is School by Range** | An individual is considered a school by range if all of the following hold: the domain range is on flag is set and the student count is greater than 0. |
| **DR-75 Is School** | An individual is considered a school if at least one of the following holds: the asserted school flag is set or the school by range flag is set. |
| **DR-76 Is School Concluded** | An individual is considered school-concluded if all of the following hold: the school by range flag is set and the asserted school flag is not set. |
| **DR-77 Classes** | The individual's classes is determined by the following priority:<br>1. “Person, Student, School” if the school flag is set, in all other cases “Person, Student” if the student flag is set, in all other cases “Person, School” if the school flag is set, in all other cases “Person”, if the person flag is set;<br>2. “Student, School” if the school flag is set, in all other cases “Student”, if the student flag is set;<br>3. “School”, if the school flag is set;<br>4. in all other cases, an empty string. |
| **DR-78 Child Count** | An individual's child count is the number of the individual's parenthoods that are parent of holds. |
| **DR-79 Parent Count** | An individual's parent count is the number of the individual's parenthoods that are child of holds. |
| **DR-80 Grandchild Count** | An individual's grandchild count is the number of the individual's grandparenthoods that are concluded. |
| **DR-81 Grandparent Count** | An individual's grandparent count is the number of the individual's grandparenthoods that are concluded. |
| **DR-82 Descendant Count** | An individual's descendant count is the number of the individual's ancestries that hold. |
| **DR-83 Ancestor Count** | An individual's ancestor count is the number of the individual's ancestries that hold. |
| **DR-84 Stated Spouse Count** | An individual's stated spouse count is the number of marriages related to the individual. |
| **DR-85 Mirrored Spouse Count** | An individual's mirrored spouse count is the number of the individual's marriages that are mirror is concluded. |
| **DR-86 Spouse Count** | An individual's spouse count is computed as the stated spouse count plus the mirrored spouse count. |
| **DR-87 Stated Friend Count** | An individual's stated friend count is the number of friendships related to the individual. |
| **DR-88 Mirrored Friend Count** | An individual's mirrored friend count is the number of the individual's friendships that are mirror is concluded. |
| **DR-89 Friend Count** | An individual's friend count is computed as the stated friend count plus the mirrored friend count. |
| **DR-90 Big School Min Size** | An individual's big school min size — taken from the linked reasoning. |
| **DR-91 Is Big School** | An individual is considered a big school if all of the following hold: the school flag is set and the student count is at least the big school min size. |
| **DR-92 Is Empty Building** | An individual is considered empty-building if all of the following hold: the school flag is set and the student count is 0. |
| **DR-93 Big School Enrollment Count** | An individual's big school enrollment count is the number of the individual's enrollments that are school is big. |
| **DR-94 Attends Big School** | An individual is considered to attend a big school if the big school enrollment count is greater than 0. |
| **DR-95 Is Person and School** | An individual is considered a person and school if all of the following hold: at least one of the following holds: the person flag is set or the student flag is set and the school flag is set. |
| **DR-96 Name** | A parenthood's name is computed as the parent label, followed by “ is parent of ”, followed by the child label. |
| **DR-97 Parent Label** | A parenthood's parent label — taken from the linked parent. |
| **DR-98 Child Label** | A parenthood's child label — taken from the linked child. |
| **DR-99 Inverse is on** | A parenthood's inverse is on when the linked reasoning is on. |
| **DR-100 Symmetric is on** | A parenthood's symmetric is on when the linked reasoning is on. |
| **DR-101 Disjoint is on** | A parenthood's disjoint is on when the linked reasoning is on. |
| **DR-102 Parent of Holds** | A parenthood is flagged parent of holds if at least one of the following holds: the stated as parent of flag is set or all of the following hold: the inverse is on flag is set and the stated as child of flag is set. |
| **DR-103 Child of Holds** | A parenthood is flagged child of holds if at least one of the following holds: the stated as child of flag is set or all of the following hold: the inverse is on flag is set and the stated as parent of flag is set. |
| **DR-104 Parent of is Concluded** | A parenthood is flagged parent of is concluded if all of the following hold: the parent of holds flag is set and the stated as parent of flag is not set. |
| **DR-105 Child of is Concluded** | A parenthood is flagged child of is concluded if all of the following hold: the child of holds flag is set and the stated as child of flag is not set. |
| **DR-106 Parent Child Key** | A parenthood's parent child key is computed as the parent, followed by “|”, followed by the child. |
| **DR-107 Child Parent Key** | A parenthood's child parent key is computed as the child, followed by “|”, followed by the parent. |
| **DR-108 Spouse As Stated Count** | A parenthood's spouse as stated count is the number of marriages related to the parenthood. |
| **DR-109 Spouse As Mirrored Count** | A parenthood's spouse as mirrored count is the number of marriages related to the parenthood. |
| **DR-110 Parent is Spouse of Child** | A parenthood is flagged parent is spouse of child if at least one of the following holds: the spouse as stated count is greater than 0 or all of the following hold: the symmetric is on flag is set and the spouse as mirrored count is greater than 0. |
| **DR-111 Is Contradiction** | A parenthood is considered a contradiction if all of the following hold: the disjoint is on flag is set; the parent of holds flag is set; and the parent is spouse of child flag is set. |
| **DR-112 Is Self Link** | A parenthood is considered a self link if all of the following hold: the parent of holds flag is set and the parent is the child. |
| **DR-113 Reverse Row Count** | A parenthood's reverse row count is the number of the parenthood's parenthoods that are parent of holds. |
| **DR-114 Is Reversed** | A parenthood is considered reversed if all of the following hold: the parent of holds flag is set; the reverse row count is greater than 0; and the parent is not the child. |
| **DR-115 Name** | A marriage's name is computed as the partner a label, followed by “ is spouse of ”, followed by the partner b label. |
| **DR-116 Partner a Label** | A marriage's partner a label — taken from the linked partner a. |
| **DR-117 Partner B Label** | A marriage's partner b label — taken from the linked partner b. |
| **DR-118 Symmetric is on** | A marriage's symmetric is on when the linked reasoning is on. |
| **DR-119 Pair Key** | A marriage's pair key is computed as the partner a, followed by “|”, followed by the partner b. |
| **DR-120 Reverse Key** | A marriage's reverse key is computed as the partner b, followed by “|”, followed by the partner a. |
| **DR-121 Reverse Stated Count** | A marriage's reverse stated count is the number of marriages related to the marriage. |
| **DR-122 Reverse is Stated** | A marriage is flagged reverse is stated if the reverse stated count is greater than 0. |
| **DR-123 Mirror is Concluded** | A marriage is flagged mirror is concluded if all of the following hold: the symmetric is on flag is set and the reverse is stated flag is not set. |
| **DR-124 Is Self Link** | A marriage is considered a self link if the partner a is the partner b. |
| **DR-125 Name** | A friendship's name is computed as the friend a label, followed by “ is friend of ”, followed by the friend b label. |
| **DR-126 Friend a Label** | A friendship's friend a label — taken from the linked friend a. |
| **DR-127 Friend B Label** | A friendship's friend b label — taken from the linked friend b. |
| **DR-128 Symmetric is on** | A friendship's symmetric is on when the linked reasoning is on. |
| **DR-129 Pair Key** | A friendship's pair key is computed as the friend a, followed by “|”, followed by the friend b. |
| **DR-130 Reverse Key** | A friendship's reverse key is computed as the friend b, followed by “|”, followed by the friend a. |
| **DR-131 Reverse Stated Count** | A friendship's reverse stated count is the number of friendships related to the friendship. |
| **DR-132 Reverse is Stated** | A friendship is flagged reverse is stated if the reverse stated count is greater than 0. |
| **DR-133 Mirror is Concluded** | A friendship is flagged mirror is concluded if all of the following hold: the symmetric is on flag is set and the reverse is stated flag is not set. |
| **DR-134 Is Self Link** | A friendship is considered a self link if the friend a is the friend b. |
| **DR-135 Name** | An enrollment's name is computed as the student label, followed by “ attends ”, followed by the school label. |
| **DR-136 Student Label** | An enrollment's student label — taken from the linked student. |
| **DR-137 School Label** | An enrollment's school label — taken from the linked school. |
| **DR-138 School is Big** | An enrollment's school is big is true when the enrollment's school is a big school. |
| **DR-139 Name** | The grandparenthood's name is determined by the following priority:<br>1. the grandparent label, followed by “ is grandparent of ”, followed by the grandchild label, if the links flag is set;<br>2. in all other cases, “(”, followed by the upper link, followed by “ does not lead to ”, followed by the lower link, followed by “)”. |
| **DR-140 Grandparent** | A grandparenthood's grandparent — taken from the linked upper link. |
| **DR-141 Upper Child** | A grandparenthood's upper child — taken from the linked upper link. |
| **DR-142 Lower Parent** | A grandparenthood's lower parent — taken from the linked lower link. |
| **DR-143 Grandchild** | A grandparenthood's grandchild — taken from the linked lower link. |
| **DR-144 Grandparent Label** | A grandparenthood's grandparent label — taken from the linked upper link. |
| **DR-145 Grandchild Label** | A grandparenthood's grandchild label — taken from the linked lower link. |
| **DR-146 Upper Holds** | A grandparenthood's upper holds is true when the grandparenthood's upper link is parent of holds. |
| **DR-147 Lower Holds** | A grandparenthood's lower holds is true when the grandparenthood's lower link is parent of holds. |
| **DR-148 Links** | A grandparenthood is considered to link if all of the following hold: the upper child is the lower parent and the grandparent is not the grandchild. |
| **DR-149 Chain is on** | A grandparenthood's chain is on when the linked reasoning is on. |
| **DR-150 Grandparent is Defined** | A grandparenthood's grandparent is defined when the linked reasoning is defined. |
| **DR-151 Holds** | A grandparenthood is considered to hold if all of the following hold: the links flag is set; the chain is on flag is set; the grandparent is defined flag is set; the upper holds flag is set; and the lower holds flag is set. |
| **DR-152 Holds Unit** | The grandparenthood's holds unit is determined by the following priority:<br>1. 1, if the holds flag is set;<br>2. in all other cases, 0. |
| **DR-153 Pair Key** | The grandparenthood's pair key is determined by the following priority:<br>1. the grandparent, followed by “|isGrandparentOf|”, followed by the grandchild, if the links flag is set;<br>2. in all other cases, an empty string. |
| **DR-154 First Holding Path** | A grandparenthood's first holding path is the smallest path number across the grandparenthood's grandparenthoods that hold a unit. |
| **DR-155 Is Concluded** | A grandparenthood is considered concluded if all of the following hold: the holds flag is set and the path number is the first holding path. |
| **DR-156 Name** | An ancestry's name is computed as the ancestor label, followed by “ is ancestor of ”, followed by the descendant label. |
| **DR-157 Ancestor Label** | An ancestry's ancestor label — taken from the linked ancestor. |
| **DR-158 Descendant Label** | An ancestry's descendant label — taken from the linked descendant. |
| **DR-159 Subproperty is on** | An ancestry's subproperty is on when the linked reasoning is on. |
| **DR-160 Ancestor is Defined** | An ancestry's ancestor is defined when the linked reasoning is defined. |
| **DR-161 Pair Key** | An ancestry's pair key is computed as the ancestor, followed by “|”, followed by the descendant. |
| **DR-162 Holding Parenthood Count** | An ancestry's holding parenthood count is the number of the ancestry's parenthoods that are parent of holds. |
| **DR-163 Follows From Parenthood** | An ancestry is considered to follow a from parenthood if all of the following hold: the subproperty is on flag is set; the ancestor is defined flag is set; and the holding parenthood count is greater than 0. |
| **DR-164 Holds Directly** | An ancestry is considered to hold a directly if at least one of the following holds: the stated flag is set or the follows from parenthood flag is set. |
| **DR-165 Count of Paths in Round1** | An ancestry's count of paths in round1 is the total fires in round1 unit across the ancestry paths related to the ancestry. |
| **DR-166 Holds After Round1** | An ancestry is considered to hold an after round1 if at least one of the following holds: the holds directly flag is set or the count of paths in round1 is greater than 0. |
| **DR-167 Count of Paths in Round2** | An ancestry's count of paths in round2 is the total fires in round2 unit across the ancestry paths related to the ancestry. |
| **DR-168 Holds After Round2** | An ancestry is considered to hold an after round2 if at least one of the following holds: the holds after round1 flag is set or the count of paths in round2 is greater than 0. |
| **DR-169 Count of Paths in Round3** | An ancestry's count of paths in round3 is the total fires in round3 unit across the ancestry paths related to the ancestry. |
| **DR-170 Holds After Round3** | An ancestry is considered to hold an after round3 if at least one of the following holds: the holds after round2 flag is set or the count of paths in round3 is greater than 0. |
| **DR-171 Holds** | An ancestry is considered to hold only if the ancestry is considered to hold an after round3. |
| **DR-172 Is Concluded** | An ancestry is considered concluded if all of the following hold: the holds flag is set and the stated flag is not set. |
| **DR-173 Is Concluded From Parenthood** | An ancestry is considered a concluded from parenthood if all of the following hold: the concluded flag is set and the follows from parenthood flag is set. |
| **DR-174 Is Concluded Through Others** | An ancestry is considered a concluded through others if all of the following hold: the concluded flag is set and the follows from parenthood flag is not set. |
| **DR-175 Count of Pending Paths** | An ancestry's count of pending paths is the total pending unit across the ancestry paths related to the ancestry. |
| **DR-176 Is Pending** | An ancestry is considered pending if the count of pending paths is greater than 0. |
| **DR-177 Name** | An ancestry path's name is computed as the ancestor label, followed by “ is ancestor of ”, followed by the descendant label, followed by “ through ”, followed by the middle label. |
| **DR-178 Ancestor Label** | An ancestry path's ancestor label — taken from the linked upper. |
| **DR-179 Middle Label** | An ancestry path's middle label is the descendant label of the ancestry path's upper. |
| **DR-180 Descendant Label** | An ancestry path's descendant label — taken from the linked lower. |
| **DR-181 Transitive is on** | An ancestry path's transitive is on when the linked reasoning is on. |
| **DR-182 Upper Holds Directly** | An ancestry path's upper holds directly when the linked upper is holds directly. |
| **DR-183 Lower Holds Directly** | An ancestry path's lower holds directly when the linked lower is holds directly. |
| **DR-184 Upper Holds After Round1** | An ancestry path's upper holds after round1 when the linked upper is holds after round1. |
| **DR-185 Lower Holds After Round1** | An ancestry path's lower holds after round1 when the linked lower is holds after round1. |
| **DR-186 Upper Holds After Round2** | An ancestry path's upper holds after round2 when the linked upper is holds after round2. |
| **DR-187 Lower Holds After Round2** | An ancestry path's lower holds after round2 when the linked lower is holds after round2. |
| **DR-188 Upper Holds** | An ancestry path's upper holds when the linked upper is holds. |
| **DR-189 Lower Holds** | An ancestry path's lower holds when the linked lower is holds. |
| **DR-190 Whole Holds** | An ancestry path's whole holds when the linked whole is holds. |
| **DR-191 Fires in Round1 Unit** | The ancestry path's fires in round1 unit is determined by the following priority:<br>1. 1, if all of the following hold: the transitive is on flag is set; the upper holds directly flag is set; and the lower holds directly flag is set;<br>2. in all other cases, 0. |
| **DR-192 Fires in Round2 Unit** | The ancestry path's fires in round2 unit is determined by the following priority:<br>1. 1, if all of the following hold: the transitive is on flag is set; the upper holds after round1 flag is set; and the lower holds after round1 flag is set;<br>2. in all other cases, 0. |
| **DR-193 Fires in Round3 Unit** | The ancestry path's fires in round3 unit is determined by the following priority:<br>1. 1, if all of the following hold: the transitive is on flag is set; the upper holds after round2 flag is set; and the lower holds after round2 flag is set;<br>2. in all other cases, 0. |
| **DR-194 Pending Unit** | The ancestry path's pending unit is determined by the following priority:<br>1. 1, if all of the following hold: the transitive is on flag is set; the upper holds flag is set; the lower holds flag is set; and the whole holds flag is not set;<br>2. in all other cases, 0. |
| **DR-195 Name** | A grade level record's name is computed as the individual label, followed by “ has grade level ”, followed by the grade level. |
| **DR-196 Individual Label** | A grade level record's individual label — taken from the linked individual. |
| **DR-197 Individual Latest Seq** | A grade level record's individual latest seq is the latest grade level seq of the grade level record's individual. |
| **DR-198 Is Current** | A grade level record is considered current if all of the following hold: the on flag is set and the stated seq is the individual latest seq. |
| **DR-199 Name** | A role record's name is computed as the individual label, followed by “ has role ”, followed by the role. |
| **DR-200 Individual Label** | A role record's individual label — taken from the linked individual. |
| **DR-201 Individual Latest Seq** | A role record's individual latest seq is the latest role seq of the role record's individual. |
| **DR-202 Is Current** | A role record is considered current if all of the following hold: the on flag is set and the stated seq is the individual latest seq. |
| **DR-203 Name** | An other fact's name is computed as the subject, followed by a space, followed by the property, followed by a space, followed by the object text. |
| **DR-204 Symmetric is on** | An other fact's symmetric is on when the linked reasoning is on. |
| **DR-205 Property is Symmetric** | An other fact's property is symmetric when the linked property is symmetric. |
| **DR-206 Property is Individual** | An other fact's property is individual is true when the other fact's property is an individual. |
| **DR-207 Pair Key** | An other fact's pair key is computed as the property, followed by “|”, followed by the subject, followed by “|”, followed by the object text. |
| **DR-208 Reverse Key** | An other fact's reverse key is computed as the property, followed by “|”, followed by the object text, followed by “|”, followed by the subject. |
| **DR-209 Reverse Stated Count** | An other fact's reverse stated count is the number of other facts related to the other fact. |
| **DR-210 Reverse is Stated** | An other fact is flagged reverse is stated if the reverse stated count is greater than 0. |
| **DR-211 Mirror is Concluded** | An other fact is flagged mirror is concluded if all of the following hold: the symmetric is on flag is set; the property is symmetric flag is set; the property is individual flag is set; and the reverse is stated flag is not set. |
| **DR-212 Name** | An other property's name is the same as its label. |
| **DR-213 Value is Individual** | An other property is flagged value is individual if the property kind is “object”. |
| **DR-214 Count of Stated Facts** | An other property's count of stated facts is the number of other facts related to the other property. |
| **DR-215 Name** | A property definition's name is the same as its label. |
| **DR-216 Grandparent Defined Unit** | The property definition's grandparent defined unit is determined by the following priority:<br>1. 1, if all of the following hold: the defined flag is set and the property definition ID is “isGrandparentOf”;<br>2. in all other cases, 0. |
| **DR-217 Ancestor Defined Unit** | The property definition's ancestor defined unit is determined by the following priority:<br>1. 1, if all of the following hold: the defined flag is set and the property definition ID is “isAncestorOf”;<br>2. in all other cases, 0. |
| **DR-218 Name** | A pick group's name is the same as its label. |
| **DR-219 Name** | A pick link's name is the same as its pick link ID. |
| **DR-220 Name** | A street feature's name is the same as its label. |
| **DR-221 Name** | A street feature group's name is the same as its label. |
| **DR-222 Name** | A fact pattern's name is the same as its fact pattern ID. |
| **DR-223 Name** | A page text's name is the same as its page text ID. |

## 5 Traceability to Schema

_The expression column is the rule's definition in Docs notation —
the same logic the rulebook stores, written for a business reader._

| Schema element | Kind | Expression |
|----------------|------|------------|
| **Reasoning.Name** | formula | `Label` |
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
| **Reasoning.CountOfStatedFacts** | formula | `CountOfStatedParentOf + CountOfStatedChildOf + CountOfStatedMarriages + CountOfStatedFriendships + CountOfStatedEnrollments + CountOfStatedAncestries + CountOfStatedIndividualFacts + CountOfCurrentGradeLevels + CountOfCurrentRoles + CountOfOtherFacts` |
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
| **Reasoning.CountOfConclusions** | formula | `CountOfChildOfConclusions + CountOfParentOfConclusions + CountOfMirroredMarriages + CountOfMirroredFriendships + CountOfGrandparentConclusions + CountOfAncestorsFromParenthoods + CountOfAncestorsThroughOthers + CountOfPersonConclusions + CountOfStudentConclusions + CountOfSchoolConclusions + CountOfMirroredOtherFacts` |
| **Reasoning.CountOfContradictions** | rollup | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfPersonSchools** | rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfAxiomViolations** | formula | `CountOfSelfParenthoods + CountOfReversedParenthoods + CountOfSelfMarriages + CountOfSelfFriendships + CountOfPersonSchools` |
| **Reasoning.CountOfSelfFriendships** | rollup | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfSelfMarriages** | rollup | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfReversedParenthoods** | rollup | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfSelfParenthoods** | rollup | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfBigSchools** | rollup | `Count(Individuals via Reasoning)` |
| **Reasoning.IsConsistent** | formula | `And(CountOfContradictions = 0, CountOfAxiomViolations = 0)` |
| **Reasoning.CountOfPendingAncestries** | rollup | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfDefinedGrandparent** | rollup | `Sum(PropertyDefinitions.GrandparentDefinedUnit via Reasoning)` |
| **Reasoning.GrandparentIsDefined** | formula | `CountOfDefinedGrandparent > 0` |
| **Reasoning.CountOfDefinedAncestor** | rollup | `Sum(PropertyDefinitions.AncestorDefinedUnit via Reasoning)` |
| **Reasoning.AncestorIsDefined** | formula | `CountOfDefinedAncestor > 0` |
| **Reasoning.IsComplete** | formula | `CountOfPendingAncestries = 0` |
| **Reasoning.Summary** | formula | `Concat(CountOfStatedFacts, " stated facts, ", CountOfConclusions, " conclusions, ", CountOfContradictions, " contradictions")` |
| **Portraits.Name** | formula | `DisplayName` |
| **Individuals.Name** | formula | `Label` |
| **Individuals.PortraitImage** | lookup | `Lookup(Portraits.Image via Portrait)` |
| **Individuals.PortraitName** | lookup | `Lookup(Portraits.DisplayName via Portrait)` |
| **Individuals.PortraitPage** | lookup | `Lookup(Portraits.Page via Portrait)` |
| **Individuals.SymmetricIsOn** | lookup | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Individuals.DomainRangeIsOn** | lookup | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.SubclassIsOn** | lookup | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.HasAge** | formula | `Age <> ""` |
| **Individuals.StatedFactCount** | formula | `If(IsAssertedPerson, 1, 0) + If(IsAssertedStudent, 1, 0) + If(IsAssertedSchool, 1, 0) + If(HasAge, 1, 0)` |
| **Individuals.CountOfGradeLevelRecords** | rollup | `Count(GradeLevelRecords via Individual)` |
| **Individuals.LatestGradeLevelSeq** | rollup | `Max(GradeLevelRecords.StatedSeq via Individual)` |
| **Individuals.LatestGradeLevelRecord** | formula | `If(CountOfGradeLevelRecords > 0, Concat(IndividualId, "\|hasGradeLevel\|", LatestGradeLevelSeq), "")` |
| **Individuals.HasGradeLevel** | lookup | `Lookup(GradeLevelRecords.IsOn via LatestGradeLevelRecord)` |
| **Individuals.CurrentGradeLevelRecord** | formula | `If(HasGradeLevel, LatestGradeLevelRecord, "")` |
| **Individuals.GradeLevel** | lookup | `Lookup(GradeLevelRecords.GradeLevel via CurrentGradeLevelRecord)` |
| **Individuals.CountOfRoleRecords** | rollup | `Count(RoleRecords via Individual)` |
| **Individuals.LatestRoleSeq** | rollup | `Max(RoleRecords.StatedSeq via Individual)` |
| **Individuals.LatestRoleRecord** | formula | `If(CountOfRoleRecords > 0, Concat(IndividualId, "\|hasRole\|", LatestRoleSeq), "")` |
| **Individuals.HasRole** | lookup | `Lookup(RoleRecords.IsOn via LatestRoleRecord)` |
| **Individuals.CurrentRoleRecord** | formula | `If(HasRole, LatestRoleRecord, "")` |
| **Individuals.Role** | lookup | `Lookup(RoleRecords.Role via CurrentRoleRecord)` |
| **Individuals.SchoolCount** | rollup | `Count(Enrollments via Student)` |
| **Individuals.StudentCount** | rollup | `Count(Enrollments via School)` |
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
| **Individuals.ChildCount** | rollup | `Count(Parenthoods via Parent)` |
| **Individuals.ParentCount** | rollup | `Count(Parenthoods via Child)` |
| **Individuals.GrandchildCount** | rollup | `Count(Grandparenthoods via Grandparent)` |
| **Individuals.GrandparentCount** | rollup | `Count(Grandparenthoods via Grandchild)` |
| **Individuals.DescendantCount** | rollup | `Count(Ancestries via Ancestor)` |
| **Individuals.AncestorCount** | rollup | `Count(Ancestries via Descendant)` |
| **Individuals.StatedSpouseCount** | rollup | `Count(Marriages via PartnerA)` |
| **Individuals.MirroredSpouseCount** | rollup | `Count(Marriages via PartnerB)` |
| **Individuals.SpouseCount** | formula | `StatedSpouseCount + MirroredSpouseCount` |
| **Individuals.StatedFriendCount** | rollup | `Count(Friendships via FriendA)` |
| **Individuals.MirroredFriendCount** | rollup | `Count(Friendships via FriendB)` |
| **Individuals.FriendCount** | formula | `StatedFriendCount + MirroredFriendCount` |
| **Individuals.BigSchoolMinSize** | lookup | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.IsBigSchool** | formula | `If(And(IsSchool, StudentCount >= BigSchoolMinSize), True())` |
| **Individuals.IsEmptyBuilding** | formula | `If(And(IsSchool, StudentCount = 0), True())` |
| **Individuals.BigSchoolEnrollmentCount** | rollup | `Count(Enrollments via Student)` |
| **Individuals.AttendsBigSchool** | formula | `If(BigSchoolEnrollmentCount > 0, True())` |
| **Individuals.IsPersonAndSchool** | formula | `If(And(Or(IsPerson, IsStudent), IsSchool), True())` |
| **Parenthoods.Name** | formula | `Concat(ParentLabel, " is parent of ", ChildLabel)` |
| **Parenthoods.ParentLabel** | lookup | `Lookup(Individuals.Label via Parent)` |
| **Parenthoods.ChildLabel** | lookup | `Lookup(Individuals.Label via Child)` |
| **Parenthoods.InverseIsOn** | lookup | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **Parenthoods.SymmetricIsOn** | lookup | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Parenthoods.DisjointIsOn** | lookup | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **Parenthoods.ParentOfHolds** | formula | `If(Or(IsStatedAsParentOf, And(InverseIsOn, IsStatedAsChildOf)), True())` |
| **Parenthoods.ChildOfHolds** | formula | `If(Or(IsStatedAsChildOf, And(InverseIsOn, IsStatedAsParentOf)), True())` |
| **Parenthoods.ParentOfIsConcluded** | formula | `If(And(ParentOfHolds, Not(IsStatedAsParentOf)), True())` |
| **Parenthoods.ChildOfIsConcluded** | formula | `If(And(ChildOfHolds, Not(IsStatedAsChildOf)), True())` |
| **Parenthoods.ParentChildKey** | formula | `Concat(Parent, "\|", Child)` |
| **Parenthoods.ChildParentKey** | formula | `Concat(Child, "\|", Parent)` |
| **Parenthoods.SpouseAsStatedCount** | rollup | `Count(Marriages via PairKey)` |
| **Parenthoods.SpouseAsMirroredCount** | rollup | `Count(Marriages via PairKey)` |
| **Parenthoods.ParentIsSpouseOfChild** | formula | `Or(SpouseAsStatedCount > 0, And(SymmetricIsOn, SpouseAsMirroredCount > 0))` |
| **Parenthoods.IsContradiction** | formula | `If(And(DisjointIsOn, ParentOfHolds, ParentIsSpouseOfChild), True())` |
| **Parenthoods.IsSelfLink** | formula | `If(And(ParentOfHolds, Parent = Child), True())` |
| **Parenthoods.ReverseRowCount** | rollup | `Count(Parenthoods via ParentChildKey)` |
| **Parenthoods.IsReversed** | formula | `If(And(ParentOfHolds, ReverseRowCount > 0, Parent <> Child), True())` |
| **Marriages.Name** | formula | `Concat(PartnerALabel, " is spouse of ", PartnerBLabel)` |
| **Marriages.PartnerALabel** | lookup | `Lookup(Individuals.Label via PartnerA)` |
| **Marriages.PartnerBLabel** | lookup | `Lookup(Individuals.Label via PartnerB)` |
| **Marriages.SymmetricIsOn** | lookup | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Marriages.PairKey** | formula | `Concat(PartnerA, "\|", PartnerB)` |
| **Marriages.ReverseKey** | formula | `Concat(PartnerB, "\|", PartnerA)` |
| **Marriages.ReverseStatedCount** | rollup | `Count(Marriages via PairKey)` |
| **Marriages.ReverseIsStated** | formula | `ReverseStatedCount > 0` |
| **Marriages.MirrorIsConcluded** | formula | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Marriages.IsSelfLink** | formula | `If(PartnerA = PartnerB, True())` |
| **Friendships.Name** | formula | `Concat(FriendALabel, " is friend of ", FriendBLabel)` |
| **Friendships.FriendALabel** | lookup | `Lookup(Individuals.Label via FriendA)` |
| **Friendships.FriendBLabel** | lookup | `Lookup(Individuals.Label via FriendB)` |
| **Friendships.SymmetricIsOn** | lookup | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Friendships.PairKey** | formula | `Concat(FriendA, "\|", FriendB)` |
| **Friendships.ReverseKey** | formula | `Concat(FriendB, "\|", FriendA)` |
| **Friendships.ReverseStatedCount** | rollup | `Count(Friendships via PairKey)` |
| **Friendships.ReverseIsStated** | formula | `ReverseStatedCount > 0` |
| **Friendships.MirrorIsConcluded** | formula | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Friendships.IsSelfLink** | formula | `If(FriendA = FriendB, True())` |
| **Enrollments.Name** | formula | `Concat(StudentLabel, " attends ", SchoolLabel)` |
| **Enrollments.StudentLabel** | lookup | `Lookup(Individuals.Label via Student)` |
| **Enrollments.SchoolLabel** | lookup | `Lookup(Individuals.Label via School)` |
| **Enrollments.SchoolIsBig** | lookup | `Lookup(Individuals.IsBigSchool via School)` |
| **Grandparenthoods.Name** | formula | `If(Links, Concat(GrandparentLabel, " is grandparent of ", GrandchildLabel), Concat("(", UpperLink, " does not lead to ", LowerLink, ")"))` |
| **Grandparenthoods.Grandparent** | lookup | `Lookup(Parenthoods.Parent via UpperLink)` |
| **Grandparenthoods.UpperChild** | lookup | `Lookup(Parenthoods.Child via UpperLink)` |
| **Grandparenthoods.LowerParent** | lookup | `Lookup(Parenthoods.Parent via LowerLink)` |
| **Grandparenthoods.Grandchild** | lookup | `Lookup(Parenthoods.Child via LowerLink)` |
| **Grandparenthoods.GrandparentLabel** | lookup | `Lookup(Parenthoods.ParentLabel via UpperLink)` |
| **Grandparenthoods.GrandchildLabel** | lookup | `Lookup(Parenthoods.ChildLabel via LowerLink)` |
| **Grandparenthoods.UpperHolds** | lookup | `Lookup(Parenthoods.ParentOfHolds via UpperLink)` |
| **Grandparenthoods.LowerHolds** | lookup | `Lookup(Parenthoods.ParentOfHolds via LowerLink)` |
| **Grandparenthoods.Links** | formula | `And(UpperChild = LowerParent, Grandparent <> Grandchild)` |
| **Grandparenthoods.ChainIsOn** | lookup | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **Grandparenthoods.GrandparentIsDefined** | lookup | `Lookup(Reasoning.GrandparentIsDefined via Reasoning)` |
| **Grandparenthoods.Holds** | formula | `If(And(Links, ChainIsOn, GrandparentIsDefined, UpperHolds, LowerHolds), True())` |
| **Grandparenthoods.HoldsUnit** | formula | `If(Holds, 1, 0)` |
| **Grandparenthoods.PairKey** | formula | `If(Links, Concat(Grandparent, "\|isGrandparentOf\|", Grandchild), "")` |
| **Grandparenthoods.FirstHoldingPath** | rollup | `Min(Grandparenthoods.PathNumber via PairKey)` |
| **Grandparenthoods.IsConcluded** | formula | `If(And(Holds, PathNumber = FirstHoldingPath), True())` |
| **Ancestries.Name** | formula | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel)` |
| **Ancestries.AncestorLabel** | lookup | `Lookup(Individuals.Label via Ancestor)` |
| **Ancestries.DescendantLabel** | lookup | `Lookup(Individuals.Label via Descendant)` |
| **Ancestries.SubpropertyIsOn** | lookup | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **Ancestries.AncestorIsDefined** | lookup | `Lookup(Reasoning.AncestorIsDefined via Reasoning)` |
| **Ancestries.PairKey** | formula | `Concat(Ancestor, "\|", Descendant)` |
| **Ancestries.HoldingParenthoodCount** | rollup | `Count(Parenthoods via ParentChildKey)` |
| **Ancestries.FollowsFromParenthood** | formula | `And(SubpropertyIsOn, AncestorIsDefined, HoldingParenthoodCount > 0)` |
| **Ancestries.HoldsDirectly** | formula | `If(Or(IsStated, FollowsFromParenthood), True())` |
| **Ancestries.CountOfPathsInRound1** | rollup | `Sum(AncestryPaths.FiresInRound1Unit via Whole)` |
| **Ancestries.HoldsAfterRound1** | formula | `If(Or(HoldsDirectly, CountOfPathsInRound1 > 0), True())` |
| **Ancestries.CountOfPathsInRound2** | rollup | `Sum(AncestryPaths.FiresInRound2Unit via Whole)` |
| **Ancestries.HoldsAfterRound2** | formula | `If(Or(HoldsAfterRound1, CountOfPathsInRound2 > 0), True())` |
| **Ancestries.CountOfPathsInRound3** | rollup | `Sum(AncestryPaths.FiresInRound3Unit via Whole)` |
| **Ancestries.HoldsAfterRound3** | formula | `If(Or(HoldsAfterRound2, CountOfPathsInRound3 > 0), True())` |
| **Ancestries.Holds** | formula | `If(HoldsAfterRound3, True())` |
| **Ancestries.IsConcluded** | formula | `If(And(Holds, Not(IsStated)), True())` |
| **Ancestries.IsConcludedFromParenthood** | formula | `If(And(IsConcluded, FollowsFromParenthood), True())` |
| **Ancestries.IsConcludedThroughOthers** | formula | `If(And(IsConcluded, Not(FollowsFromParenthood)), True())` |
| **Ancestries.CountOfPendingPaths** | rollup | `Sum(AncestryPaths.PendingUnit via Whole)` |
| **Ancestries.IsPending** | formula | `CountOfPendingPaths > 0` |
| **AncestryPaths.Name** | formula | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel, " through ", MiddleLabel)` |
| **AncestryPaths.AncestorLabel** | lookup | `Lookup(Ancestries.AncestorLabel via Upper)` |
| **AncestryPaths.MiddleLabel** | lookup | `Lookup(Ancestries.DescendantLabel via Upper)` |
| **AncestryPaths.DescendantLabel** | lookup | `Lookup(Ancestries.DescendantLabel via Lower)` |
| **AncestryPaths.TransitiveIsOn** | lookup | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **AncestryPaths.UpperHoldsDirectly** | lookup | `Lookup(Ancestries.HoldsDirectly via Upper)` |
| **AncestryPaths.LowerHoldsDirectly** | lookup | `Lookup(Ancestries.HoldsDirectly via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound1** | lookup | `Lookup(Ancestries.HoldsAfterRound1 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound1** | lookup | `Lookup(Ancestries.HoldsAfterRound1 via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound2** | lookup | `Lookup(Ancestries.HoldsAfterRound2 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound2** | lookup | `Lookup(Ancestries.HoldsAfterRound2 via Lower)` |
| **AncestryPaths.UpperHolds** | lookup | `Lookup(Ancestries.Holds via Upper)` |
| **AncestryPaths.LowerHolds** | lookup | `Lookup(Ancestries.Holds via Lower)` |
| **AncestryPaths.WholeHolds** | lookup | `Lookup(Ancestries.Holds via Whole)` |
| **AncestryPaths.FiresInRound1Unit** | formula | `If(And(TransitiveIsOn, UpperHoldsDirectly, LowerHoldsDirectly), 1, 0)` |
| **AncestryPaths.FiresInRound2Unit** | formula | `If(And(TransitiveIsOn, UpperHoldsAfterRound1, LowerHoldsAfterRound1), 1, 0)` |
| **AncestryPaths.FiresInRound3Unit** | formula | `If(And(TransitiveIsOn, UpperHoldsAfterRound2, LowerHoldsAfterRound2), 1, 0)` |
| **AncestryPaths.PendingUnit** | formula | `If(And(TransitiveIsOn, UpperHolds, LowerHolds, Not(WholeHolds)), 1, 0)` |
| **GradeLevelRecords.Name** | formula | `Concat(IndividualLabel, " has grade level ", GradeLevel)` |
| **GradeLevelRecords.IndividualLabel** | lookup | `Lookup(Individuals.Label via Individual)` |
| **GradeLevelRecords.IndividualLatestSeq** | lookup | `Lookup(Individuals.LatestGradeLevelSeq via Individual)` |
| **GradeLevelRecords.IsCurrent** | formula | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **RoleRecords.Name** | formula | `Concat(IndividualLabel, " has role ", Role)` |
| **RoleRecords.IndividualLabel** | lookup | `Lookup(Individuals.Label via Individual)` |
| **RoleRecords.IndividualLatestSeq** | lookup | `Lookup(Individuals.LatestRoleSeq via Individual)` |
| **RoleRecords.IsCurrent** | formula | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **OtherFacts.Name** | formula | `Concat(Subject, " ", Property, " ", ObjectText)` |
| **OtherFacts.SymmetricIsOn** | lookup | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **OtherFacts.PropertyIsSymmetric** | lookup | `Lookup(OtherProperties.IsSymmetric via Property)` |
| **OtherFacts.PropertyIsIndividual** | lookup | `Lookup(OtherProperties.ValueIsIndividual via Property)` |
| **OtherFacts.PairKey** | formula | `Concat(Property, "\|", Subject, "\|", ObjectText)` |
| **OtherFacts.ReverseKey** | formula | `Concat(Property, "\|", ObjectText, "\|", Subject)` |
| **OtherFacts.ReverseStatedCount** | rollup | `Count(OtherFacts via PairKey)` |
| **OtherFacts.ReverseIsStated** | formula | `ReverseStatedCount > 0` |
| **OtherFacts.MirrorIsConcluded** | formula | `If(And(SymmetricIsOn, PropertyIsSymmetric, PropertyIsIndividual, Not(ReverseIsStated)), True())` |
| **OtherProperties.Name** | formula | `Label` |
| **OtherProperties.ValueIsIndividual** | formula | `If(PropertyKind = "object", True())` |
| **OtherProperties.CountOfStatedFacts** | rollup | `Count(OtherFacts via Property)` |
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

> **RuleSpeak®** — the declarative business-rule notation created by **Ronald G. Ross**, following the conventions of **SBVR** — is coming soon. Until then this page shows the regular documentation. [www.RonRoss.info](https://www.RonRoss.info)
