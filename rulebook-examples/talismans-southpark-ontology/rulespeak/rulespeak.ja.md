# 📘 Talisman's South Park ontology explainer — ドキュメント

_Jessica Talisman's South Park Ontology Explainer, as a rulebook: the page's ten facts, five rule switches, property wiring, provenance wording and current-value policy are rows, and every conclusion is a formula. The rules apply in three fixed strata (inverse and symmetric, then the property chain, then domain and range); property wiring that feeds an earlier stratum would need repeated rounds. Every fact that could hold over the cast is a candidate row; app/lib/candidates.mjs writes the candidates when a thing, value or property is added._

> ルールブックから生成された宣言的ビジネスルールです。以下の各文はビジネス
> ドメインにおける真実を表し、手続きでも命令でもありません。ルールブックの
> 数式が唯一の真実の源であり、本書はその平易な読み下しです。

## 1 ビジネス語彙

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Graph** | The explainer page as one graph: its wording variables and its totals. | — |
| Label | 定義済みの属性。 | _Display name of the graph._ |
| Literal Quote | 定義済みの属性。 | _The quote mark written around a literal value in a fact's wording._ |
| Literal Type Marker | 定義済みの属性。 | _The marker written between a literal value and its datatype, as in Turtle._ |
| Built in Source Text | 定義済みの属性。 | _Source line shown for a fact the page states as a teaching example._ |
| User Source Text | 定義済みの属性。 | _Source line shown for a fact the reader stated._ |
| No Conclusions Text | 定義済みの属性。 | _Message shown when the selected facts and rules add no conclusion._ |
| Name | label と同じ。 | _Order 1. Display name of the graph._ |
| Count of Stated Facts | Graphに関連する「statements」全体での「in effect unit」の合計。 | _Order 5. Facts that are switched on and in effect._ |
| Count of Conclusions | Graphに関連する「statements」全体での「conclusion unit」の合計。 | _Order 18. Facts that hold only because an enabled rule concluded them._ |
| Count of Violations | Graphに関連する「disjoint checks」全体での「violation unit」の合計。 | _Order 18. Disjointness checks that found both links between the same pair._ |
| Is Consistent | count of violations が 0 であるとき真。 | _Order 19. True when no enabled disjointness rule is violated._ |
| Conclusions Message | 優先順位で決定: count of conclusions が 0 である場合は no conclusions text; それ以外の場合は 空文字列。 | _Order 19. The empty-state message for the conclusions panel, blank when there are conclusions._ |
| Count of Facts to Add | Graphに関連する「statements」全体での「listed off unit」の合計。 | _Order 5. Listed facts that are not in effect; the Add next fact button is enabled while this is above zero._ |
| Has Facts to Add | count of facts to add が 0 より大きいとき真。 | _Order 6. True while some listed fact can still be added._ |
| Next Fact Sort Order | Graphの「statements」のうち「Listed Off Unit」であるものについての「sort order」の最小値。 | _Order 5. List position of the first listed fact that is not in effect._ |
| Max Activation Seq | Graphに関連する「statements」全体での「activation seq」の最大値。 | _Order 1. Highest activation number used so far._ |
| Next Activation Seq | max activation seq たす 1 として計算。 | _Order 2. The activation number the next switched-on fact takes._ |
| Max Listed Sort Order | Graphの「statements」のうち「Listed Unit」であるものについての「sort order」の最大値。 | _Order 2. Highest list position among listed facts._ |
| Next Listed Sort Order | max listed sort order たす 1 として計算。 | _Order 3. The list position a newly added fact takes._ |
| Max Sort Order | Graphに関連する「statements」全体での「sort order」の最大値。 | _Order 1. Highest sort order of any fact, listed or candidate._ |
| Next Candidate Sort Order | max sort order たす 1 として計算。 | _Order 2. The sort order a new candidate fact, or a fact removed from the list, takes._ |

<details open>
<summary>サンプルデータ</summary>

| Label | Literal Quote | Literal Type Marker | Built in Source Text | User Source Text | No Conclusions Text | Name ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Violations ƒ | Is Consistent ƒ | Conclusions Message ƒ | Count of Facts to Add ƒ | Has Facts to Add ƒ | Next Fact Sort Order ƒ | Max Activation Seq ƒ | Next Activation Seq ƒ | Max Listed Sort Order ƒ | Next Listed Sort Order ƒ | Max Sort Order ƒ | Next Candidate Sort Order ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| South Park | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | These facts and selected rules add no further conclusions. Try another fact or rule. | South Park | 10 | 0 | 0 | true | These facts and selected rules add no further conclusions. Try another fact or rule. | 0 | false | — | 10 | 11 | 10 | 11 | 100269 | 100270 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Rule** | The five rule switches on the page. | — |
| Label | 定義済みの属性。 | _The rule's name on the page._ |
| Explanation | 定義済みの属性。 | _The rule's one-line explanation on the page._ |
| Is Enabled | 空文字列とき真。 | _The rule's checkbox._ |
| Sort Order | 定義済みの属性。 | _Position in the rule list._ |
| Name | label と同じ。 | _Order 1. The rule's name._ |
| Count of Firings | Ruleに関連する「firings」全体での「fired unit」の合計。 | _Order 15. Rule applications that fired, counting every derivation._ |

<details open>
<summary>サンプルデータ</summary>

| Label | Explanation | Is Enabled | Sort Order | Name ƒ | Count of Firings ƒ |
|---|---|---|---|---|---|
| Inverse | A parent link also gives a child link between the same two people. | false | 1 | Inverse | 0 |
| Symmetric | A friend link or a spouse link is true for both people. | false | 2 | Symmetric | 0 |
| Property chain | A parent of a parent is a grandparent. | false | 3 | Property chain | 0 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Firing Kind** | The ways a rule can apply. Domain and range belong to one rule but are worded apart; 'disjoint' names the rule the disjointness checks answer to. | — |
| Rule | 定義済みの属性。 | _The rule switch this kind belongs to._ |
| Wording | 定義済みの属性。 | _How a conclusion card names the rule, as in 'Worked out by the inverse rule'._ |
| Sort Order | 定義済みの属性。 | _Order in which the page's reasoner tries the kinds for one fact._ |
| Name | wording と同じ。 | _Order 1. The kind's wording._ |
| Rule Enabled | リンクされた「rule」が「Enabled」であるとき真。 | _Order 1. Whether the owning rule is switched on._ |

<details open>
<summary>サンプルデータ</summary>

| Wording | Sort Order | Name ƒ | Rule Enabled ƒ |
|---|---|---|---|
| inverse rule | 1 | inverse rule | false |
| symmetric rule | 2 | symmetric rule | false |
| property chain rule | 3 | property chain rule | false |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Thing** | Every individual and class the page can draw. | — |
| Label | 定義済みの属性。 | _The name the page shows._ |
| Kind | 定義済みの属性。 | _'individual' or 'class'._ |
| Sort Order | 定義済みの属性。 | _Position in the cast._ |
| Portrait | 定義済みの属性。 | _The portrait drawn for this thing; set when its name matches a portrait alias._ |
| Portrait Name | リンクされた「portrait」の「display name」。 | _Order 1. The name on the portrait's Fandom page._ |
| Portrait Page | リンクされた「portrait」から取得。 | _Order 1. The Fandom page credited for the portrait._ |
| Portrait Image | リンクされた「portrait」から取得。 | _Order 1. The original Fandom image._ |
| Portrait Crop | リンクされた「portrait」から取得。 | _Order 1. The portrait's crop as an SVG viewBox._ |
| Portrait Width | リンクされた「portrait」から取得。 | _Order 1. The original image's width in pixels._ |
| Portrait Height | リンクされた「portrait」から取得。 | _Order 1. The original image's height in pixels._ |
| Name | label と同じ。 | _Order 1. The thing's name._ |
| Node Key | thing ID と同じ。 | _Order 1. The key the graph draws this thing under._ |
| Count of Children | Thingに関連する「statements」全体での「parent unit」の合計。 | _Order 17. People this thing is a parent of, stated or concluded._ |
| Count of Grandchildren | Thingに関連する「statements」全体での「grandparent unit」の合計。 | _Order 17. People this thing is a grandparent of._ |
| Count As Place | Thingに関連する「statements」全体での「place unit」の合計。 | _Order 17. Holding attends facts whose object is this thing._ |
| Count As Subject | Thingに関連する「statements」全体での「holds unit」の合計。 | _Order 17. Holding facts about this thing._ |
| Count As Object | Thingに関連する「statements」全体での「holds unit」の合計。 | _Order 17. Holding facts that point at this thing._ |
| Is in Graph | 次のいずれかが成り立つ: count as subject が 0 より大きいまたはcount as object が 0 より大きいとき真。 | _Order 18. True when the graph draws this thing._ |
| Node Kind | 優先順位で決定: kind が空である場合は 空文字列; kind が 「class」 である場合は 「class」; count as place が 0 より大きい場合は 「place」; それ以外の場合は 「person」。 | _Order 18. How the graph draws the thing: a class, a place someone attends, or a person._ |

<details open>
<summary>サンプルデータ</summary>

| Label | Kind | Sort Order | Portrait Name ƒ | Portrait Page ƒ | Portrait Image ƒ | Portrait Crop ƒ | Portrait Width ƒ | Portrait Height ƒ | Name ƒ | Node Key ƒ | Count of Children ƒ | Count of Grandchildren ƒ | Count As Place ƒ | Count As Subject ƒ | Count As Object ƒ | Is in Graph ƒ | Node Kind ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Marvin | individual | 1 | Marvin Marsh | https://southpark.fandom.com/wiki/Marvin_Marsh | https://static.wikia.nocookie.net/southpark/images/d/db/Marsh-family-grandpa-marsh-w-purple-blanket.png/revision/latest | 48 -5 280 280 | 375 | 536 | Marvin | Marvin | 1 | 0 | 0 | 1 | 0 | true | person |
| Randy | individual | 2 | Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | 0 -10 428 428 | 428 | 1057 | Randy | Randy | 2 | 0 | 0 | 3 | 1 | true | person |
| Sharon | individual | 3 | Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | 20 -10 390 390 | 439 | 1049 | Sharon | Sharon | 0 | 0 | 0 | 0 | 1 | true | person |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Portrait** | The page's Fandom portraits, including those for characters a reader may add. | — |
| Display Name | 定義済みの属性。 | _The name on the portrait's Fandom page._ |
| Page | 定義済みの属性。 | _The Fandom page credited for the portrait._ |
| Image | 定義済みの属性。 | _The original Fandom image._ |
| Crop | 定義済みの属性。 | _The crop as an SVG viewBox: x y width height._ |
| Width | 定義済みの属性。 | _The original image's width in pixels._ |
| Height | 定義済みの属性。 | _The original image's height in pixels._ |
| Sort Order | 定義済みの属性。 | _Position in the credits._ |
| Name | display name と同じ。 | _Order 1. The portrait's name._ |

<details open>
<summary>サンプルデータ</summary>

| Display Name | Page | Image | Crop | Width | Height | Sort Order | Name ƒ |
|---|---|---|---|---|---|---|---|
| Marvin Marsh | https://southpark.fandom.com/wiki/Marvin_Marsh | https://static.wikia.nocookie.net/southpark/images/d/db/Marsh-family-grandpa-marsh-w-purple-blanket.png/revision/latest | 48 -5 280 280 | 375 | 536 | 1 | Marvin Marsh |
| Randy Marsh | https://southpark.fandom.com/wiki/Randy_Marsh | https://static.wikia.nocookie.net/southparkfanon/images/d/d6/Randy_Marsh.png/revision/latest | 0 -10 428 428 | 428 | 1057 | 2 | Randy Marsh |
| Sharon Marsh | https://southpark.fandom.com/wiki/Sharon_Marsh | https://static.wikia.nocookie.net/southpark/images/9/99/Sharon_Marsh.png/revision/latest | 20 -10 390 390 | 439 | 1049 | 3 | Sharon Marsh |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Portrait Aliase** | The names a portrait answers to. A new thing whose name matches an alias gets that portrait. | — |
| Portrait | 定義済みの属性。 | _The portrait this name selects._ |
| Name | portrait alias ID と同じ。 | _Order 1. The alias._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ |
|---|
| marvin |
| marvin marsh |
| grandpa marsh |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Property** | The ten properties, with what the symmetric, domain and range rules read. Axioms that relate one property to another (inverse, chain, disjoint) are rows of PropertyAxioms. | — |
| Label | 定義済みの属性。 | _The property's wording on the page._ |
| Property Kind | 定義済みの属性。 | _'object' links two things, 'datatype' links a thing to a value, 'type' states class membership._ |
| Datatype | 定義済みの属性。 | _The value's XML Schema datatype for a datatype property; blank otherwise._ |
| Is User Addable | 空文字列とき真。 | _Offered in the page's Add fact form._ |
| Has One Current Value | 空文字列とき真。 | _The page keeps one current value per person: switching a value on replaces the earlier one._ |
| Is Symmetric | 空文字列とき真。 | _The symmetric rule makes this link true in both directions._ |
| Domain Class | 定義済みの属性。 | _The class the domain rule gives this property's subject._ |
| Range Class | 定義済みの属性。 | _The class the range rule gives this property's object._ |
| Sort Order | 定義済みの属性。 | _Position in the Add fact form's property list._ |
| Value Node Label | 定義済みの属性。 | _The small label under a value node for this property: 'role value' or 'number value'._ |
| Current Value Wording | 定義済みの属性。 | _How the Add fact form names a replaced value, as in 'Stan now has grade level 5'._ |
| Input Name | 定義済みの属性。 | _How the integer check names this property's value, as in 'for grade level'._ |
| Record Kind | 定義済みの属性。 | _The word the current-record summary uses for this property's values: role, grade or school._ |
| Record Order | 定義済みの属性。 | _Position of this property in the current-record summary._ |
| Name | label と同じ。 | _Order 1. The property's wording._ |

<details open>
<summary>サンプルデータ</summary>

