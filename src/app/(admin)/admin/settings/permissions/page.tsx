import { AccessPageHeader } from "@/components/admin/access/AccessPageHeader";
import { PERMISSION_FIXTURES } from "@/components/admin/access/access-fixtures";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { requireAdminPage } from "@/modules/authorization";

export default async function PermissionsPage() {
  await requireAdminPage("roles:read");
  return (
    <>
      <AccessPageHeader
        eyebrow="Access governance"
        title="Permissions"
        description="Permissions describe server-enforced capabilities. Hiding a navigation item is never the authorization boundary."
      />
      <Card>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Permission</TableHead>
                <TableHead>Purpose</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {PERMISSION_FIXTURES.map(([key, description]) => (
                <TableRow key={key}>
                  <TableCell>
                    <code className="font-semibold">{key}</code>
                  </TableCell>
                  <TableCell className="whitespace-normal">{description}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
