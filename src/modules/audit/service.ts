import "server-only";

import { createHash } from "node:crypto";

import type { Prisma } from "@prisma/client";

import { prisma } from "@/server/db/prisma";

import { redactAuditValue } from "./redaction";
import type { AuditEventInput, AuditQuery, AuditRecord } from "./types";

function hash(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

function asJson(value: unknown): Prisma.InputJsonValue | undefined {
  if (value === undefined) return undefined;
  return redactAuditValue(value) as Prisma.InputJsonValue;
}

export async function writeAuditEvent(input: AuditEventInput): Promise<string> {
  return prisma.$transaction(async (transaction) => {
    await transaction.$executeRaw`SELECT pg_advisory_xact_lock(hashtext('audit-log-chain'))`;
    const previous = await transaction.auditLog.findFirst({
      orderBy: [{ occurredAt: "desc" }, { id: "desc" }],
      select: { entryHash: true },
    });
    const occurredAt = new Date();
    const before = asJson(input.before);
    const after = asJson(input.after);
    const networkHash = input.networkAddress ? hash(input.networkAddress) : null;
    const userAgentHash = input.userAgent ? hash(input.userAgent.slice(0, 512)) : null;
    const entryHash = hash(
      JSON.stringify({
        occurredAt: occurredAt.toISOString(),
        actor: input.actor,
        action: input.action,
        entityType: input.entityType,
        entityId: input.entityId ?? null,
        result: input.result,
        before,
        after,
        reason: input.reason ?? null,
        previousHash: previous?.entryHash ?? null,
      }),
    );

    const record = await transaction.auditLog.create({
      data: {
        occurredAt,
        actorUserId: input.actor.userId,
        actorSessionId: input.actor.sessionId,
        actorRoleKeys: [...input.actor.roleKeys],
        action: input.action,
        entityType: input.entityType,
        entityId: input.entityId,
        result: input.result,
        before,
        after,
        requestId: input.requestId,
        correlationId: input.correlationId,
        networkHash,
        userAgentHash,
        reason: input.reason,
        previousHash: previous?.entryHash,
        entryHash,
      },
      select: { id: true },
    });
    return record.id;
  });
}

export async function queryAuditEvents(query: AuditQuery): Promise<readonly AuditRecord[]> {
  const limit = Math.min(Math.max(query.limit ?? 50, 1), 200);
  const rows = await prisma.auditLog.findMany({
    where: {
      action: query.action,
      actorUserId: query.actorUserId,
      entityType: query.entityType,
      entityId: query.entityId,
      result: query.result,
      occurredAt:
        query.from || query.to
          ? {
              gte: query.from,
              lte: query.to,
            }
          : undefined,
    },
    orderBy: [{ occurredAt: "desc" }, { id: "desc" }],
    take: limit,
  });
  return rows as readonly AuditRecord[];
}

export function verifyAuditChain(records: readonly AuditRecord[]): boolean {
  return records.every((record, index) => {
    const previous = records[index - 1];
    if (index > 0 && record.previousHash !== previous?.entryHash) return false;
    const expected = hash(
      JSON.stringify({
        occurredAt: record.occurredAt.toISOString(),
        actor: {
          userId: record.actorUserId,
          sessionId: record.actorSessionId,
          roleKeys: record.actorRoleKeys,
        },
        action: record.action,
        entityType: record.entityType,
        entityId: record.entityId,
        result: record.result,
        before: record.before,
        after: record.after,
        reason: record.reason,
        previousHash: record.previousHash,
      }),
    );
    return record.entryHash === expected;
  });
}

export async function auditProtectedRead(
  input: Omit<AuditEventInput, "result"> & { export: boolean },
): Promise<void> {
  await writeAuditEvent({
    ...input,
    action: input.export ? "audit.export" : "audit.view",
    result: "ALLOWED",
  });
}
