import { Card, CardContent } from "@/components/ui/card";
import { getMockAdminSummary } from "@/lib/fixtures";

import { formatNaira } from "@/components/storefront/shop/shop-data";

export default function AdminPage() {
  const summary = getMockAdminSummary();
  const metrics = [
    ["Revenue", formatNaira(summary.revenueNaira)],
    ["Orders", summary.orderCount.toLocaleString("en-NG")],
    ["Customers", summary.customerCount.toLocaleString("en-NG")],
    ["Low stock", summary.lowStockCount.toLocaleString("en-NG")],
  ] as const;

  return (
    <>
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p className="mt-2 text-muted">
        Fixture-backed operational overview using linked customers, orders, payments, and inventory.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(([label, value]) => (
          <Card key={label}>
            <CardContent>
              <p className="text-sm text-muted-foreground">{label}</p>
              <p className="mt-2 text-2xl font-bold">{value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
