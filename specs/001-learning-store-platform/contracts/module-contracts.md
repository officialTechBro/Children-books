# Internal Module Contracts

These are server-only TypeScript boundaries. UI receives explicit DTOs; no page/component imports Prisma types
or repositories. All commands accept an `ActorContext` containing verified user/session, permission evidence,
request ID and safe audit context.

## Common Primitives

- `Money { amountMinor: bigint; currency: string }`; arithmetic requires matching currency.
- `PageRequest { cursor?; limit; sort; filters }` and `Page<T>`; module allowlists valid filters/sorts.
- `DomainError`: validation, unauthenticated, forbidden, not-found, conflict, rate-limited, dependency,
  invariant, internal. Unauthorized resources normally map to not-found to resist enumeration.
- `Idempotency { key; payloadHash }`; a key cannot be reused with a different command.

## Authorization

- `requireUser() -> UserContext`
- `requirePermission(user, permission, resource?)`
- `requireOwnership(user, ownerId)`
- `requireRecentAuthentication(user, maxAge)`

Every public application service calls the appropriate function; caller-side UI checks never substitute.

## Catalogue and Inventory

- `CatalogueQuery.searchPublished(criteria) -> Page<ProductCardDTO>`
- `CatalogueQuery.getPublishedBySlug(slug) -> ProductDetailDTO`
- `ProductService.saveDraft(command, actor) -> ProductAdminDTO`
- `ProductService.publish(productId, expectedVersion, actor)` validates content/media/taxonomy/price.
- `InventoryService.adjust(productId, delta, reason, idempotency, actor)` writes balance, movement, audit.
- `InventoryService.reserveMany(lines, source, expiresAt, tx)` locks product IDs in sorted order.

## Checkout and Orders

- `CheckoutService.createOrder(command, idempotency, actorOrGuest) -> CheckoutResult` recalculates all facts,
  creates snapshots and reservations, and never calls Paystack inside its DB transaction.
- `OrderService.transition(orderId, expectedVersion, target, reason, actor)` uses declared transition map.
- `OrderQuery.forCustomer(orderNumber, customerOrGuestProof)` returns a minimal owned DTO.

## Payment Gateway

```text
PaymentGateway.initialize(paymentSnapshot) -> authorization URL/access code/reference
PaymentGateway.verify(reference) -> normalized provider transaction
PaymentGateway.requestRefund(reference, amount, reason) -> normalized queued refund
PaymentGateway.getRefund(providerRefundId) -> normalized refund status
PaymentGateway.verifyWebhook(rawBody, signature) -> verified normalized event
```

The Paystack adapter maps provider statuses to domain states without downgrading terminal success. Payment
application service independently verifies reference, amount and currency and owns all DB transitions.

## Media Store

`createSignedUpload(intent)`, `inspectAsset(providerAssetId)`, `deleteAsset(providerAssetId)`, and
`buildDeliveryUrl(asset,width,format)`. Provider facts are untrusted until server inspection. Only READY assets
may enter published DTOs.

## Notifications and Outbox

Domain transactions call `Outbox.enqueue(topic, aggregate, minimizedPayload, idempotencyKey, tx)`. Worker claims
with skip-locked semantics and invokes `Notifier.send`. A provider acknowledgement does not determine commerce
correctness. Templates are versioned, purpose-specific and prohibit sensitive values.

## Audit

`AuditWriter.append({ actor, action, entity, result, before, after, reason }, tx)` redacts through an action-
specific allowlist. It is called in the same transaction as material changes. Audit query/export access writes
a separate audit entry after the result is produced.

## Analytics

`MetricRegistry` owns versioned definitions. `AggregateService.rebuild(definition, range, watermark)` is
idempotent. Dashboard query always returns metric definition/version, currency, timezone, range and source
watermark alongside values. CSV export consumes the same query contract as visible tables/charts.
