// ERB SDK (GENERATED - DO NOT EDIT)
// ===================================
// Generated from: effortless-rulebook/south-park-ontology-in-sdlaf-rulebook.json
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
// REASONING TABLE
// The one world the rules reason over, and the switch of each rule: her five, and the two this rebuild added (Subproperty and Transitive). Every table links here, so each rule's switch is one lookup away from the field it gates, and every count of the world rolls up to this row.
// =============================================================================

/** A row in the Reasoning table. */
export interface ReasoningRow {
  /** Key of the world. */
  reasoning_id: string;
  /** The world's name. */
  name: string | null;
  /** The name the page shows. */
  label: string;
  /** A setting of the town: a school with at least this many students is a big school. */
  big_school_min_size: number;
  /** A switch of the pages, never of the town: whether the pages show the class Big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version. */
  big_school_is_on: boolean;
  /** A switch of the pages, never of the town: whether the pages show the class At a big school (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version. */
  big_school_student_is_on: boolean;
  /** A switch of the pages, never of the town: whether the pages show the class Empty building (the town computes it from the facts either way: a school with enough students is a big school whatever this says). Part of every version. */
  empty_building_is_on: boolean;
  /** Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says. */
  street_friends_play_is_on: boolean;
  /** Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says. */
  street_juggler_is_on: boolean;
  /** Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says. */
  street_sibling_fights_is_on: boolean;
  /** Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says. */
  street_favorite_color_is_on: boolean;
  /** Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says. */
  street_address_is_on: boolean;
  /** Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says. */
  street_student_cap_is_on: boolean;
  /** Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says. */
  street_go_to_school_is_on: boolean;
  /** Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says. */
  street_big_school_is_on: boolean;
  /** Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says. */
  street_school_bus_is_on: boolean;
  /** Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says. */
  street_empty_school_is_on: boolean;
  /** How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version. */
  street_speed: number;
  /** Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the ontology's Graphs row field of the same name, so it is part of a version. */
  street_note_is_closed: boolean;
  /** Her Inverse rule: a parenthood stated from one end is also true from the other. */
  inverse_is_on: boolean;
  /** Her Symmetric rule: a marriage or a friendship is true for both people. */
  symmetric_is_on: boolean;
  /** Her Property chain rule: a parent of a parent is a grandparent. */
  chain_is_on: boolean;
  /** Her Domain and range rule, as this rebuild tells it: who attends, or has a grade level or a role, is a Student (her explainer concludes Person there); the place attended is a School. */
  domain_range_is_on: boolean;
  /** Her Disjoint rule: nobody is both the parent and the spouse of the same person. */
  disjoint_is_on: boolean;
  /** The Subproperty rule, which this rebuild added: a parent is also an ancestor (isParentOf is a subproperty of isAncestorOf). */
  subproperty_is_on: boolean;
  /** The Transitive rule, which this rebuild added: an ancestor of an ancestor is an ancestor (isAncestorOf is transitive). */
  transitive_is_on: boolean;
  /** The Subclass rule, which this rebuild added: a member of a class is a member of the class it is a kind of (a Student is a Person). */
  subclass_is_on: boolean;
  /** Individuals known to be a Person, asserted or concluded. */
  count_of_people: number | null;
  /** Individuals known to be a School, asserted or concluded. */
  count_of_schools: number | null;
  /** Stated isParentOf facts. */
  count_of_stated_parent_of: number | null;
  /** Stated isChildOf facts. */
  count_of_stated_child_of: number | null;
  /** Stated isSpouseOf facts. */
  count_of_stated_marriages: number | null;
  /** Stated isFriendOf facts. */
  count_of_stated_friendships: number | null;
  /** Stated attends facts. */
  count_of_stated_enrollments: number | null;
  /** Facts stated on an individual's own row: its asserted classes and its age. */
  count_of_stated_individual_facts: number | null;
  /** Grade levels in effect (one per individual). */
  count_of_current_grade_levels: number | null;
  /** Roles in effect (one per individual). */
  count_of_current_roles: number | null;
  /** Stated facts this model has no table or column for. */
  count_of_other_facts: number | null;
  /** Ancestor facts somebody stated outright. */
  count_of_stated_ancestries: number | null;
  /** Every stated fact in effect: what her page counts as stated. */
  count_of_stated_facts: number | null;
  /** isChildOf facts the Inverse rule concludes. */
  count_of_child_of_conclusions: number | null;
  /** isParentOf facts the Inverse rule concludes. */
  count_of_parent_of_conclusions: number | null;
  /** isSpouseOf facts the Symmetric rule concludes. */
  count_of_mirrored_marriages: number | null;
  /** isFriendOf facts the Symmetric rule concludes. */
  count_of_mirrored_friendships: number | null;
  /** Facts about her other properties that the Symmetric rule concludes. */
  count_of_mirrored_other_facts: number | null;
  /** isGrandparentOf facts the Property chain rule concludes, each pair once. */
  count_of_grandparent_conclusions: number | null;
  /** Individuals concluded (not asserted) to be a Person: by the Subclass rule, from being a Student. */
  count_of_person_conclusions: number | null;
  /** Individuals concluded (not asserted) to be a Student: by the Domain and range rule. */
  count_of_student_conclusions: number | null;
  /** Individuals concluded (not asserted) to be a School. */
  count_of_school_conclusions: number | null;
  /** Ancestors the Subproperty rule concludes: a parent, whom nobody stated to be an ancestor. */
  count_of_ancestors_from_parenthoods: number | null;
  /** Ancestors the Transitive rule concludes: an ancestor of an ancestor. */
  count_of_ancestors_through_others: number | null;
  /** Every fact the rules conclude that nobody stated. */
  count_of_conclusions: number | null;
  /** Parenthoods the Disjoint rule objects to. */
  count_of_contradictions: number | null;
  /** Individuals that are both a person and a school. */
  count_of_person_schools: number | null;
  /** What the ontology's own axioms forbid and the rows state anyway: self links, parenthoods both ways, a person that is a school. Her explainer refuses a self link without a word; here it is counted. */
  count_of_axiom_violations: number | null;
  /** Friendships of someone with themselves. */
  count_of_self_friendships: number | null;
  /** Marriages of someone with themselves. */
  count_of_self_marriages: number | null;
  /** Parenthoods that run both ways between two people. */
  count_of_reversed_parenthoods: number | null;
  /** Parenthoods of someone with themselves. */
  count_of_self_parenthoods: number | null;
  /** How many big schools the town has. */
  count_of_big_schools: number | null;
  /** No contradiction of her disjoint rule, and nothing the ontology's axioms forbid. */
  is_consistent: boolean | null;
  /** Ancestors the Transitive rule concludes and three rounds did not reach (a line of more than 8 links). */
  count_of_pending_ancestries: number | null;
  /** 1 when isGrandparentOf is in the town's ontology. */
  count_of_defined_grandparent: number | null;
  /** isGrandparentOf is in the town's ontology: switched off, the Property chain concludes no grandparent. */
  grandparent_is_defined: boolean | null;
  /** 1 when isAncestorOf is in the town's ontology. */
  count_of_defined_ancestor: number | null;
  /** isAncestorOf is in the town's ontology: switched off, the Subproperty rule concludes no ancestor (and so Transitive none either). */
  ancestor_is_defined: boolean | null;
  /** True when nothing is left to conclude: no two ancestries that hold meet without the ancestry they make up holding too. */
  is_complete: boolean | null;
  /** The whole world in one line. */
  summary: string | null;
  _erb_errors?: Record<string, string>;
}

const reasoningFieldTypes: Record<string, FieldType> = {
  reasoning_id: "string",
  name: "*string",
  label: "string",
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
  inverse_is_on: "bool",
  symmetric_is_on: "bool",
  chain_is_on: "bool",
  domain_range_is_on: "bool",
  disjoint_is_on: "bool",
  subproperty_is_on: "bool",
  transitive_is_on: "bool",
  subclass_is_on: "bool",
  count_of_people: "*int",
  count_of_schools: "*int",
  count_of_stated_parent_of: "*int",
  count_of_stated_child_of: "*int",
  count_of_stated_marriages: "*int",
  count_of_stated_friendships: "*int",
  count_of_stated_enrollments: "*int",
  count_of_stated_individual_facts: "*int",
  count_of_current_grade_levels: "*int",
  count_of_current_roles: "*int",
  count_of_other_facts: "*int",
  count_of_stated_ancestries: "*int",
  count_of_stated_facts: "*int",
  count_of_child_of_conclusions: "*int",
  count_of_parent_of_conclusions: "*int",
  count_of_mirrored_marriages: "*int",
  count_of_mirrored_friendships: "*int",
  count_of_mirrored_other_facts: "*int",
  count_of_grandparent_conclusions: "*int",
  count_of_person_conclusions: "*int",
  count_of_student_conclusions: "*int",
  count_of_school_conclusions: "*int",
  count_of_ancestors_from_parenthoods: "*int",
  count_of_ancestors_through_others: "*int",
  count_of_conclusions: "*int",
  count_of_contradictions: "*int",
  count_of_person_schools: "*int",
  count_of_axiom_violations: "*int",
  count_of_self_friendships: "*int",
  count_of_self_marriages: "*int",
  count_of_reversed_parenthoods: "*int",
  count_of_self_parenthoods: "*int",
  count_of_big_schools: "*int",
  is_consistent: "*bool",
  count_of_pending_ancestries: "*int",
  count_of_defined_grandparent: "*int",
  grandparent_is_defined: "*bool",
  count_of_defined_ancestor: "*int",
  ancestor_is_defined: "*bool",
  is_complete: "*bool",
  summary: "*string",
};

/** Computes the Name calculated field.
 *  The world's name.
 *  Formula: ={{Label}} */
export function calcReasoningName(tc: ReasoningRow): string | null {
  return toStringPtr(vStrPlain(tc.label));
}

/** Computes the CountOfStatedFacts calculated field.
 *  Every stated fact in effect: what her page counts as stated.
 *  Formula: ={{CountOfStatedParentOf}} + {{CountOfStatedChildOf}} + {{CountOfStatedMarriages}} + {{CountOfStatedFriendships}} + {{CountOfStatedEnrollments}} + {{CountOfStatedAncestries}} + {{CountOfStatedIndividualFacts}} + {{CountOfCurrentGradeLevels}} + {{CountOfCurrentRoles}} + {{CountOfOtherFacts}} */
export function calcReasoningCountOfStatedFacts(tc: ReasoningRow): number | null {
  return toIntPtr(erbInteger(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(vInt(tc.count_of_stated_parent_of), vInt(tc.count_of_stated_child_of)), vInt(tc.count_of_stated_marriages)), vInt(tc.count_of_stated_friendships)), vInt(tc.count_of_stated_enrollments)), vInt(tc.count_of_stated_ancestries)), vInt(tc.count_of_stated_individual_facts)), vInt(tc.count_of_current_grade_levels)), vInt(tc.count_of_current_roles)), vInt(tc.count_of_other_facts))));
}

/** Computes the CountOfConclusions calculated field.
 *  Every fact the rules conclude that nobody stated.
 *  Formula: ={{CountOfChildOfConclusions}} + {{CountOfParentOfConclusions}} + {{CountOfMirroredMarriages}} + {{CountOfMirroredFriendships}} + {{CountOfGrandparentConclusions}} + {{CountOfAncestorsFromParenthoods}} + {{CountOfAncestorsThroughOthers}} + {{CountOfPersonConclusions}} + {{CountOfStudentConclusions}} + {{CountOfSchoolConclusions}} + {{CountOfMirroredOtherFacts}} */
export function calcReasoningCountOfConclusions(tc: ReasoningRow): number | null {
  return toIntPtr(erbInteger(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(vInt(tc.count_of_child_of_conclusions), vInt(tc.count_of_parent_of_conclusions)), vInt(tc.count_of_mirrored_marriages)), vInt(tc.count_of_mirrored_friendships)), vInt(tc.count_of_grandparent_conclusions)), vInt(tc.count_of_ancestors_from_parenthoods)), vInt(tc.count_of_ancestors_through_others)), vInt(tc.count_of_person_conclusions)), vInt(tc.count_of_student_conclusions)), vInt(tc.count_of_school_conclusions)), vInt(tc.count_of_mirrored_other_facts))));
}

/** Computes the CountOfAxiomViolations calculated field.
 *  What the ontology's own axioms forbid and the rows state anyway: self links, parenthoods both ways, a person that is a school. Her explainer refuses a self link without a word; here it is counted.
 *  Formula: ={{CountOfSelfParenthoods}} + {{CountOfReversedParenthoods}} + {{CountOfSelfMarriages}} + {{CountOfSelfFriendships}} + {{CountOfPersonSchools}} */
export function calcReasoningCountOfAxiomViolations(tc: ReasoningRow): number | null {
  return toIntPtr(erbInteger(erbAdd(erbAdd(erbAdd(erbAdd(vInt(tc.count_of_self_parenthoods), vInt(tc.count_of_reversed_parenthoods)), vInt(tc.count_of_self_marriages)), vInt(tc.count_of_self_friendships)), vInt(tc.count_of_person_schools))));
}

/** Computes the IsConsistent calculated field.
 *  No contradiction of her disjoint rule, and nothing the ontology's axioms forbid.
 *  Formula: =AND({{CountOfContradictions}} = 0, {{CountOfAxiomViolations}} = 0) */
export function calcReasoningIsConsistent(tc: ReasoningRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(erbEq(vInt(tc.count_of_contradictions), vI(0))), erbBool3(erbEq(vInt(tc.count_of_axiom_violations), vI(0)))));
}

/** Computes the GrandparentIsDefined calculated field.
 *  isGrandparentOf is in the town's ontology: switched off, the Property chain concludes no grandparent.
 *  Formula: ={{CountOfDefinedGrandparent}} > 0 */
export function calcReasoningGrandparentIsDefined(tc: ReasoningRow): boolean | null {
  return toBoolPtr(erbCmp(vInt(tc.count_of_defined_grandparent), ">", vI(0)));
}

/** Computes the AncestorIsDefined calculated field.
 *  isAncestorOf is in the town's ontology: switched off, the Subproperty rule concludes no ancestor (and so Transitive none either).
 *  Formula: ={{CountOfDefinedAncestor}} > 0 */
export function calcReasoningAncestorIsDefined(tc: ReasoningRow): boolean | null {
  return toBoolPtr(erbCmp(vInt(tc.count_of_defined_ancestor), ">", vI(0)));
}

/** Computes the IsComplete calculated field.
 *  True when nothing is left to conclude: no two ancestries that hold meet without the ancestry they make up holding too.
 *  Formula: ={{CountOfPendingAncestries}} = 0 */
export function calcReasoningIsComplete(tc: ReasoningRow): boolean | null {
  return toBoolPtr(erbEq(vInt(tc.count_of_pending_ancestries), vI(0)));
}

/** Computes the Summary calculated field.
 *  The whole world in one line.
 *  Formula: =CONCAT({{CountOfStatedFacts}}, " stated facts, ", {{CountOfConclusions}}, " conclusions, ", {{CountOfContradictions}}, " contradictions") */
export function calcReasoningSummary(tc: ReasoningRow): string | null {
  return toStringPtr(erbConcat(erbText(vInt(tc.count_of_stated_facts)), vS(" stated facts, "), erbText(vInt(tc.count_of_conclusions)), vS(" conclusions, "), erbText(vInt(tc.count_of_contradictions)), vS(" contradictions")));
}

/** Computes every calculated field of the row in dependency order. */
export function computeReasoning(tc: ReasoningRow): ReasoningRow {
  // Level 1
  calcGuard(tc, reasoningFieldTypes, "name", () => { tc.name = calcReasoningName(tc); });
  calcGuard(tc, reasoningFieldTypes, "count_of_stated_facts", () => { tc.count_of_stated_facts = calcReasoningCountOfStatedFacts(tc); });
  calcGuard(tc, reasoningFieldTypes, "count_of_conclusions", () => { tc.count_of_conclusions = calcReasoningCountOfConclusions(tc); });
  calcGuard(tc, reasoningFieldTypes, "count_of_axiom_violations", () => { tc.count_of_axiom_violations = calcReasoningCountOfAxiomViolations(tc); });
  calcGuard(tc, reasoningFieldTypes, "grandparent_is_defined", () => { tc.grandparent_is_defined = calcReasoningGrandparentIsDefined(tc); });
  calcGuard(tc, reasoningFieldTypes, "ancestor_is_defined", () => { tc.ancestor_is_defined = calcReasoningAncestorIsDefined(tc); });
  calcGuard(tc, reasoningFieldTypes, "is_complete", () => { tc.is_complete = calcReasoningIsComplete(tc); });
  // Level 2
  calcGuard(tc, reasoningFieldTypes, "is_consistent", () => { tc.is_consistent = calcReasoningIsConsistent(tc); });
  calcGuard(tc, reasoningFieldTypes, "summary", () => { tc.summary = calcReasoningSummary(tc); });
  return tc;
}

/** Reads Reasoning rows from a JSON array file. */
export function loadReasoningRows(file: string): ReasoningRow[] {
  return loadRows(file, { fields: reasoningFieldTypes }) as unknown as ReasoningRow[];
}

// =============================================================================
// PORTRAITS TABLE
// The picture of each individual, linked from its Fandom page (never downloaded).
// =============================================================================

/** A row in the Portraits table. */
export interface PortraitsRow {
  /** Key of the portrait: the short name the page files it under. */
  portrait_id: string;
  /** Order 1. The portrait's name. */
  name: string | null;
  /** The name on the portrait's Fandom page. */
  display_name: string;
  /** The Fandom page credited for the portrait. */
  page: string;
  /** The original Fandom image. */
  image: string;
  /** Position in the credits. */
  sort_order: number;
  _erb_errors?: Record<string, string>;
}

const portraitsFieldTypes: Record<string, FieldType> = {
  portrait_id: "string",
  name: "*string",
  display_name: "string",
  page: "string",
  image: "string",
  sort_order: "int",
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
// INDIVIDUALS TABLE
// Every individual of the world (owl:Thing). What is said about one individual alone is a column of its row: its age, and whether it is asserted to be a Person or a School. Whether it IS a Person or a School is a formula, because the Domain and range rule can conclude it. Everything it is linked to (parents, children, grandchildren, descendants, spouses, friends, schools, students) rolls up here.
// =============================================================================

/** A row in the Individuals table. */
export interface IndividualsRow {
  /** Key of the individual; its local name in her ontology. */
  individual_id: string;
  /** The individual's name. */
  name: string | null;
  /** The name the page shows. */
  label: string;
  /** Position in the cast. */
  sort_order: number;
  /** The world this row belongs to. */
  reasoning: string;
  /** The individual's picture. */
  portrait: string | null;
  /** The picture's address. */
  portrait_image: string | null;
  /** Whose picture it is. */
  portrait_name: string | null;
  /** The page the picture is linked from. */
  portrait_page: string | null;
  /** The Symmetric rule's switch. */
  symmetric_is_on: boolean | null;
  /** The Domain and range rule's switch. */
  domain_range_is_on: boolean | null;
  /** The Subclass rule's switch. */
  subclass_is_on: boolean | null;
  /** Stated: this individual is a Person (her isA Person). */
  is_asserted_person: boolean;
  /** Stated: this individual is a School (her isA School). */
  is_asserted_school: boolean;
  /** Stated: this individual is a Student (her isA Student, a class this rebuild added: a kind of Person). */
  is_asserted_student: boolean;
  /** Stated age (her hasAge). */
  age: number | null;
  /** An age is stated. */
  has_age: boolean | null;
  /** Facts stated on this row itself. */
  stated_fact_count: number | null;
  /** How many hasGradeLevel records this individual has, switched on or off. */
  count_of_grade_level_records: number | null;
  /** When the latest hasGradeLevel record was stated. */
  latest_grade_level_seq: number | null;
  /** Key of the latest hasGradeLevel record. */
  latest_grade_level_record: string | null;
  /** A hasGradeLevel value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back. */
  has_grade_level: boolean | null;
  /** Key of the hasGradeLevel record in effect, when there is one. */
  current_grade_level_record: string | null;
  /** The hasGradeLevel value in effect. */
  grade_level: number | null;
  /** How many hasRole records this individual has, switched on or off. */
  count_of_role_records: number | null;
  /** When the latest hasRole record was stated. */
  latest_role_seq: number | null;
  /** Key of the latest hasRole record. */
  latest_role_record: string | null;
  /** A hasRole value is in effect: the latest record is switched on. Switching the latest one off does not bring an earlier one back. */
  has_role: boolean | null;
  /** Key of the hasRole record in effect, when there is one. */
  current_role_record: string | null;
  /** The hasRole value in effect. */
  role: string | null;
  /** Places this individual attends. */
  school_count: number | null;
  /** Individuals who attend this one. */
  student_count: number | null;
  /** Something is stated that only a Student has: it attends a place, or has a grade level or a role (the domain of attends, hasGradeLevel and hasRole). */
  has_student_evidence: boolean | null;
  /** The Domain and range rule makes this individual a Student. */
  is_student_by_domain: boolean | null;
  /** Known to be a Student: asserted, or concluded by the Domain and range rule. Not known otherwise (never false). */
  is_student: boolean | null;
  /** Concluded to be a Student, with nobody having stated it. */
  is_student_concluded: boolean | null;
  /** The Subclass rule makes this individual a Person: it is a Student, and a Student is a kind of Person. */
  is_person_by_subclass: boolean | null;
  /** Known to be a Person: asserted, or concluded from being a Student by the Subclass rule. Not known otherwise (never false). */
  is_person: boolean | null;
  /** Concluded to be a Person (by the Subclass rule, from being a Student), with nobody having stated it. */
  is_person_concluded: boolean | null;
  /** The Domain and range rule makes this individual a School: somebody attends it. */
  is_school_by_range: boolean | null;
  /** Known to be a School: asserted or concluded. Not known otherwise. */
  is_school: boolean | null;
  /** Concluded to be a School, with nobody having stated it. */
  is_school_concluded: boolean | null;
  /** What this individual is known to be. */
  classes: string | null;
  /** The is parent of links this individual's card lists: parenthoods in which it is the parent, stated that way, or concluded by the Inverse rule from an is child of. */
  child_count: number | null;
  /** The is child of links this individual's card lists: parenthoods in which it is the child, stated that way, or concluded by the Inverse rule from an is parent of. A parenthood stated only as is parent of is not counted here until the Inverse rule is on. */
  parent_count: number | null;
  /** Grandchildren the Property chain rule concludes. */
  grandchild_count: number | null;
  /** Grandparents the Property chain rule concludes. */
  grandparent_count: number | null;
  /** Everybody this individual is an ancestor of, stated or concluded by the Subproperty and Transitive rules: with both off and nothing stated, nobody. */
  descendant_count: number | null;
  /** Everybody who is an ancestor of this individual, stated or concluded by the Subproperty and Transitive rules. */
  ancestor_count: number | null;
  /** Marriages this individual stated. */
  stated_spouse_count: number | null;
  /** Marriages stated by the other partner that the Symmetric rule mirrors to this one. */
  mirrored_spouse_count: number | null;
  /** The is spouse of links this individual's card lists: the marriages it stated, and those stated by the other partner that the Symmetric rule concludes for it. */
  spouse_count: number | null;
  /** Friendships this individual stated. */
  stated_friend_count: number | null;
  /** Friendships stated by the other friend that the Symmetric rule mirrors to this one. */
  mirrored_friend_count: number | null;
  /** The is friend of links this individual's card lists: the friendships it stated, and those stated by the other friend that the Symmetric rule concludes for it. */
  friend_count: number | null;
  /** The town's setting BigSchoolMinSize, from the one Reasoning row. */
  big_school_min_size: number | null;
  /** A big school: a school with at least as many students as the town's setting (each who attends it is a Student, by the domain of attends). Open world: TRUE, or not known. */
  is_big_school: boolean | null;
  /** An empty building: a school nobody attends. Defined by the town from what is stated, so it follows the students, and never stated. */
  is_empty_building: boolean | null;
  /** How many big schools this individual attends. */
  big_school_enrollment_count: number | null;
  /** Attends at least one big school. */
  attends_big_school: boolean | null;
  /** A contradiction: nothing is both a person and a school (the classes are disjoint, and a Student is a kind of Person, so a student that is a school counts too). */
  is_person_and_school: boolean | null;
  _erb_errors?: Record<string, string>;
}

const individualsFieldTypes: Record<string, FieldType> = {
  individual_id: "string",
  name: "*string",
  label: "string",
  sort_order: "int",
  reasoning: "string",
  portrait: "*string",
  portrait_image: "*string",
  portrait_name: "*string",
  portrait_page: "*string",
  symmetric_is_on: "*bool",
  domain_range_is_on: "*bool",
  subclass_is_on: "*bool",
  is_asserted_person: "bool",
  is_asserted_school: "bool",
  is_asserted_student: "bool",
  age: "*int",
  has_age: "*bool",
  stated_fact_count: "*int",
  count_of_grade_level_records: "*int",
  latest_grade_level_seq: "*int",
  latest_grade_level_record: "*string",
  has_grade_level: "*bool",
  current_grade_level_record: "*string",
  grade_level: "*int",
  count_of_role_records: "*int",
  latest_role_seq: "*int",
  latest_role_record: "*string",
  has_role: "*bool",
  current_role_record: "*string",
  role: "*string",
  school_count: "*int",
  student_count: "*int",
  has_student_evidence: "*bool",
  is_student_by_domain: "*bool",
  is_student: "*bool",
  is_student_concluded: "*bool",
  is_person_by_subclass: "*bool",
  is_person: "*bool",
  is_person_concluded: "*bool",
  is_school_by_range: "*bool",
  is_school: "*bool",
  is_school_concluded: "*bool",
  classes: "*string",
  child_count: "*int",
  parent_count: "*int",
  grandchild_count: "*int",
  grandparent_count: "*int",
  descendant_count: "*int",
  ancestor_count: "*int",
  stated_spouse_count: "*int",
  mirrored_spouse_count: "*int",
  spouse_count: "*int",
  stated_friend_count: "*int",
  mirrored_friend_count: "*int",
  friend_count: "*int",
  big_school_min_size: "*int",
  is_big_school: "*bool",
  is_empty_building: "*bool",
  big_school_enrollment_count: "*int",
  attends_big_school: "*bool",
  is_person_and_school: "*bool",
};

/** Computes the Name calculated field.
 *  The individual's name.
 *  Formula: ={{Label}} */
export function calcIndividualsName(tc: IndividualsRow): string | null {
  return toStringPtr(vStrPlain(tc.label));
}

/** Computes the HasAge calculated field.
 *  An age is stated.
 *  Formula: ={{Age}} <> "" */
export function calcIndividualsHasAge(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIsNotBlank(vInt(tc.age)));
}

