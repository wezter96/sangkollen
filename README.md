# Sängkollen

Browse bed models from any brand or price range, and read reviews from real
buyers — where they bought it, what they paid. See
`docs/superpowers/specs/2026-07-22-sangkollen-mvp-design.md` for the full
design.

## Setup (do this before the site works)

The frontend talks to Supabase directly — there's no backend server. To get
a working local/deployed instance:

1. Create a free project at [supabase.com](https://supabase.com).
2. In the SQL editor, run `supabase/schema.sql`, then `supabase/seed.sql`
   (the seed data is a starter list only — replace/expand with real,
   current prices before launch).
3. In Supabase Auth settings, enable the Google provider if you want
   "Continue with Google" to work (email magic link works out of the box).
4. Copy `apps/web/.env.example` to `apps/web/.env` and fill in your
   project's URL and anon key (Project Settings → API).
5. For the GitHub Pages deploy to work fully, add the same two values as
   repo secrets: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
   (Settings → Secrets and variables → Actions). Without them the site
   still builds and deploys, it just can't load beds/reviews.
6. In repo Settings → Pages, set Source to "GitHub Actions". The workflow
   at `.github/workflows/deploy.yml` builds and publishes `apps/web` on
   every push to `master`.

Regenerate `apps/web/src/lib/database.types.ts` from the real schema once
the Supabase project exists: `bunx supabase gen types typescript --project-id <id>`.

---

This project was scaffolded with [Better-T-Stack](https://github.com/AmanVarshney01/create-better-t-stack), a modern TypeScript stack that combines React, TanStack Router, and more.

## Features

- **TypeScript** - For type safety and improved developer experience
- **TanStack Router** - File-based routing with full type safety
- **TailwindCSS** - Utility-first CSS for rapid UI development
- **Shared UI package** - shadcn/ui primitives live in `packages/ui`
- **Biome** - Linting and formatting
- **Vite+** - Unified Vite toolchain, workspace task runner, linting, and formatting

## Getting Started

First, install the dependencies:

```bash
bun install
```

Then, run the development server:

```bash
bun run dev
```

Open [http://localhost:3001](http://localhost:3001) in your browser to see the web application.

## UI Customization

React web apps in this stack share shadcn/ui primitives through `packages/ui`.

- Change design tokens and global styles in `packages/ui/src/styles/globals.css`
- Update shared primitives in `packages/ui/src/components/*`
- Adjust shadcn aliases or style config in `packages/ui/components.json` and `apps/web/components.json`

### Add more shared components

Run this from the project root to add more primitives to the shared UI package:

```bash
npx shadcn@latest add accordion dialog popover sheet table -c packages/ui
```

Import shared components like this:

```tsx
import { Button } from "@sangkollen/ui/components/button";
```

### Add app-specific blocks

If you want to add app-specific blocks instead of shared primitives, run the shadcn CLI from `apps/web`.

## Git Hooks and Formatting

- Optional native Vite+ hooks: `bun run hooks:setup`
- Docs: [Vite+ commit hooks](https://viteplus.dev/guide/commit-hooks)
- Run checks: `bun run check`

## Project Structure

```
sangkollen/
├── apps/
│   ├── web/         # Frontend application (React + TanStack Router)
├── packages/
│   ├── ui/          # Shared shadcn/ui components and styles
```

## Available Scripts

- `bun run dev`: Start all applications in development mode
- `bun run build`: Build all applications
- `bun run dev:web`: Start only the web application
- `bun run check-types`: Check TypeScript types across all apps
- `bun run check`: Run Vite+ format/lint checks and workspace TypeScript checks
- `bun run lint`: Run Vite+ lint checks
- `bun run format`: Run Vite+ formatting
- `bun run staged`: Run Vite+ checks against staged files
- `bun run hooks:setup`: Install Vite+ native Git hooks with `vp config`
