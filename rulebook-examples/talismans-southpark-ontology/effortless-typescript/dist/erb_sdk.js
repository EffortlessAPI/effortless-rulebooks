// ERB SDK (GENERATED - DO NOT EDIT)
// ===================================
// Generated from: effortless-rulebook/talisman-s-south-park-ontology-explainer-rulebook.json
//
// One interface per table, a calc<Table><Field>() function per calculated field,
// the table registry main.ts runs, and evaluate(rows) for an app that computes
// in-process. Formulas compute through erb_runtime.ts; nothing here parses a
// formula, reads the rulebook, or calls a database.
/* eslint-disable */
import { Null, vB, vS, vI, vStr, vStrPlain, vBool, vBoolPlain, vInt, vIntPlain, vNum, toStringPtr, toBoolPtr, toIntPtr, toFloatPtr, erbText, erbConcat, erbConfigure, erbAdd, erbMul, erbInteger, erbBool3, erbIsTrue, erbAnd, erbOr, erbNot, erbIf, erbIsBlank, erbNullif, erbEq, erbNe, erbCmp, calcGuard, loadRows, erbEvaluate, } from "./erb_runtime.js";
/** The ERB build parameters this SDK was generated under
 *  (docs/ERB-BUILD-PARAMETERS.md). The runtime refuses to run unconfigured. */
export const erbBuildParameters = { "erbDateDiff": "calendar", "erbTimezone": "UTC", "erbDateTimeText": "iso8601", "erbBlankLogic": "coerce", "erbWholeNumber": "by-field-type" };
erbConfigure(erbBuildParameters);
const __meta__FieldTypes = {
    meta_key: "string",
    name: "*string",
    value_type: "string",
    string_value: "*string",
    json_value: "*string",
};
/** Computes the Name calculated field.
 *  Order 1. Mirrors MetaKey so the row is addressable by Name.
 *  Formula: ={{MetaKey}} */
export function calc__meta__Name(tc) {
    return toStringPtr(vStrPlain(tc.meta_key));
}
/** Computes every calculated field of the row in dependency order. */
export function compute__meta__(tc) {
    // Level 1
    calcGuard(tc, __meta__FieldTypes, "name", () => { tc.name = calc__meta__Name(tc); });
    return tc;
}
/** Reads __meta__ rows from a JSON array file. */
export function load__meta__Rows(file) {
    return loadRows(file, { fields: __meta__FieldTypes });
}
const graphsFieldTypes = {
    graph_id: "string",
    label: "string",
    literal_quote: "string",
    literal_type_marker: "string",
    built_in_source_text: "string",
    user_source_text: "string",
    no_conclusions_text: "string",
    rounds: "int",
    big_school_min_size: "int",
    big_school_is_on: "bool",
    big_school_student_is_on: "bool",
    empty_building_is_on: "bool",
    street_friends_play_is_on: "bool",
    street_juggler_is_on: "bool",
    street_sibling_fights_is_on: "bool",
    street_favorite_color_is_on: "bool",
    street_address_is_on: "bool",
    street_student_cap_is_on: "bool",
    street_go_to_school_is_on: "bool",
    street_big_school_is_on: "bool",
    street_school_bus_is_on: "bool",
    street_empty_school_is_on: "bool",
    street_speed: "int",
    street_note_is_closed: "bool",
    name: "*string",
    count_of_stated_facts: "*int",
    count_of_conclusions: "*int",
    count_of_violations: "*int",
    is_consistent: "*bool",
    count_of_pending_conclusions: "*int",
    is_complete: "*bool",
    conclusions_message: "*string",
    count_of_facts_to_add: "*int",
    has_facts_to_add: "*bool",
    next_fact_sort_order: "*int",
    max_activation_seq: "*int",
    next_activation_seq: "*int",
    max_listed_sort_order: "*int",
    next_listed_sort_order: "*int",
    max_sort_order: "*int",
    next_candidate_sort_order: "*int",
};
/** Computes the Name calculated field.
 *  Order 1. Display name of the graph.
 *  Formula: ={{Label}} */
export function calcGraphsName(tc) {
    return toStringPtr(vStrPlain(tc.label));
}
/** Computes the IsConsistent calculated field.
 *  Order 19. True when no enabled disjointness rule is violated.
 *  Formula: ={{CountOfViolations}} = 0 */
export function calcGraphsIsConsistent(tc) {
    return toBoolPtr(erbEq(vInt(tc.count_of_violations), vI(0)));
}
/** Computes the IsComplete calculated field.
 *  Order 21. True when nothing is left to conclude: no rule that is on has premises that hold and a conclusion that does not. The facts that hold are then exactly what the stated facts and those rules entail.
 *  Formula: ={{CountOfPendingConclusions}} = 0 */
export function calcGraphsIsComplete(tc) {
    return toBoolPtr(erbEq(vInt(tc.count_of_pending_conclusions), vI(0)));
}
/** Computes the ConclusionsMessage calculated field.
 *  Order 19. The empty-state message for the conclusions panel, blank when there are conclusions.
 *  Formula: =IF({{CountOfConclusions}} = 0, {{NoConclusionsText}}, "") */
export function calcGraphsConclusionsMessage(tc) {
    return toStringPtr(erbIf(erbBool3(erbEq(vInt(tc.count_of_conclusions), vI(0))), () => vStrPlain(tc.no_conclusions_text), () => vS("")));
}
/** Computes the HasFactsToAdd calculated field.
 *  Order 6. True while some listed fact can still be added.
 *  Formula: ={{CountOfFactsToAdd}} > 0 */
export function calcGraphsHasFactsToAdd(tc) {
    return toBoolPtr(erbCmp(vInt(tc.count_of_facts_to_add), ">", vI(0)));
}
/** Computes the NextActivationSeq calculated field.
 *  Order 2. The activation number the next switched-on fact takes.
 *  Formula: ={{MaxActivationSeq}} + 1 */
export function calcGraphsNextActivationSeq(tc) {
    return toIntPtr(erbInteger(erbAdd(vInt(tc.max_activation_seq), vI(1))));
}
/** Computes the NextListedSortOrder calculated field.
 *  Order 3. The list position a newly added fact takes.
 *  Formula: ={{MaxListedSortOrder}} + 1 */
export function calcGraphsNextListedSortOrder(tc) {
    return toIntPtr(erbInteger(erbAdd(vInt(tc.max_listed_sort_order), vI(1))));
}
/** Computes the NextCandidateSortOrder calculated field.
 *  Order 2. The sort order a new candidate fact, or a fact removed from the list, takes.
 *  Formula: ={{MaxSortOrder}} + 1 */
export function calcGraphsNextCandidateSortOrder(tc) {
    return toIntPtr(erbInteger(erbAdd(vInt(tc.max_sort_order), vI(1))));
}
/** Computes every calculated field of the row in dependency order. */
export function computeGraphs(tc) {
    // Level 1
    calcGuard(tc, graphsFieldTypes, "name", () => { tc.name = calcGraphsName(tc); });
    calcGuard(tc, graphsFieldTypes, "is_consistent", () => { tc.is_consistent = calcGraphsIsConsistent(tc); });
    calcGuard(tc, graphsFieldTypes, "is_complete", () => { tc.is_complete = calcGraphsIsComplete(tc); });
    calcGuard(tc, graphsFieldTypes, "conclusions_message", () => { tc.conclusions_message = calcGraphsConclusionsMessage(tc); });
    calcGuard(tc, graphsFieldTypes, "has_facts_to_add", () => { tc.has_facts_to_add = calcGraphsHasFactsToAdd(tc); });
    calcGuard(tc, graphsFieldTypes, "next_activation_seq", () => { tc.next_activation_seq = calcGraphsNextActivationSeq(tc); });
    calcGuard(tc, graphsFieldTypes, "next_listed_sort_order", () => { tc.next_listed_sort_order = calcGraphsNextListedSortOrder(tc); });
    calcGuard(tc, graphsFieldTypes, "next_candidate_sort_order", () => { tc.next_candidate_sort_order = calcGraphsNextCandidateSortOrder(tc); });
    return tc;
}
/** Reads Graphs rows from a JSON array file. */
export function loadGraphsRows(file) {
    return loadRows(file, { fields: graphsFieldTypes });
}
const rulesFieldTypes = {
    rule_id: "string",
    label: "string",
    explanation: "string",
    is_enabled: "bool",
    sort_order: "int",
    is_addition: "bool",
    name: "*string",
};
/** Computes the Name calculated field.
 *  Order 1. The rule's name.
 *  Formula: ={{Label}} */
export function calcRulesName(tc) {
    return toStringPtr(vStrPlain(tc.label));
}
/** Computes every calculated field of the row in dependency order. */
export function computeRules(tc) {
    // Level 1
    calcGuard(tc, rulesFieldTypes, "name", () => { tc.name = calcRulesName(tc); });
    return tc;
}
/** Reads Rules rows from a JSON array file. */
export function loadRulesRows(file) {
    return loadRows(file, { fields: rulesFieldTypes });
}
const firingKindsFieldTypes = {
    firing_kind_id: "string",
    rule: "string",
    wording: "string",
    sort_order: "int",
    name: "*string",
    rule_enabled: "*bool",
};
/** Computes the Name calculated field.
 *  Order 1. The kind's wording.
 *  Formula: ={{Wording}} */
export function calcFiringKindsName(tc) {
    return toStringPtr(vStrPlain(tc.wording));
}
/** Computes every calculated field of the row in dependency order. */
export function computeFiringKinds(tc) {
    // Level 1
    calcGuard(tc, firingKindsFieldTypes, "name", () => { tc.name = calcFiringKindsName(tc); });
    return tc;
}
/** Reads FiringKinds rows from a JSON array file. */
export function loadFiringKindsRows(file) {
    return loadRows(file, { fields: firingKindsFieldTypes });
}
const thingsFieldTypes = {
    thing_id: "string",
    label: "string",
    kind: "string",
    sort_order: "int",
    portrait: "*string",
    sub_class_of: "*string",
    portrait_name: "*string",
    portrait_page: "*string",
    portrait_image: "*string",
    name: "*string",
    node_key: "*string",
    count_of_children: "*int",
    count_of_grandchildren: "*int",
    count_of_descendants: "*int",
    count_as_place: "*int",
    count_as_subject: "*int",
    count_as_object: "*int",
    is_in_graph: "*bool",
    node_kind: "*string",
};
/** Computes the Name calculated field.
 *  Order 1. The thing's name.
 *  Formula: ={{Label}} */
export function calcThingsName(tc) {
    return toStringPtr(vStrPlain(tc.label));
}
/** Computes the NodeKey calculated field.
 *  Order 1. The key the graph draws this thing under.
 *  Formula: ={{ThingId}} */
export function calcThingsNodeKey(tc) {
    return toStringPtr(vStrPlain(tc.thing_id));
}
/** Computes the IsInGraph calculated field.
 *  Order 18. True when the graph draws this thing.
 *  Formula: =OR({{CountAsSubject}} > 0, {{CountAsObject}} > 0) */
export function calcThingsIsInGraph(tc) {
    return toBoolPtr(erbOr(erbBool3(erbCmp(vInt(tc.count_as_subject), ">", vI(0))), erbBool3(erbCmp(vInt(tc.count_as_object), ">", vI(0)))));
}
/** Computes the NodeKind calculated field.
 *  Order 18. How the graph draws the thing: a class, a place someone attends, or a person.
 *  Formula: =IF({{Kind}} = "", "", IF({{Kind}} = "class", "class", IF({{CountAsPlace}} > 0, "place", "person"))) */
export function calcThingsNodeKind(tc) {
    return toStringPtr(erbIf(erbBool3(erbIsBlank(vStrPlain(tc.kind))), () => vS(""), () => erbIf(erbBool3(erbEq(erbNullif(vStrPlain(tc.kind)), vS("class"))), () => vS("class"), () => erbIf(erbBool3(erbCmp(vInt(tc.count_as_place), ">", vI(0))), () => vS("place"), () => vS("person")))));
}
/** Computes every calculated field of the row in dependency order. */
export function computeThings(tc) {
    // Level 1
    calcGuard(tc, thingsFieldTypes, "name", () => { tc.name = calcThingsName(tc); });
    calcGuard(tc, thingsFieldTypes, "node_key", () => { tc.node_key = calcThingsNodeKey(tc); });
    calcGuard(tc, thingsFieldTypes, "is_in_graph", () => { tc.is_in_graph = calcThingsIsInGraph(tc); });
    calcGuard(tc, thingsFieldTypes, "node_kind", () => { tc.node_kind = calcThingsNodeKind(tc); });
    return tc;
}
/** Reads Things rows from a JSON array file. */
export function loadThingsRows(file) {
    return loadRows(file, { fields: thingsFieldTypes });
}
const portraitsFieldTypes = {
    portrait_id: "string",
    display_name: "string",
    page: "string",
    image: "string",
    sort_order: "int",
    name: "*string",
};
/** Computes the Name calculated field.
 *  Order 1. The portrait's name.
 *  Formula: ={{DisplayName}} */
export function calcPortraitsName(tc) {
    return toStringPtr(vStrPlain(tc.display_name));
}
/** Computes every calculated field of the row in dependency order. */
export function computePortraits(tc) {
    // Level 1
    calcGuard(tc, portraitsFieldTypes, "name", () => { tc.name = calcPortraitsName(tc); });
    return tc;
}
/** Reads Portraits rows from a JSON array file. */
export function loadPortraitsRows(file) {
    return loadRows(file, { fields: portraitsFieldTypes });
}
const portraitAliasesFieldTypes = {
    portrait_alias_id: "string",
    portrait: "string",
    name: "*string",
};
/** Computes the Name calculated field.
 *  Order 1. The alias.
 *  Formula: ={{PortraitAliasId}} */
export function calcPortraitAliasesName(tc) {
    return toStringPtr(vStrPlain(tc.portrait_alias_id));
}
/** Computes every calculated field of the row in dependency order. */
export function computePortraitAliases(tc) {
    // Level 1
    calcGuard(tc, portraitAliasesFieldTypes, "name", () => { tc.name = calcPortraitAliasesName(tc); });
    return tc;
}
/** Reads PortraitAliases rows from a JSON array file. */
export function loadPortraitAliasesRows(file) {
    return loadRows(file, { fields: portraitAliasesFieldTypes });
}
const propertiesFieldTypes = {
    property_id: "string",
    label: "string",
    property_kind: "string",
    datatype: "*string",
    is_user_addable: "bool",
    has_one_current_value: "bool",
    is_symmetric: "bool",
    is_transitive: "bool",
    is_out_of_ontology: "*bool",
    pick_group: "*string",
    domain_class: "*string",
    range_class: "*string",
    sort_order: "int",
    value_node_label: "*string",
    current_value_wording: "*string",
    input_name: "*string",
    record_kind: "*string",
    record_order: "*int",
    name: "*string",
};
/** Computes the Name calculated field.
 *  Order 1. The property's wording.
 *  Formula: ={{Label}} */
export function calcPropertiesName(tc) {
    return toStringPtr(vStrPlain(tc.label));
}
/** Computes every calculated field of the row in dependency order. */
export function computeProperties(tc) {
    // Level 1
    calcGuard(tc, propertiesFieldTypes, "name", () => { tc.name = calcPropertiesName(tc); });
    return tc;
}
/** Reads Properties rows from a JSON array file. */
export function loadPropertiesRows(file) {
    return loadRows(file, { fields: propertiesFieldTypes });
}
const propertyAxiomsFieldTypes = {
    property_axiom_id: "string",
    kind: "string",
    property: "string",
    first: "string",
    second: "*string",
    name: "*string",
};
/** Computes the Name calculated field.
 *  Order 1. The axiom's key.
 *  Formula: ={{PropertyAxiomId}} */
export function calcPropertyAxiomsName(tc) {
    return toStringPtr(vStrPlain(tc.property_axiom_id));
}
/** Computes every calculated field of the row in dependency order. */
export function computePropertyAxioms(tc) {
    // Level 1
    calcGuard(tc, propertyAxiomsFieldTypes, "name", () => { tc.name = calcPropertyAxiomsName(tc); });
    return tc;
}
/** Reads PropertyAxioms rows from a JSON array file. */
export function loadPropertyAxiomsRows(file) {
    return loadRows(file, { fields: propertyAxiomsFieldTypes });
}
const statementsFieldTypes = {
    statement_id: "string",
    graph: "string",
    subject: "string",
    property: "string",
    object_thing: "*string",
    object_value: "*string",
    is_listed: "bool",
    is_built_in: "bool",
    is_detail: "bool",
    is_stated: "bool",
    activation_seq: "int",
    sort_order: "int",
    subject_label: "*string",
    property_label: "*string",
    object_label: "*string",
    property_datatype: "*string",
    property_has_one_current_value: "*bool",
    property_is_out_of_ontology: "*bool",
    property_domain_class: "*string",
    property_range_class: "*string",
    literal_quote: "*string",
    literal_type_marker: "*string",
    built_in_source_text: "*string",
    user_source_text: "*string",
    next_fact_sort_order: "*int",
    is_literal: "*bool",
    object_text: "*string",
    name: "*string",
    words: "*string",
    source: "*string",
    subject_property_key: "*string",
    latest_sibling_activation_seq: "*int",
    is_in_effect_when_stated: "*bool",
    is_in_effect: "*bool",
    listed_unit: "*int",
    in_effect_unit: "*int",
    listed_off_unit: "*int",
    is_next_to_add: "*bool",
    count_of_firings_in_round1: "*int",
    holds_after_round1: "*bool",
    count_of_firings_in_round2: "*int",
    holds_after_round2: "*bool",
    count_of_firings_in_round3: "*int",
    holds: "*bool",
    is_conclusion: "*bool",
    holds_unit: "*int",
    conclusion_unit: "*int",
    concluded_round: "*int",
    ancestor_unit: "*int",
    parent_unit: "*int",
    grandparent_unit: "*int",
    place_unit: "*int",
    first_round_one_order_key: "*float64",
    snap_position: "*float64",
    first_fired_order_key: "*float64",
    subject_node_key: "*string",
    object_node_key: "*string",
    object_thing_node_kind: "*string",
    object_node_kind: "*string",
    object_value_node_label: "*string",
    count_of_violations_as_first: "*int",
    count_of_violations_as_second: "*int",
    is_in_contradiction: "*bool",
    count_of_pending_firings: "*int",
    pending_unit: "*int",
};
/** Computes the IsLiteral calculated field.
 *  Order 1. True when the object is a value rather than a thing.
 *  Formula: ={{ObjectThing}} = "" */
export function calcStatementsIsLiteral(tc) {
    return toBoolPtr(erbIsBlank(vStr(tc.object_thing)));
}
/** Computes the ObjectText calculated field.
 *  Order 2. The object's name or the value.
 *  Formula: =IF({{ObjectThing}} = "", {{ObjectValue}}, {{ObjectLabel}}) */
export function calcStatementsObjectText(tc) {
    return toStringPtr(erbIf(erbBool3(erbIsBlank(vStr(tc.object_thing))), () => vStr(tc.object_value), () => vStr(tc.object_label)));
}
/** Computes the Name calculated field.
 *  Order 3. The fact in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " ", {{PropertyLabel}}, " ", {{ObjectText}}) */
