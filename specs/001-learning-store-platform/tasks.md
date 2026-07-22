# Tasks: Little Minds Learning Store Platform

**Input**: Design documents from `/specs/001-learning-store-platform/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/`, `quickstart.md`

**Frontend-first strategy**: Build the responsive design system, route shells, accessible states, and typed
fixture adapters first. Each user-story phase begins with frontend/component acceptance tests and UI, then
implements the server-only domain/data contract behind the same DTO boundary. Fixtures MUST NOT ship in
production paths after their corresponding integration task is complete.

**Tests**: Required by the specification and constitution. Tests are written before the implementation they
cover and must fail for the expected reason before production work begins.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel because it changes different files with no incomplete dependency.
- **[Story]**: User story mapping from `spec.md`.
- Every task names an exact file or directory path.

## Phase 1: Setup

**Purpose**: Establish reproducible Next.js 16 development, quality, and deployment foundations.

- [ ] T001 Pin the supported Node.js and package-manager versions and add lint, typecheck, test, build, database, worker, and validation scripts in `package.json`
- [ ] T002 Install and configure Prisma, PostgreSQL driver, Zod, React Hook Form, shadcn/ui utilities, `next-auth`, `@auth/prisma-adapter`, Paystack, Cloudinary, logging, testing, accessibility, and chart dependencies in `package.json`
- [ ] T003 Configure strict TypeScript aliases and generated Next.js route types in `tsconfig.json`
- [ ] T004 Configure Next.js 16 Cache Components, standalone output, strict media `remotePatterns`, safe redirects, and production settings in `next.config.ts`
- [ ] T005 [P] Configure Tailwind CSS 4 theme integration and global layer ordering in `src/app/globals.css`
- [ ] T006 [P] Configure ESLint rules for server/client boundaries, accessibility, promises, imports, and test files in `eslint.config.mjs`
- [ ] T007 [P] Configure Vitest workspaces, Testing Library, axe matchers, and coverage thresholds in `vitest.config.ts` and `tests/setup.ts`
- [ ] T008 [P] Configure Playwright projects for Chromium, Firefox, WebKit, mobile viewports, traces, and accessibility evidence in `playwright.config.ts`
- [ ] T009 Create typed environment parsing that separates server secrets from intentional public values in `src/server/env.ts` and `.env.example`
- [ ] T010 [P] Create production-safe structured logging, request IDs, PII redaction, and error reporting adapters in `src/server/observability/logger.ts` and `src/server/observability/instrumentation.ts`
- [ ] T011 [P] Add liveness/readiness Route Handlers with safe dependency output in `src/app/api/health/live/route.ts` and `src/app/api/health/ready/route.ts`
- [ ] T012 Configure CI jobs for install, lint, typecheck, unit/integration/E2E, accessibility, security, migration, and production-build gates in `.github/workflows/ci.yml`

---

## Phase 2: Frontend Foundation (Blocking Prerequisite)

**Purpose**: Deliver the reusable mobile-first interface foundation before feature integration.

**⚠️ CRITICAL**: User-story frontend work starts only after this phase passes accessibility and responsive checks.

- [ ] T013 Define accessible brand colour, typography, spacing, radius, elevation, motion, breakpoint, and focus tokens in `src/styles/tokens.css`
- [ ] T014 Configure shadcn/ui aliases and token mappings in `components.json` and `src/lib/cn.ts`
- [ ] T015 [P] Write component tests for Button, Link, Badge, Card, Separator, Skeleton, Alert, and Spinner states in `tests/component/ui/primitives.test.tsx`
- [ ] T016 [P] Write keyboard, focus, error-summary, and screen-reader tests for form primitives in `tests/component/ui/forms.test.tsx`
- [ ] T017 [P] Write responsive and keyboard tests for Dialog, Drawer, Popover, Menu, Tabs, Pagination, and DataTable in `tests/component/ui/composites.test.tsx`
- [ ] T018 Implement Button, Link, Badge, Card, Separator, Skeleton, Alert, and Spinner primitives in `src/components/ui/`
- [ ] T019 Implement Label, Input, Select, Checkbox, RadioGroup, Textarea, FieldError, ErrorSummary, and FormActions primitives in `src/components/ui/`
- [ ] T020 Implement Dialog, Drawer, Popover, Menu, Tabs, Pagination, and responsive DataTable primitives in `src/components/ui/`
- [ ] T021 [P] Create reusable LoadingState, EmptyState, ErrorState, ForbiddenState, OfflineState, and SuccessState components in `src/components/states/`
- [ ] T022 [P] Create responsive ImageGallery, VideoPlayer, PriceDisplay, StockStatus, and EducationalAttribute components in `src/components/storefront/`
- [ ] T023 [P] Create accessible chart wrapper, legend, tooltip, date filter, summary table, and reduced-motion behavior in `src/components/charts/`
- [ ] T024 Create typed frontend DTOs and fixture gateways for catalogue, cart, checkout, account, order, and admin screens in `src/lib/fixtures/`
- [ ] T025 Create the 320px-first storefront header, navigation, search trigger, cart indicator, footer, and skip link in `src/app/(store)/layout.tsx` and `src/components/storefront/shell/`
- [ ] T026 Create the responsive admin shell, permission-aware navigation placeholders, command bar, breadcrumbs, and mobile drawer in `src/app/(admin)/admin/layout.tsx` and `src/components/admin/shell/`
- [ ] T027 [P] Create global not-found, route error, global error, and route loading boundaries in `src/app/not-found.tsx`, `src/app/error.tsx`, `src/app/global-error.tsx`, and `src/app/loading.tsx`
- [ ] T028 [P] Add a component accessibility/responsive harness covering 320px, tablet, and desktop states in `src/app/dev/components/page.tsx`
- [ ] T029 Run and document design-system keyboard, screen-reader, 200% zoom, 400% reflow, contrast, and reduced-motion results in `specs/001-learning-store-platform/evidence/design-system-a11y.md`
- [ ] T030 Remove or production-disable the component harness route and verify no fixture-only development route ships via `src/app/dev/components/page.tsx` and `next.config.ts`

