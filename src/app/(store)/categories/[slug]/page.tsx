import { notFound } from "next/navigation";

import { ShopPage } from "@/components/storefront/shop/ShopPage";
import { catalogueProductToShopProduct } from "@/components/storefront/shop/shop-data";
import { getCatalogueFacets, getCataloguePage } from "@/modules/catalogue";

import type { Metadata } from "next";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

function categoryFromSlug(slug: string, categories: readonly string[]): string | null {
  return (
    categories.find((category) => category.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-") === slug) ??
    null
  );
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const facets = await getCatalogueFacets();
  const category = categoryFromSlug(slug, facets.categories);
  if (!category) return { title: "Category not found | ChildrenBooks", robots: { index: false } };
  return {
    title: `${category} for Children | ChildrenBooks`,
    description: `Discover trusted ${category.toLowerCase()} selected for learning through play in Nigeria.`,
    alternates: { canonical: `/categories/${slug}` },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const [facets, catalogue] = await Promise.all([
    getCatalogueFacets(),
    getCataloguePage({ pageSize: 48 }),
  ]);
  const category = categoryFromSlug(slug, facets.categories);
  if (!category) notFound();
  return (
    <ShopPage
      initialCategory={category}
      products={catalogue.products.map(catalogueProductToShopProduct)}
    />
  );
}
