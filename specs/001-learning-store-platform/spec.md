# Feature Specification: Little Minds Learning Store Platform

**Feature Branch**: `001-learning-store-platform`

**Created**: 2026-07-22

**Status**: Draft

**Input**: Comprehensive mobile-first educational-products commerce platform brief supplied by the user.

## User Scenarios & Testing *(mandatory)*

### Personas

- **Parent or caregiver**: Needs trustworthy, age-appropriate products and a quick mobile purchase.
- **Teacher or daycare practitioner**: Needs products mapped to learning objectives and classroom use.
- **School or bulk buyer**: Needs larger quantities, documented enquiries, and dependable fulfilment.
- **Gift buyer**: Needs guidance without specialist educational knowledge or an account requirement.
- **Customer-support or fulfilment administrator**: Needs accurate orders, customers, inventory, and content.
- **Finance administrator**: Needs payment verification, refunds, reconciliation, and exportable records.
- **Super administrator**: Governs sensitive permissions, irreversible actions, and audit access.

### User Story 1 - Discover Suitable Learning Products (Priority: P1)

A shopper browses or searches the catalogue, narrows results by the child's needs, and compares
clear product information before deciding to buy.

**Why this priority**: Discovery and trust are prerequisites for every sale and directly serve the
store's educational mission.

**Independent Test**: A guest on a mobile device can find an in-stock product for a selected age
group and learning objective, understand its benefits and safety information, and add it to cart.

**Acceptance Scenarios**:

1. **Given** published products across multiple categories, **When** a shopper searches and combines
   category, age, price, availability, and learning-objective filters, **Then** matching results and
   the active criteria are shown and can be cleared individually or together.
2. **Given** a product result, **When** the shopper opens it, **Then** they see price, any genuine
   discount, stock status, recommended age, learning objectives, educational benefits,
   specifications, safety information, media, delivery guidance, and related products.
3. **Given** no matching results, **When** filters are applied, **Then** the shopper sees a helpful
   empty state with criteria-removal and category-browsing actions rather than a dead end.
4. **Given** an unpublished or archived product URL, **When** a shopper opens it, **Then** it cannot
   be purchased or indexed and the shopper receives a useful route back to available products.

---

### User Story 2 - Purchase Securely (Priority: P1)

A guest or registered customer manages a cart, supplies delivery details, applies a valid discount,
reviews the full cost, pays through an external gateway, and receives an accurate order result.

**Why this priority**: A trustworthy, correct checkout is the platform's central commercial outcome.

**Independent Test**: A guest can purchase an available product from cart through payment confirmation
without creating an account, with exactly one order and payment record created.

**Acceptance Scenarios**:

1. **Given** an available item in cart, **When** the shopper checks out, **Then** item totals,
   discounts, delivery charges, taxes where applicable, currency, and final payable amount are shown
   before irreversible submission.
2. **Given** a valid coupon, **When** it is applied, **Then** eligibility and discount are explained;
   invalid, expired, exhausted, or inapplicable coupons produce a clear non-destructive error.
3. **Given** payment is approved by the gateway, **When** verification completes, **Then** the order
   is confirmed once, stock is adjusted once, a receipt is available, and confirmation is sent.
4. **Given** the shopper refreshes, retries, returns late, or the gateway sends duplicate events,
   **When** payment is processed, **Then** no duplicate charge, order, stock adjustment, or receipt
   occurs and the authoritative payment state is displayed.
5. **Given** payment is pending, failed, or cancelled, **When** the shopper returns, **Then** the order
   remains consistent and the shopper sees an accurate status and safe recovery action.

---

### User Story 3 - Manage Account and Post-Purchase Needs (Priority: P2)

A customer registers optionally, signs in, maintains profile and addresses, uses a wishlist, views
orders and receipts, tracks fulfilment, and submits a verified product review.

**Why this priority**: Self-service encourages repeat purchases and reduces support effort without
making registration a checkout barrier.

**Independent Test**: A registered customer can save an address, retrieve a completed order, track
its current status, and submit one eligible review.

**Acceptance Scenarios**:

1. **Given** a customer account, **When** the customer updates profile or saved addresses, **Then**
   validation errors identify the affected fields and valid changes persist.
2. **Given** authenticated and guest shopping activity, **When** the customer signs in, **Then** cart
   and wishlist contents are reconciled without silently losing items or increasing quantities.
3. **Given** an order owned by the customer, **When** its status changes, **Then** the current status
   and non-sensitive history are visible and a relevant notification is sent.