/** Computes the StatedFactCount calculated field.
 *  Facts stated on this row itself.
 *  Formula: =IF({{IsAssertedPerson}}, 1, 0) + IF({{IsAssertedStudent}}, 1, 0) + IF({{IsAssertedSchool}}, 1, 0) + IF({{HasAge}}, 1, 0) */
export function calcIndividualsStatedFactCount(tc: IndividualsRow): number | null {
  return toIntPtr(erbInteger(erbAdd(erbAdd(erbAdd(erbIf(erbIsTrue(vBoolPlain(tc.is_asserted_person)), () => vI(1), () => vI(0)), erbIf(erbIsTrue(vBoolPlain(tc.is_asserted_student)), () => vI(1), () => vI(0))), erbIf(erbIsTrue(vBoolPlain(tc.is_asserted_school)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.has_age)), () => vI(1), () => vI(0)))));
}

/** Computes the LatestGradeLevelRecord calculated field.
 *  Key of the latest hasGradeLevel record.
 *  Formula: =IF({{CountOfGradeLevelRecords}} > 0, CONCAT({{IndividualId}}, "|hasGradeLevel|", {{LatestGradeLevelSeq}}), "") */
export function calcIndividualsLatestGradeLevelRecord(tc: IndividualsRow): string | null {
  return toStringPtr(erbIf(erbBool3(erbCmp(vInt(tc.count_of_grade_level_records), ">", vI(0))), () => erbConcat(erbText(vStrPlain(tc.individual_id)), vS("|hasGradeLevel|"), erbText(vInt(tc.latest_grade_level_seq))), () => vS("")));
}

/** Computes the CurrentGradeLevelRecord calculated field.
 *  Key of the hasGradeLevel record in effect, when there is one.
 *  Formula: =IF({{HasGradeLevel}}, {{LatestGradeLevelRecord}}, "") */
export function calcIndividualsCurrentGradeLevelRecord(tc: IndividualsRow): string | null {
  return toStringPtr(erbIf(erbBool3(vBool(tc.has_grade_level)), () => vStr(tc.latest_grade_level_record), () => vS("")));
}

/** Computes the LatestRoleRecord calculated field.
 *  Key of the latest hasRole record.
 *  Formula: =IF({{CountOfRoleRecords}} > 0, CONCAT({{IndividualId}}, "|hasRole|", {{LatestRoleSeq}}), "") */
export function calcIndividualsLatestRoleRecord(tc: IndividualsRow): string | null {
  return toStringPtr(erbIf(erbBool3(erbCmp(vInt(tc.count_of_role_records), ">", vI(0))), () => erbConcat(erbText(vStrPlain(tc.individual_id)), vS("|hasRole|"), erbText(vInt(tc.latest_role_seq))), () => vS("")));
}

/** Computes the CurrentRoleRecord calculated field.
 *  Key of the hasRole record in effect, when there is one.
 *  Formula: =IF({{HasRole}}, {{LatestRoleRecord}}, "") */
export function calcIndividualsCurrentRoleRecord(tc: IndividualsRow): string | null {
  return toStringPtr(erbIf(erbBool3(vBool(tc.has_role)), () => vStr(tc.latest_role_record), () => vS("")));
}

/** Computes the HasStudentEvidence calculated field.
 *  Something is stated that only a Student has: it attends a place, or has a grade level or a role (the domain of attends, hasGradeLevel and hasRole).
 *  Formula: =OR({{SchoolCount}} > 0, {{HasGradeLevel}}, {{HasRole}}) */
export function calcIndividualsHasStudentEvidence(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbOr(erbBool3(erbCmp(vInt(tc.school_count), ">", vI(0))), erbBool3(vBool(tc.has_grade_level)), erbBool3(vBool(tc.has_role))));
}

/** Computes the IsStudentByDomain calculated field.
 *  The Domain and range rule makes this individual a Student.
 *  Formula: =AND({{DomainRangeIsOn}}, {{HasStudentEvidence}}) */
export function calcIndividualsIsStudentByDomain(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(vBool(tc.domain_range_is_on)), erbBool3(vBool(tc.has_student_evidence))));
}

/** Computes the IsStudent calculated field.
 *  Known to be a Student: asserted, or concluded by the Domain and range rule. Not known otherwise (never false).
 *  Formula: =IF(OR({{IsAssertedStudent}}, {{IsStudentByDomain}}), TRUE()) */
export function calcIndividualsIsStudent(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbIsTrue(vBoolPlain(tc.is_asserted_student)), erbBool3(vBool(tc.is_student_by_domain)))), () => vB(true), () => Null));
}

/** Computes the IsStudentConcluded calculated field.
 *  Concluded to be a Student, with nobody having stated it.
 *  Formula: =IF(AND({{IsStudentByDomain}}, NOT({{IsAssertedStudent}})), TRUE()) */
export function calcIndividualsIsStudentConcluded(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_student_by_domain)), erbBool3(erbNot(erbIsTrue(vBoolPlain(tc.is_asserted_student)))))), () => vB(true), () => Null));
}

/** Computes the IsPersonBySubclass calculated field.
 *  The Subclass rule makes this individual a Person: it is a Student, and a Student is a kind of Person.
 *  Formula: =AND({{SubclassIsOn}}, {{IsStudent}}) */
export function calcIndividualsIsPersonBySubclass(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(vBool(tc.subclass_is_on)), erbBool3(vBool(tc.is_student))));
}

/** Computes the IsPerson calculated field.
 *  Known to be a Person: asserted, or concluded from being a Student by the Subclass rule. Not known otherwise (never false).
 *  Formula: =IF(OR({{IsAssertedPerson}}, {{IsPersonBySubclass}}), TRUE()) */
export function calcIndividualsIsPerson(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbIsTrue(vBoolPlain(tc.is_asserted_person)), erbBool3(vBool(tc.is_person_by_subclass)))), () => vB(true), () => Null));
}

/** Computes the IsPersonConcluded calculated field.
 *  Concluded to be a Person (by the Subclass rule, from being a Student), with nobody having stated it.
 *  Formula: =IF(AND({{IsPersonBySubclass}}, NOT({{IsAssertedPerson}})), TRUE()) */
export function calcIndividualsIsPersonConcluded(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_person_by_subclass)), erbBool3(erbNot(erbIsTrue(vBoolPlain(tc.is_asserted_person)))))), () => vB(true), () => Null));
}

/** Computes the IsSchoolByRange calculated field.
 *  The Domain and range rule makes this individual a School: somebody attends it.
 *  Formula: =AND({{DomainRangeIsOn}}, {{StudentCount}} > 0) */
export function calcIndividualsIsSchoolByRange(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(vBool(tc.domain_range_is_on)), erbBool3(erbCmp(vInt(tc.student_count), ">", vI(0)))));
}

/** Computes the IsSchool calculated field.
 *  Known to be a School: asserted or concluded. Not known otherwise.
 *  Formula: =IF(OR({{IsAssertedSchool}}, {{IsSchoolByRange}}), TRUE()) */
export function calcIndividualsIsSchool(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbIsTrue(vBoolPlain(tc.is_asserted_school)), erbBool3(vBool(tc.is_school_by_range)))), () => vB(true), () => Null));
}

/** Computes the IsSchoolConcluded calculated field.
 *  Concluded to be a School, with nobody having stated it.
 *  Formula: =IF(AND({{IsSchoolByRange}}, NOT({{IsAssertedSchool}})), TRUE()) */
export function calcIndividualsIsSchoolConcluded(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_school_by_range)), erbBool3(erbNot(erbIsTrue(vBoolPlain(tc.is_asserted_school)))))), () => vB(true), () => Null));
}

/** Computes the Classes calculated field.
 *  What this individual is known to be.
 *  Formula: =IF({{IsPerson}}, IF({{IsStudent}}, IF({{IsSchool}}, "Person, Student, School", "Person, Student"), IF({{IsSchool}}, "Person, School", "Person")), IF({{IsStudent}}, IF({{IsSchool}}, "Student, School", "Student"), IF({{IsSchool}}, "School", ""))) */
export function calcIndividualsClasses(tc: IndividualsRow): string | null {
  return toStringPtr(erbIf(erbBool3(vBool(tc.is_person)), () => erbIf(erbBool3(vBool(tc.is_student)), () => erbIf(erbBool3(vBool(tc.is_school)), () => vS("Person, Student, School"), () => vS("Person, Student")), () => erbIf(erbBool3(vBool(tc.is_school)), () => vS("Person, School"), () => vS("Person"))), () => erbIf(erbBool3(vBool(tc.is_student)), () => erbIf(erbBool3(vBool(tc.is_school)), () => vS("Student, School"), () => vS("Student")), () => erbIf(erbBool3(vBool(tc.is_school)), () => vS("School"), () => vS("")))));
}

/** Computes the SpouseCount calculated field.
 *  The is spouse of links this individual's card lists: the marriages it stated, and those stated by the other partner that the Symmetric rule concludes for it.
 *  Formula: ={{StatedSpouseCount}} + {{MirroredSpouseCount}} */
export function calcIndividualsSpouseCount(tc: IndividualsRow): number | null {
  return toIntPtr(erbInteger(erbAdd(vInt(tc.stated_spouse_count), vInt(tc.mirrored_spouse_count))));
}

/** Computes the FriendCount calculated field.
 *  The is friend of links this individual's card lists: the friendships it stated, and those stated by the other friend that the Symmetric rule concludes for it.
 *  Formula: ={{StatedFriendCount}} + {{MirroredFriendCount}} */
export function calcIndividualsFriendCount(tc: IndividualsRow): number | null {
  return toIntPtr(erbInteger(erbAdd(vInt(tc.stated_friend_count), vInt(tc.mirrored_friend_count))));
}

/** Computes the IsBigSchool calculated field.
 *  A big school: a school with at least as many students as the town's setting (each who attends it is a Student, by the domain of attends). Open world: TRUE, or not known.
 *  Formula: =IF(AND({{IsSchool}}, {{StudentCount}} >= {{BigSchoolMinSize}}), TRUE()) */
export function calcIndividualsIsBigSchool(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_school)), erbBool3(erbCmp(vInt(tc.student_count), ">=", vInt(tc.big_school_min_size))))), () => vB(true), () => Null));
}

/** Computes the IsEmptyBuilding calculated field.
 *  An empty building: a school nobody attends. Defined by the town from what is stated, so it follows the students, and never stated.
 *  Formula: =IF(AND({{IsSchool}}, {{StudentCount}} = 0), TRUE()) */
export function calcIndividualsIsEmptyBuilding(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_school)), erbBool3(erbEq(vInt(tc.student_count), vI(0))))), () => vB(true), () => Null));
}

/** Computes the AttendsBigSchool calculated field.
 *  Attends at least one big school.
 *  Formula: =IF({{BigSchoolEnrollmentCount}} > 0, TRUE()) */
export function calcIndividualsAttendsBigSchool(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbCmp(vInt(tc.big_school_enrollment_count), ">", vI(0))), () => vB(true), () => Null));
}

/** Computes the IsPersonAndSchool calculated field.
 *  A contradiction: nothing is both a person and a school (the classes are disjoint, and a Student is a kind of Person, so a student that is a school counts too).
 *  Formula: =IF(AND(OR({{IsPerson}}, {{IsStudent}}), {{IsSchool}}), TRUE()) */
export function calcIndividualsIsPersonAndSchool(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(erbOr(erbBool3(vBool(tc.is_person)), erbBool3(vBool(tc.is_student)))), erbBool3(vBool(tc.is_school)))), () => vB(true), () => Null));
}

/** Computes every calculated field of the row in dependency order. */
export function computeIndividuals(tc: IndividualsRow): IndividualsRow {
  // Level 1
  calcGuard(tc, individualsFieldTypes, "name", () => { tc.name = calcIndividualsName(tc); });
  calcGuard(tc, individualsFieldTypes, "has_age", () => { tc.has_age = calcIndividualsHasAge(tc); });
  calcGuard(tc, individualsFieldTypes, "latest_grade_level_record", () => { tc.latest_grade_level_record = calcIndividualsLatestGradeLevelRecord(tc); });
  calcGuard(tc, individualsFieldTypes, "latest_role_record", () => { tc.latest_role_record = calcIndividualsLatestRoleRecord(tc); });
  calcGuard(tc, individualsFieldTypes, "has_student_evidence", () => { tc.has_student_evidence = calcIndividualsHasStudentEvidence(tc); });
  calcGuard(tc, individualsFieldTypes, "is_school_by_range", () => { tc.is_school_by_range = calcIndividualsIsSchoolByRange(tc); });
  calcGuard(tc, individualsFieldTypes, "spouse_count", () => { tc.spouse_count = calcIndividualsSpouseCount(tc); });
  calcGuard(tc, individualsFieldTypes, "friend_count", () => { tc.friend_count = calcIndividualsFriendCount(tc); });
  calcGuard(tc, individualsFieldTypes, "attends_big_school", () => { tc.attends_big_school = calcIndividualsAttendsBigSchool(tc); });
  // Level 2
  calcGuard(tc, individualsFieldTypes, "stated_fact_count", () => { tc.stated_fact_count = calcIndividualsStatedFactCount(tc); });
  calcGuard(tc, individualsFieldTypes, "current_grade_level_record", () => { tc.current_grade_level_record = calcIndividualsCurrentGradeLevelRecord(tc); });
  calcGuard(tc, individualsFieldTypes, "current_role_record", () => { tc.current_role_record = calcIndividualsCurrentRoleRecord(tc); });
  calcGuard(tc, individualsFieldTypes, "is_student_by_domain", () => { tc.is_student_by_domain = calcIndividualsIsStudentByDomain(tc); });
  calcGuard(tc, individualsFieldTypes, "is_school", () => { tc.is_school = calcIndividualsIsSchool(tc); });
  calcGuard(tc, individualsFieldTypes, "is_school_concluded", () => { tc.is_school_concluded = calcIndividualsIsSchoolConcluded(tc); });
  // Level 3
  calcGuard(tc, individualsFieldTypes, "is_student", () => { tc.is_student = calcIndividualsIsStudent(tc); });
  calcGuard(tc, individualsFieldTypes, "is_student_concluded", () => { tc.is_student_concluded = calcIndividualsIsStudentConcluded(tc); });
  calcGuard(tc, individualsFieldTypes, "is_big_school", () => { tc.is_big_school = calcIndividualsIsBigSchool(tc); });
  calcGuard(tc, individualsFieldTypes, "is_empty_building", () => { tc.is_empty_building = calcIndividualsIsEmptyBuilding(tc); });
  // Level 4
  calcGuard(tc, individualsFieldTypes, "is_person_by_subclass", () => { tc.is_person_by_subclass = calcIndividualsIsPersonBySubclass(tc); });
  // Level 5
  calcGuard(tc, individualsFieldTypes, "is_person", () => { tc.is_person = calcIndividualsIsPerson(tc); });
  calcGuard(tc, individualsFieldTypes, "is_person_concluded", () => { tc.is_person_concluded = calcIndividualsIsPersonConcluded(tc); });
  // Level 6
  calcGuard(tc, individualsFieldTypes, "classes", () => { tc.classes = calcIndividualsClasses(tc); });
  calcGuard(tc, individualsFieldTypes, "is_person_and_school", () => { tc.is_person_and_school = calcIndividualsIsPersonAndSchool(tc); });
  return tc;
}

/** Reads Individuals rows from a JSON array file. */
export function loadIndividualsRows(file: string): IndividualsRow[] {
  return loadRows(file, { fields: individualsFieldTypes }) as unknown as IndividualsRow[];
}

// =============================================================================
// PARENTHOODS TABLE
// One row per parenthood: a parent and a child. Her ontology states it from either end (isParentOf, isChildOf), so the row says which end stated it, and her Inverse rule is the row read from the other end: nothing more is stored. A person has many children and a child more than one parent, so the link is an entity of its own.
// =============================================================================

/** A row in the Parenthoods table. */
export interface ParenthoodsRow {
  /** Key of the parenthood: parent|isParentOf|child. */
  parenthood_id: string;
  /** The parenthood in words, from the parent's end. */
  name: string | null;
  /** The world this row belongs to. */
  reasoning: string;
  /** The parent. */
  parent: string;
  /** The child. */
  child: string;
  /** Stated from the parent's end (her isParentOf). */
  is_stated_as_parent_of: boolean;
  /** Stated from the child's end (her isChildOf). */
  is_stated_as_child_of: boolean;
  /** The parent's name. */
  parent_label: string | null;
  /** The child's name. */
  child_label: string | null;
  /** The Inverse rule's switch. */
  inverse_is_on: boolean | null;
  /** The Symmetric rule's switch. */
  symmetric_is_on: boolean | null;
  /** The Disjoint rule's switch. */
  disjoint_is_on: boolean | null;
  /** Her isParentOf fact holds: stated, or the Inverse rule reads it from the child's statement. */
  parent_of_holds: boolean | null;
  /** Her isChildOf fact holds: stated, or the Inverse rule reads it from the parent's statement. */
  child_of_holds: boolean | null;
  /** isParentOf is a conclusion here: it holds and nobody stated it. */
  parent_of_is_concluded: boolean | null;
  /** isChildOf is a conclusion here: it holds and nobody stated it. */
  child_of_is_concluded: boolean | null;
  /** The pair, parent first. */
  parent_child_key: string | null;
  /** The pair, child first. */
  child_parent_key: string | null;
  /** Marriages stated from this parent to this child. */
  spouse_as_stated_count: number | null;
  /** Marriages stated from this child to this parent, which the Symmetric rule mirrors. */
  spouse_as_mirrored_count: number | null;
  /** The parent is also the child's spouse: stated, or mirrored by the Symmetric rule. */
  parent_is_spouse_of_child: boolean | null;
  /** The Disjoint rule objects: the parent is also the spouse of the same person. */
  is_contradiction: boolean | null;
  /** A contradiction: nobody is their own parent (isParentOf is irreflexive). */
  is_self_link: boolean | null;
  /** How many parenthoods run the other way between the same two people and hold as parent of. */
  reverse_row_count: number | null;
  /** A contradiction: two people cannot each be the other's parent (isParentOf is asymmetric). */
  is_reversed: boolean | null;
  _erb_errors?: Record<string, string>;
}

const parenthoodsFieldTypes: Record<string, FieldType> = {
  parenthood_id: "string",
  name: "*string",
  reasoning: "string",
  parent: "string",
  child: "string",
  is_stated_as_parent_of: "bool",
  is_stated_as_child_of: "bool",
  parent_label: "*string",
  child_label: "*string",
  inverse_is_on: "*bool",
  symmetric_is_on: "*bool",
  disjoint_is_on: "*bool",
  parent_of_holds: "*bool",
  child_of_holds: "*bool",
  parent_of_is_concluded: "*bool",
  child_of_is_concluded: "*bool",
  parent_child_key: "*string",
  child_parent_key: "*string",
  spouse_as_stated_count: "*int",
  spouse_as_mirrored_count: "*int",
  parent_is_spouse_of_child: "*bool",
  is_contradiction: "*bool",
  is_self_link: "*bool",
  reverse_row_count: "*int",
  is_reversed: "*bool",
};

/** Computes the Name calculated field.
 *  The parenthood in words, from the parent's end.
 *  Formula: =CONCAT({{ParentLabel}}, " is parent of ", {{ChildLabel}}) */
export function calcParenthoodsName(tc: ParenthoodsRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.parent_label)), vS(" is parent of "), erbText(vStr(tc.child_label))));
}

/** Computes the ParentOfHolds calculated field.
 *  Her isParentOf fact holds: stated, or the Inverse rule reads it from the child's statement.
 *  Formula: =IF(OR({{IsStatedAsParentOf}}, AND({{InverseIsOn}}, {{IsStatedAsChildOf}})), TRUE()) */
export function calcParenthoodsParentOfHolds(tc: ParenthoodsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbIsTrue(vBoolPlain(tc.is_stated_as_parent_of)), erbBool3(erbAnd(erbBool3(vBool(tc.inverse_is_on)), erbIsTrue(vBoolPlain(tc.is_stated_as_child_of)))))), () => vB(true), () => Null));
}

/** Computes the ChildOfHolds calculated field.
 *  Her isChildOf fact holds: stated, or the Inverse rule reads it from the parent's statement.
 *  Formula: =IF(OR({{IsStatedAsChildOf}}, AND({{InverseIsOn}}, {{IsStatedAsParentOf}})), TRUE()) */
export function calcParenthoodsChildOfHolds(tc: ParenthoodsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbIsTrue(vBoolPlain(tc.is_stated_as_child_of)), erbBool3(erbAnd(erbBool3(vBool(tc.inverse_is_on)), erbIsTrue(vBoolPlain(tc.is_stated_as_parent_of)))))), () => vB(true), () => Null));
}

/** Computes the ParentOfIsConcluded calculated field.
 *  isParentOf is a conclusion here: it holds and nobody stated it.
 *  Formula: =IF(AND({{ParentOfHolds}}, NOT({{IsStatedAsParentOf}})), TRUE()) */
export function calcParenthoodsParentOfIsConcluded(tc: ParenthoodsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.parent_of_holds)), erbBool3(erbNot(erbIsTrue(vBoolPlain(tc.is_stated_as_parent_of)))))), () => vB(true), () => Null));
}

/** Computes the ChildOfIsConcluded calculated field.
 *  isChildOf is a conclusion here: it holds and nobody stated it.
 *  Formula: =IF(AND({{ChildOfHolds}}, NOT({{IsStatedAsChildOf}})), TRUE()) */
export function calcParenthoodsChildOfIsConcluded(tc: ParenthoodsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.child_of_holds)), erbBool3(erbNot(erbIsTrue(vBoolPlain(tc.is_stated_as_child_of)))))), () => vB(true), () => Null));
}

/** Computes the ParentChildKey calculated field.
 *  The pair, parent first.
 *  Formula: =CONCAT({{Parent}}, "|", {{Child}}) */
export function calcParenthoodsParentChildKey(tc: ParenthoodsRow): string | null {
  return toStringPtr(erbConcat(erbText(vStrPlain(tc.parent)), vS("|"), erbText(vStrPlain(tc.child))));
}

/** Computes the ChildParentKey calculated field.
 *  The pair, child first.
 *  Formula: =CONCAT({{Child}}, "|", {{Parent}}) */
export function calcParenthoodsChildParentKey(tc: ParenthoodsRow): string | null {
  return toStringPtr(erbConcat(erbText(vStrPlain(tc.child)), vS("|"), erbText(vStrPlain(tc.parent))));
}

/** Computes the ParentIsSpouseOfChild calculated field.
 *  The parent is also the child's spouse: stated, or mirrored by the Symmetric rule.
 *  Formula: =OR({{SpouseAsStatedCount}} > 0, AND({{SymmetricIsOn}}, {{SpouseAsMirroredCount}} > 0)) */
export function calcParenthoodsParentIsSpouseOfChild(tc: ParenthoodsRow): boolean | null {
  return toBoolPtr(erbOr(erbBool3(erbCmp(vInt(tc.spouse_as_stated_count), ">", vI(0))), erbBool3(erbAnd(erbBool3(vBool(tc.symmetric_is_on)), erbBool3(erbCmp(vInt(tc.spouse_as_mirrored_count), ">", vI(0)))))));
}

/** Computes the IsContradiction calculated field.
 *  The Disjoint rule objects: the parent is also the spouse of the same person.
 *  Formula: =IF(AND({{DisjointIsOn}}, {{ParentOfHolds}}, {{ParentIsSpouseOfChild}}), TRUE()) */
export function calcParenthoodsIsContradiction(tc: ParenthoodsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.disjoint_is_on)), erbBool3(vBool(tc.parent_of_holds)), erbBool3(vBool(tc.parent_is_spouse_of_child)))), () => vB(true), () => Null));
}

/** Computes the IsSelfLink calculated field.
 *  A contradiction: nobody is their own parent (isParentOf is irreflexive).
 *  Formula: =IF(AND({{ParentOfHolds}}, {{Parent}} = {{Child}}), TRUE()) */
export function calcParenthoodsIsSelfLink(tc: ParenthoodsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.parent_of_holds)), erbBool3(erbEq(erbNullif(vStrPlain(tc.parent)), erbNullif(vStrPlain(tc.child)))))), () => vB(true), () => Null));
}

/** Computes the IsReversed calculated field.
 *  A contradiction: two people cannot each be the other's parent (isParentOf is asymmetric).
 *  Formula: =IF(AND({{ParentOfHolds}}, {{ReverseRowCount}} > 0, {{Parent}} <> {{Child}}), TRUE()) */
export function calcParenthoodsIsReversed(tc: ParenthoodsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.parent_of_holds)), erbBool3(erbCmp(vInt(tc.reverse_row_count), ">", vI(0))), erbBool3(erbNe(erbNullif(vStrPlain(tc.parent)), erbNullif(vStrPlain(tc.child)))))), () => vB(true), () => Null));
}

