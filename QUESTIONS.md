# Questions

Covered: `portfolio-web` (common, web), 2026-12-27

- **Supabase project credentials & owner account.** Blocks live testing against Supabase and logging into `/admin`.
  Owner creates a Supabase project (or provides existing `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local`), disables public sign-up, and creates the owner user in Supabase Auth.
  Meanwhile: nothing — migrations and client code can be scaffolded against `.env.example` first.

- **Real profile content, owner photos (Hero & About), and CV PDF.** Blocks launching with real personal data.
  Owner provides starter text/photos/CV or uploads them via `/admin` after the app is running.
  Meanwhile: use clearly marked placeholder seed data so layout and React Bits motion can be verified.

- **Deploy platform & domain.** Blocks production launch and final Supabase Auth redirect URL config.
  Recommended: Vercel (natural fit for Next.js App Router, free tier for personal portfolio).
  Meanwhile: keep app environment-driven so deploy target stays easy to change.

- **ESLint import boundary check & `npm run check`.** Blocks enforcing the feature-boundary rule automatically.
  Will be installed and verified failing on a planted violation during the initial scaffold ticket/unit.
  Meanwhile: tracked as `not yet` in `AGENTS.md`.

## Later

- Before scaling or adding public traffic features: E2E tests (Playwright), Analytics, CI/GitHub Actions workflow, automated email notifications on contact messages, `CODEOWNERS` / git hooks.
