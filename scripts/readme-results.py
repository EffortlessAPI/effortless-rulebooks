#!/usr/bin/env python3
"""The README's account of what has been checked, written from the governing rulebook's own rows.

A reader found the README's results table with 16 rows under the words "17 of 17" (2026-12-17), and the
headline resting on six values. So the README no longer states a result by hand: the block between the
two markers is this script's output, made from `ConformanceRuns` / `ConformanceResults` (each project's
most recent recorded run, and for every project and engine its most recent result), from
`OutsideJudgements` (what HermiT concluded about the values Postgres gave in that run) and from
`RulebookDomains` (where each project is).

    python3 scripts/readme-results.py            # print the block
    python3 scripts/readme-results.py --check    # exit 1 when README.md does not hold it
    python3 scripts/readme-results.py --write    # put it into README.md

The owner's rule for its words (2026-12-31): no exact count of examples or of substrates in a sentence, and no commentary on what a result fails to
show. A score is a row of a table with its date.

Run --write after a conformance run or a corpus run has been recorded. It states stored values only
(Score, FieldsTested, FieldsPassed, RanOn, ValuesAgreed, ValuesDisagreed, ValuesOutside) and their totals.
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RULEBOOK = ROOT / 'effortless-rulebook' / 'effortless-rulebook.json'
README = ROOT / 'README.md'
START, END = '<!-- results:start (scripts/readme-results.py) -->', '<!-- results:end -->'
# The example built to the most engines: the README shows its results engine by engine.
BREADTH = 'domain-acme-llc'


def n(x):
    return f'{int(x):,}'


def is_100(result):
    return float(result['Score']) == 100.0


def latest_results(runs, results):
    """(project, engine) -> its most recent result."""
    latest = {}
    for x in results:
        key = (runs[x['Run']]['Domain'], x['SubstrateName'])
        if key not in latest or runs[x['Run']]['RanOn'] > runs[latest[key]['Run']]['RanOn']:
            latest[key] = x
    return latest


def under_100(latest):
    """The most recent results that are a score under 100 (a run that compared no value gave no score)."""
    return sorted(((k, x) for k, x in latest.items() if not is_100(x) and (x.get('FieldsTested') or float(x['Score']) > 0)), key=lambda kx: kx[0])


def right(x):
    return f"{n(x['FieldsPassed'])} of {n(x['FieldsTested'])}" if x.get('FieldsTested') else ''


def block():
    rb = json.loads(RULEBOOK.read_text())
    domains = {d['DomainId']: d for d in rb['RulebookDomains']['data']}
    runs = {r['ConformanceRunId']: r for r in rb['ConformanceRuns']['data']}
    results = rb['ConformanceResults']['data']
    judged_in = {j['Run']: j for j in rb['OutsideJudgements']['data']}    # run -> what HermiT found of it
    latest_run = {}                       # project -> its most recent run
    for r in runs.values():
        if r['Domain'] not in latest_run or r['RanOn'] > latest_run[r['Domain']]['RanOn']:
            latest_run[r['Domain']] = r
    latest_result = latest_results(runs, results)
    of_run = {}
    for x in results:
        of_run.setdefault(x['Run'], []).append(x)

    def link(domain_id):
        d = domains[domain_id]
        return f"[{d['RelativePath'].rstrip('/').split('/')[-1]}]({d['RelativePath']})"

    def hermit(run_id):
        """The three HermiT cells of a project's row: values judged, agreed, disagreed."""
        j = judged_in.get(run_id)
        if j is None or not j['WasRun']:
            return '' if j is None else 'not run', '', ''
        return tuple(n(v) for v in (j['ValuesAgreed'] + j['ValuesDisagreed'], j['ValuesAgreed'], j['ValuesDisagreed']))

    rows = []                             # (values, project, its latest run, that run's results)
    for domain_id, run in latest_run.items():
        xs = sorted((x for x in of_run.get(run['ConformanceRunId'], []) if x.get('FieldsTested')), key=lambda x: x['SubstrateName'])
        if xs:
            rows.append((max(int(x['FieldsTested']) for x in xs), domain_id, run, xs))
    rows.sort(key=lambda r: (-r[0], r[1]))
    asked = [j for j in (judged_in.get(r[2]['ConformanceRunId']) for r in rows) if j and j['WasRun']]
    agreed, disagreed = (sum(j[c] for j in asked) for c in ('ValuesAgreed', 'ValuesDisagreed'))

    out = [START, '', '### Results by example', '',
           "Each example's most recent run. An engine at 100% gave the answer key's value for each derived value of the example. HermiT was asked what "
           f"Postgres concluded, and agreed on {n(agreed)} values" + (f' and disagreed on {n(disagreed)}.' if disagreed else '.'), '',
           '| Example | Values | Engines at 100% | HermiT judged | Agreed | Disagreed | Run |', '|---|---:|---|---:|---:|---:|---|']
    for values, domain_id, run, xs in rows:
        good = ', '.join(f"`{x['SubstrateName']}`" for x in xs if is_100(x))
        out.append(f"| {link(domain_id)} | {n(values)} | {good} | {' | '.join(hermit(run['ConformanceRunId']))} | {run['RanOn'][:10]} |")
    out.append(f"| **Total** | | | {n(agreed + disagreed)} | {n(agreed)} | {n(disagreed)} | |")

    out += ['', '### ACME, engine by engine', '', f'The most recent result of each engine on {link(BREADTH)}.', '', '| Engine | Values right | Run |', '|---|---:|---|']
    out += [f"| `{s}` | {right(x)} | {runs[x['Run']]['RanOn'][:10]} |" for (d, s), x in sorted(latest_result.items()) if d == BREADTH]

    under = under_100(latest_result)
    if under:
        out += ['', '### Scores under 100%', '', '| Example | Engine | Values right | Score | Run |', '|---|---|---:|---:|---|']
        out += [f"| {link(d)} | `{s}` | {right(x)} | {float(x['Score']):.1f}% | {runs[x['Run']]['RanOn'][:10]} |" for (d, s), x in under]
    out += ['', END]
    return '\n'.join(out)


def main():
    text, held = block(), README.read_text()
    if '--write' in sys.argv or '--check' in sys.argv:
        if START not in held or END not in held:
            raise SystemExit(f'{README} has no results block: it must hold the two marker lines\n{START}\n{END}')
        a, b = held.index(START), held.index(END) + len(END)
        if held[a:b] == text:
            print('README.md holds the recorded results')
            return
        if '--check' in sys.argv:
            raise SystemExit('README.md does not hold what the rulebook records: run python3 scripts/readme-results.py --write')
        README.write_text(held[:a] + text + held[b:])
        print('README.md: the results block is written again')
    else:
        print(text)


if __name__ == '__main__':
    main()
