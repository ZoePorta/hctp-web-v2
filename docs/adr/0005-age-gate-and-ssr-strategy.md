# 5. Age Gate Strategy: Persistence & SSR Handling

Date: 2026-01-24

## Status

Accepted

## Context

We need to implement an Age Gate to restrict access to the site based on age verification. This presents two distinct challenges:

1. **Persistence**: We need to decide how to persist the user's verification state (`localStorage`, `sessionStorage`, or cookies).
2. **Hydration & SSR**: Since Next.js uses Server-Side Rendering (SSR), accessing browser-specific APIs like `sessionStorage` during the initial render causes hydration mismatches. Additionally, we must prevent a "Flash of Unverified Content" or unnecessary "Loading" states for users who are already verified.

## Decision

### 1. Persistence via `sessionStorage`

We will use `sessionStorage` with the key `hctp-age-verified`.

- **Justification**:
  - **Security on Shared Devices**: `sessionStorage` is cleared when the page session ends (tab/window closed). This ensures that if a user verifies on a public computer, the next user isn't automatically verified.
  - **"Gentleman's Club" Aesthetic**: The slightly higher friction (re-verifying on new sessions) aligns with the exclusive nature of the brand.
  - **Simplicity**: No cookie consent complications or backend requirements.

### 2. State Machine Implementation

The `AgeGate` component uses a strict 3-state machine to handle the UI:

- `loading`: The initial state. The component renders nothing or a loading spinner (currently nothing/black overlay) while checking storage.
- `verified`: User has previously passed the gate. The component renders `null` (allowing access).
- `unverified`: User has not passed. The component renders the Age Gate overlay.

This prevents the logical error of assuming "unverified" by default, which would momentarily flash the gate to verified users.

### 3. Isomorphic Layout Effect for Hydration

We use a custom `useIsomorphicLayoutEffect` hook instead of `useEffect` for the initial check.

- **Problem**: `useEffect` runs asynchronously after the paint. If we check `sessionStorage` in `useEffect`, the user sees the `loading` state (or a flash of the `unverified` gate) _before_ the check completes and updates the UI. This causes a jarring visual glich (FOUC).
- **Solution**: `useIsomorphicLayoutEffect` maps to `useLayoutEffect` on the client. It runs synchronously _before_ the browser paints.
  - Allows us to read `sessionStorage` and `setStatus` immediately.
  - React will re-render with the correct status (`verified` or `unverified`) _before_ painting to the screen.
  - On the server, it falls back to `useEffect` (no-op) to avoid "useLayoutEffect does nothing on the server" warnings.

## Consequences

### Positive

- **Seamless UX**: Verified users enter immediately without seeing a flash of the age gate.
- **Hydration Safety**: No hydration mismatch errors because we start with a safe default (`loading`) and update synchronously on the client.
- **Secure & Ephemeral**: Verification doesn't persist longer than necessary.

### Negative

- **Strictness**: Closing the tab requires re-verification.
