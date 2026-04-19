# VantaLabs Site Architecture

## 1. Architecture Style
Modular monolith using Next.js App Router.

Rationale:
- Small team and rapid iteration favor a single deployable.
- Strict module boundaries still preserve maintainability.

## 2. Architectural Drivers
- Fast delivery with low complexity overhead.
- Clear separation of layout, section UI, and content data.
- Type-safe foundation for future CMS/API expansion.

## 3. Module Boundaries
- src/app: route-level composition and metadata.
- src/components/layout: global layout primitives (navbar/footer).
- src/components/sections: business-facing homepage sections.
- src/components/ui: reusable UI primitives.
- src/lib: content/config and shared utilities.
- src/types: domain contracts.

## 4. Data and State Strategy
- Static typed content in src/lib/content.ts for MVP.
- Read-only rendering pipeline for predictable behavior.
- Future migration path: replace content module with headless CMS adapter while preserving section interfaces.

## 5. Cross-Cutting Concerns
- Accessibility: semantic elements and readable contrast.
- Performance: Next.js server rendering and minimal client-side JS.
- Security: no exposed secrets, minimal external scripts.
- Observability (future): add analytics and event tracking in a dedicated instrumentation module.

## 6. Maintainability Tactics
- High cohesion by feature-focused section components.
- Low coupling by isolating content from rendering logic.
- Typed contracts in src/types enforce stable interfaces.
- Design tokens in globals.css centralize theming decisions.

## 7. Deployment Model
- Runtime target: Node.js with Next.js build output.
- CI baseline: lint, type-check, build.
- Rollback strategy: immutable deployment artifacts.
