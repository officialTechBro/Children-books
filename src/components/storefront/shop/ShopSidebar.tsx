import { Button } from "@/components/ui/button";

import { SHOP_CATEGORIES } from "./shop-data";

interface ShopSidebarProps {
  category: string;
  onCategoryChange(category: string): void;
}

export function ShopSidebar({ category, onCategoryChange }: ShopSidebarProps) {
  return (
    <aside className="lg:sticky lg:top-28">
      <div className="rounded-2xl border border-[#eef1f5] bg-white p-3 shadow-[0_8px_24px_rgba(30,41,59,.05)] lg:p-5">
        <h2 className="px-2 font-heading text-lg font-semibold">Categories</h2>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
          {SHOP_CATEGORIES.map((item) => (
            <Button
              key={item}
              type="button"
              variant="ghost"
              onClick={() => onCategoryChange(item)}
              aria-pressed={category === item}
              className={`min-h-11 shrink-0 cursor-pointer justify-start rounded-xl px-3 ${category === item ? "bg-[#eaf0ff] text-[#4f7df3]" : "text-[#475569] hover:bg-[#f1f4f8]"}`}
            >
              {item}
            </Button>
          ))}
        </div>
      </div>
    </aside>
  );
}
