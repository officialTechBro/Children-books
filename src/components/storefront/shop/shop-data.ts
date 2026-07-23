import { MOCK_PRODUCTS } from "@/lib/fixtures";
import type { ShopProduct } from "@/types/shop";

export const SHOP_PRODUCTS: readonly ShopProduct[] = MOCK_PRODUCTS.filter(
  (product) => product.publicationStatus === "PUBLISHED",
).map((product) => ({
  id: product.id,
  name: product.name,
  price: product.priceNaira,
  oldPrice: product.compareAtPriceNaira,
  rating: product.rating,
  reviews: product.reviewCount,
  benefit: product.benefit,
  category: product.category,
  age: product.ageRange,
  tag: product.badge,
  image: product.imageUrl,
}));

export const SHOP_CATEGORIES = [
  "All",
  ...new Set(SHOP_PRODUCTS.map((product) => product.category)),
];
export const SHOP_AGES = ["All ages", "0–2 Years", "3–5 Years", "6–8 Years", "9–12 Years"] as const;

export function formatNaira(value: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(value);
}
