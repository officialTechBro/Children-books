import { ArrowLeft, KeyRound, ShieldCheck } from "lucide-react";

import { PERMISSION_FIXTURES } from "@/components/admin/access/access-fixtures";
import { AppLink } from "@/components/navigation/AppLink";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
    <div className="space-y-6">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge variant="secondary" className="mb-3">
            Access governance
          </Badge>
          <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Permissions
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Review server-enforced capabilities available to administrative roles.
          </p>
        </div>
        <Button
          nativeButton={false}
          variant="outline"
          render={<AppLink href="/admin/settings/roles" />}
        >
          <ArrowLeft aria-hidden="true" />
          Back to access control
        </Button>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <Card className="border-0 shadow-sm ring-1 ring-slate-200/80">
          <CardContent className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
              <KeyRound aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs text-muted-foreground">Defined permissions</p>
              <p className="text-xl font-bold">{PERMISSION_FIXTURES.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm ring-1 ring-slate-200/80">
          <CardContent className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-success/10 text-success">
              <ShieldCheck aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs text-muted-foreground">Enforcement</p>
              <p className="font-semibold">Server-side authorization</p>
            </div>
          </CardContent>
        </Card>
      </section>

      <Card className="gap-0 border-0 py-0 shadow-sm ring-1 ring-slate-200/80">
        <CardContent className="px-0">
          <Table>
            <TableHeader className="bg-slate-50/80">
              <TableRow>
                <TableHead className="pl-4">Permission</TableHead>
                <TableHead className="hidden sm:table-cell">Purpose</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {PERMISSION_FIXTURES.map(([key, description]) => (
                <TableRow key={key}>
                  <TableCell className="pl-4">
                    <code className="font-semibold text-primary">{key}</code>
                    <p className="mt-1 whitespace-normal text-xs text-muted-foreground sm:hidden">
                      {description}
                    </p>
                  </TableCell>
                  <TableCell className="hidden whitespace-normal sm:table-cell">
                    {description}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
