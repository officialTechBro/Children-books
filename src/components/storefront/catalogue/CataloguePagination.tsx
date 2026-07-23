import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CataloguePagination({
  page,
  pageCount,
  onPageChange,
}: {
  page: number;
  pageCount: number;
  onPageChange(page: number): void;
}) {
  if (pageCount <= 1) return null;
  return (
    <nav aria-label="Product results pages" className="mt-8 flex items-center justify-center gap-3">
      <Button
        type="button"
        variant="outline"
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="min-h-11"
      >
        <ChevronLeft /> Previous
      </Button>
      <p className="text-sm font-semibold text-muted-foreground" aria-live="polite">
        Page {page} of {pageCount}
      </p>
      <Button
        type="button"
        variant="outline"
        onClick={() => onPageChange(page + 1)}
        disabled={page === pageCount}
        className="min-h-11"
      >
        Next <ChevronRight />
      </Button>
    </nav>
  );
}
