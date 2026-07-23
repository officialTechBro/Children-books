import { ShoppingBag } from "lucide-react";

import { AppLink } from "@/components/navigation/AppLink";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { CartLine, CartTotals } from "@/types/cart";

import { CartItem } from "./CartItem";
import { OrderSummary } from "./OrderSummary";

interface CartViewProps {
  lines: readonly CartLine[];
  onCheckout(): void;
  onRemove(productId: number): void;
  onUpdate(productId: number, quantity: number): void;
  totals: CartTotals;
}

export function CartView({ lines, onCheckout, onRemove, onUpdate, totals }: CartViewProps) {
  const itemCount = lines.reduce((total, line) => total + line.quantity, 0);

  if (lines.length === 0) {
    return (
      <Card className="border-[#eef1f5] bg-white py-16 text-center shadow-none sm:py-20">
        <CardContent className="mx-auto flex max-w-md flex-col items-center px-6">
          <span className="grid size-20 place-items-center rounded-full bg-[#eaf0ff] text-[#4f7df3]">
            <ShoppingBag className="size-9" aria-hidden="true" />
          </span>
          <h1 className="mt-6 font-heading text-3xl font-semibold text-[#1e293b]">
            Your cart is empty
          </h1>
          <p className="mt-2 leading-7 text-[#64748b]">
            Let&apos;s find something wonderful to learn and play with.
          </p>
          <Button
            nativeButton={false}
            render={<AppLink href="/products" />}
            className="mt-6 min-h-12 cursor-pointer rounded-xl bg-[#4f7df3] px-6 text-white hover:bg-[#3a63cc]"
          >
            Start shopping
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading text-3xl font-semibold text-[#1e293b] sm:text-4xl">
          Your cart
        </h1>
        <p className="mt-2 text-sm text-[#64748b]">
          {itemCount} {itemCount === 1 ? "item" : "items"} ready for checkout
        </p>
      </div>
      <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <div className="space-y-3">
          {lines.map((line) => (
            <CartItem
              key={line.product.id}
              line={line}
              onRemove={() => onRemove(line.product.id)}
              onUpdate={(quantity) => onUpdate(line.product.id, quantity)}
            />
          ))}
        </div>
        <OrderSummary totals={totals} actionLabel="Proceed to checkout" onAction={onCheckout} />
      </div>
    </div>
  );
}
