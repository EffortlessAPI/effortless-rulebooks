# 📘 Talisman's South Park ontology explainer — Documentazione

_Jessica Talisman's South Park Ontology Explainer, as a rulebook: the page's ten facts, five rule switches, property wiring, provenance wording and current-value policy are rows, and every conclusion is a formula. Every rule is applied to everything known, six times over, the way her page's own reasoner loops; the rulebook then counts what a seventh round would add (Graphs.IsComplete), so a conclusion it did not reach is reported and never passed over. This rebuild added two rules (Subproperty, Transitive), the ancestor property and the links to outside vocabularies. Every fact that could hold over the cast is a candidate row; app/lib/candidates.mjs writes the candidates when a thing, value or property is added._

> Regole di business dichiarative generate dal libro delle regole. Ogni enunciato
> esprime una verità del dominio di business — non è una procedura né un imperativo.
> Le formule del libro delle regole sono l'unica fonte di verità; questo documento
> ne è la lettura in linguaggio chiaro.

## 1 Vocabolario di business

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Graph** | The explainer page as one graph: its wording variables and its totals. | — |
| Label | Un attributo definito. | _Display name of the graph._ |
| Literal Quote | Un attributo definito. | _The quote mark written around a literal value in a fact's wording._ |
| Literal Type Marker | Un attributo definito. | _The marker written between a literal value and its datatype, as in Turtle._ |
| Built in Source Text | Un attributo definito. | _Source line shown for a fact the page states as a teaching example._ |
| User Source Text | Un attributo definito. | _Source line shown for a fact the reader stated._ |
| No Conclusions Text | Un attributo definito. | _Message shown when the selected facts and rules add no conclusion._ |
| Rounds | Un attributo definito. | _How many times over every rule is applied (tools/set-rounds.py writes the fields of each round and this number)._ |
| Name | Uguale a label. | _Order 1. Display name of the graph._ |
| Count of Stated Facts | Il totale di in effect unit tra i statements collegati a il graph. | _Order 5. Facts that are switched on and in effect._ |
| Count of Conclusions | Il totale di conclusion unit tra i statements collegati a il graph. | _Order 30. Facts that hold only because an enabled rule concluded them._ |
| Count of Violations | Il totale di violation unit tra i disjoint checks collegati a il graph. | _Order 30. Disjointness checks that found both links between the same pair._ |
| Is Consistent | Vero quando il count of violations è 0. | _Order 31. True when no enabled disjointness rule is violated._ |
| Count of Pending Conclusions | Il totale di pending unit tra i statements collegati a il graph. | _Order 32. Facts the rules that are on conclude and six rounds did not reach._ |
| Is Complete | Vero quando il count of pending conclusions è 0. | _Order 33. True when nothing is left to conclude: no rule that is on has premises that hold and a conclusion that does not. The facts that hold are then exactly what the stated facts and those rules entail._ |
| Conclusions Message | Determinato per priorità: il no conclusions text se il count of conclusions è 0; in tutti gli altri casi, una stringa vuota. | _Order 31. The empty-state message for the conclusions panel, blank when there are conclusions._ |
| Count of Facts to Add | Il totale di listed off unit tra i statements collegati a il graph. | _Order 5. Listed facts that are not in effect; the Add next fact button is enabled while this is above zero._ |
| Has Facts to Add | Vero quando il count of facts to add è maggiore di 0. | _Order 6. True while some listed fact can still be added._ |
| Next Fact Sort Order | Il valore minimo di sort order tra i statements del graph che sono listed off unit. | _Order 5. List position of the first listed fact that is not in effect._ |
| Max Activation Seq | Il valore massimo di activation seq tra i statements collegati a il graph. | _Order 1. Highest activation number used so far._ |
| Next Activation Seq | Calcolato come il max activation seq più 1. | _Order 2. The activation number the next switched-on fact takes._ |
| Max Listed Sort Order | Il valore massimo di sort order tra i statements del graph che sono listed unit. | _Order 2. Highest list position among listed facts._ |
| Next Listed Sort Order | Calcolato come il max listed sort order più 1. | _Order 3. The list position a newly added fact takes._ |
| Max Sort Order | Il valore massimo di sort order tra i statements collegati a il graph. | _Order 1. Highest sort order of any fact, listed or candidate._ |
| Next Candidate Sort Order | Calcolato come il max sort order più 1. | _Order 2. The sort order a new candidate fact, or a fact removed from the list, takes._ |

<details open>
<summary>Dati di esempio</summary>

| Label | Literal Quote | Literal Type Marker | Built in Source Text | User Source Text | No Conclusions Text | Rounds | Name ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Violations ƒ | Is Consistent ƒ | Count of Pending Conclusions ƒ | Is Complete ƒ | Conclusions Message ƒ | Count of Facts to Add ƒ | Has Facts to Add ƒ | Next Fact Sort Order ƒ | Max Activation Seq ƒ | Next Activation Seq ƒ | Max Listed Sort Order ƒ | Next Listed Sort Order ƒ | Max Sort Order ƒ | Next Candidate Sort Order ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| South Park | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | These facts and selected rules add no further conclusions. Try another fact or rule. | 6 | South Park | 10 | 0 | 0 | true | 0 | true | These facts and selected rules add no further conclusions. Try another fact or rule. | 0 | false | 0 | 10 | 11 | 10 | 11 | 100318 | 100319 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Rule** | The rule switches: the five of her page, and the two this rebuild added (IsAddition). | — |
| Label | Un attributo definito. | _The rule's name on the page._ |
| Explanation | Un attributo definito. | _The rule's one-line explanation on the page._ |
| Is Enabled | Vero quando una stringa vuota. | _The rule's checkbox._ |
| Sort Order | Un attributo definito. | _Position in the rule list._ |
| Is Addition | Vero quando una stringa vuota. | _TRUE for a rule this rebuild added. Her page has the five where it is FALSE, and shows no other._ |
| Name | Uguale a label. | _Order 1. The rule's name._ |
| Count of Firings | Il totale di fired unit tra i firings collegati a il rule. | _Order 27. Rule applications that fired, counting every derivation._ |

<details open>
<summary>Dati di esempio</summary>

| Label | Explanation | Is Enabled | Sort Order | Is Addition | Name ƒ | Count of Firings ƒ |
|---|---|---|---|---|---|---|
| Inverse | A parent link also gives a child link between the same two people. | false | 1 | false | Inverse | 0 |
| Symmetric | A friend link or a spouse link is true for both people. | false | 3 | false | Symmetric | 0 |
| Property chain | A parent of a parent is a grandparent. | false | 2 | false | Property chain | 0 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Firing Kind** | The ways a rule can apply. Domain and range belong to one rule but are worded apart; 'disjoint' names the rule the disjointness checks answer to; 'subproperty' and 'transitive' are the two kinds this rebuild added. | — |
| Rule | Un attributo definito. | _The rule switch this kind belongs to._ |
| Wording | Un attributo definito. | _How a conclusion card names the rule, as in 'Worked out by the inverse rule'._ |
| Sort Order | Un attributo definito. | _Order in which the page's reasoner tries the kinds for one fact._ |
| Name | Uguale a wording. | _Order 1. The kind's wording._ |
| Rule Enabled | Vero quando il rule collegato è enabled. | _Order 1. Whether the owning rule is switched on._ |

<details open>
<summary>Dati di esempio</summary>

| Wording | Sort Order | Name ƒ | Rule Enabled ƒ |
|---|---|---|---|
| inverse rule | 1 | inverse rule | false |
| symmetric rule | 2 | symmetric rule | false |
| property chain rule | 3 | property chain rule | false |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Thing** | Every individual and class the page can draw. | — |
| Label | Un attributo definito. | _The name the page shows._ |
| Kind | Un attributo definito. | _'individual' or 'class'._ |
| Sort Order | Un attributo definito. | _Position in the cast._ |
| Portrait | Un attributo definito. | _The portrait drawn for this thing; set when its name matches a portrait alias._ |
| Sub Class of | Un attributo definito. | _For a class: the ThingId of the broader class it is a kind of (rdfs:subClassOf). With the Subclass rule on, a member of this class is concluded to be a member of that one. Blank for an individual, and for a class that is a kind of nothing named here._ |
| Portrait Name | Il display name del portrait collegato del thing. | _Order 1. The name on the portrait's Fandom page._ |
| Portrait Page | Ripreso dal portrait collegato. | _Order 1. The Fandom page credited for the portrait._ |
| Portrait Image | Ripreso dal portrait collegato. | _Order 1. The original Fandom image._ |
| Portrait Crop | Ripreso dal portrait collegato. | _Order 1. The portrait's crop as an SVG viewBox._ |
| Portrait Width | Ripreso dal portrait collegato. | _Order 1. The original image's width in pixels._ |
| Portrait Height | Ripreso dal portrait collegato. | _Order 1. The original image's height in pixels._ |
| Name | Uguale a label. | _Order 1. The thing's name._ |
| Node Key | Uguale a thing ID. | _Order 1. The key the graph draws this thing under._ |
| Count of Children | Il totale di parent unit tra i statements collegati a il thing. | _Order 29. People this thing is a parent of, stated or concluded._ |
| Count of Grandchildren | Il totale di grandparent unit tra i statements collegati a il thing. | _Order 29. People this thing is a grandparent of._ |
| Count of Descendants | Il totale di ancestor unit tra i statements collegati a il thing. | _Order 29. People this thing is an ancestor of._ |
| Count As Place | Il totale di place unit tra i statements collegati a il thing. | _Order 29. Holding attends facts whose object is this thing._ |
| Count As Subject | Il totale di holds unit tra i statements collegati a il thing. | _Order 29. Holding facts about this thing._ |
| Count As Object | Il totale di holds unit tra i statements collegati a il thing. | _Order 29. Holding facts that point at this thing._ |
| Is in Graph | Vero quando vale almeno una delle seguenti: il count as subject è maggiore di 0 o il count as object è maggiore di 0. | _Order 30. True when the graph draws this thing._ |
| Node Kind | Determinato per priorità: una stringa vuota se il kind è vuoto; «class» se il kind è «class»; «place» se il count as place è maggiore di 0; in tutti gli altri casi, «person». | _Order 30. How the graph draws the thing: a class, a place someone attends, or a person._ |

<details open>
<summary>Dati di esempio</summary>

| Label | Kind | Sort Order | Sub Class of | Portrait Name ƒ | Portrait Page ƒ | Portrait Image ƒ | Portrait Crop ƒ | Portrait Width ƒ | Portrait Height ƒ | Name ƒ | Node Key ƒ | Count of Children ƒ | Count of Grandchildren ƒ | Count of Descendants ƒ | Count As Place ƒ | Count As Subject ƒ | Count As Object ƒ | Is in Graph ƒ | Node Kind ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Marvin | individual | 1 | — | Marvin Marsh | https://southpark.fandom.com/wiki/Marvin_Marsh | https://static.wikia.nocookie.net/southpark/images/d/db/Marsh-family-grandpa-marsh-w-purple-blanket.png/revision/latest | 48 -5 280 280 | 375 | 536 | Marvin | Marvin | 1 | 0 | 0 | 0 | 1 | 0 | true | person |
| Randy | individual | 2 | — | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | 0 -10 428 428 | 428 | 1057 | Randy | Randy | 2 | 0 | 0 | 0 | 3 | 1 | true | person |
| Sharon | individual | 4 | — | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | 20 -10 390 390 | 439 | 1049 | Sharon | Sharon | 0 | 0 | 0 | 0 | 0 | 1 | true | person |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Portrait** | The page's Fandom portraits, including those for characters a reader may add. | — |
| Display Name | Un attributo definito. | _The name on the portrait's Fandom page._ |
| Page | Un attributo definito. | _The Fandom page credited for the portrait._ |
| Image | Un attributo definito. | _The original Fandom image._ |
| Crop | Un attributo definito. | _The crop as an SVG viewBox: x y width height._ |
| Width | Un attributo definito. | _The original image's width in pixels._ |
| Height | Un attributo definito. | _The original image's height in pixels._ |
| Sort Order | Un attributo definito. | _Position in the credits._ |
| Name | Uguale a display name. | _Order 1. The portrait's name._ |

<details open>
<summary>Dati di esempio</summary>

| Display Name | Page | Image | Crop | Width | Height | Sort Order | Name ƒ |
|---|---|---|---|---|---|---|---|
| Marvin Marsh | https://southpark.fandom.com/wiki/Marvin_Marsh | https://static.wikia.nocookie.net/southpark/images/d/db/Marsh-family-grandpa-marsh-w-purple-blanket.png/revision/latest | 48 -5 280 280 | 375 | 536 | 1 | Marvin Marsh |
| Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | 0 -10 428 428 | 428 | 1057 | 2 | Randy Marsh |
| Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | 20 -10 390 390 | 439 | 1049 | 3 | Sharon Marsh |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Portrait Aliase** | The names a portrait answers to. A new thing whose name matches an alias gets that portrait. | — |
| Portrait | Un attributo definito. | _The portrait this name selects._ |
| Name | Uguale a portrait alias ID. | _Order 1. The alias._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ |
|---|
| marvin |
| marvin marsh |
| grandpa marsh |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Property** | The properties, with what the symmetric, transitive, domain and range rules read. Axioms that relate one property to another (inverse, subproperty, chain, disjoint) are rows of PropertyAxioms. Ten are her page's; isAncestorOf was added by this rebuild. | — |
| Label | Un attributo definito. | _The property's wording on the page._ |
| Property Kind | Un attributo definito. | _'object' links two things, 'datatype' links a thing to a value, 'type' states class membership._ |
| Datatype | Un attributo definito. | _The value's XML Schema datatype for a datatype property; blank otherwise._ |
| Is User Addable | Vero quando una stringa vuota. | _Offered in the page's Add fact form._ |
| Has One Current Value | Vero quando una stringa vuota. | _The page keeps one current value per person: switching a value on replaces the earlier one._ |
| Is Symmetric | Vero quando una stringa vuota. | _The symmetric rule makes this link true in both directions._ |
| Is Transitive | Vero quando una stringa vuota. | _The transitive rule carries this link along itself: when A has it to B and B has it to C, A has it to C (owl:TransitiveProperty)._ |
| Domain Class | Un attributo definito. | _The class the domain rule gives this property's subject._ |
| Range Class | Un attributo definito. | _The class the range rule gives this property's object._ |
| Sort Order | Un attributo definito. | _Position in the Add fact form's property list._ |
| Value Node Label | Un attributo definito. | _The small label under a value node for this property: 'role value' or 'number value'._ |
| Current Value Wording | Un attributo definito. | _How the Add fact form names a replaced value, as in 'Stan now has grade level 5'._ |
| Input Name | Un attributo definito. | _How the integer check names this property's value, as in 'for grade level'._ |
| Record Kind | Un attributo definito. | _The word the current-record summary uses for this property's values: role, grade or school._ |
| Record Order | Un attributo definito. | _Position of this property in the current-record summary._ |
| Name | Uguale a label. | _Order 1. The property's wording._ |

<details open>
<summary>Dati di esempio</summary>

