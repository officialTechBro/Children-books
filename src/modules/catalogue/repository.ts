import "server-only";

import { MOCK_PRODUCTS } from "@/lib/fixtures";

import type {
  CatalogueFacetsDto,
  CataloguePageDto,
  CatalogueProductDto,
  CatalogueQuery,
} from "./types";

function toDto(product: (typeof MOCK_PRODUCTS)[number]): CatalogueProductDto {
  return {
    id: product.id,
    slug: product.slug,
    sku: product.sku,
    name: product.name,
    description: product.description,
    benefits: product.benefits,
    category: product.category,
    ageRange: product.ageRange,
    learningObjectives: product.learningObjectives,
    safetyInformation: product.safetyInformation,
    priceNaira: product.priceNaira,
    compareAtPriceNaira: product.compareAtPriceNaira,
    stockQuantity: product.stockQuantity,
    rating: product.rating,
    reviewCount: product.reviewCount,
    badge: product.badge,
    imageUrl: product.imageUrl,
  };
}

export async function searchPublishedProducts(query: CatalogueQuery): Promise<CataloguePageDto> {
  const normalizedQuery = query.query?.trim().toLowerCase();
  const matching = MOCK_PRODUCTS.filter((product) => {
    if (product.publicationStatus !== "PUBLISHED") return false;
    if (query.category && product.category !== query.category) return false;
    if (query.age && product.ageRange !== query.age) return false;
    if (
      query.objective &&
      !product.learningObjectives.some((objective) =>
        objective.toLowerCase().includes(query.objective!.toLowerCase()),
      )
    ) {
      return false;
    }
    if (!normalizedQuery) return true;
    return [
      product.name,
      product.sku,
      product.category,
      ...product.benefits,
      ...product.learningObjectives,
    ].some((value) => value.toLowerCase().includes(normalizedQuery));
  }).map(toDto);

  const sorted = [...matching].sort((left, right) => {
    if (query.sort === "price-asc") return left.priceNaira - right.priceNaira;
    if (query.sort === "price-desc") return right.priceNaira - left.priceNaira;
    if (query.sort === "rating") return right.rating - left.rating;
    return Number(Boolean(right.badge)) - Number(Boolean(left.badge));
  });
  const pageSize = query.pageSize ?? 8;
  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize));
  const page = Math.min(query.page ?? 1, pageCount);
  const cursorIndex = query.cursor
    ? sorted.findIndex((product) => String(product.id) === query.cursor)
    : -1;
  const offset = cursorIndex >= 0 ? cursorIndex + 1 : (page - 1) * pageSize;
  const products = sorted.slice(offset, offset + pageSize);
  return {
    products,
    total: sorted.length,
    page,
    pageSize,
    pageCount,
    nextCursor: offset + products.length < sorted.length ? String(products.at(-1)?.id ?? "") : null,
  };
}

export async function findPublishedProduct(slugOrId: string): Promise<CatalogueProductDto | null> {
  const product = MOCK_PRODUCTS.find(
    (candidate) =>
      candidate.publicationStatus === "PUBLISHED" &&
      (candidate.slug === slugOrId || String(candidate.id) === slugOrId),
  );
  return product ? toDto(product) : null;
}

export async function getCatalogueFacets(): Promise<CatalogueFacetsDto> {
  const published = MOCK_PRODUCTS.filter((product) => product.publicationStatus === "PUBLISHED");
  return {
    categories: [...new Set(published.map((product) => product.category))].sort(),
    ages: [...new Set(published.map((product) => product.ageRange))].sort(),
    objectives: [...new Set(published.flatMap((product) => product.learningObjectives))].sort(),
  };
}