4. **Given** a delivered product purchased by the customer, **When** they submit a valid review,
   **Then** it enters moderation with purchase verification and cannot be duplicated for that order item.

---

### User Story 4 - Maintain Catalogue and Inventory (Priority: P1)

An authorised administrator manages products, educational content, media, categories, age groups,
pricing, promotions, stock, homepage content, and publishing lifecycle with full accountability.

**Why this priority**: The storefront cannot remain accurate, trustworthy, or sellable without safe
catalogue and inventory operations.

**Independent Test**: An administrator can create a fully validated draft product, arrange its media,
publish it, adjust stock, archive it, and restore it while every material change is audited.

**Acceptance Scenarios**:

1. **Given** an authorised administrator, **When** a product is saved without publication-required
   fields, **Then** it remains a draft and the missing fields are identified.
2. **Given** a complete product with a unique SKU and at least one accessible image, **When** it is
   published, **Then** it becomes discoverable and purchasable according to stock status.
3. **Given** media uploads, **When** the administrator previews, reorders, replaces, or removes them,
   **Then** the pending arrangement is clear and invalid type, size, count, or unsafe content is rejected.
4. **Given** stock crosses configured thresholds, **When** inventory changes, **Then** low-stock or
   out-of-stock status and alerts update without allowing negative sellable inventory.
5. **Given** a product referenced by an order, **When** deletion is requested, **Then** historical
   order facts remain intact and permanent deletion is restricted to an authorised super administrator.

---

### User Story 5 - Operate Orders, Payments, and Refunds (Priority: P1)

Authorised staff search and manage orders and payment transactions, verify exceptions, issue permitted
refunds, reconcile records, and download reports without handling card details.

**Why this priority**: Financial correctness, fulfilment, and customer trust depend on controlled
payment and order operations.

**Independent Test**: A finance-authorised administrator can locate a transaction, compare it with
its order and gateway state, issue an eligible refund, and see matching immutable records.

**Acceptance Scenarios**:

1. **Given** payment records, **When** an authorised user searches or filters by customer, order,
   reference, status, gateway, verification, refund, or date, **Then** matching records and totals appear.
2. **Given** a payment/order mismatch, **When** reconciliation runs or an administrator inspects it,
   **Then** the discrepancy is flagged without silently overwriting either source of truth.
3. **Given** an eligible captured payment, **When** an authorised refund is confirmed, **Then** the
   amount cannot exceed the refundable balance and refund, payment, order, notification, and audit
   states remain linked.
4. **Given** a report request, **When** the permitted date range and filters are submitted, **Then**
   the download contains only authorised fields and records and its creation is audited.

---

### User Story 6 - Govern Access and Audit Activity (Priority: P1)

A super administrator assigns least-privilege roles, reviews protected audit history, and investigates
sensitive actions while ordinary administrators cannot change audit evidence or elevate themselves.

**Why this priority**: Privileged commerce and financial actions require enforceable separation of
duties and tamper-resistant accountability.

**Independent Test**: Role boundaries can be exercised for catalogue editing, refunds, role changes,
audit access, and permanent deletion, with allowed and denied attempts recorded.

**Acceptance Scenarios**:

1. **Given** an ordinary administrator, **When** they attempt a restricted refund, role change,
   audit access, or permanent deletion, **Then** access is denied without partial effect and logged.
2. **Given** a super administrator changes a role, **When** the change is confirmed, **Then** affected
   permissions are explicit, self-lockout and unapproved self-escalation are prevented, and the before
   and after values are audited.
3. **Given** an audit entry, **When** an ordinary administrator attempts alteration or deletion,
   **Then** the operation is unavailable or denied and the evidence remains unchanged.

---

### User Story 7 - Monitor Store Performance (Priority: P2)

An authorised administrator views date-filtered operational and commercial KPIs, charts, inventory
alerts, bestsellers, category sales, customer growth, and recent activity, then exports permitted data.

**Why this priority**: Timely, trustworthy insight supports inventory, content, and commercial decisions.

**Independent Test**: An administrator selects a date range and verifies dashboard summaries and an
export against the underlying orders, payments, refunds, customers, and inventory records.

**Acceptance Scenarios**:

1. **Given** mixed payment and order states, **When** a date range is selected, **Then** revenue,
   completed, pending, failed, and refunded payments, order count, and average order value follow
   documented definitions and show the active timezone and currency context.
2. **Given** no activity in a range, **When** the dashboard loads, **Then** valid zero-value cards and
   informative empty charts appear rather than errors or misleading previous-period data.
