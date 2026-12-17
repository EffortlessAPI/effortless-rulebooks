# 📘 Talisman's South Park ontology explainer — Docs

_Jessica Talisman's South Park Ontology Explainer, as a rulebook: the page's ten facts, five rule switches, property wiring, provenance wording and current-value policy are rows, and every conclusion is a formula. Every rule is applied to everything known, six times over, the way her page's own reasoner loops; the rulebook then counts what a seventh round would add (Graphs.IsComplete), so a conclusion it did not reach is reported and never passed over. This rebuild added two rules (Subproperty, Transitive), the ancestor property and the links to outside vocabularies. Every fact that could hold over the cast is a candidate row; app/lib/candidates.mjs writes the candidates when a thing, value or property is added._

> Declarative business rules rendered from the rulebook. Every statement
> below expresses truth in the business domain — it is neither a procedure
> nor an imperative. The rulebook's formulas are the single source of truth;
> this document is their plain-language reading.

## 1 Business Vocabulary

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Graph** | The explainer page as one graph: its wording variables and its totals. | — |
| Label | A defined attribute. | _Display name of the graph._ |
| Literal Quote | A defined attribute. | _The quote mark written around a literal value in a fact's wording._ |
| Literal Type Marker | A defined attribute. | _The marker written between a literal value and its datatype, as in Turtle._ |
| Built in Source Text | A defined attribute. | _Source line shown for a fact the page states as a teaching example._ |
| User Source Text | A defined attribute. | _Source line shown for a fact the reader stated._ |
| No Conclusions Text | A defined attribute. | _Message shown when the selected facts and rules add no conclusion._ |
| Rounds | A defined attribute. | _How many times over every rule is applied (tools/set-rounds.py writes the fields of each round and this number)._ |
| Big School Min Size | A defined attribute. | _How many students a school needs to be a big school (the town reads it: a big school has at least this many). A setting of the world, never a line of code; the town model holds the same number in its Reasoning table._ |
| Big School is on | True when an empty string. | _The town's switch of the defined class Big school; carried to the town's Reasoning.BigSchoolIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Big School Student is on | True when an empty string. | _The town's switch of the defined class At a big school; carried to the town's Reasoning.BigSchoolStudentIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Empty Building is on | True when an empty string. | _The town's switch of the defined class Empty building; carried to the town's Reasoning.EmptyBuildingIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Street Friends Play is on | True when an empty string. | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Juggler is on | True when an empty string. | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Sibling Fights is on | True when an empty string. | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Favorite Color is on | True when an empty string. | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Address is on | True when an empty string. | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Student Cap is on | True when an empty string. | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Go to School is on | True when an empty string. | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Big School is on | True when an empty string. | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street School Bus is on | True when an empty string. | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Empty School is on | True when an empty string. | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Speed | A defined attribute. | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version._ |
| Street Note is Closed | True when an empty string. | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version._ |
| Name | The same as its label. | _Order 1. Display name of the graph._ |
| Count of Stated Facts | The total in effect unit across the statements related to the graph. | _Order 5. Facts that are switched on and in effect._ |
| Count of Conclusions | The total conclusion unit across the statements related to the graph. | _Order 18. Facts that hold only because an enabled rule concluded them._ |
| Count of Violations | The total violation unit across the disjoint checks related to the graph. | _Order 18. Disjointness checks that found both links between the same pair._ |
| Is Consistent | True when the count of violations is 0. | _Order 19. True when no enabled disjointness rule is violated._ |
| Count of Pending Conclusions | The total pending unit across the statements related to the graph. | _Order 20. Facts the rules that are on conclude and three rounds did not reach._ |
| Is Complete | True when the count of pending conclusions is 0. | _Order 21. True when nothing is left to conclude: no rule that is on has premises that hold and a conclusion that does not. The facts that hold are then exactly what the stated facts and those rules entail._ |
| Conclusions Message | Determined by priority: the no conclusions text if the count of conclusions is 0; in all other cases, an empty string. | _Order 19. The empty-state message for the conclusions panel, blank when there are conclusions._ |
| Count of Facts to Add | The total listed off unit across the statements related to the graph. | _Order 5. Listed facts that are not in effect; the Add next fact button is enabled while this is above zero._ |
| Has Facts to Add | True when the count of facts to add is greater than 0. | _Order 6. True while some listed fact can still be added._ |
| Next Fact Sort Order | The smallest sort order across the graph's statements that are listed off unit. | _Order 5. List position of the first listed fact that is not in effect._ |
| Max Activation Seq | The largest activation seq across the statements related to the graph. | _Order 1. Highest activation number used so far._ |
| Next Activation Seq | Computed as the max activation seq plus 1. | _Order 2. The activation number the next switched-on fact takes._ |
| Max Listed Sort Order | The largest sort order across the graph's statements that are listed unit. | _Order 2. Highest list position among listed facts._ |
| Next Listed Sort Order | Computed as the max listed sort order plus 1. | _Order 3. The list position a newly added fact takes._ |
| Max Sort Order | The largest sort order across the statements related to the graph. | _Order 1. Highest sort order of any fact, listed or candidate._ |
| Next Candidate Sort Order | Computed as the max sort order plus 1. | _Order 2. The sort order a new candidate fact, or a fact removed from the list, takes._ |

<details open>
<summary>Example data</summary>

| Label | Literal Quote | Literal Type Marker | Built in Source Text | User Source Text | No Conclusions Text | Rounds | Big School Min Size | Big School is on | Big School Student is on | Empty Building is on | Street Friends Play is on | Street Juggler is on | Street Sibling Fights is on | Street Favorite Color is on | Street Address is on | Street Student Cap is on | Street Go to School is on | Street Big School is on | Street School Bus is on | Street Empty School is on | Street Speed | Street Note is Closed | Name ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Violations ƒ | Is Consistent ƒ | Count of Pending Conclusions ƒ | Is Complete ƒ | Conclusions Message ƒ | Count of Facts to Add ƒ | Has Facts to Add ƒ | Next Fact Sort Order ƒ | Max Activation Seq ƒ | Next Activation Seq ƒ | Max Listed Sort Order ƒ | Next Listed Sort Order ƒ | Max Sort Order ƒ | Next Candidate Sort Order ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| South Park | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | These facts and selected rules add no further conclusions. Try another fact or rule. | 3 | 2 | true | true | true | true | true | true | true | true | true | true | true | true | true | 2 | true | South Park | 10 | 8 | 0 | true | 0 | true | — | 10 | true | 7 | 23 | 24 | 23 | 24 | 100467 | 100468 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Rule** | The rule switches: the five of her page, and the two this rebuild added (IsAddition). | — |
| Label | A defined attribute. | _The rule's name on the page._ |
| Explanation | A defined attribute. | _The rule's one-line explanation on the page._ |
| Is Enabled | True when an empty string. | _The rule's checkbox._ |
| Sort Order | A defined attribute. | _Position in the rule list._ |
| Is Addition | True when an empty string. | _TRUE for a rule this rebuild added. Her page has the five where it is FALSE, and shows no other._ |
| Name | The same as its label. | _Order 1. The rule's name._ |

<details open>
<summary>Example data</summary>

| Label | Explanation | Is Enabled | Sort Order | Is Addition | Name ƒ |
|---|---|---|---|---|---|
| Inverse | A parent link also gives a child link between the same two people. | true | 1 | false | Inverse |
| Symmetric | A friend link or a spouse link is true for both people. | true | 2 | false | Symmetric |
| Property chain | A parent of a parent is a grandparent. | false | 4 | false | Property chain |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Firing Kind** | The ways a rule can apply. Domain and range belong to one rule but are worded apart; 'disjoint' names the rule the disjointness checks answer to; 'subproperty' and 'transitive' are the two kinds this rebuild added. | — |
| Rule | A defined attribute. | _The rule switch this kind belongs to._ |
| Wording | A defined attribute. | _How a conclusion card names the rule, as in 'Worked out by the inverse rule'._ |
| Sort Order | A defined attribute. | _Order in which the page's reasoner tries the kinds for one fact._ |
| Name | The same as its wording. | _Order 1. The kind's wording._ |
| Rule Enabled | True when the linked rule is enabled. | _Order 1. Whether the owning rule is switched on._ |

<details open>
<summary>Example data</summary>

| Wording | Sort Order | Name ƒ | Rule Enabled ƒ |
|---|---|---|---|
| inverse rule | 1 | inverse rule | true |
| symmetric rule | 2 | symmetric rule | true |
| property chain rule | 3 | property chain rule | false |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Thing** | Every individual and class the page can draw. | — |
| Label | A defined attribute. | _The name the page shows._ |
| Kind | A defined attribute. | _'individual' or 'class'._ |
| Sort Order | A defined attribute. | _Position in the cast._ |
| Portrait | A defined attribute. | _The portrait drawn for this thing; set when its name matches a portrait alias._ |
| Sub Class of | A defined attribute. | _For a class: the ThingId of the broader class it is a kind of (rdfs:subClassOf). With the Subclass rule on, a member of this class is concluded to be a member of that one. Blank for an individual, and for a class that is a kind of nothing named here._ |
| Portrait Name | The display name of the thing's portrait. | _Order 1. The name on the portrait's Fandom page._ |
| Portrait Page | Taken from the linked portrait. | _Order 1. The Fandom page credited for the portrait._ |
| Portrait Image | Taken from the linked portrait. | _Order 1. The original Fandom image._ |
| Name | The same as its label. | _Order 1. The thing's name._ |
| Node Key | The same as its thing ID. | _Order 1. The key the graph draws this thing under._ |
| Count of Children | The total parent unit across the statements related to the thing. | _Order 17. People this thing is a parent of, stated or concluded._ |
| Count of Grandchildren | The total grandparent unit across the statements related to the thing. | _Order 17. People this thing is a grandparent of._ |
| Count of Descendants | The total ancestor unit across the statements related to the thing. | _Order 17. People this thing is an ancestor of._ |
| Count As Place | The total place unit across the statements related to the thing. | _Order 17. Holding attends facts whose object is this thing._ |
| Count As Subject | The total holds unit across the statements related to the thing. | _Order 17. Holding facts about this thing._ |
| Count As Object | The total holds unit across the statements related to the thing. | _Order 17. Holding facts that point at this thing._ |
| Is in Graph | True when at least one of the following holds: the count as subject is greater than 0 or the count as object is greater than 0. | _Order 18. True when the graph draws this thing._ |
| Node Kind | Determined by priority: an empty string if the kind is blank; “class” if the kind is “class”; “place” if the count as place is greater than 0; in all other cases, “person”. | _Order 18. How the graph draws the thing: a class, a place someone attends, or a person._ |

<details open>
<summary>Example data</summary>

| Label | Kind | Sort Order | Sub Class of | Portrait Name ƒ | Portrait Page ƒ | Portrait Image ƒ | Name ƒ | Node Key ƒ | Count of Children ƒ | Count of Grandchildren ƒ | Count of Descendants ƒ | Count As Place ƒ | Count As Subject ƒ | Count As Object ƒ | Is in Graph ƒ | Node Kind ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Randy | individual | 2 | — | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | Randy | Randy | 2 | 0 | 0 | 0 | 3 | 3 | true | person |
| Sharon | individual | 4 | — | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | Sharon | Sharon | 0 | 0 | 0 | 0 | 1 | 1 | true | person |
| Stan | individual | 3 | — | Stan Marsh | https://southpark.fandom.com/wiki/Stan_Marsh | https://static.wikia.nocookie.net/southpark/images/c/c6/Stan-marsh-0.png/revision/latest | Stan | Stan | 0 | 0 | 0 | 0 | 7 | 2 | true | person |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Portrait** | The page's Fandom portraits, including those for characters a reader may add. | — |
| Display Name | A defined attribute. | _The name on the portrait's Fandom page._ |
| Page | A defined attribute. | _The Fandom page credited for the portrait._ |
| Image | A defined attribute. | _The original Fandom image._ |
| Sort Order | A defined attribute. | _Position in the credits._ |
| Name | The same as its display name. | _Order 1. The portrait's name._ |

<details open>
<summary>Example data</summary>

| Display Name | Page | Image | Sort Order | Name ƒ |
|---|---|---|---|---|
| Marvin Marsh | https://southpark.fandom.com/wiki/Marvin_Marsh | https://static.wikia.nocookie.net/southpark/images/d/db/Marsh-family-grandpa-marsh-w-purple-blanket.png/revision/latest | 1 | Marvin Marsh |
| Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | 2 | Randy Marsh |
| Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | 3 | Sharon Marsh |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Portrait Aliase** | The names a portrait answers to. A new thing whose name matches an alias gets that portrait. | — |
| Portrait | A defined attribute. | _The portrait this name selects._ |
| Name | The same as its portrait alias ID. | _Order 1. The alias._ |

<details open>
<summary>Example data</summary>

| Name ƒ |
|---|
| marvin |
| marvin marsh |
| grandpa marsh |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Property** | The properties, with what the symmetric, transitive, domain and range rules read. Axioms that relate one property to another (inverse, subproperty, chain, disjoint) are rows of PropertyAxioms. Ten are her page's; isAncestorOf was added by this rebuild. | — |
| Label | A defined attribute. | _The property's wording on the page._ |
| Property Kind | A defined attribute. | _'object' links two things, 'datatype' links a thing to a value, 'type' states class membership._ |
| Datatype | A defined attribute. | _The value's XML Schema datatype for a datatype property; blank otherwise._ |
| Is User Addable | True when an empty string. | _Offered in the page's Add fact form._ |
| Has One Current Value | True when an empty string. | _The page keeps one current value per person: switching a value on replaces the earlier one._ |
| Is Symmetric | True when an empty string. | _The symmetric rule makes this link true in both directions._ |
| Is Transitive | True when an empty string. | _The transitive rule carries this link along itself: when A has it to B and B has it to C, A has it to C (owl:TransitiveProperty)._ |
| Is Out of Ontology | True when an empty string. | _The property has been taken out of this town's ontology. Its stated facts are kept but none is in effect: no rule reads them and the pages do not offer it. Blank (as a property added anywhere is) means it is in._ |
| Pick Group | A defined attribute. | _The group of the town's pop-up this property is listed under (the town's PickGroups table; a property an AI adds leaves it blank and is listed under Other)._ |
| Domain Class | A defined attribute. | _The class the domain rule gives this property's subject._ |
| Range Class | A defined attribute. | _The class the range rule gives this property's object._ |
| Sort Order | A defined attribute. | _Position in the Add fact form's property list._ |
| Value Node Label | A defined attribute. | _The small label under a value node for this property: 'role value' or 'number value'._ |
| Current Value Wording | A defined attribute. | _How the Add fact form names a replaced value, as in 'Stan now has grade level 5'._ |
| Input Name | A defined attribute. | _How the integer check names this property's value, as in 'for grade level'._ |
| Record Kind | A defined attribute. | _The word the current-record summary uses for this property's values: role, grade or school._ |
| Record Order | A defined attribute. | _Position of this property in the current-record summary._ |
| Name | The same as its label. | _Order 1. The property's wording._ |

<details open>
<summary>Example data</summary>

| Label | Property Kind | Datatype | Is User Addable | Has One Current Value | Is Symmetric | Is Transitive | Is Out of Ontology | Pick Group | Sort Order | Value Node Label | Current Value Wording | Input Name | Record Kind | Record Order | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| is parent of | object | — | true | false | false | false | false | family | 1 | — | — | — | — | — | is parent of |
| is child of | object | — | true | false | false | false | false | family | 2 | — | — | — | — | — | is child of |
| is spouse of | object | — | true | false | true | false | false | family | 3 | — | — | — | — | — | is spouse of |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Property Axiom** | Axioms that relate one property to others, as OWL states them: an inverse (owl:inverseOf), a subproperty (rdfs:subPropertyOf), a two-link chain (owl:propertyChainAxiom) or a disjoint pair (owl:propertyDisjointWith). Property is the axiom's subject, as OWL writes it. The candidate generator reads these rows. | — |
| Kind | A defined attribute. | _inverse, subproperty, chain or disjoint._ |
| Property | A defined attribute. | _The property the axiom is about: the one inverted, the narrower one of a subproperty, the one a chain derives, or the first of a disjoint pair._ |
| First | A defined attribute. | _The inverse property, the broader property a subproperty implies, the chain's first link, or the other property of a disjoint pair._ |
| Second | A defined attribute. | _The chain's second link._ |
| Name | The same as its property axiom ID. | _Order 1. The axiom's key._ |

<details open>
<summary>Example data</summary>

