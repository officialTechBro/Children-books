# Quickstart and Validation Guide

This guide defines the expected development and release validation flow. Commands become runnable after the
implementation tasks add their scripts and dependencies.

## Prerequisites

- Supported Node.js LTS and project package manager
- PostgreSQL development/test instances with permission to create isolated schemas
- Paystack test account and test secret/public keys
- Media-provider test account with signed-upload support
- Test email/notification sink and managed rate-limit/cache test instance
- Environment file created from `.env.example`; no live keys in local or CI fixtures

## Local Setup

```powershell
npm ci
npm run env:check
npm run db:migrate
npm run db:seed
npm run dev
```

Expected: the storefront starts, readiness is healthy, seeded public products appear, admin routes redirect
without a valid session, and no secret is exposed in browser assets or logs.

## Static and Production-Build Validation

```powershell
npm run lint
npm run typecheck
npm run test:unit
npm run build
npm run start
```

The production build must use Next.js 16 conventions, include no unresolved environment values, and start with
the documented security headers. Validate the production server rather than relying only on development mode.

## Database Validation

```powershell
npm run db:migrate:test
npm run test:db
npm run test:migrations
npm run test:concurrency
```

Prove checks, partial/expression indexes, search vectors, append-only triggers, permissions, rollback/forward
migration, one-capture/order, no-negative-stock, coupon caps, refund ceilings, last-super-admin protection, and
retention/legal-hold behavior against PostgreSQL.

## Contract and Integration Validation

```powershell
npm run test:contract
npm run test:paystack
npm run test:media
npm run test:permissions
```

Use redacted Paystack fixtures with valid/invalid signatures, duplicate/out-of-order events, amount/currency/
reference mismatch, pending/failed/cancelled states, provider timeout, partial/full refunds and reconciliation.
Media tests cover signature expiry, invalid type/size, provider mismatch, scanning, accessible metadata, reorder,
deferred deletion and retries. See [HTTP contracts](./contracts/http-api.md).

## End-to-End Critical Journeys

```powershell
npm run test:e2e
npm run test:a11y
```

Required scenarios:

1. Admin creates a draft product, uploads and reorders accessible media, adjusts stock, publishes, archives,
   restores, and observes complete audit history.
2. Guest searches/filters by age and objective, views governed product facts, adds to cart, checks out, and
   completes Paystack test payment exactly once despite refresh/duplicate webhook.
3. Customer registers, merges cart/wishlist without loss, manages address, views owned order/tracking and submits
   one eligible review.
4. Authorised admin processes order states and a partial/full refund; unauthorized roles cannot access or change
   finance, roles, audit, permanent deletion or other customers' records.
5. Finance user reconciles order/payment/refund and exports an accessible, safe CSV matching the dashboard.
6. School buyer submits a bulk enquiry and receives a reference; admin triages it with notifications and audit.

Run Chromium, Firefox and WebKit. Complete discovery, cart, checkout, recovery, and admin financial actions by
keyboard and representative screen reader. Automated axe findings cannot substitute for manual checks.

## SEO and Performance Validation

```powershell
npm run test:seo
npm run test:lighthouse
npm run test:load
```

Validate unique metadata/canonicals, sanitized Product/Offer/Breadcrumb JSON-LD, sitemap/robots, draft/private/
admin noindex, image sizes/formats and cache invalidation. At p75 mobile/desktop require LCP <=2.5 s, INP <=200
ms and CLS <=0.1; search/filter p95 <=2 s at launch load; checkout transition p99 <=3 s excluding Paystack.

## Security and Resilience Validation

```powershell
npm run test:security
npm run test:resilience
npm run audit:dependencies
npm run restore:smoke
```

Test CSRF/origin checks, XSS/JSON-LD/CSV injection, SQL/query allowlists, IDOR/RBAC, session rotation/revocation,
rate limits, upload abuse, webhook HMAC/timing-safe comparison, log redaction, CSP and security headers. Interrupt
Paystack, media, email, cache and worker dependencies; state must remain correct, idempotent and recoverable.
Restore a recent database backup and verify protected media/versioning under the agreed RPO/RTO.

## Release Gate

Release only when all automated suites pass, manual accessibility/security evidence is attached, migration and
rollback are rehearsed, Paystack test reconciliation has zero unexplained variance, CWV/SEO budgets pass,
backup restore succeeds, alert routes are exercised, and owners approve the deployment/post-launch runbook.
