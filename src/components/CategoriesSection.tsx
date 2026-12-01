import React from "react";
import Link from "next/link";
import { CATEGORIES } from "@/data/catalog";
import { CategoryBubble } from "./CategoryBubble";
import { ArrowRightIcon } from "./Icons";

export function CategoriesSection() {
  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-700">
              Our Range
            </p>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-ink-900 sm:text-[32px]">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-brand-700 hover:text-brand-600"
          >
            View All
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        {/* Horizontal scroll on mobile, 5-column grid on desktop */}
        <div className="no-scrollbar mt-6 flex snap-x gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-5 md:gap-6 md:overflow-visible md:pb-0">
          {CATEGORIES.map((category) => (
            <CategoryBubble key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}
