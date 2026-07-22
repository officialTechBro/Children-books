# Data Model: Little Minds Learning Store Platform

## Conventions and Database Guarantees

- PostgreSQL UUID primary keys; `createdAt` and `updatedAt` are `timestamptz`; recoverable business
  records additionally use nullable `deletedAt`.
- Money is integer minor units (`BigInt` where appropriate) plus three-character ISO currency. No
  floating-point money. SQL checks enforce non-negative values and arithmetic invariants.
- Prisma migrations define normal schema; reviewed SQL in migrations adds case-insensitive expression
  indexes, partial unique indexes, check constraints, search vectors/GIN and trigram indexes, BRIN audit
  indexes, append-only triggers, and restricted database grants. Production never uses `prisma db push`.
- All foreign keys are indexed. Financial/order/audit history uses `RESTRICT`; only ephemeral owned children
  such as cart items may cascade. Immutable commercial facts are snapshotted, not read from mutable entities.
- Every controlled aggregate has an integer `version` for optimistic concurrency. Critical inventory,
  coupon, payment, refund, and role operations use deterministic row locks in short transactions.

## Identity and Authorization

### User

`id`, `email`, `phone`, `name`, `status` (`PENDING|ACTIVE|SUSPENDED|ANONYMIZED`), `emailVerifiedAt`,
`marketingConsent`, `lastLoginAt`, timestamps, `deletedAt`. Lowercase email/normalized phone have partial
unique indexes for active non-anonymized users. Children have no accounts.

### Auth Tables

Auth-library-owned `Account`, `Session`, and `VerificationToken`. Sessions are database-backed, revocable,
expire explicitly, and contain no authorization snapshot treated as authoritative.

### Role / Permission / RolePermission / UserRole

`Role.key` and `Permission.key` are unique. Join rows are explicit and timestamped. `UserRole` records
grantor, granted time, revocation time, and has one active grant per `(user,role)` via partial unique index.
Seed `CUSTOMER`, `ADMIN`, `SUPER_ADMIN`; permissions remain atomic. Service transaction plus database guard
prevents self-escalation and removal of the final active super administrator.

### Address

User-owned labelled address with recipient, phone, address lines, locality, region, postcode, country,
`isDefault`, timestamps, `deletedAt`. One active default per user via partial unique index. Orders copy facts
to `OrderAddress`; they never depend on later address edits.

## Catalogue, Content, and Media

### Product

Fields: `sku`, `slug`, `name`, `productType`, short/full descriptions, standard/sale price minor units,
currency, lifecycle (`DRAFT|PUBLISHED|ARCHIVED`), availability display policy, low-stock threshold, age and
safety summary, educational benefits, specifications, claim owner/source, approval/publish/archive times,
SEO title/description/canonical slug, version, timestamps, `deletedAt`.

Constraints: case-insensitive unique SKU; unique active slug; standard price >0; sale price null or >0 and
< standard; lifecycle/timestamp consistency. Published product requires governed content, at least one READY
accessible image, taxonomy/age/learning associations, and valid price. Order references prohibit hard deletion.

### Category / ProductCategory

Category has parent, unique active slug, name, description, SEO, sort order, status, timestamps, soft delete.
No self/circular ancestry. Explicit join supports ordering and `isPrimary`; partial unique index permits one
active primary category/product.

### AgeGroup / LearningObjective

Age group has unique key, label, minimum/maximum months with `min <= max`. Learning objective has unique slug,
description, claim owner/source, review state/dates. Explicit `ProductAgeGroup` and
`ProductLearningObjective` joins have composite unique keys.

### ProductMedia

`productId`, provider, provider asset ID, secure delivery URL/transformation key, kind, MIME, dimensions,
duration, bytes, checksum, alt text/caption/transcript, sort order, status
(`PENDING|SCANNING|READY|REJECTED|DELETED`), primary flag, uploader, timestamps, soft delete. Unique provider
asset, active `(product,sortOrder)`, and one active primary image/product. No media binary in PostgreSQL.

### ContentPage / ContentRevision / HomepagePlacement

Versioned content has slug, lifecycle, owner, approver, review date, SEO, and immutable revisions/blocks.
Homepage placements reference approved product/category/content, schedule, order, and sponsorship label.
Published content is never invisibly overwritten.

## Inventory

### InventoryBalance

One row/product: `onHand`, `reserved`, `version`, `updatedAt`; checks enforce `onHand >= 0`, `reserved >= 0`,
`reserved <= onHand`; available is `onHand-reserved`.

