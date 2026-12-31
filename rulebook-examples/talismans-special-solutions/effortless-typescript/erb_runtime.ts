// Formula runtime for the TypeScript substrate.
//
// HAND-WRITTEN, NOT GENERATED. erb_sdk.ts compiles every formula to calls on
// this file and describes every lookup and aggregation as data this file runs,
// so there is one implementation of the dialect's semantics in TypeScript. It
// ships beside the generated SDK the way erb_runtime.go ships beside the Go SDK,
// and it is a line-for-line port of that file: NULL propagates through
// comparisons and AND/OR/NOT, a raw text column reads through NULLIF(x, ''),
// DATETIME_DIFF counts calendar days, CONCAT renders a datetime as timestamptz
// text. When a rule changes in erb_runtime.go or erb_runtime.py, it changes here.
//
// This file parses no formula, reads no rulebook, and calls no database or other
// tool. Cross-table values come from this run's own rows.
//
// A Value is dynamically typed because a formula's operands are: a lookup can
// return any column, an IF can mix branches, and NULL is a value of every type.
// Row interfaces are the SDK's public shape; Values are what formulas compute
// with in between.

import * as fs from "node:fs";
import * as path from "node:path";

// ─────────────────────────────── values ───────────────────────────────

export const KNull = 0;
export const KBool = 1;
export const KNum = 2;
export const KStr = 3;
export const KTime = 4;

/** A datetime: the wall-clock reading (whole seconds since the epoch, read as
 *  UTC, plus nanoseconds) and the UTC offset that reading is in. */
export interface ErbTime {
  sec: number;
  nsec: number;
  offset: number;
}

/** One formula value. `isInt` lets text rendering match the reference
 *  implementation, which renders an integer (3) differently from a float (3.0). */
export class Value {
  constructor(
    readonly k: number,
    readonly b: boolean = false,
    readonly n: number = 0,
    readonly isInt: boolean = false,
    readonly s: string = "",
    readonly t: ErbTime | null = null,
    readonly zoned: boolean = false,
  ) {}
}

export const Null = new Value(KNull);
const TRUE = new Value(KBool, true);
const FALSE = new Value(KBool, false);
const EMPTY = new Value(KStr, false, 0, false, "");

export function vB(b: boolean): Value { return b ? TRUE : FALSE; }
export function vS(s: string): Value { return s === "" ? EMPTY : new Value(KStr, false, 0, false, s); }
export function vI(n: number): Value { return new Value(KNum, false, Math.trunc(n), true); }
export function vF(n: number): Value { return new Value(KNum, false, n, false); }
function vT(t: ErbTime): Value { return new Value(KTime, false, 0, false, "", t, false); }
function vTZ(t: ErbTime): Value { return new Value(KTime, false, 0, false, "", t, true); }

export class ErbError extends Error {}

function fail(message: string): never {
  throw new ErbError(message);
}

export function vStr(p: string | null | undefined): Value { return p == null ? Null : vS(p); }
export function vStrPlain(s: string): Value { return vS(s); }
export function vBool(p: boolean | null | undefined): Value { return p == null ? Null : vB(p); }
export function vBoolPlain(b: boolean): Value { return vB(b); }
export function vInt(p: number | null | undefined): Value { return p == null ? Null : vI(p); }
export function vIntPlain(n: number): Value { return vI(n); }
export function vNum(p: number | null | undefined): Value { return p == null ? Null : numberValue(p); }
export function vNumPlain(n: number): Value { return numberValue(n); }
export function vAny(p: unknown): Value { return fromJSON(p); }

/** Keeps a whole number that arrived from a number column integral. */
function numberValue(n: number): Value {
  if (Number.isFinite(n) && n === Math.trunc(n) && Math.abs(n) < 1e15) return vI(n);
  return vF(n);
}

/** Converts a decoded JSON value into a Value. */
export function fromJSON(x: unknown): Value {
  if (x === null || x === undefined) return Null;
  if (typeof x === "boolean") return vB(x);
  if (typeof x === "string") return vS(x);
  if (typeof x === "number") return Number.isInteger(x) ? vI(x) : vF(x);
  return fail(`unsupported JSON value ${JSON.stringify(x)} in a record field`);
}

// ───────────────────────────── typed boundary ─────────────────────────────

export function toStringPtr(v: Value): string | null {
  if (v.k === KNull) return null;
  if (v.k === KStr) return v.s;
  return pyStr(v);
}

export function toBoolPtr(v: Value): boolean | null {
  switch (v.k) {
    case KNull: return null;
    case KBool: return v.b;
    case KStr: {
      const s = v.s.trim().toLowerCase();
      if (s === "true") return true;
      if (s === "false") return false;
      if (s === "") return null;
      break;
    }
    case KNum: return v.n !== 0;
  }
  return fail(`cannot store ${pyRepr(v)} in a boolean field`);
}

export function toFloatPtr(v: Value): number | null {
  switch (v.k) {
    case KNull: return null;
    case KNum: return v.n;
    case KBool: return v.b ? 1 : 0;
    case KStr: {
      if (v.s.trim() === "") return null;
      const n = toNumber(v);
      if (n !== null) return n.n;
      break;
    }
  }
  return fail(`cannot store ${pyRepr(v)} in a number field`);
}

export function toIntPtr(v: Value): number | null {
  const f = toFloatPtr(v);
  if (f === null) return null;
  return Math.trunc(roundHalfAway(f, 0));
}

export function strPlain(v: Value): string { return toStringPtr(v) ?? ""; }
export function boolPlain(v: Value): boolean { return toBoolPtr(v) ?? false; }
export function intPlain(v: Value): number { return toIntPtr(v) ?? 0; }
export function floatPlain(v: Value): number { return toFloatPtr(v) ?? 0; }
export function anyPlain(v: Value): unknown { return toJSON(v); }

export function toJSON(v: Value): unknown {
  switch (v.k) {
    case KNull: return null;
    case KBool: return v.b;
    case KNum: return v.isInt ? Math.trunc(v.n) : v.n;
    case KStr: return v.s;
    // A computed datetime is written per erbDateTimeText, as the reference
    // implementation's erb_json_value writes it.
    case KTime: return erbDatetimeText(v).s;
  }
  return null;
}

// ───────────────────────────── text rendering ─────────────────────────────

function pad(n: number, width: number): string {
  const s = String(Math.abs(n));
  return (n < 0 ? "-" : "") + (s.length >= width ? s : "0".repeat(width - s.length) + s);
}

function wallText(t: ErbTime): string {
  const d = new Date(t.sec * 1000);
  return `${pad(d.getUTCFullYear(), 4)}-${pad(d.getUTCMonth() + 1, 2)}-${pad(d.getUTCDate(), 2)} ` +
    `${pad(d.getUTCHours(), 2)}:${pad(d.getUTCMinutes(), 2)}:${pad(d.getUTCSeconds(), 2)}`;
}

/** Renders a value as str() does in the reference implementation. */
export function pyStr(v: Value): string {
  switch (v.k) {
    case KNull: return "None";
    case KBool: return v.b ? "True" : "False";
    case KNum: return v.isInt ? String(Math.trunc(v.n)) : pyFloatRepr(v.n);
    case KStr: return v.s;
    case KTime: {
      const t = v.t as ErbTime;
      let s = wallText(t);
      if (t.nsec !== 0) s += "." + pad(Math.trunc(t.nsec / 1000), 6);
      if (v.zoned) {
        const sign = t.offset < 0 ? "-" : "+";
        const off = Math.abs(t.offset);
        s += `${sign}${pad(Math.trunc(off / 3600), 2)}:${pad(Math.trunc((off % 3600) / 60), 2)}`;
      }
      return s;
    }
  }
  return "";
}

function pyRepr(v: Value): string {
  return v.k === KStr ? JSON.stringify(v.s) : pyStr(v);
}

/** Python's repr() of a float: shortest round-trip digits, exponent notation
 *  below 1e-4 and from 1e16. */
export function pyFloatRepr(f: number): string {
  if (f === Infinity) return "inf";
  if (f === -Infinity) return "-inf";
  if (Number.isNaN(f)) return "nan";
  if (f === 0) return Object.is(f, -0) ? "-0.0" : "0.0";
  const [mantissa, expText] = f.toExponential().split("e");
  const exp = Number(expText);
  if (exp < -4 || exp >= 16) {
    const sign = exp < 0 ? "-" : "+";
    return `${mantissa}e${sign}${pad(Math.abs(exp), 2)}`;
  }
  const s = fixedShortest(f);
  return s.includes(".") ? s : s + ".0";
}

/** The shortest round-trip digits of f in fixed notation (no exponent). */
function fixedShortest(f: number): string {
  const negative = f < 0;
  const [mantissa, expText] = Math.abs(f).toExponential().split("e");
  const exp = Number(expText);
  const digits = mantissa.replace(".", "");
  const point = exp + 1; // decimal point position within digits
  let out: string;
  if (point <= 0) out = "0." + "0".repeat(-point) + digits;
  else if (point >= digits.length) out = digits + "0".repeat(point - digits.length);
  else out = digits.slice(0, point) + "." + digits.slice(point);
  return (negative ? "-" : "") + out;
}

/** Python truthiness, used where compiled code reads `x or ""`. */
function truthy(v: Value): boolean {
  switch (v.k) {
    case KNull: return false;
    case KBool: return v.b;
    case KNum: return v.n !== 0;
    case KStr: return v.s !== "";
  }
  return true;
}

/** `str(x or "")`. */
export function erbTextOr(v: Value): Value { return truthy(v) ? vS(pyStr(v)) : EMPTY; }

/** `str(x if x is not None else "")`. */
export function erbTextNotNull(v: Value): Value { return v.k === KNull ? EMPTY : vS(pyStr(v)); }

export function erbConcat(...parts: Value[]): Value {
  let out = "";
  for (const p of parts) out += p.s;
  return vS(out);
}

// ───────────────────────────── numbers ─────────────────────────────

