import { redirect } from "next/navigation";

import { AdminShell } from "@/components/admin/shell/AdminShell";
import { AuthorizationError, requireUser } from "@/modules/authorization";

async function getLayoutActor() {
  try {
    return await requireUser();
  } catch (error) {
    if (error instanceof AuthorizationError && error.code === "UNAUTHENTICATED") {
      redirect("/login?callbackUrl=/admin");
    }
    throw error;
  }
}

export default async function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const actor = await getLayoutActor();
  if (!actor.permissions.has("dashboard:view")) {
    redirect("/");
  }

  return (
    <AdminShell
      permissions={[...actor.permissions]}
      user={{ name: actor.name ?? "Administrator", email: actor.email ?? "", roles: actor.roles }}
    >
      {children}
    </AdminShell>
  );
}
