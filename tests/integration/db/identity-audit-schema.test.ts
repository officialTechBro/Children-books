import { readFile } from "node:fs/promises";

import { describe, expect, it } from "vitest";

describe("identity and audit PostgreSQL migration", () => {
  it("defines adapter identity, normalized RBAC, sessions, and audit evidence", async () => {
    const schema = await readFile("prisma/schema.prisma", "utf8");
    for (const model of [
      "User",
      "Account",
      "Session",
      "VerificationToken",
      "RecoveryToken",
      "Role",
      "Permission",
      "RolePermission",
      "UserRoleGrant",
      "AuditLog",
    ]) {
      expect(schema).toContain(`model ${model}`);
    }
  });

  it("owns case-insensitive identity, active grants, final-admin and append-only safeguards", async () => {
    const migration = await readFile("prisma/migrations/001_identity_audit/migration.sql", "utf8");
    expect(migration).toContain('LOWER("email")');
    expect(migration).toContain("user_role_grants_active_unique");
    expect(migration).toContain("prevent_final_super_admin_removal");
    expect(migration).toContain("prevent_audit_log_mutation");
    expect(migration).toContain("REVOKE UPDATE, DELETE, TRUNCATE");
  });
});