### InventoryMovement

Append-only ledger: product, kind (`RECEIPT|ADJUSTMENT|RESERVE|RELEASE|SALE|RETURN`), deltas, resulting balances,
source type/ID, reason, actor, idempotency key, time. Source/idempotency uniqueness and append-only trigger.

### InventoryReservation

Cart/order source, product, quantity, state (`ACTIVE|CONSUMED|RELEASED|EXPIRED`), expiry, idempotency key,
timestamps. Index `(state,expiresAt)` powers cleanup. State service always creates matching movement.

## Shopping, Promotions, and Orders

### Cart / CartItem

Cart has either `userId` or hashed guest token (XOR check), status, currency, expiry, version, timestamps.
Partial unique index permits one active cart per user/token. Item has product, positive quantity, last-seen
unit price and timestamps; unique `(cart,product)`. Checkout always reprices.

### Wishlist / WishlistItem

Wishlist owner follows user-or-guest-token XOR. Unique `(wishlist,product)`. Sign-in merge uses set union,
never additive quantity semantics.

### Coupon / CouponRedemption

Coupon has case-insensitive unique code, type, value, currency, minimum spend, maximum benefit, product/category
scope, total/per-customer limits, active window/status and soft delete. SQL checks validate percentage/ranges/
dates. Redemption links order and user/guest fingerprint, discount and reservation/final state; unique
`(coupon,order)`. Usage limits are locked during checkout.

### CheckoutAttempt

Cart, unique idempotency key, state, minimized pricing snapshot, expiry and timestamps. Repeated submissions
return the same durable outcome.

### Order / OrderAddress / OrderItem

Order has unique human order number, customer or guest contact, lifecycle, separate payment/fulfilment states,
currency, subtotal/discount/shipping/tax/total minor amounts, coupon totals, unique checkout idempotency key,
placed/paid/cancelled times, version and retention hold. Arithmetic check:
`total = subtotal - discount + shipping + tax` and all amounts non-negative.

OrderAddress and OrderItem are immutable snapshots. Item stores product reference where lawful plus SKU, name,
category/age/learning/safety snapshot, list/unit/discount/tax/line amounts and positive quantity. Order and item
commercial facts cannot be edited after placement.

### OrderStatusEvent

Append-only from/to lifecycle, actor, reason, timestamp. Transition map:
`PENDING_PAYMENT -> PAID -> PROCESSING -> FULFILLED -> COMPLETED`; cancellation is allowed only under policy.
Shipment and delivery are append-only fulfilment events with carrier/reference/time rather than competing
order lifecycle states. Payment and refund states remain distinct from order and fulfilment state.

## Payments, Refunds, and Provider Events

### Payment / PaymentEvent

Payment has order, gateway `PAYSTACK`, unique internal reference, unique nullable provider reference, attempt
number, amount/currency, state (`PENDING|SUCCESSFUL|FAILED|CANCELLED|PARTIALLY_REFUNDED|REFUNDED`), initialization/
verification times, minimized provider codes/status, unique idempotency key. Multiple attempts/order are allowed;
partial unique index permits at most one successful capture/order. PaymentEvent is append-only.

Transitions never downgrade success: `PENDING -> SUCCESSFUL|FAILED|CANCELLED`; successful payment derives
partial/full-refund state from successful refund sums.

### WebhookEvent

Provider, stable external event ID or payload hash, type, signature result, processing state, attempts,
received/processed times, safe error code, redacted/minimized payload. Unique provider/event identity with
provider/payload-hash fallback; `(state,nextAttemptAt)` retry index. Raw signature is validated before processing.

### Refund / RefundEvent

Payment/order, unique internal reference, nullable unique provider refund ID, request/approver, positive amount,
reason, state (`REQUESTED|APPROVED|PROCESSING|SUCCEEDED|FAILED|CANCELLED`), idempotency key and timestamps. A locked
transaction enforces successful plus in-flight refunds <= captured amount. Events are append-only.

### Receipt

One/order, unique receipt number, issue time, document URL/checksum/version. Created exactly once from immutable
order/payment snapshots after authoritative success.

## Customer Operations

### Review / ReviewModerationEvent

Product, user, unique qualifying order item, rating 1–5, title/body, verified flag, moderation state, moderator,
reason/timestamps, soft delete. `(product,status,createdAt)` supports display/moderation. Original content is
retained; moderation changes are events.

### BulkOrderEnquiry / BulkEnquiryItem / BulkEnquiryEvent

