# Maintaining the portfolio

Next.js (App Router, static export) · TypeScript · Tailwind CSS v4 · Framer Motion · Zustand, hosted on GitHub Pages.

## Run locally

Node.js 20.9+ (CI uses the version in `.nvmrc`).

```bash
npm ci
npm run dev        # http://localhost:3000
npm run check      # lint + type-check + build — same gate as CI
```

| Script              | What it does                          |
| ------------------- | ------------------------------------- |
| `npm run dev`       | Dev server with hot reload            |
| `npm run lint`      | ESLint                                |
| `npm run typecheck` | TypeScript, no output                 |
| `npm run build`     | Static export to `out/`               |
| `npm run start`     | Serve `out/` locally                  |
| `npm run check`     | All of the above checks               |

## Where things live

```
src/
├── app/                   # Routes — one folder per page, each with page.tsx (+ layout.tsx for its <title>)
│   ├── layout.tsx         # Fonts, site-wide SEO / Open Graph
│   ├── globals.css        # Solar theme: colour tokens (light "dawn" / dark "space"), shared classes
│   ├── sitemap.ts, robots.ts
├── components/
│   ├── visuals/           # SolarSystem canvas (sun, flares, planets, stars)
│   ├── landing/           # Landing-only: intro, chatbot nav, update banner, welcome screen
│   ├── layout/            # PageLayout shell, Footer
│   └── ui/                # Reveal, navigation suggestions, page chat nav
├── lib/
│   ├── constants/         # ✏️ ALL CONTENT — edit these to update the site
│   ├── hooks/  stores/  utils/
└── types/
public/                    # profile.webp, og-image.jpg, Prabhath-Chellingi-Resume.pdf, favicon
docs/                      # resume.tex and these notes
```

## Updating content

| Change                         | File                                 |
| ------------------------------ | ------------------------------------ |
| Headline, education, awards    | `src/lib/constants/profile.ts`       |
| Work experience                | `src/lib/constants/experience.ts`    |
| Projects                       | `src/lib/constants/projects.ts`      |
| Skills                         | `src/lib/constants/skills.ts`        |
| Rotating banner                | `src/lib/constants/updates.ts`       |
| Contact links                  | `src/lib/constants/contact.ts`       |
| Articles (shown once linked)   | `src/lib/constants/blogs.ts`         |
| Resume PDF                     | replace `public/Prabhath-Chellingi-Resume.pdf` |

## Theme

Colours are CSS variables in `globals.css` and switch automatically with the OS
(`prefers-color-scheme`). Use the semantic Tailwind colours — `bg-bg`, `bg-surface`, `text-fg`,
`text-muted`, `border-line`, `text-sun`, `text-gold`, `text-flare`, `text-plasma` — and the shared
classes `solar-card`, `btn-solar`, `btn-ghost`, `chip`, `text-solar`. All motion respects
`prefers-reduced-motion`.

## Release flow

1. Branch from `main` (`content/…`, `feat/…`, `fix/…`), commit, push.
2. Open a PR — **CI** runs lint, type-check, build and checks every page exported.
3. Merge when green — **Deploy** re-runs the checks and publishes to GitHub Pages.

Dependabot opens grouped weekly PRs for npm packages and GitHub Actions.
