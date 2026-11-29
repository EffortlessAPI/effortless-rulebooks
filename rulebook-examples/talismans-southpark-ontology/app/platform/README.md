# Copies of platform scripts

A published site has only this project's folder, so what the app runs through Python is carried here,
in the repository's own layout (each runner finds its neighbours from its own place), with
`"needs": ["python3"]` in `effortless-app.json`:

- the concept form: `orchestration/ontology_form.py`, and the rulebook's file layout `scripts/rulebook_layout.py`;
- the OWL engine and Compare: `orchestration/live_substrates.py`, `orchestration/shared.py`,
  `scripts/erb_project.py` and `execution-substrates/owl/take-test.py`;
- `orchestration/compare_values.py`: the value comparison of `orchestration/test-orchestrator.py` (lines
  965-1181, unchanged), which cannot come whole because the harness needs Postgres at import.

They are copies: change them in the repository root and copy them here (`testing/app/platform-copies.test.mjs`
fails when they differ). `app/lib/engines.mjs` uses the platform's runner where the repository is checked
out and this copy where it is not. OWL also needs the Python packages rdflib and pyoxigraph: where Python
lacks them, the app installs them once into a temporary folder (`ensurePythonPackages`).
