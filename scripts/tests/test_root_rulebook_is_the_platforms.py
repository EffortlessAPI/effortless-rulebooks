#!/usr/bin/env python3
"""The repo root's rulebook is this repository's governing rulebook, not a project's.

On 2026-11-28 effortlessapi.com linked talismans-southpark-ontology (one folder of this
repository) with its rulebook at effortless-rulebook/effortless-rulebook.json from the
REPOSITORY's top, so every version the site saved replaced the root rulebook on the engine's
branch. A merge of that branch (eb28f5ea) dropped 20 platform tables (ExecutionSubstrates,
TestingFramework, EvaluationSteps, ...) and added the ontology's, and the hosted engine put an
effortless-app.json at the root. The build stayed green. The site and Loops are fixed (a link's
rulebook path is the folder's place in its repository); this test catches the next writer that
does the same, before it is pushed.

    python3 scripts/tests/test_root_rulebook_is_the_platforms.py   [rulebook]   (or pytest)
"""
import json
import os
import sys
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
ROOT_RULEBOOK = Path(os.environ.get("ROOT_RULEBOOK") or REPO / "effortless-rulebook" / "effortless-rulebook.json")

# The tables the repo's CLAUDE.md names as the root's own: its project catalog, its consistency
# governance, its test corpus, and its platform infrastructure.
PLATFORM_TABLES = [
    "RulebookDomains", "ProjectLayoutSlots", "ProjectSlotWitnesses", "ConsistencyRules", "ConsistencyFindings",
    "ClaudeSkills", "SkillRoutes", "TestSuites", "CorpusRuns", "CorpusDomainRuns", "LegacyRunnerCapabilities",
    "ExecutionSubstrates", "SubstrateTradeoffs", "TestingFramework", "SubstrateContractPhases", "EvaluationSteps",
    "EvaluationArtifacts", "OrchestrationComponents", "CoreDataFlows", "Dependencies", "AddToolCatalog",
    "BuildPipeline", "FuzzyGradingProviders", "PortalCliParity", "WriteThroughInvariant", "BootstrapStory",
    "DeveloperJourney", "ResilienceClaim",
]


def tables_of(doc):
    return {k for k, v in doc.items() if isinstance(v, dict) and "schema" in v}


class RootRulebookIsThePlatforms(unittest.TestCase):
    def setUp(self):
        self.doc = json.loads(ROOT_RULEBOOK.read_text(encoding="utf-8"))

    def test_it_holds_every_platform_table(self):
        missing = [t for t in PLATFORM_TABLES if t not in tables_of(self.doc)]
        self.assertEqual(missing, [], f"{ROOT_RULEBOOK} is missing the root's own tables; was a project's rulebook "
                                      "written over it? (git log -- effortless-rulebook/effortless-rulebook.json)")

    def test_no_launch_file_at_the_root(self):
        # effortless-app.json says how Loops starts ONE project; the root is the platform, started by ./start.sh.
        self.assertFalse((REPO / "effortless-app.json").exists(),
                         "effortless-app.json at the repo root: a hosted engine or Loops ran a project from the top")


if __name__ == "__main__":
    if len(sys.argv) > 1:
        ROOT_RULEBOOK = Path(sys.argv.pop(1))
    unittest.main()
