# 0004. Content Management Strategy (JSON to Headless CMS)

Date: 2026-01-23
Status: Decided

## Context

Currently, the site's dynamic content (Music, Tour, Bio) is managed via static `JSON` files committed directly to the repository (e.g., `src/data/music.json`). This workflow requires developer intervention for every content update, creating a bottleneck for the band (the content owners).

## Decision

We will adopt a phased approach to content management:

**Phase 1 (MVP):** Maintain `JSON` files as the source of truth to accelerate the initial deployment and ensure zero runtime dependencies. The data structure should mirror the schema required by a future CMS.

- **Iconography:** We utilize `react-icons` (Simple Icons) with a strict monochrome white (`color-foreground`) strategy. This overrides official brand colors to preserve the "Dark Minimalist" aesthetic and visual coherence with the primary logo.

**Phase 2 (Scalability):** Implement a **Headless CMS** (Sanity.io or Strapi) to grant the band full autonomy over content updates. The frontend components are already designed to be "data-agnostic," meaning they will switch from importing local JSON to fetching from a CMS API without structural changes.

> **Note:** For the MVP, social media links will be managed via local JSON (`src/data/socials.json`) to minimize load latency in the Hero section. Integration with Sanity is reserved for heavy dynamic content like CDN video.

## Consequences

### Positive

- **Autonomy:** The band can update tour dates, music releases, and shop items essentially instantly without touching code.
- **Dynamic Content:** Enables features like "Live Tour Status" or "New Release Drops" without redeploying the application.
- **Security:** Content updates are decoupled from the codebase, reducing the risk of accidental regressions during edits.

### Negative

- **Initial Complexity:** Setting up a Headless CMS requires defining schemas, managing webhooks (for ISR), and handling environment variables for API keys.
- **Vendor Dependency:** We introduce a dependency on an external service (Sanity/Strapi).
