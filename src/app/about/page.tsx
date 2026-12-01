import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { AboutAndWhySection } from "@/components/AboutAndWhySection";
import { SupplyEnquirySection } from "@/components/SupplyEnquirySection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about VELAN COMMERCIALS — our supermarket fresh produce range, dried & processed food powders, and direct supply enquiry support.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        badge="Our Story"
        title="About VELAN COMMERCIALS"
        description="Dedicated to fresh everyday produce, culinary spices, and value-added dried food ingredients for retail and commercial buyers."
        breadcrumbLabel="About"
      />
      <AboutAndWhySection />
      <SupplyEnquirySection />
    </>
  );
}
