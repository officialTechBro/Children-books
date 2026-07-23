import {
  Banknote,
  Bell,
  CreditCard,
  Globe2,
  KeyRound,
  MapPin,
  Settings,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";

import { AppLink } from "@/components/navigation/AppLink";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { requireAdminPage } from "@/modules/authorization";

const storeConfiguration = [
  { label: "Store name", value: "ChildrenBooks", icon: ShoppingBag },
  { label: "Primary market", value: "Nigeria", icon: MapPin },
  { label: "Currency", value: "NGN · Nigerian Naira", icon: Banknote },
  { label: "Timezone", value: "Africa/Lagos", icon: Globe2 },
] as const;

export default async function AdminSettingsPage() {
  const actor = await requireAdminPage("settings:read");

  return (
    <div className="space-y-6">
      <section>
        <Badge variant="secondary" className="mb-3">
          Platform configuration
        </Badge>
        <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">Settings</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Review the operational defaults and integrations that power the ChildrenBooks store.
        </p>
      </section>

      <section
        aria-label="Configuration summary"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {storeConfiguration.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.label} className="border-0 shadow-sm ring-1 ring-slate-200/80">
              <CardContent className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="truncate font-semibold">{item.value}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <section className="grid gap-5 xl:grid-cols-[minmax(0,1.3fr)_minmax(19rem,0.7fr)]">
        <Card className="border-0 shadow-sm ring-1 ring-slate-200/80">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Settings aria-hidden="true" className="text-primary" />
              Store operations
            </CardTitle>
          </CardHeader>
          <CardContent className="divide-y">
            {[
              {
                icon: CreditCard,
                title: "Payment provider",
                description: "Paystack · server-side verification enabled",
                status: "Connected",
              },
              {
                icon: Bell,
                title: "Operational notifications",
                description: "Order, payment, and low-stock alerts",
                status: "Enabled",
              },
              {
                icon: Globe2,
                title: "Storefront visibility",
                description: "Public catalogue and checkout routes",
                status: "Live",
              },
            ].map((setting) => {
              const Icon = setting.icon;
              return (
                <div
                  key={setting.title}
                  className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-600">
                    <Icon aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{setting.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{setting.description}</p>
                  </div>
                  <Badge variant="outline" className="bg-success/10 text-success">
                    {setting.status}
                  </Badge>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card className="border-0 bg-slate-950 text-white shadow-lg">
          <CardHeader>
            <span className="mb-2 grid size-11 place-items-center rounded-2xl bg-white/10 text-blue-200">
              <ShieldCheck aria-hidden="true" />
            </span>
            <CardTitle className="text-lg text-white">Your administrative access</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-6 text-slate-400">
              Signed in as <strong className="text-white">{actor.name ?? actor.email}</strong>.
            </p>
            <Separator className="my-4 bg-white/10" />
            <p className="text-xs tracking-wide text-slate-500 uppercase">Assigned roles</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {actor.roles.map((role) => (
                <Badge key={role} className="bg-primary/25 text-blue-200 capitalize">
                  {role.replaceAll("-", " ")}
                </Badge>
              ))}
            </div>
            {actor.permissions.has("roles:read") ? (
              <Button
                nativeButton={false}
                className="mt-5 w-full"
                variant="secondary"
                render={<AppLink href="/admin/settings/roles" />}
              >
                <KeyRound aria-hidden="true" />
                Review access control
              </Button>
            ) : null}
          </CardContent>
        </Card>
      </section>

      <Card className="border-0 shadow-sm ring-1 ring-slate-200/80">
        <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold">Configuration changes are protected</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Secrets remain server-only, sensitive changes require authorization, and actions are
              written to the audit trail.
            </p>
          </div>
          <Badge variant="secondary" className="shrink-0">
            Secure by default
          </Badge>
        </CardContent>
      </Card>
    </div>
  );
}
