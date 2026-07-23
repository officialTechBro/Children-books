"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import type { ShopProduct } from "@/types/shop";

gsap.registerPlugin(useGSAP);

interface ProductGalleryProps {
  gallery: readonly string[];
  product: ShopProduct;
}

export function ProductGallery({ gallery, product }: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(gallery[0] ?? product.image);
  const galleryRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-featured-product-image]",
          { autoAlpha: 0.65, scale: 1.025 },
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.4,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
          },
        );
      });
      return () => motion.revert();
    },
    { scope: galleryRef, dependencies: [selectedImage], revertOnUpdate: true },
  );

  return (
    <div ref={galleryRef}>
      <div className="relative aspect-square overflow-hidden rounded-[1.75rem] bg-[#eaf0ff] shadow-[0_24px_55px_rgba(30,41,59,.12)] sm:aspect-[6/5] lg:aspect-square">
        <Image
          key={selectedImage}
          data-featured-product-image
          src={selectedImage}
          alt={product.name}
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover will-change-transform"
        />
      </div>
      {gallery.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-2 sm:gap-3" aria-label="Product images">
          {gallery.map((image, index) => (
            <Button
              key={`${image}-${index}`}
              type="button"
              variant="outline"
              onClick={() => setSelectedImage(image)}
              aria-label={`Show product image ${index + 1}`}
              aria-pressed={selectedImage === image}
              className={`relative h-auto aspect-square cursor-pointer overflow-hidden rounded-xl p-0 sm:rounded-2xl ${
                selectedImage === image
                  ? "border-2 border-[#4f7df3] ring-2 ring-[#4f7df3]/15"
                  : "border-[#e2e8f0]"
              }`}
            >
              <Image
                src={image}
                alt=""
                fill
                sizes="(min-width: 1024px) 12vw, 25vw"
                className="object-cover"
              />
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