| Label | Property Kind | Datatype | Is User Addable | Has One Current Value | Is Symmetric | Sort Order | Value Node Label | Current Value Wording | Input Name | Record Kind | Record Order | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| is parent of | object | — | true | false | false | 1 | — | — | — | — | — | is parent of |
| is child of | object | — | true | false | false | 2 | — | — | — | — | — | is child of |
| is spouse of | object | — | true | false | true | 3 | — | — | — | — | — | is spouse of |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Property Axiom** | Axioms that relate one property to others, as OWL states them: an inverse, a two-link chain, or a disjoint pair. The candidate generator reads these rows. | — |
| Kind | 定義済みの属性。 | _inverse, chain or disjoint._ |
| Property | 定義済みの属性。 | _The property the axiom is about: the one inverted, the one a chain derives, or the first of a disjoint pair._ |
| First | 定義済みの属性。 | _The inverse property, the chain's first link, or the other property of a disjoint pair._ |
| Second | 定義済みの属性。 | _The chain's second link._ |
| Name | property axiom ID と同じ。 | _Order 1. The axiom's key._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ |
|---|
| inverse:isParentOf |
| disjoint:isParentOf~isSpouseOf |
| inverse:isChildOf |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Statement** | Every fact the page can state or conclude about the cast. A listed fact appears in the page's fact list; the rest are candidates that only a rule can make hold. | — |
| Graph | 定義済みの属性。 | _The graph the fact belongs to._ |
| Subject | 定義済みの属性。 | _What the fact describes._ |
| Property | 定義済みの属性。 | _How the subject connects to the object._ |
| Object Thing | 定義済みの属性。 | _The related thing, for an object or type property._ |
| Object Value | 定義済みの属性。 | _The literal value, for a datatype property._ |
| Is Listed | 空文字列とき真。 | _Shown in the page's fact list._ |
| Is Built in | 空文字列とき真。 | _One of the page's teaching facts; the reader cannot remove it._ |
| Is Detail | 空文字列とき真。 | _One of Stan's detail facts that Show Stan's details switches on._ |
| Is Stated | 空文字列とき真。 | _The fact's checkbox._ |
| Activation Seq | 定義済みの属性。 | _When the fact was last switched on, as a running number; decides which value is current._ |
| Sort Order | 定義済みの属性。 | _Position in the fact list; candidates follow the listed facts._ |
| Subject Label | リンクされた「subject」から取得。 | _Order 1. The subject's name._ |
| Property Label | リンクされた「property」から取得。 | _Order 1. The property's wording._ |
| Object Label | リンクされた「object thing」から取得。 | _Order 1. The object's name, for an object or type property._ |
| Property Datatype | リンクされた「property」から取得。 | _Order 1. The value's datatype, for a datatype property._ |
| Property Has One Current Value | リンクされた「property」が「One Current Value」を持つとき真。 | _Order 1. Whether the property keeps one current value per person._ |
| Property Domain Class | リンクされた「property」から取得。 | _Order 1. The property's domain class._ |
| Property Range Class | リンクされた「property」から取得。 | _Order 1. The property's range class._ |
| Literal Quote | リンクされた「graph」から取得。 | _Order 1. The graph's literal quote mark._ |
| Literal Type Marker | リンクされた「graph」から取得。 | _Order 1. The graph's datatype marker._ |
| Built in Source Text | リンクされた「graph」から取得。 | _Order 1. The graph's source line for a teaching fact._ |
| User Source Text | リンクされた「graph」から取得。 | _Order 1. The graph's source line for a reader's fact._ |
| Next Fact Sort Order | リンクされた「graph」から取得。 | _Order 6. List position of the next fact to add._ |
| Is Literal | object thing が空であるとき真。 | _Order 1. True when the object is a value rather than a thing._ |
| Object Text | 優先順位で決定: object thing が空である場合は object value; それ以外の場合は object label。 | _Order 2. The object's name or the value._ |
| Name | subject label、続いて 空白 1 つ、続いて property label、続いて 空白 1 つ、続いて object text として計算。 | _Order 3. The fact in words._ |
| Words | subject label、続いて 空白 1 つ、続いて property label、続いて 空白 1 つ、続いて object thing が空である場合は literal quote、続いて object value、続いて literal quote、続いて literal type marker、続いて property datatype、それ以外の場合は object label として計算。 ⚠︎ 機械的 <!-- rulespeak:reword --> | _Order 2. The fact as a conclusion card quotes it, with a literal written in Turtle form._ |
| Source | 優先順位で決定: フラグ「built in」が設定されている場合は built in source text; それ以外の場合は user source text。 | _Order 2. Where a listed fact came from._ |
| Subject Property Key | subject、続いて 「|」、続いて property として計算。 | _Order 1. Groups the values one subject has for one property._ |
| Latest Sibling Activation Seq | Statementに関連する「statements」全体での「activation seq」の最大値。 | _Order 2. The most recent activation among this subject's values for this property._ |
| Is in Effect When Stated | 次のすべてが成り立つ: activation seq が 0 より大きいおよび次のいずれかが成り立つ: フラグ「property has one current value」が設定されていないまたはactivation seq が latest sibling activation seq であるとき真。 | _Order 3. Switched on at some time, and switching it on again puts it in effect with the number it has: its property keeps every value, or it is the most recently switched on of this subject's values for this property. So a fact switched off and back on is the same statement as before (and the rulebook the same version)._ |
| Is in Effect | 次のすべてが成り立つ: フラグ「stated」が設定されているおよび次のいずれかが成り立つ: フラグ「property has one current value」が設定されていないまたはactivation seq が latest sibling activation seq であるとき真。 | _Order 3. Switched on and, for a one-value property, the most recently switched-on value. Drawn as a solid line._ |
| Listed Unit | 優先順位で決定: フラグ「listed」が設定されている場合は 1; それ以外の場合は 0。 | _Order 1. 1 when the fact is in the fact list._ |
| In Effect Unit | 優先順位で決定: フラグ「in effect」が設定されている場合は 1; それ以外の場合は 0。 | _Order 4. 1 when the fact is in effect._ |
| Listed Off Unit | 優先順位で決定: 次のすべてが成り立つ: フラグ「listed」が設定されているおよびフラグ「in effect」が設定されていない場合は 1; それ以外の場合は 0。 | _Order 4. 1 when the fact is listed but not in effect._ |
| Is Next to Add | 次のすべてが成り立つ: listed off unit が 1 であるおよびsort order が next fact sort order であるとき真。 | _Order 7. The fact the Add next fact button switches on._ |
| Count of Inverse Firings | Statementに関連する「firings」全体での「inverse fired unit」の合計。 | _Order 6. Inverse rule applications that conclude this fact._ |
| Count of Symmetric Firings | Statementに関連する「firings」全体での「symmetric fired unit」の合計。 | _Order 6. Symmetric rule applications that conclude this fact._ |
| Holds Before Chain | is in effect、count of inverse firings が 0 より大きい、およびcount of symmetric firings が 0 より大きい の ORおよび真 の IFとき真。 | _Order 7. TRUE when the fact is in effect or the inverse or symmetric rule concludes it. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Chain Firings | Statementに関連する「firings」全体での「chain fired unit」の合計。 | _Order 10. Property chain applications that conclude this fact._ |
| Holds Before Typing | holds before chainおよびcount of chain firings が 0 より大きい の ORおよび真 の IFとき真。 | _Order 11. TRUE when the fact holds before the domain and range rules apply. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Type Firings | Statementに関連する「firings」全体での「type fired unit」の合計。 | _Order 14. Domain and range applications that conclude this fact._ |
| Holds | holds before typingおよびcount of type firings が 0 より大きい の ORおよび真 の IFとき真。 | _Order 15. TRUE when in effect or concluded by an enabled rule; the graph draws it. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Is Conclusion | holdsおよびフラグ「in effect」が設定されていない の ANDおよび真 の IFとき真。 | _Order 16. TRUE when the fact holds only because a rule concluded it; drawn dashed. Blank otherwise: a stated fact is not a conclusion, and a fact nothing concludes is not known (never FALSE)._ |
| Holds Unit | 優先順位で決定: フラグ「holds」が設定されている場合は 1; それ以外の場合は 0。 | _Order 16. 1 when the fact holds._ |
| Conclusion Unit | 優先順位で決定: フラグ「conclusion」が設定されている場合は 1; それ以外の場合は 0。 | _Order 17. 1 when the fact is a conclusion._ |
| Parent Unit | 優先順位で決定: 次のすべてが成り立つ: フラグ「holds」が設定されているおよびproperty が 「isParentOf」 である場合は 1; それ以外の場合は 0。 | _Order 16. 1 for a holding parent link._ |
| Grandparent Unit | 優先順位で決定: 次のすべてが成り立つ: フラグ「holds」が設定されているおよびproperty が 「isGrandparentOf」 である場合は 1; それ以外の場合は 0。 | _Order 16. 1 for a holding grandparent link._ |
| Place Unit | 優先順位で決定: 次のすべてが成り立つ: フラグ「holds」が設定されているおよびproperty が 「attends」 である場合は 1; それ以外の場合は 0。 | _Order 16. 1 for a holding attends link._ |
| First Pre Chain Order Key | Statementの「firings」のうち「Pre Chain Fired Unit」であるものについての「pre chain order key」の最小値。 | _Order 7. Order key of the first inverse or symmetric application that concludes this fact._ |
| Snap Position | 優先順位で決定: フラグ「in effect」が設定されている場合は sort order; フラグ「holds before chain」が設定されている場合は 100000 たす first pre chain order key; それ以外の場合は 0。 | _Order 8. Where the page's reasoner meets this fact as a premise: a stated fact at its list position, a fact concluded by the inverse or symmetric rule after every stated fact, in the order it was concluded; 0 for a fact that does not hold yet, so a link to no fact reads the same on every engine._ |
| First Fired Order Key | Statementの「firings」のうち「Fired Unit」であるものについての「order key」の最小値。 | _Order 15. Order key of the first rule application that concludes this fact, in the page reasoner's order._ |
| Count of Chosen Firings | Statementに関連する「firings」全体での「chosen unit」の合計。 | _Order 20. Rule applications shown as this fact's conclusion card: one for a conclusion, zero otherwise._ |
| Subject Node Key | subject と同じ。 | _Order 1. The graph node this fact starts from._ |
| Object Node Key | 優先順位で決定: object thing が空である場合は 「literal|」、続いて object value、続いて 「|」、続いて property datatype; それ以外の場合は object thing。 | _Order 2. The graph node this fact points at: the thing, or one node per value and datatype._ |
| Subject Node Kind | リンクされた「subject」から取得。 | _Order 19. How the graph draws the subject._ |
| Object Thing Node Kind | リンクされた「object thing」から取得。 | _Order 19. How the graph draws the object thing._ |
| Object Node Kind | 優先順位で決定: object thing が空である場合は 「value」; それ以外の場合は object thing node kind。 | _Order 20. How the graph draws the object: a value, a class, a place or a person._ |
| Object Value Node Label | リンクされた「property」から取得。 | _Order 1. The small label under a value node._ |
| Count of Violations As First | Statementに関連する「disjoint checks」全体での「violation unit」の合計。 | _Order 18. Violated disjointness checks naming this fact first._ |
| Count of Violations As Second | Statementに関連する「disjoint checks」全体での「violation unit」の合計。 | _Order 18. Violated disjointness checks naming this fact second._ |
| Is in Contradiction | 次のいずれかが成り立つ: count of violations as first が 0 より大きいまたはcount of violations as second が 0 より大きいとき真。 | _Order 19. Part of a contradiction the disjoint rule found; drawn in the alarm colour._ |

<details open>
<summary>サンプルデータ</summary>

