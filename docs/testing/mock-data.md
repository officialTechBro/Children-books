# ChildrenBooks Mock Database

The deterministic fixture database in `src/lib/fixtures/database.ts` represents a connected
ChildrenBooks environment without requiring PostgreSQL or Paystack. It is intended for component
development, automated tests, story scenarios, and administration UI work.

## Personas

| Persona      | Fixture email                        | Role              | Expected access                                        |
| ------------ | ------------------------------------ | ----------------- | ------------------------------------------------------ |
| Amaka Okafor | `amaka.admin@childrenbooks.test`     | Super admin       | All administration, roles, audit, exports, and refunds |
| Chidi Nwosu  | `chidi.catalogue@childrenbooks.test` | Admin             | Dashboard, products, orders, and settings              |
| Bola Adeyemi | `bola.support@childrenbooks.test`    | Admin             | Dashboard, products, orders, and settings              |
| Ada Eze      | `ada.parent@example.test`            | User/parent       | Shop, wishlist, cart, checkout, orders, and reviews    |
| Ngozi Umeh   | `ngozi.teacher@example.test`         | User/teacher      | Classroom discovery, cart, checkout, and orders        |
| Tunde Bello  | `procurement@brightfuture.test`      | User/school buyer | School discovery, bulk orders, payments, and tracking  |

These are fictional `.test` addresses and contain no production personal information. During local
development, every persona uses the password `Demo@ChildrenBooks2026`. The mock login route does
not exist when `NODE_ENV=production`, and no card details are present in the fixtures.

## Connected records

The mock database preserves relationships similar to the production model:

```text
User ── RoleGrant ── Role ── Permission
  ├── Session
  ├── Cart ── CartItem ── Product
  ├── Wishlist ── Product
  ├── Order ── OrderItem ── Product
  │     └── Payment ── Refund
  └── Review ── Product

Administrative and payment activity ── AuditEvent
```

All money values use Nigerian naira in the fixture-facing UI. Production persistence should convert
them to integer minor units at its boundary.

## Included lifecycle states

- Active, revoked, and step-up administrator sessions.
- Super-admin, admin, and user access boundaries.
- Published educational books, toys, Montessori materials, puzzles, flashcards, and STEM kits.
- Healthy and low-stock inventory.
- Active and abandoned carts plus customer wishlists.
- Pending-payment, processing, and fulfilled orders.
- Successful and pending Paystack-style payments.
- A successful partial refund without any stored card data.
- Published and pending product reviews.
- Allowed and denied, redacted administrative audit events.

## Scenario walkthroughs

`src/lib/fixtures/scenarios.ts` provides deterministic end-to-end narratives:

1. Super-admin access review, role change, step-up authentication, and audit export.
2. Catalogue manager product publication.
3. Parent discovery, wishlist, cart, Paystack checkout, order, and receipt.
4. School bulk order and discount.
5. Denied admin refund attempt with audit evidence.

## Using the fixtures

Use the exported repository helpers rather than searching arrays inside UI components:

```ts
import { findMockProduct, getMockAdminIdentity, listMockOrdersForCustomer } from "@/lib/fixtures";

const administrator = getMockAdminIdentity("usr_amaka_super_admin");
const product = findMockProduct(4);
const orders = listMockOrdersForCustomer("usr_ada_parent");
```

The public shop and administration summary already consume the consolidated dataset. Product IDs
and images remain compatible with the existing product cards, cart, and product detail routes.

## Local mock login

Open `/login` while running `npm run dev`, enter any persona email from the table, and use:

```text
Demo@ChildrenBooks2026
```

Administrator personas are redirected to `/admin`; customer personas are redirected to `/products`.
The server issues an HTTP-only, HMAC-signed mock session cookie and verifies it in the same
authorization DAL used by protected admin pages. The cookie is never accepted in production.

Never copy the mock authentication mechanism into production, accept a fixture user ID from a
browser as proof of identity, or reuse fixture payment references for live Paystack requests.
