# 📑 Project Handover: Here Comes The Pain (Official Site)

## 1. Project Overview

High-performance website for the band **Here Comes The Pain**, developed with a focus on interactive UX and technical robustness. The project is delivered in its "Core" functional phase, with deployment infrastructure and analytics fully operational. Crafted by [Zoecodes](https://zoecodes.me).

## 2. Tech Stack & Architecture

- **Framework:** Next.js (App Router).
- **Language:** TypeScript (Strict mode).
- **Styling:** Tailwind CSS.
- **Animations:** Framer Motion (Custom physics).
- **Infrastructure:** Netlify (CI/CD) + Cloudinary (Media CDN).

## 3. Key Technical Implementations

### ⚛️ Logo Morphing System

- **Strategy:** The logo is decoupled from the document flow using `position: absolute`.
- **Physics:** Uses the `HCTP_SPRINGS.heavy` constant to ensure mechanical inertia in all transitions.
- **Behavior:** Automatic synchronization between the Hero state and the Desktop Navbar through a symmetric 3-column layout.

### ⚙️ Deployment & CI/CD

- **Optimization:** Configured in `standalone` mode to reduce bundle size.
- **Pnpm Compatibility:** Implemented `node-linker=hoisted` in `.npmrc` to resolve symbolic link errors on Netlify.

### 💽 Data Strategy (JSON Adapter Pattern)

- **Current State:** Static JSON files (`src/data/dates.json`, `src/data/socials.json`) serve as temporary data sources.
- **Future State:** These adapters are designed to be swapped for external API calls (Bandsintown, Sanity CMS) without affecting UI components, adhering to the Clean Architecture principles.
- **Music Section:** Future implementation will source music data externally and include Spotify embeds once the band has more releases.
- **Note:** `dates.json` already contains internal TODOs regarding the Bandsintown integration key.

## 4. Analytics & Compliance

- **Google Analytics 4:** Integrated via `@next/third-parties` for optimized script loading.
- **Privacy:** Includes a cookie consent banner linked to the conditional loading of the tracking script.

## 5. SEO & Social

- **Metadata:** Open Graph and Twitter Cards are configured with the "Here Comes The Pain" branding.
- **Base URL:** Set to `https://hctp.band` for canonical indexing.
- **Authorship:** Zoecodes attribution included.

## 6. Pending Content & Missing Structure

Due to the current project pause, the following content areas are incomplete:

- **Merchandising:** Store section implementation pending (requires API provider).
- **About/Bio:** This section is currently not structured in the code and lacks finalized copy/layout.

## 6. Refinement & Polish Tasks (UI/UX Roadmap)

The following features are identified as key improvements for future development:

- **Hero Section:** Implementation of the "Curtain Effect" where scrolling content overlays the hero video.
- **Section Animations:** Addition of entry/exit animations for the 'Music' and 'Tour' sections to match the brand's heavy physics.
- **Glitch Effect:** Implementation of the aesthetic glitch effect on key interactive elements as defined in the visual identity.

## 7. Maintenance Commands

- **Install:** `pnpm install` (Note: Use only pnpm to maintain the hoisted lockfile).
- **Dev:** `pnpm dev`
- **Build:** `pnpm build`
