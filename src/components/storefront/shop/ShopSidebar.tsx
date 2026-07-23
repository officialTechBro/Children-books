import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { SHOP_CATEGORIES, SHOP_OBJECTIVES } from "./shop-data";

interface ShopSidebarProps {
  category: string;
  objective: string;
  onCategoryChange(category: string): void;
  onObjectiveChange(objective: string): void;
}

export function ShopSidebar({
  category,
  objective,
  onCategoryChange,
  onObjectiveChange,
}: ShopSidebarProps) {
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
        <div className="mt-5 border-t border-[#eef1f5] pt-5">
          <label htmlFor="learning-objective" className="px-2 font-heading font-semibold">
            Learning goal
          </label>
          <Select
            value={objective || "all"}
            onValueChange={(value) => onObjectiveChange(!value || value === "all" ? "" : value)}
          >
            <SelectTrigger id="learning-objective" className="mt-3 w-full">
              <SelectValue placeholder="All learning goals" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All learning goals</SelectItem>
              {SHOP_OBJECTIVES.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </aside>
  );
}