**Checkpoint**: Shared UI is accessible, responsive, documented, and stable enough for parallel story work.

---

## Phase 3: User Story 6 — Govern Access and Audit Activity (Priority: P1)

**Goal**: Database-backed sessions, least-privilege RBAC, step-up actions, and protected audit evidence govern all administration.

**Independent Test**: Customer, admin, and super-admin permission boundaries are enforced server-side for refund,
role changes, audit access, exports, and permanent deletion, with allowed and denied attempts recorded.

- [ ] T031 [P] [US6] Write login, recovery, generic-error, session-expiry, step-up, and responsive auth-form tests in `tests/component/auth/auth-flows.test.tsx`
- [ ] T032 [P] [US6] Write permission-aware admin navigation and forbidden/not-found state tests in `tests/component/admin/authorization-ui.test.tsx`
- [ ] T033 [P] [US6] Write searchable audit table, detail diff, redaction, and export-access tests in `tests/component/admin/audit-log.test.tsx`
- [ ] T034 [US6] Build customer/admin login, registration, verification, recovery, and step-up pages in `src/app/(auth)/`
- [ ] T035 [US6] Build fixture-backed role/permission management and protected audit viewer in `src/app/(admin)/admin/settings/roles/page.tsx`, `src/app/(admin)/admin/settings/permissions/page.tsx`, and `src/app/(admin)/admin/audit/page.tsx`
- [ ] T036 [P] [US6] Write PostgreSQL User, Account, Session, token, Role, Permission, grants, AuditLog, last-super-admin, and append-only tests in `tests/integration/db/identity-audit-schema.test.ts`
- [ ] T037 [P] [US6] Write full permission matrix, IDOR, session revocation/rotation, self-escalation, and last-super-admin integration tests in `tests/integration/auth/authorization.test.ts`
- [ ] T038 [P] [US6] Write audit mutation denial, field redaction, hash verification, view/export self-audit, and concurrent-write tests in `tests/integration/audit/audit-log.test.ts`
- [ ] T039 [US6] Define identity, auth-adapter, RBAC, and AuditLog models in `prisma/schema.prisma`
- [ ] T040 [US6] Add case-insensitive identity indexes, active-grant/final-super-admin safeguards, append-only audit trigger, and restricted DB grants in `prisma/migrations/001_identity_audit/migration.sql`
- [ ] T041 [US6] Configure maintained authentication with database sessions, secure cookies, rotation, verification, recovery, admin TTL, and revocation in `src/server/auth/config.ts` and `src/app/api/auth/[...nextauth]/route.ts`
- [ ] T042 [US6] Implement server-only `requireUser`, `requirePermission`, `requireOwnership`, `requireRecentAuthentication`, and minimal DTO projection in `src/modules/authorization/`
- [ ] T043 [US6] Implement append-only redacted audit writer/query/hash verification and separate view/export audit events in `src/modules/audit/`
- [ ] T044 [US6] Implement role/grant commands with self-escalation, final-super-admin, concurrent-change, session-revocation, and audit controls in `src/modules/authorization/admin-service.ts`
- [ ] T045 [US6] Implement root Next.js 16 `proxy.ts` for optimistic auth redirects and security headers while retaining DAL enforcement in `src/proxy.ts`
- [ ] T046 [US6] Establish reusable authorization/audit integration guards and architecture tests that every later admin action and handler must use in `src/app/(admin)/`, `src/app/api/admin/`, and `tests/architecture/admin-security-boundaries.test.ts`
- [ ] T047 [US6] Add Playwright authentication, permission matrix, IDOR, step-up, role change, audit immutability, and keyboard coverage in `tests/e2e/security/admin-access.spec.ts`

**Checkpoint**: No administrative feature relies on hidden UI or `proxy.ts` as its authorization boundary.

---

## Phase 4: User Story 1 — Discover Suitable Learning Products (Priority: P1) 🎯 Frontend MVP

**Goal**: Guests find, filter, compare, and understand trustworthy educational products on mobile.

**Independent Test**: Using seeded or fixture data, a guest can find an in-stock product by age and learning
objective, understand its benefits/safety, view media, and add it to the fixture cart without assistance.

### Frontend Tests and Interface

- [ ] T048 [P] [US1] Write landing, category, catalogue loading/empty/error, and responsive layout tests in `tests/component/storefront/discovery-pages.test.tsx`
- [ ] T049 [P] [US1] Write search/filter/sort URL-state, keyboard, announcement, and clear-criteria tests in `tests/component/storefront/product-filters.test.tsx`
- [ ] T050 [P] [US1] Write product gallery, pricing, stock, age, learning, safety, media alternative, and related-product tests in `tests/component/storefront/product-detail.test.tsx`
- [ ] T051 [US1] Build the fixture-backed conversion-focused landing page with governed content sections and all UI states in `src/app/(store)/page.tsx`
- [ ] T052 [US1] Build fixture-backed catalogue results, active filters, sorting, pagination, mobile filter drawer, and no-result recovery in `src/app/(store)/products/page.tsx` and `src/components/storefront/catalogue/`
- [ ] T053 [US1] Build fixture-backed category landing and product-grid views in `src/app/(store)/categories/[slug]/page.tsx`
- [ ] T054 [US1] Build fixture-backed product detail, media gallery, benefits, safety, specifications, availability, delivery guidance, and related products in `src/app/(store)/products/[slug]/page.tsx`

