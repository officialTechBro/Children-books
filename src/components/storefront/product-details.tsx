"use client";

import Image from "next/image";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export interface GalleryMedia {
  id: string;
  url: string;
  alt: string;
  width: number;
  height: number;
}
export function ImageGallery({ media }: { media: GalleryMedia[] }) {
  const [selected, setSelected] = useState(media[0]);
  if (!selected)
    return (
      <div
        className="aspect-square rounded-lg bg-surface"
        aria-label="No product image available"
      />
    );
  return (
    <section aria-label="Product images">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-surface">
        <Image
          src={selected.url}
          alt={selected.alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-contain"
        />
      </div>
      <div className="mt-3 flex gap-2 overflow-x-auto">
        {media.map((item) => (
          <Button
            key={item.id}
            type="button"
            variant="ghost"
            aria-label={`Show ${item.alt}`}
            aria-pressed={selected.id === item.id}
            onClick={() => setSelected(item)}
            className={cn(
              "relative size-20 shrink-0 overflow-hidden rounded-md border-2",
              selected.id === item.id ? "border-primary" : "border-transparent",
            )}
          >
            <Image src={item.url} alt="" fill sizes="80px" className="object-cover" />
          </Button>
        ))}
      </div>
    </section>
  );
}
export function VideoPlayer({
  src,
  poster,
  title,
  captions,
}: {
  src: string;
  poster?: string;
  title: string;
  captions?: string;
}) {
  return (
    <video
      className="w-full rounded-lg"
      controls
      preload="metadata"
      poster={poster}
      aria-label={title}
    >
      {captions && <track kind="captions" src={captions} srcLang="en" label="English" default />}
      <source src={src} />
      <p>Your browser cannot play this video.</p>
    </video>
  );
}
export function PriceDisplay({
  priceMinor,
  currency,
  originalMinor,
}: {
  priceMinor: number;
  currency: string;
  originalMinor?: number;
}) {
  const format = new Intl.NumberFormat("en-NG", { style: "currency", currency });
  return (
    <div className="flex flex-wrap items-baseline gap-2">
      <span className="text-2xl font-bold">{format.format(priceMinor / 100)}</span>
      {originalMinor && originalMinor > priceMinor ? (
        <>
          <span className="text-muted line-through">{format.format(originalMinor / 100)}</span>
          <span className="sr-only">Original price</span>
        </>
      ) : null}
    </div>
  );
}
export function StockStatus({
  quantity,
  lowStockThreshold = 5,
}: {
  quantity: number;
  lowStockThreshold?: number;
}) {
  const label =
    quantity <= 0
      ? "Out of stock"
      : quantity <= lowStockThreshold
        ? `Only ${quantity} left`
        : "In stock";
  return (
    <Badge
      className={
        quantity <= 0
          ? "text-danger"
          : quantity <= lowStockThreshold
            ? "text-warning"
            : "text-success"
      }
    >
      {label}
    </Badge>
  );
}
export function EducationalAttribute({ label, values }: { label: string; values: string[] }) {
  return (
    <div>
      <dt className="text-sm font-semibold text-muted">{label}</dt>
      <dd className="mt-1 flex flex-wrap gap-2">
        {values.map((value) => (
          <Badge key={value}>{value}</Badge>
        ))}
      </dd>
    </div>
  );
}
