import type { Metadata } from "next";
import { HeroSection } from "@/components/HeroSection";
import { CategoriesSection } from "@/components/CategoriesSection";
import { FeaturedProductsSection } from "@/components/FeaturedProductsSection";
import { AboutAndWhySection } from "@/components/AboutAndWhySection";
import { CtaSection } from "@/components/CtaSection";

export const metadata: Metadata = {
  title: "VELAN COMMERCIALS | Fresh Produce & Food-Products Supplier",
  description:
    "Explore fresh vegetables, leafy greens, seasonal fruits, culinary spices, and dried & processed food powders from VELAN COMMERCIALS.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <FeaturedProductsSection />
      <AboutAndWhySection compact />
      <CtaSection />
    </>
  );
}
