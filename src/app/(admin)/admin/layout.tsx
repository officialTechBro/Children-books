import { redirect } from "next/navigation";

import { AdminShell } from "@/components/admin/shell/AdminShell";
import { AuthorizationError, requireUser } from "@/modules/authorization";

export default async function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  try {
    const actor = await requireUser();
    if (!actor.permissions.has("dashboard:view")) {
      redirect("/");
    }
    return <AdminShell permissions={[...actor.permissions]}>{children}</AdminShell>;
  } catch (error) {
    if (error instanceof AuthorizationError && error.code === "UNAUTHENTICATED") {
      redirect("/login?callbackUrl=/admin");
    }
    throw error;
  }
}
