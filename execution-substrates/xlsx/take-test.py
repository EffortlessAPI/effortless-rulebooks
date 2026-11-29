#!/usr/bin/env python3
"""
Read test answers from the xlsx substrate.

GUARD: This substrate must compute calculated fields using its own native
engine: Excel formula evaluation. It must NOT import python_only_erb_simulator
or call compute_lookups / compute_aggregations. With LibreOffice on the machine
(owner, 2026-11-29) the workbook's formulas are computed by it, a real
spreadsheet; without it, by the small evaluator in this file, which fails
honestly where it has no function (LEFT, ...). The commercial
`effortless-xlsx` Effortless tool uses a server-side commercial library with
no such gaps and is the real-engine answer when one is needed.

This script reads the rulebook.xlsx file and populates test-answers.json
by matching xlsx columns to JSON fields. For cells containing Excel
formulas, it evaluates the formulas using openpyxl since newly generated
xlsx files don't have cached computed values.
"""

import json
import os
import re
import sys
from pathlib import Path

script_dir = Path(__file__).parent

try:
    from openpyxl import load_workbook
    from openpyxl.worksheet.formula import ArrayFormula
except ImportError:
    print("Error: openpyxl is required. Install with: pip install openpyxl")
    sys.exit(1)

# Add project root to path for shared imports
sys.path.insert(0, str(Path(__file__).resolve().parent.parent.parent))


def to_snake_case(name):
    """Convert PascalCase or camelCase to snake_case.

    Also handles fields with existing underscores: Bio_HockettScore -> bio_hockett_score
    """
    # Use [^_] to avoid doubling underscores when input already has them
    s1 = re.sub('([^_])([A-Z][a-z]+)', r'\1_\2', name)
    return re.sub('([a-z0-9])([A-Z])', r'\1_\2', s1).lower()