| Label | Property Kind | Datatype | Is User Addable | Has One Current Value | Is Symmetric | Is Transitive | Sort Order | Value Node Label | Current Value Wording | Input Name | Record Kind | Record Order | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| is parent of | object | — | true | false | false | false | 1 | — | — | — | — | — | is parent of |
| is child of | object | — | true | false | false | false | 2 | — | — | — | — | — | is child of |
| is spouse of | object | — | true | false | true | false | 3 | — | — | — | — | — | is spouse of |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Property Axiom** | Axioms that relate one property to others, as OWL states them: an inverse (owl:inverseOf), a subproperty (rdfs:subPropertyOf), a two-link chain (owl:propertyChainAxiom) or a disjoint pair (owl:propertyDisjointWith). Property is the axiom's subject, as OWL writes it. The candidate generator reads these rows. | — |
| Kind | Un attributo definito. | _inverse, subproperty, chain or disjoint._ |
| Property | Un attributo definito. | _The property the axiom is about: the one inverted, the narrower one of a subproperty, the one a chain derives, or the first of a disjoint pair._ |
| First | Un attributo definito. | _The inverse property, the broader property a subproperty implies, the chain's first link, or the other property of a disjoint pair._ |
| Second | Un attributo definito. | _The chain's second link._ |
| Name | Uguale a property axiom ID. | _Order 1. The axiom's key._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ |
|---|
| inverse:isParentOf |
| disjoint:isParentOf~isSpouseOf |
| inverse:isChildOf |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Statement** | Every fact the page can state or conclude about the cast. A listed fact appears in the page's fact list; the rest are candidates that only a rule can make hold. | — |
| Graph | Un attributo definito. | _The graph the fact belongs to._ |
| Subject | Un attributo definito. | _What the fact describes._ |
| Property | Un attributo definito. | _How the subject connects to the object._ |
| Object Thing | Un attributo definito. | _The related thing, for an object or type property._ |
| Object Value | Un attributo definito. | _The literal value, for a datatype property._ |
| Is Listed | Vero quando una stringa vuota. | _Shown in the page's fact list._ |
| Is Built in | Vero quando una stringa vuota. | _One of the page's teaching facts; the reader cannot remove it._ |
| Is Detail | Vero quando una stringa vuota. | _One of Stan's detail facts that Show Stan's details switches on._ |
| Is Stated | Vero quando una stringa vuota. | _The fact's checkbox._ |
| Activation Seq | Un attributo definito. | _When the fact was last switched on, as a running number; decides which value is current._ |
| Sort Order | Un attributo definito. | _Position in the fact list; candidates follow the listed facts._ |
| Subject Label | Ripreso dal subject collegato. | _Order 1. The subject's name._ |
| Property Label | Ripreso dal property collegato. | _Order 1. The property's wording._ |
| Object Label | Ripreso dal object thing collegato. | _Order 1. The object's name, for an object or type property._ |
| Property Datatype | Ripreso dal property collegato. | _Order 1. The value's datatype, for a datatype property._ |
| Property Has One Current Value | Vero quando il property collegato ha un one current value. | _Order 1. Whether the property keeps one current value per person._ |
| Property Domain Class | Ripreso dal property collegato. | _Order 1. The property's domain class._ |
| Property Range Class | Ripreso dal property collegato. | _Order 1. The property's range class._ |
| Literal Quote | Ripreso dal graph collegato. | _Order 1. The graph's literal quote mark._ |
| Literal Type Marker | Ripreso dal graph collegato. | _Order 1. The graph's datatype marker._ |
| Built in Source Text | Ripreso dal graph collegato. | _Order 1. The graph's source line for a teaching fact._ |
| User Source Text | Ripreso dal graph collegato. | _Order 1. The graph's source line for a reader's fact._ |
| Next Fact Sort Order | Ripreso dal graph collegato. | _Order 6. List position of the next fact to add._ |
| Is Literal | Vero quando l'object thing è vuoto. | _Order 1. True when the object is a value rather than a thing._ |
| Object Text | Determinato per priorità: l'object value se l'object thing è vuoto; in tutti gli altri casi, l'object label. | _Order 2. The object's name or the value._ |
| Name | Calcolato come il subject label, seguito da uno spazio, seguito da il property label, seguito da uno spazio, seguito da l'object text. | _Order 3. The fact in words._ |
| Words | Calcolato come il subject label, seguito da uno spazio, seguito da il property label, seguito da uno spazio, seguito da il literal quote, seguito da l'object value, seguito da il literal quote, seguito da il literal type marker, seguito da il property datatype se l'object thing è vuoto, in tutti gli altri casi l'object label. ⚠︎ meccanica <!-- rulespeak:reword --> | _Order 2. The fact as a conclusion card quotes it, with a literal written in Turtle form._ |
| Source | Determinato per priorità: il built in source text se l'indicatore “built in” è attivo; in tutti gli altri casi, l'user source text. | _Order 2. Where a listed fact came from._ |
| Subject Property Key | Calcolato come il subject, seguito da «|», seguito da il property. | _Order 1. Groups the values one subject has for one property._ |
| Latest Sibling Activation Seq | Il valore massimo di activation seq tra i statements collegati a il statement. | _Order 2. The most recent activation among this subject's values for this property._ |
| Is in Effect When Stated | Vero quando vale tutto quanto segue: l'activation seq è maggiore di 0 e vale almeno una delle seguenti: l'indicatore “property has one current value” non è attivo o l'activation seq è il latest sibling activation seq. | _Order 3. Switched on at some time, and switching it on again puts it in effect with the number it has: its property keeps every value, or it is the most recently switched on of this subject's values for this property. So a fact switched off and back on is the same statement as before (and the rulebook the same version)._ |
| Is in Effect | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e vale almeno una delle seguenti: l'indicatore “property has one current value” non è attivo o l'activation seq è il latest sibling activation seq. | _Order 3. Switched on and, for a one-value property, the most recently switched-on value. Drawn as a solid line._ |
| Listed Unit | Determinato per priorità: 1 se l'indicatore “listed” è attivo; in tutti gli altri casi, 0. | _Order 1. 1 when the fact is in the fact list._ |
| In Effect Unit | Determinato per priorità: 1 se l'indicatore “in effect” è attivo; in tutti gli altri casi, 0. | _Order 4. 1 when the fact is in effect._ |
| Listed Off Unit | Determinato per priorità: 1 se vale tutto quanto segue: l'indicatore “listed” è attivo e l'indicatore “in effect” non è attivo; in tutti gli altri casi, 0. | _Order 4. 1 when the fact is listed but not in effect._ |
| Is Next to Add | Vero quando vale tutto quanto segue: il listed off unit è 1 e il sort order è il next fact sort order. | _Order 7. The fact the Add next fact button switches on._ |
| Count of Firings in Round1 | Il totale di fired in round1 unit tra i firings collegati a il statement. | _Order 6. Rule applications that conclude this fact by the first round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round1 | Vero quando vale almeno una delle seguenti: l'indicatore “in effect” è attivo o il count of firings in round1 è maggiore di 0. | _Order 7. TRUE when the fact is in effect or a rule has concluded it by the end of the first round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round2 | Il totale di fired in round2 unit tra i firings collegati a il statement. | _Order 10. Rule applications that conclude this fact by the second round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round2 | Vero quando vale almeno una delle seguenti: l'indicatore “in effect” è attivo o il count of firings in round2 è maggiore di 0. | _Order 11. TRUE when the fact is in effect or a rule has concluded it by the end of the second round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round3 | Il totale di fired in round3 unit tra i firings collegati a il statement. | _Order 14. Rule applications that conclude this fact by the third round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round3 | Vero quando vale almeno una delle seguenti: l'indicatore “in effect” è attivo o il count of firings in round3 è maggiore di 0. | _Order 15. TRUE when the fact is in effect or a rule has concluded it by the end of the third round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round4 | Il totale di fired in round4 unit tra i firings collegati a il statement. | _Order 18. Rule applications that conclude this fact by the fourth round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round4 | Vero quando vale almeno una delle seguenti: l'indicatore “in effect” è attivo o il count of firings in round4 è maggiore di 0. | _Order 19. TRUE when the fact is in effect or a rule has concluded it by the end of the fourth round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round5 | Il totale di fired in round5 unit tra i firings collegati a il statement. | _Order 22. Rule applications that conclude this fact by the fifth round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round5 | Vero quando vale almeno una delle seguenti: l'indicatore “in effect” è attivo o il count of firings in round5 è maggiore di 0. | _Order 23. TRUE when the fact is in effect or a rule has concluded it by the end of the fifth round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round6 | Il totale di fired in round6 unit tra i firings collegati a il statement. | _Order 26. Rule applications that conclude this fact by the sixth round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds | Vero quando vale almeno una delle seguenti: l'indicatore “in effect” è attivo o il count of firings in round6 è maggiore di 0. | _Order 27. TRUE when in effect or concluded by an enabled rule; the graph draws it. Every rule is applied to everything known, six times over, as her page's own reasoner loops (CountOfFiringsInRound1 to 6); Graphs.IsComplete says whether one more round would add anything. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Is Conclusion | Vero quando vale tutto quanto segue: l'indicatore “holds” è attivo e l'indicatore “in effect” non è attivo. | _Order 28. TRUE when the fact holds only because a rule concluded it; drawn dashed. Blank otherwise: a stated fact is not a conclusion, and a fact nothing concludes is not known (never FALSE)._ |
| Holds Unit | Determinato per priorità: 1 se l'indicatore “holds” è attivo; in tutti gli altri casi, 0. | _Order 28. 1 when the fact holds._ |
| Conclusion Unit | Determinato per priorità: 1 se l'indicatore “conclusion” è attivo; in tutti gli altri casi, 0. | _Order 29. 1 when the fact is a conclusion._ |
| Concluded Round | Determinato per priorità: 0 se l'indicatore “in effect” è attivo; 1 se l'indicatore “holds after round1” è attivo; 2 se l'indicatore “holds after round2” è attivo; 3 se l'indicatore “holds after round3” è attivo; 4 se l'indicatore “holds after round4” è attivo; 5 se l'indicatore “holds after round5” è attivo; 6 se l'indicatore “holds” è attivo; in tutti gli altri casi, 0. | _Order 28. The round in which a rule first concluded this fact; 0 for a fact that is in effect, or not known._ |
| Ancestor Unit | Determinato per priorità: 1 se vale tutto quanto segue: l'indicatore “holds” è attivo e il property è «isAncestorOf»; in tutti gli altri casi, 0. | _Order 28. 1 for a holding ancestor link._ |
| Parent Unit | Determinato per priorità: 1 se vale tutto quanto segue: l'indicatore “holds” è attivo e il property è «isParentOf»; in tutti gli altri casi, 0. | _Order 28. 1 for a holding parent link._ |
| Grandparent Unit | Determinato per priorità: 1 se vale tutto quanto segue: l'indicatore “holds” è attivo e il property è «isGrandparentOf»; in tutti gli altri casi, 0. | _Order 28. 1 for a holding grandparent link._ |
| Place Unit | Determinato per priorità: 1 se vale tutto quanto segue: l'indicatore “holds” è attivo e il property è «attends»; in tutti gli altri casi, 0. | _Order 28. 1 for a holding attends link._ |
| First Round One Order Key | Il valore minimo di round one order key tra i firings del statement che sono round one single fired unit. | _Order 7. Order key of the first one-premise rule application that concludes this fact from a stated fact, in the first round._ |
| Snap Position | Determinato per priorità: il sort order se l'indicatore “in effect” è attivo; 100000 più il first round one order key se il first round one order key è maggiore di 0; il concluded round per 1000000 più il sort order se l'indicatore “holds” è attivo; in tutti gli altri casi, 0. | _Order 29. Where the page's reasoner meets this fact as a premise: a stated fact at its list position; a fact a one-premise rule concluded from a stated fact after every stated fact, in the order it was concluded (her page's order); any other conclusion after those, by its round._ |
| First Fired Order Key | Il valore minimo di order key tra i firings del statement che sono fired unit. | _Order 32. Order key of the first rule application that concludes this fact, in the page reasoner's order._ |
| Count of Chosen Firings | Il totale di chosen unit tra i firings collegati a il statement. | _Order 36. Rule applications shown as this fact's conclusion card: one for a conclusion, zero otherwise._ |
| Subject Node Key | Uguale a subject. | _Order 1. The graph node this fact starts from._ |
| Object Node Key | Determinato per priorità: «literal|», seguito da l'object value, seguito da «|», seguito da il property datatype se l'object thing è vuoto; in tutti gli altri casi, l'object thing. | _Order 2. The graph node this fact points at: the thing, or one node per value and datatype._ |
| Subject Node Kind | Ripreso dal subject collegato. | _Order 31. How the graph draws the subject._ |
| Object Thing Node Kind | Ripreso dal object thing collegato. | _Order 31. How the graph draws the object thing._ |
| Object Node Kind | Determinato per priorità: «value» se l'object thing è vuoto; in tutti gli altri casi, l'object thing node kind. | _Order 32. How the graph draws the object: a value, a class, a place or a person._ |
| Object Value Node Label | Ripreso dal property collegato. | _Order 1. The small label under a value node._ |
| Count of Violations As First | Il totale di violation unit tra i disjoint checks collegati a il statement. | _Order 30. Violated disjointness checks naming this fact first._ |
| Count of Violations As Second | Il totale di violation unit tra i disjoint checks collegati a il statement. | _Order 30. Violated disjointness checks naming this fact second._ |
| Is in Contradiction | Vero quando vale almeno una delle seguenti: il count of violations as first è maggiore di 0 o il count of violations as second è maggiore di 0. | _Order 31. Part of a contradiction the disjoint rule found; drawn in the alarm colour._ |
| Count of Pending Firings | Il totale di pending unit tra i firings collegati a il statement. | _Order 30. Rule applications whose premises hold while this fact does not: what a further round would conclude._ |
| Pending Unit | Determinato per priorità: 1 se il count of pending firings è maggiore di 0; in tutti gli altri casi, 0. | _Order 31. 1 when the rules that are on conclude this fact, and six rounds did not reach it._ |

<details open>
<summary>Dati di esempio</summary>

