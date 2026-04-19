# VantaLabs Site

Portfolio website for VantaLabs, built with a maintainable modular architecture.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS v4
- ESLint

## Architecture

The codebase is organized by responsibility:

- `src/app` route composition and metadata
- `src/components/layout` global shell components
- `src/components/sections` homepage business sections
- `src/components/ui` reusable UI primitives
- `src/lib` content and shared configuration
- `src/types` typed domain contracts

See `docs/prd.md`, `docs/architecture.md`, and `docs/traceability.md` for delivery artifacts.

## Local Development

```bash
pnpm install
pnpm dev
```

## Quality Gates

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Stitch Integration

Stitch design system source of truth lives in `.stitch/DESIGN.md`.
Use Stitch project: https://stitch.withgoogle.com/projects/16922768105211280984
