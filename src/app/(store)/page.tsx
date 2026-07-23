import { LandingPage } from "@/components/storefront/landing/LandingPage";
import { getGovernedHomepageContent } from "@/modules/content";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ChildrenBooks | Educational Books, Toys & Learning Resources",
  description:
    "Discover trusted educational books, Montessori materials, toys, puzzles, and STEM kits for children in Nigeria.",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const content = await getGovernedHomepageContent();
  return <LandingPage trustStatement={content.trustStatement} />;
}