| Object Value | Is Listed | Is Built in | Is Detail | Is Stated | Activation Seq | Sort Order | Subject Label ƒ | Property Label ƒ | Object Label ƒ | Property Datatype ƒ | Property Has One Current Value ƒ | Property Domain Class ƒ | Property Range Class ƒ | Literal Quote ƒ | Literal Type Marker ƒ | Built in Source Text ƒ | User Source Text ƒ | Next Fact Sort Order ƒ | Is Literal ƒ | Object Text ƒ | Name ƒ | Words ƒ | Source ƒ | Subject Property Key ƒ | Latest Sibling Activation Seq ƒ | Is in Effect When Stated ƒ | Is in Effect ƒ | Listed Unit ƒ | In Effect Unit ƒ | Listed Off Unit ƒ | Is Next to Add ƒ | Count of Firings in Round1 ƒ | Holds After Round1 ƒ | Count of Firings in Round2 ƒ | Holds After Round2 ƒ | Count of Firings in Round3 ƒ | Holds After Round3 ƒ | Count of Firings in Round4 ƒ | Holds After Round4 ƒ | Count of Firings in Round5 ƒ | Holds After Round5 ƒ | Count of Firings in Round6 ƒ | Holds ƒ | Is Conclusion ƒ | Holds Unit ƒ | Conclusion Unit ƒ | Concluded Round ƒ | Ancestor Unit ƒ | Parent Unit ƒ | Grandparent Unit ƒ | Place Unit ƒ | First Round One Order Key ƒ | Snap Position ƒ | First Fired Order Key ƒ | Count of Chosen Firings ƒ | Subject Node Key ƒ | Object Node Key ƒ | Subject Node Kind ƒ | Object Thing Node Kind ƒ | Object Node Kind ƒ | Object Value Node Label ƒ | Count of Violations As First ƒ | Count of Violations As Second ƒ | Is in Contradiction ƒ | Count of Pending Firings ƒ | Pending Unit ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| — | true | true | false | true | 1 | 1 | Marvin | is parent of | Randy | — | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 0 | false | Randy | Marvin is parent of Randy | Marvin is parent of Randy | Stated as a teaching example on this page. | Marvin\|isParentOf | 1 | true | true | 1 | 1 | 0 | false | 0 | true | 0 | true | 0 | true | 0 | true | 0 | true | 0 | true | — | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0.0 | 1.0 | 0.0 | 0 | Marvin | Randy | person | person | person | — | 0 | 0 | false | 0 | 0 |
| — | false | false | false | false | 0 | 100001 | Marvin | is parent of | Sharon | — | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 0 | false | Sharon | Marvin is parent of Sharon | Marvin is parent of Sharon | Stated by you on this page. | Marvin\|isParentOf | 1 | false | false | 0 | 0 | 0 | false | 0 | — | 0 | — | 0 | — | 0 | — | 0 | — | 0 | — | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0.0 | 0.0 | 0.0 | 0 | Marvin | Sharon | person | person | person | — | 0 | 0 | false | 0 | 0 |
| — | false | false | false | false | 0 | 100002 | Marvin | is parent of | Stan | — | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 0 | false | Stan | Marvin is parent of Stan | Marvin is parent of Stan | Stated by you on this page. | Marvin\|isParentOf | 1 | false | false | 0 | 0 | 0 | false | 0 | — | 0 | — | 0 | — | 0 | — | 0 | — | 0 | — | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0.0 | 0.0 | 0.0 | 0 | Marvin | Stan | person | person | person | — | 0 | 0 | false | 0 | 0 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Firing** | Every way a rule could conclude a candidate fact from the facts that hold: one row per rule application, with the round it fires in. | — |
| Kind | Un attributo definito. | _How the rule applies._ |
| Rule | Un attributo definito. | _The rule switch._ |
| Target | Un attributo definito. | _The fact this application concludes._ |
| First | Un attributo definito. | _The premise._ |
| Second | Un attributo definito. | _The second premise, for the property chain._ |
| Rule Enabled | Vero quando il rule collegato è enabled. | _Order 1. Whether the rule is switched on._ |
| Kind Wording | Ripreso dal kind collegato. | _Order 1. How the card names the rule._ |
| Kind Sort Order | Ripreso dal kind collegato. | _Order 1. The kind's place in the reasoner's order._ |
| Target Name | Ripreso dal target collegato. | _Order 4. The concluded fact in words._ |
| Target Subject Label | Ripreso dal target collegato. | _Order 2. The concluded fact's subject._ |
| Target Property Label | Ripreso dal target collegato. | _Order 2. The concluded fact's property._ |
| Target Object Text | Ripreso dal target collegato. | _Order 3. The concluded fact's object._ |
| Target is Conclusion | Vero quando il target collegato è un conclusion. | _Order 29. Whether the concluded fact is new._ |
| Target Subject Node Key | Ripreso dal target collegato. | _Order 2. The concluded fact's subject node._ |
| Target Object Node Key | Ripreso dal target collegato. | _Order 3. The concluded fact's object node._ |
| Target First Fired Order Key | Ripreso dal target collegato. | _Order 33. The order key of the concluded fact's first application._ |
| First Words | Ripreso dal first collegato. | _Order 3. The premise as the card quotes it._ |
| Second Words | Ripreso dal second collegato. | _Order 3. The second premise as the card quotes it._ |
| First is in Effect | Vero quando il first collegato è in effect. | _Order 4. Whether the premise is in effect._ |
| First Property | Ripreso dal first collegato. | _Order 1. The premise's property key, as the card's axiom names it._ |
| First Property Domain Class | Ripreso dal first collegato. | _Order 2. The premise property's domain class._ |
| First Property Range Class | Ripreso dal first collegato. | _Order 2. The premise property's range class._ |
| First Sort Order | Ripreso dal first collegato. | _Order 1. The premise's list position._ |
| Second is in Effect | Vero quando il second collegato è in effect. | _Order 4. Whether the second premise is in effect._ |
| First Holds After Round1 | Vero quando il first collegato è holds after round1. | _Order 8. Whether the premise holds after the first round._ |
| Second Holds After Round1 | Vero quando il second collegato è holds after round1. | _Order 8. Whether the second premise holds after the first round._ |
| First Holds After Round2 | Vero quando il first collegato è holds after round2. | _Order 12. Whether the premise holds after the second round._ |
| Second Holds After Round2 | Vero quando il second collegato è holds after round2. | _Order 12. Whether the second premise holds after the second round._ |
| First Holds After Round3 | Vero quando il first collegato è holds after round3. | _Order 16. Whether the premise holds after the third round._ |
| Second Holds After Round3 | Vero quando il second collegato è holds after round3. | _Order 16. Whether the second premise holds after the third round._ |
| First Holds After Round4 | Vero quando il first collegato è holds after round4. | _Order 20. Whether the premise holds after the fourth round._ |
| Second Holds After Round4 | Vero quando il second collegato è holds after round4. | _Order 20. Whether the second premise holds after the fourth round._ |
| First Holds After Round5 | Vero quando il first collegato è holds after round5. | _Order 24. Whether the premise holds after the fifth round._ |
| Second Holds After Round5 | Vero quando il second collegato è holds after round5. | _Order 24. Whether the second premise holds after the fifth round._ |
| First Holds | Vero quando il first collegato è holds. | _Order 28. Whether the premise holds._ |
| Second Holds | Vero quando il second collegato è holds. | _Order 28. Whether the second premise holds._ |
| Target Holds | Vero quando il target collegato è holds. | _Order 28. Whether the concluded fact holds._ |
| Target Property | Ripreso dal target collegato. | _Order 1. The concluded fact's property key, as the card's axiom names it._ |
| First Snap Position | Ripreso dal first collegato. | _Order 30. Where the reasoner meets the premise._ |
| Second Snap Position | Ripreso dal second collegato. | _Order 30. Where the reasoner meets the second premise._ |
| Fired in Round1 Unit | Determinato per priorità: 1 se vale tutto quanto segue: l'indicatore “rule enabled” è attivo; l'indicatore “first is in effect” è attivo; e vale almeno una delle seguenti: il second è vuoto o l'indicatore “second is in effect” è attivo; in tutti gli altri casi, 0. | _Order 5. 1 when the rule is on and this application's premises are among facts that are in effect: it fires in the first round._ |
| Fired in Round2 Unit | Determinato per priorità: 1 se vale tutto quanto segue: l'indicatore “rule enabled” è attivo; l'indicatore “first holds after round1” è attivo; e vale almeno una delle seguenti: il second è vuoto o l'indicatore “second holds after round1” è attivo; in tutti gli altri casi, 0. | _Order 9. 1 when the rule is on and this application's premises are among what holds after the first round: it fires in the second round._ |
| Fired in Round3 Unit | Determinato per priorità: 1 se vale tutto quanto segue: l'indicatore “rule enabled” è attivo; l'indicatore “first holds after round2” è attivo; e vale almeno una delle seguenti: il second è vuoto o l'indicatore “second holds after round2” è attivo; in tutti gli altri casi, 0. | _Order 13. 1 when the rule is on and this application's premises are among what holds after the second round: it fires in the third round._ |
| Fired in Round4 Unit | Determinato per priorità: 1 se vale tutto quanto segue: l'indicatore “rule enabled” è attivo; l'indicatore “first holds after round3” è attivo; e vale almeno una delle seguenti: il second è vuoto o l'indicatore “second holds after round3” è attivo; in tutti gli altri casi, 0. | _Order 17. 1 when the rule is on and this application's premises are among what holds after the third round: it fires in the fourth round._ |
| Fired in Round5 Unit | Determinato per priorità: 1 se vale tutto quanto segue: l'indicatore “rule enabled” è attivo; l'indicatore “first holds after round4” è attivo; e vale almeno una delle seguenti: il second è vuoto o l'indicatore “second holds after round4” è attivo; in tutti gli altri casi, 0. | _Order 21. 1 when the rule is on and this application's premises are among what holds after the fourth round: it fires in the fifth round._ |
| Fired in Round6 Unit | Determinato per priorità: 1 se vale tutto quanto segue: l'indicatore “rule enabled” è attivo; l'indicatore “first holds after round5” è attivo; e vale almeno una delle seguenti: il second è vuoto o l'indicatore “second holds after round5” è attivo; in tutti gli altri casi, 0. | _Order 25. 1 when the rule is on and this application's premises are among what holds after the fifth round: it fires in the sixth round._ |
| Round One Single Fired Unit | Determinato per priorità: 1 se vale tutto quanto segue: il fired in round1 unit è 1 e il second è vuoto; in tutti gli altri casi, 0. | _Order 6. 1 when this is a one-premise application that fires from a stated fact, in the first round._ |
| Round One Order Key | Calcolato come il first sort order per 10 più il kind sort order. | _Order 2. For a one-premise application: its place in the reasoner's first round._ |
| Pending Unit | Determinato per priorità: 1 se vale tutto quanto segue: l'indicatore “rule enabled” è attivo; l'indicatore “first holds” è attivo; vale almeno una delle seguenti: il second è vuoto o l'indicatore “second holds” è attivo; e l'indicatore “target holds” non è attivo; in tutti gli altri casi, 0. | _Order 29. 1 when the rule is on and the premises hold, and the conclusion does not: six rounds were not enough to reach it._ |
| Fired Unit | Uguale a fired in round6 unit. | _Order 26. 1 when this application fires in one of the six rounds._ |
| Round | Determinato per priorità: 1 se il fired in round1 unit è 1; 2 se il fired in round2 unit è 1; 3 se il fired in round3 unit è 1; 4 se il fired in round4 unit è 1; 5 se il fired in round5 unit è 1; 6 se il fired in round6 unit è 1; in tutti gli altri casi, 0. | _Order 26. The round in which this application first fires: 1 when every premise is a stated fact, 2 when a premise was concluded in the first round, and so on; 0 when it does not fire._ |
| Order Key | Calcolato come il round per 1000000000000000 più il first snap position per 100000000 più il kind sort order per 10000000 più 0 se il second è vuoto, in tutti gli altri casi il second snap position. | _Order 31. The page reasoner's order: by round, then premise, then rule kind, then second premise._ |
| Is Chosen | Vero quando vale tutto quanto segue: il fired unit è 1; l'indicatore “target is conclusion” è attivo; e l'order key è il target first fired order key. | _Order 34. The application the conclusions panel shows for its fact: the first one in the reasoner's order._ |
| Chosen Unit | Determinato per priorità: 1 se l'indicatore “chosen” è attivo; in tutti gli altri casi, 0. | _Order 35. 1 when this application is shown._ |
| Card Text | Determinato per priorità: «Worked out by the », seguito da il kind wording, seguito da « from “», seguito da il first words, seguito da «”», seguito da « and “», seguito da il second words, seguito da «”» se vale almeno una delle seguenti: il kind è «chain» o il kind è «transitive», in tutti gli altri casi « and “», seguito da il first property, seguito da « has domain », seguito da il first property domain class, seguito da «”» se il kind è «domain», in tutti gli altri casi « and “», seguito da il first property, seguito da « has range », seguito da il first property range class, seguito da «”» se il kind è «range», in tutti gli altri casi « and “», seguito da il first property, seguito da « is a subproperty of », seguito da il target property, seguito da «”», seguito da un punto se l'indicatore “chosen” è attivo; in tutti gli altri casi, una stringa vuota. ⚠︎ meccanica <!-- rulespeak:reword --> | _Order 35. The conclusion card's provenance line, in the page's wording._ |
| Name | Uguale a firing ID. | _Order 1. The application's key._ |

<details open>
<summary>Dati di esempio</summary>

| Rule Enabled ƒ | Kind Wording ƒ | Kind Sort Order ƒ | Target Name ƒ | Target Subject Label ƒ | Target Property Label ƒ | Target Object Text ƒ | Target is Conclusion ƒ | Target Subject Node Key ƒ | Target Object Node Key ƒ | Target First Fired Order Key ƒ | First Words ƒ | Second Words ƒ | First is in Effect ƒ | First Property ƒ | First Property Domain Class ƒ | First Property Range Class ƒ | First Sort Order ƒ | Second is in Effect ƒ | First Holds After Round1 ƒ | Second Holds After Round1 ƒ | First Holds After Round2 ƒ | Second Holds After Round2 ƒ | First Holds After Round3 ƒ | Second Holds After Round3 ƒ | First Holds After Round4 ƒ | Second Holds After Round4 ƒ | First Holds After Round5 ƒ | Second Holds After Round5 ƒ | First Holds ƒ | Second Holds ƒ | Target Holds ƒ | Target Property ƒ | First Snap Position ƒ | Second Snap Position ƒ | Fired in Round1 Unit ƒ | Fired in Round2 Unit ƒ | Fired in Round3 Unit ƒ | Fired in Round4 Unit ƒ | Fired in Round5 Unit ƒ | Fired in Round6 Unit ƒ | Round One Single Fired Unit ƒ | Round One Order Key ƒ | Pending Unit ƒ | Fired Unit ƒ | Round ƒ | Order Key ƒ | Is Chosen ƒ | Chosen Unit ƒ | Card Text ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| false | inverse rule | 1 | Randy is child of Marvin | Randy | is child of | Marvin | — | Randy | Marvin | 0.0 | Marvin is parent of Randy | — | true | isParentOf | — | — | 1 | — | true | — | true | — | true | — | true | — | true | — | true | — | — | isChildOf | 1.0 | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 11.0 | 0 | 0 | 0 | 110000000.0 | false | 0 | — | inverse:Marvin\|isParentOf\|Randy>Randy\|isChildOf\|Marvin |
| false | inverse rule | 1 | Sharon is child of Marvin | Sharon | is child of | Marvin | — | Sharon | Marvin | 0.0 | Marvin is parent of Sharon | — | false | isParentOf | — | — | 100001 | — | — | — | — | — | — | — | — | — | — | — | — | — | — | isChildOf | 0.0 | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1000011.0 | 0 | 0 | 0 | 10000000.0 | false | 0 | — | inverse:Marvin\|isParentOf\|Sharon>Sharon\|isChildOf\|Marvin |
| false | inverse rule | 1 | Stan is child of Marvin | Stan | is child of | Marvin | — | Stan | Marvin | 0.0 | Marvin is parent of Stan | — | false | isParentOf | — | — | 100002 | — | — | — | — | — | — | — | — | — | — | — | — | — | — | isChildOf | 0.0 | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1000021.0 | 0 | 0 | 0 | 10000000.0 | false | 0 | — | inverse:Marvin\|isParentOf\|Stan>Stan\|isChildOf\|Marvin |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Disjoint Check** | Every pair the disjointness rule watches: the same two people linked by two disjoint properties. | — |
| Graph | Un attributo definito. | _The graph._ |
| Rule | Un attributo definito. | _The rule switch._ |
| First | Un attributo definito. | _The first link._ |
| Second | Un attributo definito. | _The disjoint link between the same pair, in the same direction._ |
| Rule Enabled | Vero quando il rule collegato è enabled. | _Order 1. Whether the disjointness rule is on._ |
| First Holds | Vero quando il first collegato è holds. | _Order 28. Whether the first link holds._ |
| Second Holds | Vero quando il second collegato è holds. | _Order 28. Whether the second link holds._ |
| Subject Label | Ripreso dal first collegato. | _Order 2. The person recorded with both links._ |
| Object Label | Ripreso dal first collegato. | _Order 2. The other person._ |
| Violation Unit | Determinato per priorità: 1 se vale tutto quanto segue: l'indicatore “rule enabled” è attivo; l'indicatore “first holds” è attivo; e l'indicatore “second holds” è attivo; in tutti gli altri casi, 0. | _Order 29. 1 when both links hold._ |
| Alarm Text | Determinato per priorità: «Contradiction found. », seguito da il subject label, seguito da « is recorded as both parent and spouse of », seguito da l'object label, seguito da «. Check those facts and the selected disjoint rule.» se il violation unit è 1; in tutti gli altri casi, una stringa vuota. | _Order 30. The page's contradiction alert, blank when there is none._ |
| Name | Uguale a disjoint check ID. | _Order 1. The check's key._ |

<details open>
<summary>Dati di esempio</summary>

| Rule Enabled ƒ | First Holds ƒ | Second Holds ƒ | Subject Label ƒ | Object Label ƒ | Violation Unit ƒ | Alarm Text ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|
| false | true | — | Marvin | Randy | 0 | — | Marvin\|isParentOf\|Randy~isSpouseOf |
| false | — | — | Marvin | Sharon | 0 | — | Marvin\|isParentOf\|Sharon~isSpouseOf |
| false | — | — | Marvin | Stan | 0 | — | Marvin\|isParentOf\|Stan~isSpouseOf |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | Un attributo definito. | _The vocabulary's name._ |
| Namespace | Un attributo definito. | _The IRI every term of the vocabulary starts with._ |
| Homepage | Un attributo definito. | _Where the vocabulary is described._ |
| Sort Order | Un attributo definito. | _Position in the list._ |
| Name | Uguale a label. | _Order 1. The vocabulary's name._ |
| Count of Links | Il numero di vocabulary links collegati a il vocabulary. | _Order 1. Terms of this ontology written in or linked to this vocabulary._ |

<details open>
<summary>Dati di esempio</summary>

| Label | Namespace | Homepage | Sort Order | Name ƒ | Count of Links ƒ |
|---|---|---|---|---|---|
| Jessica Talisman's explainer model | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/ | 1 | Jessica Talisman's explainer model | 7 |
| Schema.org | https://schema.org/ | https://schema.org/ | 2 | Schema.org | 5 |
| FOAF (Friend of a Friend) | http://xmlns.com/foaf/0.1/ | http://xmlns.com/foaf/spec/ | 3 | FOAF (Friend of a Friend) | 3 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | Un attributo definito. | _The class or individual of this ontology the link is about; blank when it is about a property._ |
| Property | Un attributo definito. | _The property of this ontology the link is about; blank when it is about a thing._ |
| Relation | Un attributo definito. | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | Un attributo definito. | _The outside vocabulary._ |
| Local Name | Un attributo definito. | _The outside term's name within its vocabulary._ |
| Sort Order | Un attributo definito. | _Position in the list._ |
| Namespace | Ripreso dal vocabulary collegato. | _Order 1. The vocabulary's namespace._ |
| Thing Label | Ripreso dal thing collegato. | _Order 1. The thing's name._ |
| Property Label | Ripreso dal property collegato. | _Order 1. The property's wording._ |
| Iri | Calcolato come il namespace, seguito da il local name. | _Order 2. The outside term's IRI._ |
| Curie | Calcolato come il vocabulary, seguito da «:», seguito da il local name. | _Order 1. The outside term as prefix:name._ |
| Term Label | Determinato per priorità: il property label se il thing è vuoto; in tutti gli altri casi, il thing label. | _Order 2. The name of the thing or property the link is about._ |
| Name | Calcolato come il term label, seguito da uno spazio, seguito da il relation, seguito da uno spazio, seguito da la curie. | _Order 3. The link in words._ |

<details open>
<summary>Dati di esempio</summary>

| Relation | Local Name | Sort Order | Namespace ƒ | Thing Label ƒ | Property Label ƒ | Iri ƒ | Curie ƒ | Term Label ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|
| is | Person | 1 | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | Person | — | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model#Person | explainer:Person | Person | Person is explainer:Person |
| is | School | 2 | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | School | — | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model#School | explainer:School | School | School is explainer:School |
| is | Stan | 3 | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model# | Stan | — | https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model#Stan | explainer:Stan | Stan | Stan is explainer:Stan |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Competency Question** | Questions an ontologist would ask of this ontology, written from Talisman's explainer (not from the axioms), each with the answer it expects and the rules it is asked with. orchestration/owl_reasoner.py ask answers them by the engine's values, by HermiT and by SHACL's closed world. | — |
| Question | Un attributo definito. | _The question in words._ |
| Subject | Un attributo definito. | _What the question asks about._ |
| Property | Un attributo definito. | _The link or kind asked about (isA for "is a")._ |
| Object | Un attributo definito. | _The thing or class asked about._ |
| Expected | Un attributo definito. | _The answer an ontologist expects: holds, does-not-hold or not-known (open world: nothing says either way)._ |
| Rules on | Un attributo definito. | _The rules the question is asked with, comma separated (Rules ids): it is asked only when every one is on._ |
| Source | Un attributo definito. | _What in Talisman's explainer the question comes from._ |
| Sort Order | Un attributo definito. | _Position in the list._ |

<details open>
<summary>Dati di esempio</summary>

