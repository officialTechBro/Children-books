import { ShieldX } from "lucide-react";

import { AppLink } from "@/components/navigation/AppLink";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function ForbiddenPage() {
  return (
    <Alert className="mx-auto mt-16 max-w-xl">
      <ShieldX aria-hidden="true" />
      <AlertTitle>This area is restricted</AlertTitle>
      <AlertDescription>
        Your account does not have permission to view this page.{" "}
        <AppLink href="/admin">Return to your dashboard</AppLink>.
      </AlertDescription>
    </Alert>
  );
}