### Domain, Data, and Integration Tests

- [ ] T055 [P] [US1] Write PostgreSQL migration tests for product, category, age-group, objective, media, content, price, lifecycle, and search constraints in `tests/integration/db/catalogue-schema.test.ts`
- [ ] T056 [P] [US1] Write catalogue query tests for published isolation, full-text/trigram search, filters, sorting, keyset pagination, and relevance in `tests/integration/catalogue/catalogue-query.test.ts`
- [ ] T057 [P] [US1] Write cache-tag invalidation and unpublished/noindex isolation tests in `tests/integration/catalogue/catalogue-cache.test.ts`
- [ ] T058 [US1] Define Product, Category, ProductCategory, AgeGroup, LearningObjective, join, ProductMedia, ContentPage, ContentRevision, and HomepagePlacement models in `prisma/schema.prisma`
- [ ] T059 [US1] Add catalogue checks, partial/expression indexes, search vector, GIN/trigram indexes, and lifecycle constraints in `prisma/migrations/002_catalogue_foundation/migration.sql`
- [ ] T060 [US1] Implement server-only catalogue schemas, DTO mapping, repository search/filter/pagination, and publication queries in `src/modules/catalogue/`
- [ ] T061 [US1] Implement versioned content queries and governed landing-page composition in `src/modules/content/`
- [ ] T062 [US1] Implement explicit public cache profiles/tags and catalogue/content invalidation helpers in `src/server/cache/catalogue.ts`
- [ ] T063 [US1] Replace discovery fixtures with Server Component catalogue/content services and Suspense boundaries in `src/app/(store)/page.tsx`, `src/app/(store)/products/page.tsx`, `src/app/(store)/categories/[slug]/page.tsx`, and `src/app/(store)/products/[slug]/page.tsx`
- [ ] T064 [P] [US1] Implement Server Component metadata, canonical URLs, Open Graph data, and sanitized Product/Offer/Breadcrumb JSON-LD in `src/modules/catalogue/seo.ts`
- [ ] T065 [P] [US1] Implement public `sitemap.ts`, `robots.ts`, and manifest rules including private/draft exclusions in `src/app/sitemap.ts`, `src/app/robots.ts`, and `src/app/manifest.ts`
- [ ] T066 [US1] Add Playwright mobile discovery, filtering, product-understanding, unpublished isolation, keyboard, and screen-reader smoke coverage in `tests/e2e/storefront/discovery.spec.ts`
- [ ] T067 [US1] Validate discovery CWV, image sizing/lazy loading, structured data, and search p95 budgets in `tests/performance/storefront-discovery.test.ts`

**Checkpoint**: US1 is independently usable and constitutes the frontend-first browsing MVP.

---

## Phase 5: User Story 2 — Purchase Securely (Priority: P1)

**Goal**: A guest or customer completes a transparent, idempotent Paystack purchase.

**Independent Test**: A guest checks out once and receives one verified order/receipt despite callback refresh,
duplicate webhook, delayed event, or notification failure.

### Frontend Tests and Interface

- [ ] T068 [P] [US2] Write cart line, price-change, stock-conflict, coupon, totals, loading, and empty-state component tests in `tests/component/checkout/cart.test.tsx`
- [ ] T069 [P] [US2] Write accessible multistep checkout, address, delivery, validation-summary, final-total, and submit-state tests in `tests/component/checkout/checkout-form.test.tsx`
- [ ] T070 [P] [US2] Write pending/success/failed/cancelled callback and owned order-status page tests in `tests/component/checkout/payment-result.test.tsx`
- [ ] T071 [US2] Build fixture-backed cart page and responsive cart drawer with quantity/conflict recovery in `src/app/(store)/cart/page.tsx` and `src/components/storefront/cart/`
- [ ] T072 [US2] Build fixture-backed guest/customer checkout form with explicit totals and progressive enhancement in `src/app/(store)/checkout/page.tsx` and `src/components/storefront/checkout/`
- [ ] T073 [US2] Build callback verification and order-result states without treating the browser return as payment proof in `src/app/(store)/checkout/callback/page.tsx` and `src/app/(store)/order/[orderNumber]/page.tsx`

### Commerce and Payment Tests

