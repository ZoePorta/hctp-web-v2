## Project Overview

This project is the official website for the Groove Core band "Here Comes The Pain". It aims to be a high-end, cinematic web experience with a "Dark Minimalist / Gentleman's Club" aesthetic. The project is built by a Senior Full-Stack Engineer with a focus on cutting-edge Frontend patterns.

**IMPORTANT**: Review `@agents.md` before making any changes to understand the collaboration protocol and visual identity.

## Tech Stack

- **Framework:** Next.js 15 (App Router) with React Compiler enabled.
- **Language:** TypeScript (Strict).
- **Styling:** Tailwind CSS.
- **Animations:** Framer Motion + Aceternity UI components.
- **CMS:** Sanity.io (Headless) for content management.
- **E-commerce:** Native integration via Fourthwall API.
- **Package Manager:** pnpm.

## Building and Running

### Development

To run the development server, use the following command:

```bash
pnpm dev
```

### Build

To build the project for production, use the following command:

```bash
pnpm build
```

### Start

To start the production server, use the following command:

```bash
pnpm start
```

### Lint

To lint the project, use the following command:

```bash
pnpm lint
```

## Development Conventions

The project follows a hybrid modular structure:

- `src/app`: Routes and server-side logic.
- `src/components/ui`: Primitive, reusable UI components.
- `src/components/layout`: Global navigation and structural wrappers.
- `src/components/modules`: Complex business-logic components (Player, Shop Grid).
- `src/styles`: Global themes and typography configurations.
