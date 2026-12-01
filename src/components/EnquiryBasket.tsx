"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useEnquiry } from "@/context/EnquiryContext";
import { ArrowRightIcon, BasketIcon, CloseIcon, TrashIcon } from "./Icons";
import { PrototypeImage } from "./PrototypeImage";
import { QuantityStepper } from "./QuantityStepper";

export function EnquiryBasket() {
  const {
    detailedItems,
    totalCount,
    isDrawerOpen,
    setDrawerOpen,
    updateQty,
    removeItem,
    clearItems,
  } = useEnquiry();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDrawerOpen, setDrawerOpen]);

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-ink-900/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Enquiry Basket"
      onClick={() => setDrawerOpen(false)}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5EAE6] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
              <BasketIcon className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-base font-bold text-ink-900">
                Enquiry Basket
              </h2>
              <p className="text-xs text-ink-400">
                {totalCount} {totalCount === 1 ? "item" : "items"} selected
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close enquiry basket"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5EAE6] text-ink-600 hover:bg-page hover:text-ink-900"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {detailedItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                <BasketIcon className="h-8 w-8" />
              </div>
              <p className="mt-4 text-base font-bold text-ink-900">
                Your enquiry basket is empty
              </p>
              <p className="mt-1.5 max-w-xs text-sm text-ink-600">
                Tap the + button on any product to add it here, then send a
                combined supply enquiry.
              </p>
              <Link
                href="/products"
                onClick={() => setDrawerOpen(false)}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-600"
              >
                Browse Products
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {detailedItems.map(({ product, qty }) => (
                <li
                  key={product.id}
                  className="flex items-center gap-3 rounded-2xl border border-[#E5EAE6] bg-page p-3"
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-brand-50">
                    <PrototypeImage
                      src={product.imageUrl}
                      alt={product.imageAlt}
                      fallbackLabel={product.name}
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/products/${product.slug}`}
                      onClick={() => setDrawerOpen(false)}
                      className="block truncate text-sm font-bold text-ink-900 hover:text-brand-700"
                    >
                      {product.name}
                    </Link>
                    <p className="text-xs text-ink-400">{product.unit}</p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <QuantityStepper
                        qty={qty}
                        onDecrement={() => updateQty(product.id, qty - 1)}
                        onIncrement={() => updateQty(product.id, qty + 1)}
                      />
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-400 hover:bg-white hover:text-red-600"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {detailedItems.length > 0 && (
          <div className="border-t border-[#E5EAE6] bg-white p-5 space-y-2.5">
            <Link
              href="/contact"
              onClick={() => setDrawerOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-600"
            >
              Send Enquiry ({totalCount}{" "}
              {totalCount === 1 ? "item" : "items"})
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={clearItems}
              className="w-full rounded-full py-2 text-xs font-semibold text-ink-600 hover:text-ink-900"
            >
              Clear Basket
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
