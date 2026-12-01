import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { PricingSection } from "@/components/PricingSection";
import { CtaSection } from "@/components/CtaSection";

export const metadata: Metadata = {
  title: "Supply Plans",
  description:
    "Flexible retail, HoReCa kitchen, and wholesale bulk supply plans from VELAN COMMERCIALS.",
};

export default function PricingPage() {
  return (
    <>
      <PageHeader
        badge="Supply Tiers"
        title="Flexible Supply Plans"
        description="Choose the supply model that fits your household, restaurant kitchen, or commercial food business."
        breadcrumbLabel="Supply Plans"
      />
      <PricingSection />
      <CtaSection />
    </>
  );
}
