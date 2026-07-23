import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { ActiveCatalogueFilters } from "@/components/storefront/catalogue/ActiveCatalogueFilters";

describe("catalogue filter controls", () => {
  it("exposes active criteria and clears them by keyboard", async () => {
    const clearCategory = vi.fn();
    const user = userEvent.setup();
    render(
      <ActiveCatalogueFilters
        age="3–5 Years"
        category="Story Books"
        objective=""
        query=""
        onClearAge={() => undefined}
        onClearCategory={clearCategory}
        onClearObjective={() => undefined}
        onClearAll={() => undefined}
      />,
    );
    await user.tab();
    await user.keyboard("{Enter}");
    expect(clearCategory).toHaveBeenCalledOnce();
  });

  it("labels every individual clear action", () => {
    render(
      <ActiveCatalogueFilters
        age="6–8 Years"
        category="STEM Kits"
        objective="engineering"
        query="kit"
        onClearAge={() => undefined}
        onClearCategory={() => undefined}
        onClearObjective={() => undefined}
        onClearAll={() => undefined}
      />,
    );
    expect(screen.getByLabelText("Clear age filter")).toBeInTheDocument();
    expect(screen.getByLabelText("Clear category filter")).toBeInTheDocument();
    expect(screen.getByLabelText("Clear learning goal filter")).toBeInTheDocument();
  });
});
