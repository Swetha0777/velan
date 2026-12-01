"use client";

import React, { useState } from "react";
import { GALLERY_ITEMS } from "@/data/catalog";
import { Lightbox } from "./Lightbox";
import { PrototypeImage } from "./PrototypeImage";

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid auto-rows-[190px] grid-cols-2 gap-3.5 sm:auto-rows-[220px] sm:gap-4 md:grid-cols-4">
          {GALLERY_ITEMS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`group relative overflow-hidden rounded-2xl border border-[#E5EAE6] bg-brand-50 text-left shadow-[0_4px_20px_rgb(20_40_25_/_0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                item.spanClass ?? ""
              }`}
            >
              <PrototypeImage
                src={item.imageUrl}
                alt={item.imageAlt}
                fallbackLabel={item.title}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink-900/75 via-ink-900/10 to-transparent"
              />
              <div className="absolute bottom-0 left-0 right-0 p-3.5 text-white sm:p-4">
                <span className="inline-block rounded-full bg-sun-400 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-ink-900">
                  {item.category}
                </span>
                <p className="mt-1.5 text-sm font-bold sm:text-base">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Lightbox
        items={GALLERY_ITEMS}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </section>
  );
}