export function calcStatementsName(tc) {
    return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" "), erbText(vStr(tc.property_label)), vS(" "), erbText(vStr(tc.object_text))));
}
/** Computes the Words calculated field.
 *  Order 2. The fact as a conclusion card quotes it, with a literal written in Turtle form.
 *  Formula: =CONCAT({{SubjectLabel}}, " ", {{PropertyLabel}}, " ", IF({{ObjectThing}} = "", CONCAT({{LiteralQuote}}, {{ObjectValue}}, {{LiteralQuote}}, {{LiteralTypeMarker}}, {{PropertyDatatype}}), {{ObjectLabel}})) */
export function calcStatementsWords(tc) {
    return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" "), erbText(vStr(tc.property_label)), vS(" "), erbText(erbIf(erbBool3(erbIsBlank(vStr(tc.object_thing))), () => erbConcat(erbText(vStr(tc.literal_quote)), erbText(vStr(tc.object_value)), erbText(vStr(tc.literal_quote)), erbText(vStr(tc.literal_type_marker)), erbText(vStr(tc.property_datatype))), () => vStr(tc.object_label)))));
}
/** Computes the Source calculated field.
 *  Order 2. Where a listed fact came from.
 *  Formula: =IF({{IsBuiltIn}}, {{BuiltInSourceText}}, {{UserSourceText}}) */
export function calcStatementsSource(tc) {
    return toStringPtr(erbIf(erbIsTrue(vBoolPlain(tc.is_built_in)), () => vStr(tc.built_in_source_text), () => vStr(tc.user_source_text)));
}
/** Computes the SubjectPropertyKey calculated field.
 *  Order 1. Groups the values one subject has for one property.
 *  Formula: =CONCAT({{Subject}}, "|", {{Property}}) */
export function calcStatementsSubjectPropertyKey(tc) {
    return toStringPtr(erbConcat(erbText(vStrPlain(tc.subject)), vS("|"), erbText(vStrPlain(tc.property))));
}
/** Computes the IsInEffectWhenStated calculated field.
 *  Order 3. Switched on at some time, and switching it on again puts it in effect with the number it has: its property keeps every value, or it is the most recently switched on of this subject's values for this property. So a fact switched off and back on is the same statement as before (and the rulebook the same version).
 *  Formula: =AND({{ActivationSeq}} > 0, OR(NOT({{PropertyHasOneCurrentValue}}), {{ActivationSeq}} = {{LatestSiblingActivationSeq}})) */
export function calcStatementsIsInEffectWhenStated(tc) {
    return toBoolPtr(erbAnd(erbBool3(erbCmp(erbNullif(vIntPlain(tc.activation_seq)), ">", vI(0))), erbBool3(erbOr(erbBool3(erbNot(erbBool3(vBool(tc.property_has_one_current_value)))), erbBool3(erbEq(erbNullif(vIntPlain(tc.activation_seq)), vInt(tc.latest_sibling_activation_seq)))))));
}
/** Computes the IsInEffect calculated field.
 *  Order 3. Switched on, its property part of the town's ontology and, for a one-value property, the most recently switched-on value. Drawn as a solid line.
 *  Formula: =AND({{IsStated}}, NOT({{PropertyIsOutOfOntology}}), OR(NOT({{PropertyHasOneCurrentValue}}), {{ActivationSeq}} = {{LatestSiblingActivationSeq}})) */
export function calcStatementsIsInEffect(tc) {
    return toBoolPtr(erbAnd(erbIsTrue(vBoolPlain(tc.is_stated)), erbBool3(erbNot(erbBool3(vBool(tc.property_is_out_of_ontology)))), erbBool3(erbOr(erbBool3(erbNot(erbBool3(vBool(tc.property_has_one_current_value)))), erbBool3(erbEq(erbNullif(vIntPlain(tc.activation_seq)), vInt(tc.latest_sibling_activation_seq)))))));
}
/** Computes the ListedUnit calculated field.
 *  Order 1. 1 when the fact is in the fact list.
 *  Formula: =IF({{IsListed}}, 1, 0) */
export function calcStatementsListedUnit(tc) {
    return toIntPtr(erbInteger(erbIf(erbIsTrue(vBoolPlain(tc.is_listed)), () => vI(1), () => vI(0))));
}
/** Computes the InEffectUnit calculated field.
 *  Order 4. 1 when the fact is in effect.
 *  Formula: =IF({{IsInEffect}}, 1, 0) */
export function calcStatementsInEffectUnit(tc) {
    return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_in_effect)), () => vI(1), () => vI(0))));
}
/** Computes the ListedOffUnit calculated field.
 *  Order 4. 1 when the fact is listed but not in effect.
 *  Formula: =IF(AND({{IsListed}}, NOT({{IsInEffect}})), 1, 0) */
export function calcStatementsListedOffUnit(tc) {
    return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbIsTrue(vBoolPlain(tc.is_listed)), erbBool3(erbNot(erbBool3(vBool(tc.is_in_effect)))))), () => vI(1), () => vI(0))));
}
/** Computes the IsNextToAdd calculated field.
 *  Order 7. The fact the Add next fact button switches on.
 *  Formula: =AND({{ListedOffUnit}} = 1, {{SortOrder}} = {{NextFactSortOrder}}) */
export function calcStatementsIsNextToAdd(tc) {
    return toBoolPtr(erbAnd(erbBool3(erbEq(vInt(tc.listed_off_unit), vI(1))), erbBool3(erbEq(erbNullif(vIntPlain(tc.sort_order)), vInt(tc.next_fact_sort_order)))));
}
/** Computes the HoldsAfterRound1 calculated field.
 *  Order 7. TRUE when the fact is in effect or a rule has concluded it by the end of the first round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true).
 *  Formula: =IF(OR({{IsInEffect}}, {{CountOfFiringsInRound1}} > 0), TRUE()) */
export function calcStatementsHoldsAfterRound1(tc) {
    return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.is_in_effect)), erbBool3(erbCmp(vInt(tc.count_of_firings_in_round1), ">", vI(0))))), () => vB(true), () => Null));
}
/** Computes the HoldsAfterRound2 calculated field.
 *  Order 11. TRUE when the fact is in effect or a rule has concluded it by the end of the second round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true).
 *  Formula: =IF(OR({{IsInEffect}}, {{CountOfFiringsInRound2}} > 0), TRUE()) */
export function calcStatementsHoldsAfterRound2(tc) {
    return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.is_in_effect)), erbBool3(erbCmp(vInt(tc.count_of_firings_in_round2), ">", vI(0))))), () => vB(true), () => Null));
}
/** Computes the Holds calculated field.
 *  Order 15. TRUE when in effect or concluded by an enabled rule; the graph draws it. Every rule is applied to everything known, three times over, as her page's own reasoner loops (CountOfFiringsInRound1 to 3); Graphs.IsComplete says whether one more round would add anything. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true).
 *  Formula: =IF(OR({{IsInEffect}}, {{CountOfFiringsInRound3}} > 0), TRUE()) */
export function calcStatementsHolds(tc) {
    return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.is_in_effect)), erbBool3(erbCmp(vInt(tc.count_of_firings_in_round3), ">", vI(0))))), () => vB(true), () => Null));
}
/** Computes the IsConclusion calculated field.
 *  Order 16. TRUE when the fact holds only because a rule concluded it; drawn dashed. Blank otherwise: a stated fact is not a conclusion, and a fact nothing concludes is not known (never FALSE).
 *  Formula: =IF(AND({{Holds}}, NOT({{IsInEffect}})), TRUE()) */
export function calcStatementsIsConclusion(tc) {
    return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.holds)), erbBool3(erbNot(erbBool3(vBool(tc.is_in_effect)))))), () => vB(true), () => Null));
}
/** Computes the HoldsUnit calculated field.
 *  Order 16. 1 when the fact holds.
 *  Formula: =IF({{Holds}}, 1, 0) */
export function calcStatementsHoldsUnit(tc) {
    return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.holds)), () => vI(1), () => vI(0))));
}
/** Computes the ConclusionUnit calculated field.
 *  Order 17. 1 when the fact is a conclusion.
 *  Formula: =IF({{IsConclusion}}, 1, 0) */
export function calcStatementsConclusionUnit(tc) {
    return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_conclusion)), () => vI(1), () => vI(0))));
}
/** Computes the ConcludedRound calculated field.
 *  Order 16. The round in which a rule first concluded this fact; 0 for a fact that is in effect, or not known.
 *  Formula: =IF({{IsInEffect}}, 0, IF({{HoldsAfterRound1}}, 1, IF({{HoldsAfterRound2}}, 2, IF({{Holds}}, 3, 0)))) */
export function calcStatementsConcludedRound(tc) {
    return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_in_effect)), () => vI(0), () => erbIf(erbBool3(vBool(tc.holds_after_round1)), () => vI(1), () => erbIf(erbBool3(vBool(tc.holds_after_round2)), () => vI(2), () => erbIf(erbBool3(vBool(tc.holds)), () => vI(3), () => vI(0)))))));
}
/** Computes the AncestorUnit calculated field.
 *  Order 16. 1 for a holding ancestor link.
 *  Formula: =IF(AND({{Holds}}, {{Property}} = "isAncestorOf"), 1, 0) */
export function calcStatementsAncestorUnit(tc) {
    return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.holds)), erbBool3(erbEq(erbNullif(vStrPlain(tc.property)), vS("isAncestorOf"))))), () => vI(1), () => vI(0))));
}
/** Computes the ParentUnit calculated field.
 *  Order 16. 1 for a holding parent link.
 *  Formula: =IF(AND({{Holds}}, {{Property}} = "isParentOf"), 1, 0) */
export function calcStatementsParentUnit(tc) {
    return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.holds)), erbBool3(erbEq(erbNullif(vStrPlain(tc.property)), vS("isParentOf"))))), () => vI(1), () => vI(0))));
}
/** Computes the GrandparentUnit calculated field.
 *  Order 16. 1 for a holding grandparent link.
 *  Formula: =IF(AND({{Holds}}, {{Property}} = "isGrandparentOf"), 1, 0) */
export function calcStatementsGrandparentUnit(tc) {
    return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.holds)), erbBool3(erbEq(erbNullif(vStrPlain(tc.property)), vS("isGrandparentOf"))))), () => vI(1), () => vI(0))));
}
/** Computes the PlaceUnit calculated field.
 *  Order 16. 1 for a holding attends link.
 *  Formula: =IF(AND({{Holds}}, {{Property}} = "attends"), 1, 0) */
export function calcStatementsPlaceUnit(tc) {
    return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.holds)), erbBool3(erbEq(erbNullif(vStrPlain(tc.property)), vS("attends"))))), () => vI(1), () => vI(0))));
}
/** Computes the SnapPosition calculated field.
 *  Order 17. Where the page's reasoner meets this fact as a premise: a stated fact at its list position; a fact a one-premise rule concluded from a stated fact after every stated fact, in the order it was concluded (her page's order); any other conclusion after those, by its round.
 *  Formula: =IF({{IsInEffect}}, {{SortOrder}}, IF({{FirstRoundOneOrderKey}} > 0, 100000 + {{FirstRoundOneOrderKey}}, IF({{Holds}}, ({{ConcludedRound}} * 1000000) + {{SortOrder}}, 0))) */
export function calcStatementsSnapPosition(tc) {
    return toFloatPtr(erbIf(erbBool3(vBool(tc.is_in_effect)), () => vIntPlain(tc.sort_order), () => erbIf(erbBool3(erbCmp(vNum(tc.first_round_one_order_key), ">", vI(0))), () => erbAdd(vI(100000), vNum(tc.first_round_one_order_key)), () => erbIf(erbBool3(vBool(tc.holds)), () => erbAdd(erbMul(vInt(tc.concluded_round), vI(1000000)), vIntPlain(tc.sort_order)), () => vI(0)))));
}
/** Computes the SubjectNodeKey calculated field.
 *  Order 1. The graph node this fact starts from.
 *  Formula: ={{Subject}} */
export function calcStatementsSubjectNodeKey(tc) {
    return toStringPtr(vStrPlain(tc.subject));
}
/** Computes the ObjectNodeKey calculated field.
 *  Order 2. The graph node this fact points at: the thing, or one node per value and datatype.
 *  Formula: =IF({{ObjectThing}} = "", CONCAT("literal|", {{ObjectValue}}, "|", {{PropertyDatatype}}), {{ObjectThing}}) */
export function calcStatementsObjectNodeKey(tc) {
    return toStringPtr(erbIf(erbBool3(erbIsBlank(vStr(tc.object_thing))), () => erbConcat(vS("literal|"), erbText(vStr(tc.object_value)), vS("|"), erbText(vStr(tc.property_datatype))), () => vStr(tc.object_thing)));
}
/** Computes the ObjectNodeKind calculated field.
 *  Order 20. How the graph draws the object: a value, a class, a place or a person.
 *  Formula: =IF({{ObjectThing}} = "", "value", {{ObjectThingNodeKind}}) */
export function calcStatementsObjectNodeKind(tc) {
    return toStringPtr(erbIf(erbBool3(erbIsBlank(vStr(tc.object_thing))), () => vS("value"), () => vStr(tc.object_thing_node_kind)));
}
/** Computes the IsInContradiction calculated field.
 *  Order 19. Part of a contradiction the disjoint rule found; drawn in the alarm colour.
 *  Formula: =OR({{CountOfViolationsAsFirst}} > 0, {{CountOfViolationsAsSecond}} > 0) */
export function calcStatementsIsInContradiction(tc) {
    return toBoolPtr(erbOr(erbBool3(erbCmp(vInt(tc.count_of_violations_as_first), ">", vI(0))), erbBool3(erbCmp(vInt(tc.count_of_violations_as_second), ">", vI(0)))));
}
/** Computes the PendingUnit calculated field.
 *  Order 19. 1 when the rules that are on conclude this fact, and three rounds did not reach it.
 *  Formula: =IF({{CountOfPendingFirings}} > 0, 1, 0) */
export function calcStatementsPendingUnit(tc) {
    return toIntPtr(erbInteger(erbIf(erbBool3(erbCmp(vInt(tc.count_of_pending_firings), ">", vI(0))), () => vI(1), () => vI(0))));
}
/** Computes every calculated field of the row in dependency order. */
export function computeStatements(tc) {
    // Level 1
    calcGuard(tc, statementsFieldTypes, "is_literal", () => { tc.is_literal = calcStatementsIsLiteral(tc); });
    calcGuard(tc, statementsFieldTypes, "object_text", () => { tc.object_text = calcStatementsObjectText(tc); });
    calcGuard(tc, statementsFieldTypes, "words", () => { tc.words = calcStatementsWords(tc); });
    calcGuard(tc, statementsFieldTypes, "source", () => { tc.source = calcStatementsSource(tc); });
    calcGuard(tc, statementsFieldTypes, "subject_property_key", () => { tc.subject_property_key = calcStatementsSubjectPropertyKey(tc); });
    calcGuard(tc, statementsFieldTypes, "is_in_effect_when_stated", () => { tc.is_in_effect_when_stated = calcStatementsIsInEffectWhenStated(tc); });
    calcGuard(tc, statementsFieldTypes, "is_in_effect", () => { tc.is_in_effect = calcStatementsIsInEffect(tc); });
    calcGuard(tc, statementsFieldTypes, "listed_unit", () => { tc.listed_unit = calcStatementsListedUnit(tc); });
    calcGuard(tc, statementsFieldTypes, "subject_node_key", () => { tc.subject_node_key = calcStatementsSubjectNodeKey(tc); });
    calcGuard(tc, statementsFieldTypes, "object_node_key", () => { tc.object_node_key = calcStatementsObjectNodeKey(tc); });
    calcGuard(tc, statementsFieldTypes, "object_node_kind", () => { tc.object_node_kind = calcStatementsObjectNodeKind(tc); });
    calcGuard(tc, statementsFieldTypes, "is_in_contradiction", () => { tc.is_in_contradiction = calcStatementsIsInContradiction(tc); });
    calcGuard(tc, statementsFieldTypes, "pending_unit", () => { tc.pending_unit = calcStatementsPendingUnit(tc); });
    // Level 2
    calcGuard(tc, statementsFieldTypes, "name", () => { tc.name = calcStatementsName(tc); });
    calcGuard(tc, statementsFieldTypes, "in_effect_unit", () => { tc.in_effect_unit = calcStatementsInEffectUnit(tc); });
    calcGuard(tc, statementsFieldTypes, "listed_off_unit", () => { tc.listed_off_unit = calcStatementsListedOffUnit(tc); });
    calcGuard(tc, statementsFieldTypes, "holds_after_round1", () => { tc.holds_after_round1 = calcStatementsHoldsAfterRound1(tc); });
    calcGuard(tc, statementsFieldTypes, "holds_after_round2", () => { tc.holds_after_round2 = calcStatementsHoldsAfterRound2(tc); });
    calcGuard(tc, statementsFieldTypes, "holds", () => { tc.holds = calcStatementsHolds(tc); });
    // Level 3
    calcGuard(tc, statementsFieldTypes, "is_next_to_add", () => { tc.is_next_to_add = calcStatementsIsNextToAdd(tc); });
    calcGuard(tc, statementsFieldTypes, "is_conclusion", () => { tc.is_conclusion = calcStatementsIsConclusion(tc); });
    calcGuard(tc, statementsFieldTypes, "holds_unit", () => { tc.holds_unit = calcStatementsHoldsUnit(tc); });
    calcGuard(tc, statementsFieldTypes, "concluded_round", () => { tc.concluded_round = calcStatementsConcludedRound(tc); });
    calcGuard(tc, statementsFieldTypes, "ancestor_unit", () => { tc.ancestor_unit = calcStatementsAncestorUnit(tc); });
    calcGuard(tc, statementsFieldTypes, "parent_unit", () => { tc.parent_unit = calcStatementsParentUnit(tc); });
    calcGuard(tc, statementsFieldTypes, "grandparent_unit", () => { tc.grandparent_unit = calcStatementsGrandparentUnit(tc); });
    calcGuard(tc, statementsFieldTypes, "place_unit", () => { tc.place_unit = calcStatementsPlaceUnit(tc); });
    // Level 4
    calcGuard(tc, statementsFieldTypes, "conclusion_unit", () => { tc.conclusion_unit = calcStatementsConclusionUnit(tc); });
    calcGuard(tc, statementsFieldTypes, "snap_position", () => { tc.snap_position = calcStatementsSnapPosition(tc); });
    return tc;
}
/** Reads Statements rows from a JSON array file. */
export function loadStatementsRows(file) {
    return loadRows(file, { fields: statementsFieldTypes });
}
const firingsFieldTypes = {
    firing_id: "string",
    kind: "string",
    rule: "string",
    target: "string",
    first: "string",
    second: "*string",
    rule_enabled: "*bool",
    kind_wording: "*string",
    kind_sort_order: "*int",
    target_subject_label: "*string",
    target_property_label: "*string",
    target_object_text: "*string",
    target_is_conclusion: "*bool",
    target_subject_node_key: "*string",
    target_object_node_key: "*string",
    target_first_fired_order_key: "*float64",
    first_words: "*string",
    second_words: "*string",
    first_is_in_effect: "*bool",
    first_property: "*string",
    first_property_domain_class: "*string",
    first_property_range_class: "*string",
    first_sort_order: "*int",
    second_is_in_effect: "*bool",
    first_holds_after_round1: "*bool",
    second_holds_after_round1: "*bool",
    first_holds_after_round2: "*bool",
    second_holds_after_round2: "*bool",
    first_holds: "*bool",
    second_holds: "*bool",
    target_holds: "*bool",
    target_property: "*string",
    target_property_is_out_of_ontology: "*bool",
    applies: "*bool",
    first_snap_position: "*float64",
    second_snap_position: "*float64",
    fired_in_round1_unit: "*int",
    fired_in_round2_unit: "*int",
    fired_in_round3_unit: "*int",
    round_one_single_fired_unit: "*int",
    round_one_order_key: "*float64",
    pending_unit: "*int",
    fired_unit: "*int",
    round: "*int",
    order_key: "*float64",
    is_chosen: "*bool",
    card_text: "*string",
    name: "*string",
};
/** Computes the Applies calculated field.
 *  Order 3. The rule is on and what it concludes is a property of the ontology: a property taken out of it concludes nothing, as it states nothing (2026-12-15, so grandparent and ancestor, which nobody states, can be switched off).
 *  Formula: =AND({{RuleEnabled}}, NOT({{TargetPropertyIsOutOfOntology}})) */
