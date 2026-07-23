import { ShopPage } from "@/components/storefront/shop/ShopPage";
import { catalogueProductToShopProduct } from "@/components/storefront/shop/shop-data";
import { getCataloguePage } from "@/modules/catalogue";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop Educational Books & Toys | ChildrenBooks",
  description:
    "Shop children's books, educational toys, Montessori resources, puzzles, flash cards, and STEM kits in Nigeria.",
};

interface ProductsPageProps {
  searchParams: Promise<{
    age?: string;
    audience?: string;
    category?: string;
    q?: string;
    objective?: string;
    page?: string;
    sort?: "featured" | "low" | "high" | "rating";
  }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const catalogue = await getCataloguePage({ pageSize: 48 });

  return (
    <ShopPage
      initialAge={params.age}
      initialCategory={params.category}
      initialQuery={params.q}
      initialObjective={params.objective}
      initialPage={Number(params.page) || 1}
      initialSort={params.sort}
      schoolAudience={params.audience === "schools"}
      products={catalogue.products.map(catalogueProductToShopProduct)}
    />
  );
}
