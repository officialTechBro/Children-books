import { ProductManager } from "@/components/admin/products/ProductManager";
import { MOCK_PRODUCTS } from "@/lib/fixtures";
import { requireAdminPage } from "@/modules/authorization";
import type { AdminProduct } from "@/types/admin-product";

export default async function AdminProductsPage() {
  await requireAdminPage("products:read");

  const products: AdminProduct[] = MOCK_PRODUCTS.filter(
    (product) => product.publicationStatus !== "ARCHIVED",
  ).map((product) => ({
    id: product.id,
    sku: product.sku,
    name: product.name,
    description: product.description,
    benefits: product.benefits,
    category: product.category,
    ageRange: product.ageRange,
    badge: product.badge ?? null,
    priceNaira: product.priceNaira,
    stockQuantity: product.stockQuantity,
    publicationStatus: product.publicationStatus === "DRAFT" ? "DRAFT" : "PUBLISHED",
    imageUrl: product.imageUrl,
    videoUrl: "",
  }));

  return <ProductManager initialProducts={products} />;
}
