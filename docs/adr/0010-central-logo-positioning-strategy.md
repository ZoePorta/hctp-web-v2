# 0010. Central Logo Positioning & Morphing Strategy

Date: 2026-01-26
Status: Accepted

## Context

The design requires the logo to act as a centerpiece in both the Hero (mobile and desktop) and the Navbar (desktop). Transitions must be fluid and maintain the inertia defined in `HCTP_SPRINGS.heavy`.

## Decision

We have adopted the following strategy:

1.  **Flow Decoupling**: The logo is extracted from the normal DOM flow using `position: absolute`.
2.  **Dynamic Centering**: We use a combination of `top: 50%`, `left: 50%` (or responsive offsets), and `transform: translate(-50%, -50%)` to ensure mathematical centering within the Navbar.
3.  **Desktop Synchronization**: For the desktop version, we use a CSS Grid for the menu links with a `gap` that is animated via Framer Motion. This generates the central space dynamically, while the logo adjusts its `left` property to land precisely in this expanding gap.

## Consequences

### Positive

- **Single Source of Truth**: Maintains a single logical instance for the logo across all resolutions.
- **Visual Consistency**: The "heavy" physics of the gap expansion matches the brand's intended weight.

### Negative / Tech Debt

- **Z-Index Management**: Absolute positioning requires vigilance regarding `z-index` stacking contexts.
- **Overlap Risks**: Potential for overlaps if new elements are added to the Navbar without accounting for the absolute center space.
