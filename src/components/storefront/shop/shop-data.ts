import { MOCK_PRODUCTS } from "@/lib/fixtures";
import type { CatalogueProductDto } from "@/modules/catalogue";
import type { ShopProduct } from "@/types/shop";

export function catalogueProductToShopProduct(product: CatalogueProductDto): ShopProduct {
  return {
    id: product.id,
    slug: product.slug,
    sku: product.sku,
    name: product.name,
    price: product.priceNaira,
    oldPrice: product.compareAtPriceNaira,
    rating: product.rating,
    reviews: product.reviewCount,
    benefits: product.benefits,
    category: product.category,
    age: product.ageRange,
    tag: product.badge,
    image: product.imageUrl,
    stock: product.stockQuantity,
    description: product.description,
    learningObjectives: product.learningObjectives,
    safetyInformation: product.safetyInformation,
  };
}

export const SHOP_PRODUCTS: readonly ShopProduct[] = MOCK_PRODUCTS.filter(
  (product) => product.publicationStatus === "PUBLISHED",
).map(catalogueProductToShopProduct);

export const SHOP_CATEGORIES = [
  "All",
  ...new Set(SHOP_PRODUCTS.map((product) => product.category)),
];
export const SHOP_AGES = ["All ages", "0–2 Years", "3–5 Years", "6–8 Years", "9–12 Years"] as const;
export const SHOP_OBJECTIVES = [
  ...new Set(SHOP_PRODUCTS.flatMap((product) => product.learningObjectives)),
].sort();

export function formatNaira(value: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(value);
}
