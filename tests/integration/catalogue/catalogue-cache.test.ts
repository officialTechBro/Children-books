import { describe, expect, it } from "vitest";

import { CATALOGUE_CACHE_TAG, categoryCacheTag, productCacheTag } from "@/server/cache/catalogue";

describe("catalogue cache boundaries", () => {
  it("uses explicit product, category, and catalogue tags", () => {
    expect(CATALOGUE_CACHE_TAG).toBe("catalogue");
    expect(productCacheTag("abc")).toBe("product:abc");
    expect(categoryCacheTag("stem-kits")).toBe("category:stem-kits");
  });
});
