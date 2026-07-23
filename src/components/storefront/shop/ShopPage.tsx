"use client";

import { ChevronRight, School } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import { AppLink } from "@/components/navigation/AppLink";
import { ActiveCatalogueFilters } from "@/components/storefront/catalogue/ActiveCatalogueFilters";
import { CataloguePagination } from "@/components/storefront/catalogue/CataloguePagination";
import { MobileCatalogueFilters } from "@/components/storefront/catalogue/MobileCatalogueFilters";
import { Badge } from "@/components/ui/badge";
import type { ShopSort } from "@/types/shop";

import { ProductGrid } from "./ProductGrid";
import { SHOP_AGES, SHOP_CATEGORIES } from "./shop-data";
import { ShopEmptyState } from "./ShopEmptyState";
import { ShopSidebar } from "./ShopSidebar";
import { ShopToolbar } from "./ShopToolbar";

interface ShopPageProps {
  initialAge?: string;
  initialCategory?: string;
  initialObjective?: string;
  initialPage?: number;
  initialQuery?: string;
  initialSort?: ShopSort;
  schoolAudience?: boolean;
  products: readonly import("@/types/shop").ShopProduct[];
}

const PAGE_SIZE = 8;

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
  initialObjective = "",
  initialPage = 1,
  initialQuery = "",
  initialSort = "featured",
  schoolAudience = false,
  products: catalogueProducts,
}: ShopPageProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [category, setCategory] = useState(() => getInitialCategory(initialCategory));
  const [age, setAge] = useState(() => getInitialAge(initialAge));
  const [objective, setObjective] = useState(initialObjective);
  const [sort, setSort] = useState<ShopSort>(initialSort);
  const [page, setPage] = useState(Math.max(1, initialPage));

  const filteredProducts = useMemo(() => {
    const query = initialQuery.trim().toLowerCase();
    const matching = catalogueProducts.filter((product) => {
      const categoryMatches = category === "All" || product.category === category;
      const ageMatches = age === "All ages" || product.age === age;
      const objectiveMatches =
        !objective ||
        product.learningObjectives.some((item) =>
          item.toLowerCase().includes(objective.toLowerCase()),
        );
      const queryMatches =
        !query ||
        [
          product.name,
          product.sku,
          product.category,
          ...product.benefits,
          ...product.learningObjectives,
        ].some((value) => value.toLowerCase().includes(query));
      return categoryMatches && ageMatches && objectiveMatches && queryMatches;
    });

    return [...matching].sort((first, second) => {
      if (sort === "low") return first.price - second.price;
      if (sort === "high") return second.price - first.price;
      if (sort === "rating") return second.rating - first.rating;
      return Number(Boolean(second.tag)) - Number(Boolean(first.tag));
    });
  }, [age, catalogueProducts, category, initialQuery, objective, sort]);

  const pageCount = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const products = filteredProducts.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  function updateUrl(next: {
    age?: string;
    category?: string;
    objective?: string;
    page?: number;
    sort?: ShopSort;
  }): void {
    const params = new URLSearchParams();
    const nextCategory = next.category ?? category;
    const nextAge = next.age ?? age;
    const nextObjective = next.objective ?? objective;
    const nextSort = next.sort ?? sort;
    const nextPage = next.page ?? page;
    if (initialQuery) params.set("q", initialQuery);
    if (nextCategory !== "All") params.set("category", nextCategory);
    if (nextAge !== "All ages") params.set("age", nextAge);
    if (nextObjective) params.set("objective", nextObjective);
    if (nextSort !== "featured") params.set("sort", nextSort);
    if (nextPage > 1) params.set("page", String(nextPage));
    if (schoolAudience) params.set("audience", "schools");
    router.replace(`${pathname}${params.size > 0 ? `?${params.toString()}` : ""}`, {
      scroll: false,
    });
  }

  function changeCategory(value: string): void {
    setCategory(value);
    setPage(1);
    updateUrl({ category: value, page: 1 });
  }

  function changeAge(value: string): void {
    setAge(value);
    setPage(1);
    updateUrl({ age: value, page: 1 });
  }

  function changeObjective(value: string): void {
    setObjective(value);
    setPage(1);
    updateUrl({ objective: value, page: 1 });
  }

  function changeSort(value: ShopSort): void {
    setSort(value);
    setPage(1);
    updateUrl({ sort: value, page: 1 });
  }

  function changePage(value: number): void {
    const nextPage = Math.min(Math.max(value, 1), pageCount);
    setPage(nextPage);
    updateUrl({ page: nextPage });
    document.getElementById("product-results-heading")?.focus();
  }

  function resetFilters(): void {
    setCategory("All");
    setAge("All ages");
    setObjective("");
    setSort("featured");
    setPage(1);
    router.replace(pathname, { scroll: false });
  }

  const heading = initialQuery
    ? `Results for “${initialQuery}”`
    : category !== "All"
      ? category
      : age !== "All ages"
        ? `Learning for ages ${age.replace(" Years", "")}`
        : "All Products";

  const filters = (
    <ShopSidebar
      category={category}
      objective={objective}
      onCategoryChange={changeCategory}
      onObjectiveChange={changeObjective}
    />
  );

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
            <p className="text-sm font-bold text-[#64748b]" aria-live="polite" role="status">
              {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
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
        <MobileCatalogueFilters>{filters}</MobileCatalogueFilters>
        <div className="grid gap-6 lg:grid-cols-[15.5rem_minmax(0,1fr)] lg:items-start">
          <div className="hidden lg:block">{filters}</div>
          <section aria-labelledby="product-results-heading" className="min-w-0">
            <h2 id="product-results-heading" tabIndex={-1} className="sr-only">
              Product results
            </h2>
            <div id="age-filters" className="scroll-mt-32">
              <ShopToolbar
                age={age}
                sort={sort}
                onAgeChange={changeAge}
                onSortChange={changeSort}
              />
            </div>
            <ActiveCatalogueFilters
              age={age}
              category={category}
              objective={objective}
              query={initialQuery}
              onClearAge={() => changeAge("All ages")}
              onClearCategory={() => changeCategory("All")}
              onClearObjective={() => changeObjective("")}
              onClearAll={resetFilters}
            />
            {products.length > 0 ? (
              <>
                <ProductGrid products={products} />
                <CataloguePagination
                  page={safePage}
                  pageCount={pageCount}
                  onPageChange={changePage}
                />
              </>
            ) : (
              <ShopEmptyState onReset={resetFilters} />
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