/** Computes every calculated field of the row in dependency order. */
export function computeParenthoods(tc: ParenthoodsRow): ParenthoodsRow {
  // Level 1
  calcGuard(tc, parenthoodsFieldTypes, "name", () => { tc.name = calcParenthoodsName(tc); });
  calcGuard(tc, parenthoodsFieldTypes, "parent_of_holds", () => { tc.parent_of_holds = calcParenthoodsParentOfHolds(tc); });
  calcGuard(tc, parenthoodsFieldTypes, "child_of_holds", () => { tc.child_of_holds = calcParenthoodsChildOfHolds(tc); });
  calcGuard(tc, parenthoodsFieldTypes, "parent_child_key", () => { tc.parent_child_key = calcParenthoodsParentChildKey(tc); });
  calcGuard(tc, parenthoodsFieldTypes, "child_parent_key", () => { tc.child_parent_key = calcParenthoodsChildParentKey(tc); });
  calcGuard(tc, parenthoodsFieldTypes, "parent_is_spouse_of_child", () => { tc.parent_is_spouse_of_child = calcParenthoodsParentIsSpouseOfChild(tc); });
  // Level 2
  calcGuard(tc, parenthoodsFieldTypes, "parent_of_is_concluded", () => { tc.parent_of_is_concluded = calcParenthoodsParentOfIsConcluded(tc); });
  calcGuard(tc, parenthoodsFieldTypes, "child_of_is_concluded", () => { tc.child_of_is_concluded = calcParenthoodsChildOfIsConcluded(tc); });
  calcGuard(tc, parenthoodsFieldTypes, "is_contradiction", () => { tc.is_contradiction = calcParenthoodsIsContradiction(tc); });
  calcGuard(tc, parenthoodsFieldTypes, "is_self_link", () => { tc.is_self_link = calcParenthoodsIsSelfLink(tc); });
  calcGuard(tc, parenthoodsFieldTypes, "is_reversed", () => { tc.is_reversed = calcParenthoodsIsReversed(tc); });
  return tc;
}

/** Reads Parenthoods rows from a JSON array file. */
export function loadParenthoodsRows(file: string): ParenthoodsRow[] {
  return loadRows(file, { fields: parenthoodsFieldTypes }) as unknown as ParenthoodsRow[];
}

// =============================================================================
// MARRIAGES TABLE
// One row per stated isSpouseOf fact. A marriage has no direction: her Symmetric rule is the same row read from its second partner's end, a conclusion unless that partner stated it too.
// =============================================================================

/** A row in the Marriages table. */
export interface MarriagesRow {
  /** Key of the stated fact: subject|isSpouseOf|object, as her page names it. */
  marriage_id: string;
  /** The stated fact in words. */
  name: string | null;
  /** The world this row belongs to. */
  reasoning: string;
  /** Who stated it (the subject of isSpouseOf). */
  partner_a: string;
  /** The other one (the object of isSpouseOf). */
  partner_b: string;
  /** The first one's name. */
  partner_a_label: string | null;
  /** The other one's name. */
  partner_b_label: string | null;
  /** The Symmetric rule's switch. */
  symmetric_is_on: boolean | null;
  /** The pair as stated. */
  pair_key: string | null;
  /** The same pair from the other end. */
  reverse_key: string | null;
  /** Rows stating the same link from the other end. */
  reverse_stated_count: number | null;
  /** The other one stated it too. */
  reverse_is_stated: boolean | null;
  /** The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it. */
  mirror_is_concluded: boolean | null;
  /** A contradiction: nobody is linked to themselves this way (the property is irreflexive). */
  is_self_link: boolean | null;
  _erb_errors?: Record<string, string>;
}

const marriagesFieldTypes: Record<string, FieldType> = {
  marriage_id: "string",
  name: "*string",
  reasoning: "string",
  partner_a: "string",
  partner_b: "string",
  partner_a_label: "*string",
  partner_b_label: "*string",
  symmetric_is_on: "*bool",
  pair_key: "*string",
  reverse_key: "*string",
  reverse_stated_count: "*int",
  reverse_is_stated: "*bool",
  mirror_is_concluded: "*bool",
  is_self_link: "*bool",
};

/** Computes the Name calculated field.
 *  The stated fact in words.
 *  Formula: =CONCAT({{PartnerALabel}}, " is spouse of ", {{PartnerBLabel}}) */
export function calcMarriagesName(tc: MarriagesRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.partner_a_label)), vS(" is spouse of "), erbText(vStr(tc.partner_b_label))));
}

/** Computes the PairKey calculated field.
 *  The pair as stated.
 *  Formula: =CONCAT({{PartnerA}}, "|", {{PartnerB}}) */
export function calcMarriagesPairKey(tc: MarriagesRow): string | null {
  return toStringPtr(erbConcat(erbText(vStrPlain(tc.partner_a)), vS("|"), erbText(vStrPlain(tc.partner_b))));
}

/** Computes the ReverseKey calculated field.
 *  The same pair from the other end.
 *  Formula: =CONCAT({{PartnerB}}, "|", {{PartnerA}}) */
export function calcMarriagesReverseKey(tc: MarriagesRow): string | null {
  return toStringPtr(erbConcat(erbText(vStrPlain(tc.partner_b)), vS("|"), erbText(vStrPlain(tc.partner_a))));
}

/** Computes the ReverseIsStated calculated field.
 *  The other one stated it too.
 *  Formula: ={{ReverseStatedCount}} > 0 */
export function calcMarriagesReverseIsStated(tc: MarriagesRow): boolean | null {
  return toBoolPtr(erbCmp(vInt(tc.reverse_stated_count), ">", vI(0)));
}

/** Computes the MirrorIsConcluded calculated field.
 *  The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it.
 *  Formula: =IF(AND({{SymmetricIsOn}}, NOT({{ReverseIsStated}})), TRUE()) */
export function calcMarriagesMirrorIsConcluded(tc: MarriagesRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.symmetric_is_on)), erbBool3(erbNot(erbBool3(vBool(tc.reverse_is_stated)))))), () => vB(true), () => Null));
}

/** Computes the IsSelfLink calculated field.
 *  A contradiction: nobody is linked to themselves this way (the property is irreflexive).
 *  Formula: =IF({{PartnerA}} = {{PartnerB}}, TRUE()) */
export function calcMarriagesIsSelfLink(tc: MarriagesRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbEq(erbNullif(vStrPlain(tc.partner_a)), erbNullif(vStrPlain(tc.partner_b)))), () => vB(true), () => Null));
}

/** Computes every calculated field of the row in dependency order. */
export function computeMarriages(tc: MarriagesRow): MarriagesRow {
  // Level 1
  calcGuard(tc, marriagesFieldTypes, "name", () => { tc.name = calcMarriagesName(tc); });
  calcGuard(tc, marriagesFieldTypes, "pair_key", () => { tc.pair_key = calcMarriagesPairKey(tc); });
  calcGuard(tc, marriagesFieldTypes, "reverse_key", () => { tc.reverse_key = calcMarriagesReverseKey(tc); });
  calcGuard(tc, marriagesFieldTypes, "reverse_is_stated", () => { tc.reverse_is_stated = calcMarriagesReverseIsStated(tc); });
  calcGuard(tc, marriagesFieldTypes, "is_self_link", () => { tc.is_self_link = calcMarriagesIsSelfLink(tc); });
  // Level 2
  calcGuard(tc, marriagesFieldTypes, "mirror_is_concluded", () => { tc.mirror_is_concluded = calcMarriagesMirrorIsConcluded(tc); });
  return tc;
}

/** Reads Marriages rows from a JSON array file. */
export function loadMarriagesRows(file: string): MarriagesRow[] {
  return loadRows(file, { fields: marriagesFieldTypes }) as unknown as MarriagesRow[];
}

// =============================================================================
// FRIENDSHIPS TABLE
// One row per stated isFriendOf fact, read both ways by the Symmetric rule, like a marriage.
// =============================================================================

/** A row in the Friendships table. */
export interface FriendshipsRow {
  /** Key of the stated fact: subject|isFriendOf|object, as her page names it. */
  friendship_id: string;
  /** The stated fact in words. */
  name: string | null;
  /** The world this row belongs to. */
  reasoning: string;
  /** Who stated it (the subject of isFriendOf). */
  friend_a: string;
  /** The other one (the object of isFriendOf). */
  friend_b: string;
  /** The first one's name. */
  friend_a_label: string | null;
  /** The other one's name. */
  friend_b_label: string | null;
  /** The Symmetric rule's switch. */
  symmetric_is_on: boolean | null;
  /** The pair as stated. */
  pair_key: string | null;
  /** The same pair from the other end. */
  reverse_key: string | null;
  /** Rows stating the same link from the other end. */
  reverse_stated_count: number | null;
  /** The other one stated it too. */
  reverse_is_stated: boolean | null;
  /** The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it. */
  mirror_is_concluded: boolean | null;
  /** A contradiction: nobody is linked to themselves this way (the property is irreflexive). */
  is_self_link: boolean | null;
  _erb_errors?: Record<string, string>;
}

const friendshipsFieldTypes: Record<string, FieldType> = {
  friendship_id: "string",
  name: "*string",
  reasoning: "string",
  friend_a: "string",
  friend_b: "string",
  friend_a_label: "*string",
  friend_b_label: "*string",
  symmetric_is_on: "*bool",
  pair_key: "*string",
  reverse_key: "*string",
  reverse_stated_count: "*int",
  reverse_is_stated: "*bool",
  mirror_is_concluded: "*bool",
  is_self_link: "*bool",
};

/** Computes the Name calculated field.
 *  The stated fact in words.
 *  Formula: =CONCAT({{FriendALabel}}, " is friend of ", {{FriendBLabel}}) */
export function calcFriendshipsName(tc: FriendshipsRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.friend_a_label)), vS(" is friend of "), erbText(vStr(tc.friend_b_label))));
}

/** Computes the PairKey calculated field.
 *  The pair as stated.
 *  Formula: =CONCAT({{FriendA}}, "|", {{FriendB}}) */
export function calcFriendshipsPairKey(tc: FriendshipsRow): string | null {
  return toStringPtr(erbConcat(erbText(vStrPlain(tc.friend_a)), vS("|"), erbText(vStrPlain(tc.friend_b))));
}

/** Computes the ReverseKey calculated field.
 *  The same pair from the other end.
 *  Formula: =CONCAT({{FriendB}}, "|", {{FriendA}}) */
export function calcFriendshipsReverseKey(tc: FriendshipsRow): string | null {
  return toStringPtr(erbConcat(erbText(vStrPlain(tc.friend_b)), vS("|"), erbText(vStrPlain(tc.friend_a))));
}

/** Computes the ReverseIsStated calculated field.
 *  The other one stated it too.
 *  Formula: ={{ReverseStatedCount}} > 0 */
export function calcFriendshipsReverseIsStated(tc: FriendshipsRow): boolean | null {
  return toBoolPtr(erbCmp(vInt(tc.reverse_stated_count), ">", vI(0)));
}

/** Computes the MirrorIsConcluded calculated field.
 *  The mirrored fact is a conclusion: the Symmetric rule is on and the other end did not state it.
 *  Formula: =IF(AND({{SymmetricIsOn}}, NOT({{ReverseIsStated}})), TRUE()) */
export function calcFriendshipsMirrorIsConcluded(tc: FriendshipsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.symmetric_is_on)), erbBool3(erbNot(erbBool3(vBool(tc.reverse_is_stated)))))), () => vB(true), () => Null));
}

/** Computes the IsSelfLink calculated field.
 *  A contradiction: nobody is linked to themselves this way (the property is irreflexive).
 *  Formula: =IF({{FriendA}} = {{FriendB}}, TRUE()) */
export function calcFriendshipsIsSelfLink(tc: FriendshipsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbEq(erbNullif(vStrPlain(tc.friend_a)), erbNullif(vStrPlain(tc.friend_b)))), () => vB(true), () => Null));
}

/** Computes every calculated field of the row in dependency order. */
export function computeFriendships(tc: FriendshipsRow): FriendshipsRow {
  // Level 1
  calcGuard(tc, friendshipsFieldTypes, "name", () => { tc.name = calcFriendshipsName(tc); });
  calcGuard(tc, friendshipsFieldTypes, "pair_key", () => { tc.pair_key = calcFriendshipsPairKey(tc); });
  calcGuard(tc, friendshipsFieldTypes, "reverse_key", () => { tc.reverse_key = calcFriendshipsReverseKey(tc); });
  calcGuard(tc, friendshipsFieldTypes, "reverse_is_stated", () => { tc.reverse_is_stated = calcFriendshipsReverseIsStated(tc); });
  calcGuard(tc, friendshipsFieldTypes, "is_self_link", () => { tc.is_self_link = calcFriendshipsIsSelfLink(tc); });
  // Level 2
  calcGuard(tc, friendshipsFieldTypes, "mirror_is_concluded", () => { tc.mirror_is_concluded = calcFriendshipsMirrorIsConcluded(tc); });
  return tc;
}

/** Reads Friendships rows from a JSON array file. */
export function loadFriendshipsRows(file: string): FriendshipsRow[] {
  return loadRows(file, { fields: friendshipsFieldTypes }) as unknown as FriendshipsRow[];
}

// =============================================================================
// ENROLLMENTS TABLE
// One row per stated attends fact: who attends which place. Her Domain and range rule reads both ends: the one who attends is a Person, the place attended is a School.
// =============================================================================

/** A row in the Enrollments table. */
export interface EnrollmentsRow {
  /** Key of the stated fact: student|attends|school. */
  enrollment_id: string;
  /** The stated fact in words. */
  name: string | null;
  /** The world this row belongs to. */
  reasoning: string;
  /** Who attends. */
  student: string;
  /** The place attended. */
  school: string;
  /** The student's name. */
  student_label: string | null;
  /** The place's name. */
  school_label: string | null;
  /** Whether the school attended is a big school. */
  school_is_big: boolean | null;
  _erb_errors?: Record<string, string>;
}

const enrollmentsFieldTypes: Record<string, FieldType> = {
  enrollment_id: "string",
  name: "*string",
  reasoning: "string",
  student: "string",
  school: "string",
  student_label: "*string",
  school_label: "*string",
  school_is_big: "*bool",
};

/** Computes the Name calculated field.
 *  The stated fact in words.
 *  Formula: =CONCAT({{StudentLabel}}, " attends ", {{SchoolLabel}}) */
export function calcEnrollmentsName(tc: EnrollmentsRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.student_label)), vS(" attends "), erbText(vStr(tc.school_label))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeEnrollments(tc: EnrollmentsRow): EnrollmentsRow {
  // Level 1
  calcGuard(tc, enrollmentsFieldTypes, "name", () => { tc.name = calcEnrollmentsName(tc); });
  return tc;
}

/** Reads Enrollments rows from a JSON array file. */
export function loadEnrollmentsRows(file: string): EnrollmentsRow[] {
  return loadRows(file, { fields: enrollmentsFieldTypes }) as unknown as EnrollmentsRow[];
}

// =============================================================================
// GRANDPARENTHOODS TABLE
// Her Property chain rule (a parent of a parent is a grandparent), as rows: every ordered pair of parenthoods is a candidate, and it holds when both parenthoods hold and the first one's child is the second one's parent. A formula cannot add a row, so the candidates are rows; which of them hold is computed. Two paths between the same two people are one conclusion.
// =============================================================================

/** A row in the Grandparenthoods table. */
export interface GrandparenthoodsRow {
  /** Key of the candidate: the upper parenthood then the lower one. */
  grandparenthood_id: string;
  /** The grandparenthood in words, or why this pair is none. */
  name: string | null;
  /** The world this row belongs to. */
  reasoning: string;
  /** The parenthood nearer the grandparent. */
  upper_link: string;
  /** The parenthood nearer the grandchild. */
  lower_link: string;
  /** A number of its own for each candidate, to tell two paths between the same two people apart. */
  path_number: number;
  /** The upper parenthood's parent. */
  grandparent: string | null;
  /** The upper parenthood's child. */
  upper_child: string | null;
  /** The lower parenthood's parent. */
  lower_parent: string | null;
  /** The lower parenthood's child. */
  grandchild: string | null;
  /** The grandparent's name. */
  grandparent_label: string | null;
  /** The grandchild's name. */
  grandchild_label: string | null;
  /** The upper isParentOf fact holds. */
  upper_holds: boolean | null;
  /** The lower isParentOf fact holds. */
  lower_holds: boolean | null;
  /** The two parenthoods meet in one person, and lead from one person to another. */
  links: boolean | null;
  /** The Property chain rule's switch. */
  chain_is_on: boolean | null;
  /** Whether isGrandparentOf is in the town's ontology. */
  grandparent_is_defined: boolean | null;
  /** This path makes a grandparent: the rule is on, grandparent is in the ontology, both parenthoods hold and they meet. */
  holds: boolean | null;
  /** 1 when the path holds. */
  holds_unit: number | null;
  /** Her isGrandparentOf fact this path would conclude. */
  pair_key: string | null;
  /** The lowest-numbered path that holds between the same two people. */
  first_holding_path: number | null;
  /** The grandparenthood as one conclusion: this path holds and is the first that does. */
  is_concluded: boolean | null;
  _erb_errors?: Record<string, string>;
}

const grandparenthoodsFieldTypes: Record<string, FieldType> = {
  grandparenthood_id: "string",
  name: "*string",
  reasoning: "string",
  upper_link: "string",
  lower_link: "string",
  path_number: "int",
  grandparent: "*string",
  upper_child: "*string",
  lower_parent: "*string",
  grandchild: "*string",
  grandparent_label: "*string",
  grandchild_label: "*string",
  upper_holds: "*bool",
  lower_holds: "*bool",
  links: "*bool",
  chain_is_on: "*bool",
  grandparent_is_defined: "*bool",
  holds: "*bool",
  holds_unit: "*int",
  pair_key: "*string",
  first_holding_path: "*int",
  is_concluded: "*bool",
};

/** Computes the Name calculated field.
 *  The grandparenthood in words, or why this pair is none.
 *  Formula: =IF({{Links}}, CONCAT({{GrandparentLabel}}, " is grandparent of ", {{GrandchildLabel}}), CONCAT("(", {{UpperLink}}, " does not lead to ", {{LowerLink}}, ")")) */
export function calcGrandparenthoodsName(tc: GrandparenthoodsRow): string | null {
  return toStringPtr(erbIf(erbBool3(vBool(tc.links)), () => erbConcat(erbText(vStr(tc.grandparent_label)), vS(" is grandparent of "), erbText(vStr(tc.grandchild_label))), () => erbConcat(vS("("), erbText(vStrPlain(tc.upper_link)), vS(" does not lead to "), erbText(vStrPlain(tc.lower_link)), vS(")"))));
}

/** Computes the Links calculated field.
 *  The two parenthoods meet in one person, and lead from one person to another.
 *  Formula: =AND({{UpperChild}} = {{LowerParent}}, {{Grandparent}} <> {{Grandchild}}) */
export function calcGrandparenthoodsLinks(tc: GrandparenthoodsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(erbEq(vStr(tc.upper_child), vStr(tc.lower_parent))), erbBool3(erbNe(vStr(tc.grandparent), vStr(tc.grandchild)))));
}

/** Computes the Holds calculated field.
 *  This path makes a grandparent: the rule is on, grandparent is in the ontology, both parenthoods hold and they meet.
 *  Formula: =IF(AND({{Links}}, {{ChainIsOn}}, {{GrandparentIsDefined}}, {{UpperHolds}}, {{LowerHolds}}), TRUE()) */
export function calcGrandparenthoodsHolds(tc: GrandparenthoodsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.links)), erbBool3(vBool(tc.chain_is_on)), erbBool3(vBool(tc.grandparent_is_defined)), erbBool3(vBool(tc.upper_holds)), erbBool3(vBool(tc.lower_holds)))), () => vB(true), () => Null));
}

/** Computes the HoldsUnit calculated field.
 *  1 when the path holds.
 *  Formula: =IF({{Holds}}, 1, 0) */
export function calcGrandparenthoodsHoldsUnit(tc: GrandparenthoodsRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.holds)), () => vI(1), () => vI(0))));
}

/** Computes the PairKey calculated field.
 *  Her isGrandparentOf fact this path would conclude.
 *  Formula: =IF({{Links}}, CONCAT({{Grandparent}}, "|isGrandparentOf|", {{Grandchild}}), "") */
export function calcGrandparenthoodsPairKey(tc: GrandparenthoodsRow): string | null {
  return toStringPtr(erbIf(erbBool3(vBool(tc.links)), () => erbConcat(erbText(vStr(tc.grandparent)), vS("|isGrandparentOf|"), erbText(vStr(tc.grandchild))), () => vS("")));
}

/** Computes the IsConcluded calculated field.
 *  The grandparenthood as one conclusion: this path holds and is the first that does.
 *  Formula: =IF(AND({{Holds}}, {{PathNumber}} = {{FirstHoldingPath}}), TRUE()) */
export function calcGrandparenthoodsIsConcluded(tc: GrandparenthoodsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.holds)), erbBool3(erbEq(erbNullif(vIntPlain(tc.path_number)), vInt(tc.first_holding_path))))), () => vB(true), () => Null));
}

/** Computes every calculated field of the row in dependency order. */
export function computeGrandparenthoods(tc: GrandparenthoodsRow): GrandparenthoodsRow {
  // Level 1
  calcGuard(tc, grandparenthoodsFieldTypes, "links", () => { tc.links = calcGrandparenthoodsLinks(tc); });
  // Level 2
  calcGuard(tc, grandparenthoodsFieldTypes, "name", () => { tc.name = calcGrandparenthoodsName(tc); });
  calcGuard(tc, grandparenthoodsFieldTypes, "holds", () => { tc.holds = calcGrandparenthoodsHolds(tc); });
  calcGuard(tc, grandparenthoodsFieldTypes, "pair_key", () => { tc.pair_key = calcGrandparenthoodsPairKey(tc); });
  // Level 3
  calcGuard(tc, grandparenthoodsFieldTypes, "holds_unit", () => { tc.holds_unit = calcGrandparenthoodsHoldsUnit(tc); });
  calcGuard(tc, grandparenthoodsFieldTypes, "is_concluded", () => { tc.is_concluded = calcGrandparenthoodsIsConcluded(tc); });
  return tc;
}

/** Reads Grandparenthoods rows from a JSON array file. */
export function loadGrandparenthoodsRows(file: string): GrandparenthoodsRow[] {
  return loadRows(file, { fields: grandparenthoodsFieldTypes }) as unknown as GrandparenthoodsRow[];
}

// =============================================================================
// ANCESTRIES TABLE
// Her fact isAncestorOf, which this rebuild added: one candidate row for every ordered pair of individuals (a formula cannot add a row). The pair holds when somebody stated it (IsStated), when the Subproperty rule is on and the first is known to be the second's parent, or when the Transitive rule joins two ancestries that meet (AncestryPaths). The Transitive rule is applied in three rounds, each doubling the reach, and Reasoning.IsComplete says whether a fourth would add anything. A closure field would say the same in one line, but its edges would have to be the parenthoods that hold, which is computed, and a workbook cannot close over a computed column.
// =============================================================================

/** A row in the Ancestries table. */
export interface AncestriesRow {
  /** Key of the candidate: her fact's own key, ancestor|isAncestorOf|descendant. */
  ancestry_id: string;
  /** The ancestry in words. */
  name: string | null;
  /** The world this row belongs to. */
  reasoning: string;
  /** The one who would be the ancestor. */
  ancestor: string;
  /** The one who would be the descendant. */
  descendant: string;
  /** A number of its own for each candidate. */
  pair_number: number;
  /** Her fact isAncestorOf, stated outright. Nobody has to state one: the Subproperty and Transitive rules conclude them. */
  is_stated: boolean;
  /** The ancestor's name. */
  ancestor_label: string | null;
  /** The descendant's name. */
  descendant_label: string | null;
  /** The Subproperty rule's switch. */
  subproperty_is_on: boolean | null;
  /** Whether isAncestorOf is in the town's ontology. */
  ancestor_is_defined: boolean | null;
  /** The pair as a parenthood names it: ancestor|descendant. */
  pair_key: string | null;
  /** Parenthoods between the two that hold as parent-of: stated from the parent's end, or from the child's with the Inverse rule on. */
  holding_parenthood_count: number | null;
  /** The Subproperty rule: a parent is also an ancestor. True when the rule is on, ancestor is in the ontology and the first is known to be the second's parent. */
  follows_from_parenthood: boolean | null;
  /** TRUE when the ancestry is stated or follows from a parenthood: what the Transitive rule starts from. TRUE or not known, never FALSE. */
  holds_directly: boolean | null;
  /** Paths that conclude this ancestry in the first round. */
  count_of_paths_in_round1: number | null;
  /** TRUE when the ancestry holds by the end of the first round: every line of up to 2 links. TRUE or not known, never FALSE. */
  holds_after_round1: boolean | null;
  /** Paths that conclude this ancestry in the second round. */
  count_of_paths_in_round2: number | null;
  /** TRUE when the ancestry holds by the end of the second round: every line of up to 4 links. TRUE or not known, never FALSE. */
  holds_after_round2: boolean | null;
  /** Paths that conclude this ancestry in the third round. */
  count_of_paths_in_round3: number | null;
  /** TRUE when the ancestry holds by the end of the third round: every line of up to 8 links. TRUE or not known, never FALSE. */
  holds_after_round3: boolean | null;
  /** Her fact isAncestorOf: TRUE when stated, or concluded by the Subproperty or the Transitive rule. TRUE or not known, never FALSE. */
  holds: boolean | null;
  /** TRUE when the ancestry holds and nobody stated it. */
  is_concluded: boolean | null;
  /** A conclusion of the Subproperty rule: the ancestor is the descendant's parent. */
  is_concluded_from_parenthood: boolean | null;
  /** A conclusion of the Transitive rule: an ancestor of an ancestor. */
  is_concluded_through_others: boolean | null;
  /** Paths whose two halves hold while this ancestry does not: what a further round would conclude. */
  count_of_pending_paths: number | null;
  /** True when the Transitive rule concludes this ancestry and three rounds did not reach it. */
  is_pending: boolean | null;
  _erb_errors?: Record<string, string>;
}

const ancestriesFieldTypes: Record<string, FieldType> = {
  ancestry_id: "string",
  name: "*string",
  reasoning: "string",
  ancestor: "string",
  descendant: "string",
  pair_number: "int",
  is_stated: "bool",
  ancestor_label: "*string",
  descendant_label: "*string",
  subproperty_is_on: "*bool",
  ancestor_is_defined: "*bool",
  pair_key: "*string",
  holding_parenthood_count: "*int",
  follows_from_parenthood: "*bool",
  holds_directly: "*bool",
  count_of_paths_in_round1: "*int",
  holds_after_round1: "*bool",
  count_of_paths_in_round2: "*int",
  holds_after_round2: "*bool",
  count_of_paths_in_round3: "*int",
  holds_after_round3: "*bool",
  holds: "*bool",
  is_concluded: "*bool",
  is_concluded_from_parenthood: "*bool",
  is_concluded_through_others: "*bool",
  count_of_pending_paths: "*int",
  is_pending: "*bool",
};

