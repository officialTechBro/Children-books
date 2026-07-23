import { AUDIT_FIXTURES } from "@/components/admin/access/access-fixtures";
import { writeAuditEvent } from "@/modules/audit";

import { withAdminPermission } from "../../_security";

function safeCsvCell(value: string): string {
  const formulaSafe = /^[=+\-@]/.test(value) ? `'${value}` : value;
  return `"${formulaSafe.replaceAll('"', '""')}"`;
}

export const GET = withAdminPermission("audit:export", async (_request, _context, actorId) => {
  const columns = ["Time", "Actor", "Action", "Target", "Result", "Reason"];
  const rows = AUDIT_FIXTURES.map((entry) =>
    [entry.occurredAt, entry.actor, entry.action, entry.target, entry.result, entry.reason]
      .map(safeCsvCell)
      .join(","),
  );
  await writeAuditEvent({
    actor: { userId: actorId, sessionId: null, roleKeys: [] },
    action: "audit.export",
    entityType: "AuditLog",
    result: "ALLOWED",
    reason: "User-requested redacted CSV export",
  });
  return new Response([columns.map(safeCsvCell).join(","), ...rows].join("\r\n"), {
    headers: {
      "Content-Disposition": 'attachment; filename="childrenbooks-audit.csv"',
      "Content-Type": "text/csv; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
});