export function calcFiringsApplies(tc) {
    return toBoolPtr(erbAnd(erbBool3(vBool(tc.rule_enabled)), erbBool3(erbNot(erbBool3(vBool(tc.target_property_is_out_of_ontology))))));
}
/** Computes the FiredInRound1Unit calculated field.
 *  Order 5. 1 when the rule is on and this application's premises are among facts that are in effect: it fires in the first round.
 *  Formula: =IF(AND({{Applies}}, {{FirstIsInEffect}}, OR({{Second}} = "", {{SecondIsInEffect}})), 1, 0) */
export function calcFiringsFiredInRound1Unit(tc) {
    return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.applies)), erbBool3(vBool(tc.first_is_in_effect)), erbBool3(erbOr(erbBool3(erbIsBlank(vStr(tc.second))), erbBool3(vBool(tc.second_is_in_effect)))))), () => vI(1), () => vI(0))));
}
/** Computes the FiredInRound2Unit calculated field.
 *  Order 9. 1 when the rule is on and this application's premises are among what holds after the first round: it fires in the second round.
 *  Formula: =IF(AND({{Applies}}, {{FirstHoldsAfterRound1}}, OR({{Second}} = "", {{SecondHoldsAfterRound1}})), 1, 0) */
export function calcFiringsFiredInRound2Unit(tc) {
    return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.applies)), erbBool3(vBool(tc.first_holds_after_round1)), erbBool3(erbOr(erbBool3(erbIsBlank(vStr(tc.second))), erbBool3(vBool(tc.second_holds_after_round1)))))), () => vI(1), () => vI(0))));
}
/** Computes the FiredInRound3Unit calculated field.
 *  Order 13. 1 when the rule is on and this application's premises are among what holds after the second round: it fires in the third round.
 *  Formula: =IF(AND({{Applies}}, {{FirstHoldsAfterRound2}}, OR({{Second}} = "", {{SecondHoldsAfterRound2}})), 1, 0) */
export function calcFiringsFiredInRound3Unit(tc) {
    return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.applies)), erbBool3(vBool(tc.first_holds_after_round2)), erbBool3(erbOr(erbBool3(erbIsBlank(vStr(tc.second))), erbBool3(vBool(tc.second_holds_after_round2)))))), () => vI(1), () => vI(0))));
}
/** Computes the RoundOneSingleFiredUnit calculated field.
 *  Order 6. 1 when this is a one-premise application that fires from a stated fact, in the first round.
 *  Formula: =IF(AND({{FiredInRound1Unit}} = 1, {{Second}} = ""), 1, 0) */
export function calcFiringsRoundOneSingleFiredUnit(tc) {
    return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbBool3(erbEq(vInt(tc.fired_in_round1_unit), vI(1))), erbBool3(erbIsBlank(vStr(tc.second))))), () => vI(1), () => vI(0))));
}
/** Computes the RoundOneOrderKey calculated field.
 *  Order 2. For a one-premise application: its place in the reasoner's first round.
 *  Formula: =({{FirstSortOrder}} * 10) + {{KindSortOrder}} */
export function calcFiringsRoundOneOrderKey(tc) {
    return toFloatPtr(erbAdd(erbMul(vInt(tc.first_sort_order), vI(10)), vInt(tc.kind_sort_order)));
}
/** Computes the PendingUnit calculated field.
 *  Order 17. 1 when the rule is on and the premises hold, and the conclusion does not: three rounds were not enough to reach it.
 *  Formula: =IF(AND({{Applies}}, {{FirstHolds}}, OR({{Second}} = "", {{SecondHolds}}), NOT({{TargetHolds}})), 1, 0) */
export function calcFiringsPendingUnit(tc) {
    return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.applies)), erbBool3(vBool(tc.first_holds)), erbBool3(erbOr(erbBool3(erbIsBlank(vStr(tc.second))), erbBool3(vBool(tc.second_holds)))), erbBool3(erbNot(erbBool3(vBool(tc.target_holds)))))), () => vI(1), () => vI(0))));
}
/** Computes the FiredUnit calculated field.
 *  Order 14. 1 when this application fires in one of the three rounds.
 *  Formula: ={{FiredInRound3Unit}} */
export function calcFiringsFiredUnit(tc) {
    return toIntPtr(erbInteger(vInt(tc.fired_in_round3_unit)));
}
/** Computes the Round calculated field.
 *  Order 14. The round in which this application first fires: 1 when every premise is a stated fact, 2 when a premise was concluded in the first round, and so on; 0 when it does not fire.
 *  Formula: =IF({{FiredInRound1Unit}} = 1, 1, IF({{FiredInRound2Unit}} = 1, 2, IF({{FiredInRound3Unit}} = 1, 3, 0))) */
export function calcFiringsRound(tc) {
    return toIntPtr(erbInteger(erbIf(erbBool3(erbEq(vInt(tc.fired_in_round1_unit), vI(1))), () => vI(1), () => erbIf(erbBool3(erbEq(vInt(tc.fired_in_round2_unit), vI(1))), () => vI(2), () => erbIf(erbBool3(erbEq(vInt(tc.fired_in_round3_unit), vI(1))), () => vI(3), () => vI(0))))));
}
/** Computes the OrderKey calculated field.
 *  Order 19. The page reasoner's order: by round, then premise, then rule kind, then second premise.
 *  Formula: =({{Round}} * 1000000000000000) + ({{FirstSnapPosition}} * 100000000) + ({{KindSortOrder}} * 10000000) + IF({{Second}} = "", 0, {{SecondSnapPosition}}) */
export function calcFiringsOrderKey(tc) {
    return toFloatPtr(erbAdd(erbAdd(erbAdd(erbMul(vInt(tc.round), vI(1000000000000000)), erbMul(vNum(tc.first_snap_position), vI(100000000))), erbMul(vInt(tc.kind_sort_order), vI(10000000))), erbIf(erbBool3(erbIsBlank(vStr(tc.second))), () => vI(0), () => vNum(tc.second_snap_position))));
}
/** Computes the IsChosen calculated field.
 *  Order 22. The application the conclusions panel shows for its fact: the first one in the reasoner's order.
 *  Formula: =AND({{FiredUnit}} = 1, {{TargetIsConclusion}}, {{OrderKey}} = {{TargetFirstFiredOrderKey}}) */
export function calcFiringsIsChosen(tc) {
    return toBoolPtr(erbAnd(erbBool3(erbEq(vInt(tc.fired_unit), vI(1))), erbBool3(vBool(tc.target_is_conclusion)), erbBool3(erbEq(vNum(tc.order_key), vNum(tc.target_first_fired_order_key)))));
}
/** Computes the CardText calculated field.
 *  Order 23. The conclusion card's provenance line, in the page's wording.
 *  Formula: =IF({{IsChosen}}, CONCAT("Worked out by the ", {{KindWording}}, " from “", {{FirstWords}}, "”", IF(OR({{Kind}} = "chain", {{Kind}} = "transitive"), CONCAT(" and “", {{SecondWords}}, "”"), IF({{Kind}} = "domain", CONCAT(" and “", {{FirstProperty}}, " has domain ", {{FirstPropertyDomainClass}}, "”"), IF({{Kind}} = "range", CONCAT(" and “", {{FirstProperty}}, " has range ", {{FirstPropertyRangeClass}}, "”"), IF({{Kind}} = "subproperty", CONCAT(" and “", {{FirstProperty}}, " is a subproperty of ", {{TargetProperty}}, "”"), "")))), "."), "") */
export function calcFiringsCardText(tc) {
    return toStringPtr(erbIf(erbBool3(vBool(tc.is_chosen)), () => erbConcat(vS("Worked out by the "), erbText(vStr(tc.kind_wording)), vS(" from “"), erbText(vStr(tc.first_words)), vS("”"), erbText(erbIf(erbBool3(erbOr(erbBool3(erbEq(erbNullif(vStrPlain(tc.kind)), vS("chain"))), erbBool3(erbEq(erbNullif(vStrPlain(tc.kind)), vS("transitive"))))), () => erbConcat(vS(" and “"), erbText(vStr(tc.second_words)), vS("”")), () => erbIf(erbBool3(erbEq(erbNullif(vStrPlain(tc.kind)), vS("domain"))), () => erbConcat(vS(" and “"), erbText(vStr(tc.first_property)), vS(" has domain "), erbText(vStr(tc.first_property_domain_class)), vS("”")), () => erbIf(erbBool3(erbEq(erbNullif(vStrPlain(tc.kind)), vS("range"))), () => erbConcat(vS(" and “"), erbText(vStr(tc.first_property)), vS(" has range "), erbText(vStr(tc.first_property_range_class)), vS("”")), () => erbIf(erbBool3(erbEq(erbNullif(vStrPlain(tc.kind)), vS("subproperty"))), () => erbConcat(vS(" and “"), erbText(vStr(tc.first_property)), vS(" is a subproperty of "), erbText(vStr(tc.target_property)), vS("”")), () => vS("")))))), vS(".")), () => vS("")));
}
/** Computes the Name calculated field.
 *  Order 1. The application's key.
 *  Formula: ={{FiringId}} */
export function calcFiringsName(tc) {
    return toStringPtr(vStrPlain(tc.firing_id));
}
/** Computes every calculated field of the row in dependency order. */
export function computeFirings(tc) {
    // Level 1
    calcGuard(tc, firingsFieldTypes, "applies", () => { tc.applies = calcFiringsApplies(tc); });
    calcGuard(tc, firingsFieldTypes, "round_one_order_key", () => { tc.round_one_order_key = calcFiringsRoundOneOrderKey(tc); });
    calcGuard(tc, firingsFieldTypes, "name", () => { tc.name = calcFiringsName(tc); });
    // Level 2
    calcGuard(tc, firingsFieldTypes, "fired_in_round1_unit", () => { tc.fired_in_round1_unit = calcFiringsFiredInRound1Unit(tc); });
    calcGuard(tc, firingsFieldTypes, "fired_in_round2_unit", () => { tc.fired_in_round2_unit = calcFiringsFiredInRound2Unit(tc); });
    calcGuard(tc, firingsFieldTypes, "fired_in_round3_unit", () => { tc.fired_in_round3_unit = calcFiringsFiredInRound3Unit(tc); });
    calcGuard(tc, firingsFieldTypes, "pending_unit", () => { tc.pending_unit = calcFiringsPendingUnit(tc); });
    // Level 3
    calcGuard(tc, firingsFieldTypes, "round_one_single_fired_unit", () => { tc.round_one_single_fired_unit = calcFiringsRoundOneSingleFiredUnit(tc); });
    calcGuard(tc, firingsFieldTypes, "fired_unit", () => { tc.fired_unit = calcFiringsFiredUnit(tc); });
    calcGuard(tc, firingsFieldTypes, "round", () => { tc.round = calcFiringsRound(tc); });
    // Level 4
    calcGuard(tc, firingsFieldTypes, "order_key", () => { tc.order_key = calcFiringsOrderKey(tc); });
    // Level 5
    calcGuard(tc, firingsFieldTypes, "is_chosen", () => { tc.is_chosen = calcFiringsIsChosen(tc); });
    // Level 6
    calcGuard(tc, firingsFieldTypes, "card_text", () => { tc.card_text = calcFiringsCardText(tc); });
    return tc;
}
/** Reads Firings rows from a JSON array file. */
export function loadFiringsRows(file) {
    return loadRows(file, { fields: firingsFieldTypes });
}
const disjointChecksFieldTypes = {
    disjoint_check_id: "string",
    graph: "string",
    rule: "string",
    first: "string",
    second: "string",
    rule_enabled: "*bool",
    first_holds: "*bool",
    second_holds: "*bool",
    subject_label: "*string",
    object_label: "*string",
    violation_unit: "*int",
    alarm_text: "*string",
    name: "*string",
};
/** Computes the ViolationUnit calculated field.
 *  Order 17. 1 when both links hold.
 *  Formula: =IF(AND({{RuleEnabled}}, {{FirstHolds}}, {{SecondHolds}}), 1, 0) */
export function calcDisjointChecksViolationUnit(tc) {
    return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.rule_enabled)), erbBool3(vBool(tc.first_holds)), erbBool3(vBool(tc.second_holds)))), () => vI(1), () => vI(0))));
}
/** Computes the AlarmText calculated field.
 *  Order 18. The page's contradiction alert, blank when there is none.
 *  Formula: =IF({{ViolationUnit}} = 1, CONCAT("Contradiction found. ", {{SubjectLabel}}, " is recorded as both parent and spouse of ", {{ObjectLabel}}, ". Check those facts and the selected disjoint rule."), "") */
export function calcDisjointChecksAlarmText(tc) {
    return toStringPtr(erbIf(erbBool3(erbEq(vInt(tc.violation_unit), vI(1))), () => erbConcat(vS("Contradiction found. "), erbText(vStr(tc.subject_label)), vS(" is recorded as both parent and spouse of "), erbText(vStr(tc.object_label)), vS(". Check those facts and the selected disjoint rule.")), () => vS("")));
}
/** Computes the Name calculated field.
 *  Order 1. The check's key.
 *  Formula: ={{DisjointCheckId}} */
export function calcDisjointChecksName(tc) {
    return toStringPtr(vStrPlain(tc.disjoint_check_id));
}
/** Computes every calculated field of the row in dependency order. */
export function computeDisjointChecks(tc) {
    // Level 1
    calcGuard(tc, disjointChecksFieldTypes, "violation_unit", () => { tc.violation_unit = calcDisjointChecksViolationUnit(tc); });
    calcGuard(tc, disjointChecksFieldTypes, "name", () => { tc.name = calcDisjointChecksName(tc); });
    // Level 2
    calcGuard(tc, disjointChecksFieldTypes, "alarm_text", () => { tc.alarm_text = calcDisjointChecksAlarmText(tc); });
    return tc;
}
/** Reads DisjointChecks rows from a JSON array file. */
export function loadDisjointChecksRows(file) {
    return loadRows(file, { fields: disjointChecksFieldTypes });
}
const vocabulariesFieldTypes = {
    vocabulary_id: "string",
    label: "string",
    namespace: "string",
    homepage: "*string",
    sort_order: "int",
    name: "*string",
};
/** Computes the Name calculated field.
 *  Order 1. The vocabulary's name.
 *  Formula: ={{Label}} */
export function calcVocabulariesName(tc) {
    return toStringPtr(vStrPlain(tc.label));
}
/** Computes every calculated field of the row in dependency order. */
export function computeVocabularies(tc) {
    // Level 1
    calcGuard(tc, vocabulariesFieldTypes, "name", () => { tc.name = calcVocabulariesName(tc); });
    return tc;
}
/** Reads Vocabularies rows from a JSON array file. */
export function loadVocabulariesRows(file) {
    return loadRows(file, { fields: vocabulariesFieldTypes });
}
const vocabularyLinksFieldTypes = {
    vocabulary_link_id: "string",
    thing: "*string",
    property: "*string",
    relation: "string",
    vocabulary: "string",
    local_name: "string",
    sort_order: "int",
    namespace: "*string",
    thing_label: "*string",
    property_label: "*string",
    curie: "*string",
    term_label: "*string",
    name: "*string",
};
/** Computes the Curie calculated field.
 *  Order 1. The outside term as prefix:name.
 *  Formula: =CONCAT({{Vocabulary}}, ":", {{LocalName}}) */
export function calcVocabularyLinksCurie(tc) {
    return toStringPtr(erbConcat(erbText(vStrPlain(tc.vocabulary)), vS(":"), erbText(vStrPlain(tc.local_name))));
}
/** Computes the TermLabel calculated field.
 *  Order 2. The name of the thing or property the link is about.
 *  Formula: =IF({{Thing}} = "", {{PropertyLabel}}, {{ThingLabel}}) */
export function calcVocabularyLinksTermLabel(tc) {
    return toStringPtr(erbIf(erbBool3(erbIsBlank(vStr(tc.thing))), () => vStr(tc.property_label), () => vStr(tc.thing_label)));
}
/** Computes the Name calculated field.
 *  Order 3. The link in words.
 *  Formula: =CONCAT({{TermLabel}}, " ", {{Relation}}, " ", {{Curie}}) */
export function calcVocabularyLinksName(tc) {
    return toStringPtr(erbConcat(erbText(vStr(tc.term_label)), vS(" "), erbText(vStrPlain(tc.relation)), vS(" "), erbText(vStr(tc.curie))));
}
/** Computes every calculated field of the row in dependency order. */
export function computeVocabularyLinks(tc) {
    // Level 1
    calcGuard(tc, vocabularyLinksFieldTypes, "curie", () => { tc.curie = calcVocabularyLinksCurie(tc); });
    calcGuard(tc, vocabularyLinksFieldTypes, "term_label", () => { tc.term_label = calcVocabularyLinksTermLabel(tc); });
    // Level 2
    calcGuard(tc, vocabularyLinksFieldTypes, "name", () => { tc.name = calcVocabularyLinksName(tc); });
    return tc;
}
/** Reads VocabularyLinks rows from a JSON array file. */
export function loadVocabularyLinksRows(file) {
    return loadRows(file, { fields: vocabularyLinksFieldTypes });
}
const competencyQuestionsFieldTypes = {
    competency_question_id: "string",
    question: "string",
    subject: "string",
    property: "string",
    object: "string",
    expected: "string",
    rules_on: "string",
    source: "string",
    sort_order: "int",
};
/** Computes every calculated field of the row in dependency order. */
export function computeCompetencyQuestions(tc) {
    return tc;
}
/** Reads CompetencyQuestions rows from a JSON array file. */
export function loadCompetencyQuestionsRows(file) {
    return loadRows(file, { fields: competencyQuestionsFieldTypes });
}
const scenariosFieldTypes = {
    scenario_id: "string",
    graph: "string",
    label: "string",
    note: "*string",
    sort_order: "int",
    button_group: "string",
    is_primary: "bool",
    fact_baseline: "string",
    layout: "*string",
    clears_selection: "bool",
    clears_form_message: "bool",
    everyone_leaves: "bool",
    picks_default: "*bool",
    name: "*string",
    graph_has_facts_to_add: "*bool",
    is_available: "*bool",
};
/** Computes the Name calculated field.
 *  Order 1. The button's text.
 *  Formula: ={{Label}} */