3. **Given** an export request, **When** it completes, **Then** filters, generation time, and permitted
   data are represented and the action is auditable.

---

### User Story 8 - Engage, Enquire, and Get Support (Priority: P3)

A shopper subscribes to the newsletter with consent, reads shipping and returns guidance, contacts
support, or submits a school/bulk-order enquiry and receives acknowledgement.

**Why this priority**: These capabilities improve confidence and serve institutional purchasing without
blocking core discovery and checkout.

**Independent Test**: A school representative submits a valid bulk-order enquiry and receives a
reference while administrators can triage it through a defined status workflow.

**Acceptance Scenarios**:

1. **Given** a valid bulk enquiry, **When** it is submitted, **Then** a reference and acknowledgement
   are provided and administrators can assign and update its status.
2. **Given** newsletter signup, **When** a visitor gives explicit consent, **Then** consent provenance
   is retained and unsubscribe is available; duplicate signup does not create duplicate subscriptions.
3. **Given** support, shipping, or returns information, **When** a visitor opens it on any supported
   device, **Then** current, accessible, searchable guidance and contact routes are available.

### Edge Cases

- A product becomes unavailable or changes price between browsing, cart, checkout, and payment.
- Two shoppers attempt to buy the final unit; stock is never oversold or reduced below zero.
- A coupon is valid when added but expires or reaches its usage limit before order submission.
- A gateway callback, browser return, and webhook arrive late, out of order, repeatedly, or with
  conflicting status; only authenticated gateway evidence may advance a payment.
- Payment succeeds but the shopper closes the page or notification delivery fails.
- An order is cancelled while payment is pending, or a late success arrives after cancellation.
- A partial refund is repeated, fails externally, or would exceed the captured amount.
- A media upload is corrupt, malicious, duplicated, oversized, incorrectly typed, or loses connection.
- A product, category, customer, or role referenced by historical records is archived or deletion is requested.
- Search terms contain misspellings, punctuation, very long input, unsupported characters, or no matches.
- A user opens multiple sessions, loses connectivity mid-form, or submits the same action repeatedly.
- Dashboard date ranges cross timezone, month, year, or daylight-offset boundaries.
- Analytics or notification providers are unavailable; commerce remains functional and events retry safely.
- A review contains prohibited content, personal data, unsafe claims, or media not owned by the reviewer.
- An administrator attempts to remove their own last super-administrator capability.

## Requirements *(mandatory)*

### Functional Requirements

#### Storefront and Discovery

- **FR-001**: The platform MUST provide a mobile-first storefront with landing-page sections for
  featured categories, products, educational guidance, promotions, trust information, and clear calls to action.
- **FR-002**: Guests MUST be able to browse published products by category, age group, and learning objective.
- **FR-003**: Search MUST match relevant product names, descriptions, SKUs, categories, age groups, and
  learning objectives and MUST provide understandable no-result recovery options.
- **FR-004**: Shoppers MUST be able to sort results by relevance, price, newest, and popularity and filter
  by category, age group, price range, availability, and learning objective.
- **FR-005**: Result pages MUST show applied criteria, result count, price and discount context, availability,
  primary image, product name, recommended age, and concise educational value.
- **FR-006**: Product pages MUST display all customer-relevant product fields and distinguish factual
  attributes, safety information, and supportable editorial educational guidance.
- **FR-007**: Product pages MUST support an ordered image gallery, accessible video where supplied,
  and related products selected using explainable product attributes.
- **FR-008**: Customers MUST be able to add or remove available products from cart and wishlist and
  update cart quantities within available stock.
- **FR-009**: Guest cart state MUST persist for at least 30 days on the same device unless cleared,
  and signed-in state MUST be recoverable across supported devices.

#### Accounts, Reviews, and Communication

- **FR-010**: Visitors MUST be able to register, sign in, sign out, recover access, and verify ownership
  of their contact address using secure, non-enumerating workflows.
- **FR-011**: Account creation MUST remain optional for browsing and checkout.
- **FR-012**: Customers MUST be able to manage profile details, communication choices, and multiple
  labelled delivery addresses, including one default address.
- **FR-013**: Customers MUST be able to view only their own orders, items, totals, payment summary,
  receipt, fulfilment status, tracking details, and relevant status history.
- **FR-014**: Only customers associated with a fulfilled order item MUST be able to submit one review
  for that item; reviews MUST support rating, text, moderation state, and verified-purchase status.