| Name ƒ |
|---|
| inverse:isParentOf |
| disjoint:isParentOf~isSpouseOf |
| inverse:isChildOf |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Statement** | Every fact the page can state or conclude about the cast. A listed fact appears in the page's fact list; the rest are candidates that only a rule can make hold. | — |
| Graph | A defined attribute. | _The graph the fact belongs to._ |
| Subject | A defined attribute. | _What the fact describes._ |
| Property | A defined attribute. | _How the subject connects to the object._ |
| Object Thing | A defined attribute. | _The related thing, for an object or type property._ |
| Object Value | A defined attribute. | _The literal value, for a datatype property._ |
| Is Listed | True when an empty string. | _Shown in the page's fact list._ |
| Is Built in | True when an empty string. | _One of the page's teaching facts; the reader cannot remove it._ |
| Is Detail | True when an empty string. | _One of Stan's detail facts that Show Stan's details switches on._ |
| Is Stated | True when an empty string. | _The fact's checkbox._ |
| Activation Seq | A defined attribute. | _When the fact was last switched on, as a running number; decides which value is current._ |
| Sort Order | A defined attribute. | _Position in the fact list; candidates follow the listed facts._ |
| Subject Label | Taken from the linked subject. | _Order 1. The subject's name._ |
| Property Label | Taken from the linked property. | _Order 1. The property's wording._ |
| Object Label | Taken from the linked object thing. | _Order 1. The object's name, for an object or type property._ |
| Property Datatype | Taken from the linked property. | _Order 1. The value's datatype, for a datatype property._ |
| Property Has One Current Value | True when the linked property has a one current value. | _Order 1. Whether the property keeps one current value per person._ |
| Property is Out of Ontology | True when the linked property is out of ontology. | _Order 1. Whether the property has been taken out of this town's ontology (Properties.IsOutOfOntology)._ |
| Property Domain Class | Taken from the linked property. | _Order 1. The property's domain class._ |
| Property Range Class | Taken from the linked property. | _Order 1. The property's range class._ |
| Literal Quote | Taken from the linked graph. | _Order 1. The graph's literal quote mark._ |
| Literal Type Marker | Taken from the linked graph. | _Order 1. The graph's datatype marker._ |
| Built in Source Text | Taken from the linked graph. | _Order 1. The graph's source line for a teaching fact._ |
| User Source Text | Taken from the linked graph. | _Order 1. The graph's source line for a reader's fact._ |
| Next Fact Sort Order | Taken from the linked graph. | _Order 6. List position of the next fact to add._ |
| Is Literal | True when the object thing is blank. | _Order 1. True when the object is a value rather than a thing._ |
| Object Text | Determined by priority: the object value if the object thing is blank; in all other cases, the object label. | _Order 2. The object's name or the value._ |
| Name | Computed as the subject label, followed by a space, followed by the property label, followed by a space, followed by the object text. | _Order 3. The fact in words._ |
| Words | Computed as the subject label, followed by a space, followed by the property label, followed by a space, followed by the literal quote, followed by the object value, followed by the literal quote, followed by the literal type marker, followed by the property datatype if the object thing is blank, in all other cases the object label. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 2. The fact as a conclusion card quotes it, with a literal written in Turtle form._ |
| Source | Determined by priority: the built in source text if the built in flag is set; in all other cases, the user source text. | _Order 2. Where a listed fact came from._ |
| Subject Property Key | Computed as the subject, followed by “|”, followed by the property. | _Order 1. Groups the values one subject has for one property._ |
| Latest Sibling Activation Seq | The largest activation seq across the statements related to the statement. | _Order 2. The most recent activation among this subject's values for this property._ |
| Is in Effect When Stated | True when all of the following hold: the activation seq is greater than 0 and at least one of the following holds: the property has one current value flag is not set or the activation seq is the latest sibling activation seq. | _Order 3. Switched on at some time, and switching it on again puts it in effect with the number it has: its property keeps every value, or it is the most recently switched on of this subject's values for this property. So a fact switched off and back on is the same statement as before (and the rulebook the same version)._ |
| Is in Effect | True when all of the following hold: the stated flag is set; the property is out of ontology flag is not set; and at least one of the following holds: the property has one current value flag is not set or the activation seq is the latest sibling activation seq. | _Order 3. Switched on, its property part of the town's ontology and, for a one-value property, the most recently switched-on value. Drawn as a solid line._ |
| Listed Unit | Determined by priority: 1 if the listed flag is set; in all other cases, 0. | _Order 1. 1 when the fact is in the fact list._ |
| In Effect Unit | Determined by priority: 1 if the in effect flag is set; in all other cases, 0. | _Order 4. 1 when the fact is in effect._ |
| Listed Off Unit | Determined by priority: 1 if all of the following hold: the listed flag is set and the in effect flag is not set; in all other cases, 0. | _Order 4. 1 when the fact is listed but not in effect._ |
| Is Next to Add | True when all of the following hold: the listed off unit is 1 and the sort order is the next fact sort order. | _Order 7. The fact the Add next fact button switches on._ |
| Count of Firings in Round1 | The total fired in round1 unit across the firings related to the statement. | _Order 6. Rule applications that conclude this fact by the first round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round1 | True when at least one of the following holds: the in effect flag is set or the count of firings in round1 is greater than 0. | _Order 7. TRUE when the fact is in effect or a rule has concluded it by the end of the first round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round2 | The total fired in round2 unit across the firings related to the statement. | _Order 10. Rule applications that conclude this fact by the second round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round2 | True when at least one of the following holds: the in effect flag is set or the count of firings in round2 is greater than 0. | _Order 11. TRUE when the fact is in effect or a rule has concluded it by the end of the second round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round3 | The total fired in round3 unit across the firings related to the statement. | _Order 14. Rule applications that conclude this fact by the third round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds | True when at least one of the following holds: the in effect flag is set or the count of firings in round3 is greater than 0. | _Order 15. TRUE when in effect or concluded by an enabled rule; the graph draws it. Every rule is applied to everything known, three times over, as her page's own reasoner loops (CountOfFiringsInRound1 to 3); Graphs.IsComplete says whether one more round would add anything. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Is Conclusion | True when all of the following hold: the holds flag is set and the in effect flag is not set. | _Order 16. TRUE when the fact holds only because a rule concluded it; drawn dashed. Blank otherwise: a stated fact is not a conclusion, and a fact nothing concludes is not known (never FALSE)._ |
| Holds Unit | Determined by priority: 1 if the holds flag is set; in all other cases, 0. | _Order 16. 1 when the fact holds._ |
| Conclusion Unit | Determined by priority: 1 if the conclusion flag is set; in all other cases, 0. | _Order 17. 1 when the fact is a conclusion._ |
| Concluded Round | Determined by priority: 0 if the in effect flag is set; 1 if the holds after round1 flag is set; 2 if the holds after round2 flag is set; 3 if the holds flag is set; in all other cases, 0. | _Order 16. The round in which a rule first concluded this fact; 0 for a fact that is in effect, or not known._ |
| Ancestor Unit | Determined by priority: 1 if all of the following hold: the holds flag is set and the property is “isAncestorOf”; in all other cases, 0. | _Order 16. 1 for a holding ancestor link._ |
| Parent Unit | Determined by priority: 1 if all of the following hold: the holds flag is set and the property is “isParentOf”; in all other cases, 0. | _Order 16. 1 for a holding parent link._ |
| Grandparent Unit | Determined by priority: 1 if all of the following hold: the holds flag is set and the property is “isGrandparentOf”; in all other cases, 0. | _Order 16. 1 for a holding grandparent link._ |
| Place Unit | Determined by priority: 1 if all of the following hold: the holds flag is set and the property is “attends”; in all other cases, 0. | _Order 16. 1 for a holding attends link._ |
| First Round One Order Key | The smallest round one order key across the statement's firings that are round one single fired unit. | _Order 7. Order key of the first one-premise rule application that concludes this fact from a stated fact, in the first round._ |
| Snap Position | Determined by priority: the sort order if the in effect flag is set; 100000 plus the first round one order key if the first round one order key is greater than 0; the concluded round times 1000000 plus the sort order if the holds flag is set; in all other cases, 0. | _Order 17. Where the page's reasoner meets this fact as a premise: a stated fact at its list position; a fact a one-premise rule concluded from a stated fact after every stated fact, in the order it was concluded (her page's order); any other conclusion after those, by its round._ |
| First Fired Order Key | The smallest order key across the statement's firings that are fired unit. | _Order 20. Order key of the first rule application that concludes this fact, in the page reasoner's order._ |
| Subject Node Key | The same as its subject. | _Order 1. The graph node this fact starts from._ |
| Object Node Key | Determined by priority: “literal|”, followed by the object value, followed by “|”, followed by the property datatype if the object thing is blank; in all other cases, the object thing. | _Order 2. The graph node this fact points at: the thing, or one node per value and datatype._ |
| Object Thing Node Kind | Taken from the linked object thing. | _Order 19. How the graph draws the object thing._ |
| Object Node Kind | Determined by priority: “value” if the object thing is blank; in all other cases, the object thing node kind. | _Order 20. How the graph draws the object: a value, a class, a place or a person._ |
| Object Value Node Label | Taken from the linked property. | _Order 1. The small label under a value node._ |
| Count of Violations As First | The total violation unit across the disjoint checks related to the statement. | _Order 18. Violated disjointness checks naming this fact first._ |
| Count of Violations As Second | The total violation unit across the disjoint checks related to the statement. | _Order 18. Violated disjointness checks naming this fact second._ |
| Is in Contradiction | True when at least one of the following holds: the count of violations as first is greater than 0 or the count of violations as second is greater than 0. | _Order 19. Part of a contradiction the disjoint rule found; drawn in the alarm colour._ |
| Count of Pending Firings | The total pending unit across the firings related to the statement. | _Order 18. Rule applications whose premises hold while this fact does not: what a further round would conclude._ |
| Pending Unit | Determined by priority: 1 if the count of pending firings is greater than 0; in all other cases, 0. | _Order 19. 1 when the rules that are on conclude this fact, and three rounds did not reach it._ |

<details open>
<summary>Example data</summary>

| Object Value | Is Listed | Is Built in | Is Detail | Is Stated | Activation Seq | Sort Order | Subject Label ƒ | Property Label ƒ | Object Label ƒ | Property Datatype ƒ | Property Has One Current Value ƒ | Property is Out of Ontology ƒ | Property Domain Class ƒ | Property Range Class ƒ | Literal Quote ƒ | Literal Type Marker ƒ | Built in Source Text ƒ | User Source Text ƒ | Next Fact Sort Order ƒ | Is Literal ƒ | Object Text ƒ | Name ƒ | Words ƒ | Source ƒ | Subject Property Key ƒ | Latest Sibling Activation Seq ƒ | Is in Effect When Stated ƒ | Is in Effect ƒ | Listed Unit ƒ | In Effect Unit ƒ | Listed Off Unit ƒ | Is Next to Add ƒ | Count of Firings in Round1 ƒ | Holds After Round1 ƒ | Count of Firings in Round2 ƒ | Holds After Round2 ƒ | Count of Firings in Round3 ƒ | Holds ƒ | Is Conclusion ƒ | Holds Unit ƒ | Conclusion Unit ƒ | Concluded Round ƒ | Ancestor Unit ƒ | Parent Unit ƒ | Grandparent Unit ƒ | Place Unit ƒ | First Round One Order Key ƒ | Snap Position ƒ | First Fired Order Key ƒ | Subject Node Key ƒ | Object Node Key ƒ | Object Thing Node Kind ƒ | Object Node Kind ƒ | Object Value Node Label ƒ | Count of Violations As First ƒ | Count of Violations As Second ƒ | Is in Contradiction ƒ | Count of Pending Firings ƒ | Pending Unit ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| — | false | false | false | false | 0 | 100007 | Randy | is parent of | Sharon | — | false | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 7 | false | Sharon | Randy is parent of Sharon | Randy is parent of Sharon | Stated by you on this page. | Randy\|isParentOf | 3 | false | false | 0 | 0 | 0 | false | 0 | — | 0 | — | 0 | — | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0.0 | 0.0 | 0.0 | Randy | Sharon | person | person | — | 0 | 0 | false | 0 | 0 |
| — | true | true | false | true | 2 | 2 | Randy | is parent of | Stan | — | false | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 7 | false | Stan | Randy is parent of Stan | Randy is parent of Stan | Stated as a teaching example on this page. | Randy\|isParentOf | 3 | true | true | 1 | 1 | 0 | false | 0 | true | 1 | true | 1 | true | — | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0.0 | 2.0 | 2010002110000000.0 | Randy | Stan | person | person | — | 0 | 0 | false | 0 | 0 |
| — | true | true | false | true | 3 | 3 | Randy | is parent of | Shelly | — | false | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 7 | false | Shelly | Randy is parent of Shelly | Randy is parent of Shelly | Stated as a teaching example on this page. | Randy\|isParentOf | 3 | true | true | 1 | 1 | 0 | false | 0 | true | 1 | true | 1 | true | — | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0.0 | 3.0 | 2010003110000000.0 | Randy | Shelly | person | person | — | 0 | 0 | false | 0 | 0 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Firing** | Every way a rule could conclude a candidate fact from the facts that hold: one row per rule application, with the round it fires in. | — |
| Kind | A defined attribute. | _How the rule applies._ |
| Rule | A defined attribute. | _The rule switch._ |
| Target | A defined attribute. | _The fact this application concludes._ |
| First | A defined attribute. | _The premise._ |
| Second | A defined attribute. | _The second premise, for the property chain._ |
| Rule Enabled | True when the linked rule is enabled. | _Order 1. Whether the rule is switched on._ |
| Kind Wording | Taken from the linked kind. | _Order 1. How the card names the rule._ |
| Kind Sort Order | Taken from the linked kind. | _Order 1. The kind's place in the reasoner's order._ |
| Target Subject Label | Taken from the linked target. | _Order 2. The concluded fact's subject._ |
| Target Property Label | Taken from the linked target. | _Order 2. The concluded fact's property._ |
| Target Object Text | Taken from the linked target. | _Order 3. The concluded fact's object._ |
| Target is Conclusion | True when the linked target is a conclusion. | _Order 17. Whether the concluded fact is new._ |
| Target Subject Node Key | Taken from the linked target. | _Order 2. The concluded fact's subject node._ |
| Target Object Node Key | Taken from the linked target. | _Order 3. The concluded fact's object node._ |
| Target First Fired Order Key | Taken from the linked target. | _Order 21. The order key of the concluded fact's first application._ |
| First Words | Taken from the linked first. | _Order 3. The premise as the card quotes it._ |
| Second Words | Taken from the linked second. | _Order 3. The second premise as the card quotes it._ |
| First is in Effect | True when the linked first is in effect. | _Order 4. Whether the premise is in effect._ |
| First Property | Taken from the linked first. | _Order 1. The premise's property key, as the card's axiom names it._ |
| First Property Domain Class | Taken from the linked first. | _Order 2. The premise property's domain class._ |
| First Property Range Class | Taken from the linked first. | _Order 2. The premise property's range class._ |
| First Sort Order | Taken from the linked first. | _Order 1. The premise's list position._ |
| Second is in Effect | True when the linked second is in effect. | _Order 4. Whether the second premise is in effect._ |
| First Holds After Round1 | True when the linked first is holds after round1. | _Order 8. Whether the premise holds after the first round._ |
| Second Holds After Round1 | True when the linked second is holds after round1. | _Order 8. Whether the second premise holds after the first round._ |
| First Holds After Round2 | True when the linked first is holds after round2. | _Order 12. Whether the premise holds after the second round._ |
| Second Holds After Round2 | True when the linked second is holds after round2. | _Order 12. Whether the second premise holds after the second round._ |
| First Holds | True when the linked first is holds. | _Order 16. Whether the premise holds._ |
| Second Holds | True when the linked second is holds. | _Order 16. Whether the second premise holds._ |
| Target Holds | True when the linked target is holds. | _Order 16. Whether the concluded fact holds._ |
| Target Property | Taken from the linked target. | _Order 1. The concluded fact's property key, as the card's axiom names it._ |
| Target Property is Out of Ontology | True when the linked target is out of ontology. | _Order 2. Whether the concluded fact's property is taken out of the town's ontology._ |
| Applies | True when all of the following hold: the rule enabled flag is set and the target property is out of ontology flag is not set. | _Order 3. The rule is on and what it concludes is a property of the ontology: a property taken out of it concludes nothing, as it states nothing (2026-12-15, so grandparent and ancestor, which nobody states, can be switched off)._ |
| First Snap Position | Taken from the linked first. | _Order 18. Where the reasoner meets the premise._ |
| Second Snap Position | Taken from the linked second. | _Order 18. Where the reasoner meets the second premise._ |
| Fired in Round1 Unit | Determined by priority: 1 if all of the following hold: the applies flag is set; the first is in effect flag is set; and at least one of the following holds: the second is blank or the second is in effect flag is set; in all other cases, 0. | _Order 5. 1 when the rule is on and this application's premises are among facts that are in effect: it fires in the first round._ |
| Fired in Round2 Unit | Determined by priority: 1 if all of the following hold: the applies flag is set; the first holds after round1 flag is set; and at least one of the following holds: the second is blank or the second holds after round1 flag is set; in all other cases, 0. | _Order 9. 1 when the rule is on and this application's premises are among what holds after the first round: it fires in the second round._ |
| Fired in Round3 Unit | Determined by priority: 1 if all of the following hold: the applies flag is set; the first holds after round2 flag is set; and at least one of the following holds: the second is blank or the second holds after round2 flag is set; in all other cases, 0. | _Order 13. 1 when the rule is on and this application's premises are among what holds after the second round: it fires in the third round._ |
| Round One Single Fired Unit | Determined by priority: 1 if all of the following hold: the fired in round1 unit is 1 and the second is blank; in all other cases, 0. | _Order 6. 1 when this is a one-premise application that fires from a stated fact, in the first round._ |
| Round One Order Key | Computed as the first sort order times 10 plus the kind sort order. | _Order 2. For a one-premise application: its place in the reasoner's first round._ |
| Pending Unit | Determined by priority: 1 if all of the following hold: the applies flag is set; the first holds flag is set; at least one of the following holds: the second is blank or the second holds flag is set; and the target holds flag is not set; in all other cases, 0. | _Order 17. 1 when the rule is on and the premises hold, and the conclusion does not: three rounds were not enough to reach it._ |
| Fired Unit | The same as its fired in round3 unit. | _Order 14. 1 when this application fires in one of the three rounds._ |
| Round | Determined by priority: 1 if the fired in round1 unit is 1; 2 if the fired in round2 unit is 1; 3 if the fired in round3 unit is 1; in all other cases, 0. | _Order 14. The round in which this application first fires: 1 when every premise is a stated fact, 2 when a premise was concluded in the first round, and so on; 0 when it does not fire._ |
| Order Key | Computed as the round times 1000000000000000 plus the first snap position times 100000000 plus the kind sort order times 10000000 plus 0 if the second is blank, in all other cases the second snap position. | _Order 19. The page reasoner's order: by round, then premise, then rule kind, then second premise._ |
| Is Chosen | True when all of the following hold: the fired unit is 1; the target is conclusion flag is set; and the order key is the target first fired order key. | _Order 22. The application the conclusions panel shows for its fact: the first one in the reasoner's order._ |
| Card Text | Determined by priority: “Worked out by the ”, followed by the kind wording, followed by “ from “”, followed by the first words, followed by “””, followed by “ and “”, followed by the second words, followed by “”” if at least one of the following holds: the kind is “chain” or the kind is “transitive”, in all other cases “ and “”, followed by the first property, followed by “ has domain ”, followed by the first property domain class, followed by “”” if the kind is “domain”, in all other cases “ and “”, followed by the first property, followed by “ has range ”, followed by the first property range class, followed by “”” if the kind is “range”, in all other cases “ and “”, followed by the first property, followed by “ is a subproperty of ”, followed by the target property, followed by “””, followed by a period if the chosen flag is set; in all other cases, an empty string. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 23. The conclusion card's provenance line, in the page's wording._ |
| Name | The same as its firing ID. | _Order 1. The application's key._ |

<details open>
<summary>Example data</summary>