const INT_PATTERN = /^[+-]?\d+$/;
const FLOAT_PATTERN = /^[+-]?(?:(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?|inf(?:inity)?|nan)$/i;

/** Numbers and numeric strings are numbers; booleans and anything else are not. */
function toNumber(v: Value): Value | null {
  if (v.k === KNum) return v;
  if (v.k === KStr) {
    const s = v.s.trim();
    if (s === "") return null;
    if (INT_PATTERN.test(s)) return vI(Number(s));
    if (FLOAT_PATTERN.test(s)) {
      const lower = s.toLowerCase().replace(/^\+/, "");
      if (lower.includes("inf")) return vF(lower.startsWith("-") ? -Infinity : Infinity);
      if (lower.includes("nan")) return vF(NaN);
      return vF(Number(s));
    }
  }
  return null;
}

function numOrZero(v: Value): Value { return toNumber(v) ?? vI(0); }

function arith(a: Value, b: Value, op: "+" | "-" | "*"): Value {
  const isInt = a.isInt && b.isInt;
  const n = op === "+" ? a.n + b.n : op === "-" ? a.n - b.n : a.n * b.n;
  return new Value(KNum, false, n, isInt);
}

export function erbNeg(v: Value): Value {
  if (!truthy(v)) return vI(0);
  if (v.k !== KNum) fail(`bad operand type for unary -: ${pyRepr(v)}`);
  return new Value(KNum, false, -v.n, v.isInt);
}

export function erbAdd(a: Value, b: Value): Value {
  const at = dateOrNone(a);
  const bt = dateOrNone(b);
  if (at && !bt) return vT(addNanos(at, daysDeltaNanos(b)));
  if (bt && !at) return vT(addNanos(bt, daysDeltaNanos(a)));
  return arith(numOrZero(a), numOrZero(b), "+");
}

export function erbSub(a: Value, b: Value): Value {
  const at = dateOrNone(a);
  if (at && !dateOrNone(b)) return vT(addNanos(at, -daysDeltaNanos(b)));
  return arith(numOrZero(a), numOrZero(b), "-");
}

export function erbMul(a: Value, b: Value): Value { return arith(numOrZero(a), numOrZero(b), "*"); }

export function erbDiv(a: Value, b: Value): Value {
  const d = numOrZero(b);
  if (d.n === 0) return Null;
  return vF(numOrZero(a).n / d.n);
}

/** A day count as nanoseconds, truncated as Go's time.Duration conversion truncates. */
function daysDeltaNanos(v: Value): number {
  let f = 0;
  if (truthy(v)) {
    const n = toNumber(v);
    if (n === null) return 0;
    f = n.n;
  }
  return Math.trunc(f * 86400e9);
}

/** Rounds the shortest decimal representation of f to `digits` places, toward
 *  +inf when `ceiling` is set and half away from zero otherwise —
 *  Decimal(str(x)).quantize(...), so 2.675 rounds as the text "2.675" reads. */
function decimalRound(f: number, digits: number, ceiling: boolean): number {
  let text = fixedShortest(f);
  const negative = text.startsWith("-");
  if (negative) text = text.slice(1);
  const [intPart, frac = ""] = text.split(".");
  let all = intPart + frac;
  let point = intPart.length;
  let keep = point + digits;
  if (keep < 0) {
    all = "0".repeat(-keep) + all;
    point += -keep;
    keep = 0;
  }
  while (all.length < keep) all += "0";
  const kept = all.slice(0, keep);
  const rest = all.slice(keep);
  const roundUp = ceiling
    ? !negative && /[^0]/.test(rest)
    : rest.length > 0 && rest[0] >= "5";
  const result = kept.split("");
  if (roundUp) {
    let i = result.length - 1;
    for (; i >= 0; i--) {
      if (result[i] === "9") { result[i] = "0"; continue; }
      result[i] = String(Number(result[i]) + 1);
      break;
    }
    if (i < 0) { result.unshift("1"); point++; }
  }
  const whole = result.join("");
  let out: string;
  if (point >= whole.length) out = whole + "0".repeat(point - whole.length);
  else if (point <= 0) out = "0." + "0".repeat(-point) + whole;
  else out = whole.slice(0, point) + "." + whole.slice(point);
  if (out === "") out = "0";
  const r = Number(out);
  if (Number.isNaN(r)) fail(`rounding ${f}: ${out} is not a number`);
  return negative ? -r : r;
}

function roundHalfAway(f: number, digits: number): number { return decimalRound(f, digits, false); }

function roundDigits(v: Value): number {
  if (!truthy(v) && v.k !== KNum) return 0;
  const n = toNumber(v);
  if (n === null) fail(`invalid ROUND digits ${pyRepr(v)}`);
  return Math.trunc(n.n);
}

export function erbRound(v: Value, digits: Value): Value {
  if (v.k === KNull || (v.k === KStr && v.s === "")) return Null;
  const n = toNumber(v);
  if (n === null) fail(`cannot ROUND ${pyRepr(v)}`);
  return vF(decimalRound(n.n, roundDigits(digits), false));
}

export function erbRoundup(v: Value, digits: Value): Value {
  if (v.k === KNull || (v.k === KStr && v.s === "")) return Null;
  const n = toNumber(v);
  if (n === null) fail(`cannot ROUNDUP ${pyRepr(v)}`);
  return vF(decimalRound(n.n, roundDigits(digits), true));
}

/** The oracle's ::integer cast on a field declared integer. */
// VALUE(text): (text)::NUMERIC, as the Python oracle (erb_value) and Postgres read it: a blank is blank, a number is its value, and
// text that is no number is an error.
export function erbValue(v: Value): Value {
  if (v.k === KNull) return v;
  if (v.k === KStr && v.s.trim() === "") return Null;
  const n = toNumber(v);
  if (n === null) fail(`VALUE: ${pyStr(v)} is not a number`);
  return n;
}

export function erbInteger(v: Value): Value {
  if (v.k === KNull || v.k === KBool) return v;
  const n = toNumber(v);
  if (n === null) return v;
  return vI(roundHalfAway(n.n, 0));
}

function orZero(v: Value): Value {
  if (!truthy(v)) return vI(0);
  if (v.k !== KNum) fail(`expected a number, got ${pyRepr(v)}`);
  return v;
}

export function erbAbs(v: Value): Value {
  const x = orZero(v);
  return new Value(KNum, false, Math.abs(x.n), x.isInt);
}

export function erbPower(b: Value, e: Value): Value {
  const x = orZero(b);
  const y = orZero(e);
  return new Value(KNum, false, Math.pow(x.n, y.n), x.isInt && y.isInt && y.n >= 0);
}

export function erbSqrt(v: Value): Value { return vF(Math.sqrt(orZero(v).n)); }
export function erbTan(v: Value): Value { return vF(Math.tan(orZero(v).n)); }
export function erbLog10(v: Value): Value { return vF(Math.log10(orZero(v).n)); }
export function erbLog(v: Value, base: Value): Value { return vF(Math.log(orZero(v).n) / Math.log(orZero(base).n)); }

export function erbMaxMin(max: boolean, ...args: Value[]): Value {
  let best = orZero(args[0]);
  for (const a of args.slice(1)) {
    const x = orZero(a);
    if ((max && x.n > best.n) || (!max && x.n < best.n)) best = x;
  }
  return best;
}

export function erbSum(...args: Value[]): Value {
  let total = vI(0);
  for (const a of args) total = arith(total, numOrZero(a), "+");
  return total;
}

export const erbPi = Math.PI;

// ───────────────────────────── build parameters ─────────────────────────────
//
// The ERB build parameters (docs/ERB-BUILD-PARAMETERS.md) this SDK was
// generated under. erb_sdk.ts calls erbConfigure() as it loads; every helper
// below reads erbParam(), and nothing runs unconfigured. erb_runtime.py is the
// reference; when a rule changes there, it changes here.

const erbParameterValues: Record<string, string[]> = {
  erbDateDiff: ["calendar", "elapsed"],
  erbTimezone: ["UTC"], // or any IANA zone name
  erbDateTimeText: ["iso8601", "sql"],
  erbBlankLogic: ["coerce", "propagate"],
  erbWholeNumber: ["by-field-type", "integer", "decimal"],
};

let erbParams: Record<string, string> | null = null;
let erbZoneFormatter: Intl.DateTimeFormat | null = null;

export function erbConfigure(params: Record<string, string>): void {
  for (const name of Object.keys(params)) {
    if (!(name in erbParameterValues)) fail(`erbConfigure: unknown ERB build parameter ${JSON.stringify(name)}`);
  }
  for (const [name, allowed] of Object.entries(erbParameterValues)) {
    const value = params[name];
    if (value === undefined) fail(`erbConfigure: missing ERB build parameter ${JSON.stringify(name)}`);
    if (name !== "erbTimezone" && !allowed.includes(value)) {
      fail(`erbConfigure: ${name}=${JSON.stringify(value)} is not one of ${JSON.stringify(allowed)}`);
    }
  }
  if (params.erbWholeNumber !== "by-field-type") {
    // A typed row field is typed by its declared datatype; there is no honest
    // rendering of the other two values here.
    fail(`erbConfigure: the TypeScript substrate honours erbWholeNumber=by-field-type only, not ${JSON.stringify(params.erbWholeNumber)}`);
  }
  const zone = params.erbTimezone;
  if (zone === "UTC") {
    erbZoneFormatter = null;
  } else {
    try {
      erbZoneFormatter = new Intl.DateTimeFormat("en-US", {
        timeZone: zone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", second: "2-digit",
      });
    } catch (e) {
      fail(`erbConfigure: erbTimezone=${JSON.stringify(zone)} cannot be resolved: ${(e as Error).message}`);
    }
  }
  erbParams = { ...params };
}

function erbParam(name: string): string {
  if (erbParams === null) fail("erb_runtime is not configured: erb_sdk.ts must call erbConfigure() before any formula runs");
  return erbParams[name];
}

function coerceBlanks(): boolean { return erbParam("erbBlankLogic") === "coerce"; }

/** The UTC offset, in seconds, erbTimezone has at the instant `instantSec`. */
function zoneOffsetAt(instantSec: number): number {
  erbParam("erbTimezone");
  if (erbZoneFormatter === null) return 0;
  const parts = erbZoneFormatter.formatToParts(new Date(instantSec * 1000));
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? "0");
  const wall = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour") % 24, get("minute"), get("second")) / 1000;
  return Math.round(wall - instantSec);
}

/** The instant v names, expressed in erbTimezone (an ErbTime whose wall reading
 *  and offset are the zone's). A value carrying no offset is taken to be in
 *  erbTimezone. */
function inZone(v: Value): ErbTime {
  let t: ErbTime;
  let zoned: boolean;
  if (v.k === KTime) {
    t = v.t as ErbTime;
    zoned = v.zoned;
  } else if (v.k === KStr) {
    const parsed = parseISO(v.s.trim());
    if (parsed) {
      t = parsed.t;
      zoned = parsed.hasZone;
    } else {
      const date = parseDateOnly(v.s.trim().slice(0, 10));
      if (!date) return fail(`cannot read ${pyRepr(v)} as a datetime`);
      t = date;
      zoned = false;
    }
  } else {
    return fail(`cannot read ${pyRepr(v)} as a datetime`);
  }
  // A naive reading is in erbTimezone: find the instant whose zone reading is t.
  const instant = zoned ? t.sec - t.offset : t.sec - zoneOffsetAt(t.sec - zoneOffsetAt(t.sec));
  const offset = zoneOffsetAt(instant);
  return { sec: instant + offset, nsec: t.nsec, offset };
}

