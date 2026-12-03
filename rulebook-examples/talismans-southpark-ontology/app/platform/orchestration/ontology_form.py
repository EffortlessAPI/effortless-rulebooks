#!/usr/bin/env python3
"""One rulebook, two shapes: the concept form and the ontology form (the South Park model).

This module is rulebook-to-ontology's own (a catalog tool), not a copy: the tool hands its Python back with
-p runtime=true, the root build step rulebooktoontologyruntime writes it to
orchestration/rulebook-to-ontology/runtime/, and importing or running this file loads that one. Change the tool
(Versioned-Stable-SSoTme-Tools/tools/effortless/rulebook-to-ontology), publish it and build, never this file.

Usage: python3 orchestration/ontology_form.py inject|extract|roundtrip|view|edit ... (see the runtime file)
"""
import importlib.util
import os
import sys
from pathlib import Path

_RUNTIME = Path(__file__).resolve().parent / "rulebook-to-ontology" / "runtime" / "ontology_form.py"
if not _RUNTIME.is_file():
    raise ImportError(f"{_RUNTIME} is missing: build the root project (effortless build; step rulebooktoontologyruntime)")
# Here the ontology model is the South Park rulebook itself (the definition the tool's form/ontology-form.json is written from).
_SOUTH_PARK = Path(__file__).resolve().parent.parent / "rulebook-examples" / "talismans-southpark-ontology" / "effortless-rulebook" / "effortless-rulebook.json"
if _SOUTH_PARK.is_file():
    os.environ.setdefault("ONTOLOGY_FORM_TEMPLATE", str(_SOUTH_PARK))
_spec = importlib.util.spec_from_file_location(__name__, _RUNTIME)
_module = importlib.util.module_from_spec(_spec)
sys.modules[__name__] = _module
_spec.loader.exec_module(_module)