| Rule Enabled ƒ | Kind Wording ƒ | Kind Sort Order ƒ | Target Subject Label ƒ | Target Property Label ƒ | Target Object Text ƒ | Target is Conclusion ƒ | Target Subject Node Key ƒ | Target Object Node Key ƒ | Target First Fired Order Key ƒ | First Words ƒ | Second Words ƒ | First is in Effect ƒ | First Property ƒ | First Property Domain Class ƒ | First Property Range Class ƒ | First Sort Order ƒ | Second is in Effect ƒ | First Holds After Round1 ƒ | Second Holds After Round1 ƒ | First Holds After Round2 ƒ | Second Holds After Round2 ƒ | First Holds ƒ | Second Holds ƒ | Target Holds ƒ | Target Property ƒ | Target Property is Out of Ontology ƒ | Applies ƒ | First Snap Position ƒ | Second Snap Position ƒ | Fired in Round1 Unit ƒ | Fired in Round2 Unit ƒ | Fired in Round3 Unit ƒ | Round One Single Fired Unit ƒ | Round One Order Key ƒ | Pending Unit ƒ | Fired Unit ƒ | Round ƒ | Order Key ƒ | Is Chosen ƒ | Card Text ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | inverse rule | 1 | Sharon | is child of | Randy | — | Sharon | Randy | 0.0 | Randy is parent of Sharon | — | false | isParentOf | — | — | 100007 | — | — | — | — | — | — | — | — | isChildOf | false | true | 0.0 | — | 0 | 0 | 0 | 0 | 1000071.0 | 0 | 0 | 0 | 10000000.0 | false | — | inverse:Randy\|isParentOf\|Sharon>Sharon\|isChildOf\|Randy |
| true | inverse rule | 1 | Stan | is child of | Randy | true | Stan | Randy | 1000000210000000.0 | Randy is parent of Stan | — | true | isParentOf | — | — | 2 | — | true | — | true | — | true | — | true | isChildOf | false | true | 2.0 | — | 1 | 1 | 1 | 1 | 21.0 | 0 | 1 | 1 | 1000000210000000.0 | true | Worked out by the inverse rule from “Randy is parent of Stan”. | inverse:Randy\|isParentOf\|Stan>Stan\|isChildOf\|Randy |
| true | inverse rule | 1 | Shelly | is child of | Randy | true | Shelly | Randy | 1000000310000000.0 | Randy is parent of Shelly | — | true | isParentOf | — | — | 3 | — | true | — | true | — | true | — | true | isChildOf | false | true | 3.0 | — | 1 | 1 | 1 | 1 | 31.0 | 0 | 1 | 1 | 1000000310000000.0 | true | Worked out by the inverse rule from “Randy is parent of Shelly”. | inverse:Randy\|isParentOf\|Shelly>Shelly\|isChildOf\|Randy |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Disjoint Check** | Every pair the disjointness rule watches: the same two people linked by two disjoint properties. | — |
| Graph | A defined attribute. | _The graph._ |
| Rule | A defined attribute. | _The rule switch._ |
| First | A defined attribute. | _The first link._ |
| Second | A defined attribute. | _The disjoint link between the same pair, in the same direction._ |
| Rule Enabled | True when the linked rule is enabled. | _Order 1. Whether the disjointness rule is on._ |
| First Holds | True when the linked first is holds. | _Order 16. Whether the first link holds._ |
| Second Holds | True when the linked second is holds. | _Order 16. Whether the second link holds._ |
| Subject Label | Taken from the linked first. | _Order 2. The person recorded with both links._ |
| Object Label | Taken from the linked first. | _Order 2. The other person._ |
| Violation Unit | Determined by priority: 1 if all of the following hold: the rule enabled flag is set; the first holds flag is set; and the second holds flag is set; in all other cases, 0. | _Order 17. 1 when both links hold._ |
| Alarm Text | Determined by priority: “Contradiction found. ”, followed by the subject label, followed by “ is recorded as both parent and spouse of ”, followed by the object label, followed by “. Check those facts and the selected disjoint rule.” if the violation unit is 1; in all other cases, an empty string. | _Order 18. The page's contradiction alert, blank when there is none._ |
| Name | The same as its disjoint check ID. | _Order 1. The check's key._ |

<details open>
<summary>Example data</summary>

| Rule Enabled ƒ | First Holds ƒ | Second Holds ƒ | Subject Label ƒ | Object Label ƒ | Violation Unit ƒ | Alarm Text ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|
| false | — | true | Randy | Sharon | 0 | — | Randy\|isParentOf\|Sharon~isSpouseOf |
| false | true | — | Randy | Stan | 0 | — | Randy\|isParentOf\|Stan~isSpouseOf |
| false | true | — | Randy | Shelly | 0 | — | Randy\|isParentOf\|Shelly~isSpouseOf |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | A defined attribute. | _The vocabulary's name._ |
| Namespace | A defined attribute. | _The IRI every term of the vocabulary starts with._ |
| Homepage | A defined attribute. | _Where the vocabulary is described._ |
| Sort Order | A defined attribute. | _Position in the list._ |
| Name | The same as its label. | _Order 1. The vocabulary's name._ |

<details open>
<summary>Example data</summary>

| Label | Namespace | Homepage | Sort Order | Name ƒ |
|---|---|---|---|---|
| Jessica Talisman's explainer model | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/ | 1 | Jessica Talisman's explainer model |
| Schema.org | https://schema.org/ | https://schema.org/ | 2 | Schema.org |
| FOAF (Friend of a Friend) | http://xmlns.com/foaf/0.1/ | http://xmlns.com/foaf/spec/ | 3 | FOAF (Friend of a Friend) |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | A defined attribute. | _The class or individual of this ontology the link is about; blank when it is about a property._ |
| Property | A defined attribute. | _The property of this ontology the link is about; blank when it is about a thing._ |
| Relation | A defined attribute. | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | A defined attribute. | _The outside vocabulary._ |
| Local Name | A defined attribute. | _The outside term's name within its vocabulary._ |
| Sort Order | A defined attribute. | _Position in the list._ |
| Namespace | Taken from the linked vocabulary. | _Order 1. The vocabulary's namespace._ |
| Thing Label | Taken from the linked thing. | _Order 1. The thing's name._ |
| Property Label | Taken from the linked property. | _Order 1. The property's wording._ |
| Curie | Computed as the vocabulary, followed by “:”, followed by the local name. | _Order 1. The outside term as prefix:name._ |
| Term Label | Determined by priority: the property label if the thing is blank; in all other cases, the thing label. | _Order 2. The name of the thing or property the link is about._ |
| Name | Computed as the term label, followed by a space, followed by the relation, followed by a space, followed by the curie. | _Order 3. The link in words._ |

<details open>
<summary>Example data</summary>

| Relation | Local Name | Sort Order | Namespace ƒ | Thing Label ƒ | Property Label ƒ | Curie ƒ | Term Label ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|---|
| is | Person | 1 | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | Person | — | explainer:Person | Person | Person is explainer:Person |
| is | School | 2 | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | School | — | explainer:School | School | School is explainer:School |
| is | Stan | 3 | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | Stan | — | explainer:Stan | Stan | Stan is explainer:Stan |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Competency Question** | Questions an ontologist would ask of this ontology, written from Talisman's explainer (not from the axioms), each with the answer it expects and the rules it is asked with. orchestration/owl_reasoner.py ask answers them by the engine's values, by HermiT and by SHACL's closed world. | — |
| Question | A defined attribute. | _The question in words._ |
| Subject | A defined attribute. | _What the question asks about._ |
| Property | A defined attribute. | _The link or kind asked about (isA for "is a")._ |
| Object | A defined attribute. | _The thing or class asked about._ |
| Expected | A defined attribute. | _The answer an ontologist expects: holds, does-not-hold or not-known (open world: nothing says either way)._ |
| Rules on | A defined attribute. | _The rules the question is asked with, comma separated (Rules ids): it is asked only when every one is on._ |
| Source | A defined attribute. | _What in Talisman's explainer the question comes from._ |
| Sort Order | A defined attribute. | _Position in the list._ |

<details open>
<summary>Example data</summary>

| Question | Expected | Rules on | Source | Sort Order |
|---|---|---|---|---|
| Is Stan a child of Randy? | holds | inverse | The inverse rule: a parent link read the other way. | 1 |
| Is Sharon Randy's spouse? | holds | symmetric | The symmetric rule: a marriage holds both ways. | 2 |
| Is Kyle Stan's friend? | holds | symmetric | The symmetric rule: a friendship holds both ways. | 3 |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Scenario** | The page's buttons. Each one is a fact baseline, explicit fact changes and rule settings, applied in that order. | — |
| Graph | A defined attribute. | _The graph._ |
| Label | A defined attribute. | _The button's text._ |
| Note | A defined attribute. | _The note shown under the buttons after this one is pressed; blank clears it._ |
| Sort Order | A defined attribute. | _Position among the buttons._ |
| Button Group | A defined attribute. | _'stan' for the two imagined changes, 'facts' for the buttons under the fact list._ |
| Is Primary | True when an empty string. | _Drawn as the filled button._ |
| Fact Baseline | A defined attribute. | _What happens to every listed fact first: keep, built-in (teaching facts on, others off), built-in-detail, all-off, activate-all (each switched on in list order), or next (the next fact on)._ |
| Layout | A defined attribute. | _The node layout the graph returns to; blank keeps the current positions._ |
| Clears Selection | True when an empty string. | _Clears the selected node or line._ |
| Clears Form Message | True when an empty string. | _Clears the Add fact form's message._ |
| Everyone Leaves | True when an empty string. | _Every individual leaves the town when this scenario runs (the whole cast, as Leave town did); their facts go with them. Undo brings them back._ |
| Picks Default | True when an empty string. | _For a template (ButtonGroup reset): whether a pick (a relationship, a rule or a defined class) with no ScenarioPicks row is on or off in it. Blank: the template does not touch the picks. A template lists only what differs from its default, so a relationship added later is in the full town and out of the others without anybody editing the others._ |
| Name | The same as its label. | _Order 1. The button's text._ |
| Graph Has Facts to Add | True when the linked graph has a facts to add. | _Order 7. Whether a listed fact can still be added._ |
| Is Available | True when at least one of the following holds: the fact baseline is not “next” or the graph has facts to add flag is set. | _Order 8. False only for Add next fact once every listed fact is in effect._ |

<details open>
<summary>Example data</summary>

| Label | Note | Sort Order | Button Group | Is Primary | Fact Baseline | Layout | Clears Selection | Clears Form Message | Everyone Leaves | Picks Default | Name ƒ | Graph Has Facts to Add ƒ | Is Available ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Move Stan to grade 5 | This imagined change updates Stan’s grade to 5. His identifier, Person statement and family links stay the same. His other selected details are unchanged. | 1 | stan | false | keep | — | true | true | false | — | Move Stan to grade 5 | true | true |
| Stan leaves school | This imagined change clears Stan’s current school details. His identifier, Person statement and family links remain. Removing a current fact does not say that its opposite is true; school history needs dates. | 2 | stan | false | keep | — | true | true | false | — | Stan leaves school | true | true |
| Add next fact | — | 3 | facts | true | next | — | false | false | false | — | Add next fact | true | true |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Scenario Fact Change** | Fact changes a button makes after its baseline. A blank object key matches every listed value of the property. | — |
| Scenario | A defined attribute. | _The button._ |
| Subject | A defined attribute. | _The subject whose facts change._ |
| Property | A defined attribute. | _The property whose facts change._ |
| Object Key | A defined attribute. | _The object thing's key or the literal value; blank for every listed value._ |
| Action | A defined attribute. | _'on' switches the fact on as the newest value; 'off' switches it off._ |
| Adds to List | True when an empty string. | _Adds the fact to the fact list first when it is not listed._ |
| Sort Order | A defined attribute. | _Order of the change within the button._ |
| Name | The same as its scenario fact change ID. | _Order 1. The change's key._ |

<details open>
<summary>Example data</summary>

| Object Key | Action | Adds to List | Sort Order | Name ƒ |
|---|---|---|---|---|
| Person | on | true | 1 | stan-grade-five:Stan\|isA\|Person |
| 5 | on | true | 2 | stan-grade-five:Stan\|hasGradeLevel\|5 |
| Person | on | true | 3 | stan-leaves-school:Stan\|isA\|Person |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Scenario Rule Setting** | Rule switches a button sets. | — |
| Scenario | A defined attribute. | _The button._ |
| Rule | A defined attribute. | _The rule switch._ |
| Is Enabled | True when an empty string. | _The state the button puts the switch in._ |
| Name | The same as its scenario rule setting ID. | _Order 1. The setting's key._ |

<details open>
<summary>Example data</summary>

| Is Enabled | Name ƒ |
|---|---|
| false | reset-original:inverse |
| false | reset-original:symmetric |
| false | reset-original:chain |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Scenario Pick** | What each template of the town's pop-up has on: a relationship, a rule or a defined class per row, beside the template's PicksDefault. Updating a template as a set is editing its rows here. | — |
| Scenario | A defined attribute. | _The template (a Scenarios row of ButtonGroup reset)._ |
| Pick Kind | A defined attribute. | _relationship (Pick is a Properties key), rule (a Rules key) or defined (a switch field of the Graphs row: BigSchoolIsOn...)._ |
| Pick | A defined attribute. | _The key of the pick, by its kind._ |
| Is on | True when an empty string. | _Whether the template has the pick on. A pick with no row here follows the template's PicksDefault._ |
| Name | The same as its scenario pick ID. | _Order 1. The row's key._ |

<details open>
<summary>Example data</summary>

| Pick Kind | Pick | Is on | Name ƒ |
|---|---|---|---|
| relationship | isParentOf | true | basic-town:isParentOf |
| relationship | isChildOf | true | basic-town:isChildOf |
| relationship | isSpouseOf | true | basic-town:isSpouseOf |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Scenario Departure** | An individual who leaves the town when a scenario runs. | — |
| Scenario | A defined attribute. | _The scenario._ |
| Thing | A defined attribute. | _The individual who leaves the town when the scenario runs (a name, not a link: the row stays when they have gone)._ |
| Name | The same as its scenario departure ID. | _Order 1. The row's key._ |

<details open>
<summary>Example data</summary>

| Thing | Name ƒ |
|---|---|
| NorthParkHigh | basic-town:NorthParkHigh |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Node Layout** | Node positions in the graph's 380 by 480 drawing, one set per layout. | — |
| Layout | A defined attribute. | _The layout: 'default' or 'stan-details'._ |
| Node Key | A defined attribute. | _The node: a thing's key, or literal\|value\|datatype._ |
| X | A defined attribute. | _Horizontal position._ |
| Y | A defined attribute. | _Vertical position._ |
| Name | The same as its node layout ID. | _Order 1. The position's key._ |

<details open>
<summary>Example data</summary>

| Layout | Node Key | X | Y | Name ƒ |
|---|---|---|---|---|
| default | Marvin | 70 | 45 | default:Marvin |
| default | Randy | 195 | 125 | default:Randy |
| default | Sharon | 318 | 55 | default:Sharon |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Layout Slot** | Places for nodes no layout positions, used in turn. | — |
| Sort Order | A defined attribute. | _Order in which slots are used._ |
| X | A defined attribute. | _Horizontal position._ |
| Y | A defined attribute. | _Vertical position._ |
| Name | The same as its layout slot ID. | _Order 1. The slot's key._ |

<details open>
<summary>Example data</summary>

| Sort Order | X | Y | Name ƒ |
|---|---|---|---|
| 1 | 330 | 135 | slot-1 |
| 2 | 45 | 120 | slot-2 |
| 3 | 330 | 400 | slot-3 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Page Text** | The page's wording, one row per string. {name}-style placeholders are filled by the page. | — |
| Text | A defined attribute. | _The string._ |
| Name | The same as its page text ID. | _Order 1. The string's key._ |

<details open>
<summary>Example data</summary>

| Text | Name ƒ |
|---|---|
| South Park Ontology Explainer, on one rulebook | page-title |
| A rulebook rebuild of the explainer by | byline-prefix |
| Jessica Talisman | byline-author |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Engine** | The execution engines the page can be computed by. Each is a build output of this rulebook. | — |
| Label | A defined attribute. | _The engine's name in the switcher._ |
| Substrate | A defined attribute. | _The conformance harness's name for this substrate._ |
| Is Default | True when an empty string. | _The engine a first visit starts on, on every tab; the header then computes every page with the engine picked there._ |
| Description | A defined attribute. | _What computes the page on this engine._ |
| Sort Order | A defined attribute. | _Position in the switcher._ |
| Name | The same as its label. | _Order 1. The engine's name._ |

<details open>
<summary>Example data</summary>

| Label | Substrate | Is Default | Description | Sort Order | Name ƒ |
|---|---|---|---|---|---|
| Postgres views | effortless-postgres | false | Every value is a column of a generated view; the database computes it when the page reads it. | 1 | Postgres views |
| TypeScript | effortless-typescript | true | The generated TypeScript computes every field from the same rows, with no database. | 2 | TypeScript |
| OWL and SHACL rules | effortless-owl | false | The generated ontology and SHACL rules, run over the same rows by a SPARQL engine. | 3 | OWL and SHACL rules |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Rulebook Tool** | What each rulebook tool adds, for each form of the rulebook. The explainer page and the ontology form's editor list the ontology form's tools; the concept form's editor lists the concept form's. The two forms are the same facts, so they list the same tools. | — |
| Label | A defined attribute. | _The tool's name._ |
| Adds | A defined attribute. | _What it adds, for this form of the rulebook._ |
| Href | A defined attribute. | _Where its link goes; 'editor' means this form's running rulebook editor._ |
| Link Text | A defined attribute. | _The link's text._ |
| Sort Order | A defined attribute. | _Position in the panel._ |
| Form | A defined attribute. | _Which form of the rulebook the tool is about: ontology (things, properties, statements) or concept (tables)._ |
| Name | The same as its label. | _Order 1. The tool's name._ |

<details open>
<summary>Example data</summary>

| Label | Adds | Href | Link Text | Sort Order | Form | Name ƒ |
|---|---|---|---|---|---|---|
| Interchangeable engines | The same page, computed by Postgres views, generated TypeScript or the generated OWL and SHACL rules. Switch with the control above; nothing else changes. | — | — | 1 | ontology | Interchangeable engines |
| Conformance | Every engine's answers for the current facts, compared value by value with the conformance harness's own rule for when two values are equal. | — | — | 2 | ontology | Conformance |
| Explainer | Hover a dotted value for its rule in plain words and its witness: the values it came from, down to the stated facts. | /rulebook-explainer-dag/pages/index.html | Open the explainer | 3 | ontology | Explainer |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Stop** | The line of stops, where the app opens: the forms one rulebook is shown in, in walking order. Every stop is the same page: its own editor on the left, the town's graph on the right. | — |
| Number | A defined attribute. | _The stop's place in the line, from 1. The line returns to its first stop after its last._ |
| Label | A defined attribute. | _The stop's name._ |
| Chip Label | A defined attribute. | _The stop's name in the line of stops in the header, where there is little room._ |
| Shows | A defined attribute. | _What a reader sees at this stop: the form the rulebook is shown in._ |
| Adds | A defined attribute. | _What a reader can add at this stop._ |
| Editor Path | A defined attribute. | _The page of this app the stop shows on its left side: the stop's own editor. The town's graph is on the right of every stop._ |
| Form | A defined attribute. | _Which form of the rulebook the stop acts on (ontology, concept or sdlaf): the header's engines, tools and files are that form's._ |
| File Kind | A defined attribute. | _The kind of file the stop sends out and takes back (owl, linkml or excel); blank for a stop that is edited in place or only read._ |
| Opens Alone | A defined attribute. | _Which side of the stop opens with the whole page, until a reader shares it out in this browser (left or right; blank for both sides). The Graph stop opens on its own left side, her page, because the town's graph on the right is a graph of the same town._ |
| Name | The same as its label. | _Order 1. The stop's name._ |

<details open>
<summary>Example data</summary>

