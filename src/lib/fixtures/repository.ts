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
