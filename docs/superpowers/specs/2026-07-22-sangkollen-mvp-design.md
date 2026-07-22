# Sängkollen MVP — Design

## What it is

A Swedish site to browse a catalog of bed models (any brand, any price range)
and leave reviews: rating, where bought, price paid. Ad-supported hobby
project, free-tier infra only, no VPS.

## Stack

- Scaffolded with better-t-stack (`create-better-t-stack`).
- Frontend: TanStack Router + React + Vite (`apps/web`), Tailwind + shadcn/ui
  (`packages/ui`), Biome for lint/format, `vite-plus` addon.
- Backend: none. The SPA talks to Supabase directly via `@supabase/supabase-js`.
- Database / Auth / Storage: Supabase (Postgres + Auth), free tier.
- Package manager: Bun.
- Repo: public GitHub repo `sangkollen`.
- Deploy: GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`) for
  a testable static deploy now. Cloudflare Pages is a documented option for
  later (needs a dashboard-connected setup this environment can't script).

## Data model (Supabase Postgres)

`beds`
- `id uuid primary key default gen_random_uuid()`
- `brand text not null`
- `model text not null`
- `category text` — e.g. spring, foam, hybrid, continental
- `sizes text[]` — e.g. `{90x200, 140x200, 160x200}`
- `price_min_sek int`, `price_max_sek int`
- `image_url text`
- `created_at timestamptz not null default now()`

Seeded manually via `supabase/seed.sql` (or a small script) from a
hand-compiled list of Swedish retailers/brands — no scraping in MVP.

`reviews`
- `id uuid primary key default gen_random_uuid()`
- `bed_id uuid not null references beds(id) on delete cascade`
- `user_id uuid not null references auth.users(id) on delete cascade`
- `rating smallint not null check (rating between 1 and 5)`
- `body text`
- `retailer text` — where it was bought
- `price_paid_sek int`
- `created_at timestamptz not null default now()`

RLS enabled on both tables:
- `beds`: public read; no public write (managed via Supabase dashboard/seed
  script using the service role, not exposed to the client).
- `reviews`: public read; insert/update/delete restricted to
  `auth.uid() = user_id`.

## Auth

Supabase Auth: email magic link + Google OAuth. Required to post a review.
Browsing the catalog is public/anonymous.

## Pages (MVP)

- `/` — browse/filter beds (brand, price range, size)
- `/beds/$bedId` — bed detail: specs, review list, average rating
- `/beds/$bedId/review` — leave-a-review form (auth gated)
- `/login` — magic link + Google sign-in
- No admin UI — catalog managed directly via Supabase or by re-running the
  seed script.

## Ads

Placeholder ad slot components (sidebar / in-feed) with no network wired up
yet — layout leaves room for something like AdSense later. Not blocking MVP.

## Explicitly out of scope for MVP

User-submitted beds, scraping retailer sites, a backend API server,
PWA/offline support, an admin dashboard, review moderation tooling.