def evaluate_excel_formula_recursive(formula, cell_data, col_to_header, get_cell_value_fn):
    """Evaluate an Excel formula with recursive formula resolution.

    Args:
        formula: Excel formula string (e.g., "=$H2 = TRUE()")
        cell_data: Dict of col_letter -> raw cell value (unused, for compatibility)
        col_to_header: Dict mapping column letters to header names
        get_cell_value_fn: Callback to get cell value (evaluates formulas recursively)

    Returns:
        The computed value
    """
    if not formula or not isinstance(formula, str) or not formula.startswith('='):
        return formula

    def get_field_value(col_letter):
        """Get field value from column letter, evaluating formulas if needed."""
        return get_cell_value_fn(col_letter)

    def normalize_ampersands(s):
        """Normalize & operators to have consistent spacing, respecting strings."""
        result = []
        in_string = False
        i = 0
        while i < len(s):
            c = s[i]
            if c == '"':
                in_string = not in_string
                result.append(c)
            elif c == '&' and not in_string:
                if result and result[-1] not in (' ', ''):
                    result.append(' ')
                result.append('&')
                i += 1
                while i < len(s) and s[i] == ' ':
                    i += 1
                result.append(' ')
                continue
            else:
                result.append(c)
            i += 1
        return ''.join(result)

    def eval_expr(expr):
        """Recursively evaluate an expression."""
        expr = expr.strip()
        expr = normalize_ampersands(expr)

        # Handle string concatenation
        parts = split_by_operator(expr, ' & ')
        if len(parts) > 1:
            result = ''
            for p in parts:
                val = eval_expr(p)
                # Treat None, False (from IF with no else), and empty as ""
                if val is None or val is False:
                    val = ''
                if val is not None:
                    result += str(val)
            # Return None if result is empty (no content)
            return result if result else None

        # Handle string literals
        if expr.startswith('"') and expr.endswith('"'):
            return expr[1:-1]

        # Handle TRUE/FALSE
        if expr.upper() in ('TRUE', 'TRUE()'):
            return True
        if expr.upper() in ('FALSE', 'FALSE()'):
            return False

        # Handle cell references like $B2 or B2
        cell_match = re.match(r'^\$?([A-Z]+)\d+$', expr)
        if cell_match:
            return get_field_value(cell_match.group(1))

        # Handle numeric literals
        try:
            if '.' in expr:
                return float(expr)
            return int(expr)
        except ValueError:
            pass

        # Handle AND(...)
        if expr.upper().startswith('AND('):
            inner = extract_parens(expr[3:])
            args = split_args(inner)
            for arg in args:
                val = eval_expr(arg)
                if not val:
                    return False
            return True

        # Handle OR(...)
        if expr.upper().startswith('OR('):
            inner = extract_parens(expr[2:])
            args = split_args(inner)
            for arg in args:
                val = eval_expr(arg)
                if val:
                    return True
            return False

        # Handle NOT(...)
        if expr.upper().startswith('NOT('):
            inner = extract_parens(expr[3:])
            val = eval_expr(inner)
            return not val if val is not None else None

        # Handle IF(...)
        if expr.upper().startswith('IF('):
            inner = extract_parens(expr[2:])
            args = split_args(inner)
            if len(args) < 2:
                return None
            condition = eval_expr(args[0])
            true_val = eval_expr(args[1]) if len(args) > 1 else None
            # When no else clause, return empty string "" (not None or False)
            # This matches Excel behavior for string concatenation
            false_val = eval_expr(args[2]) if len(args) > 2 else ""
            return true_val if condition else false_val

        # Handle SUM(...)
        if expr.upper().startswith('SUM('):
            inner = extract_parens(expr[3:])
            args = split_args(inner)
            total = 0
            for arg in args:
                val = eval_expr(arg)
                if val is not None:
                    try:
                        total += float(val) if isinstance(val, (int, float)) else float(val)
                    except (ValueError, TypeError):
                        pass
            return int(total) if total == int(total) else total

        # Handle LOWER(...)
        if expr.upper().startswith('LOWER('):
            inner = extract_parens(expr[5:])
            val = eval_expr(inner)
            if val is None:
                return ''
            return str(val).lower()

        # Handle UPPER(...)
        if expr.upper().startswith('UPPER('):
            inner = extract_parens(expr[5:])
            val = eval_expr(inner)
            if val is None:
                return ''
            return str(val).upper()

        # Handle SUBSTITUTE(text, old, new)
        if expr.upper().startswith('SUBSTITUTE('):
            inner = extract_parens(expr[10:])
            args = split_args(inner)
            if len(args) < 3:
                return None
            text = eval_expr(args[0])
            old_text = eval_expr(args[1])
            new_text = eval_expr(args[2])
            if text is None:
                return ''
            old_str = str(old_text) if old_text is not None else ''
            new_str = str(new_text) if new_text is not None else ''
            return str(text).replace(old_str, new_str)

        # Handle comparison operators (>, <, >=, <=) - check these before equality
        for op, fn in [(' >= ', lambda a, b: a >= b),
                       (' <= ', lambda a, b: a <= b),
                       (' > ', lambda a, b: a > b),
                       (' < ', lambda a, b: a < b),
                       ('>=', lambda a, b: a >= b),
                       ('<=', lambda a, b: a <= b),
                       ('>', lambda a, b: a > b),
                       ('<', lambda a, b: a < b)]:
            if op in expr:
                parts = expr.split(op, 1)
                if len(parts) == 2:
                    left = eval_expr(parts[0])
                    right = eval_expr(parts[1])
                    if left is not None and right is not None:
                        try:
                            return fn(left, right)
                        except TypeError:
                            return None
                    return None

        # Handle equality
        if ' = ' in expr or '=' in expr:
            parts = re.split(r'\s*=\s*', expr, maxsplit=1)
            if len(parts) == 2:
                left = eval_expr(parts[0])
                right = eval_expr(parts[1])
                return left == right

        return None

    def extract_parens(s):
        """Extract content inside parentheses."""
        s = s.strip()
        if not s.startswith('('):
            return s
        depth = 0
        for i, c in enumerate(s):
            if c == '(':
                depth += 1
            elif c == ')':
                depth -= 1
                if depth == 0:
                    return s[1:i]
        return s[1:-1] if s.endswith(')') else s

    def split_by_operator(expr, op):
        """Split by operator, respecting parentheses and quotes."""
        parts = []
        current = ''
        depth = 0
        in_string = False
        i = 0
        while i < len(expr):
            c = expr[i]
            if c == '"':
                in_string = not in_string
                current += c
            elif not in_string:
                if c == '(':
                    depth += 1
                    current += c
                elif c == ')':
                    depth -= 1
                    current += c
                elif depth == 0 and expr[i:i+len(op)] == op:
                    parts.append(current)
                    current = ''
                    i += len(op) - 1
                else:
                    current += c
            else:
                current += c
            i += 1
        if current:
            parts.append(current)
        return parts

    def split_args(s):
        """Split comma-separated arguments."""
        return split_by_operator(s, ',')

    return eval_expr(formula[1:])


