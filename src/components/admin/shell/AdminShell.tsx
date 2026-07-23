"use client";

import {
  Bell,
  ExternalLink,
  LayoutDashboard,
  Menu as MenuIcon,
  Package,
  Search,
  ScrollText,
  Settings,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Users,
} from "lucide-react";
import { usePathname } from "next/navigation";

import { AppLink } from "@/components/navigation/AppLink";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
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
    <nav aria-label="Administration" className="space-y-1.5">
      <p className="mb-2 px-3 text-[0.68rem] font-bold tracking-[0.16em] text-slate-400 uppercase">
        Workspace
      </p>
      {links
        .filter((item) => permissions.includes(item.permission))
        .map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/admin/settings"
              ? pathname === item.href
              : pathname === item.href ||
                (item.href !== "/admin" && pathname.startsWith(item.href)) ||
                (item.href === "/admin/settings/roles" &&
                  pathname.startsWith("/admin/settings/permissions"));
          return (
            <AppLink
              key={item.href}
              href={item.href}
              appearance="subtle"
              aria-current={active ? "page" : undefined}
              className={cn(
                "group flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium text-slate-500 no-underline transition-colors hover:bg-slate-100 hover:text-slate-900",
                active && "bg-primary text-white shadow-sm hover:bg-primary hover:text-white",
              )}
            >
              <Icon
                aria-hidden="true"
                className={cn("size-[1.1rem]", !active && "group-hover:text-primary")}
              />
              {item.label}
            </AppLink>
          );
        })}
      <Separator className="my-5" />
      <AppLink
        href="/"
        appearance="subtle"
        className="group flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium text-slate-500 no-underline transition-colors hover:bg-secondary hover:text-primary"
      >
        <ShoppingBag aria-hidden="true" className="size-[1.1rem]" />
        Store front
        <ExternalLink aria-hidden="true" className="ml-auto size-3.5 opacity-60" />
      </AppLink>
    </nav>
  );
}

function AdminBrand() {
  return (
    <AppLink href="/admin" className="flex items-center gap-3 no-underline">
      <span className="grid size-10 place-items-center rounded-2xl bg-primary text-white shadow-[0_8px_20px_rgb(79_125_243/0.25)]">
        <ShoppingBag aria-hidden="true" className="size-5" />
      </span>
      <span>
        <span className="block font-heading text-base font-bold leading-tight">ChildrenBooks</span>
        <span className="text-xs text-muted-foreground">Commerce admin</span>
      </span>
    </AppLink>
  );
}

export function AdminShell({
  children,
  permissions,
  user,
}: {
  children: React.ReactNode;
  permissions: readonly AdminPermission[];
  user: { name: string; email: string; roles: readonly string[] };
}) {
  const pathname = usePathname();
  const crumbs = pathname.split("/").filter(Boolean);
  const initials = user.name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-dvh bg-[#f7f9fc]">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-slate-200/80 bg-white p-5 lg:flex lg:flex-col">
        <AdminBrand />
        <div className="mt-9 flex-1 overflow-y-auto">
          <AdminNavigation permissions={permissions} />
        </div>
        <div className="rounded-2xl bg-slate-950 p-4 text-white">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold">Signed-in account</p>
            <Badge className="bg-primary/25 text-blue-200 capitalize">
              {user.roles[0]?.replaceAll("-", " ") ?? "admin"}
            </Badge>
          </div>
          <p className="mt-2 truncate text-xs leading-relaxed text-slate-400">{user.email}</p>
        </div>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 flex min-h-18 items-center gap-3 border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-xl lg:px-8">
          <div className="lg:hidden">
            <Drawer swipeDirection="left">
              <DrawerTrigger
                render={<Button size="icon" variant="ghost" aria-label="Open admin navigation" />}
              >
                <MenuIcon />
              </DrawerTrigger>
              <DrawerContent className="inset-y-0 left-0 right-auto mt-0 h-dvh w-[min(21rem,90vw)] rounded-none rounded-r-2xl">
                <DrawerHeader className="border-b text-left">
                  <DrawerTitle>
                    <AdminBrand />
                  </DrawerTitle>
                </DrawerHeader>
                <div className="overflow-y-auto p-4">
                  <AdminNavigation permissions={permissions} />
                </div>
              </DrawerContent>
            </Drawer>
          </div>

          <div className="relative hidden max-w-md flex-1 sm:block">
            <Search
              aria-hidden="true"
              className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              aria-label="Search administration"
              placeholder="Search products, orders, customers…"
              className="h-10 rounded-xl border-0 bg-slate-100 pl-9 shadow-none focus-visible:bg-white"
            />
          </div>

          <div className="ml-auto flex items-center gap-2">
            <Button
              size="icon"
              variant="ghost"
              aria-label="View notifications"
              className="relative rounded-xl"
            >
              <Bell aria-hidden="true" />
              <span className="absolute top-2 right-2 size-2 rounded-full bg-[#ff7a59] ring-2 ring-white" />
            </Button>
            <Separator orientation="vertical" className="mx-1 h-8" />
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-xl bg-primary font-semibold text-white">
                {initials}
              </span>
              <span className="hidden text-left md:block">
                <span className="block max-w-40 truncate text-sm font-semibold leading-tight">
                  {user.name}
                </span>
                <span className="block max-w-40 truncate text-xs text-muted-foreground capitalize">
                  {user.roles[0]?.replaceAll("-", " ") ?? user.email}
                </span>
              </span>
            </div>
          </div>
        </header>

        <main id="admin-main" className="mx-auto max-w-[100rem] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {crumbs.length > 1 ? (
            <nav aria-label="Breadcrumb" className="mb-5 text-xs text-muted-foreground">
              <ol className="flex flex-wrap items-center gap-2">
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
          ) : null}
          {children}
        </main>
      </div>
    </div>
  );
}