export function calcScenariosName(tc) {
    return toStringPtr(vStrPlain(tc.label));
}
/** Computes the IsAvailable calculated field.
 *  Order 8. False only for Add next fact once every listed fact is in effect.
 *  Formula: =OR({{FactBaseline}} <> "next", {{GraphHasFactsToAdd}}) */
export function calcScenariosIsAvailable(tc) {
    return toBoolPtr(erbOr(erbBool3(erbNe(erbNullif(vStrPlain(tc.fact_baseline)), vS("next"))), erbBool3(vBool(tc.graph_has_facts_to_add))));
}
/** Computes every calculated field of the row in dependency order. */
export function computeScenarios(tc) {
    // Level 1
    calcGuard(tc, scenariosFieldTypes, "name", () => { tc.name = calcScenariosName(tc); });
    calcGuard(tc, scenariosFieldTypes, "is_available", () => { tc.is_available = calcScenariosIsAvailable(tc); });
    return tc;
}
/** Reads Scenarios rows from a JSON array file. */
export function loadScenariosRows(file) {
    return loadRows(file, { fields: scenariosFieldTypes });
}
const scenarioFactChangesFieldTypes = {
    scenario_fact_change_id: "string",
    scenario: "string",
    subject: "string",
    property: "string",
    object_key: "*string",
    action: "string",
    adds_to_list: "bool",
    sort_order: "int",
    name: "*string",
};
/** Computes the Name calculated field.
 *  Order 1. The change's key.
 *  Formula: ={{ScenarioFactChangeId}} */
export function calcScenarioFactChangesName(tc) {
    return toStringPtr(vStrPlain(tc.scenario_fact_change_id));
}
/** Computes every calculated field of the row in dependency order. */
export function computeScenarioFactChanges(tc) {
    // Level 1
    calcGuard(tc, scenarioFactChangesFieldTypes, "name", () => { tc.name = calcScenarioFactChangesName(tc); });
    return tc;
}
/** Reads ScenarioFactChanges rows from a JSON array file. */
export function loadScenarioFactChangesRows(file) {
    return loadRows(file, { fields: scenarioFactChangesFieldTypes });
}
const scenarioRuleSettingsFieldTypes = {
    scenario_rule_setting_id: "string",
    scenario: "string",
    rule: "string",
    is_enabled: "bool",
    name: "*string",
};
/** Computes the Name calculated field.
 *  Order 1. The setting's key.
 *  Formula: ={{ScenarioRuleSettingId}} */
export function calcScenarioRuleSettingsName(tc) {
    return toStringPtr(vStrPlain(tc.scenario_rule_setting_id));
}
/** Computes every calculated field of the row in dependency order. */
export function computeScenarioRuleSettings(tc) {
    // Level 1
    calcGuard(tc, scenarioRuleSettingsFieldTypes, "name", () => { tc.name = calcScenarioRuleSettingsName(tc); });
    return tc;
}
/** Reads ScenarioRuleSettings rows from a JSON array file. */
export function loadScenarioRuleSettingsRows(file) {
    return loadRows(file, { fields: scenarioRuleSettingsFieldTypes });
}
const scenarioPicksFieldTypes = {
    scenario_pick_id: "string",
    scenario: "string",
    pick_kind: "string",
    pick: "string",
    is_on: "bool",
    name: "*string",
};
/** Computes the Name calculated field.
 *  Order 1. The row's key.
 *  Formula: ={{ScenarioPickId}} */
export function calcScenarioPicksName(tc) {
    return toStringPtr(vStrPlain(tc.scenario_pick_id));
}
/** Computes every calculated field of the row in dependency order. */
export function computeScenarioPicks(tc) {
    // Level 1
    calcGuard(tc, scenarioPicksFieldTypes, "name", () => { tc.name = calcScenarioPicksName(tc); });
    return tc;
}
/** Reads ScenarioPicks rows from a JSON array file. */
export function loadScenarioPicksRows(file) {
    return loadRows(file, { fields: scenarioPicksFieldTypes });
}
const scenarioDeparturesFieldTypes = {
    scenario_departure_id: "string",
    scenario: "string",
    thing: "string",
    name: "*string",
};
/** Computes the Name calculated field.
 *  Order 1. The row's key.
 *  Formula: ={{ScenarioDepartureId}} */
export function calcScenarioDeparturesName(tc) {
    return toStringPtr(vStrPlain(tc.scenario_departure_id));
}
/** Computes every calculated field of the row in dependency order. */
export function computeScenarioDepartures(tc) {
    // Level 1
    calcGuard(tc, scenarioDeparturesFieldTypes, "name", () => { tc.name = calcScenarioDeparturesName(tc); });
    return tc;
}
/** Reads ScenarioDepartures rows from a JSON array file. */
export function loadScenarioDeparturesRows(file) {
    return loadRows(file, { fields: scenarioDeparturesFieldTypes });
}
const nodeLayoutsFieldTypes = {
    node_layout_id: "string",
    layout: "string",
    node_key: "string",
    x: "int",
    y: "int",
    name: "*string",
};
/** Computes the Name calculated field.
 *  Order 1. The position's key.
 *  Formula: ={{NodeLayoutId}} */
export function calcNodeLayoutsName(tc) {
    return toStringPtr(vStrPlain(tc.node_layout_id));
}
/** Computes every calculated field of the row in dependency order. */
export function computeNodeLayouts(tc) {
    // Level 1
    calcGuard(tc, nodeLayoutsFieldTypes, "name", () => { tc.name = calcNodeLayoutsName(tc); });
    return tc;
}
/** Reads NodeLayouts rows from a JSON array file. */
export function loadNodeLayoutsRows(file) {
    return loadRows(file, { fields: nodeLayoutsFieldTypes });
}
const layoutSlotsFieldTypes = {
    layout_slot_id: "string",
    sort_order: "int",
    x: "int",
    y: "int",
    name: "*string",
};
/** Computes the Name calculated field.
 *  Order 1. The slot's key.
 *  Formula: ={{LayoutSlotId}} */
export function calcLayoutSlotsName(tc) {
    return toStringPtr(vStrPlain(tc.layout_slot_id));
}
/** Computes every calculated field of the row in dependency order. */
export function computeLayoutSlots(tc) {
    // Level 1
    calcGuard(tc, layoutSlotsFieldTypes, "name", () => { tc.name = calcLayoutSlotsName(tc); });
    return tc;
}
/** Reads LayoutSlots rows from a JSON array file. */
export function loadLayoutSlotsRows(file) {
    return loadRows(file, { fields: layoutSlotsFieldTypes });
}
const pageTextsFieldTypes = {
    page_text_id: "string",
    text: "string",
    name: "*string",
};
/** Computes the Name calculated field.
 *  Order 1. The string's key.
 *  Formula: ={{PageTextId}} */
export function calcPageTextsName(tc) {
    return toStringPtr(vStrPlain(tc.page_text_id));
}
/** Computes every calculated field of the row in dependency order. */
export function computePageTexts(tc) {
    // Level 1
    calcGuard(tc, pageTextsFieldTypes, "name", () => { tc.name = calcPageTextsName(tc); });
    return tc;
}
/** Reads PageTexts rows from a JSON array file. */
export function loadPageTextsRows(file) {
    return loadRows(file, { fields: pageTextsFieldTypes });
}
const enginesFieldTypes = {
    engine_id: "string",
    label: "string",
    substrate: "string",
    is_default: "bool",
    description: "string",
    sort_order: "int",
    name: "*string",
};
/** Computes the Name calculated field.
 *  Order 1. The engine's name.
 *  Formula: ={{Label}} */
export function calcEnginesName(tc) {
    return toStringPtr(vStrPlain(tc.label));
}
/** Computes every calculated field of the row in dependency order. */
export function computeEngines(tc) {
    // Level 1
    calcGuard(tc, enginesFieldTypes, "name", () => { tc.name = calcEnginesName(tc); });
    return tc;
}
/** Reads Engines rows from a JSON array file. */
export function loadEnginesRows(file) {
    return loadRows(file, { fields: enginesFieldTypes });
}
const rulebookToolsFieldTypes = {
    rulebook_tool_id: "string",
    label: "string",
    adds: "string",
    href: "*string",
    link_text: "*string",
    sort_order: "int",
    form: "string",
    name: "*string",
};
/** Computes the Name calculated field.
 *  Order 1. The tool's name.
 *  Formula: ={{Label}} */
export function calcRulebookToolsName(tc) {
    return toStringPtr(vStrPlain(tc.label));
}
/** Computes every calculated field of the row in dependency order. */
export function computeRulebookTools(tc) {
    // Level 1
    calcGuard(tc, rulebookToolsFieldTypes, "name", () => { tc.name = calcRulebookToolsName(tc); });
    return tc;
}
/** Reads RulebookTools rows from a JSON array file. */
export function loadRulebookToolsRows(file) {
    return loadRows(file, { fields: rulebookToolsFieldTypes });
}
const stopsFieldTypes = {
    stop_id: "string",
    number: "int",
    label: "string",
    chip_label: "string",
    shows: "string",
    adds: "string",
    editor_path: "string",
    form: "string",
    file_kind: "*string",
    opens_alone: "*string",
    name: "*string",
};
/** Computes the Name calculated field.
 *  Order 1. The stop's name.
 *  Formula: ={{Label}} */
export function calcStopsName(tc) {
    return toStringPtr(vStrPlain(tc.label));
}
/** Computes every calculated field of the row in dependency order. */
export function computeStops(tc) {
    // Level 1
    calcGuard(tc, stopsFieldTypes, "name", () => { tc.name = calcStopsName(tc); });
    return tc;
}
/** Reads Stops rows from a JSON array file. */
export function loadStopsRows(file) {
    return loadRows(file, { fields: stopsFieldTypes });
}
const rulebookVersionsFieldTypes = {
    rulebook_version_id: "string",
    number: "*int",
    version_name: "*string",
    hash: "*string",
    saved_at: "*string",
    base_number: "*int",
    engine: "*string",
    town: "*string",
    is_template: "*bool",
    set_aside_at: "*string",
    rows_json: "*string",
    name: "*string",
};
/** Computes the Name calculated field.
 *  Order 1. The version as the Versions page names it.
 *  Formula: =CONCAT("v", {{Number}}) */
export function calcRulebookVersionsName(tc) {
    return toStringPtr(erbConcat(vS("v"), erbText(vInt(tc.number))));
}
/** Computes every calculated field of the row in dependency order. */
export function computeRulebookVersions(tc) {
    // Level 1
    calcGuard(tc, rulebookVersionsFieldTypes, "name", () => { tc.name = calcRulebookVersionsName(tc); });
    return tc;
}
/** Reads RulebookVersions rows from a JSON array file. */
export function loadRulebookVersionsRows(file) {
    return loadRows(file, { fields: rulebookVersionsFieldTypes });
}
const rulebookEditsFieldTypes = {
    rulebook_edit_id: "string",
    baseline: "*string",
    change_number: "*int",
    step_in_change: "*int",
    table_name: "*string",
    row_key: "*string",
    before_json: "*string",
    after_json: "*string",
    row_index: "*int",
    is_undone: "*bool",
    edited_at: "*string",
    name: "*string",
};
/** Computes the Name calculated field.
 *  Order 1. The row as the list of edits names it.
 *  Formula: =CONCAT({{TableName}}, " ", {{RowKey}}) */
export function calcRulebookEditsName(tc) {
    return toStringPtr(erbConcat(erbText(vStr(tc.table_name)), vS(" "), erbText(vStr(tc.row_key))));
}
/** Computes every calculated field of the row in dependency order. */
export function computeRulebookEdits(tc) {
    // Level 1
    calcGuard(tc, rulebookEditsFieldTypes, "name", () => { tc.name = calcRulebookEditsName(tc); });
    return tc;
}
/** Reads RulebookEdits rows from a JSON array file. */
export function loadRulebookEditsRows(file) {
    return loadRows(file, { fields: rulebookEditsFieldTypes });
}
const eRBTablesFieldTypes = {
    erb_table_id: "string",
    table_name: "*string",
    description: "*string",
    is_meta_table: "*bool",
    is_tenant_scoped: "*bool",
    tenant_parent_table: "*string",
    tenant_parent_field: "*string",
    sort_order: "*int",
};
/** Computes every calculated field of the row in dependency order. */
export function computeERBTables(tc) {
    return tc;
}
/** Reads ERBTables rows from a JSON array file. */
export function loadERBTablesRows(file) {
    return loadRows(file, { fields: eRBTablesFieldTypes });
}
const eRBFieldsFieldTypes = {
    erb_field_id: "string",
    erb_table: "*string",
    field_name: "*string",
    field_type: "*string",
    datatype: "*string",
    is_primary_key: "*bool",
    description: "*string",
};
/** Computes every calculated field of the row in dependency order. */
export function computeERBFields(tc) {
    return tc;
}
/** Reads ERBFields rows from a JSON array file. */
export function loadERBFieldsRows(file) {
    return loadRows(file, { fields: eRBFieldsFieldTypes });
}
const eRBRolesFieldTypes = {
    erb_role_id: "string",
    title: "*string",
    description: "*string",
    default_crud: "*string",
    default_row_filter: "*string",
    is_admin_equivalent: "*bool",
    is_tenant_exempt: "*bool",
    sort_order: "*int",
};
/** Computes every calculated field of the row in dependency order. */
export function computeERBRoles(tc) {
    return tc;
}
/** Reads ERBRoles rows from a JSON array file. */
export function loadERBRolesRows(file) {
    return loadRows(file, { fields: eRBRolesFieldTypes });
}
const eRBUsersFieldTypes = {
    erb_user_id: "string",
    email_address: "*string",
    display_name: "*string",
    erb_role: "*string",
    external_user_id: "*string",
    is_active: "*bool",
};
/** Computes every calculated field of the row in dependency order. */
export function computeERBUsers(tc) {
    return tc;
}
/** Reads ERBUsers rows from a JSON array file. */
export function loadERBUsersRows(file) {
    return loadRows(file, { fields: eRBUsersFieldTypes });
}
const eRBRoleTablePermissionsFieldTypes = {
    erb_role_table_permission_id: "string",
    erb_role: "*string",
    erb_table: "*string",
    crud: "*string",
    row_filter: "*string",
};
/** Computes every calculated field of the row in dependency order. */
export function computeERBRoleTablePermissions(tc) {
    return tc;
}
/** Reads ERBRoleTablePermissions rows from a JSON array file. */
export function loadERBRoleTablePermissionsRows(file) {
    return loadRows(file, { fields: eRBRoleTablePermissionsFieldTypes });
}
const eRBRoleFieldPermissionsFieldTypes = {
    erb_role_field_permission_id: "string",
    erb_role: "*string",
    erb_field: "*string",
    crud: "*string",
};
/** Computes every calculated field of the row in dependency order. */
export function computeERBRoleFieldPermissions(tc) {
    return tc;
}
/** Reads ERBRoleFieldPermissions rows from a JSON array file. */
export function loadERBRoleFieldPermissionsRows(file) {
    return loadRows(file, { fields: eRBRoleFieldPermissionsFieldTypes });
}
const eRBContextVariablesFieldTypes = {
    erb_context_variable_id: "string",
    datatype: "*string",
    source: "*string",
    claim_path: "*string",
    resolver_sql: "*string",
    description: "*string",
};
/** Computes every calculated field of the row in dependency order. */
export function computeERBContextVariables(tc) {
    return tc;
}
/** Reads ERBContextVariables rows from a JSON array file. */
export function loadERBContextVariablesRows(file) {
    return loadRows(file, { fields: eRBContextVariablesFieldTypes });
}
const eRBPackagesFieldTypes = {
    erb_package_id: "string",
    title: "*string",
    description: "*string",
    primary_phase: "*string",
    sort_order: "*int",
};
/** Computes every calculated field of the row in dependency order. */
export function computeERBPackages(tc) {
    return tc;
}
/** Reads ERBPackages rows from a JSON array file. */
export function loadERBPackagesRows(file) {
    return loadRows(file, { fields: eRBPackagesFieldTypes });
}
const eRBEpicsFieldTypes = {
    erb_epic_id: "string",
    title: "*string",
    description: "*string",
    price_adjustment: "*float64",
    single_package: "*bool",
    image_url: "*string",
    erb_package: "*string",
    sort_order: "*int",
};
/** Computes every calculated field of the row in dependency order. */
export function computeERBEpics(tc) {
    return tc;
}
/** Reads ERBEpics rows from a JSON array file. */
export function loadERBEpicsRows(file) {
    return loadRows(file, { fields: eRBEpicsFieldTypes });
}
const eRBFeaturesFieldTypes = {
    erb_feature_id: "string",
    title: "*string",
    erb_epic: "*string",
    erb_package: "*string",
    sort_order: "*int",
};
/** Computes every calculated field of the row in dependency order. */
export function computeERBFeatures(tc) {
    return tc;
}
/** Reads ERBFeatures rows from a JSON array file. */
export function loadERBFeaturesRows(file) {
    return loadRows(file, { fields: eRBFeaturesFieldTypes });
}
const eRBEffortClassesFieldTypes = {
    erb_effort_class_id: "string",
    title: "*string",
    complexity_weight: "*float64",
    sort_order: "*int",
};
/** Computes every calculated field of the row in dependency order. */
export function computeERBEffortClasses(tc) {
    return tc;
}
/** Reads ERBEffortClasses rows from a JSON array file. */
export function loadERBEffortClassesRows(file) {
    return loadRows(file, { fields: eRBEffortClassesFieldTypes });
}
const eRBDeliveryDisciplinesFieldTypes = {
    erb_delivery_discipline_id: "string",
    title: "*string",
    share_percent: "*float64",
    description: "*string",
    client_visible: "*bool",
    sort_order: "*int",
};
/** Computes every calculated field of the row in dependency order. */
export function computeERBDeliveryDisciplines(tc) {
    return tc;
}
/** Reads ERBDeliveryDisciplines rows from a JSON array file. */
export function loadERBDeliveryDisciplinesRows(file) {
    return loadRows(file, { fields: eRBDeliveryDisciplinesFieldTypes });
}
const eRBBuildPhasesFieldTypes = {
    erb_build_phase_id: "string",
    phase_number: "*int",
    title: "*string",
    description: "*string",
    price_adjustment: "*float64",
    single_package: "*bool",
    image_url: "*string",
    quoted_price: "*float64",
    duration_months: "*float64",
    phase_kind: "*string",
    is_current_bid: "*bool",
};
/** Computes every calculated field of the row in dependency order. */
export function computeERBBuildPhases(tc) {
    return tc;
}
/** Reads ERBBuildPhases rows from a JSON array file. */
export function loadERBBuildPhasesRows(file) {
    return loadRows(file, { fields: eRBBuildPhasesFieldTypes });
}
const eRBUserStoriesFieldTypes = {
    erb_user_story_id: "string",
    req_id: "*string",
    story_text: "*string",
    short_title: "*string",
    description: "*string",
    image_url: "*string",
    erb_build_phase: "*string",
    erb_epic: "*string",
    erb_feature: "*string",
    erb_effort_class: "*string",
    depends_on_story: "*string",
    needs_new_rulebook_modelling: "*bool",
    spike_coverage_percent: "*float64",
    rulebook_gap_note: "*string",
    roadblock: "*string",
    is_in_scope: "*bool",
    erb_role: "*string",
    price: "*float64",
    priority: "*int",
    is_offered: "*bool",
    is_included_by_default: "*bool",
    is_required: "*bool",
};
/** Computes every calculated field of the row in dependency order. */
export function computeERBUserStories(tc) {
    return tc;
}
/** Reads ERBUserStories rows from a JSON array file. */
export function loadERBUserStoriesRows(file) {
    return loadRows(file, { fields: eRBUserStoriesFieldTypes });
}
const eRBAcceptanceCriteriaFieldTypes = {
    erb_acceptance_criterion_id: "string",
    erb_user_story: "*string",
    criterion: "*string",
    sort_order: "*int",
    depends_on_criterion: "*string",
    is_accepted: "*bool",
    accepted_at: "*string",
    accepted_by: "*string",
};
/** Computes every calculated field of the row in dependency order. */
export function computeERBAcceptanceCriteria(tc) {
    return tc;
}
/** Reads ERBAcceptanceCriteria rows from a JSON array file. */
export function loadERBAcceptanceCriteriaRows(file) {
    return loadRows(file, { fields: eRBAcceptanceCriteriaFieldTypes });
}
const eRBProposalSectionsFieldTypes = {
    erb_proposal_section_id: "string",
    section_key: "*string",
    title: "*string",
    body: "*string",
    mode: "*string",
    sort_order: "*int",
    client_visible: "*bool",
};
/** Computes every calculated field of the row in dependency order. */
export function computeERBProposalSections(tc) {
    return tc;
}
/** Reads ERBProposalSections rows from a JSON array file. */
export function loadERBProposalSectionsRows(file) {
    return loadRows(file, { fields: eRBProposalSectionsFieldTypes });
}
const eRBStatusSnapshotsFieldTypes = {
    erb_status_snapshot_id: "string",
    taken_at: "*string",
    erb_build_phase: "*string",
    stories_in_scope: "*int",
    criteria_total: "*int",
    criteria_accepted: "*int",
    units_total: "*float64",
    units_accepted: "*float64",
    accepted_percent: "*float64",
    note: "*string",
};
/** Computes every calculated field of the row in dependency order. */
export function computeERBStatusSnapshots(tc) {
    return tc;
}
/** Reads ERBStatusSnapshots rows from a JSON array file. */
export function loadERBStatusSnapshotsRows(file) {
    return loadRows(file, { fields: eRBStatusSnapshotsFieldTypes });
}
const eRBStoryDependenciesFieldTypes = {
    erb_story_dependency_id: "string",
    erb_user_story: "*string",
    depends_on_story: "*string",
    note: "*string",
};
/** Computes every calculated field of the row in dependency order. */
export function computeERBStoryDependencies(tc) {
    return tc;
}
/** Reads ERBStoryDependencies rows from a JSON array file. */
export function loadERBStoryDependenciesRows(file) {
    return loadRows(file, { fields: eRBStoryDependenciesFieldTypes });
}
const eRBProposalLinesFieldTypes = {
    erb_proposal_line_id: "string",
    title: "*string",
    description: "*string",
    kind: "*string",
    basis: "*string",
    amount: "*float64",
    percent: "*float64",
    hours: "*float64",
    hourly_rate: "*float64",
    recurrence: "*string",
    yearly_amount: "*float64",
    is_optional: "*bool",
    is_included_by_default: "*bool",
    is_estimate: "*bool",
    line_group: "*string",
    sort_order: "*int",
};
/** Computes every calculated field of the row in dependency order. */
export function computeERBProposalLines(tc) {
    return tc;
}
/** Reads ERBProposalLines rows from a JSON array file. */
export function loadERBProposalLinesRows(file) {
    return loadRows(file, { fields: eRBProposalLinesFieldTypes });
}
const eRBDiscountTiersFieldTypes = {
    erb_discount_tier_id: "string",
    title: "*string",
    minimum_amount: "*float64",
    percent: "*float64",
    sort_order: "*int",
};
/** Computes every calculated field of the row in dependency order. */
export function computeERBDiscountTiers(tc) {
    return tc;
}
/** Reads ERBDiscountTiers rows from a JSON array file. */
export function loadERBDiscountTiersRows(file) {
    return loadRows(file, { fields: eRBDiscountTiersFieldTypes });
}
const appUsersFieldTypes = {
    app_user_id: "string",
    email_address: "string",
    display_name: "*string",
    app_role: "*string",
    is_active: "bool",
    name: "*string",
};
/** Computes the Name calculated field.
 *  Order 1. Display label for this person.
 *  Formula: ={{DisplayName}} */