| Number | Label | Chip Label | Shows | Adds | Editor Path | Form | File Kind | Opens Alone | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|
| 1 | South Park | South Park | A page made for this town, on the same model: South Park Street, where who lives where and who goes to school, on foot or by bus, is worked out in the page from the town's facts. | A person, a marriage, a parent or a school place, on the graph beside it: the street rearranges itself. | /sdlaf-model/street/ | sdlaf | — | — | South Park |
| 2 | Graph | Graph | Talisman's explainer: the cast, the links between them and what follows. | A fact, by the form or by dragging one person onto another; a rule, by its switch. | /v1/index.html?frame=editor | ontology | — | left | Graph |
| 3 | OWL and SHACL | OWL and SHACL | The Turtle an ontologist opens, edited on the page, and the SHACL checks beside it, which are only read. | An axiom or a fact, typed into the text, or into the file in a tool such as Protégé. | /v2/stop-owl.html?frame=editor | ontology | owl | — | OWL and SHACL |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Rulebook Version** | The versions of the rulebook after version 1, one row per version. Version 1 is this rulebook file, what the platform builds; every later version is a Save in the app, kept here, in the app's own database, and never in this file. A database the build loads again from this file has none (Dev's versions go with it); a published stage's database keeps its own. The app reads them from the view and writes the base table, and keeps the table out of the town: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. Make v1 writes a version into the rulebook file as the new version 1. | — |
| Number | A defined attribute. | _The version's number, 2 or more (version 1 is the rulebook file). A Save whose rows say what a kept version says is that version again and adds no row._ |
| Version Name | A defined attribute. | _The name the version was saved under; blank when it was given none._ |
| Hash | A defined attribute. | _SHA-256 of what the version says: every table's fields and stored rows, without the __meta__ rows that only name the version (rulebook-version, version-name). Two versions that say the same have the same hash._ |
| Saved At | A defined attribute. | _When the version was saved._ |
| Base Number | A defined attribute. | _The version the rows were changed from when this one was saved._ |
| Engine | A defined attribute. | _The engine the town was computed by when this version was saved (an Engines row): the engine it runs on when it is opened again, unless another is picked. Blank on a version saved before this was kept: it then runs on the default engine._ |
| Town | A defined attribute. | _The town this is a version of (a Towns row), when the site keeps towns for the people who sign in: Number then counts within that town. Blank: a version of the site's own one town._ |
| Is Template | True when an empty string. | _Whether this version is offered to everybody as a template to start a new town from. Only an admin marks one._ |
| Set Aside At | A defined attribute. | _Blank while the row is a version. Set when Make v1 made a version the new version 1: the versions kept until then are set aside, not deleted, and the Versions page no longer lists them._ |
| Rows JSON | A defined attribute. | _The version's stored rows as JSON text: each table's name and its rows, stored fields only._ |
| Name | Computed as “v”, followed by the number. | _Order 1. The version as the Versions page names it._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Rulebook Edit** | The edits made to the rows since they were last a saved version, one row per changed row, so that Undo and Redo can take them back and forward change by change. The rows themselves are in the running app (they are the unsaved changes); this is their record, kept in the app's own database beside the versions, and never in this file. A Save, a Discard, a Switch, a file taken in and a database loaded again start the record over. The app reads and writes it with plain SQL and keeps the table out of the town: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. | — |
| Baseline | A defined attribute. | _The state of the rows this edit was made on (an id the app makes each time the rows become a saved version, are discarded or are loaded again). An edit of another baseline is of no use: its rows are gone._ |
| Change Number | A defined attribute. | _The number of the change this row is part of. One change by the reader (a row removed, a triple stated, a file taken in) may touch many rows, and Undo and Redo take it back or forward as one._ |
| Step in Change | A defined attribute. | _The order of this row inside its change._ |
| Table Name | A defined attribute. | _The table whose row was changed._ |
| Row Key | A defined attribute. | _The key of the row that was changed._ |
| Before JSON | A defined attribute. | _The row as it was, as JSON text; blank when the change added it._ |
| After JSON | A defined attribute. | _The row as it became, as JSON text; blank when the change removed it._ |
| Row Index | A defined attribute. | _Where the row stands among its table's rows, so that a row taken away comes back in its place._ |
| Is Undone | True when an empty string. | _True while the change is taken back (it is what Redo does again). A new change drops the ones that are taken back._ |
| Edited At | A defined attribute. | _When the change was made._ |
| Name | Computed as the table name, followed by a space, followed by the row key. | _Order 1. The row as the list of edits names it._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Table** | One row per table in this rulebook, mirrored from its structure by the Sync step. Security permissions and delivery features point at these rows rather than at bare table names. | — |
| Table Name | A defined attribute. | _The rulebook table name again, kept as a plain column so it can be displayed and filtered like any other field._ |
| Description | A defined attribute. | _What this table holds. Copied from the rulebook on first sync and never overwritten afterwards, so edits made here stick._ |
| Is Meta Table | True when an empty string. | _True when this table exists to serve the editor or a module (an ERB table, a settings bag) rather than the domain. Set by sync._ |
| Is Tenant Scoped | True when an empty string. | _True when rows of this table belong to one tenant and must be filtered by tenant for every non-exempt role._ |
| Tenant Parent Table | A defined attribute. | _For a tenant-scoped table with no tenant column of its own: the parent table the tenant is reached through._ |
| Tenant Parent Field | A defined attribute. | _The field on this table that points at TenantParentTable, when tenancy is inherited from a parent._ |
| Sort Order | A defined attribute. | _Display order in lists and reports._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Field** | One row per field of every table in this rulebook, mirrored by the Sync step. Field-level permissions point at these rows. | — |
| ERB Table | A defined attribute. | _The table this field belongs to._ |
| Field Name | A defined attribute. | _The field name as it appears in the rulebook schema._ |
| Field Type | A defined attribute. | _How the value is produced: raw, calculated, lookup, relationship or aggregation. Only raw and relationship fields are real columns on the base table._ |
| Datatype | A defined attribute. | _The rulebook datatype: string, integer, number, boolean, datetime._ |
| Is Primary Key | True when an empty string. | _True for the field that identifies a row of its table._ |
| Description | A defined attribute. | _What this field means. Copied from the rulebook on first sync and never overwritten afterwards._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Role** | A named role that users hold. Its default CRUD and default row filter apply to every table unless an ERBRoleTablePermissions row overrides them. Each role becomes a database role and gets its own schema of permitted views. | — |
| Title | A defined attribute. | _Human-readable name shown in the editor._ |
| Description | A defined attribute. | _What this role is for and who typically holds it._ |
| Default CRUD | A defined attribute. | _Default permissions as any subset of the letters C, R, U and D, for example R or CRUD. Applies to every table with no override._ |
| Default Row Filter | A defined attribute. | _Default row restriction as a predicate, for example customer_email = {{email}}. Empty means every row. Overridden per table by ERBRoleTablePermissions.RowFilter._ |
| Is Admin Equivalent | True when an empty string. | _True for a role that bypasses every restriction and sees every table and row._ |
| Is Tenant Exempt | True when an empty string. | _True for a role allowed to see across tenants; tenant-scoped tables then need no row filter for it._ |
| Sort Order | A defined attribute. | _Display order._ |

<details open>
<summary>Example data</summary>

| Title | Description | Default CRUD | Default Row Filter | Is Admin Equivalent | Is Tenant Exempt | Sort Order |
|---|---|---|---|---|---|---|
| Administrator | Sees and changes everything. The project owner holds it. | CRUD | — | true | true | 1 |
| Reader | A visitor who explores the ontology, adds facts and switches rules to see what follows. | CRUD | — | false | false | 2 |
| Ontology editor | The person who keeps the cast, facts and rules up to date. | CRUD | — | false | false | 3 |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB User** | The people and service accounts that sign in to the application, each holding one role. Identity helpers can resolve a signed-in user to a row here by email or external id. | — |
| Email Address | A defined attribute. | _The email address the user signs in with. Unique._ |
| Display Name | A defined attribute. | _Name shown in the application._ |
| ERB Role | A defined attribute. | _The role this user holds._ |
| External User ID | A defined attribute. | _The subject (sub) claim of the identity provider token, when the application resolves users by id rather than email._ |
| Is Active | True when an empty string. | _False disables the account without deleting its history._ |

<details open>
<summary>Example data</summary>

| Email Address | Display Name | External User ID | Is Active |
|---|---|---|---|
| ej@effortlessapi.com | Ej effortless | — | true |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Role Table Permission** | A per-table override of one role default CRUD and row filter. A table with no row here inherits the role defaults. | — |
| ERB Role | A defined attribute. | _The role this override belongs to._ |
| ERB Table | A defined attribute. | _The table being overridden._ |
| CRUD | A defined attribute. | _Permissions for this table as a subset of C, R, U and D. Empty means no access._ |
| Row Filter | A defined attribute. | _Row restriction for this table as a predicate; may use {{variable}} placeholders. Empty falls back to the role default filter._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Role Field Permission** | A per-field override for one role, used to hide or protect individual columns such as cost, margin or personal data that the table-level grant would otherwise expose. | — |
| ERB Role | A defined attribute. | _The role this override belongs to._ |
| ERB Field | A defined attribute. | _The field being overridden._ |
| CRUD | A defined attribute. | _Permissions for this field as a subset of C, R, U and D. Omitting R removes the column from the role view; omitting U removes it from the role update grant._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Context Variable** | The identity facts a row filter may refer to as {{name}}. Each becomes a generated helper function app.name() that reads the current transaction token or resolves from other helpers. Seeded with user_id, email and role. | — |
| Datatype | A defined attribute. | _The value type: string, integer, number or boolean. Drives the cast applied in generated SQL._ |
| Source | A defined attribute. | _jwt-claim to read a claim from the transaction token, or resolver to compute the value with ResolverSql._ |
| Claim Path | A defined attribute. | _For jwt-claim: the claim to read, for example email or app_metadata.tenant._ |
| Resolver SQL | A defined attribute. | _For resolver: a SQL expression returning one value; may call other helpers such as app.email()._ |
| Description | A defined attribute. | _What this variable represents and where its value ultimately comes from._ |

<details open>
<summary>Example data</summary>

| Datatype | Source | Claim Path | Resolver SQL | Description |
|---|---|---|---|---|
| string | jwt-claim | sub | — | The identity provider subject of the signed-in user. |
| string | jwt-claim | email | — | The email address of the signed-in user. |
| string | resolver | — | select erb_role from public.vw_erb_users where lower(email_address) = lower(app.email()) limit 1 | The role of the signed-in user, looked up in ERBUsers by email. |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Package** | The commercial packages work is sold in. Every epic and feature routes to one package. | — |
| Title | A defined attribute. | _Package name shown in the report._ |
| Description | A defined attribute. | _One or two sentences on what the package gives, shown under its title on the proposal._ |
| Primary Phase | A defined attribute. | _The build phase this package is mainly delivered in._ |
| Sort Order | A defined attribute. | _Display order._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Epic** | The large themes user stories are grouped under. Each epic belongs to one package. | — |
| Title | A defined attribute. | _Epic name shown in the report._ |
| Description | A defined attribute. | _One line on what the epic covers, shown under its title on the proposal._ |
| Price Adjustment | A defined attribute. | _The amount the epic itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. An epic priced as a whole carries its price here and its stories 0. Blank is none._ |
| Single Package | True when an empty string. | _True sells the epic as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. The stories keep their prices as internal bookkeeping; the epic price is their sum plus its PriceAdjustment._ |
| Image URL | A defined attribute. | _A picture shown with the epic on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Package | A defined attribute. | _The package this epic is sold as part of._ |
| Sort Order | A defined attribute. | _Display order within the package._ |

<details open>
<summary>Example data</summary>

| Title | Description | Price Adjustment | Single Package | Image URL | Sort Order |
|---|---|---|---|---|---|
| Her explainer page | Tab one: the page as it was introduced. Readers see the town as a graph, state a fact, switch rules and are told why a conclusion holds. | — | — | — | 1 |
| The ontology as structured data | Tab two: the same facts, rules and properties as statements and grids an editor can change, instead of text. | — | — | — | 2 |
| The concept view | Tab three: the same ontology shaped conceptually, as tables of people, places and classes with a column for each property. | — | — | — | 3 |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Feature** | A concrete capability within an epic. Stories point at a feature, and the feature routes them to a package. | — |
| Title | A defined attribute. | _Feature name._ |
| ERB Epic | A defined attribute. | _The epic this feature belongs to._ |
| ERB Package | A defined attribute. | _The package this feature is delivered in; blank inherits the epic package._ |
| Sort Order | A defined attribute. | _Display order within the epic._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Effort Class** | Complexity bands a story is placed in. The weight multiplies acceptance criteria into units of work, so it moves the price. The most demanding band must be named G3. | — |
| Title | A defined attribute. | _Band name such as Routine or Demanding._ |
| Complexity Weight | A defined attribute. | _Multiplier applied per acceptance criterion. Must be non-zero for any band a story uses._ |
| Sort Order | A defined attribute. | _Display order from easiest to hardest._ |

<details open>
<summary>Example data</summary>

| Title | Complexity Weight | Sort Order |
|---|---|---|
| Routine | 1 | 1 |
| Involved | 1.6 | 2 |
| Demanding | 2.5 | 3 |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Delivery Discipline** | How every quoted price divides across kinds of work. The client-visible shares must sum to 100. | — |
| Title | A defined attribute. | _Discipline name._ |
| Share Percent | A defined attribute. | _Percentage of every price attributed to this discipline._ |
| Description | A defined attribute. | _What this discipline covers._ |
| Client Visible | True when an empty string. | _False hides the discipline from the client-facing report and from the sum-to-100 check._ |
| Sort Order | A defined attribute. | _Display order._ |

<details open>
<summary>Example data</summary>

| Title | Share Percent | Description | Client Visible | Sort Order |
|---|---|---|---|---|
| Build | 70 | Modelling and generation. | true | 1 |
| Assurance | 30 | Testing and acceptance. | true | 2 |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Build Phase** | The phases work is scheduled and priced in. Exactly one phase is the current bid. | — |
| Phase Number | A defined attribute. | _Ordinal of this phase in the plan._ |
| Title | A defined attribute. | _Phase name shown in the report._ |
| Description | A defined attribute. | _One or two sentences on what the phase delivers, shown under its title on the proposal._ |
| Price Adjustment | A defined attribute. | _The amount the phase itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. A phase priced as a whole carries its price here and its stories 0. Blank is none. Not QuotedPrice, which only suggests story prices._ |
| Single Package | True when an empty string. | _True sells the phase as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. Its stories and epics keep their prices as internal bookkeeping._ |
| Image URL | A defined attribute. | _A picture shown with the phase on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| Quoted Price | A defined attribute. | _The price quoted for this phase, in the currency of the proposal._ |
| Duration Months | A defined attribute. | _Planned duration in months._ |
| Phase Kind | A defined attribute. | _fixed-price, time-and-materials or priced-option. Drives the commercial grouping._ |
| Is Current Bid | True when an empty string. | _True for the single phase this document is asking for._ |

<details open>
<summary>Example data</summary>

| Phase Number | Title | Description | Price Adjustment | Single Package | Image URL | Quoted Price | Duration Months | Phase Kind | Is Current Bid |
|---|---|---|---|---|---|---|---|---|---|
| 1 | The first release | The South Park ontology as one town you can look at and change from four sides. It starts on the original explainer page, then the same facts become editable statements, concept tables and one cohesive model, and the same town goes out to Excel and back and is edited in the rulebook editor. A change made anywhere shows up on every other tab, and the home tab always keeps the original layout. | — | — | — | — | — | fixed-price | true |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB User Story** | The atom of scope: one selectable piece of work, placed in a phase, an epic, a feature and an effort class. | — |
| Req ID | A defined attribute. | _The requirement identifier shown to the client, for example ACC-01._ |
| Story Text | A defined attribute. | _The story in the form: as a role I can do something so that outcome._ |
| Short Title | A defined attribute. | _What the person gets, in a few words, the line the proposal leads with (for example "My wallet"). Blank shows the story text._ |
| Description | A defined attribute. | _What the story gives, as the proposal tells it: a sentence or a short paragraph in plain words (Markdown). The story text stays the formal statement._ |
| Image URL | A defined attribute. | _A picture shown with the story on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Build Phase | A defined attribute. | _The phase this story is delivered in._ |
| ERB Epic | A defined attribute. | _The epic this story sits under. Read directly, not inferred through the feature._ |
| ERB Feature | A defined attribute. | _The feature this story implements._ |
| ERB Effort Class | A defined attribute. | _The complexity band, chosen by what the work is._ |
| Depends on Story | A defined attribute. | _A story that must exist before this one. Drives the scope cascade; must be acyclic._ |
| Needs New Rulebook Modelling | True when an empty string. | _True when delivering this story requires new core modelling in the rulebook._ |
| Spike Coverage Percent | A defined attribute. | _How much of this story was prototyped before the bid, as a percentage._ |
| Rulebook Gap Note | A defined attribute. | _The note shown when the story needs new modelling._ |
| Roadblock | A defined attribute. | _When set, the story is waiting on someone outside the build._ |
| Is in Scope | True when an empty string. | _False when the customer left this story out of the scope they picked (the feature menu, the report scope selector). Blank counts as in scope. Deselecting a story must deselect everything that depends on it._ |
| ERB Role | A defined attribute. | _The ERBRoles id of the persona this story serves. The proposal menu groups stories Role, then Epic. A plain id rather than a relationship, so Delivery works with Security off._ |
| Price | A defined attribute. | _The final price of this story, in the currency of the proposal. A stored number, never derived: an estimate may suggest it, and once it is written here it is the price._ |
| Priority | A defined attribute. | _Order of importance, 1 first. The proposal menu lists stories in this order within an epic._ |
| Is Offered | True when an empty string. | _False keeps the story off the proposal menu. Blank counts as offered._ |
| Is Included by Default | True when an empty string. | _True ticks the story when a prospect first opens the proposal (its prerequisites come with it)._ |
| Is Required | True when an empty string. | _True makes the story part of the base every pick must include: the prospect cannot untick it, and its prerequisites are required with it. Blank counts as optional._ |

<details open>
<summary>Example data</summary>

| Req ID | Story Text | Short Title | Description | Image URL | Needs New Rulebook Modelling | Spike Coverage Percent | Rulebook Gap Note | Roadblock | Is in Scope | ERB Role | Price | Priority | Is Offered | Is Included by Default | Is Required |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| US-001 | As a Reader, I can see the people, places and classes as a graph with their links, so that I understand who is related to whom. | See the town as a graph | The first thing a reader sees: every person and place with a portrait, and the stated facts drawn as links between them. | — | — | — | — | — | false | customer | 200 | 1 | true | true | true |
| US-002 | As a Reader, I can state a new fact, so that I see what follows from it. | Add a fact and watch it ripple | A small form to say something new about the cast; the graph updates and anything newly concluded is marked as concluded. | — | — | — | — | — | false | customer | 200 | 2 | true | true | false |
| US-003 | As a Reader, I can switch each rule on or off, so that I see what each rule contributes. | Switch the rules on and off | One switch per rule. Turning one off removes what only it concluded; turning it on brings it back. | — | — | — | — | — | false | customer | 200 | 3 | true | true | true |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Acceptance Criterion** | What is being committed to for a story, one testable statement per row. The unit of pricing and the acceptance ledger. | — |
| ERB User Story | A defined attribute. | _The story this criterion belongs to._ |
| Criterion | A defined attribute. | _The testable statement._ |
| Sort Order | A defined attribute. | _The order criteria are read in._ |
| Depends on Criterion | A defined attribute. | _A criterion that must pass before this one is meaningful._ |
| Is Accepted | True when an empty string. | _True once the client has accepted this criterion as met._ |
| Accepted At | A defined attribute. | _When IsAccepted was last set true. Cleared when the acceptance is withdrawn._ |
| Accepted by | A defined attribute. | _Who accepted it: an email address or a name. Blank when the editor does not know._ |

