import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ShopSort } from "@/types/shop";

import { SHOP_AGES } from "./shop-data";

interface ShopToolbarProps {
  age: string;
  sort: ShopSort;
  onAgeChange(age: string): void;
  onSortChange(sort: ShopSort): void;
}

const sortOptions: readonly [ShopSort, string][] = [
  ["featured", "Sort: Featured"],
  ["low", "Price: Low to High"],
  ["high", "Price: High to Low"],
  ["rating", "Top Rated"],
];

export function ShopToolbar({ age, sort, onAgeChange, onSortChange }: ShopToolbarProps) {
  return (
    <div className="mb-5 flex flex-col gap-4 rounded-2xl border border-[#eef1f5] bg-white p-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
        {SHOP_AGES.map((item) => (
          <Button
            key={item}
            type="button"
            variant={age === item ? "default" : "outline"}
            onClick={() => onAgeChange(item)}
            className={`min-h-11 shrink-0 cursor-pointer rounded-full px-4 ${age === item ? "bg-[#1e293b] text-white" : "border-[#e2e8f0] bg-white text-[#475569]"}`}
          >
            {item}
          </Button>
        ))}
      </div>
      <Select value={sort} onValueChange={(value) => onSortChange(value as ShopSort)}>
        <SelectTrigger className="h-11 w-full rounded-xl border-[#e2e8f0] bg-white px-3 sm:w-52">
          <SelectValue />
        </SelectTrigger>
        <SelectContent align="end">
          {sortOptions.map(([value, label]) => (
            <SelectItem key={value} value={value} className="min-h-10 cursor-pointer">
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
