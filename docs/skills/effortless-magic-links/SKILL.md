<!-- DERIVED ARTIFACT — DO NOT EDIT BY HAND -->
<!-- Source: https://raw.githubusercontent.com/EffortlessAPI/effortless-skills/main/skills/effortless-magic-links/SKILL.md -->
<!-- Mirrored by: docs/skills/clone-skills.sh -->
<!-- Update: cd effortless-platform && effortless clone-skills -->

---
name: effortless-magic-links
description: >
  Add passwordless email-code (magic-link) auth to any Postgres-backed app — mint a
  tenant on magiclink.effortlessapi.com, verify JWTs app-side, optional app.jwt_*() SQL
  helpers for RLS; change a tenant's sender, SMTP, Reply-To or branding. Triggers: "add
  magic links", "passwordless auth", "wire JWT auth", "sign-in email from our address /
  through our SMTP". Explicit request only.
audience: general
---

# Magic Links → any Postgres app

> **Load-bearing axiom: Magic-links is a notary, not a referee.**
> It makes one claim per JWT: *"we sent code C to email E, the holder of C
> returned it, therefore E is verified."* Magic-links stores no end-users,
> no roles, no ownership. All user-shaped state lives in the **consuming
> app's** Postgres database.

If a feature wants magic-links to know what an end-user does in your app,
the feature belongs in your app — not in magic-links. See
`magiclink.effortlessapi.com/UNIFICATION-PLAN.md` for the full contract.

> **In an ERB project that has the Backend API add-in, use the `effortless-magic-links` SEED instead of
> hand-wiring this** (`effortless cloneSeed effortlessapi/effortless-magic-links magic-links`, then its
> `INTEGRATE.md`; see `effortless-seeds`). It does steps 2-5 below, adds approved-users-only sign-in with
> no registration, a pick-your-user dev mode, and database-enforced row-level security in dev and live alike.
> This skill stays the reference for any other stack and for the tenant API.
>
> **In an ERB project never add a token of your own on top of this** (a "pass" or session signed with a secret you keep, a
> signing secret copied into a table, a database login): the seed makes the session and its key. See `effortless-go-live`.

This skill is the **generic** flow: any project, any Postgres database. For
the bases-specific flow (auto-RLS templates, `auth.trusted_tenants`,
`/auth/generate-policy`), use the `effortless-bases` skill instead.

> Long-tail material — the recursion gotcha for `app.jwt_role()`, the
> multi-DB tenant-sharing pattern, the FastAPI middleware flavor, the full
> refresh flow, and the cheat sheet — lives in [REFERENCE.md](REFERENCE.md).
> The core flow (Steps 0–5, RLS, Common Mistakes) stays here.

## "AppUsers" / "Roles" / "Profiles" tables belong in the consuming app, NOT in `app.*`

Magic-links stores no users. Your app does. If the app is an ERB project,
that means `AppUsers` (or whatever you call it) is a **rulebook entity**
(hand-authored, or via Airtable if the project opted in), regenerated as
`public.app_users` + `vw_app_users`. The `app.jwt_role()` helper reads
from `vw_app_users`.

Do NOT create `app.app_users` (or `app.users`, `app.profiles`, etc.) by
hand in a schema customization. That mirror will drift from the
rulebook, never appear in views, and collide with the real entity once
someone adds it the right way.

The only legitimate hand-written tables in `auth` / `app` are things the
rulebook genuinely cannot model: `auth.trusted_tenants` (JWT public keys)
and the `app.jwt_*()` helper functions themselves.

---

## Default action when invoked

When the user says "add magic links to this project" / "wire up magic
links" / "integrate magic links" / "secure this app with magic links" or
debugs a broken magic-link login, **just do it** — don't ask "want me to
proceed?" before each step. The user invoking the skill **is** the
go-ahead.

> **"Just do it" means: don't ask permission.** It does NOT mean skip
> required clarifying questions. Two questions MUST be asked before minting
> (see items 1 and 2 below). These are mandatory stops, not optional prompts.

Run this checklist top-to-bottom:

