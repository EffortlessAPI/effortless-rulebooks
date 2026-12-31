// ERB SDK (GENERATED - DO NOT EDIT)
// ===================================
// Generated from: effortless-rulebook/a1-effortless-init-sample-rulebook.json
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
  erbValue,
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
  erbDateadd,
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
// HELLOWHOS TABLE
// The smallest complete rulebook: an id, a display name, and a rule that derives a greeting from it.
// =============================================================================

/** A row in the HelloWhos table. */
export interface HelloWhosRow {
  hello_who_id: string;
  name: string;
  introduction: string | null;
  _erb_errors?: Record<string, string>;
}

const helloWhosFieldTypes: Record<string, FieldType> = {
  hello_who_id: "string",
  name: "string",
  introduction: "*string",
};

/** Computes the Introduction calculated field.
 *  Formula: ="Hello " & {{Name}} & "!!!" */
export function calcHelloWhosIntroduction(tc: HelloWhosRow): string | null {
  return toStringPtr(erbConcat(vS("Hello "), erbText(vStrPlain(tc.name)), vS("!!!")));
}

/** Computes every calculated field of the row in dependency order. */
export function computeHelloWhos(tc: HelloWhosRow): HelloWhosRow {
  // Level 1
  calcGuard(tc, helloWhosFieldTypes, "introduction", () => { tc.introduction = calcHelloWhosIntroduction(tc); });
  return tc;
}

/** Reads HelloWhos rows from a JSON array file. */
export function loadHelloWhosRows(file: string): HelloWhosRow[] {
  return loadRows(file, { fields: helloWhosFieldTypes }) as unknown as HelloWhosRow[];
}

/** Bounds the runner's passes over the dataset. */
export const calculatedFieldCount = 1;

/** Every table, in rulebook order. */
export const erbTables: TableSpec[] = [
  { name: "HelloWhos", file: "hello_whos", rulebookRows: 3, fields: helloWhosFieldTypes,
    columns: { hello_who_id: "HelloWhoId", name: "Name", introduction: "Introduction" },
    stored: ["hello_who_id", "name"],
    compute: (row: any) => computeHelloWhos(row as HelloWhosRow),
    calcs: [
      { field: "introduction", deps: ["name"], run: (tc: any) => calcGuard(tc, helloWhosFieldTypes, "introduction", () => { tc.introduction = calcHelloWhosIntroduction(tc as HelloWhosRow); }) },],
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