// ───────────────────────────── logic ─────────────────────────────

export function erbBool3(v: Value): Value {
  return v.k === KNull || v.k === KBool ? v : FALSE;
}

export function erbIsTrue(v: Value): Value { return vB(v.k === KBool && v.b); }
export function erbHasValue(v: Value): Value { return vB(!isBlank(v)); }

/** AND: under erbBlankLogic=coerce a blank operand is FALSE; under propagate
 *  FALSE if any operand is FALSE, else NULL if any is NULL, else TRUE. */
export function erbAnd(...values: Value[]): Value {
  let sawNull = false;
  for (const v of values) {
    if (v.k === KBool && !v.b) return FALSE;
    if (v.k === KNull) sawNull = true;
  }
  if (sawNull) return coerceBlanks() ? FALSE : Null;
  return TRUE;
}

export function erbOr(...values: Value[]): Value {
  let sawNull = false;
  for (const v of values) {
    if (v.k === KBool && v.b) return TRUE;
    if (v.k === KNull) sawNull = true;
  }
  if (sawNull) return coerceBlanks() ? FALSE : Null;
  return FALSE;
}

/** NOT: coerce makes NOT(blank) TRUE; propagate keeps it NULL. */
export function erbNot(v: Value): Value {
  if (v.k === KNull) return coerceBlanks() ? TRUE : Null;
  return vB(!truthy(v));
}

export function erbIf(cond: Value, then: () => Value, otherwise: () => Value): Value {
  return truthy(cond) ? then() : otherwise();
}

/** SWITCH(expr, pattern, result, ..., [default]): CASE WHEN (expr)::text =
 *  (pattern)::text THEN result ... ELSE default END, as erb_runtime.py's
 *  erb_switch. A NULL never matches; patterns and results are thunks, so only
 *  the branch taken is computed. CASE x WHEN ... and CHOOSE arrive here too. */
export function erbSwitch(subject: Value, pairs: Array<[() => Value, () => Value]>, otherwise: () => Value): Value {
  const key = subject.k === KNull ? null : erbText(subject).s;
  for (const [pattern, result] of pairs) {
    const candidate = pattern();
    if (key !== null && candidate.k !== KNull && erbText(candidate).s === key) return result();
  }
  return otherwise();
}

function isBlank(v: Value): boolean { return v.k === KNull || (v.k === KStr && v.s === ""); }

export function erbIsBlank(v: Value): Value { return vB(isBlank(v)); }
export function erbIsNotBlank(v: Value): Value { return vB(!isBlank(v)); }

export function erbNullif(v: Value): Value { return v.k === KStr && v.s === "" ? Null : v; }

/** Numbers and booleans compare numerically under Python ==. */
function numericLike(v: Value): number | null {
  if (v.k === KNum) return v.n;
  if (v.k === KBool) return v.b ? 1 : 0;
  return null;
}

/** Python ==. */
function pyEqual(a: Value, b: Value): boolean {
  const an = numericLike(a);
  const bn = numericLike(b);
  if (an !== null && bn !== null) return an === bn;
  const when = instants(a, b);
  if (when) return compareInstants(when[0], when[1]) === 0;
  if (a.k !== b.k) return false;
  switch (a.k) {
    case KNull: return true;
    case KStr: return a.s === b.s;
    case KTime: return compareInstants(a.t as ErbTime, b.t as ErbTime) === 0;
  }
  return false;
}

/** Under coerce a blank compared against `other` takes the other side's zero:
 *  FALSE against a boolean, 0 against a number, "" otherwise. */
function blankAsZeroOf(other: Value): Value {
  if (other.k === KBool) return FALSE;
  if (toNumber(other) !== null) return vI(0);
  return EMPTY;
}

/** Resolves blank operands per erbBlankLogic: the pair to compare, or null when
 *  the blank must propagate as NULL. */
function coercedPair(a: Value, b: Value): [Value, Value] | null {
  if (a.k === KNull && b.k === KNull) return coerceBlanks() ? [EMPTY, EMPTY] : null;
  if (a.k === KNull || b.k === KNull) {
    if (!coerceBlanks()) return null;
    return a.k === KNull ? [blankAsZeroOf(b), b] : [a, blankAsZeroOf(a)];
  }
  return [a, b];
}

export function erbEq(a: Value, b: Value): Value {
  const pair = coercedPair(a, b);
  if (pair === null) return Null;
  return vB(pyEqual(pair[0], pair[1]));
}

export function erbNe(a: Value, b: Value): Value {
  const pair = coercedPair(a, b);
  if (pair === null) return Null;
  return vB(!pyEqual(pair[0], pair[1]));
}

function compareStrings(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

/** An ordered comparison: numbers and numeric strings as numbers, two strings as
 *  strings, two booleans as booleans, a computed date against another or against a
 *  stored date as instants; NULL makes it NULL and anything else cannot be ordered
 *  and is FALSE. */
export function erbCmp(a: Value, op: string, b: Value): Value {
  const pair = coercedPair(a, b);
  if (pair === null) return Null;
  [a, b] = pair;
  let c: number;
  const an = toNumber(a);
  const bn = toNumber(b);
  const when = instants(a, b);
  if (an !== null && bn !== null) c = an.n < bn.n ? -1 : an.n > bn.n ? 1 : 0;
  else if (when) c = compareInstants(when[0], when[1]);
  else if (a.k === KStr && b.k === KStr) c = compareStrings(a.s, b.s);
  else if (a.k === KBool && b.k === KBool) c = Number(a.b) - Number(b.b);
  else return FALSE;
  switch (op) {
    case "<": return vB(c < 0);
    case "<=": return vB(c <= 0);
    case ">": return vB(c > 0);
  }
  return vB(c >= 0);
}

export function erbCoalesce(...values: Value[]): Value {
  for (const v of values) if (!isBlank(v)) return v;
  return Null;
}

export function erbTry(main: () => Value, fallback: () => Value): Value {
  try {
    return main();
  } catch {
    return fallback();
  }
}

export function erbIsError(main: () => Value): Value {
  try {
    main();
    return FALSE;
  } catch {
    return TRUE;
  }
}

// ───────────────────────────── strings ─────────────────────────────

function textOperand(v: Value, fn: string): string {
  if (!truthy(v)) return "";
  if (v.k !== KStr) fail(`${fn} expects text, got ${pyRepr(v)}`);
  return v.s;
}

function countOperand(v: Value, fn: string): number {
  if (!truthy(v)) return 0;
  if (v.k !== KNum || !v.isInt) fail(`${fn} expects an integer count, got ${pyRepr(v)}`);
  return Math.trunc(v.n);
}

// LOWER, UPPER and TRIM of a blank are blank, as in the oracle (LOWER(NULL) is NULL) and erb_trim; they read "".
export function erbLower(v: Value): Value { return v.k === KNull ? Null : vS(textOperand(v, "LOWER").toLowerCase()); }
export function erbUpper(v: Value): Value { return v.k === KNull ? Null : vS(textOperand(v, "UPPER").toUpperCase()); }
export function erbTrim(v: Value): Value { return v.k === KNull ? Null : vS(textOperand(v, "TRIM").replace(/^ +| +$/g, "")); }
export function erbLen(v: Value): Value { return vI(Array.from(textOperand(v, "LEN")).length); }

/** Clamps like a Python slice with non-negative-normalised bounds. */
function pySlice(r: string[], lo: number, hi: number): string[] {
  if (hi < 0) hi = Math.max(hi + r.length, 0);
  if (lo < 0) lo = 0;
  if (hi > r.length) hi = r.length;
  if (lo > hi) return [];
  return r.slice(lo, hi);
}

export function erbLeft(text: Value, count: Value): Value {
  const r = Array.from(textOperand(text, "LEFT"));
  return vS(pySlice(r, 0, countOperand(count, "LEFT")).join(""));
}

export function erbRight(text: Value, count: Value): Value {
  const r = Array.from(textOperand(text, "RIGHT"));
  const n = countOperand(count, "RIGHT");
  if (n <= 0) return EMPTY;
  return vS(pySlice(r, r.length - n, r.length).join(""));
}

export function erbMid(text: Value, start: Value, count: Value): Value {
  const r = Array.from(textOperand(text, "MID"));
  const n = countOperand(count, "MID");
  const s = truthy(start) ? Math.trunc(numOrZero(start).n) : 1;
  const i = Math.max(s - 1, 0);
  if (n <= 0) return EMPTY;
  return vS(pySlice(r, i, i + n).join(""));
}

export function erbSubstitute(text: Value, oldText: Value, newText: Value): Value {
  if (oldText.k !== KStr || newText.k !== KStr) fail("SUBSTITUTE expects text arguments");
  const s = textOperand(text, "SUBSTITUTE");
  if (oldText.s === "") {
    // strings.ReplaceAll inserts the replacement before every character and at the end.
    return vS(newText.s + Array.from(s).map(ch => ch + newText.s).join(""));
  }
  return vS(s.split(oldText.s).join(newText.s));
}

export function erbFind(needle: Value, haystack: Value): Value {
  if (needle.k === KNull || haystack.k === KNull) return Null;
  const h = pyStr(haystack);
  const i = h.indexOf(pyStr(needle));
  if (i < 0) return vI(0);
  return vI(Array.from(h.slice(0, i)).length + 1);
}

/** ISERROR(FIND(...)) / ISERROR(SEARCH(...)): the text is not there. FIND gives 0 for
 *  that and raises nothing, so the oracle reads this ISERROR as `position = 0`: TRUE when
 *  absent, FALSE when found, NULL when the position is NULL (a blank text). */
export function erbNotFound(position: Value): Value {
  if (position.k === KNull) return Null;
  return vB(position.k === KNum && position.n === 0);
}

export function erbCast(v: Value): Value { return truthy(v) ? vS(pyStr(v)) : EMPTY; }

// ───────────────────────────── dates ─────────────────────────────

const ISO_PATTERN =
  /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2})(?::(\d{2})(?::(\d{2})(?:[.,](\d+))?)?)?)?\s*(Z|[+-]\d{2}(?::?\d{2}(?::?\d{2})?)?)?$/;

/** Builds a time from calendar fields, normalising out-of-range fields the way
 *  Go's time.Date does. */
function makeTime(y: number, mo: number, d: number, h: number, mi: number, s: number, nsec: number, offset: number): ErbTime {
  // setUTCFullYear, unlike Date.UTC, does not read years 0-99 as 1900-1999.
  const date = new Date(0);
  date.setUTCFullYear(y, mo - 1, d);
  date.setUTCHours(h, mi, s, 0);
  return { sec: Math.floor(date.getTime() / 1000), nsec, offset };
}

