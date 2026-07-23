"use client";

import { ChevronRight, School } from "lucide-react";
import { useMemo, useState } from "react";

import { AppLink } from "@/components/navigation/AppLink";
import { Badge } from "@/components/ui/badge";
import type { ShopSort } from "@/types/shop";

import { ProductGrid } from "./ProductGrid";
import { SHOP_AGES, SHOP_CATEGORIES, SHOP_PRODUCTS } from "./shop-data";
import { ShopEmptyState } from "./ShopEmptyState";
import { ShopSidebar } from "./ShopSidebar";
import { ShopToolbar } from "./ShopToolbar";

interface ShopPageProps {
  initialAge?: string;
  initialCategory?: string;
  initialQuery?: string;
  schoolAudience?: boolean;
}

function getInitialCategory(value = "All"): string {
  return SHOP_CATEGORIES.includes(value) ? value : "All";
}

function getInitialAge(value = "All ages"): string {
  const normalized = value.toLowerCase() === "all" ? "All ages" : value;
  return SHOP_AGES.includes(normalized as (typeof SHOP_AGES)[number]) ? normalized : "All ages";
}

export function ShopPage({
  initialAge,
  initialCategory,
  initialQuery = "",
  schoolAudience = false,
}: ShopPageProps) {
  const [category, setCategory] = useState(() => getInitialCategory(initialCategory));
  const [age, setAge] = useState(() => getInitialAge(initialAge));
  const [sort, setSort] = useState<ShopSort>("featured");

  const products = useMemo(() => {
    const query = initialQuery.trim().toLowerCase();
    const matching = SHOP_PRODUCTS.filter((product) => {
      const categoryMatches = category === "All" || product.category === category;
      const ageMatches = age === "All ages" || product.age === age;
      const queryMatches =
        !query ||
        [product.name, product.category, product.benefit].some((value) =>
          value.toLowerCase().includes(query),
        );

      return categoryMatches && ageMatches && queryMatches;
    });

    return [...matching].sort((first, second) => {
      if (sort === "low") return first.price - second.price;
      if (sort === "high") return second.price - first.price;
      if (sort === "rating") return second.rating - first.rating;
      return Number(Boolean(second.tag)) - Number(Boolean(first.tag));
    });
  }, [age, category, initialQuery, sort]);

  function resetFilters(): void {
    setCategory("All");
    setAge("All ages");
    setSort("featured");
  }

  const heading = initialQuery
    ? `Results for “${initialQuery}”`
    : category !== "All"
      ? category
      : age !== "All ages"
        ? `Learning for ages ${age.replace(" Years", "")}`
        : "All Products";

  return (
    <div className="bg-[#f8fafc] pb-20">
      <section className="border-b border-[#eef1f5] bg-white py-8 sm:py-11">
        <div className="container-shell">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-[#64748b]">
            <AppLink href="/" className="text-[#64748b] no-underline hover:text-[#4f7df3]">
              Home
            </AppLink>
            <ChevronRight className="size-4" aria-hidden="true" />
            <span aria-current="page">Shop</span>
          </nav>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Badge className="mb-3 rounded-full bg-[#fff4c7] text-[#8a6112] hover:bg-[#fff4c7]">
                Learn through play
              </Badge>
              <h1 className="font-heading text-3xl font-semibold tracking-tight text-[#1e293b] sm:text-4xl">
                {heading}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#64748b] sm:text-base">
                Trusted books, purposeful toys, and hands-on resources selected for curious young
                minds.
              </p>
            </div>
            <p className="text-sm font-bold text-[#64748b]" aria-live="polite">
              {products.length} {products.length === 1 ? "product" : "products"}
            </p>
          </div>
        </div>
      </section>

      <div className="container-shell py-7 sm:py-10">
        {schoolAudience && (
          <div className="mb-6 flex items-start gap-3 rounded-2xl bg-[#eaf0ff] p-4 text-[#1e293b] sm:items-center sm:p-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-[#4f7df3]">
              <School className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-heading font-semibold">Shopping for a school?</p>
              <p className="mt-1 text-sm text-[#64748b]">
                Explore classroom-ready resources. Our team can also help with larger orders.
              </p>
            </div>
          </div>
        )}
        <div className="grid gap-6 lg:grid-cols-[15.5rem_minmax(0,1fr)] lg:items-start">
          <ShopSidebar category={category} onCategoryChange={setCategory} />
          <section aria-labelledby="product-results-heading" className="min-w-0">
            <h2 id="product-results-heading" className="sr-only">
              Product results
            </h2>
            <div id="age-filters" className="scroll-mt-32">
              <ShopToolbar age={age} sort={sort} onAgeChange={setAge} onSortChange={setSort} />
            </div>
            {products.length > 0 ? (
              <ProductGrid products={products} />
            ) : (
              <ShopEmptyState onReset={resetFilters} />
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
