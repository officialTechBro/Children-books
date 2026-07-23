import { readFile } from "node:fs/promises";

import { describe, expect, it } from "vitest";

describe("catalogue PostgreSQL foundation", () => {
  it("defines product taxonomy, media, content, and placement models", async () => {
    const schema = await readFile("prisma/schema.prisma", "utf8");
    for (const model of [
      "Product",
      "Category",
      "ProductCategory",
      "AgeGroup",
      "LearningObjective",
      "ProductMedia",
      "ContentPage",
      "ContentRevision",
      "HomepagePlacement",
    ]) {
      expect(schema).toContain(`model ${model}`);
    }
  });

  it("owns lifecycle checks and PostgreSQL search indexes", async () => {
    const migration = await readFile(
      "prisma/migrations/002_catalogue_foundation/migration.sql",
      "utf8",
    );
    expect(migration).toContain("products_published_requires_time");
    expect(migration).toContain("searchVector");
    expect(migration).toContain("gin_trgm_ops");
    expect(migration).toContain("products_public_listing_idx");
  });
});
