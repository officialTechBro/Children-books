import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";

import { AppLink } from "@/components/navigation/AppLink";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { CartLine } from "@/types/cart";

import { formatNaira } from "../shop/shop-data";

interface CartItemProps {
  line: CartLine;
  onRemove(): void;
  onUpdate(quantity: number): void;
}

export function CartItem({ line, onRemove, onUpdate }: CartItemProps) {
  const { product, quantity } = line;

  return (
    <Card data-cart-item className="border-[#eef1f5] bg-white shadow-none">
      <CardContent className="grid grid-cols-[5rem_minmax(0,1fr)] gap-4 p-4 sm:grid-cols-[6rem_minmax(0,1fr)_auto_auto] sm:items-center">
        <AppLink
          href={`/products/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="relative block aspect-square overflow-hidden rounded-xl bg-[#eaf0ff] no-underline"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="96px"
            className="object-cover"
          />
        </AppLink>
        <div className="min-w-0">
          <AppLink
            href={`/products/${product.slug}`}
            className="font-heading font-semibold text-[#1e293b] no-underline hover:text-[#4f7df3]"
          >
            {product.name}
          </AppLink>
          <p className="mt-1 text-xs font-semibold text-[#64748b]">{product.category}</p>
          <p className="mt-2 font-black text-[#1e293b] sm:hidden">
            {formatNaira(product.price * quantity)}
          </p>
        </div>
        <div className="col-span-2 flex items-center justify-between sm:col-span-1">
          <div className="flex items-center rounded-xl border border-[#dce3ec] bg-white p-1">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => onUpdate(quantity - 1)}
              disabled={quantity === 1}
              aria-label={`Decrease ${product.name} quantity`}
              className="size-9 cursor-pointer rounded-lg bg-[#f1f4f8]"
            >
              <Minus />
            </Button>
            <span className="w-9 text-center text-sm font-black" aria-live="polite">
              {quantity}
            </span>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => onUpdate(quantity + 1)}
              disabled={quantity === 10}
              aria-label={`Increase ${product.name} quantity`}
              className="size-9 cursor-pointer rounded-lg bg-[#f1f4f8]"
            >
              <Plus />
            </Button>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onRemove}
            aria-label={`Remove ${product.name} from cart`}
            className="cursor-pointer rounded-full text-[#94a3b8] hover:bg-[#fff0ec] hover:text-[#ff7a59] sm:hidden"
          >
            <Trash2 />
          </Button>
        </div>
        <div className="hidden min-w-24 text-right sm:block">
          <p className="font-black text-[#1e293b]">{formatNaira(product.price * quantity)}</p>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onRemove}
            className="mt-1 cursor-pointer text-xs text-[#64748b] hover:text-[#ff7a59]"
          >
            <Trash2 /> Remove
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
