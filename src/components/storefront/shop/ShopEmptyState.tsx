import { SearchX } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface ShopEmptyStateProps {
  onReset(): void;
}

export function ShopEmptyState({ onReset }: ShopEmptyStateProps) {
  return (
    <Card className="border-dashed border-[#cbd5e1] bg-white py-14 text-center shadow-none">
      <CardContent className="mx-auto flex max-w-md flex-col items-center px-6">
        <span className="grid size-16 place-items-center rounded-full bg-[#eaf0ff] text-[#4f7df3]">
          <SearchX className="size-7" aria-hidden="true" />
        </span>
        <h2 className="mt-5 font-heading text-2xl font-semibold text-[#1e293b]">
          No learning goodies found
        </h2>
        <p className="mt-2 text-sm leading-6 text-[#64748b]">
          Try another category or age range to discover more books, toys, and learning resources.
        </p>
        <Button
          type="button"
          onClick={onReset}
          className="mt-6 min-h-11 cursor-pointer rounded-xl bg-[#4f7df3] px-5 text-white hover:bg-[#3a63cc]"
        >
          View all products
        </Button>
      </CardContent>
    </Card>
  );
}