/** Computes the Name calculated field.
 *  The ancestry in words.
 *  Formula: =CONCAT({{AncestorLabel}}, " is ancestor of ", {{DescendantLabel}}) */
export function calcAncestriesName(tc: AncestriesRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.ancestor_label)), vS(" is ancestor of "), erbText(vStr(tc.descendant_label))));
}

/** Computes the PairKey calculated field.
 *  The pair as a parenthood names it: ancestor|descendant.
 *  Formula: =CONCAT({{Ancestor}}, "|", {{Descendant}}) */
export function calcAncestriesPairKey(tc: AncestriesRow): string | null {
  return toStringPtr(erbConcat(erbText(vStrPlain(tc.ancestor)), vS("|"), erbText(vStrPlain(tc.descendant))));
}

/** Computes the FollowsFromParenthood calculated field.
 *  The Subproperty rule: a parent is also an ancestor. True when the rule is on, ancestor is in the ontology and the first is known to be the second's parent.
 *  Formula: =AND({{SubpropertyIsOn}}, {{AncestorIsDefined}}, {{HoldingParenthoodCount}} > 0) */
export function calcAncestriesFollowsFromParenthood(tc: AncestriesRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(vBool(tc.subproperty_is_on)), erbBool3(vBool(tc.ancestor_is_defined)), erbBool3(erbCmp(vInt(tc.holding_parenthood_count), ">", vI(0)))));
}

/** Computes the HoldsDirectly calculated field.
 *  TRUE when the ancestry is stated or follows from a parenthood: what the Transitive rule starts from. TRUE or not known, never FALSE.
 *  Formula: =IF(OR({{IsStated}}, {{FollowsFromParenthood}}), TRUE()) */
export function calcAncestriesHoldsDirectly(tc: AncestriesRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbIsTrue(vBoolPlain(tc.is_stated)), erbBool3(vBool(tc.follows_from_parenthood)))), () => vB(true), () => Null));
}

/** Computes the HoldsAfterRound1 calculated field.
 *  TRUE when the ancestry holds by the end of the first round: every line of up to 2 links. TRUE or not known, never FALSE.
 *  Formula: =IF(OR({{HoldsDirectly}}, {{CountOfPathsInRound1}} > 0), TRUE()) */
export function calcAncestriesHoldsAfterRound1(tc: AncestriesRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.holds_directly)), erbBool3(erbCmp(vInt(tc.count_of_paths_in_round1), ">", vI(0))))), () => vB(true), () => Null));
}

/** Computes the HoldsAfterRound2 calculated field.
 *  TRUE when the ancestry holds by the end of the second round: every line of up to 4 links. TRUE or not known, never FALSE.
 *  Formula: =IF(OR({{HoldsAfterRound1}}, {{CountOfPathsInRound2}} > 0), TRUE()) */
export function calcAncestriesHoldsAfterRound2(tc: AncestriesRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.holds_after_round1)), erbBool3(erbCmp(vInt(tc.count_of_paths_in_round2), ">", vI(0))))), () => vB(true), () => Null));
}

/** Computes the HoldsAfterRound3 calculated field.
 *  TRUE when the ancestry holds by the end of the third round: every line of up to 8 links. TRUE or not known, never FALSE.
 *  Formula: =IF(OR({{HoldsAfterRound2}}, {{CountOfPathsInRound3}} > 0), TRUE()) */
export function calcAncestriesHoldsAfterRound3(tc: AncestriesRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.holds_after_round2)), erbBool3(erbCmp(vInt(tc.count_of_paths_in_round3), ">", vI(0))))), () => vB(true), () => Null));
}

/** Computes the Holds calculated field.
 *  Her fact isAncestorOf: TRUE when stated, or concluded by the Subproperty or the Transitive rule. TRUE or not known, never FALSE.
 *  Formula: =IF({{HoldsAfterRound3}}, TRUE()) */
export function calcAncestriesHolds(tc: AncestriesRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(vBool(tc.holds_after_round3)), () => vB(true), () => Null));
}

/** Computes the IsConcluded calculated field.
 *  TRUE when the ancestry holds and nobody stated it.
 *  Formula: =IF(AND({{Holds}}, NOT({{IsStated}})), TRUE()) */
export function calcAncestriesIsConcluded(tc: AncestriesRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.holds)), erbBool3(erbNot(erbIsTrue(vBoolPlain(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the IsConcludedFromParenthood calculated field.
 *  A conclusion of the Subproperty rule: the ancestor is the descendant's parent.
 *  Formula: =IF(AND({{IsConcluded}}, {{FollowsFromParenthood}}), TRUE()) */
export function calcAncestriesIsConcludedFromParenthood(tc: AncestriesRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_concluded)), erbBool3(vBool(tc.follows_from_parenthood)))), () => vB(true), () => Null));
}

/** Computes the IsConcludedThroughOthers calculated field.
 *  A conclusion of the Transitive rule: an ancestor of an ancestor.
 *  Formula: =IF(AND({{IsConcluded}}, NOT({{FollowsFromParenthood}})), TRUE()) */
export function calcAncestriesIsConcludedThroughOthers(tc: AncestriesRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_concluded)), erbBool3(erbNot(erbBool3(vBool(tc.follows_from_parenthood)))))), () => vB(true), () => Null));
}

/** Computes the IsPending calculated field.
 *  True when the Transitive rule concludes this ancestry and three rounds did not reach it.
 *  Formula: ={{CountOfPendingPaths}} > 0 */
export function calcAncestriesIsPending(tc: AncestriesRow): boolean | null {
  return toBoolPtr(erbCmp(vInt(tc.count_of_pending_paths), ">", vI(0)));
}

/** Computes every calculated field of the row in dependency order. */
export function computeAncestries(tc: AncestriesRow): AncestriesRow {
  // Level 1
  calcGuard(tc, ancestriesFieldTypes, "name", () => { tc.name = calcAncestriesName(tc); });
  calcGuard(tc, ancestriesFieldTypes, "pair_key", () => { tc.pair_key = calcAncestriesPairKey(tc); });
  calcGuard(tc, ancestriesFieldTypes, "follows_from_parenthood", () => { tc.follows_from_parenthood = calcAncestriesFollowsFromParenthood(tc); });
  calcGuard(tc, ancestriesFieldTypes, "is_pending", () => { tc.is_pending = calcAncestriesIsPending(tc); });
  // Level 2
  calcGuard(tc, ancestriesFieldTypes, "holds_directly", () => { tc.holds_directly = calcAncestriesHoldsDirectly(tc); });
  // Level 3
  calcGuard(tc, ancestriesFieldTypes, "holds_after_round1", () => { tc.holds_after_round1 = calcAncestriesHoldsAfterRound1(tc); });
  // Level 4
  calcGuard(tc, ancestriesFieldTypes, "holds_after_round2", () => { tc.holds_after_round2 = calcAncestriesHoldsAfterRound2(tc); });
  // Level 5
  calcGuard(tc, ancestriesFieldTypes, "holds_after_round3", () => { tc.holds_after_round3 = calcAncestriesHoldsAfterRound3(tc); });
  // Level 6
  calcGuard(tc, ancestriesFieldTypes, "holds", () => { tc.holds = calcAncestriesHolds(tc); });
  // Level 7
  calcGuard(tc, ancestriesFieldTypes, "is_concluded", () => { tc.is_concluded = calcAncestriesIsConcluded(tc); });
  // Level 8
  calcGuard(tc, ancestriesFieldTypes, "is_concluded_from_parenthood", () => { tc.is_concluded_from_parenthood = calcAncestriesIsConcludedFromParenthood(tc); });
  calcGuard(tc, ancestriesFieldTypes, "is_concluded_through_others", () => { tc.is_concluded_through_others = calcAncestriesIsConcludedThroughOthers(tc); });
  return tc;
}

/** Reads Ancestries rows from a JSON array file. */
export function loadAncestriesRows(file: string): AncestriesRow[] {
  return loadRows(file, { fields: ancestriesFieldTypes }) as unknown as AncestriesRow[];
}

// =============================================================================
// ANCESTRYPATHS TABLE
// Her Transitive rule (an ancestor of an ancestor is an ancestor), as rows: two ancestries that meet in the middle are a candidate for the ancestry they make up. Each round reads what held after the round before, so the reach doubles: two links after the first, four after the second, up to 8 after the third. A path whose halves hold while its whole does not is pending, and Reasoning counts those.
// =============================================================================

/** A row in the AncestryPaths table. */
export interface AncestryPathsRow {
  /** Key of the candidate: the upper ancestry then the lower one. */
  ancestry_path_id: string;
  /** The path in words. */
  name: string | null;
  /** The world this row belongs to. */
  reasoning: string;
  /** The ancestry nearer the ancestor: from the ancestor to the one in the middle. */
  upper: string;
  /** The ancestry nearer the descendant: from the one in the middle to the descendant. */
  lower: string;
  /** The ancestry the two make up: from the upper one's ancestor to the lower one's descendant. */
  whole: string;
  /** A number of its own for each candidate. */
  path_number: number;
  /** The ancestor's name. */
  ancestor_label: string | null;
  /** The name of the one in the middle. */
  middle_label: string | null;
  /** The descendant's name. */
  descendant_label: string | null;
  /** The Transitive rule's switch. */
  transitive_is_on: boolean | null;
  /** Whether the upper ancestry holds before the first round. */
  upper_holds_directly: boolean | null;
  /** Whether the lower ancestry holds before the first round. */
  lower_holds_directly: boolean | null;
  /** Whether the upper ancestry holds after the first round. */
  upper_holds_after_round1: boolean | null;
  /** Whether the lower ancestry holds after the first round. */
  lower_holds_after_round1: boolean | null;
  /** Whether the upper ancestry holds after the second round. */
  upper_holds_after_round2: boolean | null;
  /** Whether the lower ancestry holds after the second round. */
  lower_holds_after_round2: boolean | null;
  /** Whether the upper ancestry holds. */
  upper_holds: boolean | null;
  /** Whether the lower ancestry holds. */
  lower_holds: boolean | null;
  /** Whether the ancestry the two make up holds. */
  whole_holds: boolean | null;
  /** 1 when the Transitive rule is on and both halves hold going into the first round. */
  fires_in_round1_unit: number | null;
  /** 1 when the Transitive rule is on and both halves hold going into the second round. */
  fires_in_round2_unit: number | null;
  /** 1 when the Transitive rule is on and both halves hold going into the third round. */
  fires_in_round3_unit: number | null;
  /** 1 when the Transitive rule is on and both halves hold, and the whole does not: three rounds were not enough to reach it. */
  pending_unit: number | null;
  _erb_errors?: Record<string, string>;
}

const ancestryPathsFieldTypes: Record<string, FieldType> = {
  ancestry_path_id: "string",
  name: "*string",
  reasoning: "string",
  upper: "string",
  lower: "string",
  whole: "string",
  path_number: "int",
  ancestor_label: "*string",
  middle_label: "*string",
  descendant_label: "*string",
  transitive_is_on: "*bool",
  upper_holds_directly: "*bool",
  lower_holds_directly: "*bool",
  upper_holds_after_round1: "*bool",
  lower_holds_after_round1: "*bool",
  upper_holds_after_round2: "*bool",
  lower_holds_after_round2: "*bool",
  upper_holds: "*bool",
  lower_holds: "*bool",
  whole_holds: "*bool",
  fires_in_round1_unit: "*int",
  fires_in_round2_unit: "*int",
  fires_in_round3_unit: "*int",
  pending_unit: "*int",
};

/** Computes the Name calculated field.
 *  The path in words.
 *  Formula: =CONCAT({{AncestorLabel}}, " is ancestor of ", {{DescendantLabel}}, " through ", {{MiddleLabel}}) */
export function calcAncestryPathsName(tc: AncestryPathsRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.ancestor_label)), vS(" is ancestor of "), erbText(vStr(tc.descendant_label)), vS(" through "), erbText(vStr(tc.middle_label))));
}

/** Computes the FiresInRound1Unit calculated field.
 *  1 when the Transitive rule is on and both halves hold going into the first round.
 *  Formula: =IF(AND({{TransitiveIsOn}}, {{UpperHoldsDirectly}}, {{LowerHoldsDirectly}}), 1, 0) */
export function calcAncestryPathsFiresInRound1Unit(tc: AncestryPathsRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.transitive_is_on)), erbBool3(vBool(tc.upper_holds_directly)), erbBool3(vBool(tc.lower_holds_directly)))), () => vI(1), () => vI(0))));
}

/** Computes the FiresInRound2Unit calculated field.
 *  1 when the Transitive rule is on and both halves hold going into the second round.
 *  Formula: =IF(AND({{TransitiveIsOn}}, {{UpperHoldsAfterRound1}}, {{LowerHoldsAfterRound1}}), 1, 0) */
export function calcAncestryPathsFiresInRound2Unit(tc: AncestryPathsRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.transitive_is_on)), erbBool3(vBool(tc.upper_holds_after_round1)), erbBool3(vBool(tc.lower_holds_after_round1)))), () => vI(1), () => vI(0))));
}

/** Computes the FiresInRound3Unit calculated field.
 *  1 when the Transitive rule is on and both halves hold going into the third round.
 *  Formula: =IF(AND({{TransitiveIsOn}}, {{UpperHoldsAfterRound2}}, {{LowerHoldsAfterRound2}}), 1, 0) */
export function calcAncestryPathsFiresInRound3Unit(tc: AncestryPathsRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.transitive_is_on)), erbBool3(vBool(tc.upper_holds_after_round2)), erbBool3(vBool(tc.lower_holds_after_round2)))), () => vI(1), () => vI(0))));
}

/** Computes the PendingUnit calculated field.
 *  1 when the Transitive rule is on and both halves hold, and the whole does not: three rounds were not enough to reach it.
 *  Formula: =IF(AND({{TransitiveIsOn}}, {{UpperHolds}}, {{LowerHolds}}, NOT({{WholeHolds}})), 1, 0) */
export function calcAncestryPathsPendingUnit(tc: AncestryPathsRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.transitive_is_on)), erbBool3(vBool(tc.upper_holds)), erbBool3(vBool(tc.lower_holds)), erbBool3(erbNot(erbBool3(vBool(tc.whole_holds)))))), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeAncestryPaths(tc: AncestryPathsRow): AncestryPathsRow {
  // Level 1
  calcGuard(tc, ancestryPathsFieldTypes, "name", () => { tc.name = calcAncestryPathsName(tc); });
  calcGuard(tc, ancestryPathsFieldTypes, "fires_in_round1_unit", () => { tc.fires_in_round1_unit = calcAncestryPathsFiresInRound1Unit(tc); });
  calcGuard(tc, ancestryPathsFieldTypes, "fires_in_round2_unit", () => { tc.fires_in_round2_unit = calcAncestryPathsFiresInRound2Unit(tc); });
  calcGuard(tc, ancestryPathsFieldTypes, "fires_in_round3_unit", () => { tc.fires_in_round3_unit = calcAncestryPathsFiresInRound3Unit(tc); });
  calcGuard(tc, ancestryPathsFieldTypes, "pending_unit", () => { tc.pending_unit = calcAncestryPathsPendingUnit(tc); });
  return tc;
}

/** Reads AncestryPaths rows from a JSON array file. */
export function loadAncestryPathsRows(file: string): AncestryPathsRow[] {
  return loadRows(file, { fields: ancestryPathsFieldTypes }) as unknown as AncestryPathsRow[];
}

// =============================================================================
// GRADELEVELRECORDS TABLE
// Every grade level stated for an individual, kept when a later one replaces it: her page keeps one current grade. Which one is in effect is time (which was stated last); a record can also be switched off.
// =============================================================================

/** A row in the GradeLevelRecords table. */
export interface GradeLevelRecordsRow {
  /** Key of the record: individual|hasGradeLevel|when it was stated. */
  grade_level_record_id: string;
  /** The stated fact in words. */
  name: string | null;
  /** The world this row belongs to. */
  reasoning: string;
  /** Whose record this is. */
  individual: string;
  /** The individual's name. */
  individual_label: string | null;
  /** The value stated. */
  grade_level: number;
  /** When it was stated: a later statement has a higher number. */
  stated_seq: number;
  /** The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself. */
  is_on: boolean;
  /** When the individual's latest record of this kind was stated. */
  individual_latest_seq: number | null;
  /** This is the record in effect: the latest one stated, and switched on. */
  is_current: boolean | null;
  _erb_errors?: Record<string, string>;
}

const gradeLevelRecordsFieldTypes: Record<string, FieldType> = {
  grade_level_record_id: "string",
  name: "*string",
  reasoning: "string",
  individual: "string",
  individual_label: "*string",
  grade_level: "int",
  stated_seq: "int",
  is_on: "bool",
  individual_latest_seq: "*int",
  is_current: "*bool",
};

/** Computes the Name calculated field.
 *  The stated fact in words.
 *  Formula: =CONCAT({{IndividualLabel}}, " has grade level ", {{GradeLevel}}) */
export function calcGradeLevelRecordsName(tc: GradeLevelRecordsRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.individual_label)), vS(" has grade level "), erbText(vIntPlain(tc.grade_level))));
}

/** Computes the IsCurrent calculated field.
 *  This is the record in effect: the latest one stated, and switched on.
 *  Formula: =AND({{IsOn}}, {{StatedSeq}} = {{IndividualLatestSeq}}) */
export function calcGradeLevelRecordsIsCurrent(tc: GradeLevelRecordsRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBoolPlain(tc.is_on)), erbBool3(erbEq(erbNullif(vIntPlain(tc.stated_seq)), vInt(tc.individual_latest_seq)))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeGradeLevelRecords(tc: GradeLevelRecordsRow): GradeLevelRecordsRow {
  // Level 1
  calcGuard(tc, gradeLevelRecordsFieldTypes, "name", () => { tc.name = calcGradeLevelRecordsName(tc); });
  calcGuard(tc, gradeLevelRecordsFieldTypes, "is_current", () => { tc.is_current = calcGradeLevelRecordsIsCurrent(tc); });
  return tc;
}

/** Reads GradeLevelRecords rows from a JSON array file. */
export function loadGradeLevelRecordsRows(file: string): GradeLevelRecordsRow[] {
  return loadRows(file, { fields: gradeLevelRecordsFieldTypes }) as unknown as GradeLevelRecordsRow[];
}

// =============================================================================
// ROLERECORDS TABLE
// Every role stated for an individual; the latest one stated is in effect, like a grade level.
// =============================================================================

/** A row in the RoleRecords table. */
export interface RoleRecordsRow {
  /** Key of the record: individual|hasRole|when it was stated. */
  role_record_id: string;
  /** The stated fact in words. */
  name: string | null;
  /** The world this row belongs to. */
  reasoning: string;
  /** Whose record this is. */
  individual: string;
  /** The individual's name. */
  individual_label: string | null;
  /** The value stated. */
  role: string;
  /** When it was stated: a later statement has a higher number. */
  stated_seq: number;
  /** The statement is switched on. One switched off still counts as the latest: it replaces the earlier ones without being in effect itself. */
  is_on: boolean;
  /** When the individual's latest record of this kind was stated. */
  individual_latest_seq: number | null;
  /** This is the record in effect: the latest one stated, and switched on. */
  is_current: boolean | null;
  _erb_errors?: Record<string, string>;
}

const roleRecordsFieldTypes: Record<string, FieldType> = {
  role_record_id: "string",
  name: "*string",
  reasoning: "string",
  individual: "string",
  individual_label: "*string",
  role: "string",
  stated_seq: "int",
  is_on: "bool",
  individual_latest_seq: "*int",
  is_current: "*bool",
};

/** Computes the Name calculated field.
 *  The stated fact in words.
 *  Formula: =CONCAT({{IndividualLabel}}, " has role ", {{Role}}) */
export function calcRoleRecordsName(tc: RoleRecordsRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.individual_label)), vS(" has role "), erbText(vStrPlain(tc.role))));
}

/** Computes the IsCurrent calculated field.
 *  This is the record in effect: the latest one stated, and switched on.
 *  Formula: =AND({{IsOn}}, {{StatedSeq}} = {{IndividualLatestSeq}}) */
export function calcRoleRecordsIsCurrent(tc: RoleRecordsRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBoolPlain(tc.is_on)), erbBool3(erbEq(erbNullif(vIntPlain(tc.stated_seq)), vInt(tc.individual_latest_seq)))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeRoleRecords(tc: RoleRecordsRow): RoleRecordsRow {
  // Level 1
  calcGuard(tc, roleRecordsFieldTypes, "name", () => { tc.name = calcRoleRecordsName(tc); });
  calcGuard(tc, roleRecordsFieldTypes, "is_current", () => { tc.is_current = calcRoleRecordsIsCurrent(tc); });
  return tc;
}

/** Reads RoleRecords rows from a JSON array file. */
export function loadRoleRecordsRows(file: string): RoleRecordsRow[] {
  return loadRows(file, { fields: roleRecordsFieldTypes }) as unknown as RoleRecordsRow[];
}

// =============================================================================
// OTHERFACTS TABLE
// Stated facts of her ontology that this model has no table or column for: a property nobody has modelled yet, a second age, a fact about a class. They are carried word for word, counted as stated, and go back to her ontology unchanged; no rule here reads them. Give a property a column or a table (and a FactPatterns row) and its facts move there.
// =============================================================================

/** A row in the OtherFacts table. */
export interface OtherFactsRow {
  /** Key of the stated fact: subject|property|object, as her page names it. */
  other_fact_id: string;
  /** The stated fact, in her ontology's own terms. */
  name: string | null;
  /** The world this row belongs to. */
  reasoning: string;
  /** The subject's key in her ontology. */
  subject: string;
  /** The property's key in her ontology. */
  property: string;
  /** The object's key, or the value. */
  object_text: string;
  /** When it was stated. */
  stated_seq: number;
  /** The Symmetric rule's switch. */
  symmetric_is_on: boolean | null;
  /** Whether the fact's property is symmetric. */
  property_is_symmetric: boolean | null;
  /** Whether the fact's property takes individuals as its values (a link) and not a text or a number. */
  property_is_individual: boolean | null;
  /** The fact as one text: its property, its subject and its object. */
  pair_key: string | null;
  /** The same fact read from the other end. */
  reverse_key: string | null;
  /** Facts stating the same link from the other end. */
  reverse_stated_count: number | null;
  /** The other end states it too. */
  reverse_is_stated: boolean | null;
  /** The mirrored fact is a conclusion: the property is a symmetric link, the Symmetric rule is on and the other end did not state it. */
  mirror_is_concluded: boolean | null;
  _erb_errors?: Record<string, string>;
}

const otherFactsFieldTypes: Record<string, FieldType> = {
  other_fact_id: "string",
  name: "*string",
  reasoning: "string",
  subject: "string",
  property: "string",
  object_text: "string",
  stated_seq: "int",
  symmetric_is_on: "*bool",
  property_is_symmetric: "*bool",
  property_is_individual: "*bool",
  pair_key: "*string",
  reverse_key: "*string",
  reverse_stated_count: "*int",
  reverse_is_stated: "*bool",
  mirror_is_concluded: "*bool",
};

/** Computes the Name calculated field.
 *  The stated fact, in her ontology's own terms.
 *  Formula: =CONCAT({{Subject}}, " ", {{Property}}, " ", {{ObjectText}}) */
export function calcOtherFactsName(tc: OtherFactsRow): string | null {
  return toStringPtr(erbConcat(erbText(vStrPlain(tc.subject)), vS(" "), erbText(vStrPlain(tc.property)), vS(" "), erbText(vStrPlain(tc.object_text))));
}

/** Computes the PairKey calculated field.
 *  The fact as one text: its property, its subject and its object.
 *  Formula: =CONCAT({{Property}}, "|", {{Subject}}, "|", {{ObjectText}}) */
export function calcOtherFactsPairKey(tc: OtherFactsRow): string | null {
  return toStringPtr(erbConcat(erbText(vStrPlain(tc.property)), vS("|"), erbText(vStrPlain(tc.subject)), vS("|"), erbText(vStrPlain(tc.object_text))));
}

/** Computes the ReverseKey calculated field.
 *  The same fact read from the other end.
 *  Formula: =CONCAT({{Property}}, "|", {{ObjectText}}, "|", {{Subject}}) */
export function calcOtherFactsReverseKey(tc: OtherFactsRow): string | null {
  return toStringPtr(erbConcat(erbText(vStrPlain(tc.property)), vS("|"), erbText(vStrPlain(tc.object_text)), vS("|"), erbText(vStrPlain(tc.subject))));
}

/** Computes the ReverseIsStated calculated field.
 *  The other end states it too.
 *  Formula: ={{ReverseStatedCount}} > 0 */
export function calcOtherFactsReverseIsStated(tc: OtherFactsRow): boolean | null {
  return toBoolPtr(erbCmp(vInt(tc.reverse_stated_count), ">", vI(0)));
}

/** Computes the MirrorIsConcluded calculated field.
 *  The mirrored fact is a conclusion: the property is a symmetric link, the Symmetric rule is on and the other end did not state it.
 *  Formula: =IF(AND({{SymmetricIsOn}}, {{PropertyIsSymmetric}}, {{PropertyIsIndividual}}, NOT({{ReverseIsStated}})), TRUE()) */
export function calcOtherFactsMirrorIsConcluded(tc: OtherFactsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.symmetric_is_on)), erbBool3(vBool(tc.property_is_symmetric)), erbBool3(vBool(tc.property_is_individual)), erbBool3(erbNot(erbBool3(vBool(tc.reverse_is_stated)))))), () => vB(true), () => Null));
}

/** Computes every calculated field of the row in dependency order. */
export function computeOtherFacts(tc: OtherFactsRow): OtherFactsRow {
  // Level 1
  calcGuard(tc, otherFactsFieldTypes, "name", () => { tc.name = calcOtherFactsName(tc); });
  calcGuard(tc, otherFactsFieldTypes, "pair_key", () => { tc.pair_key = calcOtherFactsPairKey(tc); });
  calcGuard(tc, otherFactsFieldTypes, "reverse_key", () => { tc.reverse_key = calcOtherFactsReverseKey(tc); });
  calcGuard(tc, otherFactsFieldTypes, "reverse_is_stated", () => { tc.reverse_is_stated = calcOtherFactsReverseIsStated(tc); });
  // Level 2
  calcGuard(tc, otherFactsFieldTypes, "mirror_is_concluded", () => { tc.mirror_is_concluded = calcOtherFactsMirrorIsConcluded(tc); });
  return tc;
}

