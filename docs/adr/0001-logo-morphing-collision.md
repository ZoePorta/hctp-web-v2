# 0001. Logo Morphing & Collision Logic

Date: 2026-01-22
Status: Superceded by [ADR-0006](0006-future-animation-optimization.md)

## Context

The core visual hook of the site is the "Logo Morph". The logo must transition seamlessly from a large "Hero" state to a small "Navbar" state as the user scrolls. Standard sticky positioning is insufficient because the logo must physically move locations in the DOM structure and react to layout bounds.

## Decision

We implemented a **Context-Driven Collision System**:

1.  **UIContext**: A global React Context that typically holds refs to critical UI landmarks (Hero, Header).
2.  **useCollision Hook**: A custom hook using `IntersectionObserver` and `getBoundingClientRect` to detect when the Hero Logo intersects with the Header boundary.
3.  **State Logic**:
    - When `HeroLogo` overlaps `Header`: The Logo component "teleports" (via React state or Layout Projection) or fades out in favor of the Navbar version.
    - Currently implemented as a conditional render: `collision["logo"]` in Navbar triggers `<Logo variant="nav" />`.

## Consequences

### Pros

- **Decoupled:** Components don't update scroll listeners directly; they subscribe to collision states.
- **Performance:** `IntersectionObserver` is more efficient than `scroll` event listeners on the main thread.
- **Bidirectional:** Works seamlessly when scrolling up or down.

### Cons

- **Complexity:** Requires careful synchronization of Framer Motion layoutId if using shared element transitions (currently utilizing opacity/conditional rendering for simpler robustness).
- **Ref Handling:** Requires passing refs through context, which can be verbose.
