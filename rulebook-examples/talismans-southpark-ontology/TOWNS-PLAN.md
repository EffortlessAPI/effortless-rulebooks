# From one South Park project to Effortless Towns

Agreed with the owner on 2026-12-17. Nothing below is done yet. This file is the plan a session starts from; update
it as steps land, and delete it when the last one has.

## What the owner asked for

The project becomes a repository of its own, `EffortlessAPI/talismans-towns`, with its history, and this folder in
`effortless-rulebooks` becomes a sub-repo link to it. The product stops being about one town: a town is a file that is
imported and exported, the default town is generic (generic names, schools and portraits), and South Park, The
Simpsons, Friends and the rest are town files dropped in. Once a town exists, everything behaves exactly as today.

The owner wants no South Park content left in `effortless-rulebooks`, in its files or in its history.

## Decisions (owner, 2026-12-17)

- **The repository comes first.** As a sub-repo at the same place, the paths that reach into the big repo
  (`../../orchestration`, `../../scripts`) still resolve, so nothing has to change before the move.
- **History: main's**, the one squashed to a commit a day, not the backup branch's finer one.
- **Drop /v1/.** The line of stops is the app. What goes: the four-tab app, her standalone page (`/index.html`), and
  the tests that compare with her live page (`testing/her-app/compare-*.mjs`). What stays: the /v1/ pages that stops
  show in their frames (the ontology tables, the concept tables, the town graph); they move under /v2/.
- **The full scrub.** Not only the folder: every mention of South Park in old versions of every other file and in
  commit messages is rewritten out of `effortless-rulebooks`.
- **Town files are local for now**: drag and drop. Publishing them (ontologies.effortlessapi.com,
  effortlessapi.com/talismans-towns/) is the very last step.
- **Videos**: only files that take real room in git were to move, and there are none (see the numbers). The renders
  stay where they are, on disk.
- **The Claude sessions of this folder move with it**, once the new checkout exists.

Assumed, not yet confirmed by the owner: the live names (the Control Plane GVC `talismans-southpark-ontology`, the
copy's image, the sign-in tenant, the effortlessapi.com project) keep their names through the move and are renamed
later, each with the owner's yes, because each is production.

## The numbers (measured 2026-12-17)

- The folder: 142 commits on main since 2026-11-25; 72 MB tracked (testing 17, intake 14, app 10, the town model 8);
  484 MB on disk with build output. `effortless-rulebooks/.git` is 897 MB.
- Outside the folder, 88 files of `effortless-rulebooks` name South Park today: `scripts/tests/` (10),
  `orchestration/rulebook-to-ontology/` (6), `rulebook-examples/simpsons-paradox/` (5), the substrate graders (8),
  `docs/ns/southpark/` (the ontology's published namespace), the root `CLAUDE.md`, the root rulebook's rows, and one
  file each in several toys.
- On GitHub, 8 `backup/*` branches and 6 `video/*` tags hold the project, and pull requests 1 to 20 keep their own
  record of old history.
- `effortless-videos`: series 26 and 27 are 9 GB on disk and 10 MB in git (the renders are git-ignored), so nothing
  there is worth moving for size. It names South Park in `server/southpark/` (64 files) and both series. Whether that
  repository is in scope of "no South Park risk" is an open question for the owner.

## The steps, in order

Each step is tested and live before the next begins.

1. **Land what is open.** Squash the Loops pull request into main. The checkout must be quiet: no other session
   writing, and the uncommitted town model file (a Save made in the running app, 2026-12-17) settled by the owner:
   committed or discarded.
2. **Create `EffortlessAPI/talismans-towns`** from main's history of this folder (`git filter-repo
   --subdirectory-filter`), the folder's content at the repository's root. Scan it for secrets before the first push.
3. **Switch over.** The sub-repo link replaces the folder here (same place, so borrowed paths resolve). Loops and the
   effortlessapi.com project point at the new repository, with `publishToMain` as now. Proof: one build, the tests,
   and one publish from the new repository. Then copy the Claude sessions of this folder to the new checkout's
   session folder, trying one first.
4. **Make the platform generic where it leans on South Park**, in `effortless-rulebooks`, before any history is
   rewritten: the ontology form reads its definition from this project's rulebook (`orchestration/ontology_form.py`,
   `scripts/tests/test_ontology_form.py` and nine more tests), `inject --base` defaults to it, and the namespace is
   served from `docs/ns/southpark/`. Each needs a generic home or has to read the sub-repo. The platform's own tests
   pass afterwards.
5. **Rewrite `effortless-rulebooks`' history**: the folder and `docs/ns/southpark/` removed from every commit, every
   mention replaced in every other file and in commit messages. Consequences, all accepted by the owner in principle:
   every commit since the first mention gets a new ID; signatures on rewritten commits are lost; the `backup/*`
   branches and `video/*` tags that hold the project are deleted; every clone resets; the ruleset "main is a straight
   line" is switched off for the one push and back on. The videos' 169 pinned IDs are re-pointed at the new
   repository. Old commits stay fetchable by ID through the pull request records, which only GitHub Support can purge:
   file that request once the push is done.
6. **The product work, in the new repository**:
   - drop /v1/ (see Decisions);
   - **the town file**: one versioned file per town (`*.town.json`) holding the people and portraits, the places,
     the facts, which rules are on, the settings and what the street draws. Import is `app/lib/laytown.mjs`, which
     already lays `testing/fixtures/full-town.json` into the app and into a person's engine; export is new. A test
     holds that a town goes out and comes back unchanged;
   - **the generic default town**: the same shape as today's cast (two families, a grandparent, friends, siblings, a
     juggler, a small school and an empty one), with generic names and portraits made here and served by the app,
     never linked from Fandom. The tests' town becomes this one;
   - **South Park out of every name and word**: the project `talismans-towns`, the database `erb_talismans_towns`,
     the town model's folder, `PageTexts`, labels, tests, the READMEs;
   - **templates and accounts**: a new account starts with the generic town; "Add town" offers the towns of a
     templates folder (today: the admins' towns); a town file dropped on home is a new town; a git-ignored local
     folder holds the test towns (South Park among them).
   - **The proof of "exactly the same behaviour"**: the South Park town file, imported, passes the suite the project
     passes today.
7. **Last**: publish town files (ontologies.effortlessapi.com, effortlessapi.com/talismans-towns/); make the new
   repository build with no big repository around it (what it borrows arrives through published tools, the way
   `rulebook-to-ontology` hands over its runtime: never a copy); rename the live names.
