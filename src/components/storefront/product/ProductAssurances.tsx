import { RotateCcw, ShieldCheck, Truck } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

const ASSURANCES = [
  {
    description: "Carefully packed and delivered across Nigeria.",
    icon: Truck,
    title: "Reliable delivery",
    tone: "bg-[#eaf0ff] text-[#4f7df3]",
  },
  {
    description: "Simple support if your order is not quite right.",
    icon: RotateCcw,
    title: "Easy returns",
    tone: "bg-[#fff4c7] text-[#8a6112]",
  },
  {
    description: "Age guidance and safety details you can trust.",
    icon: ShieldCheck,
    title: "Learning-safe choice",
    tone: "bg-[#dff6e7] text-[#297a48]",
  },
] as const;

export function ProductAssurances() {
  return (
    <section aria-label="Shopping assurances" className="grid gap-3 sm:grid-cols-3">
      {ASSURANCES.map(({ description, icon: Icon, title, tone }) => (
        <Card key={title} className="border-[#eef1f5] bg-white shadow-none">
          <CardContent className="flex gap-3 p-4">
            <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${tone}`}>
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-sm font-black text-[#1e293b]">{title}</h2>
              <p className="mt-1 text-xs leading-5 text-[#64748b]">{description}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
