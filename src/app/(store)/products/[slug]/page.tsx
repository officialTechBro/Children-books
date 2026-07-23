import { notFound } from "next/navigation";

import { ProductDetail } from "@/components/storefront/product/ProductDetail";
import { catalogueProductToShopProduct } from "@/components/storefront/shop/shop-data";
import { getProductBySlug, getRelatedCatalogueProducts } from "@/modules/catalogue";
import {
  buildBreadcrumbJsonLd,
  buildProductJsonLd,
  buildProductMetadata,
} from "@/modules/catalogue/seo";

import type { Metadata } from "next";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  return product
    ? buildProductMetadata(product)
    : { title: "Product not found | ChildrenBooks", robots: { index: false } };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const relatedProducts = await getRelatedCatalogueProducts(product);
  const viewProduct = catalogueProductToShopProduct(product);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: buildProductJsonLd(product) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: buildBreadcrumbJsonLd(product) }}
      />
      <ProductDetail
        product={viewProduct}
        gallery={[product.imageUrl]}
        relatedProducts={relatedProducts.map(catalogueProductToShopProduct)}
      />
    </>
  );
}