| Object Value | Is Listed | Is Built in | Is Detail | Is Stated | Activation Seq | Sort Order | Subject Label ƒ | Property Label ƒ | Object Label ƒ | Property Datatype ƒ | Property Has One Current Value ƒ | Property Domain Class ƒ | Property Range Class ƒ | Literal Quote ƒ | Literal Type Marker ƒ | Built in Source Text ƒ | User Source Text ƒ | Next Fact Sort Order ƒ | Is Literal ƒ | Object Text ƒ | Name ƒ | Words ƒ | Source ƒ | Subject Property Key ƒ | Latest Sibling Activation Seq ƒ | Is in Effect When Stated ƒ | Is in Effect ƒ | Listed Unit ƒ | In Effect Unit ƒ | Listed Off Unit ƒ | Is Next to Add ƒ | Count of Inverse Firings ƒ | Count of Symmetric Firings ƒ | Holds Before Chain ƒ | Count of Chain Firings ƒ | Holds Before Typing ƒ | Count of Type Firings ƒ | Holds ƒ | Is Conclusion ƒ | Holds Unit ƒ | Conclusion Unit ƒ | Parent Unit ƒ | Grandparent Unit ƒ | Place Unit ƒ | First Pre Chain Order Key ƒ | Snap Position ƒ | First Fired Order Key ƒ | Count of Chosen Firings ƒ | Subject Node Key ƒ | Object Node Key ƒ | Subject Node Kind ƒ | Object Thing Node Kind ƒ | Object Node Kind ƒ | Object Value Node Label ƒ | Count of Violations As First ƒ | Count of Violations As Second ƒ | Is in Contradiction ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| — | true | true | false | true | 1 | 1 | Marvin | is parent of | Randy | — | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | — | false | Randy | Marvin is parent of Randy | Marvin is parent of Randy | Stated as a teaching example on this page. | Marvin\|isParentOf | 1 | true | true | 1 | 1 | 0 | false | 0 | 0 | true | 0 | true | 0 | true | — | 1 | 0 | 1 | 0 | 0 | — | 1.0 | — | 0 | Marvin | Randy | person | person | person | — | 0 | 0 | false |
| — | false | false | false | false | 0 | 100001 | Marvin | is parent of | Sharon | — | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | — | false | Sharon | Marvin is parent of Sharon | Marvin is parent of Sharon | Stated by you on this page. | Marvin\|isParentOf | 1 | false | false | 0 | 0 | 0 | false | 0 | 0 | — | 0 | — | 0 | — | — | 0 | 0 | 0 | 0 | 0 | — | 0.0 | — | 0 | Marvin | Sharon | person | person | person | — | 0 | 0 | false |
| — | false | false | false | false | 0 | 100002 | Marvin | is parent of | Stan | — | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | — | false | Stan | Marvin is parent of Stan | Marvin is parent of Stan | Stated by you on this page. | Marvin\|isParentOf | 1 | false | false | 0 | 0 | 0 | false | 0 | 0 | — | 0 | — | 0 | — | — | 0 | 0 | 0 | 0 | 0 | — | 0.0 | — | 0 | Marvin | Stan | person | person | person | — | 0 | 0 | false |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Firing** | Every way an enabled rule could conclude a candidate fact from the facts that hold. | — |
| Kind | 定義済みの属性。 | _How the rule applies._ |
| Rule | 定義済みの属性。 | _The rule switch._ |
| Target | 定義済みの属性。 | _The fact this application concludes._ |
| First | 定義済みの属性。 | _The premise._ |
| Second | 定義済みの属性。 | _The second premise, for the property chain._ |
| Rule Enabled | リンクされた「rule」が「Enabled」であるとき真。 | _Order 1. Whether the rule is switched on._ |
| Kind Wording | リンクされた「kind」から取得。 | _Order 1. How the card names the rule._ |
| Kind Sort Order | リンクされた「kind」から取得。 | _Order 1. The kind's place in the reasoner's order._ |
| Target Name | リンクされた「target」から取得。 | _Order 4. The concluded fact in words._ |
| Target Subject Label | リンクされた「target」から取得。 | _Order 2. The concluded fact's subject._ |
| Target Property Label | リンクされた「target」から取得。 | _Order 2. The concluded fact's property._ |
| Target Object Text | リンクされた「target」から取得。 | _Order 3. The concluded fact's object._ |
| Target is Conclusion | リンクされた「target」が「Conclusion」であるとき真。 | _Order 17. Whether the concluded fact is new._ |
| Target Subject Node Key | リンクされた「target」から取得。 | _Order 2. The concluded fact's subject node._ |
| Target Object Node Key | リンクされた「target」から取得。 | _Order 3. The concluded fact's object node._ |
| Target First Fired Order Key | リンクされた「target」から取得。 | _Order 16. The order key of the concluded fact's first application._ |
| First Words | リンクされた「first」から取得。 | _Order 3. The premise as the card quotes it._ |
| Second Words | リンクされた「second」から取得。 | _Order 3. The second premise as the card quotes it._ |
| First is in Effect | リンクされた「first」が「In Effect」であるとき真。 | _Order 4. Whether the premise is in effect._ |
| First Holds Before Chain | リンクされた「first」が「Holds Before Chain」であるとき真。 | _Order 8. Whether the premise holds before the chain._ |
| Second Holds Before Chain | リンクされた「second」が「Holds Before Chain」であるとき真。 | _Order 8. Whether the second premise holds before the chain._ |
| First Holds Before Typing | リンクされた「first」が「Holds Before Typing」であるとき真。 | _Order 12. Whether the premise holds before typing._ |
| First Property | リンクされた「first」から取得。 | _Order 1. The premise's property key, as the card's axiom names it._ |
| First Property Domain Class | リンクされた「first」から取得。 | _Order 2. The premise property's domain class._ |
| First Property Range Class | リンクされた「first」から取得。 | _Order 2. The premise property's range class._ |
| First Sort Order | リンクされた「first」から取得。 | _Order 1. The premise's list position._ |
| Second is in Effect | リンクされた「second」が「In Effect」であるとき真。 | _Order 4. Whether the second premise is in effect._ |
| First Snap Position | リンクされた「first」から取得。 | _Order 9. Where the reasoner meets the premise._ |
| Second Snap Position | リンクされた「second」から取得。 | _Order 9. Where the reasoner meets the second premise._ |
| Inverse Fired Unit | 優先順位で決定: 次のすべてが成り立つ: フラグ「rule enabled」が設定されている、kind が 「inverse」 である、およびフラグ「first is in effect」が設定されている場合は 1; それ以外の場合は 0。 | _Order 5. 1 when the inverse rule fires here._ |
| Symmetric Fired Unit | 優先順位で決定: 次のすべてが成り立つ: フラグ「rule enabled」が設定されている、kind が 「symmetric」 である、およびフラグ「first is in effect」が設定されている場合は 1; それ以外の場合は 0。 | _Order 5. 1 when the symmetric rule fires here._ |
| Chain Fired Unit | 優先順位で決定: 次のすべてが成り立つ: フラグ「rule enabled」が設定されている、kind が 「chain」 である、フラグ「first holds before chain」が設定されている、およびフラグ「second holds before chain」が設定されている場合は 1; それ以外の場合は 0。 | _Order 9. 1 when the property chain fires here._ |
| Type Fired Unit | 優先順位で決定: 次のすべてが成り立つ: フラグ「rule enabled」が設定されている、次のいずれかが成り立つ: kind が 「domain」 であるまたはkind が 「range」 である、およびフラグ「first holds before typing」が設定されている場合は 1; それ以外の場合は 0。 | _Order 13. 1 when the domain or range rule fires here._ |
| Fired Unit | inverse fired unit たす symmetric fired unit たす chain fired unit たす type fired unit として計算。 | _Order 14. 1 when this application fires._ |
| Pre Chain Fired Unit | inverse fired unit たす symmetric fired unit として計算。 | _Order 6. 1 when this is an inverse or symmetric application that fires._ |
| Pre Chain Order Key | first sort order かける 10 たす kind sort order として計算。 | _Order 2. For an inverse or symmetric application: its place in the reasoner's first round._ |
| Round | 優先順位で決定: 次のすべてが成り立つ: kind が 「chain」 であるおよび次のすべてが成り立つ: フラグ「first is in effect」が設定されているおよびフラグ「second is in effect」が設定されているということはない場合は 2; それ以外の場合は 1。 | _Order 5. The reasoner's round: 1 when every premise is a stated fact, 2 when the property chain reads a concluded fact._ |
| Order Key | round かける 1000000000000000 たす first snap position かける 100000000 たす kind sort order かける 10000000 たす second が空である場合は 0、それ以外の場合は second snap position として計算。 | _Order 10. The page reasoner's order: by round, then premise, then rule kind, then second premise._ |
| Is Chosen | 次のすべてが成り立つ: fired unit が 1 である、フラグ「target is conclusion」が設定されている、およびorder key が target first fired order key であるとき真。 | _Order 18. The application the conclusions panel shows for its fact: the first one in the reasoner's order._ |
| Chosen Unit | 優先順位で決定: フラグ「chosen」が設定されている場合は 1; それ以外の場合は 0。 | _Order 19. 1 when this application is shown._ |
| Card Text | 優先順位で決定: フラグ「chosen」が設定されている場合は 「Worked out by the 」、続いて kind wording、続いて 「 from “」、続いて first words、続いて 「”」、続いて kind が 「chain」 である場合は 「 and “」、続いて second words、続いて 「”」、それ以外の場合は kind が 「domain」 である場合は 「 and “」、続いて first property、続いて 「 has domain 」、続いて first property domain class、続いて 「”」、それ以外の場合は 「 and “」、続いて first property、続いて 「 has range 」、続いて first property range class、続いて 「”」、続いて ピリオド; それ以外の場合は 空文字列。 ⚠︎ 機械的 <!-- rulespeak:reword --> | _Order 19. The conclusion card's provenance line, in the page's wording._ |
| Name | firing ID と同じ。 | _Order 1. The application's key._ |

<details open>
<summary>サンプルデータ</summary>

| Rule Enabled ƒ | Kind Wording ƒ | Kind Sort Order ƒ | Target Name ƒ | Target Subject Label ƒ | Target Property Label ƒ | Target Object Text ƒ | Target is Conclusion ƒ | Target Subject Node Key ƒ | Target Object Node Key ƒ | Target First Fired Order Key ƒ | First Words ƒ | Second Words ƒ | First is in Effect ƒ | First Holds Before Chain ƒ | Second Holds Before Chain ƒ | First Holds Before Typing ƒ | First Property ƒ | First Property Domain Class ƒ | First Property Range Class ƒ | First Sort Order ƒ | Second is in Effect ƒ | First Snap Position ƒ | Second Snap Position ƒ | Inverse Fired Unit ƒ | Symmetric Fired Unit ƒ | Chain Fired Unit ƒ | Type Fired Unit ƒ | Fired Unit ƒ | Pre Chain Fired Unit ƒ | Pre Chain Order Key ƒ | Round ƒ | Order Key ƒ | Is Chosen ƒ | Chosen Unit ƒ | Card Text ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| false | inverse rule | 1 | Randy is child of Marvin | Randy | is child of | Marvin | — | Randy | Marvin | — | Marvin is parent of Randy |    | true | true | — | true | isParentOf | — | — | 1 | false | 1.0 | 0.0 | 0 | 0 | 0 | 0 | 0 | 0 | 11.0 | 1 | 1000000110000000.0 | false | 0 | — | inverse:Marvin\|isParentOf\|Randy>Randy\|isChildOf\|Marvin |
| false | inverse rule | 1 | Sharon is child of Marvin | Sharon | is child of | Marvin | — | Sharon | Marvin | — | Marvin is parent of Sharon |    | false | — | — | — | isParentOf | — | — | 100001 | false | 0.0 | 0.0 | 0 | 0 | 0 | 0 | 0 | 0 | 1000011.0 | 1 | 1000000010000000.0 | false | 0 | — | inverse:Marvin\|isParentOf\|Sharon>Sharon\|isChildOf\|Marvin |
| false | inverse rule | 1 | Stan is child of Marvin | Stan | is child of | Marvin | — | Stan | Marvin | — | Marvin is parent of Stan |    | false | — | — | — | isParentOf | — | — | 100002 | false | 0.0 | 0.0 | 0 | 0 | 0 | 0 | 0 | 0 | 1000021.0 | 1 | 1000000010000000.0 | false | 0 | — | inverse:Marvin\|isParentOf\|Stan>Stan\|isChildOf\|Marvin |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Disjoint Check** | Every pair the disjointness rule watches: the same two people linked by two disjoint properties. | — |
| Graph | 定義済みの属性。 | _The graph._ |
| Rule | 定義済みの属性。 | _The rule switch._ |
| First | 定義済みの属性。 | _The first link._ |
| Second | 定義済みの属性。 | _The disjoint link between the same pair, in the same direction._ |
| Rule Enabled | リンクされた「rule」が「Enabled」であるとき真。 | _Order 1. Whether the disjointness rule is on._ |
| First Holds | リンクされた「first」が「Holds」であるとき真。 | _Order 16. Whether the first link holds._ |
| Second Holds | リンクされた「second」が「Holds」であるとき真。 | _Order 16. Whether the second link holds._ |
| Subject Label | リンクされた「first」から取得。 | _Order 2. The person recorded with both links._ |
| Object Label | リンクされた「first」から取得。 | _Order 2. The other person._ |
| Violation Unit | 優先順位で決定: 次のすべてが成り立つ: フラグ「rule enabled」が設定されている、フラグ「first holds」が設定されている、およびフラグ「second holds」が設定されている場合は 1; それ以外の場合は 0。 | _Order 17. 1 when both links hold._ |
| Alarm Text | 優先順位で決定: violation unit が 1 である場合は 「Contradiction found. 」、続いて subject label、続いて 「 is recorded as both parent and spouse of 」、続いて object label、続いて 「. Check those facts and the selected disjoint rule.」; それ以外の場合は 空文字列。 | _Order 18. The page's contradiction alert, blank when there is none._ |
| Name | disjoint check ID と同じ。 | _Order 1. The check's key._ |

<details open>
<summary>サンプルデータ</summary>

| Rule Enabled ƒ | First Holds ƒ | Second Holds ƒ | Subject Label ƒ | Object Label ƒ | Violation Unit ƒ | Alarm Text ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|
| false | true | — | Marvin | Randy | 0 | — | Marvin\|isParentOf\|Randy~isSpouseOf |
| false | — | — | Marvin | Sharon | 0 | — | Marvin\|isParentOf\|Sharon~isSpouseOf |
| false | — | — | Marvin | Stan | 0 | — | Marvin\|isParentOf\|Stan~isSpouseOf |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Scenario** | The page's buttons. Each one is a fact baseline, explicit fact changes and rule settings, applied in that order. | — |
| Graph | 定義済みの属性。 | _The graph._ |
| Label | 定義済みの属性。 | _The button's text._ |
| Note | 定義済みの属性。 | _The note shown under the buttons after this one is pressed; blank clears it._ |
| Sort Order | 定義済みの属性。 | _Position among the buttons._ |
| Button Group | 定義済みの属性。 | _'stan' for the two imagined changes, 'facts' for the buttons under the fact list._ |
| Is Primary | 空文字列とき真。 | _Drawn as the filled button._ |
| Fact Baseline | 定義済みの属性。 | _What happens to every listed fact first: keep, built-in (teaching facts on, others off), built-in-detail, all-off, activate-all (each switched on in list order), or next (the next fact on)._ |
| Layout | 定義済みの属性。 | _The node layout the graph returns to; blank keeps the current positions._ |
| Clears Selection | 空文字列とき真。 | _Clears the selected node or line._ |
| Clears Form Message | 空文字列とき真。 | _Clears the Add fact form's message._ |
| Name | label と同じ。 | _Order 1. The button's text._ |
| Graph Has Facts to Add | リンクされた「graph」が「Facts to Add」を持つとき真。 | _Order 7. Whether a listed fact can still be added._ |
| Is Available | 次のいずれかが成り立つ: fact baseline が 「next」 でないまたはフラグ「graph has facts to add」が設定されているとき真。 | _Order 8. False only for Add next fact once every listed fact is in effect._ |

<details open>
<summary>サンプルデータ</summary>

| Label | Note | Sort Order | Button Group | Is Primary | Fact Baseline | Layout | Clears Selection | Clears Form Message | Name ƒ | Graph Has Facts to Add ƒ | Is Available ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Move Stan to grade 5 | This imagined change updates Stan’s grade to 5. His identifier, Person statement and family links stay the same. His other selected details are unchanged. | 1 | stan | false | keep | — | true | true | Move Stan to grade 5 | false | true |
| Stan leaves school | This imagined change clears Stan’s current school details. His identifier, Person statement and family links remain. Removing a current fact does not say that its opposite is true; school history needs dates. | 2 | stan | false | keep | — | true | true | Stan leaves school | false | true |
| Add next fact | — | 3 | facts | true | next | — | false | false | Add next fact | false | false |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Scenario Fact Change** | Fact changes a button makes after its baseline. A blank object key matches every listed value of the property. | — |
| Scenario | 定義済みの属性。 | _The button._ |
| Subject | 定義済みの属性。 | _The subject whose facts change._ |
| Property | 定義済みの属性。 | _The property whose facts change._ |
| Object Key | 定義済みの属性。 | _The object thing's key or the literal value; blank for every listed value._ |
| Action | 定義済みの属性。 | _'on' switches the fact on as the newest value; 'off' switches it off._ |
| Adds to List | 空文字列とき真。 | _Adds the fact to the fact list first when it is not listed._ |
| Sort Order | 定義済みの属性。 | _Order of the change within the button._ |
| Name | scenario fact change ID と同じ。 | _Order 1. The change's key._ |

<details open>
<summary>サンプルデータ</summary>

