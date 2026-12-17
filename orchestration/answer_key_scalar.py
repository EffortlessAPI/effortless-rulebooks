"""Small independent expression grammar. Never import a substrate or evaluate code."""

import operator
import re
from functools import cache, lru_cache


class Unsupported(ValueError):
    pass


class Unknown(ValueError):
    pass


TOKEN = re.compile(r'{{[^{}]+}}|"(?:[^"]|"")*"|[0-9]+|[A-Za-z_]\w*|<>|>=|<=|[-+*(),&=<>]')
OPS = {
    "=": operator.eq,
    "<>": operator.ne,
    "<": operator.lt,
    ">": operator.gt,
    "<=": operator.le,
    ">=": operator.ge,
    "+": operator.add,
    "-": operator.sub,
    "*": operator.mul,
}
LEVELS = (("=", "<>", "<", ">", "<=", ">="), ("&",), ("+", "-"), ("*",))


@lru_cache(maxsize=2048)
def parse(formula):
    """Return (operator, children) nodes, preserving quoted text and field names."""
    source = formula.strip().removeprefix("=").strip()
    tokens = []
    while source:
        match = TOKEN.match(source)
        if not match:
            raise Unsupported("unknown syntax")
        tokens.append(match.group())
        source = source[match.end() :].lstrip()
    tokens.reverse()

    def take(token):
        if tokens and tokens[-1] == token:
            tokens.pop()
            return True
        return False

    def expression(level=0):
        if level < len(LEVELS):
            left = expression(level + 1)
            while tokens and tokens[-1] in LEVELS[level]:
                left = tokens.pop(), (left, expression(level + 1))
            return left
        if not tokens:
            raise Unsupported("missing argument")
        token = tokens.pop()
        if token.startswith("{{"):
            return "field", token[2:-2]
        if token.startswith('"'):
            return "literal", token[1:-1].replace('""', '"')
        if token.isdigit():
            return "literal", int(token)
        if token == "-":
            return "-", (("literal", 0), expression(level))
        if token == "(":
            node = expression()
        elif token.isidentifier() and take("("):
            args = []
            if not take(")"):
                args.append(expression())
                while take(","):
                    args.append(expression())
            else:
                return token.upper(), ()
            node = token.upper(), tuple(args)
        else:
            raise Unsupported("expected field, literal or function")
        if not take(")"):
            raise Unsupported("missing parenthesis")
        return node

    tree = expression()
    if tokens:
        raise Unsupported("trailing tokens")
    return tree


# A single equality criterion, e.g. SUMIFS(Lines!{{Amount}}, Lines!{{Order}}, {{OrderId}}).
# Keep ranges separate from local references so no cached aggregate can be read.
RANGE = r"(\w+)!\{\{(\w+)\}\}"
GROUP = re.compile(
    r"=?(SUMIFS|COUNTIFS)\(\s*(?:" + RANGE + r"\s*,\s*)?" + RANGE + r"\s*,\s*\{\{(\w+)\}\}\s*\)"
)


def aggregate(book, formula, fields, row):
    match = GROUP.fullmatch(formula.strip())
    if not match or not book:
        raise Unsupported("requires a single equality criterion")
    op, source, amount, table, key, local = match.groups()
    if (op == "SUMIFS" and source != table) or (op == "COUNTIFS" and source):
        raise Unsupported("invalid aggregate ranges")
    remote = book.get(table, {})
    kinds = {f["name"]: f["type"] for f in remote.get("schema", [])}
    stored = {"raw", "relationship"}
    if (
        kinds.get(key) not in stored
        or fields.get(local, {}).get("type") not in stored
        or (amount and kinds.get(amount) != "raw")
    ):
        raise Unsupported("requires stored keys and raw amounts")
    criterion = row.get(local)
    if type(criterion) not in (str, int) or criterion == "":
        raise Unknown("missing or invalid grouping key")
    total = 0
    for item in remote["data"]:
        if type(item.get(key)) is not type(criterion):
            raise Unknown("incompatible grouping keys")
        if item[key] == criterion:
            value = item.get(amount) if amount else 1
            if type(value) is not int:
                raise Unsupported("requires integer amounts")
            total += value
    return total


