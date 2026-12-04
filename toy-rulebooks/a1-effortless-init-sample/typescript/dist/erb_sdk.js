// ERB SDK (GENERATED - DO NOT EDIT)
// ===================================
// Generated from: effortless-rulebook/a1-effortless-init-sample-rulebook.json
//
// One interface per table, a calc<Table><Field>() function per calculated field,
// the table registry main.ts runs, and evaluate(rows) for an app that computes
// in-process. Formulas compute through erb_runtime.ts; nothing here parses a
// formula, reads the rulebook, or calls a database.
/* eslint-disable */
import { vS, vStrPlain, toStringPtr, erbText, erbConcat, erbConfigure, calcGuard, loadRows, erbEvaluate, } from "./erb_runtime.js";
/** The ERB build parameters this SDK was generated under
 *  (docs/ERB-BUILD-PARAMETERS.md). The runtime refuses to run unconfigured. */
export const erbBuildParameters = { "erbDateDiff": "calendar", "erbTimezone": "UTC", "erbDateTimeText": "iso8601", "erbBlankLogic": "coerce", "erbWholeNumber": "by-field-type" };
erbConfigure(erbBuildParameters);
const helloWhosFieldTypes = {
    hello_who_id: "string",
    name: "string",
    introduction: "*string",
};
/** Computes the Introduction calculated field.
 *  Formula: ="Hello " & {{Name}} & "!!!" */
export function calcHelloWhosIntroduction(tc) {
    return toStringPtr(erbConcat(vS("Hello "), erbText(vStrPlain(tc.name)), vS("!!!")));
}
/** Computes every calculated field of the row in dependency order. */
export function computeHelloWhos(tc) {
    // Level 1
    calcGuard(tc, helloWhosFieldTypes, "introduction", () => { tc.introduction = calcHelloWhosIntroduction(tc); });
    return tc;
}
/** Reads HelloWhos rows from a JSON array file. */
export function loadHelloWhosRows(file) {
    return loadRows(file, { fields: helloWhosFieldTypes });
}
/** Bounds the runner's passes over the dataset. */
export const calculatedFieldCount = 1;
/** Every table, in rulebook order. */
export const erbTables = [
    { name: "HelloWhos", file: "hello_whos", rulebookRows: 3, fields: helloWhosFieldTypes,
        columns: { hello_who_id: "HelloWhoId", name: "Name", introduction: "Introduction" },
        stored: ["hello_who_id", "name"],
        compute: (row) => computeHelloWhos(row),
        calcs: [
            { field: "introduction", deps: ["name"], run: (tc) => calcGuard(tc, helloWhosFieldTypes, "introduction", () => { tc.introduction = calcHelloWhosIntroduction(tc); }) },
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
