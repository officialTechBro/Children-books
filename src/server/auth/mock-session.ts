import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";

import { cookies } from "next/headers";

import { getMockAdminIdentity } from "@/lib/fixtures";
import type { AuthorizationUser } from "@/modules/authorization/types";

export const MOCK_SESSION_COOKIE = "childrenbooks.mock-session";
export const MOCK_LOGIN_PASSWORD = "Demo@ChildrenBooks2026";

interface MockSessionPayload {
  userId: string;
  expiresAt: number;
}

function isMockAuthenticationEnabled(): boolean {
  return process.env.NODE_ENV !== "production";
}

function getSigningKey(): string {
  return process.env.AUTH_SECRET ?? "childrenbooks-development-only-mock-session-signing-key";
}

function sign(encodedPayload: string): string {
  return createHmac("sha256", getSigningKey()).update(encodedPayload).digest("base64url");
}

export function createMockSessionValue(userId: string, remember: boolean): string {
  if (!isMockAuthenticationEnabled()) {
    throw new Error("Mock authentication is unavailable in production.");
  }
  const lifetime = remember ? 7 * 24 * 60 * 60 * 1000 : 8 * 60 * 60 * 1000;
  const payload: MockSessionPayload = { userId, expiresAt: Date.now() + lifetime };
  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${encodedPayload}.${sign(encodedPayload)}`;
}

function parseMockSessionValue(value: string): MockSessionPayload | null {
  const [encodedPayload, suppliedSignature] = value.split(".");
  if (!encodedPayload || !suppliedSignature) return null;

  const expectedSignature = sign(encodedPayload);
  const suppliedBuffer = Buffer.from(suppliedSignature);
  const expectedBuffer = Buffer.from(expectedSignature);
  if (
    suppliedBuffer.length !== expectedBuffer.length ||
    !timingSafeEqual(suppliedBuffer, expectedBuffer)
  ) {
    return null;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8"),
    ) as MockSessionPayload;
    if (
      typeof payload.userId !== "string" ||
      typeof payload.expiresAt !== "number" ||
      payload.expiresAt <= Date.now()
    ) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export async function getMockAuthorizationUser(): Promise<AuthorizationUser | null> {
  if (!isMockAuthenticationEnabled()) return null;
  const cookieValue = (await cookies()).get(MOCK_SESSION_COOKIE)?.value;
  if (!cookieValue) return null;

  const payload = parseMockSessionValue(cookieValue);
  if (!payload) return null;
  const identity = getMockAdminIdentity(payload.userId);
  if (!identity) return null;

  return {
    id: identity.user.id,
    name: identity.user.name,
    email: identity.user.email,
    sessionId: `mock:${identity.user.id}`,
    lastAuthenticatedAt: new Date(),
    roles: identity.roles.map((role) => role.key),
    permissions: identity.permissions,
  };
}
