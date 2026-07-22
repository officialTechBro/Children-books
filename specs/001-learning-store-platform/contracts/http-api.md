# HTTP Boundary Contracts

All request/response bodies are JSON unless noted. Browser cookie-authenticated mutation routes require valid
session, permission/ownership, same-origin and CSRF evidence. Server Actions apply equivalent checks but are not
duplicated here. Errors use `{ "error": { "code", "message", "fieldErrors?", "requestId" } }`; messages never
leak secrets, account existence, provider internals, or unauthorized record existence.

## Paystack Checkout

### `POST /api/checkout/paystack/initialize`

Headers: `Idempotency-Key` required. Body: `{ cartId, addressId?, guestAddress?, shippingMethodId, couponCode? }`.
Server ignores client prices and derives all monetary facts. Returns `201`:
`{ orderId, orderNumber, paymentId, reference, authorizationUrl, accessCode, expiresAt }`.

Errors: `401/403`, `409 CART_CHANGED|PRICE_CHANGED|OUT_OF_STOCK|COUPON_CHANGED`, `422 VALIDATION_ERROR`,
`429 RATE_LIMITED`, `502 PAYMENT_PROVIDER_UNAVAILABLE`. Repeating the same key/payload returns the same outcome;
same key with different payload returns `409 IDEMPOTENCY_CONFLICT`.

### `GET /api/payments/paystack/verify?reference=<reference>`

Requires order ownership or signed short-lived callback state. Server verifies with Paystack. Returns
`{ orderId, orderNumber, paymentStatus, orderStatus, supportReference }`; it never returns gateway secrets or raw
responses. Verification mismatch returns a safe pending/review state and raises an operational alert.

### `POST /api/webhooks/paystack`

Raw Paystack body plus `x-paystack-signature`. No cookie/CSRF. Validate HMAC-SHA512 on exact bytes before parsing.
Returns `200 { accepted: true, duplicate: boolean }` after durable inbox persistence; `400` malformed, `401`
invalid signature. Duplicate events are a successful no-op. Processing is idempotent and asynchronous.

## Refunds

### `POST /api/admin/orders/{orderId}/refunds`

Requires `refunds:create`, recent/step-up authentication, and `Idempotency-Key`. Body:
`{ amountMinor, reason, customerNote?, approvalReference? }`. Returns `202 { refundId, internalReference, status }`.
Errors include `409 REFUND_LIMIT|REFUND_ALREADY_PENDING`, `422 POLICY_OR_AMOUNT`, `503 PROVIDER_UNAVAILABLE`.

### `GET /api/admin/refunds/{refundId}`

Requires permitted financial access. Returns minimized order/payment/refund state, amounts, references, actors,
timestamps, and events. No card or raw provider data.

## Media

### `POST /api/admin/media/signature`

Requires `products:media`. Body: `{ productId, resourceType, fileName, size, mimeType, checksum? }`. Validates
product/version, role, count/type/size, then returns short-lived provider signature, timestamp, cloud/preset/folder
allowlist and expiry. Never returns API secret.

### `POST /api/admin/media/complete`

Requires `products:media`. Body: `{ productId, providerAssetId, version, secureUrl, resourceType }`. Server fetches
provider facts and ignores unverified client metadata. Returns `202 { mediaId, status: "SCANNING" }`.

### `PATCH /api/admin/products/{productId}/media-order`

Requires `products:media`; body `{ version, items: [{ mediaId, position, isPrimary }] }`. Transactionally validates
complete unique active ordering and one primary image. Returns updated version/order or `409 VERSION_CONFLICT`.

### `DELETE /api/admin/media/{mediaId}`

Requires permission and idempotency key. Marks deletion pending, validates publication/reference requirements,
queues provider deletion, returns `202`. Repeat is safe.

## Reports

### `POST /api/admin/reports/{reportKey}`

Requires `reports:export`, step-up for financial detail, CSRF, and rate limit. Body contains bounded date range,
timezone, currency and documented filters. Returns `202 { exportId, status }`.

### `GET /api/admin/reports/exports/{exportId}`

Returns status and, when ready, a short-lived signed URL. Ownership/permission is rechecked at every access.
CSV begins with safe UTF-8 headers, neutralizes formula-leading cells, uses documented currency/timezone, and
contains only allowlisted fields.

## Health

`GET /api/health/live` proves process liveness without dependency/secret detail. `GET /api/health/ready` checks
required database and worker coordination dependencies under a tight timeout and returns only safe status codes.

## Pagination and Filtering

List contracts use `{ items, pageInfo: { nextCursor?, previousCursor?, hasNext } }`. Cursor encodes stable sort
key and ID and is validated/signed. Page size defaults to 24 storefront/50 admin and caps at 100. Unknown sort,
filter, field, or cursor is rejected rather than interpolated into queries.