- [ ] T074 [P] [US2] Write PostgreSQL tests for Cart, CartItem, Coupon, CouponRedemption, CheckoutAttempt, Order, OrderAddress, OrderItem, status event, Payment, PaymentEvent, WebhookEvent, Receipt, inventory reservation, and outbox constraints in `tests/integration/db/commerce-schema.test.ts`
- [ ] T075 [P] [US2] Write money, pricing, coupon, shipping, tax, and order-total property tests in `tests/unit/checkout/pricing.test.ts`
- [ ] T076 [P] [US2] Write concurrent final-unit, coupon-cap, idempotent checkout, reservation-expiry, and cart-merge PostgreSQL tests in `tests/integration/checkout/concurrency.test.ts`
- [ ] T077 [P] [US2] Write Paystack initialization, valid/invalid HMAC, duplicate/out-of-order webhook, callback spoof, mismatch, timeout, and stale-state contract tests in `tests/contract/paystack/payments.test.ts`
- [ ] T078 [US2] Define cart, coupon, checkout, order, payment, receipt, webhook, inventory reservation/movement, and outbox models in `prisma/schema.prisma`
- [ ] T079 [US2] Add commerce arithmetic checks, active-owner/payment partial indexes, append-only triggers, and queue indexes in `prisma/migrations/003_commerce_payments/migration.sql`
- [ ] T080 [US2] Implement cart ownership, guest token hashing, persistence, quantity validation, merge, and DTO services in `src/modules/cart/`
- [ ] T081 [US2] Implement pricing, coupon eligibility/reservation, delivery/tax policy, and immutable order snapshot services in `src/modules/checkout/`
- [ ] T082 [US2] Implement locked inventory balance, reservation, movement, consume, release, and expiry services in `src/modules/inventory/`
- [ ] T083 [US2] Implement Paystack server adapter for initialize, verify, webhook signature/event normalization, and safe status mapping in `src/modules/payments/paystack/`
- [ ] T084 [US2] Implement idempotent checkout initialization contract with server-derived totals and Paystack handoff in `src/app/api/checkout/paystack/initialize/route.ts`
- [ ] T085 [US2] Implement callback verification with ownership/signed state and exact reference/amount/currency checks in `src/app/api/payments/paystack/verify/route.ts`
- [ ] T086 [US2] Implement raw-body webhook validation, durable inbox dedupe, prompt acknowledgment, and retryable worker dispatch in `src/app/api/webhooks/paystack/route.ts` and `src/server/jobs/process-paystack-webhooks.ts`
- [ ] T087 [US2] Implement atomic payment success, one-time inventory/coupon finalization, order transition, receipt, audit, and outbox transaction in `src/modules/payments/service.ts`
- [ ] T088 [US2] Replace cart/checkout fixtures with Server Actions and secure Route Handler contracts in `src/app/(store)/cart/actions.ts` and `src/app/(store)/checkout/actions.ts`
- [ ] T089 [US2] Add Playwright guest cart, coupon, transparent checkout, Paystack success/pending/failure, duplicate-event, and receipt coverage in `tests/e2e/storefront/checkout.spec.ts`

**Checkpoint**: One accurate order/payment effect is guaranteed through retries and provider failures.

---

## Phase 6: User Story 4 — Maintain Catalogue and Inventory (Priority: P1)

**Goal**: Authorised administrators safely manage products, governed content, media, and stock.

**Independent Test**: An admin creates a valid draft, uploads/reorders accessible media, publishes, adjusts
inventory, archives/restores, and observes an audit trail.

### Frontend Tests and Interface

- [ ] T090 [P] [US4] Write admin product list, filters, loading/empty/error, responsive table, and bulk-action tests in `tests/component/admin/product-list.test.tsx`
- [ ] T091 [P] [US4] Write product form validation, educational/safety/SEO sections, optimistic-conflict, and publication tests in `tests/component/admin/product-form.test.tsx`
- [ ] T092 [P] [US4] Write media upload progress, preview, accessibility metadata, reorder, primary-image, failure, and deletion tests in `tests/component/admin/product-media.test.tsx`
- [ ] T093 [P] [US4] Write inventory adjustment, ledger, low-stock, and out-of-stock state tests in `tests/component/admin/inventory.test.tsx`
- [ ] T094 [US4] Build fixture-backed admin product list, lifecycle filters, and safe actions in `src/app/(admin)/admin/products/page.tsx` and `src/components/admin/products/`
- [ ] T095 [US4] Build fixture-backed create/edit product form with React Hook Form, Zod DTO schema, sections, and conflict UI in `src/app/(admin)/admin/products/new/page.tsx`, `src/app/(admin)/admin/products/[id]/page.tsx`, and `src/components/admin/products/product-form.tsx`
- [ ] T096 [US4] Build fixture-backed media uploader, preview, accessible metadata editor, reorder controls, and deletion states in `src/components/admin/products/product-media-manager.tsx`
- [ ] T097 [US4] Build fixture-backed category, age-group, learning-objective, inventory ledger, and alert screens in `src/app/(admin)/admin/categories/page.tsx` and `src/app/(admin)/admin/inventory/page.tsx`
- [ ] T098 [P] [US4] Write admin coupon, customer, review-moderation, homepage/banner, and policy-content interface tests in `tests/component/admin/store-management.test.tsx`
- [ ] T099 [US4] Build fixture-backed coupon, customer, review-moderation, homepage/banner, and shipping/returns/support content screens in `src/app/(admin)/admin/coupons/`, `src/app/(admin)/admin/customers/`, `src/app/(admin)/admin/reviews/`, and `src/app/(admin)/admin/content/`

### Administration and Media Integration

- [ ] T100 [P] [US4] Write product lifecycle, validation, optimistic version, taxonomy, content ownership, and audit service tests in `tests/integration/catalogue/admin-product.test.ts`
- [ ] T101 [P] [US4] Write signed media, type/size/count, provider verification, scan state, ordering, primary image, orphan cleanup, and retry contract tests in `tests/contract/media/media-lifecycle.test.ts`
- [ ] T102 [US4] Implement permission-checked product/category/age/objective/content commands and publication gates in `src/modules/catalogue/admin-service.ts` and `src/modules/content/admin-service.ts`
- [ ] T103 [US4] Implement short-lived signed upload intent and provider adapter with strict allowlists and quotas in `src/modules/media/provider.ts` and `src/app/api/admin/media/signature/route.ts`
- [ ] T104 [US4] Implement provider-inspected completion, quarantine/scan/transcode state, and accessible metadata persistence in `src/app/api/admin/media/complete/route.ts` and `src/modules/media/service.ts`
- [ ] T105 [US4] Implement transactional media ordering/primary selection and reference-safe asynchronous deletion in `src/app/api/admin/products/[productId]/media-order/route.ts` and `src/app/api/admin/media/[id]/route.ts`
- [ ] T106 [US4] Implement audited inventory adjustments, threshold alerts, ledger pagination, and cache invalidation in `src/modules/inventory/admin-service.ts`
- [ ] T107 [US4] Replace product/media/inventory fixtures with permission-checked Server Actions and service DTOs in `src/app/(admin)/admin/products/actions.ts` and `src/app/(admin)/admin/inventory/actions.ts`
- [ ] T108 [US4] Implement permission-checked coupon/customer/review/content administration services with pagination, moderation/revision history, and audit in `src/modules/promotions/admin-service.ts`, `src/modules/customers/admin-service.ts`, `src/modules/reviews/admin-service.ts`, and `src/modules/content/admin-service.ts`
- [ ] T109 [US4] Replace coupon/customer/review/content fixtures with authorised Server Actions and DTOs in `src/app/(admin)/admin/coupons/actions.ts`, `src/app/(admin)/admin/customers/actions.ts`, `src/app/(admin)/admin/reviews/actions.ts`, and `src/app/(admin)/admin/content/actions.ts`
- [ ] T110 [US4] Add Playwright product create/edit/publish/media/stock/archive/restore and accessibility coverage in `tests/e2e/admin/product-management.spec.ts`

