import { CustomerManager } from "@/components/admin/customers/CustomerManager";
import { MOCK_ORDERS, MOCK_USERS } from "@/lib/fixtures";
import { requireAdminPage } from "@/modules/authorization";
import type { AdminCustomer } from "@/types/admin-customer";

const customerKinds = ["PARENT", "TEACHER", "SCHOOL_BUYER"] as const;

export default async function AdminCustomersPage() {
  const actor = await requireAdminPage("customers:read");
  const customers: AdminCustomer[] = MOCK_USERS.filter((user) =>
    customerKinds.includes(user.kind as (typeof customerKinds)[number]),
  ).map((user) => {
    const orders = MOCK_ORDERS.filter((order) => order.customerId === user.id);
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      kind: user.kind,
      city: user.city,
      state: user.state,
      createdAt: user.createdAt,
      emailVerified: user.emailVerifiedAt !== null,
      status: "ACTIVE",
      orderCount: orders.length,
      totalSpentNaira: orders.reduce((total, order) => total + order.totalNaira, 0),
    };
  });

  return (
    <CustomerManager
      initialCustomers={customers}
      canManage={actor.permissions.has("customers:manage")}
    />
  );
}
