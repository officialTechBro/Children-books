import "server-only";

import { prisma } from "@/server/db/prisma";

import { writeAuditEvent } from "../audit";
import { requirePermission, requireRecentAuthentication } from "./dal";
import { AuthorizationError } from "./types";

export interface ChangeRoleInput {
  targetUserId: string;
  roleKey: string;
  action: "grant" | "revoke";
  reason: string;
  expectedUserVersion: number;
}

export async function changeUserRole(input: ChangeRoleInput): Promise<void> {
  const actor = await requirePermission("roles:manage");
  requireRecentAuthentication(actor);
  if (actor.id === input.targetUserId) {
    throw new AuthorizationError("FORBIDDEN", "You cannot change your own privileged access.");
  }
  if (input.reason.trim().length < 8) {
    throw new AuthorizationError("CONFLICT", "A meaningful reason is required.");
  }

  await prisma.$transaction(async (transaction) => {
    const target = await transaction.user.findUnique({
      where: { id: input.targetUserId },
      select: { version: true },
    });
    if (!target) throw new AuthorizationError("NOT_FOUND", "User not found.");
    if (target.version !== input.expectedUserVersion) {
      throw new AuthorizationError("CONFLICT", "The user changed. Refresh and try again.");
    }

    const role = await transaction.role.findUnique({
      where: { key: input.roleKey },
      select: { id: true, key: true },
    });
    if (!role) throw new AuthorizationError("NOT_FOUND", "Role not found.");

    if (input.action === "grant") {
      await transaction.userRoleGrant.create({
        data: {
          userId: input.targetUserId,
          roleId: role.id,
          grantedBy: actor.id,
          reason: input.reason.trim(),
        },
      });
    } else {
      const grant = await transaction.userRoleGrant.findFirst({
        where: { userId: input.targetUserId, roleId: role.id, revokedAt: null },
        select: { id: true },
      });
      if (!grant) throw new AuthorizationError("NOT_FOUND", "Active role grant not found.");
      await transaction.userRoleGrant.update({
        where: { id: grant.id },
        data: { revokedAt: new Date(), reason: input.reason.trim() },
      });
    }

    await transaction.user.update({
      where: { id: input.targetUserId },
      data: { version: { increment: 1 } },
    });
    await transaction.session.updateMany({
      where: { userId: input.targetUserId, revokedAt: null },
      data: { revokedAt: new Date(), revocationReason: "ROLE_CHANGED" },
    });
  });

  await writeAuditEvent({
    actor: { userId: actor.id, sessionId: actor.sessionId, roleKeys: actor.roles },
    action: `role.${input.action}`,
    entityType: "User",
    entityId: input.targetUserId,
    result: "ALLOWED",
    after: { roleKey: input.roleKey },
    reason: input.reason.trim(),
  });
}
