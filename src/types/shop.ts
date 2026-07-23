export interface ShopProduct {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  benefit: string;
  category: string;
  age: string;
  tag?: "Bestseller" | "New" | "Sale";
  image: string;
}

export type ShopSort = "featured" | "low" | "high" | "rating";
