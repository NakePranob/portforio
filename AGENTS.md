# AGENTS.md

## Structure

- Unit: a feature, `src/features/<name>/` (`portfolio`, `contact`, `auth`, `admin`), entered only through its `index.ts`
- Copy a new one from: `src/features/portfolio/` (once created as the first unit)
- Shared code: `src/shared/` (`supabase/`, `ui/`, `lib/`). Search it before writing a helper or component.
- Wiring: `src/app/` (thin Next.js App Router pages/routes calling features: `/`, `/projects/[slug]`, `/admin/login`, `/admin/**`)
- Database & RLS: `supabase/migrations/` (SQL schema, Row Level Security policies, Storage buckets)
- Built with: `package.json`, versions pinned via `package-lock.json`. Agreed tools (not installed yet): Next.js (App Router) + TypeScript, Tailwind CSS + shadcn/ui + React Bits (`TS-TW` variants, skill at `.agents/skills/react-bits`), Supabase (`@supabase/supabase-js` + `@supabase/ssr`), Zod (+ React Hook Form when needed), `lucide-react`, ESLint, `tsc --noEmit`, Vitest.
- Check: `npm run check` (`tsc --noEmit && eslint . && vitest run && next build`); while writing: `npm run check:quick` (`tsc --noEmit && eslint . && vitest run`)
- Run locally: `npm run dev`, needs `.env.local` from `.env.example`

## Rules

What the check does not catch yet. Move a rule out of this table only after its check is seen failing on a real violation.

| Rule | Why | Checked by |
|---|---|---|
| Feature import boundary: a feature may only import from `src/shared/` or another feature's `index.ts`, never another feature's internal files | Keeps features independent and easy to change | not yet: ESLint `no-restricted-imports` not installed yet |
| `src/app/` route files stay thin and delegate business/data logic to `src/features/` | Avoids scattering Supabase queries and rules across route files | review |
| Public routes (`/` and `/projects/[slug]`) never read `draft` projects or `contact_messages` | Spec rules 5 and 12 (privacy & unpublished work) | not yet: Supabase RLS migration + tests not written yet |
| Admin mutations and Storage writes require an authenticated owner session (no public sign-up) | Spec rules 8 and 9; ADR `2026-12-27-built-in-admin-cms` | not yet: Supabase Auth/RLS migration not written yet |
| All user-facing copy and schema fields are Thai (`th`) only; no i18n switcher or EN columns | Spec rule 2; ADR `2026-12-27-thai-only-portfolio` | review |
| Use `react-bits` `TS-TW` variants with `'use client'` only on interactive/animated leaf components; keep static content usable without effects | Spec rule 6 and `.agents/skills/react-bits` | review |
| Never loosen a check, lint config, or RLS policy to make a build or test pass | Protects agreed boundaries and security | review |

## Guidance

- Start a session: read `QUESTIONS.md`, any file in `docs/specs/` not marked `built`, and `docs/adr/`.
- Before editing a unit, read the Rules above. Before changing a decision, read its ADR (`docs/adr/`).
- Write that something is agreed only when you can quote the owner's answer to that question. What you chose is `proposed`, and its question stays in `QUESTIONS.md`.
- Each fact has one home: code and tests say what the app does, a check or a row what nobody may do, an ADR why. Link to it; do not repeat it.
- A decision that changed, even in part, gets a new ADR that reads whole; the old file is deleted and every mention repointed in the same commit.
- Never commit `.env.local` or secret keys (`SUPABASE_SERVICE_ROLE_KEY`). Only `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` go to the browser.

## Flows

Work goes through keel's skills. Before any change, open the one that fits the request; when it ends, open the next one it names, without being asked. Stop only where a skill needs the owner's answer.

Here:
- Active spec: `docs/specs/2026-12-27-portfolio.md` (`accepted`)
- ADRs: `docs/adr/2026-12-27-built-in-admin-cms.md`, `docs/adr/2026-12-27-thai-only-portfolio.md`
- Next step: cut the spec into tickets (`/tickets`) or scaffold & build (`/build-unit`)

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
