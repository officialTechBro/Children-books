CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TYPE "AuditResult" AS ENUM ('ALLOWED', 'DENIED', 'FAILED');

CREATE TABLE "users" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "name" text,
  "email" text,
  "emailVerified" timestamptz(6),
  "image" text,
  "passwordHash" text,
  "lastAuthenticatedAt" timestamptz(6),
  "disabledAt" timestamptz(6),
  "deletedAt" timestamptz(6),
  "createdAt" timestamptz(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" timestamptz(6) NOT NULL,
  "version" integer NOT NULL DEFAULT 1
);

CREATE TABLE "accounts" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "userId" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "type" text NOT NULL,
  "provider" text NOT NULL,
  "providerAccountId" text NOT NULL,
  "refresh_token" text,
  "access_token" text,
  "expires_at" integer,
  "token_type" text,
  "scope" text,
  "id_token" text,
  "session_state" text,
  CONSTRAINT "accounts_provider_providerAccountId_key" UNIQUE ("provider", "providerAccountId")
);

CREATE TABLE "sessions" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "sessionToken" text NOT NULL UNIQUE,
  "userId" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "expires" timestamptz(6) NOT NULL,
  "createdAt" timestamptz(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "lastSeenAt" timestamptz(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "rotatedAt" timestamptz(6),
  "revokedAt" timestamptz(6),
  "revocationReason" text,
  "authenticationLevel" integer NOT NULL DEFAULT 1
);

CREATE TABLE "verification_tokens" (
  "identifier" text NOT NULL,
  "token" text NOT NULL UNIQUE,
  "expires" timestamptz(6) NOT NULL,
  CONSTRAINT "verification_tokens_identifier_token_key" UNIQUE ("identifier", "token")
);

CREATE TABLE "recovery_tokens" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "userId" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "tokenHash" text NOT NULL UNIQUE,
  "expiresAt" timestamptz(6) NOT NULL,
  "consumedAt" timestamptz(6),
  "createdAt" timestamptz(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "roles" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "key" text NOT NULL UNIQUE,
  "name" text NOT NULL,
  "description" text,
  "isSystem" boolean NOT NULL DEFAULT false,
  "createdAt" timestamptz(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" timestamptz(6) NOT NULL,
  "version" integer NOT NULL DEFAULT 1
);

CREATE TABLE "permissions" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "key" text NOT NULL UNIQUE,
  "description" text NOT NULL,
  "createdAt" timestamptz(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "role_permissions" (
  "roleId" uuid NOT NULL REFERENCES "roles"("id") ON DELETE CASCADE,
  "permissionId" uuid NOT NULL REFERENCES "permissions"("id") ON DELETE CASCADE,
  PRIMARY KEY ("roleId", "permissionId")
);

CREATE TABLE "user_role_grants" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "userId" uuid NOT NULL REFERENCES "users"("id") ON DELETE RESTRICT,
  "roleId" uuid NOT NULL REFERENCES "roles"("id") ON DELETE RESTRICT,
  "grantedBy" uuid,
  "validFrom" timestamptz(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "validUntil" timestamptz(6),
  "revokedAt" timestamptz(6),
  "reason" text,
  "createdAt" timestamptz(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "audit_logs" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "occurredAt" timestamptz(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "actorUserId" uuid REFERENCES "users"("id") ON DELETE SET NULL,
  "actorSessionId" text,
  "actorRoleKeys" text[] NOT NULL,
  "action" text NOT NULL,
  "entityType" text NOT NULL,
  "entityId" text,
  "result" "AuditResult" NOT NULL,
  "before" jsonb,
  "after" jsonb,
  "requestId" text,
  "correlationId" text,
  "networkHash" text,
  "userAgentHash" text,
  "reason" text,
  "previousHash" text,
  "entryHash" text NOT NULL UNIQUE
);

CREATE INDEX "accounts_userId_idx" ON "accounts" ("userId");
CREATE INDEX "sessions_userId_revokedAt_expires_idx" ON "sessions" ("userId", "revokedAt", "expires");
CREATE INDEX "recovery_tokens_userId_expiresAt_idx" ON "recovery_tokens" ("userId", "expiresAt");
CREATE INDEX "role_permissions_permissionId_idx" ON "role_permissions" ("permissionId");
CREATE INDEX "user_role_grants_userId_revokedAt_validUntil_idx"
  ON "user_role_grants" ("userId", "revokedAt", "validUntil");
CREATE INDEX "user_role_grants_roleId_revokedAt_idx"
  ON "user_role_grants" ("roleId", "revokedAt");
CREATE INDEX "audit_logs_actorUserId_occurredAt_idx"
  ON "audit_logs" ("actorUserId", "occurredAt" DESC);
CREATE INDEX "audit_logs_entityType_entityId_occurredAt_idx"
  ON "audit_logs" ("entityType", "entityId", "occurredAt" DESC);
CREATE INDEX "audit_logs_action_result_occurredAt_idx"
  ON "audit_logs" ("action", "result", "occurredAt" DESC);

-- Identity comparisons are case-insensitive without changing the display value.
CREATE UNIQUE INDEX "users_email_ci_unique"
  ON "users" (LOWER("email"))
  WHERE "email" IS NOT NULL AND "deletedAt" IS NULL;

-- A user can hold a role only once while the grant is active.
CREATE UNIQUE INDEX "user_role_grants_active_unique"
  ON "user_role_grants" ("userId", "roleId")
  WHERE "revokedAt" IS NULL;

CREATE INDEX "audit_logs_occurred_at_brin"
  ON "audit_logs" USING BRIN ("occurredAt");

CREATE OR REPLACE FUNCTION prevent_audit_log_mutation()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  RAISE EXCEPTION 'audit_logs are append-only';
END;
$$;

CREATE TRIGGER "audit_logs_append_only"
BEFORE UPDATE OR DELETE ON "audit_logs"
FOR EACH ROW EXECUTE FUNCTION prevent_audit_log_mutation();

CREATE OR REPLACE FUNCTION prevent_final_super_admin_removal()
RETURNS trigger
LANGUAGE plpgsql
AS $$
DECLARE
  super_admin_role_id uuid;
  active_count integer;
BEGIN
  PERFORM pg_advisory_xact_lock(hashtext('final-super-admin'));
  SELECT "id" INTO super_admin_role_id FROM "roles" WHERE "key" = 'super-admin';
  IF OLD."roleId" = super_admin_role_id
     AND OLD."revokedAt" IS NULL
     AND (TG_OP = 'DELETE' OR NEW."revokedAt" IS NOT NULL) THEN
    SELECT COUNT(*) INTO active_count
      FROM "user_role_grants"
      WHERE "roleId" = super_admin_role_id AND "revokedAt" IS NULL;
    IF active_count <= 1 THEN
      RAISE EXCEPTION 'cannot remove the final super-admin';
    END IF;
  END IF;
  RETURN CASE WHEN TG_OP = 'DELETE' THEN OLD ELSE NEW END;
END;
$$;

CREATE TRIGGER "preserve_final_super_admin"
BEFORE UPDATE OR DELETE ON "user_role_grants"
FOR EACH ROW EXECUTE FUNCTION prevent_final_super_admin_removal();

-- Production provisioning must replace app_runtime with the deployment role.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'app_runtime') THEN
    REVOKE UPDATE, DELETE, TRUNCATE ON "audit_logs" FROM app_runtime;
    GRANT SELECT, INSERT ON "audit_logs" TO app_runtime;
  END IF;
END;
$$;