| Object Key | Action | Adds to List | Sort Order | Name ƒ |
|---|---|---|---|---|
| Person | on | true | 1 | stan-grade-five:Stan\|isA\|Person |
| 5 | on | true | 2 | stan-grade-five:Stan\|hasGradeLevel\|5 |
| Person | on | true | 3 | stan-leaves-school:Stan\|isA\|Person |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Scenario Rule Setting** | Rule switches a button sets. | — |
| Scenario | 定義済みの属性。 | _The button._ |
| Rule | 定義済みの属性。 | _The rule switch._ |
| Is Enabled | 空文字列とき真。 | _The state the button puts the switch in._ |
| Name | scenario rule setting ID と同じ。 | _Order 1. The setting's key._ |

<details open>
<summary>サンプルデータ</summary>

| Is Enabled | Name ƒ |
|---|---|
| false | reset-original:inverse |
| false | reset-original:symmetric |
| false | reset-original:chain |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Node Layout** | Node positions in the graph's 380 by 480 drawing, one set per layout. | — |
| Layout | 定義済みの属性。 | _The layout: 'default' or 'stan-details'._ |
| Node Key | 定義済みの属性。 | _The node: a thing's key, or literal\|value\|datatype._ |
| X | 定義済みの属性。 | _Horizontal position._ |
| Y | 定義済みの属性。 | _Vertical position._ |
| Name | node layout ID と同じ。 | _Order 1. The position's key._ |

<details open>
<summary>サンプルデータ</summary>

| Layout | Node Key | X | Y | Name ƒ |
|---|---|---|---|---|
| default | Marvin | 70 | 45 | default:Marvin |
| default | Randy | 195 | 125 | default:Randy |
| default | Sharon | 318 | 55 | default:Sharon |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Layout Slot** | Places for nodes no layout positions, used in turn. | — |
| Sort Order | 定義済みの属性。 | _Order in which slots are used._ |
| X | 定義済みの属性。 | _Horizontal position._ |
| Y | 定義済みの属性。 | _Vertical position._ |
| Name | layout slot ID と同じ。 | _Order 1. The slot's key._ |

<details open>
<summary>サンプルデータ</summary>

| Sort Order | X | Y | Name ƒ |
|---|---|---|---|
| 1 | 330 | 135 | slot-1 |
| 2 | 45 | 120 | slot-2 |
| 3 | 330 | 400 | slot-3 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Page Text** | The page's wording, one row per string. {name}-style placeholders are filled by the page. | — |
| Text | 定義済みの属性。 | _The string._ |
| Name | page text ID と同じ。 | _Order 1. The string's key._ |

<details open>
<summary>サンプルデータ</summary>

| Text | Name ƒ |
|---|---|
| South Park Ontology Explainer, on one rulebook | page-title |
| A rulebook rebuild of the explainer by | byline-prefix |
| Jessica Talisman | byline-author |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Engine** | The execution engines the page can be computed by. Each is a build output of this rulebook. | — |
| Label | 定義済みの属性。 | _The engine's name in the switcher._ |
| Substrate | 定義済みの属性。 | _The conformance harness's name for this substrate._ |
| Is Default | 空文字列とき真。 | _The engine Talisman's explainer (the first view) is computed by, as her page runs in TypeScript in the browser; also the one a new visitor starts on in the tools._ |
| Description | 定義済みの属性。 | _What computes the page on this engine._ |
| Sort Order | 定義済みの属性。 | _Position in the switcher._ |
| Name | label と同じ。 | _Order 1. The engine's name._ |

<details open>
<summary>サンプルデータ</summary>

| Label | Substrate | Is Default | Description | Sort Order | Name ƒ |
|---|---|---|---|---|---|
| Postgres views | effortless-postgres | false | Every value is a column of a generated view; the database computes it when the page reads it. | 1 | Postgres views |
| TypeScript | effortless-typescript | true | The generated TypeScript computes every field from the same rows, with no database. | 2 | TypeScript |
| OWL and SHACL rules | effortless-owl | false | The generated ontology and SHACL rules, run over the same rows by a SPARQL engine. | 3 | OWL and SHACL rules |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Rulebook Tool** | What each rulebook tool adds, for each form of the rulebook. The explainer page and the ontology form's editor list the ontology form's tools; the concept form's editor lists the concept form's. The two forms are the same facts, so they list the same tools. | — |
| Label | 定義済みの属性。 | _The tool's name._ |
| Adds | 定義済みの属性。 | _What it adds, for this form of the rulebook._ |
| Href | 定義済みの属性。 | _Where its link goes; 'editor' means this form's running rulebook editor._ |
| Link Text | 定義済みの属性。 | _The link's text._ |
| Sort Order | 定義済みの属性。 | _Position in the panel._ |
| Form | 定義済みの属性。 | _Which form of the rulebook the tool is about: ontology (things, properties, statements) or concept (tables)._ |
| Name | label と同じ。 | _Order 1. The tool's name._ |

<details open>
<summary>サンプルデータ</summary>

| Label | Adds | Href | Link Text | Sort Order | Form | Name ƒ |
|---|---|---|---|---|---|---|
| Interchangeable engines | The same page, computed by Postgres views, generated TypeScript or the generated OWL and SHACL rules. Switch with the control above; nothing else changes. | — | — | 1 | ontology | Interchangeable engines |
| Conformance | Every engine's answers for the current facts, compared value by value with the conformance harness's own rule for when two values are equal. | — | — | 2 | ontology | Conformance |
| Explainer | Hover a dotted value for its rule in plain words and its witness: the values it came from, down to the stated facts. | /rulebook-explainer-dag/pages/index.html | Open the explainer | 3 | ontology | Explainer |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Table** | One row per table in this rulebook, mirrored from its structure by the Sync step. Security permissions and delivery features point at these rows rather than at bare table names. | — |
| Table Name | 定義済みの属性。 | _The rulebook table name again, kept as a plain column so it can be displayed and filtered like any other field._ |
| Description | 定義済みの属性。 | _What this table holds. Copied from the rulebook on first sync and never overwritten afterwards, so edits made here stick._ |
| Is Meta Table | 空文字列とき真。 | _True when this table exists to serve the editor or a module (an ERB table, a settings bag) rather than the domain. Set by sync._ |
| Is Tenant Scoped | 空文字列とき真。 | _True when rows of this table belong to one tenant and must be filtered by tenant for every non-exempt role._ |
| Tenant Parent Table | 定義済みの属性。 | _For a tenant-scoped table with no tenant column of its own: the parent table the tenant is reached through._ |
| Tenant Parent Field | 定義済みの属性。 | _The field on this table that points at TenantParentTable, when tenancy is inherited from a parent._ |
| Sort Order | 定義済みの属性。 | _Display order in lists and reports._ |

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Field** | One row per field of every table in this rulebook, mirrored by the Sync step. Field-level permissions point at these rows. | — |
| ERB Table | 定義済みの属性。 | _The table this field belongs to._ |
| Field Name | 定義済みの属性。 | _The field name as it appears in the rulebook schema._ |
| Field Type | 定義済みの属性。 | _How the value is produced: raw, calculated, lookup, relationship or aggregation. Only raw and relationship fields are real columns on the base table._ |
| Datatype | 定義済みの属性。 | _The rulebook datatype: string, integer, number, boolean, datetime._ |
| Is Primary Key | 空文字列とき真。 | _True for the field that identifies a row of its table._ |
| Description | 定義済みの属性。 | _What this field means. Copied from the rulebook on first sync and never overwritten afterwards._ |

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Role** | A named role that users hold. Its default CRUD and default row filter apply to every table unless an ERBRoleTablePermissions row overrides them. Each role becomes a database role and gets its own schema of permitted views. | — |
| Title | 定義済みの属性。 | _Human-readable name shown in the editor._ |
| Description | 定義済みの属性。 | _What this role is for and who typically holds it._ |
| Default CRUD | 定義済みの属性。 | _Default permissions as any subset of the letters C, R, U and D, for example R or CRUD. Applies to every table with no override._ |
| Default Row Filter | 定義済みの属性。 | _Default row restriction as a predicate, for example customer_email = {{email}}. Empty means every row. Overridden per table by ERBRoleTablePermissions.RowFilter._ |
| Is Admin Equivalent | 空文字列とき真。 | _True for a role that bypasses every restriction and sees every table and row._ |
| Is Tenant Exempt | 空文字列とき真。 | _True for a role allowed to see across tenants; tenant-scoped tables then need no row filter for it._ |
| Sort Order | 定義済みの属性。 | _Display order._ |

<details open>
<summary>サンプルデータ</summary>

| Title | Description | Default CRUD | Default Row Filter | Is Admin Equivalent | Is Tenant Exempt | Sort Order |
|---|---|---|---|---|---|---|
| Administrator | Sees and changes everything. The project owner holds it. | CRUD | — | true | true | 1 |
| Reader | A visitor who explores the ontology, adds facts and switches rules to see what follows. | CRUD | — | false | false | 2 |
| Ontology editor | The person who keeps the cast, facts and rules up to date. | CRUD | — | false | false | 3 |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB User** | The people and service accounts that sign in to the application, each holding one role. Identity helpers can resolve a signed-in user to a row here by email or external id. | — |
| Email Address | 定義済みの属性。 | _The email address the user signs in with. Unique._ |
| Display Name | 定義済みの属性。 | _Name shown in the application._ |
| ERB Role | 定義済みの属性。 | _The role this user holds._ |
| External User ID | 定義済みの属性。 | _The subject (sub) claim of the identity provider token, when the application resolves users by id rather than email._ |
| Is Active | 空文字列とき真。 | _False disables the account without deleting its history._ |

<details open>
<summary>サンプルデータ</summary>

| Email Address | Display Name | External User ID | Is Active |
|---|---|---|---|
| ej@effortlessapi.com | Ej effortless | — | true |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Role Table Permission** | A per-table override of one role default CRUD and row filter. A table with no row here inherits the role defaults. | — |
| ERB Role | 定義済みの属性。 | _The role this override belongs to._ |
| ERB Table | 定義済みの属性。 | _The table being overridden._ |
| CRUD | 定義済みの属性。 | _Permissions for this table as a subset of C, R, U and D. Empty means no access._ |
| Row Filter | 定義済みの属性。 | _Row restriction for this table as a predicate; may use {{variable}} placeholders. Empty falls back to the role default filter._ |

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Role Field Permission** | A per-field override for one role, used to hide or protect individual columns such as cost, margin or personal data that the table-level grant would otherwise expose. | — |
| ERB Role | 定義済みの属性。 | _The role this override belongs to._ |
| ERB Field | 定義済みの属性。 | _The field being overridden._ |
| CRUD | 定義済みの属性。 | _Permissions for this field as a subset of C, R, U and D. Omitting R removes the column from the role view; omitting U removes it from the role update grant._ |

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Context Variable** | The identity facts a row filter may refer to as {{name}}. Each becomes a generated helper function app.name() that reads the current transaction token or resolves from other helpers. Seeded with user_id, email and role. | — |
| Datatype | 定義済みの属性。 | _The value type: string, integer, number or boolean. Drives the cast applied in generated SQL._ |
| Source | 定義済みの属性。 | _jwt-claim to read a claim from the transaction token, or resolver to compute the value with ResolverSql._ |
| Claim Path | 定義済みの属性。 | _For jwt-claim: the claim to read, for example email or app_metadata.tenant._ |
| Resolver SQL | 定義済みの属性。 | _For resolver: a SQL expression returning one value; may call other helpers such as app.email()._ |
| Description | 定義済みの属性。 | _What this variable represents and where its value ultimately comes from._ |

<details open>
<summary>サンプルデータ</summary>

| Datatype | Source | Claim Path | Resolver SQL | Description |
|---|---|---|---|---|
| string | jwt-claim | sub | — | The identity provider subject of the signed-in user. |
| string | jwt-claim | email | — | The email address of the signed-in user. |
| string | resolver | — | select erb_role from public.vw_erb_users where lower(email_address) = lower(app.email()) limit 1 | The role of the signed-in user, looked up in ERBUsers by email. |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Package** | The commercial packages work is sold in. Every epic and feature routes to one package. | — |
| Title | 定義済みの属性。 | _Package name shown in the report._ |
| Description | 定義済みの属性。 | _One or two sentences on what the package gives, shown under its title on the proposal._ |
| Primary Phase | 定義済みの属性。 | _The build phase this package is mainly delivered in._ |
| Sort Order | 定義済みの属性。 | _Display order._ |

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Epic** | The large themes user stories are grouped under. Each epic belongs to one package. | — |
| Title | 定義済みの属性。 | _Epic name shown in the report._ |
| Description | 定義済みの属性。 | _One line on what the epic covers, shown under its title on the proposal._ |
| Price Adjustment | 定義済みの属性。 | _The amount the epic itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. An epic priced as a whole carries its price here and its stories 0. Blank is none._ |
| Single Package | 空文字列とき真。 | _True sells the epic as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. The stories keep their prices as internal bookkeeping; the epic price is their sum plus its PriceAdjustment._ |
| Image URL | 定義済みの属性。 | _A picture shown with the epic on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Package | 定義済みの属性。 | _The package this epic is sold as part of._ |
| Sort Order | 定義済みの属性。 | _Display order within the package._ |

<details open>
<summary>サンプルデータ</summary>

| Title | Description | Price Adjustment | Single Package | Image URL | Sort Order |
|---|---|---|---|---|---|
| The explainer page | What a reader can do on day one: see the cast and their links, add a fact, flip a rule and be told why something follows. | — | — | — | 1 |
| Making it your own | How an editor changes the people, places, facts and rules, keeps the changes and checks the answers agree. | — | — | — | 2 |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Feature** | A concrete capability within an epic. Stories point at a feature, and the feature routes them to a package. | — |
| Title | 定義済みの属性。 | _Feature name._ |
| ERB Epic | 定義済みの属性。 | _The epic this feature belongs to._ |
| ERB Package | 定義済みの属性。 | _The package this feature is delivered in; blank inherits the epic package._ |
| Sort Order | 定義済みの属性。 | _Display order within the epic._ |

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Effort Class** | Complexity bands a story is placed in. The weight multiplies acceptance criteria into units of work, so it moves the price. The most demanding band must be named G3. | — |
| Title | 定義済みの属性。 | _Band name such as Routine or Demanding._ |
| Complexity Weight | 定義済みの属性。 | _Multiplier applied per acceptance criterion. Must be non-zero for any band a story uses._ |
| Sort Order | 定義済みの属性。 | _Display order from easiest to hardest._ |

<details open>
<summary>サンプルデータ</summary>

