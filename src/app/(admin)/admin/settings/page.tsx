import { ShieldCheck } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireAdminPage } from "@/modules/authorization";

export default async function AdminSettingsPage() {
  const actor = await requireAdminPage("settings:read");
  return (
    <>
      <h1 className="font-heading text-3xl font-semibold">Settings</h1>
      <p className="mt-2 text-muted-foreground">
        Review operational store configuration and your access level.
      </p>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Store configuration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <p>
              <strong>Store:</strong> ChildrenBooks
            </p>
            <p>
              <strong>Market:</strong> Nigeria
            </p>
            <p>
              <strong>Currency:</strong> NGN
            </p>
            <p>
              <strong>Payment provider:</strong> Paystack
            </p>
          </CardContent>
        </Card>
        <Alert>
          <ShieldCheck aria-hidden="true" />
          <AlertTitle>Your access</AlertTitle>
          <AlertDescription>
            Signed in as {actor.name ?? actor.email ?? "administrator"} with{" "}
            {actor.roles.join(", ")} access.
          </AlertDescription>
        </Alert>
      </div>
    </>
  );
}