export function calcAppUsersName(tc) {
    return toStringPtr(vStr(tc.display_name));
}
/** Computes every calculated field of the row in dependency order. */
export function computeAppUsers(tc) {
    // Level 1
    calcGuard(tc, appUsersFieldTypes, "name", () => { tc.name = calcAppUsersName(tc); });
    return tc;
}
/** Reads AppUsers rows from a JSON array file. */
export function loadAppUsersRows(file) {
    return loadRows(file, { fields: appUsersFieldTypes });
}
const appRolesFieldTypes = {
    app_role_id: "string",
    title: "*string",
    description: "*string",
    name: "*string",
};
/** Computes the Name calculated field.
 *  Order 1. Display label for this role.
 *  Formula: ={{Title}} */
export function calcAppRolesName(tc) {
    return toStringPtr(vStr(tc.title));
}
/** Computes every calculated field of the row in dependency order. */
export function computeAppRoles(tc) {
    // Level 1
    calcGuard(tc, appRolesFieldTypes, "name", () => { tc.name = calcAppRolesName(tc); });
    return tc;
}
/** Reads AppRoles rows from a JSON array file. */
export function loadAppRolesRows(file) {
    return loadRows(file, { fields: appRolesFieldTypes });
}
const eRBCustomizationsFieldTypes = {
    erb_customization_id: "string",
    name: "string",
    customization_type: "*string",
    sql_code: "*string",
    sql_target: "*string",
};
/** Computes every calculated field of the row in dependency order. */
export function computeERBCustomizations(tc) {
    return tc;
}
/** Reads ERBCustomizations rows from a JSON array file. */
export function loadERBCustomizationsRows(file) {
    return loadRows(file, { fields: eRBCustomizationsFieldTypes });
}
const townsFieldTypes = {
    town_id: "string",
    name: "*string",
    label: "string",
    app_user: "string",
    created_at: "string",
    started_from: "*string",
};
/** Computes the Name calculated field.
 *  Order 1. The town as it is named.
 *  Formula: ={{Label}} */
