import React from "react";
import Link from "next/link";
import { CATEGORIES, HERO_IMAGE } from "@/data/catalog";
import { ArrowRightIcon, LeafIcon } from "./Icons";
import { PrototypeImage } from "./PrototypeImage";

export function HeroSection() {
  return (
    <section className="px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 px-5 py-8 text-white shadow-[0_12px_36px_rgb(36_124_47_/_0.22)] sm:rounded-[2rem] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
        {/* Decorative Leaf Shapes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-white/10 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 left-1/3 h-48 w-48 rounded-full bg-sun-400/20 blur-2xl"
        />
        <LeafIcon className="pointer-events-none absolute right-6 top-6 h-12 w-12 rotate-12 text-white/15 sm:h-16 sm:w-16" />
        <LeafIcon className="pointer-events-none absolute bottom-6 left-6 h-10 w-10 -rotate-45 text-sun-400/25" />

        <div className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Copy Column */}
          <div className="animate-fade-up lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-sun-400 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.1em] text-ink-900 shadow-xs">
              <LeafIcon className="h-3.5 w-3.5 text-brand-700" />
              Fresh Produce &amp; Dry Powders
            </span>

            <h1 className="mt-4 text-[28px] font-extrabold leading-[1.2] tracking-tight text-white sm:text-5xl lg:text-[56px]">
              Quality Food Products &amp;{" "}
              <span className="text-sun-400 underline decoration-sun-400/70 decoration-4 underline-offset-4">
                Reliable Supply
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-[1.6] text-brand-50 sm:text-base">
              VELAN COMMERCIALS brings fresh vegetables, leafy greens, seasonal
              fruits, culinary spices, and dehydrated food powders—welcoming
              both retail shoppers and commercial buyers.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-sun-100 hover:text-ink-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Explore Products
                <ArrowRightIcon className="h-4 w-4" />
              </Link>

              <Link
                href="/contact?topic=General%20Product%20Enquiry"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-white/50 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Enquire Now
              </Link>
            </div>

            {/* Quick Category Chips */}
            <div className="mt-7 flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <Link
                  key={category.id}
                  href={`/products?category=${category.id}`}
                  className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-brand-700"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Visual Column */}
          <div className="animate-fade-up-delay-1 lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Floating Top-Right KPI Chip (Fullstory / Dovetail inspired) */}
              <div className="absolute -right-2 -top-3 z-10 hidden rounded-2xl border border-white/40 bg-white/95 px-3.5 py-2.5 text-ink-900 shadow-lg backdrop-blur-xs sm:block">
                <p className="text-[10px] font-bold uppercase tracking-wider text-ink-400">
                  Fresh Dispatch
                </p>
                <div className="mt-0.5 flex items-center gap-2">
                  <span className="text-base font-extrabold text-brand-700">
                    98.4%
                  </span>
                  <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-bold text-brand-700">
                    On-time
                  </span>
                </div>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border-4 border-white/25 bg-brand-50 shadow-2xl">
                <PrototypeImage
                  src={HERO_IMAGE.url}
                  alt={HERO_IMAGE.alt}
                  fallbackLabel="VELAN COMMERCIALS Fresh Produce"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  priority
                />
                <div className="absolute bottom-3 left-3 right-3 rounded-2xl bg-white/95 p-3.5 shadow-md backdrop-blur-xs">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-brand-700">
                        Direct Supply Showcase
                      </p>
                      <p className="text-xs font-bold text-ink-900 sm:text-sm">
                        Fresh Produce &amp; Dehydrated Powders
                      </p>
                    </div>
                    <Link
                      href="/products"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white hover:bg-brand-600"
                      aria-label="Browse all products"
                    >
                      <ArrowRightIcon className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