/** Accepts what datetime.fromisoformat accepts for these values. */
function parseISO(text: string): { t: ErbTime; hasZone: boolean } | null {
  const m = ISO_PATTERN.exec(text.trim());
  if (!m) return null;
  const num = (x: string | undefined) => (x ? Number(x) : 0);
  const nsec = m[7] ? Number((m[7] + "000000000").slice(0, 9)) : 0;
  let offset = 0;
  let hasZone = false;
  if (m[8]) {
    hasZone = true;
    if (m[8] !== "Z") {
      const sign = m[8][0] === "-" ? -1 : 1;
      const digits = m[8].slice(1).replace(/:/g, "");
      const h = num(digits.slice(0, 2));
      const mi = digits.length >= 4 ? num(digits.slice(2, 4)) : 0;
      const sec = digits.length >= 6 ? num(digits.slice(4, 6)) : 0;
      offset = sign * (h * 3600 + mi * 60 + sec);
    }
  }
  return { t: makeTime(num(m[1]), num(m[2]), num(m[3]), num(m[4]), num(m[5]), num(m[6]), nsec, offset), hasZone };
}

/** Drops the zone, keeping the local reading — the reference implementation
 *  strips tzinfo before any date arithmetic. */
function wallClock(t: ErbTime): ErbTime { return { sec: t.sec, nsec: t.nsec, offset: 0 }; }

function addNanos(t: ErbTime, nanos: number): ErbTime {
  const wholeSeconds = Math.trunc(nanos / 1e9);
  let sec = t.sec + wholeSeconds;
  let nsec = t.nsec + Math.round(nanos - wholeSeconds * 1e9);
  if (nsec >= 1e9) { sec += 1; nsec -= 1e9; }
  if (nsec < 0) { sec -= 1; nsec += 1e9; }
  return { sec, nsec, offset: t.offset };
}

function compareInstants(a: ErbTime, b: ErbTime): number {
  const as = a.sec - a.offset;
  const bs = b.sec - b.offset;
  if (as !== bs) return as < bs ? -1 : 1;
  return a.nsec === b.nsec ? 0 : a.nsec < b.nsec ? -1 : 1;
}

/** (a - b) in seconds, as Go's Duration.Seconds() reports it. */
function secondsBetween(a: ErbTime, b: ErbTime): number {
  return (a.sec - a.offset) - (b.sec - b.offset) + (a.nsec - b.nsec) / 1e9;
}

/** A calendar date "YYYY-MM-DD" that time.Parse accepts. */
function parseDateOnly(s: string): ErbTime | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (mo < 1 || mo > 12 || d < 1) return null;
  const daysInMonth = new Date(Date.UTC(y, mo, 0)).getUTCDate();
  if (d > daysInMonth) return null;
  return makeTime(y, mo, d, 0, 0, 0, 0, 0);
}

const DATE_PREFIX = /^\d{4}-\d{2}-\d{2}/;

/** erb_date_or_none: a date another formula computed (DATEVALUE(...), a date plus
 *  days) and text that starts YYYY-MM-DD are dates. */
function dateOrNone(v: Value): ErbTime | null {
  if (v.k === KTime) return wallClock(v.t as ErbTime);
  if (v.k !== KStr) return null;
  const s = v.s.trim();
  if (!DATE_PREFIX.test(s)) return null;
  const parsed = parseISO(s);
  if (parsed) return wallClock(parsed.t);
  return parseDateOnly(s.slice(0, 10));
}

/** DATEVALUE(text): (text)::date — the date as written; any time or offset after it is
 *  ignored, as the date cast ignores them. Of a date or a timestamp a formula computed it
 *  is the calendar date in erbTimezone. */
export function erbDatevalue(v: Value): Value {
  if (isBlank(v)) return Null;
  if (v.k === KTime) {
    const t = inZone(v);
    return vT({ sec: Math.floor(t.sec / 86400) * 86400, nsec: 0, offset: 0 });
  }
  const found = /^\s*(\d{4}-\d{2}-\d{2})/.exec(pyStr(v));
  const date = found ? parseDateOnly(found[1]) : null;
  if (!date) return fail(`DATEVALUE: invalid input syntax for type date: ${pyRepr(v)}`);
  return vT(date);
}

/** DATE(year, month, day): (MAKE_DATE(TRUNC(y), 1, 1) + (TRUNC(m) - 1) months + (TRUNC(d) - 1)
 *  days)::date. Each part is truncated toward zero, and a month or day outside its range rolls
 *  over, as in Excel: DATE(2024, 13, 1) is 2025-01-01 and DATE(2024, 3, 0) is 2024-02-29. A blank
 *  part, or one that is not a number, makes the date blank. */
export function erbDate(year: Value, month: Value, day: Value): Value {
  const parts: number[] = [];
  for (const v of [year, month, day]) {
    const n = toNumber(v);
    if (!n || !Number.isFinite(n.n)) return Null;
    parts.push(Math.trunc(n.n));
  }
  const [y, m, d] = parts;
  // makeTime sets the year, then the month, then the day, rolling each over in turn.
  return vT(makeTime(y, m, d, 0, 0, 0, 0, 0));
}

/** (a, b) as instants when one is a date or timestamp a formula computed and the other
 *  is one too, or text that starts YYYY-MM-DD (a stored date). A reading with no time is
 *  its midnight and one with no offset is in erbTimezone, as the oracle compares a date
 *  with a timestamptz. */
function instants(a: Value, b: Value): [ErbTime, ErbTime] | null {
  if (a.k !== KTime && b.k !== KTime) return null;
  for (const v of [a, b]) {
    if (v.k === KTime) continue;
    if (v.k === KStr && dateOrNone(v)) continue;
    return null;
  }
  return [inZone(a), inZone(b)];
}

/** A comparison operand read from a field declared a date or a datetime: the instant its
 *  text names. A stored date is written YYYY-MM-DD and a computed one as a full
 *  timestamp; as text the two never match. Anything that is not a whole ISO date or
 *  timestamp is left as it is. */
export function erbWhen(v: Value): Value {
  if (v.k !== KStr || !parseISO(v.s)) return v;
  return vTZ(inZone(v));
}

/** Whole calendar days since the epoch of t's wall reading (t is in erbTimezone). */
function calendarDays(t: ErbTime): number { return Math.floor(t.sec / 86400); }

/** DATETIME_DIFF(end, start, unit) per erbDateDiff: hour, minute and second are
 *  exact elapsed (possibly fractional) in both modes; month and year are whole
 *  calendar months (AGE()) in both. calendar: day is calendar dates in
 *  erbTimezone subtracted, week is day/7 truncated. elapsed: day is
 *  seconds/86400 truncated, week seconds/604800 truncated. */
export function erbDatetimeDiff(end: Value, start: Value, unitValue: Value): Value {
  let unit = "day";
  if (truthy(unitValue)) unit = pyStr(unitValue).toLowerCase().replace(/s+$/, "");
  if (isBlank(end) || isBlank(start)) return Null;
  const e = inZone(end);
  const s = inZone(start);
  const seconds = secondsBetween(e, s);
  const calendar = erbParam("erbDateDiff") === "calendar";
  const days = () => calendarDays(e) - calendarDays(s);
  switch (unit) {
    case "hour": return vF(seconds / 3600);
    case "minute": return vF(seconds / 60);
    case "second": return vF(seconds);
    case "day": return vI(calendar ? days() : Math.trunc(seconds / 86400));
    case "week": return vI(calendar ? Math.trunc(days() / 7) : Math.trunc(seconds / 604800));
    case "month":
    case "year": {
      const ed = new Date(e.sec * 1000);
      const sd = new Date(s.sec * 1000);
      let months = (ed.getUTCFullYear() - sd.getUTCFullYear()) * 12 + ed.getUTCMonth() - sd.getUTCMonth();
      const eClock = [ed.getUTCDate(), ed.getUTCHours(), ed.getUTCMinutes(), ed.getUTCSeconds()];
      const sClock = [sd.getUTCDate(), sd.getUTCHours(), sd.getUTCMinutes(), sd.getUTCSeconds()];
      for (let i = 0; i < 4; i++) {
        if (eClock[i] !== sClock[i]) {
          if (eClock[i] < sClock[i]) months--;
          break;
        }
      }
      return vI(unit === "month" ? months : Math.trunc(months / 12));
    }
  }
  return fail(`DATETIME_DIFF: unsupported unit ${JSON.stringify(unit)}`);
}

const DATEADD_UNITS = ["second", "minute", "hour", "day", "week", "month", "year"];

/** DATEADD(x, n, unit): (x)::timestamptz + n * INTERVAL '1 unit', as the oracle computes it. The unit is second, minute,
 *  hour, day, week, month or year (or the plural). Seconds, minutes and hours move the instant; days and weeks the wall
 *  clock in erbTimezone, as an interval of days does in the session's zone; months and years the calendar, a day past
 *  the month's end landing on its last day. A blank date or count is a blank. */
export function erbDateadd(value: Value, count: Value, unitValue: Value): Value {
  let unit = pyStr(unitValue).trim().toLowerCase();
  if (unit.endsWith("s") && DATEADD_UNITS.includes(unit.slice(0, -1))) unit = unit.slice(0, -1);
  if (!DATEADD_UNITS.includes(unit)) return fail(`DATEADD: unit ${pyRepr(unitValue)} is not a valid interval unit (expected: ${DATEADD_UNITS.join(", ")})`);
  if (isBlank(value) || isBlank(count)) return Null;
  const n = toNumber(count);
  if (n === null) return fail(`DATEADD: the count ${pyRepr(count)} is not a number`);
  const t = inZone(value);
  if (unit === "month" || unit === "year") {
    if (!Number.isInteger(n.n)) return fail(`DATEADD: a fractional ${unit} count (${pyRepr(count)}) is not supported`);
    const wall = new Date(t.sec * 1000);
    const months = wall.getUTCFullYear() * 12 + wall.getUTCMonth() + n.n * (unit === "year" ? 12 : 1);
    const y = Math.floor(months / 12), mo = months - y * 12 + 1;
    const last = new Date(Date.UTC(y, mo, 0)).getUTCDate();
    const moved = makeTime(y, mo, Math.min(wall.getUTCDate(), last), wall.getUTCHours(), wall.getUTCMinutes(), wall.getUTCSeconds(), t.nsec, 0);
    return vTZ({ sec: moved.sec, nsec: t.nsec, offset: zoneOffsetAt(moved.sec - t.offset) });
  }
  const seconds = ({ second: 1, minute: 60, hour: 3600, day: 86400, week: 604800 } as Record<string, number>)[unit];
  const nanos = n.n * seconds * 1e9;
  if (unit === "day" || unit === "week") {
    const wall = addNanos({ sec: t.sec, nsec: t.nsec, offset: 0 }, nanos);
    return vTZ({ ...wall, offset: zoneOffsetAt(wall.sec - t.offset) });
  }
  const moved = addNanos({ sec: t.sec - t.offset, nsec: t.nsec, offset: 0 }, nanos);      // the instant, in UTC
  const offset = zoneOffsetAt(moved.sec);
  return vTZ({ sec: moved.sec + offset, nsec: moved.nsec, offset });
}

