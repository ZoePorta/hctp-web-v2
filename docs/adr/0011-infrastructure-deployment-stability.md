# 0011. Infrastructure - Deployment Stability

Date: 2026-01-28

## Status

Accepted

## Context

We were experiencing recurrent `ENOENT` errors during Netlify deployments. These errors were caused by pnpm's default symlinked `node_modules` structure, which interacts poorly with Netlify's build caching and isolated build environments, often failing to resolve nested dependencies correctly during the build or runtime phase.

## Decision

We have decided to:

1.  Configure `node-linker=hoisted` in `.npmrc`.
2.  Enable `output: 'standalone'` in `next.config.ts`.
3.  Explicitly trace pnpm dependencies using `outputFileTracingIncludes` in `next.config.ts`.

## Consequences

- **Positive:**
  - `node_modules` will have a flat (hoisted) structure in CI/CD, ensuring compatibility with standard Node.js resolution and Netlify's environment.
  - Deployment bundle size is significantly reduced due to Next.js Standalone mode.
  - Elimination of `ENOENT` dependency resolution errors.

- **Negative:**
  - We lose some of pnpm's strictness guarantees locally if developers use the generated `.npmrc` (though mainly targeted for CI).
  - Developers must remember to sync valid lockfiles with the new configuration.