**Checkpoint**: Catalogue operations are safe, traceable, responsive, and independently testable.

---

## Phase 7: User Story 5 — Operate Orders, Payments, and Refunds (Priority: P1)

**Goal**: Finance-authorised staff inspect, reconcile, refund, and report financial transactions safely.

**Independent Test**: A permitted admin locates a payment, identifies reconciliation state, performs an eligible
refund, and sees linked immutable evidence; an unpermitted admin is denied.

- [ ] T111 [P] [US5] Write payment/order list, filter, detail, reconciliation, responsive-table, and empty-state tests in `tests/component/admin/payment-operations.test.tsx`
- [ ] T112 [P] [US5] Write refund amount, reason, step-up, approval, pending/success/failure, and ceiling tests in `tests/component/admin/refund-form.test.tsx`
- [ ] T113 [US5] Build fixture-backed orders, payment history, transaction detail, reconciliation, and refund interfaces in `src/app/(admin)/admin/orders/page.tsx`, `src/app/(admin)/admin/payments/page.tsx`, and `src/app/(admin)/admin/refunds/page.tsx`
- [ ] T114 [P] [US5] Write Refund, RefundEvent, reconciliation result, receipt, and financial transition migration tests in `tests/integration/db/refund-schema.test.ts`
- [ ] T115 [P] [US5] Write parallel partial/full refund, in-flight ceiling, stale event, provider failure, and state-derivation tests in `tests/integration/payments/refunds.test.ts`
- [ ] T116 [P] [US5] Write reconciliation golden-data tests for local/provider/order/refund mismatch handling in `tests/integration/payments/reconciliation.test.ts`
- [ ] T117 [US5] Define Refund, RefundEvent, reconciliation variance, and report export models and constraints in `prisma/schema.prisma` and `prisma/migrations/004_refunds_reports/migration.sql`
- [ ] T118 [US5] Implement searchable/filterable owned payment/order/refund query DTOs and keyset pagination in `src/modules/payments/admin-query.ts` and `src/modules/orders/admin-query.ts`
- [ ] T119 [US5] Implement step-up/idempotent refund reservation, Paystack request, asynchronous finalization, audit, and notification workflow in `src/modules/payments/refund-service.ts`
- [ ] T120 [US5] Implement permission-checked refund and status Route Handlers from the HTTP contract in `src/app/api/admin/orders/[orderId]/refunds/route.ts` and `src/app/api/admin/refunds/[refundId]/route.ts`
- [ ] T121 [US5] Implement stuck-payment verification and daily reconciliation worker with variance alerts and no silent overwrite in `src/server/jobs/reconcile-payments.ts`
- [ ] T122 [US5] Replace finance fixtures with server queries/actions and accessible status polling in `src/app/(admin)/admin/payments/` and `src/app/(admin)/admin/refunds/`
- [ ] T123 [P] [US5] Write canonical order lifecycle, fulfilment-event, cancellation-policy, tracking, authorization, audit, and notification tests in `tests/integration/orders/order-operations.test.ts`
- [ ] T124 [US5] Implement the canonical order transition service and append-only shipment/delivery fulfilment events in `src/modules/orders/admin-service.ts`
- [ ] T125 [US5] Build permission-checked admin order detail, processing, fulfilment, cancellation, and tracking controls in `src/app/(admin)/admin/orders/[orderId]/page.tsx` and `src/app/(admin)/admin/orders/actions.ts`
- [ ] T126 [US5] Connect order transitions to customer timelines, notification outbox events, and audit records in `src/modules/orders/service.ts`
- [ ] T127 [US5] Add Playwright payment search, mismatch, permitted refund, denied refund, receipt, and audit coverage in `tests/e2e/admin/payment-operations.spec.ts`

---

## Phase 8: User Story 3 — Manage Account and Post-Purchase Needs (Priority: P2)

**Goal**: Customers manage profile, addresses, wishlist, orders, tracking, and verified reviews.

**Independent Test**: A customer saves an address, merges a guest wishlist/cart, sees only their order, tracks it,
and submits one review for an eligible delivered item.

