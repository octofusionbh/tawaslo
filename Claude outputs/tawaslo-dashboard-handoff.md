# Tawaslo — Inside the App

**A factual brief for redesigning the dashboard.** Everything below was read out of the live codebase and the SQL migrations, not from memory. Where something isn't built yet, it says so instead of guessing.

Repo: `octofusionbh/tawaslo` · Live: tawaslo.com · Commit audited: `0fa77a2`

---

## 1. The stack and the shape of the code

| Thing | Reality |
|---|---|
| Framework | Create React App 5, React 19. Not Next.js. No TypeScript. |
| Routing | Single page app. No React Router. Page state is a string variable (`page`, `authPage`, `ownerPage`). |
| The whole product | **One file: `src/TawasaloApp.js`, ~2.26 MB.** Every dashboard screen lives in it. |
| Marketing site | `src/MarketingExperience.js` (separate) |
| Auth screens | `src/AuthExperience.js` (separate, 416 lines) |
| Backend | Supabase — Postgres + Auth + Storage. No custom server. |
| Styling | Inline style objects driven by a `th` theme object. **No Tailwind, no CSS modules, no styled-components.** |
| Icons | Lucide React (interface) + React Icons (platform logos) |
| Language | Bilingual EN/AR via an `L('English','عربي')` helper. **RTL flips the whole layout.** |
| Deploy | Vercel, CRA framework preset |

**This matters for the redesign:** there is no component library to restyle. Changing a button's look means finding every inline style that draws a button inside a 2.26 MB file. The single highest-value structural change would be extracting a real component layer, but that is a refactor, not a redesign — treat it as a separate decision.

---

## 2. Two completely different shells

A signed-in user lands in one of two interfaces depending on their email.

| Shell | Who sees it | What it is |
|---|---|---|
| **Client workspace** | Every normal customer (agency, freelancer, corporate) | The product. Manage clients, create posts, read analytics. |
| **Owner HQ** | Only `octofusionbh@gmail.com` | Tawaslo's own back office — revenue, all customers, support, errors. |

These are not the same UI with extra menu items. They are separate navigation trees and separate screens.

---

## 3. Navigation — the exact page list

### Client workspace (5 top-level sections)

| Section | What's in it |
|---|---|
| **Manage** | Clients list, inbox, approvals, team |
| **Create** | Post composer, planner, calendar, media library |
| **Restaurant / Storefront / Bookings** | **Label changes by the client's business type** (see §7) |
| **Analyse** | Analytics, reports, listening |
| **Account** | Profile, plan & billing, social connections, settings |

### Owner HQ (12 pages)

Overview · AI Copilot · All Clients · Revenue · Promo Codes · Gift Cards · Support · Errors · API & Usage · Payouts · Team · Settings

Gated by `ownerRoleAllows(key, role)` with two staff roles: `support` and `admin`.

### Pages that exist in code but are switched OFF

```
RETIRED_DASHBOARD_PAGES = { command, pilot, autopilot, recycle, htlab, streams, suggested }
DESKTOP_ONLY           = { publisher }
```

Seven retired pages are still in the bundle. They're dead weight — worth deleting, not redesigning. `publisher` is hidden on mobile entirely.

---

## 4. Account, header and identity

| Element | Behaviour |
|---|---|
| Logo / wordmark | PNG only. **There is no SVG master** — it can't be scaled past 1024px or printed in one colour. |
| Client switcher | A dropdown in the header. Switching changes the whole workspace context. |
| Language toggle | EN ⇄ AR, flips to RTL |
| Notifications | Bell with a grouped panel (see §11) |
| Avatar menu | Profile, plan, sign out |

**Session behaviour, confirmed:** Supabase stores the session in `localStorage` under `sb-oarlmvhgvinldkbprnfo-auth-token` with the default `storageKey`. **Deploying the app does not sign anyone out.** Redesigning the dashboard cannot log clients out — the only thing that could is changing the Supabase project URL or key, which must not change.

---

## 5. Roles and permissions — read this carefully

There are **three different answers** to "what roles exist," and only one of them is real.

| Where | Roles | Is it live? |
|---|---|---|
| `WorkspaceAdminExperience.js` | Owner, Admin, Manager, Content creator, Analyst, Billing | ❌ **Design only.** Zero Supabase calls, hardcoded fake members (`sara@agency.test`). |
| `team_members` table | `Admin \| Editor \| Viewer` (default `Editor`), status `pending \| active` | ⚠️ Stored, never checked |
| Row Level Security | **No role check at all** | ✅ This is what actually runs |

