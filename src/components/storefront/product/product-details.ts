import type { ShopProduct } from "@/types/shop";

import { SHOP_PRODUCTS } from "../shop/shop-data";

interface ProductStory {
  description: string;
  highlights: readonly string[];
}

const CATEGORY_STORIES: Readonly<Record<string, ProductStory>> = {
  "Story Books": {
    description:
      "A beautifully selected reading experience that helps children build vocabulary, imagination, and confidence one story at a time.",
    highlights: [
      "Invites shared reading and meaningful family time",
      "Colourful stories keep young readers engaged",
      "Supports vocabulary, comprehension, and imagination",
    ],
  },
  "STEM Kits": {
    description:
      "A hands-on discovery kit designed to turn big questions into safe, exciting experiments and playful problem-solving.",
    highlights: [
      "Makes science concepts tangible and memorable",
      "Encourages curiosity, testing, and creative thinking",
      "Clear activities support independent exploration",
    ],
  },
  Montessori: {
    description:
      "A purposeful learning set inspired by Montessori practice, created to encourage calm concentration and everyday independence.",
    highlights: [
      "Child-led activities build confidence",
      "Hands-on play strengthens fine motor control",
      "Simple, repeatable tasks support deep focus",
    ],
  },
};

const DEFAULT_STORY: ProductStory = {
  description:
    "A thoughtfully selected learning resource that combines purposeful play with age-appropriate challenges for growing minds.",
  highlights: [
    "Turns important learning goals into joyful play",
    "Encourages confidence through hands-on discovery",
    "Easy for children, parents, and teachers to enjoy together",
  ],
};

export function getProductStory(product: ShopProduct): ProductStory {
  return (
    CATEGORY_STORIES[product.category] ?? {
      ...DEFAULT_STORY,
      description: `${DEFAULT_STORY.description} ${product.benefits.join(". ")}.`,
    }
  );
}

export function getRelatedProducts(product: ShopProduct): readonly ShopProduct[] {
  const sameCategory = SHOP_PRODUCTS.filter(
    (candidate) => candidate.id !== product.id && candidate.category === product.category,
  );
  const others = SHOP_PRODUCTS.filter(
    (candidate) => candidate.id !== product.id && candidate.category !== product.category,
  );

  return [...sameCategory, ...others].slice(0, 4);
}
