"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

import type { ShopProduct } from "@/types/shop";

import { ProductCard } from "./ProductCard";

gsap.registerPlugin(useGSAP);

export function ProductGrid({ products }: { products: readonly ShopProduct[] }) {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) return;
      gsap.fromTo(
        "[data-shop-card]",
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.05,
          ease: "power2.out",
          clearProps: "transform,opacity,visibility",
        },
      );
    },
    {
      scope: gridRef,
      dependencies: [products.map((product) => product.id).join(",")],
      revertOnUpdate: true,
    },
  );

  return (
    <div ref={gridRef} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