| Question | Expected | Rules on | Source | Sort Order |
|---|---|---|---|---|
| Is Stan a child of Randy? | holds | inverse | The inverse rule: a parent link read the other way. | 1 |
| Is Sharon Randy's spouse? | holds | symmetric | The symmetric rule: a marriage holds both ways. | 2 |
| Is Kyle Stan's friend? | holds | symmetric | The symmetric rule: a friendship holds both ways. | 3 |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Scenario** | The page's buttons. Each one is a fact baseline, explicit fact changes and rule settings, applied in that order. | — |
| Graph | Un attributo definito. | _The graph._ |
| Label | Un attributo definito. | _The button's text._ |
| Note | Un attributo definito. | _The note shown under the buttons after this one is pressed; blank clears it._ |
| Sort Order | Un attributo definito. | _Position among the buttons._ |
| Button Group | Un attributo definito. | _'stan' for the two imagined changes, 'facts' for the buttons under the fact list._ |
| Is Primary | Vero quando una stringa vuota. | _Drawn as the filled button._ |
| Fact Baseline | Un attributo definito. | _What happens to every listed fact first: keep, built-in (teaching facts on, others off), built-in-detail, all-off, activate-all (each switched on in list order), or next (the next fact on)._ |
| Layout | Un attributo definito. | _The node layout the graph returns to; blank keeps the current positions._ |
| Clears Selection | Vero quando una stringa vuota. | _Clears the selected node or line._ |
| Clears Form Message | Vero quando una stringa vuota. | _Clears the Add fact form's message._ |
| Name | Uguale a label. | _Order 1. The button's text._ |
| Graph Has Facts to Add | Vero quando il graph collegato ha un facts to add. | _Order 7. Whether a listed fact can still be added._ |
| Is Available | Vero quando vale almeno una delle seguenti: il fact baseline non è «next» o l'indicatore “graph has facts to add” è attivo. | _Order 8. False only for Add next fact once every listed fact is in effect._ |

<details open>
<summary>Dati di esempio</summary>

| Label | Note | Sort Order | Button Group | Is Primary | Fact Baseline | Layout | Clears Selection | Clears Form Message | Name ƒ | Graph Has Facts to Add ƒ | Is Available ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Move Stan to grade 5 | This imagined change updates Stan’s grade to 5. His identifier, Person statement and family links stay the same. His other selected details are unchanged. | 1 | stan | false | keep | — | true | true | Move Stan to grade 5 | false | true |
| Stan leaves school | This imagined change clears Stan’s current school details. His identifier, Person statement and family links remain. Removing a current fact does not say that its opposite is true; school history needs dates. | 2 | stan | false | keep | — | true | true | Stan leaves school | false | true |
| Add next fact | — | 3 | facts | true | next | — | false | false | Add next fact | false | false |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Scenario Fact Change** | Fact changes a button makes after its baseline. A blank object key matches every listed value of the property. | — |
| Scenario | Un attributo definito. | _The button._ |
| Subject | Un attributo definito. | _The subject whose facts change._ |
| Property | Un attributo definito. | _The property whose facts change._ |
| Object Key | Un attributo definito. | _The object thing's key or the literal value; blank for every listed value._ |
| Action | Un attributo definito. | _'on' switches the fact on as the newest value; 'off' switches it off._ |
| Adds to List | Vero quando una stringa vuota. | _Adds the fact to the fact list first when it is not listed._ |
| Sort Order | Un attributo definito. | _Order of the change within the button._ |
| Name | Uguale a scenario fact change ID. | _Order 1. The change's key._ |

<details open>
<summary>Dati di esempio</summary>

| Object Key | Action | Adds to List | Sort Order | Name ƒ |
|---|---|---|---|---|
| Person | on | true | 1 | stan-grade-five:Stan\|isA\|Person |
| 5 | on | true | 2 | stan-grade-five:Stan\|hasGradeLevel\|5 |
| Person | on | true | 3 | stan-leaves-school:Stan\|isA\|Person |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Scenario Rule Setting** | Rule switches a button sets. | — |
| Scenario | Un attributo definito. | _The button._ |
| Rule | Un attributo definito. | _The rule switch._ |
| Is Enabled | Vero quando una stringa vuota. | _The state the button puts the switch in._ |
| Name | Uguale a scenario rule setting ID. | _Order 1. The setting's key._ |

<details open>
<summary>Dati di esempio</summary>

| Is Enabled | Name ƒ |
|---|---|
| false | reset-original:inverse |
| false | reset-original:symmetric |
| false | reset-original:chain |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Node Layout** | Node positions in the graph's 380 by 480 drawing, one set per layout. | — |
| Layout | Un attributo definito. | _The layout: 'default' or 'stan-details'._ |
| Node Key | Un attributo definito. | _The node: a thing's key, or literal\|value\|datatype._ |
| X | Un attributo definito. | _Horizontal position._ |
| Y | Un attributo definito. | _Vertical position._ |
| Name | Uguale a node layout ID. | _Order 1. The position's key._ |

<details open>
<summary>Dati di esempio</summary>

| Layout | Node Key | X | Y | Name ƒ |
|---|---|---|---|---|
| default | Marvin | 70 | 45 | default:Marvin |
| default | Randy | 195 | 125 | default:Randy |
| default | Sharon | 318 | 55 | default:Sharon |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Layout Slot** | Places for nodes no layout positions, used in turn. | — |
| Sort Order | Un attributo definito. | _Order in which slots are used._ |
| X | Un attributo definito. | _Horizontal position._ |
| Y | Un attributo definito. | _Vertical position._ |
| Name | Uguale a layout slot ID. | _Order 1. The slot's key._ |

<details open>
<summary>Dati di esempio</summary>

| Sort Order | X | Y | Name ƒ |
|---|---|---|---|
| 1 | 330 | 135 | slot-1 |
| 2 | 45 | 120 | slot-2 |
| 3 | 330 | 400 | slot-3 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Page Text** | The page's wording, one row per string. {name}-style placeholders are filled by the page. | — |
| Text | Un attributo definito. | _The string._ |
| Name | Uguale a page text ID. | _Order 1. The string's key._ |

<details open>
<summary>Dati di esempio</summary>

| Text | Name ƒ |
|---|---|
| South Park Ontology Explainer, on one rulebook | page-title |
| A rulebook rebuild of the explainer by | byline-prefix |
| Jessica Talisman | byline-author |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Engine** | The execution engines the page can be computed by. Each is a build output of this rulebook. | — |
| Label | Un attributo definito. | _The engine's name in the switcher._ |
| Substrate | Un attributo definito. | _The conformance harness's name for this substrate._ |
| Is Default | Vero quando una stringa vuota. | _The engine a first visit starts on, on every tab; the header then computes every page with the engine picked there._ |
| Description | Un attributo definito. | _What computes the page on this engine._ |
| Sort Order | Un attributo definito. | _Position in the switcher._ |
| Name | Uguale a label. | _Order 1. The engine's name._ |

<details open>
<summary>Dati di esempio</summary>

| Label | Substrate | Is Default | Description | Sort Order | Name ƒ |
|---|---|---|---|---|---|
| Postgres views | effortless-postgres | false | Every value is a column of a generated view; the database computes it when the page reads it. | 1 | Postgres views |
| TypeScript | effortless-typescript | true | The generated TypeScript computes every field from the same rows, with no database. | 2 | TypeScript |
| OWL and SHACL rules | effortless-owl | false | The generated ontology and SHACL rules, run over the same rows by a SPARQL engine. | 3 | OWL and SHACL rules |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Rulebook Tool** | What each rulebook tool adds, for each form of the rulebook. The explainer page and the ontology form's editor list the ontology form's tools; the concept form's editor lists the concept form's. The two forms are the same facts, so they list the same tools. | — |
| Label | Un attributo definito. | _The tool's name._ |
| Adds | Un attributo definito. | _What it adds, for this form of the rulebook._ |
| Href | Un attributo definito. | _Where its link goes; 'editor' means this form's running rulebook editor._ |
| Link Text | Un attributo definito. | _The link's text._ |
| Sort Order | Un attributo definito. | _Position in the panel._ |
| Form | Un attributo definito. | _Which form of the rulebook the tool is about: ontology (things, properties, statements) or concept (tables)._ |
| Name | Uguale a label. | _Order 1. The tool's name._ |

<details open>
<summary>Dati di esempio</summary>

| Label | Adds | Href | Link Text | Sort Order | Form | Name ƒ |
|---|---|---|---|---|---|---|
| Interchangeable engines | The same page, computed by Postgres views, generated TypeScript or the generated OWL and SHACL rules. Switch with the control above; nothing else changes. | — | — | 1 | ontology | Interchangeable engines |
| Conformance | Every engine's answers for the current facts, compared value by value with the conformance harness's own rule for when two values are equal. | — | — | 2 | ontology | Conformance |
| Explainer | Hover a dotted value for its rule in plain words and its witness: the values it came from, down to the stated facts. | /rulebook-explainer-dag/pages/index.html | Open the explainer | 3 | ontology | Explainer |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Rulebook Version** | The versions of the rulebook after version 1, one row per version. Version 1 is this rulebook file, what the platform builds; every later version is a Save in the app, kept here, in the app's own database, and never in this file. A database the build loads again from this file has none (Dev's versions go with it); a published stage's database keeps its own. The app reads them from the view and writes the base table, and keeps the table out of the town: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. Make v1 writes a version into the rulebook file as the new version 1. | — |
| Number | Un attributo definito. | _The version's number, 2 or more (version 1 is the rulebook file). A Save whose rows say what a kept version says is that version again and adds no row._ |
| Version Name | Un attributo definito. | _The name the version was saved under; blank when it was given none._ |
| Hash | Un attributo definito. | _SHA-256 of what the version says: every table's fields and stored rows, without the __meta__ rows that only name the version (rulebook-version, version-name). Two versions that say the same have the same hash._ |
| Saved At | Un attributo definito. | _When the version was saved._ |
| Base Number | Un attributo definito. | _The version the rows were changed from when this one was saved._ |
| Set Aside At | Un attributo definito. | _Blank while the row is a version. Set when Make v1 made a version the new version 1: the versions kept until then are set aside, not deleted, and the Versions page no longer lists them._ |
| Rows JSON | Un attributo definito. | _The version's stored rows as JSON text: each table's name and its rows, stored fields only._ |
| Name | Calcolato come «v», seguito da il number. | _Order 1. The version as the Versions page names it._ |

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Table** | One row per table in this rulebook, mirrored from its structure by the Sync step. Security permissions and delivery features point at these rows rather than at bare table names. | — |
| Table Name | Un attributo definito. | _The rulebook table name again, kept as a plain column so it can be displayed and filtered like any other field._ |
| Description | Un attributo definito. | _What this table holds. Copied from the rulebook on first sync and never overwritten afterwards, so edits made here stick._ |
| Is Meta Table | Vero quando una stringa vuota. | _True when this table exists to serve the editor or a module (an ERB table, a settings bag) rather than the domain. Set by sync._ |
| Is Tenant Scoped | Vero quando una stringa vuota. | _True when rows of this table belong to one tenant and must be filtered by tenant for every non-exempt role._ |
| Tenant Parent Table | Un attributo definito. | _For a tenant-scoped table with no tenant column of its own: the parent table the tenant is reached through._ |
| Tenant Parent Field | Un attributo definito. | _The field on this table that points at TenantParentTable, when tenancy is inherited from a parent._ |
| Sort Order | Un attributo definito. | _Display order in lists and reports._ |

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Field** | One row per field of every table in this rulebook, mirrored by the Sync step. Field-level permissions point at these rows. | — |
| ERB Table | Un attributo definito. | _The table this field belongs to._ |
| Field Name | Un attributo definito. | _The field name as it appears in the rulebook schema._ |
| Field Type | Un attributo definito. | _How the value is produced: raw, calculated, lookup, relationship or aggregation. Only raw and relationship fields are real columns on the base table._ |
| Datatype | Un attributo definito. | _The rulebook datatype: string, integer, number, boolean, datetime._ |
| Is Primary Key | Vero quando una stringa vuota. | _True for the field that identifies a row of its table._ |
| Description | Un attributo definito. | _What this field means. Copied from the rulebook on first sync and never overwritten afterwards._ |

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Role** | A named role that users hold. Its default CRUD and default row filter apply to every table unless an ERBRoleTablePermissions row overrides them. Each role becomes a database role and gets its own schema of permitted views. | — |
| Title | Un attributo definito. | _Human-readable name shown in the editor._ |
| Description | Un attributo definito. | _What this role is for and who typically holds it._ |
| Default CRUD | Un attributo definito. | _Default permissions as any subset of the letters C, R, U and D, for example R or CRUD. Applies to every table with no override._ |
| Default Row Filter | Un attributo definito. | _Default row restriction as a predicate, for example customer_email = {{email}}. Empty means every row. Overridden per table by ERBRoleTablePermissions.RowFilter._ |
| Is Admin Equivalent | Vero quando una stringa vuota. | _True for a role that bypasses every restriction and sees every table and row._ |
| Is Tenant Exempt | Vero quando una stringa vuota. | _True for a role allowed to see across tenants; tenant-scoped tables then need no row filter for it._ |
| Sort Order | Un attributo definito. | _Display order._ |

<details open>
<summary>Dati di esempio</summary>

| Title | Description | Default CRUD | Default Row Filter | Is Admin Equivalent | Is Tenant Exempt | Sort Order |
|---|---|---|---|---|---|---|
| Administrator | Sees and changes everything. The project owner holds it. | CRUD | — | true | true | 1 |
| Reader | A visitor who explores the ontology, adds facts and switches rules to see what follows. | CRUD | — | false | false | 2 |
| Ontology editor | The person who keeps the cast, facts and rules up to date. | CRUD | — | false | false | 3 |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB User** | The people and service accounts that sign in to the application, each holding one role. Identity helpers can resolve a signed-in user to a row here by email or external id. | — |
| Email Address | Un attributo definito. | _The email address the user signs in with. Unique._ |
| Display Name | Un attributo definito. | _Name shown in the application._ |
| ERB Role | Un attributo definito. | _The role this user holds._ |
| External User ID | Un attributo definito. | _The subject (sub) claim of the identity provider token, when the application resolves users by id rather than email._ |
| Is Active | Vero quando una stringa vuota. | _False disables the account without deleting its history._ |

<details open>
<summary>Dati di esempio</summary>

| Email Address | Display Name | External User ID | Is Active |
|---|---|---|---|
| ej@effortlessapi.com | Ej effortless | — | true |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Role Table Permission** | A per-table override of one role default CRUD and row filter. A table with no row here inherits the role defaults. | — |
| ERB Role | Un attributo definito. | _The role this override belongs to._ |
| ERB Table | Un attributo definito. | _The table being overridden._ |
| CRUD | Un attributo definito. | _Permissions for this table as a subset of C, R, U and D. Empty means no access._ |
| Row Filter | Un attributo definito. | _Row restriction for this table as a predicate; may use {{variable}} placeholders. Empty falls back to the role default filter._ |

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Role Field Permission** | A per-field override for one role, used to hide or protect individual columns such as cost, margin or personal data that the table-level grant would otherwise expose. | — |
| ERB Role | Un attributo definito. | _The role this override belongs to._ |
| ERB Field | Un attributo definito. | _The field being overridden._ |
| CRUD | Un attributo definito. | _Permissions for this field as a subset of C, R, U and D. Omitting R removes the column from the role view; omitting U removes it from the role update grant._ |

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Context Variable** | The identity facts a row filter may refer to as {{name}}. Each becomes a generated helper function app.name() that reads the current transaction token or resolves from other helpers. Seeded with user_id, email and role. | — |
| Datatype | Un attributo definito. | _The value type: string, integer, number or boolean. Drives the cast applied in generated SQL._ |
| Source | Un attributo definito. | _jwt-claim to read a claim from the transaction token, or resolver to compute the value with ResolverSql._ |
| Claim Path | Un attributo definito. | _For jwt-claim: the claim to read, for example email or app_metadata.tenant._ |
| Resolver SQL | Un attributo definito. | _For resolver: a SQL expression returning one value; may call other helpers such as app.email()._ |
| Description | Un attributo definito. | _What this variable represents and where its value ultimately comes from._ |

<details open>
<summary>Dati di esempio</summary>

| Datatype | Source | Claim Path | Resolver SQL | Description |
|---|---|---|---|---|
| string | jwt-claim | sub | — | The identity provider subject of the signed-in user. |
| string | jwt-claim | email | — | The email address of the signed-in user. |
| string | resolver | — | select erb_role from public.vw_erb_users where lower(email_address) = lower(app.email()) limit 1 | The role of the signed-in user, looked up in ERBUsers by email. |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Package** | The commercial packages work is sold in. Every epic and feature routes to one package. | — |
| Title | Un attributo definito. | _Package name shown in the report._ |
| Description | Un attributo definito. | _One or two sentences on what the package gives, shown under its title on the proposal._ |
| Primary Phase | Un attributo definito. | _The build phase this package is mainly delivered in._ |
| Sort Order | Un attributo definito. | _Display order._ |

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Epic** | The large themes user stories are grouped under. Each epic belongs to one package. | — |
| Title | Un attributo definito. | _Epic name shown in the report._ |
| Description | Un attributo definito. | _One line on what the epic covers, shown under its title on the proposal._ |
| Price Adjustment | Un attributo definito. | _The amount the epic itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. An epic priced as a whole carries its price here and its stories 0. Blank is none._ |
| Single Package | Vero quando una stringa vuota. | _True sells the epic as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. The stories keep their prices as internal bookkeeping; the epic price is their sum plus its PriceAdjustment._ |
| Image URL | Un attributo definito. | _A picture shown with the epic on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Package | Un attributo definito. | _The package this epic is sold as part of._ |
| Sort Order | Un attributo definito. | _Display order within the package._ |

<details open>
<summary>Dati di esempio</summary>

