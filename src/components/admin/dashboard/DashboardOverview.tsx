"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Banknote, Box, PackageCheck, ShoppingBag, Users } from "lucide-react";
import { useRef } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { AppLink } from "@/components/navigation/AppLink";
import { formatNaira } from "@/components/storefront/shop/shop-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { MockAdminDashboard } from "@/lib/fixtures";

interface DashboardOverviewProps {
  dashboard: MockAdminDashboard;
}

const chartColors = ["#4f7df3", "#ff7a59", "#ffd54a", "#22c55e"];

function formatStatus(status: string) {
  return status
    .toLowerCase()
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function DashboardOverview({ dashboard }: DashboardOverviewProps) {
  const root = useRef<HTMLDivElement>(null);
  const { actor, summary, revenueSeries, categorySales, inventory, recentOrders } = dashboard;
  const metrics = [
    {
      label: "Total revenue",
      value: formatNaira(summary.revenueNaira),
      detail: `${summary.paidOrderCount} paid orders`,
      icon: Banknote,
      tone: "bg-primary/10 text-primary",
    },
    {
      label: "Total orders",
      value: summary.orderCount.toLocaleString("en-NG"),
      detail: `${summary.processingOrderCount} processing`,
      icon: ShoppingBag,
      tone: "bg-[#ff7a59]/10 text-[#e85d3d]",
    },
    {
      label: "Customers",
      value: summary.customerCount.toLocaleString("en-NG"),
      detail: `${summary.productCount} published products`,
      icon: Users,
      tone: "bg-accent/25 text-amber-700",
    },
    {
      label: "Low stock",
      value: summary.lowStockCount.toLocaleString("en-NG"),
      detail: "products need attention",
      icon: Box,
      tone: "bg-success/10 text-success",
    },
  ];

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-dashboard-heading]", {
          autoAlpha: 0,
          y: 12,
          duration: 0.45,
          ease: "power2.out",
        });
        gsap.from("[data-metric-card]", {
          autoAlpha: 0,
          y: 18,
          duration: 0.5,
          stagger: 0.07,
          ease: "power2.out",
          delay: 0.08,
        });
        gsap.from("[data-dashboard-panel]", {
          autoAlpha: 0,
          y: 20,
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
          delay: 0.2,
        });
      });
      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="space-y-6 pb-8">
      <section
        data-dashboard-heading
        className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <Badge variant="secondary" className="mb-3">
            Live store overview
          </Badge>
          <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Good morning, {actor.name.split(" ")[0]}
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Track store performance, fulfilment, and inventory from one clear workspace.
          </p>
        </div>
        <Button nativeButton={false} render={<AppLink href="/admin/products" />}>
          <PackageCheck aria-hidden="true" />
          Add product
        </Button>
      </section>

      <section aria-label="Store performance" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <Card
              key={metric.label}
              data-metric-card
              className="border-0 shadow-[0_8px_30px_rgb(30_41_59/0.05)] ring-1 ring-slate-200/80"
            >
              <CardHeader>
                <CardDescription className="font-medium">{metric.label}</CardDescription>
                <CardAction>
                  <span className={`grid size-10 place-items-center rounded-xl ${metric.tone}`}>
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                </CardAction>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold tracking-tight">{metric.value}</p>
                <p className="mt-3 text-xs text-muted-foreground">{metric.detail}</p>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <section className="grid gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(18rem,0.85fr)]">
        <Card data-dashboard-panel className="border-0 shadow-sm ring-1 ring-slate-200/80">
          <CardHeader>
            <CardTitle>Revenue overview</CardTitle>
            <CardDescription>Paid revenue grouped by mock order activity date</CardDescription>
            <CardAction>
              <Badge variant="outline">{revenueSeries.length} activity dates</Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="h-72 pl-0 sm:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueSeries} margin={{ top: 12, right: 12, left: 4, bottom: 0 }}>
                <defs>
                  <linearGradient id="revenue-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4f7df3" stopOpacity={0.28} />
                    <stop offset="100%" stopColor="#4f7df3" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#eef1f5" />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b" }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b" }}
                  tickFormatter={(value) => `₦${value / 1000}k`}
                  width={62}
                />
                <Tooltip
                  formatter={(value) => [formatNaira(Number(value)), "Revenue"]}
                  contentStyle={{ borderRadius: 12, borderColor: "#eef1f5" }}
                />
                <Area
                  type="monotone"
                  dataKey="revenueNaira"
                  stroke="#4f7df3"
                  strokeWidth={3}
                  fill="url(#revenue-fill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card data-dashboard-panel className="border-0 shadow-sm ring-1 ring-slate-200/80">
          <CardHeader>
            <CardTitle>Sales by category</CardTitle>
            <CardDescription>Share of paid order value</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categorySales}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={54}
                    outerRadius={78}
                    paddingAngle={4}
                  >
                    {categorySales.map((entry, index) => (
                      <Cell key={entry.name} fill={chartColors[index % chartColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: 12, borderColor: "#eef1f5" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="grid grid-cols-2 gap-3" aria-label="Category sales legend">
              {categorySales.map((category, index) => (
                <li key={category.name} className="flex items-center gap-2 text-xs">
                  <span
                    aria-hidden="true"
                    className="size-2.5 rounded-full"
                    style={{ backgroundColor: chartColors[index % chartColors.length] }}
                  />
                  <span className="text-muted-foreground">{category.name}</span>
                  <strong className="ml-auto">{category.value}%</strong>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-5 xl:grid-cols-[minmax(0,1.25fr)_minmax(20rem,1fr)]">
        <Card data-dashboard-panel className="border-0 shadow-sm ring-1 ring-slate-200/80">
          <CardHeader>
            <CardTitle>Inventory health</CardTitle>
            <CardDescription>Available units across key categories</CardDescription>
          </CardHeader>
          <CardContent className="h-72 pl-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={inventory} margin={{ top: 8, right: 12, left: 4, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#eef1f5" />
                <XAxis
                  dataKey="category"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b" }} width={42} />
                <Tooltip contentStyle={{ borderRadius: 12, borderColor: "#eef1f5" }} />
                <Bar dataKey="available" fill="#ff7a59" radius={[7, 7, 0, 0]} maxBarSize={38} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card data-dashboard-panel className="border-0 shadow-sm ring-1 ring-slate-200/80">
          <CardHeader>
            <CardTitle>Recent orders</CardTitle>
            <CardDescription>Latest activity across the store</CardDescription>
            <CardAction>
              <AppLink href="/admin/orders" appearance="subtle" className="text-xs">
                View all
              </AppLink>
            </CardAction>
          </CardHeader>
          <CardContent>
            <ul className="divide-y">
              {recentOrders.map((order) => (
                <li key={order.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-secondary">
                    <ShoppingBag aria-hidden="true" className="size-4 text-primary" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{order.customer}</p>
                    <p className="text-xs text-muted-foreground">{order.id}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">{formatNaira(order.totalNaira)}</p>
                    <p className="text-xs text-muted-foreground">{formatStatus(order.status)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