/** Reads OtherFacts rows from a JSON array file. */
export function loadOtherFactsRows(file: string): OtherFactsRow[] {
  return loadRows(file, { fields: otherFactsFieldTypes }) as unknown as OtherFactsRow[];
}

// =============================================================================
// OTHERPROPERTIES TABLE
// Her properties that no FactPatterns row gives a table or a column: a property added in her ontology or its concept form (favoriteColor, say). Each is a row here, as her Properties table has it, so this model can say whatever her ontology can; the values stated with it are OtherFacts. The rows follow her ontology (it is where a property is added, renamed or removed). Give a property a column or a table and a FactPatterns row, and it leaves this table.
// =============================================================================

/** A row in the OtherProperties table. */
export interface OtherPropertiesRow {
  /** The property's key in her ontology. */
  other_property_id: string;
  /** The property, as the page words it. */
  name: string | null;
  /** The world this row belongs to. */
  reasoning: string;
  /** How the page words the property. */
  label: string;
  /** datatype (its value is a value, such as a colour) or object (its value is another individual). */
  property_kind: string;
  /** The kind of value a datatype property takes, as her ontology says it (xsd:string). */
  datatype: string | null;
  /** The class of what the property is about, if her ontology says one. */
  domain_class: string | null;
  /** The class of the individual an object property points at, if her ontology says one. */
  range_class: string | null;
  /** Her ontology keeps one current value of the property per individual. */
  has_one_current_value: boolean;
  /** Whether the property is symmetric in her ontology: with the Symmetric rule on, a fact stated one way is concluded the other (OtherFacts MirrorIsConcluded). */
  is_symmetric: boolean | null;
  /** Position among her properties. */
  sort_order: number;
  /** Its values are individuals of the town (an object property), not values such as a colour. */
  value_is_individual: boolean | null;
  /** Stated facts that use the property. */
  count_of_stated_facts: number | null;
  _erb_errors?: Record<string, string>;
}

const otherPropertiesFieldTypes: Record<string, FieldType> = {
  other_property_id: "string",
  name: "*string",
  reasoning: "string",
  label: "string",
  property_kind: "string",
  datatype: "*string",
  domain_class: "*string",
  range_class: "*string",
  has_one_current_value: "bool",
  is_symmetric: "*bool",
  sort_order: "int",
  value_is_individual: "*bool",
  count_of_stated_facts: "*int",
};

/** Computes the Name calculated field.
 *  The property, as the page words it.
 *  Formula: ={{Label}} */
export function calcOtherPropertiesName(tc: OtherPropertiesRow): string | null {
  return toStringPtr(vStrPlain(tc.label));
}

/** Computes the ValueIsIndividual calculated field.
 *  Its values are individuals of the town (an object property), not values such as a colour.
 *  Formula: =IF({{PropertyKind}} = "object", TRUE()) */
export function calcOtherPropertiesValueIsIndividual(tc: OtherPropertiesRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbEq(erbNullif(vStrPlain(tc.property_kind)), vS("object"))), () => vB(true), () => Null));
}

/** Computes every calculated field of the row in dependency order. */
export function computeOtherProperties(tc: OtherPropertiesRow): OtherPropertiesRow {
  // Level 1
  calcGuard(tc, otherPropertiesFieldTypes, "name", () => { tc.name = calcOtherPropertiesName(tc); });
  calcGuard(tc, otherPropertiesFieldTypes, "value_is_individual", () => { tc.value_is_individual = calcOtherPropertiesValueIsIndividual(tc); });
  return tc;
}

/** Reads OtherProperties rows from a JSON array file. */
export function loadOtherPropertiesRows(file: string): OtherPropertiesRow[] {
  return loadRows(file, { fields: otherPropertiesFieldTypes }) as unknown as OtherPropertiesRow[];
}

// =============================================================================
// PROPERTYDEFINITIONS TABLE
// Each property a fact can be stated with, and whether it is part of the town's ontology now.
// =============================================================================

/** A row in the PropertyDefinitions table. */
export interface PropertyDefinitionsRow {
  /** The property's key in her ontology. */
  property_definition_id: string;
  /** The property, as the page words it. */
  name: string | null;
  /** The world this row belongs to. */
  reasoning: string;
  /** How the page words the property. */
  label: string;
  /** The property is part of the town's ontology. Switched off, its facts are kept in her ontology but none is in effect, so the town holds none of them and the pages do not offer it. */
  is_defined: boolean;
  /** 1 when this row is isGrandparentOf and it is in the town's ontology. */
  grandparent_defined_unit: number | null;
  /** 1 when this row is isAncestorOf and it is in the town's ontology. */
  ancestor_defined_unit: number | null;
  /** The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other. */
  pick_group: string | null;
  /** Position among her properties. */
  sort_order: number;
  _erb_errors?: Record<string, string>;
}

const propertyDefinitionsFieldTypes: Record<string, FieldType> = {
  property_definition_id: "string",
  name: "*string",
  reasoning: "string",
  label: "string",
  is_defined: "bool",
  grandparent_defined_unit: "*int",
  ancestor_defined_unit: "*int",
  pick_group: "*string",
  sort_order: "int",
};

/** Computes the Name calculated field.
 *  The property, as the page words it.
 *  Formula: ={{Label}} */
export function calcPropertyDefinitionsName(tc: PropertyDefinitionsRow): string | null {
  return toStringPtr(vStrPlain(tc.label));
}

/** Computes the GrandparentDefinedUnit calculated field.
 *  1 when this row is isGrandparentOf and it is in the town's ontology.
 *  Formula: =IF(AND({{IsDefined}}, {{PropertyDefinitionId}} = "isGrandparentOf"), 1, 0) */
export function calcPropertyDefinitionsGrandparentDefinedUnit(tc: PropertyDefinitionsRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbIsTrue(vBoolPlain(tc.is_defined)), erbBool3(erbEq(erbNullif(vStrPlain(tc.property_definition_id)), vS("isGrandparentOf"))))), () => vI(1), () => vI(0))));
}

/** Computes the AncestorDefinedUnit calculated field.
 *  1 when this row is isAncestorOf and it is in the town's ontology.
 *  Formula: =IF(AND({{IsDefined}}, {{PropertyDefinitionId}} = "isAncestorOf"), 1, 0) */
