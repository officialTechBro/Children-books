import type { ShopProduct } from "@/types/shop";

import { ProductCard } from "../shop/ProductCard";

interface RelatedProductsProps {
  products: readonly ShopProduct[];
}

export function RelatedProducts({ products }: RelatedProductsProps) {
  return (
    <section aria-labelledby="related-products-heading" className="mt-16 sm:mt-20">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[#4f7df3]">
            Keep exploring
          </p>
          <h2
            id="related-products-heading"
            className="mt-2 font-heading text-2xl font-semibold text-[#1e293b] sm:text-3xl"
          >
            You may also like
          </h2>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
