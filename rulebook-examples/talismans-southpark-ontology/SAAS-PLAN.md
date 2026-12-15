# South Park as a service: a town per person

The owner's design (2026-12-14), and what is built of it. It replaces `SLICE-PLAN.md` (the line of ten stops, built
and retired the same day; the file is in git history).

## What it is

**One published project, and nothing else.** There is one published South Park, the site at
`talismans-southpark-ontology.eapi.my`. This is a change to how that ONE project runs. It is not a change to Loops or
to effortlessapi.com, and a person or a town is never a project of their own (owner, 2026-12-14).

1. **The front.** The published site gets the platform's sign-in (magic links: an emailed code, never a token of our
   own) in front of it. Anyone with an email may sign in. The first time, they become a row of the site's own people
   table, in its own database, and get one starter town with a first version: a basic town, its facts and its rules.
2. **A person has towns; a town has versions; a version is a rulebook.** "Just as a rulebook. Nothing more." The
   versions are kept by the front, in its database, each a snapshot of that town at a moment: its people, facts,
   settings, rule switches and the street's own settings.
3. **The versions are houses.** A person sees their towns as house cards, each version a house with its date, newest
   first. They click a house to open it.
4. **Opening a house starts a copy of the town.** The front starts a new workload (Control Plane when published,
   Docker on this machine) from the SAME build of the site, running as a town: no sign-in and no version picker, only
   today's whole experience (the ten stops, the three engines, the rulebook editors). The front then posts that
   version's rulebook to the copy, and shows the copy inside its own page, in a frame.
5. **Save writes the next version to the person's own list**, in the front. Inside a town, Save adds a house at the top.
6. **A copy is thrown away.** It is not a publish. It goes away after about ten minutes with nobody using it, and that
   is a Discard: unsaved changes are gone, exactly as the Discard button does today. Discard stays as a button.
7. **Nothing of the town is remembered in the browser.** A person can come in through a private window, or on
   another device, and find the same town.
8. **A new town starts from a template, and a template is a version we marked.** Effortless marks any of its own
   versions as a template; the marked ones are what "start a new town" offers. There is no fixed list in code.

## Decided (owner, 2026-12-14)

| Question | Answer |
| --- | --- |
| Where it lives | In this project. One build, run two ways: as the front (sign-in, towns, houses) and as a town (a copy). |
| Who may sign in | Anyone with an email. A new address becomes a person. |
| What a new person starts from | One starter town, from a template. Templates are our own versions, marked as templates. |
| Where a copy runs | Docker on this machine first; a Control Plane workload when published. |
| What is in a copy | The whole site: every stop, every engine, the rulebook editors. |
| The chat's key inside a copy | Our own key, in a Control Plane secret, for now. |
| The layout of the screen (the divider between the two sides, which sections are open, the width of "what follows", the editor's switches) | The person's, never the town's: not in a version, not an unsaved change. Kept in the browser today; kept for the signed-in person once the front has people. |

## Not decided

- Billing. Nobody has asked for it; nothing is built for it.
- How many copies one person may have open at once. Assumed: one; opening another house closes the first.

## How it is to be built (not built yet)

- **One switch says which way the build runs.** With it unset the site is what it is today (this machine, the tests).
  As the front it serves sign-in and the houses. As a town it takes a rulebook by one request, guarded by a token the
  front made for that one copy, and hides everything about versions that belongs to the front.
- **The front's own tables are rows of this rulebook kept in the front's database** (people, towns, town versions),
  the way `RulebookVersions` and `RulebookEdits` already are. Never a table made by code.
- **Save is a pull.** The copy tells the page around its frame that it saved; the front then asks the copy for its
  rows and records the version for the signed-in person. A copy holds no key to the front and cannot name another
  person's town.
- **A copy brings its own database**, inside its container, loaded from the build and thrown away with it. So Undo's
  record and the copy's local versions cannot outlive it.
- **The front starts and stops copies itself**, with a credential kept in a stage Secret, and deletes a copy after ten
  idle minutes. On Control Plane an idle workload is frozen or scaled down, never deleted, so the delete is ours.

## Traps already seen

- **Undo's record must not outlive a copy.** Every write is recorded in `RulebookEdits` in the app's database. If
  that database outlived the copy, the next start could find changes nobody saved. A copy's database is thrown away
  with it.
- **A copy holds no key that reads another person's snapshots.** The launcher hands a copy its own town and nothing
  else; the copy asks the launcher to save, and the launcher knows whose it is.
- **A published stage gets a new field at its next publish.** The publish brings the stage's tables level with the
  rulebook (the columns); `migrations/` is for rows only. A publish is the owner's, from the Loops editor.

## Before this is published

- **The emailed code has its tenant** (2026-12-14): `talismans-southpark` on magiclink.effortlessapi.com, a tenant of
  the project's own (its id is `tenantId` in `server/magic-links/magic-links.config.json`, a public value; the owner's
  email owns it). The email is named "Effortless Towns" and wears the header's colours. A site started with `STAGE`
  set to a published stage's name signs people in with it. Still to do there: the Sign in button's link (`login_url`,
  once the site has its address), and Cloudflare's check for open sign-up, which the seed does not have.
- **The first real admin** is a row of `AppUsers` with the role `admin`. The rulebook's two sample people
  (`admin@southpark.test`, `stan@southpark.test`) are for this machine: no mailbox answers at those addresses.
