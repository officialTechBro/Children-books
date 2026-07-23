export type MockUserKind =
  "SUPER_ADMIN" | "ADMIN" | "CUSTOMER_CARE" | "TEACHER" | "PARENT" | "SCHOOL_BUYER";

export type MockOrderStatus =
  "PENDING_PAYMENT" | "PAID" | "PROCESSING" | "FULFILLED" | "CANCELLED" | "REFUNDED";

export interface MockUser {
  id: string;
  kind: MockUserKind;
  name: string;
  email: string;
  emailVerifiedAt: string | null;
  phone: string;
  city: string;
  state: string;
  createdAt: string;
}

export interface MockRole {
  id: string;
  key: string;
  name: string;
  description: string;
  permissionKeys: readonly string[];
}

export interface MockRoleGrant {
  id: string;
  userId: string;
  roleId: string;
  grantedByUserId: string | null;
  grantedAt: string;
  revokedAt: string | null;
  reason: string;
}

export interface MockSession {
  id: string;
  userId: string;
  state: "ACTIVE" | "EXPIRED" | "REVOKED";
  authenticationLevel: 1 | 2;
  createdAt: string;
  expiresAt: string;
  lastSeenAt: string;
}

export interface MockProduct {
  id: number;
  sku: string;
  slug: string;
  name: string;
  description: string;
  benefits: readonly string[];
  category: string;
  ageRange: string;
  learningObjectives: readonly string[];
  safetyInformation: string;
  priceNaira: number;
  compareAtPriceNaira?: number;
  stockQuantity: number;
  lowStockThreshold: number;
  rating: number;
  reviewCount: number;
  badge?: "Bestseller" | "New" | "Sale";
  imageUrl: string;
  publicationStatus: "DRAFT" | "PUBLISHED" | "ARCHIVED";
}

export interface MockCartItem {
  productId: number;
  quantity: number;
  unitPriceNaira: number;
}

export interface MockCart {
  id: string;
  userId: string | null;
  state: "ACTIVE" | "CONVERTED" | "ABANDONED";
  items: readonly MockCartItem[];
  updatedAt: string;
}

export interface MockOrderItem extends MockCartItem {
  productName: string;
  sku: string;
}

export interface MockOrder {
  id: string;
  orderNumber: string;
  customerId: string;
  status: MockOrderStatus;
  items: readonly MockOrderItem[];
  subtotalNaira: number;
  deliveryNaira: number;
  discountNaira: number;
  totalNaira: number;
  deliveryAddress: string;
  createdAt: string;
  paidAt: string | null;
}

export interface MockPayment {
  id: string;
  orderId: string;
  provider: "PAYSTACK";
  reference: string;
  state: "PENDING" | "SUCCESSFUL" | "FAILED" | "CANCELLED" | "REFUNDED";
  amountNaira: number;
  paidAt: string | null;
}

export interface MockReview {
  id: string;
  productId: number;
  customerId: string;
  rating: number;
  title: string;
  body: string;
  state: "PENDING" | "PUBLISHED" | "REJECTED";
  createdAt: string;
}

export interface MockAuditEvent {
  id: string;
  occurredAt: string;
  actorUserId: string | null;
  action: string;
  entityType: string;
  entityId: string;
  result: "ALLOWED" | "DENIED" | "FAILED";
  reason: string;
}

type MockProductSeed = readonly [
  id: number,
  sku: string,
  name: string,
  priceNaira: number,
  compareAtPriceNaira: number | undefined,
  stockQuantity: number,
  rating: number,
  reviewCount: number,
  category: string,
  ageRange: string,
  badge: MockProduct["badge"],
  imageId: string,
  benefit: string,
];