- [ ] T128 [P] [US3] Write profile/address, default-address, validation, loading, and deletion-state component tests in `tests/component/account/profile-addresses.test.tsx`
- [ ] T129 [P] [US3] Write wishlist merge, order history/detail/tracking, and ownership state tests in `tests/component/account/customer-commerce.test.tsx`
- [ ] T130 [P] [US3] Write review eligibility, moderation status, duplicate, and accessible form tests in `tests/component/account/reviews.test.tsx`
- [ ] T131 [US3] Build fixture-backed profile, address, wishlist, orders, tracking, and review pages in `src/app/(account)/account/`
- [ ] T132 [P] [US3] Write Address, Wishlist, WishlistItem, Review, and moderation-event migration/ownership tests in `tests/integration/db/customer-schema.test.ts`
- [ ] T133 [P] [US3] Write cart/wishlist set-union, order ownership, tracking transition, and one-review-per-item tests in `tests/integration/customers/customer-journeys.test.ts`
- [ ] T134 [US3] Define Address, Wishlist, WishlistItem, Review, and ReviewModerationEvent models and indexes in `prisma/schema.prisma` and `prisma/migrations/005_customer_self_service/migration.sql`
- [ ] T135 [US3] Implement customer profile/address ownership, default-address transaction, wishlist merge, and privacy-safe DTOs in `src/modules/customers/`
- [ ] T136 [US3] Implement customer-owned order/tracking queries and signed guest-order proof in `src/modules/orders/customer-query.ts`
- [ ] T137 [US3] Implement verified-purchase review submission and permission-checked moderation event workflow in `src/modules/reviews/`
- [ ] T138 [US3] Replace account fixtures with secure Server Actions and Server Component queries in `src/app/(account)/account/`
- [ ] T139 [US3] Add Playwright profile, address, wishlist/cart merge, owned order/tracking, review, IDOR, and accessibility coverage in `tests/e2e/account/customer-self-service.spec.ts`

---

## Phase 9: User Story 7 — Monitor Store Performance (Priority: P2)

**Goal**: Authorised administrators view and export accurate, accessible operational and financial metrics.

**Independent Test**: A date-filtered dashboard and CSV reconcile exactly to a golden order/payment/refund/
inventory dataset and all chart meaning is available through keyboard-accessible tables.

- [ ] T140 [P] [US7] Write KPI card, date/currency/timezone filter, loading/zero/error, and comparison tests in `tests/component/admin/dashboard-kpis.test.tsx`
- [ ] T141 [P] [US7] Write accessible chart title/description, non-colour legend, reduced-motion, keyboard, and equivalent-table tests in `tests/component/admin/analytics-charts.test.tsx`
- [ ] T142 [P] [US7] Write CSV filter, progress, expiry, safe-cell, permission, and download-state tests in `tests/component/admin/report-export.test.tsx`
- [ ] T143 [US7] Build fixture-backed dashboard KPIs, revenue/order/customer trends, payment status, bestsellers, category, inventory, and recent activity in `src/app/(admin)/admin/page.tsx`
- [ ] T144 [US7] Build fixture-backed report builder and export history in `src/app/(admin)/admin/reports/page.tsx`
- [ ] T145 [P] [US7] Write MetricDefinition, MetricAggregate, ReportExport, timezone/watermark, and queue constraint tests in `tests/integration/db/analytics-schema.test.ts`
- [ ] T146 [P] [US7] Write golden-dataset exact revenue/AOV/refund/category/bestseller/customer/inventory aggregation tests in `tests/integration/analytics/metric-accuracy.test.ts`
- [ ] T147 [US7] Define MetricDefinition, MetricAggregate, and ReportExport models and indexes in `prisma/schema.prisma` and `prisma/migrations/006_analytics_reports/migration.sql`
- [ ] T148 [P] [US7] Write consent-aware discovery, search, filter, product-view, cart, checkout, and purchase analytics contract tests in `tests/integration/analytics/journey-events.test.ts`
- [ ] T149 [US7] Define minimized AnalyticsEvent fields, consent classification, retention, dedupe, and indexes in `prisma/schema.prisma` and `prisma/migrations/006_analytics_reports/migration.sql`
- [ ] T150 [US7] Instrument governed storefront and commerce events through server-safe analytics boundaries in `src/modules/analytics/events.ts` and `src/components/analytics/storefront-events.tsx`
- [ ] T151 [US7] Implement versioned metric registry, source queries, scheduled aggregate rebuild, and watermark recovery in `src/modules/analytics/`
- [ ] T152 [US7] Implement permission-checked bounded CSV generation, formula neutralization, object-storage artifact, expiry, and audit in `src/modules/reports/` and `src/app/api/admin/reports/[report]/route.ts`
- [ ] T153 [US7] Replace analytics/report fixtures with accessible Server Component queries and polling/download contracts in `src/app/(admin)/admin/page.tsx` and `src/app/(admin)/admin/reports/page.tsx`
- [ ] T154 [US7] Add Playwright dashboard filters, zero states, accessible table alternatives, exact export, permission, and audit coverage in `tests/e2e/admin/analytics-reports.spec.ts`

---

## Phase 10: User Story 8 — Engage, Enquire, and Get Support (Priority: P3)

**Goal**: Visitors subscribe with consent, access current policies/support, and submit traceable bulk enquiries.

**Independent Test**: A school submits a bulk enquiry and receives a reference; an admin triages it; newsletter
consent/unsubscribe is provable and duplicate subscriptions do not occur.