- **The sign-in rules reach a stage's database at its next publish**, front or not: every table is then behind
  "signed in, or the system". The app's own connections say they are the system (`app/lib/dbpool.mjs`;
  `testing/app/held-to-rls.test.mjs` proves it against a role held to the rules on this machine). What a real stage
  grants its own role has not been seen.
- **Copies on Control Plane** (2026-12-14). Proved from this machine: a front here opened a house as a workload in the
  GVC `talismans-southpark-ontology` (made for this; aws-us-east-1) from the image
  `//image/southpark-town-copy:2026-12-14a` (now `…:2026-12-14b`), framed it in the page over https (its cookie is partitioned to the
  front's page), and deleted it on the way home. About 85 s from the press to the town: the workload pulls its image
  first. `town-copy/cpln/` holds the two commands and the access they need (`access.yaml`: the service account
  `southpark-town-copies`, allowed workloads in that one GVC). `effortless-app.json` names them, so on the platform
  (Dev and every stage) the site IS the front.
- **One Secret is the owner's to add**, on Dev and on each stage: `TOWN_COPY_CPLN_TOKEN`, a key of that service
  account (`cpln serviceaccount add-key southpark-town-copies --org effortlessapi`). Whether the account's policy is
  enough has not been tried with a key of its own: a refusal shows as "Control Plane ... answered 403" when a house
  is opened.
- **The copy's image is published by hand** (`town-copy/publish-image.sh <tag>`, then the tag in
  `effortless-app.json`), after every change to the app or the build: a house runs the image, the site the release.
- **The people a stage starts with** are migration `0004-people-who-sign-in` (the two roles, and the owner as admin).
- **The chat's key** inside a copy, as a secret.

## Order of work

1. **The street's settings are the town's.** *Done 2026-12-14.* What the street draws, the speed of its day and its
   note are fields of the one world row of both rulebooks (`Reasoning` in the town, `Graphs` in the ontology), carried
   by `app/lib/sdlaf.mjs`. They are unsaved changes, in every version, undone by Undo. `southpark.street` and
   `southpark.street.words` are gone from the browser. `testing/app/street-settings.test.mjs`.
2. **Home: the town's saved versions as houses.** *Done 2026-12-14, for the one town the site has today.* The bare
   address opens `/v2/towns.html`: every saved version is a house ("v2 · saved just now"), newest first, with who was
   in town at its windows and what changed since the version before; the last card adds a new town from a template.
   A house is opened (the town is that version again, in the line of stops), or the rules of one are mixed with the
   facts of another into a town that is not saved yet (`POST /api/versions/mix`). The logo ("Effortless Towns") is
   the way home. `testing/app/towns-page.test.mjs`.
3. **Each version has its engine.** *Done 2026-12-14.* A saved version records the engine it was computed by
   (`RulebookVersions.Engine`) and opens on it, unless another is picked on its house. The engine is the running
   app's (`POST /api/engine`), never the browser's; the header's band no longer has a Computed by row (it is in More).
4. **A town laid over a build.** *Done 2026-12-14.* `app/lib/laytown.mjs` lays a town (a version's facts and rules)
   over a build's rulebook files as their version 1. The tests start from a town of their own this way
   (`testing/fixtures/full-town.json`), so a new version 1 no longer breaks them; a copy will be handed its town the
   same way (`tools/lay-town.mjs`).
5. **Run as a town.** *Done 2026-12-14.* `RUN_AS=town`: a copy of the site answers only the site that started it
   (`TOWN_TOKEN`, a header) and the one browser that site gave `TOWN_TICKET` to (in the frame's address, then a
   cookie); it is handed its town by one request (`POST /api/town`, with a mix laid over it unsaved), has no home or
   versions page of its own, tells the page around it of a Save and of its logo being pressed, and gives the front
   what was saved in it (`GET /api/town/saved`). `testing/app/town-copy.test.mjs`. Its image is `town-copy/`
   (the whole site and its own Postgres; 2 to 4 s from start to a town on this machine).
6. **The front opens a house in a copy.** *Done 2026-12-14, on this machine.* With `TOWN_COPY_START` and
   `TOWN_COPY_STOP` set (`./start.sh --front`: containers by `town-copy/start-copy.sh`), a house, a mix or a template
   opened at home is handed to a copy started for it (`app/lib/copies.mjs`, `POST /api/houses/open`) and shown in a
   frame (`/v2/town.html`); what is saved there is pulled and kept as the next house; a copy nobody looks at for ten
   minutes is closed, its saves kept first. `testing/app/houses-open.test.mjs` (a copy is a process there).
7. **People.** *Done 2026-12-14, on this machine.* The front's door is the platform's sign-in seed
   (`server/magic-links`, 2.4.0; `AppUsers`, `AppRoles` and its database rules are in the rulebook). Anybody with an
   email joins and is a person; somebody new is given a starter town whose first house is the rulebook file's
   version 1. A person's `Towns` and each town's versions (`RulebookVersions.Town`) are theirs alone
   (`app/lib/people.mjs`); home (`app/public/v2/home.js`) is a street of houses for each town, and the last card
   starts a new town from a template: the file's version 1, or a version an admin marked (`IsTemplate`). The front
   runs no town itself: every other route of the site is closed there. `testing/app/front.test.mjs`.
   On this machine sign-in is the seed's "pick who you are"; nobody is emailed.
8. **Published.** *Ready to publish 2026-12-14; not published.* See "Before this is published": the Secret, then the
   publish. Was: two commands that start and delete a Control Plane workload, an amd64 image, the emailed code (a sign-in tenant), the credential that starts Control Plane workloads, the chat's
   key as a secret, and a publish. Each of these is the owner's yes.
