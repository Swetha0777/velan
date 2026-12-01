import React, { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ProductsCatalog } from "@/components/ProductsCatalog";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse fresh vegetables, leafy greens, fruits, spices, and dried & processed food powders from VELAN COMMERCIALS.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        badge="Product Catalogue"
        title="Fresh Produce & Dried Powders"
        description="Search or filter by category and tap + to add items directly to your enquiry basket."
        breadcrumbLabel="Products"
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-ink-600">
            Loading products...
          </div>
        }
      >
        <ProductsCatalog />
      </Suspense>
    </>
  );
}
