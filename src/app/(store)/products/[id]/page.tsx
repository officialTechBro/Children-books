import { notFound } from "next/navigation";

import { getRelatedProducts } from "@/components/storefront/product/product-details";
import { ProductDetail } from "@/components/storefront/product/ProductDetail";
import { SHOP_PRODUCTS } from "@/components/storefront/shop/shop-data";

import type { Metadata } from "next";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

function findProduct(id: string) {
  return SHOP_PRODUCTS.find((product) => String(product.id) === id);
}

export function generateStaticParams() {
  return SHOP_PRODUCTS.map((product) => ({ id: String(product.id) }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = findProduct(id);

  if (!product) return { title: "Product not found | ChildrenBooks" };

  return {
    title: `${product.name} | ChildrenBooks`,
    description: `${product.benefit}. Shop this educational resource from ChildrenBooks in Nigeria.`,
    openGraph: {
      images: [{ url: product.image, alt: product.name }],
      title: product.name,
      description: product.benefit,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = findProduct(id);
  if (!product) notFound();

  const relatedProducts = getRelatedProducts(product);
  const gallery = [product.image];

  return <ProductDetail product={product} gallery={gallery} relatedProducts={relatedProducts} />;
}