**The real rule:** `is_my_workspace(owner)` returns true if you *are* the owner **or** you have any `team_members` row with `status='active'` pointing at that owner. That's it. A "Viewer" has full write access to everything.

So: the permissions UI is a mockup. If the redesign shows role-based screens, it is designing a feature that doesn't exist. Either build the enforcement in SQL or drop the role UI — don't restyle a promise the database doesn't keep.

---

## 6. Plans, limits, trial and AI credits

### Limits

| Plan | Social accounts | Team members | Posts / month |
|---|---|---|---|
| Free trial | 3 | 1 | 10 |
| Essential | 3 | 1 | 30 |
| Professional | 10 | 5 | 100 |
| Enterprise | unlimited | 20 | unlimited |
| Studio | unlimited | 20 | unlimited |

Trial length: **30 days**, with 5 AI credits.

### Feature gates

| Feature | Unlocks at |
|---|---|
| Meta Ads | Essential |
| Custom brand tone | Professional |
| Multi-client | Professional |
| WhatsApp | Professional |
| Priority support | Professional |
| White-label reports | Enterprise |
| Dedicated support | Enterprise |
| X / Twitter publishing | Enterprise |
| Full white-label | Studio |
| Priority onboarding | Studio |

### AI credits — two separate meters, and one unfinished

| Meter | Scope | Status |
|---|---|---|
| AI credits | **Per account email, shared across all that account's clients** | Trial = 5. Paid tiers = `null` → the UI literally renders *"XX shared AI credits · allowance to be confirmed"* |
| `concierge_usage` | **Per client, per month** (`client_id`, `ym`, `used`, `topup`) | Working |

**This is a live gap in the product, not just the design.** Any paid customer looking at their AI allowance today sees a placeholder. A number has to be decided before the dashboard ships.

---

## 7. Clients

A "client" is a brand the user manages. Columns added by migration: `business_type`, `brand_voice` (jsonb), `products`, `portal_token`, `report_email`, `autopilot_brief`, `autopilot_count`.

**`business_type` reshapes the navigation.** Default `restaurant`.

| business_type | Section name | Pages inside |
|---|---|---|
| `restaurant` | Restaurant | Concierge, Menu, Orders, Reservations, Loyalty, Reviews, Guests, Fill Tables, Venue Report |
| `shop` | Storefront | Concierge, **Catalog**, **Orders**, Loyalty, Reviews, **Customers**, Venue Report |
| `services` | Bookings | Concierge, **Bookings**, **Clients**, Loyalty, Reviews, Venue Report |

Same screens, relabelled. The redesign has to survive all three labelings — a layout that assumes "Menu" breaks for a services client.

