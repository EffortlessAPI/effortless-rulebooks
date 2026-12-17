# Changelog

## 2.5.0 (2026-12-17)

Two apps on one machine no longer sign each other out.

- A browser keeps cookies by host, not by port, so `localhost:43210` and `localhost:43483` shared the session cookie:
  each app found a session it could not read and cleared it, and a person was signed out on every request of the other.
  Off a published stage (Dev, a developer's machine) the cookie's name now carries the port the request came in on
  (`ml_session_43210`). A published stage has a host of its own and keeps the plain `cookieName`.
- `magicLinks(...)` also returns `cookieNameOf(req)`, for a project that reads the session cookie itself (a page, not
  an `/api` path): read the cookie by that name, never by `config.cookieName`.
- Nothing else for a project to do beyond taking the new files (UPGRADE.md step 1). People signed in on a developer's
  machine sign in once more.

## 2.4.0 (2026-12-10)

The sign-in card inside a page of the app's own, such as a welcome page with the sign-in beside a list.

- The screen's outer box is `part="wrap"`: `ml-gate::part(wrap) { min-height: 0; padding: 0; background: none; }` lets
  the card sit in the page's layout instead of filling the screen. Without it the screen is as before.
- Nothing for a project to do beyond taking the new files (UPGRADE.md step 1).

## 2.3.0 (2026-12-09)

A line of the page's own under the sign-in form. The screen only mails a code to people the project has approved,
so someone new who types their address gets nothing and is stuck; the page can now point them somewhere.

- `<ml-gate>` shows a child with `slot="foot"` under the email form and the code form, in the card, and nowhere
  once someone is signed in. Example: `<ml-gate><p slot="foot">New here? <a href="#/register">Register</a></p>…</ml-gate>`.
- Nothing for a project to do beyond taking the new files (UPGRADE.md step 1); without a `foot` child the screen is as before.

## 2.2.0 (2026-12-09)

The sign-in screen looks like the app's sign-in email and asks for the code the way phones expect.

- **The tenant's colours.** `GET /api/auth/session` carries `brand: { name, color, gradientTo }` on a published
  stage: the name and colours set on the project's magic-link tenant (the ones its code email uses), read at most
  every 10 minutes; `null` in Dev or when the tenant does not answer. `<ml-gate>` takes them: the accent is the
  tenant's colour and the main button its gradient. A page that sets `--ml-accent` keeps its own; a tenant with
  no colours keeps the screen's own red. A value that is not a hex colour is no colour.
- **Six boxes for the code**, one digit each: typing moves on, Backspace goes back, a pasted code or the phone's
  offer from Mail fills them all.
- **The sixth digit signs in**, no button press. The button stays for a code typed and then corrected.
- Nothing for a project to do beyond taking the new files: no setting, no SQL changed (UPGRADE.md step 1 alone).

## 2.1.1 (2026-12-09)

Publishes to a Beta or Production stage on bases. bases puts its own JWT helpers in `auth` and `app`, among
them `app.has_role(required_role text)`; the seed named the parameter `p_role`, and `CREATE OR REPLACE` cannot
rename a parameter, so a stage's first release stopped there (once bases let the owner into those schemas, 2026-12-09).

- `app.has_role` takes `required_role`, the name bases uses. Same behaviour.

## 2.1.0 (2026-11-30)

The sign-in puzzle. On 2026-11-28 scripted sends through Tor (one POST each, no page loaded) mailed
sign-in codes to strangers through another app's public sign-in: a send its server relays reaches
magic-links from the server's IP, so no per-IP limit sees the bot behind it. This seed already never
mails an address the project has not approved; now a script cannot make it mail approved people either.

- **`GET /api/auth/challenge`** (published stages): magic-links' proof-of-work puzzle, passed through.
- **`POST /api/auth/request-code` and `/api/magic-links/setup/test-code` take `captcha_token`**, the
  page's solved puzzle, and pass it to magic-links. A tenant with `requires_captcha` (every tenant made
  since 2026-11-30) refuses a send without it: `400 captcha_failed`, the one refusal said out loud (a
  stranger's address still gets `{ ok: true }` and nothing else).
- **`<ml-gate>` and `<ml-setup>` solve it** (Web Crypto, well under a second) before asking for a code.
- Works with an older tenant too: one without `requires_captcha` ignores the answer.

## 2.0.0 (2026-11-11)

A rebuild around one chain: the email is proven by magic links, the person is found in the
project's own table, the project issues its own session, and every request runs inside
`auth.sign_in` in the database.

- **Mounted in the project's own server** (`server/magic-links`), not the generated API's
  `custom.js`: `magicLinks({ pool }).middleware`. Routes moved under `/api/auth/*` and
  `/api/magic-links/*`, so the app's existing `/api` proxy carries them.
- **The app's own session** (HS256, signed by a key of that database) replaces passing the
  magic-links token through. Claims: `sub`, `email`, `name`, `roles`, plus mapped `claims`.
- **The SQL lives in the rulebook** (two `ERBCustomizations` rows written by `install.mjs`), so it
  reaches published stages, where the app's connection cannot run DDL. The server no longer
  installs SQL at boot.
- **Maps onto the project's tables**: `usersTable`, `userKeyField`, `emailField`, `nameField`,
  `activeField` (with `!` for an inverted flag), `roleField`, `rolesTable`, `roleKeyField`,
  `userRolesTable` and its two fields, `claims`. `AppUsers` / `AppRoles` are added only when
  nothing maps.
- **`STAGE` picks the mode**; `NODE_ENV` and `EFFORTLESS_STAGE` and `ML_MODE` are not read.
- **Dev has no fake global admin**: pick-your-user lists real people only.
- Kept from 1.x (Niko, 2026-11-06): the Sign in button in the code email (`POST /api/auth/verify-link`,
  swapped in script so a mail scanner signs nobody in, landing even for someone already signed in, a
  second click keeps the session), "If you have an account, we sent a code", and a tenant of your
  own from the setup screen (your own magiclink sign-in with its proof-of-work puzzle, create in Dev,
  change name / sender / sign-in link). On Effortless the platform owns the tenant and those answer 409.
- The RS256 verifier in SQL and the dev key pair are gone (the server checks the magic-links token).
- New: `candidates.mjs`, `doctor.mjs`, `check-seed.mjs`, `settings-table.mjs`, the setup screen
  (`/api/magic-links/setup`), `UPGRADE.md`, `REMOVE.md`.

A project on 1.x must: move the wiring from `backend/api/custom.js` to `server/src/server.js`
(INTEGRATE.md, step 3), rewrite `magic-links.config.json` in rulebook names (`usersTable: AppUsers`,
not `app_users`), run `install.mjs --write`, and rebuild.

## 0.1.0 (2026-10-26)

First version: approved-user sign-in for the generated API's `custom.js`.
