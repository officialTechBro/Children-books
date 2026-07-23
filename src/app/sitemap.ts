import { MOCK_PRODUCTS } from "@/lib/fixtures";

import type { MetadataRoute } from "next";

const SITE_URL = process.env.APP_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/products`, changeFrequency: "daily", priority: 0.9 },
  ];
  const products: MetadataRoute.Sitemap = MOCK_PRODUCTS.filter(
    (product) => product.publicationStatus === "PUBLISHED",
  ).map((product) => ({
    url: `${SITE_URL}/products/${product.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
    images: [product.imageUrl],
  }));
  const categories: MetadataRoute.Sitemap = [
    ...new Set(MOCK_PRODUCTS.map((product) => product.category)),
  ].map((category) => ({
    url: `${SITE_URL}/categories/${category.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));
  return [...staticPages, ...categories, ...products];
}