/** NOW()/TODAY(), an instant in erbTimezone. FORMULA_NOW pins it. */
export function erbNow(): Value {
  const override = process.env.FORMULA_NOW;
  if (override) {
    if (!parseISO(override)) fail(`FORMULA_NOW ${JSON.stringify(override)} is not an ISO-8601 datetime`);
    return vTZ(inZone(vS(override)));
  }
  const ms = Date.now();
  const instant = Math.floor(ms / 1000);
  const offset = zoneOffsetAt(instant);
  return vTZ({ sec: instant + offset, nsec: (ms % 1000) * 1e6, offset });
}

const DATE_ONLY_TEXT = /^\d{4}-\d{2}-\d{2}$/;

/** A datetime rendered into text per erbDateTimeText, in erbTimezone:
 *  iso8601 = 2026-04-03T14:00:00+00:00, sql = 2026-04-03 14:00:00+00. A
 *  date-only value renders as YYYY-MM-DD; a blank as "". */
export function erbDatetimeText(v: Value): Value {
  if (isBlank(v)) return EMPTY;
  if (v.k === KStr && DATE_ONLY_TEXT.test(v.s.trim())) return vS(v.s.trim());
  if (v.k !== KTime && v.k !== KStr) return fail(`cannot render ${pyRepr(v)} as a datetime`);
  const t = inZone(v);
  const iso = erbParam("erbDateTimeText") === "iso8601";
  let s = wallText(t);
  if (iso) s = s.replace(" ", "T");
  if (t.nsec !== 0) s += "." + pad(Math.trunc(t.nsec / 1000), 6).replace(/0+$/, "");
  const sign = t.offset < 0 ? "-" : "+";
  const off = Math.abs(t.offset);
  const minutes = Math.trunc((off % 3600) / 60);
  if (iso) {
    s += `${sign}${pad(Math.trunc(off / 3600), 2)}:${pad(minutes, 2)}`;
  } else {
    s += `${sign}${pad(Math.trunc(off / 3600), 2)}`;
    if (minutes !== 0) s += `:${pad(minutes, 2)}`;
  }
  return vS(s);
}

/** A non-datetime CONCAT / `&` operand as text: a blank contributes nothing, a
 *  number renders in its shortest exact form with no trailing .0, a boolean as
 *  true/false, a datetime per erbDateTimeText. */
export function erbText(v: Value): Value {
  switch (v.k) {
    case KNull: return EMPTY;
    case KBool: return vS(v.b ? "true" : "false");
    case KNum:
      if (v.isInt || (Number.isFinite(v.n) && v.n === Math.trunc(v.n) && Math.abs(v.n) < 1e15)) return vS(String(Math.trunc(v.n)));
      return vS(pyFloatRepr(v.n));
    case KTime: return erbDatetimeText(v);
  }
  return vS(v.s);
}

// ───────────────────── TEXT(value, format) — docs/ERB-TEXT-FUNCTION.md ─────────────────────
//
// The generator checked the format and passes it parsed: a date format as
// [isToken, text] parts, a number format as decimals / grouped / percent.
// erb_text_date / erb_text_number in erb_runtime.py are the reference.

/** One part of a TEXT() date format: a token (yyyy yy MM M dd d HH H mm m ss,
 *  MM/M = month, mm/m = minutes) or literal text copied as is. */
export type ErbTextPart = [boolean, string];

const TEXT_ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const TEXT_ISO_DATETIME =
  /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?\s*(Z|z|[+-]\d{2}(:?\d{2})?)?$/;
const TEXT_PLAIN_NUMBER = /^\s*[+-]?(\d+(\.\d*)?|\.\d+)\s*$/;

const TEXT_DATE_TOKENS: Record<string, (d: Date) => string> = {
  yyyy: (d) => pad(d.getUTCFullYear(), 4),
  yy: (d) => pad(d.getUTCFullYear() % 100, 2),
  MM: (d) => pad(d.getUTCMonth() + 1, 2),
  M: (d) => String(d.getUTCMonth() + 1),
  dd: (d) => pad(d.getUTCDate(), 2),
  d: (d) => String(d.getUTCDate()),
  HH: (d) => pad(d.getUTCHours(), 2),
  H: (d) => String(d.getUTCHours()),
  mm: (d) => pad(d.getUTCMinutes(), 2),
  m: (d) => String(d.getUTCMinutes()),
  ss: (d) => pad(d.getUTCSeconds(), 2),
};

/** TEXT(value, date format). A datetime (or ISO text) is formatted in
 *  erbTimezone, ISO date text as that calendar date; a number or boolean comes
 *  back as `&` renders it; other text unchanged; blank is NULL. */
export function erbTextDate(v: Value, parts: ErbTextPart[]): Value {
  if (v.k === KNull) return Null;
  if (v.k === KBool || v.k === KNum) return erbText(v);
  let t: ErbTime;
  if (v.k === KTime) {
    t = inZone(v);
  } else {
    const text = v.s.trim();
    if (TEXT_ISO_DATE.test(text)) {
      const date = parseDateOnly(text);
      if (!date) return fail(`TEXT: ${pyRepr(v)} is not a calendar date`);
      t = date;
    } else if (TEXT_ISO_DATETIME.test(text)) {
      t = inZone(vS(text.replace(/z$/, "Z")));
    } else {
      return v;
    }
  }
  const d = new Date(t.sec * 1000);
  return vS(parts.map(([isToken, s]) => (isToken ? TEXT_DATE_TOKENS[s](d) : s)).join(""));
}

/** TEXT(value, number format): round half away from zero on the exact decimal
 *  value (a number's shortest round-trip digits, never binary rounding),
 *  optional ',' groups and percent. A rounded zero has no sign. A value that is
 *  not a number or plain numeric text comes back as `&` renders it. */
export function erbTextNumber(v: Value, decimals: number, grouped: boolean, percent: boolean): Value {
  if (v.k === KNull) return Null;
  let text: string;
  if (v.k === KNum) {
    if (!Number.isFinite(v.n)) return erbText(v);
    text = fixedShortest(v.n);
  } else if (v.k === KStr && TEXT_PLAIN_NUMBER.test(v.s)) {
    text = v.s.trim();
  } else if (v.k === KStr) {
    return v;
  } else {
    return erbText(v);
  }
  let negative = false;
  if (text[0] === "+" || text[0] === "-") {
    negative = text[0] === "-";
    text = text.slice(1);
  }
  let [whole, frac = ""] = text.split(".");
  if (percent) {
    frac = frac.padEnd(2, "0");
    whole += frac.slice(0, 2);
    frac = frac.slice(2);
  }
  frac = frac.padEnd(decimals + 1, "0");
  const digits = (whole + frac.slice(0, decimals)).split("");
  if (frac[decimals] >= "5") {
    let i = digits.length - 1;
    for (; i >= 0; i--) {
      if (digits[i] === "9") { digits[i] = "0"; continue; }
      digits[i] = String(Number(digits[i]) + 1);
      break;
    }
    if (i < 0) digits.unshift("1");
  }
  const all = digits.join("");
  let intPart = all.slice(0, all.length - decimals).replace(/^0+/, "") || "0";
  const fracPart = all.slice(all.length - decimals);
  if (!/[^0]/.test(all)) negative = false;
  if (grouped) intPart = intPart.replace(/\B(?=(\d{3})+$)/g, ",");
  const out = (negative ? "-" : "") + intPart + (decimals > 0 ? "." + fracPart : "");
  return vS(percent ? out + "%" : out);
}

// ───────────────────────────── transitive closure ─────────────────────────────

export interface ClosureRow {
  from_id: string;
  to_id: string;
  hop_distance: number;
  is_inferred: boolean;
}

/** Every reachable pair with its shortest hop distance, flagging pairs no
 *  directly-asserted edge states — vw_<entity>_closure. An empty endpoint is not
 *  an edge. Cyclic edge sets terminate. */
export function computeClosureRelation(edges: Array<[string, string]>): ClosureRow[] {
  const asserted = new Set<string>();
  const adjacency = new Map<string, string[]>();
  const origins: string[] = [];
  for (const [from, to] of edges) {
    if (from === "" || to === "") continue;
    if (!adjacency.has(from)) {
      origins.push(from);
      adjacency.set(from, []);
    }
    asserted.add(JSON.stringify([from, to]));
    (adjacency.get(from) as string[]).push(to);
  }
  if (asserted.size === 0) return [];

  const shortest = new Map<string, { from: string; to: string; hop: number }>();
  for (const origin of origins) {
    // Breadth-first, so the first arrival at a node is the shortest derivation;
    // carrying the visited path makes cyclic edge sets terminate.
    let frontier: Array<{ node: string; path: Set<string> }> = [{ node: origin, path: new Set([origin]) }];
    for (let hop = 1; frontier.length > 0; hop++) {
      const next: Array<{ node: string; path: Set<string> }> = [];
      for (const w of frontier) {
        for (const neighbor of adjacency.get(w.node) ?? []) {
          const key = JSON.stringify([origin, neighbor]);
          if (!shortest.has(key)) shortest.set(key, { from: origin, to: neighbor, hop });
          if (w.path.has(neighbor)) continue;
          const extended = new Set(w.path);
          extended.add(neighbor);
          next.push({ node: neighbor, path: extended });
        }
      }
      frontier = next;
    }
  }

  const rows: ClosureRow[] = [];
  for (const [key, p] of shortest) {
    rows.push({ from_id: p.from, to_id: p.to, hop_distance: p.hop, is_inferred: !asserted.has(key) });
  }
  rows.sort((a, b) => compareStrings(a.from_id, b.from_id) || compareStrings(a.to_id, b.to_id));
  return rows;
}

// ───────────────────────────── records & tables ─────────────────────────────

/** How a field is stored: a nullable (`*`) or plain string/bool/int/float64, or
 *  `any` for a closure column. The names are erb_runtime.go's. */
export type FieldType = "*string" | "string" | "*bool" | "bool" | "*int" | "int" | "*float64" | "float64" | "any";

export type Row = Record<string, unknown> & { _erb_errors?: Record<string, string> };

const READERS: Record<FieldType, (x: any) => Value> = {
  "*string": vStr, "string": vStrPlain, "*bool": vBool, "bool": vBoolPlain,
  "*int": vInt, "int": vIntPlain, "*float64": vNum, "float64": vNumPlain, "any": vAny,
};

