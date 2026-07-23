import { describe, expect, it } from "vitest";

import {
  AuthorizationError,
  requireOwnership,
  requireRecentAuthentication,
} from "@/modules/authorization";

describe("authorization invariants", () => {
  it("returns not-found for an IDOR attempt instead of disclosing ownership", () => {
    const actor = { id: "user-a", permissions: new Set<string>() };
    expect(() => requireOwnership(actor, { ownerId: "user-b" })).toThrowError(
      expect.objectContaining({ code: "NOT_FOUND" }),
    );
  });

  it("allows explicit administrative ownership override", () => {
    const resource = { ownerId: "user-b", orderNumber: "CB-1042" };
    const actor = { id: "admin-a", permissions: new Set(["orders:read:any"]) };
    expect(requireOwnership(actor, resource, "orders:read:any")).toBe(resource);
  });

  it("requires recent authentication for privileged changes", () => {
    expect(() =>
      requireRecentAuthentication(
        { lastAuthenticatedAt: new Date("2026-07-23T10:00:00Z") },
        new Date("2026-07-23T10:16:00Z"),
      ),
    ).toThrow(AuthorizationError);
  });

  it("accepts an authentication inside the configured step-up window", () => {
    expect(() =>
      requireRecentAuthentication(
        { lastAuthenticatedAt: new Date("2026-07-23T10:00:00Z") },
        new Date("2026-07-23T10:14:59Z"),
      ),
    ).not.toThrow();
  });
});
