# Technical Research: Little Minds Learning Store Platform

**Date**: 2026-07-22 | **Status**: Complete — no unresolved clarifications

## Decision 1: Modular Monolith

**Decision**: One Next.js deployable plus one worker entrypoint, one PostgreSQL database, and cohesive
domain modules with server-only repositories and narrow provider ports.

**Rationale**: Cross-domain checkout, stock, coupon, payment, and audit invariants need simple atomic
transactions. Modules preserve ownership and testability without distributed failure modes.

**Alternatives considered**: Microservices were rejected as premature; an unstructured layer-based app
was rejected because commerce rules would leak across routes and components.

## Decision 2: Next.js 16 Rendering and Mutation Model

**Decision**: App Router Server Components by default; smallest possible Client Component islands;
Server Actions for application-owned mutations; Route Handlers for webhooks, callbacks, uploads,
downloads, health, and external HTTP contracts. Await Next.js 16 request APIs and use `proxy.ts` only
for cheap optimistic redirects and headers.

**Rationale**: This minimizes browser JavaScript and prevents internal HTTP hops while respecting Next.js
16.2.11 conventions. Actions/handlers remain public security boundaries and revalidate auth and Zod input.

**Alternatives considered**: Client-heavy SPA and internal REST for Server Components add cost and weaker
data boundaries. Deprecated `middleware.ts` is not valid for this version.

## Decision 3: Cache Components and Search

**Decision**: Enable Cache Components; explicitly cache only public catalogue/category/CMS reads using
`'use cache'`, `cacheLife`, and `cacheTag`. Use `updateTag` for immediate Server Action visibility and
`revalidateTag(tag, 'max')` for stale-while-revalidate. Use PostgreSQL full-text/GIN plus trigram search,
relational filters, and keyset pagination.

**Rationale**: Public content gets PPR/caching benefits while sessions, checkout, and financial state stay
dynamic. PostgreSQL search meets initial scope without another operational system.

**Alternatives considered**: Global dynamic rendering from nonce CSP harms public performance; Elasticsearch
is deferred until measured relevance or load requires it; process-local cache is unsafe when scaled.

## Decision 4: Authentication and Authorization

**Decision**: Use Auth.js for Next.js (`next-auth`) with `@auth/prisma-adapter`, database sessions, and a
normalized Role/Permission model. Secure cookies, rotation/revocation, shorter admin lifetime, and step-up authentication
protect privileged actions. A server-only DAL performs definitive user, permission, ownership, and DTO checks.

**Rationale**: Database sessions allow immediate role/session revocation. Central checks resist IDOR and
avoid treating route/layout visibility as security.

**Alternatives considered**: Custom auth is high risk; stateless JWT roles can remain stale; a permanent role
enum cannot express evolving least privilege.

## Decision 5: PostgreSQL and Prisma Integrity

**Decision**: Prisma owns portable schema/migrations and transactions; SQL migration additions own partial/
expression indexes, checks, search vectors, append-only triggers, and database grants. UUIDs identify records,
money uses integer minor units plus ISO currency, timestamps are `timestamptz`, and state changes use explicit
transition services, status events, optimistic versions, and short row-locking transactions.

**Rationale**: Prisma improves type safety, but database enforcement is required for concurrency and immutable
financial/inventory/audit facts.

**Alternatives considered**: Decimal/floating money risks boundary ambiguity; SQLite tests cannot validate
PostgreSQL locks/indexes/triggers; production `prisma db push` bypasses reviewed migration controls.

## Decision 6: Paystack Integration

**Decision**: Server-derived initialization and hosted checkout; callback for UX only; authoritative server
verification; raw-body HMAC-SHA512 webhook validation; durable deduplicated inbox; idempotent atomic processing;
separate payment/order states; asynchronous refunds; reconciliation and immutable receipts.

**Rationale**: Exact reference/amount/currency verification, unique keys, row locks, and inbox/outbox semantics
prevent duplicate charges/effects and tolerate retries, delay, and out-of-order events without storing card data.

**Alternatives considered**: Browser callback success and synchronous-only webhook work are unsafe; IP allowlist
alone is brittle; provider data must not silently overwrite local mismatches.

## Decision 7: Media Provider and Direct Uploads

**Decision**: Use Cloudinary as the initial managed service with permission-gated short-lived signed direct
uploads, provider-side limits/transforms, server completion verification, quarantine/scanning, accessible
metadata, modern delivery formats, transactional ordering, and asynchronous reference-safe deletion.

