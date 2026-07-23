"use client";

import { Check, Heart, Minus, Plus, ShoppingBag, Star } from "lucide-react";
import { useState } from "react";

import { useStorefront } from "@/components/storefront/state/StorefrontProvider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { ShopProduct } from "@/types/shop";

import { formatNaira } from "../shop/shop-data";

interface ProductPurchasePanelProps {
  description: string;
  highlights: readonly string[];
  product: ShopProduct;
}

export function ProductPurchasePanel({
  description,
  highlights,
  product,
}: ProductPurchasePanelProps) {
  const { addToCart, favoriteIds, toggleFavorite } = useStorefront();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const favorite = favoriteIds.has(product.id);

  function handleAddToCart(): void {
    addToCart(product.id, quantity);
    setAdded(true);
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <Badge className="rounded-full bg-[#eaf0ff] px-3 py-1.5 text-[#4f7df3] hover:bg-[#eaf0ff]">
          {product.category}
        </Badge>
        <Badge variant="outline" className="rounded-full border-[#dce3ec] text-[#475569]">
          Ages {product.age.replace(" Years", "")}
        </Badge>
      </div>
      <h1 className="mt-5 font-heading text-3xl font-semibold tracking-tight text-[#1e293b] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
        {product.name}
      </h1>
      <div className="mt-4 flex items-center gap-2 text-sm font-bold text-[#64748b]">
        <span className="flex items-center gap-1 text-[#8a6112]">
          <Star className="size-5 fill-[#ffd54a] text-[#e9a900]" aria-hidden="true" />
          {product.rating.toFixed(1)}
        </span>
        <span aria-hidden="true">·</span>
        <span>{product.reviews} verified reviews</span>
      </div>
      <div className="mt-5 flex items-baseline gap-3">
        <p className="text-3xl font-black text-[#1e293b] sm:text-4xl">
          {formatNaira(product.price)}
        </p>
        {product.oldPrice && (
          <p className="text-lg font-semibold text-[#94a3b8] line-through">
            {formatNaira(product.oldPrice)}
          </p>
        )}
      </div>
      <p className="mt-5 text-base leading-7 text-[#475569]">{description}</p>

      <Card className="mt-6 border-[#eef1f5] bg-[#f8fafc] shadow-none">
        <CardContent className="p-5">
          <h2 className="font-heading text-lg font-semibold text-[#1e293b]">Why kids love it</h2>
          <ul className="mt-3 space-y-3">
            {highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3 text-sm leading-6 text-[#334155]">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#dff6e7] text-[#297a48]">
                  <Check className="size-3.5" aria-hidden="true" />
                </span>
                {highlight}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <div className="flex min-h-13 items-center justify-between rounded-xl border border-[#dce3ec] bg-white p-1 sm:w-36">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
            disabled={quantity === 1}
            aria-label="Decrease quantity"
            className="min-h-11 min-w-11 cursor-pointer rounded-lg bg-[#f1f4f8]"
          >
            <Minus />
          </Button>
          <span className="min-w-8 text-center font-black" aria-live="polite" aria-label="Quantity">
            {quantity}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setQuantity((current) => Math.min(10, current + 1))}
            disabled={quantity === 10}
            aria-label="Increase quantity"
            className="min-h-11 min-w-11 cursor-pointer rounded-lg bg-[#f1f4f8]"
          >
            <Plus />
          </Button>
        </div>
        <Button
          type="button"
          onClick={handleAddToCart}
          className={`min-h-13 flex-1 cursor-pointer rounded-xl px-5 text-base text-white shadow-[0_12px_28px_rgba(79,125,243,.25)] ${
            added ? "bg-[#38915a] hover:bg-[#317f4e]" : "bg-[#4f7df3] hover:bg-[#3a63cc]"
          }`}
        >
          {added ? <Check /> : <ShoppingBag />}
          {added
            ? `${quantity} added to cart`
            : `Add to cart · ${formatNaira(product.price * quantity)}`}
        </Button>
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={() => toggleFavorite(product.id)}
          aria-pressed={favorite}
          aria-label={`${favorite ? "Remove" : "Add"} ${product.name} ${favorite ? "from" : "to"} favorites`}
          className="min-h-13 min-w-13 cursor-pointer rounded-xl border-[#dce3ec] bg-white"
        >
          <Heart className={favorite ? "fill-[#ff7a59] text-[#ff7a59]" : "text-[#1e293b]"} />
        </Button>
      </div>
      <p className="mt-3 text-sm font-semibold text-[#297a48]" aria-live="polite">
        {product.stock > 0
          ? `${product.stock} in stock and ready to dispatch`
          : "Currently out of stock"}
      </p>
    </div>
  );
}
