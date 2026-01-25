# 7. Standardizing Animation Physics

Date: 2026-01-25

## Status

Accepted

## Context

The "Logo Morph" and other critical interactions use `framer-motion` spring physics. Previously, these values (stiffness, damping, mass) were hardcoded ("magic numbers") inside component files. This leads to:

1.  **Inconsistency**: Different components might feel slightly different.
2.  **Maintenance Friction**: Tuning the "heaviness" of the site requires finding every individual animation definition.
3.  **Scalability Issues**: As the team grows, new developers might introduce arbitrary values.

## Decision

We will use a **Single Source of Truth** for animation physics: `src/styles/animations.ts`.
We define a constant `HCTP_SPRINGS` with semantic presets (currently `heavy`).

```typescript
export const HCTP_SPRINGS = {
  heavy: {
    type: "spring",
    stiffness: 100,
    damping: 30,
    mass: 2,
  },
} as const;
```

All "visceral/heavy" UI transitions (like the Logo Morph) MUST use `HCTP_SPRINGS.heavy`.

## Consequences

### Positive

- **Visual Coherence**: The entire site shares the same "weight".
- **Ease of Tuning**: Changing the site's "feel" is a one-line change in `animations.ts`.
- **Developer Velocity**: No need to guess values; just import the preset.

### Negative

- **Reduced Flexibility**: One-off deviations require explicit overrides or new presets, discouraging ad-hoc "tweaks".