def evaluate_excel_formula(formula, row_data, headers, col_to_header):
    """Evaluate an Excel formula using row data (non-recursive version).

    Converts Excel cell references like $B2 back to field values and evaluates.

    Args:
        formula: Excel formula string (e.g., "=$H2 = TRUE()")
        row_data: Dict of header -> value for the current row
        headers: List of column headers
        col_to_header: Dict mapping column letters to header names

    Returns:
        The computed value
    """
    if not formula or not isinstance(formula, str) or not formula.startswith('='):
        return formula

    def get_field_value(col_letter):
        """Get field value from column letter."""
        header = col_to_header.get(col_letter)
        if header and header in row_data:
            return row_data[header]
        return None

    def normalize_ampersands2(s):
        """Normalize & operators to have consistent spacing, respecting strings."""
        result = []
        in_string = False
        i = 0
        while i < len(s):
            c = s[i]
            if c == '"':
                in_string = not in_string
                result.append(c)
            elif c == '&' and not in_string:
                if result and result[-1] not in (' ', ''):
                    result.append(' ')
                result.append('&')
                i += 1
                while i < len(s) and s[i] == ' ':
                    i += 1
                result.append(' ')
                continue
            else:
                result.append(c)
            i += 1
        return ''.join(result)

    def eval_expr(expr):
        """Recursively evaluate an expression."""
        expr = expr.strip()
        expr = normalize_ampersands2(expr)

        # Handle string concatenation
        parts = split_by_operator(expr, ' & ')
        if len(parts) > 1:
            result = ''
            for p in parts:
                val = eval_expr(p)
                if val is not None:
                    result += str(val)
            return result if result else None

        # Handle string literals
        if expr.startswith('"') and expr.endswith('"'):
            return expr[1:-1]

        # Handle TRUE/FALSE
        if expr.upper() in ('TRUE', 'TRUE()'):
            return True
        if expr.upper() in ('FALSE', 'FALSE()'):
            return False

        # Handle cell references like $B2 or B2
        cell_match = re.match(r'^\$?([A-Z]+)\d+$', expr)
        if cell_match:
            return get_field_value(cell_match.group(1))

        # Handle numeric literals
        try:
            if '.' in expr:
                return float(expr)
            return int(expr)
        except ValueError:
            pass

        # Handle AND(...)
        if expr.upper().startswith('AND('):
            inner = extract_parens(expr[3:])
            args = split_args(inner)
            for arg in args:
                val = eval_expr(arg)
                if not val:
                    return False
            return True

        # Handle OR(...)
        if expr.upper().startswith('OR('):
            inner = extract_parens(expr[2:])
            args = split_args(inner)
            for arg in args:
                val = eval_expr(arg)
                if val:
                    return True
            return False

        # Handle NOT(...)
        if expr.upper().startswith('NOT('):
            inner = extract_parens(expr[3:])
            val = eval_expr(inner)
            return not val if val is not None else None

        # Handle IF(...)
        if expr.upper().startswith('IF('):
            inner = extract_parens(expr[2:])
            args = split_args(inner)
            if len(args) < 2:
                return None
            condition = eval_expr(args[0])
            true_val = eval_expr(args[1]) if len(args) > 1 else None
            false_val = eval_expr(args[2]) if len(args) > 2 else None
            return true_val if condition else false_val

        # Handle SUM(...)
        if expr.upper().startswith('SUM('):
            inner = extract_parens(expr[3:])
            args = split_args(inner)
            total = 0
            for arg in args:
                val = eval_expr(arg)
                if val is not None:
                    try:
                        total += float(val) if isinstance(val, (int, float)) else float(val)
                    except (ValueError, TypeError):
                        pass
            return int(total) if total == int(total) else total

        # Handle LOWER(...)
        if expr.upper().startswith('LOWER('):
            inner = extract_parens(expr[5:])
            val = eval_expr(inner)
            if val is None:
                return ''
            return str(val).lower()

        # Handle UPPER(...)
        if expr.upper().startswith('UPPER('):
            inner = extract_parens(expr[5:])
            val = eval_expr(inner)
            if val is None:
                return ''
            return str(val).upper()

        # Handle SUBSTITUTE(text, old, new)
        if expr.upper().startswith('SUBSTITUTE('):
            inner = extract_parens(expr[10:])
            args = split_args(inner)
            if len(args) < 3:
                return None
            text = eval_expr(args[0])
            old_text = eval_expr(args[1])
            new_text = eval_expr(args[2])
            if text is None:
                return ''
            old_str = str(old_text) if old_text is not None else ''
            new_str = str(new_text) if new_text is not None else ''
            return str(text).replace(old_str, new_str)

        # Handle equality
        if ' = ' in expr or '=' in expr:
            parts = re.split(r'\s*=\s*', expr, maxsplit=1)
            if len(parts) == 2:
                left = eval_expr(parts[0])
                right = eval_expr(parts[1])
                return left == right

        return None

    def extract_parens(s):
        """Extract content inside parentheses."""
        s = s.strip()
        if not s.startswith('('):
            return s
        depth = 0
        for i, c in enumerate(s):
            if c == '(':
                depth += 1
            elif c == ')':
                depth -= 1
                if depth == 0:
                    return s[1:i]
        return s[1:-1] if s.endswith(')') else s

    def split_by_operator(expr, op):
        """Split by operator, respecting parentheses and quotes."""
        parts = []
        current = ''
        depth = 0
        in_string = False
        i = 0
        while i < len(expr):
            c = expr[i]
            if c == '"':
                in_string = not in_string
                current += c
            elif not in_string:
                if c == '(':
                    depth += 1
                    current += c
                elif c == ')':
                    depth -= 1
                    current += c
                elif depth == 0 and expr[i:i+len(op)] == op:
                    parts.append(current)
                    current = ''
                    i += len(op) - 1
                else:
                    current += c
            else:
                current += c
            i += 1
        if current:
            parts.append(current)
        return parts

    def split_args(s):
        """Split comma-separated arguments."""
        return split_by_operator(s, ',')

    return eval_expr(formula[1:])


