import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { CATALOGUE_CACHE_TAG, productCacheTag } from "@/server/cache/catalogue";

import { catalogueQuerySchema } from "./schemas";
import { findPublishedProduct, getCatalogueFacets, searchPublishedProducts } from "./repository";
import type { CataloguePageDto, CatalogueProductDto, CatalogueQuery } from "./types";

export async function getCataloguePage(input: CatalogueQuery): Promise<CataloguePageDto> {
  "use cache";
  cacheLife("minutes");
  cacheTag(CATALOGUE_CACHE_TAG);
  const query = catalogueQuerySchema.parse(input);
  return searchPublishedProducts(query);
}

export async function getProductBySlug(slug: string): Promise<CatalogueProductDto | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(CATALOGUE_CACHE_TAG, productCacheTag(slug));
  return findPublishedProduct(slug);
}

export async function getRelatedCatalogueProducts(
  product: CatalogueProductDto,
  limit = 4,
): Promise<readonly CatalogueProductDto[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(CATALOGUE_CACHE_TAG, productCacheTag(product.id));
  const page = await searchPublishedProducts({
    category: product.category,
    pageSize: limit + 1,
  });
  const sameCategory = page.products.filter((candidate) => candidate.id !== product.id);
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
  const fallback = await searchPublishedProducts({ pageSize: limit + 1 });
  return [
    ...sameCategory,
    ...fallback.products.filter(
      (candidate) =>
        candidate.id !== product.id &&
        !sameCategory.some((existing) => existing.id === candidate.id),
    ),
  ].slice(0, limit);
}

export { getCatalogueFacets };
export type { CataloguePageDto, CatalogueProductDto, CatalogueQuery } from "./types";
