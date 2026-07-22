import { AdminShell, type AdminPermission } from "@/components/admin/shell/AdminShell";
const PLACEHOLDER_PERMISSIONS: readonly AdminPermission[] = [
  "dashboard:view",
  "products:read",
  "orders:read",
  "customers:read",
  "settings:read",
];
export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <AdminShell permissions={PLACEHOLDER_PERMISSIONS}>{children}</AdminShell>;
}
