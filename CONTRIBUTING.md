# Contributing

Thanks for helping improve this site. Changes go through pull requests; `main` is always deployable.

## Branches

Branch from `main` with a short prefix:

- `feat/…` new sections or behaviour
- `fix/…` bugs and layout issues
- `content/…` text, projects, resume
- `chore/…` tooling, CI, dependencies

## Commits

Use short, imperative messages, optionally with a [Conventional Commits](https://www.conventionalcommits.org/) prefix:

```
feat: add publications section
fix: stop banner clipping on small phones
content: add new project
```

## Before opening a PR

```bash
npm run check
```

This runs lint, type-check and the production build — exactly what CI checks.
For visual changes, also look at the page at phone (≈375px), tablet and desktop widths,
and add before/after screenshots to the PR.

## Code conventions

- **Content belongs in `src/lib/constants/`**, not hard-coded in components.
- Pages live in `src/app/<route>/page.tsx` and use `PageLayout`. Add a sibling `layout.tsx` exporting `metadata` for the page title.
- Components: `landing/` for landing-only pieces, `layout/` for the shared shell, `ui/` for reusable bits.
- Use `@/…` imports, Tailwind utility classes, and `cn()` to merge class names.
- Animations should respect `prefers-reduced-motion` and must not shift layout while running.
- Internal links use `next/link`; external links open in a new tab with `rel="noopener noreferrer"`.
- The site is a static export (`output: "export"`): no server actions, API routes or runtime image optimisation.
