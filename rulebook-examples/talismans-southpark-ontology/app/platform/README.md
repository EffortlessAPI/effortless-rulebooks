# Copies of two platform scripts

A published site has only this project's folder, so the concept form (`ontology_form.py`) and the
rulebook's file layout (`rulebook_layout.py`) are carried here, with `"needs": ["python3"]` in
`effortless-app.json`. They are copies of `orchestration/ontology_form.py` and `scripts/rulebook_layout.py`
in the repository root: change them there and copy them here (`testing/app/platform-copies.test.mjs`
fails when they differ). Nothing else lives here.
