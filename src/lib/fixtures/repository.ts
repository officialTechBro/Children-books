import {
  MOCK_AUDIT_EVENTS,
  MOCK_ORDERS,
  MOCK_PRODUCTS,
  MOCK_ROLE_GRANTS,
  MOCK_ROLES,
  MOCK_SESSIONS,
  MOCK_USERS,
  type MockAuditEvent,
  type MockOrder,
  type MockProduct,
  type MockRole,
  type MockSession,
  type MockUser,
} from "./database";

export interface MockAdminIdentity {
  user: MockUser;
  roles: readonly MockRole[];
  permissions: ReadonlySet<string>;
  sessions: readonly MockSession[];
}

export function findMockUser(userId: string): MockUser | null {
  return MOCK_USERS.find((user) => user.id === userId) ?? null;
}

export function findMockUserByEmail(email: string): MockUser | null {
  const normalizedEmail = email.trim().toLowerCase();
  return MOCK_USERS.find((user) => user.email.toLowerCase() === normalizedEmail) ?? null;
}

export function findMockProduct(productId: number): MockProduct | null {
  return MOCK_PRODUCTS.find((product) => product.id === productId) ?? null;
}

export function listMockOrdersForCustomer(customerId: string): readonly MockOrder[] {
  return MOCK_ORDERS.filter((order) => order.customerId === customerId);
}

export function getMockAdminIdentity(userId: string): MockAdminIdentity | null {
  const user = findMockUser(userId);
  if (!user) return null;

  const activeRoleIds = MOCK_ROLE_GRANTS.filter(
    (grant) => grant.userId === userId && grant.revokedAt === null,
  ).map((grant) => grant.roleId);
  const roles = MOCK_ROLES.filter((role) => activeRoleIds.includes(role.id));

  return {
    user,
    roles,
    permissions: new Set(roles.flatMap((role) => role.permissionKeys)),
    sessions: MOCK_SESSIONS.filter((session) => session.userId === userId),
  };
}

export function listMockAuditEvents(): readonly MockAuditEvent[] {
  return [...MOCK_AUDIT_EVENTS].sort((left, right) =>
    right.occurredAt.localeCompare(left.occurredAt),
  );
}

export function getMockAdminSummary(): {
  revenueNaira: number;
  orderCount: number;
  customerCount: number;
  lowStockCount: number;
} {
  return {
    revenueNaira: MOCK_ORDERS.filter((order) => order.paidAt !== null).reduce(
      (total, order) => total + order.totalNaira,
      0,
    ),
    orderCount: MOCK_ORDERS.length,
    customerCount: MOCK_USERS.filter((user) =>
      ["PARENT", "TEACHER", "SCHOOL_BUYER"].includes(user.kind),
    ).length,
    lowStockCount: MOCK_PRODUCTS.filter(
      (product) => product.stockQuantity <= product.lowStockThreshold,
    ).length,
  };
}

export interface MockAdminDashboard {
  actor: { id: string; name: string; email: string; role: string };
  summary: {
    revenueNaira: number;
    orderCount: number;
    customerCount: number;
    lowStockCount: number;
    productCount: number;
    paidOrderCount: number;
    processingOrderCount: number;
  };
  revenueSeries: readonly { label: string; revenueNaira: number; orderCount: number }[];
  categorySales: readonly { name: string; value: number }[];
  inventory: readonly { category: string; available: number }[];
  recentOrders: readonly {
    id: string;
    customer: string;
    totalNaira: number;
    status: MockOrder["status"];
  }[];
}

export function getMockAdminDashboard(userId: string): MockAdminDashboard | null {
  const identity = getMockAdminIdentity(userId);
  if (!identity) return null;

  const revenueByDate = new Map<string, { revenueNaira: number; orderCount: number }>();
  for (const order of MOCK_ORDERS) {
    const date = order.createdAt.slice(0, 10);
    const current = revenueByDate.get(date) ?? { revenueNaira: 0, orderCount: 0 };
    revenueByDate.set(date, {
      revenueNaira: current.revenueNaira + (order.paidAt ? order.totalNaira : 0),
      orderCount: current.orderCount + 1,
    });
  }

  const paidCategoryTotals = new Map<string, number>();
  for (const order of MOCK_ORDERS.filter((record) => record.paidAt !== null)) {
    for (const item of order.items) {
      const product = findMockProduct(item.productId);
      if (!product) continue;
      paidCategoryTotals.set(
        product.category,
        (paidCategoryTotals.get(product.category) ?? 0) + item.unitPriceNaira * item.quantity,
      );
    }
  }
  const categoryRevenue = [...paidCategoryTotals.values()].reduce(
    (total, value) => total + value,
    0,
  );

  const inventoryByCategory = new Map<string, number>();
  for (const product of MOCK_PRODUCTS.filter(
    (record) => record.publicationStatus === "PUBLISHED",
  )) {
    inventoryByCategory.set(
      product.category,
      (inventoryByCategory.get(product.category) ?? 0) + product.stockQuantity,
    );
  }

  const baseSummary = getMockAdminSummary();
  return {
    actor: {
      id: identity.user.id,
      name: identity.user.name,
      email: identity.user.email,
      role: identity.roles[0]?.name ?? "Administrator",
    },
    summary: {
      ...baseSummary,
      productCount: MOCK_PRODUCTS.filter((product) => product.publicationStatus === "PUBLISHED")
        .length,
      paidOrderCount: MOCK_ORDERS.filter((order) => order.paidAt !== null).length,
      processingOrderCount: MOCK_ORDERS.filter((order) => order.status === "PROCESSING").length,
    },
    revenueSeries: [...revenueByDate.entries()]
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([date, value]) => ({
        label: new Intl.DateTimeFormat("en-NG", {
          day: "numeric",
          month: "short",
          timeZone: "UTC",
        }).format(new Date(`${date}T00:00:00.000Z`)),
        ...value,
      })),
    categorySales: [...paidCategoryTotals.entries()]
      .sort((left, right) => right[1] - left[1])
      .map(([name, total]) => ({
        name,
        value: categoryRevenue === 0 ? 0 : Math.round((total / categoryRevenue) * 100),
      })),
    inventory: [...inventoryByCategory.entries()]
      .sort((left, right) => right[1] - left[1])
      .slice(0, 6)
      .map(([category, available]) => ({ category, available })),
    recentOrders: [...MOCK_ORDERS]
      .sort((left, right) => right.createdAt.localeCompare(left.createdAt))
      .slice(0, 4)
      .map((order) => ({
        id: order.orderNumber,
        customer: findMockUser(order.customerId)?.name ?? "Unknown customer",
        totalNaira: order.totalNaira,
        status: order.status,
      })),
  };
}
