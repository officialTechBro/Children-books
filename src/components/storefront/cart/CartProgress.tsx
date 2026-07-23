import { Check } from "lucide-react";

import type { CartStep } from "@/types/cart";

const STEPS: readonly { label: string; value: CartStep }[] = [
  { label: "Cart", value: "cart" },
  { label: "Checkout", value: "checkout" },
  { label: "Done", value: "done" },
];

export function CartProgress({ step }: { step: CartStep }) {
  const activeIndex = STEPS.findIndex((item) => item.value === step);

  return (
    <ol aria-label="Checkout progress" className="mx-auto mb-8 flex max-w-xl items-center sm:mb-10">
      {STEPS.map((item, index) => {
        const complete = index < activeIndex;
        const active = index === activeIndex;
        return (
          <li key={item.value} className="flex flex-1 items-center last:flex-none">
            <div className="flex items-center gap-2">
              <span
                className={`grid size-8 shrink-0 place-items-center rounded-full text-xs font-black ${
                  active || complete ? "bg-[#4f7df3] text-white" : "bg-[#e2e8f0] text-[#64748b]"
                }`}
                aria-current={active ? "step" : undefined}
              >
                {complete ? <Check className="size-4" aria-hidden="true" /> : index + 1}
              </span>
              <span
                className={`hidden text-sm font-bold sm:block ${active ? "text-[#1e293b]" : "text-[#64748b]"}`}
              >
                {item.label}
              </span>
            </div>
            {index < STEPS.length - 1 && (
              <span className={`mx-3 h-px flex-1 ${complete ? "bg-[#4f7df3]" : "bg-[#dce3ec]"}`} />
            )}
          </li>
        );
      })}
    </ol>
  );
}