const WRITERS: Record<FieldType, (v: Value) => unknown> = {
  "*string": toStringPtr, "string": strPlain, "*bool": toBoolPtr, "bool": boolPlain,
  "*int": toIntPtr, "int": intPlain, "*float64": toFloatPtr, "float64": floatPlain, "any": anyPlain,
};

const ZERO: Record<FieldType, unknown> = {
  "*string": null, "string": "", "*bool": null, "bool": false,
  "*int": null, "int": 0, "*float64": null, "float64": 0, "any": null,
};

/** =INDEX(Target!{{Return}}, MATCH({{Key}}, Target!{{Match}}, 0)) or
 *  =LOOKUP(Target!{{Return}}, {{Key}}, Target!{{Pk}}). */
export interface LookupSpec {
  field: string;
  target?: string;
  ret?: string;
  key?: string;
  match?: string;
  /** The target's key, when `match` is another column: several matches give the first in its order. */
  order?: string;
  error?: string;
}

/** One (range, criteria) pair of a COUNTIFS-family call. */
export interface Criterion {
  range: string;
  kind: "field" | "literal" | "op";
  field?: string;
  literal?: Value;
  op?: string;
}

/** A COUNTIFS / SUMIFS / AVERAGEIFS / MINIFS / MAXIFS call, a bare
 *  SUM/AVERAGE/COUNT/MIN/MAX over a table, or — with `scalar` set — a scalar
 *  formula wrapped around such calls, computed into placeholders first. */
export interface AggregateSpec {
  field: string;
  op?: "COUNTIFS" | "SUM" | "AVERAGE" | "COUNT" | "MIN" | "MAX" | "COMPOSITE";
  table?: string;
  target?: string;
  criteria?: Criterion[];
  suffix?: (v: Value) => Value;
  parts?: AggregateSpec[];
  scalar?: (row: any, aggregates: Record<string, Value>) => Value;
  /** The own-row fields `scalar` reads (null: the formula could not be read). */
  scalarReads?: string[] | null;
  error?: string;
}

/** One calculated field: what it reads on its own row (null: the formula could
 *  not be read) and how to compute it on a row. */
export interface CalcSpec {
  field: string;
  deps: string[] | null;
  run: (row: any) => void;
}

/** Materializes vw_<entity>_closure. `filter`, when set, names the edge table
 *  field an edge must hold TRUE in to take part (the closure field's
 *  EdgeFilterColumn); the view is then vw_<entity>_closure_where_<filter>. */
export interface ClosureSpec {
  view: string;
  source: string;
  from: string;
  to: string;
  filter: string | null;
}

export interface TableSpec {
  name: string;
  file: string;
  /** Rows the rulebook itself holds for this table. */
  rulebookRows: number;
  fields: Record<string, FieldType>;
  /** Each field's name in the rulebook, by its snake_case name in `fields`. */
  columns: Record<string, string>;
  /** The stored (raw and relationship) fields, by snake_case name: what a caller
   *  hands evaluate(). Everything else is computed. */
  stored: string[];
  compute: (row: any) => void;
  /** Each calculated field on its own, in level order: what the schedule runs. */
  calcs: CalcSpec[];
  lookups: LookupSpec[];
  aggregations: AggregateSpec[];
}

export function erbErrors(row: Row): Record<string, string> {
  if (!row._erb_errors) row._erb_errors = {};
  return row._erb_errors;
}

function errorText(e: unknown): string {
  return e instanceof Error ? e.message : String(e);
}

/** Runs one calculated field; a failure nulls that field alone and is recorded
 *  on the row, never swallowed. */
export function calcGuard(row: object, types: Record<string, FieldType>, field: string, compute: () => void): void {
  try {
    compute();
  } catch (e) {
    const r = row as Row;
    r[field] = WRITERS[types[field]](Null);
    erbErrors(r)[field] = errorText(e);
  }
}

/** A row of the table with every field at its zero value. */
export function newRow(spec: { fields: Record<string, FieldType> }): Row {
  const row: Row = {};
  for (const [field, type] of Object.entries(spec.fields)) row[field] = ZERO[type];
  return row;
}

/** Reads rows from a JSON array, keeping only the table's own fields. */
export function loadRows(file: string, spec: { fields: Record<string, FieldType> }): Row[] {
  let raw: unknown;
  try {
    raw = JSON.parse(fs.readFileSync(file, "utf-8"));
  } catch (e) {
    return fail(`reading ${file}: ${errorText(e)}`);
  }
  if (!Array.isArray(raw)) fail(`${file} does not hold a JSON array of rows`);
  return rowsFrom(raw, spec);
}

/** Typed rows from plain objects, keeping only the table's own fields. */
function rowsFrom(raw: Array<Record<string, unknown>>, spec: { fields: Record<string, FieldType> }): Row[] {
  return raw.map((m) => {
    const row = newRow(spec);
    for (const [key, value] of Object.entries(m)) {
      const type = spec.fields[key];
      if (type !== undefined) row[key] = WRITERS[type](fromJSON(value));
    }
    return row;
  });
}

/** The row as JSON writes it: every field in schema order, then any errors. */
function outputRow(row: Row, spec: TableSpec): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const field of Object.keys(spec.fields)) out[field] = row[field] ?? null;
  if (row._erb_errors && Object.keys(row._erb_errors).length > 0) out._erb_errors = row._erb_errors;
  return out;
}

interface TableRows {
  rows: Row[];
  get(row: Row, field: string): Value;
}

/** Two texts by code point, as Postgres COLLATE "C" orders them; a missing one last. */
function byCodePoint(a: string | null, b: string | null): number {
  if (a === null || b === null) return a === b ? 0 : a === null ? 1 : -1;
  const x = Array.from(a), y = Array.from(b);
  for (let i = 0; i < x.length && i < y.length; i++) {
    const d = (x[i] as string).codePointAt(0)! - (y[i] as string).codePointAt(0)!;
    if (d !== 0) return d;
  }
  return x.length - y.length;
}

/** A blank MATCH key, or a blank match value, matches nothing (NULL = NULL is never true). */
function isBlankMatch(v: Value): boolean {
  return v.k === KNull || (v.k === KStr && v.s === "");
}

class Dataset {
  readonly byFile = new Map<string, TableSpec>();
  readonly rows = new Map<string, Row[]>();
  readonly closures = new Map<string, TableRows>();

  constructor(readonly specs: TableSpec[]) {
    for (const spec of specs) this.byFile.set(spec.file, spec);
  }

  accessor(spec: TableSpec): (row: Row, field: string) => Value {
    return (row, field) => {
      const type = spec.fields[field];
      if (type === undefined) fail(`${spec.name} has no field ${field}`);
      return READERS[type](row[field]);
    };
  }

  tableRows(file: string): TableRows {
    const closure = this.closures.get(file);
    if (closure) return closure;
    const rows = this.rows.get(file);
    const spec = this.byFile.get(file);
    if (!rows) {
      if (spec) {
        fail(`the rulebook holds ${spec.rulebookRows} ${spec.name} rows but blank-tests has no ${file}.json — regenerate the test fixtures`);
      }
      fail(`no table ${JSON.stringify(file)}`);
    }
    return { rows, get: this.accessor(spec as TableSpec) };
  }

  set(spec: TableSpec, row: Row, field: string, v: Value): void {
    const type = spec.fields[field];
    if (type === undefined) fail(`${spec.name} has no field ${field}`);
    row[field] = WRITERS[type](v);
  }

  // ───────────── lookups ─────────────

  /** The target's rows by their match value (the last row of equal values wins).
   *  A stored match field never changes while the dataset computes, so its index
   *  is built once and shared by every lookup through it; a derived one is built
   *  for the call. */
  private readonly lookupIndexes = new Map<string, Map<string, Row>>();

  /**
   * The rows of a lookup's target by their match value. MATCH on a column that is not the key takes the first
   * match in the order of the target's key (`order`), as text by code point, and a blank match value matches
   * nothing (docs/ERB-BUILD-PARAMETERS.md, fixed rules, 2026-12-03: the oracle's ORDER BY key COLLATE "C"
   * LIMIT 1). Until then the last row listed won.
   */
  lookupIndex(file: string, match: string, target: TableRows, order?: string): Map<string, Row> {
    const spec = this.closures.has(file) ? undefined : this.byFile.get(file);
    const kept = spec !== undefined && spec.stored.includes(match) ? `${file}.${match}` : null;
    const known = kept === null ? undefined : this.lookupIndexes.get(kept);
    if (known) return known;
    const index = new Map<string, Row>();
    let rows = target.rows;
    if (order) {
      const text = new Map<Row, string | null>();
      for (const row of rows) {
        const v = target.get(row, order);
        text.set(row, v.k === KNull ? null : erbText(v).s);
      }
      rows = [...rows].sort((a, b) => byCodePoint(text.get(a) as string | null, text.get(b) as string | null));
    }
    for (const t of rows) {
      const pk = target.get(t, match);
      if (isBlankMatch(pk)) continue;
      const k = lookupKey(pk);
      if (!index.has(k)) index.set(k, t);
    }
    if (kept !== null) this.lookupIndexes.set(kept, index);
    return index;
  }

  computeLookup(lookup: LookupSpec, owner: TableSpec, rows: Row[]): void {
    const failAll = (message: string) => {
      for (const r of rows) {
        this.set(owner, r, lookup.field, Null);
        erbErrors(r)[lookup.field] = message;
      }
    };
    if (lookup.error) {
      failAll(lookup.error);
      return;
    }
    try {
      const target = this.tableRows(lookup.target as string);
      const index = this.lookupIndex(lookup.target as string, lookup.match as string, target, lookup.order);
      const ret = lookup.ret as string;
      // A lookup whose link is empty, or names no row, is BLANK (docs/ERB-BUILD-PARAMETERS.md, fixed
      // rules, 2026-12-02). Until then it rendered "the blank-join value": the target field's formula
      // on an all-NULL row, as a LEFT JOIN evaluates a calculated column.
      const get = this.accessor(owner);
      for (const r of rows) {
        const key = get(r, lookup.key as string);
        const found = !isBlankMatch(key) ? index.get(lookupKey(key)) : undefined;
        this.set(owner, r, lookup.field, found === undefined ? Null : target.get(found, ret));
      }
    } catch (e) {
      failAll(errorText(e));
    }
  }

  // ───────────── aggregations ─────────────

