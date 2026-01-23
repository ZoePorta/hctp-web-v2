# 0000. Tech Stack Strategy

Date: 2026-01-19
Status: Accepted

## Context

We need a technology stack that supports the band's "Dark Minimalist / Gentleman's Club" aesthetic, which requires high-performance animations, seamless page transitions, and a premium feel. The stack implies a robust ecosystem for future expansion (e-commerce, CMS).

## Decision

We have selected the following core technologies:

1.  **Next.js 15 (App Router)**: For Server Components (LCP optimization), SEO/Metadata API, and future-proof routing.
2.  **Tailwind CSS v4**: For zero-runtime utility styling, using the new `@theme` configuration for semantic design tokens (Obsidian Black, Velvet Red).
3.  **Framer Motion**: The de-facto standard for React animations, enabling "heavy/viscous" transition effects that define the brand's feel.
4.  **React Compiler**: Enabled to automate memoization and ensure 60fps interaction during complex animations.

## Consequences

### Pros

- **Performance:** Server Components + React Compiler minimize client-side main thread work.
- **Developer Experience:** Tailwind v4 simplifies configuration.
- **Visuals:** Framer Motion provides the necessary physics-based primitives for the requested cinematic effects.

### Cons

- **Learning Curve:** React Server Components (RSC) require a shift in mental model regarding data flow.
- **V4 Stability:** Tailwind v4 is bleeding edge; we must monitor for regressions.
