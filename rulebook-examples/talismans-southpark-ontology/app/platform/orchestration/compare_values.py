"""compare_values of orchestration/test-orchestrator.py, for a site that has only this project's folder.

The harness file itself needs Postgres and the formula parser at import, so what two substrates'
values being "the same value" means is carried here: everything below the marker line is that file's
lines from _NULL_STRINGS to the end of compare_values, unchanged (testing/app/platform-copies.test.mjs fails when they differ). The two
settings (erbBlankLogic and erbBlankValue) are read the way the harness reads them: from the project's
effortless.json, found through ERB_DOMAIN_DIR.
"""
import json
import os
import re
from datetime import datetime, timezone


def _project_blank_setting(name):
    path = os.path.join(os.environ.get("ERB_DOMAIN_DIR", ""), "effortless.json")
    if not os.path.isfile(path):
        return "coerce"
    with open(path, encoding="utf-8") as f:
        settings = json.load(f).get("ProjectSettings") or []
    values = [s.get("Value") for s in settings if s.get("Name") == name]
    if not values:
        return "coerce"
    if len(values) > 1 or values[0] not in ("coerce", "propagate"):
        raise ValueError(f"{path}: {name} must be set once, to coerce or propagate; found {values}")
    return values[0]


BLANK_LOGIC = _project_blank_setting("erbBlankLogic")
BLANK_VALUE = _project_blank_setting("erbBlankValue")

# ---- the harness's own lines, unchanged ----
_NULL_STRINGS = {"", "none", "null", "n/a", "na"}
# Across substrates, the empty/absent/zero/false slot gets serialized many ways
# (Python None, SQL NULL, CSV empty string, "0", 0, False, "false", "no", etc).
# For grading we treat all of them as one equivalence class — substrate-level
# representational drift should never fail a conformance test on its own.
_FALSY_STRINGS = _NULL_STRINGS | {"0", "0.0", "false", "f", "no"}


def _is_blank(val) -> bool:
    """Absent, however a substrate spells it: NULL, the empty string, or a NULL
    written out as text. Never a zero or a false: under erbBlankLogic=propagate
    those are known values and a blank is not one of them."""
    if val is None:
        return True
    return isinstance(val, str) and val.strip().lower() in _NULL_STRINGS


def _is_nullish(val) -> bool:
    if val is None:
        return True
    if isinstance(val, bool):
        return val is False
    if isinstance(val, (int, float)):
        return val == 0
    if isinstance(val, str):
        if val.strip().lower() in _FALSY_STRINGS:
            return True
        # A zero is a zero however a substrate spells it: Postgres NUMERIC comes
        # back as "0.00" or "0E-20", Excel as "0.0". Numbers compare by value
        # (docs/ERB-BUILD-PARAMETERS.md, erbWholeNumber), so a numeric string
        # equal to zero is in the same class as 0 and 0.0.
        number = _try_number(val)
        return number is not None and number == 0
    return False


def _try_number(val):
    """Return val as float if it looks like a number, else None.

    Handles ints, floats, numeric strings with optional whitespace and commas
    (e.g. "1,000.0"). Returns None for booleans on purpose — bool comparison
    is handled separately so True/1 don't accidentally collide with 1.0.
    """
    if isinstance(val, bool):
        return None
    if isinstance(val, (int, float)):
        return float(val)
    if isinstance(val, str):
        s = val.strip().replace(",", "")
        if not s:
            return None
        try:
            return float(s)
        except ValueError:
            return None
    return None


def _try_instant(val):
    """The UTC instant an ISO-8601 date/datetime names, or None when val is not
    one. A reading with no offset is taken to be in UTC."""
    import datetime as _dt
    if isinstance(val, (_dt.datetime, _dt.date)):
        text = val.isoformat()
    elif isinstance(val, str):
        text = val.strip()
    else:
        return None
    if not text:
        return None
    text = text.replace("Z", "+00:00").replace("z", "+00:00")
    if " " in text and "T" not in text:
        text = text.replace(" ", "T", 1)
    try:
        parsed = _dt.datetime.fromisoformat(text)
    except ValueError:
        return None
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=_dt.timezone.utc)
    return parsed.astimezone(_dt.timezone.utc)


def _normalize_string(val) -> str:
    """Trim, collapse internal whitespace, and lowercase a string value."""
    if val is None:
        return ""
    s = str(val).strip()
    # Collapse any run of whitespace to a single space so " a  b " == "a b".
    s = " ".join(s.split())
    return s.lower()