  /**
   * The rows of the aggregated table that match a record, for one
   * computeAggregation call. The literal and operator criteria do not depend on
   * the record, so they are applied once; the field criteria (Child!{{Fk}} =
   * Parent!{{Id}}) become an index keyed by the cells' values, so each record
   * finds its rows directly instead of scanning the table. Rows keep their table
   * order (MIN/MAX keep the first of equal extremes).
   *
   * The index is built from the table's values when the call starts. When the
   * aggregation reads the very field it is writing on its own table, each record
   * must see the records before it already written, so that case scans.
   */
  matcher(agg: AggregateSpec, owner: TableSpec, written: string): (record: Row) => Row[] {
    const table = this.tableRows(agg.table as string);
    const ownerGet = this.accessor(owner);
    const criteria = agg.criteria ?? [];
    const keyed = criteria.filter(c => c.kind === "field");
    const fixed = criteria.filter(c => c.kind !== "field");
    const selfReading = agg.table === owner.file && (agg.target === written || criteria.some(c => c.range === written));
    if (selfReading) {
      return (record) => table.rows.filter(row => criteria.every(c => criterionMatches(c, table.get(row, c.range), () => ownerGet(record, c.field as string))));
    }
    const noRecordField = () => fail("a literal criterion read the record");
    const candidates = table.rows.filter(row => fixed.every(c => criterionMatches(c, table.get(row, c.range), noRecordField)));
    if (keyed.length === 0) return () => candidates;
    const index = new Map<string, Row[]>();
    for (const row of candidates) {
      const key = criteriaKey(keyed.map(c => table.get(row, c.range)));
      if (key === null) continue;
      const bucket = index.get(key);
      if (bucket) bucket.push(row);
      else index.set(key, [row]);
    }
    return (record) => {
      if (index.size === 0) return [];
      const key = criteriaKey(keyed.map(c => ownerGet(record, c.field as string)));
      return key === null ? [] : index.get(key) ?? [];
    };
  }

  aggregateValue(agg: AggregateSpec, owner: TableSpec, record: Row, matchers: Map<AggregateSpec, (record: Row) => Row[]>, written: string): Value {
    if (agg.op === "COMPOSITE") {
      const aggregates: Record<string, Value> = {};
      for (const part of agg.parts ?? []) aggregates[part.field] = this.aggregateValue(part, owner, record, matchers, written);
      return (agg.scalar as NonNullable<AggregateSpec["scalar"]>)(record, aggregates);
    }
    let match = matchers.get(agg);
    if (!match) {
      match = this.matcher(agg, owner, written);
      matchers.set(agg, match);
    }
    const table = this.tableRows(agg.table as string);
    const matching = match(record);
    switch (agg.op) {
      case "COUNTIFS":
      case "COUNT":
        return vI(matching.length);
      case "MIN":
      case "MAX": {
        const values = matching.map(row => table.get(row, agg.target as string)).filter(v => !isBlank(v));
        if (values.length === 0) return Null;
        let best = values[0];
        for (const v of values.slice(1)) {
          // min()/max() keep the first of equal extremes.
          if ((agg.op === "MIN" && pyLess(v, best, agg.op)) || (agg.op === "MAX" && pyLess(best, v, agg.op))) best = v;
        }
        return best;
      }
    }
    const numbers: Value[] = [];
    for (const row of matching) {
      const raw = table.get(row, agg.target as string);
      if (isBlank(raw)) continue;
      let value: Value;
      if (raw.k === KBool) value = vF(raw.b ? 1 : 0);
      else {
        const n = toNumber(raw);
        if (n === null) continue;
        value = vF(n.n);
      }
      if (agg.suffix) value = agg.suffix(value);
      numbers.push(value);
    }
    if (agg.op === "SUM") {
      if (numbers.length === 0) return vI(0);
      let total = 0;
      for (const n of numbers) total += n.n;
      return vF(total);
    }
    if (numbers.length === 0) return Null;
    let total = 0;
    for (const n of numbers) total += n.n;
    return vF(total / numbers.length);
  }

  computeAggregation(agg: AggregateSpec, owner: TableSpec, rows: Row[]): void {
    const matchers = new Map<AggregateSpec, (record: Row) => Row[]>();
    for (const r of rows) {
      if (agg.error) {
        this.set(owner, r, agg.field, Null);
        erbErrors(r)[agg.field] = agg.error;
        continue;
      }
      try {
        this.set(owner, r, agg.field, this.aggregateValue(agg, owner, r, matchers, agg.field));
      } catch (e) {
        this.set(owner, r, agg.field, Null);
        erbErrors(r)[agg.field] = errorText(e);
      }
    }
  }
}

function lookupKey(v: Value): string {
  switch (v.k) {
    case KStr: return "s:" + v.s;
    case KNum: return "n:" + String(v.n);
    case KBool: return v.b ? "n:1" : "n:0";
    case KTime: {
      const t = v.t as ErbTime;
      return `t:${t.sec}:${t.nsec}:${t.offset}`;
    }
  }
  return "";
}

function blankAsEmpty(v: Value): Value { return v.k === KNull ? EMPTY : v; }

/** A key two values share exactly when pyEqual holds between them, or null for
 *  a value pyEqual finds equal to nothing (NaN, or a kind it does not compare). */
function equalityKey(v: Value): string | null {
  const n = numericLike(v);
  if (n !== null) return Number.isNaN(n) ? null : "n:" + String(n);
  switch (v.k) {
    case KNull: return "z";
    case KStr: return "s:" + v.s;
    case KTime: {
      const t = v.t as ErbTime;
      return `t:${t.sec - t.offset}:${t.nsec}`;
    }
  }
  return null;
}

/** The index key of a row's (or a record's) values for a field criteria list:
 *  equal exactly when every "field" criterion's blank-as-empty pyEqual holds. */
function criteriaKey(values: Value[]): string | null {
  const keys: string[] = [];
  for (const v of values) {
    const key = equalityKey(blankAsEmpty(v));
    if (key === null) return null;
    keys.push(key);
  }
  // One matcher's keys all have the same length, so one value needs no wrapping.
  return keys.length === 1 ? keys[0] : JSON.stringify(keys);
}

function criterionMatches(c: Criterion, cell: Value, recordField: () => Value): boolean {
  switch (c.kind) {
    case "field":
      return pyEqual(blankAsEmpty(cell), blankAsEmpty(recordField()));
    case "op": {
      if (isBlank(cell)) return false;
      let cellNum: number;
      if (cell.k === KBool) cellNum = cell.b ? 1 : 0;
      else {
        const n = toNumber(cell);
        if (n === null) return false;
        cellNum = n.n;
      }
      const target = toNumber(c.literal as Value);
      if (target === null) return false;
      switch (c.op) {
        case ">": return cellNum > target.n;
        case ">=": return cellNum >= target.n;
        case "<": return cellNum < target.n;
        case "<=": return cellNum <= target.n;
        case "<>": return cellNum !== target.n;
      }
      return cellNum === target.n;
    }
  }
  return pyEqual(cell, c.literal as Value);
}

/** Python < for the values MIN/MAX rollups compare. */
function pyLess(a: Value, b: Value, fn: string): boolean {
  const an = numericLike(a);
  const bn = numericLike(b);
  if (an !== null && bn !== null) return an < bn;
  if (a.k === KStr && b.k === KStr) return a.s < b.s;
  if (a.k === KTime && b.k === KTime) return compareInstants(a.t as ErbTime, b.t as ErbTime) < 0;
  return fail(`${fn} over values that cannot be ordered: ${pyRepr(a)} and ${pyRepr(b)}`);
}

function materializeClosure(d: Dataset, spec: ClosureSpec): TableRows {
  const source = d.tableRows(spec.source);
  const edges: Array<[string, string]> = [];
  for (const r of source.rows) {
    // Only boolean TRUE admits an edge; NULL, FALSE and non-booleans exclude it.
    if (spec.filter !== null && source.get(r, spec.filter) !== TRUE) continue;
    const from = source.get(r, spec.from);
    const to = source.get(r, spec.to);
    if (isBlank(from) || isBlank(to)) continue;
    edges.push([pyStr(from), pyStr(to)]);
  }
  const rows = computeClosureRelation(edges).map(p => ({
    from_id: vS(p.from_id), to_id: vS(p.to_id), hop_distance: vI(p.hop_distance), is_inferred: vB(p.is_inferred),
  }) as unknown as Row);
  return { rows, get: (row, field) => (row[field] as Value | undefined) ?? Null };
}

// ───────────────────────────── the schedule ─────────────────────────────

/** One field computed over all its table's rows, or a closure view built. */
type Step =
  | { kind: "lookup"; spec: TableSpec; lookup: LookupSpec }
  | { kind: "aggregation"; spec: TableSpec; agg: AggregateSpec }
  | { kind: "calc"; spec: TableSpec; calc: CalcSpec }
  | { kind: "closure"; closure: ClosureSpec };

/**
 * Every derived field of the loaded tables, in an order where each comes after
 * everything it reads, so one pass computes the dataset. A field's inputs are
 * named by the specs themselves: a lookup reads its key and the target's
 * return and match fields, an aggregation the aggregated table's criteria and
 * target fields and the record's criteria fields (and, through a closure view,
 * the edge fields that build it), a calculated field its `deps`. A field that is
 * stored, or on a table not loaded, is an input and needs no step.
 *
 * Null when no such order exists: a field reads itself (an aggregation over its
 * own column, which reads the rows before it as they are written), the fields
 * read each other in a circle, or a formula could not be read. erbCompute then
 * repeats every field until nothing changes, as it always did.
 */
function schedule(d: Dataset, closures: ClosureSpec[]): Step[] | null {
  const nodes = new Map<string, { step: Step; reads: string[] }>();
  const order: string[] = [];
  const add = (id: string, step: Step, reads: string[]) => { nodes.set(id, { step, reads }); order.push(id); };
  const closureByView = new Map(closures.map(c => [c.view, c]));
  for (const c of closures) {
    const reads = [`${c.source}.${c.from}`, `${c.source}.${c.to}`];
    if (c.filter !== null) reads.push(`${c.source}.${c.filter}`);
    add(`closure:${c.view}`, { kind: "closure", closure: c }, reads);
  }
  const aggregateReads = (agg: AggregateSpec, owner: TableSpec): string[] | null => {
    if (agg.error) return [];
    if (agg.op === "COMPOSITE") {
      if (!agg.scalarReads) return null;
      const reads = agg.scalarReads.map(f => `${owner.file}.${f}`);
      for (const part of agg.parts ?? []) {
        const partReads = aggregateReads(part, owner);
        if (partReads === null) return null;
        reads.push(...partReads);
      }
      return reads;
    }
    const table = agg.table as string;
    const reads: string[] = [];
    if (closureByView.has(table)) reads.push(`closure:${table}`);
    else {
      if (agg.target) reads.push(`${table}.${agg.target}`);
      for (const c of agg.criteria ?? []) reads.push(`${table}.${c.range}`);
    }
    for (const c of agg.criteria ?? []) if (c.kind === "field") reads.push(`${owner.file}.${c.field}`);
    return reads;
  };
  for (const spec of d.specs) {
    if (!d.rows.has(spec.file)) continue;
    for (const lookup of spec.lookups) {
      const reads = lookup.error ? [] : [`${spec.file}.${lookup.key}`, `${lookup.target}.${lookup.ret}`, `${lookup.target}.${lookup.match}`];
      add(`${spec.file}.${lookup.field}`, { kind: "lookup", spec, lookup }, reads);
    }
    for (const agg of spec.aggregations) {
      const reads = aggregateReads(agg, spec);
      if (reads === null) return null;
      add(`${spec.file}.${agg.field}`, { kind: "aggregation", spec, agg }, reads);
    }
    for (const calc of spec.calcs) {
      if (calc.deps === null) return null;
      add(`${spec.file}.${calc.field}`, { kind: "calc", spec, calc }, calc.deps.map(f => `${spec.file}.${f}`));
    }
  }
  // Depth-first, in declaration order: a field is placed after what it reads.
  const placed = new Set<string>();
  const visiting = new Set<string>();
  const steps: Step[] = [];
  const place = (id: string): boolean => {
    if (placed.has(id)) return true;
    if (visiting.has(id)) return false;
    const node = nodes.get(id);
    if (!node) return true;
    visiting.add(id);
    for (const read of node.reads) if (!place(read)) return false;
    visiting.delete(id);
    placed.add(id);
    steps.push(node.step);
    return true;
  };
  for (const id of order) if (!place(id)) return null;
  return steps;
}