Organisation/contact, consent provenance, requested items/quantities, deadline, notes, assignee, controlled status,
timestamps; communications and status changes are append-only events.

### NewsletterSubscription

Normalized unique email, state, consent/policy version/provenance and timestamps, unsubscribe/suppression reason.
Minimal suppression proof remains after unsubscribe.

### Notification

User or minimized recipient snapshot, channel, purpose, template key/version, related aggregate, delivery state,
unique idempotency key, attempt schedule and provider message ID. `(state,nextAttemptAt)` queue index.

## Audit, Jobs, Reports, and Analytics

### AuditLog

Append-only ID/time, actor/user/session and role snapshot, action, entity type/ID, result, redacted before/after,
request/correlation ID, truncated/hashed network and user-agent context, reason, optional previous/entry hash.
BRIN time and B-tree entity/actor indexes. Application DB role has INSERT/SELECT but no UPDATE/DELETE; trigger
rejects mutation. Audit views/exports create a separate post-query audit entry.

### OutboxEvent

Topic, aggregate type/ID, minimized payload, unique idempotency key, availability, attempts, processed time,
safe error. Written in the originating transaction; worker claims rows with skip-locked semantics.

### ReportExport

Requester, type, redacted filter set, status, short-lived artifact URL/checksum/expiry, timestamps. Access and
generation are audited; CSV content prevents formula execution.

### MetricDefinition / MetricAggregate

Versioned metric key/formula, owner, currency/timezone and consent classification. Aggregate contains bucket,
dimension JSON/hash, value/count, generation time and source watermark; unique definition/version/bucket/dimension.
Financial acceptance reconciles aggregates to orders/payments/refunds.

### LegalHold / RetentionRun / RetentionAction

Legal hold identifies protected entity/reason/expiry/release. Retention run/action records policy, counts, safe
hashes, result and errors without deleted PII.

## Critical Transactions

1. **Checkout**: lock cart, product balances and coupon counters in deterministic product order; reprice; validate;
   create order snapshots, pending payment, inventory/coupon reservations, audit and outbox; convert cart; commit
   before contacting Paystack.
2. **Payment success**: dedupe webhook; verify Paystack; lock payment/order/reservations; exact reference/amount/
   currency check; no-op if already successful; consume stock once; transition payment/order; finalize coupon;
   append movements/status/audit; create receipt/outbox; mark event processed in one transaction.
3. **Refund**: authorize and lock payment/refunds; reserve refundable amount/create processing refund; call provider
   outside transaction; webhook/poll transaction finalizes states, audit and notification. Restock is a separate
   explicit returns workflow.
4. **Admin changes**: product/content/inventory/RBAC mutation and revision/movement/audit commit together. External
   media state advances idempotently only after provider verification.

## Search, Indexes, and Pagination

- Generated product `tsvector` with GIN over name, SKU, descriptions, learning terms; trigram indexes for typo-
  tolerant name/SKU. Search only published/non-deleted products.
- Composite indexes align with lifecycle/publish time, category/price, order customer/status/time, payment/refund/
  webhook queues, low stock, review moderation and notification jobs.
- Keyset cursor is `(publishedAt,id)` or `(createdAt,id)` with filter/sort encoded and signed where exposed.
  Stable, bounded page navigation may use page numbers for public SEO requirements.

## Soft Deletion and Retention

- Soft-delete users, addresses, products, categories, coupons, reviews, and content; archive products first.
- Order/payment/refund/redemption, inventory movement, audit and status histories are immutable and restricted.
- Valid user erasure anonymizes identity/contact while retaining minimized lawful transaction snapshots.
- Default retention: guest carts/unlinked attempts/unverified accounts 30 days; PII operational logs 90 days;
  financial and admin/security audit seven years after completion/dispute; report exports seven days; provider
  payload only as long as reconciliation/fraud requires. Legal holds override expiry.
- Media cleanup requires no live/retained reference and a grace period. Every retention run produces evidence.

## Test Data

Use deterministic builders with fixed clocks/seeds and no production PII. Each test runs against migrated
PostgreSQL, not SQLite. Fixtures cover lifecycle/stock/media states, guest/user carts, coupon limits, all payment/
refund states, duplicate/out-of-order Paystack events, RBAC matrix, last-super-admin, retention/legal holds and
timezone boundaries. Concurrency tests prove single order/capture, no negative inventory, coupon caps and refund
ceilings. Migration tests assert SQL-only constraints/triggers/indexes; golden analytics data reconciles exactly.