export function calcPropertyDefinitionsAncestorDefinedUnit(tc: PropertyDefinitionsRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(erbAnd(erbIsTrue(vBoolPlain(tc.is_defined)), erbBool3(erbEq(erbNullif(vStrPlain(tc.property_definition_id)), vS("isAncestorOf"))))), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computePropertyDefinitions(tc: PropertyDefinitionsRow): PropertyDefinitionsRow {
  // Level 1
  calcGuard(tc, propertyDefinitionsFieldTypes, "name", () => { tc.name = calcPropertyDefinitionsName(tc); });
  calcGuard(tc, propertyDefinitionsFieldTypes, "grandparent_defined_unit", () => { tc.grandparent_defined_unit = calcPropertyDefinitionsGrandparentDefinedUnit(tc); });
  calcGuard(tc, propertyDefinitionsFieldTypes, "ancestor_defined_unit", () => { tc.ancestor_defined_unit = calcPropertyDefinitionsAncestorDefinedUnit(tc); });
  return tc;
}

/** Reads PropertyDefinitions rows from a JSON array file. */
export function loadPropertyDefinitionsRows(file: string): PropertyDefinitionsRow[] {
  return loadRows(file, { fields: propertyDefinitionsFieldTypes }) as unknown as PropertyDefinitionsRow[];
}

// =============================================================================
// PICKGROUPS TABLE
// The groups the town's pop-up sorts its picks into (a relationship, a rule and a defined class each belong to one, by their PickGroup): a new group is a row. A pick with no group (a property an AI just added) lands in Other.
// =============================================================================

/** A row in the PickGroups table. */
export interface PickGroupsRow {
  /** The key of a group of picks in the town's pop-up. */
  pick_group_id: string;
  /** The group, as the page words it. */
  name: string | null;
  /** How the pop-up words the group. */
  label: string;
  /** What the group is about, in plain words: the hover over its heading. */
  description: string;
  /** Position of the group in the pop-up. */
  sort_order: number;
  _erb_errors?: Record<string, string>;
}

const pickGroupsFieldTypes: Record<string, FieldType> = {
  pick_group_id: "string",
  name: "*string",
  label: "string",
  description: "string",
  sort_order: "int",
};

/** Computes the Name calculated field.
 *  The group, as the page words it.
 *  Formula: ={{Label}} */
export function calcPickGroupsName(tc: PickGroupsRow): string | null {
  return toStringPtr(vStrPlain(tc.label));
}

/** Computes every calculated field of the row in dependency order. */
export function computePickGroups(tc: PickGroupsRow): PickGroupsRow {
  // Level 1
  calcGuard(tc, pickGroupsFieldTypes, "name", () => { tc.name = calcPickGroupsName(tc); });
  return tc;
}

/** Reads PickGroups rows from a JSON array file. */
export function loadPickGroupsRows(file: string): PickGroupsRow[] {
  return loadRows(file, { fields: pickGroupsFieldTypes }) as unknown as PickGroupsRow[];
}

// =============================================================================
// PICKLINKS TABLE
// Connections between picks that no axiom column states (a class the closed world defines, the classes a rule produces); the others are read from ERBTables axioms and ERBFields OWL definitions, never stored here.
// =============================================================================

/** A row in the PickLinks table. */
export interface PickLinksRow {
  /** The key: FromPick|Relation|ToPick. */
  pick_link_id: string;
  /** The connection's key. */
  name: string | null;
  /** A FactPatterns id (rule:domain, defined:isA:BigSchool), a PropertyDefinitions id (attends) or a class name (Student, School). */
  from_pick: string;
  /** produces (a rule makes a class), reads (a class reads another class), counts (a class counts the rows of a relationship), needs (it cannot work without the other: ticking it switches the other on). */
  relation: string;
  /** The other end of the connection. */
  to_pick: string;
  /** True when FromPick cannot work without ToPick: ticking FromPick switches ToPick on, and ToPick cannot be switched off while FromPick is on. */
  is_required: boolean;
  _erb_errors?: Record<string, string>;
}

const pickLinksFieldTypes: Record<string, FieldType> = {
  pick_link_id: "string",
  name: "*string",
  from_pick: "string",
  relation: "string",
  to_pick: "string",
  is_required: "bool",
};

/** Computes the Name calculated field.
 *  The connection's key.
 *  Formula: ={{PickLinkId}} */
export function calcPickLinksName(tc: PickLinksRow): string | null {
  return toStringPtr(vStrPlain(tc.pick_link_id));
}

/** Computes every calculated field of the row in dependency order. */
export function computePickLinks(tc: PickLinksRow): PickLinksRow {
  // Level 1
  calcGuard(tc, pickLinksFieldTypes, "name", () => { tc.name = calcPickLinksName(tc); });
  return tc;
}

/** Reads PickLinks rows from a JSON array file. */
export function loadPickLinksRows(file: string): PickLinksRow[] {
  return loadRows(file, { fields: pickLinksFieldTypes }) as unknown as PickLinksRow[];
}

// =============================================================================
// STREETFEATURES TABLE
// Everything the street can draw, one row each; whether it does now is the field of the one world row the row's SwitchField names. The street shows what it is given: it knows how to draw friends playing, a juggler, siblings fighting, a favorite color, an address, a student's cap, a big school with its bus, an empty school, and nothing of what gives somebody a sibling or makes them a juggler. A row switched off makes the street skip that drawing (the town still holds the fact), so the street can be shown with few of its features or all. The switches are the town's: an unsaved change, part of every version, and a template or a reset brings version 1's.
// =============================================================================

/** A row in the StreetFeatures table. */
export interface StreetFeaturesRow {
  /** The key of one thing the street can draw. */
  street_feature_id: string;
  /** The drawing, as the page words it. */
  name: string | null;
  /** The world this row belongs to. */
  reasoning: string;
  /** How the page words the drawing. */
  label: string;
  /** What the street draws, in plain words, and which fact of the town it reads: the hover over the drawing's switch. */
  description: string;
  /** The heading this feature is listed under in the street's settings (a StreetFeatureGroups row). Blank: listed under Other. */
  street_feature_group: string | null;
  /** The field of the one world row (Reasoning, and the ontology's Graphs row field of the same name) that says whether the street draws this feature. A feature is off only when that field is false. */
  switch_field: string;
  /** Position in the list. */
  sort_order: number;
  _erb_errors?: Record<string, string>;
}

const streetFeaturesFieldTypes: Record<string, FieldType> = {
  street_feature_id: "string",
  name: "*string",
  reasoning: "string",
  label: "string",
  description: "string",
  street_feature_group: "*string",
  switch_field: "string",
  sort_order: "int",
};

/** Computes the Name calculated field.
 *  The drawing, as the page words it.
 *  Formula: ={{Label}} */
export function calcStreetFeaturesName(tc: StreetFeaturesRow): string | null {
  return toStringPtr(vStrPlain(tc.label));
}

/** Computes every calculated field of the row in dependency order. */
export function computeStreetFeatures(tc: StreetFeaturesRow): StreetFeaturesRow {
  // Level 1
  calcGuard(tc, streetFeaturesFieldTypes, "name", () => { tc.name = calcStreetFeaturesName(tc); });
  return tc;
}

/** Reads StreetFeatures rows from a JSON array file. */
export function loadStreetFeaturesRows(file: string): StreetFeaturesRow[] {
  return loadRows(file, { fields: streetFeaturesFieldTypes }) as unknown as StreetFeaturesRow[];
}

// =============================================================================
// STREETFEATUREGROUPS TABLE
// The headings the street's settings group its features under. A catalog: which features are on is said by the world row (each feature's SwitchField).
// =============================================================================

/** A row in the StreetFeatureGroups table. */
export interface StreetFeatureGroupsRow {
  /** The key of a group of street features (outAndAbout...). */
  street_feature_group_id: string;
  /** The group's name. */
  name: string | null;
  /** The group's heading in the street's settings. */
  label: string;
  /** What the group's features have in common: the hover of its heading. */
  description: string;
  /** Order of the groups in the street's settings. */
  sort_order: number;
  _erb_errors?: Record<string, string>;
}

const streetFeatureGroupsFieldTypes: Record<string, FieldType> = {
  street_feature_group_id: "string",
  name: "*string",
  label: "string",
  description: "string",
  sort_order: "int",
};

/** Computes the Name calculated field.
 *  The group's name.
 *  Formula: ={{Label}} */
export function calcStreetFeatureGroupsName(tc: StreetFeatureGroupsRow): string | null {
  return toStringPtr(vStrPlain(tc.label));
}

/** Computes every calculated field of the row in dependency order. */
export function computeStreetFeatureGroups(tc: StreetFeatureGroupsRow): StreetFeatureGroupsRow {
  // Level 1
  calcGuard(tc, streetFeatureGroupsFieldTypes, "name", () => { tc.name = calcStreetFeatureGroupsName(tc); });
  return tc;
}

/** Reads StreetFeatureGroups rows from a JSON array file. */
export function loadStreetFeatureGroupsRows(file: string): StreetFeatureGroupsRow[] {
  return loadRows(file, { fields: streetFeatureGroupsFieldTypes }) as unknown as StreetFeatureGroupsRow[];
}

// =============================================================================
// FACTPATTERNS TABLE
// Where each kind of fact of her ontology lives in this model, and where each of her conclusions shows. This is the contract the two rulebooks are kept level by: tools/ontology-to-sdlaf.mjs fills this model's rows from her stated facts, tools/sdlaf-to-ontology.mjs states this model's rows as her facts, and a test holds the two to the same conclusions. Kinds: things (the table of individuals: its Label, SortOrder and Portrait are the thing's), portraits (the pictures, the same rows in both), class (an asserted class is a yes/no column), attribute (a value is a column), record (each statement is a row, the latest in effect), link (a row between two individuals; a flag when one table holds two properties, and when the table's rows are candidates: the flag then says which candidate is stated), other (carried word for word), properties (her properties no pattern names, as rows, so the model can say whatever her ontology can: its ObjectField words the property, its FlagField says its values are individuals), pairs (candidate rows: every ordered pair of another table's rows; with StartField and EndField, only two rows that meet, the first one's end being the second one's start; with WholeField, only where the source table has the row running from the first one's start to the second one's end, which the candidate then links to), lineage (the link the family tree is drawn by: its subject stands a generation above its object), conclusion and contradiction (the computed flag that says so), pending (a count of conclusions the rounds did not reach), switch (a rule's switch), total (a count of the whole town), setting (a value of the world row the rules read; ObjectField names the field, which the ontology's world row has under the same name), street (a setting of the street's picture, held the same way), features (the catalog of what the street can draw: its FlagField names the column that holds each row's switch, a field of the world row), featureGroups, groups and pickLinks (the catalogs the pages group and relate the picks by), defined (a class the model works out; SwitchField is its switch on the world row), definitions (her properties as rows). A conclusion or a contradiction also names the rule that answers for it and the count that rolls it up.
// =============================================================================

/** A row in the FactPatterns table. */
export interface FactPatternsRow {
  /** Key of the pattern. */
  fact_pattern_id: string;
  /** The pattern's key. */
  name: string | null;
  /** things, portraits, class, attribute, record, link, other, properties, definitions, pairs, lineage, conclusion, contradiction, defined, pending, switch, total, setting, street, features, featureGroups, groups or pickLinks. */
  kind: string;
  /** Her property (or, for a switch, her rule; for a contradiction, the two properties that exclude each other). */
  property: string | null;
  /** For isA: the class. */
  object_class: string | null;
  /** The fact in words, between subject and object. */
  wording: string | null;
  /** How the fact reads from its object's side, for a card that lists it there (South Park Elementary: is attended by Stan). Blank: the object's card does not list it. */
  inverse_wording: string | null;
  /** The table of this model that holds it. */
  table_name: string;
  /** The field holding the fact's subject. Blank: the row itself is the subject. */
  subject_field: string | null;
  /** The field holding the fact's object or value. */
  object_field: string | null;
  /** The yes/no field that says the fact is stated (class, link), switched on (record), concluded (conclusion) or contradicted (contradiction). Blank on a link: a row is a stated fact. On the features row: the column of the catalog that names each feature's switch, a field of the world row. */
  flag_field: string | null;
  /** For a record: the yes/no field that says this is the one in effect. */
  in_effect_field: string | null;
  /** The field holding when it was stated (record, other), or the candidate's number (pairs). */
  seq_field: string | null;
  /** For other facts: the field holding her property. */
  property_field: string | null;
  /** For pairs: the table whose rows are paired. */
  source_table: string | null;
  /** For pairs of rows that meet: the source table's field where a row starts. */
  start_field: string | null;
  /** For pairs of rows that meet: the source table's field where a row ends. Two rows are paired when the first one's end is the second one's start. */
  end_field: string | null;
  /** For pairs of rows that meet: the field of this table that links to the source row running from the first one's start to the second one's end. Where the source table has no such row there is no candidate. */
  whole_field: string | null;
  /** For a conclusion or a contradiction: her rule that answers for it (the Property of that rule's switch). */
  rule: string | null;
  /** For a conclusion or a contradiction: the field of Reasoning that counts it. */
  count_field: string | null;
  /** For a class (kind class or defined): the badge an individual wears on the town's graph beside a stop while the class holds of them, as the street draws it: student (a graduation cap), bus (goes to a big school: the bus takes them), big (a big school's BIG sign), empty (an empty building's EMPTY sign). Blank: no badge. */
  badge: string | null;
  /** For a defined class: the field of the one world row (the switch rows' TableName) that switches the class on and off; the town's pop-up draws it as the class's checkbox, like a rule's. */
  switch_field: string | null;
  /** For a switch (a rule): the column of ERBTables or ERBFields the rule reads (InverseLabel, IsSymmetric, ChainOf, DomainClass, RangeClass, DisjointWith, SubPropertyOf, IsTransitive, SubClassOf), so a page can say which relationships a rule touches and which rules touch a relationship, from rows. */
  axiom_column: string | null;
  /** For a switch (a rule): a relationship whose axiom this rule's AxiomColumn reads is incomplete without the rule (Inverse: a child link without its parent link; Symmetric: a friend link only one way). Ticking such a relationship switches the rule on with it; a rule that only enriches (Subproperty, Transitive...) is not required. */
  is_required: boolean | null;
  /** For a switch (a rule): the one character drawn in front of the rule's line in the town's panel (⇄ inverse, ↔ symmetric, ⊂ subproperty, ∘ chain, ⊥ disjoint, ⁺ transitive, ⊑ subclass, ⇥ domain and range). A rule an AI adds names its own. */
  rule_glyph: string | null;
  /** The group of the town's pop-up this pick belongs to (a PickGroups row). Blank: it is listed under Other. */
  pick_group: string | null;
  /** For a switch: TRUE for a rule this rebuild added. Her page has the five where it is FALSE. */
  is_addition: boolean;
  /** Order of the patterns. */
  sort_order: number;
  _erb_errors?: Record<string, string>;
}

const factPatternsFieldTypes: Record<string, FieldType> = {
  fact_pattern_id: "string",
  name: "*string",
  kind: "string",
  property: "*string",
  object_class: "*string",
  wording: "*string",
  inverse_wording: "*string",
  table_name: "string",
  subject_field: "*string",
  object_field: "*string",
  flag_field: "*string",
  in_effect_field: "*string",
  seq_field: "*string",
  property_field: "*string",
  source_table: "*string",
  start_field: "*string",
  end_field: "*string",
  whole_field: "*string",
  rule: "*string",
  count_field: "*string",
  badge: "*string",
  switch_field: "*string",
  axiom_column: "*string",
  is_required: "*bool",
  rule_glyph: "*string",
  pick_group: "*string",
  is_addition: "bool",
  sort_order: "int",
};

/** Computes the Name calculated field.
 *  The pattern's key.
 *  Formula: ={{FactPatternId}} */
export function calcFactPatternsName(tc: FactPatternsRow): string | null {
  return toStringPtr(vStrPlain(tc.fact_pattern_id));
}

/** Computes every calculated field of the row in dependency order. */
export function computeFactPatterns(tc: FactPatternsRow): FactPatternsRow {
  // Level 1
  calcGuard(tc, factPatternsFieldTypes, "name", () => { tc.name = calcFactPatternsName(tc); });
  return tc;
}

/** Reads FactPatterns rows from a JSON array file. */
export function loadFactPatternsRows(file: string): FactPatternsRow[] {
  return loadRows(file, { fields: factPatternsFieldTypes }) as unknown as FactPatternsRow[];
}

// =============================================================================
// PAGETEXTS TABLE
// The wording of this model's own pages in the South Park app (headings, button labels, hints). A page shows no word that is not a row here or a name in this rulebook.
// =============================================================================

/** A row in the PageTexts table. */
export interface PageTextsRow {
  /** Key of the text. */
  page_text_id: string;
  /** The text's key. */
  name: string | null;
  /** The words. */
  text: string;
  _erb_errors?: Record<string, string>;
}

const pageTextsFieldTypes: Record<string, FieldType> = {
  page_text_id: "string",
  name: "*string",
  text: "string",
};

/** Computes the Name calculated field.
 *  The text's key.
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
// ERBTABLES TABLE
// The Schema module's row per table, with what each table is in the ontology: the town model says here how rulebook-to-ontology reads it (as her ontology's classes, properties and facts).
// =============================================================================

/** A row in the ERBTables table. */
export interface ERBTablesRow {
  /** The table this row is about, by name. */
  erb_table_id: string | null;
  /** The table this row is about. */
  table_name: string | null;
  /** What the table is in the ontology: class, individuals, relationship, records, property or none (rulebook-to-ontology). */
  ontology_role: string | null;
  /** What this table is in the town's pop-up: relationship (a link between two individuals) or values (a property with a value, the one stated last current). Blank: not a pick. */
  pick_kind: string | null;
  /** The class or property the table is in the ontology, and so its IRI. */
  ontology_label: string | null;
  /** For a relationship or records table: the field naming who the fact is about. */
  subject_field: string | null;
  /** For a relationship table: the field naming the other individual. */
  object_field: string | null;
  /** For a records table: the field holding the value. */
  value_field: string | null;
  /** A yes/no field: a row is a stated fact only when it is TRUE. */
  stated_field: string | null;
  /** A records table's stored field that orders a subject's records: of the rows switched on, only each subject's greatest is in effect, so a value that was replaced is not stated in the ontology. */
  current_by: string | null;
  /** The property read from the other end (owl:inverseOf). */
  inverse_label: string | null;
  /** A yes/no field: the row is stated as the inverse property when it is TRUE. */
  inverse_stated_field: string | null;
  /** The relationship holds both ways (owl:SymmetricProperty). */
  is_symmetric: boolean | null;
  /** The relationship carries through (owl:TransitiveProperty). */
  is_transitive: boolean | null;
  /** The broader property (rdfs:subPropertyOf). */
  sub_property_of: string | null;
  /** A property that never links the same pair (owl:propertyDisjointWith). */
  disjoint_with: string | null;
  /** The two properties whose chain gives this one (owl:propertyChainAxiom), comma-separated. */
  chain_of: string | null;
  /** The class of what the property is said of (rdfs:domain). */
  domain_class: string | null;
  /** The class of what the property links to (rdfs:range). */
  range_class: string | null;
  /** rulebook-to-ontology column IsIrreflexive. */
  is_irreflexive: boolean | null;
  /** rulebook-to-ontology column IsAsymmetric. */
  is_asymmetric: boolean | null;
  /** rulebook-to-ontology column RowsAreDistinct. */
  rows_are_distinct: boolean | null;
  _erb_errors?: Record<string, string>;
}

const eRBTablesFieldTypes: Record<string, FieldType> = {
  erb_table_id: "*string",
  table_name: "*string",
  ontology_role: "*string",
  pick_kind: "*string",
  ontology_label: "*string",
  subject_field: "*string",
  object_field: "*string",
  value_field: "*string",
  stated_field: "*string",
  current_by: "*string",
  inverse_label: "*string",
  inverse_stated_field: "*string",
  is_symmetric: "*bool",
  is_transitive: "*bool",
  sub_property_of: "*string",
  disjoint_with: "*string",
  chain_of: "*string",
  domain_class: "*string",
  range_class: "*string",
  is_irreflexive: "*bool",
  is_asymmetric: "*bool",
  rows_are_distinct: "*bool",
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
// The Schema module's row per field, with what each field is in the ontology, where the structure does not say it.
// =============================================================================

/** A row in the ERBFields table. */
export interface ERBFieldsRow {
  /** The field this row is about, as Table.Field. */
  erb_field_id: string | null;
  /** The table of the field. */
  erb_table: string | null;
  /** The field this row is about. */
  field_name: string | null;
  /** What the field is in the ontology: property, type, label, seeAlso or none (rulebook-to-ontology). */
  ontology_role: string | null;
  /** What this field is in the town's pop-up, when it is one of the things a reader can pick: rule (the switch of one of her rules or ours), defined (a class the town works out: a calculated field with its OWL definition on this row), or setting (a value the rules read). Blank: not a pick. The pop-up's picks are these rows and the ERBTables rows with a PickKind, never a list in code. */
  pick_kind: string | null;
  /** For a defined field the OWL does not carry: why, in one sentence. Shown in the field's hover. */
  ontology_note: string | null;
  /** The property the field is in the ontology, and so its IRI. */
  ontology_label: string | null;
  /** For a type field: the class a TRUE value says the individual belongs to. */
  type_of: string | null;
  /** For a seeAlso link: the field of the linked row holding the page. */
  value_field: string | null;
  /** For a type field: the class its class is a kind of (rdfs:subClassOf). */
  sub_class_of: string | null;
  /** rulebook-to-ontology column IntersectionOf. */
  intersection_of: string | null;
  /** rulebook-to-ontology column OnProperty. */
  on_property: string | null;
  /** rulebook-to-ontology column OnInverse. */
  on_inverse: boolean | null;
  /** rulebook-to-ontology column HasValue. */
  has_value: string | null;
  /** rulebook-to-ontology column SomeValuesFrom. */
  some_values_from: string | null;
  /** rulebook-to-ontology column MinCountFrom: at least the number in this stored field of a one-row settings table (written in OWL as at least that number). */
  min_count_from: string | null;
  /** rulebook-to-ontology column OnClass. */
  on_class: string | null;
  /** rulebook-to-ontology column DisjointClasses: classes this field's class shares no member with. */
  disjoint_classes: string | null;
  /** Whether the field is conceptual: part of the town as an ontology, and so in the OWL and every export. A field with no row here, or whose row does not say TRUE, is administrative (a label for the page, a count for a card, the scaffolding of a rule) and is left out. */
  include: boolean | null;
  _erb_errors?: Record<string, string>;
}

const eRBFieldsFieldTypes: Record<string, FieldType> = {
  erb_field_id: "*string",
  erb_table: "*string",
  field_name: "*string",
  ontology_role: "*string",
  pick_kind: "*string",
  ontology_note: "*string",
  ontology_label: "*string",
  type_of: "*string",
  value_field: "*string",
  sub_class_of: "*string",
  intersection_of: "*string",
  on_property: "*string",
  on_inverse: "*bool",
  has_value: "*string",
  some_values_from: "*string",
  min_count_from: "*string",
  on_class: "*string",
  disjoint_classes: "*string",
  include: "*bool",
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
  /** TRUE when the vocabulary's published model has no owl:Ontology header, so the town's copy of it (rulebook-to-ontology -p profile=exact-source) has none either. */
  omits_ontology_header: boolean | null;
  /** TRUE when the published model gives its terms no rdfs:label, so the town's copy of it gives none. */
  omits_labels: boolean | null;
  /** TRUE when the published model types its individuals by their class without declaring them owl:NamedIndividual, so the town's copy declares none. */
  omits_individual_declarations: boolean | null;
  _erb_errors?: Record<string, string>;
}

const vocabulariesFieldTypes: Record<string, FieldType> = {
  vocabulary_id: "string",
  label: "string",
  namespace: "string",
  homepage: "*string",
  sort_order: "int",
  omits_ontology_header: "*bool",
  omits_labels: "*bool",
  omits_individual_declarations: "*bool",
};

/** Computes every calculated field of the row in dependency order. */
export function computeVocabularies(tc: VocabulariesRow): VocabulariesRow {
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
  /** The class or individual of the ontology this links, by its name in the ontology (a class is a type field's TypeOf; an individual an Individuals row). */
  thing: string | null;
  /** The property of the ontology this links, by its name in the ontology (a relationship table's or a field's OntologyLabel). */
  property: string | null;
  /** 'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty. */
  relation: string;
  /** The outside vocabulary. */
  vocabulary: string;
  /** The outside term's name within its vocabulary. */
  local_name: string;
  /** Position in the list. */
  sort_order: number;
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
};

/** Computes every calculated field of the row in dependency order. */
export function computeVocabularyLinks(tc: VocabularyLinksRow): VocabularyLinksRow {
  return tc;
}

/** Reads VocabularyLinks rows from a JSON array file. */
export function loadVocabularyLinksRows(file: string): VocabularyLinksRow[] {
  return loadRows(file, { fields: vocabularyLinksFieldTypes }) as unknown as VocabularyLinksRow[];
}

// =============================================================================
// WORLDCASES TABLE
// Cases that show the town read in the open world (OWL 2 RL) and in the closed world (SHACL over the rows in hand), each on a copy of the town with its Edits made.
// =============================================================================

/** A row in the WorldCases table. */
export interface WorldCasesRow {
  /** The case, by a short name. */
  world_case_id: string | null;
  /** The case in a few words. */
  title: string | null;
  /** What is asked of the town. */
  question: string | null;
  /** The change made to a copy of the town before both readings are taken, as JSON: [{op: insert | patch | remove, table, key, values}]. Empty: the town as it is. */
  edits: string | null;
  /** What the open-world reading (OWL 2 RL over the town as an ontology) answers, in plain words. */
  open_world_says: string | null;
  /** What the closed-world reading (SHACL, or a query over the rows in hand) answers, in plain words. */
  closed_world_says: string | null;
  /** Why the two differ, or why they agree. */
  lesson: string | null;
  /** The order the cases are shown in. */
  sort_order: number | null;
  _erb_errors?: Record<string, string>;
}

const worldCasesFieldTypes: Record<string, FieldType> = {
  world_case_id: "*string",
  title: "*string",
  question: "*string",
  edits: "*string",
  open_world_says: "*string",
  closed_world_says: "*string",
  lesson: "*string",
  sort_order: "*int",
};

/** Computes every calculated field of the row in dependency order. */
export function computeWorldCases(tc: WorldCasesRow): WorldCasesRow {
  return tc;
}

/** Reads WorldCases rows from a JSON array file. */
export function loadWorldCasesRows(file: string): WorldCasesRow[] {
  return loadRows(file, { fields: worldCasesFieldTypes }) as unknown as WorldCasesRow[];
}

/** Bounds the runner's passes over the dataset. */
export const calculatedFieldCount = 102;

/** Every table, in rulebook order. */
export const erbTables: TableSpec[] = [
  { name: "__meta__", file: "__meta__", rulebookRows: 12, fields: __meta__FieldTypes,
    columns: { meta_key: "MetaKey", name: "Name", value_type: "ValueType", string_value: "StringValue", json_value: "JsonValue" },
    stored: ["meta_key", "value_type", "string_value", "json_value"],
    compute: (row: any) => compute__meta__(row as __meta__Row),
    calcs: [
      { field: "name", deps: ["meta_key"], run: (tc: any) => calcGuard(tc, __meta__FieldTypes, "name", () => { tc.name = calc__meta__Name(tc as __meta__Row); }) },],
    lookups: [],
    aggregations: [] },
  { name: "Reasoning", file: "reasoning", rulebookRows: 1, fields: reasoningFieldTypes,
    columns: { reasoning_id: "ReasoningId", name: "Name", label: "Label", big_school_min_size: "BigSchoolMinSize", big_school_is_on: "BigSchoolIsOn", big_school_student_is_on: "BigSchoolStudentIsOn", empty_building_is_on: "EmptyBuildingIsOn", street_friends_play_is_on: "StreetFriendsPlayIsOn", street_juggler_is_on: "StreetJugglerIsOn", street_sibling_fights_is_on: "StreetSiblingFightsIsOn", street_favorite_color_is_on: "StreetFavoriteColorIsOn", street_address_is_on: "StreetAddressIsOn", street_student_cap_is_on: "StreetStudentCapIsOn", street_go_to_school_is_on: "StreetGoToSchoolIsOn", street_big_school_is_on: "StreetBigSchoolIsOn", street_school_bus_is_on: "StreetSchoolBusIsOn", street_empty_school_is_on: "StreetEmptySchoolIsOn", street_speed: "StreetSpeed", street_note_is_closed: "StreetNoteIsClosed", inverse_is_on: "InverseIsOn", symmetric_is_on: "SymmetricIsOn", chain_is_on: "ChainIsOn", domain_range_is_on: "DomainRangeIsOn", disjoint_is_on: "DisjointIsOn", subproperty_is_on: "SubpropertyIsOn", transitive_is_on: "TransitiveIsOn", subclass_is_on: "SubclassIsOn", count_of_people: "CountOfPeople", count_of_schools: "CountOfSchools", count_of_stated_parent_of: "CountOfStatedParentOf", count_of_stated_child_of: "CountOfStatedChildOf", count_of_stated_marriages: "CountOfStatedMarriages", count_of_stated_friendships: "CountOfStatedFriendships", count_of_stated_enrollments: "CountOfStatedEnrollments", count_of_stated_individual_facts: "CountOfStatedIndividualFacts", count_of_current_grade_levels: "CountOfCurrentGradeLevels", count_of_current_roles: "CountOfCurrentRoles", count_of_other_facts: "CountOfOtherFacts", count_of_stated_ancestries: "CountOfStatedAncestries", count_of_stated_facts: "CountOfStatedFacts", count_of_child_of_conclusions: "CountOfChildOfConclusions", count_of_parent_of_conclusions: "CountOfParentOfConclusions", count_of_mirrored_marriages: "CountOfMirroredMarriages", count_of_mirrored_friendships: "CountOfMirroredFriendships", count_of_mirrored_other_facts: "CountOfMirroredOtherFacts", count_of_grandparent_conclusions: "CountOfGrandparentConclusions", count_of_person_conclusions: "CountOfPersonConclusions", count_of_student_conclusions: "CountOfStudentConclusions", count_of_school_conclusions: "CountOfSchoolConclusions", count_of_ancestors_from_parenthoods: "CountOfAncestorsFromParenthoods", count_of_ancestors_through_others: "CountOfAncestorsThroughOthers", count_of_conclusions: "CountOfConclusions", count_of_contradictions: "CountOfContradictions", count_of_person_schools: "CountOfPersonSchools", count_of_axiom_violations: "CountOfAxiomViolations", count_of_self_friendships: "CountOfSelfFriendships", count_of_self_marriages: "CountOfSelfMarriages", count_of_reversed_parenthoods: "CountOfReversedParenthoods", count_of_self_parenthoods: "CountOfSelfParenthoods", count_of_big_schools: "CountOfBigSchools", is_consistent: "IsConsistent", count_of_pending_ancestries: "CountOfPendingAncestries", count_of_defined_grandparent: "CountOfDefinedGrandparent", grandparent_is_defined: "GrandparentIsDefined", count_of_defined_ancestor: "CountOfDefinedAncestor", ancestor_is_defined: "AncestorIsDefined", is_complete: "IsComplete", summary: "Summary" },
    stored: ["reasoning_id", "label", "big_school_min_size", "big_school_is_on", "big_school_student_is_on", "empty_building_is_on", "street_friends_play_is_on", "street_juggler_is_on", "street_sibling_fights_is_on", "street_favorite_color_is_on", "street_address_is_on", "street_student_cap_is_on", "street_go_to_school_is_on", "street_big_school_is_on", "street_school_bus_is_on", "street_empty_school_is_on", "street_speed", "street_note_is_closed", "inverse_is_on", "symmetric_is_on", "chain_is_on", "domain_range_is_on", "disjoint_is_on", "subproperty_is_on", "transitive_is_on", "subclass_is_on"],
    compute: (row: any) => computeReasoning(row as ReasoningRow),
    calcs: [
      { field: "name", deps: ["label"], run: (tc: any) => calcGuard(tc, reasoningFieldTypes, "name", () => { tc.name = calcReasoningName(tc as ReasoningRow); }) },
      { field: "count_of_stated_facts", deps: ["count_of_stated_parent_of", "count_of_stated_child_of", "count_of_stated_marriages", "count_of_stated_friendships", "count_of_stated_enrollments", "count_of_stated_ancestries", "count_of_stated_individual_facts", "count_of_current_grade_levels", "count_of_current_roles", "count_of_other_facts"], run: (tc: any) => calcGuard(tc, reasoningFieldTypes, "count_of_stated_facts", () => { tc.count_of_stated_facts = calcReasoningCountOfStatedFacts(tc as ReasoningRow); }) },
      { field: "count_of_conclusions", deps: ["count_of_child_of_conclusions", "count_of_parent_of_conclusions", "count_of_mirrored_marriages", "count_of_mirrored_friendships", "count_of_grandparent_conclusions", "count_of_ancestors_from_parenthoods", "count_of_ancestors_through_others", "count_of_person_conclusions", "count_of_student_conclusions", "count_of_school_conclusions", "count_of_mirrored_other_facts"], run: (tc: any) => calcGuard(tc, reasoningFieldTypes, "count_of_conclusions", () => { tc.count_of_conclusions = calcReasoningCountOfConclusions(tc as ReasoningRow); }) },
      { field: "count_of_axiom_violations", deps: ["count_of_self_parenthoods", "count_of_reversed_parenthoods", "count_of_self_marriages", "count_of_self_friendships", "count_of_person_schools"], run: (tc: any) => calcGuard(tc, reasoningFieldTypes, "count_of_axiom_violations", () => { tc.count_of_axiom_violations = calcReasoningCountOfAxiomViolations(tc as ReasoningRow); }) },
      { field: "grandparent_is_defined", deps: ["count_of_defined_grandparent"], run: (tc: any) => calcGuard(tc, reasoningFieldTypes, "grandparent_is_defined", () => { tc.grandparent_is_defined = calcReasoningGrandparentIsDefined(tc as ReasoningRow); }) },
      { field: "ancestor_is_defined", deps: ["count_of_defined_ancestor"], run: (tc: any) => calcGuard(tc, reasoningFieldTypes, "ancestor_is_defined", () => { tc.ancestor_is_defined = calcReasoningAncestorIsDefined(tc as ReasoningRow); }) },
      { field: "is_complete", deps: ["count_of_pending_ancestries"], run: (tc: any) => calcGuard(tc, reasoningFieldTypes, "is_complete", () => { tc.is_complete = calcReasoningIsComplete(tc as ReasoningRow); }) },
      { field: "is_consistent", deps: ["count_of_contradictions", "count_of_axiom_violations"], run: (tc: any) => calcGuard(tc, reasoningFieldTypes, "is_consistent", () => { tc.is_consistent = calcReasoningIsConsistent(tc as ReasoningRow); }) },
      { field: "summary", deps: ["count_of_stated_facts", "count_of_conclusions", "count_of_contradictions"], run: (tc: any) => calcGuard(tc, reasoningFieldTypes, "summary", () => { tc.summary = calcReasoningSummary(tc as ReasoningRow); }) },],
    lookups: [],
    aggregations: [
      { field: "count_of_people", op: "COUNTIFS", table: "individuals", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_person", kind: "literal", literal: vB(true) }] },
      { field: "count_of_schools", op: "COUNTIFS", table: "individuals", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_school", kind: "literal", literal: vB(true) }] },
      { field: "count_of_stated_parent_of", op: "COUNTIFS", table: "parenthoods", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_stated_as_parent_of", kind: "literal", literal: vB(true) }] },
      { field: "count_of_stated_child_of", op: "COUNTIFS", table: "parenthoods", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_stated_as_child_of", kind: "literal", literal: vB(true) }] },
      { field: "count_of_stated_marriages", op: "COUNTIFS", table: "marriages", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "count_of_stated_friendships", op: "COUNTIFS", table: "friendships", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "count_of_stated_enrollments", op: "COUNTIFS", table: "enrollments", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "count_of_stated_individual_facts", op: "SUM", table: "individuals", target: "stated_fact_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "count_of_current_grade_levels", op: "COUNTIFS", table: "grade_level_records", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_current", kind: "literal", literal: vB(true) }] },
      { field: "count_of_current_roles", op: "COUNTIFS", table: "role_records", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_current", kind: "literal", literal: vB(true) }] },
      { field: "count_of_other_facts", op: "COUNTIFS", table: "other_facts", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "count_of_stated_ancestries", op: "COUNTIFS", table: "ancestries", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_stated", kind: "literal", literal: vB(true) }] },
      { field: "count_of_child_of_conclusions", op: "COUNTIFS", table: "parenthoods", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "child_of_is_concluded", kind: "literal", literal: vB(true) }] },
      { field: "count_of_parent_of_conclusions", op: "COUNTIFS", table: "parenthoods", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "parent_of_is_concluded", kind: "literal", literal: vB(true) }] },
      { field: "count_of_mirrored_marriages", op: "COUNTIFS", table: "marriages", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "mirror_is_concluded", kind: "literal", literal: vB(true) }] },
      { field: "count_of_mirrored_friendships", op: "COUNTIFS", table: "friendships", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "mirror_is_concluded", kind: "literal", literal: vB(true) }] },
      { field: "count_of_mirrored_other_facts", op: "COUNTIFS", table: "other_facts", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "mirror_is_concluded", kind: "literal", literal: vB(true) }] },
      { field: "count_of_grandparent_conclusions", op: "COUNTIFS", table: "grandparenthoods", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_concluded", kind: "literal", literal: vB(true) }] },
      { field: "count_of_person_conclusions", op: "COUNTIFS", table: "individuals", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_person_concluded", kind: "literal", literal: vB(true) }] },
      { field: "count_of_student_conclusions", op: "COUNTIFS", table: "individuals", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_student_concluded", kind: "literal", literal: vB(true) }] },
      { field: "count_of_school_conclusions", op: "COUNTIFS", table: "individuals", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_school_concluded", kind: "literal", literal: vB(true) }] },
      { field: "count_of_ancestors_from_parenthoods", op: "COUNTIFS", table: "ancestries", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_concluded_from_parenthood", kind: "literal", literal: vB(true) }] },
      { field: "count_of_ancestors_through_others", op: "COUNTIFS", table: "ancestries", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_concluded_through_others", kind: "literal", literal: vB(true) }] },
      { field: "count_of_contradictions", op: "COUNTIFS", table: "parenthoods", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_contradiction", kind: "literal", literal: vB(true) }] },
      { field: "count_of_person_schools", op: "COUNTIFS", table: "individuals", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_person_and_school", kind: "literal", literal: vB(true) }] },
      { field: "count_of_self_friendships", op: "COUNTIFS", table: "friendships", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_self_link", kind: "literal", literal: vB(true) }] },
      { field: "count_of_self_marriages", op: "COUNTIFS", table: "marriages", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_self_link", kind: "literal", literal: vB(true) }] },
      { field: "count_of_reversed_parenthoods", op: "COUNTIFS", table: "parenthoods", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_reversed", kind: "literal", literal: vB(true) }] },
      { field: "count_of_self_parenthoods", op: "COUNTIFS", table: "parenthoods", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_self_link", kind: "literal", literal: vB(true) }] },
      { field: "count_of_big_schools", op: "COUNTIFS", table: "individuals", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_big_school", kind: "literal", literal: vB(true) }] },
      { field: "count_of_pending_ancestries", op: "COUNTIFS", table: "ancestries", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_pending", kind: "literal", literal: vB(true) }] },
      { field: "count_of_defined_grandparent", op: "SUM", table: "property_definitions", target: "grandparent_defined_unit", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "count_of_defined_ancestor", op: "SUM", table: "property_definitions", target: "ancestor_defined_unit", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },] },
  { name: "Portraits", file: "portraits", rulebookRows: 14, fields: portraitsFieldTypes,
    columns: { portrait_id: "PortraitId", name: "Name", display_name: "DisplayName", page: "Page", image: "Image", sort_order: "SortOrder" },
    stored: ["portrait_id", "display_name", "page", "image", "sort_order"],
    compute: (row: any) => computePortraits(row as PortraitsRow),
    calcs: [
      { field: "name", deps: ["display_name"], run: (tc: any) => calcGuard(tc, portraitsFieldTypes, "name", () => { tc.name = calcPortraitsName(tc as PortraitsRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "Individuals", file: "individuals", rulebookRows: 6, fields: individualsFieldTypes,
    columns: { individual_id: "IndividualId", name: "Name", label: "Label", sort_order: "SortOrder", reasoning: "Reasoning", portrait: "Portrait", portrait_image: "PortraitImage", portrait_name: "PortraitName", portrait_page: "PortraitPage", symmetric_is_on: "SymmetricIsOn", domain_range_is_on: "DomainRangeIsOn", subclass_is_on: "SubclassIsOn", is_asserted_person: "IsAssertedPerson", is_asserted_school: "IsAssertedSchool", is_asserted_student: "IsAssertedStudent", age: "Age", has_age: "HasAge", stated_fact_count: "StatedFactCount", count_of_grade_level_records: "CountOfGradeLevelRecords", latest_grade_level_seq: "LatestGradeLevelSeq", latest_grade_level_record: "LatestGradeLevelRecord", has_grade_level: "HasGradeLevel", current_grade_level_record: "CurrentGradeLevelRecord", grade_level: "GradeLevel", count_of_role_records: "CountOfRoleRecords", latest_role_seq: "LatestRoleSeq", latest_role_record: "LatestRoleRecord", has_role: "HasRole", current_role_record: "CurrentRoleRecord", role: "Role", school_count: "SchoolCount", student_count: "StudentCount", has_student_evidence: "HasStudentEvidence", is_student_by_domain: "IsStudentByDomain", is_student: "IsStudent", is_student_concluded: "IsStudentConcluded", is_person_by_subclass: "IsPersonBySubclass", is_person: "IsPerson", is_person_concluded: "IsPersonConcluded", is_school_by_range: "IsSchoolByRange", is_school: "IsSchool", is_school_concluded: "IsSchoolConcluded", classes: "Classes", child_count: "ChildCount", parent_count: "ParentCount", grandchild_count: "GrandchildCount", grandparent_count: "GrandparentCount", descendant_count: "DescendantCount", ancestor_count: "AncestorCount", stated_spouse_count: "StatedSpouseCount", mirrored_spouse_count: "MirroredSpouseCount", spouse_count: "SpouseCount", stated_friend_count: "StatedFriendCount", mirrored_friend_count: "MirroredFriendCount", friend_count: "FriendCount", big_school_min_size: "BigSchoolMinSize", is_big_school: "IsBigSchool", is_empty_building: "IsEmptyBuilding", big_school_enrollment_count: "BigSchoolEnrollmentCount", attends_big_school: "AttendsBigSchool", is_person_and_school: "IsPersonAndSchool" },
    stored: ["individual_id", "label", "sort_order", "reasoning", "portrait", "is_asserted_person", "is_asserted_school", "is_asserted_student", "age"],
    compute: (row: any) => computeIndividuals(row as IndividualsRow),
    calcs: [
      { field: "name", deps: ["label"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "name", () => { tc.name = calcIndividualsName(tc as IndividualsRow); }) },
      { field: "has_age", deps: ["age"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "has_age", () => { tc.has_age = calcIndividualsHasAge(tc as IndividualsRow); }) },
      { field: "latest_grade_level_record", deps: ["count_of_grade_level_records", "individual_id", "latest_grade_level_seq"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "latest_grade_level_record", () => { tc.latest_grade_level_record = calcIndividualsLatestGradeLevelRecord(tc as IndividualsRow); }) },
      { field: "latest_role_record", deps: ["count_of_role_records", "individual_id", "latest_role_seq"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "latest_role_record", () => { tc.latest_role_record = calcIndividualsLatestRoleRecord(tc as IndividualsRow); }) },
      { field: "has_student_evidence", deps: ["school_count", "has_grade_level", "has_role"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "has_student_evidence", () => { tc.has_student_evidence = calcIndividualsHasStudentEvidence(tc as IndividualsRow); }) },
      { field: "is_school_by_range", deps: ["domain_range_is_on", "student_count"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_school_by_range", () => { tc.is_school_by_range = calcIndividualsIsSchoolByRange(tc as IndividualsRow); }) },
      { field: "spouse_count", deps: ["stated_spouse_count", "mirrored_spouse_count"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "spouse_count", () => { tc.spouse_count = calcIndividualsSpouseCount(tc as IndividualsRow); }) },
      { field: "friend_count", deps: ["stated_friend_count", "mirrored_friend_count"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "friend_count", () => { tc.friend_count = calcIndividualsFriendCount(tc as IndividualsRow); }) },
      { field: "attends_big_school", deps: ["big_school_enrollment_count"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "attends_big_school", () => { tc.attends_big_school = calcIndividualsAttendsBigSchool(tc as IndividualsRow); }) },
      { field: "stated_fact_count", deps: ["is_asserted_person", "is_asserted_student", "is_asserted_school", "has_age"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "stated_fact_count", () => { tc.stated_fact_count = calcIndividualsStatedFactCount(tc as IndividualsRow); }) },
      { field: "current_grade_level_record", deps: ["has_grade_level", "latest_grade_level_record"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "current_grade_level_record", () => { tc.current_grade_level_record = calcIndividualsCurrentGradeLevelRecord(tc as IndividualsRow); }) },
      { field: "current_role_record", deps: ["has_role", "latest_role_record"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "current_role_record", () => { tc.current_role_record = calcIndividualsCurrentRoleRecord(tc as IndividualsRow); }) },
      { field: "is_student_by_domain", deps: ["domain_range_is_on", "has_student_evidence"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_student_by_domain", () => { tc.is_student_by_domain = calcIndividualsIsStudentByDomain(tc as IndividualsRow); }) },
      { field: "is_school", deps: ["is_asserted_school", "is_school_by_range"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_school", () => { tc.is_school = calcIndividualsIsSchool(tc as IndividualsRow); }) },
      { field: "is_school_concluded", deps: ["is_school_by_range", "is_asserted_school"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_school_concluded", () => { tc.is_school_concluded = calcIndividualsIsSchoolConcluded(tc as IndividualsRow); }) },
      { field: "is_student", deps: ["is_asserted_student", "is_student_by_domain"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_student", () => { tc.is_student = calcIndividualsIsStudent(tc as IndividualsRow); }) },
      { field: "is_student_concluded", deps: ["is_student_by_domain", "is_asserted_student"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_student_concluded", () => { tc.is_student_concluded = calcIndividualsIsStudentConcluded(tc as IndividualsRow); }) },
      { field: "is_big_school", deps: ["is_school", "student_count", "big_school_min_size"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_big_school", () => { tc.is_big_school = calcIndividualsIsBigSchool(tc as IndividualsRow); }) },
      { field: "is_empty_building", deps: ["is_school", "student_count"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_empty_building", () => { tc.is_empty_building = calcIndividualsIsEmptyBuilding(tc as IndividualsRow); }) },
      { field: "is_person_by_subclass", deps: ["subclass_is_on", "is_student"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_person_by_subclass", () => { tc.is_person_by_subclass = calcIndividualsIsPersonBySubclass(tc as IndividualsRow); }) },
      { field: "is_person", deps: ["is_asserted_person", "is_person_by_subclass"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_person", () => { tc.is_person = calcIndividualsIsPerson(tc as IndividualsRow); }) },
      { field: "is_person_concluded", deps: ["is_person_by_subclass", "is_asserted_person"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_person_concluded", () => { tc.is_person_concluded = calcIndividualsIsPersonConcluded(tc as IndividualsRow); }) },
      { field: "classes", deps: ["is_person", "is_student", "is_school"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "classes", () => { tc.classes = calcIndividualsClasses(tc as IndividualsRow); }) },
      { field: "is_person_and_school", deps: ["is_person", "is_student", "is_school"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_person_and_school", () => { tc.is_person_and_school = calcIndividualsIsPersonAndSchool(tc as IndividualsRow); }) },],
    lookups: [
      { field: "portrait_image", target: "portraits", ret: "image", key: "portrait", match: "portrait_id" },
      { field: "portrait_name", target: "portraits", ret: "display_name", key: "portrait", match: "portrait_id" },
      { field: "portrait_page", target: "portraits", ret: "page", key: "portrait", match: "portrait_id" },
      { field: "symmetric_is_on", target: "reasoning", ret: "symmetric_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "domain_range_is_on", target: "reasoning", ret: "domain_range_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "subclass_is_on", target: "reasoning", ret: "subclass_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "has_grade_level", target: "grade_level_records", ret: "is_on", key: "latest_grade_level_record", match: "grade_level_record_id" },
      { field: "grade_level", target: "grade_level_records", ret: "grade_level", key: "current_grade_level_record", match: "grade_level_record_id" },
      { field: "has_role", target: "role_records", ret: "is_on", key: "latest_role_record", match: "role_record_id" },
      { field: "role", target: "role_records", ret: "role", key: "current_role_record", match: "role_record_id" },
      { field: "big_school_min_size", target: "reasoning", ret: "big_school_min_size", key: "reasoning", match: "reasoning_id" },],
    aggregations: [
      { field: "count_of_grade_level_records", op: "COUNTIFS", table: "grade_level_records", criteria: [{ range: "individual", kind: "field", field: "individual_id" }] },
      { field: "latest_grade_level_seq", op: "MAX", table: "grade_level_records", target: "stated_seq", criteria: [{ range: "individual", kind: "field", field: "individual_id" }] },
      { field: "count_of_role_records", op: "COUNTIFS", table: "role_records", criteria: [{ range: "individual", kind: "field", field: "individual_id" }] },
      { field: "latest_role_seq", op: "MAX", table: "role_records", target: "stated_seq", criteria: [{ range: "individual", kind: "field", field: "individual_id" }] },
      { field: "school_count", op: "COUNTIFS", table: "enrollments", criteria: [{ range: "student", kind: "field", field: "individual_id" }] },
      { field: "student_count", op: "COUNTIFS", table: "enrollments", criteria: [{ range: "school", kind: "field", field: "individual_id" }] },
      { field: "child_count", op: "COUNTIFS", table: "parenthoods", criteria: [{ range: "parent", kind: "field", field: "individual_id" }, { range: "parent_of_holds", kind: "literal", literal: vB(true) }] },
      { field: "parent_count", op: "COUNTIFS", table: "parenthoods", criteria: [{ range: "child", kind: "field", field: "individual_id" }, { range: "child_of_holds", kind: "literal", literal: vB(true) }] },
      { field: "grandchild_count", op: "COUNTIFS", table: "grandparenthoods", criteria: [{ range: "grandparent", kind: "field", field: "individual_id" }, { range: "is_concluded", kind: "literal", literal: vB(true) }] },
      { field: "grandparent_count", op: "COUNTIFS", table: "grandparenthoods", criteria: [{ range: "grandchild", kind: "field", field: "individual_id" }, { range: "is_concluded", kind: "literal", literal: vB(true) }] },
      { field: "descendant_count", op: "COUNTIFS", table: "ancestries", criteria: [{ range: "ancestor", kind: "field", field: "individual_id" }, { range: "holds", kind: "literal", literal: vB(true) }] },
      { field: "ancestor_count", op: "COUNTIFS", table: "ancestries", criteria: [{ range: "descendant", kind: "field", field: "individual_id" }, { range: "holds", kind: "literal", literal: vB(true) }] },
      { field: "stated_spouse_count", op: "COUNTIFS", table: "marriages", criteria: [{ range: "partner_a", kind: "field", field: "individual_id" }] },
      { field: "mirrored_spouse_count", op: "COUNTIFS", table: "marriages", criteria: [{ range: "partner_b", kind: "field", field: "individual_id" }, { range: "mirror_is_concluded", kind: "literal", literal: vB(true) }] },
      { field: "stated_friend_count", op: "COUNTIFS", table: "friendships", criteria: [{ range: "friend_a", kind: "field", field: "individual_id" }] },
      { field: "mirrored_friend_count", op: "COUNTIFS", table: "friendships", criteria: [{ range: "friend_b", kind: "field", field: "individual_id" }, { range: "mirror_is_concluded", kind: "literal", literal: vB(true) }] },
      { field: "big_school_enrollment_count", op: "COUNTIFS", table: "enrollments", criteria: [{ range: "student", kind: "field", field: "individual_id" }, { range: "school_is_big", kind: "literal", literal: vB(true) }] },] },
  { name: "Parenthoods", file: "parenthoods", rulebookRows: 2, fields: parenthoodsFieldTypes,
    columns: { parenthood_id: "ParenthoodId", name: "Name", reasoning: "Reasoning", parent: "Parent", child: "Child", is_stated_as_parent_of: "IsStatedAsParentOf", is_stated_as_child_of: "IsStatedAsChildOf", parent_label: "ParentLabel", child_label: "ChildLabel", inverse_is_on: "InverseIsOn", symmetric_is_on: "SymmetricIsOn", disjoint_is_on: "DisjointIsOn", parent_of_holds: "ParentOfHolds", child_of_holds: "ChildOfHolds", parent_of_is_concluded: "ParentOfIsConcluded", child_of_is_concluded: "ChildOfIsConcluded", parent_child_key: "ParentChildKey", child_parent_key: "ChildParentKey", spouse_as_stated_count: "SpouseAsStatedCount", spouse_as_mirrored_count: "SpouseAsMirroredCount", parent_is_spouse_of_child: "ParentIsSpouseOfChild", is_contradiction: "IsContradiction", is_self_link: "IsSelfLink", reverse_row_count: "ReverseRowCount", is_reversed: "IsReversed" },
    stored: ["parenthood_id", "reasoning", "parent", "child", "is_stated_as_parent_of", "is_stated_as_child_of"],
    compute: (row: any) => computeParenthoods(row as ParenthoodsRow),
    calcs: [
      { field: "name", deps: ["parent_label", "child_label"], run: (tc: any) => calcGuard(tc, parenthoodsFieldTypes, "name", () => { tc.name = calcParenthoodsName(tc as ParenthoodsRow); }) },
      { field: "parent_of_holds", deps: ["is_stated_as_parent_of", "inverse_is_on", "is_stated_as_child_of"], run: (tc: any) => calcGuard(tc, parenthoodsFieldTypes, "parent_of_holds", () => { tc.parent_of_holds = calcParenthoodsParentOfHolds(tc as ParenthoodsRow); }) },
      { field: "child_of_holds", deps: ["is_stated_as_child_of", "inverse_is_on", "is_stated_as_parent_of"], run: (tc: any) => calcGuard(tc, parenthoodsFieldTypes, "child_of_holds", () => { tc.child_of_holds = calcParenthoodsChildOfHolds(tc as ParenthoodsRow); }) },
      { field: "parent_child_key", deps: ["parent", "child"], run: (tc: any) => calcGuard(tc, parenthoodsFieldTypes, "parent_child_key", () => { tc.parent_child_key = calcParenthoodsParentChildKey(tc as ParenthoodsRow); }) },
      { field: "child_parent_key", deps: ["child", "parent"], run: (tc: any) => calcGuard(tc, parenthoodsFieldTypes, "child_parent_key", () => { tc.child_parent_key = calcParenthoodsChildParentKey(tc as ParenthoodsRow); }) },
      { field: "parent_is_spouse_of_child", deps: ["spouse_as_stated_count", "symmetric_is_on", "spouse_as_mirrored_count"], run: (tc: any) => calcGuard(tc, parenthoodsFieldTypes, "parent_is_spouse_of_child", () => { tc.parent_is_spouse_of_child = calcParenthoodsParentIsSpouseOfChild(tc as ParenthoodsRow); }) },
      { field: "parent_of_is_concluded", deps: ["parent_of_holds", "is_stated_as_parent_of"], run: (tc: any) => calcGuard(tc, parenthoodsFieldTypes, "parent_of_is_concluded", () => { tc.parent_of_is_concluded = calcParenthoodsParentOfIsConcluded(tc as ParenthoodsRow); }) },
      { field: "child_of_is_concluded", deps: ["child_of_holds", "is_stated_as_child_of"], run: (tc: any) => calcGuard(tc, parenthoodsFieldTypes, "child_of_is_concluded", () => { tc.child_of_is_concluded = calcParenthoodsChildOfIsConcluded(tc as ParenthoodsRow); }) },
      { field: "is_contradiction", deps: ["disjoint_is_on", "parent_of_holds", "parent_is_spouse_of_child"], run: (tc: any) => calcGuard(tc, parenthoodsFieldTypes, "is_contradiction", () => { tc.is_contradiction = calcParenthoodsIsContradiction(tc as ParenthoodsRow); }) },
      { field: "is_self_link", deps: ["parent_of_holds", "parent", "child"], run: (tc: any) => calcGuard(tc, parenthoodsFieldTypes, "is_self_link", () => { tc.is_self_link = calcParenthoodsIsSelfLink(tc as ParenthoodsRow); }) },
      { field: "is_reversed", deps: ["parent_of_holds", "reverse_row_count", "parent", "child"], run: (tc: any) => calcGuard(tc, parenthoodsFieldTypes, "is_reversed", () => { tc.is_reversed = calcParenthoodsIsReversed(tc as ParenthoodsRow); }) },],
    lookups: [
      { field: "parent_label", target: "individuals", ret: "label", key: "parent", match: "individual_id" },
      { field: "child_label", target: "individuals", ret: "label", key: "child", match: "individual_id" },
      { field: "inverse_is_on", target: "reasoning", ret: "inverse_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "symmetric_is_on", target: "reasoning", ret: "symmetric_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "disjoint_is_on", target: "reasoning", ret: "disjoint_is_on", key: "reasoning", match: "reasoning_id" },],
    aggregations: [
      { field: "spouse_as_stated_count", op: "COUNTIFS", table: "marriages", criteria: [{ range: "pair_key", kind: "field", field: "parent_child_key" }] },
      { field: "spouse_as_mirrored_count", op: "COUNTIFS", table: "marriages", criteria: [{ range: "pair_key", kind: "field", field: "child_parent_key" }] },
      { field: "reverse_row_count", op: "COUNTIFS", table: "parenthoods", criteria: [{ range: "parent_child_key", kind: "field", field: "child_parent_key" }, { range: "parent_of_holds", kind: "literal", literal: vB(true) }] },] },
  { name: "Marriages", file: "marriages", rulebookRows: 1, fields: marriagesFieldTypes,
    columns: { marriage_id: "MarriageId", name: "Name", reasoning: "Reasoning", partner_a: "PartnerA", partner_b: "PartnerB", partner_a_label: "PartnerALabel", partner_b_label: "PartnerBLabel", symmetric_is_on: "SymmetricIsOn", pair_key: "PairKey", reverse_key: "ReverseKey", reverse_stated_count: "ReverseStatedCount", reverse_is_stated: "ReverseIsStated", mirror_is_concluded: "MirrorIsConcluded", is_self_link: "IsSelfLink" },
    stored: ["marriage_id", "reasoning", "partner_a", "partner_b"],
    compute: (row: any) => computeMarriages(row as MarriagesRow),
    calcs: [
      { field: "name", deps: ["partner_a_label", "partner_b_label"], run: (tc: any) => calcGuard(tc, marriagesFieldTypes, "name", () => { tc.name = calcMarriagesName(tc as MarriagesRow); }) },
      { field: "pair_key", deps: ["partner_a", "partner_b"], run: (tc: any) => calcGuard(tc, marriagesFieldTypes, "pair_key", () => { tc.pair_key = calcMarriagesPairKey(tc as MarriagesRow); }) },
      { field: "reverse_key", deps: ["partner_b", "partner_a"], run: (tc: any) => calcGuard(tc, marriagesFieldTypes, "reverse_key", () => { tc.reverse_key = calcMarriagesReverseKey(tc as MarriagesRow); }) },
      { field: "reverse_is_stated", deps: ["reverse_stated_count"], run: (tc: any) => calcGuard(tc, marriagesFieldTypes, "reverse_is_stated", () => { tc.reverse_is_stated = calcMarriagesReverseIsStated(tc as MarriagesRow); }) },
      { field: "is_self_link", deps: ["partner_a", "partner_b"], run: (tc: any) => calcGuard(tc, marriagesFieldTypes, "is_self_link", () => { tc.is_self_link = calcMarriagesIsSelfLink(tc as MarriagesRow); }) },
      { field: "mirror_is_concluded", deps: ["symmetric_is_on", "reverse_is_stated"], run: (tc: any) => calcGuard(tc, marriagesFieldTypes, "mirror_is_concluded", () => { tc.mirror_is_concluded = calcMarriagesMirrorIsConcluded(tc as MarriagesRow); }) },],
    lookups: [
      { field: "partner_a_label", target: "individuals", ret: "label", key: "partner_a", match: "individual_id" },
      { field: "partner_b_label", target: "individuals", ret: "label", key: "partner_b", match: "individual_id" },
      { field: "symmetric_is_on", target: "reasoning", ret: "symmetric_is_on", key: "reasoning", match: "reasoning_id" },],
    aggregations: [
      { field: "reverse_stated_count", op: "COUNTIFS", table: "marriages", criteria: [{ range: "pair_key", kind: "field", field: "reverse_key" }] },] },
  { name: "Friendships", file: "friendships", rulebookRows: 1, fields: friendshipsFieldTypes,
    columns: { friendship_id: "FriendshipId", name: "Name", reasoning: "Reasoning", friend_a: "FriendA", friend_b: "FriendB", friend_a_label: "FriendALabel", friend_b_label: "FriendBLabel", symmetric_is_on: "SymmetricIsOn", pair_key: "PairKey", reverse_key: "ReverseKey", reverse_stated_count: "ReverseStatedCount", reverse_is_stated: "ReverseIsStated", mirror_is_concluded: "MirrorIsConcluded", is_self_link: "IsSelfLink" },
    stored: ["friendship_id", "reasoning", "friend_a", "friend_b"],
    compute: (row: any) => computeFriendships(row as FriendshipsRow),
    calcs: [
      { field: "name", deps: ["friend_a_label", "friend_b_label"], run: (tc: any) => calcGuard(tc, friendshipsFieldTypes, "name", () => { tc.name = calcFriendshipsName(tc as FriendshipsRow); }) },
      { field: "pair_key", deps: ["friend_a", "friend_b"], run: (tc: any) => calcGuard(tc, friendshipsFieldTypes, "pair_key", () => { tc.pair_key = calcFriendshipsPairKey(tc as FriendshipsRow); }) },
      { field: "reverse_key", deps: ["friend_b", "friend_a"], run: (tc: any) => calcGuard(tc, friendshipsFieldTypes, "reverse_key", () => { tc.reverse_key = calcFriendshipsReverseKey(tc as FriendshipsRow); }) },
      { field: "reverse_is_stated", deps: ["reverse_stated_count"], run: (tc: any) => calcGuard(tc, friendshipsFieldTypes, "reverse_is_stated", () => { tc.reverse_is_stated = calcFriendshipsReverseIsStated(tc as FriendshipsRow); }) },
      { field: "is_self_link", deps: ["friend_a", "friend_b"], run: (tc: any) => calcGuard(tc, friendshipsFieldTypes, "is_self_link", () => { tc.is_self_link = calcFriendshipsIsSelfLink(tc as FriendshipsRow); }) },
      { field: "mirror_is_concluded", deps: ["symmetric_is_on", "reverse_is_stated"], run: (tc: any) => calcGuard(tc, friendshipsFieldTypes, "mirror_is_concluded", () => { tc.mirror_is_concluded = calcFriendshipsMirrorIsConcluded(tc as FriendshipsRow); }) },],
    lookups: [
      { field: "friend_a_label", target: "individuals", ret: "label", key: "friend_a", match: "individual_id" },
      { field: "friend_b_label", target: "individuals", ret: "label", key: "friend_b", match: "individual_id" },
      { field: "symmetric_is_on", target: "reasoning", ret: "symmetric_is_on", key: "reasoning", match: "reasoning_id" },],
    aggregations: [
      { field: "reverse_stated_count", op: "COUNTIFS", table: "friendships", criteria: [{ range: "pair_key", kind: "field", field: "reverse_key" }] },] },
  { name: "Enrollments", file: "enrollments", rulebookRows: 2, fields: enrollmentsFieldTypes,
    columns: { enrollment_id: "EnrollmentId", name: "Name", reasoning: "Reasoning", student: "Student", school: "School", student_label: "StudentLabel", school_label: "SchoolLabel", school_is_big: "SchoolIsBig" },
    stored: ["enrollment_id", "reasoning", "student", "school"],
    compute: (row: any) => computeEnrollments(row as EnrollmentsRow),
    calcs: [
      { field: "name", deps: ["student_label", "school_label"], run: (tc: any) => calcGuard(tc, enrollmentsFieldTypes, "name", () => { tc.name = calcEnrollmentsName(tc as EnrollmentsRow); }) },],
    lookups: [
      { field: "student_label", target: "individuals", ret: "label", key: "student", match: "individual_id" },
      { field: "school_label", target: "individuals", ret: "label", key: "school", match: "individual_id" },
      { field: "school_is_big", target: "individuals", ret: "is_big_school", key: "school", match: "individual_id" },],
    aggregations: [] },
  { name: "Grandparenthoods", file: "grandparenthoods", rulebookRows: 2, fields: grandparenthoodsFieldTypes,
    columns: { grandparenthood_id: "GrandparenthoodId", name: "Name", reasoning: "Reasoning", upper_link: "UpperLink", lower_link: "LowerLink", path_number: "PathNumber", grandparent: "Grandparent", upper_child: "UpperChild", lower_parent: "LowerParent", grandchild: "Grandchild", grandparent_label: "GrandparentLabel", grandchild_label: "GrandchildLabel", upper_holds: "UpperHolds", lower_holds: "LowerHolds", links: "Links", chain_is_on: "ChainIsOn", grandparent_is_defined: "GrandparentIsDefined", holds: "Holds", holds_unit: "HoldsUnit", pair_key: "PairKey", first_holding_path: "FirstHoldingPath", is_concluded: "IsConcluded" },
    stored: ["grandparenthood_id", "reasoning", "upper_link", "lower_link", "path_number"],
    compute: (row: any) => computeGrandparenthoods(row as GrandparenthoodsRow),
    calcs: [
      { field: "links", deps: ["upper_child", "lower_parent", "grandparent", "grandchild"], run: (tc: any) => calcGuard(tc, grandparenthoodsFieldTypes, "links", () => { tc.links = calcGrandparenthoodsLinks(tc as GrandparenthoodsRow); }) },
      { field: "name", deps: ["links", "grandparent_label", "grandchild_label", "upper_link", "lower_link"], run: (tc: any) => calcGuard(tc, grandparenthoodsFieldTypes, "name", () => { tc.name = calcGrandparenthoodsName(tc as GrandparenthoodsRow); }) },
      { field: "holds", deps: ["links", "chain_is_on", "grandparent_is_defined", "upper_holds", "lower_holds"], run: (tc: any) => calcGuard(tc, grandparenthoodsFieldTypes, "holds", () => { tc.holds = calcGrandparenthoodsHolds(tc as GrandparenthoodsRow); }) },
      { field: "pair_key", deps: ["links", "grandparent", "grandchild"], run: (tc: any) => calcGuard(tc, grandparenthoodsFieldTypes, "pair_key", () => { tc.pair_key = calcGrandparenthoodsPairKey(tc as GrandparenthoodsRow); }) },
      { field: "holds_unit", deps: ["holds"], run: (tc: any) => calcGuard(tc, grandparenthoodsFieldTypes, "holds_unit", () => { tc.holds_unit = calcGrandparenthoodsHoldsUnit(tc as GrandparenthoodsRow); }) },
      { field: "is_concluded", deps: ["holds", "path_number", "first_holding_path"], run: (tc: any) => calcGuard(tc, grandparenthoodsFieldTypes, "is_concluded", () => { tc.is_concluded = calcGrandparenthoodsIsConcluded(tc as GrandparenthoodsRow); }) },],
    lookups: [
      { field: "grandparent", target: "parenthoods", ret: "parent", key: "upper_link", match: "parenthood_id" },
      { field: "upper_child", target: "parenthoods", ret: "child", key: "upper_link", match: "parenthood_id" },
      { field: "lower_parent", target: "parenthoods", ret: "parent", key: "lower_link", match: "parenthood_id" },
      { field: "grandchild", target: "parenthoods", ret: "child", key: "lower_link", match: "parenthood_id" },
      { field: "grandparent_label", target: "parenthoods", ret: "parent_label", key: "upper_link", match: "parenthood_id" },
      { field: "grandchild_label", target: "parenthoods", ret: "child_label", key: "lower_link", match: "parenthood_id" },
      { field: "upper_holds", target: "parenthoods", ret: "parent_of_holds", key: "upper_link", match: "parenthood_id" },
      { field: "lower_holds", target: "parenthoods", ret: "parent_of_holds", key: "lower_link", match: "parenthood_id" },
      { field: "chain_is_on", target: "reasoning", ret: "chain_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "grandparent_is_defined", target: "reasoning", ret: "grandparent_is_defined", key: "reasoning", match: "reasoning_id" },],
    aggregations: [
      { field: "first_holding_path", op: "MIN", table: "grandparenthoods", target: "path_number", criteria: [{ range: "pair_key", kind: "field", field: "pair_key" }, { range: "holds_unit", kind: "literal", literal: vI(1) }] },] },
  { name: "Ancestries", file: "ancestries", rulebookRows: 30, fields: ancestriesFieldTypes,
    columns: { ancestry_id: "AncestryId", name: "Name", reasoning: "Reasoning", ancestor: "Ancestor", descendant: "Descendant", pair_number: "PairNumber", is_stated: "IsStated", ancestor_label: "AncestorLabel", descendant_label: "DescendantLabel", subproperty_is_on: "SubpropertyIsOn", ancestor_is_defined: "AncestorIsDefined", pair_key: "PairKey", holding_parenthood_count: "HoldingParenthoodCount", follows_from_parenthood: "FollowsFromParenthood", holds_directly: "HoldsDirectly", count_of_paths_in_round1: "CountOfPathsInRound1", holds_after_round1: "HoldsAfterRound1", count_of_paths_in_round2: "CountOfPathsInRound2", holds_after_round2: "HoldsAfterRound2", count_of_paths_in_round3: "CountOfPathsInRound3", holds_after_round3: "HoldsAfterRound3", holds: "Holds", is_concluded: "IsConcluded", is_concluded_from_parenthood: "IsConcludedFromParenthood", is_concluded_through_others: "IsConcludedThroughOthers", count_of_pending_paths: "CountOfPendingPaths", is_pending: "IsPending" },
    stored: ["ancestry_id", "reasoning", "ancestor", "descendant", "pair_number", "is_stated"],
    compute: (row: any) => computeAncestries(row as AncestriesRow),
    calcs: [
      { field: "name", deps: ["ancestor_label", "descendant_label"], run: (tc: any) => calcGuard(tc, ancestriesFieldTypes, "name", () => { tc.name = calcAncestriesName(tc as AncestriesRow); }) },
      { field: "pair_key", deps: ["ancestor", "descendant"], run: (tc: any) => calcGuard(tc, ancestriesFieldTypes, "pair_key", () => { tc.pair_key = calcAncestriesPairKey(tc as AncestriesRow); }) },
      { field: "follows_from_parenthood", deps: ["subproperty_is_on", "ancestor_is_defined", "holding_parenthood_count"], run: (tc: any) => calcGuard(tc, ancestriesFieldTypes, "follows_from_parenthood", () => { tc.follows_from_parenthood = calcAncestriesFollowsFromParenthood(tc as AncestriesRow); }) },
      { field: "is_pending", deps: ["count_of_pending_paths"], run: (tc: any) => calcGuard(tc, ancestriesFieldTypes, "is_pending", () => { tc.is_pending = calcAncestriesIsPending(tc as AncestriesRow); }) },
      { field: "holds_directly", deps: ["is_stated", "follows_from_parenthood"], run: (tc: any) => calcGuard(tc, ancestriesFieldTypes, "holds_directly", () => { tc.holds_directly = calcAncestriesHoldsDirectly(tc as AncestriesRow); }) },
      { field: "holds_after_round1", deps: ["holds_directly", "count_of_paths_in_round1"], run: (tc: any) => calcGuard(tc, ancestriesFieldTypes, "holds_after_round1", () => { tc.holds_after_round1 = calcAncestriesHoldsAfterRound1(tc as AncestriesRow); }) },
      { field: "holds_after_round2", deps: ["holds_after_round1", "count_of_paths_in_round2"], run: (tc: any) => calcGuard(tc, ancestriesFieldTypes, "holds_after_round2", () => { tc.holds_after_round2 = calcAncestriesHoldsAfterRound2(tc as AncestriesRow); }) },
      { field: "holds_after_round3", deps: ["holds_after_round2", "count_of_paths_in_round3"], run: (tc: any) => calcGuard(tc, ancestriesFieldTypes, "holds_after_round3", () => { tc.holds_after_round3 = calcAncestriesHoldsAfterRound3(tc as AncestriesRow); }) },
      { field: "holds", deps: ["holds_after_round3"], run: (tc: any) => calcGuard(tc, ancestriesFieldTypes, "holds", () => { tc.holds = calcAncestriesHolds(tc as AncestriesRow); }) },
      { field: "is_concluded", deps: ["holds", "is_stated"], run: (tc: any) => calcGuard(tc, ancestriesFieldTypes, "is_concluded", () => { tc.is_concluded = calcAncestriesIsConcluded(tc as AncestriesRow); }) },
      { field: "is_concluded_from_parenthood", deps: ["is_concluded", "follows_from_parenthood"], run: (tc: any) => calcGuard(tc, ancestriesFieldTypes, "is_concluded_from_parenthood", () => { tc.is_concluded_from_parenthood = calcAncestriesIsConcludedFromParenthood(tc as AncestriesRow); }) },
      { field: "is_concluded_through_others", deps: ["is_concluded", "follows_from_parenthood"], run: (tc: any) => calcGuard(tc, ancestriesFieldTypes, "is_concluded_through_others", () => { tc.is_concluded_through_others = calcAncestriesIsConcludedThroughOthers(tc as AncestriesRow); }) },],
    lookups: [
      { field: "ancestor_label", target: "individuals", ret: "label", key: "ancestor", match: "individual_id" },
      { field: "descendant_label", target: "individuals", ret: "label", key: "descendant", match: "individual_id" },
      { field: "subproperty_is_on", target: "reasoning", ret: "subproperty_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "ancestor_is_defined", target: "reasoning", ret: "ancestor_is_defined", key: "reasoning", match: "reasoning_id" },],
    aggregations: [
      { field: "holding_parenthood_count", op: "COUNTIFS", table: "parenthoods", criteria: [{ range: "parent_child_key", kind: "field", field: "pair_key" }, { range: "parent_of_holds", kind: "literal", literal: vB(true) }] },
      { field: "count_of_paths_in_round1", op: "SUM", table: "ancestry_paths", target: "fires_in_round1_unit", criteria: [{ range: "whole", kind: "field", field: "ancestry_id" }] },
      { field: "count_of_paths_in_round2", op: "SUM", table: "ancestry_paths", target: "fires_in_round2_unit", criteria: [{ range: "whole", kind: "field", field: "ancestry_id" }] },
      { field: "count_of_paths_in_round3", op: "SUM", table: "ancestry_paths", target: "fires_in_round3_unit", criteria: [{ range: "whole", kind: "field", field: "ancestry_id" }] },
      { field: "count_of_pending_paths", op: "SUM", table: "ancestry_paths", target: "pending_unit", criteria: [{ range: "whole", kind: "field", field: "ancestry_id" }] },] },
  { name: "AncestryPaths", file: "ancestry_paths", rulebookRows: 120, fields: ancestryPathsFieldTypes,
    columns: { ancestry_path_id: "AncestryPathId", name: "Name", reasoning: "Reasoning", upper: "Upper", lower: "Lower", whole: "Whole", path_number: "PathNumber", ancestor_label: "AncestorLabel", middle_label: "MiddleLabel", descendant_label: "DescendantLabel", transitive_is_on: "TransitiveIsOn", upper_holds_directly: "UpperHoldsDirectly", lower_holds_directly: "LowerHoldsDirectly", upper_holds_after_round1: "UpperHoldsAfterRound1", lower_holds_after_round1: "LowerHoldsAfterRound1", upper_holds_after_round2: "UpperHoldsAfterRound2", lower_holds_after_round2: "LowerHoldsAfterRound2", upper_holds: "UpperHolds", lower_holds: "LowerHolds", whole_holds: "WholeHolds", fires_in_round1_unit: "FiresInRound1Unit", fires_in_round2_unit: "FiresInRound2Unit", fires_in_round3_unit: "FiresInRound3Unit", pending_unit: "PendingUnit" },
    stored: ["ancestry_path_id", "reasoning", "upper", "lower", "whole", "path_number"],
    compute: (row: any) => computeAncestryPaths(row as AncestryPathsRow),
    calcs: [
      { field: "name", deps: ["ancestor_label", "descendant_label", "middle_label"], run: (tc: any) => calcGuard(tc, ancestryPathsFieldTypes, "name", () => { tc.name = calcAncestryPathsName(tc as AncestryPathsRow); }) },
      { field: "fires_in_round1_unit", deps: ["transitive_is_on", "upper_holds_directly", "lower_holds_directly"], run: (tc: any) => calcGuard(tc, ancestryPathsFieldTypes, "fires_in_round1_unit", () => { tc.fires_in_round1_unit = calcAncestryPathsFiresInRound1Unit(tc as AncestryPathsRow); }) },
      { field: "fires_in_round2_unit", deps: ["transitive_is_on", "upper_holds_after_round1", "lower_holds_after_round1"], run: (tc: any) => calcGuard(tc, ancestryPathsFieldTypes, "fires_in_round2_unit", () => { tc.fires_in_round2_unit = calcAncestryPathsFiresInRound2Unit(tc as AncestryPathsRow); }) },
      { field: "fires_in_round3_unit", deps: ["transitive_is_on", "upper_holds_after_round2", "lower_holds_after_round2"], run: (tc: any) => calcGuard(tc, ancestryPathsFieldTypes, "fires_in_round3_unit", () => { tc.fires_in_round3_unit = calcAncestryPathsFiresInRound3Unit(tc as AncestryPathsRow); }) },
      { field: "pending_unit", deps: ["transitive_is_on", "upper_holds", "lower_holds", "whole_holds"], run: (tc: any) => calcGuard(tc, ancestryPathsFieldTypes, "pending_unit", () => { tc.pending_unit = calcAncestryPathsPendingUnit(tc as AncestryPathsRow); }) },],
    lookups: [
      { field: "ancestor_label", target: "ancestries", ret: "ancestor_label", key: "upper", match: "ancestry_id" },
      { field: "middle_label", target: "ancestries", ret: "descendant_label", key: "upper", match: "ancestry_id" },
      { field: "descendant_label", target: "ancestries", ret: "descendant_label", key: "lower", match: "ancestry_id" },
      { field: "transitive_is_on", target: "reasoning", ret: "transitive_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "upper_holds_directly", target: "ancestries", ret: "holds_directly", key: "upper", match: "ancestry_id" },
      { field: "lower_holds_directly", target: "ancestries", ret: "holds_directly", key: "lower", match: "ancestry_id" },
      { field: "upper_holds_after_round1", target: "ancestries", ret: "holds_after_round1", key: "upper", match: "ancestry_id" },
      { field: "lower_holds_after_round1", target: "ancestries", ret: "holds_after_round1", key: "lower", match: "ancestry_id" },
      { field: "upper_holds_after_round2", target: "ancestries", ret: "holds_after_round2", key: "upper", match: "ancestry_id" },
      { field: "lower_holds_after_round2", target: "ancestries", ret: "holds_after_round2", key: "lower", match: "ancestry_id" },
      { field: "upper_holds", target: "ancestries", ret: "holds", key: "upper", match: "ancestry_id" },
      { field: "lower_holds", target: "ancestries", ret: "holds", key: "lower", match: "ancestry_id" },
      { field: "whole_holds", target: "ancestries", ret: "holds", key: "whole", match: "ancestry_id" },],
    aggregations: [] },
  { name: "GradeLevelRecords", file: "grade_level_records", rulebookRows: 1, fields: gradeLevelRecordsFieldTypes,
    columns: { grade_level_record_id: "GradeLevelRecordId", name: "Name", reasoning: "Reasoning", individual: "Individual", individual_label: "IndividualLabel", grade_level: "GradeLevel", stated_seq: "StatedSeq", is_on: "IsOn", individual_latest_seq: "IndividualLatestSeq", is_current: "IsCurrent" },
    stored: ["grade_level_record_id", "reasoning", "individual", "grade_level", "stated_seq", "is_on"],
    compute: (row: any) => computeGradeLevelRecords(row as GradeLevelRecordsRow),
    calcs: [
      { field: "name", deps: ["individual_label", "grade_level"], run: (tc: any) => calcGuard(tc, gradeLevelRecordsFieldTypes, "name", () => { tc.name = calcGradeLevelRecordsName(tc as GradeLevelRecordsRow); }) },
      { field: "is_current", deps: ["is_on", "stated_seq", "individual_latest_seq"], run: (tc: any) => calcGuard(tc, gradeLevelRecordsFieldTypes, "is_current", () => { tc.is_current = calcGradeLevelRecordsIsCurrent(tc as GradeLevelRecordsRow); }) },],
    lookups: [
      { field: "individual_label", target: "individuals", ret: "label", key: "individual", match: "individual_id" },
      { field: "individual_latest_seq", target: "individuals", ret: "latest_grade_level_seq", key: "individual", match: "individual_id" },],
    aggregations: [] },
  { name: "RoleRecords", file: "role_records", rulebookRows: 1, fields: roleRecordsFieldTypes,
    columns: { role_record_id: "RoleRecordId", name: "Name", reasoning: "Reasoning", individual: "Individual", individual_label: "IndividualLabel", role: "Role", stated_seq: "StatedSeq", is_on: "IsOn", individual_latest_seq: "IndividualLatestSeq", is_current: "IsCurrent" },
    stored: ["role_record_id", "reasoning", "individual", "role", "stated_seq", "is_on"],
    compute: (row: any) => computeRoleRecords(row as RoleRecordsRow),
    calcs: [
      { field: "name", deps: ["individual_label", "role"], run: (tc: any) => calcGuard(tc, roleRecordsFieldTypes, "name", () => { tc.name = calcRoleRecordsName(tc as RoleRecordsRow); }) },
      { field: "is_current", deps: ["is_on", "stated_seq", "individual_latest_seq"], run: (tc: any) => calcGuard(tc, roleRecordsFieldTypes, "is_current", () => { tc.is_current = calcRoleRecordsIsCurrent(tc as RoleRecordsRow); }) },],
    lookups: [
      { field: "individual_label", target: "individuals", ret: "label", key: "individual", match: "individual_id" },
      { field: "individual_latest_seq", target: "individuals", ret: "latest_role_seq", key: "individual", match: "individual_id" },],
    aggregations: [] },
  { name: "OtherFacts", file: "other_facts", rulebookRows: 1, fields: otherFactsFieldTypes,
    columns: { other_fact_id: "OtherFactId", name: "Name", reasoning: "Reasoning", subject: "Subject", property: "Property", object_text: "ObjectText", stated_seq: "StatedSeq", symmetric_is_on: "SymmetricIsOn", property_is_symmetric: "PropertyIsSymmetric", property_is_individual: "PropertyIsIndividual", pair_key: "PairKey", reverse_key: "ReverseKey", reverse_stated_count: "ReverseStatedCount", reverse_is_stated: "ReverseIsStated", mirror_is_concluded: "MirrorIsConcluded" },
    stored: ["other_fact_id", "reasoning", "subject", "property", "object_text", "stated_seq"],
    compute: (row: any) => computeOtherFacts(row as OtherFactsRow),
    calcs: [
      { field: "name", deps: ["subject", "property", "object_text"], run: (tc: any) => calcGuard(tc, otherFactsFieldTypes, "name", () => { tc.name = calcOtherFactsName(tc as OtherFactsRow); }) },
      { field: "pair_key", deps: ["property", "subject", "object_text"], run: (tc: any) => calcGuard(tc, otherFactsFieldTypes, "pair_key", () => { tc.pair_key = calcOtherFactsPairKey(tc as OtherFactsRow); }) },
      { field: "reverse_key", deps: ["property", "object_text", "subject"], run: (tc: any) => calcGuard(tc, otherFactsFieldTypes, "reverse_key", () => { tc.reverse_key = calcOtherFactsReverseKey(tc as OtherFactsRow); }) },
      { field: "reverse_is_stated", deps: ["reverse_stated_count"], run: (tc: any) => calcGuard(tc, otherFactsFieldTypes, "reverse_is_stated", () => { tc.reverse_is_stated = calcOtherFactsReverseIsStated(tc as OtherFactsRow); }) },
      { field: "mirror_is_concluded", deps: ["symmetric_is_on", "property_is_symmetric", "property_is_individual", "reverse_is_stated"], run: (tc: any) => calcGuard(tc, otherFactsFieldTypes, "mirror_is_concluded", () => { tc.mirror_is_concluded = calcOtherFactsMirrorIsConcluded(tc as OtherFactsRow); }) },],
    lookups: [
      { field: "symmetric_is_on", target: "reasoning", ret: "symmetric_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "property_is_symmetric", target: "other_properties", ret: "is_symmetric", key: "property", match: "other_property_id" },
      { field: "property_is_individual", target: "other_properties", ret: "value_is_individual", key: "property", match: "other_property_id" },],
    aggregations: [
      { field: "reverse_stated_count", op: "COUNTIFS", table: "other_facts", criteria: [{ range: "pair_key", kind: "field", field: "reverse_key" }] },] },
  { name: "OtherProperties", file: "other_properties", rulebookRows: 4, fields: otherPropertiesFieldTypes,
    columns: { other_property_id: "OtherPropertyId", name: "Name", reasoning: "Reasoning", label: "Label", property_kind: "PropertyKind", datatype: "Datatype", domain_class: "DomainClass", range_class: "RangeClass", has_one_current_value: "HasOneCurrentValue", is_symmetric: "IsSymmetric", sort_order: "SortOrder", value_is_individual: "ValueIsIndividual", count_of_stated_facts: "CountOfStatedFacts" },
    stored: ["other_property_id", "reasoning", "label", "property_kind", "datatype", "domain_class", "range_class", "has_one_current_value", "is_symmetric", "sort_order"],
    compute: (row: any) => computeOtherProperties(row as OtherPropertiesRow),
    calcs: [
      { field: "name", deps: ["label"], run: (tc: any) => calcGuard(tc, otherPropertiesFieldTypes, "name", () => { tc.name = calcOtherPropertiesName(tc as OtherPropertiesRow); }) },
      { field: "value_is_individual", deps: ["property_kind"], run: (tc: any) => calcGuard(tc, otherPropertiesFieldTypes, "value_is_individual", () => { tc.value_is_individual = calcOtherPropertiesValueIsIndividual(tc as OtherPropertiesRow); }) },],
    lookups: [],
    aggregations: [
      { field: "count_of_stated_facts", op: "COUNTIFS", table: "other_facts", criteria: [{ range: "property", kind: "field", field: "other_property_id" }] },] },
  { name: "PropertyDefinitions", file: "property_definitions", rulebookRows: 15, fields: propertyDefinitionsFieldTypes,
    columns: { property_definition_id: "PropertyDefinitionId", name: "Name", reasoning: "Reasoning", label: "Label", is_defined: "IsDefined", grandparent_defined_unit: "GrandparentDefinedUnit", ancestor_defined_unit: "AncestorDefinedUnit", pick_group: "PickGroup", sort_order: "SortOrder" },
    stored: ["property_definition_id", "reasoning", "label", "is_defined", "pick_group", "sort_order"],
    compute: (row: any) => computePropertyDefinitions(row as PropertyDefinitionsRow),
    calcs: [
      { field: "name", deps: ["label"], run: (tc: any) => calcGuard(tc, propertyDefinitionsFieldTypes, "name", () => { tc.name = calcPropertyDefinitionsName(tc as PropertyDefinitionsRow); }) },
      { field: "grandparent_defined_unit", deps: ["is_defined", "property_definition_id"], run: (tc: any) => calcGuard(tc, propertyDefinitionsFieldTypes, "grandparent_defined_unit", () => { tc.grandparent_defined_unit = calcPropertyDefinitionsGrandparentDefinedUnit(tc as PropertyDefinitionsRow); }) },
      { field: "ancestor_defined_unit", deps: ["is_defined", "property_definition_id"], run: (tc: any) => calcGuard(tc, propertyDefinitionsFieldTypes, "ancestor_defined_unit", () => { tc.ancestor_defined_unit = calcPropertyDefinitionsAncestorDefinedUnit(tc as PropertyDefinitionsRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "PickGroups", file: "pick_groups", rulebookRows: 4, fields: pickGroupsFieldTypes,
    columns: { pick_group_id: "PickGroupId", name: "Name", label: "Label", description: "Description", sort_order: "SortOrder" },
    stored: ["pick_group_id", "label", "description", "sort_order"],
    compute: (row: any) => computePickGroups(row as PickGroupsRow),
    calcs: [
      { field: "name", deps: ["label"], run: (tc: any) => calcGuard(tc, pickGroupsFieldTypes, "name", () => { tc.name = calcPickGroupsName(tc as PickGroupsRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "PickLinks", file: "pick_links", rulebookRows: 12, fields: pickLinksFieldTypes,
    columns: { pick_link_id: "PickLinkId", name: "Name", from_pick: "FromPick", relation: "Relation", to_pick: "ToPick", is_required: "IsRequired" },
    stored: ["pick_link_id", "from_pick", "relation", "to_pick", "is_required"],
    compute: (row: any) => computePickLinks(row as PickLinksRow),
    calcs: [
      { field: "name", deps: ["pick_link_id"], run: (tc: any) => calcGuard(tc, pickLinksFieldTypes, "name", () => { tc.name = calcPickLinksName(tc as PickLinksRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "StreetFeatures", file: "street_features", rulebookRows: 10, fields: streetFeaturesFieldTypes,
    columns: { street_feature_id: "StreetFeatureId", name: "Name", reasoning: "Reasoning", label: "Label", description: "Description", street_feature_group: "StreetFeatureGroup", switch_field: "SwitchField", sort_order: "SortOrder" },
    stored: ["street_feature_id", "reasoning", "label", "description", "street_feature_group", "switch_field", "sort_order"],
    compute: (row: any) => computeStreetFeatures(row as StreetFeaturesRow),
    calcs: [
      { field: "name", deps: ["label"], run: (tc: any) => calcGuard(tc, streetFeaturesFieldTypes, "name", () => { tc.name = calcStreetFeaturesName(tc as StreetFeaturesRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "StreetFeatureGroups", file: "street_feature_groups", rulebookRows: 3, fields: streetFeatureGroupsFieldTypes,
    columns: { street_feature_group_id: "StreetFeatureGroupId", name: "Name", label: "Label", description: "Description", sort_order: "SortOrder" },
    stored: ["street_feature_group_id", "label", "description", "sort_order"],
    compute: (row: any) => computeStreetFeatureGroups(row as StreetFeatureGroupsRow),
    calcs: [
      { field: "name", deps: ["label"], run: (tc: any) => calcGuard(tc, streetFeatureGroupsFieldTypes, "name", () => { tc.name = calcStreetFeatureGroupsName(tc as StreetFeatureGroupsRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "FactPatterns", file: "fact_patterns", rulebookRows: 55, fields: factPatternsFieldTypes,
    columns: { fact_pattern_id: "FactPatternId", name: "Name", kind: "Kind", property: "Property", object_class: "ObjectClass", wording: "Wording", inverse_wording: "InverseWording", table_name: "TableName", subject_field: "SubjectField", object_field: "ObjectField", flag_field: "FlagField", in_effect_field: "InEffectField", seq_field: "SeqField", property_field: "PropertyField", source_table: "SourceTable", start_field: "StartField", end_field: "EndField", whole_field: "WholeField", rule: "Rule", count_field: "CountField", badge: "Badge", switch_field: "SwitchField", axiom_column: "AxiomColumn", is_required: "IsRequired", rule_glyph: "RuleGlyph", pick_group: "PickGroup", is_addition: "IsAddition", sort_order: "SortOrder" },
    stored: ["fact_pattern_id", "kind", "property", "object_class", "wording", "inverse_wording", "table_name", "subject_field", "object_field", "flag_field", "in_effect_field", "seq_field", "property_field", "source_table", "start_field", "end_field", "whole_field", "rule", "count_field", "badge", "switch_field", "axiom_column", "is_required", "rule_glyph", "pick_group", "is_addition", "sort_order"],
    compute: (row: any) => computeFactPatterns(row as FactPatternsRow),
    calcs: [
      { field: "name", deps: ["fact_pattern_id"], run: (tc: any) => calcGuard(tc, factPatternsFieldTypes, "name", () => { tc.name = calcFactPatternsName(tc as FactPatternsRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "PageTexts", file: "page_texts", rulebookRows: 343, fields: pageTextsFieldTypes,
    columns: { page_text_id: "PageTextId", name: "Name", text: "Text" },
    stored: ["page_text_id", "text"],
    compute: (row: any) => computePageTexts(row as PageTextsRow),
    calcs: [
      { field: "name", deps: ["page_text_id"], run: (tc: any) => calcGuard(tc, pageTextsFieldTypes, "name", () => { tc.name = calcPageTextsName(tc as PageTextsRow); }) },],
    lookups: [],
    aggregations: [] },
  { name: "ERBTables", file: "erb_tables", rulebookRows: 22, fields: eRBTablesFieldTypes,
    columns: { erb_table_id: "ERBTableId", table_name: "TableName", ontology_role: "OntologyRole", pick_kind: "PickKind", ontology_label: "OntologyLabel", subject_field: "SubjectField", object_field: "ObjectField", value_field: "ValueField", stated_field: "StatedField", current_by: "CurrentBy", inverse_label: "InverseLabel", inverse_stated_field: "InverseStatedField", is_symmetric: "IsSymmetric", is_transitive: "IsTransitive", sub_property_of: "SubPropertyOf", disjoint_with: "DisjointWith", chain_of: "ChainOf", domain_class: "DomainClass", range_class: "RangeClass", is_irreflexive: "IsIrreflexive", is_asymmetric: "IsAsymmetric", rows_are_distinct: "RowsAreDistinct" },
    stored: ["erb_table_id", "table_name", "ontology_role", "pick_kind", "ontology_label", "subject_field", "object_field", "value_field", "stated_field", "current_by", "inverse_label", "inverse_stated_field", "is_symmetric", "is_transitive", "sub_property_of", "disjoint_with", "chain_of", "domain_class", "range_class", "is_irreflexive", "is_asymmetric", "rows_are_distinct"],
    compute: (row: any) => computeERBTables(row as ERBTablesRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBFields", file: "erb_fields", rulebookRows: 20, fields: eRBFieldsFieldTypes,
    columns: { erb_field_id: "ERBFieldId", erb_table: "ERBTable", field_name: "FieldName", ontology_role: "OntologyRole", pick_kind: "PickKind", ontology_note: "OntologyNote", ontology_label: "OntologyLabel", type_of: "TypeOf", value_field: "ValueField", sub_class_of: "SubClassOf", intersection_of: "IntersectionOf", on_property: "OnProperty", on_inverse: "OnInverse", has_value: "HasValue", some_values_from: "SomeValuesFrom", min_count_from: "MinCountFrom", on_class: "OnClass", disjoint_classes: "DisjointClasses", include: "Include" },
    stored: ["erb_field_id", "erb_table", "field_name", "ontology_role", "pick_kind", "ontology_note", "ontology_label", "type_of", "value_field", "sub_class_of", "intersection_of", "on_property", "on_inverse", "has_value", "some_values_from", "min_count_from", "on_class", "disjoint_classes", "include"],
    compute: (row: any) => computeERBFields(row as ERBFieldsRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "Vocabularies", file: "vocabularies", rulebookRows: 4, fields: vocabulariesFieldTypes,
    columns: { vocabulary_id: "VocabularyId", label: "Label", namespace: "Namespace", homepage: "Homepage", sort_order: "SortOrder", omits_ontology_header: "OmitsOntologyHeader", omits_labels: "OmitsLabels", omits_individual_declarations: "OmitsIndividualDeclarations" },
    stored: ["vocabulary_id", "label", "namespace", "homepage", "sort_order", "omits_ontology_header", "omits_labels", "omits_individual_declarations"],
    compute: (row: any) => computeVocabularies(row as VocabulariesRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "VocabularyLinks", file: "vocabulary_links", rulebookRows: 17, fields: vocabularyLinksFieldTypes,
    columns: { vocabulary_link_id: "VocabularyLinkId", thing: "Thing", property: "Property", relation: "Relation", vocabulary: "Vocabulary", local_name: "LocalName", sort_order: "SortOrder" },
    stored: ["vocabulary_link_id", "thing", "property", "relation", "vocabulary", "local_name", "sort_order"],
    compute: (row: any) => computeVocabularyLinks(row as VocabularyLinksRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "WorldCases", file: "world_cases", rulebookRows: 6, fields: worldCasesFieldTypes,
    columns: { world_case_id: "WorldCaseId", title: "Title", question: "Question", edits: "Edits", open_world_says: "OpenWorldSays", closed_world_says: "ClosedWorldSays", lesson: "Lesson", sort_order: "SortOrder" },
    stored: ["world_case_id", "title", "question", "edits", "open_world_says", "closed_world_says", "lesson", "sort_order"],
    compute: (row: any) => computeWorldCases(row as WorldCasesRow),
    calcs: [],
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
