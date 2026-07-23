import { Check, PackageCheck } from "lucide-react";

import { AppLink } from "@/components/navigation/AppLink";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface DoneViewProps {
  orderNumber: string;
}

export function DoneView({ orderNumber }: DoneViewProps) {
  return (
    <Card className="overflow-hidden border-[#eef1f5] bg-white text-center shadow-[0_20px_50px_rgba(30,41,59,.08)]">
      <div className="h-2 bg-gradient-to-r from-[#4f7df3] via-[#8ed8a8] to-[#ffd54a]" />
      <CardContent className="mx-auto flex max-w-xl flex-col items-center px-6 py-14 sm:py-20">
        <span className="relative grid size-24 place-items-center rounded-full bg-[#dff6e7] text-[#297a48]">
          <PackageCheck className="size-11" aria-hidden="true" />
          <span className="absolute -right-1 -top-1 grid size-8 place-items-center rounded-full bg-[#4f7df3] text-white">
            <Check className="size-5" aria-hidden="true" />
          </span>
        </span>
        <p className="mt-7 text-xs font-black uppercase tracking-[0.18em] text-[#4f7df3]">
          Order {orderNumber}
        </p>
        <h1 className="mt-3 font-heading text-3xl font-semibold text-[#1e293b] sm:text-4xl">
          Your order is confirmed!
        </h1>
        <p className="mt-3 leading-7 text-[#64748b]">
          Thank you for choosing ChildrenBooks. A confirmation has been sent to your email, and
          we&apos;ll let you know when your order is on its way.
        </p>
        <div className="mt-6 rounded-2xl bg-[#f8fafc] px-5 py-3 text-sm font-semibold text-[#475569]">
          Estimated delivery: 2–5 business days
        </div>
        <Button
          nativeButton={false}
          render={<AppLink href="/products" />}
          className="mt-8 min-h-12 cursor-pointer rounded-xl bg-[#4f7df3] px-7 text-white hover:bg-[#3a63cc]"
        >
          Continue shopping
        </Button>
      </CardContent>
    </Card>
  );
}
