import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { GallerySection } from "@/components/GallerySection";
import { CtaSection } from "@/components/CtaSection";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Visual showcase of fresh vegetables, leafy greens, seasonal fruits, spices, and dried & processed food ingredients at VELAN COMMERCIALS.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        badge="Visual Showcase"
        title="Produce & Product Gallery"
        description="Tap any photo to inspect our fresh produce, greens, fruits, spices, and dried & processed product lines."
        breadcrumbLabel="Gallery"
      />
      <GallerySection />
      <CtaSection />
    </>
  );
}
