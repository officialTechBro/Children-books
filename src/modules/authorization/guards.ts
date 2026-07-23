import "server-only";

import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { writeAuditEvent } from "@/modules/audit";

import { requirePermission } from "./dal";
import { AuthorizationError } from "./types";

type ProtectedHandler<TContext> = (
  request: NextRequest,
  context: TContext,
  actorId: string,
) => Promise<Response>;

export function withAdminPermission<TContext>(
  permission: string,
  handler: ProtectedHandler<TContext>,
): (request: NextRequest, context: TContext) => Promise<Response> {
  return async (request, context) => {
    try {
      const actor = await requirePermission(permission);
      return await handler(request, context, actor.id);
    } catch (error) {
      const status =
        error instanceof AuthorizationError && error.code === "UNAUTHENTICATED" ? 401 : 403;
      await writeAuditEvent({
        actor: { userId: null, sessionId: null, roleKeys: [] },
        action: `permission.${permission}`,
        entityType: "AdminBoundary",
        result: "DENIED",
        reason: error instanceof Error ? error.message : "Access denied",
      });
      return NextResponse.json({ error: "Access denied" }, { status });
    }
  };
}

export async function parseAdminInput<T>(request: NextRequest, schema: z.ZodType<T>): Promise<T> {
  return schema.parse(await request.json());
}
