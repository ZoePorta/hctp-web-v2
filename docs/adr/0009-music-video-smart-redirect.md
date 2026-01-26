# 9. Smart Redirect Strategy for Music Video

Date: 2026-01-26

## Status

Accepted
Supersedes: 0003 (Partially - regarding Music Section video hosting)

## Context

The "Music" section of the website requires a video player experience to showcase the band's latest release. However, we face the following constraints:

1.  **Content Restrictions**: Video platforms like YouTube or Vimeo often restrict embeds for content flagged as "Adult" or mature, which interferes with the seamless experience we want on the site.
2.  **Hosting Costs**: Storing high-quality video files on CDNs like Cloudinary or TwicPics exceeds the bandwidth and storage limits of free tier plans.
3.  **Performance**: Embedding heavy third-party players (YouTube iframe) impacts LCP and Time to Interactive.

## Decision

We will implement a **Smart Redirect** pattern instead of an embedded player.

- **Visual**: The UI will present a high-quality "Player" visual using a static poster image from Cloudinary.
- **Interaction**: Clicking the "Play" button will open the video directly on YouTube in a new tab.
- **Future Loop**: In a future iteration, we will add a lightweight, silent video micro-loop (GIF style or optimized MP4) to animate the poster on hover/load.

## Consequences

- **Pros**:
  - Zero buffering/loading issues on our site.
  - Avoids age-gating/embed blockers from YouTube.
  - Extremely lightweight (just an image).
- **Cons**:
  - User leaves the site context to watch the video.
  - Less immersive than an in-place player.

## Technical Details

- **YouTube URL**: `https://www.youtube.com/watch?v=JNVk7TGY7jA`
- **Poster Source**: Cloudinary (`https://res.cloudinary.com/dqybqjjof/image/upload/v1769452294/poster_qcykr9.png`)
