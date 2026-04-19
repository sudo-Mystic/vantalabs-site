# Traceability Matrix

| Requirement | Architecture Element | Verification |
| --- | --- | --- |
| FR-001 | src/app/page.tsx + src/components/sections/* | Visual/manual validation of section sequence |
| FR-002 | src/components/layout/Navbar.tsx | Click navigation anchors on desktop/mobile |
| FR-003 | src/lib/content.ts + src/components/sections/Services.tsx | Edit service data and confirm rendered changes |
| FR-004 | src/lib/content.ts + src/components/sections/SelectedWork.tsx | Edit work entries and confirm rendered changes |
| FR-005 | src/components/sections/ContactCTA.tsx | Trigger mailto action from CTA |
| FR-006 | src/types/site.ts + src/lib/content.ts | Type-check passes for structured content updates |
| NFR-001 | Module folders under src/* | Code review for separation of concerns |
| NFR-002 | Semantic sections/headings | Accessibility audit (Lighthouse/axe) |
| NFR-003 | Tailwind responsive classes in sections | Validate on mobile/tablet/desktop breakpoints |
| NFR-004 | Next.js app router architecture | Lighthouse performance run |
| NFR-005 | TypeScript strict mode + typed content | pnpm tsc --noEmit |
