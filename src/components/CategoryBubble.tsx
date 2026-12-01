import React from "react";
import Link from "next/link";
import { ProductCategory } from "@/data/catalog";
import { PrototypeImage } from "./PrototypeImage";

interface CategoryBubbleProps {
  category: ProductCategory;
}

export function CategoryBubble({ category }: CategoryBubbleProps) {
  return (
    <Link
      href={`/products?category=${category.id}`}
      className="group flex min-w-[92px] snap-start flex-col items-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-2xl p-1"
    >
      <div
        className={`relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-white ${category.bubbleBg} shadow-[0_4px_16px_rgb(20_40_25_/_0.08)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:border-brand-500 sm:h-24 sm:w-24`}
      >
        <PrototypeImage
          src={category.imageUrl}
          alt={category.imageAlt}
          fallbackLabel={category.name}
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="96px"
        />
      </div>
      <span className="mt-2.5 text-xs font-bold text-ink-900 transition-colors group-hover:text-brand-700 sm:text-sm">
        {category.name}
      </span>
      <span className="text-[11px] font-medium text-ink-400">
        {category.accentLabel}
      </span>
    </Link>
  );
}
