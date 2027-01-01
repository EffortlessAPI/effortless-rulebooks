#!/usr/bin/env python3
"""
OWL Execution Substrate - Formula-to-SHACL Compiler

This compiler:
1. Reads the rulebook (schema + formulas + data)
2. Generates ontology.owl (TBox - classes and properties)
3. Generates individuals.ttl (ABox - data instances)
4. Generates rules.shacl.ttl (SHACL-SPARQL rules from formulas)

The rulebook is the source of truth. OWL/SHACL is derived, not authored.
This script is 100% domain-agnostic - all field names come from the rulebook.
"""

import os
import sys
import re
from pathlib import Path
from dataclasses import dataclass
from typing import List, Dict, Any, Optional, Union
from enum import Enum, auto

# Add this bundle's root to path for shared imports. In the published
# rulebook-to-owl tool, inject-into-owl.py sits at workload/python/ with its sole
# project dependency vendored alongside as workload/python/orchestration/shared.py
# (a verbatim copy from the effortless-rulebooks repo). In the source repo the
# script lived three levels under the repo root; here it's one — so resolve the
# package dir relative to THIS file, never a fixed number of parents.
sys.path.insert(0, str(Path(__file__).resolve().parent))

from orchestration.shared import load_rulebook, handle_clean_arg, get_rulebook_path
# The TEXT(value, format) format checker every substrate shares; formula_parser.py
# is vendored identical from rulebook-to-python (only these two names are used).
from orchestration.formula_parser import parse_text_format, ErbTextFormatError, normalize_multi_choice


# =============================================================================
# OPTIONAL PINNED CLOCK (demo_now)
# -----------------------------------------------------------------------------
# Time-dependent formulas — NOW() / TODAY() — are non-deterministic against a
# frozen answer key: rulebook-to-postgres renders them as CURRENT_TIMESTAMP /
# CURRENT_DATE, so the gold captures the wall-clock at freeze time and no
# substrate (not even Postgres re-run) reproduces it later.
#
# When ERB_DEMO_NOW is set (e.g. "2026-06-21T00:00:00Z" or "2026-06-21"), this
# tool emits that FIXED instant for NOW()/TODAY() instead of the live clock, so
# OWL reproduces a gold that was frozen with the SAME pin (the Postgres oracle's
# demo_now() set to the same value). It is OPTIONAL and OFF by default — unset,
# behavior is the live clock, exactly as before.
def _parse_demo_now():
    raw = (os.environ.get("ERB_DEMO_NOW") or "").strip()
    if not raw:
        return None, None
    s = raw.replace('"', '').replace("'", '')
    # date-only -> midnight UTC dateTime; date stays the date part.
    m_date = re.match(r'^(\d{4}-\d{2}-\d{2})$', s)
    if m_date:
        return f'{s}T00:00:00Z', s
    # full timestamp -> normalize a space separator to 'T' for xsd:dateTime; the
    # xsd:date part is the leading YYYY-MM-DD.
    iso = re.sub(r'^(\d{4}-\d{2}-\d{2})\s+', r'\1T', s)
    date_part = iso[:10]
    return iso, date_part


DEMO_NOW_DATETIME, DEMO_NOW_DATE = _parse_demo_now()

# The ERB build parameters (docs/ERB-BUILD-PARAMETERS.md) this ontology is
# generated under, forwarded by the .NET hub as ERB_BUILD_PARAM_*. They are
# baked into the artifacts: every datetime literal is normalized to
# erbTimezone (so YEAR/MONTH/DAY and STR() act in that zone), DATETIME_DIFF
# and CONCAT compile per erbDateDiff / erbDateTimeText, and every predicate
# operand is COALESCE'd per erbBlankLogic.
from orchestration.erb_build_parameters import resolve_from_env  # noqa: E402
ERB_PARAMS = resolve_from_env()
COERCE_BLANKS = ERB_PARAMS['erbBlankLogic'] == 'coerce'
CALENDAR_DIFF = ERB_PARAMS['erbDateDiff'] == 'calendar'
ISO_DATETIME_TEXT = ERB_PARAMS['erbDateTimeText'] == 'iso8601'


def _erb_zone():
    import datetime as _dt
    name = ERB_PARAMS['erbTimezone']
    if name == 'UTC':
        return _dt.timezone.utc
    import zoneinfo
    try:
        return zoneinfo.ZoneInfo(name)
    except Exception as exc:
        raise SystemExit(f"erbTimezone={name!r} cannot be resolved on this machine ({exc}); install tzdata or use UTC")


ERB_ZONE = _erb_zone()


