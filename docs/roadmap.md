# Delivery Roadmap and Risks

## Milestone 1: Foundation (Done)
- Scaffold Next.js app with TypeScript + Tailwind.
- Establish module boundaries and typed content contracts.
- Implement homepage sections and responsive baseline.

Exit Criteria:
- Lint/type-check/build pass.
- PRD and architecture docs available.

## Milestone 2: Stitch High-Fidelity Pass
- Generate hero/services/work/contact variants from Stitch project.
- Export approved HTML/screenshots into .stitch/designs.
- Translate final design decisions into reusable components.

Exit Criteria:
- Design sign-off on desktop and mobile.
- Design token alignment in globals.css and .stitch/DESIGN.md.

## Milestone 3: Conversion and Analytics
- Add structured contact form + validation.
- Add event tracking for CTA interactions.
- Add SEO and social metadata per page.

Exit Criteria:
- Conversion funnel events verified.
- Lighthouse >= 90 for performance/accessibility.

## Risk Register
- R-01: Visual mismatch between generated Stitch output and implemented code.
  - Mitigation: Keep token source of truth in .stitch/DESIGN.md and reuse in CSS variables.
- R-02: Content changes cause inconsistent messaging.
  - Mitigation: Keep editable content centralized in src/lib/content.ts with review checklist.
- R-03: Scope expansion delays launch.
  - Mitigation: Preserve MVP boundary and defer CMS integration to post-launch phase.