| Title | Complexity Weight | Sort Order |
|---|---|---|
| Routine | 1 | 1 |
| Involved | 1.6 | 2 |
| Demanding | 2.5 | 3 |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Delivery Discipline** | How every quoted price divides across kinds of work. The client-visible shares must sum to 100. | — |
| Title | 定義済みの属性。 | _Discipline name._ |
| Share Percent | 定義済みの属性。 | _Percentage of every price attributed to this discipline._ |
| Description | 定義済みの属性。 | _What this discipline covers._ |
| Client Visible | 空文字列とき真。 | _False hides the discipline from the client-facing report and from the sum-to-100 check._ |
| Sort Order | 定義済みの属性。 | _Display order._ |

<details open>
<summary>サンプルデータ</summary>

| Title | Share Percent | Description | Client Visible | Sort Order |
|---|---|---|---|---|
| Build | 70 | Modelling and generation. | true | 1 |
| Assurance | 30 | Testing and acceptance. | true | 2 |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Build Phase** | The phases work is scheduled and priced in. Exactly one phase is the current bid. | — |
| Phase Number | 定義済みの属性。 | _Ordinal of this phase in the plan._ |
| Title | 定義済みの属性。 | _Phase name shown in the report._ |
| Description | 定義済みの属性。 | _One or two sentences on what the phase delivers, shown under its title on the proposal._ |
| Price Adjustment | 定義済みの属性。 | _The amount the phase itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. A phase priced as a whole carries its price here and its stories 0. Blank is none. Not QuotedPrice, which only suggests story prices._ |
| Single Package | 空文字列とき真。 | _True sells the phase as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. Its stories and epics keep their prices as internal bookkeeping._ |
| Image URL | 定義済みの属性。 | _A picture shown with the phase on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| Quoted Price | 定義済みの属性。 | _The price quoted for this phase, in the currency of the proposal._ |
| Duration Months | 定義済みの属性。 | _Planned duration in months._ |
| Phase Kind | 定義済みの属性。 | _fixed-price, time-and-materials or priced-option. Drives the commercial grouping._ |
| Is Current Bid | 空文字列とき真。 | _True for the single phase this document is asking for._ |

<details open>
<summary>サンプルデータ</summary>

| Phase Number | Title | Description | Price Adjustment | Single Package | Image URL | Quoted Price | Duration Months | Phase Kind | Is Current Bid |
|---|---|---|---|---|---|---|---|---|---|
| 1 | The first release | A working explainer for your ontology: readers see the town as a graph, add facts, switch rules on and off and see why each conclusion holds, and your editors keep the facts up to date in grids and Excel. Everything computes from one rulebook, so the answers on the page are always the answers of the rules. | — | — | — | — | — | fixed-price | true |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB User Story** | The atom of scope: one selectable piece of work, placed in a phase, an epic, a feature and an effort class. | — |
| Req ID | 定義済みの属性。 | _The requirement identifier shown to the client, for example ACC-01._ |
| Story Text | 定義済みの属性。 | _The story in the form: as a role I can do something so that outcome._ |
| Short Title | 定義済みの属性。 | _What the person gets, in a few words, the line the proposal leads with (for example "My wallet"). Blank shows the story text._ |
| Description | 定義済みの属性。 | _What the story gives, as the proposal tells it: a sentence or a short paragraph in plain words (Markdown). The story text stays the formal statement._ |
| Image URL | 定義済みの属性。 | _A picture shown with the story on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Build Phase | 定義済みの属性。 | _The phase this story is delivered in._ |
| ERB Epic | 定義済みの属性。 | _The epic this story sits under. Read directly, not inferred through the feature._ |
| ERB Feature | 定義済みの属性。 | _The feature this story implements._ |
| ERB Effort Class | 定義済みの属性。 | _The complexity band, chosen by what the work is._ |
| Depends on Story | 定義済みの属性。 | _A story that must exist before this one. Drives the scope cascade; must be acyclic._ |
| Needs New Rulebook Modelling | 空文字列とき真。 | _True when delivering this story requires new core modelling in the rulebook._ |
| Spike Coverage Percent | 定義済みの属性。 | _How much of this story was prototyped before the bid, as a percentage._ |
| Rulebook Gap Note | 定義済みの属性。 | _The note shown when the story needs new modelling._ |
| Roadblock | 定義済みの属性。 | _When set, the story is waiting on someone outside the build._ |
| Is in Scope | 空文字列とき真。 | _False when the customer left this story out of the scope they picked (the feature menu, the report scope selector). Blank counts as in scope. Deselecting a story must deselect everything that depends on it._ |
| ERB Role | 定義済みの属性。 | _The ERBRoles id of the persona this story serves. The proposal menu groups stories Role, then Epic. A plain id rather than a relationship, so Delivery works with Security off._ |
| Price | 定義済みの属性。 | _The final price of this story, in the currency of the proposal. A stored number, never derived: an estimate may suggest it, and once it is written here it is the price._ |
| Priority | 定義済みの属性。 | _Order of importance, 1 first. The proposal menu lists stories in this order within an epic._ |
| Is Offered | 空文字列とき真。 | _False keeps the story off the proposal menu. Blank counts as offered._ |
| Is Included by Default | 空文字列とき真。 | _True ticks the story when a prospect first opens the proposal (its prerequisites come with it)._ |
| Is Required | 空文字列とき真。 | _True makes the story part of the base every pick must include: the prospect cannot untick it, and its prerequisites are required with it. Blank counts as optional._ |

<details open>
<summary>サンプルデータ</summary>

| Req ID | Story Text | Short Title | Description | Image URL | Needs New Rulebook Modelling | Spike Coverage Percent | Rulebook Gap Note | Roadblock | Is in Scope | ERB Role | Price | Priority | Is Offered | Is Included by Default | Is Required |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| US-001 | As a Reader, I can see the people, places and classes as a graph with their links, so that I understand who is related to whom. | See the town as a graph | The first thing a reader sees: every person and place with a portrait, and the stated facts drawn as links between them. | — | — | — | — | — | false | customer | 200 | 1 | true | true | true |
| US-002 | As a Reader, I can state a new fact, so that I see what follows from it. | Add a fact and watch it ripple | A small form to say something new about the cast; the graph updates and anything newly concluded is marked as concluded. | — | — | — | — | — | false | customer | 200 | 2 | true | true | false |
| US-003 | As a Reader, I can switch each rule on or off, so that I see what each rule contributes. | Switch the rules on and off | One switch per rule. Turning one off removes what only it concluded; turning it on brings it back. | — | — | — | — | — | false | customer | 200 | 3 | true | true | true |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Acceptance Criterion** | What is being committed to for a story, one testable statement per row. The unit of pricing and the acceptance ledger. | — |
| ERB User Story | 定義済みの属性。 | _The story this criterion belongs to._ |
| Criterion | 定義済みの属性。 | _The testable statement._ |
| Sort Order | 定義済みの属性。 | _The order criteria are read in._ |
| Depends on Criterion | 定義済みの属性。 | _A criterion that must pass before this one is meaningful._ |
| Is Accepted | 空文字列とき真。 | _True once the client has accepted this criterion as met._ |
| Accepted At | 定義済みの属性。 | _When IsAccepted was last set true. Cleared when the acceptance is withdrawn._ |
| Accepted by | 定義済みの属性。 | _Who accepted it: an email address or a name. Blank when the editor does not know._ |

<details open>
<summary>サンプルデータ</summary>

| Criterion | Sort Order | Is Accepted | Accepted At | Accepted by |
|---|---|---|---|---|
| Every person and place in the cast appears as a node with a portrait or a label. | 1 | false | — | — |
| Each stated fact is drawn as a labelled link between its two nodes. | 2 | false | — | — |
| The graph fits and is readable on a phone screen 360px wide. | 3 | false | — | — |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Proposal Section** | Your own prose for the proposal, keyed by section. A meta table that drives the document only. | — |
| Section Key | 定義済みの属性。 | _Which section this targets, for example what-this-is or cost-curve._ |
| Title | 定義済みの属性。 | _Heading override; blank keeps the shipped heading._ |
| Body | 定義済みの属性。 | _The prose. Supports **bold**, *italic* and {placeholder} facts._ |
| Mode | 定義済みの属性。 | _replace, append or prepend; default append._ |
| Sort Order | 定義済みの属性。 | _Order within a section key._ |
| Client Visible | 空文字列とき真。 | _False hides this row from the client-facing document._ |

<details open>
<summary>サンプルデータ</summary>

| Section Key | Title | Body | Mode | Sort Order | Client Visible |
|---|---|---|---|---|---|
| masthead | The South Park Ontology Explainer | — | — | 1 | true |
| thesis | An ontology people can poke, and be told why | A page where readers add a fact, flip a rule and see exactly what follows and why, backed by editing tools for the people who keep it current. You pick from {{stories}} stories; your pick comes to {{total}}. | — | 2 | true |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Status Snapshot** | The delivery status at one moment, appended whenever acceptance or scope changes, so progress over time is a list of rows (a burn-up), not git archaeology. Counts cover the in-scope stories only. | — |
| Taken At | 定義済みの属性。 | _When this status was recorded._ |
| ERB Build Phase | 定義済みの属性。 | _The phase that was the current bid when the snapshot was taken._ |
| Stories in Scope | 定義済みの属性。 | _How many stories were in scope._ |
| Criteria Total | 定義済みの属性。 | _Acceptance criteria across the in-scope stories._ |
| Criteria Accepted | 定義済みの属性。 | _Of those, how many were accepted._ |
| Units Total | 定義済みの属性。 | _Units of work in scope: criteria times their story effort weight._ |
| Units Accepted | 定義済みの属性。 | _Units of work accepted._ |
| Accepted Percent | 定義済みの属性。 | _UnitsAccepted as a percentage of UnitsTotal, 0 to 100._ |
| Note | 定義済みの属性。 | _What changed, for example criterion acc-01-a accepted._ |

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Story Dependency** | One row per prerequisite: the story cannot be delivered without the one it depends on. A story may need several. Together with ERBUserStories.DependsOnStory these edges must stay acyclic; picking a story brings every prerequisite, dropping one takes every dependent. | — |
| ERB User Story | 定義済みの属性。 | _The story that has the prerequisite._ |
| Depends on Story | 定義済みの属性。 | _The story it needs first._ |
| Note | 定義済みの属性。 | _Why the dependency exists, when it is not obvious._ |

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Proposal Line** | Proposal lines beyond the stories: a deliverable we build, a service, a licence, maintenance, or a third party cost passed through at cost. Every amount is a stored number. The build total of a pick is its stories plus its one-time build lines; a percent line is a percent of that build total, worked out at pick time. | — |
| Title | 定義済みの属性。 | _The line as the customer reads it._ |
| Description | 定義済みの属性。 | _What it covers._ |
| Kind | 定義済みの属性。 | _build (a deliverable we build: counts toward the build total), service (time-based work such as lab or field-trial support), license, maintenance, pass-through (a third party cost charged at cost: never discounted, shown apart from our price) or other._ |
| Basis | 定義済みの属性。 | _fixed (Amount), percent (Percent of the picked build total: stories plus one-time build lines) or hourly (Hours times HourlyRate)._ |
| Amount | 定義済みの属性。 | _The amount of a fixed line._ |
| Percent | 定義済みの属性。 | _The percent of a percent line, 0 to 100._ |
| Hours | 定義済みの属性。 | _The hours of an hourly line._ |
| Hourly Rate | 定義済みの属性。 | _The rate of an hourly line._ |
| Recurrence | 定義済みの属性。 | _one-time, monthly or yearly._ |
| Yearly Amount | 定義済みの属性。 | _For a monthly line: what it costs paid a year at a time (500 for a 50 a month line). Set, the customer chooses to pay monthly or yearly; blank, monthly only._ |
| Is Optional | 空文字列とき真。 | _True lets the customer leave the line out._ |
| Is Included by Default | 空文字列とき真。 | _For an optional line: true ticks it when the proposal first opens._ |
| Is Estimate | 空文字列とき真。 | _True when Amount is our estimate of a price someone else sets (a licence, lab fees): shown as an estimate until their quote replaces it._ |
| Line Group | 定義済みの属性。 | _The heading the line is listed under on the menu, such as Getting to the field or Third-party costs. Blank lists it under its kind._ |
| Sort Order | 定義済みの属性。 | _Display order._ |

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Discount Tier** | Volume discount tiers. When the discountable total of a pick (every one-time line and story that is not pass-through) reaches MinimumAmount, Percent comes off it; the highest tier reached applies. Recurring and pass-through amounts are never discounted. | — |
| Title | 定義済みの属性。 | _The tier as the customer reads it._ |
| Minimum Amount | 定義済みの属性。 | _The discountable total at which the tier starts._ |
| Percent | 定義済みの属性。 | _The discount, 0 to 100._ |
| Sort Order | 定義済みの属性。 | _Display order._ |

## 2 ファクトタイプ

- **firing kind**は**rule**をちょうど 1 件参照します
- **thing**は**portrait**を 1 件参照できます
- **portrait aliase**は**portrait**をちょうど 1 件参照します
- **property**は**thing**を 1 件参照できます
- **property axiom**は**firing kind**をちょうど 1 件参照します
- **property axiom**は**property**をちょうど 1 件参照します
- **statement**は**graph**をちょうど 1 件参照します
- **statement**は**thing**をちょうど 1 件参照します
- **statement**は**property**をちょうど 1 件参照します
- **firing**は**firing kind**をちょうど 1 件参照します
- **firing**は**rule**をちょうど 1 件参照します
- **firing**は**statement**をちょうど 1 件参照します
- **disjoint check**は**graph**をちょうど 1 件参照します
- **disjoint check**は**rule**をちょうど 1 件参照します
- **disjoint check**は**statement**をちょうど 1 件参照します
- **scenario**は**graph**をちょうど 1 件参照します
- **scenario fact change**は**scenario**をちょうど 1 件参照します
- **scenario fact change**は**thing**をちょうど 1 件参照します
- **scenario fact change**は**property**をちょうど 1 件参照します
- **scenario rule setting**は**scenario**をちょうど 1 件参照します
- **scenario rule setting**は**rule**をちょうど 1 件参照します
- **ERB table**は**ERB table**を 1 件参照できます
- **ERB field**は**ERB table**を 1 件参照できます
- **ERB user**は**ERB role**を 1 件参照できます
- **ERB role table permission**は**ERB role**を 1 件参照できます
- **ERB role table permission**は**ERB table**を 1 件参照できます
- **ERB role field permission**は**ERB role**を 1 件参照できます
- **ERB role field permission**は**ERB field**を 1 件参照できます
- **ERB package**は**ERB build phase**を 1 件参照できます
- **ERB epic**は**ERB package**を 1 件参照できます
- **ERB feature**は**ERB epic**を 1 件参照できます
- **ERB feature**は**ERB package**を 1 件参照できます
- **ERB user story**は**ERB build phase**を 1 件参照できます
- **ERB user story**は**ERB epic**を 1 件参照できます
- **ERB user story**は**ERB feature**を 1 件参照できます
- **ERB user story**は**ERB effort class**を 1 件参照できます
- **ERB user story**は**ERB user story**を 1 件参照できます
- **ERB acceptance criterion**は**ERB user story**を 1 件参照できます
- **ERB acceptance criterion**は**ERB acceptance criterion**を 1 件参照できます
- **ERB status snapshot**は**ERB build phase**を 1 件参照できます
- **ERB story dependency**は**ERB user story**を 1 件参照できます