def convert_cell_value(value):
    """Convert Excel cell value to appropriate Python type."""
    import datetime
    if value is None:
        return None
    elif isinstance(value, datetime.datetime):
        # A date LibreOffice computed comes back as a datetime; written as the rulebook writes it.
        return value.date().isoformat() if value.time() == datetime.time() else value.isoformat()
    elif isinstance(value, (datetime.date, datetime.time)):
        return value.isoformat()
    elif isinstance(value, bool):
        return value
    elif isinstance(value, (int, float)):
        if isinstance(value, float) and value.is_integer():
            return int(value)
        return value
    elif isinstance(value, str):
        if value.upper() == 'TRUE':
            return True
        elif value.upper() == 'FALSE':
            return False
        elif value.strip() == '':
            return None
        return value
    return value


_RECALCULATED = {}


def spreadsheet_values(xlsx_path):
    """The workbook as LibreOffice computes it (orchestration/shared.py recalculated_workbook), loaded once
    per run, or None when LibreOffice is not on this machine and the evaluator below is all there is."""
    key = str(Path(xlsx_path).resolve())
    if key not in _RECALCULATED:
        sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "orchestration"))
        from shared import recalculated_workbook
        import tempfile
        copy = recalculated_workbook(xlsx_path, Path(tempfile.mkdtemp(prefix="xlsx-recalc-")))
        _RECALCULATED[key] = load_workbook(copy, data_only=True) if copy else None
        print(f"Formulas computed by {'LibreOffice' if copy else 'the evaluator in this file (no LibreOffice)'}")
    return _RECALCULATED[key]


