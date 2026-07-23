import { CreditCard, Headphones, Leaf, RotateCcw, ShieldCheck } from "lucide-react";

import { AppLink } from "@/components/navigation/AppLink";

const COPYRIGHT_YEAR = 2026;
const assurances = [
  ["Secure checkout", "Protected payments", ShieldCheck],
  ["30-day returns", "Easy exchanges", RotateCcw],
  ["Paystack payments", "Cards stay private", CreditCard],
  ["Friendly support", "Real people, ready", Headphones],
] as const;

export function StoreFooter() {
  return (
    <footer className="mt-auto bg-[#1e293b] text-[#cbd5e1]">
      <div className="border-b border-white/10">
        <div className="container-shell grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {assurances.map(([title, detail, Icon]) => (
            <div key={title} className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-2xl bg-[#eaf0ff] text-[#4f7df3]">
                <Icon className="size-5" />
              </span>
              <span>
                <b className="block text-sm text-white">{title}</b>
                <span className="text-xs text-white/60">{detail}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="container-shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-[#4f7df3] to-[#8ed8a8] text-white">
              <Leaf />
            </span>
            <p className="font-heading text-2xl font-semibold text-white">ChildrenBooks</p>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-7 text-white/65">
            Thoughtfully chosen learning tools that help curious, confident children grow through
            purposeful play.
          </p>
        </div>
        <FooterNav
          title="Shop"
          links={[
            ["All products", "/products"],
            ["Books", "/categories/books"],
            ["Learning toys", "/categories/toys"],
          ]}
        />
        <FooterNav
          title="Support"
          links={[
            ["Contact us", "/contact"],
            ["Delivery", "/delivery"],
            ["Returns", "/returns"],
          ]}
        />
        <FooterNav
          title="Our world"
          links={[
            ["Our story", "/about"],
            ["Reviews", "/reviews"],
            ["Schools", "/bulk-orders"],
          ]}
        />
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {COPYRIGHT_YEAR} ChildrenBooks. Learning grows here.
      </div>
    </footer>
  );
}

function FooterNav({
  title,
  links,
}: {
  title: string;
  links: readonly (readonly [string, string])[];
}) {
  return (
    <nav aria-label={title}>
      <p className="font-heading text-lg font-semibold text-white">{title}</p>
      <div className="mt-4 flex flex-col gap-3">
        {links.map(([label, href]) => (
          <AppLink
            key={label}
            href={href}
            className="text-sm text-white/65 no-underline hover:text-[#8ed8a8]"
          >
            {label}
          </AppLink>
        ))}
      </div>
    </nav>
  );
}