- [ ] T155 [P] [US8] Write bulk-enquiry form, acknowledgement, status, validation, and responsive tests in `tests/component/storefront/bulk-enquiry.test.tsx`
- [ ] T156 [P] [US8] Write newsletter explicit-consent, duplicate, unsubscribe, suppression, and accessible error tests in `tests/component/storefront/newsletter.test.tsx`
- [ ] T157 [P] [US8] Write shipping, returns, support, privacy, terms, and accessibility content freshness/navigation tests in `tests/component/storefront/policy-content.test.tsx`
- [ ] T158 [US8] Build fixture-backed bulk-order, newsletter, support, shipping, returns, privacy, terms, and accessibility experiences in `src/app/(store)/bulk-orders/page.tsx`, `src/app/(store)/[contentSlug]/page.tsx`, and `src/components/storefront/engagement/`
- [ ] T159 [US8] Build fixture-backed admin bulk-enquiry queue, assignment, detail, and status controls in `src/app/(admin)/admin/bulk-orders/page.tsx`
- [ ] T160 [P] [US8] Write BulkOrderEnquiry, item/event, NewsletterSubscription, Notification, consent, suppression, and queue migration tests in `tests/integration/db/engagement-schema.test.ts`
- [ ] T161 [P] [US8] Write acknowledgement, assignment, duplicate subscription, unsubscribe, notification retry, and privacy tests in `tests/integration/engagement/engagement-flows.test.ts`
- [ ] T162 [US8] Define bulk enquiry, event, newsletter, notification, and consent fields/indexes in `prisma/schema.prisma` and `prisma/migrations/007_engagement_notifications/migration.sql`
- [ ] T163 [US8] Implement bulk-enquiry submission/reference, assignment/status events, ownership, audit, and notification outbox in `src/modules/enquiries/`
- [ ] T164 [US8] Implement explicit newsletter consent, duplicate-safe subscription, unsubscribe/suppression proof, and marketing separation in `src/modules/notifications/newsletter-service.ts`
- [ ] T165 [US8] Implement idempotent notification templates, worker retry/backoff, provider adapter, and dead-letter alerting in `src/modules/notifications/` and `src/server/jobs/send-notifications.ts`
- [ ] T166 [US8] Implement and acceptance-test the notification-purpose matrix for receipts, payment failures, fulfilment, cancellation, refunds, account recovery, bulk enquiries, and inventory alerts in `src/modules/notifications/templates/` and `tests/integration/notifications/purpose-matrix.test.ts`
- [ ] T167 [US8] Replace engagement fixtures with Server Actions and governed versioned content services in `src/app/(store)/bulk-orders/actions.ts`, `src/app/(store)/newsletter-actions.ts`, and `src/app/(admin)/admin/bulk-orders/actions.ts`
- [ ] T168 [US8] Add Playwright bulk enquiry, admin triage, newsletter consent/unsubscribe, policy navigation, retry, and accessibility coverage in `tests/e2e/storefront/engagement.spec.ts`

---

## Phase 11: Polish and Cross-Cutting Release Gates

**Purpose**: Complete security, resilience, performance, retention, deployment, and release evidence across stories.

- [ ] T169 [P] Complete OWASP threat model covering auth, IDOR, checkout, Paystack, refunds, uploads, exports, admin, audit, and retention in `specs/001-learning-store-platform/security/threat-model.md`
- [ ] T170 Implement same-origin/CSRF validation, CORS deny-by-default, redirect allowlists, strict Zod limits, and safe error mapping in `src/server/security/`
- [ ] T171 Implement distributed rate limits for auth, search, checkout, admin mutations, and exports with high-ceiling signed-webhook abuse protection in `src/server/rate-limit/`
- [ ] T172 Configure report-only then enforced CSP, HSTS, frame/object/base/form, nosniff, referrer, and permissions policies in `next.config.ts` and `src/proxy.ts`
- [ ] T173 [P] Add dependency, secret, SAST, authorization, CSRF, XSS, SQL/query, JSON-LD, CSV, upload, and webhook security tests in `tests/security/`
- [ ] T174 [P] Add keyboard, screen-reader, axe, zoom/reflow, contrast, reduced-motion, target-size, and chart-alternative release tests in `tests/accessibility/`
- [ ] T175 Implement legal holds, 30-day ephemeral, 90-day operational-PII, seven-year financial/audit, seven-day export, media cleanup, anonymization, and retention evidence jobs in `src/modules/compliance/retention-service.ts` and `scripts/retention.ts`
- [ ] T176 [P] Add retention, anonymization, legal-hold, append-only history, and media-reference cleanup tests in `tests/integration/compliance/retention.test.ts`
- [ ] T177 Implement worker scheduling, skip-locked outbox claims, bounded retries, dead-letter handling, graceful shutdown, and job health metrics in `scripts/worker.ts` and `src/server/jobs/worker.ts`
- [ ] T178 [P] Add Paystack/media/email/cache/worker interruption, timeout, retry, duplicate, and recovery tests in `tests/resilience/`
- [ ] T179 Tune PostgreSQL query plans and indexes for catalogue, admin lists, queues, reconciliation, and aggregates in `prisma/migrations/008_performance_tuning/migration.sql`
- [ ] T180 Optimize cache profiles/tags, Suspense streaming, client boundaries, responsive media, LCP preload, and bundle usage in `src/app/`, `src/components/`, and `src/server/cache/`
- [ ] T181 [P] Add production-mode Lighthouse, Core Web Vitals, search, checkout, webhook, admin-list, load, and soak budgets in `tests/performance/`
- [ ] T182 [P] Validate metadata, canonical URLs, sanitized structured data, sitemap partitioning, robots, redirects, and private noindex rules in `tests/seo/`
- [ ] T183 Configure encrypted PostgreSQL PITR, media versioning, backup retention, and automated restore tests proving RPO <=5 minutes and critical-service RTO <=60 minutes in `infra/backup/` and `scripts/restore-smoke-test.ts`
- [ ] T184 Configure standalone container, worker deployment, migration release job, health probes, secret injection, and canary/blue-green rollback in `Dockerfile`, `infra/deploy/`, and `.github/workflows/deploy.yml`
- [ ] T185 Configure dashboards and alerts for CWV, errors, DB saturation, auth denials, webhook backlog/signatures, stuck/mismatched payments, refund age, inventory, media, notification DLQ, and retention in `infra/observability/`
- [ ] T186 [P] Write deployment, migration/rollback, incident, Paystack outage, reconciliation, key rotation, audit export, retention, and restore runbooks in `docs/runbooks/`
- [ ] T187 Run the full quickstart and record CI, E2E, browser, accessibility, security, SEO, performance, reconciliation, backup/restore, and rollback evidence in `specs/001-learning-store-platform/evidence/release-readiness.md`
- [ ] T188 Run moderated representative-user discovery and checkout studies with documented participant mix, sample size, task timing, success rate, trust rating, and dark-pattern review in `specs/001-learning-store-platform/evidence/usability-study.md`
- [ ] T189 Generate and review the publication content-completeness sample report for SC-012 in `specs/001-learning-store-platform/evidence/content-completeness.md`
- [ ] T190 Remove all production fixture imports and verify production routes use server DTO boundaries in `src/lib/fixtures/` and `tests/architecture/no-production-fixtures.test.ts`

