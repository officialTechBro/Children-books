"use client";

import {
  LayoutDashboard,
  Menu as MenuIcon,
  Package,
  Search,
  ScrollText,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Users,
} from "lucide-react";
import { usePathname } from "next/navigation";

import { AppLink } from "@/components/navigation/AppLink";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/cn";

export type AdminPermission = string;
const links = [
  {
    href: "/admin",
    label: "Overview",
    permission: "dashboard:view" as const,
    icon: LayoutDashboard,
  },
  {
    href: "/admin/products",
    label: "Products",
    permission: "products:read" as const,
    icon: Package,
  },
  {
    href: "/admin/orders",
    label: "Orders",
    permission: "orders:read" as const,
    icon: ShoppingCart,
  },
  {
    href: "/admin/customers",
    label: "Customers",
    permission: "customers:read" as const,
    icon: Users,
  },
  {
    href: "/admin/audit",
    label: "Audit activity",
    permission: "audit:view" as const,
    icon: ScrollText,
  },
  {
    href: "/admin/settings/roles",
    label: "Access control",
    permission: "roles:read" as const,
    icon: ShieldCheck,
  },
  {
    href: "/admin/settings",
    label: "Settings",
    permission: "settings:read" as const,
    icon: Settings,
  },
];
function AdminNavigation({ permissions }: { permissions: readonly AdminPermission[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Administration" className="space-y-1">
      {links
        .filter((item) => permissions.includes(item.permission))
        .map((item) => {
          const Icon = item.icon;
          const active =
            pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
          return (
            <AppLink
              key={item.href}
              href={item.href}
              appearance="subtle"
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex min-h-11 items-center gap-3 rounded-md px-3 no-underline",
                active && "bg-surface-strong text-foreground",
              )}
            >
              <Icon aria-hidden="true" size={18} />
              {item.label}
            </AppLink>
          );
        })}
    </nav>
  );
}
export function AdminShell({
  children,
  permissions,
}: {
  children: React.ReactNode;
  permissions: readonly AdminPermission[];
}) {
  const pathname = usePathname();
  const crumbs = pathname.split("/").filter(Boolean);
  return (
    <div className="min-h-dvh bg-background">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r bg-surface p-5 lg:block">
        <AppLink href="/admin" className="mb-8 block text-lg font-bold no-underline">
          ChildrenBooks Admin
        </AppLink>
        <AdminNavigation permissions={permissions} />
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex min-h-16 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur lg:px-8">
          <div className="lg:hidden">
            <Drawer swipeDirection="left">
              <DrawerTrigger
                render={<Button size="icon" variant="ghost" aria-label="Open admin navigation" />}
              >
                <MenuIcon />
              </DrawerTrigger>
              <DrawerContent className="inset-y-0 left-0 right-auto mt-0 h-dvh w-[min(24rem,90vw)] rounded-none rounded-r-lg">
                <DrawerHeader>
                  <DrawerTitle>Administration</DrawerTitle>
                </DrawerHeader>
                <div className="px-4">
                  <AdminNavigation permissions={permissions} />
                </div>
              </DrawerContent>
            </Drawer>
          </div>
          <div className="relative max-w-xl flex-1">
            <Search aria-hidden="true" className="absolute left-3 top-3 size-5 text-muted" />
            <Input
              aria-label="Search administration"
              placeholder="Search products, orders, customers…"
              className="pl-10"
            />
          </div>
        </header>
        <main id="admin-main" className="px-4 py-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-muted">
            <ol className="flex flex-wrap gap-2">
              <li>
                <AppLink href="/admin" appearance="subtle">
                  Admin
                </AppLink>
              </li>
              {crumbs.slice(1).map((crumb) => (
                <li key={crumb} className="capitalize">
                  / {crumb.replaceAll("-", " ")}
                </li>
              ))}
            </ol>
          </nav>
          {children}
        </main>
      </div>
    </div>
  );
}
