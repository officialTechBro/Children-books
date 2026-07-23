import { ChevronRight } from "lucide-react";

import { AppLink } from "@/components/navigation/AppLink";
import type { ShopProduct } from "@/types/shop";

import { getProductStory } from "./product-details";
import { ProductAssurances } from "./ProductAssurances";
import { ProductGallery } from "./ProductGallery";
import { ProductLearningDetails } from "./ProductLearningDetails";
import { ProductPurchasePanel } from "./ProductPurchasePanel";
import { RelatedProducts } from "./RelatedProducts";

interface ProductDetailProps {
  gallery: readonly string[];
  product: ShopProduct;
  relatedProducts: readonly ShopProduct[];
}

export function ProductDetail({ gallery, product, relatedProducts }: ProductDetailProps) {
  const story = getProductStory(product);

  return (
    <div className="bg-[#f8fafc] pb-20">
      <div className="container-shell py-7 sm:py-10">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex min-w-0 items-center gap-1 text-sm text-[#64748b]"
        >
          <AppLink href="/" className="shrink-0 text-[#64748b] no-underline hover:text-[#4f7df3]">
            Home
          </AppLink>
          <ChevronRight className="size-4 shrink-0" aria-hidden="true" />
          <AppLink
            href="/products"
            className="shrink-0 text-[#64748b] no-underline hover:text-[#4f7df3]"
          >
            Shop
          </AppLink>
          <ChevronRight className="size-4 shrink-0" aria-hidden="true" />
          <span className="truncate" aria-current="page">
            {product.name}
          </span>
        </nav>

        <div className="grid gap-9 lg:grid-cols-2 lg:gap-14 xl:gap-20">
          <ProductGallery gallery={gallery} product={product} />
          <div className="lg:pt-2">
            <ProductPurchasePanel
              product={product}
              description={story.description}
              highlights={story.highlights}
            />
          </div>
        </div>

        <div className="mt-8 sm:mt-10">
          <ProductAssurances />
        </div>
        <ProductLearningDetails product={product} />
        <RelatedProducts products={relatedProducts} />
      </div>
    </div>
  );
}
