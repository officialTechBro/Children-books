import { notFound } from "next/navigation";

import { DashboardOverview } from "@/components/admin/dashboard/DashboardOverview";
import { getMockAdminDashboard } from "@/lib/fixtures";
import { requireUser } from "@/modules/authorization";

export default async function AdminPage() {
  const actor = await requireUser();
  const dashboard = getMockAdminDashboard(actor.id);
  if (!dashboard) notFound();

  return <DashboardOverview dashboard={dashboard} />;
}
