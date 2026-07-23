import "server-only";

import { revalidateTag, updateTag } from "next/cache";

export const CATALOGUE_CACHE_TAG = "catalogue";
export const CONTENT_CACHE_TAG = "content";

export function productCacheTag(productId: string | number): string {
  return `product:${productId}`;
}

export function categoryCacheTag(categorySlug: string): string {
  return `category:${categorySlug}`;
}

export function invalidateProductImmediately(productId: string | number): void {
  updateTag(productCacheTag(productId));
  updateTag(CATALOGUE_CACHE_TAG);
}

export function revalidateCatalogue(): void {
  revalidateTag(CATALOGUE_CACHE_TAG, "max");
}

export function revalidateContent(): void {
  revalidateTag(CONTENT_CACHE_TAG, "max");
}
