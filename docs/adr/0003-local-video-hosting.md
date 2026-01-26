# 0001. Local Video vs. Embeds

Date: 2026-01-23
Status: Accepted (Partially Superseded)
Superseded By: 0009 (regarding Music Section video hosting)

## Context

We initially used a YouTube Lite Embed for the Music Section to optimize performance and bandwidth. However, we encountered issues where some videos (specifically age-restricted or copyright-sensitive content) would display a black screen or fail to play seamlessly embedded. Additionally, YouTube embeds often introduce visual clutter (controls, recommended videos) that clashes with our "Premium/Cinematic" aesthetic.

## Decision

We will adopt a two-phase video hosting strategy:

**Phase 1 (MVP/Development):** Use Local Video files stored in `/public/media` for immediate testing, bypassing YouTube age restrictions and ensuring aesthetic consistency.

**Phase 2 (Production):** Migrate assets to a CDN (Cloudinary / Vercel Blob / TwicPics) to optimize delivery, reduce main bundle size, and handle bandwidth scaling without affecting server performance.

The component logic (`MusicSection`) must remain decoupled from the source. It should not be hardcoded to filesystem paths or specific API schemas. The current usage of `videoSrc` and `coverImageSrc` in `music.json` is a **temporary technical solution for the MVP**, allowing us to bypass backend complexity while ensuring the frontend components are "prop-ready" for dynamic data injection.

In Phase 2, this JSON configuration will be replaced by an integration with a Headless CMS (see [ADR-0004](0004-content-management-strategy.md)).

## Consequences

### Pros

- **Consistent UX:** No black screens or external loading failures.
- **Aesthetic Control:** We have full control over the player UI (custom controls, no overlays).
- **Instant Playback:** Lower latency for the user interaction.
- **No Age Gates:** Bypasses external platform age verification friction.

### Cons

- **Bandwidth Costs:** Hosting high-quality video (e.g., 60MB+) implies higher bandwidth usage on our hosting provider (Vercel/AWS).
- **Storage:** Requires managing video assets in the repo or an external blob storage.
- **Complexity:** We must handle video encoding and responsiveness manually (or accept standard MP4).
