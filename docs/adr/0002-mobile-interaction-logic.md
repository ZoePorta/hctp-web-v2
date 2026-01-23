# 0002. Mobile-First Interaction Logic

Date: 2026-01-22
Status: Accepted

## Context

Groove Metal aesthetics often rely on dark, heavy textures that can feel static on mobile screens where "Hover" effects don't exist. We need the site to feel "alive" on touch devices without relying on desktop paradigms.

## Decision

We prioritize **Ambient Animations** and **Tactile Feedback** for mobile interaction:

1.  **Ambient Motion**: Key elements (like the Logo or Hero background) have subtle, continuous breathing animations (opacity/scale loops) so the screen is never fully static.
2.  **Tactile Feedback (`whileTap`)**: Instead of hover states, interactive elements use Framer Motion's `whileTap={{ scale: 0.95 }}` to provide immediate physical response to touch.
3.  **No Hover Dependency**: Critical information or states must not be hidden behind hover. Hover effects (like the red accent glow) are treated as "Aesthetic Bonus" for desktop users only.

## Consequences

### Pros

- **Engagement:** The app feels responsive and "native-like" on phones.
- **Accessibility:** Important content is visible without interaction.
- **Identity:** Continuous motion reinforces the "living organism" vibe of the brand.

### Cons

- **Performance:** Continuous ambient animations drain battery if not optimized (using simple transforms/opacity).