export function calcTownsName(tc) {
    return toStringPtr(vStrPlain(tc.label));
}
/** Computes every calculated field of the row in dependency order. */
export function computeTowns(tc) {
    // Level 1
    calcGuard(tc, townsFieldTypes, "name", () => { tc.name = calcTownsName(tc); });
    return tc;
}
/** Reads Towns rows from a JSON array file. */
export function loadTownsRows(file) {
    return loadRows(file, { fields: townsFieldTypes });
}
/** Bounds the runner's passes over the dataset. */
export const calculatedFieldCount = 85;
/** Every table, in rulebook order. */
export const erbTables = [
    { name: "__meta__", file: "__meta__", rulebookRows: 14, fields: __meta__FieldTypes,
        columns: { meta_key: "MetaKey", name: "Name", value_type: "ValueType", string_value: "StringValue", json_value: "JsonValue" },
        stored: ["meta_key", "value_type", "string_value", "json_value"],
        compute: (row) => compute__meta__(row),
        calcs: [
            { field: "name", deps: ["meta_key"], run: (tc) => calcGuard(tc, __meta__FieldTypes, "name", () => { tc.name = calc__meta__Name(tc); }) },
        ],
        lookups: [],
        aggregations: [] },
    { name: "Graphs", file: "graphs", rulebookRows: 1, fields: graphsFieldTypes,
        columns: { graph_id: "GraphId", label: "Label", literal_quote: "LiteralQuote", literal_type_marker: "LiteralTypeMarker", built_in_source_text: "BuiltInSourceText", user_source_text: "UserSourceText", no_conclusions_text: "NoConclusionsText", rounds: "Rounds", big_school_min_size: "BigSchoolMinSize", big_school_is_on: "BigSchoolIsOn", big_school_student_is_on: "BigSchoolStudentIsOn", empty_building_is_on: "EmptyBuildingIsOn", street_friends_play_is_on: "StreetFriendsPlayIsOn", street_juggler_is_on: "StreetJugglerIsOn", street_sibling_fights_is_on: "StreetSiblingFightsIsOn", street_favorite_color_is_on: "StreetFavoriteColorIsOn", street_address_is_on: "StreetAddressIsOn", street_student_cap_is_on: "StreetStudentCapIsOn", street_go_to_school_is_on: "StreetGoToSchoolIsOn", street_big_school_is_on: "StreetBigSchoolIsOn", street_school_bus_is_on: "StreetSchoolBusIsOn", street_empty_school_is_on: "StreetEmptySchoolIsOn", street_speed: "StreetSpeed", street_note_is_closed: "StreetNoteIsClosed", name: "Name", count_of_stated_facts: "CountOfStatedFacts", count_of_conclusions: "CountOfConclusions", count_of_violations: "CountOfViolations", is_consistent: "IsConsistent", count_of_pending_conclusions: "CountOfPendingConclusions", is_complete: "IsComplete", conclusions_message: "ConclusionsMessage", count_of_facts_to_add: "CountOfFactsToAdd", has_facts_to_add: "HasFactsToAdd", next_fact_sort_order: "NextFactSortOrder", max_activation_seq: "MaxActivationSeq", next_activation_seq: "NextActivationSeq", max_listed_sort_order: "MaxListedSortOrder", next_listed_sort_order: "NextListedSortOrder", max_sort_order: "MaxSortOrder", next_candidate_sort_order: "NextCandidateSortOrder" },
        stored: ["graph_id", "label", "literal_quote", "literal_type_marker", "built_in_source_text", "user_source_text", "no_conclusions_text", "rounds", "big_school_min_size", "big_school_is_on", "big_school_student_is_on", "empty_building_is_on", "street_friends_play_is_on", "street_juggler_is_on", "street_sibling_fights_is_on", "street_favorite_color_is_on", "street_address_is_on", "street_student_cap_is_on", "street_go_to_school_is_on", "street_big_school_is_on", "street_school_bus_is_on", "street_empty_school_is_on", "street_speed", "street_note_is_closed"],
        compute: (row) => computeGraphs(row),
        calcs: [
            { field: "name", deps: ["label"], run: (tc) => calcGuard(tc, graphsFieldTypes, "name", () => { tc.name = calcGraphsName(tc); }) },
            { field: "is_consistent", deps: ["count_of_violations"], run: (tc) => calcGuard(tc, graphsFieldTypes, "is_consistent", () => { tc.is_consistent = calcGraphsIsConsistent(tc); }) },
            { field: "is_complete", deps: ["count_of_pending_conclusions"], run: (tc) => calcGuard(tc, graphsFieldTypes, "is_complete", () => { tc.is_complete = calcGraphsIsComplete(tc); }) },
            { field: "conclusions_message", deps: ["count_of_conclusions", "no_conclusions_text"], run: (tc) => calcGuard(tc, graphsFieldTypes, "conclusions_message", () => { tc.conclusions_message = calcGraphsConclusionsMessage(tc); }) },
            { field: "has_facts_to_add", deps: ["count_of_facts_to_add"], run: (tc) => calcGuard(tc, graphsFieldTypes, "has_facts_to_add", () => { tc.has_facts_to_add = calcGraphsHasFactsToAdd(tc); }) },
            { field: "next_activation_seq", deps: ["max_activation_seq"], run: (tc) => calcGuard(tc, graphsFieldTypes, "next_activation_seq", () => { tc.next_activation_seq = calcGraphsNextActivationSeq(tc); }) },
            { field: "next_listed_sort_order", deps: ["max_listed_sort_order"], run: (tc) => calcGuard(tc, graphsFieldTypes, "next_listed_sort_order", () => { tc.next_listed_sort_order = calcGraphsNextListedSortOrder(tc); }) },
            { field: "next_candidate_sort_order", deps: ["max_sort_order"], run: (tc) => calcGuard(tc, graphsFieldTypes, "next_candidate_sort_order", () => { tc.next_candidate_sort_order = calcGraphsNextCandidateSortOrder(tc); }) },
        ],
        lookups: [],
        aggregations: [
            { field: "count_of_stated_facts", op: "SUM", table: "statements", target: "in_effect_unit", criteria: [{ range: "graph", kind: "field", field: "graph_id" }] },
            { field: "count_of_conclusions", op: "SUM", table: "statements", target: "conclusion_unit", criteria: [{ range: "graph", kind: "field", field: "graph_id" }] },
            { field: "count_of_violations", op: "SUM", table: "disjoint_checks", target: "violation_unit", criteria: [{ range: "graph", kind: "field", field: "graph_id" }] },
            { field: "count_of_pending_conclusions", op: "SUM", table: "statements", target: "pending_unit", criteria: [{ range: "graph", kind: "field", field: "graph_id" }] },
            { field: "count_of_facts_to_add", op: "SUM", table: "statements", target: "listed_off_unit", criteria: [{ range: "graph", kind: "field", field: "graph_id" }] },
            { field: "next_fact_sort_order", op: "MIN", table: "statements", target: "sort_order", criteria: [{ range: "graph", kind: "field", field: "graph_id" }, { range: "listed_off_unit", kind: "literal", literal: vI(1) }] },
            { field: "max_activation_seq", op: "MAX", table: "statements", target: "activation_seq", criteria: [{ range: "graph", kind: "field", field: "graph_id" }] },
            { field: "max_listed_sort_order", op: "MAX", table: "statements", target: "sort_order", criteria: [{ range: "graph", kind: "field", field: "graph_id" }, { range: "listed_unit", kind: "literal", literal: vI(1) }] },
            { field: "max_sort_order", op: "MAX", table: "statements", target: "sort_order", criteria: [{ range: "graph", kind: "field", field: "graph_id" }] },
        ] },
    { name: "Rules", file: "rules", rulebookRows: 8, fields: rulesFieldTypes,
        columns: { rule_id: "RuleId", label: "Label", explanation: "Explanation", is_enabled: "IsEnabled", sort_order: "SortOrder", is_addition: "IsAddition", name: "Name" },
        stored: ["rule_id", "label", "explanation", "is_enabled", "sort_order", "is_addition"],
        compute: (row) => computeRules(row),
        calcs: [
            { field: "name", deps: ["label"], run: (tc) => calcGuard(tc, rulesFieldTypes, "name", () => { tc.name = calcRulesName(tc); }) },
        ],
        lookups: [],
        aggregations: [] },
    { name: "FiringKinds", file: "firing_kinds", rulebookRows: 9, fields: firingKindsFieldTypes,
        columns: { firing_kind_id: "FiringKindId", rule: "Rule", wording: "Wording", sort_order: "SortOrder", name: "Name", rule_enabled: "RuleEnabled" },
        stored: ["firing_kind_id", "rule", "wording", "sort_order"],
        compute: (row) => computeFiringKinds(row),
        calcs: [
            { field: "name", deps: ["wording"], run: (tc) => calcGuard(tc, firingKindsFieldTypes, "name", () => { tc.name = calcFiringKindsName(tc); }) },
        ],
        lookups: [
            { field: "rule_enabled", target: "rules", ret: "is_enabled", key: "rule", match: "rule_id" },
        ],
        aggregations: [] },
    { name: "Things", file: "things", rulebookRows: 9, fields: thingsFieldTypes,
        columns: { thing_id: "ThingId", label: "Label", kind: "Kind", sort_order: "SortOrder", portrait: "Portrait", sub_class_of: "SubClassOf", portrait_name: "PortraitName", portrait_page: "PortraitPage", portrait_image: "PortraitImage", name: "Name", node_key: "NodeKey", count_of_children: "CountOfChildren", count_of_grandchildren: "CountOfGrandchildren", count_of_descendants: "CountOfDescendants", count_as_place: "CountAsPlace", count_as_subject: "CountAsSubject", count_as_object: "CountAsObject", is_in_graph: "IsInGraph", node_kind: "NodeKind" },
        stored: ["thing_id", "label", "kind", "sort_order", "portrait", "sub_class_of"],
        compute: (row) => computeThings(row),
        calcs: [
            { field: "name", deps: ["label"], run: (tc) => calcGuard(tc, thingsFieldTypes, "name", () => { tc.name = calcThingsName(tc); }) },
            { field: "node_key", deps: ["thing_id"], run: (tc) => calcGuard(tc, thingsFieldTypes, "node_key", () => { tc.node_key = calcThingsNodeKey(tc); }) },
            { field: "is_in_graph", deps: ["count_as_subject", "count_as_object"], run: (tc) => calcGuard(tc, thingsFieldTypes, "is_in_graph", () => { tc.is_in_graph = calcThingsIsInGraph(tc); }) },
            { field: "node_kind", deps: ["kind", "count_as_place"], run: (tc) => calcGuard(tc, thingsFieldTypes, "node_kind", () => { tc.node_kind = calcThingsNodeKind(tc); }) },
        ],
        lookups: [
            { field: "portrait_name", target: "portraits", ret: "display_name", key: "portrait", match: "portrait_id" },
            { field: "portrait_page", target: "portraits", ret: "page", key: "portrait", match: "portrait_id" },
            { field: "portrait_image", target: "portraits", ret: "image", key: "portrait", match: "portrait_id" },
        ],
        aggregations: [
            { field: "count_of_children", op: "SUM", table: "statements", target: "parent_unit", criteria: [{ range: "subject", kind: "field", field: "thing_id" }] },
            { field: "count_of_grandchildren", op: "SUM", table: "statements", target: "grandparent_unit", criteria: [{ range: "subject", kind: "field", field: "thing_id" }] },
            { field: "count_of_descendants", op: "SUM", table: "statements", target: "ancestor_unit", criteria: [{ range: "subject", kind: "field", field: "thing_id" }] },
            { field: "count_as_place", op: "SUM", table: "statements", target: "place_unit", criteria: [{ range: "object_thing", kind: "field", field: "thing_id" }] },
            { field: "count_as_subject", op: "SUM", table: "statements", target: "holds_unit", criteria: [{ range: "subject", kind: "field", field: "thing_id" }] },
            { field: "count_as_object", op: "SUM", table: "statements", target: "holds_unit", criteria: [{ range: "object_thing", kind: "field", field: "thing_id" }] },
        ] },
    { name: "Portraits", file: "portraits", rulebookRows: 14, fields: portraitsFieldTypes,
        columns: { portrait_id: "PortraitId", display_name: "DisplayName", page: "Page", image: "Image", sort_order: "SortOrder", name: "Name" },
        stored: ["portrait_id", "display_name", "page", "image", "sort_order"],
        compute: (row) => computePortraits(row),
        calcs: [
            { field: "name", deps: ["display_name"], run: (tc) => calcGuard(tc, portraitsFieldTypes, "name", () => { tc.name = calcPortraitsName(tc); }) },
        ],
        lookups: [],
        aggregations: [] },
    { name: "PortraitAliases", file: "portrait_aliases", rulebookRows: 32, fields: portraitAliasesFieldTypes,
        columns: { portrait_alias_id: "PortraitAliasId", portrait: "Portrait", name: "Name" },
        stored: ["portrait_alias_id", "portrait"],
        compute: (row) => computePortraitAliases(row),
        calcs: [
            { field: "name", deps: ["portrait_alias_id"], run: (tc) => calcGuard(tc, portraitAliasesFieldTypes, "name", () => { tc.name = calcPortraitAliasesName(tc); }) },
        ],
        lookups: [],
        aggregations: [] },
    { name: "Properties", file: "properties", rulebookRows: 15, fields: propertiesFieldTypes,
        columns: { property_id: "PropertyId", label: "Label", property_kind: "PropertyKind", datatype: "Datatype", is_user_addable: "IsUserAddable", has_one_current_value: "HasOneCurrentValue", is_symmetric: "IsSymmetric", is_transitive: "IsTransitive", is_out_of_ontology: "IsOutOfOntology", pick_group: "PickGroup", domain_class: "DomainClass", range_class: "RangeClass", sort_order: "SortOrder", value_node_label: "ValueNodeLabel", current_value_wording: "CurrentValueWording", input_name: "InputName", record_kind: "RecordKind", record_order: "RecordOrder", name: "Name" },
        stored: ["property_id", "label", "property_kind", "datatype", "is_user_addable", "has_one_current_value", "is_symmetric", "is_transitive", "is_out_of_ontology", "pick_group", "domain_class", "range_class", "sort_order", "value_node_label", "current_value_wording", "input_name", "record_kind", "record_order"],
        compute: (row) => computeProperties(row),
        calcs: [
            { field: "name", deps: ["label"], run: (tc) => calcGuard(tc, propertiesFieldTypes, "name", () => { tc.name = calcPropertiesName(tc); }) },
        ],
        lookups: [],
        aggregations: [] },
    { name: "PropertyAxioms", file: "property_axioms", rulebookRows: 5, fields: propertyAxiomsFieldTypes,
        columns: { property_axiom_id: "PropertyAxiomId", kind: "Kind", property: "Property", first: "First", second: "Second", name: "Name" },
        stored: ["property_axiom_id", "kind", "property", "first", "second"],
        compute: (row) => computePropertyAxioms(row),
        calcs: [
            { field: "name", deps: ["property_axiom_id"], run: (tc) => calcGuard(tc, propertyAxiomsFieldTypes, "name", () => { tc.name = calcPropertyAxiomsName(tc); }) },
        ],
        lookups: [],
        aggregations: [] },
    { name: "Statements", file: "statements", rulebookRows: 271, fields: statementsFieldTypes,
        columns: { statement_id: "StatementId", graph: "Graph", subject: "Subject", property: "Property", object_thing: "ObjectThing", object_value: "ObjectValue", is_listed: "IsListed", is_built_in: "IsBuiltIn", is_detail: "IsDetail", is_stated: "IsStated", activation_seq: "ActivationSeq", sort_order: "SortOrder", subject_label: "SubjectLabel", property_label: "PropertyLabel", object_label: "ObjectLabel", property_datatype: "PropertyDatatype", property_has_one_current_value: "PropertyHasOneCurrentValue", property_is_out_of_ontology: "PropertyIsOutOfOntology", property_domain_class: "PropertyDomainClass", property_range_class: "PropertyRangeClass", literal_quote: "LiteralQuote", literal_type_marker: "LiteralTypeMarker", built_in_source_text: "BuiltInSourceText", user_source_text: "UserSourceText", next_fact_sort_order: "NextFactSortOrder", is_literal: "IsLiteral", object_text: "ObjectText", name: "Name", words: "Words", source: "Source", subject_property_key: "SubjectPropertyKey", latest_sibling_activation_seq: "LatestSiblingActivationSeq", is_in_effect_when_stated: "IsInEffectWhenStated", is_in_effect: "IsInEffect", listed_unit: "ListedUnit", in_effect_unit: "InEffectUnit", listed_off_unit: "ListedOffUnit", is_next_to_add: "IsNextToAdd", count_of_firings_in_round1: "CountOfFiringsInRound1", holds_after_round1: "HoldsAfterRound1", count_of_firings_in_round2: "CountOfFiringsInRound2", holds_after_round2: "HoldsAfterRound2", count_of_firings_in_round3: "CountOfFiringsInRound3", holds: "Holds", is_conclusion: "IsConclusion", holds_unit: "HoldsUnit", conclusion_unit: "ConclusionUnit", concluded_round: "ConcludedRound", ancestor_unit: "AncestorUnit", parent_unit: "ParentUnit", grandparent_unit: "GrandparentUnit", place_unit: "PlaceUnit", first_round_one_order_key: "FirstRoundOneOrderKey", snap_position: "SnapPosition", first_fired_order_key: "FirstFiredOrderKey", subject_node_key: "SubjectNodeKey", object_node_key: "ObjectNodeKey", object_thing_node_kind: "ObjectThingNodeKind", object_node_kind: "ObjectNodeKind", object_value_node_label: "ObjectValueNodeLabel", count_of_violations_as_first: "CountOfViolationsAsFirst", count_of_violations_as_second: "CountOfViolationsAsSecond", is_in_contradiction: "IsInContradiction", count_of_pending_firings: "CountOfPendingFirings", pending_unit: "PendingUnit" },
        stored: ["statement_id", "graph", "subject", "property", "object_thing", "object_value", "is_listed", "is_built_in", "is_detail", "is_stated", "activation_seq", "sort_order"],
        compute: (row) => computeStatements(row),
        calcs: [
            { field: "is_literal", deps: ["object_thing"], run: (tc) => calcGuard(tc, statementsFieldTypes, "is_literal", () => { tc.is_literal = calcStatementsIsLiteral(tc); }) },
            { field: "object_text", deps: ["object_thing", "object_value", "object_label"], run: (tc) => calcGuard(tc, statementsFieldTypes, "object_text", () => { tc.object_text = calcStatementsObjectText(tc); }) },
            { field: "words", deps: ["subject_label", "property_label", "object_thing", "literal_quote", "object_value", "literal_type_marker", "property_datatype", "object_label"], run: (tc) => calcGuard(tc, statementsFieldTypes, "words", () => { tc.words = calcStatementsWords(tc); }) },
            { field: "source", deps: ["is_built_in", "built_in_source_text", "user_source_text"], run: (tc) => calcGuard(tc, statementsFieldTypes, "source", () => { tc.source = calcStatementsSource(tc); }) },
            { field: "subject_property_key", deps: ["subject", "property"], run: (tc) => calcGuard(tc, statementsFieldTypes, "subject_property_key", () => { tc.subject_property_key = calcStatementsSubjectPropertyKey(tc); }) },
            { field: "is_in_effect_when_stated", deps: ["activation_seq", "property_has_one_current_value", "latest_sibling_activation_seq"], run: (tc) => calcGuard(tc, statementsFieldTypes, "is_in_effect_when_stated", () => { tc.is_in_effect_when_stated = calcStatementsIsInEffectWhenStated(tc); }) },
            { field: "is_in_effect", deps: ["is_stated", "property_is_out_of_ontology", "property_has_one_current_value", "activation_seq", "latest_sibling_activation_seq"], run: (tc) => calcGuard(tc, statementsFieldTypes, "is_in_effect", () => { tc.is_in_effect = calcStatementsIsInEffect(tc); }) },
            { field: "listed_unit", deps: ["is_listed"], run: (tc) => calcGuard(tc, statementsFieldTypes, "listed_unit", () => { tc.listed_unit = calcStatementsListedUnit(tc); }) },
            { field: "subject_node_key", deps: ["subject"], run: (tc) => calcGuard(tc, statementsFieldTypes, "subject_node_key", () => { tc.subject_node_key = calcStatementsSubjectNodeKey(tc); }) },
            { field: "object_node_key", deps: ["object_thing", "object_value", "property_datatype"], run: (tc) => calcGuard(tc, statementsFieldTypes, "object_node_key", () => { tc.object_node_key = calcStatementsObjectNodeKey(tc); }) },
            { field: "object_node_kind", deps: ["object_thing", "object_thing_node_kind"], run: (tc) => calcGuard(tc, statementsFieldTypes, "object_node_kind", () => { tc.object_node_kind = calcStatementsObjectNodeKind(tc); }) },
            { field: "is_in_contradiction", deps: ["count_of_violations_as_first", "count_of_violations_as_second"], run: (tc) => calcGuard(tc, statementsFieldTypes, "is_in_contradiction", () => { tc.is_in_contradiction = calcStatementsIsInContradiction(tc); }) },
            { field: "pending_unit", deps: ["count_of_pending_firings"], run: (tc) => calcGuard(tc, statementsFieldTypes, "pending_unit", () => { tc.pending_unit = calcStatementsPendingUnit(tc); }) },
            { field: "name", deps: ["subject_label", "property_label", "object_text"], run: (tc) => calcGuard(tc, statementsFieldTypes, "name", () => { tc.name = calcStatementsName(tc); }) },
            { field: "in_effect_unit", deps: ["is_in_effect"], run: (tc) => calcGuard(tc, statementsFieldTypes, "in_effect_unit", () => { tc.in_effect_unit = calcStatementsInEffectUnit(tc); }) },
            { field: "listed_off_unit", deps: ["is_listed", "is_in_effect"], run: (tc) => calcGuard(tc, statementsFieldTypes, "listed_off_unit", () => { tc.listed_off_unit = calcStatementsListedOffUnit(tc); }) },
            { field: "holds_after_round1", deps: ["is_in_effect", "count_of_firings_in_round1"], run: (tc) => calcGuard(tc, statementsFieldTypes, "holds_after_round1", () => { tc.holds_after_round1 = calcStatementsHoldsAfterRound1(tc); }) },
            { field: "holds_after_round2", deps: ["is_in_effect", "count_of_firings_in_round2"], run: (tc) => calcGuard(tc, statementsFieldTypes, "holds_after_round2", () => { tc.holds_after_round2 = calcStatementsHoldsAfterRound2(tc); }) },
            { field: "holds", deps: ["is_in_effect", "count_of_firings_in_round3"], run: (tc) => calcGuard(tc, statementsFieldTypes, "holds", () => { tc.holds = calcStatementsHolds(tc); }) },
            { field: "is_next_to_add", deps: ["listed_off_unit", "sort_order", "next_fact_sort_order"], run: (tc) => calcGuard(tc, statementsFieldTypes, "is_next_to_add", () => { tc.is_next_to_add = calcStatementsIsNextToAdd(tc); }) },
            { field: "is_conclusion", deps: ["holds", "is_in_effect"], run: (tc) => calcGuard(tc, statementsFieldTypes, "is_conclusion", () => { tc.is_conclusion = calcStatementsIsConclusion(tc); }) },
            { field: "holds_unit", deps: ["holds"], run: (tc) => calcGuard(tc, statementsFieldTypes, "holds_unit", () => { tc.holds_unit = calcStatementsHoldsUnit(tc); }) },
            { field: "concluded_round", deps: ["is_in_effect", "holds_after_round1", "holds_after_round2", "holds"], run: (tc) => calcGuard(tc, statementsFieldTypes, "concluded_round", () => { tc.concluded_round = calcStatementsConcludedRound(tc); }) },
            { field: "ancestor_unit", deps: ["holds", "property"], run: (tc) => calcGuard(tc, statementsFieldTypes, "ancestor_unit", () => { tc.ancestor_unit = calcStatementsAncestorUnit(tc); }) },
            { field: "parent_unit", deps: ["holds", "property"], run: (tc) => calcGuard(tc, statementsFieldTypes, "parent_unit", () => { tc.parent_unit = calcStatementsParentUnit(tc); }) },
            { field: "grandparent_unit", deps: ["holds", "property"], run: (tc) => calcGuard(tc, statementsFieldTypes, "grandparent_unit", () => { tc.grandparent_unit = calcStatementsGrandparentUnit(tc); }) },
            { field: "place_unit", deps: ["holds", "property"], run: (tc) => calcGuard(tc, statementsFieldTypes, "place_unit", () => { tc.place_unit = calcStatementsPlaceUnit(tc); }) },
            { field: "conclusion_unit", deps: ["is_conclusion"], run: (tc) => calcGuard(tc, statementsFieldTypes, "conclusion_unit", () => { tc.conclusion_unit = calcStatementsConclusionUnit(tc); }) },
            { field: "snap_position", deps: ["is_in_effect", "sort_order", "first_round_one_order_key", "holds", "concluded_round"], run: (tc) => calcGuard(tc, statementsFieldTypes, "snap_position", () => { tc.snap_position = calcStatementsSnapPosition(tc); }) },
        ],
        lookups: [
            { field: "subject_label", target: "things", ret: "label", key: "subject", match: "thing_id" },
            { field: "property_label", target: "properties", ret: "label", key: "property", match: "property_id" },
            { field: "object_label", target: "things", ret: "label", key: "object_thing", match: "thing_id" },
            { field: "property_datatype", target: "properties", ret: "datatype", key: "property", match: "property_id" },
            { field: "property_has_one_current_value", target: "properties", ret: "has_one_current_value", key: "property", match: "property_id" },
            { field: "property_is_out_of_ontology", target: "properties", ret: "is_out_of_ontology", key: "property", match: "property_id" },
            { field: "property_domain_class", target: "properties", ret: "domain_class", key: "property", match: "property_id" },
            { field: "property_range_class", target: "properties", ret: "range_class", key: "property", match: "property_id" },
            { field: "literal_quote", target: "graphs", ret: "literal_quote", key: "graph", match: "graph_id" },
            { field: "literal_type_marker", target: "graphs", ret: "literal_type_marker", key: "graph", match: "graph_id" },
            { field: "built_in_source_text", target: "graphs", ret: "built_in_source_text", key: "graph", match: "graph_id" },
            { field: "user_source_text", target: "graphs", ret: "user_source_text", key: "graph", match: "graph_id" },
            { field: "next_fact_sort_order", target: "graphs", ret: "next_fact_sort_order", key: "graph", match: "graph_id" },
            { field: "object_thing_node_kind", target: "things", ret: "node_kind", key: "object_thing", match: "thing_id" },
            { field: "object_value_node_label", target: "properties", ret: "value_node_label", key: "property", match: "property_id" },
        ],
        aggregations: [
            { field: "latest_sibling_activation_seq", op: "MAX", table: "statements", target: "activation_seq", criteria: [{ range: "subject_property_key", kind: "field", field: "subject_property_key" }] },
            { field: "count_of_firings_in_round1", op: "SUM", table: "firings", target: "fired_in_round1_unit", criteria: [{ range: "target", kind: "field", field: "statement_id" }] },
            { field: "count_of_firings_in_round2", op: "SUM", table: "firings", target: "fired_in_round2_unit", criteria: [{ range: "target", kind: "field", field: "statement_id" }] },
            { field: "count_of_firings_in_round3", op: "SUM", table: "firings", target: "fired_in_round3_unit", criteria: [{ range: "target", kind: "field", field: "statement_id" }] },
            { field: "first_round_one_order_key", op: "MIN", table: "firings", target: "round_one_order_key", criteria: [{ range: "target", kind: "field", field: "statement_id" }, { range: "round_one_single_fired_unit", kind: "literal", literal: vI(1) }] },
            { field: "first_fired_order_key", op: "MIN", table: "firings", target: "order_key", criteria: [{ range: "target", kind: "field", field: "statement_id" }, { range: "fired_unit", kind: "literal", literal: vI(1) }] },
            { field: "count_of_violations_as_first", op: "SUM", table: "disjoint_checks", target: "violation_unit", criteria: [{ range: "first", kind: "field", field: "statement_id" }] },
            { field: "count_of_violations_as_second", op: "SUM", table: "disjoint_checks", target: "violation_unit", criteria: [{ range: "second", kind: "field", field: "statement_id" }] },
            { field: "count_of_pending_firings", op: "SUM", table: "firings", target: "pending_unit", criteria: [{ range: "target", kind: "field", field: "statement_id" }] },
        ] },
    { name: "Firings", file: "firings", rulebookRows: 528, fields: firingsFieldTypes,
        columns: { firing_id: "FiringId", kind: "Kind", rule: "Rule", target: "Target", first: "First", second: "Second", rule_enabled: "RuleEnabled", kind_wording: "KindWording", kind_sort_order: "KindSortOrder", target_subject_label: "TargetSubjectLabel", target_property_label: "TargetPropertyLabel", target_object_text: "TargetObjectText", target_is_conclusion: "TargetIsConclusion", target_subject_node_key: "TargetSubjectNodeKey", target_object_node_key: "TargetObjectNodeKey", target_first_fired_order_key: "TargetFirstFiredOrderKey", first_words: "FirstWords", second_words: "SecondWords", first_is_in_effect: "FirstIsInEffect", first_property: "FirstProperty", first_property_domain_class: "FirstPropertyDomainClass", first_property_range_class: "FirstPropertyRangeClass", first_sort_order: "FirstSortOrder", second_is_in_effect: "SecondIsInEffect", first_holds_after_round1: "FirstHoldsAfterRound1", second_holds_after_round1: "SecondHoldsAfterRound1", first_holds_after_round2: "FirstHoldsAfterRound2", second_holds_after_round2: "SecondHoldsAfterRound2", first_holds: "FirstHolds", second_holds: "SecondHolds", target_holds: "TargetHolds", target_property: "TargetProperty", target_property_is_out_of_ontology: "TargetPropertyIsOutOfOntology", applies: "Applies", first_snap_position: "FirstSnapPosition", second_snap_position: "SecondSnapPosition", fired_in_round1_unit: "FiredInRound1Unit", fired_in_round2_unit: "FiredInRound2Unit", fired_in_round3_unit: "FiredInRound3Unit", round_one_single_fired_unit: "RoundOneSingleFiredUnit", round_one_order_key: "RoundOneOrderKey", pending_unit: "PendingUnit", fired_unit: "FiredUnit", round: "Round", order_key: "OrderKey", is_chosen: "IsChosen", card_text: "CardText", name: "Name" },
        stored: ["firing_id", "kind", "rule", "target", "first", "second"],
        compute: (row) => computeFirings(row),
        calcs: [
            { field: "applies", deps: ["rule_enabled", "target_property_is_out_of_ontology"], run: (tc) => calcGuard(tc, firingsFieldTypes, "applies", () => { tc.applies = calcFiringsApplies(tc); }) },
            { field: "round_one_order_key", deps: ["first_sort_order", "kind_sort_order"], run: (tc) => calcGuard(tc, firingsFieldTypes, "round_one_order_key", () => { tc.round_one_order_key = calcFiringsRoundOneOrderKey(tc); }) },
            { field: "name", deps: ["firing_id"], run: (tc) => calcGuard(tc, firingsFieldTypes, "name", () => { tc.name = calcFiringsName(tc); }) },
            { field: "fired_in_round1_unit", deps: ["applies", "first_is_in_effect", "second", "second_is_in_effect"], run: (tc) => calcGuard(tc, firingsFieldTypes, "fired_in_round1_unit", () => { tc.fired_in_round1_unit = calcFiringsFiredInRound1Unit(tc); }) },
            { field: "fired_in_round2_unit", deps: ["applies", "first_holds_after_round1", "second", "second_holds_after_round1"], run: (tc) => calcGuard(tc, firingsFieldTypes, "fired_in_round2_unit", () => { tc.fired_in_round2_unit = calcFiringsFiredInRound2Unit(tc); }) },
            { field: "fired_in_round3_unit", deps: ["applies", "first_holds_after_round2", "second", "second_holds_after_round2"], run: (tc) => calcGuard(tc, firingsFieldTypes, "fired_in_round3_unit", () => { tc.fired_in_round3_unit = calcFiringsFiredInRound3Unit(tc); }) },
            { field: "pending_unit", deps: ["applies", "first_holds", "second", "second_holds", "target_holds"], run: (tc) => calcGuard(tc, firingsFieldTypes, "pending_unit", () => { tc.pending_unit = calcFiringsPendingUnit(tc); }) },
            { field: "round_one_single_fired_unit", deps: ["fired_in_round1_unit", "second"], run: (tc) => calcGuard(tc, firingsFieldTypes, "round_one_single_fired_unit", () => { tc.round_one_single_fired_unit = calcFiringsRoundOneSingleFiredUnit(tc); }) },
            { field: "fired_unit", deps: ["fired_in_round3_unit"], run: (tc) => calcGuard(tc, firingsFieldTypes, "fired_unit", () => { tc.fired_unit = calcFiringsFiredUnit(tc); }) },
            { field: "round", deps: ["fired_in_round1_unit", "fired_in_round2_unit", "fired_in_round3_unit"], run: (tc) => calcGuard(tc, firingsFieldTypes, "round", () => { tc.round = calcFiringsRound(tc); }) },
            { field: "order_key", deps: ["round", "first_snap_position", "kind_sort_order", "second", "second_snap_position"], run: (tc) => calcGuard(tc, firingsFieldTypes, "order_key", () => { tc.order_key = calcFiringsOrderKey(tc); }) },
            { field: "is_chosen", deps: ["fired_unit", "target_is_conclusion", "order_key", "target_first_fired_order_key"], run: (tc) => calcGuard(tc, firingsFieldTypes, "is_chosen", () => { tc.is_chosen = calcFiringsIsChosen(tc); }) },
            { field: "card_text", deps: ["is_chosen", "kind_wording", "first_words", "kind", "second_words", "first_property", "first_property_domain_class", "first_property_range_class", "target_property"], run: (tc) => calcGuard(tc, firingsFieldTypes, "card_text", () => { tc.card_text = calcFiringsCardText(tc); }) },
        ],
        lookups: [
            { field: "rule_enabled", target: "rules", ret: "is_enabled", key: "rule", match: "rule_id" },
            { field: "kind_wording", target: "firing_kinds", ret: "wording", key: "kind", match: "firing_kind_id" },
            { field: "kind_sort_order", target: "firing_kinds", ret: "sort_order", key: "kind", match: "firing_kind_id" },
            { field: "target_subject_label", target: "statements", ret: "subject_label", key: "target", match: "statement_id" },
            { field: "target_property_label", target: "statements", ret: "property_label", key: "target", match: "statement_id" },
            { field: "target_object_text", target: "statements", ret: "object_text", key: "target", match: "statement_id" },
            { field: "target_is_conclusion", target: "statements", ret: "is_conclusion", key: "target", match: "statement_id" },
            { field: "target_subject_node_key", target: "statements", ret: "subject_node_key", key: "target", match: "statement_id" },
            { field: "target_object_node_key", target: "statements", ret: "object_node_key", key: "target", match: "statement_id" },
            { field: "target_first_fired_order_key", target: "statements", ret: "first_fired_order_key", key: "target", match: "statement_id" },
            { field: "first_words", target: "statements", ret: "words", key: "first", match: "statement_id" },
            { field: "second_words", target: "statements", ret: "words", key: "second", match: "statement_id" },
            { field: "first_is_in_effect", target: "statements", ret: "is_in_effect", key: "first", match: "statement_id" },
            { field: "first_property", target: "statements", ret: "property", key: "first", match: "statement_id" },
            { field: "first_property_domain_class", target: "statements", ret: "property_domain_class", key: "first", match: "statement_id" },
            { field: "first_property_range_class", target: "statements", ret: "property_range_class", key: "first", match: "statement_id" },
            { field: "first_sort_order", target: "statements", ret: "sort_order", key: "first", match: "statement_id" },
            { field: "second_is_in_effect", target: "statements", ret: "is_in_effect", key: "second", match: "statement_id" },
            { field: "first_holds_after_round1", target: "statements", ret: "holds_after_round1", key: "first", match: "statement_id" },
            { field: "second_holds_after_round1", target: "statements", ret: "holds_after_round1", key: "second", match: "statement_id" },
            { field: "first_holds_after_round2", target: "statements", ret: "holds_after_round2", key: "first", match: "statement_id" },
            { field: "second_holds_after_round2", target: "statements", ret: "holds_after_round2", key: "second", match: "statement_id" },
            { field: "first_holds", target: "statements", ret: "holds", key: "first", match: "statement_id" },
            { field: "second_holds", target: "statements", ret: "holds", key: "second", match: "statement_id" },
            { field: "target_holds", target: "statements", ret: "holds", key: "target", match: "statement_id" },
            { field: "target_property", target: "statements", ret: "property", key: "target", match: "statement_id" },
            { field: "target_property_is_out_of_ontology", target: "statements", ret: "property_is_out_of_ontology", key: "target", match: "statement_id" },
            { field: "first_snap_position", target: "statements", ret: "snap_position", key: "first", match: "statement_id" },
            { field: "second_snap_position", target: "statements", ret: "snap_position", key: "second", match: "statement_id" },
        ],
        aggregations: [] },
    { name: "DisjointChecks", file: "disjoint_checks", rulebookRows: 30, fields: disjointChecksFieldTypes,
        columns: { disjoint_check_id: "DisjointCheckId", graph: "Graph", rule: "Rule", first: "First", second: "Second", rule_enabled: "RuleEnabled", first_holds: "FirstHolds", second_holds: "SecondHolds", subject_label: "SubjectLabel", object_label: "ObjectLabel", violation_unit: "ViolationUnit", alarm_text: "AlarmText", name: "Name" },
        stored: ["disjoint_check_id", "graph", "rule", "first", "second"],
        compute: (row) => computeDisjointChecks(row),
        calcs: [
            { field: "violation_unit", deps: ["rule_enabled", "first_holds", "second_holds"], run: (tc) => calcGuard(tc, disjointChecksFieldTypes, "violation_unit", () => { tc.violation_unit = calcDisjointChecksViolationUnit(tc); }) },
            { field: "name", deps: ["disjoint_check_id"], run: (tc) => calcGuard(tc, disjointChecksFieldTypes, "name", () => { tc.name = calcDisjointChecksName(tc); }) },
            { field: "alarm_text", deps: ["violation_unit", "subject_label", "object_label"], run: (tc) => calcGuard(tc, disjointChecksFieldTypes, "alarm_text", () => { tc.alarm_text = calcDisjointChecksAlarmText(tc); }) },
        ],
        lookups: [
            { field: "rule_enabled", target: "rules", ret: "is_enabled", key: "rule", match: "rule_id" },
            { field: "first_holds", target: "statements", ret: "holds", key: "first", match: "statement_id" },
            { field: "second_holds", target: "statements", ret: "holds", key: "second", match: "statement_id" },
            { field: "subject_label", target: "statements", ret: "subject_label", key: "first", match: "statement_id" },
            { field: "object_label", target: "statements", ret: "object_label", key: "first", match: "statement_id" },
        ],
        aggregations: [] },
    { name: "Vocabularies", file: "vocabularies", rulebookRows: 4, fields: vocabulariesFieldTypes,
        columns: { vocabulary_id: "VocabularyId", label: "Label", namespace: "Namespace", homepage: "Homepage", sort_order: "SortOrder", name: "Name" },
        stored: ["vocabulary_id", "label", "namespace", "homepage", "sort_order"],
        compute: (row) => computeVocabularies(row),
        calcs: [
            { field: "name", deps: ["label"], run: (tc) => calcGuard(tc, vocabulariesFieldTypes, "name", () => { tc.name = calcVocabulariesName(tc); }) },
        ],
        lookups: [],
        aggregations: [] },
    { name: "VocabularyLinks", file: "vocabulary_links", rulebookRows: 17, fields: vocabularyLinksFieldTypes,
        columns: { vocabulary_link_id: "VocabularyLinkId", thing: "Thing", property: "Property", relation: "Relation", vocabulary: "Vocabulary", local_name: "LocalName", sort_order: "SortOrder", namespace: "Namespace", thing_label: "ThingLabel", property_label: "PropertyLabel", curie: "Curie", term_label: "TermLabel", name: "Name" },
        stored: ["vocabulary_link_id", "thing", "property", "relation", "vocabulary", "local_name", "sort_order"],
        compute: (row) => computeVocabularyLinks(row),
        calcs: [
            { field: "curie", deps: ["vocabulary", "local_name"], run: (tc) => calcGuard(tc, vocabularyLinksFieldTypes, "curie", () => { tc.curie = calcVocabularyLinksCurie(tc); }) },
            { field: "term_label", deps: ["thing", "property_label", "thing_label"], run: (tc) => calcGuard(tc, vocabularyLinksFieldTypes, "term_label", () => { tc.term_label = calcVocabularyLinksTermLabel(tc); }) },
            { field: "name", deps: ["term_label", "relation", "curie"], run: (tc) => calcGuard(tc, vocabularyLinksFieldTypes, "name", () => { tc.name = calcVocabularyLinksName(tc); }) },
        ],
        lookups: [
            { field: "namespace", target: "vocabularies", ret: "namespace", key: "vocabulary", match: "vocabulary_id" },
            { field: "thing_label", target: "things", ret: "label", key: "thing", match: "thing_id" },
            { field: "property_label", target: "properties", ret: "label", key: "property", match: "property_id" },
        ],
        aggregations: [] },
    { name: "CompetencyQuestions", file: "competency_questions", rulebookRows: 6, fields: competencyQuestionsFieldTypes,
        columns: { competency_question_id: "CompetencyQuestionId", question: "Question", subject: "Subject", property: "Property", object: "Object", expected: "Expected", rules_on: "RulesOn", source: "Source", sort_order: "SortOrder" },
        stored: ["competency_question_id", "question", "subject", "property", "object", "expected", "rules_on", "source", "sort_order"],
        compute: (row) => computeCompetencyQuestions(row),
        calcs: [],
        lookups: [],
        aggregations: [] },
    { name: "Scenarios", file: "scenarios", rulebookRows: 11, fields: scenariosFieldTypes,
        columns: { scenario_id: "ScenarioId", graph: "Graph", label: "Label", note: "Note", sort_order: "SortOrder", button_group: "ButtonGroup", is_primary: "IsPrimary", fact_baseline: "FactBaseline", layout: "Layout", clears_selection: "ClearsSelection", clears_form_message: "ClearsFormMessage", everyone_leaves: "EveryoneLeaves", picks_default: "PicksDefault", name: "Name", graph_has_facts_to_add: "GraphHasFactsToAdd", is_available: "IsAvailable" },
        stored: ["scenario_id", "graph", "label", "note", "sort_order", "button_group", "is_primary", "fact_baseline", "layout", "clears_selection", "clears_form_message", "everyone_leaves", "picks_default"],
        compute: (row) => computeScenarios(row),
        calcs: [
            { field: "name", deps: ["label"], run: (tc) => calcGuard(tc, scenariosFieldTypes, "name", () => { tc.name = calcScenariosName(tc); }) },
            { field: "is_available", deps: ["fact_baseline", "graph_has_facts_to_add"], run: (tc) => calcGuard(tc, scenariosFieldTypes, "is_available", () => { tc.is_available = calcScenariosIsAvailable(tc); }) },
        ],
        lookups: [
            { field: "graph_has_facts_to_add", target: "graphs", ret: "has_facts_to_add", key: "graph", match: "graph_id" },
        ],
        aggregations: [] },
    { name: "ScenarioFactChanges", file: "scenario_fact_changes", rulebookRows: 6, fields: scenarioFactChangesFieldTypes,
        columns: { scenario_fact_change_id: "ScenarioFactChangeId", scenario: "Scenario", subject: "Subject", property: "Property", object_key: "ObjectKey", action: "Action", adds_to_list: "AddsToList", sort_order: "SortOrder", name: "Name" },
        stored: ["scenario_fact_change_id", "scenario", "subject", "property", "object_key", "action", "adds_to_list", "sort_order"],
        compute: (row) => computeScenarioFactChanges(row),
        calcs: [
            { field: "name", deps: ["scenario_fact_change_id"], run: (tc) => calcGuard(tc, scenarioFactChangesFieldTypes, "name", () => { tc.name = calcScenarioFactChangesName(tc); }) },
        ],
        lookups: [],
        aggregations: [] },
    { name: "ScenarioRuleSettings", file: "scenario_rule_settings", rulebookRows: 24, fields: scenarioRuleSettingsFieldTypes,
        columns: { scenario_rule_setting_id: "ScenarioRuleSettingId", scenario: "Scenario", rule: "Rule", is_enabled: "IsEnabled", name: "Name" },
        stored: ["scenario_rule_setting_id", "scenario", "rule", "is_enabled"],
        compute: (row) => computeScenarioRuleSettings(row),
        calcs: [
            { field: "name", deps: ["scenario_rule_setting_id"], run: (tc) => calcGuard(tc, scenarioRuleSettingsFieldTypes, "name", () => { tc.name = calcScenarioRuleSettingsName(tc); }) },
        ],
        lookups: [],
        aggregations: [] },
    { name: "ScenarioPicks", file: "scenario_picks", rulebookRows: 14, fields: scenarioPicksFieldTypes,
        columns: { scenario_pick_id: "ScenarioPickId", scenario: "Scenario", pick_kind: "PickKind", pick: "Pick", is_on: "IsOn", name: "Name" },
        stored: ["scenario_pick_id", "scenario", "pick_kind", "pick", "is_on"],
        compute: (row) => computeScenarioPicks(row),
        calcs: [
            { field: "name", deps: ["scenario_pick_id"], run: (tc) => calcGuard(tc, scenarioPicksFieldTypes, "name", () => { tc.name = calcScenarioPicksName(tc); }) },
        ],
        lookups: [],
        aggregations: [] },
    { name: "ScenarioDepartures", file: "scenario_departures", rulebookRows: 1, fields: scenarioDeparturesFieldTypes,
        columns: { scenario_departure_id: "ScenarioDepartureId", scenario: "Scenario", thing: "Thing", name: "Name" },
        stored: ["scenario_departure_id", "scenario", "thing"],
        compute: (row) => computeScenarioDepartures(row),
        calcs: [
            { field: "name", deps: ["scenario_departure_id"], run: (tc) => calcGuard(tc, scenarioDeparturesFieldTypes, "name", () => { tc.name = calcScenarioDeparturesName(tc); }) },
        ],
        lookups: [],
        aggregations: [] },
    { name: "NodeLayouts", file: "node_layouts", rulebookRows: 28, fields: nodeLayoutsFieldTypes,
        columns: { node_layout_id: "NodeLayoutId", layout: "Layout", node_key: "NodeKey", x: "X", y: "Y", name: "Name" },
        stored: ["node_layout_id", "layout", "node_key", "x", "y"],
        compute: (row) => computeNodeLayouts(row),
        calcs: [
            { field: "name", deps: ["node_layout_id"], run: (tc) => calcGuard(tc, nodeLayoutsFieldTypes, "name", () => { tc.name = calcNodeLayoutsName(tc); }) },
        ],
        lookups: [],
        aggregations: [] },
    { name: "LayoutSlots", file: "layout_slots", rulebookRows: 8, fields: layoutSlotsFieldTypes,
        columns: { layout_slot_id: "LayoutSlotId", sort_order: "SortOrder", x: "X", y: "Y", name: "Name" },
        stored: ["layout_slot_id", "sort_order", "x", "y"],
        compute: (row) => computeLayoutSlots(row),
        calcs: [
            { field: "name", deps: ["layout_slot_id"], run: (tc) => calcGuard(tc, layoutSlotsFieldTypes, "name", () => { tc.name = calcLayoutSlotsName(tc); }) },
        ],
        lookups: [],
        aggregations: [] },
    { name: "PageTexts", file: "page_texts", rulebookRows: 606, fields: pageTextsFieldTypes,
        columns: { page_text_id: "PageTextId", text: "Text", name: "Name" },
        stored: ["page_text_id", "text"],
        compute: (row) => computePageTexts(row),
        calcs: [
            { field: "name", deps: ["page_text_id"], run: (tc) => calcGuard(tc, pageTextsFieldTypes, "name", () => { tc.name = calcPageTextsName(tc); }) },
        ],
        lookups: [],
        aggregations: [] },
    { name: "Engines", file: "engines", rulebookRows: 3, fields: enginesFieldTypes,
        columns: { engine_id: "EngineId", label: "Label", substrate: "Substrate", is_default: "IsDefault", description: "Description", sort_order: "SortOrder", name: "Name" },
        stored: ["engine_id", "label", "substrate", "is_default", "description", "sort_order"],
        compute: (row) => computeEngines(row),
        calcs: [
            { field: "name", deps: ["label"], run: (tc) => calcGuard(tc, enginesFieldTypes, "name", () => { tc.name = calcEnginesName(tc); }) },
        ],
        lookups: [],
        aggregations: [] },
    { name: "RulebookTools", file: "rulebook_tools", rulebookRows: 28, fields: rulebookToolsFieldTypes,
        columns: { rulebook_tool_id: "RulebookToolId", label: "Label", adds: "Adds", href: "Href", link_text: "LinkText", sort_order: "SortOrder", form: "Form", name: "Name" },
        stored: ["rulebook_tool_id", "label", "adds", "href", "link_text", "sort_order", "form"],
        compute: (row) => computeRulebookTools(row),
        calcs: [
            { field: "name", deps: ["label"], run: (tc) => calcGuard(tc, rulebookToolsFieldTypes, "name", () => { tc.name = calcRulebookToolsName(tc); }) },
        ],
        lookups: [],
        aggregations: [] },
    { name: "Stops", file: "stops", rulebookRows: 10, fields: stopsFieldTypes,
        columns: { stop_id: "StopId", number: "Number", label: "Label", chip_label: "ChipLabel", shows: "Shows", adds: "Adds", editor_path: "EditorPath", form: "Form", file_kind: "FileKind", opens_alone: "OpensAlone", name: "Name" },
        stored: ["stop_id", "number", "label", "chip_label", "shows", "adds", "editor_path", "form", "file_kind", "opens_alone"],
        compute: (row) => computeStops(row),
        calcs: [
            { field: "name", deps: ["label"], run: (tc) => calcGuard(tc, stopsFieldTypes, "name", () => { tc.name = calcStopsName(tc); }) },
        ],
        lookups: [],
        aggregations: [] },
    { name: "RulebookVersions", file: "rulebook_versions", rulebookRows: 0, fields: rulebookVersionsFieldTypes,
        columns: { rulebook_version_id: "RulebookVersionId", number: "Number", version_name: "VersionName", hash: "Hash", saved_at: "SavedAt", base_number: "BaseNumber", engine: "Engine", town: "Town", is_template: "IsTemplate", set_aside_at: "SetAsideAt", rows_json: "RowsJson", name: "Name" },
        stored: ["rulebook_version_id", "number", "version_name", "hash", "saved_at", "base_number", "engine", "town", "is_template", "set_aside_at", "rows_json"],
        compute: (row) => computeRulebookVersions(row),
        calcs: [
            { field: "name", deps: ["number"], run: (tc) => calcGuard(tc, rulebookVersionsFieldTypes, "name", () => { tc.name = calcRulebookVersionsName(tc); }) },
        ],
        lookups: [],
        aggregations: [] },
    { name: "RulebookEdits", file: "rulebook_edits", rulebookRows: 0, fields: rulebookEditsFieldTypes,
        columns: { rulebook_edit_id: "RulebookEditId", baseline: "Baseline", change_number: "ChangeNumber", step_in_change: "StepInChange", table_name: "TableName", row_key: "RowKey", before_json: "BeforeJson", after_json: "AfterJson", row_index: "RowIndex", is_undone: "IsUndone", edited_at: "EditedAt", name: "Name" },
        stored: ["rulebook_edit_id", "baseline", "change_number", "step_in_change", "table_name", "row_key", "before_json", "after_json", "row_index", "is_undone", "edited_at"],
        compute: (row) => computeRulebookEdits(row),
        calcs: [
            { field: "name", deps: ["table_name", "row_key"], run: (tc) => calcGuard(tc, rulebookEditsFieldTypes, "name", () => { tc.name = calcRulebookEditsName(tc); }) },
        ],
        lookups: [],
        aggregations: [] },
    { name: "ERBTables", file: "erb_tables", rulebookRows: 0, fields: eRBTablesFieldTypes,
        columns: { erb_table_id: "ERBTableId", table_name: "TableName", description: "Description", is_meta_table: "IsMetaTable", is_tenant_scoped: "IsTenantScoped", tenant_parent_table: "TenantParentTable", tenant_parent_field: "TenantParentField", sort_order: "SortOrder" },
        stored: ["erb_table_id", "table_name", "description", "is_meta_table", "is_tenant_scoped", "tenant_parent_table", "tenant_parent_field", "sort_order"],
        compute: (row) => computeERBTables(row),
        calcs: [],
        lookups: [],
        aggregations: [] },
    { name: "ERBFields", file: "erb_fields", rulebookRows: 0, fields: eRBFieldsFieldTypes,
        columns: { erb_field_id: "ERBFieldId", erb_table: "ERBTable", field_name: "FieldName", field_type: "FieldType", datatype: "Datatype", is_primary_key: "IsPrimaryKey", description: "Description" },
        stored: ["erb_field_id", "erb_table", "field_name", "field_type", "datatype", "is_primary_key", "description"],
        compute: (row) => computeERBFields(row),
        calcs: [],
        lookups: [],
        aggregations: [] },
    { name: "ERBRoles", file: "erb_roles", rulebookRows: 4, fields: eRBRolesFieldTypes,
        columns: { erb_role_id: "ERBRoleId", title: "Title", description: "Description", default_crud: "DefaultCRUD", default_row_filter: "DefaultRowFilter", is_admin_equivalent: "IsAdminEquivalent", is_tenant_exempt: "IsTenantExempt", sort_order: "SortOrder" },
        stored: ["erb_role_id", "title", "description", "default_crud", "default_row_filter", "is_admin_equivalent", "is_tenant_exempt", "sort_order"],
        compute: (row) => computeERBRoles(row),
        calcs: [],
        lookups: [],
        aggregations: [] },
    { name: "ERBUsers", file: "erb_users", rulebookRows: 1, fields: eRBUsersFieldTypes,
        columns: { erb_user_id: "ERBUserId", email_address: "EmailAddress", display_name: "DisplayName", erb_role: "ERBRole", external_user_id: "ExternalUserId", is_active: "IsActive" },
        stored: ["erb_user_id", "email_address", "display_name", "erb_role", "external_user_id", "is_active"],
        compute: (row) => computeERBUsers(row),
        calcs: [],
        lookups: [],
        aggregations: [] },
    { name: "ERBRoleTablePermissions", file: "erb_role_table_permissions", rulebookRows: 0, fields: eRBRoleTablePermissionsFieldTypes,
        columns: { erb_role_table_permission_id: "ERBRoleTablePermissionId", erb_role: "ERBRole", erb_table: "ERBTable", crud: "CRUD", row_filter: "RowFilter" },
        stored: ["erb_role_table_permission_id", "erb_role", "erb_table", "crud", "row_filter"],
        compute: (row) => computeERBRoleTablePermissions(row),
        calcs: [],
        lookups: [],
        aggregations: [] },
    { name: "ERBRoleFieldPermissions", file: "erb_role_field_permissions", rulebookRows: 0, fields: eRBRoleFieldPermissionsFieldTypes,
        columns: { erb_role_field_permission_id: "ERBRoleFieldPermissionId", erb_role: "ERBRole", erb_field: "ERBField", crud: "CRUD" },
        stored: ["erb_role_field_permission_id", "erb_role", "erb_field", "crud"],
        compute: (row) => computeERBRoleFieldPermissions(row),
        calcs: [],
        lookups: [],
        aggregations: [] },
    { name: "ERBContextVariables", file: "erb_context_variables", rulebookRows: 3, fields: eRBContextVariablesFieldTypes,
        columns: { erb_context_variable_id: "ERBContextVariableId", datatype: "Datatype", source: "Source", claim_path: "ClaimPath", resolver_sql: "ResolverSql", description: "Description" },
        stored: ["erb_context_variable_id", "datatype", "source", "claim_path", "resolver_sql", "description"],
        compute: (row) => computeERBContextVariables(row),
        calcs: [],
        lookups: [],
        aggregations: [] },
    { name: "ERBPackages", file: "erb_packages", rulebookRows: 0, fields: eRBPackagesFieldTypes,
        columns: { erb_package_id: "ERBPackageId", title: "Title", description: "Description", primary_phase: "PrimaryPhase", sort_order: "SortOrder" },
        stored: ["erb_package_id", "title", "description", "primary_phase", "sort_order"],
        compute: (row) => computeERBPackages(row),
        calcs: [],
        lookups: [],
        aggregations: [] },
    { name: "ERBEpics", file: "erb_epics", rulebookRows: 7, fields: eRBEpicsFieldTypes,
        columns: { erb_epic_id: "ERBEpicId", title: "Title", description: "Description", price_adjustment: "PriceAdjustment", single_package: "SinglePackage", image_url: "ImageUrl", erb_package: "ERBPackage", sort_order: "SortOrder" },
        stored: ["erb_epic_id", "title", "description", "price_adjustment", "single_package", "image_url", "erb_package", "sort_order"],
        compute: (row) => computeERBEpics(row),
        calcs: [],
        lookups: [],
        aggregations: [] },
    { name: "ERBFeatures", file: "erb_features", rulebookRows: 0, fields: eRBFeaturesFieldTypes,
        columns: { erb_feature_id: "ERBFeatureId", title: "Title", erb_epic: "ERBEpic", erb_package: "ERBPackage", sort_order: "SortOrder" },
        stored: ["erb_feature_id", "title", "erb_epic", "erb_package", "sort_order"],
        compute: (row) => computeERBFeatures(row),
        calcs: [],
        lookups: [],
        aggregations: [] },
    { name: "ERBEffortClasses", file: "erb_effort_classes", rulebookRows: 3, fields: eRBEffortClassesFieldTypes,
        columns: { erb_effort_class_id: "ERBEffortClassId", title: "Title", complexity_weight: "ComplexityWeight", sort_order: "SortOrder" },
        stored: ["erb_effort_class_id", "title", "complexity_weight", "sort_order"],
        compute: (row) => computeERBEffortClasses(row),
        calcs: [],
        lookups: [],
        aggregations: [] },
    { name: "ERBDeliveryDisciplines", file: "erb_delivery_disciplines", rulebookRows: 2, fields: eRBDeliveryDisciplinesFieldTypes,
        columns: { erb_delivery_discipline_id: "ERBDeliveryDisciplineId", title: "Title", share_percent: "SharePercent", description: "Description", client_visible: "ClientVisible", sort_order: "SortOrder" },
        stored: ["erb_delivery_discipline_id", "title", "share_percent", "description", "client_visible", "sort_order"],
        compute: (row) => computeERBDeliveryDisciplines(row),
        calcs: [],
        lookups: [],
        aggregations: [] },
    { name: "ERBBuildPhases", file: "erb_build_phases", rulebookRows: 1, fields: eRBBuildPhasesFieldTypes,
        columns: { erb_build_phase_id: "ERBBuildPhaseId", phase_number: "PhaseNumber", title: "Title", description: "Description", price_adjustment: "PriceAdjustment", single_package: "SinglePackage", image_url: "ImageUrl", quoted_price: "QuotedPrice", duration_months: "DurationMonths", phase_kind: "PhaseKind", is_current_bid: "IsCurrentBid" },
        stored: ["erb_build_phase_id", "phase_number", "title", "description", "price_adjustment", "single_package", "image_url", "quoted_price", "duration_months", "phase_kind", "is_current_bid"],
        compute: (row) => computeERBBuildPhases(row),
        calcs: [],
        lookups: [],
        aggregations: [] },
    { name: "ERBUserStories", file: "erb_user_stories", rulebookRows: 32, fields: eRBUserStoriesFieldTypes,
        columns: { erb_user_story_id: "ERBUserStoryId", req_id: "ReqId", story_text: "StoryText", short_title: "ShortTitle", description: "Description", image_url: "ImageUrl", erb_build_phase: "ERBBuildPhase", erb_epic: "ERBEpic", erb_feature: "ERBFeature", erb_effort_class: "ERBEffortClass", depends_on_story: "DependsOnStory", needs_new_rulebook_modelling: "NeedsNewRulebookModelling", spike_coverage_percent: "SpikeCoveragePercent", rulebook_gap_note: "RulebookGapNote", roadblock: "Roadblock", is_in_scope: "IsInScope", erb_role: "ERBRole", price: "Price", priority: "Priority", is_offered: "IsOffered", is_included_by_default: "IsIncludedByDefault", is_required: "IsRequired" },
        stored: ["erb_user_story_id", "req_id", "story_text", "short_title", "description", "image_url", "erb_build_phase", "erb_epic", "erb_feature", "erb_effort_class", "depends_on_story", "needs_new_rulebook_modelling", "spike_coverage_percent", "rulebook_gap_note", "roadblock", "is_in_scope", "erb_role", "price", "priority", "is_offered", "is_included_by_default", "is_required"],
        compute: (row) => computeERBUserStories(row),
        calcs: [],
        lookups: [],
        aggregations: [] },
    { name: "ERBAcceptanceCriteria", file: "erb_acceptance_criteria", rulebookRows: 83, fields: eRBAcceptanceCriteriaFieldTypes,
        columns: { erb_acceptance_criterion_id: "ERBAcceptanceCriterionId", erb_user_story: "ERBUserStory", criterion: "Criterion", sort_order: "SortOrder", depends_on_criterion: "DependsOnCriterion", is_accepted: "IsAccepted", accepted_at: "AcceptedAt", accepted_by: "AcceptedBy" },
        stored: ["erb_acceptance_criterion_id", "erb_user_story", "criterion", "sort_order", "depends_on_criterion", "is_accepted", "accepted_at", "accepted_by"],
        compute: (row) => computeERBAcceptanceCriteria(row),
        calcs: [],
        lookups: [],
        aggregations: [] },
    { name: "ERBProposalSections", file: "erb_proposal_sections", rulebookRows: 2, fields: eRBProposalSectionsFieldTypes,
        columns: { erb_proposal_section_id: "ERBProposalSectionId", section_key: "SectionKey", title: "Title", body: "Body", mode: "Mode", sort_order: "SortOrder", client_visible: "ClientVisible" },
        stored: ["erb_proposal_section_id", "section_key", "title", "body", "mode", "sort_order", "client_visible"],
        compute: (row) => computeERBProposalSections(row),
        calcs: [],
        lookups: [],
        aggregations: [] },
    { name: "ERBStatusSnapshots", file: "erb_status_snapshots", rulebookRows: 0, fields: eRBStatusSnapshotsFieldTypes,
        columns: { erb_status_snapshot_id: "ERBStatusSnapshotId", taken_at: "TakenAt", erb_build_phase: "ERBBuildPhase", stories_in_scope: "StoriesInScope", criteria_total: "CriteriaTotal", criteria_accepted: "CriteriaAccepted", units_total: "UnitsTotal", units_accepted: "UnitsAccepted", accepted_percent: "AcceptedPercent", note: "Note" },
        stored: ["erb_status_snapshot_id", "taken_at", "erb_build_phase", "stories_in_scope", "criteria_total", "criteria_accepted", "units_total", "units_accepted", "accepted_percent", "note"],
        compute: (row) => computeERBStatusSnapshots(row),
        calcs: [],
        lookups: [],
        aggregations: [] },
    { name: "ERBStoryDependencies", file: "erb_story_dependencies", rulebookRows: 3, fields: eRBStoryDependenciesFieldTypes,
        columns: { erb_story_dependency_id: "ERBStoryDependencyId", erb_user_story: "ERBUserStory", depends_on_story: "DependsOnStory", note: "Note" },
        stored: ["erb_story_dependency_id", "erb_user_story", "depends_on_story", "note"],
        compute: (row) => computeERBStoryDependencies(row),
        calcs: [],
        lookups: [],
        aggregations: [] },
    { name: "ERBProposalLines", file: "erb_proposal_lines", rulebookRows: 0, fields: eRBProposalLinesFieldTypes,
        columns: { erb_proposal_line_id: "ERBProposalLineId", title: "Title", description: "Description", kind: "Kind", basis: "Basis", amount: "Amount", percent: "Percent", hours: "Hours", hourly_rate: "HourlyRate", recurrence: "Recurrence", yearly_amount: "YearlyAmount", is_optional: "IsOptional", is_included_by_default: "IsIncludedByDefault", is_estimate: "IsEstimate", line_group: "LineGroup", sort_order: "SortOrder" },
        stored: ["erb_proposal_line_id", "title", "description", "kind", "basis", "amount", "percent", "hours", "hourly_rate", "recurrence", "yearly_amount", "is_optional", "is_included_by_default", "is_estimate", "line_group", "sort_order"],
        compute: (row) => computeERBProposalLines(row),
        calcs: [],
        lookups: [],
        aggregations: [] },
    { name: "ERBDiscountTiers", file: "erb_discount_tiers", rulebookRows: 0, fields: eRBDiscountTiersFieldTypes,
        columns: { erb_discount_tier_id: "ERBDiscountTierId", title: "Title", minimum_amount: "MinimumAmount", percent: "Percent", sort_order: "SortOrder" },
        stored: ["erb_discount_tier_id", "title", "minimum_amount", "percent", "sort_order"],
        compute: (row) => computeERBDiscountTiers(row),
        calcs: [],
        lookups: [],
        aggregations: [] },
    { name: "AppUsers", file: "app_users", rulebookRows: 3, fields: appUsersFieldTypes,
        columns: { app_user_id: "AppUserId", email_address: "EmailAddress", display_name: "DisplayName", app_role: "AppRole", is_active: "IsActive", name: "Name" },
        stored: ["app_user_id", "email_address", "display_name", "app_role", "is_active"],
        compute: (row) => computeAppUsers(row),
        calcs: [
            { field: "name", deps: ["display_name"], run: (tc) => calcGuard(tc, appUsersFieldTypes, "name", () => { tc.name = calcAppUsersName(tc); }) },
        ],
        lookups: [],
        aggregations: [] },
    { name: "AppRoles", file: "app_roles", rulebookRows: 2, fields: appRolesFieldTypes,
        columns: { app_role_id: "AppRoleId", title: "Title", description: "Description", name: "Name" },
        stored: ["app_role_id", "title", "description"],
        compute: (row) => computeAppRoles(row),
        calcs: [
            { field: "name", deps: ["title"], run: (tc) => calcGuard(tc, appRolesFieldTypes, "name", () => { tc.name = calcAppRolesName(tc); }) },
        ],
        lookups: [],
        aggregations: [] },
    { name: "ERBCustomizations", file: "erb_customizations", rulebookRows: 2, fields: eRBCustomizationsFieldTypes,
        columns: { erb_customization_id: "ERBCustomizationId", name: "Name", customization_type: "CustomizationType", sql_code: "SQLCode", sql_target: "SQLTarget" },
        stored: ["erb_customization_id", "name", "customization_type", "sql_code", "sql_target"],
        compute: (row) => computeERBCustomizations(row),
        calcs: [],
        lookups: [],
        aggregations: [] },
    { name: "Towns", file: "towns", rulebookRows: 0, fields: townsFieldTypes,
        columns: { town_id: "TownId", name: "Name", label: "Label", app_user: "AppUser", created_at: "CreatedAt", started_from: "StartedFrom" },
        stored: ["town_id", "label", "app_user", "created_at", "started_from"],
        compute: (row) => computeTowns(row),
        calcs: [
            { field: "name", deps: ["label"], run: (tc) => calcGuard(tc, townsFieldTypes, "name", () => { tc.name = calcTownsName(tc); }) },
        ],
        lookups: [],
        aggregations: [] },
];
/** Materializes each vw_<entity>_closure view aggregations read. */
export const erbClosures = [];
/**
 * Computes every field of every table from the stored (raw and relationship)
 * values given, keyed by the rulebook's own table and field names, and returns
 * every table the same way. Call it again whenever a row changes: a change of
 * data is a new call, never a new SDK. The conformance runner (main.ts) runs
 * the same computation over files. Throws ErbError naming what it cannot do.
 */
export function evaluate(rows) {
    return erbEvaluate(erbTables, erbClosures, calculatedFieldCount, rows);
}