def fill_null_fields_from_xlsx(xlsx_path, answers_path):
    """Read test-answers.json and fill null fields from xlsx values."""

    with open(answers_path, 'r', encoding='utf-8') as f:
        answers = json.load(f)

    if not answers:
        print("Error: test-answers.json is empty")
        sys.exit(1)

    json_fields = list(answers[0].keys())
    print(f"Found {len(json_fields)} fields in test answers")

    # Find primary key field
    pk_field = next((f for f in json_fields if f.endswith('_id')), json_fields[0])
    print(f"Primary key field: {pk_field}")

    # Load workbook
    wb = load_workbook(xlsx_path)

    # Find worksheet with primary key column
    pk_pascal = ''.join(word.capitalize() for word in pk_field.split('_'))
    ws = None
    for name in wb.sheetnames:
        sheet = wb[name]
        headers = [cell.value for cell in sheet[1] if cell.value]
        if pk_pascal in headers:
            ws = sheet
            print(f"Reading from worksheet: {name}")
            break

    if ws is None:
        print(f"Error: Could not find worksheet with column '{pk_pascal}'")
        sys.exit(1)
    computed = spreadsheet_values(xlsx_path)
    computed_ws = computed[ws.title] if computed is not None else None

    # Get headers and build column mapping
    headers = [cell.value for cell in ws[1] if cell.value]
    column_map = {}  # header -> snake_case json field
    for header in headers:
        snake = to_snake_case(header)
        if snake in json_fields:
            column_map[header] = snake

    # Build column letter to header mapping for formula evaluation
    from openpyxl.utils import get_column_letter
    col_to_header = {}
    for col_idx, header in enumerate(headers, 1):
        col_letter = get_column_letter(col_idx)
        col_to_header[col_letter] = header

    print(f"Found {len(headers)} columns, matched {len(column_map)} to JSON fields")

    # Build lookup from xlsx
    xlsx_lookup = {}
    for row in ws.iter_rows(min_row=2):
        if all(cell.value is None for cell in row[:len(headers)]):
            continue

        row_number = row[0].row
        # Build cell_data: col_letter -> raw value or formula string
        cell_data = {}
        for col_idx, cell in enumerate(row[:len(headers)]):
            col_letter = get_column_letter(col_idx + 1)
            cell_data[col_letter] = cell.value

        # Cache for evaluated formula results
        eval_cache = {}

        def get_cell_value(col_letter):
            """Get cell value, evaluating formula if needed (with caching)."""
            if col_letter in eval_cache:
                return eval_cache[col_letter]

            value = cell_data.get(col_letter)
            if isinstance(value, ArrayFormula):
                # openpyxl reads {=...} as an object; its formula is .text. Copied as is, it stopped
                # json.dump half way through the answers file (customer-crm).
                value = value.text
            if isinstance(value, str) and value.startswith('=') and computed_ws is not None:
                value = convert_cell_value(computed_ws[f"{col_letter}{row_number}"].value)
            elif isinstance(value, str) and value.startswith('='):
                # Recursively evaluate formula
                value = evaluate_excel_formula_recursive(value, cell_data, col_to_header, get_cell_value)
            else:
                value = convert_cell_value(value)

            eval_cache[col_letter] = value
            return value

        # Build the row by getting each column's value
        xlsx_row = {}
        pk_value = None
        for col_idx, header in enumerate(headers):
            col_letter = get_column_letter(col_idx + 1)
            if header in column_map:
                json_field = column_map[header]
                value = get_cell_value(col_letter)
                xlsx_row[json_field] = value
                if json_field == pk_field:
                    pk_value = value

        if pk_value is not None:
            xlsx_lookup[pk_value] = xlsx_row

    print(f"Loaded {len(xlsx_lookup)} rows from xlsx")

    # Fill null fields
    fields_filled = 0
    records_updated = 0

    for answer in answers:
        pk_value = answer.get(pk_field)
        if pk_value is None or pk_value not in xlsx_lookup:
            continue

        xlsx_row = xlsx_lookup[pk_value]
        record_updated = False

        for field in json_fields:
            if answer.get(field) is None and xlsx_row.get(field) is not None:
                answer[field] = xlsx_row[field]
                fields_filled += 1
                record_updated = True

        if record_updated:
            records_updated += 1

    print(f"Filled {fields_filled} null fields across {records_updated} records")

    # Whole or not at all: a value json cannot write must not leave half a file to be graded.
    text = json.dumps(answers, indent=2)
    with open(answers_path, 'w', encoding='utf-8') as f:
        f.write(text)

    print(f"Updated {answers_path}")