Client statuses in use: `active`, `archived`. (`paused` appears once and isn't a real state.)

Action in the clients list is labelled **"Manage client"** — there is no separate "Open workspace" action.

---

## 8. Social accounts

Stored per client in `social_accounts`, upserted on `(client_id, account_id)`:

```
client_id · platform · account_id · account_name · username
access_token · picture · followers_count · is_active
```

| Platform code | Network |
|---|---|
| `ig` | Instagram |
| `fb` | Facebook |
| `li` | LinkedIn |
| `tt` | TikTok |
| `yt` | YouTube |

**One social account belongs to exactly one client.** It's keyed on `client_id`, so the same Instagram account connected to two clients is two rows with two token copies. There is no sharing model.

Access tokens sit in this table in plaintext, protected only by RLS. Nothing in a redesign should ever render a token.

---

## 9. Posts and the approval flow

Two independent status fields, which is the single most confusing thing in the data model.

| Field | Values |
|---|---|
| `status` | `draft` → `scheduled` → `published` (plus `failed`) |
| `appr_status` | `pending` → `approved` / `revised` |

The UI derives one visible badge from both:

```
published → "Published"
appr_status = approved → "Approved"
otherwise → "Scheduled"
```

Badge colours in use: Draft grey · Scheduled `#6E8CAB` · Approved `#5FBF92` · Revised `#C9A24E`

**Client approval happens outside the dashboard.** Each post gets a tokenised public link — `tawaslo.com/a/<token>` — that the end client opens with no login to approve or request changes. That page is being designed separately.

---

## 10. Analytics

| Metric | Available |
|---|---|
| Reach | ✅ most used |
| Views | ✅ |
| Likes | ✅ |
| Engagement | ✅ |
| Followers | ✅ |
| Comments | ✅ |
| Impressions | ✅ |
| Clicks | ✅ |
| Saves / shares | ❌ not collected |

Date ranges in the code: **7, 14, 30, 90 days**. 30 is the default. There is **no period-over-period comparison** anywhere — no "vs. last month." That's a gap worth designing for.

Snapshots are stored in `social_snapshots`; monthly reports in `monthly_reports`.

---

## 11. Notifications

Grouped into two buckets:

- **"Needs your eye"** — anything in `actionTypes = { changes, order, reservation, trial }`
- **"Good news & updates"** — everything else

---

## 12. Mobile

**There is no phone app.** No React Native, no Capacitor, no Expo in `package.json`. It's a responsive web app only. One page (`publisher`) is desktop-only by design.

---

## 13. Design system as it stands

| Token | Value |
|---|---|
| Brand violet | the brand colour — large flat fields, selected states |
| Coral | primary action. **One per screen.** Never white text on it (2.3:1, unreadable) |
| Aqua | live / approved / positive |
| Gold | scheduled / pending |
| Interface font | Plus Jakarta Sans, 400–800 |
| Editorial font | Fraunces, weight 500 — **content titles only** (Planner titles, calendar months, post dates, approval headings) |
| Border | 1px, one weight everywhere |
| Radii | 8 chips/fields · 12 buttons · 18 cards · 22 large containers · full for pills |
| Shadows | two values, faint and rare — the border carries separation |

**Rules worth keeping:** the logo gradient belongs inside the mark and nowhere else — never a background, button, or headline. Small coloured text switches to the `-ink` variants for contrast. Fraunces never appears in interface chrome; Plus Jakarta Sans never titles content. That split is deliberate.

**Arabic has no paired typeface chosen.** Plus Jakarta Sans has no Arabic coverage, so Arabic falls back to whatever the device provides. Half the product's users read Arabic. This is the biggest unaddressed design decision in the system.

---

## 14. What's missing — gaps to design around

### Inside the dashboard

| Gap | Detail |
|---|---|
| **Paid AI allowance** | Renders *"allowance to be confirmed"* to live paying customers |
| **Role enforcement** | 6-role matrix is a mockup; database grants every active member full write |
| **No analytics comparison** | No "vs previous period" on any metric |
| **7 dead pages** | `command`, `pilot`, `autopilot`, `recycle`, `htlab`, `streams`, `suggested` still shipped |
| **Dual status fields** | `status` + `appr_status` produce one badge through derived logic — easy to get wrong |
| **No shared social accounts** | Same IG account for two clients = duplicated tokens |
| **Missing `Upload` icon** | A live bug on tawaslo.com right now; fix is written but not yet pushed |
| **No saves / shares metrics** | Not collected from any network |

### Design

| Gap | Detail |
|---|---|
| **No Arabic display face** | Open decision, affects every Arabic screen |
| **No vector logo** | PNG only — can't scale or print cleanly |
| **No component library** | Tokens are real; components exist only as inline styles in one 2.26 MB file |
| **Spacing is ad hoc** | A scale has been proposed but nothing enforces it |
| **No custom icon set** | Lucide + React Icons, mixed |

### External / before launch

| Gap | Detail |
|---|---|
| **Meta app review** | DMs, comments, Meta Ads still pending; plus Business Verification, data-deletion endpoint, screencasts, test login |
| **Legal text** | Privacy and terms need a review pass |
| **Arabic company name** | Registered name needed for legal pages |
| **Pricing** | Plan prices not finalised |
| **`vercel.json` rewrites** | Needed to serve the new static pages at clean paths |

---

## 15. Hard rules for whoever builds this

1. **Real paying clients are live on this app.** Additive changes only.
2. **Never change** the Supabase URL, the anon key, or the auth `storageKey` — that is the only thing that can log clients out.
3. **Never change** `vercel.json` env vars or the domain config.
4. **Never render an access token** anywhere in the UI.
5. **Don't assume Tailwind or any framework** — it's inline styles on a `th` theme object.
6. **Every screen must work in RTL**, not just translate.
7. **Every screen must work for all three `business_type` labelings.**
8. Owner HQ and the client workspace are separate shells — don't merge them.
