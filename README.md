# Here Comes The Pain — Official Website

A high-end, cinematic web experience for a **Groove Core** band. Built with a **"Dark Minimalist / Gentleman's Club"** aesthetic, focusing on performance, visceral animations, and conversion.

**Live site:** [hctp.band](https://hctp.band)

## 🏛 Architecture & Vision

Designed and developed by [Zoe Porta](https://zoecodes.me) as a turnkey project for a real client, using AI-assisted development. It balances the aggressive energy of **Groove Core** with the sophisticated elegance of a premium lounge.

### Tech Stack

- **Framework:** Next.js 16 (App Router) with **React Compiler** enabled.
- **Language:** TypeScript (Strict).
- **Styling:** Tailwind CSS.
- **Animations:** Framer Motion with custom spring physics.
- **Media CDN:** Cloudinary.
- **Hosting & CI/CD:** Netlify.
- **Analytics:** Google Analytics 4 via `@next/third-parties`, with cookie consent.
- **Package Manager:** pnpm.

### Evaluated for future phases

- **CMS:** Sanity.io (headless), selected after vendor benchmarking. Not yet integrated.
- **E-commerce:** Fourthwall (print on demand), selected as provider. Integration pending on the client side.
- **Tour data:** Bandsintown API. Currently served from a local JSON adapter.

## 🚀 Phased Development Roadmap

- [x] **Phase 1 (MVP):** Socials, Video Optimization, Age Gate.
- [ ] **Phase 2 (Polish):** Curtain Effect on Hero, Glitch Animations, Load Optimization.
- [ ] **Phase 3 (Full CMS):** Complete Sanity.io integration for tour dates and blog.

## 🛠 Project Structure (Hybrid Modular)

- `src/app`: Routes and server-side logic.
- `src/components/ui`: Primitive, reusable UI components.
- `src/components/layout`: Global navigation and structural wrappers.
- `src/components/modules`: Complex business-logic components (Player, Shop Grid, Shows).
- `src/styles`: Global themes and typography configurations.

## 💽 Data Structures

- `src/data/socials.json`: Source of Truth for contact/social links.
- `src/data/dates.json`: Mock API for Tour Dates (prepared for a future Bandsintown integration).

Data is accessed through adapters (`JsonMusicAdapter`, `JsonTourAdapter`, `HardcodedHeroAdapter`), so the static sources can later be swapped for a CMS or external API without changing the UI components. See [ADR 0012](docs/adr/0012-adapter-pattern-and-clean-architecture.md).

### Tour Dates Data Contract

The UI components expect the following flat schema (Adapter Pattern):

- `id` (string): Unique identifier.
- `date` (string): ISO 8601 or readable date string.
- `venueName` (string): Name of the venue.
- `city` (string): City name.
- `country` (string): Country name.
- `ticketsUrl` (string): Direct link to ticket purchase.
- `isSoldOut` (boolean): Availability status.

## 📜 Licenses & Intellectual Property

### Software License

The codebase of this project is licensed under the **MIT License**. Feel free to explore and use the architectural patterns.

### Intellectual Property Disclaimer

**All creative assets including, but not limited to:**

- Band Logo and Branding.
- Music and Audio recordings.
- Photography and Video content.
- Graphic Illustrations.

Are the **exclusive property of Here Comes The Pain**. No rights are granted for the use, reproduction, or distribution of these assets without explicit written consent from the band. This repository serves as a technical showcase, not a public asset library for the band's IP.

---

## ⚡ Performance & Optimization

- **Audited with Chrome DevTools**: Stable ~59 FPS performance during scroll interactions.
- **Rendering Optimization**: The `HeroFooter` component is automatically memoized by the React Compiler, ensuring isolated and efficient re-renders.
- **CPU Load**: Performance profiles show minimal Scripting execution (<2ms per frame), maximizing main thread idle time.

## Media Assets

### Optimized Video Delivery

To optimize the Largest Contentful Paint (LCP) and reduce the initial bundle size, the main Hero video is hosted on **Cloudinary**.

- **Asset**: `Web.mp4` -> `Web_u6wrlo.mp4`
- **Host**: Cloudinary
- **Attributes**: `autoPlay`, `muted`, `loop`, `playsInline`, `preload="auto"`

This strategy ensures fast global delivery via CDN and keeps the repository size manageable.

## 🏗 Development

1. Clone the repo: `git clone https://github.com/ZoePorta/hctp-web-v2.git`
2. Install dependencies: `pnpm install`
3. Run dev server: `pnpm dev`

## 📑 Handover Documentation

For a detailed overview of the project status, architecture, and pending tasks, please refer to the [HANDOVER.md](HANDOVER.md) file.

## ☁️ Deployment

`node-linker=hoisted` is used in `.npmrc` to ensure pnpm compatibility with Next.js standalone mode on Netlify.

## 🧠 Architecture Decision Records

ADRs document the significant architectural decisions of the project.

- [0000-tech-stack](docs/adr/0000-tech-stack.md)
- [0001-logo-morphing-collision](docs/adr/0001-logo-morphing-collision.md)
- [0002-mobile-interaction-logic](docs/adr/0002-mobile-interaction-logic.md)
- [0003-local-video-hosting](docs/adr/0003-local-video-hosting.md)
- [0004-content-management-strategy](docs/adr/0004-content-management-strategy.md)
- [0005-age-gate-and-ssr-strategy](docs/adr/0005-age-gate-and-ssr-strategy.md)
- [0006-future-animation-optimization](docs/adr/0006-future-animation-optimization.md)
- [0007-standardizing-animation-physics](docs/adr/0007-standardizing-animation-physics.md)
- [0008-dates-management-strategy](docs/adr/0008-dates-management-strategy.md)
- [0009-music-video-smart-redirect](docs/adr/0009-music-video-smart-redirect.md)
- [0010-central-logo-positioning-strategy](docs/adr/0010-central-logo-positioning-strategy.md)
- [0011-infrastructure-deployment-stability](docs/adr/0011-infrastructure-deployment-stability.md)
- [0012-adapter-pattern-and-clean-architecture](docs/adr/0012-adapter-pattern-and-clean-architecture.md)
