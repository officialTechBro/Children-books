export interface ShopProduct {
  id: number;
  slug: string;
  sku: string;
  name: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  benefits: readonly string[];
  category: string;
  age: string;
  tag?: "Bestseller" | "New" | "Sale";
  image: string;
  stock: number;
  description: string;
  learningObjectives: readonly string[];
  safetyInformation: string;
}

export type ShopSort = "featured" | "low" | "high" | "rating";
