# Audit exported answer keys

Run this optional check after generating answer keys and before trusting a conformance score. It reads the rulebook and the exported JSON without modifying either. Normal builds are unchanged.

```bash
project=toy-rulebooks/acme-llc
python3 orchestration/verify_answer_keys.py \
  "$project/effortless-rulebook/acme-llc-rulebook.json" \
  "$project/testing/answer-keys" > audit.json
```

ACME exercises the text evaluator with three customers and two calculated fields. A clean export gives six verified cells. Change one exported full name in a scratch copy and that cell becomes contradicted even if the same wrong name is cached in the rulebook.

## Reading the result

The JSON contains `complete`, `counts`, `errors` and one entry in `cells` for each source row and derived field in nonempty graded tables. The audit uses shared naming and primary key conventions to locate answers, and its own parser to derive values. Keys must be unique stored strings or integers of the same type on both sides. Raw cells, metadata and unrelated files are outside the audit.

| Exit | Meaning |
| --- | --- |
| 0 | At least one derived cell was checked, every cell was verified and there were no errors. |
| 1 | At least one answer was contradicted or missing. Other cells may still be unresolved. |
| 2 | Incomplete coverage, no cells, extra rows or invalid input. Input errors can produce a diagnostic on stderr instead of JSON. |

`unsupported` describes a limitation of the verifier. `undetermined` means evidence is insufficient, such as a missing input, a cycle or an unavailable reasoner. Neither counts as verified.

## Coverage and assumptions

- The independent text evaluator handles quoted strings, doubled quotes, `&` and three-argument `SUBSTITUTE` with nonempty search text. References use `{{Field}}`. Derived dependencies are rebuilt recursively.
- For Z3 install `python3 -m pip install 'z3-solver>=4.12,<5'`. The parser translates integer addition, subtraction, multiplication, comparisons, Boolean operations and three-argument numeric or Boolean `IF`. Z3 checks whether the expression can differ from the exported value for this row. This is a check of concrete inputs. It does not prove correctness for every possible row.
- The aggregate evaluator handles single-key `COUNTIFS` and integer `SUMIFS` over stored keys with exact equality, e.g. `=SUMIFS(Lines!{{Amount}}, Lines!{{Order}}, {{OrderId}})`. It scans the source rows for each group. Lookups, general spreadsheet coercions, decimals, dates and more complex criteria are outside this subset.
- For a native ontology-form rulebook add `--hermit`. Install `rdflib` and `pyoxigraph>=0.5.10` and use the existing [ROBOT runner](owl_reasoner.py), which can fetch Java and ROBOT on first use. The audit strips calculated columns and reconstructs current facts from statement flags and the latest activation sequence for single-value properties. It trusts the existing OWL translation and enabled rule switches. HermiT checks positive type and object entailments for `Statements.Holds`. An entailed assertion requires a true answer. Absence of entailment stays undetermined under open-world semantics. An inconsistent ontology cannot certify cells. Differences in reasoning depth or self-link policy warrant review.

## Tests

Run from the repository root with Z3 installed. Omit the environment variable to skip the live ROBOT case.

```bash
RUN_HERMIT=1 python3 -m unittest discover -s orchestration -p test_verify_answer_keys.py -v
```
