import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { MOCK_PRODUCTS } from "@/lib/fixtures";
import { CONTENT_CACHE_TAG } from "@/server/cache/catalogue";

export interface HomepageContentDto {
  featuredProductIds: readonly number[];
  trustStatement: string;
  updatedAt: string;
  version: number;
}

export async function getGovernedHomepageContent(): Promise<HomepageContentDto> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_CACHE_TAG);
  return {
    featuredProductIds: MOCK_PRODUCTS.filter(
      (product) => product.publicationStatus === "PUBLISHED" && product.badge,
    )
      .slice(0, 4)
      .map((product) => product.id),
    trustStatement:
      "Every featured resource includes a clear age range, learning purpose, and safety guidance.",
    updatedAt: "2026-07-23T00:00:00.000Z",
    version: 1,
  };
}
