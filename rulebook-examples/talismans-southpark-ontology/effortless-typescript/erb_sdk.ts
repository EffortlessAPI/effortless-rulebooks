// ERB SDK (GENERATED - DO NOT EDIT)
// ===================================
// Generated from: effortless-rulebook/talisman-s-south-park-ontology-explainer-rulebook.json
//
// One interface per table, a calc<Table><Field>() function per calculated field,
// the table registry main.ts runs, and evaluate(rows) for an app that computes
// in-process. Formulas compute through erb_runtime.ts; nothing here parses a
// formula, reads the rulebook, or calls a database.

/* eslint-disable */
import {
  Null,
  Value,
  vB,
  vS,
  vI,
  vF,
  vStr,
  vStrPlain,
  vBool,
  vBoolPlain,
  vInt,
  vIntPlain,
  vNum,
  vNumPlain,
  vAny,
  toStringPtr,
  strPlain,
  toBoolPtr,
  boolPlain,
  toIntPtr,
  intPlain,
  toFloatPtr,
  floatPlain,
  anyPlain,
  erbTextOr,
  erbTextNotNull,
  erbDatetimeText,
  erbText,
  erbConcat,
  erbConfigure,
  erbNeg,
  erbAdd,
  erbSub,
  erbMul,
  erbDiv,
  erbInteger,
  erbRound,
  erbRoundup,
  erbAbs,
  erbPower,
  erbSqrt,
  erbTan,
  erbLog,
  erbLog10,
  erbMaxMin,
  erbSum,
  erbPi,
  erbBool3,
  erbIsTrue,
  erbHasValue,
  erbAnd,
  erbOr,
  erbNot,
  erbIf,
  erbSwitch,
  erbIsBlank,
  erbIsNotBlank,
  erbNullif,
  erbEq,
  erbNe,
  erbCmp,
  erbCoalesce,
  erbTry,
  erbIsError,
  erbNotFound,
  erbWhen,
  erbDatevalue,
  erbDate,
  erbLower,
  erbUpper,
  erbTrim,
  erbLen,
  erbLeft,
  erbRight,
  erbMid,
  erbSubstitute,
  erbFind,
  erbCast,
  erbTextDate,
  erbTextNumber,
  erbDatetimeDiff,
  erbNow,
  calcGuard,
  loadRows,
  erbEvaluate,
} from "./erb_runtime.js";
import type { ClosureSpec, FieldType, TableSpec } from "./erb_runtime.js";

/** The ERB build parameters this SDK was generated under
 *  (docs/ERB-BUILD-PARAMETERS.md). The runtime refuses to run unconfigured. */
export const erbBuildParameters: Record<string, string> = { "erbDateDiff": "calendar", "erbTimezone": "UTC", "erbDateTimeText": "iso8601", "erbBlankLogic": "coerce", "erbWholeNumber": "by-field-type" };
erbConfigure(erbBuildParameters);

// =============================================================================
// __META__ TABLE
// Project-level metadata. Transpiler-ignored name/value rows.
// =============================================================================

/** A row in the __meta__ table. */
export interface __meta__Row {
  /** The metadata key. Unique within the table. */
  meta_key: string;
  /** Order 1. Mirrors MetaKey so the row is addressable by Name. */
  name: string | null;
  /** How to read the value: 'string' uses StringValue, 'object' or 'array' parse JsonValue. */
  value_type: string;
  /** The value when ValueType is 'string'. */
  string_value: string | null;
  /** The value as JSON when ValueType is 'object' or 'array'. */
  json_value: string | null;
  _erb_errors?: Record<string, string>;
}

const __meta__FieldTypes: Record<string, FieldType> = {
  meta_key: "string",
  name: "*string",
  value_type: "string",
  string_value: "*string",
  json_value: "*string",
};

/** Computes the Name calculated field.
 *  Order 1. Mirrors MetaKey so the row is addressable by Name.
 *  Formula: ={{MetaKey}} */
export function calc__meta__Name(tc: __meta__Row): string | null {
  return toStringPtr(vStrPlain(tc.meta_key));
}

/** Computes every calculated field of the row in dependency order. */
export function compute__meta__(tc: __meta__Row): __meta__Row {
  // Level 1
  calcGuard(tc, __meta__FieldTypes, "name", () => { tc.name = calc__meta__Name(tc); });
  return tc;
}

/** Reads __meta__ rows from a JSON array file. */
export function load__meta__Rows(file: string): __meta__Row[] {
  return loadRows(file, { fields: __meta__FieldTypes }) as unknown as __meta__Row[];
}

// =============================================================================
// GRAPHS TABLE
// The explainer page as one graph: its wording variables and its totals.
// =============================================================================

/** A row in the Graphs table. */
export interface GraphsRow {
  /** Key of the graph. */
  graph_id: string;
  /** Display name of the graph. */
  label: string;
  /** The quote mark written around a literal value in a fact's wording. */
  literal_quote: string;
  /** The marker written between a literal value and its datatype, as in Turtle. */
  literal_type_marker: string;
  /** Source line shown for a fact the page states as a teaching example. */
  built_in_source_text: string;
  /** Source line shown for a fact the reader stated. */
  user_source_text: string;
  /** Message shown when the selected facts and rules add no conclusion. */
  no_conclusions_text: string;
  /** How many times over every rule is applied (tools/set-rounds.py writes the fields of each round and this number). */
  rounds: number;
  /** How many students a school needs to be a big school (the town reads it: a big school has at least this many). A setting of the world, never a line of code; the town model holds the same number in its Reasoning table. */
  big_school_min_size: number;
  /** The town's switch of the defined class Big school; carried to the town's Reasoning.BigSchoolIsOn as BigSchoolMinSize is, so it is part of a version. */
  big_school_is_on: boolean;
  /** The town's switch of the defined class At a big school; carried to the town's Reasoning.BigSchoolStudentIsOn as BigSchoolMinSize is, so it is part of a version. */
  big_school_student_is_on: boolean;
  /** The town's switch of the defined class Empty building; carried to the town's Reasoning.EmptyBuildingIsOn as BigSchoolMinSize is, so it is part of a version. */
  empty_building_is_on: boolean;
  /** Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says. */
  street_friends_play_is_on: boolean;
  /** Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says. */
  street_juggler_is_on: boolean;
  /** Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says. */
  street_sibling_fights_is_on: boolean;
  /** Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says. */
  street_favorite_color_is_on: boolean;
  /** Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says. */
  street_address_is_on: boolean;
  /** Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says. */
  street_student_cap_is_on: boolean;
  /** Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says. */
  street_go_to_school_is_on: boolean;
  /** Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says. */
  street_big_school_is_on: boolean;
  /** Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says. */
  street_school_bus_is_on: boolean;
  /** Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says. */
  street_empty_school_is_on: boolean;
  /** How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version. */
  street_speed: number;
  /** Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version. */
  street_note_is_closed: boolean;
  /** Order 1. Display name of the graph. */
  name: string | null;
  /** Order 5. Facts that are switched on and in effect. */
  count_of_stated_facts: number | null;
  /** Order 18. Facts that hold only because an enabled rule concluded them. */
  count_of_conclusions: number | null;
  /** Order 18. Disjointness checks that found both links between the same pair. */
  count_of_violations: number | null;
  /** Order 19. True when no enabled disjointness rule is violated. */
  is_consistent: boolean | null;
  /** Order 20. Facts the rules that are on conclude and three rounds did not reach. */
  count_of_pending_conclusions: number | null;
  /** Order 21. True when nothing is left to conclude: no rule that is on has premises that hold and a conclusion that does not. The facts that hold are then exactly what the stated facts and those rules entail. */
  is_complete: boolean | null;
  /** Order 19. The empty-state message for the conclusions panel, blank when there are conclusions. */
  conclusions_message: string | null;
  /** Order 5. Listed facts that are not in effect; the Add next fact button is enabled while this is above zero. */
  count_of_facts_to_add: number | null;
  /** Order 6. True while some listed fact can still be added. */
  has_facts_to_add: boolean | null;
  /** Order 5. List position of the first listed fact that is not in effect. */
  next_fact_sort_order: number | null;
  /** Order 1. Highest activation number used so far. */
  max_activation_seq: number | null;
  /** Order 2. The activation number the next switched-on fact takes. */
  next_activation_seq: number | null;
  /** Order 2. Highest list position among listed facts. */
  max_listed_sort_order: number | null;
  /** Order 3. The list position a newly added fact takes. */
  next_listed_sort_order: number | null;
  /** Order 1. Highest sort order of any fact, listed or candidate. */
  max_sort_order: number | null;
  /** Order 2. The sort order a new candidate fact, or a fact removed from the list, takes. */
  next_candidate_sort_order: number | null;
  _erb_errors?: Record<string, string>;
}

const graphsFieldTypes: Record<string, FieldType> = {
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
export function calcGraphsName(tc: GraphsRow): string | null {
  return toStringPtr(vStrPlain(tc.label));
}

/** Computes the IsConsistent calculated field.
 *  Order 19. True when no enabled disjointness rule is violated.
 *  Formula: ={{CountOfViolations}} = 0 */
export function calcGraphsIsConsistent(tc: GraphsRow): boolean | null {
  return toBoolPtr(erbEq(vInt(tc.count_of_violations), vI(0)));
}

/** Computes the IsComplete calculated field.
 *  Order 21. True when nothing is left to conclude: no rule that is on has premises that hold and a conclusion that does not. The facts that hold are then exactly what the stated facts and those rules entail.
 *  Formula: ={{CountOfPendingConclusions}} = 0 */
export function calcGraphsIsComplete(tc: GraphsRow): boolean | null {
  return toBoolPtr(erbEq(vInt(tc.count_of_pending_conclusions), vI(0)));
}

/** Computes the ConclusionsMessage calculated field.
 *  Order 19. The empty-state message for the conclusions panel, blank when there are conclusions.
 *  Formula: =IF({{CountOfConclusions}} = 0, {{NoConclusionsText}}, "") */
export function calcGraphsConclusionsMessage(tc: GraphsRow): string | null {
  return toStringPtr(erbIf(erbBool3(erbEq(vInt(tc.count_of_conclusions), vI(0))), () => vStrPlain(tc.no_conclusions_text), () => vS("")));
}

/** Computes the HasFactsToAdd calculated field.
 *  Order 6. True while some listed fact can still be added.
 *  Formula: ={{CountOfFactsToAdd}} > 0 */
export function calcGraphsHasFactsToAdd(tc: GraphsRow): boolean | null {
  return toBoolPtr(erbCmp(vInt(tc.count_of_facts_to_add), ">", vI(0)));
}

/** Computes the NextActivationSeq calculated field.
 *  Order 2. The activation number the next switched-on fact takes.
 *  Formula: ={{MaxActivationSeq}} + 1 */
export function calcGraphsNextActivationSeq(tc: GraphsRow): number | null {
  return toIntPtr(erbInteger(erbAdd(vInt(tc.max_activation_seq), vI(1))));
}

/** Computes the NextListedSortOrder calculated field.
 *  Order 3. The list position a newly added fact takes.
 *  Formula: ={{MaxListedSortOrder}} + 1 */
export function calcGraphsNextListedSortOrder(tc: GraphsRow): number | null {
  return toIntPtr(erbInteger(erbAdd(vInt(tc.max_listed_sort_order), vI(1))));
}

/** Computes the NextCandidateSortOrder calculated field.
 *  Order 2. The sort order a new candidate fact, or a fact removed from the list, takes.
 *  Formula: ={{MaxSortOrder}} + 1 */
export function calcGraphsNextCandidateSortOrder(tc: GraphsRow): number | null {
  return toIntPtr(erbInteger(erbAdd(vInt(tc.max_sort_order), vI(1))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeGraphs(tc: GraphsRow): GraphsRow {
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
export function loadGraphsRows(file: string): GraphsRow[] {
  return loadRows(file, { fields: graphsFieldTypes }) as unknown as GraphsRow[];
}

// =============================================================================
// RULES TABLE
// The rule switches: the five of her page, and the two this rebuild added (IsAddition).
// =============================================================================

/** A row in the Rules table. */
export interface RulesRow {
  /** Key of the rule. */
  rule_id: string;
  /** The rule's name on the page. */
  label: string;
  /** The rule's one-line explanation on the page. */
  explanation: string;
  /** The rule's checkbox. */
  is_enabled: boolean;
  /** Position in the rule list. */
  sort_order: number;
  /** TRUE for a rule this rebuild added. Her page has the five where it is FALSE, and shows no other. */
  is_addition: boolean;
  /** Order 1. The rule's name. */
  name: string | null;
  _erb_errors?: Record<string, string>;
}

const rulesFieldTypes: Record<string, FieldType> = {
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
export function calcRulesName(tc: RulesRow): string | null {
  return toStringPtr(vStrPlain(tc.label));
}

/** Computes every calculated field of the row in dependency order. */
export function computeRules(tc: RulesRow): RulesRow {
  // Level 1
  calcGuard(tc, rulesFieldTypes, "name", () => { tc.name = calcRulesName(tc); });
  return tc;
}

/** Reads Rules rows from a JSON array file. */
export function loadRulesRows(file: string): RulesRow[] {
  return loadRows(file, { fields: rulesFieldTypes }) as unknown as RulesRow[];
}

// =============================================================================
// FIRINGKINDS TABLE
// The ways a rule can apply. Domain and range belong to one rule but are worded apart; 'disjoint' names the rule the disjointness checks answer to; 'subproperty' and 'transitive' are the two kinds this rebuild added.
// =============================================================================

/** A row in the FiringKinds table. */
export interface FiringKindsRow {
  /** Key of the kind. */
  firing_kind_id: string;
  /** The rule switch this kind belongs to. */
  rule: string;
  /** How a conclusion card names the rule, as in 'Worked out by the inverse rule'. */
  wording: string;
  /** Order in which the page's reasoner tries the kinds for one fact. */
  sort_order: number;
  /** Order 1. The kind's wording. */
  name: string | null;
  /** Order 1. Whether the owning rule is switched on. */
  rule_enabled: boolean | null;
  _erb_errors?: Record<string, string>;
}

const firingKindsFieldTypes: Record<string, FieldType> = {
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
export function calcFiringKindsName(tc: FiringKindsRow): string | null {
  return toStringPtr(vStrPlain(tc.wording));
}

/** Computes every calculated field of the row in dependency order. */
export function computeFiringKinds(tc: FiringKindsRow): FiringKindsRow {
  // Level 1
  calcGuard(tc, firingKindsFieldTypes, "name", () => { tc.name = calcFiringKindsName(tc); });
  return tc;
}

/** Reads FiringKinds rows from a JSON array file. */
export function loadFiringKindsRows(file: string): FiringKindsRow[] {
  return loadRows(file, { fields: firingKindsFieldTypes }) as unknown as FiringKindsRow[];
}

// =============================================================================
// THINGS TABLE
// Every individual and class the page can draw.
// =============================================================================

/** A row in the Things table. */
export interface ThingsRow {
  /** Key of the thing; also its local name in the model namespace. */
  thing_id: string;
  /** The name the page shows. */
  label: string;
  /** 'individual' or 'class'. */
  kind: string;
  /** Position in the cast. */
  sort_order: number;
  /** The portrait drawn for this thing; set when its name matches a portrait alias. */
  portrait: string | null;
  /** For a class: the ThingId of the broader class it is a kind of (rdfs:subClassOf). With the Subclass rule on, a member of this class is concluded to be a member of that one. Blank for an individual, and for a class that is a kind of nothing named here. */
  sub_class_of: string | null;
  /** Order 1. The name on the portrait's Fandom page. */
  portrait_name: string | null;
  /** Order 1. The Fandom page credited for the portrait. */
  portrait_page: string | null;
  /** Order 1. The original Fandom image. */
  portrait_image: string | null;
  /** Order 1. The thing's name. */
  name: string | null;
  /** Order 1. The key the graph draws this thing under. */
  node_key: string | null;
  /** Order 17. People this thing is a parent of, stated or concluded. */
  count_of_children: number | null;
  /** Order 17. People this thing is a grandparent of. */
  count_of_grandchildren: number | null;
  /** Order 17. People this thing is an ancestor of. */
  count_of_descendants: number | null;
  /** Order 17. Holding attends facts whose object is this thing. */
  count_as_place: number | null;
  /** Order 17. Holding facts about this thing. */
  count_as_subject: number | null;
  /** Order 17. Holding facts that point at this thing. */
  count_as_object: number | null;
  /** Order 18. True when the graph draws this thing. */
  is_in_graph: boolean | null;
  /** Order 18. How the graph draws the thing: a class, a place someone attends, or a person. */
  node_kind: string | null;
  _erb_errors?: Record<string, string>;
}

const thingsFieldTypes: Record<string, FieldType> = {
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
export function calcThingsName(tc: ThingsRow): string | null {
  return toStringPtr(vStrPlain(tc.label));
}

/** Computes the NodeKey calculated field.
 *  Order 1. The key the graph draws this thing under.
 *  Formula: ={{ThingId}} */
export function calcThingsNodeKey(tc: ThingsRow): string | null {
  return toStringPtr(vStrPlain(tc.thing_id));
}

/** Computes the IsInGraph calculated field.
 *  Order 18. True when the graph draws this thing.
 *  Formula: =OR({{CountAsSubject}} > 0, {{CountAsObject}} > 0) */
export function calcThingsIsInGraph(tc: ThingsRow): boolean | null {
  return toBoolPtr(erbOr(erbBool3(erbCmp(vInt(tc.count_as_subject), ">", vI(0))), erbBool3(erbCmp(vInt(tc.count_as_object), ">", vI(0)))));
}

/** Computes the NodeKind calculated field.
 *  Order 18. How the graph draws the thing: a class, a place someone attends, or a person.
 *  Formula: =IF({{Kind}} = "", "", IF({{Kind}} = "class", "class", IF({{CountAsPlace}} > 0, "place", "person"))) */
export function calcThingsNodeKind(tc: ThingsRow): string | null {
  return toStringPtr(erbIf(erbBool3(erbIsBlank(vStrPlain(tc.kind))), () => vS(""), () => erbIf(erbBool3(erbEq(erbNullif(vStrPlain(tc.kind)), vS("class"))), () => vS("class"), () => erbIf(erbBool3(erbCmp(vInt(tc.count_as_place), ">", vI(0))), () => vS("place"), () => vS("person")))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeThings(tc: ThingsRow): ThingsRow {
  // Level 1
  calcGuard(tc, thingsFieldTypes, "name", () => { tc.name = calcThingsName(tc); });
  calcGuard(tc, thingsFieldTypes, "node_key", () => { tc.node_key = calcThingsNodeKey(tc); });
  calcGuard(tc, thingsFieldTypes, "is_in_graph", () => { tc.is_in_graph = calcThingsIsInGraph(tc); });
  calcGuard(tc, thingsFieldTypes, "node_kind", () => { tc.node_kind = calcThingsNodeKind(tc); });
  return tc;
}

/** Reads Things rows from a JSON array file. */
export function loadThingsRows(file: string): ThingsRow[] {
  return loadRows(file, { fields: thingsFieldTypes }) as unknown as ThingsRow[];
}

// =============================================================================
// PORTRAITS TABLE
// The page's Fandom portraits, including those for characters a reader may add.
// =============================================================================

/** A row in the Portraits table. */
export interface PortraitsRow {
  /** Key of the portrait: the short name the page files it under. */
  portrait_id: string;
  /** The name on the portrait's Fandom page. */
  display_name: string;
  /** The Fandom page credited for the portrait. */
  page: string;
  /** The original Fandom image. */
  image: string;
  /** Position in the credits. */
  sort_order: number;
  /** Order 1. The portrait's name. */
  name: string | null;
  _erb_errors?: Record<string, string>;
}

const portraitsFieldTypes: Record<string, FieldType> = {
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
export function calcPortraitsName(tc: PortraitsRow): string | null {
  return toStringPtr(vStrPlain(tc.display_name));
}

/** Computes every calculated field of the row in dependency order. */
export function computePortraits(tc: PortraitsRow): PortraitsRow {
  // Level 1
  calcGuard(tc, portraitsFieldTypes, "name", () => { tc.name = calcPortraitsName(tc); });
  return tc;
}

/** Reads Portraits rows from a JSON array file. */
export function loadPortraitsRows(file: string): PortraitsRow[] {
  return loadRows(file, { fields: portraitsFieldTypes }) as unknown as PortraitsRow[];
}

// =============================================================================
// PORTRAITALIASES TABLE
// The names a portrait answers to. A new thing whose name matches an alias gets that portrait.
// =============================================================================

/** A row in the PortraitAliases table. */
export interface PortraitAliasesRow {
  /** Key: the name in lower case with single spaces. */
  portrait_alias_id: string;
  /** The portrait this name selects. */
  portrait: string;
  /** Order 1. The alias. */
  name: string | null;
  _erb_errors?: Record<string, string>;
}

const portraitAliasesFieldTypes: Record<string, FieldType> = {
  portrait_alias_id: "string",
  portrait: "string",
  name: "*string",
};

/** Computes the Name calculated field.
 *  Order 1. The alias.
 *  Formula: ={{PortraitAliasId}} */
export function calcPortraitAliasesName(tc: PortraitAliasesRow): string | null {
  return toStringPtr(vStrPlain(tc.portrait_alias_id));
}

/** Computes every calculated field of the row in dependency order. */
export function computePortraitAliases(tc: PortraitAliasesRow): PortraitAliasesRow {
  // Level 1
  calcGuard(tc, portraitAliasesFieldTypes, "name", () => { tc.name = calcPortraitAliasesName(tc); });
  return tc;
}

/** Reads PortraitAliases rows from a JSON array file. */
export function loadPortraitAliasesRows(file: string): PortraitAliasesRow[] {
  return loadRows(file, { fields: portraitAliasesFieldTypes }) as unknown as PortraitAliasesRow[];
}

// =============================================================================
// PROPERTIES TABLE
// The properties, with what the symmetric, transitive, domain and range rules read. Axioms that relate one property to another (inverse, subproperty, chain, disjoint) are rows of PropertyAxioms. Ten are her page's; isAncestorOf was added by this rebuild.
// =============================================================================

/** A row in the Properties table. */
export interface PropertiesRow {
  /** Key of the property; also its local name in the model namespace. */
  property_id: string;
  /** The property's wording on the page. */
  label: string;
  /** 'object' links two things, 'datatype' links a thing to a value, 'type' states class membership. */
  property_kind: string;
  /** The value's XML Schema datatype for a datatype property; blank otherwise. */
  datatype: string | null;
  /** Offered in the page's Add fact form. */
  is_user_addable: boolean;
  /** The page keeps one current value per person: switching a value on replaces the earlier one. */
  has_one_current_value: boolean;
  /** The symmetric rule makes this link true in both directions. */
  is_symmetric: boolean;
  /** The transitive rule carries this link along itself: when A has it to B and B has it to C, A has it to C (owl:TransitiveProperty). */
  is_transitive: boolean;
  /** The property has been taken out of this town's ontology. Its stated facts are kept but none is in effect: no rule reads them and the pages do not offer it. Blank (as a property added anywhere is) means it is in. */
  is_out_of_ontology: boolean | null;
  /** The group of the town's pop-up this property is listed under (the town's PickGroups table; a property an AI adds leaves it blank and is listed under Other). */
  pick_group: string | null;
  /** The class the domain rule gives this property's subject. */
  domain_class: string | null;
  /** The class the range rule gives this property's object. */
  range_class: string | null;
  /** Position in the Add fact form's property list. */
  sort_order: number;
  /** The small label under a value node for this property: 'role value' or 'number value'. */
  value_node_label: string | null;
  /** How the Add fact form names a replaced value, as in 'Stan now has grade level 5'. */
  current_value_wording: string | null;
  /** How the integer check names this property's value, as in 'for grade level'. */
  input_name: string | null;
  /** The word the current-record summary uses for this property's values: role, grade or school. */
  record_kind: string | null;
  /** Position of this property in the current-record summary. */
  record_order: number | null;
  /** Order 1. The property's wording. */
  name: string | null;
  _erb_errors?: Record<string, string>;
}

const propertiesFieldTypes: Record<string, FieldType> = {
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
export function calcPropertiesName(tc: PropertiesRow): string | null {
  return toStringPtr(vStrPlain(tc.label));
}

/** Computes every calculated field of the row in dependency order. */
export function computeProperties(tc: PropertiesRow): PropertiesRow {
  // Level 1
  calcGuard(tc, propertiesFieldTypes, "name", () => { tc.name = calcPropertiesName(tc); });
  return tc;
}

/** Reads Properties rows from a JSON array file. */
export function loadPropertiesRows(file: string): PropertiesRow[] {
  return loadRows(file, { fields: propertiesFieldTypes }) as unknown as PropertiesRow[];
}

// =============================================================================
// PROPERTYAXIOMS TABLE
// Axioms that relate one property to others, as OWL states them: an inverse (owl:inverseOf), a subproperty (rdfs:subPropertyOf), a two-link chain (owl:propertyChainAxiom) or a disjoint pair (owl:propertyDisjointWith). Property is the axiom's subject, as OWL writes it. The candidate generator reads these rows.
// =============================================================================

/** A row in the PropertyAxioms table. */
export interface PropertyAxiomsRow {
  /** Key: kind:property, with ~other for a disjoint pair or a subproperty. */
  property_axiom_id: string;
  /** inverse, subproperty, chain or disjoint. */
  kind: string;
  /** The property the axiom is about: the one inverted, the narrower one of a subproperty, the one a chain derives, or the first of a disjoint pair. */
  property: string;
  /** The inverse property, the broader property a subproperty implies, the chain's first link, or the other property of a disjoint pair. */
  first: string;
  /** The chain's second link. */
  second: string | null;
  /** Order 1. The axiom's key. */
  name: string | null;
  _erb_errors?: Record<string, string>;
}

const propertyAxiomsFieldTypes: Record<string, FieldType> = {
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
export function calcPropertyAxiomsName(tc: PropertyAxiomsRow): string | null {
  return toStringPtr(vStrPlain(tc.property_axiom_id));
}

/** Computes every calculated field of the row in dependency order. */
export function computePropertyAxioms(tc: PropertyAxiomsRow): PropertyAxiomsRow {
  // Level 1
  calcGuard(tc, propertyAxiomsFieldTypes, "name", () => { tc.name = calcPropertyAxiomsName(tc); });
  return tc;
}

/** Reads PropertyAxioms rows from a JSON array file. */
export function loadPropertyAxiomsRows(file: string): PropertyAxiomsRow[] {
  return loadRows(file, { fields: propertyAxiomsFieldTypes }) as unknown as PropertyAxiomsRow[];
}

// =============================================================================
// STATEMENTS TABLE
// Every fact the page can state or conclude about the cast. A listed fact appears in the page's fact list; the rest are candidates that only a rule can make hold.
// =============================================================================

/** A row in the Statements table. */
export interface StatementsRow {
  /** Key: subject|property|object-or-value. */
  statement_id: string;
  /** The graph the fact belongs to. */
  graph: string;
  /** What the fact describes. */
  subject: string;
  /** How the subject connects to the object. */
  property: string;
  /** The related thing, for an object or type property. */
  object_thing: string | null;
  /** The literal value, for a datatype property. */
  object_value: string | null;
  /** Shown in the page's fact list. */
  is_listed: boolean;
  /** One of the page's teaching facts; the reader cannot remove it. */
  is_built_in: boolean;
  /** One of Stan's detail facts that Show Stan's details switches on. */
  is_detail: boolean;
  /** The fact's checkbox. */
  is_stated: boolean;
  /** When the fact was last switched on, as a running number; decides which value is current. */
  activation_seq: number;
  /** Position in the fact list; candidates follow the listed facts. */
  sort_order: number;
  /** Order 1. The subject's name. */
  subject_label: string | null;
  /** Order 1. The property's wording. */
  property_label: string | null;
  /** Order 1. The object's name, for an object or type property. */
  object_label: string | null;
  /** Order 1. The value's datatype, for a datatype property. */
  property_datatype: string | null;
  /** Order 1. Whether the property keeps one current value per person. */
  property_has_one_current_value: boolean | null;
  /** Order 1. Whether the property has been taken out of this town's ontology (Properties.IsOutOfOntology). */
  property_is_out_of_ontology: boolean | null;
  /** Order 1. The property's domain class. */
  property_domain_class: string | null;
  /** Order 1. The property's range class. */
  property_range_class: string | null;
  /** Order 1. The graph's literal quote mark. */
  literal_quote: string | null;
  /** Order 1. The graph's datatype marker. */
  literal_type_marker: string | null;
  /** Order 1. The graph's source line for a teaching fact. */
  built_in_source_text: string | null;
  /** Order 1. The graph's source line for a reader's fact. */
  user_source_text: string | null;
  /** Order 6. List position of the next fact to add. */
  next_fact_sort_order: number | null;
  /** Order 1. True when the object is a value rather than a thing. */
  is_literal: boolean | null;
  /** Order 2. The object's name or the value. */
  object_text: string | null;
  /** Order 3. The fact in words. */
  name: string | null;
  /** Order 2. The fact as a conclusion card quotes it, with a literal written in Turtle form. */
  words: string | null;
  /** Order 2. Where a listed fact came from. */
  source: string | null;
  /** Order 1. Groups the values one subject has for one property. */
  subject_property_key: string | null;
  /** Order 2. The most recent activation among this subject's values for this property. */
  latest_sibling_activation_seq: number | null;
  /** Order 3. Switched on at some time, and switching it on again puts it in effect with the number it has: its property keeps every value, or it is the most recently switched on of this subject's values for this property. So a fact switched off and back on is the same statement as before (and the rulebook the same version). */
  is_in_effect_when_stated: boolean | null;
  /** Order 3. Switched on, its property part of the town's ontology and, for a one-value property, the most recently switched-on value. Drawn as a solid line. */
  is_in_effect: boolean | null;
  /** Order 1. 1 when the fact is in the fact list. */
  listed_unit: number | null;
  /** Order 4. 1 when the fact is in effect. */
  in_effect_unit: number | null;
  /** Order 4. 1 when the fact is listed but not in effect. */
  listed_off_unit: number | null;
  /** Order 7. The fact the Add next fact button switches on. */
  is_next_to_add: boolean | null;
  /** Order 6. Rule applications that conclude this fact by the first round: those whose premises hold after the round before. One that fires in a round fires in every later round. */
  count_of_firings_in_round1: number | null;
  /** Order 7. TRUE when the fact is in effect or a rule has concluded it by the end of the first round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true). */
  holds_after_round1: boolean | null;
  /** Order 10. Rule applications that conclude this fact by the second round: those whose premises hold after the round before. One that fires in a round fires in every later round. */
  count_of_firings_in_round2: number | null;
  /** Order 11. TRUE when the fact is in effect or a rule has concluded it by the end of the second round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true). */
  holds_after_round2: boolean | null;
  /** Order 14. Rule applications that conclude this fact by the third round: those whose premises hold after the round before. One that fires in a round fires in every later round. */
  count_of_firings_in_round3: number | null;
  /** Order 15. TRUE when in effect or concluded by an enabled rule; the graph draws it. Every rule is applied to everything known, three times over, as her page's own reasoner loops (CountOfFiringsInRound1 to 3); Graphs.IsComplete says whether one more round would add anything. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true). */
  holds: boolean | null;
  /** Order 16. TRUE when the fact holds only because a rule concluded it; drawn dashed. Blank otherwise: a stated fact is not a conclusion, and a fact nothing concludes is not known (never FALSE). */
  is_conclusion: boolean | null;
  /** Order 16. 1 when the fact holds. */
  holds_unit: number | null;
  /** Order 17. 1 when the fact is a conclusion. */
  conclusion_unit: number | null;
  /** Order 16. The round in which a rule first concluded this fact; 0 for a fact that is in effect, or not known. */
  concluded_round: number | null;
  /** Order 16. 1 for a holding ancestor link. */
  ancestor_unit: number | null;
  /** Order 16. 1 for a holding parent link. */
  parent_unit: number | null;
  /** Order 16. 1 for a holding grandparent link. */
  grandparent_unit: number | null;
  /** Order 16. 1 for a holding attends link. */
  place_unit: number | null;
  /** Order 7. Order key of the first one-premise rule application that concludes this fact from a stated fact, in the first round. */
  first_round_one_order_key: number | null;
  /** Order 17. Where the page's reasoner meets this fact as a premise: a stated fact at its list position; a fact a one-premise rule concluded from a stated fact after every stated fact, in the order it was concluded (her page's order); any other conclusion after those, by its round. */
  snap_position: number | null;
  /** Order 20. Order key of the first rule application that concludes this fact, in the page reasoner's order. */
  first_fired_order_key: number | null;
  /** Order 1. The graph node this fact starts from. */
  subject_node_key: string | null;
  /** Order 2. The graph node this fact points at: the thing, or one node per value and datatype. */
  object_node_key: string | null;
  /** Order 19. How the graph draws the object thing. */
  object_thing_node_kind: string | null;
  /** Order 20. How the graph draws the object: a value, a class, a place or a person. */
  object_node_kind: string | null;
  /** Order 1. The small label under a value node. */
  object_value_node_label: string | null;
  /** Order 18. Violated disjointness checks naming this fact first. */
  count_of_violations_as_first: number | null;
  /** Order 18. Violated disjointness checks naming this fact second. */
  count_of_violations_as_second: number | null;
  /** Order 19. Part of a contradiction the disjoint rule found; drawn in the alarm colour. */
  is_in_contradiction: boolean | null;
  /** Order 18. Rule applications whose premises hold while this fact does not: what a further round would conclude. */
  count_of_pending_firings: number | null;
  /** Order 19. 1 when the rules that are on conclude this fact, and three rounds did not reach it. */
  pending_unit: number | null;
  _erb_errors?: Record<string, string>;
}

const statementsFieldTypes: Record<string, FieldType> = {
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
export function calcStatementsIsLiteral(tc: StatementsRow): boolean | null {
  return toBoolPtr(erbIsBlank(vStr(tc.object_thing)));
}

/** Computes the ObjectText calculated field.
 *  Order 2. The object's name or the value.
 *  Formula: =IF({{ObjectThing}} = "", {{ObjectValue}}, {{ObjectLabel}}) */
export function calcStatementsObjectText(tc: StatementsRow): string | null {
  return toStringPtr(erbIf(erbBool3(erbIsBlank(vStr(tc.object_thing))), () => vStr(tc.object_value), () => vStr(tc.object_label)));
}

/** Computes the Name calculated field.
 *  Order 3. The fact in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " ", {{PropertyLabel}}, " ", {{ObjectText}}) */
export function calcStatementsName(tc: StatementsRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" "), erbText(vStr(tc.property_label)), vS(" "), erbText(vStr(tc.object_text))));
}

/** Computes the Words calculated field.
 *  Order 2. The fact as a conclusion card quotes it, with a literal written in Turtle form.
 *  Formula: =CONCAT({{SubjectLabel}}, " ", {{PropertyLabel}}, " ", IF({{ObjectThing}} = "", CONCAT({{LiteralQuote}}, {{ObjectValue}}, {{LiteralQuote}}, {{LiteralTypeMarker}}, {{PropertyDatatype}}), {{ObjectLabel}})) */
export function calcStatementsWords(tc: StatementsRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" "), erbText(vStr(tc.property_label)), vS(" "), erbText(erbIf(erbBool3(erbIsBlank(vStr(tc.object_thing))), () => erbConcat(erbText(vStr(tc.literal_quote)), erbText(vStr(tc.object_value)), erbText(vStr(tc.literal_quote)), erbText(vStr(tc.literal_type_marker)), erbText(vStr(tc.property_datatype))), () => vStr(tc.object_label)))));
}

/** Computes the Source calculated field.
 *  Order 2. Where a listed fact came from.
 *  Formula: =IF({{IsBuiltIn}}, {{BuiltInSourceText}}, {{UserSourceText}}) */
export function calcStatementsSource(tc: StatementsRow): string | null {
  return toStringPtr(erbIf(erbIsTrue(vBoolPlain(tc.is_built_in)), () => vStr(tc.built_in_source_text), () => vStr(tc.user_source_text)));
}

/** Computes the SubjectPropertyKey calculated field.
 *  Order 1. Groups the values one subject has for one property.
 *  Formula: =CONCAT({{Subject}}, "|", {{Property}}) */
export function calcStatementsSubjectPropertyKey(tc: StatementsRow): string | null {
  return toStringPtr(erbConcat(erbText(vStrPlain(tc.subject)), vS("|"), erbText(vStrPlain(tc.property))));
}

/** Computes the IsInEffectWhenStated calculated field.
 *  Order 3. Switched on at some time, and switching it on again puts it in effect with the number it has: its property keeps every value, or it is the most recently switched on of this subject's values for this property. So a fact switched off and back on is the same statement as before (and the rulebook the same version).
 *  Formula: =AND({{ActivationSeq}} > 0, OR(NOT({{PropertyHasOneCurrentValue}}), {{ActivationSeq}} = {{LatestSiblingActivationSeq}})) */
export function calcStatementsIsInEffectWhenStated(tc: StatementsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(erbCmp(erbNullif(vIntPlain(tc.activation_seq)), ">", vI(0))), erbBool3(erbOr(erbBool3(erbNot(erbBool3(vBool(tc.property_has_one_current_value)))), erbBool3(erbEq(erbNullif(vIntPlain(tc.activation_seq)), vInt(tc.latest_sibling_activation_seq)))))));
}

/** Computes the IsInEffect calculated field.
 *  Order 3. Switched on, its property part of the town's ontology and, for a one-value property, the most recently switched-on value. Drawn as a solid line.
 *  Formula: =AND({{IsStated}}, NOT({{PropertyIsOutOfOntology}}), OR(NOT({{PropertyHasOneCurrentValue}}), {{ActivationSeq}} = {{LatestSiblingActivationSeq}})) */
export function calcStatementsIsInEffect(tc: StatementsRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBoolPlain(tc.is_stated)), erbBool3(erbNot(erbBool3(vBool(tc.property_is_out_of_ontology)))), erbBool3(erbOr(erbBool3(erbNot(erbBool3(vBool(tc.property_has_one_current_value)))), erbBool3(erbEq(erbNullif(vIntPlain(tc.activation_seq)), vInt(tc.latest_sibling_activation_seq)))))));
}

/** Computes the ListedUnit calculated field.
 *  Order 1. 1 when the fact is in the fact list.
 *  Formula: =IF({{IsListed}}, 1, 0) */
export function calcStatementsListedUnit(tc: StatementsRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbIsTrue(vBoolPlain(tc.is_listed)), () => vI(1), () => vI(0))));
}

/** Computes the InEffectUnit calculated field.
 *  Order 4. 1 when the fact is in effect.
 *  Formula: =IF({{IsInEffect}}, 1, 0) */
export function calcStatementsInEffectUnit(tc: StatementsRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_in_effect)), () => vI(1), () => vI(0))));
}

