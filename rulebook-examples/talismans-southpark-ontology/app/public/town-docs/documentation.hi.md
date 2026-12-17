# 📘 South Park ontology, in SDLAF — दस्तावेज़ीकरण

_Jessica Talisman's South Park ontology as an ordinary rulebook: Schema, Data, Lookups, Aggregations and side-effect-free Functions. Every fact her page can state is a row or a column of the table it is about (a person, a parenthood, a marriage, a friendship, an enrollment, a grade level), every one of her five rules is a field, and FactPatterns says where each kind of fact lives, so the same facts go to her ontology and come back. This rebuild added two rules to her five, here as in the ontology: Subproperty (a parent is an ancestor) and Transitive (an ancestor of an ancestor is an ancestor), in Ancestries and AncestryPaths._

> नियम-पुस्तिका से प्रस्तुत घोषणात्मक व्यावसायिक नियम। नीचे दिया गया हर कथन
> व्यावसायिक क्षेत्र का सत्य व्यक्त करता है — यह न कोई प्रक्रिया है, न कोई आदेश।
> नियम-पुस्तिका के सूत्र ही सत्य के एकमात्र स्रोत हैं; यह दस्तावेज़ उनका
> सरल भाषा में पठन है।

## 1 व्यावसायिक शब्दावली

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Reasoning** | The one world the rules reason over, and the switch of each rule: her five, and the two this rebuild added (Subproperty and Transitive). Every table links here, so each rule's switch is one lookup away from the field it gates, and every count of the world rolls up to this row. | — |
| Name | उसके “label” के समान। | _The world's name._ |
| Label | एक परिभाषित विशेषता। | _The name the page shows._ |
| Big School Min Size | एक परिभाषित विशेषता। | _A setting of the town: a school with at least this many students is a big school._ |
| Big School is on | तब सत्य, जब एक खाली स्ट्रिंग। | _A switch of the pages, never of the town: whether the pages show the class Big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Big School Student is on | तब सत्य, जब एक खाली स्ट्रिंग। | _A switch of the pages, never of the town: whether the pages show the class At a big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Empty Building is on | तब सत्य, जब एक खाली स्ट्रिंग। | _A switch of the pages, never of the town: whether the pages show the class Empty building (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version._ |
| Street Friends Play is on | तब सत्य, जब एक खाली स्ट्रिंग। | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Juggler is on | तब सत्य, जब एक खाली स्ट्रिंग। | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Sibling Fights is on | तब सत्य, जब एक खाली स्ट्रिंग। | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Favorite Color is on | तब सत्य, जब एक खाली स्ट्रिंग। | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Address is on | तब सत्य, जब एक खाली स्ट्रिंग। | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Student Cap is on | तब सत्य, जब एक खाली स्ट्रिंग। | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Go to School is on | तब सत्य, जब एक खाली स्ट्रिंग। | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Big School is on | तब सत्य, जब एक खाली स्ट्रिंग। | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street School Bus is on | तब सत्य, जब एक खाली स्ट्रिंग। | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Empty School is on | तब सत्य, जब एक खाली स्ट्रिंग। | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Speed | एक परिभाषित विशेषता। | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Street Note is Closed | तब सत्य, जब एक खाली स्ट्रिंग। | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version._ |
| Inverse is on | तब सत्य, जब एक खाली स्ट्रिंग। | _Her Inverse rule: a parenthood stated from one end is also true from the other._ |
| Symmetric is on | तब सत्य, जब एक खाली स्ट्रिंग। | _Her Symmetric rule: a marriage or a friendship is true for both people._ |
| Chain is on | तब सत्य, जब एक खाली स्ट्रिंग। | _Her Property chain rule: a parent of a parent is a grandparent._ |
| Domain Range is on | तब सत्य, जब एक खाली स्ट्रिंग। | _Her Domain and range rule, as this rebuild tells it: who attends, or has a grade level or a role, is a Student (her explainer concludes Person there); the place attended is a School._ |
| Disjoint is on | तब सत्य, जब एक खाली स्ट्रिंग। | _Her Disjoint rule: nobody is both the parent and the spouse of the same person._ |
| Subproperty is on | तब सत्य, जब एक खाली स्ट्रिंग। | _The Subproperty rule, which this rebuild added: a parent is also an ancestor (isParentOf is a subproperty of isAncestorOf)._ |
| Transitive is on | तब सत्य, जब एक खाली स्ट्रिंग। | _The Transitive rule, which this rebuild added: an ancestor of an ancestor is an ancestor (isAncestorOf is transitive)._ |
| Subclass is on | तब सत्य, जब एक खाली स्ट्रिंग। | _The Subclass rule, which this rebuild added: a member of a class is a member of the class it is a kind of (a Student is a Person)._ |
| Count of People | Reasoning के उन “individuals” की संख्या, जो “person” हैं। | _Individuals known to be a Person, asserted or concluded._ |
| Count of Schools | Reasoning के उन “individuals” की संख्या, जो “school” हैं। | _Individuals known to be a School, asserted or concluded._ |
| Count of Stated Parent of | Reasoning के उन “parenthoods” की संख्या, जो “stated as parent of” हैं। | _Stated isParentOf facts._ |
| Count of Stated Child of | Reasoning के उन “parenthoods” की संख्या, जो “stated as child of” हैं। | _Stated isChildOf facts._ |
| Count of Stated Marriages | Reasoning से संबंधित “marriages” की संख्या। | _Stated isSpouseOf facts._ |
| Count of Stated Friendships | Reasoning से संबंधित “friendships” की संख्या। | _Stated isFriendOf facts._ |
| Count of Stated Enrollments | Reasoning से संबंधित “enrollments” की संख्या। | _Stated attends facts._ |
| Count of Stated Individual Facts | Reasoning से संबंधित “individuals” पर कुल “stated fact count”। | _Facts stated on an individual's own row: its asserted classes and its age._ |
| Count of Current Grade Levels | Reasoning के उन “grade level records” की संख्या, जो “current” हैं। | _Grade levels in effect (one per individual)._ |
| Count of Current Roles | Reasoning के उन “role records” की संख्या, जो “current” हैं। | _Roles in effect (one per individual)._ |
| Count of Other Facts | Reasoning से संबंधित “other facts” की संख्या। | _Stated facts this model has no table or column for._ |
| Count of Stated Ancestries | Reasoning के उन “ancestries” की संख्या, जो “stated” हैं। | _Ancestor facts somebody stated outright._ |
| Count of Stated Facts | count of stated parent of जोड़ count of stated child of जोड़ count of stated marriages जोड़ count of stated friendships जोड़ count of stated enrollments जोड़ count of stated ancestries जोड़ count of stated individual facts जोड़ count of current grade levels जोड़ count of current roles जोड़ count of other facts के रूप में गणना किया जाता है। | _Every stated fact in effect: what her page counts as stated._ |
| Count of Child of Conclusions | Reasoning के उन “parenthoods” की संख्या, जो “child of is concluded” हैं। | _isChildOf facts the Inverse rule concludes._ |
| Count of Parent of Conclusions | Reasoning के उन “parenthoods” की संख्या, जो “parent of is concluded” हैं। | _isParentOf facts the Inverse rule concludes._ |
| Count of Mirrored Marriages | Reasoning के उन “marriages” की संख्या, जो “mirror is concluded” हैं। | _isSpouseOf facts the Symmetric rule concludes._ |
| Count of Mirrored Friendships | Reasoning के उन “friendships” की संख्या, जो “mirror is concluded” हैं। | _isFriendOf facts the Symmetric rule concludes._ |
| Count of Mirrored Other Facts | Reasoning के उन “other facts” की संख्या, जो “mirror is concluded” हैं। | _Facts about her other properties that the Symmetric rule concludes._ |
| Count of Grandparent Conclusions | Reasoning के उन “grandparenthoods” की संख्या, जो “concluded” हैं। | _isGrandparentOf facts the Property chain rule concludes, each pair once._ |
| Count of Person Conclusions | Reasoning के उन “individuals” की संख्या, जो “person concluded” हैं। | _Individuals concluded (not asserted) to be a Person: by the Subclass rule, from being a Student._ |
| Count of Student Conclusions | Reasoning के उन “individuals” की संख्या, जो “student concluded” हैं। | _Individuals concluded (not asserted) to be a Student: by the Domain and range rule._ |
| Count of School Conclusions | Reasoning के उन “individuals” की संख्या, जो “school concluded” हैं। | _Individuals concluded (not asserted) to be a School._ |
| Count of Ancestors From Parenthoods | Reasoning के उन “ancestries” की संख्या, जो “concluded from parenthood” हैं। | _Ancestors the Subproperty rule concludes: a parent, whom nobody stated to be an ancestor._ |
| Count of Ancestors Through Others | Reasoning के उन “ancestries” की संख्या, जो “concluded through others” हैं। | _Ancestors the Transitive rule concludes: an ancestor of an ancestor._ |
| Count of Conclusions | count of child of conclusions जोड़ count of parent of conclusions जोड़ count of mirrored marriages जोड़ count of mirrored friendships जोड़ count of grandparent conclusions जोड़ count of ancestors from parenthoods जोड़ count of ancestors through others जोड़ count of person conclusions जोड़ count of student conclusions जोड़ count of school conclusions जोड़ count of mirrored other facts के रूप में गणना किया जाता है। | _Every fact the rules conclude that nobody stated._ |
| Count of Contradictions | Reasoning के उन “parenthoods” की संख्या, जो “contradiction” हैं। | _Parenthoods the Disjoint rule objects to._ |
| Count of Person Schools | Reasoning के उन “individuals” की संख्या, जो “person and school” हैं। | _Individuals that are both a person and a school._ |
| Count of Axiom Violations | count of self parenthoods जोड़ count of reversed parenthoods जोड़ count of self marriages जोड़ count of self friendships जोड़ count of person schools के रूप में गणना किया जाता है। | _What the ontology's own axioms forbid and the rows state anyway: self links, parenthoods both ways, a person that is a school. Her explainer refuses a self link without a word; here it is counted._ |
| Count of Self Friendships | Reasoning के उन “friendships” की संख्या, जो “self link” हैं। | _Friendships of someone with themselves._ |
| Count of Self Marriages | Reasoning के उन “marriages” की संख्या, जो “self link” हैं। | _Marriages of someone with themselves._ |
| Count of Reversed Parenthoods | Reasoning के उन “parenthoods” की संख्या, जो “reversed” हैं। | _Parenthoods that run both ways between two people._ |
| Count of Self Parenthoods | Reasoning के उन “parenthoods” की संख्या, जो “self link” हैं। | _Parenthoods of someone with themselves._ |
| Count of Big Schools | Reasoning के उन “individuals” की संख्या, जो “big school” हैं। | _How many big schools the town has._ |
| Is Consistent | तब सत्य, जब निम्नलिखित सभी सही हैं: count of contradictions 0 है और count of axiom violations 0 है। | _No contradiction of her disjoint rule, and nothing the ontology's axioms forbid._ |
| Count of Pending Ancestries | Reasoning के उन “ancestries” की संख्या, जो “pending” हैं। | _Ancestors the Transitive rule concludes and three rounds did not reach (a line of more than 8 links)._ |
| Count of Defined Grandparent | Reasoning से संबंधित “property definitions” पर कुल “grandparent defined unit”। | _1 when isGrandparentOf is in the town's ontology._ |
| Grandparent is Defined | तब सत्य, जब count of defined grandparent 0 से अधिक है। | _isGrandparentOf is in the town's ontology: switched off, the Property chain concludes no grandparent._ |
| Count of Defined Ancestor | Reasoning से संबंधित “property definitions” पर कुल “ancestor defined unit”। | _1 when isAncestorOf is in the town's ontology._ |
| Ancestor is Defined | तब सत्य, जब count of defined ancestor 0 से अधिक है। | _isAncestorOf is in the town's ontology: switched off, the Subproperty rule concludes no ancestor (and so Transitive none either)._ |
| Is Complete | तब सत्य, जब count of pending ancestries 0 है। | _True when nothing is left to conclude: no two ancestries that hold meet without the ancestry they make up holding too._ |
| Summary | count of stated facts, उसके बाद “ stated facts, ”, उसके बाद count of conclusions, उसके बाद “ conclusions, ”, उसके बाद count of contradictions, उसके बाद “ contradictions” के रूप में गणना किया जाता है। | _The whole world in one line._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Label | Big School Min Size | Big School is on | Big School Student is on | Empty Building is on | Street Friends Play is on | Street Juggler is on | Street Sibling Fights is on | Street Favorite Color is on | Street Address is on | Street Student Cap is on | Street Go to School is on | Street Big School is on | Street School Bus is on | Street Empty School is on | Street Speed | Street Note is Closed | Inverse is on | Symmetric is on | Chain is on | Domain Range is on | Disjoint is on | Subproperty is on | Transitive is on | Subclass is on | Count of People ƒ | Count of Schools ƒ | Count of Stated Parent of ƒ | Count of Stated Child of ƒ | Count of Stated Marriages ƒ | Count of Stated Friendships ƒ | Count of Stated Enrollments ƒ | Count of Stated Individual Facts ƒ | Count of Current Grade Levels ƒ | Count of Current Roles ƒ | Count of Other Facts ƒ | Count of Stated Ancestries ƒ | Count of Stated Facts ƒ | Count of Child of Conclusions ƒ | Count of Parent of Conclusions ƒ | Count of Mirrored Marriages ƒ | Count of Mirrored Friendships ƒ | Count of Mirrored Other Facts ƒ | Count of Grandparent Conclusions ƒ | Count of Person Conclusions ƒ | Count of Student Conclusions ƒ | Count of School Conclusions ƒ | Count of Ancestors From Parenthoods ƒ | Count of Ancestors Through Others ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Person Schools ƒ | Count of Axiom Violations ƒ | Count of Self Friendships ƒ | Count of Self Marriages ƒ | Count of Reversed Parenthoods ƒ | Count of Self Parenthoods ƒ | Count of Big Schools ƒ | Is Consistent ƒ | Count of Pending Ancestries ƒ | Count of Defined Grandparent ƒ | Grandparent is Defined ƒ | Count of Defined Ancestor ƒ | Ancestor is Defined ƒ | Is Complete ƒ | Summary ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| South Park | South Park | 2 | true | true | true | true | true | true | true | true | true | true | true | true | true | 2 | true | true | true | false | true | false | false | false | false | 1 | 1 | 2 | 0 | 1 | 1 | 2 | 1 | 1 | 1 | 1 | 0 | 10 | 2 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | 1 | 0 | 0 | 7 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | true | 0 | 0 | false | 0 | false | true | 10 stated facts, 7 conclusions, 0 contradictions |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Portrait** | The picture of each individual, linked from its Fandom page (never downloaded). | — |
| Name | उसके “display name” के समान। | _Order 1. The portrait's name._ |
| Display Name | एक परिभाषित विशेषता। | _The name on the portrait's Fandom page._ |
| Page | एक परिभाषित विशेषता। | _The Fandom page credited for the portrait._ |
| Image | एक परिभाषित विशेषता। | _The original Fandom image._ |
| Sort Order | एक परिभाषित विशेषता। | _Position in the credits._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Display Name | Page | Image | Sort Order |
|---|---|---|---|---|
| Marvin Marsh | Marvin Marsh | https://southpark.fandom.com/wiki/Marvin_Marsh | https://static.wikia.nocookie.net/southpark/images/d/db/Marsh-family-grandpa-marsh-w-purple-blanket.png/revision/latest | 1 |
| Randy Marsh | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | 2 |
| Sharon Marsh | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | 3 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Individual** | Every individual of the world (owl:Thing). What is said about one individual alone is a column of its row: its age, and whether it is asserted to be a Person or a School. Whether it IS a Person or a School is a formula, because the Domain and range rule can conclude it. Everything it is linked to (parents, children, grandchildren, descendants, spouses, friends, schools, students) rolls up here. | — |
| Name | उसके “label” के समान। | _The individual's name._ |
| Label | एक परिभाषित विशेषता। | _The name the page shows._ |
| Sort Order | एक परिभाषित विशेषता। | _Position in the cast._ |
| Reasoning | एक परिभाषित विशेषता। | _The world this row belongs to._ |
| Portrait | एक परिभाषित विशेषता। | _The individual's picture._ |
| Portrait Image | लिंक किए गए “portrait” से लिया जाता है। | _The picture's address._ |
| Portrait Name | individual के “portrait” का “display name”। | _Whose picture it is._ |
| Portrait Page | लिंक किए गए “portrait” से लिया जाता है। | _The page the picture is linked from._ |
| Symmetric is on | तब सत्य, जब individual के “reasoning” का “on” है। | _The Symmetric rule's switch._ |
| Domain Range is on | तब सत्य, जब individual के “reasoning” का “on” है। | _The Domain and range rule's switch._ |
| Subclass is on | तब सत्य, जब individual के “reasoning” का “on” है। | _The Subclass rule's switch._ |
| Is Asserted Person | तब सत्य, जब एक खाली स्ट्रिंग। | _Stated: this individual is a Person (her isA Person)._ |
| Is Asserted School | तब सत्य, जब एक खाली स्ट्रिंग। | _Stated: this individual is a School (her isA School)._ |
| Is Asserted Student | तब सत्य, जब एक खाली स्ट्रिंग। | _Stated: this individual is a Student (her isA Student, a class this rebuild added: a kind of Person)._ |
| Age | एक परिभाषित विशेषता। | _Stated age (her hasAge)._ |
| Has Age | तब सत्य, जब age में कोई मान है। | _An age is stated._ |
| Stated Fact Count | निम्नलिखित में से सही सिद्ध होने वालों की संख्या: “asserted person” ध्वज लगा हुआ है, “asserted student” ध्वज लगा हुआ है, “asserted school” ध्वज लगा हुआ है और “age” ध्वज लगा हुआ है के रूप में गणना किया जाता है। | _Facts stated on this row itself._ |
| Count of Grade Level Records | Individual से संबंधित “grade level records” की संख्या। | _How many hasGradeLevel records this individual has, switched on or off._ |
| Latest Grade Level Seq | Individual से संबंधित “grade level records” पर अधिकतम “stated seq”। | _When the latest hasGradeLevel record was stated._ |
| Latest Grade Level Record | प्राथमिकता से निर्धारित: individual ID, उसके बाद “|hasGradeLevel|”, उसके बाद latest grade level seq, यदि count of grade level records 0 से अधिक है; अन्य सभी स्थितियों में, एक खाली स्ट्रिंग। | _Key of the latest hasGradeLevel record._ |
| Has Grade Level | तब सत्य, जब individual के “latest grade level record” का “on” है। | _A hasGradeLevel value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Grade Level Record | प्राथमिकता से निर्धारित: latest grade level record, यदि “grade level” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, एक खाली स्ट्रिंग। | _Key of the hasGradeLevel record in effect, when there is one._ |
| Grade Level | लिंक किए गए “current grade level record” से लिया जाता है। | _The hasGradeLevel value in effect._ |
| Count of Role Records | Individual से संबंधित “role records” की संख्या। | _How many hasRole records this individual has, switched on or off._ |
| Latest Role Seq | Individual से संबंधित “role records” पर अधिकतम “stated seq”। | _When the latest hasRole record was stated._ |
| Latest Role Record | प्राथमिकता से निर्धारित: individual ID, उसके बाद “|hasRole|”, उसके बाद latest role seq, यदि count of role records 0 से अधिक है; अन्य सभी स्थितियों में, एक खाली स्ट्रिंग। | _Key of the latest hasRole record._ |
| Has Role | तब सत्य, जब individual के “latest role record” का “on” है। | _A hasRole value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back._ |
| Current Role Record | प्राथमिकता से निर्धारित: latest role record, यदि “role” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, एक खाली स्ट्रिंग। | _Key of the hasRole record in effect, when there is one._ |
| Role | लिंक किए गए “current role record” से लिया जाता है। | _The hasRole value in effect._ |
| School Count | Individual से संबंधित “enrollments” की संख्या। | _Places this individual attends._ |
| Student Count | Individual से संबंधित “enrollments” की संख्या। | _Individuals who attend this one._ |
| Has Student Evidence | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: school count 0 से अधिक है, “grade level” ध्वज लगा हुआ है या “role” ध्वज लगा हुआ है। | _Something is stated that only a Student has: it attends a place, or has a grade level or a role (the domain of attends, hasGradeLevel and hasRole)._ |
| Is Student by Domain | तब सत्य, जब निम्नलिखित सभी सही हैं: “domain range is on” ध्वज लगा हुआ है और “student evidence” ध्वज लगा हुआ है। | _The Domain and range rule makes this individual a Student._ |
| Is Student | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “asserted student” ध्वज लगा हुआ है या “student by domain” ध्वज लगा हुआ है। | _Known to be a Student: asserted, or concluded by the Domain and range rule. Not known otherwise (never false)._ |
| Is Student Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “student by domain” ध्वज लगा हुआ है और “asserted student” ध्वज लगा हुआ नहीं है। | _Concluded to be a Student, with nobody having stated it._ |
| Is Person by Subclass | तब सत्य, जब निम्नलिखित सभी सही हैं: “subclass is on” ध्वज लगा हुआ है और “student” ध्वज लगा हुआ है। | _The Subclass rule makes this individual a Person: it is a Student, and a Student is a kind of Person._ |
| Is Person | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “asserted person” ध्वज लगा हुआ है या “person by subclass” ध्वज लगा हुआ है। | _Known to be a Person: asserted, or concluded from being a Student by the Subclass rule. Not known otherwise (never false)._ |
| Is Person Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “person by subclass” ध्वज लगा हुआ है और “asserted person” ध्वज लगा हुआ नहीं है। | _Concluded to be a Person (by the Subclass rule, from being a Student), with nobody having stated it._ |
| Is School by Range | तब सत्य, जब निम्नलिखित सभी सही हैं: “domain range is on” ध्वज लगा हुआ है और student count 0 से अधिक है। | _The Domain and range rule makes this individual a School: somebody attends it._ |
| Is School | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “asserted school” ध्वज लगा हुआ है या “school by range” ध्वज लगा हुआ है। | _Known to be a School: asserted or concluded. Not known otherwise._ |
| Is School Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “school by range” ध्वज लगा हुआ है और “asserted school” ध्वज लगा हुआ नहीं है। | _Concluded to be a School, with nobody having stated it._ |
| Classes | प्राथमिकता से निर्धारित: “Person, Student, School”, यदि “school” ध्वज लगा हुआ है; अन्य सभी स्थितियों में “Person, Student”, यदि “student” ध्वज लगा हुआ है; अन्य सभी स्थितियों में “Person, School”, यदि “school” ध्वज लगा हुआ है; अन्य सभी स्थितियों में “Person”, यदि “person” ध्वज लगा हुआ है; “Student, School”, यदि “school” ध्वज लगा हुआ है; अन्य सभी स्थितियों में “Student”, यदि “student” ध्वज लगा हुआ है; “School”, यदि “school” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, एक खाली स्ट्रिंग। | _What this individual is known to be._ |
| Child Count | Individual के उन “parenthoods” की संख्या, जो “parent of holds” हैं। | _The is parent of links this individual's card lists: parenthoods in which it is the parent, stated that way, or concluded by the Inverse rule from an is child of._ |
| Parent Count | Individual के उन “parenthoods” की संख्या, जो “child of holds” हैं। | _The is child of links this individual's card lists: parenthoods in which it is the child, stated that way, or concluded by the Inverse rule from an is parent of. A parenthood stated only as is parent of is not counted here until the Inverse rule is on._ |
| Grandchild Count | Individual के उन “grandparenthoods” की संख्या, जो “concluded” हैं। | _Grandchildren the Property chain rule concludes._ |
| Grandparent Count | Individual के उन “grandparenthoods” की संख्या, जो “concluded” हैं। | _Grandparents the Property chain rule concludes._ |
| Descendant Count | Individual के उन “ancestries” की संख्या, जो “” की शर्त पूरी करते हैं। | _Everybody this individual is an ancestor of, stated or concluded by the Subproperty and Transitive rules: with both off and nothing stated, nobody._ |
| Ancestor Count | Individual के उन “ancestries” की संख्या, जो “” की शर्त पूरी करते हैं। | _Everybody who is an ancestor of this individual, stated or concluded by the Subproperty and Transitive rules._ |
| Stated Spouse Count | Individual से संबंधित “marriages” की संख्या। | _Marriages this individual stated._ |
| Mirrored Spouse Count | Individual के उन “marriages” की संख्या, जो “mirror is concluded” हैं। | _Marriages stated by the other partner that the Symmetric rule mirrors to this one._ |
| Spouse Count | stated spouse count जोड़ mirrored spouse count के रूप में गणना किया जाता है। | _The is spouse of links this individual's card lists: the marriages it stated, and those stated by the other partner that the Symmetric rule concludes for it._ |
| Stated Friend Count | Individual से संबंधित “friendships” की संख्या। | _Friendships this individual stated._ |
| Mirrored Friend Count | Individual के उन “friendships” की संख्या, जो “mirror is concluded” हैं। | _Friendships stated by the other friend that the Symmetric rule mirrors to this one._ |
| Friend Count | stated friend count जोड़ mirrored friend count के रूप में गणना किया जाता है। | _The is friend of links this individual's card lists: the friendships it stated, and those stated by the other friend that the Symmetric rule concludes for it._ |
| Big School Min Size | लिंक किए गए “reasoning” से लिया जाता है। | _The town's setting BigSchoolMinSize, from the one Reasoning row._ |
| Is Big School | तब सत्य, जब निम्नलिखित सभी सही हैं: “school” ध्वज लगा हुआ है और student count कम से कम big school min size है। | _A big school: a school with at least as many students as the town's setting (each who attends it is a Student, by the domain of attends). Open world: TRUE, or not known._ |
| Is Empty Building | तब सत्य, जब निम्नलिखित सभी सही हैं: “school” ध्वज लगा हुआ है और student count 0 है। | _An empty building: a school nobody attends. Defined by the town from what is stated, so it follows the students, and never stated._ |
| Big School Enrollment Count | Individual के उन “enrollments” की संख्या, जो “school is big” हैं। | _How many big schools this individual attends._ |
| Attends Big School | तब सत्य, जब big school enrollment count 0 से अधिक है। | _Attends at least one big school._ |
| Is Person and School | तब सत्य, जब निम्नलिखित सभी सही हैं: निम्नलिखित में से कम से कम एक सही है: “person” ध्वज लगा हुआ है या “student” ध्वज लगा हुआ है और “school” ध्वज लगा हुआ है। | _A contradiction: nothing is both a person and a school (the classes are disjoint, and a Student is a kind of Person, so a student that is a school counts too)._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Label | Sort Order | Portrait Image ƒ | Portrait Name ƒ | Portrait Page ƒ | Symmetric is on ƒ | Domain Range is on ƒ | Subclass is on ƒ | Is Asserted Person | Is Asserted School | Is Asserted Student | Age | Has Age ƒ | Stated Fact Count ƒ | Count of Grade Level Records ƒ | Latest Grade Level Seq ƒ | Latest Grade Level Record ƒ | Has Grade Level ƒ | Current Grade Level Record ƒ | Grade Level ƒ | Count of Role Records ƒ | Latest Role Seq ƒ | Latest Role Record ƒ | Has Role ƒ | Current Role Record ƒ | Role ƒ | School Count ƒ | Student Count ƒ | Has Student Evidence ƒ | Is Student by Domain ƒ | Is Student ƒ | Is Student Concluded ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Person Concluded ƒ | Is School by Range ƒ | Is School ƒ | Is School Concluded ƒ | Classes ƒ | Child Count ƒ | Parent Count ƒ | Grandchild Count ƒ | Grandparent Count ƒ | Descendant Count ƒ | Ancestor Count ƒ | Stated Spouse Count ƒ | Mirrored Spouse Count ƒ | Spouse Count ƒ | Stated Friend Count ƒ | Mirrored Friend Count ƒ | Friend Count ƒ | Big School Min Size ƒ | Is Big School ƒ | Is Empty Building ƒ | Big School Enrollment Count ƒ | Attends Big School ƒ | Is Person and School ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy | Randy | 2 | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 2 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |
| Stan | Stan | 3 | https://static.wikia.nocookie.net/southpark/images/c/c6/Stan-marsh-0.png/revision/latest | Stan Marsh | https://southpark.fandom.com/wiki/Stan_Marsh | true | true | false | true | false | false | — | false | 1 | 1 | 8 | Stan\|hasGradeLevel\|8 | true | Stan\|hasGradeLevel\|8 | 4 | 1 | 9 | Stan\|hasRole\|9 | true | Stan\|hasRole\|9 | Student | 1 | 0 | true | true | true | true | false | true | — | false | — | — | Person, Student | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 2 | — | — | 1 | true | — |
| Sharon | Sharon | 4 | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | true | true | false | false | false | false | — | false | 0 | 0 | 0 | — | — | — | — | 0 | 0 | — | — | — | — | 0 | 0 | false | false | — | — | false | — | — | false | — | — | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 2 | — | — | 0 | — | — |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Parenthood** | One row per parenthood: a parent and a child. Her ontology states it from either end (isParentOf, isChildOf), so the row says which end stated it, and her Inverse rule is the row read from the other end: nothing more is stored. A person has many children and a child more than one parent, so the link is an entity of its own. | — |
| Name | parent label, उसके बाद “ is parent of ”, उसके बाद child label के रूप में गणना किया जाता है। | _The parenthood in words, from the parent's end._ |
| Reasoning | एक परिभाषित विशेषता। | _The world this row belongs to._ |
| Parent | एक परिभाषित विशेषता। | _The parent._ |
| Child | एक परिभाषित विशेषता। | _The child._ |
| Is Stated As Parent of | तब सत्य, जब एक खाली स्ट्रिंग। | _Stated from the parent's end (her isParentOf)._ |
| Is Stated As Child of | तब सत्य, जब एक खाली स्ट्रिंग। | _Stated from the child's end (her isChildOf)._ |
| Parent Label | लिंक किए गए “parent” से लिया जाता है। | _The parent's name._ |
| Child Label | लिंक किए गए “child” से लिया जाता है। | _The child's name._ |
| Inverse is on | तब सत्य, जब parenthood के “reasoning” का “on” है। | _The Inverse rule's switch._ |
| Symmetric is on | तब सत्य, जब parenthood के “reasoning” का “on” है। | _The Symmetric rule's switch._ |
| Disjoint is on | तब सत्य, जब parenthood के “reasoning” का “on” है। | _The Disjoint rule's switch._ |
| Parent of Holds | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “stated as parent of” ध्वज लगा हुआ है या निम्नलिखित सभी सही हैं: “inverse is on” ध्वज लगा हुआ है और “stated as child of” ध्वज लगा हुआ है। | _Her isParentOf fact holds: stated, or the Inverse rule reads it from the child's statement._ |
| Child of Holds | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “stated as child of” ध्वज लगा हुआ है या निम्नलिखित सभी सही हैं: “inverse is on” ध्वज लगा हुआ है और “stated as parent of” ध्वज लगा हुआ है। | _Her isChildOf fact holds: stated, or the Inverse rule reads it from the parent's statement._ |
| Parent of is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “parent of holds” ध्वज लगा हुआ है और “stated as parent of” ध्वज लगा हुआ नहीं है। | _isParentOf is a conclusion here: it holds and nobody stated it._ |
| Child of is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “child of holds” ध्वज लगा हुआ है और “stated as child of” ध्वज लगा हुआ नहीं है। | _isChildOf is a conclusion here: it holds and nobody stated it._ |
| Parent Child Key | parent, उसके बाद “|”, उसके बाद child के रूप में गणना किया जाता है। | _The pair, parent first._ |
| Child Parent Key | child, उसके बाद “|”, उसके बाद parent के रूप में गणना किया जाता है। | _The pair, child first._ |
| Spouse As Stated Count | Parenthood से संबंधित “marriages” की संख्या। | _Marriages stated from this parent to this child._ |
| Spouse As Mirrored Count | Parenthood से संबंधित “marriages” की संख्या। | _Marriages stated from this child to this parent, which the Symmetric rule mirrors._ |
| Parent is Spouse of Child | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: spouse as stated count 0 से अधिक है या निम्नलिखित सभी सही हैं: “symmetric is on” ध्वज लगा हुआ है और spouse as mirrored count 0 से अधिक है। | _The parent is also the child's spouse: stated, or mirrored by the Symmetric rule._ |
| Is Contradiction | तब सत्य, जब निम्नलिखित सभी सही हैं: “disjoint is on” ध्वज लगा हुआ है, “parent of holds” ध्वज लगा हुआ है और “parent is spouse of child” ध्वज लगा हुआ है। | _The Disjoint rule objects: the parent is also the spouse of the same person._ |
| Is Self Link | तब सत्य, जब निम्नलिखित सभी सही हैं: “parent of holds” ध्वज लगा हुआ है और parent child है। | _A contradiction: nobody is their own parent (isParentOf is irreflexive)._ |
| Reverse Row Count | Parenthood के उन “parenthoods” की संख्या, जो “parent of holds” हैं। | _How many parenthoods run the other way between the same two people and hold as parent of._ |
| Is Reversed | तब सत्य, जब निम्नलिखित सभी सही हैं: “parent of holds” ध्वज लगा हुआ है, reverse row count 0 से अधिक है और parent child नहीं है। | _A contradiction: two people cannot each be the other's parent (isParentOf is asymmetric)._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Is Stated As Parent of | Is Stated As Child of | Parent Label ƒ | Child Label ƒ | Inverse is on ƒ | Symmetric is on ƒ | Disjoint is on ƒ | Parent of Holds ƒ | Child of Holds ƒ | Parent of is Concluded ƒ | Child of is Concluded ƒ | Parent Child Key ƒ | Child Parent Key ƒ | Spouse As Stated Count ƒ | Spouse As Mirrored Count ƒ | Parent is Spouse of Child ƒ | Is Contradiction ƒ | Is Self Link ƒ | Reverse Row Count ƒ | Is Reversed ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is parent of Stan | true | false | Randy | Stan | true | true | false | true | true | — | true | Randy\|Stan | Stan\|Randy | 0 | 0 | false | — | — | 0 | — |
| Randy is parent of Shelly | true | false | Randy | Shelly | true | true | false | true | true | — | true | Randy\|Shelly | Shelly\|Randy | 0 | 0 | false | — | — | 0 | — |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Marriage** | One row per stated isSpouseOf fact. A marriage has no direction: her Symmetric rule is the same row read from its second partner's end, a conclusion unless that partner stated it too. | — |
| Name | partner a label, उसके बाद “ is spouse of ”, उसके बाद partner b label के रूप में गणना किया जाता है। | _The stated fact in words._ |
| Reasoning | एक परिभाषित विशेषता। | _The world this row belongs to._ |
| Partner a | एक परिभाषित विशेषता। | _Who stated it (the subject of isSpouseOf)._ |
| Partner B | एक परिभाषित विशेषता। | _The other one (the object of isSpouseOf)._ |
| Partner a Label | लिंक किए गए “partner a” से लिया जाता है। | _The first one's name._ |
| Partner B Label | लिंक किए गए “partner b” से लिया जाता है। | _The other one's name._ |
| Symmetric is on | तब सत्य, जब marriage के “reasoning” का “on” है। | _The Symmetric rule's switch._ |
| Pair Key | partner a, उसके बाद “|”, उसके बाद partner b के रूप में गणना किया जाता है। | _The pair as stated._ |
| Reverse Key | partner b, उसके बाद “|”, उसके बाद partner a के रूप में गणना किया जाता है। | _The same pair from the other end._ |
| Reverse Stated Count | Marriage से संबंधित “marriages” की संख्या। | _Rows stating the same link from the other end._ |
| Reverse is Stated | तब सत्य, जब reverse stated count 0 से अधिक है। | _The other one stated it too._ |
| Mirror is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “symmetric is on” ध्वज लगा हुआ है और “reverse is stated” ध्वज लगा हुआ नहीं है। | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | तब सत्य, जब partner a partner b है। | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Partner a Label ƒ | Partner B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Randy is spouse of Sharon | Randy | Sharon | true | Randy\|Sharon | Sharon\|Randy | 0 | false | true | — |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Friendship** | One row per stated isFriendOf fact, read both ways by the Symmetric rule, like a marriage. | — |
| Name | friend a label, उसके बाद “ is friend of ”, उसके बाद friend b label के रूप में गणना किया जाता है। | _The stated fact in words._ |
| Reasoning | एक परिभाषित विशेषता। | _The world this row belongs to._ |
| Friend a | एक परिभाषित विशेषता। | _Who stated it (the subject of isFriendOf)._ |
| Friend B | एक परिभाषित विशेषता। | _The other one (the object of isFriendOf)._ |
| Friend a Label | लिंक किए गए “friend a” से लिया जाता है। | _The first one's name._ |
| Friend B Label | लिंक किए गए “friend b” से लिया जाता है। | _The other one's name._ |
| Symmetric is on | तब सत्य, जब friendship के “reasoning” का “on” है। | _The Symmetric rule's switch._ |
| Pair Key | friend a, उसके बाद “|”, उसके बाद friend b के रूप में गणना किया जाता है। | _The pair as stated._ |
| Reverse Key | friend b, उसके बाद “|”, उसके बाद friend a के रूप में गणना किया जाता है। | _The same pair from the other end._ |
| Reverse Stated Count | Friendship से संबंधित “friendships” की संख्या। | _Rows stating the same link from the other end._ |
| Reverse is Stated | तब सत्य, जब reverse stated count 0 से अधिक है। | _The other one stated it too._ |
| Mirror is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “symmetric is on” ध्वज लगा हुआ है और “reverse is stated” ध्वज लगा हुआ नहीं है। | _The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it._ |
| Is Self Link | तब सत्य, जब friend a friend b है। | _A contradiction: nobody is linked to themselves this way (the property is irreflexive)._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Friend a Label ƒ | Friend B Label ƒ | Symmetric is on ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ | Is Self Link ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Stan is friend of Kyle | Stan | Kyle | true | Stan\|Kyle | Kyle\|Stan | 0 | false | true | — |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Enrollment** | One row per stated attends fact: who attends which place. Her Domain and range rule reads both ends: the one who attends is a Person, the place attended is a School. | — |
| Name | student label, उसके बाद “ attends ”, उसके बाद school label के रूप में गणना किया जाता है। | _The stated fact in words._ |
| Reasoning | एक परिभाषित विशेषता। | _The world this row belongs to._ |
| Student | एक परिभाषित विशेषता। | _Who attends._ |
| School | एक परिभाषित विशेषता। | _The place attended._ |
| Student Label | लिंक किए गए “student” से लिया जाता है। | _The student's name._ |
| School Label | लिंक किए गए “school” से लिया जाता है। | _The place's name._ |
| School is Big | तब सत्य, जब enrollment के “school” का “big school” है। | _Whether the school attended is a big school._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Student Label ƒ | School Label ƒ | School is Big ƒ |
|---|---|---|---|
| Stan attends South Park Elementary | Stan | South Park Elementary | true |
| Kyle attends South Park Elementary | Kyle | South Park Elementary | true |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Grandparenthood** | Her Property chain rule (a parent of a parent is a grandparent), as rows: every ordered pair of parenthoods is a candidate, and it holds when both parenthoods hold and the first one's child is the second one's parent. A formula cannot add a row, so the candidates are rows; which of them hold is computed. Two paths between the same two people are one conclusion. | — |
| Name | प्राथमिकता से निर्धारित: grandparent label, उसके बाद “ is grandparent of ”, उसके बाद grandchild label, यदि “links” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, “(”, उसके बाद upper link, उसके बाद “ does not lead to ”, उसके बाद lower link, उसके बाद “)”। | _The grandparenthood in words, or why this pair is none._ |
| Reasoning | एक परिभाषित विशेषता। | _The world this row belongs to._ |
| Upper Link | एक परिभाषित विशेषता। | _The parenthood nearer the grandparent._ |
| Lower Link | एक परिभाषित विशेषता। | _The parenthood nearer the grandchild._ |
| Path Number | एक परिभाषित विशेषता। | _A number of its own for each candidate, to tell two paths between the same two people apart._ |
| Grandparent | लिंक किए गए “upper link” से लिया जाता है। | _The upper parenthood's parent._ |
| Upper Child | लिंक किए गए “upper link” से लिया जाता है। | _The upper parenthood's child._ |
| Lower Parent | लिंक किए गए “lower link” से लिया जाता है। | _The lower parenthood's parent._ |
| Grandchild | लिंक किए गए “lower link” से लिया जाता है। | _The lower parenthood's child._ |
| Grandparent Label | लिंक किए गए “upper link” से लिया जाता है। | _The grandparent's name._ |
| Grandchild Label | लिंक किए गए “lower link” से लिया जाता है। | _The grandchild's name._ |
| Upper Holds | तब सत्य, जब grandparenthood के “upper link” का “parent of holds” है। | _The upper isParentOf fact holds._ |
| Lower Holds | तब सत्य, जब grandparenthood के “lower link” का “parent of holds” है। | _The lower isParentOf fact holds._ |
| Links | तब सत्य, जब निम्नलिखित सभी सही हैं: upper child lower parent है और grandparent grandchild नहीं है। | _The two parenthoods meet in one person, and lead from one person to another._ |
| Chain is on | तब सत्य, जब grandparenthood के “reasoning” का “on” है। | _The Property chain rule's switch._ |
| Grandparent is Defined | तब सत्य, जब grandparenthood के “reasoning” का “defined” है। | _Whether isGrandparentOf is in the town's ontology._ |
| Holds | तब सत्य, जब निम्नलिखित सभी सही हैं: “links” ध्वज लगा हुआ है, “chain is on” ध्वज लगा हुआ है, “grandparent is defined” ध्वज लगा हुआ है, “upper holds” ध्वज लगा हुआ है और “lower holds” ध्वज लगा हुआ है। | _This path makes a grandparent: the rule is on, grandparent is in the ontology, both parenthoods hold and they meet._ |
| Holds Unit | प्राथमिकता से निर्धारित: 1, यदि “holds” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _1 when the path holds._ |
| Pair Key | प्राथमिकता से निर्धारित: grandparent, उसके बाद “|isGrandparentOf|”, उसके बाद grandchild, यदि “links” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, एक खाली स्ट्रिंग। | _Her isGrandparentOf fact this path would conclude._ |
| First Holding Path | Grandparenthood के उन “grandparenthoods” पर न्यूनतम “path number”, जो “unit” की शर्त पूरी करते हैं। | _The lowest-numbered path that holds between the same two people._ |
| Is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “holds” ध्वज लगा हुआ है और path number first holding path है। | _The grandparenthood as one conclusion: this path holds and is the first that does._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Path Number | Grandparent ƒ | Upper Child ƒ | Lower Parent ƒ | Grandchild ƒ | Grandparent Label ƒ | Grandchild Label ƒ | Upper Holds ƒ | Lower Holds ƒ | Links ƒ | Chain is on ƒ | Grandparent is Defined ƒ | Holds ƒ | Holds Unit ƒ | Pair Key ƒ | First Holding Path ƒ | Is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| (Randy\|isParentOf\|Stan does not lead to Randy\|isParentOf\|Shelly) | 2 | Randy | Stan | Randy | Shelly | Randy | Shelly | true | true | false | false | false | — | 0 | — | 0 | — |
| (Randy\|isParentOf\|Shelly does not lead to Randy\|isParentOf\|Stan) | 3 | Randy | Shelly | Randy | Stan | Randy | Stan | true | true | false | false | false | — | 0 | — | 0 | — |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Ancestry** | Her fact isAncestorOf, which this rebuild added: one candidate row for every ordered pair of individuals (a formula cannot add a row). The pair holds when somebody stated it (IsStated), when the Subproperty rule is on and the first is known to be the second's parent, or when the Transitive rule joins two ancestries that meet (AncestryPaths). The Transitive rule is applied in three rounds, each doubling the reach, and Reasoning.IsComplete says whether a fourth would add anything. A closure field would say the same in one line, but its edges would have to be the parenthoods that hold, which is computed, and a workbook cannot close over a computed column. | — |
| Name | ancestor label, उसके बाद “ is ancestor of ”, उसके बाद descendant label के रूप में गणना किया जाता है। | _The ancestry in words._ |
| Reasoning | एक परिभाषित विशेषता। | _The world this row belongs to._ |
| Ancestor | एक परिभाषित विशेषता। | _The one who would be the ancestor._ |
| Descendant | एक परिभाषित विशेषता। | _The one who would be the descendant._ |
| Pair Number | एक परिभाषित विशेषता। | _A number of its own for each candidate._ |
| Is Stated | तब सत्य, जब एक खाली स्ट्रिंग। | _Her fact isAncestorOf, stated outright. Nobody has to state one: the Subproperty and Transitive rules conclude them._ |
| Ancestor Label | लिंक किए गए “ancestor” से लिया जाता है। | _The ancestor's name._ |
| Descendant Label | लिंक किए गए “descendant” से लिया जाता है। | _The descendant's name._ |
| Subproperty is on | तब सत्य, जब ancestry के “reasoning” का “on” है। | _The Subproperty rule's switch._ |
| Ancestor is Defined | तब सत्य, जब ancestry के “reasoning” का “defined” है। | _Whether isAncestorOf is in the town's ontology._ |
| Pair Key | ancestor, उसके बाद “|”, उसके बाद descendant के रूप में गणना किया जाता है। | _The pair as a parenthood names it: ancestor\|descendant._ |
| Holding Parenthood Count | Ancestry के उन “parenthoods” की संख्या, जो “parent of holds” हैं। | _Parenthoods between the two that hold as parent-of: stated from the parent's end, or from the child's with the Inverse rule on._ |
| Follows From Parenthood | तब सत्य, जब निम्नलिखित सभी सही हैं: “subproperty is on” ध्वज लगा हुआ है, “ancestor is defined” ध्वज लगा हुआ है और holding parenthood count 0 से अधिक है। | _The Subproperty rule: a parent is also an ancestor. True when the rule is on, ancestor is in the ontology and the first is known to be the second's parent._ |
| Holds Directly | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “stated” ध्वज लगा हुआ है या “follows from parenthood” ध्वज लगा हुआ है। | _TRUE when the ancestry is stated or follows from a parenthood: what the Transitive rule starts from. TRUE or not known, never FALSE._ |
| Count of Paths in Round1 | Ancestry से संबंधित “ancestry paths” पर कुल “fires in round1 unit”। | _Paths that conclude this ancestry in the first round._ |
| Holds After Round1 | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “holds directly” ध्वज लगा हुआ है या count of paths in round1 0 से अधिक है। | _TRUE when the ancestry holds by the end of the first round: every line of up to 2 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round2 | Ancestry से संबंधित “ancestry paths” पर कुल “fires in round2 unit”। | _Paths that conclude this ancestry in the second round._ |
| Holds After Round2 | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “holds after round1” ध्वज लगा हुआ है या count of paths in round2 0 से अधिक है। | _TRUE when the ancestry holds by the end of the second round: every line of up to 4 links. TRUE or not known, never FALSE._ |
| Count of Paths in Round3 | Ancestry से संबंधित “ancestry paths” पर कुल “fires in round3 unit”। | _Paths that conclude this ancestry in the third round._ |
| Holds After Round3 | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “holds after round2” ध्वज लगा हुआ है या count of paths in round3 0 से अधिक है। | _TRUE when the ancestry holds by the end of the third round: every line of up to 8 links. TRUE or not known, never FALSE._ |
| Holds | तब सत्य, जब “holds after round3” ध्वज लगा हुआ है। | _Her fact isAncestorOf: TRUE when stated, or concluded by the Subproperty or the Transitive rule. TRUE or not known, never FALSE._ |
| Is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when the ancestry holds and nobody stated it._ |
| Is Concluded From Parenthood | तब सत्य, जब निम्नलिखित सभी सही हैं: “concluded” ध्वज लगा हुआ है और “follows from parenthood” ध्वज लगा हुआ है। | _A conclusion of the Subproperty rule: the ancestor is the descendant's parent._ |
| Is Concluded Through Others | तब सत्य, जब निम्नलिखित सभी सही हैं: “concluded” ध्वज लगा हुआ है और “follows from parenthood” ध्वज लगा हुआ नहीं है। | _A conclusion of the Transitive rule: an ancestor of an ancestor._ |
| Count of Pending Paths | Ancestry से संबंधित “ancestry paths” पर कुल “pending unit”। | _Paths whose two halves hold while this ancestry does not: what a further round would conclude._ |
| Is Pending | तब सत्य, जब count of pending paths 0 से अधिक है। | _True when the Transitive rule concludes this ancestry and three rounds did not reach it._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Pair Number | Is Stated | Ancestor Label ƒ | Descendant Label ƒ | Subproperty is on ƒ | Ancestor is Defined ƒ | Pair Key ƒ | Holding Parenthood Count ƒ | Follows From Parenthood ƒ | Holds Directly ƒ | Count of Paths in Round1 ƒ | Holds After Round1 ƒ | Count of Paths in Round2 ƒ | Holds After Round2 ƒ | Count of Paths in Round3 ƒ | Holds After Round3 ƒ | Holds ƒ | Is Concluded ƒ | Is Concluded From Parenthood ƒ | Is Concluded Through Others ƒ | Count of Pending Paths ƒ | Is Pending ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Stan | 2 | false | Randy | Stan | false | false | Randy\|Stan | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Sharon | 3 | false | Randy | Sharon | false | false | Randy\|Sharon | 0 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |
| Randy is ancestor of Shelly | 4 | false | Randy | Shelly | false | false | Randy\|Shelly | 1 | false | — | 0 | — | 0 | — | 0 | — | — | — | — | — | 0 | false |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Ancestry Path** | Her Transitive rule (an ancestor of an ancestor is an ancestor), as rows: two ancestries that meet in the middle are a candidate for the ancestry they make up. Each round reads what held after the round before, so the reach doubles: two links after the first, four after the second, up to 8 after the third. A path whose halves hold while its whole does not is pending, and Reasoning counts those. | — |
| Name | ancestor label, उसके बाद “ is ancestor of ”, उसके बाद descendant label, उसके बाद “ through ”, उसके बाद middle label के रूप में गणना किया जाता है। | _The path in words._ |
| Reasoning | एक परिभाषित विशेषता। | _The world this row belongs to._ |
| Upper | एक परिभाषित विशेषता। | _The ancestry nearer the ancestor: from the ancestor to the one in the middle._ |
| Lower | एक परिभाषित विशेषता। | _The ancestry nearer the descendant: from the one in the middle to the descendant._ |
| Whole | एक परिभाषित विशेषता। | _The ancestry the two make up: from the upper one's ancestor to the lower one's descendant._ |
| Path Number | एक परिभाषित विशेषता। | _A number of its own for each candidate._ |
| Ancestor Label | लिंक किए गए “upper” से लिया जाता है। | _The ancestor's name._ |
| Middle Label | ancestry path के “upper” का “descendant label”। | _The name of the one in the middle._ |
| Descendant Label | लिंक किए गए “lower” से लिया जाता है। | _The descendant's name._ |
| Transitive is on | तब सत्य, जब ancestry path के “reasoning” का “on” है। | _The Transitive rule's switch._ |
| Upper Holds Directly | तब सत्य, जब ancestry path के “upper” का “holds directly” है। | _Whether the upper ancestry holds before the first round._ |
| Lower Holds Directly | तब सत्य, जब ancestry path के “lower” का “holds directly” है। | _Whether the lower ancestry holds before the first round._ |
| Upper Holds After Round1 | तब सत्य, जब ancestry path के “upper” का “holds after round1” है। | _Whether the upper ancestry holds after the first round._ |
| Lower Holds After Round1 | तब सत्य, जब ancestry path के “lower” का “holds after round1” है। | _Whether the lower ancestry holds after the first round._ |
| Upper Holds After Round2 | तब सत्य, जब ancestry path के “upper” का “holds after round2” है। | _Whether the upper ancestry holds after the second round._ |
| Lower Holds After Round2 | तब सत्य, जब ancestry path के “lower” का “holds after round2” है। | _Whether the lower ancestry holds after the second round._ |
| Upper Holds | तब सत्य, जब ancestry path के “upper” का “holds” है। | _Whether the upper ancestry holds._ |
| Lower Holds | तब सत्य, जब ancestry path के “lower” का “holds” है। | _Whether the lower ancestry holds._ |
| Whole Holds | तब सत्य, जब ancestry path के “whole” का “holds” है। | _Whether the ancestry the two make up holds._ |
| Fires in Round1 Unit | प्राथमिकता से निर्धारित: 1, यदि निम्नलिखित सभी सही हैं: “transitive is on” ध्वज लगा हुआ है, “upper holds directly” ध्वज लगा हुआ है और “lower holds directly” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _1 when the Transitive rule is on and both halves hold going into the first round._ |
| Fires in Round2 Unit | प्राथमिकता से निर्धारित: 1, यदि निम्नलिखित सभी सही हैं: “transitive is on” ध्वज लगा हुआ है, “upper holds after round1” ध्वज लगा हुआ है और “lower holds after round1” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _1 when the Transitive rule is on and both halves hold going into the second round._ |
| Fires in Round3 Unit | प्राथमिकता से निर्धारित: 1, यदि निम्नलिखित सभी सही हैं: “transitive is on” ध्वज लगा हुआ है, “upper holds after round2” ध्वज लगा हुआ है और “lower holds after round2” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _1 when the Transitive rule is on and both halves hold going into the third round._ |
| Pending Unit | प्राथमिकता से निर्धारित: 1, यदि निम्नलिखित सभी सही हैं: “transitive is on” ध्वज लगा हुआ है, “upper holds” ध्वज लगा हुआ है, “lower holds” ध्वज लगा हुआ है और “whole holds” ध्वज लगा हुआ नहीं है; अन्य सभी स्थितियों में, 0। | _1 when the Transitive rule is on and both halves hold, and the whole does not: three rounds were not enough to reach it._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Path Number | Ancestor Label ƒ | Middle Label ƒ | Descendant Label ƒ | Transitive is on ƒ | Upper Holds Directly ƒ | Lower Holds Directly ƒ | Upper Holds After Round1 ƒ | Lower Holds After Round1 ƒ | Upper Holds After Round2 ƒ | Lower Holds After Round2 ƒ | Upper Holds ƒ | Lower Holds ƒ | Whole Holds ƒ | Fires in Round1 Unit ƒ | Fires in Round2 Unit ƒ | Fires in Round3 Unit ƒ | Pending Unit ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy is ancestor of Sharon through Stan | 7 | Randy | Stan | Sharon | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Shelly through Stan | 8 | Randy | Stan | Shelly | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |
| Randy is ancestor of Kyle through Stan | 9 | Randy | Stan | Kyle | false | — | — | — | — | — | — | — | — | — | 0 | 0 | 0 | 0 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Grade Level Record** | Every grade level stated for an individual, kept when a later one replaces it: her page keeps one current grade. Which one is in effect is time (which was stated last); a record can also be switched off. | — |
| Name | individual label, उसके बाद “ has grade level ”, उसके बाद grade level के रूप में गणना किया जाता है। | _The stated fact in words._ |
| Reasoning | एक परिभाषित विशेषता। | _The world this row belongs to._ |
| Individual | एक परिभाषित विशेषता। | _Whose record this is._ |
| Individual Label | लिंक किए गए “individual” से लिया जाता है। | _The individual's name._ |
| Grade Level | एक परिभाषित विशेषता। | _The value stated._ |
| Stated Seq | एक परिभाषित विशेषता। | _When it was stated: a later statement has a higher number._ |
| Is on | तब सत्य, जब एक खाली स्ट्रिंग। | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | grade level record के “individual” का “latest grade level seq”। | _When the individual's latest record of this kind was stated._ |
| Is Current | तब सत्य, जब निम्नलिखित सभी सही हैं: “on” ध्वज लगा हुआ है और stated seq individual latest seq है। | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Individual Label ƒ | Grade Level | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has grade level 4 | Stan | 4 | 8 | true | 8 | true |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Role Record** | Every role stated for an individual; the latest one stated is in effect, like a grade level. | — |
| Name | individual label, उसके बाद “ has role ”, उसके बाद role के रूप में गणना किया जाता है। | _The stated fact in words._ |
| Reasoning | एक परिभाषित विशेषता। | _The world this row belongs to._ |
| Individual | एक परिभाषित विशेषता। | _Whose record this is._ |
| Individual Label | लिंक किए गए “individual” से लिया जाता है। | _The individual's name._ |
| Role | एक परिभाषित विशेषता। | _The value stated._ |
| Stated Seq | एक परिभाषित विशेषता। | _When it was stated: a later statement has a higher number._ |
| Is on | तब सत्य, जब एक खाली स्ट्रिंग। | _The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself._ |
| Individual Latest Seq | role record के “individual” का “latest role seq”। | _When the individual's latest record of this kind was stated._ |
| Is Current | तब सत्य, जब निम्नलिखित सभी सही हैं: “on” ध्वज लगा हुआ है और stated seq individual latest seq है। | _This is the record in effect: the latest one stated, and switched on._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Individual Label ƒ | Role | Stated Seq | Is on | Individual Latest Seq ƒ | Is Current ƒ |
|---|---|---|---|---|---|---|
| Stan has role Student | Stan | Student | 9 | true | 9 | true |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Other Fact** | Stated facts of her ontology that this model has no table or column for: a property nobody has modelled yet, a second age, a fact about a class. They are carried word for word, counted as stated, and go back to her ontology unchanged; no rule here reads them. Give a property a column or a table (and a FactPatterns row) and its facts move there. | — |
| Name | subject, उसके बाद एक रिक्त स्थान, उसके बाद property, उसके बाद एक रिक्त स्थान, उसके बाद object text के रूप में गणना किया जाता है। | _The stated fact, in her ontology's own terms._ |
| Reasoning | एक परिभाषित विशेषता। | _The world this row belongs to._ |
| Subject | एक परिभाषित विशेषता। | _The subject's key in her ontology._ |
| Property | एक परिभाषित विशेषता। | _The property's key in her ontology._ |
| Object Text | एक परिभाषित विशेषता। | _The object's key, or the value._ |
| Stated Seq | एक परिभाषित विशेषता। | _When it was stated._ |
| Symmetric is on | तब सत्य, जब other fact के “reasoning” का “on” है। | _The Symmetric rule's switch._ |
| Property is Symmetric | तब सत्य, जब other fact के “property” का “symmetric” है। | _Whether the fact's property is symmetric._ |
| Property is Individual | तब सत्य, जब other fact के “property” का “individual” है। | _Whether the fact's property takes individuals as its values (a link) and not a text or a number._ |
| Pair Key | property, उसके बाद “|”, उसके बाद subject, उसके बाद “|”, उसके बाद object text के रूप में गणना किया जाता है। | _The fact as one text: its property, its subject and its object._ |
| Reverse Key | property, उसके बाद “|”, उसके बाद object text, उसके बाद “|”, उसके बाद subject के रूप में गणना किया जाता है। | _The same fact read from the other end._ |
| Reverse Stated Count | Other fact से संबंधित “other facts” की संख्या। | _Facts stating the same link from the other end._ |
| Reverse is Stated | तब सत्य, जब reverse stated count 0 से अधिक है। | _The other end states it too._ |
| Mirror is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “symmetric is on” ध्वज लगा हुआ है, “property is symmetric” ध्वज लगा हुआ है, “property is individual” ध्वज लगा हुआ है और “reverse is stated” ध्वज लगा हुआ नहीं है। | _The mirrored fact is a conclusion: the property is a symmetric link, the Symmetric rule is on and the other end did not state it._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Subject | Property | Object Text | Stated Seq | Symmetric is on ƒ | Property is Symmetric ƒ | Property is Individual ƒ | Pair Key ƒ | Reverse Key ƒ | Reverse Stated Count ƒ | Reverse is Stated ƒ | Mirror is Concluded ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Shelly isJuggler true | Shelly | isJuggler | true | 13 | true | false | — | isJuggler\|Shelly\|true | isJuggler\|true\|Shelly | 0 | false | — |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Other Property** | Her properties that no FactPatterns row gives a table or a column: a property added in her ontology or its concept form (favoriteColor, say). Each is a row here, as her Properties table has it, so this model can say whatever her ontology can; the values stated with it are OtherFacts. The rows follow her ontology (it is where a property is added, renamed or removed). Give a property a column or a table and a FactPatterns row, and it leaves this table. | — |
| Name | उसके “label” के समान। | _The property, as the page words it._ |
| Reasoning | एक परिभाषित विशेषता। | _The world this row belongs to._ |
| Label | एक परिभाषित विशेषता। | _How the page words the property._ |
| Property Kind | एक परिभाषित विशेषता। | _datatype (its value is a value, such as a colour) or object (its value is another individual)._ |
| Datatype | एक परिभाषित विशेषता। | _The kind of value a datatype property takes, as her ontology says it (xsd:string)._ |
| Domain Class | एक परिभाषित विशेषता। | _The class of what the property is about, if her ontology says one._ |
| Range Class | एक परिभाषित विशेषता। | _The class of the individual an object property points at, if her ontology says one._ |
| Has One Current Value | तब सत्य, जब एक खाली स्ट्रिंग। | _Her ontology keeps one current value of the property per individual._ |
| Is Symmetric | तब सत्य, जब एक खाली स्ट्रिंग। | _Whether the property is symmetric in her ontology: with the Symmetric rule on, a fact stated one way is concluded the other (OtherFacts MirrorIsConcluded)._ |
| Sort Order | एक परिभाषित विशेषता। | _Position among her properties._ |
| Value is Individual | तब सत्य, जब property kind “object” है। | _Its values are individuals of the town (an object property), not values such as a colour._ |
| Count of Stated Facts | Other property से संबंधित “other facts” की संख्या। | _Stated facts that use the property._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Label | Property Kind | Datatype | Domain Class | Range Class | Has One Current Value | Is Symmetric | Sort Order | Value is Individual ƒ | Count of Stated Facts ƒ |
|---|---|---|---|---|---|---|---|---|---|---|
| has favorite color | has favorite color | datatype | xsd:string | Person | — | true | false | 12 | — | 0 |
| has address | has address | datatype | xsd:string | Person | — | true | false | 13 | — | 0 |
| is juggler | is juggler | datatype | xsd:boolean | Person | — | true | false | 14 | — | 1 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Property Definition** | Each property a fact can be stated with, and whether it is part of the town's ontology now. | — |
| Name | उसके “label” के समान। | _The property, as the page words it._ |
| Reasoning | एक परिभाषित विशेषता। | _The world this row belongs to._ |
| Label | एक परिभाषित विशेषता। | _How the page words the property._ |
| Is Defined | तब सत्य, जब एक खाली स्ट्रिंग। | _The property is part of the town's ontology. Switched off, its facts are kept in her ontology but none is in effect, so the town holds none of them and the pages do not offer it._ |
| Grandparent Defined Unit | प्राथमिकता से निर्धारित: 1, यदि निम्नलिखित सभी सही हैं: “defined” ध्वज लगा हुआ है और property definition ID “isGrandparentOf” है; अन्य सभी स्थितियों में, 0। | _1 when this row is isGrandparentOf and it is in the town's ontology._ |
| Ancestor Defined Unit | प्राथमिकता से निर्धारित: 1, यदि निम्नलिखित सभी सही हैं: “defined” ध्वज लगा हुआ है और property definition ID “isAncestorOf” है; अन्य सभी स्थितियों में, 0। | _1 when this row is isAncestorOf and it is in the town's ontology._ |
| Pick Group | एक परिभाषित विशेषता। | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Sort Order | एक परिभाषित विशेषता। | _Position among her properties._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Label | Is Defined | Grandparent Defined Unit ƒ | Ancestor Defined Unit ƒ | Pick Group | Sort Order |
|---|---|---|---|---|---|---|
| is parent of | is parent of | true | 0 | 0 | family | 1 |
| is child of | is child of | true | 0 | 0 | family | 2 |
| is spouse of | is spouse of | true | 0 | 0 | family | 3 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Pick Group** | The groups the town's pop-up sorts its picks into (a relationship, a rule and a defined class each belong to one, by their PickGroup): a new group is a row. A pick with no group (a property an AI just added) lands in Other. | — |
| Name | उसके “label” के समान। | _The group, as the page words it._ |
| Label | एक परिभाषित विशेषता। | _How the pop-up words the group._ |
| Description | एक परिभाषित विशेषता। | _What the group is about, in plain words: the hover over its heading._ |
| Sort Order | एक परिभाषित विशेषता। | _Position of the group in the pop-up._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Family | Family | Who is whose: parents, children, spouses, and what follows down the generations. | 1 |
| Friends and siblings | Friends and siblings | Links that hold both ways: who plays with whom, who fights whom. | 2 |
| School | School | Who attends where, what that makes somebody (a Student) and somewhere (a School), and what a school is that the town works out. | 3 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Pick Link** | Connections between picks that no axiom column states (a class the closed world defines, the classes a rule produces); the others are read from ERBTables axioms and ERBFields OWL definitions, never stored here. | — |
| Name | उसके “pick link ID” के समान। | _The connection's key._ |
| From Pick | एक परिभाषित विशेषता। | _A FactPatterns id (rule:domain, defined:isA:BigSchool), a PropertyDefinitions id (attends) or a class name (Student, School)._ |
| Relation | एक परिभाषित विशेषता। | _produces (a rule makes a class), reads (a class reads another class), counts (a class counts the rows of a relationship), needs (it cannot work without the other: ticking it switches the other on)._ |
| To Pick | एक परिभाषित विशेषता। | _The other end of the connection._ |
| Is Required | तब सत्य, जब एक खाली स्ट्रिंग। | _True when FromPick cannot work without ToPick: ticking FromPick switches ToPick on, and ToPick cannot be switched off while FromPick is on._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | From Pick | Relation | To Pick | Is Required |
|---|---|---|---|---|
| rule:domain\|produces\|Student | rule:domain | produces | Student | false |
| rule:domain\|produces\|School | rule:domain | produces | School | false |
| defined:isA:EmptyBuilding\|counts\|attends | defined:isA:EmptyBuilding | counts | attends | true |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Street Feature** | Everything the street can draw, one row each; whether it does now is the field of the one world row the row's SwitchField names. The street shows what it is given: it knows how to draw friends playing, a juggler, siblings fighting, a favorite color, an address, a student's cap, a big school with its bus, an empty school, and nothing of what gives somebody a sibling or makes them a juggler. A row switched off makes the street skip that drawing (the town still holds the fact), so the street can be shown with few of its features or all. The switches are the town's: an unsaved change, part of every version, and a template or a reset brings version 1's. | — |
| Name | उसके “label” के समान। | _The drawing, as the page words it._ |
| Reasoning | एक परिभाषित विशेषता। | _The world this row belongs to._ |
| Label | एक परिभाषित विशेषता। | _How the page words the drawing._ |
| Description | एक परिभाषित विशेषता। | _What the street draws, in plain words, and which fact of the town it reads: the hover over the drawing's switch._ |
| Street Feature Group | एक परिभाषित विशेषता। | _The heading this feature is listed under in the street's settings (a StreetFeatureGroups row). Blank: listed under Other._ |
| Switch Field | एक परिभाषित विशेषता। | _The field of the one world row (Reasoning, and the ontology's Graphs row field of the same name) that says whether the street draws this feature. A feature is off only when that field is false._ |
| Sort Order | एक परिभाषित विशेषता। | _Position in the list._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Label | Description | Switch Field | Sort Order |
|---|---|---|---|---|
| Friends play at the park | Friends play at the park | Friends (is friend of, both ways) go to the park every afternoon, school or not, and play there together until it is time to go home. Reads the Friendships. | StreetFriendsPlayIsOn | 1 |
| A juggler juggles | A juggler juggles | Whoever is a juggler (is juggler: true) goes to the spot beside the park in a clown hat and juggles three balls, and ignores their friends. Off, they are a person like any other and play with their friends. | StreetJugglerIsOn | 2 |
| Siblings fight at night | Siblings fight at night | Two people of whom is sibling of is said (from either end) who live in one house fight each night: they shake in a cloud of dust and stars. Reads is sibling of. | StreetSiblingFightsIsOn | 3 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Street Feature Group** | The headings the street's settings group its features under. A catalog: which features are on is said by the world row (each feature's SwitchField). | — |
| Name | उसके “label” के समान। | _The group's name._ |
| Label | एक परिभाषित विशेषता। | _The group's heading in the street's settings._ |
| Description | एक परिभाषित विशेषता। | _What the group's features have in common: the hover of its heading._ |
| Sort Order | एक परिभाषित विशेषता। | _Order of the groups in the street's settings._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Label | Description | Sort Order |
|---|---|---|---|
| Out and about | Out and about | What people do on the street: play, juggle, fight. | 1 |
| Who they are | Who they are | What a person's picture and house say about them: a color, an address, a cap. | 2 |
| Schools | Schools | Whether children go to school, and how schools are drawn: big, with a bus, or empty. | 3 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Fact Pattern** | Where each kind of fact of her ontology lives in this model, and where each of her conclusions shows. This is the contract the two rulebooks are kept level by: tools/ontology-to-sdlaf.mjs fills this model's rows from her stated facts, tools/sdlaf-to-ontology.mjs states this model's rows as her facts, and a test holds the two to the same conclusions. Kinds: things (the table of individuals: its Label, SortOrder and Portrait are the thing's), portraits (the pictures, the same rows in both), class (an asserted class is a yes/no column), attribute (a value is a column), record (each statement is a row, the latest in effect), link (a row between two individuals; a flag when one table holds two properties, and when the table's rows are candidates: the flag then says which candidate is stated), other (carried word for word), properties (her properties no pattern names, as rows, so the model can say whatever her ontology can: its ObjectField words the property, its FlagField says its values are individuals), pairs (candidate rows: every ordered pair of another table's rows; with StartField and EndField, only two rows that meet, the first one's end being the second one's start; with WholeField, only where the source table has the row running from the first one's start to the second one's end, which the candidate then links to), lineage (the link the family tree is drawn by: its subject stands a generation above its object), conclusion and contradiction (the computed flag that says so), pending (a count of conclusions the rounds did not reach), switch (a rule's switch), total (a count of the whole town), setting (a value of the world row the rules read; ObjectField names the field, which the ontology's world row has under the same name), street (a setting of the street's picture, held the same way), features (the catalog of what the street can draw: its FlagField names the column that holds each row's switch, a field of the world row), featureGroups, groups and pickLinks (the catalogs the pages group and relate the picks by), defined (a class the model works out; SwitchField is its switch on the world row), definitions (her properties as rows). A conclusion or a contradiction also names the rule that answers for it and the count that rolls it up. | — |
| Name | उसके “fact pattern ID” के समान। | _The pattern's key._ |
| Kind | एक परिभाषित विशेषता। | _things, portraits, class, attribute, record, link, other, properties, definitions, pairs, lineage, conclusion, contradiction, defined, pending, switch, total, setting, street, features, featureGroups, groups or pickLinks._ |
| Property | एक परिभाषित विशेषता। | _Her property (or, for a switch, her rule; for a contradiction, the two properties that exclude each other)._ |
| Object Class | एक परिभाषित विशेषता। | _For isA: the class._ |
| Wording | एक परिभाषित विशेषता। | _The fact in words, between subject and object._ |
| Inverse Wording | एक परिभाषित विशेषता। | _How the fact reads from its object's side, for a card that lists it there (South Park Elementary: is attended by Stan). Blank: the object's card does not list it._ |
| Table Name | एक परिभाषित विशेषता। | _The table of this model that holds it._ |
| Subject Field | एक परिभाषित विशेषता। | _The field holding the fact's subject. Blank: the row itself is the subject._ |
| Object Field | एक परिभाषित विशेषता। | _The field holding the fact's object or value._ |
| Flag Field | एक परिभाषित विशेषता। | _The yes/no field that says the fact is stated (class, link), switched on (record), concluded (conclusion) or contradicted (contradiction). Blank on a link: a row is a stated fact. On the features row: the column of the catalog that names each feature's switch, a field of the world row._ |
| In Effect Field | एक परिभाषित विशेषता। | _For a record: the yes/no field that says this is the one in effect._ |
| Seq Field | एक परिभाषित विशेषता। | _The field holding when it was stated (record, other), or the candidate's number (pairs)._ |
| Property Field | एक परिभाषित विशेषता। | _For other facts: the field holding her property._ |
| Source Table | एक परिभाषित विशेषता। | _For pairs: the table whose rows are paired._ |
| Start Field | एक परिभाषित विशेषता। | _For pairs of rows that meet: the source table's field where a row starts._ |
| End Field | एक परिभाषित विशेषता। | _For pairs of rows that meet: the source table's field where a row ends. Two rows are paired when the first one's end is the second one's start._ |
| Whole Field | एक परिभाषित विशेषता। | _For pairs of rows that meet: the field of this table that links to the source row running from the first one's start to the second one's end. Where the source table has no such row there is no candidate._ |
| Rule | एक परिभाषित विशेषता। | _For a conclusion or a contradiction: her rule that answers for it (the Property of that rule's switch)._ |
| Count Field | एक परिभाषित विशेषता। | _For a conclusion or a contradiction: the field of Reasoning that counts it._ |
| Badge | एक परिभाषित विशेषता। | _For a class (kind class or defined): the badge an individual wears on the town's graph beside a stop while the class holds of them, as the street draws it: student (a graduation cap), bus (goes to a big school: the bus takes them), big (a big school's BIG sign), empty (an empty building's EMPTY sign). Blank: no badge._ |
| Switch Field | एक परिभाषित विशेषता। | _For a defined class: the field of the one world row (the switch rows' TableName) that switches the class on and off; the town's pop-up draws it as the class's checkbox, like a rule's._ |
| Axiom Column | एक परिभाषित विशेषता। | _For a switch (a rule): the column of ERBTables or ERBFields the rule reads (InverseLabel, IsSymmetric, ChainOf, DomainClass, RangeClass, DisjointWith, SubPropertyOf, IsTransitive, SubClassOf), so a page can say which relationships a rule touches and which rules touch a relationship, from rows._ |
| Is Required | तब सत्य, जब एक खाली स्ट्रिंग। | _For a switch (a rule): a relationship whose axiom this rule's AxiomColumn reads is incomplete without the rule (Inverse: a child link without its parent link; Symmetric: a friend link only one way). Ticking such a relationship switches the rule on with it; a rule that only enriches (Subproperty, Transitive...) is not required._ |
| Rule Glyph | एक परिभाषित विशेषता। | _For a switch (a rule): the one character drawn in front of the rule's line in the town's panel (⇄ inverse, ↔ symmetric, ⊂ subproperty, ∘ chain, ⊥ disjoint, ⁺ transitive, ⊑ subclass, ⇥ domain and range). A rule an AI adds names its own._ |
| Pick Group | एक परिभाषित विशेषता। | _The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other._ |
| Is Addition | तब सत्य, जब एक खाली स्ट्रिंग। | _For a switch: TRUE for a rule this rebuild added. Her page has the five where it is FALSE._ |
| Sort Order | एक परिभाषित विशेषता। | _Order of the patterns._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Kind | Property | Object Class | Wording | Inverse Wording | Table Name | Subject Field | Object Field | Flag Field | In Effect Field | Seq Field | Property Field | Source Table | Start Field | End Field | Whole Field | Rule | Count Field | Badge | Switch Field | Axiom Column | Is Required | Rule Glyph | Pick Group | Is Addition | Sort Order |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| individuals | things | — | — | — | — | Individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 1 |
| portraits | portraits | — | — | — | — | Portraits | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 2 |
| isA:Person | class | isA | Person | is a | — | Individuals | — | — | IsAssertedPerson | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | 3 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Page Text** | The wording of this model's own pages in the South Park app (headings, button labels, hints). A page shows no word that is not a row here or a name in this rulebook. | — |
| Name | उसके “page text ID” के समान। | _The text's key._ |
| Text | एक परिभाषित विशेषता। | _The words._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Text |
|---|---|
| title | South Park, from the other side of the coin |
| lede | The same town as Talisman's explainer, said only as what it is: people, parenthoods, marriages, friendships and enrollments, as a rulebook. Each of her rules is a field, and everything that follows about each person is computed. Change anything here and her explainer, on the other side of the coin, changes with it. |
| engine-label | Computed by |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **ERB Table** | The Schema module's row per table, with what each table is in the ontology: the town model says here how rulebook-to-ontology reads it (as her ontology's classes, properties and facts). | — |
| Table Name | एक परिभाषित विशेषता। | _The table this row is about._ |
| Ontology Role | एक परिभाषित विशेषता। | _What the table is in the ontology: class, individuals, relationship, records, property or none (rulebook-to-ontology)._ |
| Pick Kind | एक परिभाषित विशेषता। | _What this table is in the town's pop-up: relationship (a link between two individuals) or values (a property with a value, the one stated last current). Blank: not a pick._ |
| Ontology Label | एक परिभाषित विशेषता। | _The class or property the table is in the ontology, and so its IRI._ |
| Subject Field | एक परिभाषित विशेषता। | _For a relationship or records table: the field naming who the fact is about._ |
| Object Field | एक परिभाषित विशेषता। | _For a relationship table: the field naming the other individual._ |
| Value Field | एक परिभाषित विशेषता। | _For a records table: the field holding the value._ |
| Stated Field | एक परिभाषित विशेषता। | _A yes/no field: a row is a stated fact only when it is TRUE._ |
| Current by | एक परिभाषित विशेषता। | _A records table's stored field that orders a subject's records: of the rows switched on, only each subject's greatest is in effect, so a value that was replaced is not stated in the ontology._ |
| Inverse Label | एक परिभाषित विशेषता। | _The property read from the other end (owl:inverseOf)._ |
| Inverse Stated Field | एक परिभाषित विशेषता। | _A yes/no field: the row is stated as the inverse property when it is TRUE._ |
| Is Symmetric | तब सत्य, जब एक खाली स्ट्रिंग। | _The relationship holds both ways (owl:SymmetricProperty)._ |
| Is Transitive | तब सत्य, जब एक खाली स्ट्रिंग। | _The relationship carries through (owl:TransitiveProperty)._ |
| Sub Property of | एक परिभाषित विशेषता। | _The broader property (rdfs:subPropertyOf)._ |
| Disjoint With | एक परिभाषित विशेषता। | _A property that never links the same pair (owl:propertyDisjointWith)._ |
| Chain of | एक परिभाषित विशेषता। | _The two properties whose chain gives this one (owl:propertyChainAxiom), comma-separated._ |
| Domain Class | एक परिभाषित विशेषता। | _The class of what the property is said of (rdfs:domain)._ |
| Range Class | एक परिभाषित विशेषता। | _The class of what the property links to (rdfs:range)._ |
| Is Irreflexive | तब सत्य, जब एक खाली स्ट्रिंग। | _rulebook-to-ontology column IsIrreflexive._ |
| Is Asymmetric | तब सत्य, जब एक खाली स्ट्रिंग। | _rulebook-to-ontology column IsAsymmetric._ |
| Rows are Distinct | तब सत्य, जब एक खाली स्ट्रिंग। | _rulebook-to-ontology column RowsAreDistinct._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Table Name | Ontology Role | Pick Kind | Ontology Label | Subject Field | Object Field | Value Field | Stated Field | Current by | Inverse Label | Inverse Stated Field | Is Symmetric | Is Transitive | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class | Is Irreflexive | Is Asymmetric | Rows are Distinct |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Parenthoods | relationship | relationship | isParentOf | Parent | Child | — | IsStatedAsParentOf | — | isChildOf | IsStatedAsChildOf | — | — | isAncestorOf | isSpouseOf | — | — | — | true | true | — |
| Marriages | relationship | relationship | isSpouseOf | PartnerA | PartnerB | — | — | — | — | — | true | — | — | — | — | — | — | true | — | — |

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **ERB Field** | The Schema module's row per field, with what each field is in the ontology, where the structure does not say it. | — |
| ERB Table | एक परिभाषित विशेषता। | _The table of the field._ |
| Field Name | एक परिभाषित विशेषता। | _The field this row is about._ |
| Ontology Role | एक परिभाषित विशेषता। | _What the field is in the ontology: property, type, label, seeAlso or none (rulebook-to-ontology)._ |
| Pick Kind | एक परिभाषित विशेषता। | _What this field is in the town's pop-up, when it is one of the things a reader can pick: rule (the switch of one of her rules or ours), defined (a class the town works out: a calculated field with its OWL definition on this row), or setting (a value the rules read). Blank: not a pick. The pop-up's picks are these rows and the ERBTables rows with a PickKind, never a list in code._ |
| Ontology Note | एक परिभाषित विशेषता। | _For a defined field the OWL does not carry: why, in one sentence. Shown in the field's hover._ |
| Ontology Label | एक परिभाषित विशेषता। | _The property the field is in the ontology, and so its IRI._ |
| Type of | एक परिभाषित विशेषता। | _For a type field: the class a TRUE value says the individual belongs to._ |
| Value Field | एक परिभाषित विशेषता। | _For a seeAlso link: the field of the linked row holding the page._ |
| Sub Class of | एक परिभाषित विशेषता। | _For a type field: the class its class is a kind of (rdfs:subClassOf)._ |
| Intersection of | एक परिभाषित विशेषता। | _rulebook-to-ontology column IntersectionOf._ |
| On Property | एक परिभाषित विशेषता। | _rulebook-to-ontology column OnProperty._ |
| On Inverse | तब सत्य, जब एक खाली स्ट्रिंग। | _rulebook-to-ontology column OnInverse._ |
| Has Value | एक परिभाषित विशेषता। | _rulebook-to-ontology column HasValue._ |
| Some Values From | एक परिभाषित विशेषता। | _rulebook-to-ontology column SomeValuesFrom._ |
| Min Count From | एक परिभाषित विशेषता। | _rulebook-to-ontology column MinCountFrom: at least the number in this stored field of a one-row settings table (written in OWL as at least that number)._ |
| On Class | एक परिभाषित विशेषता। | _rulebook-to-ontology column OnClass._ |
| Disjoint Classes | एक परिभाषित विशेषता। | _rulebook-to-ontology column DisjointClasses: classes this field's class shares no member with._ |
| Include | तब सत्य, जब एक खाली स्ट्रिंग। | _Whether the field is conceptual: part of the town as an ontology, and so in the OWL and every export. A field with no row here, or whose row does not say TRUE, is administrative (a label for the page, a count for a card, the scaffolding of a rule) and is left out._ |

<details open>
<summary>उदाहरण डेटा</summary>

| ERB Table | Field Name | Ontology Role | Pick Kind | Ontology Note | Ontology Label | Type of | Value Field | Sub Class of | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count From | On Class | Disjoint Classes | Include |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | true |
| Individuals | IsAssertedPerson | type | — | — | — | Person | — | — | — | — | — | — | — | — | — | School | true |
| Individuals | IsAssertedSchool | type | — | — | — | School | — | — | — | — | — | — | — | — | — | — | true |

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | एक परिभाषित विशेषता। | _The vocabulary's name._ |
| Namespace | एक परिभाषित विशेषता। | _The IRI every term of the vocabulary starts with._ |
| Homepage | एक परिभाषित विशेषता। | _Where the vocabulary is described._ |
| Sort Order | एक परिभाषित विशेषता। | _Position in the list._ |
| Omits Ontology Header | तब सत्य, जब एक खाली स्ट्रिंग। | _TRUE when the vocabulary's published model has no owl:Ontology header, so the town's copy of it (rulebook-to-ontology -p profile=exact-source) has none either._ |
| Omits Labels | तब सत्य, जब एक खाली स्ट्रिंग। | _TRUE when the published model gives its terms no rdfs:label, so the town's copy of it gives none._ |
| Omits Individual Declarations | तब सत्य, जब एक खाली स्ट्रिंग। | _TRUE when the published model types its individuals by their class without declaring them owl:NamedIndividual, so the town's copy declares none._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Label | Namespace | Homepage | Sort Order | Omits Ontology Header | Omits Labels | Omits Individual Declarations |
|---|---|---|---|---|---|---|
| Jessica Talisman's explainer model | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/ | 1 | true | true | true |
| Schema.org | https://schema.org/ | https://schema.org/ | 2 | false | false | false |
| FOAF (Friend of a Friend) | http://xmlns.com/foaf/0.1/ | http://xmlns.com/foaf/spec/ | 3 | false | false | false |

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | एक परिभाषित विशेषता। | _The class or individual of the ontology this links, by its name in the ontology (a class is a type field's TypeOf; an individual an Individuals row)._ |
| Property | एक परिभाषित विशेषता। | _The property of the ontology this links, by its name in the ontology (a relationship table's or a field's OntologyLabel)._ |
| Relation | एक परिभाषित विशेषता। | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | एक परिभाषित विशेषता। | _The outside vocabulary._ |
| Local Name | एक परिभाषित विशेषता। | _The outside term's name within its vocabulary._ |
| Sort Order | एक परिभाषित विशेषता। | _Position in the list._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Thing | Property | Relation | Local Name | Sort Order |
|---|---|---|---|---|
| Person | — | is | Person | 1 |
| School | — | is | School | 2 |
| Stan | — | is | Stan | 3 |

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **World Case** | Cases that show the town read in the open world (OWL 2 RL) and in the closed world (SHACL over the rows in hand), each on a copy of the town with its Edits made. | — |
| Title | एक परिभाषित विशेषता। | _The case in a few words._ |
| Question | एक परिभाषित विशेषता। | _What is asked of the town._ |
| Edits | एक परिभाषित विशेषता। | _The change made to a copy of the town before both readings are taken, as JSON: [{op: insert \| patch \| remove, table, key, values}]. Empty: the town as it is._ |
| Open World Says | एक परिभाषित विशेषता। | _What the open-world reading (OWL 2 RL over the town as an ontology) answers, in plain words._ |
| Closed World Says | एक परिभाषित विशेषता। | _What the closed-world reading (SHACL, or a query over the rows in hand) answers, in plain words._ |
| Lesson | एक परिभाषित विशेषता। | _Why the two differ, or why they agree._ |
| Sort Order | एक परिभाषित विशेषता। | _The order the cases are shown in._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Title | Question | Edits | Open World Says | Closed World Says | Lesson | Sort Order |
|---|---|---|---|---|---|---|
| A school nobody said was a school | Say Stan is a Student. Is South Park Elementary, which he attends, a school? | [{"op": "patch", "table": "Individuals", "key": "Stan", "values": {"IsAssertedStudent": true}}] | Yes. attends has the range School, so whatever Stan attends is a school. | Not as stated: the shapes check that what a Student attends is a School, and nothing states it of South Park Elementary. (In the town as it is, nobody is stated to be a Student, so that check has nobody to look at: Student is concluded, from attends.) | The same range is a conclusion in the open world and a check in the closed one. After the conclusion is added, the check passes. | 1 |
| Absence is not a no | Is Kyle an only child? | — | Not known. Nothing states or concludes a sibling of Kyle, and nothing follows from a fact being absent. | Yes, of the rows in hand: Kyle has no parent row, so a count of his siblings is 0. | A count over the rows in hand answers for the data, not for the world. The ontology never turns "not stated" into "false". | 2 |
| A new grade replaces the old one | What if Stan is put in grade 6? | [{"op": "insert", "table": "GradeLevelRecords", "values": {"GradeLevelRecordId": "Stan\|hasGradeLevel\|case-6", "Individual": "Stan", "GradeLevel": 6, "StatedSeq": 999, "IsOn": true, "Reasoning": "south-park"}}] | Stan has grade 6, and his earlier grade is no longer stated: the town writes a person's latest grade only (the model says so). That choice is made when the town is written out; the reasoner itself only adds. | One current grade per person, so the check passes. | Which value is current is a policy of the data you keep, applied before anything is reasoned over. Inside the ontology nothing is ever taken back, and one current value stays a check (sh:maxCount 1), never an OWL axiom. | 3 |

</details>

## 2 तथ्य-प्रकार

- **individual** एक **portrait** का संदर्भ दे सकता है
- **parenthood** ठीक एक **individual** का संदर्भ देता है
- **marriage** ठीक एक **individual** का संदर्भ देता है
- **friendship** ठीक एक **individual** का संदर्भ देता है
- **enrollment** ठीक एक **individual** का संदर्भ देता है
- **grandparenthood** ठीक एक **parenthood** का संदर्भ देता है
- **ancestry** ठीक एक **individual** का संदर्भ देता है
- **ancestry path** ठीक एक **ancestry** का संदर्भ देता है
- **grade level record** ठीक एक **individual** का संदर्भ देता है
- **role record** ठीक एक **individual** का संदर्भ देता है
- **street feature** एक **street feature group** का संदर्भ दे सकता है
- **vocabulary link** ठीक एक **vocabulary** का संदर्भ देता है

## 3 प्रवर्तनकारी नियम

_प्रवर्तनकारी नियम बताते हैं कि व्यवसाय क्या **अनिवार्य** करता है, क्या **निषिद्ध** करता है,
या किसकी सलाह देता है (**चाहिए**)। संरचनात्मक नियम अनिवार्य फ़ील्डों और विदेशी कुंजियों से आते हैं;
अर्थगत नियम Constraints तालिका से आते हैं, जिनमें से हर एक किसी ऐसे बूलियन पर आधारित है जिसे
नियम-पुस्तिका पहले से गणना करती है (नीचे परिभाषात्मक नियमों में DR-N के रूप में संदर्भित)।_

### संरचनात्मक प्रतिबंध (स्कीमा से)

- reasoning को label, big school min size और street speed रखना, तथा यह कि वह “on” है या नहीं, यह कि वह “on” है या नहीं, यह कि वह “on” है या नहीं, यह कि वह “on” है या नहीं, यह कि वह “on” है या नहीं, यह कि वह “on” है या नहीं, यह कि वह “on” है या नहीं, यह कि वह “on” है या नहीं, यह कि वह “on” है या नहीं, यह कि वह “on” है या नहीं, यह कि वह “on” है या नहीं, यह कि वह “on” है या नहीं, यह कि वह “on” है या नहीं, यह कि वह “closed” है या नहीं, यह कि वह “on” है या नहीं, यह कि वह “on” है या नहीं, यह कि वह “on” है या नहीं, यह कि वह “on” है या नहीं, यह कि वह “on” है या नहीं, यह कि वह “on” है या नहीं, यह कि वह “on” है या नहीं और यह कि वह “on” है या नहीं दर्ज करना **अनिवार्य** है।
- portrait को display name, page, image और sort order रखना **अनिवार्य** है।
- individual को ठीक एक “reasoning” का संदर्भ देना **अनिवार्य** है।
- individual को label और sort order रखना, तथा यह कि वह “asserted person” है या नहीं, यह कि वह “asserted school” है या नहीं और यह कि वह “asserted student” है या नहीं दर्ज करना **अनिवार्य** है।
- parenthood को ठीक एक “reasoning” का संदर्भ देना **अनिवार्य** है।
- parenthood को अपने “parent” के रूप में ठीक एक “individual” का संदर्भ देना **अनिवार्य** है।
- parenthood को अपने “child” के रूप में ठीक एक “individual” का संदर्भ देना **अनिवार्य** है।
- parenthood को यह कि वह “stated as parent of” है या नहीं और यह कि वह “stated as child of” है या नहीं दर्ज करना **अनिवार्य** है।
- marriage को ठीक एक “reasoning” का संदर्भ देना **अनिवार्य** है।
- marriage को अपने “partner a” के रूप में ठीक एक “individual” का संदर्भ देना **अनिवार्य** है।
- marriage को अपने “partner b” के रूप में ठीक एक “individual” का संदर्भ देना **अनिवार्य** है।
- friendship को ठीक एक “reasoning” का संदर्भ देना **अनिवार्य** है।
- friendship को अपने “friend a” के रूप में ठीक एक “individual” का संदर्भ देना **अनिवार्य** है।
- friendship को अपने “friend b” के रूप में ठीक एक “individual” का संदर्भ देना **अनिवार्य** है।
- enrollment को ठीक एक “reasoning” का संदर्भ देना **अनिवार्य** है।
- enrollment को अपने “student” के रूप में ठीक एक “individual” का संदर्भ देना **अनिवार्य** है।
- enrollment को अपने “school” के रूप में ठीक एक “individual” का संदर्भ देना **अनिवार्य** है।
- grandparenthood को ठीक एक “reasoning” का संदर्भ देना **अनिवार्य** है।
- grandparenthood को अपने “upper link” के रूप में ठीक एक “parenthood” का संदर्भ देना **अनिवार्य** है।
- grandparenthood को अपने “lower link” के रूप में ठीक एक “parenthood” का संदर्भ देना **अनिवार्य** है।
- grandparenthood को path number रखना **अनिवार्य** है।
- ancestry को ठीक एक “reasoning” का संदर्भ देना **अनिवार्य** है।
- ancestry को अपने “ancestor” के रूप में ठीक एक “individual” का संदर्भ देना **अनिवार्य** है।
- ancestry को अपने “descendant” के रूप में ठीक एक “individual” का संदर्भ देना **अनिवार्य** है।
- ancestry को pair number रखना, तथा यह कि वह “stated” है या नहीं दर्ज करना **अनिवार्य** है।
- ancestry path को ठीक एक “reasoning” का संदर्भ देना **अनिवार्य** है।
- ancestry path को अपने “upper” के रूप में ठीक एक “ancestry” का संदर्भ देना **अनिवार्य** है।
- ancestry path को अपने “lower” के रूप में ठीक एक “ancestry” का संदर्भ देना **अनिवार्य** है।
- ancestry path को अपने “whole” के रूप में ठीक एक “ancestry” का संदर्भ देना **अनिवार्य** है।
- ancestry path को path number रखना **अनिवार्य** है।
- grade level record को ठीक एक “reasoning” का संदर्भ देना **अनिवार्य** है।
- grade level record को ठीक एक “individual” का संदर्भ देना **अनिवार्य** है।
- grade level record को grade level और stated seq रखना, तथा यह कि वह “on” है या नहीं दर्ज करना **अनिवार्य** है।
- role record को ठीक एक “reasoning” का संदर्भ देना **अनिवार्य** है।
- role record को ठीक एक “individual” का संदर्भ देना **अनिवार्य** है।
- role record को role और stated seq रखना, तथा यह कि वह “on” है या नहीं दर्ज करना **अनिवार्य** है।
- other fact को ठीक एक “reasoning” का संदर्भ देना **अनिवार्य** है।
- other fact को subject, property, object text और stated seq रखना **अनिवार्य** है।
- other property को ठीक एक “reasoning” का संदर्भ देना **अनिवार्य** है।
- other property को label, property kind और sort order रखना, तथा यह कि वह “one current value” रखता है या नहीं दर्ज करना **अनिवार्य** है।
- property definition को ठीक एक “reasoning” का संदर्भ देना **अनिवार्य** है।
- property definition को label और sort order रखना, तथा यह कि वह “defined” है या नहीं दर्ज करना **अनिवार्य** है।
- pick group को label, description और sort order रखना **अनिवार्य** है।
- pick link को from pick, relation और to pick रखना, तथा यह कि वह “required” है या नहीं दर्ज करना **अनिवार्य** है।
- street feature को ठीक एक “reasoning” का संदर्भ देना **अनिवार्य** है।
- street feature को label, description, switch field और sort order रखना **अनिवार्य** है।
- street feature group को label, description और sort order रखना **अनिवार्य** है।
- fact pattern को kind, table name और sort order रखना, तथा यह कि वह “addition” है या नहीं दर्ज करना **अनिवार्य** है।
- page text को text रखना **अनिवार्य** है।
- vocabulary को label, namespace और sort order रखना, तथा यह कि वह “omits ontology header” है या नहीं, यह कि वह “omits labels” है या नहीं और यह कि वह “omits individual declarations” है या नहीं दर्ज करना **अनिवार्य** है।
- vocabulary link को ठीक एक “vocabulary” का संदर्भ देना **अनिवार्य** है।
- vocabulary link को relation, local name और sort order रखना **अनिवार्य** है।

## 4 परिभाषात्मक नियम

_सभी कथन व्यावसायिक क्षेत्र का सत्य व्यक्त करते हैं; ये न प्रक्रियाएँ हैं, न आदेश।
"यदि और केवल यदि" के स्थान पर "केवल तभी जब" का प्रयोग किया गया है, ताकि एकतरफ़ा
अनिवार्यता को समतुल्यता न समझ लिया जाए। **⚠︎ यांत्रिक** चिह्न ऐसे नियम को दर्शाता है
जिसका निर्धारित शब्द-विन्यास सही तो है पर बोझिल — यह वैकल्पिक पुनर्लेखन का संकेत है,
कोई दोष नहीं।_

| क्रमांक | घोषणात्मक नियम |
|----|------------------|
| **DR-1 Name** | reasoning का “name” उसके “label” के समान है। |
| **DR-2 Count of People** | reasoning का “count of people” reasoning के उन “individuals” की संख्या, जो “person” हैं है। |
| **DR-3 Count of Schools** | reasoning का “count of schools” reasoning के उन “individuals” की संख्या, जो “school” हैं है। |
| **DR-4 Count of Stated Parent of** | reasoning का “count of stated parent of” reasoning के उन “parenthoods” की संख्या, जो “stated as parent of” हैं है। |
| **DR-5 Count of Stated Child of** | reasoning का “count of stated child of” reasoning के उन “parenthoods” की संख्या, जो “stated as child of” हैं है। |
| **DR-6 Count of Stated Marriages** | reasoning का “count of stated marriages” reasoning से संबंधित “marriages” की संख्या है। |
| **DR-7 Count of Stated Friendships** | reasoning का “count of stated friendships” reasoning से संबंधित “friendships” की संख्या है। |
| **DR-8 Count of Stated Enrollments** | reasoning का “count of stated enrollments” reasoning से संबंधित “enrollments” की संख्या है। |
| **DR-9 Count of Stated Individual Facts** | reasoning का “count of stated individual facts” reasoning से संबंधित “individuals” पर कुल “stated fact count” है। |
| **DR-10 Count of Current Grade Levels** | reasoning का “count of current grade levels” reasoning के उन “grade level records” की संख्या, जो “current” हैं है। |
| **DR-11 Count of Current Roles** | reasoning का “count of current roles” reasoning के उन “role records” की संख्या, जो “current” हैं है। |
| **DR-12 Count of Other Facts** | reasoning का “count of other facts” reasoning से संबंधित “other facts” की संख्या है। |
| **DR-13 Count of Stated Ancestries** | reasoning का “count of stated ancestries” reasoning के उन “ancestries” की संख्या, जो “stated” हैं है। |
| **DR-14 Count of Stated Facts** | reasoning का “count of stated facts” count of stated parent of जोड़ count of stated child of जोड़ count of stated marriages जोड़ count of stated friendships जोड़ count of stated enrollments जोड़ count of stated ancestries जोड़ count of stated individual facts जोड़ count of current grade levels जोड़ count of current roles जोड़ count of other facts के रूप में गणना किया जाता है। |
| **DR-15 Count of Child of Conclusions** | reasoning का “count of child of conclusions” reasoning के उन “parenthoods” की संख्या, जो “child of is concluded” हैं है। |
| **DR-16 Count of Parent of Conclusions** | reasoning का “count of parent of conclusions” reasoning के उन “parenthoods” की संख्या, जो “parent of is concluded” हैं है। |
| **DR-17 Count of Mirrored Marriages** | reasoning का “count of mirrored marriages” reasoning के उन “marriages” की संख्या, जो “mirror is concluded” हैं है। |
| **DR-18 Count of Mirrored Friendships** | reasoning का “count of mirrored friendships” reasoning के उन “friendships” की संख्या, जो “mirror is concluded” हैं है। |
| **DR-19 Count of Mirrored Other Facts** | reasoning का “count of mirrored other facts” reasoning के उन “other facts” की संख्या, जो “mirror is concluded” हैं है। |
| **DR-20 Count of Grandparent Conclusions** | reasoning का “count of grandparent conclusions” reasoning के उन “grandparenthoods” की संख्या, जो “concluded” हैं है। |
| **DR-21 Count of Person Conclusions** | reasoning का “count of person conclusions” reasoning के उन “individuals” की संख्या, जो “person concluded” हैं है। |
| **DR-22 Count of Student Conclusions** | reasoning का “count of student conclusions” reasoning के उन “individuals” की संख्या, जो “student concluded” हैं है। |
| **DR-23 Count of School Conclusions** | reasoning का “count of school conclusions” reasoning के उन “individuals” की संख्या, जो “school concluded” हैं है। |
| **DR-24 Count of Ancestors From Parenthoods** | reasoning का “count of ancestors from parenthoods” reasoning के उन “ancestries” की संख्या, जो “concluded from parenthood” हैं है। |
| **DR-25 Count of Ancestors Through Others** | reasoning का “count of ancestors through others” reasoning के उन “ancestries” की संख्या, जो “concluded through others” हैं है। |
| **DR-26 Count of Conclusions** | reasoning का “count of conclusions” count of child of conclusions जोड़ count of parent of conclusions जोड़ count of mirrored marriages जोड़ count of mirrored friendships जोड़ count of grandparent conclusions जोड़ count of ancestors from parenthoods जोड़ count of ancestors through others जोड़ count of person conclusions जोड़ count of student conclusions जोड़ count of school conclusions जोड़ count of mirrored other facts के रूप में गणना किया जाता है। |
| **DR-27 Count of Contradictions** | reasoning का “count of contradictions” reasoning के उन “parenthoods” की संख्या, जो “contradiction” हैं है। |
| **DR-28 Count of Person Schools** | reasoning का “count of person schools” reasoning के उन “individuals” की संख्या, जो “person and school” हैं है। |
| **DR-29 Count of Axiom Violations** | reasoning का “count of axiom violations” count of self parenthoods जोड़ count of reversed parenthoods जोड़ count of self marriages जोड़ count of self friendships जोड़ count of person schools के रूप में गणना किया जाता है। |
| **DR-30 Count of Self Friendships** | reasoning का “count of self friendships” reasoning के उन “friendships” की संख्या, जो “self link” हैं है। |
| **DR-31 Count of Self Marriages** | reasoning का “count of self marriages” reasoning के उन “marriages” की संख्या, जो “self link” हैं है। |
| **DR-32 Count of Reversed Parenthoods** | reasoning का “count of reversed parenthoods” reasoning के उन “parenthoods” की संख्या, जो “reversed” हैं है। |
| **DR-33 Count of Self Parenthoods** | reasoning का “count of self parenthoods” reasoning के उन “parenthoods” की संख्या, जो “self link” हैं है। |
| **DR-34 Count of Big Schools** | reasoning का “count of big schools” reasoning के उन “individuals” की संख्या, जो “big school” हैं है। |
| **DR-35 Is Consistent** | यदि निम्नलिखित सभी सही हैं: count of contradictions 0 है और count of axiom violations 0 है, तो reasoning “consistent” माना जाता है। |
| **DR-36 Count of Pending Ancestries** | reasoning का “count of pending ancestries” reasoning के उन “ancestries” की संख्या, जो “pending” हैं है। |
| **DR-37 Count of Defined Grandparent** | reasoning का “count of defined grandparent” reasoning से संबंधित “property definitions” पर कुल “grandparent defined unit” है। |
| **DR-38 Grandparent is Defined** | यदि count of defined grandparent 0 से अधिक है, तो reasoning “grandparent is defined” के रूप में दर्ज किया जाता है। |
| **DR-39 Count of Defined Ancestor** | reasoning का “count of defined ancestor” reasoning से संबंधित “property definitions” पर कुल “ancestor defined unit” है। |
| **DR-40 Ancestor is Defined** | यदि count of defined ancestor 0 से अधिक है, तो reasoning “ancestor is defined” के रूप में दर्ज किया जाता है। |
| **DR-41 Is Complete** | यदि count of pending ancestries 0 है, तो reasoning “complete” माना जाता है। |
| **DR-42 Summary** | reasoning का “summary” count of stated facts, उसके बाद “ stated facts, ”, उसके बाद count of conclusions, उसके बाद “ conclusions, ”, उसके बाद count of contradictions, उसके बाद “ contradictions” के रूप में गणना किया जाता है। |
| **DR-43 Name** | portrait का “name” उसके “display name” के समान है। |
| **DR-44 Name** | individual का “name” उसके “label” के समान है। |
| **DR-45 Portrait Image** | individual का “portrait image” — लिंक किए गए “portrait” से लिया जाता है। |
| **DR-46 Portrait Name** | individual का “portrait name” लिंक किए गए “portrait” का “display name” है। |
| **DR-47 Portrait Page** | individual का “portrait page” — लिंक किए गए “portrait” से लिया जाता है। |
| **DR-48 Symmetric is on** | individual का “symmetric is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-49 Domain Range is on** | individual का “domain range is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-50 Subclass is on** | individual का “subclass is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-51 Has Age** | यदि age में कोई मान है, तो individual “age” रखने वाला माना जाता है। |
| **DR-52 Stated Fact Count** | individual का “stated fact count” निम्नलिखित में से सही सिद्ध होने वालों की संख्या: “asserted person” ध्वज लगा हुआ है, “asserted student” ध्वज लगा हुआ है, “asserted school” ध्वज लगा हुआ है और “age” ध्वज लगा हुआ है के रूप में गणना किया जाता है। |
| **DR-53 Count of Grade Level Records** | individual का “count of grade level records” individual से संबंधित “grade level records” की संख्या है। |
| **DR-54 Latest Grade Level Seq** | individual का “latest grade level seq” individual से संबंधित “grade level records” पर अधिकतम “stated seq” है। |
| **DR-55 Latest Grade Level Record** | Individual का “latest grade level record” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. individual ID, उसके बाद “|hasGradeLevel|”, उसके बाद latest grade level seq, यदि count of grade level records 0 से अधिक है;<br>2. अन्य सभी स्थितियों में, एक खाली स्ट्रिंग। |
| **DR-56 Has Grade Level** | individual का “has grade level” तब सत्य होता है, जब लिंक किए गए “latest grade level record” का “on” है। |
| **DR-57 Current Grade Level Record** | Individual का “current grade level record” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. latest grade level record, यदि “grade level” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, एक खाली स्ट्रिंग। |
| **DR-58 Grade Level** | individual का “grade level” — लिंक किए गए “current grade level record” से लिया जाता है। |
| **DR-59 Count of Role Records** | individual का “count of role records” individual से संबंधित “role records” की संख्या है। |
| **DR-60 Latest Role Seq** | individual का “latest role seq” individual से संबंधित “role records” पर अधिकतम “stated seq” है। |
| **DR-61 Latest Role Record** | Individual का “latest role record” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. individual ID, उसके बाद “|hasRole|”, उसके बाद latest role seq, यदि count of role records 0 से अधिक है;<br>2. अन्य सभी स्थितियों में, एक खाली स्ट्रिंग। |
| **DR-62 Has Role** | individual का “has role” तब सत्य होता है, जब लिंक किए गए “latest role record” का “on” है। |
| **DR-63 Current Role Record** | Individual का “current role record” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. latest role record, यदि “role” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, एक खाली स्ट्रिंग। |
| **DR-64 Role** | individual का “role” — लिंक किए गए “current role record” से लिया जाता है। |
| **DR-65 School Count** | individual का “school count” individual से संबंधित “enrollments” की संख्या है। |
| **DR-66 Student Count** | individual का “student count” individual से संबंधित “enrollments” की संख्या है। |
| **DR-67 Has Student Evidence** | यदि निम्नलिखित में से कम से कम एक सही है: school count 0 से अधिक है, “grade level” ध्वज लगा हुआ है या “role” ध्वज लगा हुआ है, तो individual “student evidence” रखने वाला माना जाता है। |
| **DR-68 Is Student by Domain** | यदि निम्नलिखित सभी सही हैं: “domain range is on” ध्वज लगा हुआ है और “student evidence” ध्वज लगा हुआ है, तो individual “student by domain” माना जाता है। |
| **DR-69 Is Student** | यदि निम्नलिखित में से कम से कम एक सही है: “asserted student” ध्वज लगा हुआ है या “student by domain” ध्वज लगा हुआ है, तो individual “student” माना जाता है। |
| **DR-70 Is Student Concluded** | यदि निम्नलिखित सभी सही हैं: “student by domain” ध्वज लगा हुआ है और “asserted student” ध्वज लगा हुआ नहीं है, तो individual “student concluded” माना जाता है। |
| **DR-71 Is Person by Subclass** | यदि निम्नलिखित सभी सही हैं: “subclass is on” ध्वज लगा हुआ है और “student” ध्वज लगा हुआ है, तो individual “person by subclass” माना जाता है। |
| **DR-72 Is Person** | यदि निम्नलिखित में से कम से कम एक सही है: “asserted person” ध्वज लगा हुआ है या “person by subclass” ध्वज लगा हुआ है, तो individual “person” माना जाता है। |
| **DR-73 Is Person Concluded** | यदि निम्नलिखित सभी सही हैं: “person by subclass” ध्वज लगा हुआ है और “asserted person” ध्वज लगा हुआ नहीं है, तो individual “person concluded” माना जाता है। |
| **DR-74 Is School by Range** | यदि निम्नलिखित सभी सही हैं: “domain range is on” ध्वज लगा हुआ है और student count 0 से अधिक है, तो individual “school by range” माना जाता है। |
| **DR-75 Is School** | यदि निम्नलिखित में से कम से कम एक सही है: “asserted school” ध्वज लगा हुआ है या “school by range” ध्वज लगा हुआ है, तो individual “school” माना जाता है। |
| **DR-76 Is School Concluded** | यदि निम्नलिखित सभी सही हैं: “school by range” ध्वज लगा हुआ है और “asserted school” ध्वज लगा हुआ नहीं है, तो individual “school concluded” माना जाता है। |
| **DR-77 Classes** | Individual का “classes” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. “Person, Student, School”, यदि “school” ध्वज लगा हुआ है; अन्य सभी स्थितियों में “Person, Student”, यदि “student” ध्वज लगा हुआ है; अन्य सभी स्थितियों में “Person, School”, यदि “school” ध्वज लगा हुआ है; अन्य सभी स्थितियों में “Person”, यदि “person” ध्वज लगा हुआ है;<br>2. “Student, School”, यदि “school” ध्वज लगा हुआ है; अन्य सभी स्थितियों में “Student”, यदि “student” ध्वज लगा हुआ है;<br>3. “School”, यदि “school” ध्वज लगा हुआ है;<br>4. अन्य सभी स्थितियों में, एक खाली स्ट्रिंग। |
| **DR-78 Child Count** | individual का “child count” individual के उन “parenthoods” की संख्या, जो “parent of holds” हैं है। |
| **DR-79 Parent Count** | individual का “parent count” individual के उन “parenthoods” की संख्या, जो “child of holds” हैं है। |
| **DR-80 Grandchild Count** | individual का “grandchild count” individual के उन “grandparenthoods” की संख्या, जो “concluded” हैं है। |
| **DR-81 Grandparent Count** | individual का “grandparent count” individual के उन “grandparenthoods” की संख्या, जो “concluded” हैं है। |
| **DR-82 Descendant Count** | individual का “descendant count” individual के उन “ancestries” की संख्या, जो “” की शर्त पूरी करते हैं है। |
| **DR-83 Ancestor Count** | individual का “ancestor count” individual के उन “ancestries” की संख्या, जो “” की शर्त पूरी करते हैं है। |
| **DR-84 Stated Spouse Count** | individual का “stated spouse count” individual से संबंधित “marriages” की संख्या है। |
| **DR-85 Mirrored Spouse Count** | individual का “mirrored spouse count” individual के उन “marriages” की संख्या, जो “mirror is concluded” हैं है। |
| **DR-86 Spouse Count** | individual का “spouse count” stated spouse count जोड़ mirrored spouse count के रूप में गणना किया जाता है। |
| **DR-87 Stated Friend Count** | individual का “stated friend count” individual से संबंधित “friendships” की संख्या है। |
| **DR-88 Mirrored Friend Count** | individual का “mirrored friend count” individual के उन “friendships” की संख्या, जो “mirror is concluded” हैं है। |
| **DR-89 Friend Count** | individual का “friend count” stated friend count जोड़ mirrored friend count के रूप में गणना किया जाता है। |
| **DR-90 Big School Min Size** | individual का “big school min size” — लिंक किए गए “reasoning” से लिया जाता है। |
| **DR-91 Is Big School** | यदि निम्नलिखित सभी सही हैं: “school” ध्वज लगा हुआ है और student count कम से कम big school min size है, तो individual “big school” माना जाता है। |
| **DR-92 Is Empty Building** | यदि निम्नलिखित सभी सही हैं: “school” ध्वज लगा हुआ है और student count 0 है, तो individual “empty building” माना जाता है। |
| **DR-93 Big School Enrollment Count** | individual का “big school enrollment count” individual के उन “enrollments” की संख्या, जो “school is big” हैं है। |
| **DR-94 Attends Big School** | यदि big school enrollment count 0 से अधिक है, तो individual “big school” की शर्त पूरी करने वाला माना जाता है। |
| **DR-95 Is Person and School** | यदि निम्नलिखित सभी सही हैं: निम्नलिखित में से कम से कम एक सही है: “person” ध्वज लगा हुआ है या “student” ध्वज लगा हुआ है और “school” ध्वज लगा हुआ है, तो individual “person and school” माना जाता है। |
| **DR-96 Name** | parenthood का “name” parent label, उसके बाद “ is parent of ”, उसके बाद child label के रूप में गणना किया जाता है। |
| **DR-97 Parent Label** | parenthood का “parent label” — लिंक किए गए “parent” से लिया जाता है। |
| **DR-98 Child Label** | parenthood का “child label” — लिंक किए गए “child” से लिया जाता है। |
| **DR-99 Inverse is on** | parenthood का “inverse is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-100 Symmetric is on** | parenthood का “symmetric is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-101 Disjoint is on** | parenthood का “disjoint is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-102 Parent of Holds** | यदि निम्नलिखित में से कम से कम एक सही है: “stated as parent of” ध्वज लगा हुआ है या निम्नलिखित सभी सही हैं: “inverse is on” ध्वज लगा हुआ है और “stated as child of” ध्वज लगा हुआ है, तो parenthood “parent of holds” के रूप में दर्ज किया जाता है। |
| **DR-103 Child of Holds** | यदि निम्नलिखित में से कम से कम एक सही है: “stated as child of” ध्वज लगा हुआ है या निम्नलिखित सभी सही हैं: “inverse is on” ध्वज लगा हुआ है और “stated as parent of” ध्वज लगा हुआ है, तो parenthood “child of holds” के रूप में दर्ज किया जाता है। |
| **DR-104 Parent of is Concluded** | यदि निम्नलिखित सभी सही हैं: “parent of holds” ध्वज लगा हुआ है और “stated as parent of” ध्वज लगा हुआ नहीं है, तो parenthood “parent of is concluded” के रूप में दर्ज किया जाता है। |
| **DR-105 Child of is Concluded** | यदि निम्नलिखित सभी सही हैं: “child of holds” ध्वज लगा हुआ है और “stated as child of” ध्वज लगा हुआ नहीं है, तो parenthood “child of is concluded” के रूप में दर्ज किया जाता है। |
| **DR-106 Parent Child Key** | parenthood का “parent child key” parent, उसके बाद “|”, उसके बाद child के रूप में गणना किया जाता है। |
| **DR-107 Child Parent Key** | parenthood का “child parent key” child, उसके बाद “|”, उसके बाद parent के रूप में गणना किया जाता है। |
| **DR-108 Spouse As Stated Count** | parenthood का “spouse as stated count” parenthood से संबंधित “marriages” की संख्या है। |
| **DR-109 Spouse As Mirrored Count** | parenthood का “spouse as mirrored count” parenthood से संबंधित “marriages” की संख्या है। |
| **DR-110 Parent is Spouse of Child** | यदि निम्नलिखित में से कम से कम एक सही है: spouse as stated count 0 से अधिक है या निम्नलिखित सभी सही हैं: “symmetric is on” ध्वज लगा हुआ है और spouse as mirrored count 0 से अधिक है, तो parenthood “parent is spouse of child” के रूप में दर्ज किया जाता है। |
| **DR-111 Is Contradiction** | यदि निम्नलिखित सभी सही हैं: “disjoint is on” ध्वज लगा हुआ है, “parent of holds” ध्वज लगा हुआ है और “parent is spouse of child” ध्वज लगा हुआ है, तो parenthood “contradiction” माना जाता है। |
| **DR-112 Is Self Link** | यदि निम्नलिखित सभी सही हैं: “parent of holds” ध्वज लगा हुआ है और parent child है, तो parenthood “self link” माना जाता है। |
| **DR-113 Reverse Row Count** | parenthood का “reverse row count” parenthood के उन “parenthoods” की संख्या, जो “parent of holds” हैं है। |
| **DR-114 Is Reversed** | यदि निम्नलिखित सभी सही हैं: “parent of holds” ध्वज लगा हुआ है, reverse row count 0 से अधिक है और parent child नहीं है, तो parenthood “reversed” माना जाता है। |
| **DR-115 Name** | marriage का “name” partner a label, उसके बाद “ is spouse of ”, उसके बाद partner b label के रूप में गणना किया जाता है। |
| **DR-116 Partner a Label** | marriage का “partner a label” — लिंक किए गए “partner a” से लिया जाता है। |
| **DR-117 Partner B Label** | marriage का “partner b label” — लिंक किए गए “partner b” से लिया जाता है। |
| **DR-118 Symmetric is on** | marriage का “symmetric is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-119 Pair Key** | marriage का “pair key” partner a, उसके बाद “|”, उसके बाद partner b के रूप में गणना किया जाता है। |
| **DR-120 Reverse Key** | marriage का “reverse key” partner b, उसके बाद “|”, उसके बाद partner a के रूप में गणना किया जाता है। |
| **DR-121 Reverse Stated Count** | marriage का “reverse stated count” marriage से संबंधित “marriages” की संख्या है। |
| **DR-122 Reverse is Stated** | यदि reverse stated count 0 से अधिक है, तो marriage “reverse is stated” के रूप में दर्ज किया जाता है। |
| **DR-123 Mirror is Concluded** | यदि निम्नलिखित सभी सही हैं: “symmetric is on” ध्वज लगा हुआ है और “reverse is stated” ध्वज लगा हुआ नहीं है, तो marriage “mirror is concluded” के रूप में दर्ज किया जाता है। |
| **DR-124 Is Self Link** | यदि partner a partner b है, तो marriage “self link” माना जाता है। |
| **DR-125 Name** | friendship का “name” friend a label, उसके बाद “ is friend of ”, उसके बाद friend b label के रूप में गणना किया जाता है। |
| **DR-126 Friend a Label** | friendship का “friend a label” — लिंक किए गए “friend a” से लिया जाता है। |
| **DR-127 Friend B Label** | friendship का “friend b label” — लिंक किए गए “friend b” से लिया जाता है। |
| **DR-128 Symmetric is on** | friendship का “symmetric is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-129 Pair Key** | friendship का “pair key” friend a, उसके बाद “|”, उसके बाद friend b के रूप में गणना किया जाता है। |
| **DR-130 Reverse Key** | friendship का “reverse key” friend b, उसके बाद “|”, उसके बाद friend a के रूप में गणना किया जाता है। |
| **DR-131 Reverse Stated Count** | friendship का “reverse stated count” friendship से संबंधित “friendships” की संख्या है। |
| **DR-132 Reverse is Stated** | यदि reverse stated count 0 से अधिक है, तो friendship “reverse is stated” के रूप में दर्ज किया जाता है। |
| **DR-133 Mirror is Concluded** | यदि निम्नलिखित सभी सही हैं: “symmetric is on” ध्वज लगा हुआ है और “reverse is stated” ध्वज लगा हुआ नहीं है, तो friendship “mirror is concluded” के रूप में दर्ज किया जाता है। |
| **DR-134 Is Self Link** | यदि friend a friend b है, तो friendship “self link” माना जाता है। |
| **DR-135 Name** | enrollment का “name” student label, उसके बाद “ attends ”, उसके बाद school label के रूप में गणना किया जाता है। |
| **DR-136 Student Label** | enrollment का “student label” — लिंक किए गए “student” से लिया जाता है। |
| **DR-137 School Label** | enrollment का “school label” — लिंक किए गए “school” से लिया जाता है। |
| **DR-138 School is Big** | enrollment का “school is big” तब सत्य होता है, जब लिंक किए गए “school” का “big school” है। |
| **DR-139 Name** | Grandparenthood का “name” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. grandparent label, उसके बाद “ is grandparent of ”, उसके बाद grandchild label, यदि “links” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, “(”, उसके बाद upper link, उसके बाद “ does not lead to ”, उसके बाद lower link, उसके बाद “)”। |
| **DR-140 Grandparent** | grandparenthood का “grandparent” — लिंक किए गए “upper link” से लिया जाता है। |
| **DR-141 Upper Child** | grandparenthood का “upper child” — लिंक किए गए “upper link” से लिया जाता है। |
| **DR-142 Lower Parent** | grandparenthood का “lower parent” — लिंक किए गए “lower link” से लिया जाता है। |
| **DR-143 Grandchild** | grandparenthood का “grandchild” — लिंक किए गए “lower link” से लिया जाता है। |
| **DR-144 Grandparent Label** | grandparenthood का “grandparent label” — लिंक किए गए “upper link” से लिया जाता है। |
| **DR-145 Grandchild Label** | grandparenthood का “grandchild label” — लिंक किए गए “lower link” से लिया जाता है। |
| **DR-146 Upper Holds** | grandparenthood का “upper holds” तब सत्य होता है, जब लिंक किए गए “upper link” का “parent of holds” है। |
| **DR-147 Lower Holds** | grandparenthood का “lower holds” तब सत्य होता है, जब लिंक किए गए “lower link” का “parent of holds” है। |
| **DR-148 Links** | यदि निम्नलिखित सभी सही हैं: upper child lower parent है और grandparent grandchild नहीं है, तो grandparenthood “” की शर्त पूरी करने वाला माना जाता है। |
| **DR-149 Chain is on** | grandparenthood का “chain is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-150 Grandparent is Defined** | grandparenthood का “grandparent is defined” तब सत्य होता है, जब लिंक किए गए “reasoning” का “defined” है। |
| **DR-151 Holds** | यदि निम्नलिखित सभी सही हैं: “links” ध्वज लगा हुआ है, “chain is on” ध्वज लगा हुआ है, “grandparent is defined” ध्वज लगा हुआ है, “upper holds” ध्वज लगा हुआ है और “lower holds” ध्वज लगा हुआ है, तो grandparenthood “” की शर्त पूरी करने वाला माना जाता है। |
| **DR-152 Holds Unit** | Grandparenthood का “holds unit” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “holds” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-153 Pair Key** | Grandparenthood का “pair key” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. grandparent, उसके बाद “|isGrandparentOf|”, उसके बाद grandchild, यदि “links” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, एक खाली स्ट्रिंग। |
| **DR-154 First Holding Path** | grandparenthood का “first holding path” grandparenthood के उन “grandparenthoods” पर न्यूनतम “path number”, जो “unit” की शर्त पूरी करते हैं है। |
| **DR-155 Is Concluded** | यदि निम्नलिखित सभी सही हैं: “holds” ध्वज लगा हुआ है और path number first holding path है, तो grandparenthood “concluded” माना जाता है। |
| **DR-156 Name** | ancestry का “name” ancestor label, उसके बाद “ is ancestor of ”, उसके बाद descendant label के रूप में गणना किया जाता है। |
| **DR-157 Ancestor Label** | ancestry का “ancestor label” — लिंक किए गए “ancestor” से लिया जाता है। |
| **DR-158 Descendant Label** | ancestry का “descendant label” — लिंक किए गए “descendant” से लिया जाता है। |
| **DR-159 Subproperty is on** | ancestry का “subproperty is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-160 Ancestor is Defined** | ancestry का “ancestor is defined” तब सत्य होता है, जब लिंक किए गए “reasoning” का “defined” है। |
| **DR-161 Pair Key** | ancestry का “pair key” ancestor, उसके बाद “|”, उसके बाद descendant के रूप में गणना किया जाता है। |
| **DR-162 Holding Parenthood Count** | ancestry का “holding parenthood count” ancestry के उन “parenthoods” की संख्या, जो “parent of holds” हैं है। |
| **DR-163 Follows From Parenthood** | यदि निम्नलिखित सभी सही हैं: “subproperty is on” ध्वज लगा हुआ है, “ancestor is defined” ध्वज लगा हुआ है और holding parenthood count 0 से अधिक है, तो ancestry “from parenthood” की शर्त पूरी करने वाला माना जाता है। |
| **DR-164 Holds Directly** | यदि निम्नलिखित में से कम से कम एक सही है: “stated” ध्वज लगा हुआ है या “follows from parenthood” ध्वज लगा हुआ है, तो ancestry “directly” की शर्त पूरी करने वाला माना जाता है। |
| **DR-165 Count of Paths in Round1** | ancestry का “count of paths in round1” ancestry से संबंधित “ancestry paths” पर कुल “fires in round1 unit” है। |
| **DR-166 Holds After Round1** | यदि निम्नलिखित में से कम से कम एक सही है: “holds directly” ध्वज लगा हुआ है या count of paths in round1 0 से अधिक है, तो ancestry “after round1” की शर्त पूरी करने वाला माना जाता है। |
| **DR-167 Count of Paths in Round2** | ancestry का “count of paths in round2” ancestry से संबंधित “ancestry paths” पर कुल “fires in round2 unit” है। |
| **DR-168 Holds After Round2** | यदि निम्नलिखित में से कम से कम एक सही है: “holds after round1” ध्वज लगा हुआ है या count of paths in round2 0 से अधिक है, तो ancestry “after round2” की शर्त पूरी करने वाला माना जाता है। |
| **DR-169 Count of Paths in Round3** | ancestry का “count of paths in round3” ancestry से संबंधित “ancestry paths” पर कुल “fires in round3 unit” है। |
| **DR-170 Holds After Round3** | यदि निम्नलिखित में से कम से कम एक सही है: “holds after round2” ध्वज लगा हुआ है या count of paths in round3 0 से अधिक है, तो ancestry “after round3” की शर्त पूरी करने वाला माना जाता है। |
| **DR-171 Holds** | ancestry “” की शर्त पूरी करने वाला माना जाता है, केवल तभी जब ancestry “after round3” की शर्त पूरी करने वाला माना जाता है। |
| **DR-172 Is Concluded** | यदि निम्नलिखित सभी सही हैं: “holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो ancestry “concluded” माना जाता है। |
| **DR-173 Is Concluded From Parenthood** | यदि निम्नलिखित सभी सही हैं: “concluded” ध्वज लगा हुआ है और “follows from parenthood” ध्वज लगा हुआ है, तो ancestry “concluded from parenthood” माना जाता है। |
| **DR-174 Is Concluded Through Others** | यदि निम्नलिखित सभी सही हैं: “concluded” ध्वज लगा हुआ है और “follows from parenthood” ध्वज लगा हुआ नहीं है, तो ancestry “concluded through others” माना जाता है। |
| **DR-175 Count of Pending Paths** | ancestry का “count of pending paths” ancestry से संबंधित “ancestry paths” पर कुल “pending unit” है। |
| **DR-176 Is Pending** | यदि count of pending paths 0 से अधिक है, तो ancestry “pending” माना जाता है। |
| **DR-177 Name** | ancestry path का “name” ancestor label, उसके बाद “ is ancestor of ”, उसके बाद descendant label, उसके बाद “ through ”, उसके बाद middle label के रूप में गणना किया जाता है। |
| **DR-178 Ancestor Label** | ancestry path का “ancestor label” — लिंक किए गए “upper” से लिया जाता है। |
| **DR-179 Middle Label** | ancestry path का “middle label” लिंक किए गए “upper” का “descendant label” है। |
| **DR-180 Descendant Label** | ancestry path का “descendant label” — लिंक किए गए “lower” से लिया जाता है। |
| **DR-181 Transitive is on** | ancestry path का “transitive is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-182 Upper Holds Directly** | ancestry path का “upper holds directly” तब सत्य होता है, जब लिंक किए गए “upper” का “holds directly” है। |
| **DR-183 Lower Holds Directly** | ancestry path का “lower holds directly” तब सत्य होता है, जब लिंक किए गए “lower” का “holds directly” है। |
| **DR-184 Upper Holds After Round1** | ancestry path का “upper holds after round1” तब सत्य होता है, जब लिंक किए गए “upper” का “holds after round1” है। |
| **DR-185 Lower Holds After Round1** | ancestry path का “lower holds after round1” तब सत्य होता है, जब लिंक किए गए “lower” का “holds after round1” है। |
| **DR-186 Upper Holds After Round2** | ancestry path का “upper holds after round2” तब सत्य होता है, जब लिंक किए गए “upper” का “holds after round2” है। |
| **DR-187 Lower Holds After Round2** | ancestry path का “lower holds after round2” तब सत्य होता है, जब लिंक किए गए “lower” का “holds after round2” है। |
| **DR-188 Upper Holds** | ancestry path का “upper holds” तब सत्य होता है, जब लिंक किए गए “upper” का “holds” है। |
| **DR-189 Lower Holds** | ancestry path का “lower holds” तब सत्य होता है, जब लिंक किए गए “lower” का “holds” है। |
| **DR-190 Whole Holds** | ancestry path का “whole holds” तब सत्य होता है, जब लिंक किए गए “whole” का “holds” है। |
| **DR-191 Fires in Round1 Unit** | Ancestry path का “fires in round1 unit” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि निम्नलिखित सभी सही हैं: “transitive is on” ध्वज लगा हुआ है, “upper holds directly” ध्वज लगा हुआ है और “lower holds directly” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-192 Fires in Round2 Unit** | Ancestry path का “fires in round2 unit” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि निम्नलिखित सभी सही हैं: “transitive is on” ध्वज लगा हुआ है, “upper holds after round1” ध्वज लगा हुआ है और “lower holds after round1” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-193 Fires in Round3 Unit** | Ancestry path का “fires in round3 unit” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि निम्नलिखित सभी सही हैं: “transitive is on” ध्वज लगा हुआ है, “upper holds after round2” ध्वज लगा हुआ है और “lower holds after round2” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-194 Pending Unit** | Ancestry path का “pending unit” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि निम्नलिखित सभी सही हैं: “transitive is on” ध्वज लगा हुआ है, “upper holds” ध्वज लगा हुआ है, “lower holds” ध्वज लगा हुआ है और “whole holds” ध्वज लगा हुआ नहीं है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-195 Name** | grade level record का “name” individual label, उसके बाद “ has grade level ”, उसके बाद grade level के रूप में गणना किया जाता है। |
| **DR-196 Individual Label** | grade level record का “individual label” — लिंक किए गए “individual” से लिया जाता है। |
| **DR-197 Individual Latest Seq** | grade level record का “individual latest seq” लिंक किए गए “individual” का “latest grade level seq” है। |
| **DR-198 Is Current** | यदि निम्नलिखित सभी सही हैं: “on” ध्वज लगा हुआ है और stated seq individual latest seq है, तो grade level record “current” माना जाता है। |
| **DR-199 Name** | role record का “name” individual label, उसके बाद “ has role ”, उसके बाद role के रूप में गणना किया जाता है। |
| **DR-200 Individual Label** | role record का “individual label” — लिंक किए गए “individual” से लिया जाता है। |
| **DR-201 Individual Latest Seq** | role record का “individual latest seq” लिंक किए गए “individual” का “latest role seq” है। |
| **DR-202 Is Current** | यदि निम्नलिखित सभी सही हैं: “on” ध्वज लगा हुआ है और stated seq individual latest seq है, तो role record “current” माना जाता है। |
| **DR-203 Name** | other fact का “name” subject, उसके बाद एक रिक्त स्थान, उसके बाद property, उसके बाद एक रिक्त स्थान, उसके बाद object text के रूप में गणना किया जाता है। |
| **DR-204 Symmetric is on** | other fact का “symmetric is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-205 Property is Symmetric** | other fact का “property is symmetric” तब सत्य होता है, जब लिंक किए गए “property” का “symmetric” है। |
| **DR-206 Property is Individual** | other fact का “property is individual” तब सत्य होता है, जब लिंक किए गए “property” का “individual” है। |
| **DR-207 Pair Key** | other fact का “pair key” property, उसके बाद “|”, उसके बाद subject, उसके बाद “|”, उसके बाद object text के रूप में गणना किया जाता है। |
| **DR-208 Reverse Key** | other fact का “reverse key” property, उसके बाद “|”, उसके बाद object text, उसके बाद “|”, उसके बाद subject के रूप में गणना किया जाता है। |
| **DR-209 Reverse Stated Count** | other fact का “reverse stated count” other fact से संबंधित “other facts” की संख्या है। |
| **DR-210 Reverse is Stated** | यदि reverse stated count 0 से अधिक है, तो other fact “reverse is stated” के रूप में दर्ज किया जाता है। |
| **DR-211 Mirror is Concluded** | यदि निम्नलिखित सभी सही हैं: “symmetric is on” ध्वज लगा हुआ है, “property is symmetric” ध्वज लगा हुआ है, “property is individual” ध्वज लगा हुआ है और “reverse is stated” ध्वज लगा हुआ नहीं है, तो other fact “mirror is concluded” के रूप में दर्ज किया जाता है। |
| **DR-212 Name** | other property का “name” उसके “label” के समान है। |
| **DR-213 Value is Individual** | यदि property kind “object” है, तो other property “value is individual” के रूप में दर्ज किया जाता है। |
| **DR-214 Count of Stated Facts** | other property का “count of stated facts” other property से संबंधित “other facts” की संख्या है। |
| **DR-215 Name** | property definition का “name” उसके “label” के समान है। |
| **DR-216 Grandparent Defined Unit** | Property definition का “grandparent defined unit” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि निम्नलिखित सभी सही हैं: “defined” ध्वज लगा हुआ है और property definition ID “isGrandparentOf” है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-217 Ancestor Defined Unit** | Property definition का “ancestor defined unit” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि निम्नलिखित सभी सही हैं: “defined” ध्वज लगा हुआ है और property definition ID “isAncestorOf” है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-218 Name** | pick group का “name” उसके “label” के समान है। |
| **DR-219 Name** | pick link का “name” उसके “pick link ID” के समान है। |
| **DR-220 Name** | street feature का “name” उसके “label” के समान है। |
| **DR-221 Name** | street feature group का “name” उसके “label” के समान है। |
| **DR-222 Name** | fact pattern का “name” उसके “fact pattern ID” के समान है। |
| **DR-223 Name** | page text का “name” उसके “page text ID” के समान है। |

## 5 स्कीमा तक अनुरेखणीयता

_व्यंजक स्तंभ दस्तावेज़ीकरण संकेतन में नियम की परिभाषा है —
वही तर्क जो नियम-पुस्तिका रखती है, व्यावसायिक पाठक के लिए लिखा हुआ।_

| स्कीमा तत्व | प्रकार | व्यंजक |
|----------------|------|------------|
| **Reasoning.Name** | सूत्र | `Label` |
| **Reasoning.CountOfPeople** | समुच्चय | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfSchools** | समुच्चय | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedParentOf** | समुच्चय | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfStatedChildOf** | समुच्चय | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfStatedMarriages** | समुच्चय | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfStatedFriendships** | समुच्चय | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfStatedEnrollments** | समुच्चय | `Count(Enrollments via Reasoning)` |
| **Reasoning.CountOfStatedIndividualFacts** | समुच्चय | `Sum(Individuals.StatedFactCount via Reasoning)` |
| **Reasoning.CountOfCurrentGradeLevels** | समुच्चय | `Count(GradeLevelRecords via Reasoning)` |
| **Reasoning.CountOfCurrentRoles** | समुच्चय | `Count(RoleRecords via Reasoning)` |
| **Reasoning.CountOfOtherFacts** | समुच्चय | `Count(OtherFacts via Reasoning)` |
| **Reasoning.CountOfStatedAncestries** | समुच्चय | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | सूत्र | `CountOfStatedParentOf + CountOfStatedChildOf + CountOfStatedMarriages + CountOfStatedFriendships + CountOfStatedEnrollments + CountOfStatedAncestries + CountOfStatedIndividualFacts + CountOfCurrentGradeLevels + CountOfCurrentRoles + CountOfOtherFacts` |
| **Reasoning.CountOfChildOfConclusions** | समुच्चय | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfParentOfConclusions** | समुच्चय | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfMirroredMarriages** | समुच्चय | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfMirroredFriendships** | समुच्चय | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfMirroredOtherFacts** | समुच्चय | `Count(OtherFacts via Reasoning)` |
| **Reasoning.CountOfGrandparentConclusions** | समुच्चय | `Count(Grandparenthoods via Reasoning)` |
| **Reasoning.CountOfPersonConclusions** | समुच्चय | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStudentConclusions** | समुच्चय | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfSchoolConclusions** | समुच्चय | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfAncestorsFromParenthoods** | समुच्चय | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfAncestorsThroughOthers** | समुच्चय | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfConclusions** | सूत्र | `CountOfChildOfConclusions + CountOfParentOfConclusions + CountOfMirroredMarriages + CountOfMirroredFriendships + CountOfGrandparentConclusions + CountOfAncestorsFromParenthoods + CountOfAncestorsThroughOthers + CountOfPersonConclusions + CountOfStudentConclusions + CountOfSchoolConclusions + CountOfMirroredOtherFacts` |
| **Reasoning.CountOfContradictions** | समुच्चय | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfPersonSchools** | समुच्चय | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfAxiomViolations** | सूत्र | `CountOfSelfParenthoods + CountOfReversedParenthoods + CountOfSelfMarriages + CountOfSelfFriendships + CountOfPersonSchools` |
| **Reasoning.CountOfSelfFriendships** | समुच्चय | `Count(Friendships via Reasoning)` |
| **Reasoning.CountOfSelfMarriages** | समुच्चय | `Count(Marriages via Reasoning)` |
| **Reasoning.CountOfReversedParenthoods** | समुच्चय | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfSelfParenthoods** | समुच्चय | `Count(Parenthoods via Reasoning)` |
| **Reasoning.CountOfBigSchools** | समुच्चय | `Count(Individuals via Reasoning)` |
| **Reasoning.IsConsistent** | सूत्र | `And(CountOfContradictions = 0, CountOfAxiomViolations = 0)` |
| **Reasoning.CountOfPendingAncestries** | समुच्चय | `Count(Ancestries via Reasoning)` |
| **Reasoning.CountOfDefinedGrandparent** | समुच्चय | `Sum(PropertyDefinitions.GrandparentDefinedUnit via Reasoning)` |
| **Reasoning.GrandparentIsDefined** | सूत्र | `CountOfDefinedGrandparent > 0` |
| **Reasoning.CountOfDefinedAncestor** | समुच्चय | `Sum(PropertyDefinitions.AncestorDefinedUnit via Reasoning)` |
| **Reasoning.AncestorIsDefined** | सूत्र | `CountOfDefinedAncestor > 0` |
| **Reasoning.IsComplete** | सूत्र | `CountOfPendingAncestries = 0` |
| **Reasoning.Summary** | सूत्र | `Concat(CountOfStatedFacts, " stated facts, ", CountOfConclusions, " conclusions, ", CountOfContradictions, " contradictions")` |
| **Portraits.Name** | सूत्र | `DisplayName` |
| **Individuals.Name** | सूत्र | `Label` |
| **Individuals.PortraitImage** | संदर्भ-मान | `Lookup(Portraits.Image via Portrait)` |
| **Individuals.PortraitName** | संदर्भ-मान | `Lookup(Portraits.DisplayName via Portrait)` |
| **Individuals.PortraitPage** | संदर्भ-मान | `Lookup(Portraits.Page via Portrait)` |
| **Individuals.SymmetricIsOn** | संदर्भ-मान | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Individuals.DomainRangeIsOn** | संदर्भ-मान | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.SubclassIsOn** | संदर्भ-मान | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.HasAge** | सूत्र | `Age <> ""` |
| **Individuals.StatedFactCount** | सूत्र | `If(IsAssertedPerson, 1, 0) + If(IsAssertedStudent, 1, 0) + If(IsAssertedSchool, 1, 0) + If(HasAge, 1, 0)` |
| **Individuals.CountOfGradeLevelRecords** | समुच्चय | `Count(GradeLevelRecords via Individual)` |
| **Individuals.LatestGradeLevelSeq** | समुच्चय | `Max(GradeLevelRecords.StatedSeq via Individual)` |
| **Individuals.LatestGradeLevelRecord** | सूत्र | `If(CountOfGradeLevelRecords > 0, Concat(IndividualId, "\|hasGradeLevel\|", LatestGradeLevelSeq), "")` |
| **Individuals.HasGradeLevel** | संदर्भ-मान | `Lookup(GradeLevelRecords.IsOn via LatestGradeLevelRecord)` |
| **Individuals.CurrentGradeLevelRecord** | सूत्र | `If(HasGradeLevel, LatestGradeLevelRecord, "")` |
| **Individuals.GradeLevel** | संदर्भ-मान | `Lookup(GradeLevelRecords.GradeLevel via CurrentGradeLevelRecord)` |
| **Individuals.CountOfRoleRecords** | समुच्चय | `Count(RoleRecords via Individual)` |
| **Individuals.LatestRoleSeq** | समुच्चय | `Max(RoleRecords.StatedSeq via Individual)` |
| **Individuals.LatestRoleRecord** | सूत्र | `If(CountOfRoleRecords > 0, Concat(IndividualId, "\|hasRole\|", LatestRoleSeq), "")` |
| **Individuals.HasRole** | संदर्भ-मान | `Lookup(RoleRecords.IsOn via LatestRoleRecord)` |
| **Individuals.CurrentRoleRecord** | सूत्र | `If(HasRole, LatestRoleRecord, "")` |
| **Individuals.Role** | संदर्भ-मान | `Lookup(RoleRecords.Role via CurrentRoleRecord)` |
| **Individuals.SchoolCount** | समुच्चय | `Count(Enrollments via Student)` |
| **Individuals.StudentCount** | समुच्चय | `Count(Enrollments via School)` |
| **Individuals.HasStudentEvidence** | सूत्र | `Or(SchoolCount > 0, HasGradeLevel, HasRole)` |
| **Individuals.IsStudentByDomain** | सूत्र | `And(DomainRangeIsOn, HasStudentEvidence)` |
| **Individuals.IsStudent** | सूत्र | `If(Or(IsAssertedStudent, IsStudentByDomain), True())` |
| **Individuals.IsStudentConcluded** | सूत्र | `If(And(IsStudentByDomain, Not(IsAssertedStudent)), True())` |
| **Individuals.IsPersonBySubclass** | सूत्र | `And(SubclassIsOn, IsStudent)` |
| **Individuals.IsPerson** | सूत्र | `If(Or(IsAssertedPerson, IsPersonBySubclass), True())` |
| **Individuals.IsPersonConcluded** | सूत्र | `If(And(IsPersonBySubclass, Not(IsAssertedPerson)), True())` |
| **Individuals.IsSchoolByRange** | सूत्र | `And(DomainRangeIsOn, StudentCount > 0)` |
| **Individuals.IsSchool** | सूत्र | `If(Or(IsAssertedSchool, IsSchoolByRange), True())` |
| **Individuals.IsSchoolConcluded** | सूत्र | `If(And(IsSchoolByRange, Not(IsAssertedSchool)), True())` |
| **Individuals.Classes** | सूत्र | `If(IsPerson, If(IsStudent, If(IsSchool, "Person, Student, School", "Person, Student"), If(IsSchool, "Person, School", "Person")), If(IsStudent, If(IsSchool, "Student, School", "Student"), If(IsSchool, "School", "")))` |
| **Individuals.ChildCount** | समुच्चय | `Count(Parenthoods via Parent)` |
| **Individuals.ParentCount** | समुच्चय | `Count(Parenthoods via Child)` |
| **Individuals.GrandchildCount** | समुच्चय | `Count(Grandparenthoods via Grandparent)` |
| **Individuals.GrandparentCount** | समुच्चय | `Count(Grandparenthoods via Grandchild)` |
| **Individuals.DescendantCount** | समुच्चय | `Count(Ancestries via Ancestor)` |
| **Individuals.AncestorCount** | समुच्चय | `Count(Ancestries via Descendant)` |
| **Individuals.StatedSpouseCount** | समुच्चय | `Count(Marriages via PartnerA)` |
| **Individuals.MirroredSpouseCount** | समुच्चय | `Count(Marriages via PartnerB)` |
| **Individuals.SpouseCount** | सूत्र | `StatedSpouseCount + MirroredSpouseCount` |
| **Individuals.StatedFriendCount** | समुच्चय | `Count(Friendships via FriendA)` |
| **Individuals.MirroredFriendCount** | समुच्चय | `Count(Friendships via FriendB)` |
| **Individuals.FriendCount** | सूत्र | `StatedFriendCount + MirroredFriendCount` |
| **Individuals.BigSchoolMinSize** | संदर्भ-मान | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.IsBigSchool** | सूत्र | `If(And(IsSchool, StudentCount >= BigSchoolMinSize), True())` |
| **Individuals.IsEmptyBuilding** | सूत्र | `If(And(IsSchool, StudentCount = 0), True())` |
| **Individuals.BigSchoolEnrollmentCount** | समुच्चय | `Count(Enrollments via Student)` |
| **Individuals.AttendsBigSchool** | सूत्र | `If(BigSchoolEnrollmentCount > 0, True())` |
| **Individuals.IsPersonAndSchool** | सूत्र | `If(And(Or(IsPerson, IsStudent), IsSchool), True())` |
| **Parenthoods.Name** | सूत्र | `Concat(ParentLabel, " is parent of ", ChildLabel)` |
| **Parenthoods.ParentLabel** | संदर्भ-मान | `Lookup(Individuals.Label via Parent)` |
| **Parenthoods.ChildLabel** | संदर्भ-मान | `Lookup(Individuals.Label via Child)` |
| **Parenthoods.InverseIsOn** | संदर्भ-मान | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **Parenthoods.SymmetricIsOn** | संदर्भ-मान | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Parenthoods.DisjointIsOn** | संदर्भ-मान | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **Parenthoods.ParentOfHolds** | सूत्र | `If(Or(IsStatedAsParentOf, And(InverseIsOn, IsStatedAsChildOf)), True())` |
| **Parenthoods.ChildOfHolds** | सूत्र | `If(Or(IsStatedAsChildOf, And(InverseIsOn, IsStatedAsParentOf)), True())` |
| **Parenthoods.ParentOfIsConcluded** | सूत्र | `If(And(ParentOfHolds, Not(IsStatedAsParentOf)), True())` |
| **Parenthoods.ChildOfIsConcluded** | सूत्र | `If(And(ChildOfHolds, Not(IsStatedAsChildOf)), True())` |
| **Parenthoods.ParentChildKey** | सूत्र | `Concat(Parent, "\|", Child)` |
| **Parenthoods.ChildParentKey** | सूत्र | `Concat(Child, "\|", Parent)` |
| **Parenthoods.SpouseAsStatedCount** | समुच्चय | `Count(Marriages via PairKey)` |
| **Parenthoods.SpouseAsMirroredCount** | समुच्चय | `Count(Marriages via PairKey)` |
| **Parenthoods.ParentIsSpouseOfChild** | सूत्र | `Or(SpouseAsStatedCount > 0, And(SymmetricIsOn, SpouseAsMirroredCount > 0))` |
| **Parenthoods.IsContradiction** | सूत्र | `If(And(DisjointIsOn, ParentOfHolds, ParentIsSpouseOfChild), True())` |
| **Parenthoods.IsSelfLink** | सूत्र | `If(And(ParentOfHolds, Parent = Child), True())` |
| **Parenthoods.ReverseRowCount** | समुच्चय | `Count(Parenthoods via ParentChildKey)` |
| **Parenthoods.IsReversed** | सूत्र | `If(And(ParentOfHolds, ReverseRowCount > 0, Parent <> Child), True())` |
| **Marriages.Name** | सूत्र | `Concat(PartnerALabel, " is spouse of ", PartnerBLabel)` |
| **Marriages.PartnerALabel** | संदर्भ-मान | `Lookup(Individuals.Label via PartnerA)` |
| **Marriages.PartnerBLabel** | संदर्भ-मान | `Lookup(Individuals.Label via PartnerB)` |
| **Marriages.SymmetricIsOn** | संदर्भ-मान | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Marriages.PairKey** | सूत्र | `Concat(PartnerA, "\|", PartnerB)` |
| **Marriages.ReverseKey** | सूत्र | `Concat(PartnerB, "\|", PartnerA)` |
| **Marriages.ReverseStatedCount** | समुच्चय | `Count(Marriages via PairKey)` |
| **Marriages.ReverseIsStated** | सूत्र | `ReverseStatedCount > 0` |
| **Marriages.MirrorIsConcluded** | सूत्र | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Marriages.IsSelfLink** | सूत्र | `If(PartnerA = PartnerB, True())` |
| **Friendships.Name** | सूत्र | `Concat(FriendALabel, " is friend of ", FriendBLabel)` |
| **Friendships.FriendALabel** | संदर्भ-मान | `Lookup(Individuals.Label via FriendA)` |
| **Friendships.FriendBLabel** | संदर्भ-मान | `Lookup(Individuals.Label via FriendB)` |
| **Friendships.SymmetricIsOn** | संदर्भ-मान | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **Friendships.PairKey** | सूत्र | `Concat(FriendA, "\|", FriendB)` |
| **Friendships.ReverseKey** | सूत्र | `Concat(FriendB, "\|", FriendA)` |
| **Friendships.ReverseStatedCount** | समुच्चय | `Count(Friendships via PairKey)` |
| **Friendships.ReverseIsStated** | सूत्र | `ReverseStatedCount > 0` |
| **Friendships.MirrorIsConcluded** | सूत्र | `If(And(SymmetricIsOn, Not(ReverseIsStated)), True())` |
| **Friendships.IsSelfLink** | सूत्र | `If(FriendA = FriendB, True())` |
| **Enrollments.Name** | सूत्र | `Concat(StudentLabel, " attends ", SchoolLabel)` |
| **Enrollments.StudentLabel** | संदर्भ-मान | `Lookup(Individuals.Label via Student)` |
| **Enrollments.SchoolLabel** | संदर्भ-मान | `Lookup(Individuals.Label via School)` |
| **Enrollments.SchoolIsBig** | संदर्भ-मान | `Lookup(Individuals.IsBigSchool via School)` |
| **Grandparenthoods.Name** | सूत्र | `If(Links, Concat(GrandparentLabel, " is grandparent of ", GrandchildLabel), Concat("(", UpperLink, " does not lead to ", LowerLink, ")"))` |
| **Grandparenthoods.Grandparent** | संदर्भ-मान | `Lookup(Parenthoods.Parent via UpperLink)` |
| **Grandparenthoods.UpperChild** | संदर्भ-मान | `Lookup(Parenthoods.Child via UpperLink)` |
| **Grandparenthoods.LowerParent** | संदर्भ-मान | `Lookup(Parenthoods.Parent via LowerLink)` |
| **Grandparenthoods.Grandchild** | संदर्भ-मान | `Lookup(Parenthoods.Child via LowerLink)` |
| **Grandparenthoods.GrandparentLabel** | संदर्भ-मान | `Lookup(Parenthoods.ParentLabel via UpperLink)` |
| **Grandparenthoods.GrandchildLabel** | संदर्भ-मान | `Lookup(Parenthoods.ChildLabel via LowerLink)` |
| **Grandparenthoods.UpperHolds** | संदर्भ-मान | `Lookup(Parenthoods.ParentOfHolds via UpperLink)` |
| **Grandparenthoods.LowerHolds** | संदर्भ-मान | `Lookup(Parenthoods.ParentOfHolds via LowerLink)` |
| **Grandparenthoods.Links** | सूत्र | `And(UpperChild = LowerParent, Grandparent <> Grandchild)` |
| **Grandparenthoods.ChainIsOn** | संदर्भ-मान | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **Grandparenthoods.GrandparentIsDefined** | संदर्भ-मान | `Lookup(Reasoning.GrandparentIsDefined via Reasoning)` |
| **Grandparenthoods.Holds** | सूत्र | `If(And(Links, ChainIsOn, GrandparentIsDefined, UpperHolds, LowerHolds), True())` |
| **Grandparenthoods.HoldsUnit** | सूत्र | `If(Holds, 1, 0)` |
| **Grandparenthoods.PairKey** | सूत्र | `If(Links, Concat(Grandparent, "\|isGrandparentOf\|", Grandchild), "")` |
| **Grandparenthoods.FirstHoldingPath** | समुच्चय | `Min(Grandparenthoods.PathNumber via PairKey)` |
| **Grandparenthoods.IsConcluded** | सूत्र | `If(And(Holds, PathNumber = FirstHoldingPath), True())` |
| **Ancestries.Name** | सूत्र | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel)` |
| **Ancestries.AncestorLabel** | संदर्भ-मान | `Lookup(Individuals.Label via Ancestor)` |
| **Ancestries.DescendantLabel** | संदर्भ-मान | `Lookup(Individuals.Label via Descendant)` |
| **Ancestries.SubpropertyIsOn** | संदर्भ-मान | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **Ancestries.AncestorIsDefined** | संदर्भ-मान | `Lookup(Reasoning.AncestorIsDefined via Reasoning)` |
| **Ancestries.PairKey** | सूत्र | `Concat(Ancestor, "\|", Descendant)` |
| **Ancestries.HoldingParenthoodCount** | समुच्चय | `Count(Parenthoods via ParentChildKey)` |
| **Ancestries.FollowsFromParenthood** | सूत्र | `And(SubpropertyIsOn, AncestorIsDefined, HoldingParenthoodCount > 0)` |
| **Ancestries.HoldsDirectly** | सूत्र | `If(Or(IsStated, FollowsFromParenthood), True())` |
| **Ancestries.CountOfPathsInRound1** | समुच्चय | `Sum(AncestryPaths.FiresInRound1Unit via Whole)` |
| **Ancestries.HoldsAfterRound1** | सूत्र | `If(Or(HoldsDirectly, CountOfPathsInRound1 > 0), True())` |
| **Ancestries.CountOfPathsInRound2** | समुच्चय | `Sum(AncestryPaths.FiresInRound2Unit via Whole)` |
| **Ancestries.HoldsAfterRound2** | सूत्र | `If(Or(HoldsAfterRound1, CountOfPathsInRound2 > 0), True())` |
| **Ancestries.CountOfPathsInRound3** | समुच्चय | `Sum(AncestryPaths.FiresInRound3Unit via Whole)` |
| **Ancestries.HoldsAfterRound3** | सूत्र | `If(Or(HoldsAfterRound2, CountOfPathsInRound3 > 0), True())` |
| **Ancestries.Holds** | सूत्र | `If(HoldsAfterRound3, True())` |
| **Ancestries.IsConcluded** | सूत्र | `If(And(Holds, Not(IsStated)), True())` |
| **Ancestries.IsConcludedFromParenthood** | सूत्र | `If(And(IsConcluded, FollowsFromParenthood), True())` |
| **Ancestries.IsConcludedThroughOthers** | सूत्र | `If(And(IsConcluded, Not(FollowsFromParenthood)), True())` |
| **Ancestries.CountOfPendingPaths** | समुच्चय | `Sum(AncestryPaths.PendingUnit via Whole)` |
| **Ancestries.IsPending** | सूत्र | `CountOfPendingPaths > 0` |
| **AncestryPaths.Name** | सूत्र | `Concat(AncestorLabel, " is ancestor of ", DescendantLabel, " through ", MiddleLabel)` |
| **AncestryPaths.AncestorLabel** | संदर्भ-मान | `Lookup(Ancestries.AncestorLabel via Upper)` |
| **AncestryPaths.MiddleLabel** | संदर्भ-मान | `Lookup(Ancestries.DescendantLabel via Upper)` |
| **AncestryPaths.DescendantLabel** | संदर्भ-मान | `Lookup(Ancestries.DescendantLabel via Lower)` |
| **AncestryPaths.TransitiveIsOn** | संदर्भ-मान | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **AncestryPaths.UpperHoldsDirectly** | संदर्भ-मान | `Lookup(Ancestries.HoldsDirectly via Upper)` |
| **AncestryPaths.LowerHoldsDirectly** | संदर्भ-मान | `Lookup(Ancestries.HoldsDirectly via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound1** | संदर्भ-मान | `Lookup(Ancestries.HoldsAfterRound1 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound1** | संदर्भ-मान | `Lookup(Ancestries.HoldsAfterRound1 via Lower)` |
| **AncestryPaths.UpperHoldsAfterRound2** | संदर्भ-मान | `Lookup(Ancestries.HoldsAfterRound2 via Upper)` |
| **AncestryPaths.LowerHoldsAfterRound2** | संदर्भ-मान | `Lookup(Ancestries.HoldsAfterRound2 via Lower)` |
| **AncestryPaths.UpperHolds** | संदर्भ-मान | `Lookup(Ancestries.Holds via Upper)` |
| **AncestryPaths.LowerHolds** | संदर्भ-मान | `Lookup(Ancestries.Holds via Lower)` |
| **AncestryPaths.WholeHolds** | संदर्भ-मान | `Lookup(Ancestries.Holds via Whole)` |
| **AncestryPaths.FiresInRound1Unit** | सूत्र | `If(And(TransitiveIsOn, UpperHoldsDirectly, LowerHoldsDirectly), 1, 0)` |
| **AncestryPaths.FiresInRound2Unit** | सूत्र | `If(And(TransitiveIsOn, UpperHoldsAfterRound1, LowerHoldsAfterRound1), 1, 0)` |
| **AncestryPaths.FiresInRound3Unit** | सूत्र | `If(And(TransitiveIsOn, UpperHoldsAfterRound2, LowerHoldsAfterRound2), 1, 0)` |
| **AncestryPaths.PendingUnit** | सूत्र | `If(And(TransitiveIsOn, UpperHolds, LowerHolds, Not(WholeHolds)), 1, 0)` |
| **GradeLevelRecords.Name** | सूत्र | `Concat(IndividualLabel, " has grade level ", GradeLevel)` |
| **GradeLevelRecords.IndividualLabel** | संदर्भ-मान | `Lookup(Individuals.Label via Individual)` |
| **GradeLevelRecords.IndividualLatestSeq** | संदर्भ-मान | `Lookup(Individuals.LatestGradeLevelSeq via Individual)` |
| **GradeLevelRecords.IsCurrent** | सूत्र | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **RoleRecords.Name** | सूत्र | `Concat(IndividualLabel, " has role ", Role)` |
| **RoleRecords.IndividualLabel** | संदर्भ-मान | `Lookup(Individuals.Label via Individual)` |
| **RoleRecords.IndividualLatestSeq** | संदर्भ-मान | `Lookup(Individuals.LatestRoleSeq via Individual)` |
| **RoleRecords.IsCurrent** | सूत्र | `And(IsOn, StatedSeq = IndividualLatestSeq)` |
| **OtherFacts.Name** | सूत्र | `Concat(Subject, " ", Property, " ", ObjectText)` |
| **OtherFacts.SymmetricIsOn** | संदर्भ-मान | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **OtherFacts.PropertyIsSymmetric** | संदर्भ-मान | `Lookup(OtherProperties.IsSymmetric via Property)` |
| **OtherFacts.PropertyIsIndividual** | संदर्भ-मान | `Lookup(OtherProperties.ValueIsIndividual via Property)` |
| **OtherFacts.PairKey** | सूत्र | `Concat(Property, "\|", Subject, "\|", ObjectText)` |
| **OtherFacts.ReverseKey** | सूत्र | `Concat(Property, "\|", ObjectText, "\|", Subject)` |
| **OtherFacts.ReverseStatedCount** | समुच्चय | `Count(OtherFacts via PairKey)` |
| **OtherFacts.ReverseIsStated** | सूत्र | `ReverseStatedCount > 0` |
| **OtherFacts.MirrorIsConcluded** | सूत्र | `If(And(SymmetricIsOn, PropertyIsSymmetric, PropertyIsIndividual, Not(ReverseIsStated)), True())` |
| **OtherProperties.Name** | सूत्र | `Label` |
| **OtherProperties.ValueIsIndividual** | सूत्र | `If(PropertyKind = "object", True())` |
| **OtherProperties.CountOfStatedFacts** | समुच्चय | `Count(OtherFacts via Property)` |
| **PropertyDefinitions.Name** | सूत्र | `Label` |
| **PropertyDefinitions.GrandparentDefinedUnit** | सूत्र | `If(And(IsDefined, PropertyDefinitionId = "isGrandparentOf"), 1, 0)` |
| **PropertyDefinitions.AncestorDefinedUnit** | सूत्र | `If(And(IsDefined, PropertyDefinitionId = "isAncestorOf"), 1, 0)` |
| **PickGroups.Name** | सूत्र | `Label` |
| **PickLinks.Name** | सूत्र | `PickLinkId` |
| **StreetFeatures.Name** | सूत्र | `Label` |
| **StreetFeatureGroups.Name** | सूत्र | `Label` |
| **FactPatterns.Name** | सूत्र | `FactPatternId` |
| **PageTexts.Name** | सूत्र | `PageTextId` |

---

> **RuleSpeak®** — **Ronald G. Ross** द्वारा रचित, **SBVR** के नियमों का पालन करने वाली घोषणात्मक व्यावसायिक-नियम संकेत-पद्धति — जल्द आ रही है। तब तक यह पृष्ठ सामान्य दस्तावेज़ीकरण दिखाता है। [www.RonRoss.info](https://www.RonRoss.info)
