import { Heart, PackageCheck, Star } from "lucide-react";
import Image from "next/image";

import { AppLink } from "@/components/navigation/AppLink";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import { products } from "./landing-data";
import { SectionHeading } from "./SectionHeading";

export function ProductSection() {
  return (
    <section className="container-shell py-14 sm:py-16 lg:py-20">
      <SectionHeading eyebrow="Loved on repeat" title="Playroom favourites." />
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
        {products.map(([name, benefit, price, old, image, slug]) => (
          <Card
            data-reveal
            key={name}
            className="group relative overflow-hidden border border-[#eef1f5] bg-white p-0 shadow-[0_18px_50px_rgba(30,41,59,.08)] transition-transform hover:-translate-y-1"
          >
            <AppLink
              href={`/products/${slug}`}
              aria-label={`View ${name}`}
              className="absolute inset-0 z-10 rounded-[inherit] no-underline"
            />
            <div className="relative aspect-[4/3] overflow-hidden bg-[#eaf0ff]">
              <Image
                src={image}
                alt={`${name} educational product`}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <Badge className="absolute left-3 top-3 z-10 rounded-full bg-[#ff7a59] text-[.65rem] text-white sm:left-4 sm:top-4 sm:text-xs">
                Family favourite
              </Badge>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-3 top-3 z-20 min-h-11 min-w-11 cursor-pointer rounded-full bg-white/90 sm:right-4 sm:top-4"
                aria-label={`Save ${name}`}
              >
                <Heart />
              </Button>
            </div>
            <CardContent className="p-4 sm:p-5">
              <h3 className="font-heading text-lg font-semibold sm:text-xl">{name}</h3>
              <p className="mt-2 min-h-12 text-sm leading-6 text-muted-foreground">{benefit}</p>
              <div className="mt-3 flex items-center gap-1 text-sm">
                <Star className="size-4 fill-[#e3a91f] text-[#e3a91f]" />
                <b>4.9</b>
                <span className="text-muted-foreground">(128)</span>
              </div>
              <div className="mt-4 flex items-center justify-between gap-2">
                <p className="font-black">
                  {price}{" "}
                  {old && (
                    <span className="block text-xs font-normal text-muted-foreground line-through sm:ml-1 sm:inline">
                      {old}
                    </span>
                  )}
                </p>
                <Button
                  type="button"
                  size="icon"
                  className="relative z-20 min-h-11 min-w-11 cursor-pointer rounded-xl bg-[#4f7df3] text-white"
                  aria-label={`Add ${name} to cart`}
                >
                  <PackageCheck />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
