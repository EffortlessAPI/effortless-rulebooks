#!/bin/bash
# Pushes this line of work (the branch effortless-loops-talismans-southpark-ontology).
# The Loops engine commits its own copy of the rulebook to the same branch whenever the rulebook changes: the same rows and fields, in the engine's own
# layout with computed values baked in. So a plain push is refused whenever the engine has been at work. This takes the engine's commits in when, and
# only when, they touch nothing but the rulebook file and say exactly what ours says (stored rows and fields); keeps the rulebook in the layout it has
# here (scripts/rulebook_layout.py); and pushes. Anything else on the server stops it, by name: that is somebody's work to look at, not to merge blind.
set -e
REPO="$(git -C "$(dirname "${BASH_SOURCE[0]}")" rev-parse --show-toplevel)"
cd "$REPO"
B=effortless-loops-talismans-southpark-ontology; F=rulebook-examples/talismans-southpark-ontology/effortless-rulebook/effortless-rulebook.json
[ "$(git rev-parse --abbrev-ref HEAD)" = "$B" ] || { echo "this checkout is on $(git rev-parse --abbrev-ref HEAD), not $B" >&2; exit 1; }
git fetch -q origin
if [ "$(git rev-list --count HEAD..origin/$B)" != "0" ]; then
  git diff --quiet HEAD -- "$F" || { echo "the rulebook has uncommitted edits: commit them first" >&2; exit 1; }
  OTHER=$(git diff --name-only HEAD...origin/$B | grep -v "^$F$" || true)
  [ -z "$OTHER" ] || { echo "the server has changes to other files, which are not the engine's rulebook commits: $OTHER" >&2; exit 1; }
  python3 - "$F" "$B" <<'P'
import json, subprocess, sys
F, B = sys.argv[1:]
load = lambda c: json.loads(subprocess.check_output(['git', 'show', c + ':' + F]))
a, b, bad = load('HEAD'), load('origin/' + B), []
for t in sorted(set(a) | set(b)):
    if t not in a or t not in b: bad.append('only in one: ' + t); continue
    if not isinstance(a[t], dict) or 'schema' not in a[t]: continue
    if [f['name'] for f in a[t]['schema']] != [f['name'] for f in b[t]['schema']]: bad.append('fields differ: ' + t)
    st = {f['name'] for f in a[t]['schema'] if f.get('type', 'raw') in ('raw', 'relationship')}
    if [{k: v for k, v in r.items() if k in st} for r in a[t]['data']] != [{k: v for k, v in r.items() if k in st} for r in b[t]['data']]: bad.append('stored rows differ: ' + t)
if bad:
    print("The engine's rulebook does not say what ours says:", bad, file=sys.stderr); sys.exit(1)
P
  MINE=$(git rev-parse HEAD)
  git merge -q -X ours --no-edit -m "Take the Loops engine's rulebook commits into this line of work: the same stored rows and fields as here, so the rulebook stays as laid out here" origin/$B
  git show "$MINE:$F" > "$F"
  python3 scripts/rulebook_layout.py --check "$F"
  git diff --quiet -- "$F" || git commit -q -m "The ontology rulebook as laid out here (same rows and fields as the engine's copy)" -- "$F"
fi
git push -q origin "HEAD:$B" && echo "PUSHED $(git log --oneline -1 | cut -c1-70)"
