import { AgeSection } from "./AgeSection";
import { CategorySection } from "./CategorySection";
import { FeaturedCollectionSection } from "./FeaturedCollectionSection";
import { HeroSection } from "./HeroSection";
import { LandingMotion } from "./LandingMotion";
import { NewsletterSection } from "./NewsletterSection";
import { ProductSection } from "./ProductSection";
import { SkillsSection } from "./SkillsSection";
import { TestimonialsSection } from "./TestimonialsSection";

export function LandingPage() {
  return (
    <LandingMotion>
      <HeroSection />
      <CategorySection />
      <AgeSection />
      <ProductSection />
      <SkillsSection />
      <FeaturedCollectionSection />
      <TestimonialsSection />
      <NewsletterSection />
    </LandingMotion>
  );
}