| Title | Description | Price Adjustment | Single Package | Image URL | Sort Order |
|---|---|---|---|---|---|
| Her explainer page | Tab one: the page as it was introduced. Readers see the town as a graph, state a fact, switch rules and are told why a conclusion holds. | — | — | — | 1 |
| The ontology as structured data | Tab two: the same facts, rules and properties as statements and grids an editor can change, instead of text. | — | — | — | 2 |
| The concept view | Tab three: the same ontology shaped conceptually, as tables of people, places and classes with a column for each property. | — | — | — | 3 |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Feature** | A concrete capability within an epic. Stories point at a feature, and the feature routes them to a package. | — |
| Title | Un attributo definito. | _Feature name._ |
| ERB Epic | Un attributo definito. | _The epic this feature belongs to._ |
| ERB Package | Un attributo definito. | _The package this feature is delivered in; blank inherits the epic package._ |
| Sort Order | Un attributo definito. | _Display order within the epic._ |

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Effort Class** | Complexity bands a story is placed in. The weight multiplies acceptance criteria into units of work, so it moves the price. The most demanding band must be named G3. | — |
| Title | Un attributo definito. | _Band name such as Routine or Demanding._ |
| Complexity Weight | Un attributo definito. | _Multiplier applied per acceptance criterion. Must be non-zero for any band a story uses._ |
| Sort Order | Un attributo definito. | _Display order from easiest to hardest._ |

<details open>
<summary>Dati di esempio</summary>

| Title | Complexity Weight | Sort Order |
|---|---|---|
| Routine | 1 | 1 |
| Involved | 1.6 | 2 |
| Demanding | 2.5 | 3 |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Delivery Discipline** | How every quoted price divides across kinds of work. The client-visible shares must sum to 100. | — |
| Title | Un attributo definito. | _Discipline name._ |
| Share Percent | Un attributo definito. | _Percentage of every price attributed to this discipline._ |
| Description | Un attributo definito. | _What this discipline covers._ |
| Client Visible | Vero quando una stringa vuota. | _False hides the discipline from the client-facing report and from the sum-to-100 check._ |
| Sort Order | Un attributo definito. | _Display order._ |

<details open>
<summary>Dati di esempio</summary>

| Title | Share Percent | Description | Client Visible | Sort Order |
|---|---|---|---|---|
| Build | 70 | Modelling and generation. | true | 1 |
| Assurance | 30 | Testing and acceptance. | true | 2 |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Build Phase** | The phases work is scheduled and priced in. Exactly one phase is the current bid. | — |
| Phase Number | Un attributo definito. | _Ordinal of this phase in the plan._ |
| Title | Un attributo definito. | _Phase name shown in the report._ |
| Description | Un attributo definito. | _One or two sentences on what the phase delivers, shown under its title on the proposal._ |
| Price Adjustment | Un attributo definito. | _The amount the phase itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. A phase priced as a whole carries its price here and its stories 0. Blank is none. Not QuotedPrice, which only suggests story prices._ |
| Single Package | Vero quando una stringa vuota. | _True sells the phase as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. Its stories and epics keep their prices as internal bookkeeping._ |
| Image URL | Un attributo definito. | _A picture shown with the phase on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| Quoted Price | Un attributo definito. | _The price quoted for this phase, in the currency of the proposal._ |
| Duration Months | Un attributo definito. | _Planned duration in months._ |
| Phase Kind | Un attributo definito. | _fixed-price, time-and-materials or priced-option. Drives the commercial grouping._ |
| Is Current Bid | Vero quando una stringa vuota. | _True for the single phase this document is asking for._ |

<details open>
<summary>Dati di esempio</summary>

| Phase Number | Title | Description | Price Adjustment | Single Package | Image URL | Quoted Price | Duration Months | Phase Kind | Is Current Bid |
|---|---|---|---|---|---|---|---|---|---|
| 1 | The first release | The South Park ontology as one town you can look at and change from four sides. It starts on the original explainer page, then the same facts become editable statements, concept tables and one cohesive model, and the same town goes out to Excel and back and is edited in the rulebook editor. A change made anywhere shows up on every other tab, and the home tab always keeps the original layout. | — | — | — | — | — | fixed-price | true |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB User Story** | The atom of scope: one selectable piece of work, placed in a phase, an epic, a feature and an effort class. | — |
| Req ID | Un attributo definito. | _The requirement identifier shown to the client, for example ACC-01._ |
| Story Text | Un attributo definito. | _The story in the form: as a role I can do something so that outcome._ |
| Short Title | Un attributo definito. | _What the person gets, in a few words, the line the proposal leads with (for example "My wallet"). Blank shows the story text._ |
| Description | Un attributo definito. | _What the story gives, as the proposal tells it: a sentence or a short paragraph in plain words (Markdown). The story text stays the formal statement._ |
| Image URL | Un attributo definito. | _A picture shown with the story on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Build Phase | Un attributo definito. | _The phase this story is delivered in._ |
| ERB Epic | Un attributo definito. | _The epic this story sits under. Read directly, not inferred through the feature._ |
| ERB Feature | Un attributo definito. | _The feature this story implements._ |
| ERB Effort Class | Un attributo definito. | _The complexity band, chosen by what the work is._ |
| Depends on Story | Un attributo definito. | _A story that must exist before this one. Drives the scope cascade; must be acyclic._ |
| Needs New Rulebook Modelling | Vero quando una stringa vuota. | _True when delivering this story requires new core modelling in the rulebook._ |
| Spike Coverage Percent | Un attributo definito. | _How much of this story was prototyped before the bid, as a percentage._ |
| Rulebook Gap Note | Un attributo definito. | _The note shown when the story needs new modelling._ |
| Roadblock | Un attributo definito. | _When set, the story is waiting on someone outside the build._ |
| Is in Scope | Vero quando una stringa vuota. | _False when the customer left this story out of the scope they picked (the feature menu, the report scope selector). Blank counts as in scope. Deselecting a story must deselect everything that depends on it._ |
| ERB Role | Un attributo definito. | _The ERBRoles id of the persona this story serves. The proposal menu groups stories Role, then Epic. A plain id rather than a relationship, so Delivery works with Security off._ |
| Price | Un attributo definito. | _The final price of this story, in the currency of the proposal. A stored number, never derived: an estimate may suggest it, and once it is written here it is the price._ |
| Priority | Un attributo definito. | _Order of importance, 1 first. The proposal menu lists stories in this order within an epic._ |
| Is Offered | Vero quando una stringa vuota. | _False keeps the story off the proposal menu. Blank counts as offered._ |
| Is Included by Default | Vero quando una stringa vuota. | _True ticks the story when a prospect first opens the proposal (its prerequisites come with it)._ |
| Is Required | Vero quando una stringa vuota. | _True makes the story part of the base every pick must include: the prospect cannot untick it, and its prerequisites are required with it. Blank counts as optional._ |

<details open>
<summary>Dati di esempio</summary>

| Req ID | Story Text | Short Title | Description | Image URL | Needs New Rulebook Modelling | Spike Coverage Percent | Rulebook Gap Note | Roadblock | Is in Scope | ERB Role | Price | Priority | Is Offered | Is Included by Default | Is Required |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| US-001 | As a Reader, I can see the people, places and classes as a graph with their links, so that I understand who is related to whom. | See the town as a graph | The first thing a reader sees: every person and place with a portrait, and the stated facts drawn as links between them. | — | — | — | — | — | false | customer | 200 | 1 | true | true | true |
| US-002 | As a Reader, I can state a new fact, so that I see what follows from it. | Add a fact and watch it ripple | A small form to say something new about the cast; the graph updates and anything newly concluded is marked as concluded. | — | — | — | — | — | false | customer | 200 | 2 | true | true | false |
| US-003 | As a Reader, I can switch each rule on or off, so that I see what each rule contributes. | Switch the rules on and off | One switch per rule. Turning one off removes what only it concluded; turning it on brings it back. | — | — | — | — | — | false | customer | 200 | 3 | true | true | true |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Acceptance Criterion** | What is being committed to for a story, one testable statement per row. The unit of pricing and the acceptance ledger. | — |
| ERB User Story | Un attributo definito. | _The story this criterion belongs to._ |
| Criterion | Un attributo definito. | _The testable statement._ |
| Sort Order | Un attributo definito. | _The order criteria are read in._ |
| Depends on Criterion | Un attributo definito. | _A criterion that must pass before this one is meaningful._ |
| Is Accepted | Vero quando una stringa vuota. | _True once the client has accepted this criterion as met._ |
| Accepted At | Un attributo definito. | _When IsAccepted was last set true. Cleared when the acceptance is withdrawn._ |
| Accepted by | Un attributo definito. | _Who accepted it: an email address or a name. Blank when the editor does not know._ |

<details open>
<summary>Dati di esempio</summary>

| Criterion | Sort Order | Is Accepted | Accepted At | Accepted by |
|---|---|---|---|---|
| Every person and place in the cast appears as a node with a portrait or a label. | 1 | false | — | — |
| Each stated fact is drawn as a labelled link between its two nodes. | 2 | false | — | — |
| The graph fits and is readable on a phone screen 360px wide. | 3 | false | — | — |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Proposal Section** | Your own prose for the proposal, keyed by section. A meta table that drives the document only. | — |
| Section Key | Un attributo definito. | _Which section this targets, for example what-this-is or cost-curve._ |
| Title | Un attributo definito. | _Heading override; blank keeps the shipped heading._ |
| Body | Un attributo definito. | _The prose. Supports **bold**, *italic* and {placeholder} facts._ |
| Mode | Un attributo definito. | _replace, append or prepend; default append._ |
| Sort Order | Un attributo definito. | _Order within a section key._ |
| Client Visible | Vero quando una stringa vuota. | _False hides this row from the client-facing document._ |

<details open>
<summary>Dati di esempio</summary>

| Section Key | Title | Body | Mode | Sort Order | Client Visible |
|---|---|---|---|---|---|
| masthead | The South Park Ontology Explainer | — | — | 1 | true |
| thesis | One town, four tabs, one set of facts | Start on the original explainer page, then edit the same ontology as statements, as concepts and as one cohesive model, through Excel or in the rulebook editor, and watch every change show up everywhere else. You pick from {{stories}} stories; your pick comes to {{total}}. | — | 2 | true |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Status Snapshot** | The delivery status at one moment, appended whenever acceptance or scope changes, so progress over time is a list of rows (a burn-up), not git archaeology. Counts cover the in-scope stories only. | — |
| Taken At | Un attributo definito. | _When this status was recorded._ |
| ERB Build Phase | Un attributo definito. | _The phase that was the current bid when the snapshot was taken._ |
| Stories in Scope | Un attributo definito. | _How many stories were in scope._ |
| Criteria Total | Un attributo definito. | _Acceptance criteria across the in-scope stories._ |
| Criteria Accepted | Un attributo definito. | _Of those, how many were accepted._ |
| Units Total | Un attributo definito. | _Units of work in scope: criteria times their story effort weight._ |
| Units Accepted | Un attributo definito. | _Units of work accepted._ |
| Accepted Percent | Un attributo definito. | _UnitsAccepted as a percentage of UnitsTotal, 0 to 100._ |
| Note | Un attributo definito. | _What changed, for example criterion acc-01-a accepted._ |

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Story Dependency** | One row per prerequisite: the story cannot be delivered without the one it depends on. A story may need several. Together with ERBUserStories.DependsOnStory these edges must stay acyclic; picking a story brings every prerequisite, dropping one takes every dependent. | — |
| ERB User Story | Un attributo definito. | _The story that has the prerequisite._ |
| Depends on Story | Un attributo definito. | _The story it needs first._ |
| Note | Un attributo definito. | _Why the dependency exists, when it is not obvious._ |

<details open>
<summary>Dati di esempio</summary>

| Note |
|---|
| The concept tables are one of the forms that must show a change. |
| The model is one of the forms that must show a change. |
| The concepts it returns are the concept tables. |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Proposal Line** | Proposal lines beyond the stories: a deliverable we build, a service, a licence, maintenance, or a third party cost passed through at cost. Every amount is a stored number. The build total of a pick is its stories plus its one-time build lines; a percent line is a percent of that build total, worked out at pick time. | — |
| Title | Un attributo definito. | _The line as the customer reads it._ |
| Description | Un attributo definito. | _What it covers._ |
| Kind | Un attributo definito. | _build (a deliverable we build: counts toward the build total), service (time-based work such as lab or field-trial support), license, maintenance, pass-through (a third party cost charged at cost: never discounted, shown apart from our price) or other._ |
| Basis | Un attributo definito. | _fixed (Amount), percent (Percent of the picked build total: stories plus one-time build lines) or hourly (Hours times HourlyRate)._ |
| Amount | Un attributo definito. | _The amount of a fixed line._ |
| Percent | Un attributo definito. | _The percent of a percent line, 0 to 100._ |
| Hours | Un attributo definito. | _The hours of an hourly line._ |
| Hourly Rate | Un attributo definito. | _The rate of an hourly line._ |
| Recurrence | Un attributo definito. | _one-time, monthly or yearly._ |
| Yearly Amount | Un attributo definito. | _For a monthly line: what it costs paid a year at a time (500 for a 50 a month line). Set, the customer chooses to pay monthly or yearly; blank, monthly only._ |
| Is Optional | Vero quando una stringa vuota. | _True lets the customer leave the line out._ |
| Is Included by Default | Vero quando una stringa vuota. | _For an optional line: true ticks it when the proposal first opens._ |
| Is Estimate | Vero quando una stringa vuota. | _True when Amount is our estimate of a price someone else sets (a licence, lab fees): shown as an estimate until their quote replaces it._ |
| Line Group | Un attributo definito. | _The heading the line is listed under on the menu, such as Getting to the field or Third-party costs. Blank lists it under its kind._ |
| Sort Order | Un attributo definito. | _Display order._ |

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Discount Tier** | Volume discount tiers. When the discountable total of a pick (every one-time line and story that is not pass-through) reaches MinimumAmount, Percent comes off it; the highest tier reached applies. Recurring and pass-through amounts are never discounted. | — |
| Title | Un attributo definito. | _The tier as the customer reads it._ |
| Minimum Amount | Un attributo definito. | _The discountable total at which the tier starts._ |
| Percent | Un attributo definito. | _The discount, 0 to 100._ |
| Sort Order | Un attributo definito. | _Display order._ |

## 2 Tipi di fatto

- un **firing kind** referenzia esattamente un **rule**
- un **thing** può referenziare un **portrait**
- un **portrait aliase** referenzia esattamente un **portrait**
- un **property** può referenziare un **thing**
- un **property axiom** referenzia esattamente un **firing kind**
- un **property axiom** referenzia esattamente un **property**
- un **statement** referenzia esattamente un **graph**
- un **statement** referenzia esattamente un **thing**
- un **statement** referenzia esattamente un **property**
- un **firing** referenzia esattamente un **firing kind**
- un **firing** referenzia esattamente un **rule**
- un **firing** referenzia esattamente un **statement**
- un **disjoint check** referenzia esattamente un **graph**
- un **disjoint check** referenzia esattamente un **rule**
- un **disjoint check** referenzia esattamente un **statement**
- un **vocabulary link** può referenziare un **thing**
- un **vocabulary link** può referenziare un **property**
- un **vocabulary link** referenzia esattamente un **vocabulary**
- un **competency question** referenzia esattamente un **thing**
- un **competency question** referenzia esattamente un **property**
- un **scenario** referenzia esattamente un **graph**
- un **scenario fact change** referenzia esattamente un **scenario**
- un **scenario fact change** referenzia esattamente un **thing**
- un **scenario fact change** referenzia esattamente un **property**
- un **scenario rule setting** referenzia esattamente un **scenario**
- un **scenario rule setting** referenzia esattamente un **rule**
- un **ERB table** può referenziare un **ERB table**
- un **ERB field** può referenziare un **ERB table**
- un **ERB user** può referenziare un **ERB role**
- un **ERB role table permission** può referenziare un **ERB role**
- un **ERB role table permission** può referenziare un **ERB table**
- un **ERB role field permission** può referenziare un **ERB role**
- un **ERB role field permission** può referenziare un **ERB field**
- un **ERB package** può referenziare un **ERB build phase**
- un **ERB epic** può referenziare un **ERB package**
- un **ERB feature** può referenziare un **ERB epic**
- un **ERB feature** può referenziare un **ERB package**
- un **ERB user story** può referenziare un **ERB build phase**
- un **ERB user story** può referenziare un **ERB epic**
- un **ERB user story** può referenziare un **ERB feature**
- un **ERB user story** può referenziare un **ERB effort class**
- un **ERB user story** può referenziare un **ERB user story**
- un **ERB acceptance criterion** può referenziare un **ERB user story**
- un **ERB acceptance criterion** può referenziare un **ERB acceptance criterion**
- un **ERB status snapshot** può referenziare un **ERB build phase**
- un **ERB story dependency** può referenziare un **ERB user story**

## 3 Regole operative

_Le regole operative enunciano ciò che il business **obbliga**, **vieta** o
consiglia (**dovrebbe**). Le regole strutturali derivano da campi obbligatori e chiavi
esterne; quelle semantiche dalla tabella Constraints, ognuna basata su un booleano che
il libro delle regole già calcola (referenziato come DR-N nelle regole definitorie)._

### Vincoli strutturali (dallo schema)

