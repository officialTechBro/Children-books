"use client";

import { Heart, ShoppingBag } from "lucide-react";

import { AppLink } from "@/components/navigation/AppLink";
import { useStorefront } from "@/components/storefront/state/StorefrontProvider";
import { Button } from "@/components/ui/button";

export function HeaderCommerceActions() {
  const { cartCount, favoriteIds, openCart } = useStorefront();

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="relative hidden rounded-full sm:inline-flex"
        aria-label={`${favoriteIds.size} saved items`}
      >
        <Heart />
        {favoriteIds.size > 0 && (
          <span className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-[#ffd54a] text-[10px] font-black text-[#1e293b]">
            {favoriteIds.size}
          </span>
        )}
      </Button>
      <AppLink
        href="/cart"
        onClick={openCart}
        className="relative grid size-10 place-items-center rounded-full text-[#1e293b] no-underline"
        aria-label={`Cart, ${cartCount} items`}
      >
        <ShoppingBag />
        <span className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-[#ff7a59] text-[10px] font-black text-white">
          {cartCount}
        </span>
      </AppLink>
    </>
  );
}
