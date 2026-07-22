# Implementation Plan: Little Minds Learning Store Platform

**Branch**: `001-learning-store-platform` | **Date**: 2026-07-22 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-learning-store-platform/spec.md`

## Summary

Build Little Minds Learning Store as a production-ready modular monolith on Next.js 16.2.11,
React 19, and TypeScript. Use App Router Server Components by default, small Client Component
islands for interaction, Server Actions for application-owned mutations, and Route Handlers for
Paystack, media, export, and other HTTP boundaries. PostgreSQL and Prisma provide the system of
record with migration-owned constraints for financial, inventory, audit, and access invariants.
Tailwind CSS 4 and shadcn/ui form a token-driven WCAG 2.2 AA design system. Auth.js-compatible
database sessions, centralized permission checks, signed direct media uploads, an idempotent
Paystack inbox/outbox workflow, explicit caching, and measurable quality gates keep the solution
secure, fast, maintainable, and scalable without premature services.

## Technical Context

**Language/Version**: TypeScript 5.x, React 19.2.4, Node.js active LTS supported by Next.js 16

**Primary Dependencies**: Next.js 16.2.11 App Router, Tailwind CSS 4, shadcn/ui, Prisma ORM,
PostgreSQL, Zod, React Hook Form, Auth.js for Next.js (`next-auth`) with `@auth/prisma-adapter`,
Paystack REST API, Cloudinary signed uploads/delivery, accessible chart library, structured logger/APM, managed
distributed rate limiter, Vitest, Testing Library, Playwright, axe-core

**Storage**: PostgreSQL for relational and transactional state; external media service/object store
for image/video binaries; managed ephemeral rate-limit/cache store; short-lived private report
artifacts in object storage; encrypted backup/PITR facilities

**Testing**: Vitest unit/component tests, Testing Library, PostgreSQL-backed Prisma integration and
migration tests, Paystack contract/webhook fixtures, authorization matrix and concurrency tests,
Playwright end-to-end tests across Chromium/Firefox/WebKit, axe accessibility checks, Lighthouse
and load/resilience tests

**Target Platform**: Responsive web application deployed as a Node.js server or standalone Docker
image; current and previous major common mobile/desktop browsers; external PostgreSQL, media,
Paystack, email, monitoring, and rate-limit services

**Project Type**: Full-stack web application; one deployable modular monolith plus asynchronous worker

**Performance Goals**: Core Web Vitals at p75: LCP <=2.5 s, INP <=200 ms, CLS <=0.1; 95% of
catalogue searches/filters show a result or empty state <=2 s at launch load; 99% of checkout
state transitions show a definitive next state <=3 s excluding Paystack; webhook acknowledgement
after durable persistence within 2 s; admin lists p95 <=2 s for supported page sizes

**Constraints**: WCAG 2.2 AA; card data never enters application custody; one configured launch
market/currency; immutable/tamper-evident financial, inventory, and audit histories; no negative
inventory; idempotent orders/payments/refunds; public SEO with private/admin noindex; 320 px minimum
viewport; horizontal scaling cannot depend on process memory; all sensitive authorization server-side

**Recovery Objectives**: Production PostgreSQL RPO <=5 minutes and critical-service RTO <=60 minutes,
validated by scheduled restore and failover exercises

**Scale/Scope**: Initial target up to 100k active products, 1m customers, 10m orders, 100 concurrent
admin users, and 250 storefront requests/s peak. PostgreSQL search and scheduled metric aggregates
are sufficient initially; external search or service extraction requires measured evidence.

## Constitution Check

*GATE: Passed before Phase 0 and re-checked after Phase 1 design on 2026-07-22.*

| Gate | Evidence / Decision |
|------|---------------------|
| Learning-centred user value and educational integrity | **PASS** — catalogue taxonomy, claim ownership, age/learning/safety publication gates, and P1 discovery tests are explicit. |
| Simple, transparent commerce with no dark patterns | **PASS** — guest checkout, server repricing, genuine promotion rules, complete totals, deterministic submission, and cancellation/refund states are designed. |
| Mobile-first design system and complete UI states | **PASS** — tokenized shadcn/ui primitives, 320 px baseline, responsive tables, and loading/empty/error/degraded/success patterns are phase gates. |
| WCAG 2.2 AA accessibility | **PASS** — semantic/keyboard/screen-reader requirements, chart alternatives, automated axe and manual critical-journey checks are planned. |
| Secure, privacy-preserving defaults | **PASS** — database sessions, DAL authorization, Zod, Paystack custody boundary, signed uploads, retention, rate limits, audit, CSP, and threat tests are defined. |
| SEO, Core Web Vitals budgets, and resilience | **PASS** — Metadata APIs, sanitized JSON-LD, sitemap/robots, explicit cache tags, budgets, durable inbox/outbox, retries, and reconciliation are included. |
| Reusable, maintainable, extensible architecture | **PASS** — cohesive domain modules and provider ports inside one monolith avoid duplication and keep gateway/media/notification replacement possible. |
| Explicit requirements and proportionate tests | **PASS** — contracts trace to FRs, PostgreSQL invariants and workflows are testable, and every phase includes validation and completion gates. |

**Post-design review**: PASS. No constitutional exception or unjustified complexity remains.

## Architecture and Boundaries

### Runtime Model

- Use Server Components for pages, layouts, catalogue reads, account/admin summaries, and metadata.
- Use Client Components only for interactive filters, cart controls, rich forms, galleries, media
  reorder, charts, toasts, and browser-only accessibility helpers.
- Server Components call `server-only` application services/DAL directly, never internal HTTP routes.
- Server Actions handle same-origin form mutations with Zod, session, permission/ownership, rate-limit,
  transaction, audit, and cache invalidation checks on every invocation.
- Route Handlers handle Paystack callbacks/webhooks, direct-upload signatures/completion, CSV/downloads,
  health endpoints, and any explicitly versioned external contract.
- In Next.js 16, `params`, `searchParams`, `cookies()`, and `headers()` are awaited; use generated
  `PageProps`/`RouteContext` types. Root `proxy.ts` replaces deprecated middleware and performs only
  cheap optimistic redirects/security headers—never authoritative authorization.
- Run durable webhook/outbox, notification, media cleanup, reconciliation, retention, and aggregate
  work through a separately invoked worker process using the same domain modules.

### Route and Page Map

```text
src/app/
├── (store)/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── products/page.tsx
│   ├── products/[slug]/page.tsx
│   ├── categories/[slug]/page.tsx
│   ├── wishlist/page.tsx
│   ├── cart/page.tsx
│   ├── checkout/page.tsx
│   ├── checkout/callback/page.tsx
│   ├── order/[orderNumber]/page.tsx
│   ├── bulk-orders/page.tsx
│   └── [contentSlug]/page.tsx
├── (auth)/login/page.tsx
├── (auth)/register/page.tsx
├── (auth)/forgot-password/page.tsx
├── (account)/account/{profile,addresses,orders,wishlist,reviews}/page.tsx
├── (admin)/admin/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── products/{page.tsx,new/page.tsx,[id]/page.tsx}
│   ├── {categories,inventory,orders,customers,reviews,coupons,content}/page.tsx
│   ├── {payments,refunds,reports,bulk-orders,audit}/page.tsx
│   └── settings/{roles,permissions}/page.tsx
├── api/
│   ├── checkout/paystack/initialize/route.ts
│   ├── payments/paystack/verify/route.ts
│   ├── webhooks/paystack/route.ts
│   ├── admin/media/{signature,complete,[id]}/route.ts
│   ├── admin/orders/[orderId]/refunds/route.ts
│   ├── admin/reports/[report]/route.ts
│   ├── auth/[...nextauth]/route.ts
│   └── health/{live,ready}/route.ts
├── sitemap.ts
├── robots.ts
├── manifest.ts
├── error.tsx
├── global-error.tsx
└── not-found.tsx
```

### Application Modules

Each `src/modules/<domain>` owns `schemas.ts`, `types.ts`, `service.ts`, `repository.ts`,
`permissions.ts` where relevant, and tests. Modules are: identity, authorization, catalogue,
media, inventory, cart, checkout, orders, payments/paystack, promotions, reviews, customers,
content, enquiries, notifications, analytics/reports, and audit/compliance. Repositories are
server-only and return minimal DTOs. Provider ports (`PaymentGateway`, `MediaStore`, `Notifier`)
exist only where a second implementation is plausible or a test boundary is required.

### Caching, Search, and Pagination

- Enable Next.js 16 Cache Components deliberately. Public catalogue/category/CMS query functions
  use `'use cache'`, `cacheLife`, and domain `cacheTag`s; product publish, price, inventory display,
  and content changes call `updateTag` for immediate Server Action read-your-own-writes or
  `revalidateTag(tag, 'max')` for safe stale-while-revalidate paths.
- Never cache sessions, personalized carts/wishlists/accounts, admin financial data, checkout,
  payment, refund, or authorization decisions. Stream personalized/slow areas through Suspense.
- Begin search with PostgreSQL `tsvector`/GIN plus `pg_trgm` for typo tolerance, relational filters,
  deterministic sorting, and keyset pagination. Move to external search only after measured relevance
  or throughput limits. Admin tables use keyset pagination; bounded page numbers are reserved for
  user-visible result navigation where SEO/UX requires them.
- Use optimistic concurrency `version` on admin edits/carts and row locks for inventory, coupon,
  payment, and refund invariants. All mutation results use typed domain errors mapped to safe field,
  conflict, permission, rate-limit, dependency, and internal-error presentations.

### Paystack Transaction Workflow

1. Checkout initialization requires an idempotency key. In a short transaction, lock cart,
   inventory, and coupon usage in deterministic order; reprice server-side; create immutable order
   snapshots, reservation, coupon reservation, pending payment/reference, audit/outbox entries; commit.
2. Initialize Paystack server-side with amount in minor units, currency, email, reference, approved
   callback URL, and minimal order metadata. Store no card data. Initialization failure retains a
   retryable attempt and a scheduled reservation expiry.
3. Browser callback is UX only. Verification fetches Paystack server-side and compares reference,
   exact amount, currency, and success state before redirecting to the owned order-status page.
4. Webhook reads raw bytes once, validates HMAC-SHA512 with timing-safe comparison, persists/deduplicates
   an inbox event, responds promptly, and processes idempotently. A transaction locks payment/order,
   prevents success downgrade, consumes inventory once, finalizes coupon, writes status/movement/audit,
   receipt and outbox events, then marks the event processed.
5. Reconciliation verifies stuck pending/mismatched payments and produces a variance report. It never
   silently overwrites irreconcilable facts.
6. Refund requests require `refunds:create`, recent/step-up authentication, reason, idempotency key,
   and optional second approval above policy threshold. Lock and reserve refundable balance, call
   Paystack outside the transaction, then finalize asynchronously; successful plus in-flight refunds
   cannot exceed captured value.

### Media Workflow

Admin requests a short-lived signed direct-upload payload after permission, count, MIME, extension,
and size validation. The provider preset constrains folder, transforms, bytes, duration, and formats.
Completion verifies provider facts server-side and creates a quarantined/scanning record. Images are
decoded, metadata stripped, bounded, and delivered as modern responsive formats; SVG is rejected.
Videos are allowlisted, scanned/transcoded, captioned or given transcripts, and only `READY` assets
may publish. Ordering is a single transaction with active `(productId, sortOrder)` uniqueness.
Deletion soft-marks first, checks retained references, queues provider deletion, and finalizes after
confirmation and cache expiry. PostgreSQL stores only provider ID, secure delivery URL/key, checksum,
dimensions/duration/bytes, accessibility metadata, state, and ordering.

## Project Structure

### Documentation (this feature)

```text
specs/001-learning-store-platform/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── http-api.md
│   └── module-contracts.md
└── tasks.md              # generated by /speckit-tasks, not this command
```

### Source Code (repository root)

```text
prisma/
├── schema.prisma
├── migrations/
└── seed.ts
src/
├── app/                  # thin App Router entries and route handlers
├── components/
│   ├── ui/               # shadcn/ui primitives
│   ├── storefront/
│   ├── admin/
│   ├── forms/
│   └── charts/
├── modules/              # domain services, repositories, schemas, DTOs
├── server/
│   ├── auth/
│   ├── db/
│   ├── cache/
│   ├── jobs/
│   ├── observability/
│   ├── rate-limit/
│   └── security/
├── lib/                  # environment-safe primitives only
├── styles/
└── proxy.ts
tests/
├── unit/
├── component/
├── integration/
├── contract/
├── e2e/
├── accessibility/
├── performance/
├── factories/
└── fixtures/paystack/
scripts/
├── worker.ts
├── reconcile-payments.ts
├── retention.ts
└── restore-smoke-test.ts
```

**Structure Decision**: One full-stack modular monolith keeps transactions, deployment, and ownership
simple. Domain modules provide strong internal boundaries; a worker reuses those modules rather than
creating an early distributed system. Extraction is permitted only for measured scaling or isolation needs.

## Implementation Phases

Each phase produces reviewable vertical progress. Exact task IDs are generated later by `/speckit-tasks`.

### Phase 1 — Project and Operational Foundation

**Dependencies**: Approved plan and provider accounts. **Affected areas**: `package.json`, `next.config.ts`,
`src/app`, `src/server`, `.env.example`, CI/container/deployment files.

**Implementation**: Pin runtime/package policy; install approved dependencies; enable strict TypeScript,
lint/format, Cache Components, `images.remotePatterns`, security headers, environment validation, logging,
health checks, CI quality gates, standalone output, worker entrypoint, and local service configuration.

**Validation**: Clean install, lint, typecheck, unit smoke, production build/start, health/readiness, secret
leak scan. **Risks**: Next 16 incompatibility or CSP/cache conflict. **Rollback**: Revert config/dependency
lock atomically; keep feature flags off. **Complete when**: Reproducible local/CI production build passes
and all required environment values fail fast with safe errors.

### Phase 2 — Design System and Application Shells

**Dependencies**: Phase 1. **Affected areas**: `src/styles`, `src/components/ui`, storefront/admin layouts,
Storybook or component harness.

**Implementation**: Define colour, typography, spacing, radius, elevation, motion, breakpoints, and focus
tokens; configure shadcn/ui; build semantic primitives, forms, dialogs, navigation, responsive data tables,
feedback states, skeletons, toasts, media and chart shells; create storefront/admin layouts from 320 px.

**Validation**: Component, axe, keyboard, 200% zoom/400% reflow, reduced-motion, contrast, visual viewport
tests. **Risks**: one-off styling and inaccessible primitives. **Rollback**: version tokens/components and
retain prior variants. **Complete when**: documented primitives cover all planned states without critical
accessibility findings.

### Phase 3 — Database and Data-Lifecycle Foundation

**Dependencies**: Phase 1. **Affected areas**: `prisma`, `src/server/db`, factories, retention scripts.

**Implementation**: Model identities, catalogue, media, inventory, commerce, payment, refund, audit,
notification, content, enquiries, outbox, and aggregates; generate Prisma migration; add SQL checks,
partial/expression/GIN/BRIN indexes, append-only triggers and DB grants; seed roles/taxonomy; implement
backup/PITR, legal holds, anonymization and retention evidence.

**Validation**: Migration up/down rehearsal, Prisma generation, constraint/lock/concurrency tests, seed
idempotency, backup restore drill. **Risks**: Prisma drift or destructive migration. **Rollback**: expand-
and-contract migration with verified backup; never use production `db push`. **Complete when**: fresh and
upgraded databases pass all invariant and restore tests.

### Phase 4 — Authentication, Authorization, and Audit Core

**Dependencies**: Phases 1 and 3. **Affected areas**: `src/modules/identity`, `authorization`, `audit`, auth
route, `proxy.ts`, admin shell.

**Implementation**: Configure Auth.js for Next.js with `@auth/prisma-adapter`, database sessions, secure
`__Host-` cookies, rotation,
verification/recovery, admin TTL and step-up hooks; seed permission matrix; implement `requireUser`,
`requirePermission`, ownership checks, DTO allowlists, last-super-admin protection, append-only audit writer,
redaction, hash verification, and optimistic route redirects.

**Validation**: Session fixation/revocation, generic auth errors, permission matrix, IDOR, self-escalation,
last-super-admin, audit mutation denial and sensitive-field redaction tests. **Risks**: stale roles or lockout.
**Rollback**: revoke sessions, restore seeded permissions from versioned policy, retain break-glass procedure.
**Complete when**: every sensitive action is denied by default and allowed cases generate protected audit.

### Phase 5 — Catalogue, Taxonomy, Inventory, and Media Administration

**Dependencies**: Phases 2–4 and media provider. **Affected areas**: catalogue/media/inventory modules,
admin product/category/inventory routes and actions.

**Implementation**: Product lifecycle CRUD, optimistic versioning, publication validation, category/age/
objective management, price/stock rules, inventory ledger/reservations, threshold alerts, signed uploads,
provider verification/quarantine/transforms, accessible metadata, reorder and deferred deletion.

**Validation**: CRUD, SKU/slug/price/stock constraints, publish/unpublish/archive/restore, concurrent stock,
malicious/oversized upload, ordering, provider failure, cleanup, and audit tests. **Risks**: orphan media or
historical deletion. **Rollback**: unpublish, restore soft-deleted rows, cancel cleanup jobs, provider version
restore. **Complete when**: an authorised admin can safely publish a complete accessible product and all
state/inventory/media changes are traceable.

### Phase 6 — Storefront, Search, Content, and SEO

**Dependencies**: Phases 2 and 5. **Affected areas**: `(store)` routes, catalogue/content modules,
metadata/sitemap/robots, public components.

**Implementation**: Landing, category/product pages, PostgreSQL full-text/trigram search, filter/sort/keyset
pagination, related products, CMS policies/banners, cache tags and invalidation, Metadata APIs, sanitized
Product/Offer/Breadcrumb JSON-LD, sitemap/robots, responsive optimized media and no-result recovery.

**Validation**: search/filter relevance and injection cases, cache invalidation, unpublished isolation,
metadata/structured-data validators, crawl/noindex rules, keyboard/screen-reader journey, CWV budgets.
**Risks**: stale price/stock or index leakage. **Rollback**: disable cache per query, unpublish content,
remove invalid structured data. **Complete when**: P1 discovery succeeds on mobile with accurate, accessible,
indexable content inside budgets.

### Phase 7 — Customer Accounts, Wishlist, Reviews, and Enquiries

**Dependencies**: Phases 2, 4, 5. **Affected areas**: account routes, cart/wishlist/customer/review/enquiry modules.

**Implementation**: Profile/address management, guest/customer wishlist and set-union merge, order-history
shell, review eligibility/moderation, newsletter consent/suppression, support content, bulk-enquiry workflow.

**Validation**: ownership/IDOR, address defaults, merge loss/duplication, one verified review/order item,
moderation history, consent provenance/unsubscribe, enquiry assignment and accessible state tests.
**Risks**: PII exposure or duplicate subscriptions. **Rollback**: feature flags, hide affected self-service
while preserving data. **Complete when**: customer and institutional journeys pass acceptance and privacy tests.

### Phase 8 — Cart, Pricing, and Checkout Orchestration

**Dependencies**: Phases 3–7. **Affected areas**: cart, promotions, checkout, inventory, orders modules and pages.

**Implementation**: Persistent guest/user carts, sign-in reconciliation, authoritative repricing, coupon
eligibility/reservation, delivery/tax policy, order/item/address snapshots, inventory reservations, idempotent
submission, explicit totals, conflict recovery and expiry jobs.

**Validation**: price/stock/coupon changes, final-unit concurrency, duplicate submit, timeout/retry, cart merge,
money property tests and transparent checkout usability. **Risks**: oversell or inconsistent totals.
**Rollback**: disable checkout, expire/release reservations, preserve pending orders for investigation.
**Complete when**: repeated checkout requests produce one consistent order with no negative inventory.

### Phase 9 — Paystack Payments, Receipts, Refunds, and Reconciliation

**Dependencies**: Phase 8 and Paystack test/live credentials. **Affected areas**: payments/paystack, refund,
receipt, webhook routes, workers, reconciliation scripts.

**Implementation**: Server initialization, hosted handoff, callback verification, raw-body HMAC webhook inbox,
event dedupe, atomic success workflow, state maps, receipts, admin step-up refunds, refund polling/webhooks,
pending-payment and daily reconciliation, variance alerts, redacted fixtures.

**Validation**: valid/invalid signatures, duplicate/out-of-order events, amount/currency/reference mismatch,
callback spoofing, provider timeout, one capture/order, partial/full/refund ceiling, receipt uniqueness,
reconciliation golden dataset. **Risks**: financial divergence. **Rollback**: disable initialization/refunds,
continue inbox capture and reconciliation, retain provider/local facts without destructive correction.
**Complete when**: all payment invariants and SC-003/004 pass in Paystack test mode.

### Phase 10 — Order Operations and Notifications

**Dependencies**: Phases 7–9. **Affected areas**: orders, customers, notifications, admin/customer order pages.

**Implementation**: Controlled fulfilment transitions, tracking, cancellation rules, customer/payment/order
search, transaction details, outbox-driven receipts/status/refund messages, retry/DLQ, low-stock alerts.

The canonical order lifecycle is `PENDING_PAYMENT -> PAID -> PROCESSING -> FULFILLED -> COMPLETED`, with
policy-controlled `CANCELLED`. Shipment and delivery are append-only fulfilment events; partial/full refund
states belong to payment status. Admin transitions, customer tracking, audit, and notifications use this matrix.

**Validation**: transition matrix, ownership and permissions, delivery-provider failure, duplicate notification,
no-sensitive-content template checks and full order timeline. **Risks**: customer misinformation.
**Rollback**: pause worker/channel, retain outbox, correct via audited transition. **Complete when**: authorised
operations and customer tracking remain consistent through retries/failures.

### Phase 11 — Admin Dashboard, Analytics, Reports, and Content Operations

**Dependencies**: Phases 4–10. **Affected areas**: analytics/reports/content modules, admin routes/charts/exports.

**Implementation**: KPI definitions and aggregates, revenue/order/payment/customer/category/inventory charts,
date/currency/timezone filters, bestseller and recent activity, accessible table alternatives, CSV generation
with formula-injection protection, short-lived signed downloads and audited access.

**Validation**: golden financial dataset exactness, timezone boundaries, zero states, chart keyboard/screen-reader
alternatives, export permission/escaping/expiry, aggregate watermark recovery. **Risks**: misleading metrics or
spreadsheet injection. **Rollback**: disable aggregates/exports and fall back to bounded source queries.
**Complete when**: every displayed/exported KPI reconciles exactly and remains accessible.

### Phase 12 — Comprehensive Test and Quality Automation

**Dependencies**: Feature phases. **Affected areas**: `tests`, CI, fixtures/factories.

**Implementation**: Unit/property tests, synchronous component tests, PostgreSQL integration/migration tests,
Paystack/media contracts, RBAC matrix, concurrency, async Server Component coverage via integration/E2E,
Playwright critical journeys, axe/manual accessibility, visual states, load/resilience and retention tests.

**Validation**: deterministic isolated DB runs, mutation/coverage thresholds for critical rules, flaky-test
budget zero for release suite, browser matrix and evidence artifacts. **Risks**: slow or false-positive suite.
**Rollback**: quarantine only with owner/expiry; never bypass security/payment/accessibility critical tests.
**Complete when**: all constitutional gates run automatically and manual evidence is recorded.

### Phase 13 — Security, Privacy, and Operational Hardening

**Dependencies**: Phases 1–12. **Affected areas**: `proxy.ts`, server security/rate-limit/observability,
configuration, runbooks.

**Implementation**: Threat model, strict header-based CSP compatible with cached public pages, HSTS, nosniff,
referrer/permissions policies, same-origin/CSRF protections, CORS deny by default, distributed rate limits,
WAF/bot controls, dependency/SAST/DAST/secret scans, PII scrubbing, audit archive, retention/legal holds,
backup restore, incident/rollback/key-rotation runbooks.

**Validation**: penetration review, OWASP cases, CSRF/XSS/SQLi/upload abuse, rate-limit distribution,
dependency findings, log redaction, restore/RPO/RTO, retention proof. **Risks**: CSP blocks provider UX or
controls degrade availability. **Rollback**: report-only CSP first, scoped header rollback, rate-limit kill
switch, key rotation. **Complete when**: no critical/high unresolved risk and runbooks are exercised.

### Phase 14 — Performance, SEO, and Launch Readiness

**Dependencies**: Phases 6–13. **Affected areas**: caches, queries/indexes, media, metadata, deployment config.

**Implementation**: Query analysis/index tuning, cache profiles/tags, Suspense streaming, client-bundle review,
hero-only preload, responsive images, aggregate/load tuning, field CWV collection, crawl/structured-data audit,
capacity and cost thresholds.

**Validation**: production-mode Lighthouse/CWV, load/soak/failure tests, query plans, cache correctness,
Rich Results/sitemap/robots, no private indexation. **Risks**: optimization changes correctness or freshness.
**Rollback**: revert individual cache/index/image flags; correctness wins over speed. **Complete when**:
SC-007–009 and SEO acceptance pass under representative launch conditions.

### Phase 15 — Deployment and Post-Launch Monitoring

**Dependencies**: All prior phases. **Affected areas**: infrastructure, migrations, worker schedules,
dashboards, alerts, runbooks.

**Implementation**: Provision production/staging, secrets, TLS, DB/PITR/media/rate-limit/monitoring; migrate
with expand-contract discipline; seed policy/taxonomy; canary or blue-green release; start workers and
schedules; synthetic browse/checkout test; dashboards for errors, CWV, DB, webhook backlog, payment/refund
age, reconciliation, stock, notifications, auth denials, and retention.

**Validation**: deployment rehearsal, migration/rollback, smoke/E2E, webhook delivery, alert drills, backup
restore, failover and reconciliation. **Risks**: migration, provider, or worker failure. **Rollback**: route
traffic to previous compatible build, pause mutations/workers, restore only when forward repair is unsafe;
never roll back code across incompatible schema without the approved migration path. **Complete when**:
seven stable monitored days meet SLOs, no unexplained reconciliation variance exists, and owners accept handoff.

## Cross-Cutting Policies

- **Authorization**: UI and layouts may hide/redirect, but every DAL query, action, and handler enforces
  identity, permission, ownership/resource scope, and minimal DTO projection.
- **CSRF/XSS/injection**: Server Actions retain built-in origin protection plus application checks; cookie-
  authenticated route mutations validate Origin and CSRF token; webhooks use HMAC and no session. Zod strict
  schemas, parameterized Prisma queries, HTML sanitization, escaped JSON-LD, safe CSV cells, and redirect allowlists.
- **Secrets**: Managed secret store; distinct test/live Paystack keys; server-only imports; no `NEXT_PUBLIC_`
  secrets, raw secret logging, or secrets in CI artifacts. Rotation and compromised-key runbooks required.
- **Observability**: Correlation IDs and structured events use safe order/payment/reference identifiers;
  PII/payment/auth values are redacted. Alerts cover webhook signature/failure/backlog, stuck payments,
  reconciliation variance, refund age, upload failure, permission denial, DB saturation, CWV, and job DLQ.
- **Errors and states**: Domain errors map to accessible inline/summary errors and safe retry/support references.
  Every route defines loading, empty, error, degraded, forbidden, not-found, and success behavior.
- **Backups/retention**: PostgreSQL encrypted PITR and tested restore; media versioning/backup; 30-day ephemeral,
  90-day PII operational log, seven-year financial/audit defaults, short-lived exports, legal holds and auditable
  anonymization/deletion.

## Complexity Tracking

No constitution violations require justification. The worker, managed rate limiter, and external media adapter
are current requirements for durable payment/notification processing, horizontally consistent abuse controls,
and safe large-file handling; they are not speculative service decomposition.
