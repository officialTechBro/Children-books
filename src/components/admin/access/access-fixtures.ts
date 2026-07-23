import {
  MOCK_PERMISSIONS,
  MOCK_ROLE_GRANTS,
  MOCK_ROLES,
  findMockUser,
  listMockAuditEvents,
} from "@/lib/fixtures";

const PERMISSION_DESCRIPTIONS: Readonly<Record<(typeof MOCK_PERMISSIONS)[number], string>> = {
  "dashboard:view": "View the administration overview",
  "products:read": "View catalogue and inventory details",
  "products:write": "Create and edit educational products",
  "products:publish": "Publish educational product content",
  "orders:read": "View minimized order details",
  "orders:manage": "Advance valid order lifecycle states",
  "customers:read": "View minimized customer profiles",
  "customers:manage": "Manage customer account status",
  "reviews:moderate": "Approve or reject eligible product reviews",
  "refunds:create": "Initiate a refund after recent authentication",
  "audit:view": "View redacted security and administration activity",
  "audit:export": "Export safe audit records; every export is itself audited",
  "roles:read": "View roles, permissions, and active grants",
  "roles:manage": "Grant and revoke roles with step-up verification",
  "settings:read": "View non-secret platform configuration",
};

export const ROLE_FIXTURES = MOCK_ROLES.map((role) => ({
  key: role.key,
  name: role.name,
  description: role.description,
  members: MOCK_ROLE_GRANTS.filter((grant) => grant.roleId === role.id && grant.revokedAt === null)
    .length,
  permissions: role.permissionKeys.length,
}));

export const PERMISSION_FIXTURES = MOCK_PERMISSIONS.map(
  (permission) => [permission, PERMISSION_DESCRIPTIONS[permission]] as const,
);

const dateFormatter = new Intl.DateTimeFormat("en-NG", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Lagos",
});

export const AUDIT_FIXTURES = listMockAuditEvents().map((event) => ({
  id: event.id,
  occurredAt: dateFormatter.format(new Date(event.occurredAt)),
  actor: event.actorUserId ? (findMockUser(event.actorUserId)?.name ?? "Deleted user") : "System",
  action: event.action,
  target: `${event.entityType} · ${event.entityId}`,
  result:
    event.result === "ALLOWED"
      ? ("Allowed" as const)
      : event.result === "DENIED"
        ? ("Denied" as const)
        : ("Failed" as const),
  reason: event.reason,
}));
