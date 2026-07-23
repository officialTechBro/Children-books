import { OrderManager } from "@/components/admin/orders/OrderManager";
import { MOCK_ORDERS, findMockUser } from "@/lib/fixtures";
import { requireAdminPage } from "@/modules/authorization";
import type { AdminOrder } from "@/types/admin-order";

export default async function AdminOrdersPage() {
  const actor = await requireAdminPage("orders:read");
  const orders: AdminOrder[] = MOCK_ORDERS.map((order) => {
    const customer = findMockUser(order.customerId);
    return {
      id: order.id,
      orderNumber: order.orderNumber,
      customerName: customer?.name ?? "Deleted customer",
      customerEmail: customer?.email ?? "Unavailable",
      itemCount: order.items.reduce((total, item) => total + item.quantity, 0),
      totalNaira: order.totalNaira,
      status: order.status,
      createdAt: order.createdAt,
      paidAt: order.paidAt,
      deliveryAddress: order.deliveryAddress,
    };
  });

  return <OrderManager initialOrders={orders} canManage={actor.permissions.has("orders:manage")} />;
}