<details open>
<summary>Example data</summary>

| Criterion | Sort Order | Is Accepted | Accepted At | Accepted by |
|---|---|---|---|---|
| Every person and place in the cast appears as a node with a portrait or a label. | 1 | false | — | — |
| Each stated fact is drawn as a labelled link between its two nodes. | 2 | false | — | — |
| The graph fits and is readable on a phone screen 360px wide. | 3 | false | — | — |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Proposal Section** | Your own prose for the proposal, keyed by section. A meta table that drives the document only. | — |
| Section Key | A defined attribute. | _Which section this targets, for example what-this-is or cost-curve._ |
| Title | A defined attribute. | _Heading override; blank keeps the shipped heading._ |
| Body | A defined attribute. | _The prose. Supports **bold**, *italic* and {placeholder} facts._ |
| Mode | A defined attribute. | _replace, append or prepend; default append._ |
| Sort Order | A defined attribute. | _Order within a section key._ |
| Client Visible | True when an empty string. | _False hides this row from the client-facing document._ |

<details open>
<summary>Example data</summary>

| Section Key | Title | Body | Mode | Sort Order | Client Visible |
|---|---|---|---|---|---|
| masthead | The South Park Ontology Explainer | — | — | 1 | true |
| thesis | One town, four tabs, one set of facts | Start on the original explainer page, then edit the same ontology as statements, as concepts and as one cohesive model, through Excel or in the rulebook editor, and watch every change show up everywhere else. You pick from {{stories}} stories; your pick comes to {{total}}. | — | 2 | true |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Status Snapshot** | The delivery status at one moment, appended whenever acceptance or scope changes, so progress over time is a list of rows (a burn-up), not git archaeology. Counts cover the in-scope stories only. | — |
| Taken At | A defined attribute. | _When this status was recorded._ |
| ERB Build Phase | A defined attribute. | _The phase that was the current bid when the snapshot was taken._ |
| Stories in Scope | A defined attribute. | _How many stories were in scope._ |
| Criteria Total | A defined attribute. | _Acceptance criteria across the in-scope stories._ |
| Criteria Accepted | A defined attribute. | _Of those, how many were accepted._ |
| Units Total | A defined attribute. | _Units of work in scope: criteria times their story effort weight._ |
| Units Accepted | A defined attribute. | _Units of work accepted._ |
| Accepted Percent | A defined attribute. | _UnitsAccepted as a percentage of UnitsTotal, 0 to 100._ |
| Note | A defined attribute. | _What changed, for example criterion acc-01-a accepted._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Story Dependency** | One row per prerequisite: the story cannot be delivered without the one it depends on. A story may need several. Together with ERBUserStories.DependsOnStory these edges must stay acyclic; picking a story brings every prerequisite, dropping one takes every dependent. | — |
| ERB User Story | A defined attribute. | _The story that has the prerequisite._ |
| Depends on Story | A defined attribute. | _The story it needs first._ |
| Note | A defined attribute. | _Why the dependency exists, when it is not obvious._ |

<details open>
<summary>Example data</summary>

| Note |
|---|
| The concept tables are one of the forms that must show a change. |
| The model is one of the forms that must show a change. |
| The concepts it returns are the concept tables. |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Proposal Line** | Proposal lines beyond the stories: a deliverable we build, a service, a licence, maintenance, or a third party cost passed through at cost. Every amount is a stored number. The build total of a pick is its stories plus its one-time build lines; a percent line is a percent of that build total, worked out at pick time. | — |
| Title | A defined attribute. | _The line as the customer reads it._ |
| Description | A defined attribute. | _What it covers._ |
| Kind | A defined attribute. | _build (a deliverable we build: counts toward the build total), service (time-based work such as lab or field-trial support), license, maintenance, pass-through (a third party cost charged at cost: never discounted, shown apart from our price) or other._ |
| Basis | A defined attribute. | _fixed (Amount), percent (Percent of the picked build total: stories plus one-time build lines) or hourly (Hours times HourlyRate)._ |
| Amount | A defined attribute. | _The amount of a fixed line._ |
| Percent | A defined attribute. | _The percent of a percent line, 0 to 100._ |
| Hours | A defined attribute. | _The hours of an hourly line._ |
| Hourly Rate | A defined attribute. | _The rate of an hourly line._ |
| Recurrence | A defined attribute. | _one-time, monthly or yearly._ |
| Yearly Amount | A defined attribute. | _For a monthly line: what it costs paid a year at a time (500 for a 50 a month line). Set, the customer chooses to pay monthly or yearly; blank, monthly only._ |
| Is Optional | True when an empty string. | _True lets the customer leave the line out._ |
| Is Included by Default | True when an empty string. | _For an optional line: true ticks it when the proposal first opens._ |
| Is Estimate | True when an empty string. | _True when Amount is our estimate of a price someone else sets (a licence, lab fees): shown as an estimate until their quote replaces it._ |
| Line Group | A defined attribute. | _The heading the line is listed under on the menu, such as Getting to the field or Third-party costs. Blank lists it under its kind._ |
| Sort Order | A defined attribute. | _Display order._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Discount Tier** | Volume discount tiers. When the discountable total of a pick (every one-time line and story that is not pass-through) reaches MinimumAmount, Percent comes off it; the highest tier reached applies. Recurring and pass-through amounts are never discounted. | — |
| Title | A defined attribute. | _The tier as the customer reads it._ |
| Minimum Amount | A defined attribute. | _The discountable total at which the tier starts._ |
| Percent | A defined attribute. | _The discount, 0 to 100._ |
| Sort Order | A defined attribute. | _Display order._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **App User** | The people who may sign in. There is no sign-up: a proven email address only gets someone in when it is a row here and IsActive. Roles come from this table, never from a token. Added by the effortless-magic-links seed because the project had no table of people of its own. | — |
| Email Address | A defined attribute. | _The address the person signs in with. Matched case-blind against the email they prove._ |
| Display Name | A defined attribute. | _How the app shows this person._ |
| App Role | A defined attribute. | _What the person may do: a row of AppRoles (admin, member, ...)._ |
| Is Active | True when an empty string. | _False keeps the row but lets the person in no more, open sessions included._ |
| Name | The same as its display name. | _Order 1. Display label for this person._ |

<details open>
<summary>Example data</summary>

| Email Address | Display Name | Is Active | Name ƒ |
|---|---|---|---|
| admin@southpark.test | Town Admin | true | Town Admin |
| stan@southpark.test | Stan | true | Stan |
| ej@effortlessapi.com | EJ | true | EJ |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **App Role** | What a signed-in person may be. A person's AppRole points here; policies ask app.has_role('<AppRoleId>'). Added by the effortless-magic-links seed because the project had no roles of its own. | — |
| Title | A defined attribute. | _How the app shows the role._ |
| Description | A defined attribute. | _What someone holding it does._ |
| Name | The same as its title. | _Order 1. Display label for this role._ |

<details open>
<summary>Example data</summary>

| Title | Description | Name ƒ |
|---|---|---|
| Admin | Sees and changes everything, manages who may sign in. | Admin |
| Member | Uses the app. | Member |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Customization** | SQL the rulebook's field model cannot express, carried with the rulebook to Dev and to every published stage (update-effortless-schema.sql). A row named for a lettered file is that file's SQL. | — |
| Name | A defined attribute. | _The file it becomes (02b-customize-functions.sql, 04b-customize-policies.sql, ...) or the object an override replaces._ |
| Customization Type | A defined attribute. | _FunctionOverride or SchemaOverride for an override; anything for a named file._ |
| SQL Code | A defined attribute. | _The SQL._ |
| SQL Target | A defined attribute. | _Empty or Postgres._ |

<details open>
<summary>Example data</summary>