---

## Dependencies and Execution Order

### Phase Dependencies

- **Phase 1 Setup**: no dependencies.
- **Phase 2 Frontend Foundation**: depends on Phase 1 and blocks user-story UI.
- **US1 (Phase 4)**: depends on Phase 2; first frontend MVP and catalogue foundation.
- **US2 (Phase 5)**: depends on US1 product/price data and Phase 2; supplies commerce/order/payment foundation.
- **US4 (Phase 6)**: depends on US1 schema/UI and Phase 2; can begin its UI while US2 backend proceeds.
- **US5 (Phase 7)**: depends on US2 payment/order foundation and definitive authorization from US6 before release.
- **US6 (Phase 3)**: depends on shared database foundation; its tests and final retrofit block any admin release.
- **US3 (Phase 8)**: depends on US2 orders and US6 identity; UI may start after Phase 2.
- **US7 (Phase 9)**: depends on US2/US5 financial facts, US4 inventory, and US6 authorization.
- **US8 (Phase 10)**: depends on Phase 2, content foundation from US1, and US6 administration.
- **Polish (Phase 11)**: depends on all stories selected for release.

### User Story Dependency Graph

```text
Setup -> Frontend Foundation -> US1 Discovery
                              ├-> US4 Catalogue Admin -> US7 Analytics
                              ├-> US2 Checkout -> US5 Finance -> US7 Analytics
                              │               └-> US3 Account
                              └-> US8 Engagement
Database Foundation ----------> US6 Authorization/Audit --------> all admin release gates
All selected stories --------------------------------------------> Polish/Release
```

### Within Each User Story

1. Write frontend/component acceptance tests.
2. Build the typed fixture-backed interface first.
3. Write database/domain/contract tests.
4. Add models and reviewed migrations.
5. Implement server-only repositories/services and external adapters.
6. Replace fixtures through stable DTO/contract boundaries.
7. Run integration, E2E, accessibility, security, and story checkpoint validation.

## Parallel Opportunities

- Phase 1 tasks marked `[P]` use separate configuration/testing/observability files.
- Phase 2 primitive, composite, chart, media, and state components can run in parallel after tokens are stable.
- Within every story, component tests for separate screen families can run in parallel.
- US4 interface work can proceed alongside US2 commerce backend after the shared design system and US1 DTOs exist.
- US6 schema/security work should begin alongside early P1 frontend work so authorization is ready before admin integration.
- US8 engagement and US3 account frontend work can run in parallel with P1 backend work using typed fixtures.
- Security, accessibility, resilience, SEO, runbook, and performance test authoring can run in parallel once contracts stabilize.

### Parallel Example: Frontend MVP

```text
Task T048: Landing/category/catalogue component tests
Task T049: Search/filter/sort interaction tests
Task T050: Product detail/media component tests
```

### Parallel Example: Commerce Integration

```text
Task T074: Commerce database constraint tests
Task T075: Pricing property tests
Task T076: Checkout concurrency tests
Task T077: Paystack contract/webhook tests
```

## Implementation Strategy

### Frontend-First MVP

1. Complete Setup and Frontend Foundation.
2. Complete US1 fixture-backed landing, catalogue, category, search/filter, and product-detail experience.
3. Validate mobile usability, accessibility, and content hierarchy before binding PostgreSQL.
4. Complete US1 server catalogue integration and remove its fixtures.
5. Add US2 cart/checkout frontend, then transactional/Paystack integration.

### Incremental Delivery

1. **Browse MVP**: US1 with real catalogue/search/SEO.
2. **Commerce MVP**: US2 plus US4 minimum catalogue/inventory administration and US6 security gates.
3. **Operational MVP**: US5 order/payment/refund operations and protected audit.
4. **Customer release**: US3 self-service.
5. **Insight and engagement**: US7 analytics/reports and US8 enquiries/newsletter/support.
6. **Production release**: all Phase 11 gates and evidence.

### Suggested First Implementation Slice

Start with **T001–T067**. This yields the accessible design system and an independently testable real-data
product discovery experience before cart, payment, and administrative complexity is introduced.

## Notes

- Do not call internal Route Handlers from Server Components; call server-only services directly.
- Every Server Action and Route Handler independently validates Zod input, session, permission/ownership,
  rate limit, idempotency, and safe output.
- Async Next.js 16 `params`, `searchParams`, `cookies()`, and `headers()` must be awaited.
- No production task may weaken WCAG 2.2 AA, payment correctness, audit protection, or transparent commerce.
- Commit after each task or cohesive task group and attach checkpoint evidence before advancing phases.