- **FR-015**: Administrators MUST be able to approve, reject, or hide reviews with a recorded reason;
  moderation MUST NOT alter the customer's original submission invisibly.
- **FR-016**: Newsletter subscription MUST require explicit consent, retain consent provenance, prevent
  duplicate active subscriptions, and provide an effective unsubscribe route.
- **FR-017**: The platform MUST publish current shipping, returns, privacy, terms, accessibility, and
  support information with identifiable content ownership and last-updated dates.
- **FR-018**: School and bulk buyers MUST be able to submit contact, organisation, product/quantity,
  delivery timing, and notes; the platform MUST issue a reference and track enquiry status and ownership.

#### Cart, Checkout, Orders, and Payments

- **FR-019**: Checkout MUST validate cart price, promotion eligibility, stock, delivery details, and
  availability again before presenting the final payable total.
- **FR-020**: Checkout MUST show all charges, discounts, currency, policies, and the effect of order
  submission before confirmation, without preselected paid extras or hidden charges.
- **FR-021**: Coupons MUST support unique code, active period, fixed or percentage benefit, minimum
  spend, maximum benefit, applicable products/categories, total and per-customer limits, and active status.
- **FR-022**: The same order-submission key MUST never create more than one order or charge.
- **FR-023**: Each order MUST receive a unique human-readable number and preserve immutable snapshots
  of purchased item identity, SKU, description, unit price, discount, quantity, tax, and totals.
- **FR-024**: Orders MUST use controlled states covering pending payment, paid, processing, fulfilled,
  completed, and cancelled, with only valid, authorised transitions. Shipment and delivery milestones MUST
  be recorded as fulfilment events, while partial and full refund states MUST remain payment states rather
  than order-lifecycle states.
- **FR-025**: Payment MUST be handled by an approved external gateway; the application MUST NOT collect,
  log, transmit through its own forms, or store sensitive card details.
- **FR-026**: Payment records MUST contain order, customer where known, amount, currency, gateway,
  transaction reference, verification state, payment state, timestamps, non-sensitive response references,
  and refund totals.
- **FR-027**: Payment processing MUST support initiation, gateway handoff or hosted embedded checkout,
  authenticated return handling, independent server-side verification, and authenticated webhooks.
- **FR-028**: Webhook events MUST be authenticated, recorded by unique gateway event identity, processed
  idempotently, and safely retried; duplicate or stale events MUST NOT duplicate business effects.
- **FR-029**: Payment states MUST distinguish pending, successful, failed, cancelled, and refunded outcomes;
  a customer-facing success MUST require authoritative verification.
- **FR-030**: Successful payment MUST produce a receipt linked to the order and transaction and trigger
  a confirmation notification without making notification delivery a condition of order correctness.
- **FR-031**: Refunds MUST support full and partial amounts, reason, initiator, gateway reference, state,
  timestamps, and failure detail; cumulative successful refunds MUST NOT exceed captured payment.
- **FR-032**: Reconciliation MUST compare orders, local payments, refunds, and gateway results, flag
  mismatches, and preserve both source records for investigation.
- **FR-033**: Inventory reservation and deduction rules MUST prevent overselling and MUST release or
  reconcile reservations after expired, failed, or cancelled checkout attempts.

#### Administration and Content

- **FR-034**: Authorised administrators MUST be able to create, view, edit, publish, unpublish, archive,
  restore, and request deletion of products according to permission and lifecycle rules.
- **FR-035**: A product MUST contain a unique SKU, name, category, standard price, optional lower discounted
  price, stock quantity, availability, short and full descriptions, age range, learning objectives,
  educational benefits, specifications, safety information, ordered media, and SEO metadata before publication.
- **FR-036**: Product validation MUST reject duplicate or invalid SKUs, negative price or stock, a discount
  not below standard price, invalid age ranges, missing publication fields, and unsupported media.
- **FR-037**: Administrators MUST manage categories and age groups without breaking historical product or
  order data; circular category relationships and deletion of referenced active classifications are prohibited.
- **FR-038**: Every inventory change MUST record product, previous and new quantities, adjustment amount,
  reason, source, responsible actor, and time.
- **FR-039**: Configurable low-stock thresholds MUST produce visible low/out-of-stock alerts and prevent
  repeated identical alerts until inventory meaningfully changes.
- **FR-040**: Administrators MUST manage standard and discounted pricing, coupons, homepage sections,
  promotional banners, shipping/returns/support content, and bulk-order enquiries subject to permissions.
- **FR-041**: Product media management MUST support upload, preview, accessible text or captions as applicable,
  ordering, replacement, removal, and one designated primary image.