def _get_testing_paths():
    """Resolve blank-tests and test-answers dirs. ERB_TESTING_DIR is required.

    There is no implicit per-substrate testing dir — running with no env var
    silently mixed results across domains. The orchestrator MUST set
    ERB_TESTING_DIR before invoking this substrate.
    """
    erb_testing = os.environ.get("ERB_TESTING_DIR")
    if not erb_testing:
        raise RuntimeError(
            "ERB_TESTING_DIR is not set. take-test.py must be invoked by the "
            "orchestrator with ERB_TESTING_DIR pointing at the active domain's "
            "testing/ directory."
        )
    substrate_name = Path(script_dir).name
    return Path(erb_testing) / "blank-tests", Path(erb_testing) / substrate_name / "test-answers"


def run_multi_entity(script_dir, xlsx_path):
    """Process all entity files from shared testing/blank-tests/ directory."""
    import shutil

    blank_tests_dir, test_answers_dir = _get_testing_paths()

    if not blank_tests_dir.is_dir():
        print(f"Error: {blank_tests_dir} not found")
        sys.exit(1)

    # Ensure output directory exists
    test_answers_dir.mkdir(exist_ok=True)

    # Process each entity file (skip metadata files)
    total_filled = 0
    entity_count = 0

    for blank_test_path in sorted(blank_tests_dir.glob("*.json")):
        filename = blank_test_path.name

        # Skip metadata files
        if filename.startswith('_'):
            continue

        entity = filename.replace('.json', '')
        output_path = test_answers_dir / filename

        # Copy blank test to output path first
        shutil.copy(blank_test_path, output_path)

        print(f"\n  Processing {entity}...")
        try:
            fill_null_fields_from_xlsx(xlsx_path, output_path)
            entity_count += 1
        except Exception as e:
            print(f"  Warning: Could not process {entity}: {e}")

    print(f"\nxlsx: Processed {entity_count} entities from rulebook.xlsx")


def workbook_path() -> Path:
    """The workbook the project's own `/xlsx` step built. That step is what puts this substrate in the
    run, so its output is what gets graded. The oss tool writes rulebook.xlsx; Effortless's
    rulebook-to-xlsx writes the -o name, else <slug of the rulebook's Name>.xlsx (its Program.cs
    OutputFileName), so job-search-rag's is job-search-rag.xlsx. The copy next to this script belongs to
    whichever project's injector ran here last, which is how star-trek was graded against
    customer-fullname's workbook (2026-11-26; scripts/tests/test_xlsx_substrate_reads_project_workbook.py)."""
    domain_dir = os.environ.get("ERB_DOMAIN_DIR")
    if not domain_dir:
        raise SystemExit(
            "ERB_DOMAIN_DIR is not set. xlsx/take-test.py must be invoked by the "
            "orchestrator with ERB_DOMAIN_DIR pointing at the project being graded.")
    xlsx_dir = Path(domain_dir) / "xlsx"
    path = xlsx_dir / workbook_name(Path(domain_dir), xlsx_dir)
    if not path.is_file():
        raise SystemExit(
            f"{path} does not exist. Run 'effortless build' in {domain_dir}: its "
            f"/xlsx step writes that workbook.")
    return path


def workbook_name(domain_dir: Path, xlsx_dir: Path) -> str:
    import shlex
    try:
        steps = json.loads((domain_dir / "effortless.json").read_text()).get("ProjectTranspilers", [])
    except (OSError, ValueError):
        return "rulebook.xlsx"
    step = next((t for t in steps if t.get("RelativePath") == "/xlsx"), None)
    if not step or "oss-rulebook-to-xlsx" in (step.get("Name", "") + step.get("CommandLine", "")):
        return "rulebook.xlsx"
    args = shlex.split(step.get("CommandLine", ""))
    def arg(flag):
        return args[args.index(flag) + 1] if flag in args and args.index(flag) + 1 < len(args) else None
    if arg("-o"):
        return Path(arg("-o")).name
    try:
        rulebook = json.loads((xlsx_dir / arg("-i")).read_text())
        name = rulebook.get("model_name") or rulebook.get("Name")
    except (OSError, ValueError, TypeError):
        name = None
    slug = re.sub(r"[^a-z0-9]+", "-", (name or "").lower()).strip("-")
    return f"{slug}.xlsx" if slug else "output.xlsx"


def main():
    script_dir = Path(__file__).parent
    xlsx_path = workbook_path()
    print(f"Workbook: {xlsx_path}")

    run_multi_entity(script_dir, xlsx_path)


if __name__ == "__main__":
    main()