function runStep(d: Dataset, step: Step): void {
  switch (step.kind) {
    case "closure":
      d.closures.set(step.closure.view, materializeClosure(d, step.closure));
      return;
    case "lookup":
      d.computeLookup(step.lookup, step.spec, d.rows.get(step.spec.file) as Row[]);
      return;
    case "aggregation":
      d.computeAggregation(step.agg, step.spec, d.rows.get(step.spec.file) as Row[]);
      return;
    case "calc":
      for (const r of d.rows.get(step.spec.file) as Row[]) step.calc.run(r);
      return;
  }
}

// ───────────────────────────── the run ─────────────────────────────

function fatal(message: string): never {
  process.stderr.write(`FATAL: ${message}\n`);
  process.exit(1);
}

/** What erbCompute computed: each loaded table's rows (keyed by its `file`),
 *  every field in schema order under its snake_case name, a field that could not
 *  be computed null and named in that row's `_erb_errors`. */
export interface ErbComputed {
  tables: Map<string, Record<string, unknown>[]>;
  closurePairs: Map<string, number>;
  passes: number;
}

/**
 * Computes lookups, aggregations and calculations across the whole dataset: in
 * one pass, each field after what it reads (`schedule`), or, when the fields
 * leave no such order, again and again until nothing changes. `input` holds each table's stored rows under its `file` name,
 * as plain objects keyed by snake_case field name. A table absent from `input`
 * reads as empty when the rulebook declares it empty, and is otherwise left
 * unloaded, so anything that reads it fails naming the gap. Throws ErbError;
 * never exits the process.
 *
 * Tables depend on each other in both directions — one table's lookup reads
 * another's aggregation, which counts rows of the first — so no table order
 * works; a field's inputs settle one pass before the field does. The pass bound
 * is the number of computed fields, which a dependency chain cannot exceed
 * without a cycle.
 */
export function erbCompute(specs: TableSpec[], closures: ClosureSpec[], calculatedFieldCount: number, input: Map<string, Array<Record<string, unknown>>>): ErbComputed {
  const d = new Dataset(specs);
  for (const file of input.keys()) {
    if (!d.byFile.has(file)) fail(`no table ${JSON.stringify(file)} in this SDK`);
  }
  let computed = 0;
  const loaded: string[] = [];
  for (const spec of specs) {
    const raw = input.get(spec.file);
    if (raw === undefined) {
      if (spec.rulebookRows === 0) d.rows.set(spec.file, []);
      continue;
    }
    if (!Array.isArray(raw)) fail(`${spec.name}: the rows are not an array`);
    d.rows.set(spec.file, rowsFrom(raw, spec));
    loaded.push(spec.file);
    computed += spec.lookups.length + spec.aggregations.length;
  }
  if (loaded.length === 0) fail("no rows for any table");
  const closurePairs = new Map<string, number>();
  for (const c of closures) {
    if (!d.rows.has(c.source)) fail(`closure ${c.view} needs the ${c.source} rows`);
    const closure = materializeClosure(d, c);
    d.closures.set(c.view, closure);
    closurePairs.set(c.view, closure.rows.length);
  }

  const steps = schedule(d, closures);
  let passes = 0;
  if (steps !== null) {
    passes = 1;
    for (const step of steps) runStep(d, step);
  }

  const maxPasses = computed + calculatedFieldCount + 2;
  let previous = "";
  while (steps === null) {
    passes++;
    if (passes > maxPasses) fail(`the dataset did not settle within ${maxPasses} passes — the field dependencies are cyclic.`);
    // A filtered closure's filter may be a derived field, so it is re-read from
    // the current rows on every pass and settles with them.
    for (const c of closures) {
      if (c.filter !== null) d.closures.set(c.view, materializeClosure(d, c));
    }
    for (const spec of specs) {
      const rows = d.rows.get(spec.file);
      if (!rows) continue;
      for (const r of rows) delete r._erb_errors;
      for (const l of spec.lookups) d.computeLookup(l, spec, rows);
      for (const a of spec.aggregations) d.computeAggregation(a, spec, rows);
      for (const r of rows) spec.compute(r);
    }
    let current = "";
    for (const spec of specs) {
      const rows = d.rows.get(spec.file);
      if (rows) current += JSON.stringify(rows.map(r => outputRow(r, spec)));
    }
    if (current === previous) break;
    previous = current;
  }

  const tables = new Map<string, Record<string, unknown>[]>();
  for (const file of loaded) {
    const spec = d.byFile.get(file) as TableSpec;
    tables.set(file, (d.rows.get(file) as Row[]).map(r => outputRow(r, spec)));
  }
  return { tables, closurePairs, passes };
}

/**
 * The SDK as a library: computes every field of every table from rows held in
 * memory, keyed by the rulebook's own table and field names, and returns every
 * table the same way. Only stored (raw and relationship) values are read; any
 * computed value handed in is ignored and recomputed. Every table the SDK knows
 * must be given (an empty array for none); a table it does not know, or a field
 * that could not be computed, throws ErbError naming it.
 *
 * This is the same computation the conformance runner (erbRun) performs; only
 * how the rows arrive and leave differs.
 */
export function erbEvaluate(specs: TableSpec[], closures: ClosureSpec[], calculatedFieldCount: number,
                            rows: Record<string, Array<Record<string, unknown>>>): Record<string, Array<Record<string, unknown>>> {
  const byName = new Map(specs.map(s => [s.name, s]));
  const unknown = Object.keys(rows).filter(name => !byName.has(name)).sort();
  if (unknown.length > 0) fail(`evaluate() was given tables the rulebook does not have: ${unknown.join(", ")}`);
  const missing = specs.filter(s => rows[s.name] === undefined).map(s => s.name);
  if (missing.length > 0) fail(`evaluate() was not given these tables (pass [] for an empty one): ${missing.join(", ")}`);
  const input = new Map<string, Array<Record<string, unknown>>>();
  for (const spec of specs) {
    const given = rows[spec.name];
    if (!Array.isArray(given)) fail(`evaluate(): ${spec.name} is not an array of rows`);
    input.set(spec.file, given.map(row => {
      const out: Record<string, unknown> = {};
      for (const snake of spec.stored) out[snake] = row[spec.columns[snake]] ?? null;
      return out;
    }));
  }
  const { tables } = erbCompute(specs, closures, calculatedFieldCount, input);
  const result: Record<string, Array<Record<string, unknown>>> = {};
  for (const spec of specs) {
    const computed = tables.get(spec.file) as Record<string, unknown>[];
    result[spec.name] = computed.map(row => {
      if (row._erb_errors) fail(`${spec.name}: could not compute ${JSON.stringify(row._erb_errors)}`);
      const out: Record<string, unknown> = {};
      for (const snake of Object.keys(spec.fields)) out[spec.columns[snake]] = row[snake];
      return out;
    });
  }
  return result;
}

/**
 * The conformance runner: loads every table's blank test rows from
 * $ERB_TESTING_DIR/blank-tests, computes them (erbCompute), and writes each
 * table's answers to $ERB_TESTING_DIR/$ERB_SUBSTRATE_NAME/test-answers.
 */
export function erbRun(specs: TableSpec[], closures: ClosureSpec[], calculatedFieldCount: number): void {
  const testing = process.env.ERB_TESTING_DIR;
  if (!testing) fatal("ERB_TESTING_DIR is not set; point it at the domain's testing/ directory.");
  const substrate = process.env.ERB_SUBSTRATE_NAME;
  if (!substrate) fatal("ERB_SUBSTRATE_NAME is not set; the harness must name the substrate whose answers these are.");
  const blankDir = path.join(testing, "blank-tests");
  const answersDir = path.join(testing, substrate, "test-answers");
  fs.mkdirSync(answersDir, { recursive: true });

  let result: ErbComputed;
  try {
    const input = new Map<string, Array<Record<string, unknown>>>();
    for (const spec of specs) {
      // No fixture: a table the rulebook declares empty has no rows to test, and
      // reads as empty. One the rulebook holds rows for stays unloaded, so
      // anything that reads it fails naming the gap.
      const file = path.join(blankDir, `${spec.file}.json`);
      if (!fs.existsSync(file)) continue;
      let raw: unknown;
      try {
        raw = JSON.parse(fs.readFileSync(file, "utf-8"));
      } catch (e) {
        return fatal(`reading ${file}: ${errorText(e)}`);
      }
      if (!Array.isArray(raw)) fatal(`${file} does not hold a JSON array of rows`);
      input.set(spec.file, raw as Array<Record<string, unknown>>);
    }
    if (input.size === 0) fatal(`no blank tests for any table under ${blankDir}`);
    result = erbCompute(specs, closures, calculatedFieldCount, input);
  } catch (e) {
    return fatal(errorText(e));
  }
  for (const [view, pairs] of result.closurePairs) console.log(`  -> ${view}: ${pairs} pairs`);
  console.log(`TypeScript substrate: dataset settled after ${result.passes} passes`);

  let total = 0;
  for (const file of [...result.tables.keys()].sort()) {
    const rows = result.tables.get(file) as Record<string, unknown>[];
    fs.writeFileSync(path.join(answersDir, `${file}.json`), JSON.stringify(rows, null, 2));
    total += rows.length;
    console.log(`  -> ${file}: ${rows.length} records`);
  }
  console.log(`TypeScript substrate: wrote ${total} records across ${result.tables.size} tables to ${answersDir}`);
}