1. **Locate or mint the tenant.** Grep the project for an existing
   `TENANT_ID` / `MAGICLINK_TENANT_ID`. If found, verify it still exists
   on the magic-link service:
   ```bash
   curl -s "https://magiclink.effortlessapi.com/api/tenants/<id>" -w '\nHTTP %{http_code}\n'
   ```
   404 `tenant_not_found` → re-mint. 200 with `public_key_pem` → reuse it.
   No tenant in the project → mint a new one.

   > **STOP — mandatory pre-mint questions. Follow this exact sequence.**
   >
   > **Round 1 — what to customize (single multiSelect call, 1 question):**
   > "Which parts of the login email do you want to customize?
   > (Leave all unchecked for platform defaults.)"
   > Options (multiSelect: true):
   > - "Display name" — name in email subject line
   > - "Brand colors" — primary color and optional gradient
   > - "Custom SMTP" — send via your own mail server (from address is set here)
   > - "Reply-To address" — where replies go (e.g. support@yourdomain.com);
   >   worth it with a no-reply sender, and on platform SMTP, where a reply
   >   would otherwise reach hello@effortlessapi.com instead of them
   >
   > Note: the tool always appends an "Other" option automatically — it
   > is irrelevant for this question and users should ignore it.
   > Note: "From address" is NOT a standalone option. A custom from
   > address only works with custom SMTP, so it is collected in that flow.
   > On platform SMTP, hello@effortlessapi.com is the sender.
   >
   > **Round 2+ — one `AskUserQuestion` call per selected item, in order:**
   > Ask ONLY the questions for what the user selected. Each call has
   > exactly ONE question (avoids the multi-tab submit problem).
   >
   > **If "Display name" selected:**
   > - Call: "What name should appear in the email subject line?
   >   (e.g. 'Sign-in code: 123456 for <name>')"
   >   Options: inferred project name (state it explicitly),
   >   "Magic Links (platform default)"
   >   — user can type a custom name via Other
   >
   > **If "Brand colors" selected:**
   > - Call 1: "Primary color for the login email? (hex, e.g. #3B82F6)"
   >   Options: "Default blue", "Default teal"
   >   — user types custom hex via Other
   > - Call 2: "Gradient end color? (skip for solid)"
   >   Options: "No gradient (solid color)", "Auto-darken primary"
   >   — user types custom hex via Other
   >
   > **If "Custom SMTP" selected:**
   > Do NOT use AskUserQuestion for SMTP fields — there are no useful
   > predefined options and the tool requires 2 minimum. Instead, ask
   > in a single plain-text message:
   > "Please provide your SMTP details:
   >  - From address (e.g. hello@yourdomain.com) — shown as the sender
   >  - Host (e.g. mail.yourdomain.com or smtp.yourdomain.com)
   >  - Port (587 for STARTTLS, 465 for TLS)
   >  - Username (usually the same as your from address, e.g. hello@yourdomain.com)
   >  - Password (your SMTP or mailbox password)"
   > If they don't have their own SMTP server, tell them to skip this —
   > the platform will send from hello@effortlessapi.com instead.
   > A transactional provider counts as their own server (Resend:
   > `smtp.resend.com`, 587, username `resend`, password = API key; the
   > domain must be verified there). Microsoft 365 with Security Defaults
   > refuses password SMTP, so point those users at such a provider.
   >
   > **If "Reply-To address" selected:** ask in plain text "Which address
   > should replies go to?" and send it as `reply_to` (a bad address is a
   > 400; `null` clears it).
   >
   > Once all answers collected, proceed to Step 0 + mint + Step 1b.

   To mint: run Step 0 (self-auth) then Step 1 (POST `/api/tenants`)
   below. **Do not put this in the user's lap as "you go run these
   curls."** Claude drives the curls; the user only reads a code from
   their inbox.

2. **Pick where the tenant config lives.** New project → env vars
   (`MAGICLINK_BASE_URL`, `MAGICLINK_TENANT_ID`, `MAGICLINK_PUBLIC_KEY_PEM`).
   Existing project that already hard-codes them → keep the same shape so
   you don't churn the diff.

