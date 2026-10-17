# Stream Line OS

Production CRM/ERP for a 200+ student swimming school — designed, built, and shipped independently as a full-stack system.

**[Live demo (read-only admin)](https://pool-app-sigma.vercel.app/?demo=admin)** · [Setup guide](SETUP.md)

The live demo opens the Admin workspace with realistic mock data. Writes are blocked, and no real customer records are exposed.

## Executive Summary

Stream Line OS replaced fragmented spreadsheets, WhatsApp groups, and honor-system gate entry with an end-to-end operations platform: enrollments, billing, waitlists, QR access control, instructor payroll, season planning, and a real-time command center.

It runs in production at the **Neve Oz Country Club** swimming school.

## Architecture

```mermaid
flowchart LR
  subgraph Client["Client"]
    PWA["React 18 PWA · Vite 5"]
    DS["Design System v2 · RTL"]
  end
  subgraph Backend["Supabase"]
    PG[("PostgreSQL · 35+ tables")]
    RLS["Row-Level Security"]
    RPC["80+ PL/pgSQL RPCs"]
    Cron["pg_cron jobs"]
    Edge["Edge Functions"]
  end
  WA["Meta WhatsApp Cloud API"]
  Sheets["Google Sheets API v4"]
  Host["Vercel"]
  CI["GitHub Actions · 4 workflows"]

  PWA --> PG
  PWA --> Edge
  Edge --> WA
  Edge --> Sheets
  Cron --> RPC
  CI --> Host
  PWA --> Host
```

## System at a glance

| Area | What shipped |
|------|----------------|
| Database | 35+ tables, ~13.8K-line SQL baseline, 80+ `PL/pgSQL` RPCs |
| Access control | RBAC for 6 roles + strict Row-Level Security |
| Users in production | 212 active students, ~250–272 active enrollments, 43 live products |
| Quality | 110+ Vitest unit tests, Playwright E2E (desktop + iPhone 13) |
| Security CI | SupaShield RLS matrix, Supabase advisors, Snyk SAST/SCA |
| Delivery | GitHub Actions (4 workflows), Vercel, Sentry, PWA |

## Tech stack

**Frontend:** React 18, TypeScript / JSDoc (`checkJs`), Vite 5, `vite-plugin-pwa` (Workbox), Framer Motion, Recharts, custom Notion-light design system (IBM Plex Sans Hebrew + IBM Plex Mono), i18n (he / en / ru) with dynamic RTL/LTR.

**Backend:** PostgreSQL on Supabase, Row-Level Security, `SECURITY DEFINER` RPCs, `pg_cron` for weekly session and access-pass generation.

**Serverless:** Supabase Edge Functions (Deno / TypeScript) — Meta WhatsApp Cloud API (Graph v25.0) and a bidirectional Google Sheets sync with a Web Crypto JWT signer (`RSASSA-PKCS1-v1_5`).

**Device / field:** QR generation (`qrcode` + Canvas) and live scan (`jsQR`), Web Share API, Web Audio + Vibration for gate feedback.

**DevSecOps:** GitHub Actions, Vitest, Playwright, SupaShield, Snyk, Sentry, Dependabot, Husky + lint-staged.

## Core capabilities

- **Command Center** — occupancy, school-health score, 90-day revenue forecast, and operational alerts (for example 3 consecutive absences or unpaid active enrollments).
- **QR access control** — entry is allowed only when `payment_status = paid` and the scan is inside the lesson time window.
- **Lead funnel** — public assessment and summer-course landing pages, instructor results from mobile, waitlist auto-promotion, and tokenized enrollment invites.
- **Billing & payroll** — versioned price lists, sibling discounts, and instructor pay by product type and substitute overrides.
- **Season rollover** — clone next-season products, collect placement intents, and carry enrollments forward without losing history.
- **Passwordless family surfaces** — parent ticket, child PIN portal (`/k/:token`), and digital health declarations.

## Security & quality

The interesting part for reviewers is not only the product — it is the production discipline around it:

1. **Automated database security tests** — SupaShield runs a deny/allow matrix against a real Supabase container in CI on every schema change.
2. **Least-privilege RLS** — instructors and guards cannot read `families` or billing tables; anonymous family flows go through nonce sessions and an audit log.
3. **Idempotent Sheets sync** — phone/name normalization, `content_hash` per row, and protection against overwriting CRM-side manual edits.
4. **Platform-aware UX** — instructors get a one-handed mobile attendance flow; office/admin get a dense desktop CRM.

---

# Developer notes

Full setup guide: [`SETUP.md`](SETUP.md)

## Quality commands

```bash
npm run lint          # ESLint on src + supabase/functions
npm run lint:fix      # Auto-fix
npm run typecheck     # Type check (checkJs) on src/lib
npm test              # Vitest — unit tests
npm run test:watch    # Vitest watch mode
npm run test:e2e      # Playwright — E2E (desktop + mobile)
npm run build         # Production build
npm run seed:demo     # Demo users in Supabase
npm run seed:e2e      # Fixed E2E fixtures (after seed:demo)
npm run db:advisors   # Local Supabase advisors (after supabase start)
npm run db:advisors:security  # Advisors — security only
npm run db:advisors:remote    # Advisors on the linked project
npm run db:rls        # Automated RLS tests (SupaShield, local/staging)
npm run db:rls:audit  # Full RLS scan
npm run tools:verify  # Check supabase CLI + gh
```

Husky runs `lint-staged` + `npm test` automatically before every commit.

## E2E tests (Playwright)

Playwright loads `.env` automatically — no manual `export` is required.

If `npm run dev` is already on port 5173 there is no conflict; Playwright starts a separate server on **5174** with `VITE_E2E_HOOKS=true`.

Before a local run that hits the database (guard QR, office search, parent ticket):

```bash
npm run seed:demo
npm run seed:e2e   # requires SUPABASE_SERVICE_ROLE_KEY in .env
npm run test:e2e
```

### Projects

| Project | Device | specs |
|--------|--------|-------|
| `desktop` | Desktop Chrome | Most tests |
| `mobile` | iPhone 13 | `instructor-mobile.spec.js`, `instructor-attendance.spec.js` |

### Environment variables

| Variable | Usage |
|--------|--------|
| `E2E_TEST_EMAIL` / `E2E_TEST_PASSWORD` | Login in `login.spec.js` |
| `E2E_QR_TOKEN` | Guard scan (default from the seed) |
| `E2E_SEARCH_PHONE` | Office search |
| `E2E_LESSON_ID` | Parent ticket `?ticket=` |
| `E2E_PASS_TOKEN` | Access pass `/t/` |
| `E2E_GROUP_SESSION_ID` | Group session for instructor attendance (default from the seed) |
| `VITE_E2E_HOOKS` | `true` in Playwright's webServer — QR scan hook |

## GitHub Actions (CI)

After `git push`, confirm the run is green in GitHub → **Actions**.

Set these in GitHub → **Settings → Secrets and variables → Actions → New repository secret**:

| Secret | Value |
|--------|-----|
| `VITE_SUPABASE_URL` | Project URL |
| `VITE_SUPABASE_ANON_KEY` | Anon key |
| `VITE_ADMIN_EMAIL` | Admin email |
| `E2E_TEST_EMAIL` | `demo.admin@demo.streamline` |
| `E2E_TEST_PASSWORD` | `Demo1234!` |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role — used to seed CI |
| `E2E_QR_TOKEN` | `e2e00001-0000-4000-8000-000000000001` |
| `E2E_SEARCH_PHONE` | `0501111999` |
| `E2E_LESSON_ID` | `e2e00002-0000-4000-8000-000000000002` |
| `E2E_PASS_TOKEN` | `e2e00003-0000-4000-8000-000000000003` |
| `E2E_GROUP_SESSION_ID` | `e2e00005-0000-4000-8000-000000000005` |
| `SUPABASE_ACCESS_TOKEN` | For the DB Advisors workflow — Supabase access token |
| `SUPABASE_PROJECT_REF` | Ref from `VITE_SUPABASE_URL` (for example `abcdefghijklmnop`) |
| `SNYK_TOKEN` | For the Snyk workflow — API token from [snyk.io](https://snyk.io) (Account Settings → General) |

### Snyk (separate workflow)

[`.github/workflows/snyk.yml`](.github/workflows/snyk.yml) runs on PR/push to `main` (and weekly) and scans dependencies (`snyk test`) and code (`snyk code test`) with a `high` severity threshold.

```bash
gh secret set SNYK_TOKEN --body "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
```

Without `SNYK_TOKEN` the scan is skipped (notice, not a failure).

**Snyk Code** (static code analysis) is off by default. To enable it: turn on **Snyk Code** for the org at [snyk.io](https://snyk.io), then set a repository variable:

```bash
gh variable set SNYK_CODE_ENABLED --body true
```

### DB Advisors (separate workflow)

[`.github/workflows/db-advisors.yml`](.github/workflows/db-advisors.yml) runs on every PR/push to `main` and checks database security on the linked project (`supabase db advisors --linked --type security`).

Without `SUPABASE_ACCESS_TOKEN` and `SUPABASE_PROJECT_REF` the workflow fails.

### Dependabot

[`.github/dependabot.yml`](.github/dependabot.yml) opens weekly PRs for npm and GitHub Actions updates.

CI runs `seed:demo` and `seed:e2e` before `test:e2e` when `SUPABASE_SERVICE_ROLE_KEY` is set.

Without Supabase secrets (for example a Dependabot PR) lint, typecheck, unit tests, build, and PWA smoke still run; E2E is skipped.

## Vercel (production)

In addition to the CI secrets, set these in Vercel → **Settings → Environment Variables**:

| Variable | Required | Usage |
|--------|------|--------|
| `VITE_SENTRY_DSN` | Recommended | Production error monitoring |
| `SENTRY_AUTH_TOKEN` | Optional | Source maps at build time |
| `SENTRY_ORG` | With token | Sentry org name |
| `SENTRY_PROJECT` | With token | Sentry project name |

After deploy, confirm errors appear in the Sentry dashboard (you can throw a one-off error once).

## Vitest + attendance E2E

```bash
npm test                              # ~114 unit tests (waitlist + attendance)
npm run seed:demo && npm run seed:e2e # fixtures for a private lesson + group session
npm run test:e2e                      # ~17 tests (including mobile instructor attendance)
```

Instructor mobile tests only:

```bash
npx playwright test --project=mobile
```