/** Computes the ListedOffUnit calculated field.
 *  Order 4. 1 when the fact is listed but not in effect.
 *  Formula: =IF(AND({{IsListed}}, NOT({{IsInEffect}})), 1, 0) */
export function calcStatementsListedOffUnit(tc: StatementsRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbIsTrue(vBoolPlain(tc.is_listed)), erbBool3(erbNot(erbBool3(vBool(tc.is_in_effect)))))), () => vI(1), () => vI(0))));
}

/** Computes the IsNextToAdd calculated field.
 *  Order 7. The fact the Add next fact button switches on.
 *  Formula: =AND({{ListedOffUnit}} = 1, {{SortOrder}} = {{NextFactSortOrder}}) */
export function calcStatementsIsNextToAdd(tc: StatementsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(erbEq(vInt(tc.listed_off_unit), vI(1))), erbBool3(erbEq(erbNullif(vIntPlain(tc.sort_order)), vInt(tc.next_fact_sort_order)))));
}

/** Computes the HoldsAfterRound1 calculated field.
 *  Order 7. TRUE when the fact is in effect or a rule has concluded it by the end of the first round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true).
 *  Formula: =IF(OR({{IsInEffect}}, {{CountOfFiringsInRound1}} > 0), TRUE()) */
export function calcStatementsHoldsAfterRound1(tc: StatementsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.is_in_effect)), erbBool3(erbCmp(vInt(tc.count_of_firings_in_round1), ">", vI(0))))), () => vB(true), () => Null));
}

/** Computes the HoldsAfterRound2 calculated field.
 *  Order 11. TRUE when the fact is in effect or a rule has concluded it by the end of the second round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true).
 *  Formula: =IF(OR({{IsInEffect}}, {{CountOfFiringsInRound2}} > 0), TRUE()) */
export function calcStatementsHoldsAfterRound2(tc: StatementsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.is_in_effect)), erbBool3(erbCmp(vInt(tc.count_of_firings_in_round2), ">", vI(0))))), () => vB(true), () => Null));
}

/** Computes the Holds calculated field.
 *  Order 15. TRUE when in effect or concluded by an enabled rule; the graph draws it. Every rule is applied to everything known, three times over, as her page's own reasoner loops (CountOfFiringsInRound1 to 3); Graphs.IsComplete says whether one more round would add anything. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true).
 *  Formula: =IF(OR({{IsInEffect}}, {{CountOfFiringsInRound3}} > 0), TRUE()) */
export function calcStatementsHolds(tc: StatementsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.is_in_effect)), erbBool3(erbCmp(vInt(tc.count_of_firings_in_round3), ">", vI(0))))), () => vB(true), () => Null));
}

/** Computes the IsConclusion calculated field.
 *  Order 16. TRUE when the fact holds only because a rule concluded it; drawn dashed. Blank otherwise: a stated fact is not a conclusion, and a fact nothing concludes is not known (never FALSE).
 *  Formula: =IF(AND({{Holds}}, NOT({{IsInEffect}})), TRUE()) */
export function calcStatementsIsConclusion(tc: StatementsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.holds)), erbBool3(erbNot(erbBool3(vBool(tc.is_in_effect)))))), () => vB(true), () => Null));
}

/** Computes the HoldsUnit calculated field.
 *  Order 16. 1 when the fact holds.
 *  Formula: =IF({{Holds}}, 1, 0) */
export function calcStatementsHoldsUnit(tc: StatementsRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.holds)), () => vI(1), () => vI(0))));
}

/** Computes the ConclusionUnit calculated field.
 *  Order 17. 1 when the fact is a conclusion.
 *  Formula: =IF({{IsConclusion}}, 1, 0) */
export function calcStatementsConclusionUnit(tc: StatementsRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_conclusion)), () => vI(1), () => vI(0))));
}

/** Computes the ConcludedRound calculated field.
 *  Order 16. The round in which a rule first concluded this fact; 0 for a fact that is in effect, or not known.
 *  Formula: =IF({{IsInEffect}}, 0, IF({{HoldsAfterRound1}}, 1, IF({{HoldsAfterRound2}}, 2, IF({{Holds}}, 3, 0)))) */
export function calcStatementsConcludedRound(tc: StatementsRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_in_effect)), () => vI(0), () => erbIf(erbBool3(vBool(tc.holds_after_round1)), () => vI(1), () => erbIf(erbBool3(vBool(tc.holds_after_round2)), () => vI(2), () => erbIf(erbBool3(vBool(tc.holds)), () => vI(3), () => vI(0)))))));
}

/** Computes the AncestorUnit calculated field.
 *  Order 16. 1 for a holding ancestor link.
 *  Formula: =IF(AND({{Holds}}, {{Property}} = "isAncestorOf"), 1, 0) */
export function calcStatementsAncestorUnit(tc: StatementsRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.holds)), erbBool3(erbEq(erbNullif(vStrPlain(tc.property)), vS("isAncestorOf"))))), () => vI(1), () => vI(0))));
}

/** Computes the ParentUnit calculated field.
 *  Order 16. 1 for a holding parent link.
 *  Formula: =IF(AND({{Holds}}, {{Property}} = "isParentOf"), 1, 0) */
export function calcStatementsParentUnit(tc: StatementsRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.holds)), erbBool3(erbEq(erbNullif(vStrPlain(tc.property)), vS("isParentOf"))))), () => vI(1), () => vI(0))));
}

/** Computes the GrandparentUnit calculated field.
 *  Order 16. 1 for a holding grandparent link.
 *  Formula: =IF(AND({{Holds}}, {{Property}} = "isGrandparentOf"), 1, 0) */
export function calcStatementsGrandparentUnit(tc: StatementsRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.holds)), erbBool3(erbEq(erbNullif(vStrPlain(tc.property)), vS("isGrandparentOf"))))), () => vI(1), () => vI(0))));
}

/** Computes the PlaceUnit calculated field.
 *  Order 16. 1 for a holding attends link.
 *  Formula: =IF(AND({{Holds}}, {{Property}} = "attends"), 1, 0) */
export function calcStatementsPlaceUnit(tc: StatementsRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.holds)), erbBool3(erbEq(erbNullif(vStrPlain(tc.property)), vS("attends"))))), () => vI(1), () => vI(0))));
}

/** Computes the SnapPosition calculated field.
 *  Order 17. Where the page's reasoner meets this fact as a premise: a stated fact at its list position; a fact a one-premise rule concluded from a stated fact after every stated fact, in the order it was concluded (her page's order); any other conclusion after those, by its round.
 *  Formula: =IF({{IsInEffect}}, {{SortOrder}}, IF({{FirstRoundOneOrderKey}} > 0, 100000 + {{FirstRoundOneOrderKey}}, IF({{Holds}}, ({{ConcludedRound}} * 1000000) + {{SortOrder}}, 0))) */
export function calcStatementsSnapPosition(tc: StatementsRow): number | null {
  return toFloatPtr(erbIf(erbBool3(vBool(tc.is_in_effect)), () => vIntPlain(tc.sort_order), () => erbIf(erbBool3(erbCmp(vNum(tc.first_round_one_order_key), ">", vI(0))), () => erbAdd(vI(100000), vNum(tc.first_round_one_order_key)), () => erbIf(erbBool3(vBool(tc.holds)), () => erbAdd(erbMul(vInt(tc.concluded_round), vI(1000000)), vIntPlain(tc.sort_order)), () => vI(0)))));
}

/** Computes the SubjectNodeKey calculated field.
 *  Order 1. The graph node this fact starts from.
 *  Formula: ={{Subject}} */
export function calcStatementsSubjectNodeKey(tc: StatementsRow): string | null {
  return toStringPtr(vStrPlain(tc.subject));
}

/** Computes the ObjectNodeKey calculated field.
 *  Order 2. The graph node this fact points at: the thing, or one node per value and datatype.
 *  Formula: =IF({{ObjectThing}} = "", CONCAT("literal|", {{ObjectValue}}, "|", {{PropertyDatatype}}), {{ObjectThing}}) */
export function calcStatementsObjectNodeKey(tc: StatementsRow): string | null {
  return toStringPtr(erbIf(erbBool3(erbIsBlank(vStr(tc.object_thing))), () => erbConcat(vS("literal|"), erbText(vStr(tc.object_value)), vS("|"), erbText(vStr(tc.property_datatype))), () => vStr(tc.object_thing)));
}

/** Computes the ObjectNodeKind calculated field.
 *  Order 20. How the graph draws the object: a value, a class, a place or a person.
 *  Formula: =IF({{ObjectThing}} = "", "value", {{ObjectThingNodeKind}}) */
export function calcStatementsObjectNodeKind(tc: StatementsRow): string | null {
  return toStringPtr(erbIf(erbBool3(erbIsBlank(vStr(tc.object_thing))), () => vS("value"), () => vStr(tc.object_thing_node_kind)));
}

/** Computes the IsInContradiction calculated field.
 *  Order 19. Part of a contradiction the disjoint rule found; drawn in the alarm colour.
 *  Formula: =OR({{CountOfViolationsAsFirst}} > 0, {{CountOfViolationsAsSecond}} > 0) */
export function calcStatementsIsInContradiction(tc: StatementsRow): boolean | null {
  return toBoolPtr(erbOr(erbBool3(erbCmp(vInt(tc.count_of_violations_as_first), ">", vI(0))), erbBool3(erbCmp(vInt(tc.count_of_violations_as_second), ">", vI(0)))));
}

/** Computes the PendingUnit calculated field.
 *  Order 19. 1 when the rules that are on conclude this fact, and three rounds did not reach it.
 *  Formula: =IF({{CountOfPendingFirings}} > 0, 1, 0) */