3. **Wire (or fix) the server-side proxy + verifier.** Three routes —
   `GET /api/auth/challenge` → upstream `/api/tenants/<id>/challenge`,
   `POST /api/auth/request-code` → upstream `/api/tenants/<id>/send-code`
   (passing the page's `captcha_token` through), and
   `POST /api/auth/verify-code` → upstream
   `/api/tenants/<id>/verify-code` (note: upstream takes `code`, not
   `token`). Every sign-in page solves the puzzle first: see "The sign-in
   puzzle" below. Never skip it, never solve it on the server for the
   caller. Verify the returned JWT locally with RS256 against
   `public_key_pem`, with `tenant_id` claim pinned to your tenant.
4. **Wire (or check) the login UI** — two-step email → code, JWT stored
   in `localStorage` and sent as `Authorization: Bearer` on subsequent
   calls.
5. **Restart and smoke-test.** `curl` the local request-code endpoint;
   real `ok:true` means the upstream sent an email. (Heads-up:
   upstream `send-code` always returns `ok:true` even for non-existent
   tenants — see "Common mistakes". Always pair it with `GET
   /api/tenants/<id>` on first wire-up to confirm the tenant actually
   exists.)
6. **Persist tenant id + public-key location** in project memory or a
   short note in CLAUDE.md so future sessions don't re-mint.

If the project is on `bases.effortlessapi.com`, switch to the
`effortless-bases` skill before Step 3 — bases adds `auth.trusted_tenants`
registration and `app.jwt_*()` helpers that change the wiring.

---

## What "adding magic links" actually means

Three artifacts get added to your project:

1. **A tenant** on `magiclink.effortlessapi.com` (one per app). You
   receive `{tenant_id, public_key_pem}`. The private key never leaves
   magic-links.
2. **An auth middleware** in your app (or per request handler) that:
   - reads `Authorization: Bearer <jwt>`,
   - RS256-verifies it against the cached `public_key_pem`,
   - exposes `req.user.email` (and any `additional_claims`).
3. **A login UI** with two steps: collect email → call `send-code`, then
   collect 6-digit code → call `verify-code` → store the JWT.

**Optional but usually wanted:** SQL helpers + RLS so the *database* also
knows the verified email and can filter rows directly.

---

## API surface (the unified `/api/*` paths)

```
MAGICLINK = https://magiclink.effortlessapi.com
```

| Method | Path | Auth | Purpose |
|---|---|---|---|
| `GET`  | `/auth/challenge` | open | Proof-of-work puzzle; the solved answer is `captcha_token` for `/auth/send-code` (Step 0). |
| `POST` | `/auth/send-code` | open + `captcha_token` | Self-auth: send code to **developer's** email. Without a solved puzzle: `400 captcha_failed`. |
| `POST` | `/auth/verify-code` | open | Self-auth: verify → JWT used to create tenants. |
| `POST` | `/api/tenants` | self-auth Bearer | Mint a tenant. Server generates keypair. Returns `{tenant_id, public_key_pem}`. |
| `GET`  | `/api/tenants/{id}` | open | Public info: `{tenant_id, public_key_pem, from_email, jwt_expires_in_seconds, display_name?, brand_color?, gradient_to?, email_label?, reply_to?}`. `smtp_config` is never returned, so this cannot confirm the SMTP settings: send a code and check the received mail. |
| `PATCH`| `/api/tenants/{id}` | self-auth + ownership | Update any of: `from_email`, `jwt_expires_in_seconds`, `display_name`, `email_label`, `email_subject_template`, `brand_color`, `gradient_to`, `reply_to`, `smtp_config`, `login_url`, `requires_captcha`. Send only the fields you want to change; omitted fields are left as-is. Send `null` to clear a field. |
| `DELETE`| `/api/tenants/{id}` | self-auth + ownership | Remove tenant. |
| `GET`  | `/api/tenants/{id}/challenge` | open (CORS) | A proof-of-work puzzle for the next send-code: `{challenge, maxnumber, salt, signature}`, plus `turnstile_sitekey` while the tenant requires Turnstile. |
| `POST` | `/api/tenants/{id}/turnstile` | self-auth + ownership | `{domains, required?}`: make or change the tenant's own Cloudflare Turnstile key for its sign-in domains (see "The puzzle is not enough"). |
| `POST` | `/api/tenants/{id}/send-code` | open + `captcha_token` | `{email, captcha_token, additional_claims?}` → `{ok:true}`. Without a solved puzzle (tenant `requires_captcha`, the default since 2026-11-30): `400 captcha_failed`. Your server's own sends (an invitation it decided on) send `X-Tenant-Api-Key` instead. |
| `POST` | `/api/tenants/{id}/verify-code` | open | `{email, code, additional_claims?}` → `{ok, jwt, expires_in}`. |
| `POST` | `/api/tenants/{id}/verify-link` | open | `{email, token}` → `{ok, jwt, expires_in}`. The Sign in button's `?ml=` token (Step 3b). |
| `POST` | `/api/tenants/{id}/test-link` | self-auth + ownership | Emails the owner a sign-in link to `login_url`; it switches the button on (Step 3b). |
| `POST` | `/api/tenants/{id}/refresh` | Bearer expired JWT | Multi-use within grace window → fresh JWT. (Details: [REFERENCE.md](REFERENCE.md#refresh-flow).) |

**`additional_claims`** are baked into the JWT verbatim. Reserved claims
**always win** (and you cannot override them): `email`, `iss`, `iat`,
`nbf`, `exp`, `sub`, `tenant_id`. No namespacing — your app owns its own
claim conventions (e.g. `role`, `app_user_id`).

**JWT details:** RS256, `iss = {magiclink_base}/{tenant_id}` (the **full
URL**, not the bare UUID), `tenant_id` = the bare UUID (separate claim),
`email` = verified email, `exp` per the tenant's `jwt_expires_in_seconds`
(default 3600s).

**Verifier gotcha:** look up your `auth.trusted_tenants` row by the
`tenant_id` claim — **not** by `iss`. Then pass `iss` as the expected
issuer to your JWT library. Confusing the two means your registry lookup
silently misses every token.

---

## Recipe: zero → secured app

### Step 0 — get a self-auth JWT (Claude drives this; user just reads a code)

**This is Claude's job, not the user's.** Whenever a tenant create/modify
operation is needed (`POST/PATCH/DELETE /api/tenants`), Claude obtains and
caches the self-auth JWT itself. The user's only involvement is reading
the 6-digit code from their inbox when asked.

The flow:

1. Claude POSTs `/auth/send-code` with the user's email (from
   `git config user.email`, the user's known email in context, or by
   asking once if neither is available) **and a solved `captcha_token`**.
   Self-auth send-code is guarded by a proof-of-work puzzle (ALTCHA
   scheme): `GET /auth/challenge` → `{challenge, maxnumber, salt,
   signature}`; find `n` in `0..maxnumber` with
   `sha256(salt + n) == challenge`; send base64 of the JSON
   `{salt, number: n, challenge, signature}`. Under a second; each
   answer works once and expires in 10 minutes. Without it the server
   answers `400 {"error":"captcha_failed"}`. A tenant's own
   `/api/tenants/{id}/send-code` (the app's users) does not need it, unless
   the operator listed that tenant in `MAGIC_LINK_CAPTCHA_TENANT_IDS`: then
   the app's backend passes the browser's solved puzzle as `captcha_token`
   (same `GET /auth/challenge`), and its own sends carry the service key.
2. Claude tells the user "I sent a code to <email> — paste it back."
3. User pastes the 6-digit code.
4. Claude POSTs `/auth/verify-code` and stores the returned token
   somewhere session-durable (e.g. `/tmp/magiclink-self-auth-<email>.json`
   with mode 0600). The response shape is `{ token, expires_in, user }`
   — the JWT field is `token`, **not** `jwt` (`/api/tenants/{id}/verify-code`
   uses `jwt`; `/auth/verify-code` uses `token` — easy to get wrong).
5. Claude reuses that cached token for every subsequent tenant op in the
   session, until `expires_in` lapses (default 3600s). Then re-runs Steps
   1–4.

```bash
MAGICLINK="https://magiclink.effortlessapi.com"
DEV_EMAIL="<the user's email>"

# Claude runs (solve the proof-of-work puzzle, then send the code):
CAPTCHA=$(node -e '
const c = JSON.parse(require("fs").readFileSync(0, "utf8"));
const h = (s) => require("crypto").createHash("sha256").update(s).digest("hex");
for (let n = 0; n <= c.maxnumber; n++) if (h(c.salt + n) === c.challenge) {
  console.log(Buffer.from(JSON.stringify({ salt: c.salt, number: n, challenge: c.challenge, signature: c.signature })).toString("base64"));
  process.exit(0);
}
process.exit(1);' < <(curl -sS "$MAGICLINK/auth/challenge"))
curl -sS "$MAGICLINK/auth/send-code" \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"$DEV_EMAIL\",\"captcha_token\":\"$CAPTCHA\"}"
# → tell the user: "I sent a code to $DEV_EMAIL — paste it back."

# After user pastes CODE:
curl -sS "$MAGICLINK/auth/verify-code" \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"$DEV_EMAIL\",\"code\":\"$CODE\"}" \
  > /tmp/magiclink-self-auth-$DEV_EMAIL.json
chmod 600 /tmp/magiclink-self-auth-$DEV_EMAIL.json

SELF_JWT=$(jq -r .token /tmp/magiclink-self-auth-$DEV_EMAIL.json)
```

**Do not put this flow in the user's lap as "you go run these curls."**
The user shouldn't be juggling tokens; that's the agent's responsibility.

### Step 1 — mint the tenant

```bash
TENANT=$(curl -sS "$MAGICLINK/api/tenants" \
  -H "Authorization: Bearer $SELF_JWT" \
  -H "Content-Type: application/json" \
  -d '{"from_email":"noreply@yourapp.com","jwt_expires_in_seconds":3600}')

TENANT_ID=$(echo "$TENANT" | jq -r .tenant_id)
PUBLIC_KEY=$(echo "$TENANT" | jq -r .public_key_pem)
```

A new tenant has **`requires_captcha: true`** (since 2026-11-30): every
send-code needs the page's solved puzzle (Step 3). Leave it on. Pass
`"requires_captcha": false` only for a tenant no public page sends from (a
CI or deploy base whose codes go to its own developer).

Persist `TENANT_ID` and `PUBLIC_KEY` in the project (config/env vars). The
`public_key_pem` is also fetchable any time from `GET /api/tenants/{id}`,
so caching it is a perf optimization, not a requirement.

**Suggested env vars:**
```
MAGICLINK_BASE_URL=https://magiclink.effortlessapi.com
MAGICLINK_TENANT_ID=<tenant_id>
MAGICLINK_PUBLIC_KEY_PEM=<public_key_pem multi-line>
```

### Step 1b — apply branding (if user requested customization)

Run a PATCH immediately after minting with whatever the user provided.
Only include the fields the user asked for — omit the rest.

```bash
curl -sS -X PATCH "$MAGICLINK/api/tenants/$TENANT_ID" \
  -H "Authorization: Bearer $SELF_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "display_name": "My App",
    "brand_color":  "#FF5733",
    "gradient_to":  "#C70039",
    "from_email":   "hello@myapp.com",
    "smtp_config": {
      "host":     "smtp.sendgrid.net",
      "port":     587,
      "secure":   false,
      "username": "apikey",
      "password": "SG.xxxx"
    }
  }'
```

**Field reference:**
| Field | Type | Effect |
|---|---|---|
| `display_name` | string | Shown in email subject: "Sign-in code: 123456 for **My App**" |
| `brand_color` | CSS hex (e.g. `#98FF98`) | Primary background/button color in the email |
| `gradient_to` | CSS hex | Second color for a gradient. Omit for solid `brand_color`. |
| `from_email` | email string | Sender address, bare (`access@myapp.com`; the name goes in `email_label`). Requires valid SMTP if using custom SMTP. |
| `email_label` | string | Name on the sender line: `"Verity" <access@...>`. |
| `reply_to` | email string | Reply-To of the code email. Works on platform SMTP too. |
| `smtp_config.host` | string | SMTP server hostname (e.g. `smtp.sendgrid.net`) |
| `smtp_config.port` | integer | Usually 587 (STARTTLS) or 465 (TLS). Default: 587. |
| `smtp_config.secure` | boolean | `true` for port 465 (TLS), `false` for 587 (STARTTLS). |
| `smtp_config.username` | string | SMTP auth user (for SendGrid: literal `"apikey"`) |
| `smtp_config.password` | string | SMTP auth password / API key. Never returned in GET/PATCH responses. |

Set `null` for any field to clear it back to platform defaults.

**The email always carries a 6-digit code.** A Sign in button is added
only with sign-in links on (Step 3b). There are no custom body templates:
do not offer them.

### Changing an existing tenant (sender, SMTP, Reply-To, branding)

Every field above is per tenant and can be changed any time, no re-mint:
run Step 0 with the email that OWNS the tenant (the one that minted it),
then PATCH only the fields being changed. Say what you will set first,
then confirm with `GET /api/tenants/{id}` (SMTP not shown: test with a real code).

The SMTP password / provider API key is the user's own credential for
their own tenant, and setting it is the point of the request: do not
refuse it or send them to "the operators". Take it the way they prefer:
pasted in chat, or a git-ignored file or env var you read
(`RESEND_API_KEY`). Never echo it back, write it into the repo or a doc,
or print it in command output. For Resend, suggest a sending-only key
restricted to their domain.

### Token lifetime — arbitrary but BOUNDED to `[60s, 10 years]`; how to set 365 days

The deployed service supports an **arbitrary per-tenant JWT lifetime** via
`jwt_expires_in_seconds`, set on tenant create (`POST /api/tenants`) or later
via `PATCH /api/tenants/{id}`. It is clamped to **`[60s, 10 years]`
(60 … 315360000)**.

```bash
# Make sessions effectively never re-auth: 365-day tokens.
curl -sS -X PATCH "$MAGICLINK/api/tenants/$TENANT_ID" \
  -H "Authorization: Bearer $SELF_JWT" -H "Content-Type: application/json" \
  -d '{"jwt_expires_in_seconds":31536000}'   # 365 days
```

> ⚠️ **There is deliberately NO "infinite" / claim-less token.** Every base's
> Postgres verifier installs with `verify_exp:True` and hard-requires an `exp`
> claim — an unbounded / exp-less token would fail *every* RLS query. So the
> longest practical "don't make me sign in again" session is a large finite
> lifetime (365 days = `31536000`), never an eternal token.

The unified `/api` refresh grace was also raised to **3600s (1 h)** (matching
v2), so a short-lived token silently refreshes if it's used within an hour of
expiry.

> ⚠️ **For a base's OWN auth** (your app talking to `bases.effortlessapi.com`),
> the JWT is minted by the **bases magic-links tenant** — so to lengthen *that*
> session, set `jwt_expires_in_seconds` on **that** tenant, not the one your
> app's end-users use.

### Step 2 — install the JWT verification middleware (Node / Express)

```js
import jwt from 'jsonwebtoken';

const PUBLIC_KEY = process.env.MAGICLINK_PUBLIC_KEY_PEM;
const TENANT_ID  = process.env.MAGICLINK_TENANT_ID;

export function requireAuth(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'missing_token' });
  }
  try {
    const token = auth.slice(7);
    // iss is the FULL URL form: https://magiclink.effortlessapi.com/<tenant_id>
    // Read it off the unverified payload, then pass it to jwt.verify so the
    // verifier checks the signature *and* matches the expected issuer.
    const unverified = jwt.decode(token);
    if (unverified?.tenant_id !== TENANT_ID) throw new Error('wrong_tenant');
    const decoded = jwt.verify(token, PUBLIC_KEY, {
      algorithms: ['RS256'],
      issuer: unverified.iss,
    });
    req.user = decoded; // { email, sub, iss, tenant_id, exp, ...additional_claims }
    next();
  } catch {
    return res.status(401).json({ error: 'invalid_token' });
  }
}
```

For Python / FastAPI flavor, see [REFERENCE.md → Python middleware](REFERENCE.md#python--fastapi-middleware).

### Step 3 — build the two-step login UI

```js
// 0. The sign-in puzzle (see "The sign-in puzzle" below): well under a second.
const captcha = async () => {
  const c = await fetch(`${MAGICLINK}/api/tenants/${TENANT_ID}/challenge`).then(r => r.json());
  const enc = new TextEncoder();
  const hex = (b) => Array.from(new Uint8Array(b), (x) => x.toString(16).padStart(2, '0')).join('');
  for (let n = 0; n <= c.maxnumber; n++) {
    if (hex(await crypto.subtle.digest('SHA-256', enc.encode(c.salt + n))) === c.challenge) {
      return btoa(JSON.stringify({ salt: c.salt, number: n, challenge: c.challenge, signature: c.signature }));
    }
  }
  return null;
};

// 1. Email step
await fetch(`${MAGICLINK}/api/tenants/${TENANT_ID}/send-code`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, captcha_token: await captcha() }),
});

// 2. Code step — optionally enrich with app-side claims
const { jwt } = await fetch(
  `${MAGICLINK}/api/tenants/${TENANT_ID}/verify-code`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email, code,
      additional_claims: { app_user_id, role }, // optional
    }),
  },
).then(r => r.json());

localStorage.setItem('jwt', jwt);
```

All subsequent API calls send `Authorization: Bearer ${jwt}`.

With a server proxy (the usual shape), the page calls YOUR routes instead:
`GET /api/auth/challenge` (the server fetches the tenant's challenge and
returns it as is) and `POST /api/auth/request-code {email, captcha_token}`
(the server passes `captcha_token` to send-code and answers a
`captcha_failed` as a 400 the page can show: "try again").

#### The sign-in puzzle (every app, since 2026-11-30)

A sign-in form is public. On 2026-11-28 a script posted straight to
www.effortlessapi.com's request-code route through Tor, one address at a
time, and our tenant emailed sign-in codes to strangers. A send your server
relays reaches magic-links from your server's IP, so no per-IP limit ever
sees the bot behind it. The fix is a proof-of-work puzzle only a page that
ran its script can answer: `GET /api/tenants/{id}/challenge`, find `n` in
`0..maxnumber` with `sha256(salt + n) == challenge`, send
`base64(JSON {salt, number, challenge, signature})` as `captcha_token`. One
answer, one send, 10 minutes.

- **The page solves it, every time.** Never solve it on your server for a
  public request: that hands the bot the answer.
- **Your server's own sends** (an invitation, a resend it decided on) send
  the tenant's API key as `X-Tenant-Api-Key` and need no puzzle. Never
  attach it to a send a public request asked for.
- **An app made before 2026-11-30** (its tenant has `requires_captcha: false`):
  add the puzzle to its page and proxy, deploy that, THEN `PATCH`
  `{"requires_captcha": true}`. In the other order its sign-in stops.
- **Also do not mail strangers when the app has no sign-up**: check the
  address is one of the app's people before calling send-code, and answer
  `{ok:true}` either way (the effortless-magic-links seed does this).

#### The puzzle is not enough: Cloudflare Turnstile (every app with open sign-up)

The script solved the puzzle within two hours (2026-11-29) and kept mailing a
stranger every hour or so. A public sign-UP (any address may ask for a code)
also needs **Cloudflare Turnstile**, which magic links checks per tenant:

1. **Give the tenant its own Turnstile key**, for the domains its sign-in page
   runs on: `POST {MAGICLINK}/api/tenants/{id}/turnstile` with
   `{"domains": ["app.example.com"]}` (self-auth Bearer, as for PATCH). The
   tenant view then has `turnstile_sitekey` (public); the secret stays in
   magic links.
2. **The page shows Turnstile and sends its token.** The tenant's challenge
   (`GET /api/tenants/{id}/challenge`) carries `turnstile_sitekey` once it is
   required. Load `https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit`,
   `turnstile.render(box, { sitekey, appearance: 'interaction-only', callback })`
   (invisible unless Cloudflare asks for a click), and send the token as
   `turnstile_token` beside `captcha_token`. If Turnstile cannot load, send
   without it: magic links, not the page, decides what that means. A proxy
   passes `turnstile_token` through like `captcha_token`.
3. **Then switch it on**: the same call with `"required": true` (or PATCH
   `requires_turnstile`). Page first, switch second, or sign-in stops.

How magic links decides: a valid token **for the tenant's own domains**
passes; none or a bad one is `400 turnstile_failed`; only magic links' own
call to Cloudflare can decide Cloudflare is down, and then the send goes on
the puzzle alone. A trusted send (service key, `X-Tenant-Api-Key`) needs none.

**Known people as trusted sends.** Strangers are the target, so an app that
knows its people can send THEIR codes with `X-Tenant-Api-Key` (no puzzle, no
Turnstile: a CLI, a server-side relay and old pages keep working) and send only
new addresses with the page's tokens. www.effortlessapi.com does this, and
also gives no code to a new address asking from a Tor exit
(`https://check.torproject.org/torbulkexitlist`). Answer `{ok:true}` in every
case, so the answer never says who has an account.

**The code screen must match what the app does with an unknown email.**
magic-links mails any valid address; who gets an account is the app's choice.

| The app | Unknown email | The screen says |
|---|---|---|
| Open sign-up (creates the account) | Gets a code | "We sent a code to …" |
| Approved people only, does not reveal who | Gets nothing, no hint why | "If you have an account, we sent a code to …" |
| Approved people only, says so | Told there is no account; no code screen | "We sent a code to …" |

### Step 3b — sign-in links (build it into every login page)

With this, the email's Sign in button signs people straight in; no screen,
no typing. Always put the on-load handler in the login page: it does nothing
until the link is switched on. Run it in the browser, never server-side:
mail scanners fetch links but do not run the page's script, so doing it on
the server lets a scanner spend the link.

```js
// On load of the login page. If the app proxies magic-links (or the seed's
// /auth routes), call its own verify-link route instead.
const q = new URLSearchParams(location.search);
const email = q.get('email'), token = q.get('ml');
if (token && email) {
  history.replaceState(null, '', location.pathname); // keep the token out of history
  const r = await fetch(`${MAGICLINK}/api/tenants/${TENANT_ID}/verify-link`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, token }),
  });
  const { jwt } = await r.json();
  if (r.ok) signedIn(jwt);   // same JWT as verify-code
  else showCodeStep(email);  // no error message: the code in that email still works
}
```

Never show "link already used" or similar: people read it as being hacked.
Open the code step for that address, silently, unless the person already has
a session (a double click): then go to their home page. Run the swap before any
"already signed in" redirect, or the owner's test link never lands. In React, guard
it with a ref: effects run twice in dev. Claims passed at verify time
do not apply here; pass `additional_claims` on send-code if the app needs them.

Switch it on once the app is deployed: PATCH `login_url` (the login page;
https, plain http only for localhost), then `POST /api/tenants/{id}/test-link`
with the self-auth JWT and have the owner click the link in their inbox.
`login_url_verified: true` on `GET /api/tenants/{id}` means real emails now
carry the button. Changing `login_url` turns it off until a new test link
works. A link works once and lasts as long as the code (5 minutes).

### Step 4 (optional) — push the verified email into Postgres

If you want **the database** to filter rows by the JWT email (RLS),
install the canonical `install-magic-links.sql` once (per `MAGIC_LINKS_REFACTOR.md`
§1), then per request hand the bearer token to `auth.set_jwt(token)`
inside a transaction. The helper RS256-verifies against
`auth.trusted_tenants` and writes `app.jwt_*` as transaction-local GUCs;
RLS policies read them via the `app.jwt_*()` helpers.

```sql
BEGIN;
SELECT auth.set_jwt($1);          -- $1 = the raw bearer token (TEXT)
SELECT * FROM documents;          -- RLS reads app.jwt_email()
COMMIT;
```

That's the entire wire-up — no `set_config` from app code, no manual
GUC threading, no second JWT-decode step. The token is verified once,
inside the database, against the registry. Connection-pool friendly:
the GUCs are transaction-local, so a checked-in connection cannot leak
identity to the next request.

#### Anti-pattern: v1 GUC-cache

If you see this shape in old code, it's the **v1 anti-pattern**. RLS
still fires, but the database trusts whatever the app put in the GUC
without verifying. Migrate it to the v2 shape above:

```sql
-- DO NOT WRITE THIS. Recognize it in legacy code, then migrate.
SELECT set_config('app.jwt_email',  $1, true);
SELECT set_config('app.jwt_claims', $2, true);
-- ... and policies that read current_setting('app.jwt_email', true) directly.
```

Migration recipe: install `install-magic-links.sql`, replace each Node
`requireAuth` middleware that called `set_config(...)` with `BEGIN; SELECT
auth.set_jwt($token); …; COMMIT;`, and rewrite RLS policies to call
`app.jwt_email()` instead of `current_setting(...)`. See `effortless-conventions/SKILL.md`
"v1 GUC-cache pattern" for the audit checklist.

### Step 5 — write RLS policies (skip if the DB doesn't need to filter)

Policies call the `app.jwt_*()` helpers — never `current_setting()`
directly. The helpers fail closed when no JWT has been set.

```sql
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
CREATE POLICY "deny_all" ON documents FOR ALL USING (false);

CREATE POLICY "owner_select" ON documents
  FOR SELECT TO magiclink_consumer
  USING (owner_email = app.jwt_email());

CREATE POLICY "owner_modify" ON documents
  FOR ALL TO magiclink_consumer
  USING (owner_email = app.jwt_email())
  WITH CHECK (owner_email = app.jwt_email());

-- Admin sees everything (role comes from the JWT's additional_claims).
CREATE POLICY "admin_select" ON documents
  FOR SELECT TO magiclink_consumer
  USING (app.has_role('admin'));
```

Smoke-test with a real token (no shortcuts via `SET LOCAL`):

```sql
BEGIN;
  SELECT auth.set_jwt('<paste a real bearer token>');
  SELECT app.jwt_email(), app.jwt_tenant_id(), app.has_role('admin');
  SET LOCAL ROLE app_anon;
  SELECT count(*) FROM documents;        -- filtered by RLS
COMMIT;
```

Without the surrounding `BEGIN`/`COMMIT` the GUCs evaporate between
statements and the test reads NULL — so always wrap.

> If `app.jwt_role()` (or any helper) reads an RLS-protected table, you
> can hit a recursion bug — `stack depth limit exceeded` on every
> authenticated request. The fix (mark the resolver `SECURITY DEFINER` +
> `SET row_security = off`) is in
> [REFERENCE.md → Recursion gotcha](REFERENCE.md#gotcha-recursion-when-the-role-resolver-reads-an-rls-protected-table).

## "It started up" is not "it works"

`200 /healthz` proves a process bound a port. It does not prove JWT
verification, RLS, role lookup, or view grants work. Before declaring an
auth/RLS change done, run the smoke test in Step 5 with a real bearer
token — the `auth.set_jwt` round-trip is what catches a missing
`auth.trusted_tenants` row, a wrong role grant, or a policy that
references a column that no longer exists.

---

## Common mistakes

- **A sign-in page without the puzzle.** `400 captcha_failed` on every
  send means the page did not send `captcha_token` (or the proxy dropped
  it). Do not "fix" it by turning `requires_captcha` off or by solving the
  puzzle on the server: wire Step 3's `captcha()` into the page.
- **`400 turnstile_failed`.** The page sent no Turnstile token, a token for
  another domain, or the proxy dropped `turnstile_token`. Check the tenant's
  Turnstile domains include the page's host; never turn it off to "fix" it.
- **Hand-decoding JWTs without verifying the signature.** Always RS256-verify
  against the saved `public_key_pem`. `atob(jwt.split('.')[1])` is a debug
  tool, not auth.
- **Treating magic-links as a user store.** It isn't. Your app's `users`
  table lives in your Postgres database, keyed by `email`.
- **Asking magic-links for the private key.** It will never give it to you.
  The only key the API ever returns is `public_key_pem`.
- **Reusing one tenant across unrelated apps.** One tenant per app —
  rotation, ownership, and audit live at the tenant boundary.
- **Forgetting to set `iss` on the verifier.** Without an `issuer` option,
  a JWT minted for *any* tenant the same magic-links instance hosts would
  pass — which is a cross-tenant auth bug. Pass the **decoded `iss`** (the
  URL form), not the bare tenant UUID.
- **Looking up `auth.trusted_tenants` by `iss`.** The registry's primary
  key is the bare UUID; `iss` is a URL. Use the `tenant_id` claim for the
  lookup.
- **Putting bases-side knowledge into magic-links via a custom endpoint.**
  Use `additional_claims` instead — they bake straight into the JWT, and
  reserved claims always win.
- **Setting `app.jwt_email` from app code at all.** That's the v1
  GUC-cache anti-pattern — the database trusts whatever you wrote.
  Hand the raw token to `SELECT auth.set_jwt($1)` inside a transaction
  and let the helper validate + populate the GUCs. It's transaction-local
  by construction, so a pooled connection cannot leak identity to the
  next request.

---

## See also

- [REFERENCE.md](REFERENCE.md) — long-tail material kept out of the core: Python/FastAPI middleware, the role-resolver recursion gotcha, refresh flow, multi-database tenant sharing, full cheat sheet.
- `effortless-bases` — switch to this skill if the project's database lives on `bases.effortlessapi.com`. Bases-specific endpoints (`/auth/generate-policy`, `/auth/apply-privileges-template`) and pre-installed `app.jwt_*()` helpers replace much of Steps 4–5 here.
- `effortless-orchestrator` — if this is an ERB project, `AppUsers` belongs in the rulebook, not in `app.app_users` by hand.
- `effortless-sql` — app-side SQL around the magic-link helpers (a function calling `app.jwt_email()`, say) goes in an `ERBCustomizations` row (Name `02b-customize-functions.sql`), never a hand-edited `*b-customize-*` file (legacy; Dev only). On bases the `app.jwt_*()` helpers themselves come from bases' trusted-tenant setup, not from a row.

---

## Magic-links refactor (v0.2)

> See [../../MAGIC_LINKS_REFACTOR.md](../../MAGIC_LINKS_REFACTOR.md) §2 + §3 for the canonical v0.2 magic-links contract.

REFERENCE.md does NOT inline the install SQL — it points at `https://magiclink.effortlessapi.com/install-magic-links/v1.sql` and documents the contract surface (`auth.set_jwt`, `app.jwt_email`, `app.jwt_tenant_id`, `app.jwt_claims`, `app.has_role`).

DO-NOT: never put `tenant_id` / `public_key_pem` in the rulebook. Never create `ERBmagiclinks` or `MagicLinkIntegration` tables. Auth lives in `auth.trusted_tenants` only.

RLS template idiom (§3): `USING (owned_by_email_address = app.jwt_email())` — never `current_setting(...)` directly.

## LOCALHOST MODE — read before doing anything

Before any magic-links / bases work, check whether `MAGICLINK_BASE_URL` is set to a `http://localhost:*` URL (or the operator said "use the local dev stack" / "localhost"). If so, follow [MAGIC_LINKS_REFACTOR.md §13](../../MAGIC_LINKS_REFACTOR.md#13-localhost-mode--opt-in-via-env-vars) — production URLs become localhost URLs, the magic-link email loop is replaced by debug code `424242`, and bases registration goes against the local bases server.

Operator quick-ref in localhost mode:
- magiclink server: `http://localhost:4787` (admin UI at `/`)
- bases server:     `http://localhost:4788` (admin UI at `/`)
- unified dash:     `http://localhost:4789`
- env file:         `magic-links-refactor/test-env/dev/.env` — `source` it before any curl recipe; gives you `OWNER_JWT`, `MAGICLINK_BASE_URL`, `BASES_BASE_URL`, etc.

Up-check (run before assuming the stack is live):
```
curl -fsS http://localhost:4787/install-magic-links/v1.sql >/dev/null && echo "magiclink up" || echo "magiclink DOWN"
curl -fsS http://localhost:4788/health >/dev/null && echo "bases up" || echo "bases DOWN"
```
If down, run `bash magic-links-refactor/test-env/scripts/dev-stack-up.sh`.
