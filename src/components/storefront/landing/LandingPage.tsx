import { AgeSection } from "./AgeSection";
import { CategorySection } from "./CategorySection";
import { FeaturedCollectionSection } from "./FeaturedCollectionSection";
import { HeroSection } from "./HeroSection";
import { LandingMotion } from "./LandingMotion";
import { NewsletterSection } from "./NewsletterSection";
import { ProductSection } from "./ProductSection";
import { SkillsSection } from "./SkillsSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ShieldCheck } from "lucide-react";

export function LandingPage({ trustStatement }: { trustStatement?: string }) {
  return (
    <LandingMotion>
      <HeroSection />
      <CategorySection />
      <AgeSection />
      <ProductSection />
      {trustStatement && (
        <div className="container-shell py-4">
          <Alert className="border-[#dce3ec] bg-white">
            <ShieldCheck aria-hidden="true" />
            <AlertTitle>Chosen with learning and safety in mind</AlertTitle>
            <AlertDescription>{trustStatement}</AlertDescription>
          </Alert>
        </div>
      )}
      <SkillsSection />
      <FeaturedCollectionSection />
      <TestimonialsSection />
      <NewsletterSection />
    </LandingMotion>
  );
}
