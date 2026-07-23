import type { MockOrderStatus } from "@/lib/fixtures";

export interface AdminOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  itemCount: number;
  totalNaira: number;
  status: MockOrderStatus;
  createdAt: string;
  paidAt: string | null;
  deliveryAddress: string;
}
