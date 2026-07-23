import { ShopPage } from "@/components/storefront/shop/ShopPage";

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
  }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;

  return (
    <ShopPage
      initialAge={params.age}
      initialCategory={params.category}
      initialQuery={params.q}
      schoolAudience={params.audience === "schools"}
    />
  );
}