## 3 運用ルール

_運用ルールは、ビジネスが**義務付ける**こと、**禁止する**こと、
**推奨する**ことを述べます。構造ルールは必須フィールドと外部キーから、
意味ルールは Constraints テーブルから得られ、いずれもルールブックが既に計算する
ブール値に基づきます(下の定義ルールで DR-N として相互参照)。_

### 構造的制約(スキーマ由来)

- graphは label、literal quote、literal type marker、built in source text、user source text、およびno conclusions text を持た**なければなりません**。
- ruleは label、explanation、およびsort order を持た、かつ 「Enabled」であるかどうかを記録し**なければなりません**。
- firing kindは「rule」をちょうど 1 件参照し**なければなりません**。
- firing kindは wordingおよびsort order を持た**なければなりません**。
- thingは label、kind、およびsort order を持た**なければなりません**。
- portraitは display name、page、image、crop、width、height、およびsort order を持た**なければなりません**。
- portrait aliaseは「portrait」をちょうど 1 件参照し**なければなりません**。
- propertyは label、property kind、およびsort order を持た、かつ 「User Addable」であるかどうか、「One Current Value」を持つかどうか、および「Symmetric」であるかどうかを記録し**なければなりません**。
- property axiomは、kindとして「firing kind」をちょうど 1 件参照し**なければなりません**。
- property axiomは「property」をちょうど 1 件参照し**なければなりません**。
- property axiomは、firstとして「property」をちょうど 1 件参照し**なければなりません**。
- statementは「graph」をちょうど 1 件参照し**なければなりません**。
- statementは、subjectとして「thing」をちょうど 1 件参照し**なければなりません**。
- statementは「property」をちょうど 1 件参照し**なければなりません**。
- statementは activation seqおよびsort order を持た、かつ 「Listed」であるかどうか、「Built in」であるかどうか、「Detail」であるかどうか、および「Stated」であるかどうかを記録し**なければなりません**。
- firingは、kindとして「firing kind」をちょうど 1 件参照し**なければなりません**。
- firingは「rule」をちょうど 1 件参照し**なければなりません**。
- firingは、targetとして「statement」をちょうど 1 件参照し**なければなりません**。
- firingは、firstとして「statement」をちょうど 1 件参照し**なければなりません**。
- disjoint checkは「graph」をちょうど 1 件参照し**なければなりません**。
- disjoint checkは「rule」をちょうど 1 件参照し**なければなりません**。
- disjoint checkは、firstとして「statement」をちょうど 1 件参照し**なければなりません**。
- disjoint checkは、secondとして「statement」をちょうど 1 件参照し**なければなりません**。
- scenarioは「graph」をちょうど 1 件参照し**なければなりません**。
- scenarioは label、sort order、button group、およびfact baseline を持た、かつ 「Primary」であるかどうか、「Clears Selection」であるかどうか、および「Clears Form Message」であるかどうかを記録し**なければなりません**。
- scenario fact changeは「scenario」をちょうど 1 件参照し**なければなりません**。
- scenario fact changeは、subjectとして「thing」をちょうど 1 件参照し**なければなりません**。
- scenario fact changeは「property」をちょうど 1 件参照し**なければなりません**。
- scenario fact changeは actionおよびsort order を持た、かつ 「Adds to List」であるかどうかを記録し**なければなりません**。
- scenario rule settingは「scenario」をちょうど 1 件参照し**なければなりません**。
- scenario rule settingは「rule」をちょうど 1 件参照し**なければなりません**。
- scenario rule settingは 「Enabled」であるかどうかを記録し**なければなりません**。
- node layoutは layout、node key、x、およびy を持た**なければなりません**。
- layout slotは sort order、x、およびy を持た**なければなりません**。
- page textは text を持た**なければなりません**。
- engineは label、substrate、description、およびsort order を持た、かつ 「Default」であるかどうかを記録し**なければなりません**。
- rulebook toolは label、adds、sort order、およびform を持た**なければなりません**。

## 4 定義ルール

_すべての文はビジネスドメインの真実を表し、手続きでも命令でもありません。
一方向の必要条件を同値と取り違えないよう、「〜の場合に限り」を用います。
**⚠︎ 機械的** マークは、決定的な文言が忠実ながらぎこちないルールを示します —
任意の書き直しの合図であり、欠陥ではありません。_

