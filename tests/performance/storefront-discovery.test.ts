import { readFile } from "node:fs/promises";

import { describe, expect, it } from "vitest";

describe("storefront discovery budgets", () => {
  it("uses responsive optimized images and bounded catalogue page sizes", async () => {
    const gallery = await readFile("src/components/storefront/product/ProductGallery.tsx", "utf8");
    const catalogue = await readFile("src/modules/catalogue/schemas.ts", "utf8");
    expect(gallery).toContain("sizes=");
    expect(gallery).toContain("next/image");
    expect(catalogue).toContain("max(48)");
  });

  it("declares searchable structured data and public metadata routes", async () => {
    const seo = await readFile("src/modules/catalogue/seo.ts", "utf8");
    expect(seo).toContain('"@type": "Product"');
    expect(seo).toContain('"@type": "Offer"');
    expect(await readFile("src/app/sitemap.ts", "utf8")).toContain("MetadataRoute.Sitemap");
  });
});