def compare_values(expected, actual, datatype: str = None, blank_logic: str = None,
                   blank_value: str = None) -> bool:
    """Compare two values forgivingly across the type-representation drift that
    naturally occurs between substrates (Python None vs SQL NULL vs CSV empty,
    int vs float, "1,000" vs 1000, " Internal " vs "internal", etc.).

    Order of comparison:
      1. Both null-ish (None, "", "null", "none", "n/a") → equal.
      2. Datatype-aware compare when datatype is provided
         (boolean, integer/float/number/decimal, date/datetime).
      3. Numeric-aware compare when BOTH values look numeric — within a small
         epsilon, so 1 == 1.0 == "1" == "1.00".
      4. List/tuple compare element-wise (order-insensitive — lookup multi-values
         commonly come back in any order).
      5. Otherwise, normalized-string compare (trim, collapse whitespace,
         case-insensitive).

    This is the conservative variant — it's still deterministic. Fuzzy/semantic
    grading is a separate tool (llm-fuzzy-grader.py).

    `blank_logic` and `blank_value` are the project's erbBlankLogic and
    erbBlankValue (BLANK_LOGIC / BLANK_VALUE when not given). A boolean is graded
    by erbBlankLogic, anything else by erbBlankValue. Under `coerce` a blank is
    FALSE, 0 and ""; under `propagate` a blank is "not known" and equals only
    another blank, so a substrate that coerces a blank fails an open-world project
    instead of passing it.
    """
    blank_logic = blank_logic or BLANK_LOGIC
    blank_value = blank_value or BLANK_VALUE
    for name, setting in (("blank_logic", blank_logic), ("blank_value", blank_value)):
        if setting not in ("coerce", "propagate"):
            raise ValueError(f"{name} must be coerce or propagate, not {setting!r}")
    if (datatype or "").lower() != "boolean":
        blank_logic = blank_value
    # Under coerce a blank, a zero and a false are one class (every substrate
    # coerces a blank to them); under propagate a blank is only ever a blank.
    nullish = _is_nullish if blank_logic == "coerce" else _is_blank
    if nullish(expected) and nullish(actual):
        return True
    # One side null-ish, the other not, is a real disagreement.
    if nullish(expected) != nullish(actual):
        # Boolean under coerce is a special case: a null actual canonicalizes to
        # False, which may legitimately equal a False expected — fall through to
        # the boolean branch below for that one. Under propagate it never does.
        if (datatype or "").lower() != "boolean" or blank_logic == "propagate":
            return False

    dt = (datatype or "").lower()

    # ---- Booleans -----------------------------------------------------------
    def normalize_bool(val):
        if val is None or (isinstance(val, str) and val.strip() == ""):
            return False
        if isinstance(val, bool):
            return val
        if isinstance(val, (int, float)):
            return bool(val)
        s = str(val).strip().lower()
        if s in ("true", "1", "yes", "y", "t"):
            return True
        if s in ("false", "0", "no", "n", "f", "none", "null"):
            return False
        return val  # unknown — let it fall through to equality

    if dt == "boolean":
        return normalize_bool(expected) == normalize_bool(actual)

    # ---- Numbers ------------------------------------------------------------
    NUMERIC_DTS = {"integer", "int", "float", "number", "numeric", "decimal", "currency"}
    if dt in NUMERIC_DTS:
        e_num, a_num = _try_number(expected), _try_number(actual)
        if e_num is not None and a_num is not None:
            return abs(e_num - a_num) < 1e-9
        # Datatype said numeric but one side wasn't parseable — fall through
        # to string compare so a clearly-wrong text answer still fails.

    # ---- Dates / datetimes --------------------------------------------------
    if dt in {"date", "datetime", "timestamp"}:
        # Two datetimes are the same value when they name the same INSTANT: a
        # substrate that stores the offset (2026-07-19T13:00:00-05:00) and one that
        # can only hold the zone-converted reading (Excel: 2026-07-19 18:00:00,
        # erbTimezone=UTC) agree. A reading with no offset is taken to be in UTC,
        # the contract's default zone (docs/ERB-BUILD-PARAMETERS.md).
        e_instant, a_instant = _try_instant(expected), _try_instant(actual)
        if e_instant is not None and a_instant is not None:
            return e_instant == a_instant
        e_norm = _normalize_string(expected).replace("t", " ").split(".")[0].rstrip("z")
        a_norm = _normalize_string(actual).replace("t", " ").split(".")[0].rstrip("z")
        # Trim trailing zero time so "2026-05-12" == "2026-05-12 00:00:00".
        for suffix in (" 00:00:00", " 00:00"):
            if e_norm.endswith(suffix):
                e_norm = e_norm[: -len(suffix)].rstrip()
            if a_norm.endswith(suffix):
                a_norm = a_norm[: -len(suffix)].rstrip()
        if e_norm == a_norm:
            return True
        # Fall through to give plain-string compare a chance too.

    # ---- Lists --------------------------------------------------------------
    if isinstance(expected, (list, tuple)) or isinstance(actual, (list, tuple)):
        e_list = list(expected) if isinstance(expected, (list, tuple)) else [expected]
        a_list = list(actual) if isinstance(actual, (list, tuple)) else [actual]
        if len(e_list) != len(a_list):
            return False
        # Order-insensitive: every expected element must have a match in actual.
        a_remaining = list(a_list)
        for e in e_list:
            for i, a in enumerate(a_remaining):
                if compare_values(e, a, None):
                    a_remaining.pop(i)
                    break
            else:
                return False
        return True

    # ---- Generic numeric-aware compare --------------------------------------
    # Even when datatype wasn't provided or wasn't numeric, if both sides
    # happen to look numeric, compare numerically. Catches "3" vs 3 and 1.0 vs 1.
    e_num, a_num = _try_number(expected), _try_number(actual)
    if e_num is not None and a_num is not None:
        return abs(e_num - a_num) < 1e-9

    # ---- String compare (trim, collapse whitespace, case-insensitive) -------
    return _normalize_string(expected) == _normalize_string(actual)
