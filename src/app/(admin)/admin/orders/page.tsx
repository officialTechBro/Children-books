import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MOCK_ORDERS, findMockUser } from "@/lib/fixtures";
import { requireAdminPage } from "@/modules/authorization";

import { formatNaira } from "@/components/storefront/shop/shop-data";

export default async function AdminOrdersPage() {
  await requireAdminPage("orders:read");
  return (
    <>
      <h1 className="font-heading text-3xl font-semibold">Orders</h1>
      <p className="mt-2 text-muted-foreground">
        Track customer and school orders through their fulfilment lifecycle.
      </p>
      <Card className="mt-6">
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_ORDERS.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.orderNumber}</TableCell>
                  <TableCell>
                    {findMockUser(order.customerId)?.name ?? "Deleted customer"}
                  </TableCell>
                  <TableCell>
                    {order.items.reduce((total, item) => total + item.quantity, 0)}
                  </TableCell>
                  <TableCell>{formatNaira(order.totalNaira)}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{order.status.replaceAll("_", " ")}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