def derive(fields, row, target, book):
    """Read only declared raw values. Derived references are recursively rebuilt."""
    active = set()

    @cache
    def field(name):
        spec = fields.get(name, {})
        if spec.get("type") == "raw":
            value = row.get(name)
            if value is None:
                raise Unknown("missing raw input " + name)
            return value
        if spec.get("type") == "aggregation":
            return aggregate(book, spec.get("formula") or "", fields, row)
        if spec.get("type") != "calculated" or not spec.get("formula"):
            raise Unsupported("no scalar definition for " + name)
        if name in active:
            raise Unknown("cyclic dependency")
        active.add(name)
        try:
            return evaluate(parse(spec["formula"]))
        finally:
            active.remove(name)

    def evaluate(node):
        op, args = node
        if op == "literal":
            return args
        if op == "field":
            return field(args)
        if op in ("TRUE", "FALSE") and not args:
            return op == "TRUE"
        if op not in OPS and op not in {"&", "SUBSTITUTE", "IF", "AND", "OR", "NOT"}:
            raise Unsupported("unsupported function " + op)
        values = [evaluate(arg) for arg in args]
        if all(type(v) is str for v in values):
            if op == "&" and len(values) == 2:
                return "".join(values)
            if op == "SUBSTITUTE" and len(values) == 3 and values[1]:
                return values[0].replace(values[1], values[2])
        if any(type(v) is str for v in values):
            raise Unsupported("unsupported text operation " + op)
        import z3

        def integer(v):
            return type(v) is int or z3.is_int(v)

        def boolean(v):
            return type(v) is bool or z3.is_bool(v)

        terms = [
            z3.IntVal(v) if type(v) is int else z3.BoolVal(v) if type(v) is bool else v for v in values
        ]
        if op in OPS and all(map(integer, terms)):
            return OPS[op](*terms)
        if op in ("=", "<>") and all(map(boolean, terms)):
            return OPS[op](*terms)
        if (
            op == "IF"
            and len(terms) == 3
            and boolean(terms[0])
            and (all(map(integer, terms[1:])) or all(map(boolean, terms[1:])))
        ):
            return z3.If(*terms)
        if terms and all(map(boolean, terms)):
            if op in ("AND", "OR"):
                return (z3.And if op == "AND" else z3.Or)(*terms)
            if op == "NOT" and len(terms) == 1:
                return z3.Not(*terms)
        raise Unsupported("unsupported operation or argument types for " + op)

    return field(target)


def check(fields, row, name, answer, book=None):
    try:
        term = derive(fields, row, name, book)
        if fields[name]["type"] == "aggregation":
            return (
                "aggregate",
                "verified" if type(answer) is int and term == answer else "contradicted",
                None,
            )
        if type(term) is str:
            return "text", "verified" if term == answer else "contradicted", None
        import z3

        if type(term) not in (int, bool) and not (z3.is_int(term) or z3.is_bool(term)):
            raise Unsupported("unsupported result type")
        expected = bool if type(term) is bool or z3.is_bool(term) else int
        if type(answer) is not expected:
            return "Z3", "contradicted", "wrong result type"
        solver = z3.Solver()
        solver.set(timeout=2000)
        if type(term) is int:
            term = z3.IntVal(term)
        elif type(term) is bool:
            term = z3.BoolVal(term)
        solver.add(term != answer)
        result = solver.check()
        if result == z3.unknown:
            return "Z3", "undetermined", solver.reason_unknown()
        return "Z3", "verified" if result == z3.unsat else "contradicted", None
    except ImportError:
        return "Z3", "undetermined", "install z3-solver"
    except Unsupported as exc:
        return "scalar", "unsupported", str(exc)
    except (Unknown, RecursionError) as exc:
        return "scalar", "undetermined", str(exc)
