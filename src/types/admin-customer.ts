import type { MockUserKind } from "@/lib/fixtures";

export type AdminCustomerStatus = "ACTIVE" | "SUSPENDED";

export interface AdminCustomer {
  id: string;
  name: string;
  email: string;
  phone: string;
  kind: MockUserKind;
  city: string;
  state: string;
  createdAt: string;
  emailVerified: boolean;
  status: AdminCustomerStatus;
  orderCount: number;
  totalSpentNaira: number;
}
