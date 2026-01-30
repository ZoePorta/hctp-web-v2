# 📑 Project Handover: Here Comes The Pain (Official Site)

## 1. Project Overview

High-performance website for the band **Here Comes The Pain**, developed with a focus on interactive UX and technical robustness. The project is delivered in its "Core" functional phase, with deployment infrastructure and analytics fully operational. Crafted by [Zoecodes](https://zoecodes.me).

## 2. Tech Stack & Architecture

- **Framework:** Next.js (App Router).
- **Language:** TypeScript (Strict mode).
- **Styling:** Tailwind CSS.
- **Animations:** Framer Motion (Custom physics).
- **Infrastructure:** Netlify (CI/CD) + Cloudinary (Media CDN).

## 3. Professional Services & Deliverables

This project involved a full-cycle development process, including:

### 🎨 UI/UX & Asset Production

- **Custom Interface Design:** Complete visual identity and layout design, focused on a dark, minimalistic, "Gentlemen's Club" aesthetic.
- **Audiovisual Post-Production:** Video editing of the background loop (aspect ratio correction and seamless looping) to optimize visual flow.
- **Asset Optimization:** Manual SVG refactoring and whitespace trimming for precise CSS margin and layout calculations.

### 🔍 Technical Strategy & Research

- **Vendor Selection & Comparative Analysis:** Conducted benchmarking of multiple providers for Media CDN (Cloudinary), POD/eCommerce (Fourthwall), CMS (Sanity) and Tour Data APIs (Bandsintown) to ensure optimal cost-benefit and technical scalability.
- **Infrastructure Design:** Implementation of a Media CDN strategy to offload heavy assets, ensuring 100% performance scores.

## 4. Key Technical Implementations

### ⚛️ Logo Morphing System

- **Strategy:** The logo is decoupled from the document flow using `position: absolute`.
- **Physics:** Uses the `HCTP_SPRINGS.heavy` constant to ensure mechanical inertia in all transitions.
- **Behavior:** Automatic synchronization between the Hero state and the Desktop Navbar through a symmetric 3-column layout.

### ⚙️ Deployment & CI/CD

- **Optimization:** Configured in `standalone` mode to reduce bundle size.
- **Pnpm Compatibility:** Implemented `node-linker=hoisted` in `.npmrc` to resolve symbolic link errors on Netlify.

### 💽 Data Strategy (Clean Architecture & Adapter Pattern)

- **Architecture:** We enforce a strict **Clean Architecture** (Domain, Data, UI Layers) to ensure long-term maintainability.
- **Server Components:** Data is fetched in `async` Server Components to ensure optimal LCP and SEO, avoiding client-side waterfalls.
- **Current Adapters:** `JsonMusicAdapter`, `JsonTourAdapter`, and `HardcodedHeroAdapter` fetch data from static files.
- **Future State:** These adapters can be swapped for `SanityAdapter` or `BandsintownAdapter` without modifying the UI components.
- **Music Section:** Future implementation will source music data externally and include Spotify embeds once the band has more releases.

## 5. Analytics, Compliance & SEO

- **Google Analytics 4:** Integrated via `@next/third-parties` for optimized script loading.
- **Privacy:** Includes a cookie consent banner linked to the conditional loading of the tracking script.
- **Structured Data (JSON-LD):** Automatically injects Schema.org data for `MusicGroup` and `MusicEvent`.
- **Metadata:** Open Graph and Twitter Cards are configured with the "Here Comes The Pain" branding.
- **Base URL:** Set to `https://hctp.band` for canonical indexing.

## 6. Pending Content & Missing Structure

Due to the current project pause, the following content areas are incomplete:

- **Merchandising:** Fourthwall has been selected as the strategic POD provider. Implementation is currently blocked by client-side account provisioning and product catalogue readiness.
- **About/Bio:** This section is currently not structured in the code and lacks finalized copy/layout.

## 7. Refinement & Polish Tasks (UI/UX Roadmap)

The following features are identified as key improvements for future development:

- **Hero Section:** Implementation of the "Curtain Effect" where scrolling content overlays the hero video.
- **Section Animations:** Addition of entry/exit animations for the 'Music' and 'Tour' sections to match the brand's heavy physics.
- **Glitch Effect:** Implementation of the aesthetic glitch effect on key interactive elements.

## 8. Maintenance Commands

- **Install:** `pnpm install` (Note: Use only pnpm to maintain the hoisted lockfile).
- **Dev:** `pnpm dev`
- **Build:** `pnpm build`