**Rationale**: Large media bypasses application bandwidth/timeouts while provider secrets stay server-side.
Only URLs/provider IDs and metadata reside in PostgreSQL.

**Alternatives considered**: App-proxied upload is simpler but less resilient and scalable; unmanaged object
storage requires building transformation/scanning/delivery capabilities; SVG is rejected due to active content risk.

Cloudinary is isolated behind `MediaStore`, so a future provider change does not alter catalogue or UI contracts.

## Decision 12: Recovery Objectives

**Decision**: Set production PostgreSQL RPO to at most 5 minutes and critical storefront, checkout,
payment-webhook, and administration RTO to at most 60 minutes.

**Rationale**: These targets bound financial and inventory exposure while remaining achievable with managed
PostgreSQL PITR, external media durability, versioned deployments, and rehearsed failover.

**Alternatives considered**: Undefined objectives are untestable; zero-data-loss synchronous multi-region
operation is disproportionate to the initial scale and can be revisited when business impact requires it.

## Decision 8: Durable Background Work

**Decision**: PostgreSQL inbox/outbox and retryable worker jobs deliver notifications, webhook effects,
media cleanup, aggregation, retention, and reconciliation. Each event has an idempotency key, attempts,
availability time, processed time, and dead-letter escalation.

**Rationale**: Work cannot be lost between transaction commit and provider call. PostgreSQL is adequate at
launch and avoids introducing a broker before throughput requires it.

**Alternatives considered**: Fire-and-forget promises are unsafe in serverless/Node request lifecycles;
a message broker is deferred until queue volume or isolation warrants it.

## Decision 9: CSP and Web Security

**Decision**: Begin with strict header-based CSP compatible with cached public pages, plus HSTS, frame-ancestors,
nosniff, referrer and permissions policies. Enforce same-origin/CSRF protection on cookie mutations, strict
Zod validation, parameterized database access, sanitization, safe JSON-LD/CSV, distributed rate limits, WAF,
managed secrets, upload controls, and redacted observability.

**Rationale**: A nonce CSP forces dynamic rendering and conflicts with PPR. Header policy can be introduced in
report-only mode and tightened without sacrificing storefront caching.

**Alternatives considered**: Experimental SRI is not selected for a production foundation; nonce CSP may be
scoped later if a compliance requirement outweighs its rendering cost.

## Decision 10: Accessible Analytics

**Decision**: A chart library is acceptable only behind shared accessible wrappers with titles, descriptions,
keyboard-operable filters, non-colour encodings, reduced motion, and equivalent tabular data. Versioned metric
definitions and PostgreSQL aggregates drive charts and CSV exports.

**Rationale**: Visual charts alone fail WCAG and can hide metric ambiguity. Source-linked definitions and golden
datasets keep financial reporting trustworthy.

**Alternatives considered**: Live full-table aggregation is viable only as a bounded fallback; a separate data
warehouse is deferred until scale demands it.

## Decision 11: Testing and Deployment

**Decision**: Vitest for synchronous unit/component logic; PostgreSQL integration/migration/concurrency tests;
recorded redacted Paystack/media contracts; Playwright for async Server Components and critical journeys;
axe plus manual keyboard/screen-reader evidence; production build/start, Lighthouse and load/failure testing.
Deploy as Node.js/standalone Docker with external state, expand-contract migrations, canary/blue-green rollout,
PITR, worker health, and post-release synthetic monitoring.

**Rationale**: Real PostgreSQL and end-to-end provider boundaries cover risks that mocks or SQLite miss. Static
export cannot support authentication, Prisma, mutations, or webhooks.

**Alternatives considered**: Snapshot-heavy tests and mocked-only payment tests do not prove concurrency,
authorization, accessibility, or reconciliation correctness.

## Primary References

- Installed Next.js 16.2.11 App Router guides under `node_modules/next/dist/docs/01-app/`, including project
  structure, Server/Client Components, mutation, caching/revalidation, images, metadata, Route Handlers,
  Proxy, authentication, data security, CSP, JSON-LD, testing, production checklist, and deployment.
- Paystack official acceptance, verification, webhook, and refund documentation.
- Prisma/PostgreSQL capabilities validated against the required relational and transactional invariants.
- Cloudinary official signed client-upload guidance as the reference media-provider pattern.
