#!/usr/bin/env python3
"""The instant a rulebook's stored answers are as of.

A field that reads NOW() or TODAY() has a different right answer every day, and a rulebook's stored values (its
answer key) hold what the answer was when they were last computed. Until 2026-12-02 nothing recorded when that
was, so no engine could be asked the same question again: nakedclaude-v3's Customers.CustomerSinceDays was 266 in
the key and 456 in Postgres (root finding cr-27-11). Owner, 2026-12-02: record the instant an answer key was
computed at, and have the grader pin every engine to it.

The instant is a row of the rulebook's `__meta__` table, the one home of project-level metadata:

    MetaKey `answer-key-as-of`, ValueType `string`, StringValue an ISO-8601 instant in UTC (2026-12-02T07:15:03Z)

Who writes it: orchestration/regenerate-answer-keys.sh, which pins its ephemeral database's clock to the instant
before it reads a view (rulebook-to-postgres reads `erb.now`), so the answers it adopts are as of exactly it.
Who reads it: orchestration/test-orchestrator.py, which runs every substrate with FORMULA_NOW set to it and the
Postgres grader's own connection with `erb.now` set to it.

    python3 orchestration/answer_key_clock.py new                         a fresh instant (now, UTC, to the second)
    python3 orchestration/answer_key_clock.py read <rulebook.json>        the recorded instant, or nothing
    python3 orchestration/answer_key_clock.py fields <rulebook.json>      the fields that read the clock, one per line
    python3 orchestration/answer_key_clock.py stamp <rulebook.json> <instant>   write the row, in the file's own layout

Test: scripts/tests/test_answer_key_clock.py
"""
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

KEY = "answer-key-as-of"
META = "__meta__"
# A call of NOW() or TODAY() as a formula writes it. DEMO_NOW() is a project's own clock table, not the clock.
CLOCK_CALL = re.compile(r"(?<![A-Za-z0-9_])(?:NOW|TODAY)\s*\(", re.IGNORECASE)
# Hand-written SQL that reads the database's clock itself. Generated SQL reads erb.now first; this does not, so
# no pin reaches it (an ERBCustomizations row that wants to be pinned reads the clock as the generated SQL does).
SQL_CLOCK = re.compile(r"\b(?:now\s*\(\s*\)|current_date|current_timestamp|localtimestamp|clock_timestamp\s*\(|transaction_timestamp\s*\()",
                       re.IGNORECASE)
INSTANT = re.compile(r"^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$")


def _tables(rulebook: dict):
    return [(name, table) for name, table in rulebook.items() if isinstance(table, dict) and isinstance(table.get("schema"), list)]


def clock_fields(rulebook: dict) -> list:
    """Every field whose formula calls NOW() or TODAY(), as Table.Field, in the rulebook's order."""
    return [f"{name}.{field.get('name')}" for name, table in _tables(rulebook) if name != META
            for field in table["schema"] if isinstance(field.get("formula"), str) and CLOCK_CALL.search(field["formula"])]


def unpinned_customizations(rulebook: dict) -> list:
    """The ERBCustomizations rows whose SQL reads the database's clock directly and never `erb.now`: what they
    compute cannot be pinned, whatever the run does."""
    table = rulebook.get("ERBCustomizations")
    rows = table.get("data") if isinstance(table, dict) else None
    out = []
    for row in rows or []:
        sql = next((str(row[k]) for k in ("SQLCode", "SqlCode", "SQL") if row.get(k)), "")
        if SQL_CLOCK.search(sql) and "erb.now" not in sql:
            out.append(str(row.get("Name") or row.get("ERBCustomizationId") or "(unnamed customization)"))
    return out


def parse(text: str) -> datetime:
    """An instant as this module writes and reads it; anything else is a ValueError that says what was wanted."""
    if not isinstance(text, str) or not INSTANT.match(text):
        raise ValueError(f"{KEY} must be an ISO-8601 instant with its offset, such as 2026-12-02T07:15:03Z; it is {text!r}")
    return datetime.fromisoformat(text.replace("Z", "+00:00"))


