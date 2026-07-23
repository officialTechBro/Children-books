import { ArrowLeft, CreditCard, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { CartTotals } from "@/types/cart";

import { OrderSummary } from "./OrderSummary";

import type { FormEvent } from "react";

interface CheckoutViewProps {
  onBack(): void;
  onPlaceOrder(): void;
  totals: CartTotals;
}

const fieldClassName =
  "mt-2 h-12 rounded-xl border-[#dce3ec] bg-white px-4 text-[#1e293b] shadow-none placeholder:text-[#94a3b8] focus-visible:border-[#4f7df3] focus-visible:ring-[#4f7df3]/20 dark:bg-white dark:text-[#1e293b]";

export function CheckoutView({ onBack, onPlaceOrder, totals }: CheckoutViewProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    onPlaceOrder();
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-6">
        <h1 className="font-heading text-3xl font-semibold text-[#1e293b] sm:text-4xl">Checkout</h1>
        <p className="mt-2 text-sm text-[#64748b]">
          Where should we deliver your learning goodies?
        </p>
      </div>
      <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <Card className="border-[#eef1f5] bg-white shadow-none">
          <CardHeader>
            <CardTitle className="font-heading text-xl text-[#1e293b]">Delivery details</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Label htmlFor="checkout-name" className="text-[#475569]">
                Full name
              </Label>
              <Input
                id="checkout-name"
                name="name"
                autoComplete="name"
                required
                placeholder="Ada Okafor"
                className={fieldClassName}
              />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="checkout-email" className="text-[#475569]">
                Email address
              </Label>
              <Input
                id="checkout-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="ada@example.com"
                className={fieldClassName}
              />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="checkout-address" className="text-[#475569]">
                Delivery address
              </Label>
              <Input
                id="checkout-address"
                name="address"
                autoComplete="street-address"
                required
                placeholder="12 Admiralty Way"
                className={fieldClassName}
              />
            </div>
            <div>
              <Label htmlFor="checkout-city" className="text-[#475569]">
                City
              </Label>
              <Input
                id="checkout-city"
                name="city"
                autoComplete="address-level2"
                required
                placeholder="Lagos"
                className={fieldClassName}
              />
            </div>
            <div>
              <Label htmlFor="checkout-state" className="text-[#475569]">
                State
              </Label>
              <Input
                id="checkout-state"
                name="state"
                autoComplete="address-level1"
                required
                placeholder="Lagos State"
                className={fieldClassName}
              />
            </div>
            <div className="sm:col-span-2 rounded-2xl border border-[#dce3ec] bg-[#f8fafc] p-4">
              <div className="flex gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#eaf0ff] text-[#4f7df3]">
                  <CreditCard className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-bold text-[#1e293b]">Pay securely with Paystack</p>
                  <p className="mt-1 text-sm leading-6 text-[#64748b]">
                    You will enter your payment details securely with Paystack. ChildrenBooks never
                    stores your card information.
                  </p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-[#297a48]">
                <ShieldCheck className="size-4" aria-hidden="true" /> Encrypted and secure payment
              </div>
            </div>
            <Button
              type="button"
              variant="ghost"
              onClick={onBack}
              className="w-fit cursor-pointer text-[#64748b]"
            >
              <ArrowLeft /> Back to cart
            </Button>
          </CardContent>
        </Card>
        <OrderSummary totals={totals} actionLabel="Place order securely" submit />
      </div>
    </form>
  );
}