- **FR-042**: Media uploads MUST permit only an approved configurable set of image and video formats;
  default limits are 10 images and 3 videos per product, 10 MB per image, and 100 MB per video.
- **FR-043**: Every upload MUST validate declared and detected type, size, dimensions or duration, malware
  safety, ownership/usage acknowledgement, and successful storage before publication.
- **FR-044**: Removed or replaced media MUST cease public delivery when no retained record references it,
  subject to cache expiry and retention policy.

#### Administration, Reporting, and Audit

- **FR-045**: The dashboard MUST show date-filtered revenue, completed/pending/failed/refunded payments,
  total orders, average order value, customer growth, sales trends, bestsellers, sales by category,
  inventory status, and recent permitted activity.
- **FR-046**: KPI definitions MUST be documented, use a stated business timezone and currency context,
  exclude non-successful payment from revenue, and account explicitly for refunds.
- **FR-047**: Payment history MUST be searchable and filterable by customer, order number, amount range,
  currency, gateway, transaction reference, state, date, verification state, and refund presence.
- **FR-048**: Authorised users MUST be able to inspect individual payment and refund history and download
  filtered reports; report access and generation MUST be audited and exclude unnecessary personal data.
- **FR-049**: The platform MUST provide customer, order, review, content, coupon, inventory, and bulk-enquiry
  administration with pagination, search, filters, explicit empty states, and safe bulk actions where applicable.
- **FR-050**: The platform MUST define Customer, Administrator, and Super Administrator roles using explicit
  permissions and MUST enforce least privilege on every administrative action.
- **FR-051**: Refund approval, role/permission changes, audit-log access, report access, and permanent deletion
  MUST be separately restricted; ordinary administrators MUST NOT grant themselves additional permissions.
- **FR-052**: Audit entries MUST be append-only and record actor, action, affected entity and identifier,
  timestamp, relevant before/after values, result, and available request metadata with sensitive values redacted.
- **FR-053**: Audit coverage MUST include administrator login attempts, product lifecycle and content changes,
  price and stock changes, order-state changes, payment verification, refunds, exports, permission changes,
  and attempts to perform restricted actions.
- **FR-054**: Ordinary administrators MUST NOT alter or delete audit records; access MUST be restricted and
  every audit-log view or export MUST itself be audited outside the viewed result set.

#### Notifications, Validation, and Operational Behaviour

- **FR-055**: Notifications MUST support order receipt, verified payment, payment failure needing action,
  fulfilment/tracking, cancellation, refund, account recovery, bulk-enquiry acknowledgement, and configured
  inventory alerts, with templates that identify purpose and avoid sensitive data.
- **FR-056**: Nonessential marketing messages MUST require consent and MUST NOT be bundled with transactional consent.
- **FR-057**: All forms MUST preserve valid input after recoverable errors, identify errors next to affected
  fields and in an accessible summary, and prevent duplicate effects during repeated submission.
- **FR-058**: All list and detail experiences MUST define loading, empty, error, success, unavailable, and
  permission-denied states appropriate to the audience.
- **FR-059**: Critical commerce actions MUST expose an unambiguous reference and current state so support can
  investigate without asking customers for sensitive payment information.
- **FR-060**: Analytics MUST measure consented product discovery, filter/search effectiveness, product views,
  cart actions, checkout progression, payment outcomes, purchases, enquiry submissions, and key errors using
  documented definitions and without storing secrets or unnecessary personal data.

### Business Rules

- **BR-001**: Only published, non-archived, available products may be discovered or newly purchased.
- **BR-002**: Discounted price must be positive and lower than standard price; customer-facing savings must
  derive from genuine current prices and never imply false urgency or scarcity.
- **BR-003**: Age and educational claims require a named content owner or source and administrator approval.
- **BR-004**: Customer-visible stock messages must reflect actual availability without revealing sensitive
  internal quantities unless explicitly configured.
- **BR-005**: An order is paid only after authoritative verification of the full expected currency and amount.
- **BR-006**: Order and payment history may be corrected only through linked adjustments or state transitions,
  never by erasing the original financial event.
- **BR-007**: Permanent deletion cannot remove records required for orders, payments, refunds, tax, fraud,
  consent, safety, or audit obligations.
- **BR-008**: At least one active super administrator must remain; a user cannot approve their own privilege escalation.
- **BR-009**: Reviews must distinguish verified purchases and cannot be ranked or hidden solely because their rating is negative.
- **BR-010**: Sponsored or promoted placement must be labelled and cannot override safety or age suitability.

