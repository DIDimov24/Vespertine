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
features/
  books/                # Shared book UI primitives (BookCard, Book3D, CoverFlip, etc.)
  home/                 # Landing page sections (FeaturedHero, Manifesto, MoodStrip)
  library/              # Library browse page (filtering, sorting, grid/spine views)
  search/               # Search results UI
shared/
  components/           # App shell (Navbar, Footer, ThemeProvider, DuskAmbience)
  ui/                   # Base UI components (button, badge, card, input, dialog)
  lib/                  # Utilities and data
```

### Key shared lib files

- `shared/lib/mock-books.ts` — Single source of truth for book data. Exports `BOOKS: Book[]` and `FEATURED_BOOK`. Facet fields (`rating`, `moods`, `language`, `availability`, `addedAt`) are **derived deterministically** from seed data — do not store them manually in the seed.
- `shared/lib/book-facets.ts` — Sort keys and facet configuration.
- `shared/lib/search.ts` — Client-side fuzzy search (substring + ordered-subsequence fallback, diacritic-normalized).
- `shared/lib/ambient.ts` — Ambient/dusk background helpers.
- `shared/lib/shared-cover.ts` — Shared cover image utilities.

### State management

Library filters and sort/view state live entirely in the URL via **nuqs** (`useLibraryFilters` hook in `features/library/hooks/`). Short query-string keys are intentional (e.g. `g` = genres, `m` = moods). Filters survive refresh and are shareable links. Sort and view are preserved when "clear filters" is triggered.

### React conventions

Do not use `useMemo` or `useCallback`. Prefer plain variables and functions.

### Styling conventions

Tailwind v4 (PostCSS plugin, no `tailwind.config.js`). `clsx` + `tailwind-merge` via `shared/lib/utils.ts` for conditional class merging. The `grain-overlay` class on the root div applies a film-grain texture. Theme switching via `next-themes`.

### Path aliases

`@/` maps to the repo root. Use `@/features/...`, `@/shared/...`, `@/app/...`.

### Book data model

The `Book` type (defined in `shared/lib/mock-books.ts`) mirrors the Google Books API `volumeInfo` shape. Cover images come from Open Library (`covers.openlibrary.org`). `dominantColor` is an optional hex used for ambient color effects; `fast-average-color` can extract it at runtime too (see `features/books/hooks/use-dominant-color.ts`).
