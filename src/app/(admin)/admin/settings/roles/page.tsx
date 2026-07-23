import { AccessPageHeader } from "@/components/admin/access/AccessPageHeader";
import { ROLE_FIXTURES } from "@/components/admin/access/access-fixtures";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireAdminPage } from "@/modules/authorization";

export default async function RolesPage() {
  await requireAdminPage("roles:read");
  return (
    <>
      <AccessPageHeader
        eyebrow="Access governance"
        title="Roles"
        description="Keep administration least-privileged. Role changes revoke active sessions and are preserved in the audit trail."
      />
      <div className="grid gap-4 xl:grid-cols-3">
        {ROLE_FIXTURES.map((role) => (
          <Card key={role.key}>
            <CardHeader>
              <CardTitle>{role.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="min-h-16 leading-6 text-muted-foreground">{role.description}</p>
              <div className="mt-5 flex gap-2">
                <Badge variant="secondary">{role.members} members</Badge>
                <Badge variant="outline">{role.permissions} permissions</Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