### Key Entities *(include if feature involves data)*

- **User**: Customer or staff identity, contact/verification state, preferences, status, and role assignments.
- **Role** and **Permission**: Named access grouping and atomic authorised actions; roles contain permissions and users receive roles.
- **Product**: Sellable educational item and lifecycle, descriptive, educational, pricing, stock-display, safety, and SEO attributes.
- **Product Media**: Ordered product image/video with type, storage reference, accessibility text/caption, primary status, and metadata.
- **Category**: Managed hierarchical classification; products belong to a primary category and may have additional classifications.
- **Age Group** and **Learning Objective**: Managed discovery attributes connected many-to-many with products.
- **Inventory Record**: Append-only stock adjustment or reservation linked to a product, reason, source, actor, and resulting balance.
- **Cart** and **Cart Item**: Guest or customer selection, quantities, price refresh state, and expiry; each item references a product.
- **Wishlist**: Customer or device collection of product references, merged safely on sign-in.
- **Address**: Customer-owned or order-snapshot delivery/contact address with validation and default marker.
- **Order** and **Order Item**: Purchase aggregate, customer/guest contact, address snapshot, charges, state, and immutable item snapshots.
- **Payment**: Gateway transaction attempt linked to one order, amount/currency, references, verification, state, and event history.
- **Refund**: Full or partial payment reversal linked to payment/order, amount, reason, actor, gateway result, and state.
- **Coupon** and **Coupon Redemption**: Promotion terms and per-order/customer usage evidence.
- **Review**: Rating and content linked to customer, product, and qualifying order item, with moderation history.
- **Notification**: Purpose, recipient, channel, template version, delivery state, retries, and related entity reference.
- **Newsletter Subscription**: Contact, consent provenance, active state, timestamps, and unsubscribe evidence.
- **Bulk Order Enquiry**: Organisation/contact needs, requested products/quantities, timing, status, assignee, and communications.
- **Audit Log**: Immutable privileged/system activity evidence with actor, entity, before/after, result, and redacted request context.
- **Dashboard Metric Definition/Snapshot**: Named metric formula, dimensions, period, currency/timezone context, and generated value.

### Data Retention and Storage Requirements

- Account and address data MUST be retained while the account is active and erased or anonymised within
  30 days of a valid deletion request except where a documented legal, fraud, dispute, or transaction need applies.
- Orders, payment summaries, refunds, coupon redemptions, and related financial audit evidence MUST default
  to seven years after the later of transaction completion or dispute closure, subject to governing law.
- Security and administrative audit logs MUST default to seven years; operational logs containing personal
  data MUST default to 90 days unless an incident hold or documented purpose requires longer.
- Abandoned guest carts MUST expire after 30 days; unverified accounts and incomplete payment attempts MUST
  expire or be anonymised after 30 days unless linked to an order, fraud investigation, or reconciliation case.
- Newsletter consent and suppression evidence MUST remain while active and as minimal proof after unsubscribe.
- Product media MUST use durable managed storage with integrity checks, controlled public delivery, backup,
  lifecycle management, and restoration testing; storage location MUST NOT be exposed as an administrative secret.
- Retention jobs MUST be auditable, support legal holds, and prove deletion or anonymisation outcomes.

## Constitution Requirements *(mandatory)*

- **Audience and educational value**: The personas and P1 discovery journey define value. Every published
  product requires age, learning, benefit, specification, safety, and claim-ownership information.
- **Transparent commerce**: FR-019 through FR-024 require complete pre-submission totals, genuine promotions,
  guest checkout, explicit states, idempotency, and no hidden or preselected costs.
- **Mobile-first UX and design system**: Storefront and admin experiences MUST work from 320 CSS pixels upward,
  reflow at content-driven breakpoints, use shared tokens/components, and cover loading, empty, error, degraded,
  success, disabled, and permission states. No horizontal scrolling is permitted at 320 pixels except essential
  two-dimensional data tables, which require an accessible alternative or controlled scrolling.
- **Accessibility (WCAG 2.2 AA)**: All journeys MUST meet WCAG 2.2 AA, including semantic structure, logical
  focus, full keyboard use, visible focus, accessible names, error summaries, announcements, 200% text zoom,
  400% reflow, contrast, target size, reduced motion, media alternatives, and non-colour status cues. Discovery,
  cart, checkout, account recovery, and admin financial actions require keyboard and screen-reader acceptance tests.
