import { KeyRound, ScrollText, ShieldCheck, UserCog, Users } from "lucide-react";

import { CreateManagedUserDialog } from "@/components/admin/access/CreateManagedUserDialog";
import { AppLink } from "@/components/navigation/AppLink";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MOCK_PERMISSIONS, MOCK_ROLE_GRANTS, MOCK_ROLES } from "@/lib/fixtures";
import { requireAdminPage } from "@/modules/authorization";

const roleTones = [
  "bg-primary/10 text-primary",
  "bg-[#ff7a59]/10 text-[#e85d3d]",
  "bg-accent/30 text-amber-700",
] as const;

export default async function RolesPage() {
  const actor = await requireAdminPage("roles:read");
  const activeGrants = MOCK_ROLE_GRANTS.filter((grant) => grant.revokedAt === null);

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge variant="secondary" className="mb-3">
            Access governance
          </Badge>
          <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Access control
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Review roles, permissions, and active assignments across the administration workspace.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {actor.roles.includes("super-admin") ? (
            <CreateManagedUserDialog permissions={MOCK_PERMISSIONS} />
          ) : null}
          <Button
            nativeButton={false}
            variant="outline"
            size="lg"
            render={<AppLink href="/admin/settings/permissions" />}
          >
            <KeyRound aria-hidden="true" />
            View permissions
          </Button>
        </div>
      </section>

      <section aria-label="Access summary" className="grid gap-4 sm:grid-cols-3">
        {[
          {
            label: "Defined roles",
            value: MOCK_ROLES.length,
            icon: ShieldCheck,
            tone: "bg-primary/10 text-primary",
          },
          {
            label: "Active assignments",
            value: activeGrants.length,
            icon: UserCog,
            tone: "bg-success/10 text-success",
          },
          {
            label: "Permissions",
            value: MOCK_PERMISSIONS.length,
            icon: KeyRound,
            tone: "bg-accent/30 text-amber-700",
          },
        ].map((metric) => {
          const Icon = metric.icon;
          return (
            <Card key={metric.label} className="border-0 shadow-sm ring-1 ring-slate-200/80">
              <CardContent className="flex items-center gap-3">
                <span className={`grid size-10 place-items-center rounded-xl ${metric.tone}`}>
                  <Icon aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs text-muted-foreground">{metric.label}</p>
                  <p className="text-xl font-bold">{metric.value}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <section aria-labelledby="role-heading">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 id="role-heading" className="font-heading text-xl font-semibold">
              Administration roles
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Least-privilege role definitions backed by server-side permissions.
            </p>
          </div>
        </div>
        <div className="grid gap-4 xl:grid-cols-3">
          {MOCK_ROLES.map((role, index) => {
            const memberCount = activeGrants.filter((grant) => grant.roleId === role.id).length;
            return (
              <Card
                key={role.key}
                className="border-0 shadow-sm ring-1 ring-slate-200/80 transition-shadow hover:shadow-md"
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`grid size-11 place-items-center rounded-2xl ${roleTones[index % roleTones.length]}`}
                    >
                      <Users aria-hidden="true" />
                    </span>
                    <Badge variant="outline">{memberCount} members</Badge>
                  </div>
                  <CardTitle className="mt-3 text-lg">{role.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="min-h-16 leading-6 text-muted-foreground">{role.description}</p>
                  <div className="mt-5 border-t pt-4">
                    <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                      {role.permissionKeys.length} permissions
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {role.permissionKeys.slice(0, 4).map((permission) => (
                        <Badge
                          key={permission}
                          variant="secondary"
                          className="font-mono text-[0.65rem]"
                        >
                          {permission}
                        </Badge>
                      ))}
                      {role.permissionKeys.length > 4 ? (
                        <Badge variant="outline">+{role.permissionKeys.length - 4}</Badge>
                      ) : null}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <Card className="border-0 bg-slate-950 text-white shadow-lg">
        <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-blue-200">
              <ScrollText aria-hidden="true" />
            </span>
            <div>
              <p className="font-semibold">Every access change is auditable</p>
              <p className="mt-1 text-sm text-slate-400">
                Role grants, revocations, and denied actions are preserved in the audit trail.
              </p>
            </div>
          </div>
          <Button nativeButton={false} variant="secondary" render={<AppLink href="/admin/audit" />}>
            View audit activity
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
