import type { ShopProduct } from "./shop";

export type CartStep = "cart" | "checkout" | "done";

export interface CartLine {
  product: ShopProduct;
  quantity: number;
}

export interface CartTotals {
  shipping: number;
  subtotal: number;
  total: number;
}
