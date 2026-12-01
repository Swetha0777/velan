"use client";

import React from "react";
import Link from "next/link";
import { FEATURED_PRODUCTS } from "@/data/catalog";
import { ArrowRightIcon } from "./Icons";
import { ProductCard } from "./ProductCard";

export function FeaturedProductsSection() {
  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-700">
              Featured Showcase
            </p>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-ink-900 sm:text-[32px]">
              Popular Produce &amp; Dry Powders
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-brand-700 hover:text-brand-600"
          >
            All Products
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
          {FEATURED_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
