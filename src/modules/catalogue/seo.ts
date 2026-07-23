import type { CatalogueProductDto } from "./types";
import type { Metadata } from "next";

const SITE_URL = process.env.APP_URL ?? "http://localhost:3000";

export function buildProductMetadata(product: CatalogueProductDto): Metadata {
  const canonical = `/products/${product.slug}`;
  return {
    title: `${product.name} | ChildrenBooks`,
    description: `${product.benefits.join(". ")}. Suitable for ${product.ageRange}. Shop from ChildrenBooks Nigeria.`,
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: canonical,
      title: product.name,
      description: product.benefits.join(". "),
      images: [{ url: product.imageUrl, alt: product.name }],
    },
  };
}

export function buildProductJsonLd(product: CatalogueProductDto): string {
  const payload = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    image: [product.imageUrl],
    description: product.description,
    category: product.category,
    audience: {
      "@type": "PeopleAudience",
      suggestedMinAge: product.ageRange,
    },
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/products/${product.slug}`,
      priceCurrency: "NGN",
      price: product.priceNaira,
      availability:
        product.stockQuantity > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  };
  return JSON.stringify(payload).replaceAll("<", "\\u003c");
}

export function buildBreadcrumbJsonLd(product: CatalogueProductDto): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: `${SITE_URL}/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `${SITE_URL}/products/${product.slug}`,
      },
    ],
  }).replaceAll("<", "\\u003c");
}
