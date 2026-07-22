# Design System Accessibility Evidence

**Scope**: Phase 2 shared primitives, forms, composites, application shells, chart wrappers, and feedback states  
**Standard**: WCAG 2.2 AA  
**Viewport baseline**: 320 CSS px

## Implementation review

| Area           | Implemented evidence                                                                                                                                       | Status                         |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| Keyboard       | Native controls, visible focus tokens, skip link, logical DOM order, Escape handling for menus, and no pointer-only primary actions                        | Ready for runtime verification |
| Screen readers | Landmarks, labelled navigation, native headings/forms/tables, live status and alert regions, dialog names, chart descriptions, and equivalent chart tables | Ready for runtime verification |
| 200% zoom      | Relative units, wrapping action groups, bounded content widths, and no fixed-height text containers                                                        | Ready for runtime verification |
| 400% reflow    | 320px-first layouts, wrapping grids, mobile drawers, and intentionally scrollable data tables with captions                                                | Ready for runtime verification |
| Contrast       | Tokenized foreground/background, semantic state colours, non-colour labels, and persistent focus rings                                                     | Ready for runtime verification |
| Reduced motion | Global `prefers-reduced-motion` override and chart animation suppression                                                                                   | Ready for runtime verification |

## Runtime verification

Runtime keyboard, representative screen-reader, browser zoom/reflow, computed contrast, and reduced-motion checks were intentionally not executed in this implementation session at the request of the project owner. The development harness at `/dev/components` contains the review surface for those checks and is unavailable in production.

Before Phase 2 is accepted as an accessibility release gate, record:

- Browser, operating system, viewport, zoom level, and assistive technology version.
- Pass/fail result for every row above, with issue links for failures.
- Automated axe output as supporting evidence, not a substitute for manual review.
- Reviewer name and review date.

## Production harness control

The component harness calls `notFound()` in production and `next.config.ts` redirects direct production requests away from `/dev/components`. Fixture gateways are isolated under `src/lib/fixtures` and are not imported by production route modules.
