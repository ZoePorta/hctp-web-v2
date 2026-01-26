# 8. Dates Management Strategy

Date: 2026-01-26

## Status

Accepted

## Context

We need a robust way to manage and display tour dates on the website. Initially, Sanity CMS was considered for manual entry. However, we need a solution that is specialized for touring artists, supports syndication to major platforms like Spotify, and offers an API for future automated integration.

## Decision

We will pivot from using Sanity CMS for tour dates to using **Bandsintown**.

## Consequences

- **Specialization**: Bandsintown is an industry-standard platform designed specifically for managing tour dates and promoting events.
- **Syndication**: Events created in Bandsintown are automatically distributed to Spotify, Apple Music, Shazam, and other platforms, significantly increasing visibility without extra manual work.
- **Future Integration**: In Phase 3, we can integrate the Bandsintown API (V3.1) to automatically fetch and display tour dates on the website, ensuring the site always reflects the single source of truth.
- **Immediate Implementation**: For now (Phase 2), we will use a local JSON file (`src/data/dates.json`) that adheres to our **internal Tour Dates Data Contract**. This allows us to build the UI against our ideal schema immediately. In Phase 3, we will replace this file with the Adapter logic.
- **Data Mapping (Adapter Pattern)**: To ensure our UI components remain agnostic to the data source (whether local JSON or external API), we will define a strict internal **Tour Dates Data Contract**. In Phase 3, we will implement a **Transformer/Adapter** to map the raw Bandsintown API response to this internal model. This separates data fetching concerns from data presentation.