- Un graph **deve** avere un label; un literal quote; un literal type marker; un built in source text; un user source text; un no conclusions text; e un rounds.
- Un rule **deve** avere un label; un explanation; e un sort order, e registrare se è enabled e se è un addition.
- Un firing kind **deve** referenziare esattamente un rule.
- Un firing kind **deve** avere un wording e un sort order.
- Un thing **deve** avere un label; un kind; e un sort order.
- Un portrait **deve** avere un display name; un page; un image; un crop; un width; un height; e un sort order.
- Un portrait aliase **deve** referenziare esattamente un portrait.
- Un property **deve** avere un label; un property kind; e un sort order, e registrare se è user addable; se ha un one current value; se è symmetric; e se è transitive.
- Un property axiom **deve** referenziare esattamente un firing kind come suo kind.
- Un property axiom **deve** referenziare esattamente un property.
- Un property axiom **deve** referenziare esattamente un property come suo first.
- Un statement **deve** referenziare esattamente un graph.
- Un statement **deve** referenziare esattamente un thing come suo subject.
- Un statement **deve** referenziare esattamente un property.
- Un statement **deve** avere un activation seq e un sort order, e registrare se è listed; se è un built in; se è un detail; e se è stated.
- Un firing **deve** referenziare esattamente un firing kind come suo kind.
- Un firing **deve** referenziare esattamente un rule.
- Un firing **deve** referenziare esattamente un statement come suo target.
- Un firing **deve** referenziare esattamente un statement come suo first.
- Un disjoint check **deve** referenziare esattamente un graph.
- Un disjoint check **deve** referenziare esattamente un rule.
- Un disjoint check **deve** referenziare esattamente un statement come suo first.
- Un disjoint check **deve** referenziare esattamente un statement come suo second.
- Un vocabulary **deve** avere un label; un namespace; e un sort order.
- Un vocabulary link **deve** referenziare esattamente un vocabulary.
- Un vocabulary link **deve** avere un relation; un local name; e un sort order.
- Un competency question **deve** referenziare esattamente un thing come suo subject.
- Un competency question **deve** referenziare esattamente un property.
- Un competency question **deve** referenziare esattamente un thing come suo object.
- Un competency question **deve** avere un question; un expected; un rules on; un source; e un sort order.
- Un scenario **deve** referenziare esattamente un graph.
- Un scenario **deve** avere un label; un sort order; un button group; e un fact baseline, e registrare se è primary; se è clears selection; e se è clears form message.
- Un scenario fact change **deve** referenziare esattamente un scenario.
- Un scenario fact change **deve** referenziare esattamente un thing come suo subject.
- Un scenario fact change **deve** referenziare esattamente un property.
- Un scenario fact change **deve** avere un action e un sort order, e registrare se è adds to list.
- Un scenario rule setting **deve** referenziare esattamente un scenario.
- Un scenario rule setting **deve** referenziare esattamente un rule.
- Un scenario rule setting **deve** registrare se è enabled.
- Un node layout **deve** avere un layout; un node key; un x; e un y.
- Un layout slot **deve** avere un sort order; un x; e un y.
- Un page text **deve** avere un text.
- Un engine **deve** avere un label; un substrate; un description; e un sort order, e registrare se è un default.
- Un rulebook tool **deve** avere un label; un adds; un sort order; e un form.

## 4 Regole definitorie

_Tutti gli enunciati esprimono verità del dominio di business; non sono procedure
né imperativi. Si evita «se e solo se» a favore di «solo se», affinché una necessità
unidirezionale non venga scambiata per un'equivalenza. Un contrassegno
**⚠︎ meccanica** segnala una regola la cui formulazione deterministica è fedele ma
legnosa — un segnale per una riscrittura opzionale, non un difetto._

| ID | Regola dichiarativa |
|----|------------------|
| **DR-1 Name** | Un graph: name è uguale a label. |
| **DR-2 Count of Stated Facts** | Un graph: count of stated facts è il totale di in effect unit tra i statements collegati a il graph. |
| **DR-3 Count of Conclusions** | Un graph: count of conclusions è il totale di conclusion unit tra i statements collegati a il graph. |
| **DR-4 Count of Violations** | Un graph: count of violations è il totale di violation unit tra i disjoint checks collegati a il graph. |
| **DR-5 Is Consistent** | Un graph è considerato consistent se il count of violations è 0. |
| **DR-6 Count of Pending Conclusions** | Un graph: count of pending conclusions è il totale di pending unit tra i statements collegati a il graph. |
| **DR-7 Is Complete** | Un graph è considerato un complete se il count of pending conclusions è 0. |
| **DR-8 Conclusions Message** | Il campo “conclusions message” del graph è determinato secondo la seguente priorità:<br>1. il no conclusions text, se il count of conclusions è 0;<br>2. in tutti gli altri casi, una stringa vuota. |
| **DR-9 Count of Facts to Add** | Un graph: count of facts to add è il totale di listed off unit tra i statements collegati a il graph. |
| **DR-10 Has Facts to Add** | Un graph è considerato come dotato di un facts to add se il count of facts to add è maggiore di 0. |
| **DR-11 Next Fact Sort Order** | Un graph: next fact sort order è il valore minimo di sort order tra i statements del graph che sono listed off unit. |
| **DR-12 Max Activation Seq** | Un graph: max activation seq è il valore massimo di activation seq tra i statements collegati a il graph. |
| **DR-13 Next Activation Seq** | Un graph: next activation seq è calcolato come il max activation seq più 1. |
| **DR-14 Max Listed Sort Order** | Un graph: max listed sort order è il valore massimo di sort order tra i statements del graph che sono listed unit. |
| **DR-15 Next Listed Sort Order** | Un graph: next listed sort order è calcolato come il max listed sort order più 1. |
| **DR-16 Max Sort Order** | Un graph: max sort order è il valore massimo di sort order tra i statements collegati a il graph. |
| **DR-17 Next Candidate Sort Order** | Un graph: next candidate sort order è calcolato come il max sort order più 1. |
| **DR-18 Name** | Un rule: name è uguale a label. |
| **DR-19 Count of Firings** | Un rule: count of firings è il totale di fired unit tra i firings collegati a il rule. |
| **DR-20 Name** | Un firing kind: name è uguale a wording. |
| **DR-21 Rule Enabled** | Un firing kind: rule enabled è vero quando il rule collegato è enabled. |
| **DR-22 Portrait Name** | Un thing: portrait name è il display name del portrait collegato. |
| **DR-23 Portrait Page** | Un thing: portrait page — ripreso dal portrait collegato. |
| **DR-24 Portrait Image** | Un thing: portrait image — ripreso dal portrait collegato. |
| **DR-25 Portrait Crop** | Un thing: portrait crop — ripreso dal portrait collegato. |
| **DR-26 Portrait Width** | Un thing: portrait width — ripreso dal portrait collegato. |
| **DR-27 Portrait Height** | Un thing: portrait height — ripreso dal portrait collegato. |
| **DR-28 Name** | Un thing: name è uguale a label. |
| **DR-29 Node Key** | Un thing: node key è uguale a thing ID. |
| **DR-30 Count of Children** | Un thing: count of children è il totale di parent unit tra i statements collegati a il thing. |
| **DR-31 Count of Grandchildren** | Un thing: count of grandchildren è il totale di grandparent unit tra i statements collegati a il thing. |
| **DR-32 Count of Descendants** | Un thing: count of descendants è il totale di ancestor unit tra i statements collegati a il thing. |
| **DR-33 Count As Place** | Un thing: count as place è il totale di place unit tra i statements collegati a il thing. |
| **DR-34 Count As Subject** | Un thing: count as subject è il totale di holds unit tra i statements collegati a il thing. |
| **DR-35 Count As Object** | Un thing: count as object è il totale di holds unit tra i statements collegati a il thing. |
| **DR-36 Is in Graph** | Un thing è considerato in graph se vale almeno una delle seguenti: il count as subject è maggiore di 0 o il count as object è maggiore di 0. |
| **DR-37 Node Kind** | Il campo “node kind” del thing è determinato secondo la seguente priorità:<br>1. una stringa vuota, se il kind è vuoto;<br>2. «class», se il kind è «class»;<br>3. «place», se il count as place è maggiore di 0;<br>4. in tutti gli altri casi, «person». |
| **DR-38 Name** | Un portrait: name è uguale a display name. |
| **DR-39 Name** | Un portrait aliase: name è uguale a portrait alias ID. |
| **DR-40 Name** | Un property: name è uguale a label. |
| **DR-41 Name** | Un property axiom: name è uguale a property axiom ID. |
| **DR-42 Subject Label** | Un statement: subject label — ripreso dal subject collegato. |
| **DR-43 Property Label** | Un statement: property label — ripreso dal property collegato. |
| **DR-44 Object Label** | Un statement: object label — ripreso dal object thing collegato. |
| **DR-45 Property Datatype** | Un statement: property datatype — ripreso dal property collegato. |
| **DR-46 Property Has One Current Value** | Un statement: property has one current value è vero quando il property collegato ha un one current value. |
| **DR-47 Property Domain Class** | Un statement: property domain class — ripreso dal property collegato. |
| **DR-48 Property Range Class** | Un statement: property range class — ripreso dal property collegato. |
| **DR-49 Literal Quote** | Un statement: literal quote — ripreso dal graph collegato. |
| **DR-50 Literal Type Marker** | Un statement: literal type marker — ripreso dal graph collegato. |
| **DR-51 Built in Source Text** | Un statement: built in source text — ripreso dal graph collegato. |
| **DR-52 User Source Text** | Un statement: user source text — ripreso dal graph collegato. |
| **DR-53 Next Fact Sort Order** | Un statement: next fact sort order — ripreso dal graph collegato. |
| **DR-54 Is Literal** | Un statement è considerato literal se l'object thing è vuoto. |
| **DR-55 Object Text** | Il campo “object text” del statement è determinato secondo la seguente priorità:<br>1. l'object value, se l'object thing è vuoto;<br>2. in tutti gli altri casi, l'object label. |
| **DR-56 Name** | Un statement: name è calcolato come il subject label, seguito da uno spazio, seguito da il property label, seguito da uno spazio, seguito da l'object text. |
| **DR-57 Words** | Un statement: words è calcolato come il subject label, seguito da uno spazio, seguito da il property label, seguito da uno spazio, seguito da il literal quote, seguito da l'object value, seguito da il literal quote, seguito da il literal type marker, seguito da il property datatype se l'object thing è vuoto, in tutti gli altri casi l'object label. ⚠︎ meccanica <!-- rulespeak:reword --> |
| **DR-58 Source** | Il campo “source” del statement è determinato secondo la seguente priorità:<br>1. il built in source text, se l'indicatore “built in” è attivo;<br>2. in tutti gli altri casi, l'user source text. |
| **DR-59 Subject Property Key** | Un statement: subject property key è calcolato come il subject, seguito da «|», seguito da il property. |
| **DR-60 Latest Sibling Activation Seq** | Un statement: latest sibling activation seq è il valore massimo di activation seq tra i statements collegati a il statement. |
| **DR-61 Is in Effect When Stated** | Un statement è considerato in effect when stated se vale tutto quanto segue: l'activation seq è maggiore di 0 e vale almeno una delle seguenti: l'indicatore “property has one current value” non è attivo o l'activation seq è il latest sibling activation seq. |
| **DR-62 Is in Effect** | Un statement è considerato in effect se vale tutto quanto segue: l'indicatore “stated” è attivo e vale almeno una delle seguenti: l'indicatore “property has one current value” non è attivo o l'activation seq è il latest sibling activation seq. |
| **DR-63 Listed Unit** | Il campo “listed unit” del statement è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “listed” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-64 In Effect Unit** | Il campo “in effect unit” del statement è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “in effect” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-65 Listed Off Unit** | Il campo “listed off unit” del statement è determinato secondo la seguente priorità:<br>1. 1, se vale tutto quanto segue: l'indicatore “listed” è attivo e l'indicatore “in effect” non è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-66 Is Next to Add** | Un statement è considerato un next to add se vale tutto quanto segue: il listed off unit è 1 e il sort order è il next fact sort order. |
| **DR-67 Count of Firings in Round1** | Un statement: count of firings in round1 è il totale di fired in round1 unit tra i firings collegati a il statement. |
| **DR-68 Holds After Round1** | Un statement è considerato come soddisfacente: after round1 se vale almeno una delle seguenti: l'indicatore “in effect” è attivo o il count of firings in round1 è maggiore di 0. |
| **DR-69 Count of Firings in Round2** | Un statement: count of firings in round2 è il totale di fired in round2 unit tra i firings collegati a il statement. |
| **DR-70 Holds After Round2** | Un statement è considerato come soddisfacente: after round2 se vale almeno una delle seguenti: l'indicatore “in effect” è attivo o il count of firings in round2 è maggiore di 0. |
| **DR-71 Count of Firings in Round3** | Un statement: count of firings in round3 è il totale di fired in round3 unit tra i firings collegati a il statement. |
| **DR-72 Holds After Round3** | Un statement è considerato come soddisfacente: after round3 se vale almeno una delle seguenti: l'indicatore “in effect” è attivo o il count of firings in round3 è maggiore di 0. |
| **DR-73 Count of Firings in Round4** | Un statement: count of firings in round4 è il totale di fired in round4 unit tra i firings collegati a il statement. |
| **DR-74 Holds After Round4** | Un statement è considerato come soddisfacente: after round4 se vale almeno una delle seguenti: l'indicatore “in effect” è attivo o il count of firings in round4 è maggiore di 0. |
| **DR-75 Count of Firings in Round5** | Un statement: count of firings in round5 è il totale di fired in round5 unit tra i firings collegati a il statement. |
| **DR-76 Holds After Round5** | Un statement è considerato come soddisfacente: after round5 se vale almeno una delle seguenti: l'indicatore “in effect” è attivo o il count of firings in round5 è maggiore di 0. |
| **DR-77 Count of Firings in Round6** | Un statement: count of firings in round6 è il totale di fired in round6 unit tra i firings collegati a il statement. |
| **DR-78 Holds** | Un statement è considerato come soddisfacente: se vale almeno una delle seguenti: l'indicatore “in effect” è attivo o il count of firings in round6 è maggiore di 0. |
| **DR-79 Is Conclusion** | Un statement è considerato un conclusion se vale tutto quanto segue: l'indicatore “holds” è attivo e l'indicatore “in effect” non è attivo. |
| **DR-80 Holds Unit** | Il campo “holds unit” del statement è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “holds” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-81 Conclusion Unit** | Il campo “conclusion unit” del statement è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “conclusion” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-82 Concluded Round** | Il campo “concluded round” del statement è determinato secondo la seguente priorità:<br>1. 0, se l'indicatore “in effect” è attivo;<br>2. 1, se l'indicatore “holds after round1” è attivo;<br>3. 2, se l'indicatore “holds after round2” è attivo;<br>4. 3, se l'indicatore “holds after round3” è attivo;<br>5. 4, se l'indicatore “holds after round4” è attivo;<br>6. 5, se l'indicatore “holds after round5” è attivo;<br>7. 6, se l'indicatore “holds” è attivo;<br>8. in tutti gli altri casi, 0. |
| **DR-83 Ancestor Unit** | Il campo “ancestor unit” del statement è determinato secondo la seguente priorità:<br>1. 1, se vale tutto quanto segue: l'indicatore “holds” è attivo e il property è «isAncestorOf»;<br>2. in tutti gli altri casi, 0. |
| **DR-84 Parent Unit** | Il campo “parent unit” del statement è determinato secondo la seguente priorità:<br>1. 1, se vale tutto quanto segue: l'indicatore “holds” è attivo e il property è «isParentOf»;<br>2. in tutti gli altri casi, 0. |
| **DR-85 Grandparent Unit** | Il campo “grandparent unit” del statement è determinato secondo la seguente priorità:<br>1. 1, se vale tutto quanto segue: l'indicatore “holds” è attivo e il property è «isGrandparentOf»;<br>2. in tutti gli altri casi, 0. |
| **DR-86 Place Unit** | Il campo “place unit” del statement è determinato secondo la seguente priorità:<br>1. 1, se vale tutto quanto segue: l'indicatore “holds” è attivo e il property è «attends»;<br>2. in tutti gli altri casi, 0. |
| **DR-87 First Round One Order Key** | Un statement: first round one order key è il valore minimo di round one order key tra i firings del statement che sono round one single fired unit. |
| **DR-88 Snap Position** | Il campo “snap position” del statement è determinato secondo la seguente priorità:<br>1. il sort order, se l'indicatore “in effect” è attivo;<br>2. 100000 più il first round one order key, se il first round one order key è maggiore di 0;<br>3. il concluded round per 1000000 più il sort order, se l'indicatore “holds” è attivo;<br>4. in tutti gli altri casi, 0. |
| **DR-89 First Fired Order Key** | Un statement: first fired order key è il valore minimo di order key tra i firings del statement che sono fired unit. |
| **DR-90 Count of Chosen Firings** | Un statement: count of chosen firings è il totale di chosen unit tra i firings collegati a il statement. |
| **DR-91 Subject Node Key** | Un statement: subject node key è uguale a subject. |
| **DR-92 Object Node Key** | Il campo “object node key” del statement è determinato secondo la seguente priorità:<br>1. «literal|», seguito da l'object value, seguito da «|», seguito da il property datatype, se l'object thing è vuoto;<br>2. in tutti gli altri casi, l'object thing. |
| **DR-93 Subject Node Kind** | Un statement: subject node kind — ripreso dal subject collegato. |
| **DR-94 Object Thing Node Kind** | Un statement: object thing node kind — ripreso dal object thing collegato. |
| **DR-95 Object Node Kind** | Il campo “object node kind” del statement è determinato secondo la seguente priorità:<br>1. «value», se l'object thing è vuoto;<br>2. in tutti gli altri casi, l'object thing node kind. |
| **DR-96 Object Value Node Label** | Un statement: object value node label — ripreso dal property collegato. |
| **DR-97 Count of Violations As First** | Un statement: count of violations as first è il totale di violation unit tra i disjoint checks collegati a il statement. |
| **DR-98 Count of Violations As Second** | Un statement: count of violations as second è il totale di violation unit tra i disjoint checks collegati a il statement. |
| **DR-99 Is in Contradiction** | Un statement è considerato in contradiction se vale almeno una delle seguenti: il count of violations as first è maggiore di 0 o il count of violations as second è maggiore di 0. |
| **DR-100 Count of Pending Firings** | Un statement: count of pending firings è il totale di pending unit tra i firings collegati a il statement. |
| **DR-101 Pending Unit** | Il campo “pending unit” del statement è determinato secondo la seguente priorità:<br>1. 1, se il count of pending firings è maggiore di 0;<br>2. in tutti gli altri casi, 0. |
| **DR-102 Rule Enabled** | Un firing: rule enabled è vero quando il rule collegato è enabled. |
| **DR-103 Kind Wording** | Un firing: kind wording — ripreso dal kind collegato. |
| **DR-104 Kind Sort Order** | Un firing: kind sort order — ripreso dal kind collegato. |
| **DR-105 Target Name** | Un firing: target name — ripreso dal target collegato. |
| **DR-106 Target Subject Label** | Un firing: target subject label — ripreso dal target collegato. |
| **DR-107 Target Property Label** | Un firing: target property label — ripreso dal target collegato. |
| **DR-108 Target Object Text** | Un firing: target object text — ripreso dal target collegato. |
| **DR-109 Target is Conclusion** | Un firing: target is conclusion è vero quando il target collegato è un conclusion. |
| **DR-110 Target Subject Node Key** | Un firing: target subject node key — ripreso dal target collegato. |
| **DR-111 Target Object Node Key** | Un firing: target object node key — ripreso dal target collegato. |
| **DR-112 Target First Fired Order Key** | Un firing: target first fired order key — ripreso dal target collegato. |
| **DR-113 First Words** | Un firing: first words — ripreso dal first collegato. |
| **DR-114 Second Words** | Un firing: second words — ripreso dal second collegato. |
| **DR-115 First is in Effect** | Un firing: first is in effect è vero quando il first collegato è in effect. |
| **DR-116 First Property** | Un firing: first property — ripreso dal first collegato. |
| **DR-117 First Property Domain Class** | Un firing: first property domain class — ripreso dal first collegato. |
| **DR-118 First Property Range Class** | Un firing: first property range class — ripreso dal first collegato. |
| **DR-119 First Sort Order** | Un firing: first sort order — ripreso dal first collegato. |
| **DR-120 Second is in Effect** | Un firing: second is in effect è vero quando il second collegato è in effect. |
| **DR-121 First Holds After Round1** | Un firing: first holds after round1 è vero quando il first collegato è holds after round1. |
| **DR-122 Second Holds After Round1** | Un firing: second holds after round1 è vero quando il second collegato è holds after round1. |
| **DR-123 First Holds After Round2** | Un firing: first holds after round2 è vero quando il first collegato è holds after round2. |
| **DR-124 Second Holds After Round2** | Un firing: second holds after round2 è vero quando il second collegato è holds after round2. |
| **DR-125 First Holds After Round3** | Un firing: first holds after round3 è vero quando il first collegato è holds after round3. |
| **DR-126 Second Holds After Round3** | Un firing: second holds after round3 è vero quando il second collegato è holds after round3. |
| **DR-127 First Holds After Round4** | Un firing: first holds after round4 è vero quando il first collegato è holds after round4. |
| **DR-128 Second Holds After Round4** | Un firing: second holds after round4 è vero quando il second collegato è holds after round4. |
| **DR-129 First Holds After Round5** | Un firing: first holds after round5 è vero quando il first collegato è holds after round5. |
| **DR-130 Second Holds After Round5** | Un firing: second holds after round5 è vero quando il second collegato è holds after round5. |
| **DR-131 First Holds** | Un firing: first holds è vero quando il first collegato è holds. |
| **DR-132 Second Holds** | Un firing: second holds è vero quando il second collegato è holds. |
| **DR-133 Target Holds** | Un firing: target holds è vero quando il target collegato è holds. |
| **DR-134 Target Property** | Un firing: target property — ripreso dal target collegato. |
| **DR-135 First Snap Position** | Un firing: first snap position — ripreso dal first collegato. |
| **DR-136 Second Snap Position** | Un firing: second snap position — ripreso dal second collegato. |
| **DR-137 Fired in Round1 Unit** | Il campo “fired in round1 unit” del firing è determinato secondo la seguente priorità:<br>1. 1, se vale tutto quanto segue: l'indicatore “rule enabled” è attivo; l'indicatore “first is in effect” è attivo; e vale almeno una delle seguenti: il second è vuoto o l'indicatore “second is in effect” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-138 Fired in Round2 Unit** | Il campo “fired in round2 unit” del firing è determinato secondo la seguente priorità:<br>1. 1, se vale tutto quanto segue: l'indicatore “rule enabled” è attivo; l'indicatore “first holds after round1” è attivo; e vale almeno una delle seguenti: il second è vuoto o l'indicatore “second holds after round1” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-139 Fired in Round3 Unit** | Il campo “fired in round3 unit” del firing è determinato secondo la seguente priorità:<br>1. 1, se vale tutto quanto segue: l'indicatore “rule enabled” è attivo; l'indicatore “first holds after round2” è attivo; e vale almeno una delle seguenti: il second è vuoto o l'indicatore “second holds after round2” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-140 Fired in Round4 Unit** | Il campo “fired in round4 unit” del firing è determinato secondo la seguente priorità:<br>1. 1, se vale tutto quanto segue: l'indicatore “rule enabled” è attivo; l'indicatore “first holds after round3” è attivo; e vale almeno una delle seguenti: il second è vuoto o l'indicatore “second holds after round3” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-141 Fired in Round5 Unit** | Il campo “fired in round5 unit” del firing è determinato secondo la seguente priorità:<br>1. 1, se vale tutto quanto segue: l'indicatore “rule enabled” è attivo; l'indicatore “first holds after round4” è attivo; e vale almeno una delle seguenti: il second è vuoto o l'indicatore “second holds after round4” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-142 Fired in Round6 Unit** | Il campo “fired in round6 unit” del firing è determinato secondo la seguente priorità:<br>1. 1, se vale tutto quanto segue: l'indicatore “rule enabled” è attivo; l'indicatore “first holds after round5” è attivo; e vale almeno una delle seguenti: il second è vuoto o l'indicatore “second holds after round5” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-143 Round One Single Fired Unit** | Il campo “round one single fired unit” del firing è determinato secondo la seguente priorità:<br>1. 1, se vale tutto quanto segue: il fired in round1 unit è 1 e il second è vuoto;<br>2. in tutti gli altri casi, 0. |
| **DR-144 Round One Order Key** | Un firing: round one order key è calcolato come il first sort order per 10 più il kind sort order. |
| **DR-145 Pending Unit** | Il campo “pending unit” del firing è determinato secondo la seguente priorità:<br>1. 1, se vale tutto quanto segue: l'indicatore “rule enabled” è attivo; l'indicatore “first holds” è attivo; vale almeno una delle seguenti: il second è vuoto o l'indicatore “second holds” è attivo; e l'indicatore “target holds” non è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-146 Fired Unit** | Un firing: fired unit è uguale a fired in round6 unit. |
| **DR-147 Round** | Il campo “round” del firing è determinato secondo la seguente priorità:<br>1. 1, se il fired in round1 unit è 1;<br>2. 2, se il fired in round2 unit è 1;<br>3. 3, se il fired in round3 unit è 1;<br>4. 4, se il fired in round4 unit è 1;<br>5. 5, se il fired in round5 unit è 1;<br>6. 6, se il fired in round6 unit è 1;<br>7. in tutti gli altri casi, 0. |
| **DR-148 Order Key** | Un firing: order key è calcolato come il round per 1000000000000000 più il first snap position per 100000000 più il kind sort order per 10000000 più 0 se il second è vuoto, in tutti gli altri casi il second snap position. |
| **DR-149 Is Chosen** | Un firing è considerato un chosen se vale tutto quanto segue: il fired unit è 1; l'indicatore “target is conclusion” è attivo; e l'order key è il target first fired order key. |
| **DR-150 Chosen Unit** | Il campo “chosen unit” del firing è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “chosen” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-151 Card Text** | Il campo “card text” del firing è determinato secondo la seguente priorità:<br>1. «Worked out by the », seguito da il kind wording, seguito da « from “», seguito da il first words, seguito da «”», seguito da « and “», seguito da il second words, seguito da «”» se vale almeno una delle seguenti: il kind è «chain» o il kind è «transitive», in tutti gli altri casi « and “», seguito da il first property, seguito da « has domain », seguito da il first property domain class, seguito da «”» se il kind è «domain», in tutti gli altri casi « and “», seguito da il first property, seguito da « has range », seguito da il first property range class, seguito da «”» se il kind è «range», in tutti gli altri casi « and “», seguito da il first property, seguito da « is a subproperty of », seguito da il target property, seguito da «”», seguito da un punto, se l'indicatore “chosen” è attivo;<br>2. in tutti gli altri casi, una stringa vuota. ⚠︎ meccanica <!-- rulespeak:reword --> |
| **DR-152 Name** | Un firing: name è uguale a firing ID. |
| **DR-153 Rule Enabled** | Un disjoint check: rule enabled è vero quando il rule collegato è enabled. |
| **DR-154 First Holds** | Un disjoint check: first holds è vero quando il first collegato è holds. |
| **DR-155 Second Holds** | Un disjoint check: second holds è vero quando il second collegato è holds. |
| **DR-156 Subject Label** | Un disjoint check: subject label — ripreso dal first collegato. |
| **DR-157 Object Label** | Un disjoint check: object label — ripreso dal first collegato. |
| **DR-158 Violation Unit** | Il campo “violation unit” del disjoint check è determinato secondo la seguente priorità:<br>1. 1, se vale tutto quanto segue: l'indicatore “rule enabled” è attivo; l'indicatore “first holds” è attivo; e l'indicatore “second holds” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-159 Alarm Text** | Il campo “alarm text” del disjoint check è determinato secondo la seguente priorità:<br>1. «Contradiction found. », seguito da il subject label, seguito da « is recorded as both parent and spouse of », seguito da l'object label, seguito da «. Check those facts and the selected disjoint rule.», se il violation unit è 1;<br>2. in tutti gli altri casi, una stringa vuota. |
| **DR-160 Name** | Un disjoint check: name è uguale a disjoint check ID. |
| **DR-161 Name** | Un vocabulary: name è uguale a label. |
| **DR-162 Count of Links** | Un vocabulary: count of links è il numero di vocabulary links collegati a il vocabulary. |
| **DR-163 Namespace** | Un vocabulary link: namespace — ripreso dal vocabulary collegato. |
| **DR-164 Thing Label** | Un vocabulary link: thing label — ripreso dal thing collegato. |
| **DR-165 Property Label** | Un vocabulary link: property label — ripreso dal property collegato. |
| **DR-166 Iri** | Un vocabulary link: iri è calcolato come il namespace, seguito da il local name. |
| **DR-167 Curie** | Un vocabulary link: curie è calcolato come il vocabulary, seguito da «:», seguito da il local name. |
| **DR-168 Term Label** | Il campo “term label” del vocabulary link è determinato secondo la seguente priorità:<br>1. il property label, se il thing è vuoto;<br>2. in tutti gli altri casi, il thing label. |
| **DR-169 Name** | Un vocabulary link: name è calcolato come il term label, seguito da uno spazio, seguito da il relation, seguito da uno spazio, seguito da la curie. |
| **DR-170 Name** | Un scenario: name è uguale a label. |
| **DR-171 Graph Has Facts to Add** | Un scenario: graph has facts to add è vero quando il graph collegato ha un facts to add. |
| **DR-172 Is Available** | Un scenario è considerato available se vale almeno una delle seguenti: il fact baseline non è «next» o l'indicatore “graph has facts to add” è attivo. |
| **DR-173 Name** | Un scenario fact change: name è uguale a scenario fact change ID. |
| **DR-174 Name** | Un scenario rule setting: name è uguale a scenario rule setting ID. |
| **DR-175 Name** | Un node layout: name è uguale a node layout ID. |
| **DR-176 Name** | Un layout slot: name è uguale a layout slot ID. |
| **DR-177 Name** | Un page text: name è uguale a page text ID. |
| **DR-178 Name** | Un engine: name è uguale a label. |
| **DR-179 Name** | Un rulebook tool: name è uguale a label. |
| **DR-180 Name** | Un rulebook version: name è calcolato come «v», seguito da il number. |

