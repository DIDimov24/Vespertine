<div align="center">

# Vespertine

<img src="./public/vespertine-logo.png" alt="Vespertine logo" width="200" />

![Status](https://img.shields.io/badge/status-active-brightgreen)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)
![Last Commit](https://img.shields.io/github/last-commit/codingburgas/Vespertine)

![Next.js](https://img.shields.io/badge/-Next.js-000?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/-TypeScript-000?logo=typescript)
![TailwindCSS](https://img.shields.io/badge/-TailwindCSS-000?logo=tailwindcss)
![npm](https://img.shields.io/badge/-npm-000?logo=npm)
![Supabase](https://img.shields.io/badge/-Supabase-000?logo=supabase)
![shadcn/ui](https://img.shields.io/badge/-shadcn-000?logo=shadcnui)
![Framer Motion](https://img.shields.io/badge/-Framer_Motion-000?logo=framer)

<a href="https://vespertine-book-library.vercel.app">
  <img src="https://img.shields.io/badge/View_Website-181717?style=for-the-badge&logo=vercel&logoColor=white" alt="View Website" />
</a>

</div>

## Table of Contents

- [Overview](#overview)
  - [The project](#the-project)
  - [Folder Structure](#folder-structure)
  - [Artificial Intelligence](#artificial-intelligence)
- [APIs](#apis)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Usage](#usage)
- [About](#about)
  - [Presentation](#presentation)
  - [License](#license)
  - [Contributors](#contributors)

## Overview

### The project

Vespertine is a web app for finding, collecting, and reading books, with a calm, dusk-themed look - 3D book covers and ambient background colours taken from each cover.

With Vespertine you can:

- **Browse the library** - filter and sort by genre, mood, and length, in a grid or a spine (shelf) view.
- **Search** - find books fast with Postgres full-text search.
- **Open a book** - read its details and turn the cover in 3D.
- **Track your reading** - save your progress and set a yearly reading goal.
- **Buy books** - add titles to a cart, check out, and see past orders.
- **Sign in** - log in with GitHub (or email and password) through Supabase Auth to keep your own library.

### Folder Structure

We use a feature-based folder structure. Each feature owns its components, hooks, and types, and exposes a public API through a single `index.ts`. Shared UI, utilities, and layout components live in `shared/`.

```
app/
features/
└── [feature]/
    ├── components/
    ├── hooks/
    ├── types/
    └── index.ts
shared/
├── components/
├── ui/
└── lib/
```

### Artificial Intelligence

For this project we used **[Claude Code](https://claude.com/claude-code)**, only as a tool. Mostly for working with Supabase, the 3D book models, the design (we gave it reference designs to follow), and some of the Next.js components.

We guide it with a [`CLAUDE.md`](CLAUDE.md) file and a few plugins and skills that live in the repo:

- [`CLAUDE.md`](CLAUDE.md)
- Supabase plugin - [`.claude/settings.json`](.claude/settings.json) (`supabase@claude-plugins-official`)
- Agent skills - [`.agents/skills/`](.agents/skills), tracked in `skills-lock.json` (from [`supabase/agent-skills`](https://github.com/supabase/agent-skills)):
  - `supabase`
  - `supabase-postgres-best-practices`

## APIs

Vespertine uses the **Google Books API**, but not at runtime. We used it once to **seed** our own **Supabase** database. This means we called Google Books to collect the book data (titles, authors, categories, cover images, etc.), and then saved everything into the Supabase `books` table.

After that, the app only reads from Supabase. So the live website does **not** call Google Books - it is fast, works offline from Google, and we control the data. We also precompute extra fields, like each cover's main colour (`dominant_color`), which drives the ambient page backgrounds, and a full-text search column (`fts`) used for search.

```mermaid
flowchart LR
    GB[Google Books API]
    Seed[Seed script]
    DB[(Supabase<br/>books table)]
    App[Vespertine app]
    User((User))

    GB -- "one-time fetch" --> Seed
    Seed -- "insert book data" --> DB
    App -- "read books / search" --> DB
    User -- "browse / search" --> App
    App -- "render UI" --> User
```

| Field | Where it comes from |
| --- | --- |
| Title, author, categories, cover | Google Books `volumeInfo` (seeded into Supabase) |
| `dominant_color` | Precomputed average colour of the cover |
| `fts` | Postgres full-text search column |

## Getting Started

Follow these steps to set up and run the project locally.

### Prerequisites

Make sure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** (v9 or higher)

### Installation

Clone this repository and install dependencies.

```bash
git clone https://github.com/codingburgas/Vespertine.git
cd Vespertine
npm install
```

### Usage

Run the app in development mode:

```bash
npm run dev
```

Then open your browser at http://localhost:3000.

## About

### Documentation

- **Project Documentation** - [Vespertine_Documentation.docx](https://codingburgas-my.sharepoint.com/:w:/g/personal/didimov24_codingburgas_bg/IQDTKqzGI9qKT55fvv5ap34eAVyYMKeBIfST0BP2t6MNT8Y?e=b0owAA)
- **Project Presentation** - [Vespertine_Presentation.pptx](https://canva.link/skxkreggos26c1g)

### License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

### Contributors

- [Denislav Dimov](https://github.com/didimov24) - Scrum Master
- [Georgi Georgiev](https://github.com/gageorgiev24) - JavaScript developer
- [Vsevolod Bolotov](https://github.com/vybolotov24) - CSS developer
- [Dimitar Rusev](https://github.com/ddrusev24) - HTML developer
