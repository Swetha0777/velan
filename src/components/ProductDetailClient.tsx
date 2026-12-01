"use client";

import React from "react";
import Link from "next/link";
import { ProductItem } from "@/data/catalog";
import { useEnquiry } from "@/context/EnquiryContext";
import { ArrowRightIcon, BasketIcon, PlusIcon } from "./Icons";
import { QuantityStepper } from "./QuantityStepper";

interface ProductDetailClientProps {
  product: ProductItem;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const { getItemQty, addItem, updateQty, setDrawerOpen } = useEnquiry();
  const qty = getItemQty(product.id);

  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      {qty > 0 ? (
        <div className="flex flex-wrap items-center gap-3">
          <QuantityStepper
            qty={qty}
            size="md"
            onDecrement={() => updateQty(product.id, qty - 1)}
            onIncrement={() => updateQty(product.id, qty + 1)}
          />
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-brand-50 px-5 py-3 text-sm font-bold text-brand-700 hover:bg-brand-100"
          >
            <BasketIcon className="h-4 w-4" />
            View Basket
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => addItem(product.id, 1)}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-brand-500 px-7 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          <PlusIcon className="h-4 w-4" />
          Add to Enquiry
        </button>
      )}

      <Link
        href={`/contact?topic=${encodeURIComponent(product.name)}`}
        className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-brand-500/30 bg-white px-6 py-3 text-sm font-bold text-brand-700 transition-colors hover:border-brand-500 hover:bg-brand-50"
      >
        Enquire Directly
        <ArrowRightIcon className="h-4 w-4" />
      </Link>
    </div>
  );
}
