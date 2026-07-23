import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CataloguePagination } from "@/components/storefront/catalogue/CataloguePagination";
import { ShopEmptyState } from "@/components/storefront/shop/ShopEmptyState";

describe("storefront discovery states", () => {
  it("provides clear recovery when no products match", () => {
    render(<ShopEmptyState onReset={() => undefined} />);
    expect(screen.getByRole("button", { name: /clear filters/i })).toBeInTheDocument();
  });

  it("announces bounded catalogue pagination", () => {
    render(<CataloguePagination page={2} pageCount={4} onPageChange={() => undefined} />);
    expect(screen.getByRole("navigation", { name: "Product results pages" })).toBeInTheDocument();
    expect(screen.getByText("Page 2 of 4")).toBeInTheDocument();
  });
});