- **Security and privacy**: Least privilege, server-side authorisation, secure sessions, anti-automation controls,
  input/output validation, upload isolation and scanning, authenticated webhooks, encryption in transit and at rest,
  secret protection, redacted logs, consent, retention, and auditability are release requirements. No critical or
  unresolved high-risk security finding may ship, and sensitive card data never enters application custody.
- **SEO and discoverability**: Public landing, category, product, and policy pages MUST use unique titles and
  descriptions, canonical URLs, semantic headings, descriptive links, crawl/index controls, sitemap inclusion,
  share metadata, meaningful image alternatives, and valid product, offer, breadcrumb, and organisation structured
  information where eligible. Private, cart, checkout, account, admin, search-result, draft, and archived pages
  MUST not be indexed. URL changes require redirects and structured information must match visible facts.
- **Performance and resilience**: At the 75th percentile for mobile and desktop, public journeys MUST achieve
  LCP <=2.5 seconds, INP <=200 milliseconds, and CLS <=0.1. At least 95% of catalogue searches/filter changes
  MUST show usable results or an explicit empty state within 2 seconds under the agreed launch load. At least 99%
  of checkout state transitions MUST show a definitive next state within 3 seconds excluding time spent on the
  external gateway. Slow networks and dependency failures MUST preserve state, prevent duplicate effects, and
  provide retry or support references.
- **Extensibility and observability**: Catalogue, identity, inventory, checkout, order, payment, fulfilment,
  notification, search, media, and analytics domains MUST have replaceable contracts. Backward-incompatible data
  changes require migration and rollback. Health signals and structured events MUST identify failures by safe
  correlation reference without personal or payment secrets.
- **Analytics and content governance**: Every event and KPI requires a named decision purpose, owner, definition,
  consent classification, retention, and validation. Educational, safety, pricing, promotional, shipping, returns,
  and policy content requires an owner, review status, and last-reviewed date.

## Scope, Dependencies, Risks, and Milestones

### In Scope

Responsive storefront, discovery, catalogue content, guest and account commerce, external-gateway payment and
refund lifecycle, customer self-service, reviews, communications, bulk enquiries, administration, inventory,
orders, customers, promotions, content, protected audit history, reporting, dashboards, analytics definitions,
accessibility, SEO, performance, security, privacy, retention, and operational states described above.

### Out of Scope

- A native mobile application; the responsive web experience is the supported mobile product.
- Building or storing card-payment infrastructure, a payment gateway, or bank settlement network.
- A third-party multi-vendor marketplace, vendor onboarding, commissions, or seller payouts.
- A warehouse-management, procurement, accounting, payroll, or full customer-support ticketing suite.
- Automated educational diagnosis, child profiling, or claims that a product guarantees learning outcomes.
- International tax, multi-language, and multi-currency selling at initial launch beyond one configured business
  currency and market; the design must keep these concerns extensible.
- Public product-review media, loyalty points, subscriptions, gift cards, auctions, and social-community features.

### Dependencies

- An approved compliant payment gateway supporting verification, authenticated webhooks, refunds, and reconciliation.
- Transactional email or messaging delivery, malware scanning, managed media storage/delivery, and shipment tracking
  data or administrator-entered tracking references.
- Defined business currency, operating timezone, shipping zones/rates, returns rules, tax treatment, catalogue
  ownership, privacy/retention decisions, and administrator approval matrix before production launch.
- Accessible brand assets, product imagery rights, accurate product/safety content, and analytics consent policy.

### Risks and Mitigations

- **Payment/order divergence**: Idempotency, authoritative verification, reconciliation, alerts, and immutable history.
- **Overselling**: Validated reservations, atomic quantity rules, expirations, and inventory reconciliation.
- **Privilege abuse**: Least privilege, separated permissions, step-up confirmation for high-risk actions, and audit logs.
- **Unsafe or misleading content**: Content ownership, evidence, moderation, publication gates, and periodic review.
- **Media abuse or cost growth**: Strict validation, scanning, quotas, lifecycle cleanup, and storage monitoring.
- **Dashboard mistrust**: Documented metric definitions, timezone/currency context, source reconciliation, and tests.
- **Scope overload**: Milestone gates prioritise the smallest complete discovery-to-purchase journey before extensions.
- **Accessibility/performance regression**: Automated budgets plus manual critical-journey release evidence.

### Implementation Milestones

1. **Foundation**: Personas, taxonomy, design-system requirements, access model, product data, audit foundation,
   security/privacy controls, content governance, and measurable quality gates.
