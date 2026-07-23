export type AdminProductStatus = "PUBLISHED" | "DRAFT";
export type AdminProductBadge = "Bestseller" | "New" | "Sale" | null;

export interface AdminProduct {
  id: number;
  sku: string;
  name: string;
  description: string;
  benefits: readonly string[];
  category: string;
  ageRange: string;
  badge: AdminProductBadge;
  priceNaira: number;
  stockQuantity: number;
  publicationStatus: AdminProductStatus;
  imageUrl: string;
  videoUrl: string;
}

export interface AdminProductFormValues {
  name: string;
  description: string;
  benefits: string[];
  category: string;
  ageRange: string;
  badge: AdminProductBadge;
  priceNaira: number;
  stockQuantity: number;
  publicationStatus: AdminProductStatus;
  imageUrl: string;
  videoUrl: string;
}