export function calcStatementsPendingUnit(tc: StatementsRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(erbCmp(vInt(tc.count_of_pending_firings), ">", vI(0))), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeStatements(tc: StatementsRow): StatementsRow {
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
export function loadStatementsRows(file: string): StatementsRow[] {
  return loadRows(file, { fields: statementsFieldTypes }) as unknown as StatementsRow[];
}

// =============================================================================
// FIRINGS TABLE
// Every way a rule could conclude a candidate fact from the facts that hold: one row per rule application, with the round it fires in.
// =============================================================================

/** A row in the Firings table. */
export interface FiringsRow {
  /** Key: kind:premise(+premise)>conclusion. */
  firing_id: string;
  /** How the rule applies. */
  kind: string;
  /** The rule switch. */
  rule: string;
  /** The fact this application concludes. */
  target: string;
  /** The premise. */
  first: string;
  /** The second premise, for the property chain. */
  second: string | null;
  /** Order 1. Whether the rule is switched on. */
  rule_enabled: boolean | null;
  /** Order 1. How the card names the rule. */
  kind_wording: string | null;
  /** Order 1. The kind's place in the reasoner's order. */
  kind_sort_order: number | null;
  /** Order 2. The concluded fact's subject. */
  target_subject_label: string | null;
  /** Order 2. The concluded fact's property. */
  target_property_label: string | null;
  /** Order 3. The concluded fact's object. */
  target_object_text: string | null;
  /** Order 17. Whether the concluded fact is new. */
  target_is_conclusion: boolean | null;
  /** Order 2. The concluded fact's subject node. */
  target_subject_node_key: string | null;
  /** Order 3. The concluded fact's object node. */
  target_object_node_key: string | null;
  /** Order 21. The order key of the concluded fact's first application. */
  target_first_fired_order_key: number | null;
  /** Order 3. The premise as the card quotes it. */
  first_words: string | null;
  /** Order 3. The second premise as the card quotes it. */
  second_words: string | null;
  /** Order 4. Whether the premise is in effect. */
  first_is_in_effect: boolean | null;
  /** Order 1. The premise's property key, as the card's axiom names it. */
  first_property: string | null;
  /** Order 2. The premise property's domain class. */
  first_property_domain_class: string | null;
  /** Order 2. The premise property's range class. */
  first_property_range_class: string | null;
  /** Order 1. The premise's list position. */
  first_sort_order: number | null;
  /** Order 4. Whether the second premise is in effect. */
  second_is_in_effect: boolean | null;
  /** Order 8. Whether the premise holds after the first round. */
  first_holds_after_round1: boolean | null;
  /** Order 8. Whether the second premise holds after the first round. */
  second_holds_after_round1: boolean | null;
  /** Order 12. Whether the premise holds after the second round. */
  first_holds_after_round2: boolean | null;
  /** Order 12. Whether the second premise holds after the second round. */
  second_holds_after_round2: boolean | null;
  /** Order 16. Whether the premise holds. */
  first_holds: boolean | null;
  /** Order 16. Whether the second premise holds. */
  second_holds: boolean | null;
  /** Order 16. Whether the concluded fact holds. */
  target_holds: boolean | null;
  /** Order 1. The concluded fact's property key, as the card's axiom names it. */
  target_property: string | null;
  /** Order 2. Whether the concluded fact's property is taken out of the town's ontology. */
  target_property_is_out_of_ontology: boolean | null;
  /** Order 3. The rule is on and what it concludes is a property of the ontology: a property taken out of it concludes nothing, as it states nothing (2026-12-15, so grandparent and ancestor, which nobody states, can be switched off). */
  applies: boolean | null;
  /** Order 18. Where the reasoner meets the premise. */
  first_snap_position: number | null;
  /** Order 18. Where the reasoner meets the second premise. */
  second_snap_position: number | null;
  /** Order 5. 1 when the rule is on and this application's premises are among facts that are in effect: it fires in the first round. */
  fired_in_round1_unit: number | null;
  /** Order 9. 1 when the rule is on and this application's premises are among what holds after the first round: it fires in the second round. */
  fired_in_round2_unit: number | null;
  /** Order 13. 1 when the rule is on and this application's premises are among what holds after the second round: it fires in the third round. */
  fired_in_round3_unit: number | null;
  /** Order 6. 1 when this is a one-premise application that fires from a stated fact, in the first round. */
  round_one_single_fired_unit: number | null;
  /** Order 2. For a one-premise application: its place in the reasoner's first round. */
  round_one_order_key: number | null;
  /** Order 17. 1 when the rule is on and the premises hold, and the conclusion does not: three rounds were not enough to reach it. */
  pending_unit: number | null;
  /** Order 14. 1 when this application fires in one of the three rounds. */
  fired_unit: number | null;
  /** Order 14. The round in which this application first fires: 1 when every premise is a stated fact, 2 when a premise was concluded in the first round, and so on; 0 when it does not fire. */
  round: number | null;
  /** Order 19. The page reasoner's order: by round, then premise, then rule kind, then second premise. */
  order_key: number | null;
  /** Order 22. The application the conclusions panel shows for its fact: the first one in the reasoner's order. */
  is_chosen: boolean | null;
  /** Order 23. The conclusion card's provenance line, in the page's wording. */
  card_text: string | null;
  /** Order 1. The application's key. */
  name: string | null;
  _erb_errors?: Record<string, string>;
}

const firingsFieldTypes: Record<string, FieldType> = {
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
export function calcFiringsApplies(tc: FiringsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(vBool(tc.rule_enabled)), erbBool3(erbNot(erbBool3(vBool(tc.target_property_is_out_of_ontology))))));
}

/** Computes the FiredInRound1Unit calculated field.
 *  Order 5. 1 when the rule is on and this application's premises are among facts that are in effect: it fires in the first round.
 *  Formula: =IF(AND({{Applies}}, {{FirstIsInEffect}}, OR({{Second}} = "", {{SecondIsInEffect}})), 1, 0) */
export function calcFiringsFiredInRound1Unit(tc: FiringsRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.applies)), erbBool3(vBool(tc.first_is_in_effect)), erbBool3(erbOr(erbBool3(erbIsBlank(vStr(tc.second))), erbBool3(vBool(tc.second_is_in_effect)))))), () => vI(1), () => vI(0))));
}

/** Computes the FiredInRound2Unit calculated field.
 *  Order 9. 1 when the rule is on and this application's premises are among what holds after the first round: it fires in the second round.
 *  Formula: =IF(AND({{Applies}}, {{FirstHoldsAfterRound1}}, OR({{Second}} = "", {{SecondHoldsAfterRound1}})), 1, 0) */
export function calcFiringsFiredInRound2Unit(tc: FiringsRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.applies)), erbBool3(vBool(tc.first_holds_after_round1)), erbBool3(erbOr(erbBool3(erbIsBlank(vStr(tc.second))), erbBool3(vBool(tc.second_holds_after_round1)))))), () => vI(1), () => vI(0))));
}

/** Computes the FiredInRound3Unit calculated field.
 *  Order 13. 1 when the rule is on and this application's premises are among what holds after the second round: it fires in the third round.
 *  Formula: =IF(AND({{Applies}}, {{FirstHoldsAfterRound2}}, OR({{Second}} = "", {{SecondHoldsAfterRound2}})), 1, 0) */
export function calcFiringsFiredInRound3Unit(tc: FiringsRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.applies)), erbBool3(vBool(tc.first_holds_after_round2)), erbBool3(erbOr(erbBool3(erbIsBlank(vStr(tc.second))), erbBool3(vBool(tc.second_holds_after_round2)))))), () => vI(1), () => vI(0))));
}

/** Computes the RoundOneSingleFiredUnit calculated field.
 *  Order 6. 1 when this is a one-premise application that fires from a stated fact, in the first round.
 *  Formula: =IF(AND({{FiredInRound1Unit}} = 1, {{Second}} = ""), 1, 0) */
export function calcFiringsRoundOneSingleFiredUnit(tc: FiringsRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbBool3(erbEq(vInt(tc.fired_in_round1_unit), vI(1))), erbBool3(erbIsBlank(vStr(tc.second))))), () => vI(1), () => vI(0))));
}

/** Computes the RoundOneOrderKey calculated field.
 *  Order 2. For a one-premise application: its place in the reasoner's first round.
 *  Formula: =({{FirstSortOrder}} * 10) + {{KindSortOrder}} */
export function calcFiringsRoundOneOrderKey(tc: FiringsRow): number | null {
  return toFloatPtr(erbAdd(erbMul(vInt(tc.first_sort_order), vI(10)), vInt(tc.kind_sort_order)));
}

/** Computes the PendingUnit calculated field.
 *  Order 17. 1 when the rule is on and the premises hold, and the conclusion does not: three rounds were not enough to reach it.
 *  Formula: =IF(AND({{Applies}}, {{FirstHolds}}, OR({{Second}} = "", {{SecondHolds}}), NOT({{TargetHolds}})), 1, 0) */
export function calcFiringsPendingUnit(tc: FiringsRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.applies)), erbBool3(vBool(tc.first_holds)), erbBool3(erbOr(erbBool3(erbIsBlank(vStr(tc.second))), erbBool3(vBool(tc.second_holds)))), erbBool3(erbNot(erbBool3(vBool(tc.target_holds)))))), () => vI(1), () => vI(0))));
}

/** Computes the FiredUnit calculated field.
 *  Order 14. 1 when this application fires in one of the three rounds.
 *  Formula: ={{FiredInRound3Unit}} */
export function calcFiringsFiredUnit(tc: FiringsRow): number | null {
  return toIntPtr(erbInteger(vInt(tc.fired_in_round3_unit)));
}

/** Computes the Round calculated field.
 *  Order 14. The round in which this application first fires: 1 when every premise is a stated fact, 2 when a premise was concluded in the first round, and so on; 0 when it does not fire.
 *  Formula: =IF({{FiredInRound1Unit}} = 1, 1, IF({{FiredInRound2Unit}} = 1, 2, IF({{FiredInRound3Unit}} = 1, 3, 0))) */
export function calcFiringsRound(tc: FiringsRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(erbEq(vInt(tc.fired_in_round1_unit), vI(1))), () => vI(1), () => erbIf(erbBool3(erbEq(vInt(tc.fired_in_round2_unit), vI(1))), () => vI(2), () => erbIf(erbBool3(erbEq(vInt(tc.fired_in_round3_unit), vI(1))), () => vI(3), () => vI(0))))));
}

/** Computes the OrderKey calculated field.
 *  Order 19. The page reasoner's order: by round, then premise, then rule kind, then second premise.
 *  Formula: =({{Round}} * 1000000000000000) + ({{FirstSnapPosition}} * 100000000) + ({{KindSortOrder}} * 10000000) + IF({{Second}} = "", 0, {{SecondSnapPosition}}) */
export function calcFiringsOrderKey(tc: FiringsRow): number | null {
  return toFloatPtr(erbAdd(erbAdd(erbAdd(erbMul(vInt(tc.round), vI(1000000000000000)), erbMul(vNum(tc.first_snap_position), vI(100000000))), erbMul(vInt(tc.kind_sort_order), vI(10000000))), erbIf(erbBool3(erbIsBlank(vStr(tc.second))), () => vI(0), () => vNum(tc.second_snap_position))));
}

/** Computes the IsChosen calculated field.
 *  Order 22. The application the conclusions panel shows for its fact: the first one in the reasoner's order.
 *  Formula: =AND({{FiredUnit}} = 1, {{TargetIsConclusion}}, {{OrderKey}} = {{TargetFirstFiredOrderKey}}) */
export function calcFiringsIsChosen(tc: FiringsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(erbEq(vInt(tc.fired_unit), vI(1))), erbBool3(vBool(tc.target_is_conclusion)), erbBool3(erbEq(vNum(tc.order_key), vNum(tc.target_first_fired_order_key)))));
}

/** Computes the CardText calculated field.
 *  Order 23. The conclusion card's provenance line, in the page's wording.
 *  Formula: =IF({{IsChosen}}, CONCAT("Worked out by the ", {{KindWording}}, " from “", {{FirstWords}}, "”", IF(OR({{Kind}} = "chain", {{Kind}} = "transitive"), CONCAT(" and “", {{SecondWords}}, "”"), IF({{Kind}} = "domain", CONCAT(" and “", {{FirstProperty}}, " has domain ", {{FirstPropertyDomainClass}}, "”"), IF({{Kind}} = "range", CONCAT(" and “", {{FirstProperty}}, " has range ", {{FirstPropertyRangeClass}}, "”"), IF({{Kind}} = "subproperty", CONCAT(" and “", {{FirstProperty}}, " is a subproperty of ", {{TargetProperty}}, "”"), "")))), "."), "") */
export function calcFiringsCardText(tc: FiringsRow): string | null {
  return toStringPtr(erbIf(erbBool3(vBool(tc.is_chosen)), () => erbConcat(vS("Worked out by the "), erbText(vStr(tc.kind_wording)), vS(" from “"), erbText(vStr(tc.first_words)), vS("”"), erbText(erbIf(erbBool3(erbOr(erbBool3(erbEq(erbNullif(vStrPlain(tc.kind)), vS("chain"))), erbBool3(erbEq(erbNullif(vStrPlain(tc.kind)), vS("transitive"))))), () => erbConcat(vS(" and “"), erbText(vStr(tc.second_words)), vS("”")), () => erbIf(erbBool3(erbEq(erbNullif(vStrPlain(tc.kind)), vS("domain"))), () => erbConcat(vS(" and “"), erbText(vStr(tc.first_property)), vS(" has domain "), erbText(vStr(tc.first_property_domain_class)), vS("”")), () => erbIf(erbBool3(erbEq(erbNullif(vStrPlain(tc.kind)), vS("range"))), () => erbConcat(vS(" and “"), erbText(vStr(tc.first_property)), vS(" has range "), erbText(vStr(tc.first_property_range_class)), vS("”")), () => erbIf(erbBool3(erbEq(erbNullif(vStrPlain(tc.kind)), vS("subproperty"))), () => erbConcat(vS(" and “"), erbText(vStr(tc.first_property)), vS(" is a subproperty of "), erbText(vStr(tc.target_property)), vS("”")), () => vS("")))))), vS(".")), () => vS("")));
}

/** Computes the Name calculated field.
 *  Order 1. The application's key.
 *  Formula: ={{FiringId}} */
export function calcFiringsName(tc: FiringsRow): string | null {
  return toStringPtr(vStrPlain(tc.firing_id));
}

/** Computes every calculated field of the row in dependency order. */
export function computeFirings(tc: FiringsRow): FiringsRow {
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
export function loadFiringsRows(file: string): FiringsRow[] {
  return loadRows(file, { fields: firingsFieldTypes }) as unknown as FiringsRow[];
}

// =============================================================================
// DISJOINTCHECKS TABLE
// Every pair the disjointness rule watches: the same two people linked by two disjoint properties.
// =============================================================================

/** A row in the DisjointChecks table. */
export interface DisjointChecksRow {
  /** Key: first fact~second property. */
  disjoint_check_id: string;
  /** The graph. */
  graph: string;
  /** The rule switch. */
  rule: string;
  /** The first link. */
  first: string;
  /** The disjoint link between the same pair, in the same direction. */
  second: string;
  /** Order 1. Whether the disjointness rule is on. */
  rule_enabled: boolean | null;
  /** Order 16. Whether the first link holds. */
  first_holds: boolean | null;
  /** Order 16. Whether the second link holds. */
  second_holds: boolean | null;
  /** Order 2. The person recorded with both links. */
  subject_label: string | null;
  /** Order 2. The other person. */
  object_label: string | null;
  /** Order 17. 1 when both links hold. */
  violation_unit: number | null;
  /** Order 18. The page's contradiction alert, blank when there is none. */
  alarm_text: string | null;
  /** Order 1. The check's key. */
  name: string | null;
  _erb_errors?: Record<string, string>;
}

const disjointChecksFieldTypes: Record<string, FieldType> = {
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
export function calcDisjointChecksViolationUnit(tc: DisjointChecksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.rule_enabled)), erbBool3(vBool(tc.first_holds)), erbBool3(vBool(tc.second_holds)))), () => vI(1), () => vI(0))));
}

/** Computes the AlarmText calculated field.
 *  Order 18. The page's contradiction alert, blank when there is none.
 *  Formula: =IF({{ViolationUnit}} = 1, CONCAT("Contradiction found. ", {{SubjectLabel}}, " is recorded as both parent and spouse of ", {{ObjectLabel}}, ". Check those facts and the selected disjoint rule."), "") */
export function calcDisjointChecksAlarmText(tc: DisjointChecksRow): string | null {
  return toStringPtr(erbIf(erbBool3(erbEq(vInt(tc.violation_unit), vI(1))), () => erbConcat(vS("Contradiction found. "), erbText(vStr(tc.subject_label)), vS(" is recorded as both parent and spouse of "), erbText(vStr(tc.object_label)), vS(". Check those facts and the selected disjoint rule.")), () => vS("")));
}

/** Computes the Name calculated field.
 *  Order 1. The check's key.
 *  Formula: ={{DisjointCheckId}} */
export function calcDisjointChecksName(tc: DisjointChecksRow): string | null {
  return toStringPtr(vStrPlain(tc.disjoint_check_id));
}

/** Computes every calculated field of the row in dependency order. */
export function computeDisjointChecks(tc: DisjointChecksRow): DisjointChecksRow {
  // Level 1
  calcGuard(tc, disjointChecksFieldTypes, "violation_unit", () => { tc.violation_unit = calcDisjointChecksViolationUnit(tc); });
  calcGuard(tc, disjointChecksFieldTypes, "name", () => { tc.name = calcDisjointChecksName(tc); });
  // Level 2
  calcGuard(tc, disjointChecksFieldTypes, "alarm_text", () => { tc.alarm_text = calcDisjointChecksAlarmText(tc); });
  return tc;
}

/** Reads DisjointChecks rows from a JSON array file. */
export function loadDisjointChecksRows(file: string): DisjointChecksRow[] {
  return loadRows(file, { fields: disjointChecksFieldTypes }) as unknown as DisjointChecksRow[];
}

// =============================================================================
// VOCABULARIES TABLE
// The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none.
// =============================================================================

/** A row in the Vocabularies table. */
export interface VocabulariesRow {
  /** Key of the vocabulary; also the prefix its terms are written with. */
  vocabulary_id: string;
  /** The vocabulary's name. */
  label: string;
  /** The IRI every term of the vocabulary starts with. */
  namespace: string;
  /** Where the vocabulary is described. */
  homepage: string | null;
  /** Position in the list. */
  sort_order: number;
  /** Order 1. The vocabulary's name. */
  name: string | null;
  _erb_errors?: Record<string, string>;
}

const vocabulariesFieldTypes: Record<string, FieldType> = {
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
export function calcVocabulariesName(tc: VocabulariesRow): string | null {
  return toStringPtr(vStrPlain(tc.label));
}

/** Computes every calculated field of the row in dependency order. */
export function computeVocabularies(tc: VocabulariesRow): VocabulariesRow {
  // Level 1
  calcGuard(tc, vocabulariesFieldTypes, "name", () => { tc.name = calcVocabulariesName(tc); });
  return tc;
}

/** Reads Vocabularies rows from a JSON array file. */
export function loadVocabulariesRows(file: string): VocabulariesRow[] {
  return loadRows(file, { fields: vocabulariesFieldTypes }) as unknown as VocabulariesRow[];
}

// =============================================================================
// VOCABULARYLINKS TABLE
// How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL.
// =============================================================================

/** A row in the VocabularyLinks table. */
export interface VocabularyLinksRow {
  /** Key: term~prefix:name. */
  vocabulary_link_id: string;
  /** The class or individual of this ontology the link is about; blank when it is about a property. */
  thing: string | null;
  /** The property of this ontology the link is about; blank when it is about a thing. */
  property: string | null;
  /** 'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty. */
  relation: string;
  /** The outside vocabulary. */
  vocabulary: string;
  /** The outside term's name within its vocabulary. */
  local_name: string;
  /** Position in the list. */
  sort_order: number;
  /** Order 1. The vocabulary's namespace. */
  namespace: string | null;
  /** Order 1. The thing's name. */
  thing_label: string | null;
  /** Order 1. The property's wording. */
  property_label: string | null;
  /** Order 1. The outside term as prefix:name. */
  curie: string | null;
  /** Order 2. The name of the thing or property the link is about. */
  term_label: string | null;
  /** Order 3. The link in words. */
  name: string | null;
  _erb_errors?: Record<string, string>;
}

const vocabularyLinksFieldTypes: Record<string, FieldType> = {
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
export function calcVocabularyLinksCurie(tc: VocabularyLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStrPlain(tc.vocabulary)), vS(":"), erbText(vStrPlain(tc.local_name))));
}

/** Computes the TermLabel calculated field.
 *  Order 2. The name of the thing or property the link is about.
 *  Formula: =IF({{Thing}} = "", {{PropertyLabel}}, {{ThingLabel}}) */
export function calcVocabularyLinksTermLabel(tc: VocabularyLinksRow): string | null {
  return toStringPtr(erbIf(erbBool3(erbIsBlank(vStr(tc.thing))), () => vStr(tc.property_label), () => vStr(tc.thing_label)));
}

/** Computes the Name calculated field.
 *  Order 3. The link in words.
 *  Formula: =CONCAT({{TermLabel}}, " ", {{Relation}}, " ", {{Curie}}) */
export function calcVocabularyLinksName(tc: VocabularyLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.term_label)), vS(" "), erbText(vStrPlain(tc.relation)), vS(" "), erbText(vStr(tc.curie))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeVocabularyLinks(tc: VocabularyLinksRow): VocabularyLinksRow {
  // Level 1
  calcGuard(tc, vocabularyLinksFieldTypes, "curie", () => { tc.curie = calcVocabularyLinksCurie(tc); });
  calcGuard(tc, vocabularyLinksFieldTypes, "term_label", () => { tc.term_label = calcVocabularyLinksTermLabel(tc); });
  // Level 2
  calcGuard(tc, vocabularyLinksFieldTypes, "name", () => { tc.name = calcVocabularyLinksName(tc); });
  return tc;
}

/** Reads VocabularyLinks rows from a JSON array file. */
export function loadVocabularyLinksRows(file: string): VocabularyLinksRow[] {
  return loadRows(file, { fields: vocabularyLinksFieldTypes }) as unknown as VocabularyLinksRow[];
}

// =============================================================================
// COMPETENCYQUESTIONS TABLE
// Questions an ontologist would ask of this ontology, written from Talisman's explainer (not from the axioms), each with the answer it expects and the rules it is asked with. orchestration/owl_reasoner.py ask answers them by the engine's values, by HermiT and by SHACL's closed world.
// =============================================================================

/** A row in the CompetencyQuestions table. */
export interface CompetencyQuestionsRow {
  /** Key of the question. */
  competency_question_id: string;
  /** The question in words. */
  question: string;
  /** What the question asks about. */
  subject: string;
  /** The link or kind asked about (isA for "is a"). */
  property: string;
  /** The thing or class asked about. */
  object: string;
  /** The answer an ontologist expects: holds, does-not-hold or not-known (open world: nothing says either way). */
  expected: string;
  /** The rules the question is asked with, comma separated (Rules ids): it is asked only when every one is on. */
  rules_on: string;
  /** What in Talisman's explainer the question comes from. */
  source: string;
  /** Position in the list. */
  sort_order: number;
  _erb_errors?: Record<string, string>;
}