2. **MVP Commerce**: P1 storefront discovery, product details, catalogue administration, inventory, cart, guest
   checkout, one payment gateway, orders, receipts, essential notifications, and payment/order operations.
3. **Customer Experience**: Accounts, addresses, wishlists, history, tracking, reviews, newsletter, support content,
   and bulk-order enquiries.
4. **Operational Intelligence**: Full dashboard KPIs, reports, reconciliation workflows, exports, alerts, and
   analytics validation.
5. **Launch Hardening**: Accessibility audit, performance/load evidence, SEO validation, security assessment,
   retention/restore tests, operational runbooks, migration/rollback rehearsal, and monitored release.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: At least 90% of representative parents, educators, caregivers, and gift buyers can find a suitable
  product using age and learning criteria and explain why it is suitable within 2 minutes on a mobile device.
- **SC-002**: At least 90% of first-time test shoppers can complete guest checkout without assistance within
  3 minutes after selecting a product, excluding time controlled by the external payment provider.
- **SC-003**: Across retry, refresh, duplicate-event, and delayed-event tests, 100% of payment attempts result in
  no duplicate order, charge, inventory deduction, receipt, or refund.
- **SC-004**: 100% of confirmed orders reconcile to their successful payments and refund totals; discrepancies
  are detected and surfaced within 15 minutes.
- **SC-005**: 100% of tested restricted admin actions are denied to unauthorised roles without partial effect,
  and every allowed or denied sensitive action produces the required immutable audit evidence.
- **SC-006**: Critical storefront and administrative journeys meet WCAG 2.2 AA with no blocker or critical
  accessibility defects at release and full keyboard completion in supported browsers.
- **SC-007**: At least 75% of measured mobile and desktop visits meet LCP <=2.5 seconds, INP <=200 milliseconds,
  and CLS <=0.1 for public catalogue journeys.
- **SC-008**: At least 95% of catalogue searches and filter changes show usable results or an explicit empty state
  within 2 seconds under the agreed launch traffic profile.
- **SC-009**: At least 99.9% of accepted order submissions produce a definitive order reference without data loss;
  dependency failures provide a recoverable state or support reference.
- **SC-010**: Dashboard revenue, payment, refund, order, inventory, and average-order-value figures match audited
  source records with 100% accuracy for the release acceptance dataset.
- **SC-011**: All index-eligible product and category pages have unique metadata, canonical treatment, sitemap
  coverage, and valid visible-fact-matched structured information; no private or draft page is indexable.
- **SC-012**: At least 90% of moderated product content samples include complete age, learning, safety,
  specification, media-accessibility, and claim-ownership fields before launch, reaching 100% before publication.
- **SC-013**: At least 90% of pilot users rate product information clarity and checkout trust at 4 or higher on
  a 5-point scale, with no observed dark pattern in usability review.
- **SC-014**: Low-stock status appears to authorised administrators within 5 minutes of crossing the configured
  threshold, and no acceptance test permits sellable inventory below zero.
- **SC-015**: All deletion and retention test cases either delete/anonymise data within the specified window or
  retain it with an explicit documented legal or operational hold.
- **SC-016**: Production recovery exercises demonstrate a database recovery point no older than 5 minutes and
  restoration of critical storefront, checkout, payment-webhook, and administration service within 60 minutes.

## Assumptions

- Initial launch uses one configured country/market, business currency, tax treatment, and business timezone.
- Physical goods are the only sellable items; digital downloads and recurring subscriptions are excluded.
- Delivery fees and estimated timelines derive from configured zones/rules; advanced live carrier rating is optional.
- Shipment tracking may be supplied by a fulfilment integration or entered by authorised staff.
- Customers are adults purchasing for children; the platform does not create child accounts or intentionally
  collect children's personal information.
- One compliant payment gateway is sufficient for MVP, provided its contract can be replaced or expanded later.
- Auth.js for Next.js with its Prisma adapter is the selected identity/session library for initial delivery.
- Cloudinary is the selected initial product-media provider; the media contract remains replaceable.
- Refund permission and any dual-approval threshold are configured from an approved business policy before launch.
- Product videos may be stored in managed media storage or referenced from an approved provider, subject to the
  same accessibility, privacy, safety, and publication rules.
- Applicable legal counsel or business owners will confirm final tax, returns, privacy, retention, safety, and
  marketing-consent obligations for the launch jurisdiction.
- Supported browsers include current and previous major versions of common mobile and desktop browsers; exact
  support is recorded during planning and does not weaken accessibility requirements.