| ID | 宣言的ルール |
|----|------------------|
| **DR-1 Name** | graphの「name」は label と同じです。 |
| **DR-2 Count of Stated Facts** | graphの「count of stated facts」は graphに関連する「statements」全体での「in effect unit」の合計 です。 |
| **DR-3 Count of Conclusions** | graphの「count of conclusions」は graphに関連する「statements」全体での「conclusion unit」の合計 です。 |
| **DR-4 Count of Violations** | graphの「count of violations」は graphに関連する「disjoint checks」全体での「violation unit」の合計 です。 |
| **DR-5 Is Consistent** | count of violations が 0 である場合、graphは「Consistent」と見なされます。 |
| **DR-6 Conclusions Message** | Graphの「conclusions message」は、次の優先順位で決まります:<br>1. count of conclusions が 0 である場合は no conclusions text;<br>2. それ以外の場合は 空文字列。 |
| **DR-7 Count of Facts to Add** | graphの「count of facts to add」は graphに関連する「statements」全体での「listed off unit」の合計 です。 |
| **DR-8 Has Facts to Add** | count of facts to add が 0 より大きい場合、graphは「Facts to Add」を持つと見なされます。 |
| **DR-9 Next Fact Sort Order** | graphの「next fact sort order」は graphの「statements」のうち「Listed Off Unit」であるものについての「sort order」の最小値 です。 |
| **DR-10 Max Activation Seq** | graphの「max activation seq」は graphに関連する「statements」全体での「activation seq」の最大値 です。 |
| **DR-11 Next Activation Seq** | graphの「next activation seq」は max activation seq たす 1 として計算されます。 |
| **DR-12 Max Listed Sort Order** | graphの「max listed sort order」は graphの「statements」のうち「Listed Unit」であるものについての「sort order」の最大値 です。 |
| **DR-13 Next Listed Sort Order** | graphの「next listed sort order」は max listed sort order たす 1 として計算されます。 |
| **DR-14 Max Sort Order** | graphの「max sort order」は graphに関連する「statements」全体での「sort order」の最大値 です。 |
| **DR-15 Next Candidate Sort Order** | graphの「next candidate sort order」は max sort order たす 1 として計算されます。 |
| **DR-16 Name** | ruleの「name」は label と同じです。 |
| **DR-17 Count of Firings** | ruleの「count of firings」は ruleに関連する「firings」全体での「fired unit」の合計 です。 |
| **DR-18 Name** | firing kindの「name」は wording と同じです。 |
| **DR-19 Rule Enabled** | firing kindの「rule enabled」は、リンクされた「rule」が「Enabled」であるとき真になります。 |
| **DR-20 Portrait Name** | thingの「portrait name」は、リンクされた「portrait」の「display name」です。 |
| **DR-21 Portrait Page** | thingの「portrait page」— リンクされた「portrait」から取得されます。 |
| **DR-22 Portrait Image** | thingの「portrait image」— リンクされた「portrait」から取得されます。 |
| **DR-23 Portrait Crop** | thingの「portrait crop」— リンクされた「portrait」から取得されます。 |
| **DR-24 Portrait Width** | thingの「portrait width」— リンクされた「portrait」から取得されます。 |
| **DR-25 Portrait Height** | thingの「portrait height」— リンクされた「portrait」から取得されます。 |
| **DR-26 Name** | thingの「name」は label と同じです。 |
| **DR-27 Node Key** | thingの「node key」は thing ID と同じです。 |
| **DR-28 Count of Children** | thingの「count of children」は thingに関連する「statements」全体での「parent unit」の合計 です。 |
| **DR-29 Count of Grandchildren** | thingの「count of grandchildren」は thingに関連する「statements」全体での「grandparent unit」の合計 です。 |
| **DR-30 Count As Place** | thingの「count as place」は thingに関連する「statements」全体での「place unit」の合計 です。 |
| **DR-31 Count As Subject** | thingの「count as subject」は thingに関連する「statements」全体での「holds unit」の合計 です。 |
| **DR-32 Count As Object** | thingの「count as object」は thingに関連する「statements」全体での「holds unit」の合計 です。 |
| **DR-33 Is in Graph** | 次のいずれかが成り立つ: count as subject が 0 より大きいまたはcount as object が 0 より大きい場合、thingは「In Graph」と見なされます。 |
| **DR-34 Node Kind** | Thingの「node kind」は、次の優先順位で決まります:<br>1. kind が空である場合は 空文字列;<br>2. kind が 「class」 である場合は 「class」;<br>3. count as place が 0 より大きい場合は 「place」;<br>4. それ以外の場合は 「person」。 |
| **DR-35 Name** | portraitの「name」は display name と同じです。 |
| **DR-36 Name** | portrait aliaseの「name」は portrait alias ID と同じです。 |
| **DR-37 Name** | propertyの「name」は label と同じです。 |
| **DR-38 Name** | property axiomの「name」は property axiom ID と同じです。 |
| **DR-39 Subject Label** | statementの「subject label」— リンクされた「subject」から取得されます。 |
| **DR-40 Property Label** | statementの「property label」— リンクされた「property」から取得されます。 |
| **DR-41 Object Label** | statementの「object label」— リンクされた「object thing」から取得されます。 |
| **DR-42 Property Datatype** | statementの「property datatype」— リンクされた「property」から取得されます。 |
| **DR-43 Property Has One Current Value** | statementの「property has one current value」は、リンクされた「property」が「One Current Value」を持つとき真になります。 |
| **DR-44 Property Domain Class** | statementの「property domain class」— リンクされた「property」から取得されます。 |
| **DR-45 Property Range Class** | statementの「property range class」— リンクされた「property」から取得されます。 |
| **DR-46 Literal Quote** | statementの「literal quote」— リンクされた「graph」から取得されます。 |
| **DR-47 Literal Type Marker** | statementの「literal type marker」— リンクされた「graph」から取得されます。 |
| **DR-48 Built in Source Text** | statementの「built in source text」— リンクされた「graph」から取得されます。 |
| **DR-49 User Source Text** | statementの「user source text」— リンクされた「graph」から取得されます。 |
| **DR-50 Next Fact Sort Order** | statementの「next fact sort order」— リンクされた「graph」から取得されます。 |
| **DR-51 Is Literal** | object thing が空である場合、statementは「Literal」と見なされます。 |
| **DR-52 Object Text** | Statementの「object text」は、次の優先順位で決まります:<br>1. object thing が空である場合は object value;<br>2. それ以外の場合は object label。 |
| **DR-53 Name** | statementの「name」は subject label、続いて 空白 1 つ、続いて property label、続いて 空白 1 つ、続いて object text として計算されます。 |
| **DR-54 Words** | statementの「words」は subject label、続いて 空白 1 つ、続いて property label、続いて 空白 1 つ、続いて object thing が空である場合は literal quote、続いて object value、続いて literal quote、続いて literal type marker、続いて property datatype、それ以外の場合は object label として計算されます。 ⚠︎ 機械的 <!-- rulespeak:reword --> |
| **DR-55 Source** | Statementの「source」は、次の優先順位で決まります:<br>1. フラグ「built in」が設定されている場合は built in source text;<br>2. それ以外の場合は user source text。 |
| **DR-56 Subject Property Key** | statementの「subject property key」は subject、続いて 「|」、続いて property として計算されます。 |
| **DR-57 Latest Sibling Activation Seq** | statementの「latest sibling activation seq」は statementに関連する「statements」全体での「activation seq」の最大値 です。 |
| **DR-58 Is in Effect When Stated** | 次のすべてが成り立つ: activation seq が 0 より大きいおよび次のいずれかが成り立つ: フラグ「property has one current value」が設定されていないまたはactivation seq が latest sibling activation seq である場合、statementは「In Effect When Stated」と見なされます。 |
| **DR-59 Is in Effect** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよび次のいずれかが成り立つ: フラグ「property has one current value」が設定されていないまたはactivation seq が latest sibling activation seq である場合、statementは「In Effect」と見なされます。 |
| **DR-60 Listed Unit** | Statementの「listed unit」は、次の優先順位で決まります:<br>1. フラグ「listed」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-61 In Effect Unit** | Statementの「in effect unit」は、次の優先順位で決まります:<br>1. フラグ「in effect」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-62 Listed Off Unit** | Statementの「listed off unit」は、次の優先順位で決まります:<br>1. 次のすべてが成り立つ: フラグ「listed」が設定されているおよびフラグ「in effect」が設定されていない場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-63 Is Next to Add** | 次のすべてが成り立つ: listed off unit が 1 であるおよびsort order が next fact sort order である場合、statementは「Next to Add」と見なされます。 |
| **DR-64 Count of Inverse Firings** | statementの「count of inverse firings」は statementに関連する「firings」全体での「inverse fired unit」の合計 です。 |
| **DR-65 Count of Symmetric Firings** | statementの「count of symmetric firings」は statementに関連する「firings」全体での「symmetric fired unit」の合計 です。 |
| **DR-66 Holds Before Chain** | is in effect、count of inverse firings が 0 より大きい、およびcount of symmetric firings が 0 より大きい の ORおよび真 の IF場合、statementは「Before Chain」を満たすと見なされます。 |
| **DR-67 Count of Chain Firings** | statementの「count of chain firings」は statementに関連する「firings」全体での「chain fired unit」の合計 です。 |
| **DR-68 Holds Before Typing** | holds before chainおよびcount of chain firings が 0 より大きい の ORおよび真 の IF場合、statementは「Before Typing」を満たすと見なされます。 |
| **DR-69 Count of Type Firings** | statementの「count of type firings」は statementに関連する「firings」全体での「type fired unit」の合計 です。 |
| **DR-70 Holds** | holds before typingおよびcount of type firings が 0 より大きい の ORおよび真 の IF場合、statementは「」を満たすと見なされます。 |
| **DR-71 Is Conclusion** | holdsおよびフラグ「in effect」が設定されていない の ANDおよび真 の IF場合、statementは「Conclusion」と見なされます。 |
| **DR-72 Holds Unit** | Statementの「holds unit」は、次の優先順位で決まります:<br>1. フラグ「holds」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-73 Conclusion Unit** | Statementの「conclusion unit」は、次の優先順位で決まります:<br>1. フラグ「conclusion」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-74 Parent Unit** | Statementの「parent unit」は、次の優先順位で決まります:<br>1. 次のすべてが成り立つ: フラグ「holds」が設定されているおよびproperty が 「isParentOf」 である場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-75 Grandparent Unit** | Statementの「grandparent unit」は、次の優先順位で決まります:<br>1. 次のすべてが成り立つ: フラグ「holds」が設定されているおよびproperty が 「isGrandparentOf」 である場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-76 Place Unit** | Statementの「place unit」は、次の優先順位で決まります:<br>1. 次のすべてが成り立つ: フラグ「holds」が設定されているおよびproperty が 「attends」 である場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-77 First Pre Chain Order Key** | statementの「first pre chain order key」は statementの「firings」のうち「Pre Chain Fired Unit」であるものについての「pre chain order key」の最小値 です。 |
| **DR-78 Snap Position** | Statementの「snap position」は、次の優先順位で決まります:<br>1. フラグ「in effect」が設定されている場合は sort order;<br>2. フラグ「holds before chain」が設定されている場合は 100000 たす first pre chain order key;<br>3. それ以外の場合は 0。 |
| **DR-79 First Fired Order Key** | statementの「first fired order key」は statementの「firings」のうち「Fired Unit」であるものについての「order key」の最小値 です。 |
| **DR-80 Count of Chosen Firings** | statementの「count of chosen firings」は statementに関連する「firings」全体での「chosen unit」の合計 です。 |
| **DR-81 Subject Node Key** | statementの「subject node key」は subject と同じです。 |
| **DR-82 Object Node Key** | Statementの「object node key」は、次の優先順位で決まります:<br>1. object thing が空である場合は 「literal|」、続いて object value、続いて 「|」、続いて property datatype;<br>2. それ以外の場合は object thing。 |
| **DR-83 Subject Node Kind** | statementの「subject node kind」— リンクされた「subject」から取得されます。 |
| **DR-84 Object Thing Node Kind** | statementの「object thing node kind」— リンクされた「object thing」から取得されます。 |
| **DR-85 Object Node Kind** | Statementの「object node kind」は、次の優先順位で決まります:<br>1. object thing が空である場合は 「value」;<br>2. それ以外の場合は object thing node kind。 |
| **DR-86 Object Value Node Label** | statementの「object value node label」— リンクされた「property」から取得されます。 |
| **DR-87 Count of Violations As First** | statementの「count of violations as first」は statementに関連する「disjoint checks」全体での「violation unit」の合計 です。 |
| **DR-88 Count of Violations As Second** | statementの「count of violations as second」は statementに関連する「disjoint checks」全体での「violation unit」の合計 です。 |
| **DR-89 Is in Contradiction** | 次のいずれかが成り立つ: count of violations as first が 0 より大きいまたはcount of violations as second が 0 より大きい場合、statementは「In Contradiction」と見なされます。 |
| **DR-90 Rule Enabled** | firingの「rule enabled」は、リンクされた「rule」が「Enabled」であるとき真になります。 |
| **DR-91 Kind Wording** | firingの「kind wording」— リンクされた「kind」から取得されます。 |
| **DR-92 Kind Sort Order** | firingの「kind sort order」— リンクされた「kind」から取得されます。 |
| **DR-93 Target Name** | firingの「target name」— リンクされた「target」から取得されます。 |
| **DR-94 Target Subject Label** | firingの「target subject label」— リンクされた「target」から取得されます。 |
| **DR-95 Target Property Label** | firingの「target property label」— リンクされた「target」から取得されます。 |
| **DR-96 Target Object Text** | firingの「target object text」— リンクされた「target」から取得されます。 |
| **DR-97 Target is Conclusion** | firingの「target is conclusion」は、リンクされた「target」が「Conclusion」であるとき真になります。 |
| **DR-98 Target Subject Node Key** | firingの「target subject node key」— リンクされた「target」から取得されます。 |
| **DR-99 Target Object Node Key** | firingの「target object node key」— リンクされた「target」から取得されます。 |
| **DR-100 Target First Fired Order Key** | firingの「target first fired order key」— リンクされた「target」から取得されます。 |
| **DR-101 First Words** | firingの「first words」— リンクされた「first」から取得されます。 |
| **DR-102 Second Words** | firingの「second words」— リンクされた「second」から取得されます。 |
| **DR-103 First is in Effect** | firingの「first is in effect」は、リンクされた「first」が「In Effect」であるとき真になります。 |
| **DR-104 First Holds Before Chain** | firingの「first holds before chain」は、リンクされた「first」が「Holds Before Chain」であるとき真になります。 |
| **DR-105 Second Holds Before Chain** | firingの「second holds before chain」は、リンクされた「second」が「Holds Before Chain」であるとき真になります。 |
| **DR-106 First Holds Before Typing** | firingの「first holds before typing」は、リンクされた「first」が「Holds Before Typing」であるとき真になります。 |
| **DR-107 First Property** | firingの「first property」— リンクされた「first」から取得されます。 |
| **DR-108 First Property Domain Class** | firingの「first property domain class」— リンクされた「first」から取得されます。 |
| **DR-109 First Property Range Class** | firingの「first property range class」— リンクされた「first」から取得されます。 |
| **DR-110 First Sort Order** | firingの「first sort order」— リンクされた「first」から取得されます。 |
| **DR-111 Second is in Effect** | firingの「second is in effect」は、リンクされた「second」が「In Effect」であるとき真になります。 |
| **DR-112 First Snap Position** | firingの「first snap position」— リンクされた「first」から取得されます。 |
| **DR-113 Second Snap Position** | firingの「second snap position」— リンクされた「second」から取得されます。 |
| **DR-114 Inverse Fired Unit** | Firingの「inverse fired unit」は、次の優先順位で決まります:<br>1. 次のすべてが成り立つ: フラグ「rule enabled」が設定されている、kind が 「inverse」 である、およびフラグ「first is in effect」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-115 Symmetric Fired Unit** | Firingの「symmetric fired unit」は、次の優先順位で決まります:<br>1. 次のすべてが成り立つ: フラグ「rule enabled」が設定されている、kind が 「symmetric」 である、およびフラグ「first is in effect」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-116 Chain Fired Unit** | Firingの「chain fired unit」は、次の優先順位で決まります:<br>1. 次のすべてが成り立つ: フラグ「rule enabled」が設定されている、kind が 「chain」 である、フラグ「first holds before chain」が設定されている、およびフラグ「second holds before chain」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-117 Type Fired Unit** | Firingの「type fired unit」は、次の優先順位で決まります:<br>1. 次のすべてが成り立つ: フラグ「rule enabled」が設定されている、次のいずれかが成り立つ: kind が 「domain」 であるまたはkind が 「range」 である、およびフラグ「first holds before typing」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-118 Fired Unit** | firingの「fired unit」は inverse fired unit たす symmetric fired unit たす chain fired unit たす type fired unit として計算されます。 |
| **DR-119 Pre Chain Fired Unit** | firingの「pre chain fired unit」は inverse fired unit たす symmetric fired unit として計算されます。 |
| **DR-120 Pre Chain Order Key** | firingの「pre chain order key」は first sort order かける 10 たす kind sort order として計算されます。 |
| **DR-121 Round** | Firingの「round」は、次の優先順位で決まります:<br>1. 次のすべてが成り立つ: kind が 「chain」 であるおよび次のすべてが成り立つ: フラグ「first is in effect」が設定されているおよびフラグ「second is in effect」が設定されているということはない場合は 2;<br>2. それ以外の場合は 1。 |
| **DR-122 Order Key** | firingの「order key」は round かける 1000000000000000 たす first snap position かける 100000000 たす kind sort order かける 10000000 たす second が空である場合は 0、それ以外の場合は second snap position として計算されます。 |
| **DR-123 Is Chosen** | 次のすべてが成り立つ: fired unit が 1 である、フラグ「target is conclusion」が設定されている、およびorder key が target first fired order key である場合、firingは「Chosen」と見なされます。 |
| **DR-124 Chosen Unit** | Firingの「chosen unit」は、次の優先順位で決まります:<br>1. フラグ「chosen」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-125 Card Text** | Firingの「card text」は、次の優先順位で決まります:<br>1. フラグ「chosen」が設定されている場合は 「Worked out by the 」、続いて kind wording、続いて 「 from “」、続いて first words、続いて 「”」、続いて kind が 「chain」 である場合は 「 and “」、続いて second words、続いて 「”」、それ以外の場合は kind が 「domain」 である場合は 「 and “」、続いて first property、続いて 「 has domain 」、続いて first property domain class、続いて 「”」、それ以外の場合は 「 and “」、続いて first property、続いて 「 has range 」、続いて first property range class、続いて 「”」、続いて ピリオド;<br>2. それ以外の場合は 空文字列。 ⚠︎ 機械的 <!-- rulespeak:reword --> |
| **DR-126 Name** | firingの「name」は firing ID と同じです。 |
| **DR-127 Rule Enabled** | disjoint checkの「rule enabled」は、リンクされた「rule」が「Enabled」であるとき真になります。 |
| **DR-128 First Holds** | disjoint checkの「first holds」は、リンクされた「first」が「Holds」であるとき真になります。 |
| **DR-129 Second Holds** | disjoint checkの「second holds」は、リンクされた「second」が「Holds」であるとき真になります。 |
| **DR-130 Subject Label** | disjoint checkの「subject label」— リンクされた「first」から取得されます。 |
| **DR-131 Object Label** | disjoint checkの「object label」— リンクされた「first」から取得されます。 |
| **DR-132 Violation Unit** | Disjoint checkの「violation unit」は、次の優先順位で決まります:<br>1. 次のすべてが成り立つ: フラグ「rule enabled」が設定されている、フラグ「first holds」が設定されている、およびフラグ「second holds」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-133 Alarm Text** | Disjoint checkの「alarm text」は、次の優先順位で決まります:<br>1. violation unit が 1 である場合は 「Contradiction found. 」、続いて subject label、続いて 「 is recorded as both parent and spouse of 」、続いて object label、続いて 「. Check those facts and the selected disjoint rule.」;<br>2. それ以外の場合は 空文字列。 |
| **DR-134 Name** | disjoint checkの「name」は disjoint check ID と同じです。 |
| **DR-135 Name** | scenarioの「name」は label と同じです。 |
| **DR-136 Graph Has Facts to Add** | scenarioの「graph has facts to add」は、リンクされた「graph」が「Facts to Add」を持つとき真になります。 |
| **DR-137 Is Available** | 次のいずれかが成り立つ: fact baseline が 「next」 でないまたはフラグ「graph has facts to add」が設定されている場合、scenarioは「Available」と見なされます。 |
| **DR-138 Name** | scenario fact changeの「name」は scenario fact change ID と同じです。 |
| **DR-139 Name** | scenario rule settingの「name」は scenario rule setting ID と同じです。 |
| **DR-140 Name** | node layoutの「name」は node layout ID と同じです。 |
| **DR-141 Name** | layout slotの「name」は layout slot ID と同じです。 |
| **DR-142 Name** | page textの「name」は page text ID と同じです。 |
| **DR-143 Name** | engineの「name」は label と同じです。 |
| **DR-144 Name** | rulebook toolの「name」は label と同じです。 |

## 5 スキーマへのトレーサビリティ

_式の列は ドキュメント 記法によるルールの定義です —
ルールブックが保持するのと同じロジックを、ビジネス読者向けに記したものです。_

