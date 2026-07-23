"use client";

import { Check, Heart, ShoppingBag, Star } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { AppLink } from "@/components/navigation/AppLink";
import { useStorefront } from "@/components/storefront/state/StorefrontProvider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { ShopProduct } from "@/types/shop";

import { formatNaira } from "./shop-data";

export function ProductCard({ product }: { product: ShopProduct }) {
  const { addToCart, favoriteIds, toggleFavorite } = useStorefront();
  const [added, setAdded] = useState(false);
  const favorite = favoriteIds.has(product.id);

  function handleAdd(): void {
    addToCart(product.id);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  }

  return (
    <Card
      data-shop-card
      className="group overflow-hidden border border-[#eef1f5] bg-white p-0 shadow-[0_8px_24px_rgba(30,41,59,.05)] transition-shadow hover:shadow-[0_20px_40px_rgba(30,41,59,.10)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#f8fbff] to-[#eaf0ff]">
        <AppLink
          href={`/products/${product.slug}`}
          className="relative block h-full w-full rounded-none no-underline"
          aria-label={`View ${product.name}`}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1280px) 25vw, (min-width: 640px) 33vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </AppLink>
        {product.tag && (
          <Badge className="absolute left-3 top-3 rounded-full bg-[#ff7a59] text-white">
            {product.tag}
          </Badge>
        )}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => toggleFavorite(product.id)}
          aria-pressed={favorite}
          aria-label={`${favorite ? "Remove" : "Add"} ${product.name} ${favorite ? "from" : "to"} favorites`}
          className="absolute right-3 top-3 min-h-11 min-w-11 cursor-pointer rounded-full bg-white/95 text-[#1e293b] shadow-sm hover:bg-white"
        >
          {" "}
          <Heart className={favorite ? "fill-[#ff7a59] text-[#ff7a59]" : ""} />
        </Button>
      </div>
      <CardContent className="p-4">
        <div className="flex items-center gap-1 text-xs font-bold text-[#64748b]">
          <Star className="size-4 fill-[#ffb800] text-[#ffb800]" />
          <span>{product.rating.toFixed(1)}</span>
          <span>({product.reviews})</span>
        </div>
        <AppLink
          href={`/products/${product.slug}`}
          className="mt-2 block font-heading text-lg font-semibold leading-6 text-[#1e293b] no-underline transition-colors hover:text-[#4f7df3]"
        >
          {product.name}
        </AppLink>
        <p className="mt-1 min-h-10 text-sm leading-5 text-[#64748b]">{product.benefits[0]}</p>
        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-lg font-black text-[#1e293b]">{formatNaira(product.price)}</p>
            {product.oldPrice && (
              <p className="text-xs text-[#94a3b8] line-through">{formatNaira(product.oldPrice)}</p>
            )}
          </div>
          <Button
            type="button"
            onClick={handleAdd}
            className={`min-h-11 cursor-pointer rounded-xl px-4 text-white ${added ? "bg-[#38915a]" : "bg-[#4f7df3] hover:bg-[#3a63cc]"}`}
          >
            {added ? <Check /> : <ShoppingBag />}
            {added ? "Added" : "Add"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