## 5 Tracciabilità allo schema

_La colonna espressione è la definizione della regola in notazione Documentazione —
la stessa logica che il libro delle regole memorizza, scritta per un lettore di business._

| Elemento dello schema | Tipo | Espressione |
|----------------|------|------------|
| **Graphs.Name** | formula | `Label` |
| **Graphs.CountOfStatedFacts** | aggregato | `Sum(Statements.InEffectUnit via Graph)` |
| **Graphs.CountOfConclusions** | aggregato | `Sum(Statements.ConclusionUnit via Graph)` |
| **Graphs.CountOfViolations** | aggregato | `Sum(DisjointChecks.ViolationUnit via Graph)` |
| **Graphs.IsConsistent** | formula | `CountOfViolations = 0` |
| **Graphs.CountOfPendingConclusions** | aggregato | `Sum(Statements.PendingUnit via Graph)` |
| **Graphs.IsComplete** | formula | `CountOfPendingConclusions = 0` |
| **Graphs.ConclusionsMessage** | formula | `If(CountOfConclusions = 0, NoConclusionsText, "")` |
| **Graphs.CountOfFactsToAdd** | aggregato | `Sum(Statements.ListedOffUnit via Graph)` |
| **Graphs.HasFactsToAdd** | formula | `CountOfFactsToAdd > 0` |
| **Graphs.NextFactSortOrder** | aggregato | `Min(Statements.SortOrder via Graph)` |
| **Graphs.MaxActivationSeq** | aggregato | `Max(Statements.ActivationSeq via Graph)` |
| **Graphs.NextActivationSeq** | formula | `MaxActivationSeq + 1` |
| **Graphs.MaxListedSortOrder** | aggregato | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextListedSortOrder** | formula | `MaxListedSortOrder + 1` |
| **Graphs.MaxSortOrder** | aggregato | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextCandidateSortOrder** | formula | `MaxSortOrder + 1` |
| **Rules.Name** | formula | `Label` |
| **Rules.CountOfFirings** | aggregato | `Sum(Firings.FiredUnit via Rule)` |
| **FiringKinds.Name** | formula | `Wording` |
| **FiringKinds.RuleEnabled** | ricerca | `Lookup(Rules.IsEnabled via Rule)` |
| **Things.PortraitName** | ricerca | `Lookup(Portraits.DisplayName via Portrait)` |
| **Things.PortraitPage** | ricerca | `Lookup(Portraits.Page via Portrait)` |
| **Things.PortraitImage** | ricerca | `Lookup(Portraits.Image via Portrait)` |
| **Things.PortraitCrop** | ricerca | `Lookup(Portraits.Crop via Portrait)` |
| **Things.PortraitWidth** | ricerca | `Lookup(Portraits.Width via Portrait)` |
| **Things.PortraitHeight** | ricerca | `Lookup(Portraits.Height via Portrait)` |
| **Things.Name** | formula | `Label` |
| **Things.NodeKey** | formula | `ThingId` |
| **Things.CountOfChildren** | aggregato | `Sum(Statements.ParentUnit via Subject)` |
| **Things.CountOfGrandchildren** | aggregato | `Sum(Statements.GrandparentUnit via Subject)` |
| **Things.CountOfDescendants** | aggregato | `Sum(Statements.AncestorUnit via Subject)` |
| **Things.CountAsPlace** | aggregato | `Sum(Statements.PlaceUnit via ObjectThing)` |
| **Things.CountAsSubject** | aggregato | `Sum(Statements.HoldsUnit via Subject)` |
| **Things.CountAsObject** | aggregato | `Sum(Statements.HoldsUnit via ObjectThing)` |
| **Things.IsInGraph** | formula | `Or(CountAsSubject > 0, CountAsObject > 0)` |
| **Things.NodeKind** | formula | `If(Kind = "", "", If(Kind = "class", "class", If(CountAsPlace > 0, "place", "person")))` |
| **Portraits.Name** | formula | `DisplayName` |
| **PortraitAliases.Name** | formula | `PortraitAliasId` |
| **Properties.Name** | formula | `Label` |
| **PropertyAxioms.Name** | formula | `PropertyAxiomId` |
| **Statements.SubjectLabel** | ricerca | `Lookup(Things.Label via Subject)` |
| **Statements.PropertyLabel** | ricerca | `Lookup(Properties.Label via Property)` |
| **Statements.ObjectLabel** | ricerca | `Lookup(Things.Label via ObjectThing)` |
| **Statements.PropertyDatatype** | ricerca | `Lookup(Properties.Datatype via Property)` |
| **Statements.PropertyHasOneCurrentValue** | ricerca | `Lookup(Properties.HasOneCurrentValue via Property)` |
| **Statements.PropertyDomainClass** | ricerca | `Lookup(Properties.DomainClass via Property)` |
| **Statements.PropertyRangeClass** | ricerca | `Lookup(Properties.RangeClass via Property)` |
| **Statements.LiteralQuote** | ricerca | `Lookup(Graphs.LiteralQuote via Graph)` |
| **Statements.LiteralTypeMarker** | ricerca | `Lookup(Graphs.LiteralTypeMarker via Graph)` |
| **Statements.BuiltInSourceText** | ricerca | `Lookup(Graphs.BuiltInSourceText via Graph)` |
| **Statements.UserSourceText** | ricerca | `Lookup(Graphs.UserSourceText via Graph)` |
| **Statements.NextFactSortOrder** | ricerca | `Lookup(Graphs.NextFactSortOrder via Graph)` |
| **Statements.IsLiteral** | formula | `ObjectThing = ""` |
| **Statements.ObjectText** | formula | `If(ObjectThing = "", ObjectValue, ObjectLabel)` |
| **Statements.Name** | formula | `Concat(SubjectLabel, " ", PropertyLabel, " ", ObjectText)` |
| **Statements.Words** | formula | `Concat(SubjectLabel, " ", PropertyLabel, " ", If(ObjectThing = "", Concat(LiteralQuote, ObjectValue, LiteralQuote, LiteralTypeMarker, PropertyDatatype), ObjectLabel))` |
| **Statements.Source** | formula | `If(IsBuiltIn, BuiltInSourceText, UserSourceText)` |
| **Statements.SubjectPropertyKey** | formula | `Concat(Subject, "\|", Property)` |
| **Statements.LatestSiblingActivationSeq** | aggregato | `Max(Statements.ActivationSeq via SubjectPropertyKey)` |
| **Statements.IsInEffectWhenStated** | formula | `And(ActivationSeq > 0, Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.IsInEffect** | formula | `And(IsStated, Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.ListedUnit** | formula | `If(IsListed, 1, 0)` |
| **Statements.InEffectUnit** | formula | `If(IsInEffect, 1, 0)` |
| **Statements.ListedOffUnit** | formula | `If(And(IsListed, Not(IsInEffect)), 1, 0)` |
| **Statements.IsNextToAdd** | formula | `And(ListedOffUnit = 1, SortOrder = NextFactSortOrder)` |
| **Statements.CountOfFiringsInRound1** | aggregato | `Sum(Firings.FiredInRound1Unit via Target)` |
| **Statements.HoldsAfterRound1** | formula | `If(Or(IsInEffect, CountOfFiringsInRound1 > 0), True())` |
| **Statements.CountOfFiringsInRound2** | aggregato | `Sum(Firings.FiredInRound2Unit via Target)` |
| **Statements.HoldsAfterRound2** | formula | `If(Or(IsInEffect, CountOfFiringsInRound2 > 0), True())` |
| **Statements.CountOfFiringsInRound3** | aggregato | `Sum(Firings.FiredInRound3Unit via Target)` |
| **Statements.HoldsAfterRound3** | formula | `If(Or(IsInEffect, CountOfFiringsInRound3 > 0), True())` |
| **Statements.CountOfFiringsInRound4** | aggregato | `Sum(Firings.FiredInRound4Unit via Target)` |
| **Statements.HoldsAfterRound4** | formula | `If(Or(IsInEffect, CountOfFiringsInRound4 > 0), True())` |
| **Statements.CountOfFiringsInRound5** | aggregato | `Sum(Firings.FiredInRound5Unit via Target)` |
| **Statements.HoldsAfterRound5** | formula | `If(Or(IsInEffect, CountOfFiringsInRound5 > 0), True())` |
| **Statements.CountOfFiringsInRound6** | aggregato | `Sum(Firings.FiredInRound6Unit via Target)` |
| **Statements.Holds** | formula | `If(Or(IsInEffect, CountOfFiringsInRound6 > 0), True())` |
| **Statements.IsConclusion** | formula | `If(And(Holds, Not(IsInEffect)), True())` |
| **Statements.HoldsUnit** | formula | `If(Holds, 1, 0)` |
| **Statements.ConclusionUnit** | formula | `If(IsConclusion, 1, 0)` |
| **Statements.ConcludedRound** | formula | `If(IsInEffect, 0, If(HoldsAfterRound1, 1, If(HoldsAfterRound2, 2, If(HoldsAfterRound3, 3, If(HoldsAfterRound4, 4, If(HoldsAfterRound5, 5, If(Holds, 6, 0)))))))` |
| **Statements.AncestorUnit** | formula | `If(And(Holds, Property = "isAncestorOf"), 1, 0)` |
| **Statements.ParentUnit** | formula | `If(And(Holds, Property = "isParentOf"), 1, 0)` |
| **Statements.GrandparentUnit** | formula | `If(And(Holds, Property = "isGrandparentOf"), 1, 0)` |
| **Statements.PlaceUnit** | formula | `If(And(Holds, Property = "attends"), 1, 0)` |
| **Statements.FirstRoundOneOrderKey** | aggregato | `Min(Firings.RoundOneOrderKey via Target)` |
| **Statements.SnapPosition** | formula | `If(IsInEffect, SortOrder, If(FirstRoundOneOrderKey > 0, 100000 + FirstRoundOneOrderKey, If(Holds, ConcludedRound * 1000000 + SortOrder, 0)))` |
| **Statements.FirstFiredOrderKey** | aggregato | `Min(Firings.OrderKey via Target)` |
| **Statements.CountOfChosenFirings** | aggregato | `Sum(Firings.ChosenUnit via Target)` |
| **Statements.SubjectNodeKey** | formula | `Subject` |
| **Statements.ObjectNodeKey** | formula | `If(ObjectThing = "", Concat("literal\|", ObjectValue, "\|", PropertyDatatype), ObjectThing)` |
| **Statements.SubjectNodeKind** | ricerca | `Lookup(Things.NodeKind via Subject)` |
| **Statements.ObjectThingNodeKind** | ricerca | `Lookup(Things.NodeKind via ObjectThing)` |
| **Statements.ObjectNodeKind** | formula | `If(ObjectThing = "", "value", ObjectThingNodeKind)` |
| **Statements.ObjectValueNodeLabel** | ricerca | `Lookup(Properties.ValueNodeLabel via Property)` |
| **Statements.CountOfViolationsAsFirst** | aggregato | `Sum(DisjointChecks.ViolationUnit via First)` |
| **Statements.CountOfViolationsAsSecond** | aggregato | `Sum(DisjointChecks.ViolationUnit via Second)` |
| **Statements.IsInContradiction** | formula | `Or(CountOfViolationsAsFirst > 0, CountOfViolationsAsSecond > 0)` |
| **Statements.CountOfPendingFirings** | aggregato | `Sum(Firings.PendingUnit via Target)` |
| **Statements.PendingUnit** | formula | `If(CountOfPendingFirings > 0, 1, 0)` |
| **Firings.RuleEnabled** | ricerca | `Lookup(Rules.IsEnabled via Rule)` |
| **Firings.KindWording** | ricerca | `Lookup(FiringKinds.Wording via Kind)` |
| **Firings.KindSortOrder** | ricerca | `Lookup(FiringKinds.SortOrder via Kind)` |
| **Firings.TargetName** | ricerca | `Lookup(Statements.Name via Target)` |
| **Firings.TargetSubjectLabel** | ricerca | `Lookup(Statements.SubjectLabel via Target)` |
| **Firings.TargetPropertyLabel** | ricerca | `Lookup(Statements.PropertyLabel via Target)` |
| **Firings.TargetObjectText** | ricerca | `Lookup(Statements.ObjectText via Target)` |
| **Firings.TargetIsConclusion** | ricerca | `Lookup(Statements.IsConclusion via Target)` |
| **Firings.TargetSubjectNodeKey** | ricerca | `Lookup(Statements.SubjectNodeKey via Target)` |
| **Firings.TargetObjectNodeKey** | ricerca | `Lookup(Statements.ObjectNodeKey via Target)` |
| **Firings.TargetFirstFiredOrderKey** | ricerca | `Lookup(Statements.FirstFiredOrderKey via Target)` |
| **Firings.FirstWords** | ricerca | `Lookup(Statements.Words via First)` |
| **Firings.SecondWords** | ricerca | `Lookup(Statements.Words via Second)` |
| **Firings.FirstIsInEffect** | ricerca | `Lookup(Statements.IsInEffect via First)` |
| **Firings.FirstProperty** | ricerca | `Lookup(Statements.Property via First)` |
| **Firings.FirstPropertyDomainClass** | ricerca | `Lookup(Statements.PropertyDomainClass via First)` |
| **Firings.FirstPropertyRangeClass** | ricerca | `Lookup(Statements.PropertyRangeClass via First)` |
| **Firings.FirstSortOrder** | ricerca | `Lookup(Statements.SortOrder via First)` |
| **Firings.SecondIsInEffect** | ricerca | `Lookup(Statements.IsInEffect via Second)` |
| **Firings.FirstHoldsAfterRound1** | ricerca | `Lookup(Statements.HoldsAfterRound1 via First)` |
| **Firings.SecondHoldsAfterRound1** | ricerca | `Lookup(Statements.HoldsAfterRound1 via Second)` |
| **Firings.FirstHoldsAfterRound2** | ricerca | `Lookup(Statements.HoldsAfterRound2 via First)` |
| **Firings.SecondHoldsAfterRound2** | ricerca | `Lookup(Statements.HoldsAfterRound2 via Second)` |
| **Firings.FirstHoldsAfterRound3** | ricerca | `Lookup(Statements.HoldsAfterRound3 via First)` |
| **Firings.SecondHoldsAfterRound3** | ricerca | `Lookup(Statements.HoldsAfterRound3 via Second)` |
| **Firings.FirstHoldsAfterRound4** | ricerca | `Lookup(Statements.HoldsAfterRound4 via First)` |
| **Firings.SecondHoldsAfterRound4** | ricerca | `Lookup(Statements.HoldsAfterRound4 via Second)` |
| **Firings.FirstHoldsAfterRound5** | ricerca | `Lookup(Statements.HoldsAfterRound5 via First)` |
| **Firings.SecondHoldsAfterRound5** | ricerca | `Lookup(Statements.HoldsAfterRound5 via Second)` |
| **Firings.FirstHolds** | ricerca | `Lookup(Statements.Holds via First)` |
| **Firings.SecondHolds** | ricerca | `Lookup(Statements.Holds via Second)` |
| **Firings.TargetHolds** | ricerca | `Lookup(Statements.Holds via Target)` |
| **Firings.TargetProperty** | ricerca | `Lookup(Statements.Property via Target)` |
| **Firings.FirstSnapPosition** | ricerca | `Lookup(Statements.SnapPosition via First)` |
| **Firings.SecondSnapPosition** | ricerca | `Lookup(Statements.SnapPosition via Second)` |
| **Firings.FiredInRound1Unit** | formula | `If(And(RuleEnabled, FirstIsInEffect, Or(Second = "", SecondIsInEffect)), 1, 0)` |
| **Firings.FiredInRound2Unit** | formula | `If(And(RuleEnabled, FirstHoldsAfterRound1, Or(Second = "", SecondHoldsAfterRound1)), 1, 0)` |
| **Firings.FiredInRound3Unit** | formula | `If(And(RuleEnabled, FirstHoldsAfterRound2, Or(Second = "", SecondHoldsAfterRound2)), 1, 0)` |
| **Firings.FiredInRound4Unit** | formula | `If(And(RuleEnabled, FirstHoldsAfterRound3, Or(Second = "", SecondHoldsAfterRound3)), 1, 0)` |
| **Firings.FiredInRound5Unit** | formula | `If(And(RuleEnabled, FirstHoldsAfterRound4, Or(Second = "", SecondHoldsAfterRound4)), 1, 0)` |
| **Firings.FiredInRound6Unit** | formula | `If(And(RuleEnabled, FirstHoldsAfterRound5, Or(Second = "", SecondHoldsAfterRound5)), 1, 0)` |
| **Firings.RoundOneSingleFiredUnit** | formula | `If(And(FiredInRound1Unit = 1, Second = ""), 1, 0)` |
| **Firings.RoundOneOrderKey** | formula | `FirstSortOrder * 10 + KindSortOrder` |
| **Firings.PendingUnit** | formula | `If(And(RuleEnabled, FirstHolds, Or(Second = "", SecondHolds), Not(TargetHolds)), 1, 0)` |
| **Firings.FiredUnit** | formula | `FiredInRound6Unit` |
| **Firings.Round** | formula | `If(FiredInRound1Unit = 1, 1, If(FiredInRound2Unit = 1, 2, If(FiredInRound3Unit = 1, 3, If(FiredInRound4Unit = 1, 4, If(FiredInRound5Unit = 1, 5, If(FiredInRound6Unit = 1, 6, 0))))))` |
| **Firings.OrderKey** | formula | `Round * 1000000000000000 + FirstSnapPosition * 100000000 + KindSortOrder * 10000000 + If(Second = "", 0, SecondSnapPosition)` |
| **Firings.IsChosen** | formula | `And(FiredUnit = 1, TargetIsConclusion, OrderKey = TargetFirstFiredOrderKey)` |
| **Firings.ChosenUnit** | formula | `If(IsChosen, 1, 0)` |
| **Firings.CardText** | formula | `If(IsChosen, Concat("Worked out by the ", KindWording, " from “", FirstWords, "”", If(Or(Kind = "chain", Kind = "transitive"), Concat(" and “", SecondWords, "”"), If(Kind = "domain", Concat(" and “", FirstProperty, " has domain ", FirstPropertyDomainClass, "”"), If(Kind = "range", Concat(" and “", FirstProperty, " has range ", FirstPropertyRangeClass, "”"), If(Kind = "subproperty", Concat(" and “", FirstProperty, " is a subproperty of ", TargetProperty, "”"), "")))), "."), "")` |
| **Firings.Name** | formula | `FiringId` |
| **DisjointChecks.RuleEnabled** | ricerca | `Lookup(Rules.IsEnabled via Rule)` |
| **DisjointChecks.FirstHolds** | ricerca | `Lookup(Statements.Holds via First)` |
| **DisjointChecks.SecondHolds** | ricerca | `Lookup(Statements.Holds via Second)` |
| **DisjointChecks.SubjectLabel** | ricerca | `Lookup(Statements.SubjectLabel via First)` |
| **DisjointChecks.ObjectLabel** | ricerca | `Lookup(Statements.ObjectLabel via First)` |
| **DisjointChecks.ViolationUnit** | formula | `If(And(RuleEnabled, FirstHolds, SecondHolds), 1, 0)` |
| **DisjointChecks.AlarmText** | formula | `If(ViolationUnit = 1, Concat("Contradiction found. ", SubjectLabel, " is recorded as both parent and spouse of ", ObjectLabel, ". Check those facts and the selected disjoint rule."), "")` |
| **DisjointChecks.Name** | formula | `DisjointCheckId` |
| **Vocabularies.Name** | formula | `Label` |
| **Vocabularies.CountOfLinks** | aggregato | `Count(VocabularyLinks via Vocabulary)` |
| **VocabularyLinks.Namespace** | ricerca | `Lookup(Vocabularies.Namespace via Vocabulary)` |
| **VocabularyLinks.ThingLabel** | ricerca | `Lookup(Things.Label via Thing)` |
| **VocabularyLinks.PropertyLabel** | ricerca | `Lookup(Properties.Label via Property)` |
| **VocabularyLinks.Iri** | formula | `Concat(Namespace, LocalName)` |
| **VocabularyLinks.Curie** | formula | `Concat(Vocabulary, ":", LocalName)` |
| **VocabularyLinks.TermLabel** | formula | `If(Thing = "", PropertyLabel, ThingLabel)` |
| **VocabularyLinks.Name** | formula | `Concat(TermLabel, " ", Relation, " ", Curie)` |
| **Scenarios.Name** | formula | `Label` |
| **Scenarios.GraphHasFactsToAdd** | ricerca | `Lookup(Graphs.HasFactsToAdd via Graph)` |
| **Scenarios.IsAvailable** | formula | `Or(FactBaseline <> "next", GraphHasFactsToAdd)` |
| **ScenarioFactChanges.Name** | formula | `ScenarioFactChangeId` |
| **ScenarioRuleSettings.Name** | formula | `ScenarioRuleSettingId` |
| **NodeLayouts.Name** | formula | `NodeLayoutId` |
| **LayoutSlots.Name** | formula | `LayoutSlotId` |
| **PageTexts.Name** | formula | `PageTextId` |
| **Engines.Name** | formula | `Label` |
| **RulebookTools.Name** | formula | `Label` |
| **RulebookVersions.Name** | formula | `Concat("v", Number)` |

---

> **RuleSpeak®** — la notazione dichiarativa delle regole di business creata da **Ronald G. Ross**, secondo le convenzioni di **SBVR** — arriverà presto. Fino ad allora questa pagina mostra la documentazione normale. [www.RonRoss.info](https://www.RonRoss.info)
