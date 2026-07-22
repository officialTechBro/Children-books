import { Card, CardContent } from "@/components/ui/card";
export default function AdminPage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p className="mt-2 text-muted">
        Operational overview placeholders will connect to authorised data services in later phases.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {["Revenue", "Orders", "Customers", "Low stock"].map((label) => (
          <Card key={label}>
            <CardContent>
              <p className="text-sm text-muted-foreground">{label}</p>
              <p className="mt-2 text-2xl font-bold">—</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