const image = (id: string): string =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=82`;

export const MOCK_PERMISSIONS = [
  "dashboard:view",
  "products:read",
  "products:write",
  "products:publish",
  "orders:read",
  "orders:manage",
  "customers:read",
  "customers:manage",
  "reviews:moderate",
  "refunds:create",
  "audit:view",
  "audit:export",
  "roles:read",
  "roles:manage",
  "settings:read",
] as const;

export const MOCK_ROLES: readonly MockRole[] = [
  {
    id: "role_super_admin",
    key: "super-admin",
    name: "Super admin",
    description: "Full platform governance with step-up authentication for sensitive changes.",
    permissionKeys: MOCK_PERMISSIONS,
  },
  {
    id: "role_admin",
    key: "admin",
    name: "Admin",
    description: "Manages products, orders, and operational settings.",
    permissionKeys: [
      "dashboard:view",
      "products:read",
      "products:write",
      "products:publish",
      "orders:read",
      "orders:manage",
      "settings:read",
    ],
  },
  {
    id: "role_user",
    key: "user",
    name: "User",
    description: "Parents, teachers, and school buyers who use the customer storefront.",
    permissionKeys: [],
  },
] as const;

export const MOCK_USERS: readonly MockUser[] = [
  {
    id: "usr_amaka_super_admin",
    kind: "SUPER_ADMIN",
    name: "Amaka Okafor",
    email: "amaka.admin@childrenbooks.test",
    emailVerifiedAt: "2026-06-02T08:30:00.000Z",
    phone: "+234 803 555 0101",
    city: "Ikeja",
    state: "Lagos",
    createdAt: "2026-06-02T08:25:00.000Z",
  },
  {
    id: "usr_chidi_catalogue",
    kind: "ADMIN",
    name: "Chidi Nwosu",
    email: "chidi.catalogue@childrenbooks.test",
    emailVerifiedAt: "2026-06-10T09:15:00.000Z",
    phone: "+234 806 555 0102",
    city: "Lekki",
    state: "Lagos",
    createdAt: "2026-06-10T09:00:00.000Z",
  },
  {
    id: "usr_bola_support",
    kind: "CUSTOMER_CARE",
    name: "Bola Adeyemi",
    email: "bola.support@childrenbooks.test",
    emailVerifiedAt: "2026-06-12T12:00:00.000Z",
    phone: "+234 809 555 0103",
    city: "Ibadan",
    state: "Oyo",
    createdAt: "2026-06-12T11:45:00.000Z",
  },
  {
    id: "usr_ada_parent",
    kind: "PARENT",
    name: "Ada Eze",
    email: "ada.parent@example.test",
    emailVerifiedAt: "2026-06-20T14:10:00.000Z",
    phone: "+234 802 555 0104",
    city: "Surulere",
    state: "Lagos",
    createdAt: "2026-06-20T14:00:00.000Z",
  },
  {
    id: "usr_ngozi_teacher",
    kind: "TEACHER",
    name: "Ngozi Umeh",
    email: "ngozi.teacher@example.test",
    emailVerifiedAt: "2026-06-22T08:20:00.000Z",
    phone: "+234 805 555 0105",
    city: "Enugu",
    state: "Enugu",
    createdAt: "2026-06-22T08:00:00.000Z",
  },
  {
    id: "usr_tunde_school",
    kind: "SCHOOL_BUYER",
    name: "Tunde Bello",
    email: "procurement@brightfuture.test",
    emailVerifiedAt: "2026-06-25T10:30:00.000Z",
    phone: "+234 807 555 0106",
    city: "Abuja",
    state: "FCT",
    createdAt: "2026-06-25T10:00:00.000Z",
  },
] as const;

export const MOCK_ROLE_GRANTS: readonly MockRoleGrant[] = [
  {
    id: "grant_amaka_super",
    userId: "usr_amaka_super_admin",
    roleId: "role_super_admin",
    grantedByUserId: null,
    grantedAt: "2026-06-02T08:25:00.000Z",
    revokedAt: null,
    reason: "Initial platform owner",
  },
  {
    id: "grant_chidi_admin",
    userId: "usr_chidi_catalogue",
    roleId: "role_admin",
    grantedByUserId: "usr_amaka_super_admin",
    grantedAt: "2026-06-10T09:20:00.000Z",
    revokedAt: null,
    reason: "Store administration responsibility",
  },
  {
    id: "grant_bola_admin",
    userId: "usr_bola_support",
    roleId: "role_admin",
    grantedByUserId: "usr_amaka_super_admin",
    grantedAt: "2026-06-12T12:10:00.000Z",
    revokedAt: null,
    reason: "Order administration responsibility",
  },
  ...["usr_ada_parent", "usr_ngozi_teacher", "usr_tunde_school"].map(
    (userId, index): MockRoleGrant => ({
      id: `grant_customer_${index + 1}`,
      userId,
      roleId: "role_user",
      grantedByUserId: null,
      grantedAt: `2026-06-${20 + index * 2}T14:15:00.000Z`,
      revokedAt: null,
      reason: "Customer registration",
    }),
  ),
] as const;

export const MOCK_SESSIONS: readonly MockSession[] = [
  {
    id: "session_amaka_step_up",
    userId: "usr_amaka_super_admin",
    state: "ACTIVE",
    authenticationLevel: 2,
    createdAt: "2026-07-23T08:00:00.000Z",
    expiresAt: "2026-07-23T16:00:00.000Z",
    lastSeenAt: "2026-07-23T11:42:00.000Z",
  },
  {
    id: "session_chidi_admin",
    userId: "usr_chidi_catalogue",
    state: "ACTIVE",
    authenticationLevel: 1,
    createdAt: "2026-07-23T07:30:00.000Z",
    expiresAt: "2026-07-23T15:30:00.000Z",
    lastSeenAt: "2026-07-23T11:25:00.000Z",
  },
  {
    id: "session_ada_customer",
    userId: "usr_ada_parent",
    state: "ACTIVE",
    authenticationLevel: 1,
    createdAt: "2026-07-22T19:00:00.000Z",
    expiresAt: "2026-08-21T19:00:00.000Z",
    lastSeenAt: "2026-07-23T10:05:00.000Z",
  },
  {
    id: "session_bola_revoked",
    userId: "usr_bola_support",
    state: "REVOKED",
    authenticationLevel: 1,
    createdAt: "2026-07-21T09:00:00.000Z",
    expiresAt: "2026-07-21T17:00:00.000Z",
    lastSeenAt: "2026-07-21T12:00:00.000Z",
  },
] as const;

const MOCK_PRODUCT_SEEDS = [
  [
    1,
    "LM-ALPHA-001",
    "Wooden Alphabet Puzzle Board",
    24000,
    32000,
    18,
    4.9,
    214,
    "Alphabet Learning",
    "3–5 Years",
    "Bestseller",
    "photo-1596461404969-9ae70f2830c1",
    "Builds letter recognition and fine motor skills",
  ],
  [
    2,
    "LM-BOOK-002",
    "My First Story Library",
    38000,
    undefined,
    24,
    4.8,
    512,
    "Story Books",
    "3–5 Years",
    "Bestseller",
    "photo-1481627834876-b7833e8f5570",
    "Grows vocabulary and a love of reading",
  ],
  [
    3,
    "LM-SHAPE-003",
    "Rainbow Shape Sorter Cube",
    19500,
    26000,
    9,
    4.7,
    178,
    "Shapes",
    "0–2 Years",
    "Sale",
    "photo-1596461404969-9ae70f2830c1",
    "Teaches shapes, colours and problem solving",
  ],
  [
    4,
    "LM-STEM-004",
    "STEM Junior Engineer Kit",
    44000,
    undefined,
    7,
    4.9,
    96,
    "STEM Kits",
    "6–8 Years",
    "New",
    "photo-1518770660439-4636190af475",
    "Sparks logic and early engineering thinking",
  ],
  [
    5,
    "LM-MONT-005",
    "Montessori Practical Life Set",
    52000,
    64000,
    5,
    5,
    143,
    "Montessori",
    "3–5 Years",
    "Sale",
    "photo-1544716278-ca5e3f4abd8c",
    "Develops independence and concentration",
  ],
  [
    6,
    "LM-CARD-006",
    "Animal Kingdom Flash Cards",
    14000,
    undefined,
    32,
    4.6,
    305,
    "Flash Cards",
    "0–2 Years",
    undefined,
    "photo-1503919545889-aef636e10ad4",
    "Introduces animals, sounds and habitats",
  ],
  [
    7,
    "LM-NUM-007",
    "Number Counting Bears",
    21000,
    undefined,
    14,
    4.8,
    231,
    "Numbers",
    "3–5 Years",
    "Bestseller",
    "photo-1596461404969-9ae70f2830c1",
    "Hands-on early maths, counting and sorting",
  ],
  [
    8,
    "LM-PUZZ-008",
    "World Map Floor Puzzle",
    28000,
    35000,
    4,
    4.7,
    88,
    "Puzzles",
    "6–8 Years",
    "Sale",
    "photo-1611996575749-79a3a250f948",
    "Builds geography, teamwork and spatial reasoning",
  ],
  [
    9,
    "LM-STEM-009",
    "Little Scientist Lab",
    39000,
    undefined,
    11,
    4.9,
    67,
    "STEM Kits",
    "9–12 Years",
    "New",
    "photo-1567168544813-cc03465b4fa8",
    "Safe experiments that build curiosity",
  ],
  [
    10,
    "LM-BOOK-010",
    "Bedtime Tales Treasury",
    22000,
    undefined,
    27,
    4.9,
    421,
    "Story Books",
    "3–5 Years",
    undefined,
    "photo-1481627834876-b7833e8f5570",
    "Calming stories for nightly reading",
  ],
  [
    11,
    "LM-TILE-011",
    "Magnetic Building Tiles",
    46000,
    58000,
    6,
    4.9,
    189,
    "Educational Toys",
    "6–8 Years",
    "Bestseller",
    "photo-1596461404969-9ae70f2830c1",
    "Creativity, geometry and construction play",
  ],
  [
    12,
    "LM-WRITE-012",
    "Trace and Learn Writing Book",
    12500,
    undefined,
    41,
    4.6,
    260,
    "Books",
    "3–5 Years",
    undefined,
    "photo-1503676260728-1c00da094a0b",
    "Handwriting practice and pencil control",
  ],
] satisfies readonly MockProductSeed[];

export const MOCK_PRODUCTS: readonly MockProduct[] = MOCK_PRODUCT_SEEDS.map(
  ([
    id,
    sku,
    name,
    price,
    compareAtPrice,
    stock,
    rating,
    reviews,
    category,
    age,
    badge,
    imageId,
    benefit,
  ]) => ({
    id,
    sku,
    slug: name
      .toLowerCase()
      .replaceAll(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, ""),
    name,
    description: `${name} is a carefully selected learning resource for Nigerian families, teachers, and schools.`,
    benefits: [
      benefit,
      "Encourages confident learning through play",
      "Supports independent thinking and curiosity",
    ],
    category,
    ageRange: age,
    learningObjectives: [benefit, "Encourages confident learning through play"],
    safetyInformation:
      "Use with adult guidance and follow the age recommendation on the packaging.",
    priceNaira: price,
    compareAtPriceNaira: compareAtPrice,
    stockQuantity: stock,
    lowStockThreshold: 6,
    rating,
    reviewCount: reviews,
    badge,
    imageUrl: image(imageId),
    publicationStatus: "PUBLISHED",
  }),
);

export const MOCK_CARTS: readonly MockCart[] = [
  {
    id: "cart_ada_active",
    userId: "usr_ada_parent",
    state: "ACTIVE",
    items: [
      { productId: 1, quantity: 1, unitPriceNaira: 24000 },
      { productId: 12, quantity: 2, unitPriceNaira: 12500 },
    ],
    updatedAt: "2026-07-23T10:05:00.000Z",
  },
  {
    id: "cart_ngozi_abandoned",
    userId: "usr_ngozi_teacher",
    state: "ABANDONED",
    items: [{ productId: 7, quantity: 3, unitPriceNaira: 21000 }],
    updatedAt: "2026-07-20T17:15:00.000Z",
  },
] as const;

export const MOCK_WISHLISTS = [
  { id: "wishlist_ada", userId: "usr_ada_parent", productIds: [2, 5, 11] },
  { id: "wishlist_ngozi", userId: "usr_ngozi_teacher", productIds: [4, 7, 8, 9] },
] as const;

export const MOCK_ORDERS: readonly MockOrder[] = [
  {
    id: "order_1001",
    orderNumber: "CB-2026-1001",
    customerId: "usr_ada_parent",
    status: "FULFILLED",
    items: [
      {
        productId: 2,
        productName: "My First Story Library",
        sku: "LM-BOOK-002",
        quantity: 1,
        unitPriceNaira: 38000,
      },
      {
        productId: 6,
        productName: "Animal Kingdom Flash Cards",
        sku: "LM-CARD-006",
        quantity: 1,
        unitPriceNaira: 14000,
      },
    ],
    subtotalNaira: 52000,
    deliveryNaira: 3500,
    discountNaira: 0,
    totalNaira: 55500,
    deliveryAddress: "12 Bode Thomas Street, Surulere, Lagos",
    createdAt: "2026-07-14T09:30:00.000Z",
    paidAt: "2026-07-14T09:33:00.000Z",
  },
  {
    id: "order_1002",
    orderNumber: "CB-2026-1002",
    customerId: "usr_tunde_school",
    status: "PROCESSING",
    items: [
      {
        productId: 4,
        productName: "STEM Junior Engineer Kit",
        sku: "LM-STEM-004",
        quantity: 10,
        unitPriceNaira: 44000,
      },
      {
        productId: 8,
        productName: "World Map Floor Puzzle",
        sku: "LM-PUZZ-008",
        quantity: 8,
        unitPriceNaira: 28000,
      },
    ],
    subtotalNaira: 664000,
    deliveryNaira: 18000,
    discountNaira: 66400,
    totalNaira: 615600,
    deliveryAddress: "Bright Future Academy, Wuse 2, Abuja",
    createdAt: "2026-07-21T13:20:00.000Z",
    paidAt: "2026-07-21T13:25:00.000Z",
  },
  {
    id: "order_1003",
    orderNumber: "CB-2026-1003",
    customerId: "usr_ngozi_teacher",
    status: "PENDING_PAYMENT",
    items: [
      {
        productId: 7,
        productName: "Number Counting Bears",
        sku: "LM-NUM-007",
        quantity: 2,
        unitPriceNaira: 21000,
      },
    ],
    subtotalNaira: 42000,
    deliveryNaira: 4000,
    discountNaira: 0,
    totalNaira: 46000,
    deliveryAddress: "18 Ogui Road, Enugu",
    createdAt: "2026-07-23T09:40:00.000Z",
    paidAt: null,
  },
] as const;

export const MOCK_PAYMENTS: readonly MockPayment[] = [
  {
    id: "payment_1001",
    orderId: "order_1001",
    provider: "PAYSTACK",
    reference: "CB_PS_1001_SUCCESS",
    state: "SUCCESSFUL",
    amountNaira: 55500,
    paidAt: "2026-07-14T09:33:00.000Z",
  },
  {
    id: "payment_1002",
    orderId: "order_1002",
    provider: "PAYSTACK",
    reference: "CB_PS_1002_SUCCESS",
    state: "SUCCESSFUL",
    amountNaira: 615600,
    paidAt: "2026-07-21T13:25:00.000Z",
  },
  {
    id: "payment_1003",
    orderId: "order_1003",
    provider: "PAYSTACK",
    reference: "CB_PS_1003_PENDING",
    state: "PENDING",
    amountNaira: 46000,
    paidAt: null,
  },
] as const;

export const MOCK_REFUNDS = [
  {
    id: "refund_1001",
    paymentId: "payment_1001",
    amountNaira: 14000,
    state: "SUCCESSFUL",
    reason: "Duplicate flash-card set returned unopened",
    approvedByUserId: "usr_amaka_super_admin",
  },
] as const;

export const MOCK_REVIEWS: readonly MockReview[] = [
  {
    id: "review_1001",
    productId: 2,
    customerId: "usr_ada_parent",
    rating: 5,
    title: "A lovely reading routine",
    body: "The stories are short, engaging, and easy to enjoy together after school.",
    state: "PUBLISHED",
    createdAt: "2026-07-19T18:10:00.000Z",
  },
  {
    id: "review_1002",
    productId: 4,
    customerId: "usr_tunde_school",
    rating: 5,
    title: "Strong classroom engagement",
    body: "Our pupils worked in teams and stayed focused throughout the activity.",
    state: "PENDING",
    createdAt: "2026-07-23T08:50:00.000Z",
  },
] as const;

export const MOCK_AUDIT_EVENTS: readonly MockAuditEvent[] = [
  {
    id: "audit_1001",
    occurredAt: "2026-07-23T11:42:00.000Z",
    actorUserId: "usr_amaka_super_admin",
    action: "role.grant",
    entityType: "User",
    entityId: "usr_chidi_catalogue",
    result: "ALLOWED",
    reason: "Catalogue management responsibility",
  },
  {
    id: "audit_1002",
    occurredAt: "2026-07-23T10:18:00.000Z",
    actorUserId: "usr_amaka_super_admin",
    action: "audit.export",
    entityType: "AuditLog",
    entityId: "july-access-review",
    result: "ALLOWED",
    reason: "Quarterly access review",
  },
  {
    id: "audit_1003",
    occurredAt: "2026-07-23T09:54:00.000Z",
    actorUserId: "usr_chidi_catalogue",
    action: "refunds:create",
    entityType: "Order",
    entityId: "order_1001",
    result: "DENIED",
    reason: "Missing permission and recent authentication",
  },
  {
    id: "audit_1004",
    occurredAt: "2026-07-21T13:25:00.000Z",
    actorUserId: null,
    action: "payment.verified",
    entityType: "Payment",
    entityId: "payment_1002",
    result: "ALLOWED",
    reason: "Paystack reference, amount, and currency matched",
  },
] as const;

export const MOCK_DATABASE = {
  users: MOCK_USERS,
  roles: MOCK_ROLES,
  roleGrants: MOCK_ROLE_GRANTS,
  sessions: MOCK_SESSIONS,
  products: MOCK_PRODUCTS,
  carts: MOCK_CARTS,
  wishlists: MOCK_WISHLISTS,
  orders: MOCK_ORDERS,
  payments: MOCK_PAYMENTS,
  refunds: MOCK_REFUNDS,
  reviews: MOCK_REVIEWS,
  auditEvents: MOCK_AUDIT_EVENTS,
} as const;