const competencyQuestionsFieldTypes: Record<string, FieldType> = {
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
export function computeCompetencyQuestions(tc: CompetencyQuestionsRow): CompetencyQuestionsRow {
  return tc;
}

/** Reads CompetencyQuestions rows from a JSON array file. */
export function loadCompetencyQuestionsRows(file: string): CompetencyQuestionsRow[] {
  return loadRows(file, { fields: competencyQuestionsFieldTypes }) as unknown as CompetencyQuestionsRow[];
}

// =============================================================================
// SCENARIOS TABLE
// The page's buttons. Each one is a fact baseline, explicit fact changes and rule settings, applied in that order.
// =============================================================================

/** A row in the Scenarios table. */
export interface ScenariosRow {
  /** Key of the button. */
  scenario_id: string;
  /** The graph. */
  graph: string;
  /** The button's text. */
  label: string;
  /** The note shown under the buttons after this one is pressed; blank clears it. */
  note: string | null;
  /** Position among the buttons. */
  sort_order: number;
  /** 'stan' for the two imagined changes, 'facts' for the buttons under the fact list. */
  button_group: string;
  /** Drawn as the filled button. */
  is_primary: boolean;
  /** What happens to every listed fact first: keep, built-in (teaching facts on, others off), built-in-detail, all-off, activate-all (each switched on in list order), or next (the next fact on). */
  fact_baseline: string;
  /** The node layout the graph returns to; blank keeps the current positions. */
  layout: string | null;
  /** Clears the selected node or line. */
  clears_selection: boolean;
  /** Clears the Add fact form's message. */
  clears_form_message: boolean;
  /** Every individual leaves the town when this scenario runs (the whole cast, as Leave town did); their facts go with them. Undo brings them back. */
  everyone_leaves: boolean;
  /** For a template (ButtonGroup reset): whether a pick (a relationship, a rule or a defined class) with no ScenarioPicks row is on or off in it. Blank: the template does not touch the picks. A template lists only what differs from its default, so a relationship added later is in the full town and out of the others without anybody editing the others. */
  picks_default: boolean | null;
  /** Order 1. The button's text. */
  name: string | null;
  /** Order 7. Whether a listed fact can still be added. */
  graph_has_facts_to_add: boolean | null;
  /** Order 8. False only for Add next fact once every listed fact is in effect. */
  is_available: boolean | null;
  _erb_errors?: Record<string, string>;
}

const scenariosFieldTypes: Record<string, FieldType> = {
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
export function calcScenariosName(tc: ScenariosRow): string | null {
  return toStringPtr(vStrPlain(tc.label));
}

/** Computes the IsAvailable calculated field.
 *  Order 8. False only for Add next fact once every listed fact is in effect.
 *  Formula: =OR({{FactBaseline}} <> "next", {{GraphHasFactsToAdd}}) */
export function calcScenariosIsAvailable(tc: ScenariosRow): boolean | null {
  return toBoolPtr(erbOr(erbBool3(erbNe(erbNullif(vStrPlain(tc.fact_baseline)), vS("next"))), erbBool3(vBool(tc.graph_has_facts_to_add))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeScenarios(tc: ScenariosRow): ScenariosRow {
  // Level 1
  calcGuard(tc, scenariosFieldTypes, "name", () => { tc.name = calcScenariosName(tc); });
  calcGuard(tc, scenariosFieldTypes, "is_available", () => { tc.is_available = calcScenariosIsAvailable(tc); });
  return tc;
}

/** Reads Scenarios rows from a JSON array file. */
export function loadScenariosRows(file: string): ScenariosRow[] {
  return loadRows(file, { fields: scenariosFieldTypes }) as unknown as ScenariosRow[];
}

// =============================================================================
// SCENARIOFACTCHANGES TABLE
// Fact changes a button makes after its baseline. A blank object key matches every listed value of the property.
// =============================================================================

/** A row in the ScenarioFactChanges table. */
export interface ScenarioFactChangesRow {
  /** Key of the change. */
  scenario_fact_change_id: string;
  /** The button. */
  scenario: string;
  /** The subject whose facts change. */
  subject: string;
  /** The property whose facts change. */
  property: string;
  /** The object thing's key or the literal value; blank for every listed value. */
  object_key: string | null;
  /** 'on' switches the fact on as the newest value; 'off' switches it off. */
  action: string;
  /** Adds the fact to the fact list first when it is not listed. */
  adds_to_list: boolean;
  /** Order of the change within the button. */
  sort_order: number;
  /** Order 1. The change's key. */
  name: string | null;
  _erb_errors?: Record<string, string>;
}

const scenarioFactChangesFieldTypes: Record<string, FieldType> = {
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
export function calcScenarioFactChangesName(tc: ScenarioFactChangesRow): string | null {
  return toStringPtr(vStrPlain(tc.scenario_fact_change_id));
}

/** Computes every calculated field of the row in dependency order. */
export function computeScenarioFactChanges(tc: ScenarioFactChangesRow): ScenarioFactChangesRow {
  // Level 1
  calcGuard(tc, scenarioFactChangesFieldTypes, "name", () => { tc.name = calcScenarioFactChangesName(tc); });
  return tc;
}

/** Reads ScenarioFactChanges rows from a JSON array file. */
export function loadScenarioFactChangesRows(file: string): ScenarioFactChangesRow[] {
  return loadRows(file, { fields: scenarioFactChangesFieldTypes }) as unknown as ScenarioFactChangesRow[];
}

// =============================================================================
// SCENARIORULESETTINGS TABLE
// Rule switches a button sets.
// =============================================================================

/** A row in the ScenarioRuleSettings table. */
export interface ScenarioRuleSettingsRow {
  /** Key of the setting. */
  scenario_rule_setting_id: string;
  /** The button. */
  scenario: string;
  /** The rule switch. */
  rule: string;
  /** The state the button puts the switch in. */
  is_enabled: boolean;
  /** Order 1. The setting's key. */
  name: string | null;
  _erb_errors?: Record<string, string>;
}

const scenarioRuleSettingsFieldTypes: Record<string, FieldType> = {
  scenario_rule_setting_id: "string",
  scenario: "string",
  rule: "string",
  is_enabled: "bool",
  name: "*string",
};

/** Computes the Name calculated field.
 *  Order 1. The setting's key.
 *  Formula: ={{ScenarioRuleSettingId}} */
export function calcScenarioRuleSettingsName(tc: ScenarioRuleSettingsRow): string | null {
  return toStringPtr(vStrPlain(tc.scenario_rule_setting_id));
}

/** Computes every calculated field of the row in dependency order. */
export function computeScenarioRuleSettings(tc: ScenarioRuleSettingsRow): ScenarioRuleSettingsRow {
  // Level 1
  calcGuard(tc, scenarioRuleSettingsFieldTypes, "name", () => { tc.name = calcScenarioRuleSettingsName(tc); });
  return tc;
}

/** Reads ScenarioRuleSettings rows from a JSON array file. */
export function loadScenarioRuleSettingsRows(file: string): ScenarioRuleSettingsRow[] {
  return loadRows(file, { fields: scenarioRuleSettingsFieldTypes }) as unknown as ScenarioRuleSettingsRow[];
}

// =============================================================================
// SCENARIOPICKS TABLE
// What each template of the town's pop-up has on: a relationship, a rule or a defined class per row, beside the template's PicksDefault. Updating a template as a set is editing its rows here.
// =============================================================================

/** A row in the ScenarioPicks table. */
export interface ScenarioPicksRow {
  /** The template and the pick, as scenario:pick. */
  scenario_pick_id: string;
  /** The template (a Scenarios row of ButtonGroup reset). */
  scenario: string;
  /** relationship (Pick is a Properties key), rule (a Rules key) or defined (a switch field of the Graphs row: BigSchoolIsOn...). */
  pick_kind: string;
  /** The key of the pick, by its kind. */
  pick: string;
  /** Whether the template has the pick on. A pick with no row here follows the template's PicksDefault. */
  is_on: boolean;
  /** Order 1. The row's key. */
  name: string | null;
  _erb_errors?: Record<string, string>;
}

const scenarioPicksFieldTypes: Record<string, FieldType> = {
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
export function calcScenarioPicksName(tc: ScenarioPicksRow): string | null {
  return toStringPtr(vStrPlain(tc.scenario_pick_id));
}

/** Computes every calculated field of the row in dependency order. */
export function computeScenarioPicks(tc: ScenarioPicksRow): ScenarioPicksRow {
  // Level 1
  calcGuard(tc, scenarioPicksFieldTypes, "name", () => { tc.name = calcScenarioPicksName(tc); });
  return tc;
}

/** Reads ScenarioPicks rows from a JSON array file. */
export function loadScenarioPicksRows(file: string): ScenarioPicksRow[] {
  return loadRows(file, { fields: scenarioPicksFieldTypes }) as unknown as ScenarioPicksRow[];
}

// =============================================================================
// SCENARIODEPARTURES TABLE
// An individual who leaves the town when a scenario runs.
// =============================================================================

/** A row in the ScenarioDepartures table. */
export interface ScenarioDeparturesRow {
  /** The scenario and the individual, as scenario:individual. */
  scenario_departure_id: string;
  /** The scenario. */
  scenario: string;
  /** The individual who leaves the town when the scenario runs (a name, not a link: the row stays when they have gone). */
  thing: string;
  /** Order 1. The row's key. */
  name: string | null;
  _erb_errors?: Record<string, string>;
}

const scenarioDeparturesFieldTypes: Record<string, FieldType> = {
  scenario_departure_id: "string",
  scenario: "string",
  thing: "string",
  name: "*string",
};

/** Computes the Name calculated field.
 *  Order 1. The row's key.
 *  Formula: ={{ScenarioDepartureId}} */
export function calcScenarioDeparturesName(tc: ScenarioDeparturesRow): string | null {
  return toStringPtr(vStrPlain(tc.scenario_departure_id));
}

/** Computes every calculated field of the row in dependency order. */
export function computeScenarioDepartures(tc: ScenarioDeparturesRow): ScenarioDeparturesRow {
  // Level 1
  calcGuard(tc, scenarioDeparturesFieldTypes, "name", () => { tc.name = calcScenarioDeparturesName(tc); });
  return tc;
}

/** Reads ScenarioDepartures rows from a JSON array file. */
export function loadScenarioDeparturesRows(file: string): ScenarioDeparturesRow[] {
  return loadRows(file, { fields: scenarioDeparturesFieldTypes }) as unknown as ScenarioDeparturesRow[];
}

// =============================================================================
// NODELAYOUTS TABLE
// Node positions in the graph's 380 by 480 drawing, one set per layout.
// =============================================================================

/** A row in the NodeLayouts table. */
export interface NodeLayoutsRow {
  /** Key: layout:node. */
  node_layout_id: string;
  /** The layout: 'default' or 'stan-details'. */
  layout: string;
  /** The node: a thing's key, or literal|value|datatype. */
  node_key: string;
  /** Horizontal position. */
  x: number;
  /** Vertical position. */
  y: number;
  /** Order 1. The position's key. */
  name: string | null;
  _erb_errors?: Record<string, string>;
}

const nodeLayoutsFieldTypes: Record<string, FieldType> = {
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
export function calcNodeLayoutsName(tc: NodeLayoutsRow): string | null {
  return toStringPtr(vStrPlain(tc.node_layout_id));
}

/** Computes every calculated field of the row in dependency order. */
export function computeNodeLayouts(tc: NodeLayoutsRow): NodeLayoutsRow {
  // Level 1
  calcGuard(tc, nodeLayoutsFieldTypes, "name", () => { tc.name = calcNodeLayoutsName(tc); });
  return tc;
}

/** Reads NodeLayouts rows from a JSON array file. */
export function loadNodeLayoutsRows(file: string): NodeLayoutsRow[] {
  return loadRows(file, { fields: nodeLayoutsFieldTypes }) as unknown as NodeLayoutsRow[];
}

// =============================================================================
// LAYOUTSLOTS TABLE
// Places for nodes no layout positions, used in turn.
// =============================================================================

/** A row in the LayoutSlots table. */
export interface LayoutSlotsRow {
  /** Key of the slot. */
  layout_slot_id: string;
  /** Order in which slots are used. */
  sort_order: number;
  /** Horizontal position. */
  x: number;
  /** Vertical position. */
  y: number;
  /** Order 1. The slot's key. */
  name: string | null;
  _erb_errors?: Record<string, string>;
}

const layoutSlotsFieldTypes: Record<string, FieldType> = {
  layout_slot_id: "string",
  sort_order: "int",
  x: "int",
  y: "int",
  name: "*string",
};

/** Computes the Name calculated field.
 *  Order 1. The slot's key.
 *  Formula: ={{LayoutSlotId}} */
export function calcLayoutSlotsName(tc: LayoutSlotsRow): string | null {
  return toStringPtr(vStrPlain(tc.layout_slot_id));
}

/** Computes every calculated field of the row in dependency order. */
export function computeLayoutSlots(tc: LayoutSlotsRow): LayoutSlotsRow {
  // Level 1
  calcGuard(tc, layoutSlotsFieldTypes, "name", () => { tc.name = calcLayoutSlotsName(tc); });
  return tc;
}

/** Reads LayoutSlots rows from a JSON array file. */
export function loadLayoutSlotsRows(file: string): LayoutSlotsRow[] {
  return loadRows(file, { fields: layoutSlotsFieldTypes }) as unknown as LayoutSlotsRow[];
}

// =============================================================================
// PAGETEXTS TABLE
// The page's wording, one row per string. {name}-style placeholders are filled by the page.
// =============================================================================

/** A row in the PageTexts table. */
export interface PageTextsRow {
  /** Key of the string. */
  page_text_id: string;
  /** The string. */
  text: string;
  /** Order 1. The string's key. */
  name: string | null;
  _erb_errors?: Record<string, string>;
}

const pageTextsFieldTypes: Record<string, FieldType> = {
  page_text_id: "string",
  text: "string",
  name: "*string",
};

/** Computes the Name calculated field.
 *  Order 1. The string's key.
 *  Formula: ={{PageTextId}} */
export function calcPageTextsName(tc: PageTextsRow): string | null {
  return toStringPtr(vStrPlain(tc.page_text_id));
}

/** Computes every calculated field of the row in dependency order. */
export function computePageTexts(tc: PageTextsRow): PageTextsRow {
  // Level 1
  calcGuard(tc, pageTextsFieldTypes, "name", () => { tc.name = calcPageTextsName(tc); });
  return tc;
}

/** Reads PageTexts rows from a JSON array file. */
export function loadPageTextsRows(file: string): PageTextsRow[] {
  return loadRows(file, { fields: pageTextsFieldTypes }) as unknown as PageTextsRow[];
}

// =============================================================================
// ENGINES TABLE
// The execution engines the page can be computed by. Each is a build output of this rulebook.
// =============================================================================

/** A row in the Engines table. */
export interface EnginesRow {
  /** Key of the engine; the page sends it with every request. */
  engine_id: string;
  /** The engine's name in the switcher. */
  label: string;
  /** The conformance harness's name for this substrate. */
  substrate: string;
  /** The engine a first visit starts on, on every tab; the header then computes every page with the engine picked there. */
  is_default: boolean;
  /** What computes the page on this engine. */
  description: string;
  /** Position in the switcher. */
  sort_order: number;
  /** Order 1. The engine's name. */
  name: string | null;
  _erb_errors?: Record<string, string>;
}

const enginesFieldTypes: Record<string, FieldType> = {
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
export function calcEnginesName(tc: EnginesRow): string | null {
  return toStringPtr(vStrPlain(tc.label));
}

/** Computes every calculated field of the row in dependency order. */
export function computeEngines(tc: EnginesRow): EnginesRow {
  // Level 1
  calcGuard(tc, enginesFieldTypes, "name", () => { tc.name = calcEnginesName(tc); });
  return tc;
}

/** Reads Engines rows from a JSON array file. */
export function loadEnginesRows(file: string): EnginesRow[] {
  return loadRows(file, { fields: enginesFieldTypes }) as unknown as EnginesRow[];
}

// =============================================================================
// RULEBOOKTOOLS TABLE
// What each rulebook tool adds, for each form of the rulebook. The explainer page and the ontology form's editor list the ontology form's tools; the concept form's editor lists the concept form's. The two forms are the same facts, so they list the same tools.
// =============================================================================

/** A row in the RulebookTools table. */
export interface RulebookToolsRow {
  /** Key of the tool. */
  rulebook_tool_id: string;
  /** The tool's name. */
  label: string;
  /** What it adds, for this form of the rulebook. */
  adds: string;
  /** Where its link goes; 'editor' means this form's running rulebook editor. */
  href: string | null;
  /** The link's text. */
  link_text: string | null;
  /** Position in the panel. */
  sort_order: number;
  /** Which form of the rulebook the tool is about: ontology (things, properties, statements) or concept (tables). */
  form: string;
  /** Order 1. The tool's name. */
  name: string | null;
  _erb_errors?: Record<string, string>;
}

const rulebookToolsFieldTypes: Record<string, FieldType> = {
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
export function calcRulebookToolsName(tc: RulebookToolsRow): string | null {
  return toStringPtr(vStrPlain(tc.label));
}

/** Computes every calculated field of the row in dependency order. */
export function computeRulebookTools(tc: RulebookToolsRow): RulebookToolsRow {
  // Level 1
  calcGuard(tc, rulebookToolsFieldTypes, "name", () => { tc.name = calcRulebookToolsName(tc); });
  return tc;
}

/** Reads RulebookTools rows from a JSON array file. */
export function loadRulebookToolsRows(file: string): RulebookToolsRow[] {
  return loadRows(file, { fields: rulebookToolsFieldTypes }) as unknown as RulebookToolsRow[];
}

// =============================================================================
// STOPS TABLE
// The line of stops, where the app opens: the forms one rulebook is shown in, in walking order. Every stop is the same page: its own editor on the left, the town's graph on the right.
// =============================================================================

/** A row in the Stops table. */
export interface StopsRow {
  /** Key of the stop; the address of its page names it (/v2/?stop=<StopId>). */
  stop_id: string;
  /** The stop's place in the line, from 1. The line returns to its first stop after its last. */
  number: number;
  /** The stop's name. */
  label: string;
  /** The stop's name in the line of stops in the header, where there is little room. */
  chip_label: string;
  /** What a reader sees at this stop: the form the rulebook is shown in. */
  shows: string;
  /** What a reader can add at this stop. */
  adds: string;
  /** The page of this app the stop shows on its left side: the stop's own editor. The town's graph is on the right of every stop. */
  editor_path: string;
  /** Which form of the rulebook the stop acts on (ontology, concept or sdlaf): the header's engines, tools and files are that form's. */
  form: string;
  /** The kind of file the stop sends out and takes back (owl, linkml or excel); blank for a stop that is edited in place or only read. */
  file_kind: string | null;
  /** Which side of the stop opens with the whole page, until a reader shares it out in this browser (left or right; blank for both sides). The Graph stop opens on its own left side, her page, because the town's graph on the right is a graph of the same town. */
  opens_alone: string | null;
  /** Order 1. The stop's name. */
  name: string | null;
  _erb_errors?: Record<string, string>;
}

const stopsFieldTypes: Record<string, FieldType> = {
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
export function calcStopsName(tc: StopsRow): string | null {
  return toStringPtr(vStrPlain(tc.label));
}

/** Computes every calculated field of the row in dependency order. */
export function computeStops(tc: StopsRow): StopsRow {
  // Level 1
  calcGuard(tc, stopsFieldTypes, "name", () => { tc.name = calcStopsName(tc); });
  return tc;
}

/** Reads Stops rows from a JSON array file. */
export function loadStopsRows(file: string): StopsRow[] {
  return loadRows(file, { fields: stopsFieldTypes }) as unknown as StopsRow[];
}

// =============================================================================
// RULEBOOKVERSIONS TABLE
// The versions of the rulebook after version 1, one row per version. Version 1 is this rulebook file, what the platform builds; every later version is a Save in the app, kept here, in the app's own database, and never in this file. A database the build loads again from this file has none (Dev's versions go with it); a published stage's database keeps its own. The app reads them from the view and writes the base table, and keeps the table out of the town: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. Make v1 writes a version into the rulebook file as the new version 1.
// =============================================================================

/** A row in the RulebookVersions table. */
export interface RulebookVersionsRow {
  /** Key of the row: an id the app gives each saved version. */
  rulebook_version_id: string;
  /** The version's number, 2 or more (version 1 is the rulebook file). A Save whose rows say what a kept version says is that version again and adds no row. */
  number: number | null;
  /** The name the version was saved under; blank when it was given none. */
  version_name: string | null;
  /** SHA-256 of what the version says: every table's fields and stored rows, without the __meta__ rows that only name the version (rulebook-version, version-name). Two versions that say the same have the same hash. */
  hash: string | null;
  /** When the version was saved. */
  saved_at: string | null;
  /** The version the rows were changed from when this one was saved. */
  base_number: number | null;
  /** The engine the town was computed by when this version was saved (an Engines row): the engine it runs on when it is opened again, unless another is picked. Blank on a version saved before this was kept: it then runs on the default engine. */
  engine: string | null;
  /** The town this is a version of (a Towns row), when the site keeps towns for the people who sign in: Number then counts within that town. Blank: a version of the site's own one town. */
  town: string | null;
  /** Whether this version is offered to everybody as a template to start a new town from. Only an admin marks one. */
  is_template: boolean | null;
  /** Blank while the row is a version. Set when Make v1 made a version the new version 1: the versions kept until then are set aside, not deleted, and the Versions page no longer lists them. */
  set_aside_at: string | null;
  /** The version's stored rows as JSON text: each table's name and its rows, stored fields only. */
  rows_json: string | null;
  /** Order 1. The version as the Versions page names it. */
  name: string | null;
  _erb_errors?: Record<string, string>;
}

const rulebookVersionsFieldTypes: Record<string, FieldType> = {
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
export function calcRulebookVersionsName(tc: RulebookVersionsRow): string | null {
  return toStringPtr(erbConcat(vS("v"), erbText(vInt(tc.number))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeRulebookVersions(tc: RulebookVersionsRow): RulebookVersionsRow {
  // Level 1
  calcGuard(tc, rulebookVersionsFieldTypes, "name", () => { tc.name = calcRulebookVersionsName(tc); });
  return tc;
}

/** Reads RulebookVersions rows from a JSON array file. */
export function loadRulebookVersionsRows(file: string): RulebookVersionsRow[] {
  return loadRows(file, { fields: rulebookVersionsFieldTypes }) as unknown as RulebookVersionsRow[];
}

// =============================================================================
// RULEBOOKEDITS TABLE
// The edits made to the rows since they were last a saved version, one row per changed row, so that Undo and Redo can take them back and forward change by change. The rows themselves are in the running app (they are the unsaved changes); this is their record, kept in the app's own database beside the versions, and never in this file. A Save, a Discard, a Switch, a file taken in and a database loaded again start the record over. The app reads and writes it with plain SQL and keeps the table out of the town: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out.
// =============================================================================

/** A row in the RulebookEdits table. */
export interface RulebookEditsRow {
  /** Key of the row: an id the app gives each edit. */
  rulebook_edit_id: string;
  /** The state of the rows this edit was made on (an id the app makes each time the rows become a saved version, are discarded or are loaded again). An edit of another baseline is of no use: its rows are gone. */
  baseline: string | null;
  /** The number of the change this row is part of. One change by the reader (a row removed, a triple stated, a file taken in) may touch many rows, and Undo and Redo take it back or forward as one. */
  change_number: number | null;
  /** The order of this row inside its change. */
  step_in_change: number | null;
  /** The table whose row was changed. */
  table_name: string | null;
  /** The key of the row that was changed. */
  row_key: string | null;
  /** The row as it was, as JSON text; blank when the change added it. */
  before_json: string | null;
  /** The row as it became, as JSON text; blank when the change removed it. */
  after_json: string | null;
  /** Where the row stands among its table's rows, so that a row taken away comes back in its place. */
  row_index: number | null;
  /** True while the change is taken back (it is what Redo does again). A new change drops the ones that are taken back. */
  is_undone: boolean | null;
  /** When the change was made. */
  edited_at: string | null;
  /** Order 1. The row as the list of edits names it. */
  name: string | null;
  _erb_errors?: Record<string, string>;
}

const rulebookEditsFieldTypes: Record<string, FieldType> = {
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
export function calcRulebookEditsName(tc: RulebookEditsRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.table_name)), vS(" "), erbText(vStr(tc.row_key))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeRulebookEdits(tc: RulebookEditsRow): RulebookEditsRow {
  // Level 1
  calcGuard(tc, rulebookEditsFieldTypes, "name", () => { tc.name = calcRulebookEditsName(tc); });
  return tc;
}

/** Reads RulebookEdits rows from a JSON array file. */
export function loadRulebookEditsRows(file: string): RulebookEditsRow[] {
  return loadRows(file, { fields: rulebookEditsFieldTypes }) as unknown as RulebookEditsRow[];
}

// =============================================================================
// ERBTABLES TABLE
// One row per table in this rulebook, mirrored from its structure by the Sync step. Security permissions and delivery features point at these rows rather than at bare table names.
// =============================================================================

/** A row in the ERBTables table. */
export interface ERBTablesRow {
  /** The rulebook table name, exactly as it appears as a top-level key. Stable identity for this row. */
  erb_table_id: string;
  /** The rulebook table name again, kept as a plain column so it can be displayed and filtered like any other field. */
  table_name: string | null;
  /** What this table holds. Copied from the rulebook on first sync and never overwritten afterwards, so edits made here stick. */
  description: string | null;
  /** True when this table exists to serve the editor or a module (an ERB table, a settings bag) rather than the domain. Set by sync. */
  is_meta_table: boolean | null;
  /** True when rows of this table belong to one tenant and must be filtered by tenant for every non-exempt role. */
  is_tenant_scoped: boolean | null;
  /** For a tenant-scoped table with no tenant column of its own: the parent table the tenant is reached through. */
  tenant_parent_table: string | null;
  /** The field on this table that points at TenantParentTable, when tenancy is inherited from a parent. */
  tenant_parent_field: string | null;
  /** Display order in lists and reports. */
  sort_order: number | null;
  _erb_errors?: Record<string, string>;
}

const eRBTablesFieldTypes: Record<string, FieldType> = {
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
export function computeERBTables(tc: ERBTablesRow): ERBTablesRow {
  return tc;
}

/** Reads ERBTables rows from a JSON array file. */
export function loadERBTablesRows(file: string): ERBTablesRow[] {
  return loadRows(file, { fields: eRBTablesFieldTypes }) as unknown as ERBTablesRow[];
}

// =============================================================================
// ERBFIELDS TABLE
// One row per field of every table in this rulebook, mirrored by the Sync step. Field-level permissions point at these rows.
// =============================================================================

/** A row in the ERBFields table. */
export interface ERBFieldsRow {
  /** Stable key in the form Table.Field, for example Orders.CustomerEmail. */
  erb_field_id: string;
  /** The table this field belongs to. */
  erb_table: string | null;
  /** The field name as it appears in the rulebook schema. */
  field_name: string | null;
  /** How the value is produced: raw, calculated, lookup, relationship or aggregation. Only raw and relationship fields are real columns on the base table. */
  field_type: string | null;
  /** The rulebook datatype: string, integer, number, boolean, datetime. */
  datatype: string | null;
  /** True for the field that identifies a row of its table. */
  is_primary_key: boolean | null;
  /** What this field means. Copied from the rulebook on first sync and never overwritten afterwards. */
  description: string | null;
  _erb_errors?: Record<string, string>;
}

const eRBFieldsFieldTypes: Record<string, FieldType> = {
  erb_field_id: "string",
  erb_table: "*string",
  field_name: "*string",
  field_type: "*string",
  datatype: "*string",
  is_primary_key: "*bool",
  description: "*string",
};

/** Computes every calculated field of the row in dependency order. */
export function computeERBFields(tc: ERBFieldsRow): ERBFieldsRow {
  return tc;
}

/** Reads ERBFields rows from a JSON array file. */
export function loadERBFieldsRows(file: string): ERBFieldsRow[] {
  return loadRows(file, { fields: eRBFieldsFieldTypes }) as unknown as ERBFieldsRow[];
}

// =============================================================================
// ERBROLES TABLE
// A named role that users hold. Its default CRUD and default row filter apply to every table unless an ERBRoleTablePermissions row overrides them. Each role becomes a database role and gets its own schema of permitted views.
// =============================================================================

/** A row in the ERBRoles table. */
export interface ERBRolesRow {
  /** Stable key such as admin or customer. Becomes the database role name with dashes replaced by underscores. */
  erb_role_id: string;
  /** Human-readable name shown in the editor. */
  title: string | null;
  /** What this role is for and who typically holds it. */
  description: string | null;
  /** Default permissions as any subset of the letters C, R, U and D, for example R or CRUD. Applies to every table with no override. */
  default_crud: string | null;
  /** Default row restriction as a predicate, for example customer_email = {{email}}. Empty means every row. Overridden per table by ERBRoleTablePermissions.RowFilter. */
  default_row_filter: string | null;
  /** True for a role that bypasses every restriction and sees every table and row. */
  is_admin_equivalent: boolean | null;
  /** True for a role allowed to see across tenants; tenant-scoped tables then need no row filter for it. */
  is_tenant_exempt: boolean | null;
  /** Display order. */
  sort_order: number | null;
  _erb_errors?: Record<string, string>;
}

const eRBRolesFieldTypes: Record<string, FieldType> = {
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
export function computeERBRoles(tc: ERBRolesRow): ERBRolesRow {
  return tc;
}

/** Reads ERBRoles rows from a JSON array file. */
export function loadERBRolesRows(file: string): ERBRolesRow[] {
  return loadRows(file, { fields: eRBRolesFieldTypes }) as unknown as ERBRolesRow[];
}

// =============================================================================
// ERBUSERS TABLE
// The people and service accounts that sign in to the application, each holding one role. Identity helpers can resolve a signed-in user to a row here by email or external id.
// =============================================================================

/** A row in the ERBUsers table. */
export interface ERBUsersRow {
  /** Stable key for this user, for example the lower-cased email address. */
  erb_user_id: string;
  /** The email address the user signs in with. Unique. */
  email_address: string | null;
  /** Name shown in the application. */
  display_name: string | null;
  /** The role this user holds. */
  erb_role: string | null;
  /** The subject (sub) claim of the identity provider token, when the application resolves users by id rather than email. */
  external_user_id: string | null;
  /** False disables the account without deleting its history. */
  is_active: boolean | null;
  _erb_errors?: Record<string, string>;
}

const eRBUsersFieldTypes: Record<string, FieldType> = {
  erb_user_id: "string",
  email_address: "*string",
  display_name: "*string",
  erb_role: "*string",
  external_user_id: "*string",
  is_active: "*bool",
};

/** Computes every calculated field of the row in dependency order. */
export function computeERBUsers(tc: ERBUsersRow): ERBUsersRow {
  return tc;
}

/** Reads ERBUsers rows from a JSON array file. */
export function loadERBUsersRows(file: string): ERBUsersRow[] {
  return loadRows(file, { fields: eRBUsersFieldTypes }) as unknown as ERBUsersRow[];
}

// =============================================================================
// ERBROLETABLEPERMISSIONS TABLE
// A per-table override of one role default CRUD and row filter. A table with no row here inherits the role defaults.
// =============================================================================

/** A row in the ERBRoleTablePermissions table. */
export interface ERBRoleTablePermissionsRow {
  /** Stable key in the form role.table, for example customer.Orders. */
  erb_role_table_permission_id: string;
  /** The role this override belongs to. */
  erb_role: string | null;
  /** The table being overridden. */
  erb_table: string | null;
  /** Permissions for this table as a subset of C, R, U and D. Empty means no access. */
  crud: string | null;
  /** Row restriction for this table as a predicate; may use {{variable}} placeholders. Empty falls back to the role default filter. */
  row_filter: string | null;
  _erb_errors?: Record<string, string>;
}

const eRBRoleTablePermissionsFieldTypes: Record<string, FieldType> = {
  erb_role_table_permission_id: "string",
  erb_role: "*string",
  erb_table: "*string",
  crud: "*string",
  row_filter: "*string",
};

/** Computes every calculated field of the row in dependency order. */
export function computeERBRoleTablePermissions(tc: ERBRoleTablePermissionsRow): ERBRoleTablePermissionsRow {
  return tc;
}

/** Reads ERBRoleTablePermissions rows from a JSON array file. */
export function loadERBRoleTablePermissionsRows(file: string): ERBRoleTablePermissionsRow[] {
  return loadRows(file, { fields: eRBRoleTablePermissionsFieldTypes }) as unknown as ERBRoleTablePermissionsRow[];
}

// =============================================================================
// ERBROLEFIELDPERMISSIONS TABLE
// A per-field override for one role, used to hide or protect individual columns such as cost, margin or personal data that the table-level grant would otherwise expose.
// =============================================================================

/** A row in the ERBRoleFieldPermissions table. */
export interface ERBRoleFieldPermissionsRow {
  /** Stable key in the form role.table.field, for example customer.Orders.Margin. */
  erb_role_field_permission_id: string;
  /** The role this override belongs to. */
  erb_role: string | null;
  /** The field being overridden. */
  erb_field: string | null;
  /** Permissions for this field as a subset of C, R, U and D. Omitting R removes the column from the role view; omitting U removes it from the role update grant. */
  crud: string | null;
  _erb_errors?: Record<string, string>;
}

const eRBRoleFieldPermissionsFieldTypes: Record<string, FieldType> = {
  erb_role_field_permission_id: "string",
  erb_role: "*string",
  erb_field: "*string",
  crud: "*string",
};

/** Computes every calculated field of the row in dependency order. */
export function computeERBRoleFieldPermissions(tc: ERBRoleFieldPermissionsRow): ERBRoleFieldPermissionsRow {
  return tc;
}

/** Reads ERBRoleFieldPermissions rows from a JSON array file. */
export function loadERBRoleFieldPermissionsRows(file: string): ERBRoleFieldPermissionsRow[] {
  return loadRows(file, { fields: eRBRoleFieldPermissionsFieldTypes }) as unknown as ERBRoleFieldPermissionsRow[];
}

// =============================================================================
// ERBCONTEXTVARIABLES TABLE
// The identity facts a row filter may refer to as {{name}}. Each becomes a generated helper function app.name() that reads the current transaction token or resolves from other helpers. Seeded with user_id, email and role.
// =============================================================================

/** A row in the ERBContextVariables table. */
export interface ERBContextVariablesRow {
  /** The variable name used as {{name}} in filters and as app.name() in the database, for example email. */
  erb_context_variable_id: string;
  /** The value type: string, integer, number or boolean. Drives the cast applied in generated SQL. */
  datatype: string | null;
  /** jwt-claim to read a claim from the transaction token, or resolver to compute the value with ResolverSql. */
  source: string | null;
  /** For jwt-claim: the claim to read, for example email or app_metadata.tenant. */
  claim_path: string | null;
  /** For resolver: a SQL expression returning one value; may call other helpers such as app.email(). */
  resolver_sql: string | null;
  /** What this variable represents and where its value ultimately comes from. */
  description: string | null;
  _erb_errors?: Record<string, string>;
}

const eRBContextVariablesFieldTypes: Record<string, FieldType> = {
  erb_context_variable_id: "string",
  datatype: "*string",
  source: "*string",
  claim_path: "*string",
  resolver_sql: "*string",
  description: "*string",
};

/** Computes every calculated field of the row in dependency order. */
export function computeERBContextVariables(tc: ERBContextVariablesRow): ERBContextVariablesRow {
  return tc;
}

/** Reads ERBContextVariables rows from a JSON array file. */
export function loadERBContextVariablesRows(file: string): ERBContextVariablesRow[] {
  return loadRows(file, { fields: eRBContextVariablesFieldTypes }) as unknown as ERBContextVariablesRow[];
}

// =============================================================================
// ERBPACKAGES TABLE
// The commercial packages work is sold in. Every epic and feature routes to one package.
// =============================================================================

/** A row in the ERBPackages table. */
export interface ERBPackagesRow {
  /** Stable key such as core. */
  erb_package_id: string;
  /** Package name shown in the report. */
  title: string | null;
  /** One or two sentences on what the package gives, shown under its title on the proposal. */
  description: string | null;
  /** The build phase this package is mainly delivered in. */
  primary_phase: string | null;
  /** Display order. */
  sort_order: number | null;
  _erb_errors?: Record<string, string>;
}

const eRBPackagesFieldTypes: Record<string, FieldType> = {
  erb_package_id: "string",
  title: "*string",
  description: "*string",
  primary_phase: "*string",
  sort_order: "*int",
};

/** Computes every calculated field of the row in dependency order. */
export function computeERBPackages(tc: ERBPackagesRow): ERBPackagesRow {
  return tc;
}

/** Reads ERBPackages rows from a JSON array file. */
export function loadERBPackagesRows(file: string): ERBPackagesRow[] {
  return loadRows(file, { fields: eRBPackagesFieldTypes }) as unknown as ERBPackagesRow[];
}

// =============================================================================
// ERBEPICS TABLE
// The large themes user stories are grouped under. Each epic belongs to one package.
// =============================================================================

/** A row in the ERBEpics table. */
export interface ERBEpicsRow {
  /** Stable key such as accounts. */
  erb_epic_id: string;
  /** Epic name shown in the report. */
  title: string | null;
  /** One line on what the epic covers, shown under its title on the proposal. */
  description: string | null;
  /** The amount the epic itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. An epic priced as a whole carries its price here and its stories 0. Blank is none. */
  price_adjustment: number | null;
  /** True sells the epic as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. The stories keep their prices as internal bookkeeping; the epic price is their sum plus its PriceAdjustment. */
  single_package: boolean | null;
  /** A picture shown with the epic on the proposal: a web address, or image:<id> for one uploaded on the proposal page. */
  image_url: string | null;
  /** The package this epic is sold as part of. */
  erb_package: string | null;
  /** Display order within the package. */
  sort_order: number | null;
  _erb_errors?: Record<string, string>;
}

const eRBEpicsFieldTypes: Record<string, FieldType> = {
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
export function computeERBEpics(tc: ERBEpicsRow): ERBEpicsRow {
  return tc;
}

/** Reads ERBEpics rows from a JSON array file. */
export function loadERBEpicsRows(file: string): ERBEpicsRow[] {
  return loadRows(file, { fields: eRBEpicsFieldTypes }) as unknown as ERBEpicsRow[];
}

// =============================================================================
// ERBFEATURES TABLE
// A concrete capability within an epic. Stories point at a feature, and the feature routes them to a package.
// =============================================================================

/** A row in the ERBFeatures table. */
export interface ERBFeaturesRow {
  /** Stable key such as signin. */
  erb_feature_id: string;
  /** Feature name. */
  title: string | null;
  /** The epic this feature belongs to. */
  erb_epic: string | null;
  /** The package this feature is delivered in; blank inherits the epic package. */
  erb_package: string | null;
  /** Display order within the epic. */
  sort_order: number | null;
  _erb_errors?: Record<string, string>;
}

const eRBFeaturesFieldTypes: Record<string, FieldType> = {
  erb_feature_id: "string",
  title: "*string",
  erb_epic: "*string",
  erb_package: "*string",
  sort_order: "*int",
};

/** Computes every calculated field of the row in dependency order. */
export function computeERBFeatures(tc: ERBFeaturesRow): ERBFeaturesRow {
  return tc;
}

/** Reads ERBFeatures rows from a JSON array file. */
export function loadERBFeaturesRows(file: string): ERBFeaturesRow[] {
  return loadRows(file, { fields: eRBFeaturesFieldTypes }) as unknown as ERBFeaturesRow[];
}

// =============================================================================
// ERBEFFORTCLASSES TABLE
// Complexity bands a story is placed in. The weight multiplies acceptance criteria into units of work, so it moves the price. The most demanding band must be named G3.
// =============================================================================

/** A row in the ERBEffortClasses table. */
export interface ERBEffortClassesRow {
  /** Stable key such as G1, G2 or G3. */
  erb_effort_class_id: string;
  /** Band name such as Routine or Demanding. */
  title: string | null;
  /** Multiplier applied per acceptance criterion. Must be non-zero for any band a story uses. */
  complexity_weight: number | null;
  /** Display order from easiest to hardest. */
  sort_order: number | null;
  _erb_errors?: Record<string, string>;
}

const eRBEffortClassesFieldTypes: Record<string, FieldType> = {
  erb_effort_class_id: "string",
  title: "*string",
  complexity_weight: "*float64",
  sort_order: "*int",
};

/** Computes every calculated field of the row in dependency order. */
export function computeERBEffortClasses(tc: ERBEffortClassesRow): ERBEffortClassesRow {
  return tc;
}

/** Reads ERBEffortClasses rows from a JSON array file. */
export function loadERBEffortClassesRows(file: string): ERBEffortClassesRow[] {
  return loadRows(file, { fields: eRBEffortClassesFieldTypes }) as unknown as ERBEffortClassesRow[];
}

// =============================================================================
// ERBDELIVERYDISCIPLINES TABLE
// How every quoted price divides across kinds of work. The client-visible shares must sum to 100.
// =============================================================================

/** A row in the ERBDeliveryDisciplines table. */
export interface ERBDeliveryDisciplinesRow {
  /** Stable key such as build or assure. */
  erb_delivery_discipline_id: string;
  /** Discipline name. */
  title: string | null;
  /** Percentage of every price attributed to this discipline. */
  share_percent: number | null;
  /** What this discipline covers. */
  description: string | null;
  /** False hides the discipline from the client-facing report and from the sum-to-100 check. */
  client_visible: boolean | null;
  /** Display order. */
  sort_order: number | null;
  _erb_errors?: Record<string, string>;
}

const eRBDeliveryDisciplinesFieldTypes: Record<string, FieldType> = {
  erb_delivery_discipline_id: "string",
  title: "*string",
  share_percent: "*float64",
  description: "*string",
  client_visible: "*bool",
  sort_order: "*int",
};

/** Computes every calculated field of the row in dependency order. */
export function computeERBDeliveryDisciplines(tc: ERBDeliveryDisciplinesRow): ERBDeliveryDisciplinesRow {
  return tc;
}

/** Reads ERBDeliveryDisciplines rows from a JSON array file. */
export function loadERBDeliveryDisciplinesRows(file: string): ERBDeliveryDisciplinesRow[] {
  return loadRows(file, { fields: eRBDeliveryDisciplinesFieldTypes }) as unknown as ERBDeliveryDisciplinesRow[];
}

// =============================================================================
// ERBBUILDPHASES TABLE
// The phases work is scheduled and priced in. Exactly one phase is the current bid.
// =============================================================================

/** A row in the ERBBuildPhases table. */
export interface ERBBuildPhasesRow {
  /** Stable key such as phase-1. */
  erb_build_phase_id: string;
  /** Ordinal of this phase in the plan. */
  phase_number: number | null;
  /** Phase name shown in the report. */
  title: string | null;
  /** One or two sentences on what the phase delivers, shown under its title on the proposal. */
  description: string | null;
  /** The amount the phase itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. A phase priced as a whole carries its price here and its stories 0. Blank is none. Not QuotedPrice, which only suggests story prices. */
  price_adjustment: number | null;
  /** True sells the phase as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. Its stories and epics keep their prices as internal bookkeeping. */
  single_package: boolean | null;
  /** A picture shown with the phase on the proposal: a web address, or image:<id> for one uploaded on the proposal page. */
  image_url: string | null;
  /** The price quoted for this phase, in the currency of the proposal. */
  quoted_price: number | null;
  /** Planned duration in months. */
  duration_months: number | null;
  /** fixed-price, time-and-materials or priced-option. Drives the commercial grouping. */
  phase_kind: string | null;
  /** True for the single phase this document is asking for. */
  is_current_bid: boolean | null;
  _erb_errors?: Record<string, string>;
}

const eRBBuildPhasesFieldTypes: Record<string, FieldType> = {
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
export function computeERBBuildPhases(tc: ERBBuildPhasesRow): ERBBuildPhasesRow {
  return tc;
}

/** Reads ERBBuildPhases rows from a JSON array file. */
export function loadERBBuildPhasesRows(file: string): ERBBuildPhasesRow[] {
  return loadRows(file, { fields: eRBBuildPhasesFieldTypes }) as unknown as ERBBuildPhasesRow[];
}

// =============================================================================
// ERBUSERSTORIES TABLE
// The atom of scope: one selectable piece of work, placed in a phase, an epic, a feature and an effort class.
// =============================================================================

/** A row in the ERBUserStories table. */
export interface ERBUserStoriesRow {
  /** Stable key such as acc-01. */
  erb_user_story_id: string;
  /** The requirement identifier shown to the client, for example ACC-01. */
  req_id: string | null;
  /** The story in the form: as a role I can do something so that outcome. */
  story_text: string | null;
  /** What the person gets, in a few words, the line the proposal leads with (for example "My wallet"). Blank shows the story text. */
  short_title: string | null;
  /** What the story gives, as the proposal tells it: a sentence or a short paragraph in plain words (Markdown). The story text stays the formal statement. */
  description: string | null;
  /** A picture shown with the story on the proposal: a web address, or image:<id> for one uploaded on the proposal page. */
  image_url: string | null;
  /** The phase this story is delivered in. */
  erb_build_phase: string | null;
  /** The epic this story sits under. Read directly, not inferred through the feature. */
  erb_epic: string | null;
  /** The feature this story implements. */
  erb_feature: string | null;
  /** The complexity band, chosen by what the work is. */
  erb_effort_class: string | null;
  /** A story that must exist before this one. Drives the scope cascade; must be acyclic. */
  depends_on_story: string | null;
  /** True when delivering this story requires new core modelling in the rulebook. */
  needs_new_rulebook_modelling: boolean | null;
  /** How much of this story was prototyped before the bid, as a percentage. */
  spike_coverage_percent: number | null;
  /** The note shown when the story needs new modelling. */
  rulebook_gap_note: string | null;
  /** When set, the story is waiting on someone outside the build. */
  roadblock: string | null;
  /** False when the customer left this story out of the scope they picked (the feature menu, the report scope selector). Blank counts as in scope. Deselecting a story must deselect everything that depends on it. */
  is_in_scope: boolean | null;
  /** The ERBRoles id of the persona this story serves. The proposal menu groups stories Role, then Epic. A plain id rather than a relationship, so Delivery works with Security off. */
  erb_role: string | null;
  /** The final price of this story, in the currency of the proposal. A stored number, never derived: an estimate may suggest it, and once it is written here it is the price. */
  price: number | null;
  /** Order of importance, 1 first. The proposal menu lists stories in this order within an epic. */
  priority: number | null;
  /** False keeps the story off the proposal menu. Blank counts as offered. */
  is_offered: boolean | null;
  /** True ticks the story when a prospect first opens the proposal (its prerequisites come with it). */
  is_included_by_default: boolean | null;
  /** True makes the story part of the base every pick must include: the prospect cannot untick it, and its prerequisites are required with it. Blank counts as optional. */
  is_required: boolean | null;
  _erb_errors?: Record<string, string>;
}

const eRBUserStoriesFieldTypes: Record<string, FieldType> = {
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
export function computeERBUserStories(tc: ERBUserStoriesRow): ERBUserStoriesRow {
  return tc;
}

/** Reads ERBUserStories rows from a JSON array file. */
export function loadERBUserStoriesRows(file: string): ERBUserStoriesRow[] {
  return loadRows(file, { fields: eRBUserStoriesFieldTypes }) as unknown as ERBUserStoriesRow[];
}

// =============================================================================
// ERBACCEPTANCECRITERIA TABLE
// What is being committed to for a story, one testable statement per row. The unit of pricing and the acceptance ledger.
// =============================================================================

/** A row in the ERBAcceptanceCriteria table. */
export interface ERBAcceptanceCriteriaRow {
  /** Stable key such as acc-01-a. */
  erb_acceptance_criterion_id: string;
  /** The story this criterion belongs to. */
  erb_user_story: string | null;
  /** The testable statement. */
  criterion: string | null;
  /** The order criteria are read in. */
  sort_order: number | null;
  /** A criterion that must pass before this one is meaningful. */
  depends_on_criterion: string | null;
  /** True once the client has accepted this criterion as met. */
  is_accepted: boolean | null;
  /** When IsAccepted was last set true. Cleared when the acceptance is withdrawn. */
  accepted_at: string | null;
  /** Who accepted it: an email address or a name. Blank when the editor does not know. */
  accepted_by: string | null;
  _erb_errors?: Record<string, string>;
}

const eRBAcceptanceCriteriaFieldTypes: Record<string, FieldType> = {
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
export function computeERBAcceptanceCriteria(tc: ERBAcceptanceCriteriaRow): ERBAcceptanceCriteriaRow {
  return tc;
}

/** Reads ERBAcceptanceCriteria rows from a JSON array file. */
export function loadERBAcceptanceCriteriaRows(file: string): ERBAcceptanceCriteriaRow[] {
  return loadRows(file, { fields: eRBAcceptanceCriteriaFieldTypes }) as unknown as ERBAcceptanceCriteriaRow[];
}

// =============================================================================
// ERBPROPOSALSECTIONS TABLE
// Your own prose for the proposal, keyed by section. A meta table that drives the document only.
// =============================================================================

/** A row in the ERBProposalSections table. */
export interface ERBProposalSectionsRow {
  /** Stable key for this block of prose. */
  erb_proposal_section_id: string;
  /** Which section this targets, for example what-this-is or cost-curve. */
  section_key: string | null;
  /** Heading override; blank keeps the shipped heading. */
  title: string | null;
  /** The prose. Supports **bold**, *italic* and {placeholder} facts. */
  body: string | null;
  /** replace, append or prepend; default append. */
  mode: string | null;
  /** Order within a section key. */
  sort_order: number | null;
  /** False hides this row from the client-facing document. */
  client_visible: boolean | null;
  _erb_errors?: Record<string, string>;
}

const eRBProposalSectionsFieldTypes: Record<string, FieldType> = {
  erb_proposal_section_id: "string",
  section_key: "*string",
  title: "*string",
  body: "*string",
  mode: "*string",
  sort_order: "*int",
  client_visible: "*bool",
};

/** Computes every calculated field of the row in dependency order. */
export function computeERBProposalSections(tc: ERBProposalSectionsRow): ERBProposalSectionsRow {
  return tc;
}

/** Reads ERBProposalSections rows from a JSON array file. */
export function loadERBProposalSectionsRows(file: string): ERBProposalSectionsRow[] {
  return loadRows(file, { fields: eRBProposalSectionsFieldTypes }) as unknown as ERBProposalSectionsRow[];
}

// =============================================================================
// ERBSTATUSSNAPSHOTS TABLE
// The delivery status at one moment, appended whenever acceptance or scope changes, so progress over time is a list of rows (a burn-up), not git archaeology. Counts cover the in-scope stories only.
// =============================================================================

/** A row in the ERBStatusSnapshots table. */
export interface ERBStatusSnapshotsRow {
  /** Stable key such as snap-20261012T153000Z. */
  erb_status_snapshot_id: string;
  /** When this status was recorded. */
  taken_at: string | null;
  /** The phase that was the current bid when the snapshot was taken. */
  erb_build_phase: string | null;
  /** How many stories were in scope. */
  stories_in_scope: number | null;
  /** Acceptance criteria across the in-scope stories. */
  criteria_total: number | null;
  /** Of those, how many were accepted. */
  criteria_accepted: number | null;
  /** Units of work in scope: criteria times their story effort weight. */
  units_total: number | null;
  /** Units of work accepted. */
  units_accepted: number | null;
  /** UnitsAccepted as a percentage of UnitsTotal, 0 to 100. */
  accepted_percent: number | null;
  /** What changed, for example criterion acc-01-a accepted. */
  note: string | null;
  _erb_errors?: Record<string, string>;
}

const eRBStatusSnapshotsFieldTypes: Record<string, FieldType> = {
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
export function computeERBStatusSnapshots(tc: ERBStatusSnapshotsRow): ERBStatusSnapshotsRow {
  return tc;
}

/** Reads ERBStatusSnapshots rows from a JSON array file. */
export function loadERBStatusSnapshotsRows(file: string): ERBStatusSnapshotsRow[] {
  return loadRows(file, { fields: eRBStatusSnapshotsFieldTypes }) as unknown as ERBStatusSnapshotsRow[];
}

// =============================================================================
// ERBSTORYDEPENDENCIES TABLE
// One row per prerequisite: the story cannot be delivered without the one it depends on. A story may need several. Together with ERBUserStories.DependsOnStory these edges must stay acyclic; picking a story brings every prerequisite, dropping one takes every dependent.
// =============================================================================

/** A row in the ERBStoryDependencies table. */
export interface ERBStoryDependenciesRow {
  /** Stable key such as acc-02-needs-acc-01. */
  erb_story_dependency_id: string;
  /** The story that has the prerequisite. */
  erb_user_story: string | null;
  /** The story it needs first. */
  depends_on_story: string | null;
  /** Why the dependency exists, when it is not obvious. */
  note: string | null;
  _erb_errors?: Record<string, string>;
}

const eRBStoryDependenciesFieldTypes: Record<string, FieldType> = {
  erb_story_dependency_id: "string",
  erb_user_story: "*string",
  depends_on_story: "*string",
  note: "*string",
};

/** Computes every calculated field of the row in dependency order. */
export function computeERBStoryDependencies(tc: ERBStoryDependenciesRow): ERBStoryDependenciesRow {
  return tc;
}

/** Reads ERBStoryDependencies rows from a JSON array file. */
export function loadERBStoryDependenciesRows(file: string): ERBStoryDependenciesRow[] {
  return loadRows(file, { fields: eRBStoryDependenciesFieldTypes }) as unknown as ERBStoryDependenciesRow[];
}

// =============================================================================
// ERBPROPOSALLINES TABLE
// Proposal lines beyond the stories: a deliverable we build, a service, a licence, maintenance, or a third party cost passed through at cost. Every amount is a stored number. The build total of a pick is its stories plus its one-time build lines; a percent line is a percent of that build total, worked out at pick time.
// =============================================================================

/** A row in the ERBProposalLines table. */
export interface ERBProposalLinesRow {
  /** Stable key such as maintenance. */
  erb_proposal_line_id: string;
  /** The line as the customer reads it. */
  title: string | null;
  /** What it covers. */
  description: string | null;
  /** build (a deliverable we build: counts toward the build total), service (time-based work such as lab or field-trial support), license, maintenance, pass-through (a third party cost charged at cost: never discounted, shown apart from our price) or other. */
  kind: string | null;
  /** fixed (Amount), percent (Percent of the picked build total: stories plus one-time build lines) or hourly (Hours times HourlyRate). */
  basis: string | null;
  /** The amount of a fixed line. */
  amount: number | null;
  /** The percent of a percent line, 0 to 100. */
  percent: number | null;
  /** The hours of an hourly line. */
  hours: number | null;
  /** The rate of an hourly line. */
  hourly_rate: number | null;
  /** one-time, monthly or yearly. */
  recurrence: string | null;
  /** For a monthly line: what it costs paid a year at a time (500 for a 50 a month line). Set, the customer chooses to pay monthly or yearly; blank, monthly only. */
  yearly_amount: number | null;
  /** True lets the customer leave the line out. */
  is_optional: boolean | null;
  /** For an optional line: true ticks it when the proposal first opens. */
  is_included_by_default: boolean | null;
  /** True when Amount is our estimate of a price someone else sets (a licence, lab fees): shown as an estimate until their quote replaces it. */
  is_estimate: boolean | null;
  /** The heading the line is listed under on the menu, such as Getting to the field or Third-party costs. Blank lists it under its kind. */
  line_group: string | null;
  /** Display order. */
  sort_order: number | null;
  _erb_errors?: Record<string, string>;
}

const eRBProposalLinesFieldTypes: Record<string, FieldType> = {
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
export function computeERBProposalLines(tc: ERBProposalLinesRow): ERBProposalLinesRow {
  return tc;
}

/** Reads ERBProposalLines rows from a JSON array file. */
export function loadERBProposalLinesRows(file: string): ERBProposalLinesRow[] {
  return loadRows(file, { fields: eRBProposalLinesFieldTypes }) as unknown as ERBProposalLinesRow[];
}

// =============================================================================
// ERBDISCOUNTTIERS TABLE
// Volume discount tiers. When the discountable total of a pick (every one-time line and story that is not pass-through) reaches MinimumAmount, Percent comes off it; the highest tier reached applies. Recurring and pass-through amounts are never discounted.
// =============================================================================

/** A row in the ERBDiscountTiers table. */
export interface ERBDiscountTiersRow {
  /** Stable key such as tier-250k. */
  erb_discount_tier_id: string;
  /** The tier as the customer reads it. */
  title: string | null;
  /** The discountable total at which the tier starts. */
  minimum_amount: number | null;
  /** The discount, 0 to 100. */
  percent: number | null;
  /** Display order. */
  sort_order: number | null;
  _erb_errors?: Record<string, string>;
}

const eRBDiscountTiersFieldTypes: Record<string, FieldType> = {
  erb_discount_tier_id: "string",
  title: "*string",
  minimum_amount: "*float64",
  percent: "*float64",
  sort_order: "*int",
};

/** Computes every calculated field of the row in dependency order. */
export function computeERBDiscountTiers(tc: ERBDiscountTiersRow): ERBDiscountTiersRow {
  return tc;
}

/** Reads ERBDiscountTiers rows from a JSON array file. */
export function loadERBDiscountTiersRows(file: string): ERBDiscountTiersRow[] {
  return loadRows(file, { fields: eRBDiscountTiersFieldTypes }) as unknown as ERBDiscountTiersRow[];
}

// =============================================================================
// APPUSERS TABLE
// The people who may sign in. There is no sign-up: a proven email address only gets someone in when it is a row here and IsActive. Roles come from this table, never from a token. Added by the effortless-magic-links seed because the project had no table of people of its own.
// =============================================================================

/** A row in the AppUsers table. */
export interface AppUsersRow {
  /** Stable id of the person. The seed uses the lower-cased email address. */
  app_user_id: string;
  /** The address the person signs in with. Matched case-blind against the email they prove. */
  email_address: string;
  /** How the app shows this person. */
  display_name: string | null;
  /** What the person may do: a row of AppRoles (admin, member, ...). */
  app_role: string | null;
  /** False keeps the row but lets the person in no more, open sessions included. */
  is_active: boolean;
  /** Order 1. Display label for this person. */
  name: string | null;
  _erb_errors?: Record<string, string>;
}

const appUsersFieldTypes: Record<string, FieldType> = {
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
export function calcAppUsersName(tc: AppUsersRow): string | null {
  return toStringPtr(vStr(tc.display_name));
}

/** Computes every calculated field of the row in dependency order. */
export function computeAppUsers(tc: AppUsersRow): AppUsersRow {
  // Level 1
  calcGuard(tc, appUsersFieldTypes, "name", () => { tc.name = calcAppUsersName(tc); });
  return tc;
}

/** Reads AppUsers rows from a JSON array file. */
export function loadAppUsersRows(file: string): AppUsersRow[] {
  return loadRows(file, { fields: appUsersFieldTypes }) as unknown as AppUsersRow[];
}

// =============================================================================
// APPROLES TABLE
// What a signed-in person may be. A person's AppRole points here; policies ask app.has_role('<AppRoleId>'). Added by the effortless-magic-links seed because the project had no roles of its own.
// =============================================================================

/** A row in the AppRoles table. */
export interface AppRolesRow {
  /** The role's key, as policies name it: admin, member, ... */
  app_role_id: string;
  /** How the app shows the role. */
  title: string | null;
  /** What someone holding it does. */
  description: string | null;
  /** Order 1. Display label for this role. */
  name: string | null;
  _erb_errors?: Record<string, string>;
}

const appRolesFieldTypes: Record<string, FieldType> = {
  app_role_id: "string",
  title: "*string",
  description: "*string",
  name: "*string",
};

/** Computes the Name calculated field.
 *  Order 1. Display label for this role.
 *  Formula: ={{Title}} */
export function calcAppRolesName(tc: AppRolesRow): string | null {
  return toStringPtr(vStr(tc.title));
}

/** Computes every calculated field of the row in dependency order. */
export function computeAppRoles(tc: AppRolesRow): AppRolesRow {
  // Level 1
  calcGuard(tc, appRolesFieldTypes, "name", () => { tc.name = calcAppRolesName(tc); });
  return tc;
}

/** Reads AppRoles rows from a JSON array file. */
export function loadAppRolesRows(file: string): AppRolesRow[] {
  return loadRows(file, { fields: appRolesFieldTypes }) as unknown as AppRolesRow[];
}

// =============================================================================
// ERBCUSTOMIZATIONS TABLE
// SQL the rulebook's field model cannot express, carried with the rulebook to Dev and to every published stage (update-effortless-schema.sql). A row named for a lettered file is that file's SQL.
// =============================================================================

/** A row in the ERBCustomizations table. */
export interface ERBCustomizationsRow {
  /** Stable id of the customization. */
  erb_customization_id: string;
  /** The file it becomes (02b-customize-functions.sql, 04b-customize-policies.sql, ...) or the object an override replaces. */
  name: string;
  /** FunctionOverride or SchemaOverride for an override; anything for a named file. */
  customization_type: string | null;
  /** The SQL. */
  sql_code: string | null;
  /** Empty or Postgres. */
  sql_target: string | null;
  _erb_errors?: Record<string, string>;
}

const eRBCustomizationsFieldTypes: Record<string, FieldType> = {
  erb_customization_id: "string",
  name: "string",
  customization_type: "*string",
  sql_code: "*string",
  sql_target: "*string",
};

/** Computes every calculated field of the row in dependency order. */
export function computeERBCustomizations(tc: ERBCustomizationsRow): ERBCustomizationsRow {
  return tc;
}

/** Reads ERBCustomizations rows from a JSON array file. */
export function loadERBCustomizationsRows(file: string): ERBCustomizationsRow[] {
  return loadRows(file, { fields: eRBCustomizationsFieldTypes }) as unknown as ERBCustomizationsRow[];
}

// =============================================================================
// TOWNS TABLE
// A person's towns (SAAS-PLAN.md). A town is a list of versions (RulebookVersions rows whose Town is this row): each a snapshot of the whole town at a moment, shown at home as a house. The rows are kept in the site's own database, like RulebookVersions; the rulebook file holds none.
// =============================================================================

/** A row in the Towns table. */
export interface TownsRow {
  /** Key of the town: made when the town is. */
  town_id: string;
  /** Order 1. The town as it is named. */
  name: string | null;
  /** The town's name, as its owner sees it at home. */
  label: string;
  /** The person whose town it is (an AppUsers row). Only that person sees it and opens its versions. */
  app_user: string;
  /** When the town was made. */
  created_at: string;
  /** What the town was started from: the name of the template its first version was copied from. */
  started_from: string | null;
  _erb_errors?: Record<string, string>;
}

const townsFieldTypes: Record<string, FieldType> = {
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
export function calcTownsName(tc: TownsRow): string | null {
  return toStringPtr(vStrPlain(tc.label));
}

/** Computes every calculated field of the row in dependency order. */
export function computeTowns(tc: TownsRow): TownsRow {
  // Level 1
  calcGuard(tc, townsFieldTypes, "name", () => { tc.name = calcTownsName(tc); });
  return tc;
}

/** Reads Towns rows from a JSON array file. */
export function loadTownsRows(file: string): TownsRow[] {
  return loadRows(file, { fields: townsFieldTypes }) as unknown as TownsRow[];
}

/** Bounds the runner's passes over the dataset. */
export const calculatedFieldCount = 85;

/** Every table, in rulebook order. */
export const erbTables: TableSpec[] = [
  { name: "__meta__", file: "__meta__", rulebookRows: 14, fields: __meta__FieldTypes,
    columns: { meta_key: "MetaKey", name: "Name", value_type: "ValueType", string_value: "StringValue", json_value: "JsonValue" },
    stored: ["meta_key", "value_type", "string_value", "json_value"],
    compute: (row: any) => compute__meta__(row as __meta__Row),
    calcs: [
      { field: "name", deps: ["meta_key"], run: (tc: any) => calcGuard(tc, __meta__FieldTypes, "name", () => { tc.name = calc__meta__Name(tc as __meta__Row); }) },],
    lookups: [],
    aggregations: [] },
  { name: "Graphs", file: "graphs", rulebookRows: 1, fields: graphsFieldTypes,
    columns: { graph_id: "GraphId", label: "Label", literal_quote: "LiteralQuote", literal_type_marker: "LiteralTypeMarker", built_in_source_text: "BuiltInSourceText", user_source_text: "UserSourceText", no_conclusions_text: "NoConclusionsText", rounds: "Rounds", big_school_min_size: "BigSchoolMinSize", big_school_is_on: "BigSchoolIsOn", big_school_student_is_on: "BigSchoolStudentIsOn", empty_building_is_on: "EmptyBuildingIsOn", street_friends_play_is_on: "StreetFriendsPlayIsOn", street_juggler_is_on: "StreetJugglerIsOn", street_sibling_fights_is_on: "StreetSiblingFightsIsOn", street_favorite_color_is_on: "StreetFavoriteColorIsOn", street_address_is_on: "StreetAddressIsOn", street_student_cap_is_on: "StreetStudentCapIsOn", street_go_to_school_is_on: "StreetGoToSchoolIsOn", street_big_school_is_on: "StreetBigSchoolIsOn", street_school_bus_is_on: "StreetSchoolBusIsOn", street_empty_school_is_on: "StreetEmptySchoolIsOn", street_speed: "StreetSpeed", street_note_is_closed: "StreetNoteIsClosed", name: "Name", count_of_stated_facts: "CountOfStatedFacts", count_of_conclusions: "CountOfConclusions", count_of_violations: "CountOfViolations", is_consistent: "IsConsistent", count_of_pending_conclusions: "CountOfPendingConclusions", is_complete: "IsComplete", conclusions_message: "ConclusionsMessage", count_of_facts_to_add: "CountOfFactsToAdd", has_facts_to_add: "HasFactsToAdd", next_fact_sort_order: "NextFactSortOrder", max_activation_seq: "MaxActivationSeq", next_activation_seq: "NextActivationSeq", max_listed_sort_order: "MaxListedSortOrder", next_listed_sort_order: "NextListedSortOrder", max_sort_order: "MaxSortOrder", next_candidate_sort_order: "NextCandidateSortOrder" },
    stored: ["graph_id", "label", "literal_quote", "literal_type_marker", "built_in_source_text", "user_source_text", "no_conclusions_text", "rounds", "big_school_min_size", "big_school_is_on", "big_school_student_is_on", "empty_building_is_on", "street_friends_play_is_on", "street_juggler_is_on", "street_sibling_fights_is_on", "street_favorite_color_is_on", "street_address_is_on", "street_student_cap_is_on", "street_go_to_school_is_on", "street_big_school_is_on", "street_school_bus_is_on", "street_empty_school_is_on", "street_speed", "street_note_is_closed"],
    compute: (row: any) => computeGraphs(row as GraphsRow),
    calcs: [
      { field: "name", deps: ["label"], run: (tc: any) => calcGuard(tc, graphsFieldTypes, "name", () => { tc.name = calcGraphsName(tc as GraphsRow); }) },
      { field: "is_consistent", deps: ["count_of_violations"], run: (tc: any) => calcGuard(tc, graphsFieldTypes, "is_consistent", () => { tc.is_consistent = calcGraphsIsConsistent(tc as GraphsRow); }) },
      { field: "is_complete", deps: ["count_of_pending_conclusions"], run: (tc: any) => calcGuard(tc, graphsFieldTypes, "is_complete", () => { tc.is_complete = calcGraphsIsComplete(tc as GraphsRow); }) },
      { field: "conclusions_message", deps: ["count_of_conclusions", "no_conclusions_text"], run: (tc: any) => calcGuard(tc, graphsFieldTypes, "conclusions_message", () => { tc.conclusions_message = calcGraphsConclusionsMessage(tc as GraphsRow); }) },
      { field: "has_facts_to_add", deps: ["count_of_facts_to_add"], run: (tc: any) => calcGuard(tc, graphsFieldTypes, "has_facts_to_add", () => { tc.has_facts_to_add = calcGraphsHasFactsToAdd(tc as GraphsRow); }) },
      { field: "next_activation_seq", deps: ["max_activation_seq"], run: (tc: any) => calcGuard(tc, graphsFieldTypes, "next_activation_seq", () => { tc.next_activation_seq = calcGraphsNextActivationSeq(tc as GraphsRow); }) },
      { field: "next_listed_sort_order", deps: ["max_listed_sort_order"], run: (tc: any) => calcGuard(tc, graphsFieldTypes, "next_listed_sort_order", () => { tc.next_listed_sort_order = calcGraphsNextListedSortOrder(tc as GraphsRow); }) },
      { field: "next_candidate_sort_order", deps: ["max_sort_order"], run: (tc: any) => calcGuard(tc, graphsFieldTypes, "next_candidate_sort_order", () => { tc.next_candidate_sort_order = calcGraphsNextCandidateSortOrder(tc as GraphsRow); }) },],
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
      { field: "max_sort_order", op: "MAX", table: "statements", target: "sort_order", criteria: [{ range: "graph", kind: "field", field: "graph_id" }] },] },
  { name: "Rules", file: "rules", rulebookRows: 8, fields: rulesFieldTypes,
    columns: { rule_id: "RuleId", label: "Label", explanation: "Explanation", is_enabled: "IsEnabled", sort_order: "SortOrder", is_addition: "IsAddition", name: "Name" },
    stored: ["rule_id", "label", "explanation", "is_enabled", "sort_order", "is_addition"],
    compute: (row: any) => computeRules(row as RulesRow),
    calcs: [
      { field: "name", deps: ["label"], run: (tc: any) => calcGuard(tc, rulesFieldTypes, "name", () => { tc.name = calcRulesName(tc as RulesRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "FiringKinds", file: "firing_kinds", rulebookRows: 9, fields: firingKindsFieldTypes,
    columns: { firing_kind_id: "FiringKindId", rule: "Rule", wording: "Wording", sort_order: "SortOrder", name: "Name", rule_enabled: "RuleEnabled" },
    stored: ["firing_kind_id", "rule", "wording", "sort_order"],
    compute: (row: any) => computeFiringKinds(row as FiringKindsRow),
    calcs: [
      { field: "name", deps: ["wording"], run: (tc: any) => calcGuard(tc, firingKindsFieldTypes, "name", () => { tc.name = calcFiringKindsName(tc as FiringKindsRow); }) },],
    lookups: [
      { field: "rule_enabled", target: "rules", ret: "is_enabled", key: "rule", match: "rule_id" },],
    aggregations: [] },
  { name: "Things", file: "things", rulebookRows: 9, fields: thingsFieldTypes,
    columns: { thing_id: "ThingId", label: "Label", kind: "Kind", sort_order: "SortOrder", portrait: "Portrait", sub_class_of: "SubClassOf", portrait_name: "PortraitName", portrait_page: "PortraitPage", portrait_image: "PortraitImage", name: "Name", node_key: "NodeKey", count_of_children: "CountOfChildren", count_of_grandchildren: "CountOfGrandchildren", count_of_descendants: "CountOfDescendants", count_as_place: "CountAsPlace", count_as_subject: "CountAsSubject", count_as_object: "CountAsObject", is_in_graph: "IsInGraph", node_kind: "NodeKind" },
    stored: ["thing_id", "label", "kind", "sort_order", "portrait", "sub_class_of"],
    compute: (row: any) => computeThings(row as ThingsRow),
    calcs: [
      { field: "name", deps: ["label"], run: (tc: any) => calcGuard(tc, thingsFieldTypes, "name", () => { tc.name = calcThingsName(tc as ThingsRow); }) },
      { field: "node_key", deps: ["thing_id"], run: (tc: any) => calcGuard(tc, thingsFieldTypes, "node_key", () => { tc.node_key = calcThingsNodeKey(tc as ThingsRow); }) },
      { field: "is_in_graph", deps: ["count_as_subject", "count_as_object"], run: (tc: any) => calcGuard(tc, thingsFieldTypes, "is_in_graph", () => { tc.is_in_graph = calcThingsIsInGraph(tc as ThingsRow); }) },
      { field: "node_kind", deps: ["kind", "count_as_place"], run: (tc: any) => calcGuard(tc, thingsFieldTypes, "node_kind", () => { tc.node_kind = calcThingsNodeKind(tc as ThingsRow); }) },],
    lookups: [
      { field: "portrait_name", target: "portraits", ret: "display_name", key: "portrait", match: "portrait_id" },
      { field: "portrait_page", target: "portraits", ret: "page", key: "portrait", match: "portrait_id" },
      { field: "portrait_image", target: "portraits", ret: "image", key: "portrait", match: "portrait_id" },],
    aggregations: [
      { field: "count_of_children", op: "SUM", table: "statements", target: "parent_unit", criteria: [{ range: "subject", kind: "field", field: "thing_id" }] },
      { field: "count_of_grandchildren", op: "SUM", table: "statements", target: "grandparent_unit", criteria: [{ range: "subject", kind: "field", field: "thing_id" }] },
      { field: "count_of_descendants", op: "SUM", table: "statements", target: "ancestor_unit", criteria: [{ range: "subject", kind: "field", field: "thing_id" }] },
      { field: "count_as_place", op: "SUM", table: "statements", target: "place_unit", criteria: [{ range: "object_thing", kind: "field", field: "thing_id" }] },
      { field: "count_as_subject", op: "SUM", table: "statements", target: "holds_unit", criteria: [{ range: "subject", kind: "field", field: "thing_id" }] },
      { field: "count_as_object", op: "SUM", table: "statements", target: "holds_unit", criteria: [{ range: "object_thing", kind: "field", field: "thing_id" }] },] },
  { name: "Portraits", file: "portraits", rulebookRows: 14, fields: portraitsFieldTypes,
    columns: { portrait_id: "PortraitId", display_name: "DisplayName", page: "Page", image: "Image", sort_order: "SortOrder", name: "Name" },
    stored: ["portrait_id", "display_name", "page", "image", "sort_order"],
    compute: (row: any) => computePortraits(row as PortraitsRow),
    calcs: [
      { field: "name", deps: ["display_name"], run: (tc: any) => calcGuard(tc, portraitsFieldTypes, "name", () => { tc.name = calcPortraitsName(tc as PortraitsRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "PortraitAliases", file: "portrait_aliases", rulebookRows: 32, fields: portraitAliasesFieldTypes,
    columns: { portrait_alias_id: "PortraitAliasId", portrait: "Portrait", name: "Name" },
    stored: ["portrait_alias_id", "portrait"],
    compute: (row: any) => computePortraitAliases(row as PortraitAliasesRow),
    calcs: [
      { field: "name", deps: ["portrait_alias_id"], run: (tc: any) => calcGuard(tc, portraitAliasesFieldTypes, "name", () => { tc.name = calcPortraitAliasesName(tc as PortraitAliasesRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "Properties", file: "properties", rulebookRows: 15, fields: propertiesFieldTypes,
    columns: { property_id: "PropertyId", label: "Label", property_kind: "PropertyKind", datatype: "Datatype", is_user_addable: "IsUserAddable", has_one_current_value: "HasOneCurrentValue", is_symmetric: "IsSymmetric", is_transitive: "IsTransitive", is_out_of_ontology: "IsOutOfOntology", pick_group: "PickGroup", domain_class: "DomainClass", range_class: "RangeClass", sort_order: "SortOrder", value_node_label: "ValueNodeLabel", current_value_wording: "CurrentValueWording", input_name: "InputName", record_kind: "RecordKind", record_order: "RecordOrder", name: "Name" },
    stored: ["property_id", "label", "property_kind", "datatype", "is_user_addable", "has_one_current_value", "is_symmetric", "is_transitive", "is_out_of_ontology", "pick_group", "domain_class", "range_class", "sort_order", "value_node_label", "current_value_wording", "input_name", "record_kind", "record_order"],
    compute: (row: any) => computeProperties(row as PropertiesRow),
    calcs: [
      { field: "name", deps: ["label"], run: (tc: any) => calcGuard(tc, propertiesFieldTypes, "name", () => { tc.name = calcPropertiesName(tc as PropertiesRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "PropertyAxioms", file: "property_axioms", rulebookRows: 5, fields: propertyAxiomsFieldTypes,
    columns: { property_axiom_id: "PropertyAxiomId", kind: "Kind", property: "Property", first: "First", second: "Second", name: "Name" },
    stored: ["property_axiom_id", "kind", "property", "first", "second"],
    compute: (row: any) => computePropertyAxioms(row as PropertyAxiomsRow),
    calcs: [
      { field: "name", deps: ["property_axiom_id"], run: (tc: any) => calcGuard(tc, propertyAxiomsFieldTypes, "name", () => { tc.name = calcPropertyAxiomsName(tc as PropertyAxiomsRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "Statements", file: "statements", rulebookRows: 271, fields: statementsFieldTypes,
    columns: { statement_id: "StatementId", graph: "Graph", subject: "Subject", property: "Property", object_thing: "ObjectThing", object_value: "ObjectValue", is_listed: "IsListed", is_built_in: "IsBuiltIn", is_detail: "IsDetail", is_stated: "IsStated", activation_seq: "ActivationSeq", sort_order: "SortOrder", subject_label: "SubjectLabel", property_label: "PropertyLabel", object_label: "ObjectLabel", property_datatype: "PropertyDatatype", property_has_one_current_value: "PropertyHasOneCurrentValue", property_is_out_of_ontology: "PropertyIsOutOfOntology", property_domain_class: "PropertyDomainClass", property_range_class: "PropertyRangeClass", literal_quote: "LiteralQuote", literal_type_marker: "LiteralTypeMarker", built_in_source_text: "BuiltInSourceText", user_source_text: "UserSourceText", next_fact_sort_order: "NextFactSortOrder", is_literal: "IsLiteral", object_text: "ObjectText", name: "Name", words: "Words", source: "Source", subject_property_key: "SubjectPropertyKey", latest_sibling_activation_seq: "LatestSiblingActivationSeq", is_in_effect_when_stated: "IsInEffectWhenStated", is_in_effect: "IsInEffect", listed_unit: "ListedUnit", in_effect_unit: "InEffectUnit", listed_off_unit: "ListedOffUnit", is_next_to_add: "IsNextToAdd", count_of_firings_in_round1: "CountOfFiringsInRound1", holds_after_round1: "HoldsAfterRound1", count_of_firings_in_round2: "CountOfFiringsInRound2", holds_after_round2: "HoldsAfterRound2", count_of_firings_in_round3: "CountOfFiringsInRound3", holds: "Holds", is_conclusion: "IsConclusion", holds_unit: "HoldsUnit", conclusion_unit: "ConclusionUnit", concluded_round: "ConcludedRound", ancestor_unit: "AncestorUnit", parent_unit: "ParentUnit", grandparent_unit: "GrandparentUnit", place_unit: "PlaceUnit", first_round_one_order_key: "FirstRoundOneOrderKey", snap_position: "SnapPosition", first_fired_order_key: "FirstFiredOrderKey", subject_node_key: "SubjectNodeKey", object_node_key: "ObjectNodeKey", object_thing_node_kind: "ObjectThingNodeKind", object_node_kind: "ObjectNodeKind", object_value_node_label: "ObjectValueNodeLabel", count_of_violations_as_first: "CountOfViolationsAsFirst", count_of_violations_as_second: "CountOfViolationsAsSecond", is_in_contradiction: "IsInContradiction", count_of_pending_firings: "CountOfPendingFirings", pending_unit: "PendingUnit" },
    stored: ["statement_id", "graph", "subject", "property", "object_thing", "object_value", "is_listed", "is_built_in", "is_detail", "is_stated", "activation_seq", "sort_order"],
    compute: (row: any) => computeStatements(row as StatementsRow),
    calcs: [
      { field: "is_literal", deps: ["object_thing"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "is_literal", () => { tc.is_literal = calcStatementsIsLiteral(tc as StatementsRow); }) },
      { field: "object_text", deps: ["object_thing", "object_value", "object_label"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "object_text", () => { tc.object_text = calcStatementsObjectText(tc as StatementsRow); }) },
      { field: "words", deps: ["subject_label", "property_label", "object_thing", "literal_quote", "object_value", "literal_type_marker", "property_datatype", "object_label"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "words", () => { tc.words = calcStatementsWords(tc as StatementsRow); }) },
      { field: "source", deps: ["is_built_in", "built_in_source_text", "user_source_text"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "source", () => { tc.source = calcStatementsSource(tc as StatementsRow); }) },
      { field: "subject_property_key", deps: ["subject", "property"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "subject_property_key", () => { tc.subject_property_key = calcStatementsSubjectPropertyKey(tc as StatementsRow); }) },
      { field: "is_in_effect_when_stated", deps: ["activation_seq", "property_has_one_current_value", "latest_sibling_activation_seq"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "is_in_effect_when_stated", () => { tc.is_in_effect_when_stated = calcStatementsIsInEffectWhenStated(tc as StatementsRow); }) },
      { field: "is_in_effect", deps: ["is_stated", "property_is_out_of_ontology", "property_has_one_current_value", "activation_seq", "latest_sibling_activation_seq"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "is_in_effect", () => { tc.is_in_effect = calcStatementsIsInEffect(tc as StatementsRow); }) },
      { field: "listed_unit", deps: ["is_listed"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "listed_unit", () => { tc.listed_unit = calcStatementsListedUnit(tc as StatementsRow); }) },
      { field: "subject_node_key", deps: ["subject"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "subject_node_key", () => { tc.subject_node_key = calcStatementsSubjectNodeKey(tc as StatementsRow); }) },
      { field: "object_node_key", deps: ["object_thing", "object_value", "property_datatype"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "object_node_key", () => { tc.object_node_key = calcStatementsObjectNodeKey(tc as StatementsRow); }) },
      { field: "object_node_kind", deps: ["object_thing", "object_thing_node_kind"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "object_node_kind", () => { tc.object_node_kind = calcStatementsObjectNodeKind(tc as StatementsRow); }) },
      { field: "is_in_contradiction", deps: ["count_of_violations_as_first", "count_of_violations_as_second"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "is_in_contradiction", () => { tc.is_in_contradiction = calcStatementsIsInContradiction(tc as StatementsRow); }) },
      { field: "pending_unit", deps: ["count_of_pending_firings"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "pending_unit", () => { tc.pending_unit = calcStatementsPendingUnit(tc as StatementsRow); }) },
      { field: "name", deps: ["subject_label", "property_label", "object_text"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "name", () => { tc.name = calcStatementsName(tc as StatementsRow); }) },
      { field: "in_effect_unit", deps: ["is_in_effect"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "in_effect_unit", () => { tc.in_effect_unit = calcStatementsInEffectUnit(tc as StatementsRow); }) },
      { field: "listed_off_unit", deps: ["is_listed", "is_in_effect"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "listed_off_unit", () => { tc.listed_off_unit = calcStatementsListedOffUnit(tc as StatementsRow); }) },
      { field: "holds_after_round1", deps: ["is_in_effect", "count_of_firings_in_round1"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "holds_after_round1", () => { tc.holds_after_round1 = calcStatementsHoldsAfterRound1(tc as StatementsRow); }) },
      { field: "holds_after_round2", deps: ["is_in_effect", "count_of_firings_in_round2"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "holds_after_round2", () => { tc.holds_after_round2 = calcStatementsHoldsAfterRound2(tc as StatementsRow); }) },
      { field: "holds", deps: ["is_in_effect", "count_of_firings_in_round3"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "holds", () => { tc.holds = calcStatementsHolds(tc as StatementsRow); }) },
      { field: "is_next_to_add", deps: ["listed_off_unit", "sort_order", "next_fact_sort_order"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "is_next_to_add", () => { tc.is_next_to_add = calcStatementsIsNextToAdd(tc as StatementsRow); }) },
      { field: "is_conclusion", deps: ["holds", "is_in_effect"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "is_conclusion", () => { tc.is_conclusion = calcStatementsIsConclusion(tc as StatementsRow); }) },
      { field: "holds_unit", deps: ["holds"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "holds_unit", () => { tc.holds_unit = calcStatementsHoldsUnit(tc as StatementsRow); }) },
      { field: "concluded_round", deps: ["is_in_effect", "holds_after_round1", "holds_after_round2", "holds"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "concluded_round", () => { tc.concluded_round = calcStatementsConcludedRound(tc as StatementsRow); }) },
      { field: "ancestor_unit", deps: ["holds", "property"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "ancestor_unit", () => { tc.ancestor_unit = calcStatementsAncestorUnit(tc as StatementsRow); }) },
      { field: "parent_unit", deps: ["holds", "property"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "parent_unit", () => { tc.parent_unit = calcStatementsParentUnit(tc as StatementsRow); }) },
      { field: "grandparent_unit", deps: ["holds", "property"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "grandparent_unit", () => { tc.grandparent_unit = calcStatementsGrandparentUnit(tc as StatementsRow); }) },
      { field: "place_unit", deps: ["holds", "property"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "place_unit", () => { tc.place_unit = calcStatementsPlaceUnit(tc as StatementsRow); }) },
      { field: "conclusion_unit", deps: ["is_conclusion"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "conclusion_unit", () => { tc.conclusion_unit = calcStatementsConclusionUnit(tc as StatementsRow); }) },
      { field: "snap_position", deps: ["is_in_effect", "sort_order", "first_round_one_order_key", "holds", "concluded_round"], run: (tc: any) => calcGuard(tc, statementsFieldTypes, "snap_position", () => { tc.snap_position = calcStatementsSnapPosition(tc as StatementsRow); }) },],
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
      { field: "object_value_node_label", target: "properties", ret: "value_node_label", key: "property", match: "property_id" },],
    aggregations: [
      { field: "latest_sibling_activation_seq", op: "MAX", table: "statements", target: "activation_seq", criteria: [{ range: "subject_property_key", kind: "field", field: "subject_property_key" }] },
      { field: "count_of_firings_in_round1", op: "SUM", table: "firings", target: "fired_in_round1_unit", criteria: [{ range: "target", kind: "field", field: "statement_id" }] },
      { field: "count_of_firings_in_round2", op: "SUM", table: "firings", target: "fired_in_round2_unit", criteria: [{ range: "target", kind: "field", field: "statement_id" }] },
      { field: "count_of_firings_in_round3", op: "SUM", table: "firings", target: "fired_in_round3_unit", criteria: [{ range: "target", kind: "field", field: "statement_id" }] },
      { field: "first_round_one_order_key", op: "MIN", table: "firings", target: "round_one_order_key", criteria: [{ range: "target", kind: "field", field: "statement_id" }, { range: "round_one_single_fired_unit", kind: "literal", literal: vI(1) }] },
      { field: "first_fired_order_key", op: "MIN", table: "firings", target: "order_key", criteria: [{ range: "target", kind: "field", field: "statement_id" }, { range: "fired_unit", kind: "literal", literal: vI(1) }] },
      { field: "count_of_violations_as_first", op: "SUM", table: "disjoint_checks", target: "violation_unit", criteria: [{ range: "first", kind: "field", field: "statement_id" }] },
      { field: "count_of_violations_as_second", op: "SUM", table: "disjoint_checks", target: "violation_unit", criteria: [{ range: "second", kind: "field", field: "statement_id" }] },
      { field: "count_of_pending_firings", op: "SUM", table: "firings", target: "pending_unit", criteria: [{ range: "target", kind: "field", field: "statement_id" }] },] },
  { name: "Firings", file: "firings", rulebookRows: 528, fields: firingsFieldTypes,
    columns: { firing_id: "FiringId", kind: "Kind", rule: "Rule", target: "Target", first: "First", second: "Second", rule_enabled: "RuleEnabled", kind_wording: "KindWording", kind_sort_order: "KindSortOrder", target_subject_label: "TargetSubjectLabel", target_property_label: "TargetPropertyLabel", target_object_text: "TargetObjectText", target_is_conclusion: "TargetIsConclusion", target_subject_node_key: "TargetSubjectNodeKey", target_object_node_key: "TargetObjectNodeKey", target_first_fired_order_key: "TargetFirstFiredOrderKey", first_words: "FirstWords", second_words: "SecondWords", first_is_in_effect: "FirstIsInEffect", first_property: "FirstProperty", first_property_domain_class: "FirstPropertyDomainClass", first_property_range_class: "FirstPropertyRangeClass", first_sort_order: "FirstSortOrder", second_is_in_effect: "SecondIsInEffect", first_holds_after_round1: "FirstHoldsAfterRound1", second_holds_after_round1: "SecondHoldsAfterRound1", first_holds_after_round2: "FirstHoldsAfterRound2", second_holds_after_round2: "SecondHoldsAfterRound2", first_holds: "FirstHolds", second_holds: "SecondHolds", target_holds: "TargetHolds", target_property: "TargetProperty", target_property_is_out_of_ontology: "TargetPropertyIsOutOfOntology", applies: "Applies", first_snap_position: "FirstSnapPosition", second_snap_position: "SecondSnapPosition", fired_in_round1_unit: "FiredInRound1Unit", fired_in_round2_unit: "FiredInRound2Unit", fired_in_round3_unit: "FiredInRound3Unit", round_one_single_fired_unit: "RoundOneSingleFiredUnit", round_one_order_key: "RoundOneOrderKey", pending_unit: "PendingUnit", fired_unit: "FiredUnit", round: "Round", order_key: "OrderKey", is_chosen: "IsChosen", card_text: "CardText", name: "Name" },
    stored: ["firing_id", "kind", "rule", "target", "first", "second"],
    compute: (row: any) => computeFirings(row as FiringsRow),
    calcs: [
      { field: "applies", deps: ["rule_enabled", "target_property_is_out_of_ontology"], run: (tc: any) => calcGuard(tc, firingsFieldTypes, "applies", () => { tc.applies = calcFiringsApplies(tc as FiringsRow); }) },
      { field: "round_one_order_key", deps: ["first_sort_order", "kind_sort_order"], run: (tc: any) => calcGuard(tc, firingsFieldTypes, "round_one_order_key", () => { tc.round_one_order_key = calcFiringsRoundOneOrderKey(tc as FiringsRow); }) },
      { field: "name", deps: ["firing_id"], run: (tc: any) => calcGuard(tc, firingsFieldTypes, "name", () => { tc.name = calcFiringsName(tc as FiringsRow); }) },
      { field: "fired_in_round1_unit", deps: ["applies", "first_is_in_effect", "second", "second_is_in_effect"], run: (tc: any) => calcGuard(tc, firingsFieldTypes, "fired_in_round1_unit", () => { tc.fired_in_round1_unit = calcFiringsFiredInRound1Unit(tc as FiringsRow); }) },
      { field: "fired_in_round2_unit", deps: ["applies", "first_holds_after_round1", "second", "second_holds_after_round1"], run: (tc: any) => calcGuard(tc, firingsFieldTypes, "fired_in_round2_unit", () => { tc.fired_in_round2_unit = calcFiringsFiredInRound2Unit(tc as FiringsRow); }) },
      { field: "fired_in_round3_unit", deps: ["applies", "first_holds_after_round2", "second", "second_holds_after_round2"], run: (tc: any) => calcGuard(tc, firingsFieldTypes, "fired_in_round3_unit", () => { tc.fired_in_round3_unit = calcFiringsFiredInRound3Unit(tc as FiringsRow); }) },
      { field: "pending_unit", deps: ["applies", "first_holds", "second", "second_holds", "target_holds"], run: (tc: any) => calcGuard(tc, firingsFieldTypes, "pending_unit", () => { tc.pending_unit = calcFiringsPendingUnit(tc as FiringsRow); }) },
      { field: "round_one_single_fired_unit", deps: ["fired_in_round1_unit", "second"], run: (tc: any) => calcGuard(tc, firingsFieldTypes, "round_one_single_fired_unit", () => { tc.round_one_single_fired_unit = calcFiringsRoundOneSingleFiredUnit(tc as FiringsRow); }) },
      { field: "fired_unit", deps: ["fired_in_round3_unit"], run: (tc: any) => calcGuard(tc, firingsFieldTypes, "fired_unit", () => { tc.fired_unit = calcFiringsFiredUnit(tc as FiringsRow); }) },
      { field: "round", deps: ["fired_in_round1_unit", "fired_in_round2_unit", "fired_in_round3_unit"], run: (tc: any) => calcGuard(tc, firingsFieldTypes, "round", () => { tc.round = calcFiringsRound(tc as FiringsRow); }) },
      { field: "order_key", deps: ["round", "first_snap_position", "kind_sort_order", "second", "second_snap_position"], run: (tc: any) => calcGuard(tc, firingsFieldTypes, "order_key", () => { tc.order_key = calcFiringsOrderKey(tc as FiringsRow); }) },
      { field: "is_chosen", deps: ["fired_unit", "target_is_conclusion", "order_key", "target_first_fired_order_key"], run: (tc: any) => calcGuard(tc, firingsFieldTypes, "is_chosen", () => { tc.is_chosen = calcFiringsIsChosen(tc as FiringsRow); }) },
      { field: "card_text", deps: ["is_chosen", "kind_wording", "first_words", "kind", "second_words", "first_property", "first_property_domain_class", "first_property_range_class", "target_property"], run: (tc: any) => calcGuard(tc, firingsFieldTypes, "card_text", () => { tc.card_text = calcFiringsCardText(tc as FiringsRow); }) },],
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
      { field: "second_snap_position", target: "statements", ret: "snap_position", key: "second", match: "statement_id" },],
    aggregations: [] },
  { name: "DisjointChecks", file: "disjoint_checks", rulebookRows: 30, fields: disjointChecksFieldTypes,
    columns: { disjoint_check_id: "DisjointCheckId", graph: "Graph", rule: "Rule", first: "First", second: "Second", rule_enabled: "RuleEnabled", first_holds: "FirstHolds", second_holds: "SecondHolds", subject_label: "SubjectLabel", object_label: "ObjectLabel", violation_unit: "ViolationUnit", alarm_text: "AlarmText", name: "Name" },
    stored: ["disjoint_check_id", "graph", "rule", "first", "second"],
    compute: (row: any) => computeDisjointChecks(row as DisjointChecksRow),
    calcs: [
      { field: "violation_unit", deps: ["rule_enabled", "first_holds", "second_holds"], run: (tc: any) => calcGuard(tc, disjointChecksFieldTypes, "violation_unit", () => { tc.violation_unit = calcDisjointChecksViolationUnit(tc as DisjointChecksRow); }) },
      { field: "name", deps: ["disjoint_check_id"], run: (tc: any) => calcGuard(tc, disjointChecksFieldTypes, "name", () => { tc.name = calcDisjointChecksName(tc as DisjointChecksRow); }) },
      { field: "alarm_text", deps: ["violation_unit", "subject_label", "object_label"], run: (tc: any) => calcGuard(tc, disjointChecksFieldTypes, "alarm_text", () => { tc.alarm_text = calcDisjointChecksAlarmText(tc as DisjointChecksRow); }) },],
    lookups: [
      { field: "rule_enabled", target: "rules", ret: "is_enabled", key: "rule", match: "rule_id" },
      { field: "first_holds", target: "statements", ret: "holds", key: "first", match: "statement_id" },
      { field: "second_holds", target: "statements", ret: "holds", key: "second", match: "statement_id" },
      { field: "subject_label", target: "statements", ret: "subject_label", key: "first", match: "statement_id" },
      { field: "object_label", target: "statements", ret: "object_label", key: "first", match: "statement_id" },],
    aggregations: [] },
  { name: "Vocabularies", file: "vocabularies", rulebookRows: 4, fields: vocabulariesFieldTypes,
    columns: { vocabulary_id: "VocabularyId", label: "Label", namespace: "Namespace", homepage: "Homepage", sort_order: "SortOrder", name: "Name" },
    stored: ["vocabulary_id", "label", "namespace", "homepage", "sort_order"],
    compute: (row: any) => computeVocabularies(row as VocabulariesRow),
    calcs: [
      { field: "name", deps: ["label"], run: (tc: any) => calcGuard(tc, vocabulariesFieldTypes, "name", () => { tc.name = calcVocabulariesName(tc as VocabulariesRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "VocabularyLinks", file: "vocabulary_links", rulebookRows: 17, fields: vocabularyLinksFieldTypes,
    columns: { vocabulary_link_id: "VocabularyLinkId", thing: "Thing", property: "Property", relation: "Relation", vocabulary: "Vocabulary", local_name: "LocalName", sort_order: "SortOrder", namespace: "Namespace", thing_label: "ThingLabel", property_label: "PropertyLabel", curie: "Curie", term_label: "TermLabel", name: "Name" },
    stored: ["vocabulary_link_id", "thing", "property", "relation", "vocabulary", "local_name", "sort_order"],
    compute: (row: any) => computeVocabularyLinks(row as VocabularyLinksRow),
    calcs: [
      { field: "curie", deps: ["vocabulary", "local_name"], run: (tc: any) => calcGuard(tc, vocabularyLinksFieldTypes, "curie", () => { tc.curie = calcVocabularyLinksCurie(tc as VocabularyLinksRow); }) },
      { field: "term_label", deps: ["thing", "property_label", "thing_label"], run: (tc: any) => calcGuard(tc, vocabularyLinksFieldTypes, "term_label", () => { tc.term_label = calcVocabularyLinksTermLabel(tc as VocabularyLinksRow); }) },
      { field: "name", deps: ["term_label", "relation", "curie"], run: (tc: any) => calcGuard(tc, vocabularyLinksFieldTypes, "name", () => { tc.name = calcVocabularyLinksName(tc as VocabularyLinksRow); }) },],
    lookups: [
      { field: "namespace", target: "vocabularies", ret: "namespace", key: "vocabulary", match: "vocabulary_id" },
      { field: "thing_label", target: "things", ret: "label", key: "thing", match: "thing_id" },
      { field: "property_label", target: "properties", ret: "label", key: "property", match: "property_id" },],
    aggregations: [] },
  { name: "CompetencyQuestions", file: "competency_questions", rulebookRows: 6, fields: competencyQuestionsFieldTypes,
    columns: { competency_question_id: "CompetencyQuestionId", question: "Question", subject: "Subject", property: "Property", object: "Object", expected: "Expected", rules_on: "RulesOn", source: "Source", sort_order: "SortOrder" },
    stored: ["competency_question_id", "question", "subject", "property", "object", "expected", "rules_on", "source", "sort_order"],
    compute: (row: any) => computeCompetencyQuestions(row as CompetencyQuestionsRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "Scenarios", file: "scenarios", rulebookRows: 11, fields: scenariosFieldTypes,
    columns: { scenario_id: "ScenarioId", graph: "Graph", label: "Label", note: "Note", sort_order: "SortOrder", button_group: "ButtonGroup", is_primary: "IsPrimary", fact_baseline: "FactBaseline", layout: "Layout", clears_selection: "ClearsSelection", clears_form_message: "ClearsFormMessage", everyone_leaves: "EveryoneLeaves", picks_default: "PicksDefault", name: "Name", graph_has_facts_to_add: "GraphHasFactsToAdd", is_available: "IsAvailable" },
    stored: ["scenario_id", "graph", "label", "note", "sort_order", "button_group", "is_primary", "fact_baseline", "layout", "clears_selection", "clears_form_message", "everyone_leaves", "picks_default"],
    compute: (row: any) => computeScenarios(row as ScenariosRow),
    calcs: [
      { field: "name", deps: ["label"], run: (tc: any) => calcGuard(tc, scenariosFieldTypes, "name", () => { tc.name = calcScenariosName(tc as ScenariosRow); }) },
      { field: "is_available", deps: ["fact_baseline", "graph_has_facts_to_add"], run: (tc: any) => calcGuard(tc, scenariosFieldTypes, "is_available", () => { tc.is_available = calcScenariosIsAvailable(tc as ScenariosRow); }) },],
    lookups: [
      { field: "graph_has_facts_to_add", target: "graphs", ret: "has_facts_to_add", key: "graph", match: "graph_id" },],
    aggregations: [] },
  { name: "ScenarioFactChanges", file: "scenario_fact_changes", rulebookRows: 6, fields: scenarioFactChangesFieldTypes,
    columns: { scenario_fact_change_id: "ScenarioFactChangeId", scenario: "Scenario", subject: "Subject", property: "Property", object_key: "ObjectKey", action: "Action", adds_to_list: "AddsToList", sort_order: "SortOrder", name: "Name" },
    stored: ["scenario_fact_change_id", "scenario", "subject", "property", "object_key", "action", "adds_to_list", "sort_order"],
    compute: (row: any) => computeScenarioFactChanges(row as ScenarioFactChangesRow),
    calcs: [
      { field: "name", deps: ["scenario_fact_change_id"], run: (tc: any) => calcGuard(tc, scenarioFactChangesFieldTypes, "name", () => { tc.name = calcScenarioFactChangesName(tc as ScenarioFactChangesRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "ScenarioRuleSettings", file: "scenario_rule_settings", rulebookRows: 24, fields: scenarioRuleSettingsFieldTypes,
    columns: { scenario_rule_setting_id: "ScenarioRuleSettingId", scenario: "Scenario", rule: "Rule", is_enabled: "IsEnabled", name: "Name" },
    stored: ["scenario_rule_setting_id", "scenario", "rule", "is_enabled"],
    compute: (row: any) => computeScenarioRuleSettings(row as ScenarioRuleSettingsRow),
    calcs: [
      { field: "name", deps: ["scenario_rule_setting_id"], run: (tc: any) => calcGuard(tc, scenarioRuleSettingsFieldTypes, "name", () => { tc.name = calcScenarioRuleSettingsName(tc as ScenarioRuleSettingsRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "ScenarioPicks", file: "scenario_picks", rulebookRows: 14, fields: scenarioPicksFieldTypes,
    columns: { scenario_pick_id: "ScenarioPickId", scenario: "Scenario", pick_kind: "PickKind", pick: "Pick", is_on: "IsOn", name: "Name" },
    stored: ["scenario_pick_id", "scenario", "pick_kind", "pick", "is_on"],
    compute: (row: any) => computeScenarioPicks(row as ScenarioPicksRow),
    calcs: [
      { field: "name", deps: ["scenario_pick_id"], run: (tc: any) => calcGuard(tc, scenarioPicksFieldTypes, "name", () => { tc.name = calcScenarioPicksName(tc as ScenarioPicksRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "ScenarioDepartures", file: "scenario_departures", rulebookRows: 1, fields: scenarioDeparturesFieldTypes,
    columns: { scenario_departure_id: "ScenarioDepartureId", scenario: "Scenario", thing: "Thing", name: "Name" },
    stored: ["scenario_departure_id", "scenario", "thing"],
    compute: (row: any) => computeScenarioDepartures(row as ScenarioDeparturesRow),
    calcs: [
      { field: "name", deps: ["scenario_departure_id"], run: (tc: any) => calcGuard(tc, scenarioDeparturesFieldTypes, "name", () => { tc.name = calcScenarioDeparturesName(tc as ScenarioDeparturesRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "NodeLayouts", file: "node_layouts", rulebookRows: 28, fields: nodeLayoutsFieldTypes,
    columns: { node_layout_id: "NodeLayoutId", layout: "Layout", node_key: "NodeKey", x: "X", y: "Y", name: "Name" },
    stored: ["node_layout_id", "layout", "node_key", "x", "y"],
    compute: (row: any) => computeNodeLayouts(row as NodeLayoutsRow),
    calcs: [
      { field: "name", deps: ["node_layout_id"], run: (tc: any) => calcGuard(tc, nodeLayoutsFieldTypes, "name", () => { tc.name = calcNodeLayoutsName(tc as NodeLayoutsRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "LayoutSlots", file: "layout_slots", rulebookRows: 8, fields: layoutSlotsFieldTypes,
    columns: { layout_slot_id: "LayoutSlotId", sort_order: "SortOrder", x: "X", y: "Y", name: "Name" },
    stored: ["layout_slot_id", "sort_order", "x", "y"],
    compute: (row: any) => computeLayoutSlots(row as LayoutSlotsRow),
    calcs: [
      { field: "name", deps: ["layout_slot_id"], run: (tc: any) => calcGuard(tc, layoutSlotsFieldTypes, "name", () => { tc.name = calcLayoutSlotsName(tc as LayoutSlotsRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "PageTexts", file: "page_texts", rulebookRows: 606, fields: pageTextsFieldTypes,
    columns: { page_text_id: "PageTextId", text: "Text", name: "Name" },
    stored: ["page_text_id", "text"],
    compute: (row: any) => computePageTexts(row as PageTextsRow),
    calcs: [
      { field: "name", deps: ["page_text_id"], run: (tc: any) => calcGuard(tc, pageTextsFieldTypes, "name", () => { tc.name = calcPageTextsName(tc as PageTextsRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "Engines", file: "engines", rulebookRows: 3, fields: enginesFieldTypes,
    columns: { engine_id: "EngineId", label: "Label", substrate: "Substrate", is_default: "IsDefault", description: "Description", sort_order: "SortOrder", name: "Name" },
    stored: ["engine_id", "label", "substrate", "is_default", "description", "sort_order"],
    compute: (row: any) => computeEngines(row as EnginesRow),
    calcs: [
      { field: "name", deps: ["label"], run: (tc: any) => calcGuard(tc, enginesFieldTypes, "name", () => { tc.name = calcEnginesName(tc as EnginesRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "RulebookTools", file: "rulebook_tools", rulebookRows: 28, fields: rulebookToolsFieldTypes,
    columns: { rulebook_tool_id: "RulebookToolId", label: "Label", adds: "Adds", href: "Href", link_text: "LinkText", sort_order: "SortOrder", form: "Form", name: "Name" },
    stored: ["rulebook_tool_id", "label", "adds", "href", "link_text", "sort_order", "form"],
    compute: (row: any) => computeRulebookTools(row as RulebookToolsRow),
    calcs: [
      { field: "name", deps: ["label"], run: (tc: any) => calcGuard(tc, rulebookToolsFieldTypes, "name", () => { tc.name = calcRulebookToolsName(tc as RulebookToolsRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "Stops", file: "stops", rulebookRows: 10, fields: stopsFieldTypes,
    columns: { stop_id: "StopId", number: "Number", label: "Label", chip_label: "ChipLabel", shows: "Shows", adds: "Adds", editor_path: "EditorPath", form: "Form", file_kind: "FileKind", opens_alone: "OpensAlone", name: "Name" },
    stored: ["stop_id", "number", "label", "chip_label", "shows", "adds", "editor_path", "form", "file_kind", "opens_alone"],
    compute: (row: any) => computeStops(row as StopsRow),
    calcs: [
      { field: "name", deps: ["label"], run: (tc: any) => calcGuard(tc, stopsFieldTypes, "name", () => { tc.name = calcStopsName(tc as StopsRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "RulebookVersions", file: "rulebook_versions", rulebookRows: 0, fields: rulebookVersionsFieldTypes,
    columns: { rulebook_version_id: "RulebookVersionId", number: "Number", version_name: "VersionName", hash: "Hash", saved_at: "SavedAt", base_number: "BaseNumber", engine: "Engine", town: "Town", is_template: "IsTemplate", set_aside_at: "SetAsideAt", rows_json: "RowsJson", name: "Name" },
    stored: ["rulebook_version_id", "number", "version_name", "hash", "saved_at", "base_number", "engine", "town", "is_template", "set_aside_at", "rows_json"],
    compute: (row: any) => computeRulebookVersions(row as RulebookVersionsRow),
    calcs: [
      { field: "name", deps: ["number"], run: (tc: any) => calcGuard(tc, rulebookVersionsFieldTypes, "name", () => { tc.name = calcRulebookVersionsName(tc as RulebookVersionsRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "RulebookEdits", file: "rulebook_edits", rulebookRows: 0, fields: rulebookEditsFieldTypes,
    columns: { rulebook_edit_id: "RulebookEditId", baseline: "Baseline", change_number: "ChangeNumber", step_in_change: "StepInChange", table_name: "TableName", row_key: "RowKey", before_json: "BeforeJson", after_json: "AfterJson", row_index: "RowIndex", is_undone: "IsUndone", edited_at: "EditedAt", name: "Name" },
    stored: ["rulebook_edit_id", "baseline", "change_number", "step_in_change", "table_name", "row_key", "before_json", "after_json", "row_index", "is_undone", "edited_at"],
    compute: (row: any) => computeRulebookEdits(row as RulebookEditsRow),
    calcs: [
      { field: "name", deps: ["table_name", "row_key"], run: (tc: any) => calcGuard(tc, rulebookEditsFieldTypes, "name", () => { tc.name = calcRulebookEditsName(tc as RulebookEditsRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "ERBTables", file: "erb_tables", rulebookRows: 0, fields: eRBTablesFieldTypes,
    columns: { erb_table_id: "ERBTableId", table_name: "TableName", description: "Description", is_meta_table: "IsMetaTable", is_tenant_scoped: "IsTenantScoped", tenant_parent_table: "TenantParentTable", tenant_parent_field: "TenantParentField", sort_order: "SortOrder" },
    stored: ["erb_table_id", "table_name", "description", "is_meta_table", "is_tenant_scoped", "tenant_parent_table", "tenant_parent_field", "sort_order"],
    compute: (row: any) => computeERBTables(row as ERBTablesRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBFields", file: "erb_fields", rulebookRows: 0, fields: eRBFieldsFieldTypes,
    columns: { erb_field_id: "ERBFieldId", erb_table: "ERBTable", field_name: "FieldName", field_type: "FieldType", datatype: "Datatype", is_primary_key: "IsPrimaryKey", description: "Description" },
    stored: ["erb_field_id", "erb_table", "field_name", "field_type", "datatype", "is_primary_key", "description"],
    compute: (row: any) => computeERBFields(row as ERBFieldsRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBRoles", file: "erb_roles", rulebookRows: 4, fields: eRBRolesFieldTypes,
    columns: { erb_role_id: "ERBRoleId", title: "Title", description: "Description", default_crud: "DefaultCRUD", default_row_filter: "DefaultRowFilter", is_admin_equivalent: "IsAdminEquivalent", is_tenant_exempt: "IsTenantExempt", sort_order: "SortOrder" },
    stored: ["erb_role_id", "title", "description", "default_crud", "default_row_filter", "is_admin_equivalent", "is_tenant_exempt", "sort_order"],
    compute: (row: any) => computeERBRoles(row as ERBRolesRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBUsers", file: "erb_users", rulebookRows: 1, fields: eRBUsersFieldTypes,
    columns: { erb_user_id: "ERBUserId", email_address: "EmailAddress", display_name: "DisplayName", erb_role: "ERBRole", external_user_id: "ExternalUserId", is_active: "IsActive" },
    stored: ["erb_user_id", "email_address", "display_name", "erb_role", "external_user_id", "is_active"],
    compute: (row: any) => computeERBUsers(row as ERBUsersRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBRoleTablePermissions", file: "erb_role_table_permissions", rulebookRows: 0, fields: eRBRoleTablePermissionsFieldTypes,
    columns: { erb_role_table_permission_id: "ERBRoleTablePermissionId", erb_role: "ERBRole", erb_table: "ERBTable", crud: "CRUD", row_filter: "RowFilter" },
    stored: ["erb_role_table_permission_id", "erb_role", "erb_table", "crud", "row_filter"],
    compute: (row: any) => computeERBRoleTablePermissions(row as ERBRoleTablePermissionsRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBRoleFieldPermissions", file: "erb_role_field_permissions", rulebookRows: 0, fields: eRBRoleFieldPermissionsFieldTypes,
    columns: { erb_role_field_permission_id: "ERBRoleFieldPermissionId", erb_role: "ERBRole", erb_field: "ERBField", crud: "CRUD" },
    stored: ["erb_role_field_permission_id", "erb_role", "erb_field", "crud"],
    compute: (row: any) => computeERBRoleFieldPermissions(row as ERBRoleFieldPermissionsRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBContextVariables", file: "erb_context_variables", rulebookRows: 3, fields: eRBContextVariablesFieldTypes,
    columns: { erb_context_variable_id: "ERBContextVariableId", datatype: "Datatype", source: "Source", claim_path: "ClaimPath", resolver_sql: "ResolverSql", description: "Description" },
    stored: ["erb_context_variable_id", "datatype", "source", "claim_path", "resolver_sql", "description"],
    compute: (row: any) => computeERBContextVariables(row as ERBContextVariablesRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBPackages", file: "erb_packages", rulebookRows: 0, fields: eRBPackagesFieldTypes,
    columns: { erb_package_id: "ERBPackageId", title: "Title", description: "Description", primary_phase: "PrimaryPhase", sort_order: "SortOrder" },
    stored: ["erb_package_id", "title", "description", "primary_phase", "sort_order"],
    compute: (row: any) => computeERBPackages(row as ERBPackagesRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBEpics", file: "erb_epics", rulebookRows: 7, fields: eRBEpicsFieldTypes,
    columns: { erb_epic_id: "ERBEpicId", title: "Title", description: "Description", price_adjustment: "PriceAdjustment", single_package: "SinglePackage", image_url: "ImageUrl", erb_package: "ERBPackage", sort_order: "SortOrder" },
    stored: ["erb_epic_id", "title", "description", "price_adjustment", "single_package", "image_url", "erb_package", "sort_order"],
    compute: (row: any) => computeERBEpics(row as ERBEpicsRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBFeatures", file: "erb_features", rulebookRows: 0, fields: eRBFeaturesFieldTypes,
    columns: { erb_feature_id: "ERBFeatureId", title: "Title", erb_epic: "ERBEpic", erb_package: "ERBPackage", sort_order: "SortOrder" },
    stored: ["erb_feature_id", "title", "erb_epic", "erb_package", "sort_order"],
    compute: (row: any) => computeERBFeatures(row as ERBFeaturesRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBEffortClasses", file: "erb_effort_classes", rulebookRows: 3, fields: eRBEffortClassesFieldTypes,
    columns: { erb_effort_class_id: "ERBEffortClassId", title: "Title", complexity_weight: "ComplexityWeight", sort_order: "SortOrder" },
    stored: ["erb_effort_class_id", "title", "complexity_weight", "sort_order"],
    compute: (row: any) => computeERBEffortClasses(row as ERBEffortClassesRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBDeliveryDisciplines", file: "erb_delivery_disciplines", rulebookRows: 2, fields: eRBDeliveryDisciplinesFieldTypes,
    columns: { erb_delivery_discipline_id: "ERBDeliveryDisciplineId", title: "Title", share_percent: "SharePercent", description: "Description", client_visible: "ClientVisible", sort_order: "SortOrder" },
    stored: ["erb_delivery_discipline_id", "title", "share_percent", "description", "client_visible", "sort_order"],
    compute: (row: any) => computeERBDeliveryDisciplines(row as ERBDeliveryDisciplinesRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBBuildPhases", file: "erb_build_phases", rulebookRows: 1, fields: eRBBuildPhasesFieldTypes,
    columns: { erb_build_phase_id: "ERBBuildPhaseId", phase_number: "PhaseNumber", title: "Title", description: "Description", price_adjustment: "PriceAdjustment", single_package: "SinglePackage", image_url: "ImageUrl", quoted_price: "QuotedPrice", duration_months: "DurationMonths", phase_kind: "PhaseKind", is_current_bid: "IsCurrentBid" },
    stored: ["erb_build_phase_id", "phase_number", "title", "description", "price_adjustment", "single_package", "image_url", "quoted_price", "duration_months", "phase_kind", "is_current_bid"],
    compute: (row: any) => computeERBBuildPhases(row as ERBBuildPhasesRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBUserStories", file: "erb_user_stories", rulebookRows: 32, fields: eRBUserStoriesFieldTypes,
    columns: { erb_user_story_id: "ERBUserStoryId", req_id: "ReqId", story_text: "StoryText", short_title: "ShortTitle", description: "Description", image_url: "ImageUrl", erb_build_phase: "ERBBuildPhase", erb_epic: "ERBEpic", erb_feature: "ERBFeature", erb_effort_class: "ERBEffortClass", depends_on_story: "DependsOnStory", needs_new_rulebook_modelling: "NeedsNewRulebookModelling", spike_coverage_percent: "SpikeCoveragePercent", rulebook_gap_note: "RulebookGapNote", roadblock: "Roadblock", is_in_scope: "IsInScope", erb_role: "ERBRole", price: "Price", priority: "Priority", is_offered: "IsOffered", is_included_by_default: "IsIncludedByDefault", is_required: "IsRequired" },
    stored: ["erb_user_story_id", "req_id", "story_text", "short_title", "description", "image_url", "erb_build_phase", "erb_epic", "erb_feature", "erb_effort_class", "depends_on_story", "needs_new_rulebook_modelling", "spike_coverage_percent", "rulebook_gap_note", "roadblock", "is_in_scope", "erb_role", "price", "priority", "is_offered", "is_included_by_default", "is_required"],
    compute: (row: any) => computeERBUserStories(row as ERBUserStoriesRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBAcceptanceCriteria", file: "erb_acceptance_criteria", rulebookRows: 83, fields: eRBAcceptanceCriteriaFieldTypes,
    columns: { erb_acceptance_criterion_id: "ERBAcceptanceCriterionId", erb_user_story: "ERBUserStory", criterion: "Criterion", sort_order: "SortOrder", depends_on_criterion: "DependsOnCriterion", is_accepted: "IsAccepted", accepted_at: "AcceptedAt", accepted_by: "AcceptedBy" },
    stored: ["erb_acceptance_criterion_id", "erb_user_story", "criterion", "sort_order", "depends_on_criterion", "is_accepted", "accepted_at", "accepted_by"],
    compute: (row: any) => computeERBAcceptanceCriteria(row as ERBAcceptanceCriteriaRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBProposalSections", file: "erb_proposal_sections", rulebookRows: 2, fields: eRBProposalSectionsFieldTypes,
    columns: { erb_proposal_section_id: "ERBProposalSectionId", section_key: "SectionKey", title: "Title", body: "Body", mode: "Mode", sort_order: "SortOrder", client_visible: "ClientVisible" },
    stored: ["erb_proposal_section_id", "section_key", "title", "body", "mode", "sort_order", "client_visible"],
    compute: (row: any) => computeERBProposalSections(row as ERBProposalSectionsRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBStatusSnapshots", file: "erb_status_snapshots", rulebookRows: 0, fields: eRBStatusSnapshotsFieldTypes,
    columns: { erb_status_snapshot_id: "ERBStatusSnapshotId", taken_at: "TakenAt", erb_build_phase: "ERBBuildPhase", stories_in_scope: "StoriesInScope", criteria_total: "CriteriaTotal", criteria_accepted: "CriteriaAccepted", units_total: "UnitsTotal", units_accepted: "UnitsAccepted", accepted_percent: "AcceptedPercent", note: "Note" },
    stored: ["erb_status_snapshot_id", "taken_at", "erb_build_phase", "stories_in_scope", "criteria_total", "criteria_accepted", "units_total", "units_accepted", "accepted_percent", "note"],
    compute: (row: any) => computeERBStatusSnapshots(row as ERBStatusSnapshotsRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBStoryDependencies", file: "erb_story_dependencies", rulebookRows: 3, fields: eRBStoryDependenciesFieldTypes,
    columns: { erb_story_dependency_id: "ERBStoryDependencyId", erb_user_story: "ERBUserStory", depends_on_story: "DependsOnStory", note: "Note" },
    stored: ["erb_story_dependency_id", "erb_user_story", "depends_on_story", "note"],
    compute: (row: any) => computeERBStoryDependencies(row as ERBStoryDependenciesRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBProposalLines", file: "erb_proposal_lines", rulebookRows: 0, fields: eRBProposalLinesFieldTypes,
    columns: { erb_proposal_line_id: "ERBProposalLineId", title: "Title", description: "Description", kind: "Kind", basis: "Basis", amount: "Amount", percent: "Percent", hours: "Hours", hourly_rate: "HourlyRate", recurrence: "Recurrence", yearly_amount: "YearlyAmount", is_optional: "IsOptional", is_included_by_default: "IsIncludedByDefault", is_estimate: "IsEstimate", line_group: "LineGroup", sort_order: "SortOrder" },
    stored: ["erb_proposal_line_id", "title", "description", "kind", "basis", "amount", "percent", "hours", "hourly_rate", "recurrence", "yearly_amount", "is_optional", "is_included_by_default", "is_estimate", "line_group", "sort_order"],
    compute: (row: any) => computeERBProposalLines(row as ERBProposalLinesRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBDiscountTiers", file: "erb_discount_tiers", rulebookRows: 0, fields: eRBDiscountTiersFieldTypes,
    columns: { erb_discount_tier_id: "ERBDiscountTierId", title: "Title", minimum_amount: "MinimumAmount", percent: "Percent", sort_order: "SortOrder" },
    stored: ["erb_discount_tier_id", "title", "minimum_amount", "percent", "sort_order"],
    compute: (row: any) => computeERBDiscountTiers(row as ERBDiscountTiersRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "AppUsers", file: "app_users", rulebookRows: 3, fields: appUsersFieldTypes,
    columns: { app_user_id: "AppUserId", email_address: "EmailAddress", display_name: "DisplayName", app_role: "AppRole", is_active: "IsActive", name: "Name" },
    stored: ["app_user_id", "email_address", "display_name", "app_role", "is_active"],
    compute: (row: any) => computeAppUsers(row as AppUsersRow),
    calcs: [
      { field: "name", deps: ["display_name"], run: (tc: any) => calcGuard(tc, appUsersFieldTypes, "name", () => { tc.name = calcAppUsersName(tc as AppUsersRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "AppRoles", file: "app_roles", rulebookRows: 2, fields: appRolesFieldTypes,
    columns: { app_role_id: "AppRoleId", title: "Title", description: "Description", name: "Name" },
    stored: ["app_role_id", "title", "description"],
    compute: (row: any) => computeAppRoles(row as AppRolesRow),
    calcs: [
      { field: "name", deps: ["title"], run: (tc: any) => calcGuard(tc, appRolesFieldTypes, "name", () => { tc.name = calcAppRolesName(tc as AppRolesRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "ERBCustomizations", file: "erb_customizations", rulebookRows: 2, fields: eRBCustomizationsFieldTypes,
    columns: { erb_customization_id: "ERBCustomizationId", name: "Name", customization_type: "CustomizationType", sql_code: "SQLCode", sql_target: "SQLTarget" },
    stored: ["erb_customization_id", "name", "customization_type", "sql_code", "sql_target"],
    compute: (row: any) => computeERBCustomizations(row as ERBCustomizationsRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "Towns", file: "towns", rulebookRows: 0, fields: townsFieldTypes,
    columns: { town_id: "TownId", name: "Name", label: "Label", app_user: "AppUser", created_at: "CreatedAt", started_from: "StartedFrom" },
    stored: ["town_id", "label", "app_user", "created_at", "started_from"],
    compute: (row: any) => computeTowns(row as TownsRow),
    calcs: [
      { field: "name", deps: ["label"], run: (tc: any) => calcGuard(tc, townsFieldTypes, "name", () => { tc.name = calcTownsName(tc as TownsRow); }) },],
    lookups: [],
    aggregations: [] },
];

/** Materializes each vw_<entity>_closure view aggregations read. */
export const erbClosures: ClosureSpec[] = [
];

/**
 * Computes every field of every table from the stored (raw and relationship)
 * values given, keyed by the rulebook's own table and field names, and returns
 * every table the same way. Call it again whenever a row changes: a change of
 * data is a new call, never a new SDK. The conformance runner (main.ts) runs
 * the same computation over files. Throws ErbError naming what it cannot do.
 */
export function evaluate(rows: Record<string, Array<Record<string, unknown>>>): Record<string, Array<Record<string, unknown>>> {
  return erbEvaluate(erbTables, erbClosures, calculatedFieldCount, rows);
}
