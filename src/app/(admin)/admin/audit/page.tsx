import { AccessPageHeader } from "@/components/admin/access/AccessPageHeader";
import { AuditTable } from "@/components/admin/access/AuditTable";
import { AppLink } from "@/components/navigation/AppLink";
import { requireAdminPage } from "@/modules/authorization";

export default async function AuditPage() {
  await requireAdminPage("audit:view");
  return (
    <>
      <AccessPageHeader
        eyebrow="Tamper-evident evidence"
        title="Audit activity"
        description="Search redacted administrative evidence. Viewing and exporting this evidence creates a separate audit event."
      />
      <div className="mb-4 flex justify-end">
        <AppLink href="/api/admin/audit/export" appearance="button">
          Export redacted CSV
        </AppLink>
      </div>
      <AuditTable />
    </>
  );
}
