import React, { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact & Enquiries",
  description:
    "Send a product or commercial supply enquiry to VELAN COMMERCIALS. Review your selected enquiry basket items and reach out directly.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        badge="Direct Enquiries"
        title="Contact VELAN COMMERCIALS"
        description="Review your selected products and send a retail or commercial supply enquiry."
        breadcrumbLabel="Contact"
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-ink-600">
            Loading enquiry form...
          </div>
        }
      >
        <ContactSection />
      </Suspense>
    </>
  );
}
