# 6. Critical Animation Optimization with useIsomorphicLayoutEffect

Date: 2026-01-24

## Status

Accepted (Implementation Pending)

## Supercedes

[ADR-0001](0001-logo-morphing-collision.md)

## Context

After successfully implementing the Age Gate, we validated that `useIsomorphicLayoutEffect` is superior for preventing Flash of Unstyled Content (FOUC) and visual glitches in SSR environments.
Currently, the logo collision detection system (`use-collision.ts`) uses standard `useEffect` or direct checks, which could benefit from stricter synchronization with the browser's paint cycle.

## Decision

We establish a standard to migrate the logo collision hook (`use-collision.ts`) to this new pattern in the next polishing phase.
The goal is to ensure that any position or geometry calculation critical for the logo animation occurs synchronously before the browser paints the frame, eliminating potential visual jumps or misaligned frames during hydration or rapid route changes.

## Consequences

### Positive

- **Visual Stability**: Greater guarantee that "morphing" elements are in their final calculated position before becoming visible.
- **Consistency**: Aligns the critical rendering strategy (Age Gate and Animations) under the same `useIsomorphicLayoutEffect` pattern.

### Negative

- **Blocking**: `useLayoutEffect` blocks visual painting until its execution completes. Care must be taken not to perform excessively expensive calculations within this hook to avoid affecting TBT (Total Blocking Time).

## Conclusion

The current scroll hook architecture meets the fluidity objectives for the MVP.
