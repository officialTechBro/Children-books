export type CatalogueSort = "featured" | "price-asc" | "price-desc" | "rating";

export interface CatalogueQuery {
  query?: string;
  category?: string;
  age?: string;
  objective?: string;
  sort?: CatalogueSort;
  page?: number;
  pageSize?: number;
  cursor?: string;
}

export interface CatalogueProductDto {
  id: number;
  slug: string;
  sku: string;
  name: string;
  description: string;
  benefits: readonly string[];
  category: string;
  ageRange: string;
  learningObjectives: readonly string[];
  safetyInformation: string;
  priceNaira: number;
  compareAtPriceNaira?: number;
  stockQuantity: number;
  rating: number;
  reviewCount: number;
  badge?: "Bestseller" | "New" | "Sale";
  imageUrl: string;
}

export interface CataloguePageDto {
  products: readonly CatalogueProductDto[];
  total: number;
  page: number;
  pageSize: number;
  pageCount: number;
  nextCursor: string | null;
}

export interface CatalogueFacetsDto {
  categories: readonly string[];
  ages: readonly string[];
  objectives: readonly string[];
}
