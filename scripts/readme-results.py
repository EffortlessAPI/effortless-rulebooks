#!/usr/bin/env python3
"""The README's account of what has been checked, written from the governing rulebook's own rows.

A reader found the README's results table with 16 rows under the words "17 of 17" (2026-12-17), and the
headline resting on six values. So the README no longer states a result by hand: the block between the
two markers is this script's output, made from `ConformanceRuns` / `ConformanceResults` (each project's
most recent recorded run, and for every project and engine its most recent result) and from
`RulebookDomains` (how many projects there are).

    python3 scripts/readme-results.py            # print the block
    python3 scripts/readme-results.py --check    # exit 1 when README.md does not hold it
    python3 scripts/readme-results.py --write    # put it into README.md

Run --write after a conformance run or a corpus run has been recorded. It states stored values only
(Score, FieldsTested, FieldsPassed, RanOn): nothing here is computed again.
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RULEBOOK = ROOT / 'effortless-rulebook' / 'effortless-rulebook.json'
README = ROOT / 'README.md'
START, END = '<!-- results:start (scripts/readme-results.py) -->', '<!-- results:end -->'
# The project every engine is pointed at, however small: the README shows its run engine by engine.
BREADTH = 'domain-acme-llc'


def n(x):
    return f'{int(x):,}'


def is_100(result):
    return float(result['Score']) == 100.0


def block():
    rb = json.loads(RULEBOOK.read_text())
    domains = {d['DomainId']: d for d in rb['RulebookDomains']['data']}
    runs = {r['ConformanceRunId']: r for r in rb['ConformanceRuns']['data']}
    results = rb['ConformanceResults']['data']

    latest_run = {}                       # project -> its most recent run
    for r in runs.values():
        if r['Domain'] not in latest_run or r['RanOn'] > latest_run[r['Domain']]['RanOn']:
            latest_run[r['Domain']] = r
    of_run, latest_result = {}, {}        # run -> its results; (project, engine) -> most recent result
    for x in results:
        run = runs[x['Run']]
        of_run.setdefault(x['Run'], []).append(x)
        key = (run['Domain'], x['SubstrateName'])
        if key not in latest_result or run['RanOn'] > runs[latest_result[key]['Run']]['RanOn']:
            latest_result[key] = x

    def link(domain_id):
        d = domains[domain_id]
        return f"[{d['RelativePath'].rstrip('/').split('/')[-1]}]({d['RelativePath']})"

    rows = []                             # (values, project, day, results of its latest run)
    for domain_id, run in latest_run.items():
        xs = [x for x in of_run.get(run['ConformanceRunId'], []) if x.get('FieldsTested')]
        if xs:
            rows.append((max(int(x['FieldsTested']) for x in xs), domain_id, run['RanOn'][:10], sorted(xs, key=lambda x: x['SubstrateName'])))
    rows.sort(key=lambda r: (-r[0], r[1]))
    several = [r for r in rows if len(r[3]) > 1 and r[1] != BREADTH]
    alone = [r for r in rows if len(r[3]) == 1]

    kinds = {}
    for d in domains.values():
        kinds[d['Kind']] = kinds.get(d['Kind'], 0) + 1
    out = [START, '']
    out.append(f"**{kinds.get('example', 0) + kinds.get('toy', 0)} projects** are in the catalog ({kinds.get('example', 0)} examples and {kinds.get('toy', 0)} toys), "
               f"and {len(rows)} of them have a recorded run with something to grade. The tables below are each project's most recent recorded run.")
    out += ['', '### Several engines, one rulebook', '',
            'Each engine listed computed every value of the project and was compared with the answer key, value by value.', '',
            '| Project | Values compared | Engines at 100% | Not at 100% | Run |', '|---|---:|---|---|---|']
    for values, domain_id, day, xs in several:
        good = ', '.join(f"`{x['SubstrateName']}`" for x in xs if is_100(x))
        bad = ', '.join(f"`{x['SubstrateName']}` {n(x['FieldsPassed'])} of {n(x['FieldsTested'])}" for x in xs if not is_100(x))
        out.append(f"| {link(domain_id)} | {n(values)} | {good} | {bad} | {day} |")

    out += ['', '### One engine: the build runs, and nothing more is claimed', '',
            f"{len(alone)} projects are graded on one engine only. For the {sum(1 for r in alone if r[3][0]['SubstrateName'] == 'effortless-postgres')} where that engine is "
            "`effortless-postgres`, the result is Postgres compared with an answer key Postgres made: it shows the rulebook builds, loads and "
            "answers, and says nothing about two engines agreeing.", '',
            ', '.join(f"{link(domain_id)} ({n(values)}{'' if xs[0]['SubstrateName'] == 'effortless-postgres' else ', `' + xs[0]['SubstrateName'] + '`'}"
                      f"{'' if is_100(xs[0]) else ', ' + n(xs[0]['FieldsPassed']) + ' passed'})" for values, domain_id, day, xs in alone) + '.']

    b = next((r for r in rows if r[1] == BREADTH), None)
    if b:
        values, domain_id, day, xs = b
        out += ['', f'### Every pipeline, on {n(values)} values', '',
                f"{link(domain_id)} is three customers and two computed fields: {n(values)} values of text joined together. Its run of {day} graded "
                f"{len(xs)} engines:", '', '| Engine | Values right |', '|---|---|']
        out += [f"| `{x['SubstrateName']}` | {n(x['FieldsPassed'])} of {n(x['FieldsTested'])} |" for x in xs]
        older = sorted((s, x) for (d, s), x in latest_result.items() if d == domain_id and x['Run'] != latest_run[domain_id]['ConformanceRunId'])
        if older:
            out += ['', 'Not in that run, and last graded earlier: ' + ', '.join(
                f"`{s}` ({n(x['FieldsPassed'])} of {n(x['FieldsTested'])}, {runs[x['Run']]['RanOn'][:10]})" for s, x in older if x.get('FieldsTested')) + '.']
        out += ['', 'That shows each pipeline is wired from the rulebook to a running artifact and back to a grade. It does not show that those '
                'engines hold the rules of a real domain: for that, read the first table.']

    short = sorted(((d, s), x) for (d, s), x in latest_result.items() if not is_100(x) and d != BREADTH)
    out += ['', '### Where an engine fell short', '',
            'For every project and engine, the most recent result that was not 100%. These are results, never hidden and never made "informational":', '']
    for (d, s), x in short:
        day = runs[x['Run']]['RanOn'][:10]
        if x.get('FieldsTested'):
            out.append(f"- `{s}` on {link(d)}: {n(x['FieldsPassed'])} of {n(x['FieldsTested'])} ({float(x['Score']):.1f}%), {day}")
        elif float(x['Score']) == 0:
            out.append(f"- `{s}` on {link(d)}: no values were compared, {day}")
        else:
            out.append(f"- `{s}` on {link(d)}: {float(x['Score']):.1f}%, {day}")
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
