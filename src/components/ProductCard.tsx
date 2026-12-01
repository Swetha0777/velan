"use client";

import React from "react";
import Link from "next/link";
import { ProductItem } from "@/data/catalog";
import { useEnquiry } from "@/context/EnquiryContext";
import { Badge } from "./Badge";
import { PlusIcon, StarIcon } from "./Icons";
import { PrototypeImage } from "./PrototypeImage";
import { QuantityStepper } from "./QuantityStepper";

interface ProductCardProps {
  product: ProductItem;
}

export function ProductCard({ product }: ProductCardProps) {
  const { getItemQty, addItem, updateQty } = useEnquiry();
  const qty = getItemQty(product.id);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5EAE6] bg-white shadow-[0_4px_20px_rgb(20_40_25_/_0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-brand-100 hover:shadow-lg">
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
      >
        <PrototypeImage
          src={product.imageUrl}
          alt={product.imageAlt}
          fallbackLabel={product.name}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        {product.badge && (
          <div className="absolute left-2.5 top-2.5">
            <Badge
              variant={
                product.badge === "Popular" || product.badge === "Value-Added"
                  ? "yellow"
                  : "green"
              }
            >
              {product.badge}
            </Badge>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[11px] font-semibold uppercase tracking-wider text-brand-700">
            {product.category}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-ink-900">
            <StarIcon className="h-3.5 w-3.5 text-sun-400" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="mt-1.5 block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded"
        >
          <h3 className="line-clamp-1 text-base font-semibold text-ink-900 transition-colors group-hover:text-brand-700 sm:text-lg">
            {product.name}
          </h3>
        </Link>

        <p className="mt-0.5 text-xs text-ink-400">{product.unit}</p>

        <p className="mt-2 line-clamp-2 hidden flex-1 text-xs leading-relaxed text-ink-600 sm:block">
          {product.shortDescription}
        </p>

        <div className="mt-3 flex items-center justify-between gap-2 border-t border-page pt-3 sm:mt-4">
          <Link
            href={`/contact?topic=${encodeURIComponent(product.name)}`}
            className="text-xs font-bold text-brand-600 hover:text-brand-700 hover:underline sm:text-sm"
          >
            Ask price
          </Link>

          {qty > 0 ? (
            <QuantityStepper
              qty={qty}
              onDecrement={() => updateQty(product.id, qty - 1)}
              onIncrement={() => updateQty(product.id, qty + 1)}
            />
          ) : (
            <button
              type="button"
              onClick={() => addItem(product.id, 1)}
              aria-label={`Add ${product.name} to enquiry basket`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-500 text-white shadow-xs transition-all duration-200 hover:scale-105 hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:h-10 sm:w-10"
            >
              <PlusIcon className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
