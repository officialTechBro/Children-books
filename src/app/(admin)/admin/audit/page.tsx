import { AuditManager } from "@/components/admin/audit/AuditManager";
import { findMockUser, listMockAuditEvents } from "@/lib/fixtures";
import { requireAdminPage } from "@/modules/authorization";
import type { AdminAuditEvent } from "@/types/admin-audit";

export default async function AuditPage() {
  const actor = await requireAdminPage("audit:view");
  const events: AdminAuditEvent[] = listMockAuditEvents().map((event) => ({
    id: event.id,
    occurredAt: event.occurredAt,
    actor: event.actorUserId ? (findMockUser(event.actorUserId)?.name ?? "Deleted user") : "System",
    action: event.action,
    entityType: event.entityType,
    entityId: event.entityId,
    result: event.result,
    reason: event.reason,
  }));

  return <AuditManager initialEvents={events} canExport={actor.permissions.has("audit:export")} />;
}
