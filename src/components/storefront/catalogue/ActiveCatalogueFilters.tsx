import { X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ActiveCatalogueFiltersProps {
  age: string;
  category: string;
  objective: string;
  query: string;
  onClearAll(): void;
  onClearAge(): void;
  onClearCategory(): void;
  onClearObjective(): void;
}

export function ActiveCatalogueFilters({
  age,
  category,
  objective,
  query,
  onClearAll,
  onClearAge,
  onClearCategory,
  onClearObjective,
}: ActiveCatalogueFiltersProps) {
  const filters: [string, string, (() => void) | undefined][] = [];
  if (category !== "All") filters.push(["Category", category, onClearCategory]);
  if (age !== "All ages") filters.push(["Age", age, onClearAge]);
  if (objective) filters.push(["Learning goal", objective, onClearObjective]);
  if (query) filters.push(["Search", query, undefined]);
  if (filters.length === 0) return null;

  return (
    <div className="mb-5 flex flex-wrap items-center gap-2" aria-label="Active filters">
      {filters.map(([label, value, clear]) => (
        <Badge key={`${label}-${value}`} variant="secondary" className="h-9 gap-1.5 px-3">
          <span className="sr-only">{label}:</span>
          {value}
          {clear && (
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              onClick={clear}
              aria-label={`Clear ${label.toLowerCase()} filter`}
              className="-mr-1 rounded-full"
            >
              <X />
            </Button>
          )}
        </Badge>
      ))}
      <Button type="button" variant="link" onClick={onClearAll} className="min-h-11">
        Clear all
      </Button>
    </div>
  );
}
