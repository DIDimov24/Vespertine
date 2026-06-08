# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server at localhost:3000
npm run build     # Production build
npm run lint      # Run ESLint (Next.js + TypeScript rules)
npm run start     # Start production server (requires build)
```

No test suite exists yet.

## Architecture

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind v4 · Framer Motion · nuqs · next-themes · @base-ui/react

### Folder structure

Feature-based. Each feature owns its components, hooks, and types, and exposes a single public API via `index.ts`. Nothing cross-imports between features directly — use the feature's `index.ts`.

```
app/                    # Next.js App Router pages
# Pages: / · /library · /library/me · /book/[id] · /search
# /auth/callback — Supabase OAuth callback route
features/
  books/                # Shared book UI primitives (BookCard, Book3D, CoverFlip, etc.)
  auth/                 # Auth feature (AuthModal, UserAvatar, useAuthModal hook)
  home/                 # Landing page sections (FeaturedHero, Manifesto, MoodStrip)
  library/              # Library browse page (filtering, sorting, grid/spine views)
  search/               # Search results UI
shared/
  components/           # App shell (Navbar, Footer, DuskAmbience)
  hooks/                # Shared hooks (useTheme — wraps next-themes)
  ui/                   # Base UI components (button, badge, card, input, dialog)
  lib/                  # Utilities and data
```

Theming uses **next-themes** (provider mounted directly in `app/layout.tsx`); `shared/hooks/use-theme.ts` exposes a `{ theme, toggleTheme }` wrapper.

### Key files

- `shared/lib/types.ts` — `Book` type definition (single source of truth).
- `shared/lib/supabase/client.ts` + `server.ts` — Supabase browser/server clients.
- `features/books/lib/books-db.ts` — `fetchBooks`, `fetchBook`, and `fetchAllBooks` (light columns, whole library) — all DB access. Uses Supabase FTS (`websearch` mode) for queries >3 chars; falls back to ILIKE for short queries.
- `features/library/lib/book-facets.ts` — Sort keys, genre mapping, length buckets, facet helpers.
- `features/library/components/LibraryGrid.tsx` — Loads the whole library once and does all filtering, faceting, and sorting client-side (render-capped with a client-side "show more").
- `features/books/lib/ambient.ts` — Ambient/dusk background helpers.
- `shared/lib/shared-cover.ts` — Shared cover image utilities.
- `features/books/hooks/use-dominant-color.ts` — Resolves a cover's ambient colour with layered caching: DB `dominant_color` (passed as `initialHex`, returned synchronously, no flash) → localStorage → live `fast-average-color` sampling.

### Environment variables

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
GOOGLE_BOOKS_API_KEY=   # was used to seed book data; not used at runtime
```

### State management

Library filters and sort/view state live entirely in the URL via **nuqs** (`useLibraryFilters` hook in `features/library/hooks/`). Short query-string keys are intentional (e.g. `g` = genres, `m` = moods). Filters survive refresh and are shareable links. Sort and view are preserved when "clear filters" is triggered.

### React conventions

Do not use `useMemo` or `useCallback`. Prefer plain variables and functions.

### Styling conventions

Tailwind v4 (PostCSS plugin, no `tailwind.config.js`). `clsx` + `tailwind-merge` via `shared/lib/utils.ts` for conditional class merging. The `grain-overlay` class on the root div applies a film-grain texture. Theme switching via `next-themes`.

### Path aliases

`@/` maps to the repo root. Use `@/features/...`, `@/shared/...`, `@/app/...`.

### Book data model

`Book` type lives in `shared/lib/types.ts`. Mirrors Google Books `volumeInfo` shape; data was seeded from the Google Books API into the Supabase `books` table (categories are raw Google Books values; `book-facets.ts` canonicalizes them via `GENRE_MAP`). Cover images come from Google Books `imageLinks` (`thumbnail` / `small` / `medium`), forced to `https` and stored as URLs in DB. `dominantColor` is the cover's average colour (hex), precomputed into `books.dominant_color` and read at SSR to drive ambient page backgrounds, with `use-dominant-color.ts` providing runtime fallback sampling + caching. The `books.fts` column backs Postgres full-text search.
