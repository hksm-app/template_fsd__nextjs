# FSD Template · Next.js 16 · TypeScript

This repository is a minimal, opinionated boilerplate that combines the Next.js
App Router with the Feature-Sliced Design (FSD) architecture. It provides a
clean project skeleton, strict TypeScript setup, path aliases, and a baseline
layout so you can start building features without re-structuring the app.

## Highlights

- Next.js 16 App Router with server-first defaults
- FSD-ready structure: `app/` + `src/{pages,widgets,features,entities,shared}`
- TypeScript strict mode
- Biome for formatting and linting
- Aliases for all major layers (`@pages`, `@widgets`, `@features`, `@entities`)

## Create From Template

Use the template directly with `create-next-app`:

```bash
pnpm create next-app@latest my-app -- \
  --example https://github.com/hksm-app/template_fsd__nextjs
```

If your pnpm version does not pass flags through, use:

```bash
pnpm dlx create-next-app@latest my-app \
  --example https://github.com/hksm-app/template_fsd__nextjs
```

## Quick Start

1) Install dependencies

```bash
pnpm install
```

2) Run the dev server

```bash
pnpm dev
```

Open `http://localhost:3000` to see the home page.

## Scripts

- `pnpm dev` — start development server
- `pnpm build` — create production build
- `pnpm start` — run production server
- `pnpm lint` — run Biome checks
- `pnpm format` — format code with Biome

## Architecture (FSD)

The repository follows the Feature-Sliced Design approach:

- `app/` — Next.js app entry, routing, and metadata
- `src/pages/` — composed pages (page shells)
- `src/widgets/` — large UI blocks shared across pages
- `src/features/` — user-facing features (actions and flows)
- `src/entities/` — domain entities and their UI/logic
- `src/shared/` — shared UI, utilities, types, and assets

The default entry is `app/page.tsx`, which renders `@pages/home-page`.

## Path Aliases

Aliases are configured in `tsconfig.json` to keep imports clean:

- `@pages/*` → `src/pages/*`
- `@widgets/*` → `src/widgets/*`
- `@features/*` → `src/features/*`
- `@entities/*` → `src/entities/*`
- `@shared/*` → `src/shared/*`
- `@app/*` → `app/*`

## Conventions

- Keep cross-layer dependencies strict: lower layers must not depend on higher
  ones.
- Prefer explicit entry points (`index.ts`) for public APIs in each slice.
- Place CSS Modules next to the component they style.

## Deploy

Build the app with `pnpm build`, then run it with `pnpm start`, or deploy to
your preferred hosting provider that supports Next.js.