def normalize_datetime_text(text: str) -> str:
    """An ISO-8601 datetime rendered in erbTimezone with an explicit offset
    (2026-04-03T14:00:00+00:00), so the xsd:dateTime literal's lexical form —
    what YEAR/MONTH/DAY read and what STR() renders inside CONCAT — is already
    the contract's erbDateTimeText=iso8601 form. A value with no offset is
    taken to be in erbTimezone."""
    import datetime as _dt
    s = text.strip()
    iso = re.sub(r'^(\d{4}-\d{2}-\d{2})\s+', r'\1T', s).replace('Z', '+00:00')
    dt = _dt.datetime.fromisoformat(iso)
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=ERB_ZONE)
    dt = dt.astimezone(ERB_ZONE)
    out = dt.strftime('%Y-%m-%dT%H:%M:%S')
    if dt.microsecond:
        out += ('.%06d' % dt.microsecond).rstrip('0')
    offset = int(dt.utcoffset().total_seconds() // 60)
    sign = '-' if offset < 0 else '+'
    hours, minutes = divmod(abs(offset), 60)
    return f'{out}{sign}{hours:02d}:{minutes:02d}'


def coerce_bool(sparql: str) -> str:
    """A predicate operand under erbBlankLogic=coerce: an unbound or erroring
    operand reads as false, so AND/OR/NOT/IF always have a verdict."""
    if not COERCE_BLANKS:
        return sparql
    if sparql in ('true', 'false'):
        return sparql
    return f'COALESCE({sparql}, false)'


# =============================================================================
# NAMES
# =============================================================================
#
# Every class, property and individual is named by the rulebook: its own
# ontology IRI and prefix (__meta__), the vocabularies it reuses
# (OntologyProfiles), and the terms its tables and fields are mapped to
# (SemanticMappings). owl_names.py reads those and holds the result; nothing in
# this file builds an IRI by hand. A rulebook that declares none of it gets a
# namespace of its own derived from its name, never another project's.
from owl_names import Names, ERB_NS, ERB_PREFIX  # noqa: E402

NAMES: Optional[Names] = None


def configure_names(rulebook: Dict[str, Any]) -> None:
    """Read the rulebook's names once, before anything is generated."""
    global NAMES
    NAMES = Names(rulebook, get_rulebook_path().stem.replace('-rulebook', ''))


def cls(table: str) -> str:
    """The class of a table's rows, as written in Turtle and SPARQL."""
    return NAMES.cls(table)


def prop(table: str, field: str) -> str:
    """The property of a table's field, as written in Turtle and SPARQL."""
    return NAMES.prop(table, field)


def _local_name(term: str) -> str:
    """The part of a written term after its prefix or namespace (for a label)."""
    return re.split(r'[:#/]', term.strip('<>'))[-1]


def _with_turtle_prefixes(lines: List[str]) -> str:
    """A Turtle document: the @prefix lines its body uses, then the body."""
    body = '\n'.join(lines)
    return '\n'.join(NAMES.turtle_prefixes(body) + ['', body])


# =============================================================================
# DATA TYPES
# =============================================================================

class DataType(Enum):
    BOOL = auto()
    INT = auto()
    STRING = auto()


# =============================================================================
# EXPRESSION NODE TYPES (reused from binary substrate pattern)
# =============================================================================

@dataclass
class ExprNode:
    """Base class for expression nodes"""
    pass


@dataclass
class LiteralBool(ExprNode):
    value: bool


@dataclass
class LiteralInt(ExprNode):
    value: int


@dataclass
class LiteralString(ExprNode):
    value: str


@dataclass
class FieldRef(ExprNode):
    name: str  # Field name without {{ }}


@dataclass
class BinaryOp(ExprNode):
    op: str  # '=', '<>', '<', '<=', '>', '>='
    left: ExprNode
    right: ExprNode


@dataclass
class UnaryOp(ExprNode):
    op: str  # 'NOT'
    operand: ExprNode


@dataclass
class FuncCall(ExprNode):
    name: str  # 'AND', 'OR', 'IF', 'LOWER', 'FIND'
    args: List[ExprNode]


@dataclass
class Concat(ExprNode):
    parts: List[ExprNode]


@dataclass
class Arith(ExprNode):
    op: str  # '+', '-', '*', '/'
    left: ExprNode
    right: ExprNode


@dataclass
class Neg(ExprNode):
    operand: ExprNode


@dataclass
class QualifiedRef(ExprNode):
    """A table-qualified column reference, e.g. Roles!{{RoleId}}.

    Appears only inside INDEX(...) / MATCH(...) / COUNTIFS(...) argument
    positions, where it names a COLUMN of another table (the join target),
    not a value on the current row. The lookup/aggregation rule generators
    consume these directly; they never reach the scalar SPARQL compiler."""
    table: str
    column: str


# =============================================================================
# LEXER
# =============================================================================

class TokenType(Enum):
    STRING = auto()
    NUMBER = auto()
    FIELD_REF = auto()
    FUNC_NAME = auto()
    LPAREN = auto()
    RPAREN = auto()
    COMMA = auto()
    AMPERSAND = auto()
    EQUALS = auto()
    NOT_EQUALS = auto()
    LT = auto()
    LE = auto()
    GT = auto()
    GE = auto()
    PLUS = auto()
    MINUS = auto()
    STAR = auto()
    SLASH = auto()
    BANG = auto()  # table-qualifier separator: Roles!{{RoleId}}
    LBRACKET = auto()  # LOOKUP column ref: TreatmentRankings[Study]
    RBRACKET = auto()
    EOF = auto()


@dataclass
class Token:
    type: TokenType
    value: Any
    pos: int


def tokenize(formula: str) -> List[Token]:
    """Tokenize an Excel-dialect formula."""
    tokens = []

    # Remove leading = if present
    if formula.startswith('='):
        formula = formula[1:]

    i = 0
    while i < len(formula):
        c = formula[i]

        # Skip whitespace
        if c in ' \t\n\r':
            i += 1
            continue

        # String literal — both double (") and single (') quotes delimit a
        # string, matching the Excel/Airtable dialect. Single quotes appear in
        # unit args like DATETIME_DIFF(..., 'hours') / DATEADD(..., 'days').
        if c == '"' or c == "'":
            quote = c
            j = i + 1
            while j < len(formula) and formula[j] != quote:
                if formula[j] == '\\':
                    j += 2
                else:
                    j += 1
            if j >= len(formula):
                raise SyntaxError(f"Unterminated string at position {i}")
            value = formula[i+1:j]
            tokens.append(Token(TokenType.STRING, value, i))
            i = j + 1
            continue

        # Field reference {{Name}}
        if formula[i:i+2] == '{{':
            j = formula.find('}}', i)
            if j == -1:
                raise SyntaxError(f"Unterminated field reference at position {i}")
            field_name = formula[i+2:j]
            tokens.append(Token(TokenType.FIELD_REF, field_name, i))
            i = j + 2
            continue

        # Number — integer or decimal. We do NOT fold a leading '-' into the
        # literal here: '-' is tokenized as MINUS and the parser builds unary
        # negation, so 'a - 1' lexes as three tokens, not 'a' '(-1)'.
        if c.isdigit():
            j = i
            while j < len(formula) and formula[j].isdigit():
                j += 1
            # Optional decimal part (e.g. durations / month math).
            if j < len(formula) and formula[j] == '.' and j + 1 < len(formula) and formula[j+1].isdigit():
                j += 1
                while j < len(formula) and formula[j].isdigit():
                    j += 1
                value = float(formula[i:j])
            else:
                value = int(formula[i:j])
            tokens.append(Token(TokenType.NUMBER, value, i))
            i = j
            continue

        # Operators
        if formula[i:i+2] == '<>':
            tokens.append(Token(TokenType.NOT_EQUALS, '<>', i))
            i += 2
            continue
        if formula[i:i+2] == '<=':
            tokens.append(Token(TokenType.LE, '<=', i))
            i += 2
            continue
        if formula[i:i+2] == '>=':
            tokens.append(Token(TokenType.GE, '>=', i))
            i += 2
            continue
        if c == '<':
            tokens.append(Token(TokenType.LT, '<', i))
            i += 1
            continue
        if c == '>':
            tokens.append(Token(TokenType.GT, '>', i))
            i += 1
            continue
        if c == '=':
            tokens.append(Token(TokenType.EQUALS, '=', i))
            i += 1
            continue
        if c == '&':
            tokens.append(Token(TokenType.AMPERSAND, '&', i))
            i += 1
            continue
        if c == '(':
            tokens.append(Token(TokenType.LPAREN, '(', i))
            i += 1
            continue
        if c == ')':
            tokens.append(Token(TokenType.RPAREN, ')', i))
            i += 1
            continue
        if c == ',':
            tokens.append(Token(TokenType.COMMA, ',', i))
            i += 1
            continue
        if c == '+':
            tokens.append(Token(TokenType.PLUS, '+', i))
            i += 1
            continue
        if c == '-':
            tokens.append(Token(TokenType.MINUS, '-', i))
            i += 1
            continue
        if c == '*':
            tokens.append(Token(TokenType.STAR, '*', i))
            i += 1
            continue
        if c == '/':
            tokens.append(Token(TokenType.SLASH, '/', i))
            i += 1
            continue
        if c == '!':
            tokens.append(Token(TokenType.BANG, '!', i))
            i += 1
            continue
        if c == '[':
            tokens.append(Token(TokenType.LBRACKET, '[', i))
            i += 1
            continue
        if c == ']':
            tokens.append(Token(TokenType.RBRACKET, ']', i))
            i += 1
            continue

        # Function names / identifiers. We keep the ORIGINAL-CASE text as the
        # token value; the parser upper-cases when matching function names but
        # preserves case for table qualifiers (Roles!, WorkflowSteps!), whose
        # case is load-bearing (it must match the rulebook table name exactly).
        if c.isalpha() or c == '_':
            j = i
            while j < len(formula) and (formula[j].isalnum() or formula[j] == '_'):
                j += 1
            name = formula[i:j]
            tokens.append(Token(TokenType.FUNC_NAME, name, i))
            i = j
            continue

        raise SyntaxError(f"Unexpected character '{c}' at position {i}")

    tokens.append(Token(TokenType.EOF, None, len(formula)))
    return tokens


# =============================================================================
# PARSER
# =============================================================================

class Parser:
    """Recursive descent parser for Excel-dialect formulas."""

    def __init__(self, tokens: List[Token]):
        self.tokens = tokens
        self.pos = 0

    def current(self) -> Token:
        return self.tokens[self.pos]

    def consume(self, expected: TokenType = None) -> Token:
        tok = self.current()
        if expected and tok.type != expected:
            raise SyntaxError(f"Expected {expected}, got {tok.type} at position {tok.pos}")
        self.pos += 1
        return tok

    def parse(self) -> ExprNode:
        result = self.parse_concat()
        if self.current().type != TokenType.EOF:
            raise SyntaxError(f"Unexpected token {self.current()} after expression")
        return result

    def parse_concat(self) -> ExprNode:
        left = self.parse_comparison()
        parts = [left]
        while self.current().type == TokenType.AMPERSAND:
            self.consume(TokenType.AMPERSAND)
            right = self.parse_comparison()
            parts.append(right)
        if len(parts) == 1:
            return parts[0]
        return Concat(parts=parts)

    def parse_comparison(self) -> ExprNode:
        left = self.parse_additive()
        op_map = {
            TokenType.EQUALS: '=',
            TokenType.NOT_EQUALS: '<>',
            TokenType.LT: '<',
            TokenType.LE: '<=',
            TokenType.GT: '>',
            TokenType.GE: '>=',
        }
        if self.current().type in op_map:
            op = op_map[self.current().type]
            self.consume()
            right = self.parse_additive()
            return BinaryOp(op=op, left=left, right=right)
        return left

    def parse_additive(self) -> ExprNode:
        left = self.parse_multiplicative()
        while self.current().type in (TokenType.PLUS, TokenType.MINUS):
            op = '+' if self.current().type == TokenType.PLUS else '-'
            self.consume()
            right = self.parse_multiplicative()
            left = Arith(op=op, left=left, right=right)
        return left

    def parse_multiplicative(self) -> ExprNode:
        left = self.parse_unary()
        while self.current().type in (TokenType.STAR, TokenType.SLASH):
            op = '*' if self.current().type == TokenType.STAR else '/'
            self.consume()
            right = self.parse_unary()
            left = Arith(op=op, left=left, right=right)
        return left

    def parse_unary(self) -> ExprNode:
        if self.current().type == TokenType.MINUS:
            self.consume()
            return Neg(operand=self.parse_unary())
        return self.parse_primary()

    def parse_primary(self) -> ExprNode:
        tok = self.current()

        if tok.type == TokenType.STRING:
            self.consume()
            return LiteralString(value=tok.value)

        if tok.type == TokenType.NUMBER:
            self.consume()
            return LiteralInt(value=tok.value)

        if tok.type == TokenType.FIELD_REF:
            self.consume()
            return FieldRef(name=tok.value)

        if tok.type == TokenType.FUNC_NAME:
            raw_name = tok.value  # original case (table names are case-sensitive)
            name = tok.value.upper()

            # Table[Column] — LOOKUP/XLOOKUP column reference (Airtable bracket syntax)
            if self.tokens[self.pos + 1].type == TokenType.LBRACKET:
                self.consume(TokenType.FUNC_NAME)
                self.consume(TokenType.LBRACKET)
                col_tok = self.consume(TokenType.FUNC_NAME)
                self.consume(TokenType.RBRACKET)
                return QualifiedRef(table=raw_name, column=col_tok.value)

            # Table-qualified column reference: Table!{{Column}}
            if self.tokens[self.pos + 1].type == TokenType.BANG:
                self.consume(TokenType.FUNC_NAME)
                self.consume(TokenType.BANG)
                field_tok = self.consume(TokenType.FIELD_REF)
                return QualifiedRef(table=raw_name, column=field_tok.value)

            self.consume()

            if name == 'TRUE':
                if self.current().type == TokenType.LPAREN:
                    self.consume(TokenType.LPAREN)
                    self.consume(TokenType.RPAREN)
                return LiteralBool(value=True)

            if name == 'FALSE':
                if self.current().type == TokenType.LPAREN:
                    self.consume(TokenType.LPAREN)
                    self.consume(TokenType.RPAREN)
                return LiteralBool(value=False)

            self.consume(TokenType.LPAREN)
            args = []
            if self.current().type != TokenType.RPAREN:
                args.append(self.parse_concat())
                while self.current().type == TokenType.COMMA:
                    self.consume(TokenType.COMMA)
                    args.append(self.parse_concat())
            self.consume(TokenType.RPAREN)

            if name == 'NOT' and len(args) == 1:
                return UnaryOp(op='NOT', operand=args[0])

            return FuncCall(name=name, args=args)

        if tok.type == TokenType.LPAREN:
            self.consume(TokenType.LPAREN)
            expr = self.parse_concat()
            self.consume(TokenType.RPAREN)
            return expr

        raise SyntaxError(f"Unexpected token {tok.type} at position {tok.pos}")


def parse_formula(formula_text: str) -> ExprNode:
    """Parse an Excel-dialect formula into an expression tree. CASE (searched and
    simple), IFS and CHOOSE are rewritten to IF and SWITCH first, by the shared
    parser's normalize_multi_choice."""
    tokens = tokenize(normalize_multi_choice(formula_text))
    parser = Parser(tokens)
    return parser.parse()


# =============================================================================
# SPARQL EXPRESSION COMPILER
# =============================================================================

def field_to_sparql_var(field_name: str) -> str:
    """Convert field name to SPARQL variable (snake_case)."""
    # Convert CamelCase to snake_case
    s1 = re.sub('(.)([A-Z][a-z]+)', r'\1_\2', field_name)
    return '?' + re.sub('([a-z0-9])([A-Z])', r'\1_\2', s1).lower()


def _rule_string(s: str) -> str:
    """A SPARQL string literal of `s` as it must be written inside a rule: the
    rules sit in a Turtle long string (sh:construct \"\"\"...\"\"\"), which
    unescapes backslashes once before SPARQL sees them, so they are doubled for
    SPARQL and then again for Turtle (as _TEXT_WS is)."""
    return '"' + escape_sparql_string(s).replace('\\', '\\\\') + '"'


# SUBSTITUTE's plain text inside SPARQL REPLACE: the regex metacharacters of
# the old text, and the backslashes of the new text, each escaped with a
# backslash (by Python re at compile time, by REPLACE itself at run time).
_REGEX_META = r'([.^$*+?()\[\]{}|\\])'
_ESCAPE_GROUP = r'\\\1'          # Python re replacement: backslash + group 1
_ESCAPE_GROUP_SPARQL = r'\\$1'    # SPARQL REPLACE replacement: backslash + group 1
_BACKSLASH_RE = r'\\'             # a regex matching one backslash


def escape_sparql_string(s: str) -> str:
    """Escape a string for SPARQL."""
    return s.replace('\\', '\\\\').replace('"', '\\"').replace("'", "\\'")


# Every individual carries its primary key VERBATIM on this datatype property.
# The IRI local name is a *slug* of the key (slugify_iri_local turns '|', ' ' and
# other IRI-unsafe characters into '-'), so anything that must render a
# relationship's TEXT — a Name concatenation, a comparison to a string literal —
# reads the target's __key instead of un-slugging the IRI, which is lossy. That is
# exactly what Postgres does: an FK column holds the key text; the join is derived.
KEY_PROP = f'{ERB_PREFIX}:key'
# A binding named '<Field>@key' in field_bindings asks the emitter for the target's
# __key of the relationship field <Field>, bound to the paired variable.
KEY_BINDING_SUFFIX = '@key'


def _key_binding(node: 'FieldRef', var: str, field_bindings: Dict[str, str]) -> str:
    """Register (and return the variable of) the __key of a field's target."""
    key_var = f'{var}__key'
    field_bindings[node.name + KEY_BINDING_SUFFIX] = key_var
    return key_var


def _local_text(v: str) -> str:
    """Null-safe TEXT of a value: an IRI's local name, a literal's lexical form,
    "" when unbound. Only an actual IRI is prefix-stripped — a plain string that
    happens to contain '#' or '/' (an IRI stored as text, a path) is left whole."""
    return f'COALESCE(IF(isIRI({v}), REPLACE(STR({v}), "^.*[#/]", ""), STR({v})), "")'


def _key_text(node: ExprNode, var: str, field_bindings: Dict[str, str]) -> str:
    """Text of a field for comparison: the target's verbatim __key when the value
    is a relationship edge, else its null-safe local text."""
    if isinstance(node, FieldRef):
        key_var = _key_binding(node, var, field_bindings)
        return f'COALESCE({key_var}, {_local_text(var)})'
    return _local_text(var)


def _text_part(part: ExprNode, c: str, field_bindings: Dict[str, str],
               field_types: Optional[Dict[str, str]]) -> str:
    """Render one non-literal CONCAT / `&` part as text.

    An IRI part (an FK ref / lookup-of-FK) becomes the raw key text Postgres
    concatenates for an FK — the target's verbatim __key when it is a direct
    relationship of this row, else the IRI's trailing local name; any literal
    becomes its lexical string. A datetime literal is stored normalized to
    erbTimezone in the iso8601 lexical form, so STR() renders
    erbDateTimeText=iso8601 — except that the reasoner re-serializes a UTC literal
    with a trailing Z, which the contract spells +00:00. Under erbBlankLogic=coerce
    a blank part is "", so the concatenation still produces a value (SPARQL CONCAT
    of an unbound part is unbound, which would drop the whole field)."""
    if isinstance(part, FuncCall) and part.name == 'TEXT' and len(part.args) == 2:
        # Already text (compile_text); kept shallow — the SPARQL parser's recursion
        # depth is the limit on how deeply a rule can nest.
        return f'COALESCE({c}, "")' if COERCE_BLANKS else c
    rendered = f'IF(isIRI({c}), REPLACE(STR({c}), "^.*[#/]", ""), STR({c}))'
    if isinstance(part, FieldRef):
        key_var = _key_binding(part, c, field_bindings)
        rendered = f'COALESCE({key_var}, {rendered})'
        if (field_types or {}).get(part.name) in ('datetime', 'timestamp'):
            rendered = f'REPLACE({rendered}, "Z$", "+00:00")'
            if not ISO_DATETIME_TEXT:
                rendered = (f'REPLACE(REPLACE({rendered}, "T", " "), '
                            f'"([+-][0-9][0-9]):00$", "$1")')
    if COERCE_BLANKS:
        rendered = f'COALESCE({rendered}, "")'
    return rendered


def local_field_triples(table: str, field_bindings: Dict[str, str], indent: str = '    ') -> List[str]:
    """The OPTIONAL triples that bind this row's fields for a compiled expression.

    A '<Field>@key' binding is emitted NESTED inside its field's OPTIONAL
    (`OPTIONAL { $this :f ?f . OPTIONAL { ?f :__key ?f__key } }`): a top-level
    `OPTIONAL { ?f :__key ?k }` with ?f unbound would match every individual's
    key and multiply the row's solutions."""
    keyed = {n[:-len(KEY_BINDING_SUFFIX)]: v for n, v in field_bindings.items()
             if n.endswith(KEY_BINDING_SUFFIX)}
    lines = []
    for name, var in sorted(field_bindings.items()):
        if name.endswith(KEY_BINDING_SUFFIX):
            base = name[:-len(KEY_BINDING_SUFFIX)]
            if base in field_bindings:
                continue  # emitted with its base field below
            base_var = field_to_sparql_var(base)
            lines.append(f'{indent}OPTIONAL {{ $this {prop(table, base)} {base_var} . '
                         f'OPTIONAL {{ {base_var} {KEY_PROP} {var} . }} }}')
            continue
        prop_uri = prop(table, name)
        if name in keyed:
            lines.append(f'{indent}OPTIONAL {{ $this {prop_uri} {var} . '
                         f'OPTIONAL {{ {var} {KEY_PROP} {keyed[name]} . }} }}')
        else:
            lines.append(f'{indent}OPTIONAL {{ $this {prop_uri} {var} . }}')
    return lines


def _is_blank_comparison(field_name: str, op: str, field_types: Optional[Dict[str, str]]) -> Optional[str]:
    """Return a SPARQL blank-check when a field is compared to \"\".

    Booleans cannot use STR(x)=\"\" — STR(false) is \"false\", not blank — and an
    unbound boolean must read as blank without leaving a stale \"\" triple that
    blocks fixpoint convergence. For boolean fields, blank means !BOUND(var).
    """
    if not field_types or field_types.get(field_name) != 'boolean':
        return None
    var = field_to_sparql_var(field_name)
    if op == '=':
        return f'(!BOUND({var}))'
    if op == '<>':
        return f'(BOUND({var}))'
    return None


def _double_literal(value: float) -> str:
    """A SPARQL xsd:double literal: a number is one only when it has an exponent."""
    text = repr(float(value))
    return text if 'e' in text or 'E' in text else text + 'e0'


def _quotient(left: str, right: str) -> str:
    """left / right, as an xsd:double.

    A quotient of two xsd:decimals is a decimal with as many digits as the engine
    keeps (18 in Oxigraph, 24 in Jena, 28 in rdflib), and an engine with fixed
    precision REFUSES the next product instead of rounding it: in Oxigraph
    (1.0 / 3.0) * 0.1 is an error, so a field multiplying a ratio came out blank.
    A double never does that, is the same in every engine, and is what the
    reference runtime computes in. A divisor of 0 is asked about first: two
    decimals divided by 0 are an error, but a double divided by 0 is INF or NaN,
    which an app cannot read as JSON. The unbound variable is an error, so the
    quotient is blank."""
    return f'IF(({right}) = 0, ?erb__no_quotient, xsd:double({left} / {right}))'


def _jdn_sparql(d: str) -> str:
    """Julian Day Number of a date/dateTime from YEAR/MONTH/DAY with FLOOR
    arithmetic — rdflib's xsd:integer() returns UNDEF on a decimal, but FLOOR works."""
    a = f'FLOOR((14 - MONTH({d})) / 12)'
    y = f'(YEAR({d}) + 4800 - {a})'
    m = f'(MONTH({d}) + 12 * {a} - 3)'
    return (f'(DAY({d}) + FLOOR((153 * {m} + 2) / 5) + 365 * {y} '
            f'+ FLOOR({y} / 4) - FLOOR({y} / 100) '
            f'+ FLOOR({y} / 400) - 32045)')


_DATE_FUNCS = {'TODAY', 'NOW', 'DATE', 'DATEVALUE', 'DATEADD'}


def _is_date_expr(node: ExprNode, field_types: Optional[Dict[str, str]]) -> bool:
    """True when an expression is a date or datetime: a field declared so, a
    date function, or a date shifted by a number of days."""
    if isinstance(node, FieldRef):
        return (field_types or {}).get(node.name, '').lower() in ('date', 'datetime', 'timestamp')
    if isinstance(node, FuncCall):
        return node.name in _DATE_FUNCS
    if isinstance(node, Arith) and node.op in ('+', '-'):
        left, right = _is_date_expr(node.left, field_types), _is_date_expr(node.right, field_types)
        return (left and not right) or (right and not left and node.op == '+')
    return False


def _date_plus_days(date: str, days: str) -> str:
    """The xsd:date `days` (rounded to whole days; blank is 0) after the calendar
    date of `date`. The date part is the literal's own (already in erbTimezone)."""
    n = f'ROUND(xsd:decimal(COALESCE({days}, 0)))'
    duration = (f'STRDT(CONCAT(IF({n} < 0, "-", ""), "P", STR(ABS({n})), "D"), '
                f'xsd:dayTimeDuration)')
    return f'(STRDT(SUBSTR(STR({date}), 1, 10), xsd:date) + {duration})'


def _trunc_sparql(q: str) -> str:
    """A number cut toward zero (Excel's DATE parts, Postgres trunc())."""
    return f'IF(({q}) >= 0, FLOOR({q}), CEIL({q}))'


def _date_sparql(year: str, month: str, day: str) -> str:
    """DATE(year, month, day) as Excel and Postgres make it (docs/ERB-BUILD-PARAMETERS.md):
    the parts cut toward zero, a month outside 1-12 rolls into the year, a day outside
    the month rolls through the calendar (DATE(2024, 13, 1) = 2025-01-01,
    DATE(2024, 3, 0) = 2024-02-29). The first of the rolled month is written as text,
    then (1 - day) days are taken off it as a duration. It is a subtraction on purpose:
    pyoxigraph 0.5.13 answers no value for some date + duration whose parts it folds
    as constants (DATE(1999, 25, 31) did), and answers every such subtraction.
    A blank or non-number part is an error in the arithmetic, so the value is unbound:
    blank."""
    months = f'({_trunc_sparql(year)} * 12 + {_trunc_sparql(month)} - 1)'
    y = f'FLOOR({months} / 12)'
    m = f'({months} - 12 * {y} + 1)'
    first = (f'STRDT(CONCAT(SUBSTR(STR(xsd:integer(10000 + {y})), 2), "-", '
             f'SUBSTR(STR(xsd:integer(100 + {m})), 2), "-01"), xsd:date)')
    back = f'(1 - {_trunc_sparql(day)})'
    duration = (f'STRDT(CONCAT(IF({back} < 0, "-", ""), "P", STR(xsd:integer(ABS({back}))), "D"), '
                f'xsd:dayTimeDuration)')
    return f'({first} - {duration})'


def compile_to_sparql(expr: ExprNode, field_bindings: Dict[str, str] = None,
                       field_types: Optional[Dict[str, str]] = None) -> str:
    """Compile an expression node to a SPARQL expression."""
    if field_bindings is None:
        field_bindings = {}

    if isinstance(expr, LiteralBool):
        return 'true' if expr.value else 'false'

    if isinstance(expr, LiteralInt):
        return str(expr.value)

    if isinstance(expr, LiteralString):
        escaped = escape_sparql_string(expr.value)
        return f'"{escaped}"'

    if isinstance(expr, FieldRef):
        var_name = field_to_sparql_var(expr.name)
        field_bindings[expr.name] = var_name
        return var_name

    if isinstance(expr, UnaryOp):
        if expr.op == 'NOT':
            operand = compile_to_sparql(expr.operand, field_bindings, field_types)
            return f'(!({coerce_bool(operand)}))'
        raise ValueError(f"Unknown unary op: {expr.op}")

    if isinstance(expr, BinaryOp):
        # Normalize `BLANK()` operands to the empty-string literal so a comparison
        # like `{{Series}} = BLANK()` (StarTrek Ratings: "is this an episode rating
        # rather than a series rating?") is treated as a blank-check. As a bare
        # FuncCall, BLANK() bypassed the field-vs-string null-safe path below, so an
        # UNBOUND relationship FK voided the whole IF and the field read None.
        if isinstance(expr.left, FuncCall) and expr.left.name == 'BLANK':
            expr = BinaryOp(op=expr.op, left=LiteralString(value=''), right=expr.right)
        if isinstance(expr.right, FuncCall) and expr.right.name == 'BLANK':
            expr = BinaryOp(op=expr.op, left=expr.left, right=LiteralString(value=''))
        if (expr.op in ('=', '<>') and isinstance(expr.left, FieldRef)
                and isinstance(expr.right, LiteralString) and expr.right.value == ''):
            blank = _is_blank_comparison(expr.left.name, expr.op, field_types)
            if blank is not None:
                return blank
        if (expr.op in ('=', '<>') and isinstance(expr.right, FieldRef)
                and isinstance(expr.left, LiteralString) and expr.left.value == ''):
            blank = _is_blank_comparison(expr.right.name, '<>' if expr.op == '=' else '=', field_types)
            if blank is not None:
                return blank

        left = compile_to_sparql(expr.left, field_bindings, field_types)
        right = compile_to_sparql(expr.right, field_bindings, field_types)
        op_map = {'=': '=', '<>': '!=', '<': '<', '<=': '<=', '>': '>', '>=': '>='}
        sparql_op = op_map.get(expr.op, '=')

        # IRI-vs-string equality fix.
        #
        # A FieldRef can resolve to an IRI rather than a string literal: a
        # relationship FK, or a lookup that copies an FK (e.g. OwningDepartment =
        # INDEX(Roles!{{OwnedBy}}, ...), where OwnedBy is an owl:ObjectProperty,
        # so the looked-up value is effortless-ntwf:ntwf-engineering, an IRI — not the string
        # "ntwf-engineering"). A rulebook formula like
        #     ={{OwningDepartment}} = "ntwf-engineering"
        # then compiles to (?owning_department = "ntwf-engineering"), which in
        # SPARQL compares an IRI to a plain literal and is ALWAYS false — the bug
        # that left isEngineeringOwned/isLegalOwned (and their COUNTIFS rollups)
        # wrong while Postgres, comparing the FK's text column, got them right.
        #
        # Fix: when a field is compared for (in)equality against a STRING LITERAL,
        # compare on the field value's LOCAL NAME. REPLACE(STR(x), "^.*#", "") is
        # the right idiom because it is a NO-OP for a plain string literal (STR is
        # identity, no '#' to strip) and strips the namespace for an IRI — so it
        # is safe whether the field turns out to be IRI- or string-valued, with no
        # need to thread field-type information into this scalar compiler.
        if expr.op in ('=', '<>'):
            left_is_field = isinstance(expr.left, FieldRef)
            right_is_field = isinstance(expr.right, FieldRef)
            left_is_str = isinstance(expr.left, LiteralString)
            right_is_str = isinstance(expr.right, LiteralString)
            # COALESCE(STR(x), "") makes the wrapper NULL-SAFE: an UNBOUND field
            # (an OPTIONAL that matched nothing — e.g. a nullable override column
            # that is null) makes STR(x) raise, which would void the enclosing
            # BIND/IF and leave the result unbound. COALESCE swallows that error
            # and yields "" instead, so a blank-check like `{{Override}} <> ""`
            # correctly reads an absent value as blank (matching Postgres, where
            # the same `<> ""` compiles to `IS NOT NULL`). No effect on a bound
            # field: COALESCE(STR(bound), "") == STR(bound).
            if left_is_field and right_is_str:
                left = _key_text(expr.left, left, field_bindings)
            elif right_is_field and left_is_str:
                right = _key_text(expr.right, right, field_bindings)
            elif left_is_field and right_is_field and all(
                    (field_types or {}).get(side.name) in ('string', 'text') for side in (expr.left, expr.right)):
                # Two TEXT fields, either of which may be a link. A relationship is an IRI in the graph, and a
                # lookup of a key held as text is a literal: compared as they stand they are never equal, so
                # `{{ProjectsVersion}} <> {{ProcedureCurrentVersion}}` was TRUE for the very version the text
                # named (23 values of procedural-knowledge-ontology, 2026-12-02). Both sides are read as a
                # field is read against a string literal: the link's verbatim key, else its text, "" when
                # blank. Number, boolean and date fields are compared as values, below.
                return (f'({_key_text(expr.left, left, field_bindings)} {sparql_op} '
                        f'{_key_text(expr.right, right, field_bindings)})')

        # Ordered comparison (<, <=, >, >=) of a field against a STRING LITERAL.
        #
        # abox_from_json types ISO dates as xsd:date literals so the date-math
        # functions (DATETIME_DIFF etc.) fire. But a formula like
        #     ={{ValidFrom}} <= "2026-03-01"
        # then compares an xsd:date to a PLAIN (xsd:string) literal. SPARQL's
        # ordered operators are undefined across those types, so the comparison
        # is a type error; rdflib does not raise — it falls back to an internal
        # ordering that silently INVERTS some results (the wasActiveAsOfAuditDate
        # bug: david/priya flipped). ISO-8601 dates sort correctly under plain
        # lexical string comparison, so coerce the field side to STR() — the
        # same lexical-compare the Postgres view documents ("ISO dates compare
        # lexically"). A field compared to a NUMBER literal is left numeric.
        elif expr.op in ('<', '<=', '>', '>='):
            if isinstance(expr.left, FieldRef) and isinstance(expr.right, LiteralString):
                left = f'STR({left})'
            elif isinstance(expr.right, FieldRef) and isinstance(expr.left, LiteralString):
                right = f'STR({right})'

        if COERCE_BLANKS:
            # erbBlankLogic=coerce: a blank compares as the other side's zero, so
            # the predicate is true or false, never unbound. Against a number
            # literal the zero is 0, against a boolean false; a string literal is
            # already null-safe through COALESCE(STR(x), "") above. Two fields
            # compare through COALESCE on the comparison itself, resolving the
            # both-blank case explicitly.
            def _zero_for(node):
                if isinstance(node, LiteralInt):
                    return '0'
                if isinstance(node, LiteralBool):
                    return 'false'
                if isinstance(node, FieldRef):
                    declared = (field_types or {}).get(node.name, '')
                    if declared in ('integer', 'int', 'number', 'decimal', 'numeric', 'float', 'double', 'currency', 'percent'):
                        return '0'
                    if declared == 'boolean':
                        return 'false'
                return None
            zero = _zero_for(expr.right) or _zero_for(expr.left)
            if zero is not None:
                if not isinstance(expr.left, (LiteralInt, LiteralBool, LiteralString)):
                    left = f'COALESCE({left}, {zero})'
                if not isinstance(expr.right, (LiteralInt, LiteralBool, LiteralString)):
                    right = f'COALESCE({right}, {zero})'
                return f'({left} {sparql_op} {right})'
            if isinstance(expr.left, LiteralString) or isinstance(expr.right, LiteralString):
                return f'({left} {sparql_op} {right})'
            if isinstance(expr.left, FieldRef) and isinstance(expr.right, FieldRef):
                both_blank = (f'((!BOUND({field_to_sparql_var(expr.left.name)}) || STR({field_to_sparql_var(expr.left.name)}) = "") && '
                              f'(!BOUND({field_to_sparql_var(expr.right.name)}) || STR({field_to_sparql_var(expr.right.name)}) = ""))')
            else:
                both_blank = 'false'
            if sparql_op in ('=', '<=', '>='):
                return f'COALESCE(({left} {sparql_op} {right}), {both_blank})'
            if sparql_op == '!=':
                return f'COALESCE(({left} != {right}), !{both_blank})'
            return f'COALESCE(({left} {sparql_op} {right}), false)'

        return f'({left} {sparql_op} {right})'

    if isinstance(expr, Arith):
        left = compile_to_sparql(expr.left, field_bindings, field_types)
        right = compile_to_sparql(expr.right, field_bindings, field_types)
        # Date arithmetic, as Postgres does it: date - date is the whole days
        # between the two calendar dates; date +/- N and N + date are the date N
        # days on (the time of day dropped, N rounded to whole days).
        if expr.op in ('+', '-'):
            left_date = _is_date_expr(expr.left, field_types)
            right_date = _is_date_expr(expr.right, field_types)
            if left_date and right_date and expr.op == '-':
                return f'({_jdn_sparql(left)} - {_jdn_sparql(right)})'
            if left_date and not right_date:
                return _date_plus_days(left, right if expr.op == '+' else f'(- {right})')
            if right_date and not left_date and expr.op == '+':
                return _date_plus_days(right, left)
        # SPARQL arithmetic operates on numeric literals; the operands here are
        # IF(...,1,0) sub-expressions and integer columns, both numeric.
        # A blank is 0 in + - * / (docs/ERB-BUILD-PARAMETERS.md, erbBlankLogic, "unchanged in both
        # modes"). A blank field is an UNBOUND variable here, and arithmetic on one is an error that
        # voids the whole BIND: {{DepartmentEmployeeCount}} + 1 read blank where every other tool
        # reads 1 (effortless-rulebooks finding cr-27-04, shape 1). So a field operand reads 0 when
        # it is blank. A divisor is left alone: dividing by a blank stays an error (a blank), as
        # dividing by zero is.
        def zero_if_blank(node, compiled):
            return f'COALESCE({compiled}, 0)' if isinstance(node, FieldRef) else compiled
        if expr.op == '/':
            return _quotient(zero_if_blank(expr.left, left), right)
        return f'({zero_if_blank(expr.left, left)} {expr.op} {zero_if_blank(expr.right, right)})'

    if isinstance(expr, Neg):
        operand = compile_to_sparql(expr.operand, field_bindings, field_types)
        return f'(- {operand})'

    if isinstance(expr, QualifiedRef):
        # A table-qualified ref names a column of ANOTHER table. It is only
        # meaningful inside a lookup/aggregation, which are compiled by dedicated
        # generators (compile_lookup_rule / compile_aggregation_rule), never by
        # this scalar path. Reaching here means a qualified ref leaked into a
        # scalar formula — surface it loudly rather than emitting nonsense.
        raise ValueError(
            f"table-qualified reference {expr.table}!{{{{{expr.column}}}}} is only "
            f"valid inside INDEX/MATCH/COUNTIFS, not a scalar expression"
        )

    if isinstance(expr, FuncCall):
        if expr.name == 'AND':
            parts = [coerce_bool(compile_to_sparql(arg, field_bindings, field_types)) for arg in expr.args]
            return '(' + ' && '.join(parts) + ')'

        if expr.name == 'OR':
            parts = [coerce_bool(compile_to_sparql(arg, field_bindings, field_types)) for arg in expr.args]
            return '(' + ' || '.join(parts) + ')'

        if expr.name == 'IF':
            if len(expr.args) < 2:
                raise ValueError("IF requires at least 2 arguments")
            cond = coerce_bool(compile_to_sparql(expr.args[0], field_bindings, field_types))
            then_val = compile_to_sparql(expr.args[1], field_bindings, field_types)
            else_val = compile_to_sparql(expr.args[2], field_bindings, field_types) if len(expr.args) > 2 else '""'
            return f'IF({cond}, {then_val}, {else_val})'

        if expr.name == 'SWITCH':
            # SWITCH(x, p1, r1, ..., [default]); CASE x WHEN ... and CHOOSE arrive
            # here too (the shared parser rewrites them). Each arm is
            # (x)::text = (p)::text as the Postgres CASE; an unbound x or p never
            # matches (COALESCE turns the error into false), and SPARQL's IF
            # evaluates only the branch taken.
            if not expr.args:
                raise ValueError("SWITCH requires at least 1 argument")
            subject = compile_to_sparql(expr.args[0], field_bindings, field_types)
            rest = expr.args[1:]
            code = (compile_to_sparql(rest[-1], field_bindings, field_types)
                    if len(rest) % 2 else '""')
            last = len(rest) - (2 if len(rest) % 2 == 0 else 3)
            for i in range(last, -1, -2):
                pattern = compile_to_sparql(rest[i], field_bindings, field_types)
                result = compile_to_sparql(rest[i + 1], field_bindings, field_types)
                code = f'IF(COALESCE(STR({subject}) = STR({pattern}), false), {result}, {code})'
            return code

        if expr.name == 'NOT':
            if len(expr.args) != 1:
                raise ValueError("NOT requires 1 argument")
            operand = compile_to_sparql(expr.args[0], field_bindings, field_types)
            return f'(!({coerce_bool(operand)}))'

        if expr.name == 'LOWER':
            if len(expr.args) != 1:
                raise ValueError("LOWER requires 1 argument")
            arg = compile_to_sparql(expr.args[0], field_bindings, field_types)
            return f'LCASE({arg})'

        if expr.name == 'ISBLANK':
            # ISBLANK is true when the field is unset OR the empty string. In
            # this substrate a missing field is an unbound OPTIONAL var, and an
            # explicitly-empty FK is the literal "". Cover both.
            if len(expr.args) != 1:
                raise ValueError("ISBLANK requires 1 argument")
            arg = compile_to_sparql(expr.args[0], field_bindings, field_types)
            return f'(!BOUND({arg}) || STR({arg}) = "")'

        if expr.name == 'DATEADD':
            # DATEADD(x, n, unit): (x)::timestamptz + n * INTERVAL '1 unit', as the oracle computes it (and erb_dateadd).
            # Seconds to weeks are an xsd:dayTimeDuration of n times the unit's seconds moving the instant (the zone
            # is fixed, so the wall clock moves the same); months and years an xsd:yearMonthDuration of whole months,
            # which SPARQL adds on the calendar, a day past a month's end landing on its last day. A blank date or count
            # is an unbound value: blank. (Until 2026-12-20 DATEADD was "Unknown function" here, and every field that
            # read one, a ride's end time and the world's own clock, was left with no rule.)
            if len(expr.args) != 3:
                raise ValueError("DATEADD requires 3 arguments (date, count, unit)")
            unit_node = expr.args[2]
            if not isinstance(unit_node, LiteralString):
                raise ValueError("DATEADD unit must be a string literal")
            unit = unit_node.value.strip().lower()
            if unit.endswith('s') and unit[:-1] in ('second', 'minute', 'hour', 'day', 'week', 'month', 'year'):
                unit = unit[:-1]
            date = compile_to_sparql(expr.args[0], field_bindings, field_types)
            count = compile_to_sparql(expr.args[1], field_bindings, field_types)
            if unit in ('month', 'year'):
                months = f'xsd:integer(xsd:decimal(STR(({count}) * {12 if unit == "year" else 1})))'      # (through its text: see below)
                back = (f'STRDT(CONCAT(IF({months} > 0, "-", ""), "P", STR(ABS({months})), "M"), '
                        f'xsd:yearMonthDuration)')
                return f'({date} - {back})'
            seconds = {'second': 1, 'minute': 60, 'hour': 3600, 'day': 86400, 'week': 604800}.get(unit)
            if seconds is None:
                raise ValueError(f"DATEADD unit not supported: {unit_node.value} (second, minute, hour, day, week, month or year)")
            # The duration's seconds are written as text from WHOLE MICROSECONDS (the precision of an xsd:dayTimeDuration
            # here, and of Postgres's interval), and the count is read through its own text: pyoxigraph 0.5.13 casts a double
            # to a decimal or an integer inexactly (xsd:decimal(-3735.0e0) is -3735.000000000000262144, xsd:integer(1000000.0e0)
            # is 999999) and divides decimals inexactly (1500000 / 1000000 is 1.499999), so the world's clock, whose count is a
            # whole number of the double type (ROUND(x, 0) scales by a double), landed a microsecond off at some instants
            # (10:57:44.999999 where the other engines said 10:57:45; 2026-12-20). STR of a number is its plain digits, which
            # xsd:decimal reads exactly, and decimal arithmetic is exact. The integer's digits get a point six from the end:
            # 1500000 is "1.500000", 7 is "0.000007".
            micro = f'STR(xsd:integer(ROUND(xsd:decimal(STR(ABS({count}))) * {seconds * 1000000})))'
            padded = f'IF(STRLEN({micro}) < 7, CONCAT(SUBSTR("0000000", 1, 7 - STRLEN({micro})), {micro}), {micro})'
            text = f'CONCAT(SUBSTR({padded}, 1, STRLEN({padded}) - 6), ".", SUBSTR({padded}, STRLEN({padded}) - 5))'
            # (taken off as its negative: pyoxigraph 0.5.13 answers no value for some date + duration it folds as
            # constants, and answers every subtraction; _date_sparql does the same)
            back = (f'STRDT(CONCAT(IF(({count}) > 0, "-", ""), "PT", {text}, "S"), '
                    f'xsd:dayTimeDuration)')
            return f'({date} - {back})'

        if expr.name == 'DATETIME_DIFF':
            # DATETIME_DIFF(end, start, unit) -> whole units between two dates.
            # We support the units the rulebook uses (months/days). Dates are
            # xsd:date/dateTime literals; SPARQL has no direct month-diff, so we
            # compute from the day delta (months ≈ days/30, floored), which is
            # the same approximation the other substrates' FORMULA engine uses.
            if len(expr.args) != 3:
                raise ValueError("DATETIME_DIFF requires 3 arguments (end, start, unit)")
            end = compile_to_sparql(expr.args[0], field_bindings, field_types)
            start = compile_to_sparql(expr.args[1], field_bindings, field_types)
            unit_node = expr.args[2]
            if not isinstance(unit_node, LiteralString):
                raise ValueError("DATETIME_DIFF unit must be a string literal")
            unit = unit_node.value.lower().rstrip('s')  # 'months' -> 'month'
            # Duration subtraction is uneven across SPARQL engines, so every unit is
            # computed from the YEAR/MONTH/DAY/HOURS/MINUTES/SECONDS accessors,
            # which every SPARQL 1.1 engine implements. The literals are already
            # normalized to erbTimezone (normalize_datetime_text), so the accessors
            # read the calendar in that zone — per erbDateDiff
            # (docs/ERB-BUILD-PARAMETERS.md).
            _jdn = _jdn_sparql

            def _secs_of_day(d):
                return f'(HOURS({d}) * 3600 + MINUTES({d}) * 60 + SECONDS({d}))'

            calendar_days = f'({_jdn(end)} - {_jdn(start)})'
            elapsed_seconds = f'({calendar_days} * 86400 + {_secs_of_day(end)} - {_secs_of_day(start)})'

            def _trunc(q):
                # Toward zero, as SQL integer division and the other substrates truncate.
                return f'IF({q} >= 0, FLOOR({q}), CEIL({q}))'

            if unit == 'hour':
                return f'({elapsed_seconds} / 3600)'
            if unit == 'minute':
                return f'({elapsed_seconds} / 60)'
            if unit == 'second':
                return elapsed_seconds
            if unit == 'day':
                return calendar_days if CALENDAR_DIFF else _trunc(f'({elapsed_seconds} / 86400)')
            if unit == 'week':
                return _trunc(f'({calendar_days} / 7)') if CALENDAR_DIFF else _trunc(f'({elapsed_seconds} / 604800)')
            if unit == 'year':
                months = (f'((YEAR({end}) - YEAR({start})) * 12 + '
                          f'(MONTH({end}) - MONTH({start})) - '
                          f'IF(DAY({end}) < DAY({start}), 1, 0))')
                return _trunc(f'({months} / 12)')
            if unit == 'month':
                # Day-aware whole-month count, matching Postgres AGE(): a month
                # only counts once `end`'s day-of-month reaches `start`'s day. The
                # bare (YEAR*12 + MONTH) difference over-counts by one whenever
                # DAY(end) < DAY(start) (e.g. modified the 20th, today the 11th),
                # which would silently disagree with Postgres on the staleness
                # leading edge. Subtract one in that case so both substrates agree
                # for every date, not just when the days happen to line up.
                return (
                    f'((YEAR({end}) - YEAR({start})) * 12 + '
                    f'(MONTH({end}) - MONTH({start})) - '
                    f'IF(DAY({end}) < DAY({start}), 1, 0))'
                )
            raise ValueError(f"DATETIME_DIFF unit not supported: {unit}")

        if expr.name == 'NOW':
            if expr.args:
                raise ValueError("NOW takes no arguments")
            # OPTIONAL pinned clock (ERB_DEMO_NOW): when set, emit a FIXED
            # xsd:dateTime literal instead of the live NOW(), so time-dependent
            # fields are deterministic and reproduce the Postgres oracle's frozen
            # gold (the oracle pins the same instant via its demo_now() function).
            # Unset → live clock, exactly as before.
            if DEMO_NOW_DATETIME:
                return f'"{normalize_datetime_text(DEMO_NOW_DATETIME)}"^^xsd:dateTime'
            return 'NOW()'

        if expr.name == 'FIND':
            # FIND(needle, haystack) is a 1-based POSITION, 0 when absent — as
            # Postgres's POSITION() and every other substrate compute it. (A blank
            # operand makes the whole expression unbound, as the reference does.)
            if len(expr.args) != 2:
                raise ValueError("FIND requires 2 arguments")
            needle = compile_to_sparql(expr.args[0], field_bindings, field_types)
            haystack = compile_to_sparql(expr.args[1], field_bindings, field_types)
            return (f'IF(CONTAINS(STR({haystack}), STR({needle})), '
                    f'STRLEN(STRBEFORE(STR({haystack}), STR({needle}))) + 1, 0)')

        if expr.name == 'ISERROR':
            # ISERROR(x) is true when x would be a spreadsheet error. The only error-
            # producing idiom the rulebooks use is FIND(needle, haystack), which errors
            # (#VALUE!) when the needle is absent — the CRUD-permission pattern
            #   NOT(ISERROR(FIND("C", {{AdminCRUD}})))  ==  "AdminCRUD contains 'C'".
            # Our FIND already lowers to CONTAINS (a boolean "is the needle present"),
            # so ISERROR(FIND(...)) is exactly "needle absent" = NOT CONTAINS(...).
            if len(expr.args) != 1:
                raise ValueError("ISERROR requires 1 argument")
            inner = expr.args[0]
            if isinstance(inner, FuncCall) and inner.name == 'FIND' and len(inner.args) == 2:
                needle = compile_to_sparql(inner.args[0], field_bindings, field_types)
                haystack = compile_to_sparql(inner.args[1], field_bindings, field_types)
                return f'(!CONTAINS({haystack}, {needle}))'
            # General ISERROR over a non-FIND expression isn't meaningful once the
            # inner expression is a total SPARQL value (no spreadsheet #REF!/#DIV0!
            # surface here) — treat it as "never an error".
            return 'false'

        if expr.name == 'CONCATENATE':
            # Excel CONCATENATE(a, b, ...) is a verbose alias for CONCAT / `a & b`.
            return compile_to_sparql(FuncCall(name='CONCAT', args=expr.args),
                                     field_bindings)

        if expr.name == 'SUM':
            # SUM of values - use arithmetic addition
            parts = [compile_to_sparql(arg, field_bindings, field_types) for arg in expr.args]
            return '(' + ' + '.join(parts) + ')'

        if expr.name == 'CONCAT':
            # Excel CONCAT(a, b, ...) — string concatenation, identical to `a & b`.
            # Coerce each part the SAME way as the &-Concat node: a string literal
            # stays verbatim (keeps embedded '/'); anything else is STR()'d, and an
            # IRI part (an FK ref / lookup-of-FK) is reduced to its trailing LOCAL
            # NAME — otherwise CONCAT({{Region}}, "#", code) emits the full URI
            # "https://w3id.org/effortless-ntwf#hex-strip#hex-01" instead of
            # "hex-strip#hex-01".
            parts = []
            for a in expr.args:
                c = compile_to_sparql(a, field_bindings, field_types)
                if isinstance(a, LiteralString):
                    parts.append(c)
                else:
                    parts.append(_text_part(a, c, field_bindings, field_types))
            return 'CONCAT(' + ', '.join(parts) + ')'

        if expr.name in ('POWER', 'POW'):
            if len(expr.args) != 2:
                raise ValueError("POWER requires 2 arguments (base, exponent)")
            base = compile_to_sparql(expr.args[0], field_bindings, field_types)
            # rdflib's SPARQL has NO math:pow. For the overwhelmingly common case of
            # a small CONSTANT integer exponent (POWER(x, 2), POWER(x, 3)), expand
            # to repeated multiplication — exact and engine-independent. A general
            # (variable / non-integer) exponent isn't expressible in rdflib SPARQL.
            exp_node = expr.args[1]
            n = None
            if isinstance(exp_node, LiteralInt):
                try:
                    n = int(exp_node.value)
                except (TypeError, ValueError):
                    n = None
            if n is not None and 0 <= n <= 8:
                if n == 0:
                    return '1'
                return '(' + ' * '.join([f'({base})'] * n) + ')'
            raise ValueError(
                f"POWER with a non-constant or large exponent is not supported in "
                f"the OWL/SPARQL substrate (rdflib has no math:pow); exponent={exp_node}")

        if expr.name == 'ABS':
            if len(expr.args) != 1:
                raise ValueError("ABS requires 1 argument")
            return f'ABS({compile_to_sparql(expr.args[0], field_bindings, field_types)})'

        if expr.name == 'VALUE':
            # VALUE(text): (text)::NUMERIC, as the Python oracle (erb_value) and Postgres read it. A text that is no number is unbound here
            # (blank), where Postgres raises. (Until 2026-12-25 it was "Unknown function", and a field that reads a fact's text as its number
            # computed nothing on the OWL rules: Effortless Open Worlds' next house number.)
            if len(expr.args) != 1:
                raise ValueError("VALUE requires 1 argument")
            return f'xsd:decimal(STR({compile_to_sparql(expr.args[0], field_bindings, field_types)}))'

        if expr.name == 'SQRT':
            if len(expr.args) != 1:
                raise ValueError("SQRT requires 1 argument")
            return f'math:sqrt({compile_to_sparql(expr.args[0], field_bindings, field_types)})'

        if expr.name == 'PI':
            if expr.args:
                raise ValueError("PI takes no arguments")
            return _double_literal(3.141592653589793)

        if expr.name in ('SIN', 'COS', 'TAN'):
            # rdflib's SPARQL has NO trig builtins (math:sin/cos/tan return UNDEF),
            # so we expand SIN/COS as Taylor series in pure arithmetic and TAN as
            # sin/cos. Range-reduce the argument into [-PI, PI] first (k = round(x /
            # 2PI); x' = x - k*2PI) so the series converges fast and accurately for
            # any angle. 10 terms give ~1e-12 accuracy across the reduced range —
            # well within the conformance comparator's tolerance.
            if len(expr.args) != 1:
                raise ValueError(f"{expr.name} requires 1 argument")
            x = compile_to_sparql(expr.args[0], field_bindings, field_types)
            # Every constant of the series is an xsd:double literal (an exponent
            # makes it one). As bare decimals, the coefficients of the higher terms
            # have more fractional digits than a fixed-precision engine can hold
            # (-0.0001984126984126984 has 19; Oxigraph keeps 18), and the whole
            # function came out blank there.
            two_pi = _double_literal(6.283185307179586)
            # k = round(x / 2PI) via FLOOR(x/2PI + 0.5); xr = x - k*2PI
            xr = (f'((xsd:double({x})) - (FLOOR(((xsd:double({x})) / {two_pi}) + 0.5e0)) * {two_pi})')

            def _sin(a):
                # a - a^3/3! + a^5/5! - a^7/7! + a^9/9! - a^11/11! + a^13/13!
                terms, sign, fact, p = [], 1, 1, 1
                out = []
                for k in range(0, 7):
                    n = 2 * k + 1
                    import math as _m
                    coeff = ((-1) ** k) / _m.factorial(n)
                    out.append(f'({_double_literal(coeff)} * {_pow(a, n)})')
                return '(' + ' + '.join(out) + ')'

            def _cos(a):
                import math as _m
                out = []
                for k in range(0, 7):
                    n = 2 * k
                    coeff = ((-1) ** k) / _m.factorial(n)
                    out.append(f'({_double_literal(coeff)} * {_pow(a, n)})' if n else _double_literal(coeff))
                return '(' + ' + '.join(out) + ')'

            def _pow(a, n):
                if n == 0:
                    return '1'
                return '(' + ' * '.join([f'({a})'] * n) + ')'

            if expr.name == 'SIN':
                return _sin(xr)
            if expr.name == 'COS':
                return _cos(xr)
            # TAN = sin/cos
            return f'(({_sin(xr)}) / ({_cos(xr)}))'

        if expr.name in ('ASIN', 'ACOS', 'ATAN', 'EXP', 'LOG'):
            # No portable rdflib-SPARQL implementation; surface loudly rather than
            # emit a rule that silently yields UNDEF.
            raise ValueError(
                f"{expr.name} is not supported in the OWL/SPARQL substrate "
                f"(rdflib has no math:{expr.name.lower()} and no series expansion is wired up).")

        if expr.name == 'COALESCE':
            if not expr.args:
                raise ValueError("COALESCE requires at least 1 argument")
            parts = [compile_to_sparql(a, field_bindings, field_types) for a in expr.args]
            return 'COALESCE(' + ', '.join(parts) + ')'

        if expr.name == 'TODAY':
            if expr.args:
                raise ValueError("TODAY takes no arguments")
            # OPTIONAL pinned clock (ERB_DEMO_NOW): a fixed xsd:date when set, else
            # the live date. Keeps TODAY()-based fields deterministic vs frozen gold.
            if DEMO_NOW_DATE:
                return f'"{DEMO_NOW_DATE}"^^xsd:date'
            # Date-only "now". xsd:date(NOW()) keeps the comparison date-grained.
            return 'xsd:date(NOW())'

        if expr.name == 'DATE':
            # DATE(year, month, day), rolling over as Excel does (_date_sparql).
            if len(expr.args) != 3:
                raise ValueError("DATE requires 3 arguments (year, month, day)")
            return _date_sparql(*(compile_to_sparql(a, field_bindings, field_types) for a in expr.args))

        if expr.name == 'DATEVALUE':
            # DATEVALUE of a date is its calendar date. Of text it is not supported
            # here (it stays "Unknown function", as before).
            if len(expr.args) != 1:
                raise ValueError("DATEVALUE requires 1 argument")
            if not _is_date_expr(expr.args[0], field_types):
                raise ValueError("DATEVALUE of text is not supported in the OWL substrate; "
                                 "only DATEVALUE of a date")
            arg = compile_to_sparql(expr.args[0], field_bindings, field_types)
            return f'STRDT(SUBSTR(STR({arg}), 1, 10), xsd:date)'

        if expr.name == 'DATEDIFF':
            # DATEDIFF(end, start, unit) — alias of DATETIME_DIFF; reuse it.
            return compile_to_sparql(FuncCall(name='DATETIME_DIFF', args=expr.args),
                                     field_bindings)

        if expr.name in ('MAX', 'MIN'):
            # Scalar MAX/MIN(a, b, ...) — fold pairwise with IF (NOT the SQL
            # aggregate; an aggregation field uses SUMIFS/COUNTIFS, handled
            # separately). e.g. MAX(0, x) clamps x at 0.
            if not expr.args:
                raise ValueError(f"{expr.name} requires at least 1 argument")
            cmp = '>' if expr.name == 'MAX' else '<'
            parts = [compile_to_sparql(a, field_bindings, field_types) for a in expr.args]
            acc = parts[0]
            for p in parts[1:]:
                acc = f'IF(({acc}) {cmp} ({p}), ({acc}), ({p}))'
            return acc

        if expr.name == 'IFERROR':
            # IFERROR(value, fallback) — SPARQL has no try/catch; the common ERB use
            # is guarding a divide-by-zero, so emit COALESCE(value, fallback) which
            # covers the unbound/UNDEF result an erroring sub-expression yields.
            if len(expr.args) != 2:
                raise ValueError("IFERROR requires 2 arguments (value, fallback)")
            val = compile_to_sparql(expr.args[0], field_bindings, field_types)
            fb = compile_to_sparql(expr.args[1], field_bindings, field_types)
            return f'COALESCE({val}, {fb})'

        if expr.name == 'SUBSTITUTE':
            # SUBSTITUTE(text, old_text, new_text) -> REPLACE(text, old_text, new_text)
            if len(expr.args) != 3:
                raise ValueError("SUBSTITUTE requires 3 arguments")
            # SPARQL REPLACE takes a REGEX and a $-substitution, SUBSTITUTE plain
            # text: SUBSTITUTE(x, ".", "-") must replace dots, not every character.
            # So the old text is regex-escaped and the new text backslash-escaped,
            # at compile time for a literal, at run time otherwise. An empty old
            # text leaves the text as it is (Excel; Postgres replace()).
            text = compile_to_sparql(expr.args[0], field_bindings, field_types)
            old_arg, new_arg = expr.args[1], expr.args[2]
            if isinstance(old_arg, LiteralString):
                if old_arg.value == '':
                    return text
                old_text = _rule_string(re.sub(_REGEX_META, _ESCAPE_GROUP, old_arg.value))
            else:
                old_text = compile_to_sparql(old_arg, field_bindings, field_types)
                old_text = (f'REPLACE(STR({old_text}), {_rule_string(_REGEX_META)}, '
                            f'{_rule_string(_ESCAPE_GROUP_SPARQL)})')
            # The reasoner (rdflib) turns every $<digits> of a REPLACE template
            # into a group reference and does not honour XPath's \$, so a literal
            # '$' cannot be written in the new text; a backslash is doubled.
            if isinstance(new_arg, LiteralString):
                if '$' in new_arg.value:
                    raise ValueError("SUBSTITUTE new text containing '$' is not supported by the OWL substrate "
                                     f"(REPLACE templates read $ as a group): {new_arg.value!r}")
                new_text = _rule_string(new_arg.value.replace('\\', '\\\\'))
            else:
                new_text = compile_to_sparql(new_arg, field_bindings, field_types)
                new_text = (f'REPLACE(STR({new_text}), {_rule_string(_BACKSLASH_RE)}, '
                            f'{_rule_string(_BACKSLASH_RE + _BACKSLASH_RE)})')
            return f'REPLACE({text}, {old_text}, {new_text})'

        # ── Excel string functions → SPARQL string builtins ──────────────────
        # SPARQL SUBSTR is 1-INDEXED (matching Excel's LEFT/MID start), which is
        # why MID maps straight across and LEFT uses start=1.
        if expr.name == 'LEFT':
            # LEFT(text, n) -> the first n chars. n defaults to 1 (Excel default).
            if len(expr.args) not in (1, 2):
                raise ValueError("LEFT requires 1 or 2 arguments")
            text = compile_to_sparql(expr.args[0], field_bindings, field_types)
            n = compile_to_sparql(expr.args[1], field_bindings, field_types) if len(expr.args) == 2 else '1'
            return f'SUBSTR(STR({text}), 1, {n})'

        if expr.name == 'RIGHT':
            # RIGHT(text, n) -> the last n chars. SPARQL has no negative-index
            # SUBSTR, so start = strlen - n + 1 (clamped to >= 1). n defaults to 1.
            if len(expr.args) not in (1, 2):
                raise ValueError("RIGHT requires 1 or 2 arguments")
            text = compile_to_sparql(expr.args[0], field_bindings, field_types)
            n = compile_to_sparql(expr.args[1], field_bindings, field_types) if len(expr.args) == 2 else '1'
            return (f'SUBSTR(STR({text}), '
                    f'IF(STRLEN(STR({text})) - {n} + 1 < 1, 1, STRLEN(STR({text})) - {n} + 1))')

        if expr.name == 'MID':
            # MID(text, start, len) -> SUBSTR(text, start, len). Both 1-indexed.
            if len(expr.args) != 3:
                raise ValueError("MID requires 3 arguments (text, start, length)")
            text = compile_to_sparql(expr.args[0], field_bindings, field_types)
            start = compile_to_sparql(expr.args[1], field_bindings, field_types)
            length = compile_to_sparql(expr.args[2], field_bindings, field_types)
            return f'SUBSTR(STR({text}), {start}, {length})'

        if expr.name in ('LEN', 'LENGTH'):
            if len(expr.args) != 1:
                raise ValueError(f"{expr.name} requires 1 argument")
            return f'STRLEN(STR({compile_to_sparql(expr.args[0], field_bindings, field_types)}))'

        if expr.name == 'UPPER':
            if len(expr.args) != 1:
                raise ValueError("UPPER requires 1 argument")
            return f'UCASE({compile_to_sparql(expr.args[0], field_bindings, field_types)})'

        if expr.name == 'TRIM':
            # Excel TRIM strips leading/trailing whitespace. SPARQL has no TRIM
            # builtin; REPLACE off both ends with a regex.
            if len(expr.args) != 1:
                raise ValueError("TRIM requires 1 argument")
            arg = compile_to_sparql(expr.args[0], field_bindings, field_types)
            # _TEXT_WS is the regex \s as it must be written here: the rule sits in
            # a Turtle long string, which unescapes once before SPARQL unescapes
            # again. Written with one level less, SPARQL was handed "\s", which is
            # not an escape it has, and an engine that checks (rdflib) refused the rule.
            return f'REPLACE(STR({arg}), "^{_TEXT_WS}+|{_TEXT_WS}+$", "")'

        if expr.name == 'ROUND':
            # ROUND(number) -> ROUND (SPARQL rounds to integer). ROUND(number, d)
            # with d>0 isn't a single SPARQL builtin; scale, ROUND, unscale.
            if len(expr.args) not in (1, 2):
                raise ValueError("ROUND requires 1 or 2 arguments")
            num = compile_to_sparql(expr.args[0], field_bindings, field_types)
            # Half away from zero, as Postgres, the compiler and every other engine round (-1867.5 is -1868): SPARQL's
            # ROUND takes a half toward positive infinity (-1867), so a negative half is rounded as its positive and
            # negated. (Until 2026-12-20 a world clock set ahead of the time outside it, running at half speed, read a
            # second later on the rules than on every other engine.)
            away = lambda x: f'IF(({x}) < 0, -ROUND(-({x})), ROUND({x}))'   # noqa: E731
            if len(expr.args) == 1:
                return away(num)
            digits = compile_to_sparql(expr.args[1], field_bindings, field_types)
            # Scale by 10^digits, round, unscale. CONCAT("1e", d) -> "1e2" etc.,
            # typed as xsd:double so SPARQL treats it as a number.
            scale = f'STRDT(CONCAT("1e", STR({digits})), xsd:double)'
            return f'({away(f"{num} * {scale}")} / {scale})'

        if expr.name == 'ROUNDUP':
            # ROUNDUP(x, d) as the oracle's CEIL(x * 10^d) / 10^d.
            if len(expr.args) not in (1, 2):
                raise ValueError("ROUNDUP requires 1 or 2 arguments")
            num = compile_to_sparql(expr.args[0], field_bindings, field_types)
            if len(expr.args) == 1:
                return f'CEIL({num})'
            digits = compile_to_sparql(expr.args[1], field_bindings, field_types)
            scale = f'STRDT(CONCAT("1e", STR({digits})), xsd:double)'
            return f'(CEIL({num} * {scale}) / {scale})'

        if expr.name == 'BLANK':
            # Excel/Airtable BLANK() -> the empty string. No args.
            if expr.args:
                raise ValueError("BLANK takes no arguments")
            return '""'

        if expr.name == 'TEXT' and len(expr.args) != 1:
            # TEXT(value, format) — docs/ERB-TEXT-FUNCTION.md. The one-argument form
            # is unchanged (unsupported here: "Unknown function" below).
            return compile_text(expr, field_bindings, field_types)

        raise ValueError(f"Unknown function: {expr.name}")

    if isinstance(expr, Concat):
        parts = []
        for part in expr.parts:
            c = compile_to_sparql(part, field_bindings, field_types)
            if isinstance(part, LiteralString):
                # Already a plain string literal — no coercion needed (and
                # keeping it bare preserves embedded '/' that the IRI branch
                # below would otherwise strip from a path separator).
                parts.append(c)
                continue
            # SPARQL CONCAT requires xsd:string arguments. A part that resolves
            # to an IRI (a relationship/FK ref) or a typed literal (xsd:date,
            # integer, boolean) is a type error that leaves the WHOLE CONCAT —
            # and therefore the field — unbound, the silent name-gap on
            # StepPrecedence/RoleAssignments/ChangeLog. Coerce each non-literal
            # part: an IRI to its trailing local name (the raw PK text Postgres
            # concatenates for an FK), any literal to its lexical string. A
            # date's lexical form is the TIMEZONE-INDEPENDENT ISO day
            # (2026-01-10) — so both substrates render the identical string on
            # every machine, with no -06/-05 offset baked in by a date->
            # timestamptz cast. (A bare string field keeps its slashes because
            # STR() is identity and the IRI branch never fires for a literal.)
            parts.append(_text_part(part, c, field_bindings, field_types))
        return 'CONCAT(' + ', '.join(parts) + ')'

    raise ValueError(f"Unknown expression node type: {type(expr)}")


# =============================================================================
# OWL/TURTLE GENERATORS
# =============================================================================

# =============================================================================
# TEXT(value, format) — docs/ERB-TEXT-FUNCTION.md
# -----------------------------------------------------------------------------
# The format is checked at build time (parse_text_format; a format outside the
# subset raises ErbTextFormatError, which fails the build). The value's kind is
# read at reasoning time from its datatype:
#   - a date: its "YYYY-MM-DDTHH:MM:SS" in erbTimezone (fractional seconds cut
#     off, so dropped, not rounded) is rewritten by ONE regex REPLACE whose
#     template is the format — "(0?)([0-9]+)" per field gives both the padded
#     and the unpadded form of each token;
#   - a number: rounded half away from zero as ROUND(ABS(x) * 10^n) on the exact
#     xsd:decimal (a double is read back through its shortest lexical form; rdflib
#     ROUNDs a positive decimal half up), then digits, ',' groups and '%' as text;
#   - ISO date/datetime text and plain decimal text are parsed by the same
#     patterns as erb_runtime.py; a datetime with an offset is converted to UTC
#     with dt - TIMEZONE(dt);
#   - a number with a date format, a boolean, a date with a number format: the
#     value as `&` renders it (_text_part); any other text unchanged.
# An unbound value leaves the whole expression unbound (NULL -> NULL).
# =============================================================================

_TEXT_WS = '\\\\\\\\s'   # the regex \s: escaped once for the TTL long string, once for the SPARQL string
_TEXT_ISO_DATE = f'^{_TEXT_WS}*([0-9]{{4}}-[0-9]{{2}}-[0-9]{{2}}){_TEXT_WS}*$'
_TEXT_ISO_DATETIME = (f'^{_TEXT_WS}*([0-9]{{4}}-[0-9]{{2}}-[0-9]{{2}})[T ]([0-9]{{2}}:[0-9]{{2}})'
                      f'(:[0-9]{{2}}([.][0-9]+)?)?{_TEXT_WS}*(Z|z|[+-][0-9]{{2}}(:?[0-9]{{2}})?)?{_TEXT_WS}*$')
_TEXT_PLAIN_NUMBER = f'^{_TEXT_WS}*[+-]?([0-9]+([.][0-9]*)?|[.][0-9]+){_TEXT_WS}*$'
_TEXT_STAMP = '^([0-9]{2})([0-9]{2})-(0?)([0-9]+)-(0?)([0-9]+)T(0?)([0-9]+):(0?)([0-9]+):(0?)([0-9]+)$'
_TEXT_STAMP_GROUPS = {'yyyy': '$1$2', 'yy': '$2', 'MM': '$3$4', 'M': '$4', 'dd': '$5$6', 'd': '$6',
                      'HH': '$7$8', 'H': '$8', 'mm': '$9$10', 'm': '$10', 'ss': '$11$12'}


def compile_text(expr: 'FuncCall', field_bindings: Dict[str, str],
                 field_types: Optional[Dict[str, str]]) -> str:
    """TEXT(value, format) as one SPARQL expression (see the block comment above)."""
    if len(expr.args) != 2:
        raise ErbTextFormatError(f"TEXT() takes (value, format), got {len(expr.args)} argument(s)")
    if not isinstance(expr.args[1], LiteralString):
        raise ErbTextFormatError("TEXT() format must be a string literal")
    spec = parse_text_format(expr.args[1].value)
    value = expr.args[0]
    v = compile_to_sparql(value, field_bindings, field_types)
    is_text = f'(isLiteral({v}) && datatype({v}) = xsd:string)'
    as_amp = _text_part(value, v, field_bindings, field_types)

    if spec.kind == 'number':
        # A double through its shortest lexical form (one with an exponent, which
        # xsd:decimal does not read, as is).
        typed = f'COALESCE(xsd:decimal(STR({v})), {v})'
        trimmed = f'REPLACE(STR({v}), "^{_TEXT_WS}+|{_TEXT_WS}+$", "")'
        return (f'IF(isNumeric({v}), {_text_number(typed, spec)}, '
                f'IF({is_text} && REGEX(STR({v}), "{_TEXT_PLAIN_NUMBER}"), '
                f'{_text_number(f"xsd:decimal({trimmed})", spec)}, '
                f'IF({is_text}, STR({v}), {as_amp})))')

    utc = ERB_PARAMS['erbTimezone'] == 'UTC'
    declared = (field_types or {}).get(value.name) if isinstance(value, FieldRef) else None
    if not utc and declared not in ('date', 'datetime', 'timestamp', 'boolean', 'integer', 'int', 'number',
                                    'decimal', 'numeric', 'float', 'double', 'currency', 'percent'):
        # A value that may be ISO text with an offset needs converting to a named
        # zone, which SPARQL cannot do; a date field is already stored in it.
        raise ValueError(f"TEXT(value, date format) of a value that may be ISO text cannot be "
                         f"converted to erbTimezone={ERB_PARAMS['erbTimezone']} in SPARQL")

    def stamp(dt: str) -> str:
        # An xsd:dateTime's wall clock in erbTimezone. Literals are stored normalized
        # to erbTimezone; under UTC anything with an offset is converted.
        if not utc:
            return f'SUBSTR(STR({dt}), 1, 19)'
        return f'SUBSTR(STR(IF(TZ({dt}) = "", {dt}, {dt} - TIMEZONE({dt}))), 1, 19)'

    # ISO datetime text in the lexical form xsd:dateTime reads: seconds supplied,
    # the offset as Z or +hh:mm.
    iso = f'REPLACE(STR({v}), "{_TEXT_ISO_DATETIME}", "$1T$2$3$5")'
    iso = f'REPLACE({iso}, "^(.{{16}})($|[^:])", "$1:00$2")'
    iso = f'REPLACE({iso}, "z$", "Z")'
    iso = f'REPLACE({iso}, "([+-][0-9]{{2}})([0-9]{{2}})$", "$1:$2")'
    iso = f'REPLACE({iso}, "([+-][0-9]{{2}})$", "$1:00")'
    text_stamp = stamp(f'xsd:dateTime({iso})')
    stamp_of_value = (
        f'IF(datatype({v}) = xsd:dateTime, {stamp(v)}, '
        f'IF(datatype({v}) = xsd:date, CONCAT(SUBSTR(STR({v}), 1, 10), "T00:00:00"), '
        f'IF(REGEX(STR({v}), "{_TEXT_ISO_DATE}"), REPLACE(STR({v}), "{_TEXT_ISO_DATE}", "$1T00:00:00"), '
        f'{text_stamp})))')
    is_date = (f'(isLiteral({v}) && (datatype({v}) = xsd:dateTime || datatype({v}) = xsd:date || '
               f'({is_text} && (REGEX(STR({v}), "{_TEXT_ISO_DATE}") || '
               f'REGEX(STR({v}), "{_TEXT_ISO_DATETIME}")))))')
    return (f'IF({is_date}, {_text_date(stamp_of_value, spec)}, '
            f'IF({is_text}, STR({v}), {as_amp}))')


def _text_date(stamp: str, spec) -> str:
    """The format as a REPLACE template over "YYYY-MM-DDTHH:MM:SS". A literal '$'
    cannot sit in a template (rdflib reads $<digits> as a group), so it is
    concatenated between REPLACEs."""
    pieces, template = [], ''
    for is_token, text in spec.parts:
        if is_token:
            template += _TEXT_STAMP_GROUPS[text]
            continue
        for ch in text:
            if ch == '$':
                pieces += [('t', template), ('l', '$')]
                template = ''
            else:
                template += escape_sparql_string(ch)
    pieces.append(('t', template))
    sparql = [f'REPLACE({stamp}, "{_TEXT_STAMP}", "{t}")' if kind == 't' else f'"{t}"'
              for kind, t in pieces if t]
    return sparql[0] if len(sparql) == 1 else 'CONCAT(' + ', '.join(sparql) + ')'


def _text_number(number: str, spec) -> str:
    """A number with a number format: half away from zero on the exact decimal,
    a rounded zero printed without '-'."""
    x = f'({number} * 100)' if spec.percent else number
    scale = 10 ** spec.decimals
    rounded = f'ROUND(ABS({x}) * {scale})'
    whole = f'FLOOR({rounded} / {scale})' if spec.decimals else rounded
    digits = f'STR(xsd:integer({whole}))'
    if spec.grouped:
        for _ in range(6):   # one ',' per pass, right to left: up to 21 digits
            digits = f'REPLACE({digits}, "([0-9])([0-9]{{3}})(,|$)", "$1,$2$3")'
    out = [f'IF({x} < 0 && {rounded} > 0, "-", "")', digits]
    if spec.decimals:
        out += ['"."', f'SUBSTR(STR(xsd:integer({rounded} - {whole} * {scale} + {scale})), 2)']
    if spec.percent:
        out.append('"%"')
    return 'CONCAT(' + ', '.join(out) + ')'


def datatype_to_xsd(datatype: str) -> str:
    """The range of a field's property: the XSD type its values are written in.

    Every one is in the OWL 2 datatype map, so a DL reasoner accepts it. A date
    is xsd:dateTime: xsd:date is not in that map (HermiT refuses it), and the
    file a reasoner reads writes a date as midnight of that day.
    """
    dt = (datatype or 'string').lower()
    if dt == 'boolean':
        return 'xsd:boolean'
    if dt in ('integer', 'int'):
        return 'xsd:integer'
    if dt in ('number', 'decimal', 'float', 'double', 'currency', 'percent'):
        return 'xsd:decimal'
    if dt in ('date', 'datetime', 'timestamp'):
        return 'xsd:dateTime'
    return 'xsd:string'


# =============================================================================
# RELATIONAL → ONTOLOGICAL MODEL DISCOVERY
#
# The rulebook is the SSoT. Everything below is derived purely from the
# field-schema metadata — no hardcoded table or field names. The shapes we
# read:
#   - PK field         : the first `raw` field of a table (convention:
#                         <Table>Id / ConceptId / MetaKey). Its *value* in a
#                         row mints that individual's IRI.
#   - relationship     : type == 'relationship' with `RelatedTo: <TargetTable>`.
#                         A single-valued forward FK → owl:ObjectProperty edge
#                         to the target individual (resolved by the target's PK).
#   - closure          : type == 'closure' with EdgeTable/FromColumn/ToColumn
#                         (or just ToColumn for self-edges). Declares the *base*
#                         object property transitive so a reasoner derives the
#                         full closure the article's headline depends on.
#   - inverse rels     : two relationship fields A.x→B and B.y→A that point at
#                         each other are emitted as owl:inverseOf so the reasoner
#                         derives the reverse direction instead of us pre-baking
#                         comma-joined string lists (the old `effortless-ntwf:roles ""` noise).
# =============================================================================


def slugify_iri_local(value: str) -> str:
    """Turn a PK value into a safe Turtle IRI local-name.

    PK values like 'ntwf-maria-gonzalez' or 'prod-deploy-step-1' are already
    URI-safe; we only guard against whitespace/illegal chars so the emitted
    Turtle always parses. We do NOT lowercase or otherwise mangle — the PK IS
    the identity, and the reasoner matches on exact IRI.
    """
    s = str(value).strip()
    # Turtle PN_LOCAL is permissive but spaces and a few punctuation chars break
    # it; replace the unsafe ones with '-' deterministically.
    return re.sub(r'[^A-Za-z0-9_\-.]', '-', s)


def get_pk_field(schema: List[Dict[str, Any]], data: Optional[List[Dict[str, Any]]] = None) -> Optional[str]:
    """The primary-key field of a table.

    The first raw field whose name ends in "Id" (the ERB <Entity>Id convention,
    and the column rulebook-to-postgres makes the PRIMARY KEY). A table with no
    such field is keyed by its `Name` when every row carries one (effortless-
    banking: Accounts.Name is the compound key the other tables' FKs hold, while
    its first raw field, AccountType, repeats). Otherwise the first raw field.
    """
    for col in schema:
        name = col.get('name') or ''
        if col.get('type', 'raw') == 'raw' and name.lower().endswith('id'):
            return name
    if data and any(c.get('name') == 'Name' for c in schema) and all(
            isinstance(r, dict) and str(r.get('Name') or '').strip() != '' for r in data):
        return 'Name'
    for col in schema:
        if col.get('type', 'raw') == 'raw':
            return col.get('name')
    # Fallback: first field of any type (a table with no raw field is unusual,
    # but we still need an identity column rather than silently guessing).
    return schema[0].get('name') if schema else None


def is_relationship(col: Dict[str, Any]) -> bool:
    return col.get('type') == 'relationship' and bool(col.get('RelatedTo'))


def build_pk_index(tables: Dict[str, Any]) -> Dict[str, str]:
    """Map table_name -> its PK field name, for FK resolution."""
    idx = {}
    for tname, tdef in tables.items():
        if tname.startswith('_') or tname.startswith('$'):
            continue
        pk = get_pk_field(tdef.get('schema', []), tdef.get('data'))
        if pk:
            idx[tname] = pk
    return idx


# slug -> the tables whose rows mint it (register_individual_owners). A key value
# that two tables both use (fantasy-football: Rosters 'mahomes-mob' and Standings
# 'mahomes-mob'; tiling-the-plane: Prototiles 'square' and Tilings 'square') is
# a valid rulebook — keys are unique per table, as in Postgres — so those rows'
# individuals are qualified with their table; every other key keeps its bare IRI.
_KEY_OWNERS: Dict[str, set] = {}


def register_individual_owners(tables: Dict[str, Any]) -> None:
    """Record which tables mint each key slug, before any IRI is minted."""
    _KEY_OWNERS.clear()
    pk_index = build_pk_index(tables)
    for tname, tdef in tables.items():
        if tname.startswith('_') or tname.startswith('$') or tname not in pk_index:
            continue
        for row in tdef.get('data', []) or []:
            v = row.get(pk_index[tname]) if isinstance(row, dict) else None
            if v is None or str(v).strip() == '':
                continue
            _KEY_OWNERS.setdefault(slugify_iri_local(v), set()).add(tname)


def individual_iri(table_name: str, pk_value: Any) -> str:
    """Mint a stable, PK-keyed individual IRI: effortless-ntwf:<pkvalue>.

    The IRI is the bare PK slug — human-readable and stable across reorderings
    (the owly `effortless-ntwf:prod-deploy-step-3` form). Edges resolve by minting
    the same IRI from the FK value. When the same key is a row of more than one
    table, each of those rows is effortless-ntwf:<Table>-<pkvalue> instead, so the
    two rows stay two individuals. The verbatim key is always on __key.
    """
    slug = slugify_iri_local(pk_value)
    owners = _KEY_OWNERS.get(slug)
    if owners and len(owners) > 1 and table_name in owners:
        return NAMES.term(f'{NAMES.data_namespace}{slugify_iri_local(table_name)}-{slug}')
    return NAMES.term(f'{NAMES.data_namespace}{slug}')


def find_inverse_pairs(tables: Dict[str, Any]) -> Dict[str, str]:
    """Detect inverse relationship pairs: A.fwd→B and B.rev→A.

    Returns {('Table','field'): ('Table','field')} flattened to
    {'Table.field': 'Table.field'} for the *forward* (single-valued, asserted)
    side → the reverse side, so the TBox can emit owl:inverseOf and we never
    pre-bake the reverse direction as literals.

    Heuristic: the forward side is the one whose value in the data is a single
    PK; the reverse side holds a list. We don't need data to decide direction
    for the TBox — owl:inverseOf is symmetric — so we just emit one inverseOf
    axiom per matched pair (keyed by the lexically-first side to dedupe).

    Disambiguation: when two tables share MORE THAN ONE relationship in a given
    direction (StepPrecedence.FromStep/ToStep both → WorkflowSteps, with
    WorkflowSteps.Precedes/PrecededBy both → StepPrecedence), the plain symmetric
    match above is ambiguous — every forward FK matches every reverse back-ref,
    and the last write wins, so BOTH forward FKs can collapse onto ONE reverse
    property. That is a *corrupting* axiom: two distinct FKs (fromStep, toStep)
    declared `owl:inverseOf` the SAME property makes OWL-RL fold them together,
    so every fromStep value also shows up as a toStep value (and the path/lookup
    fields built on them go multi-valued). A back-reference field whose
    Description pins its exact partner — "Inverse of <Table>.<Field>" — resolves
    the ambiguity deterministically; we honor that pointer over the heuristic.
    """
    rels = []  # (table, field, target_table)
    rel_names = set()  # {'Table.field'} for validating explicit pointers
    for tname, tdef in tables.items():
        if tname.startswith('_') or tname.startswith('$'):
            continue
        for col in tdef.get('schema', []):
            if is_relationship(col):
                rels.append((tname, col['name'], col['RelatedTo']))
                rel_names.add(f'{tname}.{col["name"]}')

    pairs = {}
    seen = set()
    for (t, f, target) in rels:
        # Does the target table have a relationship pointing back at t?
        for (t2, f2, target2) in rels:
            if t2 == target and target2 == t and (t, f) != (t2, f2):
                key = tuple(sorted([f'{t}.{f}', f'{t2}.{f2}']))
                if key not in seen:
                    seen.add(key)
                    pairs[key[0]] = key[1]

    # Override the heuristic with any explicit "Inverse of <Table>.<Field>"
    # pointer authored in a relationship field's Description. Each such pointer
    # pins one exact field<->field correspondence, so a 2x2 table-pair resolves
    # to the right 1:1 matching instead of collapsing both FKs onto one reverse.
    # An explicit pointer always wins; a pair it does not mention keeps the
    # heuristic's choice (correct for the common unambiguous 1:1 case).
    inv_re = re.compile(r'[Ii]nverse of ([A-Za-z_][A-Za-z0-9_]*)\.([A-Za-z_][A-Za-z0-9_]*)')
    for tname, tdef in tables.items():
        if tname.startswith('_') or tname.startswith('$'):
            continue
        for col in tdef.get('schema', []):
            if not is_relationship(col):
                continue
            m = inv_re.search(col.get('Description', '') or '')
            if not m:
                continue
            partner = f'{m.group(1)}.{m.group(2)}'
            if partner not in rel_names:
                continue  # pointer names a non-relationship / unknown field
            key = tuple(sorted([f'{tname}.{col["name"]}', partner]))
            pairs[key[0]] = key[1]
    return pairs


def value_to_turtle(value: Any, datatype: str) -> str:
    """Convert a Python value to Turtle literal syntax."""
    if value is None:
        return None
    dt = datatype.lower()
    if dt == 'boolean':
        return 'true' if value else 'false'
    elif dt in ('integer', 'int'):
        # Emit a BARE integer (Turtle types it xsd:integer) so SHACL SUM/COUNT
        # arithmetic works. Be tolerant of values arriving as strings ("5").
        try:
            return str(int(str(value).strip()))
        except (TypeError, ValueError):
            # Not actually an integer (bad seed) — fall through to a string
            # literal rather than crash, so one bad cell doesn't kill generation.
            pass
    elif dt in ('number', 'decimal', 'float', 'double', 'currency', 'percent'):
        # Emit a typed numeric literal so SHACL SUM/AVG/comparison treat it as a
        # number. Without this a "649.51" string literal makes SUM() throw
        # "does not have a numeric datatype". A bare decimal like 649.51 is
        # xsd:decimal in Turtle; integers stay integers. Tolerate string inputs.
        try:
            f = float(str(value).strip())
            return str(int(f)) if f.is_integer() else repr(f)
        except (TypeError, ValueError):
            pass
    elif dt in ('date', 'datetime', 'timestamp'):
        # Emit a TYPED xsd:date/xsd:dateTime literal so SHACL date functions
        # (YEAR/MONTH/DAY used by DATETIME_DIFF) work. An untyped "2026-04-15"
        # string makes YEAR() return UNDEF, which silently breaks every downstream
        # date-math calc (DaysSinceDueDate → LateFee → Total → …). Normalize the
        # value to the lexical form xsd expects and tag it.
        s = str(value).strip().replace('"', '').replace("'", '')
        if s:
            # date-only "YYYY-MM-DD" → xsd:date; anything with a time → xsd:dateTime
            if re.match(r'^\d{4}-\d{2}-\d{2}$', s):
                return f'"{s}"^^xsd:date'
            # Normalized to erbTimezone with an explicit offset, so the accessors
            # (YEAR/MONTH/DAY/HOURS…) and STR() act in that zone.
            return f'"{normalize_datetime_text(s)}"^^xsd:dateTime'
    if True:
        # String - escape for Turtle
        s = str(value)
        # Use triple quotes for multi-line strings
        if '\n' in s or '\r' in s:
            # Escape backslashes and any triple quotes in content
            escaped = s.replace('\\', '\\\\').replace('"""', '\\"\\"\\"')
            return f'"""{escaped}"""'
        else:
            # Single-line string - use regular quotes
            escaped = s.replace('\\', '\\\\').replace('"', '\\"')
            return f'"{escaped}"'


def _esc_comment(text: str) -> str:
    return text.replace('\\', '\\\\').replace('"', '\\"')


def closure_base_property(table_name: str, closure_col: Dict[str, Any]) -> Optional[str]:
    """Resolve the *base* object property a closure field is the closure OF.

    A closure field carries EdgeTable/FromColumn/ToColumn (junction-based, e.g.
    StepPrecedence(FromStep→ToStep)) or just ToColumn (self-edge, e.g.
    Roles.DelegatesTo). The base property is the relationship named by ToColumn;
    declaring IT transitive lets a reasoner derive the full closure. Returns the
    property URI (effortless-ntwf:precedesStep style) or None.
    """
    to_col = closure_col.get('ToColumn')
    edge_table = closure_col.get('EdgeTable')
    if edge_table and to_col:
        # Junction closure: the directed edge is FromColumn→ToColumn within the
        # edge table. The semantic base property is named after the closure's
        # intent; we derive it from ToColumn ('ToStep' → precedesStep is too
        # cute to guess, so we name it after the edge table's directed meaning:
        # <fromcol-stripped>Precedes... — simplest stable choice: 'precedes<To>').
        # We key the base property off the edge-table's column pair so it is
        # deterministic and unique.
        mapped = NAMES.mapped_property(table_name, closure_col['name'])
        return NAMES.term(mapped) if mapped else NAMES.local(
            _lower_first(closure_col['name'].replace('Closure', '')))
    if to_col:
        # Self-edge closure: base property is the ToColumn relationship itself.
        return prop(table_name, to_col)
    return None


def _lower_first(s: str) -> str:
    return s[0].lower() + s[1:] if s else s


def colliding_relationship_names(tables: Dict[str, Any]) -> set:
    """Back-reference relationship field NAMES to suppress in the OWL output.

    A *back-reference* is a relationship field whose name equals its RelatedTo
    target table (the reverse-reference naming convention: HumanAgents.Roles ->
    Roles, Workflows.WorkflowSteps -> WorkflowSteps). These are the reverse
    direction of a forward FK and are the ones that collide to one multi-domain
    property — poisoning OWL-RL type inference.
    We suppress them; the forward edge carries the relation and the reverse is
    recovered by querying forward.

    Crucially this does NOT catch a genuine forward FK whose name merely happens
    to repeat across tables (WorkflowSteps.Workflow and ComplianceVerdicts.Workflow
    both -> Workflows): 'Workflow' != 'Workflows', so it is kept. Suppressing it
    would break the structural-parent path chain (a step's path needs its
    Workflow edge).

    It ALSO must not catch a forward FK that happens to be named after its target
    table in the singular-table convention (StarTrek: Seasons.Series -> Series,
    Ratings.Series -> Series). Those are to-ONE forward edges a lookup needs
    (ShowTitle = INDEX(Series!Title, MATCH(Seasons!Series, ...))). The
    distinguishing feature of a real back-reference is that it is to-MANY (its
    data value is a list of child PKs), because it is the reverse of a child's
    single forward FK. So we suppress `Name == RelatedTo` ONLY when the field is
    multi-valued in the seed data; a single-valued `Name == RelatedTo` field is a
    forward FK and is kept. (When a table has no data to judge by, we fall back to
    NOT suppressing — dropping a real forward edge is the costly error, since a
    redundant back-ref edge is merely ignored downstream.)
    """
    out = set()
    for tname, tdef in tables.items():
        if tname.startswith('_') or tname.startswith('$'):
            continue
        data = tdef.get('data', [])
        for col in tdef.get('schema', []):
            if not (is_relationship(col) and col['name'] == col.get('RelatedTo')):
                continue
            # Multi-valued in ANY row => the to-many reverse side => suppress.
            multi = False
            for row in data:
                v = row.get(col['name'])
                if v is None:
                    continue
                if isinstance(v, list) and len(v) > 1:
                    multi = True
                    break
                if isinstance(v, str) and ',' in v:
                    multi = True
                    break
            if multi:
                out.add(col['name'])
    return out


def shared_field_names(tables: Dict[str, Any]) -> set:
    """ALL field names (any type) defined on more than one table.

    Because a field name is one property wherever it appears, a shared
    name yields one property with multiple rdfs:domain declarations. Under OWL-RL,
    `rdfs:domain C` means `x P _ ⟹ x a C`, so a property with 14 domains types
    EVERY subject as all 14 classes — the catastrophic collapse (e.g. the 'iri'
    and 'name' fields exist on every table). The fix: do not emit rdfs:domain for
    a property whose field name is shared. Domain is not needed for our queries —
    individuals are explicitly typed (`a effortless-ntwf:Class`) in the ABox, and ranges +
    the SHACL targetClass carry the rest. Unshared properties keep their domain.
    """
    import collections as _c
    name_tables = _c.defaultdict(set)
    for tname, tdef in tables.items():
        if tname.startswith('_') or tname.startswith('$'):
            continue
        for col in tdef.get('schema', []):
            name_tables[col.get('name', '')].add(tname)
    return {name for name, ts in name_tables.items() if len(ts) > 1}


def _turtle_string(text: str) -> str:
    """A Turtle string literal of any text (long form when it spans lines)."""
    return value_to_turtle(str(text), 'string')


def _ontology_header() -> List[str]:
    """The owl:Ontology node: the identity, version and credits the rulebook's
    __meta__ gives, in the annotations catalogues and registries read."""
    statements = []
    if NAMES.version_iri:
        statements.append(f'owl:versionIRI <{NAMES.version_iri}>')
    if NAMES.version:
        statements.append(f'owl:versionInfo {_turtle_string(NAMES.version)}')
    for address in NAMES.imports():
        statements.append(f'owl:imports <{address}>')
    statements.append(f'rdfs:label {_turtle_string(NAMES.title)}')
    statements.append(f'dcterms:title {_turtle_string(NAMES.title)}')
    if NAMES.description:
        statements.append(f'dcterms:description {_turtle_string(NAMES.description)}')
    if NAMES.license:
        is_iri = re.match(r'^[A-Za-z][A-Za-z0-9+.\-]*://\S+$', NAMES.license)
        statements.append(f'dcterms:license <{NAMES.license}>' if is_iri
                          else f'dcterms:license {_turtle_string(NAMES.license)}')
    for creator in NAMES.creators:
        statements.append(f'dcterms:creator {_turtle_string(creator)}')
    statements.append(
        f'rdfs:comment "Generated by Effortless (rulebook-to-owl) from {_esc_comment(get_rulebook_path().name)}. '
        f'The rulebook is the source: change it there, not here."')
    if NAMES.is_placeholder:
        statements.append(
            'rdfs:comment "This namespace is a placeholder derived from the rulebook\'s name. To publish under '
            'your own, add a row to the rulebook\'s __meta__ table: MetaKey ontology_iri, StringValue your IRI."')
    # The ERB build parameters this ontology was generated under, so the artifact
    # is self-describing (docs/ERB-BUILD-PARAMETERS.md).
    parameter_text = ', '.join(f'{k}={v}' for k, v in sorted(ERB_PARAMS.items()))
    statements.append(f'rdfs:comment "ERB build parameters: {_esc_comment(parameter_text)}"')
    lines = [f'<{NAMES.ontology_iri}> a owl:Ontology ;']
    lines.extend(f'    {st} ;' for st in statements[:-1])
    lines.append(f'    {statements[-1]} .')
    lines.append('')
    used = {st.split(' ', 1)[0] for st in statements if st.startswith('dcterms:')}
    for annotation in sorted(used):
        lines.append(f'{annotation} a owl:AnnotationProperty .')
    lines.append('')
    return lines


_LINK_PREDICATE = {
    ('class', 'equivalent'): 'owl:equivalentClass', ('class', 'sub'): 'rdfs:subClassOf',
    ('property', 'equivalent'): 'owl:equivalentProperty', ('property', 'sub'): 'rdfs:subPropertyOf',
}


def _entity(term: str, types: str, statements: List[str]) -> List[str]:
    """`term a types ; statement ; ... .`"""
    lines = [f'{term} a {types}' + (' ;' if statements else ' .')]
    for i, st in enumerate(statements):
        lines.append(f'    {st}' + (' ;' if i < len(statements) - 1 else ' .'))
    lines.append('')
    return lines


_ROW_AXIOM = {'subClassOf': 'rdfs:subClassOf', 'disjointWith': 'owl:disjointWith',
              'equivalentClass': 'owl:equivalentClass'}
# A table's rows are declared pairwise different when it has at most this many: a
# reasoner turns AllDifferent over n rows into n*n/2 inequalities.
ALL_DIFFERENT_LIMIT = 500


def _row_keys(tables: Dict[str, Any], table_name: str) -> List[Any]:
    """The key of every row of a table, in the rulebook's order."""
    definition = tables.get(table_name) or {}
    pk = get_pk_field(definition.get('schema', []), definition.get('data'))
    return [row.get(pk) for row in definition.get('data', []) or []
            if isinstance(row, dict) and str(row.get(pk) if row.get(pk) is not None else '').strip() != '']


def _row_class_lines(tables: Dict[str, Any], columns: Dict[tuple, Dict[str, Any]]) -> List[str]:
    """Tables whose rows are CLASSES (SemanticMappings: a relationship field that
    means rdf:type, owl:unionOf, owl:disjointUnionOf, rdfs:subClassOf...).

    A type table is how a rulebook says "there are these kinds": AgentTypes holds
    human, ai and pipeline, and Agents.AgentType points at one. To a reasoner
    that is a class per row. Each row is declared a class (the same IRI as the
    row's individual: OWL 2 punning, so the rules still read the row's fields),
    and:

      * it is a subclass of the class of every table that takes it as its type;
      * where the list is complete (owl:unionOf, owl:disjointUnionOf), that
        table's class IS the union of the rows: a row whose type is not filled
        in is still one of them, and what holds for every kind holds for it;
      * a TRUE or FALSE typed into a type row is a fact about every instance of
        that kind (`:human rdfs:subClassOf [ owl:onProperty :canApprove ;
        owl:hasValue true ]`);
      * a relationship from one class row to another is an existential: every
        instance of this kind has such a value from that kind.
    """
    if not NAMES.class_tables:
        return []
    lines: List[str] = []
    typed_by: Dict[str, List[tuple]] = {}        # class table -> [(table, field, meaning)]
    for (table_name, field), meaning in sorted(NAMES.row_relations.items()):
        if meaning in ('type', 'union', 'disjointUnion'):
            typed_by.setdefault(columns[(table_name, field)]['RelatedTo'], []).append((table_name, field, meaning))

    for class_table in sorted(NAMES.class_tables):
        definition = tables.get(class_table) or {}
        schema = definition.get('schema', [])
        pk = get_pk_field(schema, definition.get('data'))
        lines.append(f'# === The rows of {class_table} are classes ===')
        for row in definition.get('data', []) or []:
            key = row.get(pk) if isinstance(row, dict) else None
            if key is None or str(key).strip() == '':
                continue
            statements = []
            for table_name, _, _ in typed_by.get(class_table, []):
                statements.append(f'rdfs:subClassOf {cls(table_name)}')
            for col in schema:
                name, value = col.get('name', ''), row.get(col.get('name', ''))
                if value is None or str(value).strip() == '':
                    continue
                meaning = NAMES.row_relations.get((class_table, name))
                if meaning in _ROW_AXIOM:
                    for other in _split_multi(value):
                        statements.append(f'{_ROW_AXIOM[meaning]} {individual_iri(col["RelatedTo"], other)}')
                elif (col.get('type', 'raw') == 'raw' and not col.get('formula')
                      and (col.get('datatype') or '').lower() == 'boolean' and isinstance(value, bool)):
                    statements.append(
                        f'rdfs:subClassOf [ a owl:Restriction ; owl:onProperty {prop(class_table, name)} ; '
                        f'owl:hasValue {"true" if value else "false"} ]')
                elif (is_relationship(col) and not col.get('formula') and meaning is None
                      and col['RelatedTo'] in NAMES.class_tables):
                    for other in _split_multi(value):
                        statements.append(
                            f'rdfs:subClassOf [ a owl:Restriction ; owl:onProperty {prop(class_table, name)} ; '
                            f'owl:someValuesFrom {individual_iri(col["RelatedTo"], other)} ]')
            label = row.get('Name') if isinstance(row.get('Name'), str) and row.get('Name').strip() else key
            statements.append(f'rdfs:label {_turtle_string(label)}')
            lines.extend(_entity(individual_iri(class_table, key), 'owl:Class', statements))

    # A junction table between two class tables that IS a property is a table of
    # RESTRICTIONS: each row says every instance of the first kind has some such
    # value from the second. SemanticMappings can say more about the table: its
    # rows for a class are ALL that class has (owl:allValuesFrom: a closure
    # axiom), each row is a "has NO such value" (owl:complementOf), or the rows
    # DEFINE the class (owl:equivalentClass): it is exactly its named
    # superclasses that satisfy every row, so a reasoner places other classes
    # under it. One definition per class, gathered over every defining table.
    definitions: Dict[tuple, List[str]] = {}
    for table_name, (iri, start, end) in sorted(NAMES.junctions.items()):
        first, second = columns[(table_name, start)]['RelatedTo'], columns[(table_name, end)]['RelatedTo']
        if first not in NAMES.class_tables or second not in NAMES.class_tables:
            if NAMES.junction_options.get(table_name):
                raise SystemExit(
                    f"ERROR: SemanticMappings {table_name}: owl:allValuesFrom / owl:complementOf / "
                    f"owl:equivalentClass apply to a junction between two tables of CLASSES; {first} and "
                    f"{second} are not both one (map a relationship to rdfs:subClassOf or rdf:type first)")
            continue
        options = NAMES.junction_options.get(table_name, set())
        term = NAMES.term(iri)
        fillers: Dict[str, List[str]] = {}
        for row in (tables.get(table_name) or {}).get('data', []) or []:
            for a in _split_multi(row.get(start)):
                for b in _split_multi(row.get(end)):
                    if b not in fillers.setdefault(a, []):
                        fillers[a].append(b)
        says = 'no' if 'not' in options else 'some'
        lines.append(f'# === {table_name}: each row is "every <{start}> has {says} {term} <{end}>"'
                     + (', and the rows listed are all it has' if 'only' in options else '')
                     + (': the rows define the class' if 'defines' in options else '') + ' ===')
        for a in sorted(fillers):
            restrictions = []
            for b in fillers[a]:
                some = (f'[ a owl:Restriction ; owl:onProperty {term} ; '
                        f'owl:someValuesFrom {individual_iri(second, b)} ]')
                restrictions.append(f'[ a owl:Class ; owl:complementOf {some} ]' if 'not' in options else some)
            if 'only' in options:
                union = ' '.join(individual_iri(second, b) for b in fillers[a])
                restrictions.append(f'[ a owl:Restriction ; owl:onProperty {term} ; owl:allValuesFrom '
                                    + (f'[ a owl:Class ; owl:unionOf ( {union} ) ] ]' if len(fillers[a]) > 1
                                       else f'{union} ]'))
            if 'defines' in options:
                definitions.setdefault((first, a), []).extend(restrictions)
            else:
                for restriction in restrictions:
                    lines.append(f'{individual_iri(first, a)} rdfs:subClassOf {restriction} .')
        lines.append('')
    for (class_table, key), restrictions in sorted(definitions.items()):
        # the class's named superclasses: its relationships that mean rdfs:subClassOf
        definition = tables.get(class_table) or {}
        pk = get_pk_field(definition.get('schema', []), definition.get('data'))
        row = next((r for r in definition.get('data', []) or [] if str(r.get(pk)) == str(key)), {})
        parents = []
        for col in definition.get('schema', []):
            if NAMES.row_relations.get((class_table, col.get('name'))) == 'subClassOf':
                parents.extend(individual_iri(col['RelatedTo'], other) for other in _split_multi(row.get(col['name'])))
        members = ' '.join(parents + restrictions)
        lines.append(f'{individual_iri(class_table, key)} owl:equivalentClass '
                     f'[ a owl:Class ; owl:intersectionOf ( {members} ) ] .')
    if definitions:
        lines.append('')

    # The complete lists.
    for class_table, uses in sorted(typed_by.items()):
        members = ' '.join(individual_iri(class_table, key) for key in _row_keys(tables, class_table))
        if not members:
            continue
        for table_name, field, meaning in uses:
            if meaning == 'union':
                lines.append(f'# every {table_name} row is one of the {class_table} rows: the list is complete')
                lines.append(f'{cls(table_name)} owl:equivalentClass [ a owl:Class ; owl:unionOf ( {members} ) ] .')
                lines.append('')
            elif meaning == 'disjointUnion':
                lines.append(f'# every {table_name} row is exactly one of the {class_table} rows')
                lines.append(f'{cls(table_name)} owl:disjointUnionOf ( {members} ) .')
                lines.append('')
    return lines


def _restriction_lines(tables: Dict[str, Any], columns: Dict[tuple, Dict[str, Any]], colliding: set) -> List[str]:
    """What the schema already says about a table's rows, as axioms on its class.

      * a relationship that may not be blank (nullable: false): every row has
        some value of it from the related table (owl:someValuesFrom);
      * a relationship that holds one row: at most one (owl:maxCardinality 1).
        The same fields carry sh:maxCount 1 in rules.shacl.ttl;
      * a table's key identifies its rows (owl:hasKey), and the rows of a table
        are different individuals (owl:AllDifferent), without which "at most one"
        would merge two rows instead of finding the mistake.

    A closure's base property is transitive, and OWL 2 DL allows no cardinality
    on a transitive property (nor on the inverse of one).
    """
    lines: List[str] = []
    single_valued = discover_single_valued_fks(tables)
    # OWL 2 DL allows a cardinality only on a SIMPLE property: not a transitive
    # one (a closure's base property), nor the inverse of one.
    transitive = {closure_base_property(t, c) for (t, _), c in columns.items() if c.get('type') == 'closure'}
    not_simple = set(transitive)
    for fwd_key, rev_key in find_inverse_pairs(tables).items():
        pair = {prop(*fwd_key.split('.', 1)), prop(*rev_key.split('.', 1))}
        if pair & transitive:
            not_simple |= pair
    for table_name in sorted(t for t in tables if not t.startswith('_') and not t.startswith('$')):
        definition = tables[table_name]
        schema = definition.get('schema', [])
        if not schema:
            continue
        statements = []
        for col in schema:
            name = col.get('name', '')
            if not is_relationship(col) or name in colliding or col.get('formula'):
                continue
            term = prop(table_name, name)
            if NAMES.property_iri(table_name, name) in NAMES.annotation_properties:
                continue
            if col.get('nullable') is False:
                statements.append(f'rdfs:subClassOf [ a owl:Restriction ; owl:onProperty {term} ; '
                                  f'owl:someValuesFrom {cls(col["RelatedTo"])} ]')
            if term in single_valued.get(table_name, set()) and term not in not_simple:
                statements.append(f'rdfs:subClassOf [ a owl:Restriction ; owl:onProperty {term} ; '
                                  f'owl:maxCardinality "1"^^xsd:nonNegativeInteger ]')
        statements.append(f'owl:hasKey ( {KEY_PROP} )')
        lines.append(f'{cls(table_name)}')
        for i, statement in enumerate(statements):
            lines.append(f'    {statement}' + (' ;' if i < len(statements) - 1 else ' .'))
        lines.append('')
        keys = _row_keys(tables, table_name)
        if 1 < len(keys) <= ALL_DIFFERENT_LIMIT:
            members = ' '.join(individual_iri(table_name, key) for key in keys)
            lines.append(f'[] a owl:AllDifferent ; owl:distinctMembers ( {members} ) .')
            lines.append('')
    if lines:
        lines.insert(0, '# === What the schema says about each table\'s rows ===')
    return lines


def generate_ontology_owl(tables: Dict[str, Any]) -> str:
    """ontology.owl: the TBox, as a Turtle document."""
    return _with_turtle_prefixes(_ontology_lines(tables))


def _ontology_lines(tables: Dict[str, Any]) -> List[str]:
    """Generate OWL TBox (schema) from rulebook tables.

    One class per table and ONE property per IRI, however many tables' fields
    share it. Relationship fields are owl:ObjectProperty (edges between
    individuals), everything else owl:DatatypeProperty; a closure field declares
    its base property owl:TransitiveProperty so a reasoner derives the full
    reachability closure. Unambiguous inverse relationship pairs get
    owl:inverseOf, and the targets of a polymorphic relationship are disjoint.

    A property several tables share gets no rdfs:domain, and a range only when
    every use agrees on it: a domain or range is an inference, so two of them
    mean their intersection, which types every subject as every table (or leaves
    no value the property could hold).

    A term mapped `exact` to somebody else's vocabulary is used and declared,
    never labelled or constrained here: its own ontology says what it is.

    Back-reference relationships (a field named after the table it lists, the
    reverse side of a forward relationship) are SKIPPED: see
    colliding_relationship_names.
    """
    lines: List[str] = []
    inverse_pairs = find_inverse_pairs(tables)
    colliding = colliding_relationship_names(tables)
    schemas = {t: d.get('schema', []) for t, d in tables.items()
               if not t.startswith('_') and not t.startswith('$') and d.get('schema')}
    columns = {(t, c.get('name', '')): c for t, schema in schemas.items() for c in schema}

    lines.extend(_ontology_header())
    lines.append(f'# The key of the row an individual was made from, verbatim (its IRI is only a slug of it).')
    lines.extend(_entity(KEY_PROP, 'owl:DatatypeProperty', ['rdfs:range xsd:string', 'rdfs:label "key"']))

    class_links: Dict[str, List[tuple]] = {}
    property_links: Dict[tuple, List[tuple]] = {}
    for table, field, relation, iri in NAMES.links:
        (property_links.setdefault((table, field), []) if field else class_links.setdefault(table, [])
         ).append((relation, iri))
    declared: set = set()

    def declare(iri: str, types: str) -> None:
        """A term this file only refers to (the far side of a subClassOf or an
        equivalence) still has to be declared for the file to be OWL 2 DL."""
        if iri not in declared and NAMES.term(iri) not in defined:
            declared.add(iri)
            lines.append(f'{NAMES.term(iri)} a {types} .')
            lines.append('')

    defined = {cls(t) for t in schemas}

    # ---- Classes ----
    for table_name in sorted(schemas):
        class_term = cls(table_name)
        statements = []
        parents = NAMES.class_parents(table_name)
        for parent in parents:
            statements.append(f'rdfs:subClassOf {NAMES.term(parent)}')
        for relation, iri in sorted(class_links.get(table_name, [])):
            predicate = _LINK_PREDICATE.get(('class', relation), 'rdfs:seeAlso')
            statements.append(f'{predicate} {NAMES.term(iri) if predicate != "rdfs:seeAlso" else "<" + iri + ">"}')
        if NAMES.class_iri(table_name) not in NAMES.external:
            statements.append(f'rdfs:label "{table_name}"')
            description = tables[table_name].get('Description', '')
            if description:
                statements.append(f'rdfs:comment "{_esc_comment(description)}"')
        lines.append(f'# === Class: {table_name} ===')
        lines.extend(_entity(class_term, 'owl:Class', statements))
        for parent in parents:
            declare(parent, 'owl:Class')
        for relation, iri in class_links.get(table_name, []):
            if relation in ('equivalent', 'sub'):
                declare(iri, 'owl:Class')

    # ---- Properties: one block per IRI ----
    closure_bases: Dict[str, str] = {}      # base property term -> label
    uses_by_term: Dict[str, List[tuple]] = {}
    for (table_name, col_name), col in sorted(columns.items()):
        if col.get('type', 'raw') == 'closure':
            base = closure_base_property(table_name, col)
            if base:
                closure_bases.setdefault(base, col_name.replace('Closure', ''))
            continue
        if is_relationship(col) and col_name in colliding:
            continue
        uses_by_term.setdefault(prop(table_name, col_name), []).append((table_name, col_name, col))

    for term in sorted(set(uses_by_term) | set(closure_bases)):
        uses = uses_by_term.get(term, [])
        iri = NAMES.property_iri(uses[0][0], uses[0][1]) if uses else None
        is_object = term in closure_bases or any(is_relationship(c) for _, _, c in uses)
        plain = [(t, f) for t, f, c in uses if not is_relationship(c) and not c.get('formula')
                 and c.get('type', 'raw') == 'raw']
        if is_object and plain and iri not in NAMES.annotation_properties:
            # owl_names keeps these apart (a plain field named like a relationship
            # gets a name of its own), so only two mappings to one term get here.
            raise SystemExit(
                f"ERROR: {', '.join(f'{t}.{f}' for t, f, _ in uses)} share the property {term}: some are "
                f"relationships and {', '.join(f'{t}.{f}' for t, f in plain)} hold plain values. One property "
                f"cannot be both an object and a datatype property in OWL 2 DL.")
        statements = []
        if iri in NAMES.annotation_properties:
            types = 'owl:AnnotationProperty'
        elif is_object:
            types = 'owl:ObjectProperty' + (' , owl:TransitiveProperty' if term in closure_bases else '')
        else:
            types = 'owl:DatatypeProperty'
        external = iri in NAMES.external or iri in NAMES.annotation_properties
        if uses and not external:
            domains = sorted({cls(t) for t, _, _ in uses})
            if len(domains) == 1:
                statements.append(f'rdfs:domain {domains[0]}')
            # An object property's range is what its relationships point at (a
            # derived field of the same name reads one of them, and adds nothing).
            ranges = sorted({cls(c['RelatedTo']) for _, _, c in uses if is_relationship(c)} if is_object
                            else {datatype_to_xsd(c.get('datatype', 'string')) for _, _, c in uses})
            if len(ranges) == 1:
                statements.append(f'rdfs:range {ranges[0]}')
        for table_name, col_name, _ in uses:
            for relation, target in sorted(property_links.get((table_name, col_name), [])):
                predicate = _LINK_PREDICATE.get(('property', relation), 'rdfs:seeAlso')
                statement = f'{predicate} {NAMES.term(target) if predicate != "rdfs:seeAlso" else "<" + target + ">"}'
                if statement not in statements:
                    statements.append(statement)
        if not external:
            labels = sorted({f for _, f, _ in uses}) or [closure_bases[term]]
            statements.extend(f'rdfs:label "{label}"' for label in labels)
            comments = sorted({c.get('Description', '') for _, _, c in uses} - {''})
            if len(comments) == 1 and len(uses) == 1:
                statements.append(f'rdfs:comment "{_esc_comment(comments[0])}"')
        if term in closure_bases and not uses:
            lines.append(f'# {term} holds the edges whose transitive closure the rulebook counts')
        lines.extend(_entity(term, types, statements))
        for table_name, col_name, _ in uses:
            for relation, target in property_links.get((table_name, col_name), []):
                if relation in ('equivalent', 'sub'):
                    declare(target, types.split(' ')[0])

    # ---- Junction tables that ARE a property (SemanticMappings Table -> a property) ----
    # Each row of the table is one edge of the property, asserted beside the row
    # in individuals.ttl. The property is declared here; when it is the
    # ontology's own it also gets the two ends as its domain and range.
    junction_terms: set = set()
    for table_name, (iri, start, end) in sorted(NAMES.junctions.items()):
        term = NAMES.term(iri)
        if term in uses_by_term or term in closure_bases or term in junction_terms:
            continue
        junction_terms.add(term)
        statements = []
        if iri not in NAMES.external:
            statements.append(f'rdfs:domain {cls(columns[(table_name, start)]["RelatedTo"])}')
            statements.append(f'rdfs:range {cls(columns[(table_name, end)]["RelatedTo"])}')
            statements.append(f'rdfs:label "{table_name}"')
        lines.append(f'# every row of {table_name} is one {term} edge, from its {start} to its {end}')
        lines.extend(_entity(term, 'owl:ObjectProperty', statements))

    lines.extend(_row_class_lines(tables, columns))
    lines.extend(_restriction_lines(tables, columns, colliding))

    # ---- Classes defined by a field's value (SemanticMappings Table.Field=Value) ----
    for table_name, col_name, value, relation, iri in sorted(NAMES.conditional):
        col = columns.get((table_name, col_name)) or {}
        if is_relationship(col):
            filler = individual_iri(col['RelatedTo'], value)
        else:
            filler = value_to_turtle(value, col.get('datatype', 'string'))
        where = (f'[ a owl:Class ; owl:intersectionOf ( {cls(table_name)} [ a owl:Restriction ; '
                 f'owl:onProperty {prop(table_name, col_name)} ; owl:hasValue {filler} ] ) ]')
        if relation == 'see':
            continue    # "aligned" makes no logical statement, and there is no local term to annotate
        lines.append(f'# {table_name} rows whose {col_name} is {value}')
        if relation == 'sub':
            declare(iri, 'owl:Class')
            lines.append(f'{where[:-2]} ; rdfs:subClassOf {NAMES.term(iri)} ] .')
        else:
            lines.append(f'{NAMES.term(iri)} a owl:Class ;')
            lines.append(f'    owl:equivalentClass {where} .')
        lines.append('')

    # ---- OWL axioms (inverseOf only) ----
    #
    # NOTE on single-valuedness: a forward FK is single-valued, but we do NOT
    # declare it owl:FunctionalProperty. Under OWL's open-world / no-Unique-Name
    # semantics, FunctionalProperty is an INFERENCE rule: `x P y . x P z` entails
    # `y owl:sameAs z`. Single-valuedness is a *cardinality constraint*, not an
    # identity inference, so it is a SHACL `sh:maxCount 1` in rules.shacl.ttl
    # (generate_shacl_rules / discover_single_valued_fks).
    if inverse_pairs:
        emitted = []
        for fwd_key, rev_key in sorted(inverse_pairs.items()):
            fwd_table, fwd_name = fwd_key.split('.', 1)
            rev_table, rev_name = rev_key.split('.', 1)
            # Skip if either side is a collapsed multi-table back-reference: its
            # property was not emitted, so an inverseOf to it would dangle and
            # (worse) re-introduce the cross-domain type leak.
            if fwd_name in colliding or rev_name in colliding:
                continue
            fwd_prop = prop(fwd_table, fwd_name)
            rev_prop = prop(rev_table, rev_name)
            # An inverse holds for a PROPERTY, so for every table that uses it. A
            # name three tables share (HumanAgents.Roles, AIAgents.Roles,
            # AutomatedPipelines.Roles are all :roles) is not the inverse of the
            # relationship that points at just one of them: declared so, a
            # reasoner makes every role-holder a member of all three (disjoint)
            # classes and reports the ontology inconsistent.
            if len(uses_by_term.get(fwd_prop, [])) != 1 or len(uses_by_term.get(rev_prop, [])) != 1:
                continue
            if fwd_prop != rev_prop:
                emitted.append(f'{fwd_prop} owl:inverseOf {rev_prop} .')
        if emitted:
            lines.append('# === Inverse object-property pairs (reverse direction inferred) ===')
            lines.extend(emitted)
            lines.append('')

    # ---- Disjointness over sibling FK-target class groups ----
    # When N relationship fields on one table each point at a different target
    # class AND share a common name prefix (FilledBy*, AttributedTo*), those
    # target classes are mutually exclusive role-fillers → owl:disjointWith.
    # This is derived structurally (no hardcoded class names): a set of
    # same-prefixed single-valued FKs from one row means "exactly one of these
    # target types", i.e. the targets are disjoint.
    disjoint_groups = discover_disjoint_class_groups(tables)
    if disjoint_groups:
        lines.append('# === Disjoint class groups (mutually-exclusive FK targets) ===')
        for group in disjoint_groups:
            classes = sorted(cls(t) for t in group)
            for i, a in enumerate(classes):
                for b in classes[i + 1:]:
                    lines.append(f'{a} owl:disjointWith {b} .')
        lines.append('')

    return lines


def _singular(s: str) -> str:
    """Crude singularizer for matching a field-name suffix against a class stem.
    'HumanAgents' -> 'HumanAgent'. Only strips a trailing 's'."""
    return s[:-1] if s.endswith('s') else s


def discover_disjoint_class_groups(tables: Dict[str, Any]) -> List[set]:
    """Find sets of classes that are mutually-exclusive (polymorphic) FK targets.

    The ONLY pattern that proves disjointness structurally is a *polymorphic
    foreign key*: one table has >=2 relationship fields of the form
    `<sharedPrefix><TargetStem>`, where each field's suffix (after the shared
    prefix) names its OWN target class. That is the relational encoding of
    "exactly one of these N types fills this slot" — e.g.
        FilledByHumanAgent       -> HumanAgents
        FilledByAIAgent          -> AIAgents
        FilledByAutomatedPipeline-> AutomatedPipelines
    The suffix (HumanAgent / AIAgent / AutomatedPipeline) singular-matches the
    target class, so the targets are pairwise owl:disjointWith.

    We deliberately REJECT same-prefix coincidences where the suffix does NOT
    name the target (e.g. Workflows.WorkflowStatus -> WorkflowStatusConcepts vs
    Workflows.WorkflowSteps -> WorkflowSteps share prefix 'Workflow' but are not
    a polymorphic slot — 'Status' is not 'WorkflowStatusConcepts'). Those are
    distinct relations, not disjoint alternatives.
    """
    import collections as _c

    groups: List[set] = []
    for tname, tdef in tables.items():
        if tname.startswith('_') or tname.startswith('$'):
            continue
        rels = [c for c in tdef.get('schema', []) if is_relationship(c)]
        if len(rels) < 2:
            continue

        # Candidate polymorphic members: those whose name suffix matches their
        # target class (singularized). Group by the prefix that remains.
        members = []  # (prefix, target)
        for col in rels:
            name, target = col['name'], col['RelatedTo']
            stem = _singular(target)
            if name.endswith(stem) and len(name) > len(stem):
                prefix = name[:-len(stem)]
                members.append((prefix, target))

        # Bucket by shared prefix; a real polymorphic FK has >=2 members all
        # sharing the SAME leading prefix.
        by_prefix = _c.defaultdict(set)
        for prefix, target in members:
            by_prefix[prefix].add(target)
        for prefix, targets in by_prefix.items():
            if prefix and len(targets) >= 2:
                groups.append(set(targets))

    # Merge overlapping groups (same triad seen in two tables → one set).
    merged: List[set] = []
    for g in groups:
        placed = False
        for m in merged:
            if m & g:
                m |= g
                placed = True
                break
        if not placed:
            merged.append(set(g))
    return merged


def _split_multi(value: Any) -> List[str]:
    """A relationship value may be a single PK, a list, or a comma-joined
    string of PKs. Normalize to a list of non-empty PK strings."""
    if value is None:
        return []
    if isinstance(value, list):
        items = value
    else:
        items = str(value).split(',')
    return [s.strip() for s in items if s is not None and str(s).strip() != '']


def generate_individuals_ttl(tables: Dict[str, Any]) -> str:
    """individuals.ttl: the ABox the rules run over, as a Turtle document."""
    return _with_turtle_prefixes(_individual_lines(tables))


def generate_reasoner_document(tables: Dict[str, Any]) -> str:
    """ontology-with-individuals.ttl: the ontology and its rows in ONE document,
    in OWL 2 DL, for an ontology editor and a description-logic reasoner.

    Two files are two parses: an OWL tool that reads individuals.ttl on its own
    sees properties nobody declared and takes them for annotations. And the
    rules' ABox types a date xsd:date, which is not in the OWL 2 datatype map
    (HermiT stops at the first one). Here every individual is declared, and a
    date is midnight of that day as an xsd:dateTime. The facts are the same."""
    lines = _ontology_lines(tables)
    lines.append('# ' + '=' * 76)
    lines.append('# The rows')
    lines.append('# ' + '=' * 76)
    lines.append('')
    lines.extend(_individual_lines(tables, for_reasoner=True))
    return _with_turtle_prefixes(lines)


_XSD_DATE_LITERAL = re.compile(r'^"(\d{4}-\d{2}-\d{2})"\^\^xsd:date$')


def _individual_lines(tables: Dict[str, Any], for_reasoner: bool = False) -> List[str]:
    """Generate ABox (individuals/data) from rulebook tables.

    Individuals are keyed by PRIMARY KEY value (effortless-ntwf:<pk>), not positional index.
    Relationship fields emit owl:ObjectProperty EDGES to the target individual
    (effortless-ntwf:<targetPk>), resolved through the FK value — not string literals.
    Multi-valued FK values become multiple edges (no comma-joined strings).
    The reverse direction of an inverse pair is NOT emitted; the reasoner
    infers it via owl:inverseOf, which also removes the old empty `roles ""`
    noise. Junction edge-tables additionally project a DIRECT edge on the base
    property (e.g. precedesStep) between the two endpoints so the reasoner's
    owl:TransitiveProperty can chain them into the full closure.
    """
    lines = []
    pk_index = build_pk_index(tables)
    # The edges we SUPPRESS are the back-references — relationship fields whose
    # NAME collides across tables (Roles / WorkflowSteps / Workflow). Those are
    # the reverse direction of a forward FK; the forward edge carries the
    # relation and the reverse is queried forward. Using the colliding-name set
    # (rather than find_inverse_pairs' alphabetical pick) is correct: it never
    # accidentally drops a single-valued forward FK like FilledByHumanAgent.
    suppressed_rel_names = colliding_relationship_names(tables)

    # Collect direct junction-projected edges to emit in a dedicated block, so
    # the base transitive property carries real edges between endpoint
    # individuals (StepPrecedence row {FromStep, ToStep} → step :precedesStep step).
    junction_edges = []  # (subject_iri, base_prop, object_iri)
    # IRI -> "Table.PkField" that minted it. A key repeated within one table (or
    # two keys that slug alike) would mint ONE individual and merge both rows
    # into it — every field of one row silently overwritten by the other's.
    # Refuse, naming both rows. (A key shared by two TABLES is qualified by
    # individual_iri and does not collide.)
    minted: Dict[str, str] = {}

    for table_name, table_def in sorted(tables.items()):
        if table_name.startswith('_') or table_name.startswith('$'):
            continue

        schema = table_def.get('schema', [])
        data = table_def.get('data', [])
        if not schema or not data:
            continue

        pk_field = pk_index.get(table_name)

        # Find closure base property + junction column pair for this table, if
        # this table IS an edge table for some closure field somewhere.
        junction_for_table = _closure_junctions_for(table_name, tables)

        col_info = {}
        for col in schema:
            col_info[col.get('name', '')] = {
                'datatype': col.get('datatype', 'string'),
                'type': col.get('type', 'raw'),
                'related_to': col.get('RelatedTo'),
                'is_rel': is_relationship(col),
            }

        lines.append(f'# === Individuals: {table_name} ===')
        lines.append('')
        # The table's class, then every term the table is mapped to besides: a
        # query for the mapped term finds these rows without a reasoner.
        class_uri = ' , '.join([cls(table_name)] + [NAMES.term(parent) for parent in NAMES.class_parents(table_name)])

        for i, row in enumerate(data):
            pk_value = row.get(pk_field) if pk_field else None
            if pk_value is None or str(pk_value).strip() == '':
                # No identity = a malformed rulebook row. Minting a positional
                # IRI here would be a silent fallback (see CLAUDE.md): it would
                # paper over the bad row and let every FK that points at this PK
                # dangle against a fabricated subject. The PK IS the identity in
                # this graph — fail loudly with the exact row that's broken.
                raise ValueError(
                    f"{table_name}[{i}] has no primary-key value in field "
                    f"'{pk_field}' — cannot mint an individual IRI. Fix the "
                    f"rulebook row; the OWL substrate keys every individual by PK."
                )
            ind_uri = individual_iri(table_name, pk_value)
            owner = f'{table_name}.{pk_field}'
            if ind_uri in minted:
                raise ValueError(
                    f"{owner} = {pk_value!r} mints {ind_uri}, which {minted[ind_uri]} "
                    f"already minted. The OWL substrate keys every individual by its "
                    f"primary-key value (qualified by table only when two tables share "
                    f"it), so a key must be unique within its table, and two keys must "
                    f"not slug to the same IRI; the two rows would merge into a single "
                    f"individual. Give one of them a distinct key."
                )
            minted[ind_uri] = owner

            lines.append(f'{ind_uri} a {"owl:NamedIndividual , " if for_reasoner else ""}{class_uri} ;')

            # The key verbatim (the IRI local name is only a slug of it); see KEY_PROP.
            props = [f'    {KEY_PROP} {value_to_turtle(str(pk_value), "string")}']
            for col_name, info in col_info.items():
                # Calc/lookup/agg are ANSWERS produced by rules — never inputs.
                if info['type'] in ('calculated', 'lookup', 'aggregation', 'closure'):
                    continue

                value = row.get(col_name)
                if value is None:
                    continue

                if info['is_rel']:
                    # Skip back-reference edges (colliding names) — they are the
                    # reverse direction, recovered by querying the forward edge.
                    if col_name in suppressed_rel_names:
                        continue
                    target_table = info['related_to']
                    prop_uri = prop(table_name, col_name)
                    for fk in _split_multi(value):
                        obj_iri = individual_iri(target_table, fk)
                        props.append(f'    {prop_uri} {obj_iri}')
                    continue

                # Scalar datatype property
                prop_uri = prop(table_name, col_name)
                turtle_val = value_to_turtle(value, info['datatype'])
                if for_reasoner and turtle_val is not None:
                    # An empty cell is no value. (The rules' ABox keeps it as "",
                    # which their blank logic reads; to a reasoner "" is a string
                    # sitting on a property whose range is a date or a number.)
                    if str(value).strip() == '':
                        continue
                    day = _XSD_DATE_LITERAL.match(turtle_val)
                    if day:
                        turtle_val = f'"{day.group(1)}T00:00:00"^^xsd:dateTime'
                if turtle_val is not None:
                    props.append(f'    {prop_uri} {turtle_val}')

            # A relationship that means rdf:type: the row is an instance of the
            # class the related row is (SemanticMappings; _row_class_lines).
            for col_name, info in col_info.items():
                if NAMES.row_relations.get((table_name, col_name)) in ('type', 'union', 'disjointUnion'):
                    for kind in _split_multi(row.get(col_name)):
                        props.append(f'    a {individual_iri(info["related_to"], kind)}')

            if props:
                lines.append(' ;\n'.join(props) + ' .')
            else:
                lines[-1] = lines[-1].replace(' ;', ' .')
            lines.append('')

            # Junction projection: if this table is a closure edge table, emit a
            # direct base-property edge between the FromColumn and ToColumn
            # endpoint individuals.
            for jn in junction_for_table:
                from_pk = row.get(jn['from_col'])
                to_pk = row.get(jn['to_col'])
                if from_pk and to_pk:
                    from_iri = individual_iri(jn['endpoint_table'], from_pk)
                    to_iri = individual_iri(jn['endpoint_table'], to_pk)
                    junction_edges.append((from_iri, jn['base_prop'], to_iri))

    # Self-edge closures (e.g. Roles.DelegatesTo): the base property edges are
    # already asserted as ordinary relationship edges above (DelegatesTo is a
    # normal relationship field), so the transitive axiom in the TBox closes
    # them. Nothing extra to emit here.

    if junction_edges:
        lines.append('# === Junction-projected base edges (transitive closure seeds) ===')
        for (s, p, o) in junction_edges:
            lines.append(f'{s} {p} {o} .')
        lines.append('')

    # A junction table that IS a property (SemanticMappings): one edge per row,
    # from the row its first relationship field points at to the row its second does.
    for table_name, (iri, start, end) in sorted(NAMES.junctions.items()):
        if 'not' in NAMES.junction_options.get(table_name, set()):
            continue    # its rows say what a class does NOT have: there is no edge to assert
        table_def = tables.get(table_name) or {}
        related = {c.get('name'): c.get('RelatedTo') for c in table_def.get('schema', [])}
        edges = []
        for row in table_def.get('data', []) or []:
            for from_key in _split_multi(row.get(start)):
                for to_key in _split_multi(row.get(end)):
                    edges.append(f'{individual_iri(related[start], from_key)} {NAMES.term(iri)} '
                                 f'{individual_iri(related[end], to_key)} .')
        if edges:
            lines.append(f'# === {table_name}: each row is one {NAMES.term(iri)} edge ===')
            lines.extend(sorted(set(edges)))
            lines.append('')

    return lines


def closures_for_manifest(tables: Dict[str, Any]) -> List[Dict[str, str]]:
    """Every closure over a junction (an edge table with a from and a to column), as a
    consumer needs it to write the edges itself: one triple per row of edgeTable, from the
    individual its fromField names to the one its toField names, under `property` (a full
    IRI). individuals.ttl carries exactly these triples (_closure_junctions_for).

    A filtered closure is left out: its edges are constructed by a rule, from a field a rule
    may derive. So is a self-edge closure (ToColumn only): its edges are a field's own
    property, which the manifest already names."""
    out = []
    for tname, tdef in tables.items():
        if not isinstance(tdef, dict) or tname.startswith('_') or tname.startswith('$'):
            continue
        for col in tdef.get('schema', []):
            if col.get('type') != 'closure' or col.get('EdgeFilterColumn'):
                continue
            edge_table, from_col, to_col = col.get('EdgeTable'), col.get('FromColumn'), col.get('ToColumn')
            if not (edge_table and from_col and to_col):
                continue
            term = closure_base_property(tname, col)
            iri = term[1:-1] if term.startswith('<') else NAMES._expand(term, f'closure {tname}.{col.get("name")}')
            out.append({'table': tname, 'field': col.get('name'), 'edgeTable': edge_table,
                        'fromField': from_col, 'toField': to_col, 'property': iri})
    return out


def _closure_junctions_for(table_name: str, tables: Dict[str, Any]) -> List[Dict[str, str]]:
    """If `table_name` is the EdgeTable of any closure field, return the
    junction projection spec(s): base property + from/to columns + the endpoint
    class both columns point at."""
    out = []
    for tname, tdef in tables.items():
        if tname.startswith('_') or tname.startswith('$'):
            continue
        for col in tdef.get('schema', []):
            if col.get('type') == 'closure' and col.get('EdgeTable') == table_name:
                if col.get('EdgeFilterColumn'):
                    # A filtered closure's edges depend on a field a rule may
                    # derive, so they are constructed by a rule
                    # (generate_filtered_closure_edge_rules), never seeded here.
                    continue
                from_col = col.get('FromColumn')
                to_col = col.get('ToColumn')
                base = closure_base_property(tname, col)
                # Endpoint class: the RelatedTo of the FromColumn relationship in
                # the edge table (both columns point at the same endpoint class
                # for a step→step / role→role precedence edge).
                endpoint_table = None
                for ec in tables.get(table_name, {}).get('schema', []):
                    if ec.get('name') == from_col and ec.get('RelatedTo'):
                        endpoint_table = ec['RelatedTo']
                        break
                if base and from_col and to_col and endpoint_table:
                    out.append({
                        'base_prop': base,
                        'from_col': from_col,
                        'to_col': to_col,
                        'endpoint_table': endpoint_table,
                    })
    return out


# =============================================================================
# LOOKUP / AGGREGATION SPARQL GENERATORS
#
# These are cross-individual joins, not scalar BINDs. Because the TBox emits
# every FK as an owl:ObjectProperty edge to the target individual (keyed by Iri),
# an INDEX(Target!{{Col}}, MATCH({{LocalFK}}, Target!{{PK}}, 0)) collapses to
# "follow the LocalFK edge, read Col on the target" — the MATCH against the PK is
# exactly what the edge already encodes. COUNTIFS becomes a sub-SELECT COUNT over
# the child individuals whose back-edge points at $this and whose criteria match.
# =============================================================================

INDENT = '                '  # matches the WHERE-body indentation in the template

_THIS_REF = re.compile(r'\$this\b')
# The aggregate sub-SELECTs of the rule being built, numbered so two of them in
# one rule (a ratio, a guard and its value) never project the same variable.
_AGG_SEQ = [0]

# What each SPARQL aggregate yields over NO rows. A sub-SELECT grouped by $this
# has no row at all for a focus node nothing matched, so the rule states the
# aggregate's empty value itself (None = unbound, as MIN / MAX of nothing are).
_AGG_EMPTY = {'COUNT': '0', 'SUM': '0', 'AVG': '0', 'MIN': None, 'MAX': None}


def _aggregate_block(table_name: str, aggregate: str, body: str,
                     per_child: Optional[str] = None) -> List[str]:
    """One aggregate over the rows `body` selects, bound to ?_result for $this.

    SHACL 5.3.1: "Subqueries must return all potentially pre-bound variables", so
    every sub-SELECT here projects $this and groups by it. A rule then means the
    same thing whether the engine pre-binds $this one focus node at a time or
    evaluates it once for all of them; a sub-SELECT that kept $this to itself
    counted every row of the child table for every parent under the second
    (Customers.OrderCount = 162, not 81).

    A body that reads $this gets `$this a <class>` first, so it is bound before
    any OPTIONAL reads one of its fields. A body that never names $this (a count
    over a whole table, a closure's inferred pairs) is left as it is: its single
    group, whose $this is unbound, joins every focus node.

    `per_child` is the aggregate that first reduces each ?child to one value
    (?cval), which `aggregate` then folds.
    """
    kind = aggregate.split('(', 1)[0].strip().upper()
    if kind not in _AGG_EMPTY:
        raise ValueError(f"unknown SPARQL aggregate {aggregate!r}")
    _AGG_SEQ[0] += 1
    var = f'?_agg{_AGG_SEQ[0]}'
    if _THIS_REF.search(body):
        body = f'{INDENT}        $this a {cls(table_name)} .\n{body}'
    if per_child:
        body = (f'{INDENT}        SELECT $this ?child ({per_child} AS ?cval) WHERE {{\n'
                f'{body}\n'
                f'{INDENT}        }} GROUP BY $this ?child')
    empty = _AGG_EMPTY[kind]
    return [
        f'{INDENT}OPTIONAL {{',
        f'{INDENT}    SELECT $this ({aggregate} AS {var}) WHERE {{',
        body,
        f'{INDENT}    }} GROUP BY $this',
        f'{INDENT}}}',
        (f'{INDENT}BIND({var} AS ?_result)' if empty is None
         else f'{INDENT}BIND(COALESCE({var}, {empty}) AS ?_result)'),
    ]


def _next_join_var(n: int) -> str:
    return f'?j{n}'


def _contains_index(expr: ExprNode) -> bool:
    """True if an INDEX(...) appears anywhere in the expression tree. Used to route
    a `calculated`-typed field that is really a cross-table lookup (INDEX/MATCH,
    possibly wrapped in IF/comparison) through the lookup generator instead of the
    scalar compiler, which has no INDEX."""
    if isinstance(expr, FuncCall):
        if expr.name == 'INDEX':
            return True
        return any(_contains_index(a) for a in expr.args)
    for attr in ('left', 'right', 'operand'):
        sub = getattr(expr, attr, None)
        if isinstance(sub, ExprNode) and _contains_index(sub):
            return True
    parts = getattr(expr, 'parts', None)
    if parts:
        return any(_contains_index(p) for p in parts)
    return False


def _contains_lookup(expr: ExprNode) -> bool:
    """True if LOOKUP(...) appears anywhere — route to the lookup generator."""
    if isinstance(expr, FuncCall):
        if expr.name == 'LOOKUP':
            return True
        return any(_contains_lookup(a) for a in expr.args)
    for attr in ('left', 'right', 'operand'):
        sub = getattr(expr, attr, None)
        if isinstance(sub, ExprNode) and _contains_lookup(sub):
            return True
    parts = getattr(expr, 'parts', None)
    if parts:
        return any(_contains_lookup(p) for p in parts)
    return False


_AGG_FUNCS = frozenset({
    'COUNTIFS', 'COUNTIF', 'SUMIFS', 'SUMIF',
    'AVERAGEIFS', 'AVERAGEIF', 'MAXIFS', 'MINIFS',
    'COUNT', 'SUM', 'AVERAGE', 'AVG', 'MAX', 'MIN',
})


def _contains_aggregation(expr: ExprNode) -> bool:
    """True if any COUNTIFS/SUMIFS/... appears anywhere in the expression tree.

    Used to route `calculated`- or `raw`-typed fields whose formula is actually
    a cross-row aggregation through build_aggregation_where, matching the same
    structural detection pattern as _contains_index/_contains_lookup.
    A QualifiedRef (Child!{{Col}}) anywhere in the arg-list is a strong signal
    that this is a cross-table aggregate (not a scalar function like COUNT()).
    We also check for the top-level aggregation function names explicitly so
    that bare AGG(Child!Col) forms (which carry a QualifiedRef) are caught.
    """
    if isinstance(expr, FuncCall):
        if expr.name in _AGG_FUNCS:
            # Is it actually a cross-table form? Check for QualifiedRef args.
            def _has_qref(e: ExprNode) -> bool:
                if isinstance(e, QualifiedRef):
                    return True
                for a in ('left', 'right', 'operand'):
                    s = getattr(e, a, None)
                    if isinstance(s, ExprNode) and _has_qref(s):
                        return True
                if isinstance(e, FuncCall):
                    return any(_has_qref(a) for a in e.args)
                return False
            if any(_has_qref(a) for a in expr.args):
                return True
        return any(_contains_aggregation(a) for a in expr.args)
    for attr in ('left', 'right', 'operand'):
        sub = getattr(expr, attr, None)
        if isinstance(sub, ExprNode) and _contains_aggregation(sub):
            return True
    parts = getattr(expr, 'parts', None)
    if parts:
        return any(_contains_aggregation(p) for p in parts)
    return False


def _is_target_key(table: str, column: str) -> bool:
    """True when `column` is `table`'s primary key: a MATCH on it finds at most one row, by erb:key."""
    pk = TABLE_PK_FIELD.get(table)
    return pk is None or pk == column


def _first_match_lookup(state: Dict[str, Any], local_field: str, target_table: str,
                        match_column: str, result_column: str) -> str:
    """MATCH({{local_field}}, Target!{{match_column}}, 0) on a column that is not the target's key, and the
    result column of the row it finds (docs/ERB-BUILD-PARAMETERS.md, fixed rules; 2026-12-03).

    The key is compared with the column MATCH names, stored or derived (a derived column is a property the
    rules have already put on the target row), as text: a value that is a row (an edge) by that row's key.
    Several rows may match; the first in the order of the target's key (the code-point order of erb:key, the
    byte order Postgres's COLLATE "C" uses) is taken. A blank key, or one the local row does not have,
    matches nothing, even a row whose column is blank.

    One OPTIONAL holds it all: the sub-SELECT finds the least matching key per $this (and projects $this,
    SHACL 5.3.1), and the target row with that key gives the result. Until 2026-12-03 INDEX ignored the MATCH
    column and always joined on the target's key, and LOOKUP gave every matching row's value."""
    n = state['counter'][0]; state['counter'][0] += 1
    v = f'?fm{n}'
    local_prop = prop(state['local_table'], local_field)
    target_class = cls(target_table)
    state['triples'].append(
        f'{INDENT}OPTIONAL {{ {{ SELECT $this (MIN({v}_pk) AS {v}_first) WHERE {{ '
        f'$this a {cls(state["local_table"])} ; {local_prop} {v}_k . '
        f'OPTIONAL {{ {v}_k {KEY_PROP} {v}_kk . }} BIND(COALESCE({v}_kk, STR({v}_k)) AS {v}_key) '
        f'FILTER({v}_key != "") '
        f'{v}_t a {target_class} ; {prop(target_table, match_column)} {v}_m ; {KEY_PROP} {v}_pk . '
        f'OPTIONAL {{ {v}_m {KEY_PROP} {v}_mk . }} '
        f'FILTER(COALESCE({v}_mk, STR({v}_m)) = {v}_key) '
        f'}} GROUP BY $this }} '
        f'{v}_row {KEY_PROP} {v}_first ; a {target_class} . '
        f'OPTIONAL {{ {v}_row {prop(target_table, result_column)} {v}_r . }} }}')
    return f'{v}_r'


def _compile_lookup_value(expr: ExprNode, state: Dict[str, Any]) -> str:
    """Recursively lower a lookup formula to a SPARQL value expression,
    appending any join triples to state['triples'] and collecting the
    OPTIONAL local-field bindings into state['locals'].

    Supports the two shapes the rulebook uses:
      INDEX(Target!{{ResultCol}}, MATCH({{LocalFK}}, Target!{{PK}}, 0))
      <the above> & "literal" & {{LocalScalar}}      (RelativePath pattern)
    """
    if isinstance(expr, Concat):
        # CONCAT genuinely needs strings, so coerce each part HERE — at the
        # string-building boundary. A part that resolves to an IRI (an FK ref, or a
        # lookup that copied an FK) must be reduced to its trailing LOCAL NAME (the
        # raw PK text Postgres concatenates), NOT its full URI — otherwise a name
        # like CONCAT(tilingRef, "#", code) emits
        # "https://w3id.org/effortless-ntwf#hex-strip#hex-01" instead of
        # "hex-strip#hex-01". A bare string literal is kept verbatim (so embedded
        # '/' path separators survive). Mirrors the scalar-Concat coercion.
        parts = []
        for p in expr.parts:
            c = _compile_lookup_value(p, state)
            if isinstance(p, LiteralString):
                parts.append(c)
            else:
                parts.append(f'IF(isIRI({c}), REPLACE(STR({c}), "^.*[#/]", ""), STR({c}))')
        return 'CONCAT(' + ', '.join(parts) + ')'

    if isinstance(expr, LiteralString):
        return f'"{escape_sparql_string(expr.value)}"'

    if isinstance(expr, LiteralInt):
        return str(expr.value)

    if isinstance(expr, LiteralBool):
        return 'true' if expr.value else 'false'

    if isinstance(expr, FieldRef):
        # A plain local scalar (e.g. {{WorkflowStepId}} tail of a RelativePath).
        # Return the bare var; if it feeds a CONCAT, the Concat case STR()-wraps
        # it. A standalone scalar lookup keeps its datatype.
        var = field_to_sparql_var(expr.name)
        state['locals'][expr.name] = var
        return var

    # ---- Scalar wrappers AROUND a lookup -------------------------------------
    # A lookup field is frequently not a bare INDEX but a scalar expression that
    # CONTAINS one, e.g.
    #   IndividualCausalMass = IF({{Individual}} = "", 0,
    #                             INDEX(Individuals!{{SumConfirmedCausalConfidence}},
    #                                   MATCH({{Individual}}, Individuals!{{IndividualId}}, 0)))
    # The guard ({{FK}} = "" → 0) protects the join from an empty FK. Previously
    # _compile_lookup_value only knew INDEX/CONCAT/scalars, so the surrounding
    # IF/comparison/arithmetic raised "unsupported lookup sub-expression: FuncCall"
    # and the rule was dropped — which broke the FIRST rung of the keystone ladder
    # (IndividualCausalMass / IndividualConfirmedNodeCount were never derived, so
    # every downstream gate and the keystone stayed unbound). We now lower these
    # wrapper nodes here, recursing through _compile_lookup_value so a nested INDEX
    # still appends its join triples to state['triples']. The emitted SPARQL mirrors
    # the scalar compiler (compile_to_sparql) operator-for-operator.
    if isinstance(expr, BinaryOp):
        # Normalize BLANK() operands to "" exactly as the scalar compiler does, so a
        # guard like {{Individual}} = BLANK() is a blank-check, not an IRI compare.
        if isinstance(expr.left, FuncCall) and expr.left.name == 'BLANK':
            expr = BinaryOp(op=expr.op, left=LiteralString(value=''), right=expr.right)
        if isinstance(expr.right, FuncCall) and expr.right.name == 'BLANK':
            expr = BinaryOp(op=expr.op, left=expr.left, right=LiteralString(value=''))
        left = _compile_lookup_value(expr.left, state)
        right = _compile_lookup_value(expr.right, state)
        op_map = {'=': '=', '<>': '!=', '<': '<', '<=': '<=', '>': '>', '>=': '>='}
        sparql_op = op_map.get(expr.op, '=')
        # IRI-vs-string equality + date-vs-string ordering coercions, mirroring
        # compile_to_sparql: a FieldRef may resolve to an IRI (an FK / FK-copy),
        # so an (in)equality vs a string literal compares on the trailing local
        # name; COALESCE(STR(x),"") keeps an UNBOUND optional null-safe (so the
        # `{{FK}} = ""` guard reads an absent FK as blank instead of voiding the IF).
        if expr.op in ('=', '<>'):
            if isinstance(expr.left, FieldRef) and isinstance(expr.right, LiteralString):
                blank = _is_blank_comparison(expr.left.name, expr.op, state.get('field_types'))
                if blank is not None:
                    return blank
            if isinstance(expr.right, FieldRef) and isinstance(expr.left, LiteralString):
                blank = _is_blank_comparison(
                    expr.right.name, '<>' if expr.op == '=' else '=', state.get('field_types'))
                if blank is not None:
                    return blank
            if isinstance(expr.left, FieldRef) and isinstance(expr.right, LiteralString):
                left = _local_text(left)
            elif isinstance(expr.right, FieldRef) and isinstance(expr.left, LiteralString):
                right = _local_text(right)
        elif expr.op in ('<', '<=', '>', '>='):
            if isinstance(expr.left, FieldRef) and isinstance(expr.right, LiteralString):
                left = f'STR({left})'
            elif isinstance(expr.right, FieldRef) and isinstance(expr.left, LiteralString):
                right = f'STR({right})'
        return f'({left} {sparql_op} {right})'

    if isinstance(expr, Arith):
        left = _compile_lookup_value(expr.left, state)
        right = _compile_lookup_value(expr.right, state)
        if expr.op == '/':
            return _quotient(left, right)
        return f'({left} {expr.op} {right})'

    if isinstance(expr, Neg):
        return f'(- {_compile_lookup_value(expr.operand, state)})'

    if isinstance(expr, UnaryOp):
        if expr.op == 'NOT':
            return f'(!({_compile_lookup_value(expr.operand, state)}))'
        raise ValueError(f"Unknown unary op in lookup: {expr.op}")

    if isinstance(expr, FuncCall) and expr.name in ('IF', 'AND', 'OR', 'NOT'):
        if expr.name == 'IF':
            if len(expr.args) < 2:
                raise ValueError("IF requires at least 2 arguments")
            cond = _compile_lookup_value(expr.args[0], state)
            then_val = _compile_lookup_value(expr.args[1], state)
            else_val = (_compile_lookup_value(expr.args[2], state)
                        if len(expr.args) > 2 else '""')
            return f'IF({cond}, {then_val}, {else_val})'
        if expr.name == 'NOT':
            if len(expr.args) != 1:
                raise ValueError("NOT requires 1 argument")
            return f'(!({_compile_lookup_value(expr.args[0], state)}))'
        joiner = ' && ' if expr.name == 'AND' else ' || '
        parts = [_compile_lookup_value(a, state) for a in expr.args]
        return '(' + joiner.join(parts) + ')'

    if isinstance(expr, FuncCall) and expr.name == 'LOOKUP':
        # LOOKUP(key, Target[LookupCol], Target[ResultCol]) — Airtable bracket syntax.
        if len(expr.args) != 3:
            raise ValueError("LOOKUP requires 3 arguments (key, lookup_column, result_column)")
        lookup_ref = expr.args[1]
        result_ref = expr.args[2]
        if not isinstance(lookup_ref, QualifiedRef) or not isinstance(result_ref, QualifiedRef):
            raise ValueError("LOOKUP lookup/result columns must be Table[Column] refs")
        if lookup_ref.table != result_ref.table:
            raise ValueError("LOOKUP lookup/result columns must name the same table")
        target_table = lookup_ref.table
        lookup_key = expr.args[0]
        if isinstance(lookup_key, QualifiedRef) and lookup_key.table == state.get('local_table'):
            lookup_key = FieldRef(name=lookup_key.column)
        if isinstance(lookup_key, FieldRef) and not _is_target_key(target_table, lookup_ref.column):
            return _first_match_lookup(state, lookup_key.name, target_table, lookup_ref.column, result_ref.column)
        target_class = f'{cls(target_table)}'
        lookup_prop = prop(target_table, lookup_ref.column)
        result_prop = prop(target_table, result_ref.column)
        key_val = _compile_lookup_value(expr.args[0], state)
        tvar = _next_join_var(state['counter'][0]); state['counter'][0] += 1
        lvar = _next_join_var(state['counter'][0]); state['counter'][0] += 1
        rvar = _next_join_var(state['counter'][0]); state['counter'][0] += 1
        state['triples'].append(
            f'{INDENT}OPTIONAL {{ {tvar} a {target_class} ; '
            f'{lookup_prop} {lvar} ; {result_prop} {rvar} . '
            f'FILTER((REPLACE(STR({lvar}), "^.*[#/]", "") = REPLACE(STR({key_val}), "^.*[#/]", "")) '
            f'|| ({tvar} = {key_val})) }}')
        return rvar

    if isinstance(expr, FuncCall) and expr.name == 'INDEX':
        # INDEX(Target!{{ResultCol}}, MATCH({{LocalFK}}, Target!{{TargetPK}}, 0))
        if len(expr.args) != 2:
            raise ValueError("INDEX requires 2 arguments (result-column, MATCH)")
        result_ref = expr.args[0]
        match_call = expr.args[1]
        if not isinstance(result_ref, QualifiedRef):
            raise ValueError("INDEX first argument must be Table!{{Column}}")
        if not (isinstance(match_call, FuncCall) and match_call.name == 'MATCH'):
            raise ValueError("INDEX second argument must be MATCH(...)")
        if len(match_call.args) < 2:
            raise ValueError("MATCH requires (lookup-value, lookup-array, [exact])")
        local_key = match_call.args[0]
        # The MATCH lookup-value names a field of the LOCAL row. Authors write it
        # two equivalent ways:
        #   MATCH({{Status}}, Statuses!{{StatuseId}}, 0)            -> FieldRef
        #   MATCH(Customers!{{Status}}, Statuses!{{StatuseId}}, 0)  -> QualifiedRef
        # The second is just the first with the local table named explicitly, so
        # accept it as long as the table IS the local table (a foreign table here
        # would mean a multi-hop lookup we don't compile). Normalize both to a
        # bare FieldRef on the local column.
        if isinstance(local_key, QualifiedRef):
            local_tbl = state.get('local_table')
            if local_tbl and local_key.table != local_tbl:
                raise ValueError(
                    f"MATCH lookup-value names table {local_key.table!r}, but the "
                    f"lookup lives on {local_tbl!r}; cross-table MATCH lookup-values "
                    f"are not supported (use the FK on the local row).")
            local_key = FieldRef(name=local_key.column)
        if not isinstance(local_key, FieldRef):
            raise ValueError("MATCH lookup-value must be a local {{field}}")
        target_pk_ref = match_call.args[1]
        if not isinstance(target_pk_ref, QualifiedRef):
            raise ValueError("MATCH lookup-array must be Target!{{PK}}")
        if target_pk_ref.table == result_ref.table and not _is_target_key(target_pk_ref.table, target_pk_ref.column):
            return _first_match_lookup(state, local_key.name, target_pk_ref.table,
                                       target_pk_ref.column, result_ref.column)

        # Resolve the target individual by MATCHING ITS PRIMARY-KEY VALUE, not by
        # dereferencing the local key as an object-property edge. This is the only
        # form that is correct for EVERY kind of FK:
        #
        #   - A relationship FK is emitted as an owl:ObjectProperty edge to the
        #     target node, but the node ALSO carries its PK as a datatype property
        #     (effortless-ntwf:<pkCol> "<pkValue>"), so PK-matching finds the same individual.
        #   - A *derived* FK — a lookup/calculated field whose value is a target
        #     PK STRING (e.g. GateDelegateRole = INDEX(Roles!{{DelegatesTo}}, ...))
        #     is NOT an edge at all; it is a plain literal. The old code emitted
        #     `$this effortless-ntwf:gateDelegateRole ?node` and bound ?node to the literal
        #     "ntwf-vp-engineering-role", then tried to read effortless-ntwf:filledByHumanAgent
        #     off a *string*, which matches nothing (or, under OWL-RL churn, every
        #     node) — the multi-valued garbage that broke chained lookups.
        #
        # Binding the local key as a SCALAR and joining it to the target's PK
        # property — anchored to the target class so the join can't wander to a
        # same-valued property on another table — resolves both cases identically.
        local_key_prop = prop(state['local_table'], local_key.name)
        target_class = f'{cls(target_pk_ref.table)}'
        result_prop = prop(result_ref.table, result_ref.column)

        kvar = _next_join_var(state['counter'][0]); state['counter'][0] += 1
        tvar = _next_join_var(state['counter'][0]); state['counter'][0] += 1
        keyvar = _next_join_var(state['counter'][0]); state['counter'][0] += 1
        rvar = _next_join_var(state['counter'][0]); state['counter'][0] += 1
        # ONE OPTIONAL holds the whole lookup: the local FK value, the key it
        # names, the target row with that key, the result column. (The parts
        # MUST share a block: as sibling OPTIONALs, a row with a blank FK leaves
        # the target free to match every row of its table, and the lookup pulls
        # the result column off all of them.)
        #
        # The target is found BY KEY, through erb:key, which every individual
        # carries verbatim: an index lookup. The key the FK names is the related
        # row's own key when the FK is an edge to a row (a true relationship, or
        # a lookup that copied one: whichever table that row is in), and the text
        # itself when the FK holds a key as text (a derived FK). The key is exact
        # for keys the IRI slugifier rewrites ("tess@example.com").
        #
        # Until 2026-11-25 the target was found by a FILTER comparing every row of
        # the target table with the FK value, as text with everything up to the
        # last # or / stripped: each lookup cost (rows) x (target rows) string
        # comparisons. One lookup over 18,790 rows took 50 seconds, and the four
        # of them on one table were most of the time the largest example took.
        kkvar = f'{keyvar}_of'
        state['triples'].append(
            f'{INDENT}OPTIONAL {{ $this {local_key_prop} {kvar} . '
            f'OPTIONAL {{ {kvar} {KEY_PROP} {kkvar} . }} '
            f'BIND(COALESCE({kkvar}, STR({kvar})) AS {keyvar}) '
            f'{tvar} {KEY_PROP} {keyvar} ; a {target_class} . '
            f'OPTIONAL {{ {tvar} {result_prop} {rvar} . }} }}')

        # NOTE: a lookup whose RESULT column is itself a relationship yields {rvar}
        # as the target individual's IRI; the extractor reduces that to its local
        # name. For a PK with special chars (an email, "tess@example.com") the local
        # name is the SLUGIFIED form ("tess-example.com"), which differs from the raw
        # PK Postgres stores. An earlier attempt to dereference one more hop to the
        # raw PK fixed therapist's ClientTherapist but OVER-BOUND talismans'
        # polymorphic-FK lookups (executing_human_agent etc. went multi-valued), a
        # net regression — so it's intentionally NOT done here. The residual
        # slug-vs-raw-PK delta on special-char PKs is handled leniently by the
        # comparator instead (see normalizeForCompare / punctuation-insensitive
        # string match), which treats "tess@example.com" ≡ "tess-example.com".

        # Return the bare looked-up value, NOT STR(rvar). A standalone lookup is a
        # straight copy of one field, so it must keep the source datatype — a
        # copied boolean stays boolean, a copied number stays numeric — or
        # downstream rules that AND/compare it break (a stringified "false" is
        # truthy in SPARQL). When this value feeds a CONCAT, the Concat case
        # re-wraps it in STR() at the string-building boundary.
        return rvar

    raise ValueError(f"unsupported lookup sub-expression: {type(expr).__name__}")


def build_lookup_where(table_name: str, expr: ExprNode,
                       field_types: Optional[Dict[str, str]] = None) -> str:
    """Build the WHERE body for a lookup field, binding ?_result via FK-edge
    traversal to the target individual."""
    state = {'triples': [], 'locals': {}, 'counter': [0], 'local_table': table_name,
             'field_types': field_types or {}}
    value_expr = _compile_lookup_value(expr, state)

    parts = [f'    $this a {cls(table_name)} .']
    for field_name, var in sorted(state['locals'].items()):
        parts.append(f'{INDENT}OPTIONAL {{ $this {prop(table_name, field_name)} {var} . }}')
    parts.extend(state['triples'])
    parts.append(f'{INDENT}BIND({value_expr} AS ?_result)')
    return '\n'.join(parts)


# A closure field (type == 'closure') materializes the transitive closure of a
# base owl:TransitiveProperty over an edge table. Postgres exposes that closure
# as the view vw_<edge_table_snake>_closure(from_id, to_id, is_inferred, ...);
# a rulebook COUNTIFS that rolls up the closure references that view by name.
# This registry lets the OWL aggregation generator recognize such a range and
# count the SAME pairs the view holds — directly over the reasoned transitive
# triples — so the count matches Postgres instead of returning 0. It is built
# once per generation from the schema (see generate_shacl_rules), keyed by the
# view name as it appears in formulas.
#   { "vw_step_precedence_closure": {
#        "base_prop": "effortless-ntwf:precedesStep",     # the transitive property
#        "edge_class": "StepPrecedence",        # asserted-edge junction class
#        "from_prop": "effortless-ntwf:fromStep",           # asserted edge's from-FK
#        "to_prop":   "effortless-ntwf:toStep" } }          # asserted edge's to-FK
CLOSURE_RELATIONS: Dict[str, Dict[str, str]] = {}

# (TableName, ColumnName) -> datatype, for every column in the rulebook. Lets the
# aggregation generator know when a SUMIFS sum-range is a DATE (where summation
# is nonsensical and the intent is "the latest matching value" → MAX) vs a number
# (true SUM). Populated by register_closure_relations (same single schema walk).
COLUMN_DATATYPES: Dict[tuple, str] = {}

# (ChildTable, ParentTable) -> the child's relationship column that points at the
# parent. Lets a BARE single-table aggregate AGG(Child!{{col}}) on the parent be
# scoped to "the parent's own children" by that back-FK. Populated alongside
# COLUMN_DATATYPES in register_closure_relations.
CHILD_PARENT_FK: Dict[tuple, str] = {}

# {(Table, Column)} for every relationship-typed column. Lets the aggregation
# generator tell an EDGE back-FK (object property, join on $this) from a RAW-STRING
# back-FK (literal, string-match against a parent field). Same single schema walk.
RELATIONSHIP_COLUMNS: set = set()

# (Table, Column) -> RelatedTo target table, for relationship columns. Lets a
# lookup whose RESULT column is a relationship dereference one more hop to the
# target's PK string (the raw FK value Postgres stores), instead of returning the
# slugified IRI local name.
COLUMN_RELATED_TO: Dict[tuple, str] = {}

# Table -> its primary-key FIELD name (first raw field). For the result-deref hop.
TABLE_PK_FIELD: Dict[str, str] = {}

# Set only by rules_for(junctions_as_edges=True), for a caller whose graph holds the rows of a table that IS a
# property (SemanticMappings, MappingKind property) as that property's edges and nothing else (rulebook-to-ontology).
# Then a count over such a table counts edges: COUNTIFS(Enrollments!{{School}}, Schools!{{SchoolId}}) is
# `?child sch:attends $this`. main() never sets it: rulebook-to-owl's own graph holds those rows as individuals.
JUNCTIONS_AS_EDGES = [False]
# (junction table, column) -> (end column, Target, Field): a lookup on a junction row that reads a field of the row
# one of its ends names, INDEX(Target!{{Field}}, MATCH({{End}}, Target!{{Key}}, 0)). Filled by rules_for.
JUNCTION_LOOKUPS: Dict[tuple, tuple] = {}


def _pk_field_name(table: str) -> str:
    """PK field name of a table (first raw field), from the registry."""
    return TABLE_PK_FIELD.get(table, 'Id')


def _snake(name: str) -> str:
    """PascalCase -> snake_case, matching the Postgres transpiler's view naming."""
    s = re.sub(r'([a-z0-9])([A-Z])', r'\1_\2', name)
    s = re.sub(r'([A-Z]+)([A-Z][a-z])', r'\1_\2', s)
    return s.lower()


def register_closure_relations(tables: Dict[str, Any]) -> None:
    """Populate CLOSURE_RELATIONS from every closure-typed field so a COUNTIFS
    over its view name can be counted against the reasoned transitive triples."""
    CLOSURE_RELATIONS.clear()
    COLUMN_DATATYPES.clear()
    CHILD_PARENT_FK.clear()
    RELATIONSHIP_COLUMNS.clear()
    COLUMN_RELATED_TO.clear()
    TABLE_PK_FIELD.clear()
    for tname, tdef in tables.items():
        if not isinstance(tdef, dict):
            continue
        pk_name = get_pk_field(tdef.get('schema', []), tdef.get('data'))
        if pk_name:
            TABLE_PK_FIELD[tname] = pk_name
        for col in tdef.get('schema', []):
            # Record every column's datatype (table-qualified) for SUMIFS routing.
            cname = col.get('name')
            if cname:
                COLUMN_DATATYPES[(tname, cname)] = col.get('datatype', 'string')
            # Record relationship columns (edge FKs) vs raw-string FKs.
            if is_relationship(col) and cname:
                RELATIONSHIP_COLUMNS.add((tname, cname))
                if col.get('RelatedTo'):
                    COLUMN_RELATED_TO[(tname, cname)] = col['RelatedTo']
            # Record child→parent back-FKs: a relationship column whose RelatedTo
            # names another table. (tname is the CHILD; RelatedTo is the PARENT.)
            if is_relationship(col) and col.get('RelatedTo'):
                CHILD_PARENT_FK.setdefault((tname, col['RelatedTo']), col['name'])
            if col.get('type') != 'closure':
                continue
            edge_table = col.get('EdgeTable')
            from_col = col.get('FromColumn')
            to_col = col.get('ToColumn')
            if not (edge_table and from_col and to_col):
                # Self-edge closures (only ToColumn) also exist (Roles.DelegatesTo).
                # Their asserted edges live on the OWNING row, not a junction; we
                # register what we can and let the counter handle the junction case
                # for now (the only COUNTIFS-over-closure in use is the junction one).
                continue
            edge_filter = col.get('EdgeFilterColumn')
            view_name = f'vw_{_snake(edge_table)}_closure'
            if edge_filter:
                view_name = f'{view_name}_where_{_snake(edge_filter)}'
            if view_name in CLOSURE_RELATIONS:
                raise ValueError(f"two closure fields materialize {view_name}; {tname}.{cname} duplicates one")
            endpoint_table = next((ec.get('RelatedTo') for ec in tables.get(edge_table, {}).get('schema', [])
                                   if ec.get('name') == from_col and ec.get('RelatedTo')), None)
            if not endpoint_table:
                raise ValueError(f"closure {tname}.{cname}: {edge_table}.{from_col} is not a relationship")
            base_prop = closure_base_property(tname, col)
            CLOSURE_RELATIONS[view_name] = {
                'base_prop': base_prop,
                'edge_class': edge_table,
                'from_prop': prop(edge_table, from_col),
                'to_prop': prop(edge_table, to_col),
                'filter_prop': prop(edge_table, edge_filter) if edge_filter else None,
                'filter_col': edge_filter or None,
                'endpoint_table': endpoint_table,
            }


def build_closure_count_where(table_name: str, expr: ExprNode, closure: Dict[str, str]) -> str:
    """Count transitive-closure pairs, filtered by is_inferred, to match the
    Postgres closure view. A pair (?a base+ ?b) is ASSERTED iff a junction edge
    individual exists with from=?a, to=?b; otherwise INFERRED. This is exactly
    the view's is_inferred semantics.

    The closure is computed with a SPARQL TRANSITIVE PROPERTY PATH (`base+`),
    NOT by relying on OWL-RL to pre-materialize the transitive edges. take-test
    runs pyshacl with inference='none' (full RDFS/OWL-RL inference mis-binds the
    multi-domain back-reference properties — see the injector's disjointness
    workaround), so `owl:TransitiveProperty` alone never expands. `base+` walks
    the reachability at query time, so the article's headline inference (4
    asserted edges -> 10 closure pairs, 6 inferred, incl. the never-asserted
    1->5) fires regardless of the reasoner's inference mode.

    The formula shape is COUNTIFS(<closureView>!{{IsInferred}}, TRUE/FALSE).

    SELF-REACH: COUNTIFS(<view>!{{FromId}}, Owner!{{PK}}, <view>!{{ToId}}, Owner!{{PK}})
    counts the pair ($this, $this) — 1 iff $this lies on a cycle, else 0. `base+`
    is one-or-more, so it returns ($this, $this) exactly when a path of length
    >= 1 leads back to $this — the same diagonal the Postgres closure view emits.
    """
    args = expr.args
    if len(args) == 4:
        return _build_closure_pair_where(table_name, args, closure)
    if len(args) != 2:
        raise ValueError(
            "closure COUNTIFS supports one (range, criteria) pair, or the self-reach "
            "pair (from_id = $this, to_id = $this)")
    range_ref = args[0]
    crit = args[1]

    base = closure['base_prop']
    edge_class = closure['edge_class']
    from_prop = closure['from_prop']
    to_prop = closure['to_prop']

    # ---- PER-ROW closure count: COUNTIFS(<view>!{{ToId|FromId}}, Owner!{{PK}}) ----
    # The criteria is a column reference to the CURRENT row's key ($this), not a
    # bool literal. We count closure pairs whose matched endpoint is $this:
    #   range = to_id   -> PREDECESSORS of $this :  COUNT WHERE ?a   base+ $this
    #   range = from_id -> SUCCESSORS  of $this :  COUNT WHERE $this base+ ?b
    # This mirrors the Postgres `COUNT(*) FROM <view> WHERE <endpoint> = <pk>` the
    # `closure` field type's view exposes, so the reasoner matches it. The reach is
    # the SPARQL transitive path `base+` (same primitive as the inferred/asserted
    # counts), so it fires under pyshacl inference='none'. ($this inside the
    # sub-SELECT is correlated, exactly as the child-rollup count does it.)
    # The per-row key is written two equivalent ways, BOTH naming $this's own PK:
    #   COUNTIFS(<view>!{{FromId}}, Owner!{{PK}})  -> QualifiedRef
    #   COUNTIFS(<view>!{{FromId}}, {{PK}})        -> bare local FieldRef
    # (ReachableStateCount uses the bare form: COUNTIFS(<view>!{{FromId}},
    # {{MachineStateId}}).) Both mean "count closure pairs whose matched endpoint is
    # $this", so accept the bare FieldRef too — same fall-through that the child-rollup
    # COUNTIFS path already fixed. The PK value isn't needed: the correlated $this in
    # the property-path already scopes the count to this row.
    if isinstance(crit, (QualifiedRef, FieldRef)):
        if not isinstance(range_ref, QualifiedRef):
            raise ValueError("closure per-row COUNTIFS range must be <view>!{{Column}}")
        col = _snake(range_ref.column)
        if col == 'to_id':
            path = f'{INDENT}        ?a {base}+ $this .'
        elif col == 'from_id':
            path = f'{INDENT}        $this {base}+ ?b .'
        else:
            raise ValueError(
                "closure per-row COUNTIFS range must be the view's from_id/to_id "
                f"column, got {range_ref.column!r}")
        parts = [
            f'    $this a {cls(table_name)} .',
            *_aggregate_block(table_name, 'COUNT(*)', path),
        ]
        return '\n'.join(parts)

    # ---- AGGREGATE closure count: COUNTIFS(<view>!{{IsInferred}}, TRUE/FALSE) ----
    # TRUE() parses as a no-arg FuncCall; accept both that and a bare bool literal.
    want_inferred = None
    if isinstance(crit, LiteralBool):
        want_inferred = crit.value
    elif isinstance(crit, FuncCall) and crit.name in ('TRUE', 'FALSE'):
        want_inferred = (crit.name == 'TRUE')
    else:
        raise ValueError("closure COUNTIFS criteria must be TRUE()/FALSE() or a per-row key ref")

    # asserted := an edge individual of edge_class links ?a -> ?b directly.
    filter_prop = closure.get('filter_prop')
    asserted = (
        f'{INDENT}        EXISTS {{ ?e a {cls(edge_class)} ; {from_prop} ?a ; {to_prop} ?b'
        + (f' ; {filter_prop} true' if filter_prop else '') + ' . }'
    )
    inferred_filter = (
        f'{INDENT}        FILTER(NOT {asserted.strip()})' if want_inferred
        else f'{INDENT}        FILTER({asserted.strip()})'
    )
    # `{base}+` is a SPARQL transitive property path: ?a reaches ?b in one or
    # more hops. This materializes the closure at query time (no OWL-RL needed).
    inner = (
        f'{INDENT}        ?a {base}+ ?b .\n'
        f'{inferred_filter}'
    )
    parts = [
        f'    $this a {cls(table_name)} .',
        *_aggregate_block(table_name, 'COUNT(*)', inner),
    ]
    return '\n'.join(parts)


def _build_closure_pair_where(table_name: str, args: List[ExprNode], closure: Dict[str, str]) -> str:
    """COUNTIFS(<view>!{{FromId}}, <a>, <view>!{{ToId}}, <b>): 1 iff the closure
    holds the pair (a, b), else 0.

    Each endpoint is the current row itself (its own primary key: `$this`) or a
    field of the current row holding an endpoint's key, e.g. {{EntryStepId}}. A
    relationship field is already the endpoint individual; a text key is matched
    to the endpoint class's individual by primary key, as lookups match. With both
    endpoints = $this this is the self-reach count: 1 iff $this lies on a cycle.
    Any other shape is refused rather than approximated.
    """
    pk = _pk_field_name(table_name)
    endpoint_table = closure['endpoint_table']
    endpoint_class = f'{cls(endpoint_table)}'
    endpoint_pk_prop = prop(endpoint_table, _pk_field_name(endpoint_table))
    terms = {}
    bindings = []
    for range_ref, crit in ((args[0], args[1]), (args[2], args[3])):
        if not isinstance(range_ref, QualifiedRef):
            raise ValueError("closure two-pair COUNTIFS range must be <view>!{{FromId|ToId}}")
        endpoint = _snake(range_ref.column)
        if endpoint not in ('from_id', 'to_id') or endpoint in terms:
            raise ValueError("closure two-pair COUNTIFS must constrain from_id and to_id once each, "
                             f"got {range_ref.column!r}")
        if isinstance(crit, QualifiedRef):
            if crit.table != table_name:
                raise ValueError(f"closure COUNTIFS criteria must name a field of {table_name}, got {crit.table}")
            crit_field = crit.column
        elif isinstance(crit, FieldRef):
            crit_field = crit.name
        else:
            raise ValueError(f"closure two-pair COUNTIFS criteria must be a field of {table_name}, got {crit!r}")
        if crit_field == pk:
            terms[endpoint] = '$this'
            continue
        var = f'?_{endpoint}'
        key = f'{var}_key'
        crit_prop = prop(table_name, crit_field)
        if (table_name, crit_field) in RELATIONSHIP_COLUMNS:
            bindings.append(f'{INDENT}        $this {crit_prop} {var} .')
        else:
            bindings.append(
                f'{INDENT}        $this {crit_prop} {key} . {var} a {endpoint_class} ; {endpoint_pk_prop} {key}_pk . '
                f'FILTER( REPLACE(STR({key}_pk), "^.*[#/]", "") = REPLACE(STR({key}), "^.*[#/]", "") )')
        terms[endpoint] = var

    base = closure['base_prop']
    pair = '\n'.join([*bindings, f'{INDENT}        {terms["from_id"]} {base}+ {terms["to_id"]} .'])
    parts = [
        f'    $this a {cls(table_name)} .',
        *_aggregate_block(table_name, 'COUNT(*)', pair),
    ]
    return '\n'.join(parts)


def generate_filtered_closure_edge_rules(tables: Dict[str, Any],
                                         ranks: Optional[Dict[tuple, int]] = None) -> List[str]:
    """One rule per filtered closure: the base property holds only the edges whose
    EdgeFilterColumn is TRUE.

    An unfiltered closure's base edges are seeded straight into the ABox. A
    filtered one cannot be: its filter may be a derived field, which only a rule
    computes. So a rule on the endpoint class constructs `$this <base> ?to` for
    each outgoing edge that passes the filter; it reads the filter field, so the
    runner's dependency order evaluates it after that field and before any count
    that walks `<base>+`.
    """
    lines = []
    for view, rel in sorted(CLOSURE_RELATIONS.items()):
        if not rel.get('filter_prop'):
            continue
        endpoint = rel['endpoint_table']
        base_local = _local_name(rel['base_prop'])
        lines.append(f'# === Filtered closure edges for {view} ===')
        lines.append(f'{NAMES.shape(base_local + "Edge")} a sh:NodeShape ;')
        lines.append(f'    sh:targetClass {cls(endpoint)} ;')
        if ranks is not None:
            lines.append(f'    sh:order {ranks.get((CLOSURE_EDGES, view), 0)} ;')
        lines.append(f'    sh:rule [')
        lines.append(f'        a sh:SPARQLRule ;')
        lines.append(f'        rdfs:label "rule_{endpoint}_{base_local}" ;')
        lines.append(f'        sh:construct """')
        query = [
            f'            CONSTRUCT {{',
            f'                $this {rel["base_prop"]} ?_to .',
            f'            }}',
            f'            WHERE {{',
            f'    $this a {cls(endpoint)} .',
            f'    ?_edge a {cls(rel["edge_class"])} ; {rel["from_prop"]} $this ; '
            f'{rel["to_prop"]} ?_to ; {rel["filter_prop"]} true .',
            f'            }}',
        ]
        lines.extend(NAMES.sparql_prefixes('\n'.join(query), '            '))
        lines.extend(query)
        lines.append(f'        """ ;')
        lines.append(f'    ] .')
        lines.append('')
    return lines


def _row_text(var: str) -> str:
    """The text a value is compared by in a criteria: the related row's KEY when
    the value is an edge to a row, else the value as written. `_keyed` binds the
    key beside the value.

    Criteria used to compare both sides with everything up to the last # or /
    stripped. That made an edge and its key text agree, and also made any two
    IRIs kept as text agree whenever they ended alike (COUNTIFS over a column of
    IRIs counted .../pko#Step and .../p-plan#Step as one), while a relationship
    compared with a literal ("vt-cap-compliance-review") never matched."""
    return f'COALESCE({var}__key, STR({var}))'


def _keyed(var: str) -> str:
    """OPTIONAL binding of the key of the row `var` points at (see _row_text)."""
    return f'OPTIONAL {{ {var} {KEY_PROP} {var}__key . }}'


def _parse_excel_criteria(crit_text: str, cvar: str) -> str:
    """Turn an Excel COUNTIFS/SUMIFS criteria STRING into a SPARQL boolean.

    Excel encodes the operator INSIDE the criteria string:
      ">500" ">=0" "<10" "<=3" "<>x" "=foo"  or a bare value "foo" (equality).
    A numeric RHS compares numerically (xsd:double); a text RHS compares as string.
    `cvar` is the bound child-column variable.
    """
    s = (crit_text or '').strip()
    m = re.match(r'^\s*(<=|>=|<>|<|>|=)\s*(.*)$', s)
    op, rhs = ('=', s) if not m else (m.group(1), m.group(2).strip())
    sparql_op = {'=': '=', '<>': '!=', '<': '<', '<=': '<=', '>': '>', '>=': '>='}[op]
    # numeric RHS → numeric comparison; else string comparison.
    is_num = re.match(r'^-?\d+(\.\d+)?$', rhs) is not None
    if is_num:
        return f'(BOUND({cvar}) && xsd:double(STR({cvar})) {sparql_op} {rhs})'
    rhs_esc = escape_sparql_string(rhs)
    text = _row_text(cvar)
    if sparql_op == '=':
        return f'({text} = "{rhs_esc}")'
    if sparql_op == '!=':
        return f'({text} != "{rhs_esc}")'
    return f'({text} {sparql_op} "{rhs_esc}")'


def _build_global_aggregate(table_name: str, fn: str, col) -> str:
    """A bare AGG(Child!{{Col}}) whose Child has no back-FK to this parent means
    'aggregate that column over ALL rows of Child' (the single-parent / global
    rollup pattern, e.g. a lone Kitchen counting every Bell). Emit an unscoped
    sub-SELECT over the child class."""
    agg_map = {'COUNT': 'COUNT', 'SUM': 'SUM', 'AVERAGE': 'AVG', 'AVG': 'AVG',
               'MAX': 'MAX', 'MIN': 'MIN'}
    sparql_agg = agg_map[fn]
    child_class = f'{cls(col.table)}'
    col_prop = prop(col.table, col.column)
    if sparql_agg == 'COUNT':
        inner = f'{INDENT}        ?child a {child_class} .'
        agg = 'COUNT(?child)'
    else:
        # Coerce to number; SUM injects 0 for missing, others fold bound values only.
        inner = (f'{INDENT}        ?child a {child_class} .\n'
                 f'{INDENT}        OPTIONAL {{ ?child {col_prop} ?raw . }}\n')
        if sparql_agg == 'SUM':
            inner += f'{INDENT}        BIND(IF(BOUND(?raw), xsd:double(STR(?raw)), 0.0) AS ?v)'
        else:
            inner += f'{INDENT}        BIND(xsd:double(STR(?raw)) AS ?v)'
        agg = f'{sparql_agg}(?v)'
    return '\n'.join([
        f'    $this a {cls(table_name)} .',
        *_aggregate_block(table_name, agg, inner),
    ])


def _build_arith_aggregation(table_name: str, expr: Arith) -> str:
    """Handle arithmetic involving at least one aggregation sub-select.

    Covers: agg OP agg (SUMIFS/COUNTIFS ratio), agg OP scalar, scalar OP agg.
    Aggregation sides get independent sub-SELECTs bound to ?_lhs/?_rhs.
    Scalar sides are compiled as inline SPARQL expressions with OPTIONAL binds.
    Division guards against divide-by-zero.
    """
    def _sub_agg(sub_expr: ExprNode, var: str) -> str:
        body = build_aggregation_where(table_name, sub_expr)
        body = body.replace('AS ?_result)', f'AS {var})')
        return body

    op_map = {'+': '+', '-': '-', '*': '*', '/': '/'}
    op = op_map.get(expr.op, expr.op)

    lhs_is_agg = _contains_aggregation(expr.left)
    rhs_is_agg = _contains_aggregation(expr.right)

    extra_triples = []  # OPTIONAL binds for scalar sides

    if lhs_is_agg:
        lhs_body = _sub_agg(expr.left, '?_lhs')
        lhs_ref = '?_lhs'
    else:
        fb: Dict[str, str] = {}
        lhs_ref = compile_to_sparql(expr.left, fb, field_types={})
        extra_triples.extend(local_field_triples(table_name, fb, '    '))
        lhs_body = None

    if rhs_is_agg:
        rhs_body = _sub_agg(expr.right, '?_rhs')
        rhs_ref = '?_rhs'
    else:
        fb2: Dict[str, str] = {}
        rhs_ref = compile_to_sparql(expr.right, fb2, field_types={})
        extra_triples.extend(local_field_triples(table_name, fb2, '    '))
        rhs_body = None

    if op == '/':
        arith = f'IF(BOUND({rhs_ref}) && {rhs_ref} != 0, {lhs_ref} {op} {rhs_ref}, 0.0)'
    else:
        arith = f'{lhs_ref} {op} {rhs_ref}'

    parts = [f'    $this a {cls(table_name)} .']
    parts.extend(extra_triples)
    if lhs_body:
        parts.append(lhs_body.split('\n', 1)[1] if '\n' in lhs_body else lhs_body)
    if rhs_body:
        parts.append(rhs_body.split('\n', 1)[1] if '\n' in rhs_body else rhs_body)
    parts.append(f'    BIND({arith} AS ?_result)')
    return '\n'.join(parts)


def _build_scalar_over_aggregations(table_name: str, expr: ExprNode) -> str:
    """A scalar expression with aggregation(s) somewhere inside it —
    DATETIME_DIFF({{AsOf}}, MAXIFS(Child!{{At}}, ...), "days"), ROUND(SUMIFS(...)),
    COUNTIFS(...) > 0 — the general form of _build_arith_aggregation. Each
    aggregation becomes its own sub-SELECT bound to ?__aggN__; the outer scalar is
    compiled with those as if they were fields of the row."""
    aggs: List[ExprNode] = []

    def lift(node: ExprNode) -> ExprNode:
        if isinstance(node, FuncCall):
            if node.name in _AGG_FUNCS and _contains_aggregation(node):
                aggs.append(node)
                return FieldRef(name=f'__agg{len(aggs) - 1}__')
            return FuncCall(name=node.name, args=[lift(a) for a in node.args])
        if isinstance(node, BinaryOp):
            return BinaryOp(op=node.op, left=lift(node.left), right=lift(node.right))
        if isinstance(node, Arith):
            return Arith(op=node.op, left=lift(node.left), right=lift(node.right))
        if isinstance(node, UnaryOp):
            return UnaryOp(op=node.op, operand=lift(node.operand))
        if isinstance(node, Neg):
            return Neg(operand=lift(node.operand))
        if isinstance(node, Concat):
            return Concat(parts=[lift(p) for p in node.parts])
        return node

    lifted = lift(expr)
    if not aggs:
        raise ValueError("expected an aggregation inside the scalar expression")
    fb: Dict[str, str] = {}
    scalar = compile_to_sparql(lifted, fb, field_types={})
    parts = [f'    $this a {cls(table_name)} .']
    for i, agg in enumerate(aggs):
        var = field_to_sparql_var(f'__agg{i}__')
        fb.pop(f'__agg{i}__', None)
        body = build_aggregation_where(table_name, agg).replace('AS ?_result)', f'AS {var})')
        parts.append(body.split('\n', 1)[1] if '\n' in body else body)
    parts.extend(local_field_triples(table_name, fb, '    '))
    parts.append(f'    BIND({scalar} AS ?_result)')
    return '\n'.join(parts)


def _qualified_refs(node: ExprNode) -> List['QualifiedRef']:
    """Every Table!{{Column}} reference inside an expression, in order."""
    if isinstance(node, QualifiedRef):
        return [node]
    out: List[QualifiedRef] = []
    for f in getattr(node, '__dataclass_fields__', {}):
        v = getattr(node, f)
        for item in (v if isinstance(v, list) else [v]):
            if isinstance(item, ExprNode):
                out.extend(_qualified_refs(item))
    return out


def _unqualify(node: ExprNode) -> ExprNode:
    """The expression with each Table!{{Column}} read as a plain {{Column}}."""
    if isinstance(node, QualifiedRef):
        return FieldRef(name=node.column)
    if not isinstance(node, ExprNode) or not getattr(node, '__dataclass_fields__', None):
        return node
    kwargs = {}
    for f in node.__dataclass_fields__:
        v = getattr(node, f)
        if isinstance(v, list):
            kwargs[f] = [_unqualify(x) if isinstance(x, ExprNode) else x for x in v]
        elif isinstance(v, ExprNode):
            kwargs[f] = _unqualify(v)
        else:
            kwargs[f] = v
    return type(node)(**kwargs)


def _build_junction_aggregation_where(table_name: str, child_table: str, args: List[ExprNode], is_sum: bool,
                                      agg_kind: str) -> str:
    """A COUNTIFS over a table that IS a property, in a graph that holds its rows only as that property's edges
    (JUNCTIONS_AS_EDGES): the rows that name this row at one end are the edges at it, and ?child is the row each
    names at the other end. A criterion reads the other end, or a field of an end's row through a lookup the
    junction table declares (JUNCTION_LOOKUPS); any other column of the table holds nothing there, and is refused."""
    iri, start, end = NAMES.junctions[child_table]
    term = NAMES.term(iri)
    if is_sum or agg_kind != 'COUNT':
        raise ValueError(f"{child_table} IS the property {term}: its rows are edges, so they can be counted, not summed")
    back, crit = args[0], args[1]
    if not isinstance(back, QualifiedRef) or back.column not in (start, end) \
            or not isinstance(crit, (QualifiedRef, FieldRef)) \
            or (crit.column if isinstance(crit, QualifiedRef) else crit.name) != _pk_field_name(table_name):
        raise ValueError(f"{child_table} IS the property {term}: a count of its edges names this row's key at one "
                         f"end ({start} or {end}) first")
    other = start if back.column == end else end
    triples = [f'{INDENT}    ?child {term} $this .' if back.column == end else f'{INDENT}    $this {term} ?child .']
    filters = []
    for k in range(2, len(args), 2):
        rng, value = args[k], args[k + 1]
        if not isinstance(rng, QualifiedRef) or rng.table != child_table:
            raise ValueError("COUNTIFS criteria range must be Child!{{Column}}")
        cvar = f'?c{k}'
        if rng.column == other:
            triples.append(f'{INDENT}    BIND(?child AS {cvar}) {_keyed(cvar)}')
        elif rng.column == back.column:
            triples.append(f'{INDENT}    BIND($this AS {cvar}) {_keyed(cvar)}')
        elif (child_table, rng.column) in JUNCTION_LOOKUPS:
            end_column, target, field = JUNCTION_LOOKUPS[(child_table, rng.column)]
            node = '?child' if end_column == other else '$this'
            triples.append(f'{INDENT}    OPTIONAL {{ {node} {prop(target, field)} {cvar} . {_keyed(cvar)} }}')
        else:
            raise ValueError(f"{child_table} IS the property {term}: its rows are edges, and {rng.column} is neither "
                             f"of its ends nor a lookup through one, so no edge holds it")
        if isinstance(value, LiteralBool):
            filters.append(f'{INDENT}    FILTER(BOUND({cvar}) && {cvar} = {"true" if value.value else "false"})')
        elif isinstance(value, LiteralString):
            filters.append(f'{INDENT}    FILTER({_parse_excel_criteria(value.value, cvar)})')
        elif isinstance(value, LiteralInt):
            filters.append(f'{INDENT}    FILTER({cvar} = {value.value})')
        else:
            raise ValueError(f"unsupported COUNTIFS criteria over the edges of {term}: {type(value).__name__}")
    body = '\n'.join(triples + filters)
    return '\n'.join([f'    $this a {cls(table_name)} .', *_aggregate_block(table_name, 'COUNT(DISTINCT ?child)', body)])


def build_aggregation_where(table_name: str, expr: ExprNode) -> str:
    """Build the WHERE body for a COUNTIFS aggregation as a sub-SELECT COUNT.

    COUNTIFS(Child!{{BackFK}}, Parent!{{ParentPK}}, [Child!{{Col}}, Value]...)
    counts Child individuals whose BackFK edge points at $this and whose extra
    column criteria all hold. The first (range, criteria) pair is always the
    parent back-reference; remaining pairs are equality filters on the child.

    SPECIAL CASE: a COUNTIFS whose first range names a CLOSURE relation (a
    closure-typed field's view, e.g. vw_step_precedence_closure) counts pairs of
    the reasoned transitive closure, not child individuals. We route those to
    build_closure_count_where so the reasoner matches the Postgres closure view.

    ARITHMETIC OF AGGREGATIONS: SUMIFS(...)/COUNTIFS(...) or MAXIFS(...)-MINIFS(...)
    are handled by _build_arith_aggregation — two independent sub-SELECTs combined
    with arithmetic.
    """
    # Arithmetic involving at least one aggregation sub-expression.
    # Covers: agg OP agg (e.g. SUMIFS/COUNTIFS ratio), agg OP scalar, scalar OP agg.
    if isinstance(expr, Arith) and (_contains_aggregation(expr.left) or _contains_aggregation(expr.right)):
        return _build_arith_aggregation(table_name, expr)

    # IF(guard, blank_fallback, agg_or_arith) — guard wrapping an aggregation result.
    # Pattern: IF(COUNTIFS(...)=0, "", AVERAGEIFS(...)) or IF(agg=0, "", agg/agg).
    # Strategy: compute the "true" branch (the agg result) via build_aggregation_where,
    # compile the condition as a scalar SPARQL expression, and wrap the final BIND
    # with an IF that substitutes the fallback when the guard holds.
    if (isinstance(expr, FuncCall) and expr.name == 'IF'
            and len(expr.args) == 3
            and _contains_aggregation(expr)):
        cond_expr, false_val, true_expr = expr.args[0], expr.args[1], expr.args[2]
        # The "true" branch must itself be an aggregation or arith-on-aggregations.
        if _contains_aggregation(true_expr):
            # Build the agg WHERE body; it ends with a sub-SELECT that binds ?_result.
            agg_body = build_aggregation_where(table_name, true_expr)
            # Compile the condition. The condition often references LOCAL aggregation
            # values ($this fields) or bare counts — compile it as scalar SPARQL.
            # For IF(COUNTIFS(...)=0, ...) the condition is also aggregation-shaped;
            # compile it as a sub-SELECT count bound to ?_guard_count.
            if _contains_aggregation(cond_expr):
                # The condition is typically BinaryOp(agg_expr, "=", 0).
                # Extract the aggregation sub-expression (the left side of the comparison).
                guard_agg = cond_expr
                if isinstance(cond_expr, BinaryOp) and _contains_aggregation(cond_expr.left):
                    guard_agg = cond_expr.left
                # Replace ?_result binding in the guard agg with ?_guard_count.
                guard_body = build_aggregation_where(table_name, guard_agg)
                guard_body = guard_body.replace('AS ?_result)', 'AS ?_guard_count)')
                # The false_val (blank fallback) compiled as a SPARQL literal.
                field_bindings: Dict[str, str] = {}
                false_sparql = compile_to_sparql(false_val, field_bindings, field_types={})
                # Re-emit: guard sub-select first, then agg sub-select, then IF BIND.
                # Strip the leading `    $this a ... .` from agg_body (it's already in guard_body).
                # The guarded value is bound to its own variable: ?_result is bound
                # once, by the IF below (SPARQL refuses a BIND to a variable in scope).
                agg_lines = agg_body.replace('AS ?_result)', 'AS ?_guarded)').split('\n')
                # agg_body starts with `    $this a <class> .` — keep it.
                return '\n'.join([
                    agg_lines[0],              # `    $this a <class> .`
                    guard_body.split('\n', 1)[1],  # guard sub-SELECT (skip duplicate $this line)
                    '\n'.join(agg_lines[1:]),  # agg sub-SELECT
                    f'    BIND(IF(BOUND(?_guard_count) && ?_guard_count = 0, {false_sparql}, ?_guarded) AS ?_result)',
                ])
            else:
                # Scalar condition — compile directly.
                field_bindings = {}
                cond_sparql = compile_to_sparql(cond_expr, field_bindings, field_types={})
                false_sparql = compile_to_sparql(false_val, field_bindings, field_types={})
                agg_lines = agg_body.replace('AS ?_result)', 'AS ?_guarded)').split('\n')
                locals_triples = '\n'.join(local_field_triples(table_name, field_bindings, '    '))
                return '\n'.join(filter(None, [
                    agg_lines[0],
                    locals_triples,
                    '\n'.join(agg_lines[1:]),
                    f'    BIND(IF({cond_sparql}, {false_sparql}, ?_guarded) AS ?_result)',
                ]))
    # BARE single-table aggregate: COUNT/SUM/AVERAGE/MAX/MIN(Child!{{Col}}) with NO
    # criteria. Means "aggregate that column over the parent's own children".
    # Rewrite it into the equivalent COUNTIFS/-IFS with the inferred back-FK so the
    # one parser handles every form. The back-FK is the child's relationship column
    # pointing at this parent; if the child has none, the aggregate is GLOBAL (over
    # all rows of that child) — handled below by emitting no parent-scope triple.
    BARE_AGG = {'COUNT': 'COUNTIFS', 'SUM': 'SUMIFS', 'AVERAGE': 'AVERAGEIFS',
                'AVG': 'AVERAGEIFS', 'MAX': 'MAXIFS', 'MIN': 'MINIFS'}
    if (isinstance(expr, FuncCall) and expr.name in BARE_AGG
            and len(expr.args) == 1 and isinstance(expr.args[0], QualifiedRef)):
        col = expr.args[0]
        fk = CHILD_PARENT_FK.get((col.table, table_name))
        if fk:
            # AGG(Child!Col) → AGG_IFS(Child!Col, Child!FK, {{<this-pk-ref>}})
            # We don't know the parent PK field name here, but the parent-scope
            # path only needs the back-FK edge to $this — a bare local FieldRef
            # criteria triggers exactly that (see form-(a) detection). Use a
            # sentinel local ref; its NAME is irrelevant to the edge join.
            args2 = [col, QualifiedRef(table=col.table, column=fk),
                     FieldRef(name='__this__')]
            if expr.name in ('COUNT',):
                # COUNT ignores the value-range; COUNTIFS takes (range, criteria...)
                args2 = [QualifiedRef(table=col.table, column=fk),
                         FieldRef(name='__this__')]
            expr = FuncCall(name=BARE_AGG[expr.name], args=args2)
        else:
            # Global aggregate (no parent FK): COUNT/AGG over ALL child rows.
            return _build_global_aggregate(table_name, expr.name, col)

    # COUNTIF (singular) is COUNTIFS with one pair; SUMIF likewise → SUMIFS.
    if isinstance(expr, FuncCall) and expr.name in ('COUNTIF', 'SUMIF', 'AVERAGEIF',
                                                    'MAXIF', 'MINIF'):
        expr = FuncCall(name=expr.name + 'S', args=expr.args)

    # COUNTIFS (count), and the value-range family SUMIFS / AVERAGEIFS / MAXIFS /
    # MINIFS — all share the (value_range, range1, criteria1, [range2, crit2]...)
    # shape (COUNTIFS just omits value_range), so they parse identically and differ
    # only in the SPARQL aggregate emitted at the end.
    VALUE_RANGE_AGGS = {'SUMIFS': 'SUM', 'AVERAGEIFS': 'AVG',
                        'MAXIFS': 'MAX', 'MINIFS': 'MIN'}
    # Anything else that still CONTAINS an aggregation is a scalar wrapped around
    # one (a function, a comparison, a concatenation): lift the aggregation(s)
    # out and compile the wrapper over their results.
    if (_contains_aggregation(expr)
            and not (isinstance(expr, FuncCall) and expr.name in _AGG_FUNCS)):
        return _build_scalar_over_aggregations(table_name, expr)
    if not (isinstance(expr, FuncCall) and
            (expr.name == 'COUNTIFS' or expr.name in VALUE_RANGE_AGGS)):
        raise ValueError(
            "aggregation formula must be COUNTIFS / SUMIFS / AVERAGEIFS / MAXIFS / "
            "MINIFS / COUNTIF / their bare AGG(Child!{{Col}}) forms")

    # value-range family: the value to aggregate is the FIRST arg; the rest are the
    # SAME (range, criteria) pairs COUNTIFS uses.
    is_sum = expr.name in VALUE_RANGE_AGGS
    agg_kind = VALUE_RANGE_AGGS.get(expr.name, 'COUNT')
    sum_range = None
    if is_sum:
        if len(expr.args) < 3:
            raise ValueError(f"{expr.name} requires a value_range plus at least one (range, criteria) pair")
        sum_range = expr.args[0]
        sum_expr = None
        if not isinstance(sum_range, QualifiedRef):
            # An expression over the child's columns, summed per child
            # (LargeOrderCount = SUMIFS(Orders!{{Total}}*0+1, ...) counts orders);
            # Postgres sums the expression the same way.
            refs = _qualified_refs(sum_range)
            if not refs or len({r.table for r in refs}) != 1:
                raise ValueError("SUMIFS first argument must be Child!{{ColumnToSum}} "
                                 "or an expression over one child table's columns")
            sum_expr = sum_range
            sum_range = refs[0]
        args = expr.args[1:]
    else:
        args = expr.args
    if len(args) < 2 or len(args) % 2 != 0:
        raise ValueError("aggregation requires an even number of (range, criteria) args")

    first_range = args[0]
    if isinstance(first_range, QualifiedRef) and first_range.table in CLOSURE_RELATIONS:
        if is_sum:
            raise ValueError("SUMIFS over a closure relation is not supported")
        return build_closure_count_where(table_name, expr, CLOSURE_RELATIONS[first_range.table])

    # First pair shape detection. Two legal forms:
    #   (a) PARENT-SCOPED: Child!{{BackFK}}, Parent!{{ParentPK}}
    #       — criteria is a QualifiedRef naming the parent's PK. The child is
    #         linked to $this via the BackFK object-property edge.
    #   (b) UNSCOPED VALUE-FILTER: Child!{{Col}}, <literal/TRUE/FALSE>
    #       — criteria is a literal. There is NO parent back-reference (e.g. a
    #         single-workflow model where every child belongs to the one parent,
    #         so the count is over ALL children matching the filter). The old
    #         code assumed (a) unconditionally and emitted `?child <col> $this`,
    #         which for a derived BOOLEAN column (IsAgentTypeChange, …) binds
    #         $this as the object of a bool property and matches nothing → 0.
    # Criteria pairs are a conjunction, so their order carries no meaning. The form
    # detection below keys on the FIRST pair, so when an author leads with a literal
    # (COUNTIFS(Child!{{Status}}, "Open", Child!{{Parent}}, Parent!{{ParentId}})),
    # move the first field-keyed pair to the front rather than mistaking the count
    # for an unscoped value filter.
    if not isinstance(args[1], (QualifiedRef, FieldRef)):
        keyed = next((i for i in range(2, len(args), 2) if isinstance(args[i + 1], (QualifiedRef, FieldRef))), None)
        if keyed is not None:
            args = [args[keyed], args[keyed + 1]] + [a for j, a in enumerate(args) if j not in (keyed, keyed + 1)]

    back_range = args[0]
    if not isinstance(back_range, QualifiedRef):
        raise ValueError("aggregation first range must be Child!{{Column}}")
    child_table = back_range.table
    if is_sum and sum_range.table != child_table:
        raise ValueError("SUMIFS sum_range and back-FK range must name the same child table")

    if JUNCTIONS_AS_EDGES[0] and child_table in NAMES.junctions:
        return _build_junction_aggregation_where(table_name, child_table, args, is_sum, agg_kind)

    triples = [f'{INDENT}    ?child a {cls(child_table)} .']
    filters = []

    first_crit = args[1]
    # Pairs to turn into value-filters. In form (a) that's pairs[2:]; in form (b)
    # the FIRST pair is itself a value-filter, so include it.
    #
    # Form (a) PARENT-SCOPED is signalled by the first criteria naming the parent's
    # key — authors write that two ways, BOTH meaning "link the child to $this via
    # the BackFK edge":
    #     COUNTIFS(Child!{{BackFK}}, Parent!{{ParentPK}})   -> QualifiedRef
    #     COUNTIFS(Child!{{BackFK}}, {{ParentPK}})          -> bare local FieldRef
    # The bare-FieldRef form (e.g. COUNTIFS(Assessments!{{Intelligence}},
    # {{IntelligencesId}})) is extremely common and used to fall through to form (b)
    # and then crash on "unsupported COUNTIFS criteria: FieldRef". Treat a leading
    # FieldRef criteria as the parent-key reference too.
    filter_start = 2
    if isinstance(first_crit, (QualifiedRef, FieldRef)):
        # (a) parent-scoped. The back-FK column links each child to THIS parent.
        # Two sub-cases by how the FK is stored:
        #   • RELATIONSHIP FK → an object-property EDGE to the parent individual;
        #     `?child <fk> $this` selects the parent's children directly.
        #   • RAW-STRING FK   → a plain literal (an email, a code) that EQUALS some
        #     field on the parent. The criteria names WHICH parent field (e.g.
        #     SUMIFS(Orders!RecentTotal, Orders!Customer, {{Name}}) → match
        #     Orders.Customer string == this customer's Name). An edge join would
        #     find nothing (the value isn't an IRI), silently yielding 0 — the bug
        #     behind customer-crm's lifetime_sales=0. So string-match instead.
        back_fk_prop = prop(child_table, back_range.column)
        # The criteria field on the parent side.
        _crit_field = (first_crit.column if isinstance(first_crit, QualifiedRef)
                       else first_crit.name if isinstance(first_crit, FieldRef) else None)
        # SELF-REFERENTIAL "shared value" COUNTIFS: the back-range column and the
        # criteria name the SAME field, e.g. VenueConflictCount =
        # COUNTIFS(Events!{{Venue}}, {{Venue}}) — "count Events whose Venue equals
        # THIS event's Venue". That is NOT a child→$this edge (an event isn't a
        # venue); it's a value match child.Venue == $this.Venue. Force the
        # value-match path (skip the edge join) whenever the criteria field equals
        # the back-range column — works for both relationship- and raw-typed FKs.
        self_shared = (_crit_field is not None and _crit_field == back_range.column)
        # Is the back-FK column declared as a relationship (edge) or a raw string?
        fk_is_rel = (child_table, back_range.column) in RELATIONSHIP_COLUMNS
        # The edge join `?child <fk> $this` is only right when the criteria names
        # THIS row's own key. A criteria naming another field of this row —
        # COUNTIFS(StepExecutions!{{Step}}, StepTransitions!{{FromStep}}) counts
        # executions of the transition's ORIGIN step, not of the transition — must
        # match the child's FK against that field's value instead (the value-match
        # path below); the edge form silently counted 0 for every such witness.
        crit_is_own_key = (
            _crit_field is None
            or _crit_field == '__this__'
            or _crit_field == _pk_field_name(table_name)
            or (isinstance(first_crit, QualifiedRef) and first_crit.table != table_name))
        if fk_is_rel and not self_shared and crit_is_own_key:
            triples.append(f'{INDENT}    ?child {back_fk_prop} $this .')
        else:
            # Raw-string FK: child's FK value must equal the parent's criteria field.
            # Determine the parent field named by the criteria.
            if isinstance(first_crit, QualifiedRef):
                parent_field = first_crit.column
            elif isinstance(first_crit, FieldRef):
                parent_field = first_crit.name
            else:
                parent_field = None
            triples.append(f'{INDENT}    ?child {back_fk_prop} ?backfk . {_keyed("?backfk")}')
            # Compare on the trailing LOCAL NAME of both sides. The child's FK value
            # can resolve to an IRI rather than a literal — e.g. Sessions.Trainer is
            # a LOOKUP of Clients.Trainer, and Clients.Trainer is a relationship, so
            # the lookup carries the target IRI (effortless-ntwf:t-alex), whose
            # STR() is the full URI. The parent's criteria field is the bare PK
            # string ("t-alex"). STR(iri)=STR(literal) never matches → count 0
            # (the trainers.total_sessions=0 bug). Stripping to the local name makes
            # the compare hold whether the FK is an IRI edge or a literal.
            if parent_field and parent_field != '__this__':
                triples.append(
                    f'{INDENT}    $this {prop(table_name, parent_field)} ?backpv . {_keyed("?backpv")}')
                filters.append(f'{INDENT}    FILTER({_row_text("?backfk")} = {_row_text("?backpv")})')
            else:
                # No usable parent field → the child FK names this row: by key.
                triples.append(f'{INDENT}    $this {KEY_PROP} ?_this_key .')
                filters.append(f'{INDENT}    FILTER({_row_text("?backfk")} = ?_this_key)')
    else:
        # (b) unscoped value-filter: the first pair is (Child!{{Col}}, value).
        filter_start = 0

    # (range, criteria) pairs → equality filters on the child.
    for k in range(filter_start, len(args), 2):
        rng = args[k]
        crit = args[k + 1]
        if not isinstance(rng, QualifiedRef):
            raise ValueError("COUNTIFS criteria range must be Child!{{Column}}")
        col_prop = prop(rng.table, rng.column)
        n = k
        cvar = f'?c{n}'
        triples.append(f'{INDENT}    OPTIONAL {{ ?child {col_prop} {cvar} . {_keyed(cvar)} }}')
        # Criteria value: TRUE/FALSE literal, a string/number literal, a comparison
        # string (">500", "<=3", "<>x"), or a local FieldRef (compare to $this's
        # value of that field).
        if isinstance(crit, LiteralBool):
            want = 'true' if crit.value else 'false'
            filters.append(f'{INDENT}    FILTER(BOUND({cvar}) && {cvar} = {want})')
        elif isinstance(crit, LiteralString):
            cmp = _parse_excel_criteria(crit.value, cvar)
            filters.append(f'{INDENT}    FILTER({cmp})')
        elif isinstance(crit, LiteralInt):
            filters.append(f'{INDENT}    FILTER({cvar} = {crit.value})')
        elif isinstance(crit, FieldRef):
            # Compare the child column to $this's own value of the named local field,
            # on trailing local name so an IRI-valued FK matches a literal PK.
            pvar = f'?p{n}'
            triples.append(f'{INDENT}    OPTIONAL {{ $this {prop(table_name, crit.name)} {pvar} . {_keyed(pvar)} }}')
            filters.append(f'{INDENT}    FILTER({_row_text(cvar)} = {_row_text(pvar)})')
        elif isinstance(crit, (FuncCall, BinaryOp, Concat, Arith)):
            # Computed criteria: e.g. IF({{Alias}}<>"", {{Alias}}, {{Domain}}) — a
            # SPARQL expression evaluated per-row on $this, then compared to the child
            # column. Compile the criteria expression as a scalar SPARQL expression
            # (it references $this's fields, not the child's), bind it to a local var,
            # then filter the child column against that bound value.
            pvar = f'?p{n}'
            field_bindings: Dict[str, str] = {}
            sparql_crit = compile_to_sparql(crit, field_bindings, field_types={})
            triples.extend(local_field_triples(table_name, field_bindings, INDENT + '    '))
            triples.append(f'{INDENT}    BIND({sparql_crit} AS {pvar})')
            triples.append(f'{INDENT}    {_keyed(pvar)}')
            filters.append(f'{INDENT}    FILTER({_row_text(cvar)} = {_row_text(pvar)})')
        else:
            raise ValueError(f"unsupported COUNTIFS criteria: {type(crit).__name__}")

    # For SUMIFS, bind the value to sum off each matched child. COALESCE to 0 so a
    # child missing the literal contributes 0 (not UNDEF, which would void the SUM)
    # — and so the aggregate is 0, never UNDEF, when no child matches.
    if is_sum:
        sum_prop = prop(sum_range.table, sum_range.column)
        # A SUMIFS over a DATE/DATETIME column can't literally sum dates — and the
        # rulebook idiom for "LastPaymentDate = SUMIFS(Payments!PaymentDate, ...)"
        # means "the latest matching date". SPARQL SUM() over xsd:dateTime throws
        # ("does not have a numeric datatype"); MAX() is both valid and the right
        # answer (the reference engine returns the max date too). So route date
        # sum-ranges to MAX, numeric ones to SUM.
        sum_dt = (COLUMN_DATATYPES.get((sum_range.table, sum_range.column), 'string')
                  or 'string').lower()
        is_date = sum_dt in ('date', 'datetime', 'timestamp')
        if sum_expr is not None:
            # Each child column the expression reads is bound off ?child under a
            # ?sr_ name (so it cannot meet a $this binding of the same field), then
            # the expression is the value to sum.
            sum_bindings: Dict[str, str] = {}
            sparql_sum = compile_to_sparql(_unqualify(sum_expr), sum_bindings, field_types={})
            for fname, var in sorted(sum_bindings.items(), key=lambda kv: -len(kv[1])):
                sparql_sum = re.sub(re.escape(var) + r'(?![A-Za-z0-9_])', '?sr_' + var[1:], sparql_sum)
            for fname, var in sorted(sum_bindings.items()):
                triples.append(f'{INDENT}    OPTIONAL {{ ?child {prop(child_table, fname)} ?sr_{var[1:]} . }}')
            triples.append(f'{INDENT}    BIND({sparql_sum} AS ?sumraw)')
            is_date = False
            sum_dt = 'number'
        else:
            triples.append(f'{INDENT}    OPTIONAL {{ ?child {sum_prop} ?sumraw . }}')
        if is_date:
            # Dates can't be SUM/AVG'd; the rulebook idiom (LastPaymentDate via
            # SUMIFS over a date column) means the latest/extreme matching date.
            # MIN for MINIFS, MAX for everything else. No COALESCE-to-0 (0 isn't a
            # date); MIN/MAX ignore unbound.
            triples.append(f'{INDENT}    BIND(?sumraw AS ?sumval)')
            agg = f'{"MIN" if agg_kind == "MIN" else "MAX"}(?sumval)'
        elif agg_kind in ('MAX', 'MIN') and sum_dt in ('string', 'text'):
            # MAX/MIN over a STRING column (e.g. LastSessionLabel = MAXIFS over a
            # string-typed "2026-04-16 am" column): aggregate the RAW string —
            # SPARQL MAX/MIN order strings lexically, which is correct for the
            # date-prefixed labels here. Numeric coercion would UNDEF the whole
            # thing ("2026-04-16 am" isn't a number) and yield None.
            triples.append(f'{INDENT}    BIND(STR(?sumraw) AS ?sumval)')
            agg = f'{agg_kind}(?sumval)'
        else:
            # Coerce the value to a number with xsd:double(STR(...)) before
            # aggregating. The column may arrive as a STRING literal even when it's
            # logically numeric (a rulebook declaring Ratings.Rating as
            # datatype:string). SPARQL SUM/AVG over a plain string literal throws
            # "does not have a numeric datatype"; the cast makes "5" aggregate as 5.
            # For SUM, a missing child contributes 0 (COALESCE) so it never voids the
            # aggregate. AVG/MAX/MIN must NOT inject a 0 (it would skew the result),
            # so they only fold BOUND values.
            if agg_kind == 'SUM':
                triples.append(
                    f'{INDENT}    BIND(IF(BOUND(?sumraw), '
                    f'xsd:double(STR(?sumraw)), 0.0) AS ?sumval)')
            else:
                triples.append(
                    f'{INDENT}    BIND(xsd:double(STR(?sumraw)) AS ?sumval)')
            agg = f'{agg_kind}(?sumval)'
        if is_date or agg_kind != 'SUM':
            # MAX, MIN and the average ignore a row that has no value, as they do in SQL. Each child is
            # reduced to one value first (below), and a child with none came out of that step unbound,
            # which voids the aggregate over all of them: the latest of three runs, one of them dated, was
            # blank. (SUM counts a blank as 0, above, so every child has a value there.)
            triples.append(f'{INDENT}    FILTER(BOUND(?sumval))')
    else:
        agg = 'COUNT(?child)'

    inner = '\n'.join(triples + filters)

    if is_sum:
        # CRITICAL: a value-range aggregate (SUM/AVG/MAX/MIN) must take ONE value
        # PER CHILD. A child's value column may itself be a DERIVED field that
        # carries MULTIPLE values from multi-pass SHACL (e.g. Invoices.Total / Balance
        # had a premature partial + the converged value). Reading ?sumval flat would
        # aggregate ALL of them — the gym "total_invoiced doubled" bug. So FIRST
        # collapse to one value per child via an inner GROUP BY ?child, THEN apply
        # the outer aggregate.
        #
        # Pick ONE value per child. The premature multi-pass values are partial
        # computations against not-yet-converged inputs; for a monotonic SUM/COUNT
        # the converged value is the per-child MAX, which also de-duplicates the
        # residue so the outer aggregate isn't inflated (the gym total_invoiced
        # doubling). (A signed-balance edge case — converged value not the extreme —
        # is a known residual; the deeper cure is residue-free calc rules.)
        inner_agg = 'MIN(?sumval)' if agg_kind == 'MIN' else 'MAX(?sumval)'
        parts = [
            f'    $this a {cls(table_name)} .',
            *_aggregate_block(table_name, f'{agg_kind}(?cval)', inner, per_child=inner_agg),
        ]
        return '\n'.join(parts)

    # COUNT: no value column, each matched child counts once.
    parts = [
        f'    $this a {cls(table_name)} .',
        *_aggregate_block(table_name, agg, inner),
    ]
    return '\n'.join(parts)


CLOSURE_EDGES = '__closure_edges__'   # pseudo-table: a filtered closure's edge rule


def _formula_dependencies(table_name: str, expr: ExprNode, tables: Dict[str, Any]) -> set:
    """The (Table, Field) pairs a formula reads: {{Field}} on its own table,
    Table!{{Field}} on another, and a closure view through the edge rule that
    builds it."""
    deps = set()

    def walk(node):
        if isinstance(node, FieldRef):
            deps.add((table_name, node.name))
        elif isinstance(node, QualifiedRef):
            if node.table in CLOSURE_RELATIONS:
                deps.add((CLOSURE_EDGES, node.table))
            else:
                deps.add((node.table, node.column))
        for f in getattr(node, '__dataclass_fields__', {}):
            v = getattr(node, f)
            for item in (v if isinstance(v, list) else [v]):
                if isinstance(item, ExprNode):
                    walk(item)
    walk(expr)
    return deps


# The generator's own vocabulary: bookkeeping terms that are nobody's domain terms.
# `$this erb:derived <property>`: the rule for <property> has run for this row.
# Only rules of a fixpoint group write it, so a rule of the group can tell "that
# row's value is blank" from "that row has not been computed yet".
DERIVED_PROP = f'{ERB_PREFIX}:derived'


def _field_dependencies(collected) -> Dict[tuple, set]:
    """(Table, Field) -> the (Table, Field) pairs its rule reads, for every rule,
    plus each filtered closure's edge rule (it reads its filter field)."""
    deps = {(r['table'], r['field']): set(r['deps']) for r in collected}
    for view, rel in CLOSURE_RELATIONS.items():
        if rel.get('filter_col'):
            deps[(CLOSURE_EDGES, view)] = {(rel['edge_class'], rel['filter_col'])}
    return deps


def _knots(deps: Dict[tuple, set]) -> List[List[tuple]]:
    """The strongly connected components of the field graph, each before the
    components that read it (Tarjan, iterative: a rulebook has thousands of fields).
    A component of one field that does not read itself is an ordinary field; any
    other is a knot: fields that depend on themselves."""
    index: Dict[tuple, int] = {}
    low: Dict[tuple, int] = {}
    on_stack = set()
    stack: List[tuple] = []
    out: List[List[tuple]] = []
    counter = 0
    for root in sorted(deps):
        if root in index:
            continue
        work = [(root, iter(sorted(d for d in deps[root] if d in deps)))]
        index[root] = low[root] = counter
        counter += 1
        stack.append(root)
        on_stack.add(root)
        while work:
            node, successors = work[-1]
            advanced = False
            for nxt in successors:
                if nxt not in index:
                    index[nxt] = low[nxt] = counter
                    counter += 1
                    stack.append(nxt)
                    on_stack.add(nxt)
                    work.append((nxt, iter(sorted(d for d in deps[nxt] if d in deps))))
                    advanced = True
                    break
                if nxt in on_stack:
                    low[node] = min(low[node], index[nxt])
            if advanced:
                continue
            work.pop()
            if work:
                parent = work[-1][0]
                low[parent] = min(low[parent], low[node])
            if low[node] == index[node]:
                component = []
                while True:
                    member = stack.pop()
                    on_stack.discard(member)
                    component.append(member)
                    if member == node:
                        break
                out.append(sorted(component))
    return out


def _rule_ranks(collected):
    """(ranks, groups).

    ranks: each rule's depth in the field DAG: 1 + the deepest derived field it
    reads (raw fields are depth 0). A filtered closure's edge rule sits one above
    its filter field.

    groups: (Table, Field) -> the name of its fixpoint group, for the fields of a
    knot (fields that depend on themselves through other rows: a task's depth is
    its parent's depth plus one). A knot is one node of the DAG: its rules share
    one depth, and are repeated until nothing is added (_guard_knots says why that
    gives exact values)."""
    deps = _field_dependencies(collected)
    ranks: Dict[tuple, int] = {}
    groups: Dict[tuple, str] = {}
    for component in _knots(deps):
        members = set(component)
        ranks_below = [ranks[d] for node in component for d in deps[node]
                       if d in deps and d not in members]
        rank = 1 + max(ranks_below, default=0)
        for node in component:
            ranks[node] = rank
        if len(component) > 1 or component[0] in deps[component[0]]:
            name = '.'.join(component[0])
            for node in component:
                groups[node] = name
    return ranks, groups


def _own_field(table_name: str, node: ExprNode) -> Optional[str]:
    """The field of THIS row a criteria or a MATCH key names, else None."""
    if isinstance(node, FieldRef):
        return node.name
    if isinstance(node, QualifiedRef) and node.table == table_name:
        return node.column
    return None


def _read_paths(table_name: str, expr: ExprNode) -> List[tuple]:
    """How a formula reaches every field it reads, as (kind, Table, Field, via):

      ('row', T, F, None)        F of this row
      ('lookup', T, F, fk)       F of the row this row's relationship `fk` points at
      ('children', T, F, fk)     F of the rows of T whose relationship `fk` points at this row
      ('other', T, F, None)      any other way (rows matched by a value, a closure view...)
    """
    paths: List[tuple] = []

    def walk(node):
        if isinstance(node, FieldRef):
            paths.append(('row', table_name, node.name, None))
            return
        if isinstance(node, QualifiedRef):
            where = (CLOSURE_EDGES, node.table) if node.table in CLOSURE_RELATIONS else (node.table, node.column)
            paths.append(('other', where[0], where[1], None))
            return
        if isinstance(node, FuncCall):
            name = node.name
            match = node.args[1] if len(node.args) > 1 else None
            if (name == 'INDEX' and len(node.args) == 2 and isinstance(node.args[0], QualifiedRef)
                    and isinstance(match, FuncCall) and match.name == 'MATCH' and len(match.args) >= 2):
                target = node.args[0]
                key = _own_field(table_name, match.args[0])
                if key is not None:
                    paths.append(('row', table_name, key, None))
                    edge = (table_name, key) in RELATIONSHIP_COLUMNS
                    paths.append(('lookup' if edge else 'other', target.table, target.column,
                                  key if edge else None))
                    return
            if name in _AGG_FUNCS and node.args and any(isinstance(a, QualifiedRef) for a in node.args):
                args = list(node.args)
                value = None
                if len(args) == 1:
                    value, pairs = args[0], []
                elif name.rstrip('S') in ('COUNTIF',):
                    pairs = args
                else:
                    value, pairs = args[0], args[1:]
                child = next((a.table for a in args if isinstance(a, QualifiedRef)), None)
                via = None
                if len(args) == 1:
                    via = CHILD_PARENT_FK.get((child, table_name))
                for i in range(0, len(pairs) - 1, 2):
                    rng, crit = pairs[i], pairs[i + 1]
                    own = _own_field(table_name, crit)
                    if (isinstance(rng, QualifiedRef) and (rng.table, rng.column) in RELATIONSHIP_COLUMNS
                            and COLUMN_RELATED_TO.get((rng.table, rng.column)) == table_name
                            and own in (_pk_field_name(table_name), '__this__')):
                        via = via or rng.column
                child_reads = [value] if value is not None else []
                for i in range(0, len(pairs) - 1, 2):
                    child_reads.append(pairs[i])
                    crit = pairs[i + 1]
                    own = _own_field(table_name, crit)
                    if own is not None:
                        if own != '__this__':
                            paths.append(('row', table_name, own, None))
                    else:
                        walk(crit)
                for read in child_reads:
                    for ref in _qualified_refs(read):
                        if ref.table in CLOSURE_RELATIONS:
                            paths.append(('other', CLOSURE_EDGES, ref.table, None))
                        elif via and ref.table == child:
                            paths.append(('children', ref.table, ref.column, via))
                        else:
                            paths.append(('other', ref.table, ref.column, None))
                return
        for f in getattr(node, '__dataclass_fields__', {}):
            v = getattr(node, f)
            for item in (v if isinstance(v, list) else [v]):
                if isinstance(item, ExprNode):
                    walk(item)

    walk(expr)
    return paths


def _guard_knots(collected, groups: Dict[tuple, str]) -> None:
    """Make every rule that a knot touches exact under plain repetition.

    A rule only ADDS triples, so a rule that fired for a row before the rows it
    reads were computed would leave a wrong value behind for good. So:

      * Each rule of a knot marks every row it has computed, blank result or not
        (`$this erb:derived <property>`), and fires for a row only when what it
        reads inside the knot is marked: this row's own field, the row its
        relationship points at, or every row whose relationship points at it.
        Repeating the group until nothing is added then computes each row exactly
        once, after its inputs. Rows that form a cycle themselves never become
        ready; the runner reports them.
      * Each rule DOWNSTREAM of a knot (it reads a knot's field, or a field that
        does) waits and marks the same way, so it never reads a field the knot
        has not reached yet. It may wait for the whole table: it is not part of
        the cycle, so that cannot deadlock.

    An engine that settles one sh:order before the next needs only the first; one
    that repeats the whole rule set until nothing changes needs both. Either way
    no cell is ever written twice.

    A knot whose reads cannot be guarded (rows matched by a value, not by a
    relationship; fields that read each other on the same row) has no order the
    rules can follow. It is refused, naming its fields: the alternative is a build
    that succeeds with wrong values in it."""
    if not groups:
        return
    by_key = {(r['table'], r['field']): r for r in collected}
    deps = _field_dependencies(collected)
    delayed = set(groups)
    grew = True
    while grew:
        grew = False
        for key, reads in deps.items():
            if key not in delayed and reads & delayed:
                delayed.add(key)
                grew = True
    knots: Dict[str, List[tuple]] = {}
    for key, name in groups.items():
        knots.setdefault(name, []).append(key)
    crosses_rows = {name: False for name in knots}

    for key in sorted(delayed):
        knot = groups.get(key)
        fields = ', '.join('.'.join(m) for m in sorted(knots[knot])) if knot else ''
        if key[0] == CLOSURE_EDGES:
            raise SystemExit(
                f"ERROR: the closure {key[1]} is filtered by a field that depends on fields "
                f"which depend on themselves ({', '.join('.'.join(m) for m in sorted(groups))}). "
                f"The OWL rules cannot order that; break the cycle in the rulebook.")
        rule = by_key[key]
        guards = []
        for kind, table, field, via in _read_paths(rule['table'], rule['expr']):
            if (table, field) not in delayed:
                continue
            if table == CLOSURE_EDGES:
                raise SystemExit(
                    f"ERROR: {rule['table']}.{rule['field']} counts the closure {field}, whose "
                    f"edges depend on fields that depend on themselves. The OWL rules cannot "
                    f"order that; break the cycle in the rulebook.")
            marked = prop(table, field)
            n = len(guards)
            same_knot = knot is not None and groups.get((table, field)) == knot
            if kind == 'row':
                guards.append(f'    FILTER EXISTS {{ $this {DERIVED_PROP} {marked} . }}')
            elif not same_knot:
                guards.append(
                    f'    FILTER NOT EXISTS {{ ?_wait{n} a {cls(table)} . '
                    f'FILTER NOT EXISTS {{ ?_wait{n} {DERIVED_PROP} {marked} . }} }}')
            elif kind == 'lookup':
                crosses_rows[knot] = True
                guards.append(
                    f'    FILTER NOT EXISTS {{ $this {prop(rule["table"], via)} ?_wait{n} . '
                    f'FILTER NOT EXISTS {{ ?_wait{n} {DERIVED_PROP} {marked} . }} }}')
            elif kind == 'children':
                crosses_rows[knot] = True
                guards.append(
                    f'    FILTER NOT EXISTS {{ ?_wait{n} {prop(table, via)} $this . '
                    f'?_wait{n} a {cls(table)} . '
                    f'FILTER NOT EXISTS {{ ?_wait{n} {DERIVED_PROP} {marked} . }} }}')
            else:
                raise SystemExit(
                    f"ERROR: the fields {fields} depend on themselves, and "
                    f"{rule['table']}.{rule['field']} reads {table}.{field} from rows it "
                    f"finds by a value, not through a relationship field. Nothing then says "
                    f"which rows a row must wait for, so the OWL rules would compute it from "
                    f"values that are not there yet. Reach those rows through a relationship "
                    f"(INDEX/MATCH on a relationship field, or a COUNTIFS/SUMIFS whose first "
                    f"pair is Child!{{{{Relationship}}}}, Parent!{{{{ParentId}}}}), or break the cycle.")
        first, _, rest = rule['where'].partition('\n')
        rule['where'] = '\n'.join([first, *sorted(set(guards)), rest])
        rule['marks'] = True
        rule['group'] = knot

    for name in sorted(knots):
        if not crosses_rows[name]:
            raise SystemExit(
                f"ERROR: the fields {', '.join('.'.join(m) for m in sorted(knots[name]))} read "
                f"each other on the SAME row, so none of them can be computed first. Break the "
                f"cycle in the rulebook.")


def _collect_rules(tables: Dict[str, Any]) -> tuple:
    """Every formula's rule, compiled: (collected, errors_by_table, field_errors, rule_count).

    collected: one dict per rule (table, field, label, where, target_prop, deps, expr, group, marks);
    errors_by_table: the '# Rule for ... - parse error' comment lines rules.shacl.ttl carries;
    field_errors: (table, field) -> the error, for a caller that reports it field by field (rules_for)."""
    # Register closure relations FIRST so a COUNTIFS over a closure view (e.g.
    # vw_step_precedence_closure) is recognized and counted against the reasoned
    # transitive triples rather than mis-generated as a child-rollup that finds 0.
    register_closure_relations(tables)

    rule_count = 0
    collected = []        # one dict per rule: table, field, label, where, target_prop, deps, expr, group
    errors_by_table: Dict[str, List[str]] = {}
    field_errors: Dict[tuple, str] = {}

    for table_name, table_def in sorted(tables.items()):
        if table_name.startswith('_') or table_name.startswith('$'):
            continue

        schema = table_def.get('schema', [])
        if not schema:
            continue

        # Collect calculated fields with formulas
        calc_fields = []
        for col in schema:
            formula = col.get('formula')
            if formula:
                calc_fields.append({
                    'name': col.get('name', ''),
                    'datatype': col.get('datatype', 'string'),
                    'type': col.get('type', 'calculated'),
                    'related_to': col.get('RelatedTo'),
                    'formula': formula
                })

        if not calc_fields:
            continue

        parse_errors = []
        field_types = {col.get('name', ''): col.get('datatype', 'string') for col in schema}

        # Generate a rule for each calculated field
        for calc in calc_fields:
            rule_name = f'rule_{table_name}_{calc["name"]}'
            _AGG_SEQ[0] = 0

            try:
                expr = parse_formula(calc['formula'])

                # Lookups (INDEX/MATCH, LOOKUP) and aggregations (COUNTIFS) are cross-
                # individual joins, not scalar BINDs on the current row. They get
                # dedicated generators that walk ObjectProperty edges / count
                # child individuals. Everything else compiles through the scalar
                # SPARQL path.
                # Route by what the formula ACTUALLY DOES, not only by its declared
                # type. Several rulebooks type a cross-table label/flag pull (an
                # INDEX/MATCH or LOOKUP, often wrapped in an IF blank-guard) as plain
                # `calculated` rather than `lookup` — e.g. VariantTypeLabel,
                # IndividualAncestryLabel, IsAncestryHoldout. Those reached the scalar
                # path and died on "Unknown function: INDEX", silently dropping the
                # rule. A formula containing INDEX is a lookup however it's labelled,
                # so detect it structurally and send it to the lookup generator (which
                # now also lowers the IF()/comparison/arith wrappers around the INDEX).
                is_lookupish = ((calc['type'] == 'lookup')
                                or _contains_index(expr)
                                or _contains_lookup(expr))
                is_aggregation = ((calc['type'] == 'aggregation')
                                  or _contains_aggregation(expr))
                if is_lookupish:
                    where_clause = build_lookup_where(table_name, expr, field_types)
                elif is_aggregation:
                    where_clause = build_aggregation_where(table_name, expr)
                else:
                    field_bindings = {}
                    sparql_expr = compile_to_sparql(expr, field_bindings, field_types)
                    # erbWholeNumber=by-field-type: a field declared integer holds an
                    # integer, rounded half away from zero (the oracle's ::integer cast).
                    if (calc.get('datatype') or '').lower() in ('integer', 'int') and calc['type'] != 'relationship':
                        sparql_expr = f'ROUND({sparql_expr})'
                    where_parts = [f'    $this a {cls(table_name)} .']
                    where_parts.extend(local_field_triples(table_name, field_bindings, '    '))
                    # A CALCULATED RELATIONSHIP — a formula-bearing field whose
                    # type is `relationship` — computes a foreign-key PK string
                    # (e.g. IF(flag,'verdict-at-risk','verdict-ok')). The CONSTRUCT
                    # must assert a real edge to that individual, not a string
                    # literal: the row of the related table whose key is that
                    # string. (Found by its key, not by building its IRI from the
                    # string: an IRI is a slug of the key, and can carry its table.)
                    if calc['type'] == 'relationship':
                        if not calc.get('related_to'):
                            raise ValueError("a calculated relationship needs RelatedTo")
                        where_parts.append(f'                BIND({sparql_expr} AS ?_target_key)')
                        where_parts.append(f'                ?_result a {cls(calc["related_to"])} ; {KEY_PROP} ?_key .')
                        where_parts.append(f'                FILTER(STR(?_key) = STR(?_target_key))')
                    else:
                        where_parts.append(f'                BIND({sparql_expr} AS ?_result)')
                    where_clause = '\n'.join(where_parts)

                collected.append({
                    'table': table_name, 'field': calc['name'], 'label': rule_name,
                    'where': where_clause, 'target_prop': prop(table_name, calc['name']),
                    'deps': _formula_dependencies(table_name, expr, tables),
                    'expr': expr, 'group': None, 'marks': False,
                })
                rule_count += 1

            except ErbTextFormatError as e:
                # A TEXT() format outside docs/ERB-TEXT-FUNCTION.md is a contract
                # violation, not a formula this tool merely lacks: fail the build.
                raise SystemExit(f"ERROR: {table_name}.{calc['name']}: {e} — formula: {calc['formula']}")
            except Exception as e:
                # Formula parsing failed — surface this loudly. Previously we
                # silently swallowed every error as a TTL comment, which let
                # the OWL substrate report 100% while 13 of 14 fields were
                # actually pre-baked into individuals.ttl as if they were raw
                # data. The audit on 2026-04-23 caught that. Now we (a) write
                # the comment as before (so the failure is visible in the
                # artifact) AND (b) emit a noisy stderr line so CI shows it.
                err_msg = f'# Rule for {calc["name"]} - parse error: {e}'
                parse_errors.append(err_msg)
                field_errors[(table_name, calc['name'])] = str(e)
                print(
                    f"OWL inject: PARSE ERROR for {table_name}.{calc['name']}: {e}",
                    file=sys.stderr,
                )

        if parse_errors:
            errors_by_table[table_name] = parse_errors
    return collected, errors_by_table, field_errors, rule_count


def _rule_shape_lines(rule: Dict[str, Any], rank: int) -> List[str]:
    """One rule's sh:NodeShape, as rules.shacl.ttl writes it."""
    table_name, field = rule['table'], rule['field']
    lines = [f'{NAMES.shape(table_name + "_" + field)} a sh:NodeShape ;',
             f'    sh:targetClass {cls(table_name)} ;',
             f'    sh:order {rank} ;']
    if rule['group']:
        # Repeat the shapes of one group until a pass adds nothing; the
        # group is done for a row once it holds erb:derived <erb:derives>.
        lines.append(f'    {ERB_PREFIX}:fixpointGroup "{rule["group"]}" ;')
        lines.append(f'    {ERB_PREFIX}:derives {rule["target_prop"]} ;')
    lines.append(f'    sh:rule [')
    lines.append(f'        a sh:SPARQLRule ;')
    lines.append(f'        rdfs:label "{rule["label"]}" ;')
    lines.append(f'        sh:construct """')
    query = [f'            CONSTRUCT {{',
             f'                $this {rule["target_prop"]} ?_result .']
    if rule['marks']:
        query.append(f'                $this {DERIVED_PROP} {rule["target_prop"]} .')
    query.extend([f'            }}', f'            WHERE {{', rule['where'], f'            }}'])
    # Each rule declares the prefixes it uses and no others, so it can be
    # lifted out and run on its own. (math: is XPath's, for SQRT.)
    lines.extend(NAMES.sparql_prefixes('\n'.join(query), '            '))
    lines.extend(query)
    lines.append(f'        """ ;')
    lines.append(f'    ] .')
    return lines


def generate_shacl_rules(tables: Dict[str, Any]) -> str:
    """Generate SHACL-SPARQL rules from formulas."""
    lines = []
    collected, errors_by_table, _, rule_count = _collect_rules(tables)

    # One shape per rule, ordered by the rule's depth in the field DAG (sh:order).
    # A SHACL engine applies shapes in sh:order, so one pass computes every field
    # after the fields it reads: no rule fires on a not-yet-derived input and
    # leaves a premature value behind (CONSTRUCT only adds, so a balance that
    # read 0 before its invoice total existed would keep both values).
    # Fields that depend on themselves through other rows are a fixpoint group:
    # one sh:order, guarded, repeated until nothing is added (_guard_knots).
    ranks, groups = _rule_ranks(collected)
    _guard_knots(collected, groups)
    for table_name in sorted({r['table'] for r in collected} | set(errors_by_table)):
        lines.append(f'# === Rules for {table_name} ===')
        for rule in collected:
            if rule['table'] != table_name:
                continue
            lines.extend(_rule_shape_lines(rule, ranks[(table_name, rule['field'])]))
        for err in errors_by_table.get(table_name, []):
            lines.append(err)
        lines.append('')

    # ---- Cardinality constraints for single-valued forward FKs ----
    # A forward FK holds exactly one target (sh:maxCount 1). This is the
    # constraint form of single-valuedness — it VALIDATES cardinality without the
    # individual-merging side effect that owl:FunctionalProperty would cause
    # under a reasoner (see note in generate_ontology_owl Pass 2). Polymorphic
    # FK arms (FilledByHumanAgent / ...) are each maxCount 1; the "exactly one
    # arm total" rule is a separate SPARQL constraint left to the witness fields.
    single_valued = discover_single_valued_fks(tables)
    if single_valued:
        lines.append('# === Cardinality: single-valued forward FK properties ===')
        for table_name in sorted(single_valued):
            props = single_valued[table_name]
            if not props:
                continue
            lines.append(f'{NAMES.shape(table_name + "Cardinality")} a sh:NodeShape ;')
            lines.append(f'    sh:targetClass {cls(table_name)} ;')
            for i, prop_uri in enumerate(sorted(props)):
                terminator = ' ;' if i < len(props) - 1 else ' .'
                lines.append(f'    sh:property [ sh:path {prop_uri} ; sh:maxCount 1 ]{terminator}')
            lines.append('')

    lines.extend(generate_filtered_closure_edge_rules(tables, ranks))

    lines.append(f'# Generated {rule_count} SHACL rules')

    return _with_turtle_prefixes(lines)


def _count_check(expr: ExprNode) -> Optional[Dict[str, Any]]:
    """A yes/no formula that compares a plain count of child rows with a whole number, COUNTIFS(Child!{{Link}},
    Parent!{{Key}}) <op> N, described for a caller that can say it as a SHACL Core cardinality: {table, column, op,
    value}. None for any other formula."""
    if not (isinstance(expr, BinaryOp) and expr.op in ('>', '>=', '<', '<=', '=') and isinstance(expr.right, LiteralInt)):
        return None
    count = expr.left
    if not (isinstance(count, FuncCall) and count.name.upper() == 'COUNTIFS' and len(count.args) == 2
            and isinstance(count.args[0], QualifiedRef) and isinstance(count.args[1], (QualifiedRef, FieldRef))):
        return None
    return {'table': count.args[0].table, 'column': count.args[0].column, 'op': expr.op, 'value': expr.right.value}


def rules_for(rulebook: Dict[str, Any], junctions_as_edges: bool = False, name: str = 'rulebook') -> Dict[str, Any]:
    """Every formula's SHACL-SPARQL rule as this tool compiles it, for another tool that writes the same rulebook's
    data in a graph of its own (rulebook-to-ontology). The rulebook's own __meta__ and SemanticMappings name every
    class, property and individual (owl_names), so a caller maps its terms there. main() is not involved and
    writes what it always wrote.

    ``junctions_as_edges``: the caller's graph holds a table that IS a property only as that property's edges (see
    JUNCTIONS_AS_EDGES). Returns {"rules": [{table, field, turtle (one sh:NodeShape, standalone Turtle), rank,
    group, target, reads ([table, field] pairs), count_check}], "errors": [{table, field, error}]}: every formula
    field is in one of the two."""
    global NAMES
    tables = {k: v for k, v in rulebook.items() if isinstance(v, dict) and 'schema' in v}
    NAMES = Names(rulebook, name)
    register_individual_owners(tables)
    JUNCTIONS_AS_EDGES[0] = junctions_as_edges
    JUNCTION_LOOKUPS.clear()
    try:
        if junctions_as_edges:
            for table, (_, start, end) in NAMES.junctions.items():
                for col in tables[table].get('schema', []):
                    try:
                        expr = parse_formula(col['formula']) if col.get('formula') else None
                    except Exception:   # noqa: BLE001  a formula that does not parse is reported by _collect_rules
                        continue
                    if (isinstance(expr, FuncCall) and expr.name.upper() == 'INDEX' and len(expr.args) >= 2
                            and isinstance(expr.args[0], QualifiedRef) and isinstance(expr.args[1], FuncCall)
                            and expr.args[1].name.upper() == 'MATCH' and isinstance(expr.args[1].args[0], FieldRef)
                            and expr.args[1].args[0].name in (start, end)):
                        JUNCTION_LOOKUPS[(table, col['name'])] = (expr.args[1].args[0].name, expr.args[0].table,
                                                                 expr.args[0].column)
        collected, _, field_errors, _ = _collect_rules(tables)
        ranks, groups = _rule_ranks(collected)
        _guard_knots(collected, groups)
        rules = []
        for rule in collected:
            key = (rule['table'], rule['field'])
            rules.append({'table': rule['table'], 'field': rule['field'], 'rank': ranks[key], 'group': rule['group'],
                          'target': rule['target_prop'], 'reads': sorted([list(d) for d in rule['deps']]),
                          'count_check': _count_check(rule['expr']),
                          'turtle': _with_turtle_prefixes(_rule_shape_lines(rule, ranks[key]))})
        return {'rules': rules, 'errors': [{'table': t, 'field': f, 'error': e} for (t, f), e in sorted(field_errors.items())]}
    finally:
        JUNCTIONS_AS_EDGES[0] = False
        JUNCTION_LOOKUPS.clear()


def discover_single_valued_fks(tables: Dict[str, Any]) -> Dict[str, set]:
    """table -> the properties of its relationships that hold ONE row.

    These get sh:maxCount 1 in the rules and owl:maxCardinality 1 in the
    ontology, so a field is only listed when nothing says it can hold several:

      * its name is not its related table's name (the plural back-reference
        convention: Workflows.WorkflowSteps lists many steps);
      * no row holds more than one value in it;
      * no row it could point at is listed by two rows of its inverse partner
        (ArtifactTypes.WorkflowArtifacts never names two artifacts in one cell
        when it is left to the artifacts to name their type, but two artifacts
        of one type are two values of it all the same);
      * it is not a closure's base property (transitive, so never single).

    Until 2026-11-25 this took the alphabetically first field of each inverse
    pair for the single-valued side, whichever way the pair ran: "at most one"
    landed on the to-many side of half of them. A reasoner reading it as an
    axiom found the ontology inconsistent.
    """
    pairs = find_inverse_pairs(tables)
    partner: Dict[str, str] = {}
    for a, b in pairs.items():
        partner[a] = b
        partner[b] = a
    columns = {(t, c.get('name')): c for t, d in tables.items() if isinstance(d, dict)
               for c in d.get('schema', [])}
    # Closure base props (transitive) must be excluded from maxCount 1.
    closure_bases = set()
    for tname, tdef in tables.items():
        if tname.startswith('_') or tname.startswith('$'):
            continue
        for col in tdef.get('schema', []):
            if col.get('type') == 'closure':
                base = closure_base_property(tname, col)
                if base:
                    closure_bases.add(base)

    def holds_several(table: str, field: str) -> bool:
        return any(len(_split_multi(row.get(field))) > 1
                   for row in (tables.get(table) or {}).get('data', []) or [] if isinstance(row, dict))

    def lists_a_row_twice(table: str, field: str) -> bool:
        """Two rows of `table` name the same row in `field`."""
        seen = set()
        for row in (tables.get(table) or {}).get('data', []) or []:
            if not isinstance(row, dict):
                continue
            for key in set(_split_multi(row.get(field))):
                if key in seen:
                    return True
                seen.add(key)
        return False

    out: Dict[str, set] = {}
    for tname, tdef in tables.items():
        if tname.startswith('_') or tname.startswith('$'):
            continue
        for col in tdef.get('schema', []):
            if not is_relationship(col):
                continue
            name = col['name']
            if name == col['RelatedTo'] or holds_several(tname, name):
                continue
            other = partner.get(f'{tname}.{name}')
            if other:
                other_table, other_field = other.split('.', 1)
                if (other_table, other_field) in columns and lists_a_row_twice(other_table, other_field):
                    continue
            prop_uri = prop(tname, name)
            if prop_uri in closure_bases:
                continue
            out.setdefault(tname, set()).add(prop_uri)
    return out


# =============================================================================
# CONCLUSIONS FROM ABSENCE
# =============================================================================

def conclusions_from_absence(tables: Dict[str, Any]) -> Dict[str, Any]:
    """Which derived fields rest on what is NOT in the rulebook.

    A description-logic reasoner assumes there may always be another row, so it
    never withdraws a conclusion. A rulebook can conclude from absence: a count
    or a rollup takes the rows listed for all the rows there are, and a blank
    test takes an empty cell for "no". Neither is wrong, but each is a closed
    reading, and a reader comparing the two models should be told where they
    are. This says, for one rulebook, exactly where:

      rollup   the field aggregates the rows of a table (COUNTIFS, SUMIFS...).
               `declaredComplete` is true when the rulebook SAYS that table's
               rows are all there are: a type table mapped to owl:unionOf /
               owl:disjointUnionOf, or a junction mapped to owl:allValuesFrom.
               Then the OWL output carries the same closure, and a reasoner can
               agree. Otherwise the count is the rulebook's alone.
      blank    the field tests a cell for being empty.
      inherits the field reads a field that is one of the above.

    A field in none of these never concludes from absence: what it says, a
    reasoner given the same facts would not contradict."""
    complete = {table for table, options in NAMES.junction_options.items() if 'only' in options}
    for (table, field), meaning in NAMES.row_relations.items():
        if meaning in ('union', 'disjointUnion'):
            column = next((c for c in tables[table].get('schema', []) if c.get('name') == field), {})
            if column.get('RelatedTo'):
                complete.add(column['RelatedTo'])

    direct: Dict[tuple, List[Dict[str, Any]]] = {}
    reads: Dict[tuple, set] = {}
    for table_name, definition in tables.items():
        if table_name.startswith('_') or table_name.startswith('$'):
            continue
        for col in definition.get('schema', []):
            if not col.get('formula'):
                continue
            key = (table_name, col.get('name', ''))
            try:
                expr = parse_formula(col['formula'])
            except Exception:
                continue        # reported where the rule is compiled
            bases: List[Dict[str, Any]] = []

            def walk(node):
                if isinstance(node, FuncCall):
                    if node.name in _AGG_FUNCS:
                        # The table aggregated is the one its first range names; a
                        # later Table!{{Field}} may be a criteria naming this row.
                        ranges = [ref for arg in node.args[:1] for ref in _qualified_refs(arg)]
                        if ranges:
                            child = ranges[0].table
                            bases.append({'kind': 'rollup', 'over': child,
                                          'declaredComplete': child not in CLOSURE_RELATIONS and child in complete})
                    if node.name == 'ISBLANK' and node.args and isinstance(node.args[0], FieldRef):
                        bases.append({'kind': 'blank', 'of': f'{table_name}.{node.args[0].name}'})
                if isinstance(node, BinaryOp) and node.op in ('=', '<>'):
                    for side, other in ((node.left, node.right), (node.right, node.left)):
                        if isinstance(side, LiteralString) and side.value == '' and isinstance(other, FieldRef):
                            bases.append({'kind': 'blank', 'of': f'{table_name}.{other.name}'})
                for f in getattr(node, '__dataclass_fields__', {}):
                    v = getattr(node, f)
                    for item in (v if isinstance(v, list) else [v]):
                        if isinstance(item, ExprNode):
                            walk(item)
            walk(expr)
            unique = []
            for base in bases:
                if base not in unique:
                    unique.append(base)
            direct[key] = unique
            reads[key] = {d for d in _formula_dependencies(table_name, expr, tables) if d != key}

    inherited: Dict[tuple, set] = {key: set() for key in direct}
    grew = True
    while grew:
        grew = False
        for key, deps in reads.items():
            for dep in deps:
                if dep in direct and (direct[dep] or inherited[dep]) and dep not in inherited[key]:
                    inherited[key].add(dep)
                    grew = True

    fields = []
    for key in sorted(direct):
        if not direct[key] and not inherited[key]:
            continue
        fields.append({'table': key[0], 'field': key[1], 'restsOn': direct[key],
                       'inherits': sorted(f'{t}.{f}' for t, f in inherited[key])})
    derived = len(direct)
    undeclared = sorted({base['over'] for entry in fields for base in entry['restsOn']
                         if base['kind'] == 'rollup' and not base['declaredComplete']})
    return {
        'derivedFields': derived,
        'fromAbsence': len(fields),
        'neverFromAbsence': derived - len(fields),
        'tablesCountedWithoutBeingDeclaredComplete': undeclared,
        'tablesDeclaredComplete': sorted(complete),
        'fields': fields,
    }


# =============================================================================
# MAIN
# =============================================================================

def main():
    # Define generated files for this substrate
    GENERATED_FILES = [
        'src/ontology.owl',
        'src/individuals.ttl',
        'src/rules.shacl.ttl',
        'src/manifest.json',
        'src/ontology-with-individuals.ttl',
        'test-answers.json',
        'test-results.md',
    ]

    # Handle --clean argument
    if handle_clean_arg(GENERATED_FILES, "OWL substrate: Removes generated ontology, individuals, and SHACL rules"):
        return

    env_output = os.environ.get("ERB_OUTPUT_DIR")
    script_dir = Path(env_output).resolve() if env_output else Path(__file__).resolve().parent

    # The three ontology artifacts (TBox / ABox / SHACL) are the *source* of the
    # OWL project and live under src/. The conformance harness files
    # (test-answers.json / test-results.md) stay at the substrate root where the
    # grader expects them. src/ is created if missing so a fresh build works.
    src_dir = script_dir / "src"
    src_dir.mkdir(parents=True, exist_ok=True)

    print("=" * 70)
    print("OWL Execution Substrate - Formula-to-SHACL Compiler")
    print("=" * 70)
    print()

    # Load the rulebook
    print("Loading rulebook...")
    try:
        rulebook = load_rulebook()
    except FileNotFoundError as e:
        print(f"ERROR: {e}")
        sys.exit(1)

    # Filter to just table definitions (exclude metadata keys)
    tables = {k: v for k, v in rulebook.items()
              if isinstance(v, dict) and 'schema' in v}

    print(f"Found {len(tables)} tables: {', '.join(tables.keys())}")
    configure_names(rulebook)
    print(f"Ontology: <{NAMES.ontology_iri}>  prefix {NAMES.prefix}: <{NAMES.namespace}>"
          + ("  (placeholder: the rulebook's __meta__ has no ontology_iri)" if NAMES.is_placeholder else ""))
    register_individual_owners(tables)

    # Count calculated fields
    total_calc = 0
    for table_name, table_def in tables.items():
        for col in table_def.get('schema', []):
            if col.get('formula'):
                total_calc += 1
    print(f"Found {total_calc} calculated fields to compile")

    print("\n" + "-" * 70)

    # Generate ontology.owl (TBox)
    print("\nGenerating src/ontology.owl (TBox - schema)...")
    ontology_content = generate_ontology_owl(tables)
    ontology_path = src_dir / "ontology.owl"
    ontology_path.write_text(ontology_content, encoding='utf-8')
    print(f"   Wrote: {ontology_path} ({len(ontology_content)} bytes)")

    # Generate individuals.ttl (ABox)
    print("\nGenerating src/individuals.ttl (ABox - data)...")
    individuals_content = generate_individuals_ttl(tables)
    individuals_path = src_dir / "individuals.ttl"
    individuals_path.write_text(individuals_content, encoding='utf-8')
    print(f"   Wrote: {individuals_path} ({len(individuals_content)} bytes)")

    # The ontology and its rows in one OWL 2 DL document, for an ontology editor
    # and a description-logic reasoner.
    print("\nGenerating src/ontology-with-individuals.ttl (TBox + ABox, OWL 2 DL)...")
    reasoner_path = src_dir / "ontology-with-individuals.ttl"
    reasoner_content = generate_reasoner_document(tables)
    reasoner_path.write_text(reasoner_content, encoding='utf-8')
    print(f"   Wrote: {reasoner_path} ({len(reasoner_content)} bytes)")

    # Generate rules.shacl.ttl
    print("\nGenerating src/rules.shacl.ttl (SHACL-SPARQL rules)...")
    rules_content = generate_shacl_rules(tables)
    rules_path = src_dir / "rules.shacl.ttl"
    rules_path.write_text(rules_content, encoding='utf-8')
    print(f"   Wrote: {rules_path} ({len(rules_content)} bytes)")

    # What a consumer needs to find the rulebook's cells in the graph: the class
    # of each table, the property of each field, the property that holds a row's
    # key. Nobody downstream rebuilds a name.
    import json as _json
    manifest_path = src_dir / "manifest.json"
    manifest = NAMES.manifest(tables, build_pk_index(tables))
    # Which derived fields conclude from what is absent (a count, a blank test),
    # and whether the rulebook declares the rows counted complete.
    manifest['conclusionsFromAbsence'] = conclusions_from_absence(tables)
    # Which triples are a closure's edges. They are no field's own property, so without this
    # a consumer that writes individuals from rows has no way to write them.
    manifest['closures'] = closures_for_manifest(tables)
    # How NOW() reads the clock: pinned when the rules were built (-p formula_now), or the runner's own now, which a
    # runner pins at run time (FORMULA_NOW, as every other engine reads it) by writing that instant, in this zone, for
    # each NOW() of the rules. Until 2026-12-20 a run could not pin the rules, so a value that reads the clock agreed
    # with the other engines only on the day it was built with the pin.
    manifest['now'] = {'pinnedAt': normalize_datetime_text(DEMO_NOW_DATETIME) if DEMO_NOW_DATETIME else None,
                       'timezone': ERB_PARAMS['erbTimezone']}
    absence = manifest['conclusionsFromAbsence']
    print(f"Conclusions from absence: {absence['fromAbsence']} of {absence['derivedFields']} derived fields "
          f"rest on a count, a rollup or a blank test"
          + (f"; counted without being declared complete: {', '.join(absence['tablesCountedWithoutBeingDeclaredComplete'][:8])}"
             if absence['tablesCountedWithoutBeingDeclaredComplete'] else ''))
    manifest_path.write_text(_json.dumps(manifest, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
    print(f"\nWrote: {manifest_path}")

    print("\n" + "=" * 70)
    print("Generation complete!")
    print("=" * 70)


if __name__ == "__main__" and len(sys.argv) > 1 and sys.argv[1] == '--rules-for':
    # python3 inject-into-owl.py --rules-for <rulebook.json> [--junctions-as-edges]: rules_for() as JSON on stdout.
    import json as _json
    _path = Path(sys.argv[2])
    _result = rules_for(_json.loads(_path.read_text(encoding='utf-8')), '--junctions-as-edges' in sys.argv[3:],
                        _path.stem.replace('-rulebook', ''))
    sys.stdout.write(_json.dumps(_result, ensure_ascii=False))
    sys.exit(0)

if __name__ == "__main__":
    main()