# ADR-001: Next.js, Tailwind CSS, and Vercel for the Validation Landing Page

## Status

**Status:** Proposed
**Date:** 2026-07-02
**Decision Maker(s):** Unknown (required before Accepted)
**Supersedes:** None

## Context

The Anchor validation environment needs a public landing page that explains Anchor, demonstrates validation status, and consumes repository content as the single source of truth.

The page must be simple, maintainable, accessible, and deployable without complex infrastructure. Multiple AI assistants may contribute to implementation across sessions.

**In scope:** Public landing page, static content consumption from `anchor/` and `docs/`, Vercel deployment.
**Out of scope:** CMS, authentication, analytics, dynamic dashboards, Workflow DevKit.

## Decision Drivers

- Time-to-ship for a focused validation environment
- Alignment with common practitioner tooling (Next.js ecosystem)
- Server-side content loading from repository files at build time
- Vercel deployment with minimal configuration
- AI-friendly, human-readable repository structure

## Options Considered

### Option A: Next.js + Tailwind CSS + Vercel

- **Description:** Next.js App Router with Server Components, Tailwind CSS for styling, Vercel for deployment. Repository markdown consumed at build time via a static content layer.
- **Pros:** Familiar stack, strong SSR/SSG, excellent Vercel integration, TypeScript throughout
- **Cons:** Next.js version churn requires attention; overkill if the site never grows beyond static content
- **Effort:** Low

### Option B: Astro + Tailwind + Vercel

- **Description:** Astro for content-focused static site generation with optional islands.
- **Pros:** Excellent for markdown-heavy sites, minimal client JS by default
- **Cons:** Less common in AI-assisted workflows; team may need to learn Astro conventions
- **Effort:** Medium

## Decision

**We will use Option A (Next.js + Tailwind CSS + Vercel)** because it balances familiarity, build-time content loading, and deployment simplicity while supporting the repository-as-product architecture.

## Consequences

### Positive

- Build-time content loaders read directly from `anchor/` and `docs/` — single source of truth
- Server Components avoid unnecessary client JavaScript
- Vercel deployment is straightforward

### Negative / Trade-offs

- Next.js framework updates require periodic maintenance

### Operational Impact

- Contributors run `npm run dev` locally; content changes in `anchor/` reflect on rebuild
- **Migration / rollback:** Replace with static site generator if requirements simplify further

### Risks

| Risk | Likelihood | Impact | Mitigation | Owner/Role | Review Trigger |
| --- | --- | --- | --- | --- | --- |
| Content duplication between site and anchor | Medium | Medium | Enforce content layer that reads from repository files only; link to repo for full detail | Maintainers | Any new landing section added |

## Review Schedule

- **Next review:** After first validation feedback cycle
- **Review owner:** Project maintainers

## Related ADRs

N/A — no known relationships.

## References

- [Project context](../context.md)
- [Next.js App Router documentation](https://nextjs.org/docs/app)
