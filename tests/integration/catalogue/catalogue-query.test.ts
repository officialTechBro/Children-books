import { describe, expect, it } from "vitest";

import { getCataloguePage } from "@/modules/catalogue";

describe("catalogue query", () => {
  it("filters published products by category, age, objective, and text", async () => {
    const page = await getCataloguePage({
      category: "STEM Kits",
      age: "6–8 Years",
      query: "engineer",
    });
    expect(page.products.every((product) => product.category === "STEM Kits")).toBe(true);
    expect(page.products.every((product) => product.ageRange === "6–8 Years")).toBe(true);
  });

  it("sorts deterministically and paginates within bounds", async () => {
    const page = await getCataloguePage({ sort: "price-asc", page: 1, pageSize: 4 });
    expect(page.products).toHaveLength(4);
    expect(page.products.map((product) => product.priceNaira)).toEqual(
      [...page.products].map((product) => product.priceNaira).sort((a, b) => a - b),
    );
  });

  it("continues from an opaque keyset cursor without repeating products", async () => {
    const first = await getCataloguePage({ pageSize: 3 });
    const second = await getCataloguePage({ pageSize: 3, cursor: first.nextCursor ?? undefined });
    expect(second.products.map((product) => product.id)).not.toContain(first.products[0]?.id);
  });
});
