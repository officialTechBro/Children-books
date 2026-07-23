export type AuditOutcome = "ALLOWED" | "DENIED" | "FAILED";

export interface AuditActor {
  userId: string | null;
  sessionId: string | null;
  roleKeys: readonly string[];
}

export interface AuditEventInput {
  actor: AuditActor;
  action: string;
  entityType: string;
  entityId?: string;
  result: AuditOutcome;
  before?: unknown;
  after?: unknown;
  requestId?: string;
  correlationId?: string;
  networkAddress?: string;
  userAgent?: string;
  reason?: string;
}

export interface AuditQuery {
  action?: string;
  actorUserId?: string;
  entityType?: string;
  entityId?: string;
  result?: AuditOutcome;
  from?: Date;
  to?: Date;
  limit?: number;
}

export interface AuditRecord {
  id: string;
  occurredAt: Date;
  actorUserId: string | null;
  actorSessionId: string | null;
  actorRoleKeys: readonly string[];
  action: string;
  entityType: string;
  entityId: string | null;
  result: AuditOutcome;
  before: unknown;
  after: unknown;
  reason: string | null;
  previousHash: string | null;
  entryHash: string;
}
