#!/usr/bin/env python3
"""A rulebook file in its one layout: single-line leaves.

This module is rulebook-to-ontology's own (a catalog tool), not a copy: the tool hands its Python back with
-p runtime=true, the root build step rulebooktoontologyruntime writes it to
orchestration/rulebook-to-ontology/runtime/, and importing or running this file loads that one. Change the tool
(Versioned-Stable-SSoTme-Tools/tools/effortless/rulebook-to-ontology), publish it and build, never this file.

Usage: python3 scripts/rulebook_layout.py [--check] <rulebook.json>
"""
import importlib.util
import os
import sys
from pathlib import Path

_RUNTIME = Path(__file__).resolve().parent.parent / "orchestration" / "rulebook-to-ontology" / "runtime" / "rulebook_layout.py"
if not _RUNTIME.is_file():
    raise ImportError(f"{_RUNTIME} is missing: build the root project (effortless build; step rulebooktoontologyruntime)")
_spec = importlib.util.spec_from_file_location(__name__, _RUNTIME)
_module = importlib.util.module_from_spec(_spec)
sys.modules[__name__] = _module
_spec.loader.exec_module(_module)
