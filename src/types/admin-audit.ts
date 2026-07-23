import type { AuditOutcome } from "@/modules/audit/types";

export interface AdminAuditEvent {
  id: string;
  occurredAt: string;
  actor: string;
  action: string;
  entityType: string;
  entityId: string;
  result: AuditOutcome;
  reason: string;
}
