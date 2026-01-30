# 12. Adapter Pattern and Clean Architecture

Date: 2026-01-30

## Status

Accepted

## Context

The initial implementation of the "Music" and "Tours" sections tightly coupled the UI components to specific JSON data files. This direct dependency made it difficult to:

1.  Switch to external data sources (like Bandsintown API or Sanity CMS) in the future without rewriting the UI.
2.  Test the business logic in isolation.
3.  Maintain a clear separation of concerns as the application grows.

Furthermore, utilizing Client-Side Hooks (`useEffect`) for data fetching in these sections introduced unnecessary waterfall loading states, negatively impacting SEO and Core Web Vitals (LCP).

## Decision

We have adopted a **Clean Architecture** approach with the **Adapter Pattern**, specifically tailored for Next.js App Router (Server Components).

### 1. Architectural Layers

We strictly separate the application into three layers:

- **Domain Layer (`src/domain/`)**: Contains the _Entities_ (e.g., `MusicVideo`, `TourDate`) and _Repository Interfaces_ (e.g., `MusicRepository`). This layer is pure TypeScript and has **zero dependencies** on frameworks or data sources.
- **Data Layer (`src/data/adapters/`)**: Contains the _Adapters_ (e.g., `JsonMusicAdapter`, `JsonTourAdapter`) that implement the Repository Interfaces. These adapters are responsible for fetching data (currently from JSON, in the future from APIs) and mapping it to Domain Entities.
- **UI Layer (`src/components/`)**: Composed of **Async Server Components** that instantiate the Adapters directly to fetch data.

### 2. Async Server Components

Instead of using Client Hooks (`useMusic`, `useTours`), we utilize React Server Components (`async` functions). The components await the data from the repository directly during the server render pass.

## Consequences

### Positive

- **Decoupling:** The UI is completely agnostic of the data source. We can switch from `JsonTourAdapter` to `BandsintownAdapter` by changing a single line of code (the dependency injection), without touching the JSX.
- **Performance (LCP):** Data is fetched and rendered on the server, eliminating client-side loading spinners and layout shifts. The browser receives the fully populated HTML.
- **SEO:** Search engines crawl the fully rendered content immediately.
- **Maintainability:** Business logic and data transformations are isolated in the Data Layer, not scattered across UI components.

### Negative

- **Boilerplate:** Requires creating extra files (Interfaces, DTOs/Entities, Adapters) compared to a simple direct import.
- **Server-Only Constraints:** The UI components consuming these adapters must remain Server Components, meaning they cannot use `useState` or browser APIs directly (though they can pass data to Client Component children).
