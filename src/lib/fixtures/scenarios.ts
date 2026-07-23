export interface MockScenario {
  id: string;
  actorUserId: string;
  title: string;
  startingRoute: string;
  steps: readonly string[];
  expectedResult: string;
}

export const MOCK_TEST_SCENARIOS: readonly MockScenario[] = [
  {
    id: "super-admin-access-review",
    actorUserId: "usr_amaka_super_admin",
    title: "Super-admin access review",
    startingRoute: "/login?callbackUrl=/admin",
    steps: [
      "Authenticate with the super-admin persona.",
      "Open Access control and review active roles and permissions.",
      "Complete step-up verification before changing a privileged role.",
      "Export the redacted audit activity CSV.",
      "Confirm that the role change and export both appear as new audit events.",
    ],
    expectedResult:
      "The role change succeeds, affected sessions are revoked, and append-only evidence is created.",
  },
  {
    id: "catalogue-publication",
    actorUserId: "usr_chidi_catalogue",
    title: "Admin publishes a learning product",
    startingRoute: "/admin/products",
    steps: [
      "Open a draft educational product.",
      "Review its age range, objectives, safety copy, stock, price, and media.",
      "Publish the product.",
      "Confirm it appears in the public shop and product detail page.",
    ],
    expectedResult:
      "The product becomes discoverable without granting access-management permissions.",
  },
  {
    id: "parent-checkout",
    actorUserId: "usr_ada_parent",
    title: "Parent completes a Paystack checkout",
    startingRoute: "/products",
    steps: [
      "Filter products for ages 3–5.",
      "Save a product to the wishlist and add products to the cart.",
      "Review delivery and total amounts during checkout.",
      "Complete the hosted Paystack payment.",
      "Open the resulting order and receipt.",
    ],
    expectedResult:
      "One successful payment is reconciled to one order without storing card details.",
  },
  {
    id: "school-bulk-order",
    actorUserId: "usr_tunde_school",
    title: "School buyer places a classroom order",
    startingRoute: "/products?audience=schools",
    steps: [
      "Select classroom STEM and puzzle resources.",
      "Submit a bulk quantity order.",
      "Apply the approved school discount.",
      "Pay the exact verified amount through Paystack.",
      "Track the processing order.",
    ],
    expectedResult: "The bulk order preserves product, price, discount, and delivery snapshots.",
  },
  {
    id: "unauthorized-refund",
    actorUserId: "usr_chidi_catalogue",
    title: "Admin attempts a refund",
    startingRoute: "/admin/orders",
    steps: ["Open an order while signed in as the admin.", "Attempt to initiate a refund."],
    expectedResult:
      "The server denies the action without exposing sensitive customer data and records the denial.",
  },
] as const;