def read(rulebook: dict):
    """The instant the rulebook's stored answers are as of, or None when it records none."""
    table = rulebook.get(META)
    rows = [r for r in (table.get("data") or []) if r.get("MetaKey") == KEY] if isinstance(table, dict) else []
    if not rows:
        return None
    if len(rows) > 1:
        raise ValueError(f"{META} has {len(rows)} rows with MetaKey {KEY}; there is one instant")
    parse(rows[0].get("StringValue"))
    return rows[0]["StringValue"]


def new_instant() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def _write_like(path: Path, text: str, document) -> None:
    """Write `document` in the layout `text` is in: the platform's single-line leaves (scripts/rulebook_layout.py),
    or JSON indented as the file is. A file in neither is refused: nothing here reflows a rulebook."""
    import rulebook_layout
    try:
        in_platform_layout = rulebook_layout.format_text(text) == text
    except (ValueError, AssertionError):
        in_platform_layout = False
    if in_platform_layout:
        path.write_text(rulebook_layout.format_document(document), encoding="utf-8")
        return
    indent = re.match(r"[{\[]\n( +)\S", text)
    if indent:
        width = len(indent.group(1))
        for ending in ("\n", ""):
            if json.dumps(json.loads(text), indent=width, ensure_ascii=False) + ending == text:
                path.write_text(json.dumps(document, indent=width, ensure_ascii=False) + ending, encoding="utf-8")
                return
    raise ValueError(f"{path} is in neither the platform's layout nor plainly indented JSON, and writing the {KEY} row "
                     f"would reflow it. Lay it out first: python3 scripts/rulebook_layout.py {path}")


def stamp(path, instant: str) -> bool:
    """Record `instant` as the rulebook file's answer-key-as-of, keeping the file's layout and UTF-8.
    Returns whether the file changed."""
    parse(instant)
    path = Path(path)
    text = path.read_text(encoding="utf-8")
    sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "scripts"))
    import rulebook_layout
    document = rulebook_layout.parse(text)      # every number keeps the text it was written as
    table = document.get(META)
    if not isinstance(table, dict) or not isinstance(table.get("schema"), list) or not isinstance(table.get("data"), list):
        raise ValueError(f"{path} has no {META} table (MetaKey, Name, ValueType, StringValue, JsonValue), which is the "
                         f"one home of project-level metadata; the {KEY} row has nowhere to go")
    fields = [f.get("name") for f in table["schema"]]
    missing = [f for f in ("MetaKey", "ValueType", "StringValue") if f not in fields]
    if missing:
        raise ValueError(f"{path}: {META} has no {', '.join(missing)} field, so it cannot hold the {KEY} row")
    row = {"MetaKey": KEY, "Name": KEY, "ValueType": "string", "StringValue": instant, "JsonValue": None}
    row = {name: row[name] for name in fields if name in row}
    rows = [r for r in table["data"] if r.get("MetaKey") == KEY]
    if len(rows) > 1:
        raise ValueError(f"{path}: {META} has {len(rows)} rows with MetaKey {KEY}; there is one instant")
    if rows and rows[0].get("StringValue") == instant:
        return False
    if rows:
        rows[0].update(row)
    else:
        table["data"].append(row)
    _write_like(path, text, document)
    return True


def main(argv: list) -> int:
    try:
        if argv[:1] == ["new"] and len(argv) == 1:
            print(new_instant())
        elif argv[:1] == ["read"] and len(argv) == 2:
            instant = read(json.loads(Path(argv[1]).read_text(encoding="utf-8")))
            if instant:
                print(instant)
        elif argv[:1] == ["fields"] and len(argv) == 2:
            for field in clock_fields(json.loads(Path(argv[1]).read_text(encoding="utf-8"))):
                print(field)
        elif argv[:1] == ["stamp"] and len(argv) == 3:
            changed = stamp(argv[1], argv[2])
            print(f"{KEY} = {argv[2]} ({'written' if changed else 'already so'}) in {argv[1]}")
        else:
            print(__doc__, file=sys.stderr)
            return 2
    except ValueError as refused:
        print(str(refused), file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
