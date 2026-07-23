import "server-only";

import { getServerSession } from "next-auth";

import { writeAuditEvent } from "@/modules/audit";
import { authOptions } from "@/server/auth/config";
import { getMockAuthorizationUser } from "@/server/auth/mock-session";
import { prisma } from "@/server/db/prisma";

import { AuthorizationError, type AuthorizationUser, type OwnedResource } from "./types";

const RECENT_AUTHENTICATION_WINDOW_MS = 15 * 60 * 1000;

export async function requireUser(): Promise<AuthorizationUser> {
  const mockUser = await getMockAuthorizationUser();
  if (mockUser) return mockUser;

  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;
  if (!userId) {
    throw new AuthorizationError("UNAUTHENTICATED", "Please sign in to continue.");
  }

  const user = await prisma.user.findFirst({
    where: { id: userId, disabledAt: null, deletedAt: null },
    select: {
      id: true,
      name: true,
      email: true,
      lastAuthenticatedAt: true,
      sessions: {
        where: { revokedAt: null, expires: { gt: new Date() } },
        orderBy: { lastSeenAt: "desc" },
        take: 1,
        select: { id: true, createdAt: true },
      },
      roleGrants: {
        where: {
          revokedAt: null,
          validFrom: { lte: new Date() },
          OR: [{ validUntil: null }, { validUntil: { gt: new Date() } }],
        },
        select: {
          role: {
            select: {
              key: true,
              permissions: { select: { permission: { select: { key: true } } } },
            },
          },
        },
      },
    },
  });

  if (!user || !user.sessions[0]) {
    throw new AuthorizationError("UNAUTHENTICATED", "Your session has expired.");
  }

  const authorizationUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    sessionId: user.sessions[0].id,
    lastAuthenticatedAt: user.lastAuthenticatedAt,
    roles: user.roleGrants.map(({ role }) => role.key),
    permissions: new Set(
      user.roleGrants.flatMap(({ role }) =>
        role.permissions.map(({ permission }) => permission.key),
      ),
    ),
  };
  const isAdministrator = authorizationUser.roles.some(
    (role) => role === "super-admin" || role === "admin" || role.startsWith("admin-"),
  );
  const adminSessionExpired =
    isAdministrator && Date.now() - user.sessions[0].createdAt.getTime() > 8 * 60 * 60 * 1000;
  if (adminSessionExpired) {
    await prisma.session.update({
      where: { id: user.sessions[0].id },
      data: { revokedAt: new Date(), revocationReason: "ADMIN_TTL_EXPIRED" },
    });
    throw new AuthorizationError("UNAUTHENTICATED", "Your administrative session has expired.");
  }
  return authorizationUser;
}

export async function requirePermission(permission: string): Promise<AuthorizationUser> {
  const user = await requireUser();
  if (!user.permissions.has(permission)) {
    await writeAuditEvent({
      actor: { userId: user.id, sessionId: user.sessionId, roleKeys: user.roles },
      action: `permission.${permission}`,
      entityType: "AuthorizationDecision",
      result: "DENIED",
      reason: "Missing permission",
    });
    throw new AuthorizationError("FORBIDDEN", "You do not have permission to perform this action.");
  }
  return user;
}

export function requireOwnership<T extends OwnedResource>(
  user: Pick<AuthorizationUser, "id" | "permissions">,
  resource: T | null,
  overridePermission?: string,
): T {
  if (!resource) {
    throw new AuthorizationError("NOT_FOUND", "The requested resource was not found.");
  }
  if (
    resource.ownerId !== user.id &&
    (!overridePermission || !user.permissions.has(overridePermission))
  ) {
    throw new AuthorizationError("NOT_FOUND", "The requested resource was not found.");
  }
  return resource;
}

export function requireRecentAuthentication(
  user: Pick<AuthorizationUser, "lastAuthenticatedAt">,
  now = new Date(),
  windowMs = RECENT_AUTHENTICATION_WINDOW_MS,
): void {
  if (!user.lastAuthenticatedAt || now.getTime() - user.lastAuthenticatedAt.getTime() > windowMs) {
    throw new AuthorizationError(
      "RECENT_AUTHENTICATION_REQUIRED",
      "Please confirm your identity to continue.",
    );
  }
}
