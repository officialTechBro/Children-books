import { CartFlow } from "@/components/storefront/cart/CartFlow";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your Cart | ChildrenBooks",
  description: "Review your ChildrenBooks order and continue to secure checkout.",
};

export default function CartPage() {
  return <CartFlow />;
}