| Name | Customization Type | SQL Code | SQL Target |
|---|---|---|---|
| 02b-customize-functions.sql | Custom | -- >>> effortless-magic-links (02b-customize-functions.sql; written by server/magic-links/scripts/install.mjs from magic-links.config.json: change the config and re-run it, never edit here)<br>-- The database half of sign-in (effortless-magic-links). Becomes the seed's block in the<br>-- project's ERBCustomizations row "02b-customize-functions.sql", so it reaches Dev (the build<br>-- seeds postgres/02b-customize-functions.sql from it) and every published stage (the release<br>-- runs it inside update-effortless-schema.sql, as the database owner). Idempotent.<br>--<br>-- The chain: a person proves an email (magic-links, checked by the project's server), the<br>-- server asks auth.issue_session(email) for this app's own session, and every request runs<br>-- inside auth.sign_in(session), which checks it and keeps the claims for that transaction.<br>-- The policies (the 04b block) read app.session().<br>--<br>-- Sessions are HS256 tokens signed with a key that belongs to THIS database: made here on<br>-- first install, kept in auth.ml_key, which no request role can read. A Dev session is worth<br>-- nothing on Production, and there is no key to copy around.<br>--<br>-- Placeholders {{...}} are filled from magic-links.config.json by server/sql.js.<br><br>CREATE SCHEMA IF NOT EXISTS auth;<br>CREATE SCHEMA IF NOT EXISTS app;<br>GRANT USAGE ON SCHEMA auth TO PUBLIC;<br>GRANT USAGE ON SCHEMA app TO PUBLIC;<br><br>CREATE TABLE IF NOT EXISTS auth.ml_key (<br>  id         integer     PRIMARY KEY DEFAULT 1 CHECK (id = 1),<br>  k_ipad     bytea       NOT NULL,<br>  k_opad     bytea       NOT NULL,<br>  created_at timestamptz NOT NULL DEFAULT now()<br>);<br>-- stage = 'live' once a published stage has started against this database. Never undone.<br>CREATE TABLE IF NOT EXISTS auth.ml_settings (<br>  key   text PRIMARY KEY,<br>  value text NOT NULL<br>);<br>REVOKE ALL ON auth.ml_key, auth.ml_settings FROM PUBLIC;<br><br>-- ---------------------------------------------------------------- bytes<br><br>CREATE OR REPLACE FUNCTION auth.ml_xor(b bytea, pad integer) RETURNS bytea<br>LANGUAGE plpgsql IMMUTABLE AS $f$<br>DECLARE out bytea := b; i integer;<br>BEGIN<br>  FOR i IN 0 .. length(b) - 1 LOOP<br>    out := set_byte(out, i, get_byte(b, i) # pad);<br>  END LOOP;<br>  RETURN out;<br>END $f$;<br><br>CREATE OR REPLACE FUNCTION auth.ml_b64url(b bytea) RETURNS text<br>LANGUAGE sql IMMUTABLE AS $f$ SELECT translate(encode(b, 'base64'), E'+/=\n', '-_') $f$;<br><br>CREATE OR REPLACE FUNCTION auth.ml_b64url_decode(p text) RETURNS bytea<br>LANGUAGE sql IMMUTABLE AS $f$<br>  SELECT decode(translate(p, '-_', '+/') \|\| repeat('=', (4 - length(p) % 4) % 4), 'base64')<br>$f$;<br><br>-- The key: 64 random bytes (the SHA-256 block size), stored as the two padded halves HMAC uses.<br>-- gen_random_uuid() is core since Postgres 13 and draws from the strong random source.<br>INSERT INTO auth.ml_key (id, k_ipad, k_opad)<br>SELECT 1, auth.ml_xor(k, 54), auth.ml_xor(k, 92)<br>  FROM (SELECT sha256(convert_to(gen_random_uuid()::text \|\| gen_random_uuid()::text, 'UTF8'))<br>            \|\| sha256(convert_to(gen_random_uuid()::text \|\| gen_random_uuid()::text, 'UTF8')) AS k) s<br>ON CONFLICT (id) DO NOTHING;<br><br>-- HMAC-SHA256(key, msg) = H(k_opad \|\| H(k_ipad \|\| msg)). Only the owner's own functions call it.<br>CREATE OR REPLACE FUNCTION auth.ml_hmac(msg text) RETURNS bytea<br>LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  SELECT sha256(k.k_opad \|\| sha256(k.k_ipad \|\| convert_to(msg, 'UTF8'))) FROM auth.ml_key k WHERE k.id = 1<br>$f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_hmac(text) FROM PUBLIC;<br><br>-- ---------------------------------------------------------------- live or simulated<br><br>CREATE OR REPLACE FUNCTION auth.is_live() RETURNS boolean<br>LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  SELECT coalesce((SELECT s.value = 'live' FROM auth.ml_settings s WHERE s.key = 'stage'), false)<br>$f$;<br><br>-- One way. The project's server calls it when it starts on a published stage.<br>CREATE OR REPLACE FUNCTION auth.go_live() RETURNS void<br>LANGUAGE sql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  INSERT INTO auth.ml_settings (key, value) VALUES ('stage', 'live')<br>  ON CONFLICT (key) DO UPDATE SET value = 'live'<br>$f$;<br><br>-- ---------------------------------------------------------------- the people (the mapping)<br><br>-- One approved person, read through the users view as the owner (row security off, so it<br>-- works before anyone is signed in). Late-bound: a project whose users table has not been<br>-- built yet still installs, and finds nobody.<br>CREATE OR REPLACE FUNCTION auth.ml_user(p_email text, p_key text)<br>RETURNS TABLE (user_key text, email text, name text, active boolean, roles text[], extra jsonb)<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog, public SET row_security = off AS $f$<br>BEGIN<br>  RETURN QUERY<br>  SELECT (u."app_user_id")::text, lower((u."email_address")::text), (u."display_name")::text,<br>         (coalesce(u."is_active", true)), (array_remove(string_to_array(replace(coalesce(u."app_role"::text, ''), ' ', ''), ','), '')), ('{}'::jsonb)<br>    FROM public."vw_app_users" u<br>   WHERE CASE WHEN p_key IS NOT NULL THEN (u."app_user_id")::text = p_key<br>              ELSE lower((u."email_address")::text) = lower(p_email) END<br>   ORDER BY (coalesce(u."is_active", true)) DESC<br>   LIMIT 1;<br>EXCEPTION WHEN undefined_table OR undefined_column THEN<br>  RETURN;<br>END $f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_user(text, text) FROM PUBLIC;<br><br>-- Before any code is sent: is this an approved, active person? Says nothing else.<br>CREATE OR REPLACE FUNCTION auth.email_is_approved(p_email text) RETURNS boolean<br>LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  SELECT coalesce((SELECT u.active FROM auth.ml_user(p_email, NULL) u), false)<br>$f$;<br><br>-- ---------------------------------------------------------------- sessions<br><br>CREATE OR REPLACE FUNCTION auth.ml_sign(claims jsonb) RETURNS text<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>DECLARE input text;<br>BEGIN<br>  input := auth.ml_b64url(convert_to('{"alg":"HS256","typ":"JWT"}', 'UTF8'))<br>        \|\| '.' \|\| auth.ml_b64url(convert_to(claims::text, 'UTF8'));<br>  RETURN input \|\| '.' \|\| auth.ml_b64url(auth.ml_hmac(input));<br>END $f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_sign(jsonb) FROM PUBLIC;<br><br>CREATE OR REPLACE FUNCTION auth.ml_issue(p_email text, p_simulated boolean) RETURNS text<br>LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>DECLARE u record; now_s bigint := floor(extract(epoch FROM clock_timestamp()));<br>BEGIN<br>  IF p_simulated AND auth.is_live() THEN<br>    RAISE EXCEPTION 'magic_links: this database has run real sign-in; simulated users are refused for good';<br>  END IF;<br>  SELECT * INTO u FROM auth.ml_user(p_email, NULL);<br>  IF NOT FOUND OR NOT u.active THEN RETURN NULL; END IF;<br>  RETURN auth.ml_sign(<br>    u.extra<br>    \|\| jsonb_build_object('iss', 'effortless-magic-links', 'sub', u.user_key, 'email', u.email,<br>                          'name', u.name, 'roles', to_jsonb(u.roles), 'role', u.roles[1],<br>                          'iat', now_s, 'exp', now_s + 28800)<br>    \|\| CASE WHEN p_simulated THEN '{"simulated": true}'::jsonb ELSE '{}'::jsonb END);<br>END $f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_issue(text, boolean) FROM PUBLIC;<br><br>-- After the email is proven (the project's server checks the magic-links token). NULL when the<br>-- address is not an approved, active person.<br>CREATE OR REPLACE FUNCTION auth.issue_session(p_email text) RETURNS text<br>LANGUAGE sql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$ SELECT auth.ml_issue(p_email, false) $f$;<br><br>-- Dev's "pick your user": the same session, marked simulated. Refused on a live database.<br>CREATE OR REPLACE FUNCTION auth.issue_simulated_session(p_email text) RETURNS text<br>LANGUAGE sql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$ SELECT auth.ml_issue(p_email, true) $f$;<br><br>-- The claims of a good session, refreshed from the person's row (roles, name, extra claims), or<br>-- NULL: a bad signature, expired, simulated on a live database, or the person is gone or inactive.<br>CREATE OR REPLACE FUNCTION auth.read_session(token text) RETURNS jsonb<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>DECLARE parts text[]; claims jsonb; u record;<br>BEGIN<br>  IF token IS NULL OR token !~ '^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$' THEN RETURN NULL; END IF;<br>  parts := string_to_array(token, '.');<br>  IF auth.ml_b64url(auth.ml_hmac(parts[1] \|\| '.' \|\| parts[2])) <> parts[3] THEN RETURN NULL; END IF;<br>  claims := convert_from(auth.ml_b64url_decode(parts[2]), 'UTF8')::jsonb;<br>  IF coalesce((claims ->> 'exp')::numeric, 0) <= extract(epoch FROM clock_timestamp()) THEN RETURN NULL; END IF;<br>  IF coalesce((claims ->> 'simulated')::boolean, false) AND auth.is_live() THEN RETURN NULL; END IF;<br>  SELECT * INTO u FROM auth.ml_user(NULL, claims ->> 'sub');<br>  IF NOT FOUND OR NOT u.active THEN RETURN NULL; END IF;<br>  RETURN claims \|\| u.extra<br>      \|\| jsonb_build_object('email', u.email, 'name', u.name, 'roles', to_jsonb(u.roles), 'role', u.roles[1]);<br>END $f$;<br><br>-- Every request: BEGIN; SELECT auth.sign_in($session); <the query>; COMMIT.<br>-- Keeps the claims for this transaction (app.jwt, which the editor's generated RBAC helpers read<br>-- too) and, on a connection that row-level security does not hold (a superuser, as in Dev, or the<br>-- tables' owner), switches to ml_app so it does. No SET clause on purpose: one would scope the<br>-- role change to the function.<br>CREATE OR REPLACE FUNCTION auth.sign_in(token text) RETURNS text<br>LANGUAGE plpgsql VOLATILE AS $f$<br>DECLARE c jsonb; unheld boolean;<br>BEGIN<br>  c := auth.read_session(token);<br>  IF c IS NULL THEN<br>    RAISE EXCEPTION 'invalid_session: sign in again' USING ERRCODE = '28000';<br>  END IF;<br>  PERFORM pg_catalog.set_config('app.jwt', c::text, true);<br>  SELECT r.rolsuper OR r.rolbypassrls INTO unheld FROM pg_catalog.pg_roles r WHERE r.rolname = current_user;<br>  IF NOT unheld THEN<br>    unheld := EXISTS (SELECT 1 FROM pg_catalog.pg_class t JOIN pg_catalog.pg_namespace n ON n.oid = t.relnamespace<br>                       WHERE n.nspname = 'public' AND t.relkind IN ('r', 'p') AND t.relowner = (SELECT oid FROM pg_catalog.pg_roles WHERE rolname = current_user));<br>  END IF;<br>  IF unheld THEN<br>    IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_roles WHERE rolname = 'ml_app')<br>       OR NOT pg_catalog.pg_has_role(current_user, 'ml_app', 'MEMBER') THEN<br>      RAISE EXCEPTION 'magic_links: % is not held to row-level security, and there is no ml_app role it may run as', current_user;<br>    END IF;<br>    PERFORM pg_catalog.set_config('role', 'ml_app', true);<br>  END IF;<br>  RETURN c ->> 'email';<br>END $f$;<br><br>-- Code that must act for nobody in particular (a webhook, bookkeeping) on a published stage,<br>-- where the app's connection is held to row-level security: BEGIN; SELECT auth.as_system(); ...<br>CREATE OR REPLACE FUNCTION auth.as_system() RETURNS void<br>LANGUAGE sql VOLATILE AS $f$ SELECT pg_catalog.set_config('app.ml_system', 'on', true) $f$;<br><br>-- Dev's pick-your-user list. Refused on a live database.<br>CREATE OR REPLACE FUNCTION auth.simulated_users()<br>RETURNS TABLE (user_key text, email text, name text, roles text[])<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog, public SET row_security = off AS $f$<br>BEGIN<br>  IF auth.is_live() THEN RAISE EXCEPTION 'magic_links: simulated users are refused on a live database'; END IF;<br>  RETURN QUERY<br>  SELECT (u."app_user_id")::text, lower((u."email_address")::text), (u."display_name")::text, (array_remove(string_to_array(replace(coalesce(u."app_role"::text, ''), ' ', ''), ','), ''))<br>    FROM public."vw_app_users" u<br>   WHERE (coalesce(u."is_active", true)) AND (u."email_address") IS NOT NULL<br>   ORDER BY 4, 3, 2;<br>EXCEPTION WHEN undefined_table OR undefined_column THEN<br>  RETURN;<br>END $f$;<br><br>-- How many active people hold the admin role (the setup screen's "ready to publish").<br>CREATE OR REPLACE FUNCTION auth.admin_count() RETURNS integer<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog, public SET row_security = off AS $f$<br>DECLARE n integer;<br>BEGIN<br>  SELECT count(*) INTO n FROM public."vw_app_users" u<br>   WHERE (coalesce(u."is_active", true)) AND EXISTS (SELECT 1 FROM unnest(array_remove(string_to_array(replace(coalesce(u."app_role"::text, ''), ' ', ''), ','), '')) r WHERE lower(r) = lower('admin'));<br>  RETURN n;<br>EXCEPTION WHEN undefined_table OR undefined_column THEN<br>  RETURN 0;<br>END $f$;<br><br>-- ---------------------------------------------------------------- what policies read<br><br>CREATE OR REPLACE FUNCTION app.session() RETURNS jsonb<br>LANGUAGE sql STABLE AS $f$ SELECT coalesce(nullif(current_setting('app.jwt', true), '')::jsonb, '{}'::jsonb) $f$;<br><br>CREATE OR REPLACE FUNCTION app.is_signed_in() RETURNS boolean<br>LANGUAGE sql STABLE AS $f$ SELECT app.session() ? 'sub' $f$;<br><br>CREATE OR REPLACE FUNCTION app.user_key() RETURNS text<br>LANGUAGE sql STABLE AS $f$ SELECT nullif(app.session() ->> 'sub', '') $f$;<br><br>CREATE OR REPLACE FUNCTION app.jwt_email() RETURNS text<br>LANGUAGE sql STABLE AS $f$ SELECT nullif(app.session() ->> 'email', '') $f$;<br><br>CREATE OR REPLACE FUNCTION app.claim(p_name text) RETURNS text<br>LANGUAGE sql STABLE AS $f$ SELECT app.session() ->> p_name $f$;<br><br>-- The parameter keeps bases' name (required_role): bases' core defines app.has_role too, and CREATE OR REPLACE<br>-- cannot rename a parameter, so on a published stage a different name stops the release.<br>CREATE OR REPLACE FUNCTION app.has_role(required_role text) RETURNS boolean<br>LANGUAGE sql STABLE AS $f$<br>  SELECT EXISTS (SELECT 1 FROM jsonb_array_elements_text(coalesce(app.session() -> 'roles', '[]'::jsonb)) r<br>                  WHERE lower(r) = lower(required_role))<br>$f$;<br><br>CREATE OR REPLACE FUNCTION app.is_admin() RETURNS boolean<br>LANGUAGE sql STABLE AS $f$ SELECT app.has_role('admin') $f$;<br><br>CREATE OR REPLACE FUNCTION app.is_system() RETURNS boolean<br>LANGUAGE sql STABLE AS $f$ SELECT coalesce(current_setting('app.ml_system', true), '') = 'on' $f$;<br>-- <<< effortless-magic-links<br> | Postgres |
| 04b-customize-policies.sql | Custom | -- >>> effortless-magic-links (04b-customize-policies.sql; written by server/magic-links/scripts/install.mjs from magic-links.config.json: change the config and re-run it, never edit here)<br>-- The database enforces (effortless-magic-links). Becomes the seed's block in the project's<br>-- ERBCustomizations row "04b-customize-policies.sql": Dev runs it after every rebuild (the build<br>-- seeds postgres/04b-customize-policies.sql from the row) and every published stage runs it on<br>-- every publish (update-effortless-schema.sql, section 9, as the database owner), so policies a<br>-- rebuild drops come straight back. Idempotent.<br>--<br>--   * Policies apply to every role that is not the tables' owner or a superuser: on a published<br>--     stage that is the app's own connection (<database>_app); in Dev, where the API connects as a<br>--     superuser, auth.sign_in switches to ml_app, made here when this connection may make roles.<br>--   * every table gets ml_require_signed_in, RESTRICTIVE: whatever else a policy says, nobody who<br>--     is not signed in (or system code, auth.as_system) reads or writes a row.<br>--   * a table with no policy of the project's own also gets ml_allow_all, so out of the box any<br>--     signed-in person can do anything. The moment the project writes a policy for a table (any<br>--     name not starting ml_), that default steps aside and never ORs the stricter rule away.<br>--     (effortless_app_all, the platform's own default for the app role, is not the project's.)<br>--   * the people: you read your own row, an admin reads and changes everyone. The roles: anyone<br>--     signed in reads them, an admin changes them.<br>--   * every vw_* view runs as the caller (security_invoker), or it would walk past all of this.<br><br>DO $ml$<br>DECLARE r record; is_super boolean;<br>BEGIN<br>  IF current_setting('server_version_num')::int < 150000 THEN<br>    RAISE EXCEPTION 'effortless-magic-links needs Postgres 15+ (security_invoker views); found %', current_setting('server_version');<br>  END IF;<br><br>  SELECT rolsuper INTO is_super FROM pg_roles WHERE rolname = current_user;<br>  IF is_super AND NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'ml_app') THEN<br>    CREATE ROLE ml_app NOLOGIN;<br>  END IF;<br>  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'ml_app') AND is_super THEN<br>    GRANT USAGE ON SCHEMA public, app, auth TO ml_app;<br>    GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO ml_app;<br>    GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO ml_app;<br>    GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO ml_app;<br>    ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO ml_app;<br>    ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO ml_app;<br>  END IF;<br><br>  FOR r IN SELECT c.relname, c.relkind<br>             FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace<br>            WHERE n.nspname = 'public' AND c.relkind IN ('r', 'p', 'v') LOOP<br>    IF r.relkind = 'v' THEN<br>      EXECUTE format('ALTER VIEW public.%I SET (security_invoker = true)', r.relname);<br>      CONTINUE;<br>    END IF;<br><br>    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_require_signed_in ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_allow_all ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_people_read ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_people_write ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_roles_read ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_roles_write ON public.%I', r.relname);<br><br>    EXECUTE format($p$CREATE POLICY ml_require_signed_in ON public.%I AS RESTRICTIVE FOR ALL<br>      USING ((SELECT app.is_system() OR app.is_signed_in()))<br>      WITH CHECK ((SELECT app.is_system() OR app.is_signed_in()))$p$, r.relname);<br><br>    IF r.relname = 'app_users' THEN<br>      EXECUTE format($p$CREATE POLICY ml_people_read ON public.%I FOR SELECT<br>        USING ((SELECT app.is_system() OR app.is_admin()) OR ("app_user_id"::text = app.user_key()))$p$, r.relname);<br>      EXECUTE format($p$CREATE POLICY ml_people_write ON public.%I FOR ALL<br>        USING ((SELECT app.is_system() OR app.is_admin()))<br>        WITH CHECK ((SELECT app.is_system() OR app.is_admin()))$p$, r.relname);<br>    ELSIF r.relname = NULL THEN<br>      EXECUTE format($p$CREATE POLICY ml_people_read ON public.%I FOR SELECT<br>        USING ((SELECT app.is_system() OR app.is_admin()) OR (false))$p$, r.relname);<br>      EXECUTE format($p$CREATE POLICY ml_people_write ON public.%I FOR ALL<br>        USING ((SELECT app.is_system() OR app.is_admin()))<br>        WITH CHECK ((SELECT app.is_system() OR app.is_admin()))$p$, r.relname);<br>    ELSIF r.relname = 'app_roles' THEN<br>      EXECUTE format('CREATE POLICY ml_roles_read ON public.%I FOR SELECT USING (true)', r.relname);<br>      EXECUTE format($p$CREATE POLICY ml_roles_write ON public.%I FOR ALL<br>        USING ((SELECT app.is_system() OR app.is_admin()))<br>        WITH CHECK ((SELECT app.is_system() OR app.is_admin()))$p$, r.relname);<br>    ELSIF NOT EXISTS (SELECT 1 FROM pg_policies<br>                       WHERE schemaname = 'public' AND tablename = r.relname<br>                         AND policyname NOT LIKE 'ml\_%' AND policyname <> 'effortless_app_all') THEN<br>      EXECUTE format('CREATE POLICY ml_allow_all ON public.%I FOR ALL USING (true) WITH CHECK (true)', r.relname);<br>    END IF;<br>  END LOOP;<br>END $ml$;<br>-- <<< effortless-magic-links<br> | Postgres |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Town** | A person's towns (SAAS-PLAN.md). A town is a list of versions (RulebookVersions rows whose Town is this row): each a snapshot of the whole town at a moment, shown at home as a house. The rows are kept in the site's own database, like RulebookVersions; the rulebook file holds none. | — |
| Name | The same as its label. | _Order 1. The town as it is named._ |
| Label | A defined attribute. | _The town's name, as its owner sees it at home._ |
| App User | A defined attribute. | _The person whose town it is (an AppUsers row). Only that person sees it and opens its versions._ |
| Created At | A defined attribute. | _When the town was made._ |
| Started From | A defined attribute. | _What the town was started from: the name of the template its first version was copied from._ |

## 2 Fact Types

- a **firing kind** references exactly one **rule**
- a **thing** may reference one **portrait**
- a **portrait aliase** references exactly one **portrait**
- a **property** may reference one **thing**
- a **property axiom** references exactly one **firing kind**
- a **property axiom** references exactly one **property**
- a **statement** references exactly one **graph**
- a **statement** references exactly one **thing**
- a **statement** references exactly one **property**
- a **firing** references exactly one **firing kind**
- a **firing** references exactly one **rule**
- a **firing** references exactly one **statement**
- a **disjoint check** references exactly one **graph**
- a **disjoint check** references exactly one **rule**
- a **disjoint check** references exactly one **statement**
- a **vocabulary link** may reference one **thing**
- a **vocabulary link** may reference one **property**
- a **vocabulary link** references exactly one **vocabulary**
- a **competency question** references exactly one **thing**
- a **competency question** references exactly one **property**
- a **scenario** references exactly one **graph**
- a **scenario fact change** references exactly one **scenario**
- a **scenario fact change** references exactly one **thing**
- a **scenario fact change** references exactly one **property**
- a **scenario rule setting** references exactly one **scenario**
- a **scenario rule setting** references exactly one **rule**
- a **scenario pick** references exactly one **scenario**
- a **scenario departure** references exactly one **scenario**
- a **rulebook version** may reference one **engine**
- a **rulebook version** may reference one **town**
- an **ERB table** may reference one **ERB table**
- an **ERB field** may reference one **ERB table**
- an **ERB user** may reference one **ERB role**
- an **ERB role table permission** may reference one **ERB role**
- an **ERB role table permission** may reference one **ERB table**
- an **ERB role field permission** may reference one **ERB role**
- an **ERB role field permission** may reference one **ERB field**
- an **ERB package** may reference one **ERB build phase**
- an **ERB epic** may reference one **ERB package**
- an **ERB feature** may reference one **ERB epic**
- an **ERB feature** may reference one **ERB package**
- an **ERB user story** may reference one **ERB build phase**
- an **ERB user story** may reference one **ERB epic**
- an **ERB user story** may reference one **ERB feature**
- an **ERB user story** may reference one **ERB effort class**
- an **ERB user story** may reference one **ERB user story**
- an **ERB acceptance criterion** may reference one **ERB user story**
- an **ERB acceptance criterion** may reference one **ERB acceptance criterion**
- an **ERB status snapshot** may reference one **ERB build phase**
- an **ERB story dependency** may reference one **ERB user story**
- an **app user** may reference one **app role**
- a **town** references exactly one **app user**

## 3 Operative Rules

_Operative rules state what the business **obliges**, **prohibits**, or
advises (**should**). Structural rules come from required fields and foreign keys;
semantic rules come from the Constraints table, each keyed on a boolean the rulebook
already computes (cross-referenced as DR-N in the Definitional Rules below)._

### Structural Constraints (from the schema)

- A graph **must** have a label; a literal quote; a literal type marker; a built in source text; a user source text; no conclusions text; a rounds; a big school min size; and a street speed, and record whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; whether it is on; and whether it is closed.
- A rule **must** have a label; an explanation; and a sort order, and record whether it is enabled and whether it is an addition.
- A firing kind **must** reference exactly one rule.
- A firing kind **must** have a wording and a sort order.
- A thing **must** have a label; a kind; and a sort order.
- A portrait **must** have a display name; a page; an image; and a sort order.
- A portrait aliase **must** reference exactly one portrait.
- A property **must** have a label; a property kind; and a sort order, and record whether it is user addable; whether it has a one current value; whether it is symmetric; and whether it is transitive.
- A property axiom **must** reference exactly one firing kind as its kind.
- A property axiom **must** reference exactly one property.
- A property axiom **must** reference exactly one property as its first.
- A statement **must** reference exactly one graph.
- A statement **must** reference exactly one thing as its subject.
- A statement **must** reference exactly one property.
- A statement **must** have an activation seq and a sort order, and record whether it is listed; whether it is a built in; whether it is a detail; and whether it is stated.
- A firing **must** reference exactly one firing kind as its kind.
- A firing **must** reference exactly one rule.
- A firing **must** reference exactly one statement as its target.
- A firing **must** reference exactly one statement as its first.
- A disjoint check **must** reference exactly one graph.
- A disjoint check **must** reference exactly one rule.
- A disjoint check **must** reference exactly one statement as its first.
- A disjoint check **must** reference exactly one statement as its second.
- A vocabulary **must** have a label; a namespace; and a sort order.
- A vocabulary link **must** reference exactly one vocabulary.
- A vocabulary link **must** have a relation; a local name; and a sort order.
- A competency question **must** reference exactly one thing as its subject.
- A competency question **must** reference exactly one property.
- A competency question **must** reference exactly one thing as its object.
- A competency question **must** have a question; an expected; a rules on; a source; and a sort order.
- A scenario **must** reference exactly one graph.
- A scenario **must** have a label; a sort order; a button group; and a fact baseline, and record whether it is primary; whether it is clears selection; whether it is clears form message; and whether it is everyone leaves.
- A scenario fact change **must** reference exactly one scenario.
- A scenario fact change **must** reference exactly one thing as its subject.
- A scenario fact change **must** reference exactly one property.
- A scenario fact change **must** have an action and a sort order, and record whether it is adds to list.
- A scenario rule setting **must** reference exactly one scenario.
- A scenario rule setting **must** reference exactly one rule.
- A scenario rule setting **must** record whether it is enabled.
- A scenario pick **must** reference exactly one scenario.
- A scenario pick **must** have a pick kind and a pick, and record whether it is on.
- A scenario departure **must** reference exactly one scenario.
- A scenario departure **must** have a thing.
- A node layout **must** have a layout; a node key; a x; and a y.
- A layout slot **must** have a sort order; a x; and a y.
- A page text **must** have a text.
- An engine **must** have a label; a substrate; a description; and a sort order, and record whether it is a default.
- A rulebook tool **must** have a label; an adds; a sort order; and a form.
- A stop **must** have a number; a label; a chip label; a shows; an adds; an editor path; and a form.
- An app user **must** have an email address, and record whether it is active.
- An ERB customization **must** have a name.
- A town **must** reference exactly one app user.
- A town **must** have a label and a created at.

## 4 Definitional Rules

_All statements express truth in the business domain; they are neither
procedures nor imperatives. "iff" is avoided in favor of "only if" so a
one-directional necessity is not mistaken for an equivalence. A
**⚠︎ mechanical** chip marks a rule whose deterministic wording is faithful
but clunky — a flag for an optional downstream reword pass, not a defect._

| ID | Declarative rule |
|----|------------------|
| **DR-1 Name** | A graph's name is the same as its label. |
| **DR-2 Count of Stated Facts** | A graph's count of stated facts is the total in effect unit across the statements related to the graph. |
| **DR-3 Count of Conclusions** | A graph's count of conclusions is the total conclusion unit across the statements related to the graph. |
| **DR-4 Count of Violations** | A graph's count of violations is the total violation unit across the disjoint checks related to the graph. |
| **DR-5 Is Consistent** | A graph is considered consistent if the count of violations is 0. |
| **DR-6 Count of Pending Conclusions** | A graph's count of pending conclusions is the total pending unit across the statements related to the graph. |
| **DR-7 Is Complete** | A graph is considered a complete if the count of pending conclusions is 0. |
| **DR-8 Conclusions Message** | The graph's conclusions message is determined by the following priority:<br>1. the no conclusions text, if the count of conclusions is 0;<br>2. in all other cases, an empty string. |
| **DR-9 Count of Facts to Add** | A graph's count of facts to add is the total listed off unit across the statements related to the graph. |
| **DR-10 Has Facts to Add** | A graph is considered to have a facts to add if the count of facts to add is greater than 0. |
| **DR-11 Next Fact Sort Order** | A graph's next fact sort order is the smallest sort order across the graph's statements that are listed off unit. |
| **DR-12 Max Activation Seq** | A graph's max activation seq is the largest activation seq across the statements related to the graph. |
| **DR-13 Next Activation Seq** | A graph's next activation seq is computed as the max activation seq plus 1. |
| **DR-14 Max Listed Sort Order** | A graph's max listed sort order is the largest sort order across the graph's statements that are listed unit. |
| **DR-15 Next Listed Sort Order** | A graph's next listed sort order is computed as the max listed sort order plus 1. |
| **DR-16 Max Sort Order** | A graph's max sort order is the largest sort order across the statements related to the graph. |
| **DR-17 Next Candidate Sort Order** | A graph's next candidate sort order is computed as the max sort order plus 1. |
| **DR-18 Name** | A rule's name is the same as its label. |
| **DR-19 Name** | A firing kind's name is the same as its wording. |
| **DR-20 Rule Enabled** | A firing kind's rule enabled when the linked rule is enabled. |
| **DR-21 Portrait Name** | A thing's portrait name is the display name of the thing's portrait. |
| **DR-22 Portrait Page** | A thing's portrait page — taken from the linked portrait. |
| **DR-23 Portrait Image** | A thing's portrait image — taken from the linked portrait. |
| **DR-24 Name** | A thing's name is the same as its label. |
| **DR-25 Node Key** | A thing's node key is the same as its thing ID. |
| **DR-26 Count of Children** | A thing's count of children is the total parent unit across the statements related to the thing. |
| **DR-27 Count of Grandchildren** | A thing's count of grandchildren is the total grandparent unit across the statements related to the thing. |
| **DR-28 Count of Descendants** | A thing's count of descendants is the total ancestor unit across the statements related to the thing. |
| **DR-29 Count As Place** | A thing's count as place is the total place unit across the statements related to the thing. |
| **DR-30 Count As Subject** | A thing's count as subject is the total holds unit across the statements related to the thing. |
| **DR-31 Count As Object** | A thing's count as object is the total holds unit across the statements related to the thing. |
| **DR-32 Is in Graph** | A thing is considered in-graph if at least one of the following holds: the count as subject is greater than 0 or the count as object is greater than 0. |
| **DR-33 Node Kind** | The thing's node kind is determined by the following priority:<br>1. an empty string, if the kind is blank;<br>2. “class”, if the kind is “class”;<br>3. “place”, if the count as place is greater than 0;<br>4. in all other cases, “person”. |
| **DR-34 Name** | A portrait's name is the same as its display name. |
| **DR-35 Name** | A portrait aliase's name is the same as its portrait alias ID. |
| **DR-36 Name** | A property's name is the same as its label. |
| **DR-37 Name** | A property axiom's name is the same as its property axiom ID. |
| **DR-38 Subject Label** | A statement's subject label — taken from the linked subject. |
| **DR-39 Property Label** | A statement's property label — taken from the linked property. |
| **DR-40 Object Label** | A statement's object label — taken from the linked object thing. |
| **DR-41 Property Datatype** | A statement's property datatype — taken from the linked property. |
| **DR-42 Property Has One Current Value** | A statement's property has one current value when the linked property has a one current value. |
| **DR-43 Property is Out of Ontology** | A statement's property is out of ontology when the linked property is out of ontology. |
| **DR-44 Property Domain Class** | A statement's property domain class — taken from the linked property. |
| **DR-45 Property Range Class** | A statement's property range class — taken from the linked property. |
| **DR-46 Literal Quote** | A statement's literal quote — taken from the linked graph. |
| **DR-47 Literal Type Marker** | A statement's literal type marker — taken from the linked graph. |
| **DR-48 Built in Source Text** | A statement's built in source text — taken from the linked graph. |
| **DR-49 User Source Text** | A statement's user source text — taken from the linked graph. |
| **DR-50 Next Fact Sort Order** | A statement's next fact sort order — taken from the linked graph. |
| **DR-51 Is Literal** | A statement is considered literal if the object thing is blank. |
| **DR-52 Object Text** | The statement's object text is determined by the following priority:<br>1. the object value, if the object thing is blank;<br>2. in all other cases, the object label. |
| **DR-53 Name** | A statement's name is computed as the subject label, followed by a space, followed by the property label, followed by a space, followed by the object text. |
| **DR-54 Words** | A statement's words is computed as the subject label, followed by a space, followed by the property label, followed by a space, followed by the literal quote, followed by the object value, followed by the literal quote, followed by the literal type marker, followed by the property datatype if the object thing is blank, in all other cases the object label. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-55 Source** | The statement's source is determined by the following priority:<br>1. the built in source text, if the built in flag is set;<br>2. in all other cases, the user source text. |
| **DR-56 Subject Property Key** | A statement's subject property key is computed as the subject, followed by “|”, followed by the property. |
| **DR-57 Latest Sibling Activation Seq** | A statement's latest sibling activation seq is the largest activation seq across the statements related to the statement. |
| **DR-58 Is in Effect When Stated** | A statement is considered in-effect-when-stated if all of the following hold: the activation seq is greater than 0 and at least one of the following holds: the property has one current value flag is not set or the activation seq is the latest sibling activation seq. |
| **DR-59 Is in Effect** | A statement is considered in-effect if all of the following hold: the stated flag is set; the property is out of ontology flag is not set; and at least one of the following holds: the property has one current value flag is not set or the activation seq is the latest sibling activation seq. |
| **DR-60 Listed Unit** | The statement's listed unit is determined by the following priority:<br>1. 1, if the listed flag is set;<br>2. in all other cases, 0. |
| **DR-61 In Effect Unit** | The statement's in effect unit is determined by the following priority:<br>1. 1, if the in effect flag is set;<br>2. in all other cases, 0. |
| **DR-62 Listed Off Unit** | The statement's listed off unit is determined by the following priority:<br>1. 1, if all of the following hold: the listed flag is set and the in effect flag is not set;<br>2. in all other cases, 0. |
| **DR-63 Is Next to Add** | A statement is considered a next to add if all of the following hold: the listed off unit is 1 and the sort order is the next fact sort order. |
| **DR-64 Count of Firings in Round1** | A statement's count of firings in round1 is the total fired in round1 unit across the firings related to the statement. |
| **DR-65 Holds After Round1** | A statement is considered to hold an after round1 if at least one of the following holds: the in effect flag is set or the count of firings in round1 is greater than 0. |
| **DR-66 Count of Firings in Round2** | A statement's count of firings in round2 is the total fired in round2 unit across the firings related to the statement. |
| **DR-67 Holds After Round2** | A statement is considered to hold an after round2 if at least one of the following holds: the in effect flag is set or the count of firings in round2 is greater than 0. |
| **DR-68 Count of Firings in Round3** | A statement's count of firings in round3 is the total fired in round3 unit across the firings related to the statement. |
| **DR-69 Holds** | A statement is considered to hold if at least one of the following holds: the in effect flag is set or the count of firings in round3 is greater than 0. |
| **DR-70 Is Conclusion** | A statement is considered a conclusion if all of the following hold: the holds flag is set and the in effect flag is not set. |
| **DR-71 Holds Unit** | The statement's holds unit is determined by the following priority:<br>1. 1, if the holds flag is set;<br>2. in all other cases, 0. |
| **DR-72 Conclusion Unit** | The statement's conclusion unit is determined by the following priority:<br>1. 1, if the conclusion flag is set;<br>2. in all other cases, 0. |
| **DR-73 Concluded Round** | The statement's concluded round is determined by the following priority:<br>1. 0, if the in effect flag is set;<br>2. 1, if the holds after round1 flag is set;<br>3. 2, if the holds after round2 flag is set;<br>4. 3, if the holds flag is set;<br>5. in all other cases, 0. |
| **DR-74 Ancestor Unit** | The statement's ancestor unit is determined by the following priority:<br>1. 1, if all of the following hold: the holds flag is set and the property is “isAncestorOf”;<br>2. in all other cases, 0. |
| **DR-75 Parent Unit** | The statement's parent unit is determined by the following priority:<br>1. 1, if all of the following hold: the holds flag is set and the property is “isParentOf”;<br>2. in all other cases, 0. |
| **DR-76 Grandparent Unit** | The statement's grandparent unit is determined by the following priority:<br>1. 1, if all of the following hold: the holds flag is set and the property is “isGrandparentOf”;<br>2. in all other cases, 0. |
| **DR-77 Place Unit** | The statement's place unit is determined by the following priority:<br>1. 1, if all of the following hold: the holds flag is set and the property is “attends”;<br>2. in all other cases, 0. |
| **DR-78 First Round One Order Key** | A statement's first round one order key is the smallest round one order key across the statement's firings that are round one single fired unit. |
| **DR-79 Snap Position** | The statement's snap position is determined by the following priority:<br>1. the sort order, if the in effect flag is set;<br>2. 100000 plus the first round one order key, if the first round one order key is greater than 0;<br>3. the concluded round times 1000000 plus the sort order, if the holds flag is set;<br>4. in all other cases, 0. |
| **DR-80 First Fired Order Key** | A statement's first fired order key is the smallest order key across the statement's firings that are fired unit. |
| **DR-81 Subject Node Key** | A statement's subject node key is the same as its subject. |
| **DR-82 Object Node Key** | The statement's object node key is determined by the following priority:<br>1. “literal|”, followed by the object value, followed by “|”, followed by the property datatype, if the object thing is blank;<br>2. in all other cases, the object thing. |
| **DR-83 Object Thing Node Kind** | A statement's object thing node kind — taken from the linked object thing. |
| **DR-84 Object Node Kind** | The statement's object node kind is determined by the following priority:<br>1. “value”, if the object thing is blank;<br>2. in all other cases, the object thing node kind. |
| **DR-85 Object Value Node Label** | A statement's object value node label — taken from the linked property. |
| **DR-86 Count of Violations As First** | A statement's count of violations as first is the total violation unit across the disjoint checks related to the statement. |
| **DR-87 Count of Violations As Second** | A statement's count of violations as second is the total violation unit across the disjoint checks related to the statement. |
| **DR-88 Is in Contradiction** | A statement is considered in-contradiction if at least one of the following holds: the count of violations as first is greater than 0 or the count of violations as second is greater than 0. |
| **DR-89 Count of Pending Firings** | A statement's count of pending firings is the total pending unit across the firings related to the statement. |
| **DR-90 Pending Unit** | The statement's pending unit is determined by the following priority:<br>1. 1, if the count of pending firings is greater than 0;<br>2. in all other cases, 0. |
| **DR-91 Rule Enabled** | A firing's rule enabled when the linked rule is enabled. |
| **DR-92 Kind Wording** | A firing's kind wording — taken from the linked kind. |
| **DR-93 Kind Sort Order** | A firing's kind sort order — taken from the linked kind. |
| **DR-94 Target Subject Label** | A firing's target subject label — taken from the linked target. |
| **DR-95 Target Property Label** | A firing's target property label — taken from the linked target. |
| **DR-96 Target Object Text** | A firing's target object text — taken from the linked target. |
| **DR-97 Target is Conclusion** | A firing's target is conclusion when the linked target is a conclusion. |
| **DR-98 Target Subject Node Key** | A firing's target subject node key — taken from the linked target. |
| **DR-99 Target Object Node Key** | A firing's target object node key — taken from the linked target. |
| **DR-100 Target First Fired Order Key** | A firing's target first fired order key — taken from the linked target. |
| **DR-101 First Words** | A firing's first words — taken from the linked first. |
| **DR-102 Second Words** | A firing's second words — taken from the linked second. |
| **DR-103 First is in Effect** | A firing's first is in effect when the linked first is in effect. |
| **DR-104 First Property** | A firing's first property — taken from the linked first. |
| **DR-105 First Property Domain Class** | A firing's first property domain class — taken from the linked first. |
| **DR-106 First Property Range Class** | A firing's first property range class — taken from the linked first. |
| **DR-107 First Sort Order** | A firing's first sort order — taken from the linked first. |
| **DR-108 Second is in Effect** | A firing's second is in effect when the linked second is in effect. |
| **DR-109 First Holds After Round1** | A firing's first holds after round1 when the linked first is holds after round1. |
| **DR-110 Second Holds After Round1** | A firing's second holds after round1 when the linked second is holds after round1. |
| **DR-111 First Holds After Round2** | A firing's first holds after round2 when the linked first is holds after round2. |
| **DR-112 Second Holds After Round2** | A firing's second holds after round2 when the linked second is holds after round2. |
| **DR-113 First Holds** | A firing's first holds when the linked first is holds. |
| **DR-114 Second Holds** | A firing's second holds when the linked second is holds. |
| **DR-115 Target Holds** | A firing's target holds when the linked target is holds. |
| **DR-116 Target Property** | A firing's target property — taken from the linked target. |
| **DR-117 Target Property is Out of Ontology** | A firing's target property is out of ontology when the linked target is out of ontology. |
| **DR-118 Applies** | A firing is considered to applie if all of the following hold: the rule enabled flag is set and the target property is out of ontology flag is not set. |
| **DR-119 First Snap Position** | A firing's first snap position — taken from the linked first. |
| **DR-120 Second Snap Position** | A firing's second snap position — taken from the linked second. |
| **DR-121 Fired in Round1 Unit** | The firing's fired in round1 unit is determined by the following priority:<br>1. 1, if all of the following hold: the applies flag is set; the first is in effect flag is set; and at least one of the following holds: the second is blank or the second is in effect flag is set;<br>2. in all other cases, 0. |
| **DR-122 Fired in Round2 Unit** | The firing's fired in round2 unit is determined by the following priority:<br>1. 1, if all of the following hold: the applies flag is set; the first holds after round1 flag is set; and at least one of the following holds: the second is blank or the second holds after round1 flag is set;<br>2. in all other cases, 0. |
| **DR-123 Fired in Round3 Unit** | The firing's fired in round3 unit is determined by the following priority:<br>1. 1, if all of the following hold: the applies flag is set; the first holds after round2 flag is set; and at least one of the following holds: the second is blank or the second holds after round2 flag is set;<br>2. in all other cases, 0. |
| **DR-124 Round One Single Fired Unit** | The firing's round one single fired unit is determined by the following priority:<br>1. 1, if all of the following hold: the fired in round1 unit is 1 and the second is blank;<br>2. in all other cases, 0. |
| **DR-125 Round One Order Key** | A firing's round one order key is computed as the first sort order times 10 plus the kind sort order. |
| **DR-126 Pending Unit** | The firing's pending unit is determined by the following priority:<br>1. 1, if all of the following hold: the applies flag is set; the first holds flag is set; at least one of the following holds: the second is blank or the second holds flag is set; and the target holds flag is not set;<br>2. in all other cases, 0. |
| **DR-127 Fired Unit** | A firing's fired unit is the same as its fired in round3 unit. |
| **DR-128 Round** | The firing's round is determined by the following priority:<br>1. 1, if the fired in round1 unit is 1;<br>2. 2, if the fired in round2 unit is 1;<br>3. 3, if the fired in round3 unit is 1;<br>4. in all other cases, 0. |
| **DR-129 Order Key** | A firing's order key is computed as the round times 1000000000000000 plus the first snap position times 100000000 plus the kind sort order times 10000000 plus 0 if the second is blank, in all other cases the second snap position. |
| **DR-130 Is Chosen** | A firing is considered a chosen if all of the following hold: the fired unit is 1; the target is conclusion flag is set; and the order key is the target first fired order key. |
| **DR-131 Card Text** | The firing's card text is determined by the following priority:<br>1. “Worked out by the ”, followed by the kind wording, followed by “ from “”, followed by the first words, followed by “””, followed by “ and “”, followed by the second words, followed by “”” if at least one of the following holds: the kind is “chain” or the kind is “transitive”, in all other cases “ and “”, followed by the first property, followed by “ has domain ”, followed by the first property domain class, followed by “”” if the kind is “domain”, in all other cases “ and “”, followed by the first property, followed by “ has range ”, followed by the first property range class, followed by “”” if the kind is “range”, in all other cases “ and “”, followed by the first property, followed by “ is a subproperty of ”, followed by the target property, followed by “””, followed by a period, if the chosen flag is set;<br>2. in all other cases, an empty string. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-132 Name** | A firing's name is the same as its firing ID. |
| **DR-133 Rule Enabled** | A disjoint check's rule enabled when the linked rule is enabled. |
| **DR-134 First Holds** | A disjoint check's first holds when the linked first is holds. |
| **DR-135 Second Holds** | A disjoint check's second holds when the linked second is holds. |
| **DR-136 Subject Label** | A disjoint check's subject label — taken from the linked first. |
| **DR-137 Object Label** | A disjoint check's object label — taken from the linked first. |
| **DR-138 Violation Unit** | The disjoint check's violation unit is determined by the following priority:<br>1. 1, if all of the following hold: the rule enabled flag is set; the first holds flag is set; and the second holds flag is set;<br>2. in all other cases, 0. |
| **DR-139 Alarm Text** | The disjoint check's alarm text is determined by the following priority:<br>1. “Contradiction found. ”, followed by the subject label, followed by “ is recorded as both parent and spouse of ”, followed by the object label, followed by “. Check those facts and the selected disjoint rule.”, if the violation unit is 1;<br>2. in all other cases, an empty string. |
| **DR-140 Name** | A disjoint check's name is the same as its disjoint check ID. |
| **DR-141 Name** | A vocabulary's name is the same as its label. |
| **DR-142 Namespace** | A vocabulary link's namespace — taken from the linked vocabulary. |
| **DR-143 Thing Label** | A vocabulary link's thing label — taken from the linked thing. |
| **DR-144 Property Label** | A vocabulary link's property label — taken from the linked property. |
| **DR-145 Curie** | A vocabulary link's curie is computed as the vocabulary, followed by “:”, followed by the local name. |
| **DR-146 Term Label** | The vocabulary link's term label is determined by the following priority:<br>1. the property label, if the thing is blank;<br>2. in all other cases, the thing label. |
| **DR-147 Name** | A vocabulary link's name is computed as the term label, followed by a space, followed by the relation, followed by a space, followed by the curie. |
| **DR-148 Name** | A scenario's name is the same as its label. |
| **DR-149 Graph Has Facts to Add** | A scenario's graph has facts to add when the linked graph has a facts to add. |
| **DR-150 Is Available** | A scenario is considered available if at least one of the following holds: the fact baseline is not “next” or the graph has facts to add flag is set. |
| **DR-151 Name** | A scenario fact change's name is the same as its scenario fact change ID. |
| **DR-152 Name** | A scenario rule setting's name is the same as its scenario rule setting ID. |
| **DR-153 Name** | A scenario pick's name is the same as its scenario pick ID. |
| **DR-154 Name** | A scenario departure's name is the same as its scenario departure ID. |
| **DR-155 Name** | A node layout's name is the same as its node layout ID. |
| **DR-156 Name** | A layout slot's name is the same as its layout slot ID. |
| **DR-157 Name** | A page text's name is the same as its page text ID. |
| **DR-158 Name** | An engine's name is the same as its label. |
| **DR-159 Name** | A rulebook tool's name is the same as its label. |
| **DR-160 Name** | A stop's name is the same as its label. |
| **DR-161 Name** | A rulebook version's name is computed as “v”, followed by the number. |
| **DR-162 Name** | A rulebook edit's name is computed as the table name, followed by a space, followed by the row key. |
| **DR-163 Name** | An app user's name is the same as its display name. |
| **DR-164 Name** | An app role's name is the same as its title. |
| **DR-165 Name** | A town's name is the same as its label. |

## 5 Traceability to Schema

_The expression column is the rule's definition in Docs notation —
the same logic the rulebook stores, written for a business reader._

| Schema element | Kind | Expression |
|----------------|------|------------|
| **Graphs.Name** | formula | `Label` |
| **Graphs.CountOfStatedFacts** | rollup | `Sum(Statements.InEffectUnit via Graph)` |
| **Graphs.CountOfConclusions** | rollup | `Sum(Statements.ConclusionUnit via Graph)` |
| **Graphs.CountOfViolations** | rollup | `Sum(DisjointChecks.ViolationUnit via Graph)` |
| **Graphs.IsConsistent** | formula | `CountOfViolations = 0` |
| **Graphs.CountOfPendingConclusions** | rollup | `Sum(Statements.PendingUnit via Graph)` |
| **Graphs.IsComplete** | formula | `CountOfPendingConclusions = 0` |
| **Graphs.ConclusionsMessage** | formula | `If(CountOfConclusions = 0, NoConclusionsText, "")` |
| **Graphs.CountOfFactsToAdd** | rollup | `Sum(Statements.ListedOffUnit via Graph)` |
| **Graphs.HasFactsToAdd** | formula | `CountOfFactsToAdd > 0` |
| **Graphs.NextFactSortOrder** | rollup | `Min(Statements.SortOrder via Graph)` |
| **Graphs.MaxActivationSeq** | rollup | `Max(Statements.ActivationSeq via Graph)` |
| **Graphs.NextActivationSeq** | formula | `MaxActivationSeq + 1` |
| **Graphs.MaxListedSortOrder** | rollup | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextListedSortOrder** | formula | `MaxListedSortOrder + 1` |
| **Graphs.MaxSortOrder** | rollup | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextCandidateSortOrder** | formula | `MaxSortOrder + 1` |
| **Rules.Name** | formula | `Label` |
| **FiringKinds.Name** | formula | `Wording` |
| **FiringKinds.RuleEnabled** | lookup | `Lookup(Rules.IsEnabled via Rule)` |
| **Things.PortraitName** | lookup | `Lookup(Portraits.DisplayName via Portrait)` |
| **Things.PortraitPage** | lookup | `Lookup(Portraits.Page via Portrait)` |
| **Things.PortraitImage** | lookup | `Lookup(Portraits.Image via Portrait)` |
| **Things.Name** | formula | `Label` |
| **Things.NodeKey** | formula | `ThingId` |
| **Things.CountOfChildren** | rollup | `Sum(Statements.ParentUnit via Subject)` |
| **Things.CountOfGrandchildren** | rollup | `Sum(Statements.GrandparentUnit via Subject)` |
| **Things.CountOfDescendants** | rollup | `Sum(Statements.AncestorUnit via Subject)` |
| **Things.CountAsPlace** | rollup | `Sum(Statements.PlaceUnit via ObjectThing)` |
| **Things.CountAsSubject** | rollup | `Sum(Statements.HoldsUnit via Subject)` |
| **Things.CountAsObject** | rollup | `Sum(Statements.HoldsUnit via ObjectThing)` |
| **Things.IsInGraph** | formula | `Or(CountAsSubject > 0, CountAsObject > 0)` |
| **Things.NodeKind** | formula | `If(Kind = "", "", If(Kind = "class", "class", If(CountAsPlace > 0, "place", "person")))` |
| **Portraits.Name** | formula | `DisplayName` |
| **PortraitAliases.Name** | formula | `PortraitAliasId` |
| **Properties.Name** | formula | `Label` |
| **PropertyAxioms.Name** | formula | `PropertyAxiomId` |
| **Statements.SubjectLabel** | lookup | `Lookup(Things.Label via Subject)` |
| **Statements.PropertyLabel** | lookup | `Lookup(Properties.Label via Property)` |
| **Statements.ObjectLabel** | lookup | `Lookup(Things.Label via ObjectThing)` |
| **Statements.PropertyDatatype** | lookup | `Lookup(Properties.Datatype via Property)` |
| **Statements.PropertyHasOneCurrentValue** | lookup | `Lookup(Properties.HasOneCurrentValue via Property)` |
| **Statements.PropertyIsOutOfOntology** | lookup | `Lookup(Properties.IsOutOfOntology via Property)` |
| **Statements.PropertyDomainClass** | lookup | `Lookup(Properties.DomainClass via Property)` |
| **Statements.PropertyRangeClass** | lookup | `Lookup(Properties.RangeClass via Property)` |
| **Statements.LiteralQuote** | lookup | `Lookup(Graphs.LiteralQuote via Graph)` |
| **Statements.LiteralTypeMarker** | lookup | `Lookup(Graphs.LiteralTypeMarker via Graph)` |
| **Statements.BuiltInSourceText** | lookup | `Lookup(Graphs.BuiltInSourceText via Graph)` |
| **Statements.UserSourceText** | lookup | `Lookup(Graphs.UserSourceText via Graph)` |
| **Statements.NextFactSortOrder** | lookup | `Lookup(Graphs.NextFactSortOrder via Graph)` |
| **Statements.IsLiteral** | formula | `ObjectThing = ""` |
| **Statements.ObjectText** | formula | `If(ObjectThing = "", ObjectValue, ObjectLabel)` |
| **Statements.Name** | formula | `Concat(SubjectLabel, " ", PropertyLabel, " ", ObjectText)` |
| **Statements.Words** | formula | `Concat(SubjectLabel, " ", PropertyLabel, " ", If(ObjectThing = "", Concat(LiteralQuote, ObjectValue, LiteralQuote, LiteralTypeMarker, PropertyDatatype), ObjectLabel))` |
| **Statements.Source** | formula | `If(IsBuiltIn, BuiltInSourceText, UserSourceText)` |
| **Statements.SubjectPropertyKey** | formula | `Concat(Subject, "\|", Property)` |
| **Statements.LatestSiblingActivationSeq** | rollup | `Max(Statements.ActivationSeq via SubjectPropertyKey)` |
| **Statements.IsInEffectWhenStated** | formula | `And(ActivationSeq > 0, Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.IsInEffect** | formula | `And(IsStated, Not(PropertyIsOutOfOntology), Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.ListedUnit** | formula | `If(IsListed, 1, 0)` |
| **Statements.InEffectUnit** | formula | `If(IsInEffect, 1, 0)` |
| **Statements.ListedOffUnit** | formula | `If(And(IsListed, Not(IsInEffect)), 1, 0)` |
| **Statements.IsNextToAdd** | formula | `And(ListedOffUnit = 1, SortOrder = NextFactSortOrder)` |
| **Statements.CountOfFiringsInRound1** | rollup | `Sum(Firings.FiredInRound1Unit via Target)` |
| **Statements.HoldsAfterRound1** | formula | `If(Or(IsInEffect, CountOfFiringsInRound1 > 0), True())` |
| **Statements.CountOfFiringsInRound2** | rollup | `Sum(Firings.FiredInRound2Unit via Target)` |
| **Statements.HoldsAfterRound2** | formula | `If(Or(IsInEffect, CountOfFiringsInRound2 > 0), True())` |
| **Statements.CountOfFiringsInRound3** | rollup | `Sum(Firings.FiredInRound3Unit via Target)` |
| **Statements.Holds** | formula | `If(Or(IsInEffect, CountOfFiringsInRound3 > 0), True())` |
| **Statements.IsConclusion** | formula | `If(And(Holds, Not(IsInEffect)), True())` |
| **Statements.HoldsUnit** | formula | `If(Holds, 1, 0)` |
| **Statements.ConclusionUnit** | formula | `If(IsConclusion, 1, 0)` |
| **Statements.ConcludedRound** | formula | `If(IsInEffect, 0, If(HoldsAfterRound1, 1, If(HoldsAfterRound2, 2, If(Holds, 3, 0))))` |
| **Statements.AncestorUnit** | formula | `If(And(Holds, Property = "isAncestorOf"), 1, 0)` |
| **Statements.ParentUnit** | formula | `If(And(Holds, Property = "isParentOf"), 1, 0)` |
| **Statements.GrandparentUnit** | formula | `If(And(Holds, Property = "isGrandparentOf"), 1, 0)` |
| **Statements.PlaceUnit** | formula | `If(And(Holds, Property = "attends"), 1, 0)` |
| **Statements.FirstRoundOneOrderKey** | rollup | `Min(Firings.RoundOneOrderKey via Target)` |
| **Statements.SnapPosition** | formula | `If(IsInEffect, SortOrder, If(FirstRoundOneOrderKey > 0, 100000 + FirstRoundOneOrderKey, If(Holds, ConcludedRound * 1000000 + SortOrder, 0)))` |
| **Statements.FirstFiredOrderKey** | rollup | `Min(Firings.OrderKey via Target)` |
| **Statements.SubjectNodeKey** | formula | `Subject` |
| **Statements.ObjectNodeKey** | formula | `If(ObjectThing = "", Concat("literal\|", ObjectValue, "\|", PropertyDatatype), ObjectThing)` |
| **Statements.ObjectThingNodeKind** | lookup | `Lookup(Things.NodeKind via ObjectThing)` |
| **Statements.ObjectNodeKind** | formula | `If(ObjectThing = "", "value", ObjectThingNodeKind)` |
| **Statements.ObjectValueNodeLabel** | lookup | `Lookup(Properties.ValueNodeLabel via Property)` |
| **Statements.CountOfViolationsAsFirst** | rollup | `Sum(DisjointChecks.ViolationUnit via First)` |
| **Statements.CountOfViolationsAsSecond** | rollup | `Sum(DisjointChecks.ViolationUnit via Second)` |
| **Statements.IsInContradiction** | formula | `Or(CountOfViolationsAsFirst > 0, CountOfViolationsAsSecond > 0)` |
| **Statements.CountOfPendingFirings** | rollup | `Sum(Firings.PendingUnit via Target)` |
| **Statements.PendingUnit** | formula | `If(CountOfPendingFirings > 0, 1, 0)` |
| **Firings.RuleEnabled** | lookup | `Lookup(Rules.IsEnabled via Rule)` |
| **Firings.KindWording** | lookup | `Lookup(FiringKinds.Wording via Kind)` |
| **Firings.KindSortOrder** | lookup | `Lookup(FiringKinds.SortOrder via Kind)` |
| **Firings.TargetSubjectLabel** | lookup | `Lookup(Statements.SubjectLabel via Target)` |
| **Firings.TargetPropertyLabel** | lookup | `Lookup(Statements.PropertyLabel via Target)` |
| **Firings.TargetObjectText** | lookup | `Lookup(Statements.ObjectText via Target)` |
| **Firings.TargetIsConclusion** | lookup | `Lookup(Statements.IsConclusion via Target)` |
| **Firings.TargetSubjectNodeKey** | lookup | `Lookup(Statements.SubjectNodeKey via Target)` |
| **Firings.TargetObjectNodeKey** | lookup | `Lookup(Statements.ObjectNodeKey via Target)` |
| **Firings.TargetFirstFiredOrderKey** | lookup | `Lookup(Statements.FirstFiredOrderKey via Target)` |
| **Firings.FirstWords** | lookup | `Lookup(Statements.Words via First)` |
| **Firings.SecondWords** | lookup | `Lookup(Statements.Words via Second)` |
| **Firings.FirstIsInEffect** | lookup | `Lookup(Statements.IsInEffect via First)` |
| **Firings.FirstProperty** | lookup | `Lookup(Statements.Property via First)` |
| **Firings.FirstPropertyDomainClass** | lookup | `Lookup(Statements.PropertyDomainClass via First)` |
| **Firings.FirstPropertyRangeClass** | lookup | `Lookup(Statements.PropertyRangeClass via First)` |
| **Firings.FirstSortOrder** | lookup | `Lookup(Statements.SortOrder via First)` |
| **Firings.SecondIsInEffect** | lookup | `Lookup(Statements.IsInEffect via Second)` |
| **Firings.FirstHoldsAfterRound1** | lookup | `Lookup(Statements.HoldsAfterRound1 via First)` |
| **Firings.SecondHoldsAfterRound1** | lookup | `Lookup(Statements.HoldsAfterRound1 via Second)` |
| **Firings.FirstHoldsAfterRound2** | lookup | `Lookup(Statements.HoldsAfterRound2 via First)` |
| **Firings.SecondHoldsAfterRound2** | lookup | `Lookup(Statements.HoldsAfterRound2 via Second)` |
| **Firings.FirstHolds** | lookup | `Lookup(Statements.Holds via First)` |
| **Firings.SecondHolds** | lookup | `Lookup(Statements.Holds via Second)` |
| **Firings.TargetHolds** | lookup | `Lookup(Statements.Holds via Target)` |
| **Firings.TargetProperty** | lookup | `Lookup(Statements.Property via Target)` |
| **Firings.TargetPropertyIsOutOfOntology** | lookup | `Lookup(Statements.PropertyIsOutOfOntology via Target)` |
| **Firings.Applies** | formula | `And(RuleEnabled, Not(TargetPropertyIsOutOfOntology))` |
| **Firings.FirstSnapPosition** | lookup | `Lookup(Statements.SnapPosition via First)` |
| **Firings.SecondSnapPosition** | lookup | `Lookup(Statements.SnapPosition via Second)` |
| **Firings.FiredInRound1Unit** | formula | `If(And(Applies, FirstIsInEffect, Or(Second = "", SecondIsInEffect)), 1, 0)` |
| **Firings.FiredInRound2Unit** | formula | `If(And(Applies, FirstHoldsAfterRound1, Or(Second = "", SecondHoldsAfterRound1)), 1, 0)` |
| **Firings.FiredInRound3Unit** | formula | `If(And(Applies, FirstHoldsAfterRound2, Or(Second = "", SecondHoldsAfterRound2)), 1, 0)` |
| **Firings.RoundOneSingleFiredUnit** | formula | `If(And(FiredInRound1Unit = 1, Second = ""), 1, 0)` |
| **Firings.RoundOneOrderKey** | formula | `FirstSortOrder * 10 + KindSortOrder` |
| **Firings.PendingUnit** | formula | `If(And(Applies, FirstHolds, Or(Second = "", SecondHolds), Not(TargetHolds)), 1, 0)` |
| **Firings.FiredUnit** | formula | `FiredInRound3Unit` |
| **Firings.Round** | formula | `If(FiredInRound1Unit = 1, 1, If(FiredInRound2Unit = 1, 2, If(FiredInRound3Unit = 1, 3, 0)))` |
| **Firings.OrderKey** | formula | `Round * 1000000000000000 + FirstSnapPosition * 100000000 + KindSortOrder * 10000000 + If(Second = "", 0, SecondSnapPosition)` |
| **Firings.IsChosen** | formula | `And(FiredUnit = 1, TargetIsConclusion, OrderKey = TargetFirstFiredOrderKey)` |
| **Firings.CardText** | formula | `If(IsChosen, Concat("Worked out by the ", KindWording, " from “", FirstWords, "”", If(Or(Kind = "chain", Kind = "transitive"), Concat(" and “", SecondWords, "”"), If(Kind = "domain", Concat(" and “", FirstProperty, " has domain ", FirstPropertyDomainClass, "”"), If(Kind = "range", Concat(" and “", FirstProperty, " has range ", FirstPropertyRangeClass, "”"), If(Kind = "subproperty", Concat(" and “", FirstProperty, " is a subproperty of ", TargetProperty, "”"), "")))), "."), "")` |
| **Firings.Name** | formula | `FiringId` |
| **DisjointChecks.RuleEnabled** | lookup | `Lookup(Rules.IsEnabled via Rule)` |
| **DisjointChecks.FirstHolds** | lookup | `Lookup(Statements.Holds via First)` |
| **DisjointChecks.SecondHolds** | lookup | `Lookup(Statements.Holds via Second)` |
| **DisjointChecks.SubjectLabel** | lookup | `Lookup(Statements.SubjectLabel via First)` |
| **DisjointChecks.ObjectLabel** | lookup | `Lookup(Statements.ObjectLabel via First)` |
| **DisjointChecks.ViolationUnit** | formula | `If(And(RuleEnabled, FirstHolds, SecondHolds), 1, 0)` |
| **DisjointChecks.AlarmText** | formula | `If(ViolationUnit = 1, Concat("Contradiction found. ", SubjectLabel, " is recorded as both parent and spouse of ", ObjectLabel, ". Check those facts and the selected disjoint rule."), "")` |
| **DisjointChecks.Name** | formula | `DisjointCheckId` |
| **Vocabularies.Name** | formula | `Label` |
| **VocabularyLinks.Namespace** | lookup | `Lookup(Vocabularies.Namespace via Vocabulary)` |
| **VocabularyLinks.ThingLabel** | lookup | `Lookup(Things.Label via Thing)` |
| **VocabularyLinks.PropertyLabel** | lookup | `Lookup(Properties.Label via Property)` |
| **VocabularyLinks.Curie** | formula | `Concat(Vocabulary, ":", LocalName)` |
| **VocabularyLinks.TermLabel** | formula | `If(Thing = "", PropertyLabel, ThingLabel)` |
| **VocabularyLinks.Name** | formula | `Concat(TermLabel, " ", Relation, " ", Curie)` |
| **Scenarios.Name** | formula | `Label` |
| **Scenarios.GraphHasFactsToAdd** | lookup | `Lookup(Graphs.HasFactsToAdd via Graph)` |
| **Scenarios.IsAvailable** | formula | `Or(FactBaseline <> "next", GraphHasFactsToAdd)` |
| **ScenarioFactChanges.Name** | formula | `ScenarioFactChangeId` |
| **ScenarioRuleSettings.Name** | formula | `ScenarioRuleSettingId` |
| **ScenarioPicks.Name** | formula | `ScenarioPickId` |
| **ScenarioDepartures.Name** | formula | `ScenarioDepartureId` |
| **NodeLayouts.Name** | formula | `NodeLayoutId` |
| **LayoutSlots.Name** | formula | `LayoutSlotId` |
| **PageTexts.Name** | formula | `PageTextId` |
| **Engines.Name** | formula | `Label` |
| **RulebookTools.Name** | formula | `Label` |
| **Stops.Name** | formula | `Label` |
| **RulebookVersions.Name** | formula | `Concat("v", Number)` |
| **RulebookEdits.Name** | formula | `Concat(TableName, " ", RowKey)` |
| **AppUsers.Name** | formula | `DisplayName` |
| **AppRoles.Name** | formula | `Title` |
| **Towns.Name** | formula | `Label` |

---

> **RuleSpeak®** — the declarative business-rule notation created by **Ronald G. Ross**, following the conventions of **SBVR** — is coming soon. Until then this page shows the regular documentation. [www.RonRoss.info](https://www.RonRoss.info)
