# Prabhath Chellingi — Portfolio

[![CI](https://github.com/Prabhath003/prabhath003.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/Prabhath003/prabhath003.github.io/actions/workflows/ci.yml)
[![Deploy](https://github.com/Prabhath003/prabhath003.github.io/actions/workflows/nextjs.yml/badge.svg)](https://github.com/Prabhath003/prabhath003.github.io/actions/workflows/nextjs.yml)

Personal portfolio of an ML Research Engineer — live at **https://prabhath003.github.io**.

Built with Next.js (App Router, static export), React, TypeScript, Tailwind CSS v4,
Framer Motion and Zustand. Hosted on GitHub Pages.

## Quick start

Requires Node.js 20.9+ (the version in `.nvmrc` is what CI uses).

```bash
npm ci
```

```bash
npm run dev
```

Open http://localhost:3000.

| Script              | What it does                                         |
| ------------------- | ---------------------------------------------------- |
| `npm run dev`       | Local dev server with hot reload                     |
| `npm run lint`      | ESLint (Next.js + TypeScript rules)                  |
| `npm run typecheck` | TypeScript type-check, no output                     |
| `npm run build`     | Static export to `out/`                              |
| `npm run start`     | Serve the built `out/` folder locally                |
| `npm run check`     | Lint + type-check + build — the same gate CI runs    |

## Project structure

```
src/
├── app/                    # Routes (App Router). One folder per page.
│   ├── layout.tsx          # Root layout: fonts, site-wide SEO metadata
│   ├── page.tsx            # Landing page
│   ├── <route>/page.tsx    # About, Experience, Projects, Skills, Contact, Resume
│   ├── <route>/layout.tsx  # Per-page <title> / description
│   ├── sitemap.ts          # → /sitemap.xml
│   └── robots.ts           # → /robots.txt
├── components/
│   ├── landing/            # Landing-only pieces (intro, chatbot nav, background, banner)
│   ├── layout/             # Shared page shell (PageLayout, Footer)
│   └── ui/                 # Reusable UI (navigation suggestions, page chat nav)
├── lib/
│   ├── constants/          # ✏️  Site CONTENT lives here
│   ├── hooks/              # Reusable React hooks
│   ├── stores/             # Zustand global state
│   └── utils/              # Small helpers
└── types/                  # Shared TypeScript types
public/                     # Static assets (profile photo, resume PDF, favicon)
docs/                       # Resume LaTeX source and notes
.github/                    # CI/CD workflows, PR & issue templates, Dependabot, CODEOWNERS
```

## Updating content

Most edits don't touch any components:

| To change…                       | Edit                                   |
| -------------------------------- | -------------------------------------- |
| Projects                         | `src/lib/constants/projects.ts`        |
| Rotating updates banner          | `src/lib/constants/updates.ts`         |
| Contact links (email, LinkedIn…) | `src/lib/constants/contact.ts`         |
| Articles (shown once they have a `link`) | `src/lib/constants/blogs.ts`   |
| Navigation questions             | `src/lib/constants/navigation.ts`      |
| Site title / description / URL   | `src/lib/constants/site.ts`            |
| Resume PDF                       | `public/Prabhath-ML-Research-Resume.pdf` |

## Workflow: branches, PRs and deployment

1. Create a branch from `main` (`feat/…`, `fix/…`, `content/…`).
2. Open a pull request. The template has a short checklist.
3. **CI** (`.github/workflows/ci.yml`) runs lint, type-check and a full build on every PR.
4. Merge when CI is green. Pushing to `main` triggers **Deploy**
   (`.github/workflows/nextjs.yml`), which re-runs the checks, builds and publishes to GitHub Pages.

Dependabot opens grouped weekly PRs for npm packages and GitHub Actions; they go through the same CI.

See [CONTRIBUTING.md](CONTRIBUTING.md) for conventions.

## License

[MIT](LICENSE)
