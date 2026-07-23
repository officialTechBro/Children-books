import { ArrowLeft, ArrowRight, LockKeyhole } from "lucide-react";

import { AppLink } from "@/components/navigation/AppLink";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { CartTotals } from "@/types/cart";

import { formatNaira } from "../shop/shop-data";

interface OrderSummaryProps {
  actionLabel: string;
  onAction?(): void;
  submit?: boolean;
  totals: CartTotals;
}

export function OrderSummary({ actionLabel, onAction, submit = false, totals }: OrderSummaryProps) {
  return (
    <Card className="border-[#eef1f5] bg-white shadow-[0_16px_40px_rgba(30,41,59,.07)] lg:sticky lg:top-28">
      <CardHeader>
        <CardTitle className="font-heading text-xl text-[#1e293b]">Order summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between text-sm text-[#475569]">
          <span>Subtotal</span>
          <span className="font-bold text-[#1e293b]">{formatNaira(totals.subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm text-[#475569]">
          <span>Delivery</span>
          <span className="font-bold text-[#297a48]">
            {totals.shipping === 0 ? "Free" : formatNaira(totals.shipping)}
          </span>
        </div>
        <Separator className="bg-[#dce3ec]" />
        <div className="flex items-baseline justify-between font-black text-[#1e293b]">
          <span>Total</span>
          <span className="text-xl">{formatNaira(totals.total)}</span>
        </div>
        <Button
          type={submit ? "submit" : "button"}
          onClick={onAction}
          className="min-h-13 w-full cursor-pointer rounded-xl bg-[#4f7df3] text-base text-white shadow-[0_12px_28px_rgba(79,125,243,.24)] hover:bg-[#3a63cc]"
        >
          {actionLabel}
          <ArrowRight />
        </Button>
        <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#64748b]">
          <LockKeyhole className="size-4" aria-hidden="true" /> Secure checkout powered by Paystack
        </div>
        {!submit && (
          <Button
            nativeButton={false}
            variant="outline"
            render={<AppLink href="/products" />}
            className="min-h-12 w-full cursor-pointer rounded-xl border-[#cfd9e8] bg-[#f8fbff] font-bold text-[#4f7df3] shadow-none transition-colors hover:border-[#4f7df3]/40 hover:bg-[#eaf0ff] hover:text-[#3a63cc]"
          >
            <ArrowLeft />
            Continue shopping
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