| スキーマ要素 | 種別 | 式 |
|----------------|------|------------|
| **Graphs.Name** | 数式 | `Label` |
| **Graphs.CountOfStatedFacts** | 集計 | `Sum(Statements.InEffectUnit via Graph)` |
| **Graphs.CountOfConclusions** | 集計 | `Sum(Statements.ConclusionUnit via Graph)` |
| **Graphs.CountOfViolations** | 集計 | `Sum(DisjointChecks.ViolationUnit via Graph)` |
| **Graphs.IsConsistent** | 数式 | `CountOfViolations = 0` |
| **Graphs.ConclusionsMessage** | 数式 | `If(CountOfConclusions = 0, NoConclusionsText, "")` |
| **Graphs.CountOfFactsToAdd** | 集計 | `Sum(Statements.ListedOffUnit via Graph)` |
| **Graphs.HasFactsToAdd** | 数式 | `CountOfFactsToAdd > 0` |
| **Graphs.NextFactSortOrder** | 集計 | `Min(Statements.SortOrder via Graph)` |
| **Graphs.MaxActivationSeq** | 集計 | `Max(Statements.ActivationSeq via Graph)` |
| **Graphs.NextActivationSeq** | 数式 | `MaxActivationSeq + 1` |
| **Graphs.MaxListedSortOrder** | 集計 | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextListedSortOrder** | 数式 | `MaxListedSortOrder + 1` |
| **Graphs.MaxSortOrder** | 集計 | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextCandidateSortOrder** | 数式 | `MaxSortOrder + 1` |
| **Rules.Name** | 数式 | `Label` |
| **Rules.CountOfFirings** | 集計 | `Sum(Firings.FiredUnit via Rule)` |
| **FiringKinds.Name** | 数式 | `Wording` |
| **FiringKinds.RuleEnabled** | 参照 | `Lookup(Rules.IsEnabled via Rule)` |
| **Things.PortraitName** | 参照 | `Lookup(Portraits.DisplayName via Portrait)` |
| **Things.PortraitPage** | 参照 | `Lookup(Portraits.Page via Portrait)` |
| **Things.PortraitImage** | 参照 | `Lookup(Portraits.Image via Portrait)` |
| **Things.PortraitCrop** | 参照 | `Lookup(Portraits.Crop via Portrait)` |
| **Things.PortraitWidth** | 参照 | `Lookup(Portraits.Width via Portrait)` |
| **Things.PortraitHeight** | 参照 | `Lookup(Portraits.Height via Portrait)` |
| **Things.Name** | 数式 | `Label` |
| **Things.NodeKey** | 数式 | `ThingId` |
| **Things.CountOfChildren** | 集計 | `Sum(Statements.ParentUnit via Subject)` |
| **Things.CountOfGrandchildren** | 集計 | `Sum(Statements.GrandparentUnit via Subject)` |
| **Things.CountAsPlace** | 集計 | `Sum(Statements.PlaceUnit via ObjectThing)` |
| **Things.CountAsSubject** | 集計 | `Sum(Statements.HoldsUnit via Subject)` |
| **Things.CountAsObject** | 集計 | `Sum(Statements.HoldsUnit via ObjectThing)` |
| **Things.IsInGraph** | 数式 | `Or(CountAsSubject > 0, CountAsObject > 0)` |
| **Things.NodeKind** | 数式 | `If(Kind = "", "", If(Kind = "class", "class", If(CountAsPlace > 0, "place", "person")))` |
| **Portraits.Name** | 数式 | `DisplayName` |
| **PortraitAliases.Name** | 数式 | `PortraitAliasId` |
| **Properties.Name** | 数式 | `Label` |
| **PropertyAxioms.Name** | 数式 | `PropertyAxiomId` |
| **Statements.SubjectLabel** | 参照 | `Lookup(Things.Label via Subject)` |
| **Statements.PropertyLabel** | 参照 | `Lookup(Properties.Label via Property)` |
| **Statements.ObjectLabel** | 参照 | `Lookup(Things.Label via ObjectThing)` |
| **Statements.PropertyDatatype** | 参照 | `Lookup(Properties.Datatype via Property)` |
| **Statements.PropertyHasOneCurrentValue** | 参照 | `Lookup(Properties.HasOneCurrentValue via Property)` |
| **Statements.PropertyDomainClass** | 参照 | `Lookup(Properties.DomainClass via Property)` |
| **Statements.PropertyRangeClass** | 参照 | `Lookup(Properties.RangeClass via Property)` |
| **Statements.LiteralQuote** | 参照 | `Lookup(Graphs.LiteralQuote via Graph)` |
| **Statements.LiteralTypeMarker** | 参照 | `Lookup(Graphs.LiteralTypeMarker via Graph)` |
| **Statements.BuiltInSourceText** | 参照 | `Lookup(Graphs.BuiltInSourceText via Graph)` |
| **Statements.UserSourceText** | 参照 | `Lookup(Graphs.UserSourceText via Graph)` |
| **Statements.NextFactSortOrder** | 参照 | `Lookup(Graphs.NextFactSortOrder via Graph)` |
| **Statements.IsLiteral** | 数式 | `ObjectThing = ""` |
| **Statements.ObjectText** | 数式 | `If(ObjectThing = "", ObjectValue, ObjectLabel)` |
| **Statements.Name** | 数式 | `Concat(SubjectLabel, " ", PropertyLabel, " ", ObjectText)` |
| **Statements.Words** | 数式 | `Concat(SubjectLabel, " ", PropertyLabel, " ", If(ObjectThing = "", Concat(LiteralQuote, ObjectValue, LiteralQuote, LiteralTypeMarker, PropertyDatatype), ObjectLabel))` |
| **Statements.Source** | 数式 | `If(IsBuiltIn, BuiltInSourceText, UserSourceText)` |
| **Statements.SubjectPropertyKey** | 数式 | `Concat(Subject, "\|", Property)` |
| **Statements.LatestSiblingActivationSeq** | 集計 | `Max(Statements.ActivationSeq via SubjectPropertyKey)` |
| **Statements.IsInEffectWhenStated** | 数式 | `And(ActivationSeq > 0, Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.IsInEffect** | 数式 | `And(IsStated, Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.ListedUnit** | 数式 | `If(IsListed, 1, 0)` |
| **Statements.InEffectUnit** | 数式 | `If(IsInEffect, 1, 0)` |
| **Statements.ListedOffUnit** | 数式 | `If(And(IsListed, Not(IsInEffect)), 1, 0)` |
| **Statements.IsNextToAdd** | 数式 | `And(ListedOffUnit = 1, SortOrder = NextFactSortOrder)` |
| **Statements.CountOfInverseFirings** | 集計 | `Sum(Firings.InverseFiredUnit via Target)` |
| **Statements.CountOfSymmetricFirings** | 集計 | `Sum(Firings.SymmetricFiredUnit via Target)` |
| **Statements.HoldsBeforeChain** | 数式 | `If(Or(IsInEffect, CountOfInverseFirings > 0, CountOfSymmetricFirings > 0), True())` |
| **Statements.CountOfChainFirings** | 集計 | `Sum(Firings.ChainFiredUnit via Target)` |
| **Statements.HoldsBeforeTyping** | 数式 | `If(Or(HoldsBeforeChain, CountOfChainFirings > 0), True())` |
| **Statements.CountOfTypeFirings** | 集計 | `Sum(Firings.TypeFiredUnit via Target)` |
| **Statements.Holds** | 数式 | `If(Or(HoldsBeforeTyping, CountOfTypeFirings > 0), True())` |
| **Statements.IsConclusion** | 数式 | `If(And(Holds, Not(IsInEffect)), True())` |
| **Statements.HoldsUnit** | 数式 | `If(Holds, 1, 0)` |
| **Statements.ConclusionUnit** | 数式 | `If(IsConclusion, 1, 0)` |
| **Statements.ParentUnit** | 数式 | `If(And(Holds, Property = "isParentOf"), 1, 0)` |
| **Statements.GrandparentUnit** | 数式 | `If(And(Holds, Property = "isGrandparentOf"), 1, 0)` |
| **Statements.PlaceUnit** | 数式 | `If(And(Holds, Property = "attends"), 1, 0)` |
| **Statements.FirstPreChainOrderKey** | 集計 | `Min(Firings.PreChainOrderKey via Target)` |
| **Statements.SnapPosition** | 数式 | `If(IsInEffect, SortOrder, If(HoldsBeforeChain, 100000 + FirstPreChainOrderKey, 0))` |
| **Statements.FirstFiredOrderKey** | 集計 | `Min(Firings.OrderKey via Target)` |
| **Statements.CountOfChosenFirings** | 集計 | `Sum(Firings.ChosenUnit via Target)` |
| **Statements.SubjectNodeKey** | 数式 | `Subject` |
| **Statements.ObjectNodeKey** | 数式 | `If(ObjectThing = "", Concat("literal\|", ObjectValue, "\|", PropertyDatatype), ObjectThing)` |
| **Statements.SubjectNodeKind** | 参照 | `Lookup(Things.NodeKind via Subject)` |
| **Statements.ObjectThingNodeKind** | 参照 | `Lookup(Things.NodeKind via ObjectThing)` |
| **Statements.ObjectNodeKind** | 数式 | `If(ObjectThing = "", "value", ObjectThingNodeKind)` |
| **Statements.ObjectValueNodeLabel** | 参照 | `Lookup(Properties.ValueNodeLabel via Property)` |
| **Statements.CountOfViolationsAsFirst** | 集計 | `Sum(DisjointChecks.ViolationUnit via First)` |
| **Statements.CountOfViolationsAsSecond** | 集計 | `Sum(DisjointChecks.ViolationUnit via Second)` |
| **Statements.IsInContradiction** | 数式 | `Or(CountOfViolationsAsFirst > 0, CountOfViolationsAsSecond > 0)` |
| **Firings.RuleEnabled** | 参照 | `Lookup(Rules.IsEnabled via Rule)` |
| **Firings.KindWording** | 参照 | `Lookup(FiringKinds.Wording via Kind)` |
| **Firings.KindSortOrder** | 参照 | `Lookup(FiringKinds.SortOrder via Kind)` |
| **Firings.TargetName** | 参照 | `Lookup(Statements.Name via Target)` |
| **Firings.TargetSubjectLabel** | 参照 | `Lookup(Statements.SubjectLabel via Target)` |
| **Firings.TargetPropertyLabel** | 参照 | `Lookup(Statements.PropertyLabel via Target)` |
| **Firings.TargetObjectText** | 参照 | `Lookup(Statements.ObjectText via Target)` |
| **Firings.TargetIsConclusion** | 参照 | `Lookup(Statements.IsConclusion via Target)` |
| **Firings.TargetSubjectNodeKey** | 参照 | `Lookup(Statements.SubjectNodeKey via Target)` |
| **Firings.TargetObjectNodeKey** | 参照 | `Lookup(Statements.ObjectNodeKey via Target)` |
| **Firings.TargetFirstFiredOrderKey** | 参照 | `Lookup(Statements.FirstFiredOrderKey via Target)` |
| **Firings.FirstWords** | 参照 | `Lookup(Statements.Words via First)` |
| **Firings.SecondWords** | 参照 | `Lookup(Statements.Words via Second)` |
| **Firings.FirstIsInEffect** | 参照 | `Lookup(Statements.IsInEffect via First)` |
| **Firings.FirstHoldsBeforeChain** | 参照 | `Lookup(Statements.HoldsBeforeChain via First)` |
| **Firings.SecondHoldsBeforeChain** | 参照 | `Lookup(Statements.HoldsBeforeChain via Second)` |
| **Firings.FirstHoldsBeforeTyping** | 参照 | `Lookup(Statements.HoldsBeforeTyping via First)` |
| **Firings.FirstProperty** | 参照 | `Lookup(Statements.Property via First)` |
| **Firings.FirstPropertyDomainClass** | 参照 | `Lookup(Statements.PropertyDomainClass via First)` |
| **Firings.FirstPropertyRangeClass** | 参照 | `Lookup(Statements.PropertyRangeClass via First)` |
| **Firings.FirstSortOrder** | 参照 | `Lookup(Statements.SortOrder via First)` |
| **Firings.SecondIsInEffect** | 参照 | `Lookup(Statements.IsInEffect via Second)` |
| **Firings.FirstSnapPosition** | 参照 | `Lookup(Statements.SnapPosition via First)` |
| **Firings.SecondSnapPosition** | 参照 | `Lookup(Statements.SnapPosition via Second)` |
| **Firings.InverseFiredUnit** | 数式 | `If(And(RuleEnabled, Kind = "inverse", FirstIsInEffect), 1, 0)` |
| **Firings.SymmetricFiredUnit** | 数式 | `If(And(RuleEnabled, Kind = "symmetric", FirstIsInEffect), 1, 0)` |
| **Firings.ChainFiredUnit** | 数式 | `If(And(RuleEnabled, Kind = "chain", FirstHoldsBeforeChain, SecondHoldsBeforeChain), 1, 0)` |
| **Firings.TypeFiredUnit** | 数式 | `If(And(RuleEnabled, Or(Kind = "domain", Kind = "range"), FirstHoldsBeforeTyping), 1, 0)` |
| **Firings.FiredUnit** | 数式 | `InverseFiredUnit + SymmetricFiredUnit + ChainFiredUnit + TypeFiredUnit` |
| **Firings.PreChainFiredUnit** | 数式 | `InverseFiredUnit + SymmetricFiredUnit` |
| **Firings.PreChainOrderKey** | 数式 | `FirstSortOrder * 10 + KindSortOrder` |
| **Firings.Round** | 数式 | `If(And(Kind = "chain", Not(And(FirstIsInEffect, SecondIsInEffect))), 2, 1)` |
| **Firings.OrderKey** | 数式 | `Round * 1000000000000000 + FirstSnapPosition * 100000000 + KindSortOrder * 10000000 + If(Second = "", 0, SecondSnapPosition)` |
| **Firings.IsChosen** | 数式 | `And(FiredUnit = 1, TargetIsConclusion, OrderKey = TargetFirstFiredOrderKey)` |
| **Firings.ChosenUnit** | 数式 | `If(IsChosen, 1, 0)` |
| **Firings.CardText** | 数式 | `If(IsChosen, Concat("Worked out by the ", KindWording, " from “", FirstWords, "”", If(Kind = "chain", Concat(" and “", SecondWords, "”"), If(Kind = "domain", Concat(" and “", FirstProperty, " has domain ", FirstPropertyDomainClass, "”"), If(Kind = "range", Concat(" and “", FirstProperty, " has range ", FirstPropertyRangeClass, "”"), ""))), "."), "")` |
| **Firings.Name** | 数式 | `FiringId` |
| **DisjointChecks.RuleEnabled** | 参照 | `Lookup(Rules.IsEnabled via Rule)` |
| **DisjointChecks.FirstHolds** | 参照 | `Lookup(Statements.Holds via First)` |
| **DisjointChecks.SecondHolds** | 参照 | `Lookup(Statements.Holds via Second)` |
| **DisjointChecks.SubjectLabel** | 参照 | `Lookup(Statements.SubjectLabel via First)` |
| **DisjointChecks.ObjectLabel** | 参照 | `Lookup(Statements.ObjectLabel via First)` |
| **DisjointChecks.ViolationUnit** | 数式 | `If(And(RuleEnabled, FirstHolds, SecondHolds), 1, 0)` |
| **DisjointChecks.AlarmText** | 数式 | `If(ViolationUnit = 1, Concat("Contradiction found. ", SubjectLabel, " is recorded as both parent and spouse of ", ObjectLabel, ". Check those facts and the selected disjoint rule."), "")` |
| **DisjointChecks.Name** | 数式 | `DisjointCheckId` |
| **Scenarios.Name** | 数式 | `Label` |
| **Scenarios.GraphHasFactsToAdd** | 参照 | `Lookup(Graphs.HasFactsToAdd via Graph)` |
| **Scenarios.IsAvailable** | 数式 | `Or(FactBaseline <> "next", GraphHasFactsToAdd)` |
| **ScenarioFactChanges.Name** | 数式 | `ScenarioFactChangeId` |
| **ScenarioRuleSettings.Name** | 数式 | `ScenarioRuleSettingId` |
| **NodeLayouts.Name** | 数式 | `NodeLayoutId` |
| **LayoutSlots.Name** | 数式 | `LayoutSlotId` |
| **PageTexts.Name** | 数式 | `PageTextId` |
| **Engines.Name** | 数式 | `Label` |
| **RulebookTools.Name** | 数式 | `Label` |

---

> **RuleSpeak®** — **Ronald G. Ross** が考案し、**SBVR** の慣例に従う宣言的なビジネスルール表記 — は近日対応予定です。それまでは、このページに通常のドキュメントを表示します。 [www.RonRoss.info](https://www.RonRoss.info)
