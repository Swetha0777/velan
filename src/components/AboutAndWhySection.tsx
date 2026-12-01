import React from "react";
import Link from "next/link";
import { CATEGORIES, WHY_CHOOSE_ITEMS } from "@/data/catalog";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  LeafIcon,
  PackageIcon,
} from "./Icons";
import { PrototypeImage } from "./PrototypeImage";

interface AboutAndWhySectionProps {
  compact?: boolean;
}

export function AboutAndWhySection({
  compact = false,
}: AboutAndWhySectionProps) {
  return (
    <section className="py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* About Card */}
        <div className="grid items-center gap-8 rounded-[1.5rem] border border-[#E5EAE6] bg-white p-5 shadow-[0_4px_20px_rgb(20_40_25_/_0.06)] sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-brand-50">
              <PrototypeImage
                src="https://images.unsplash.com/photo-1663753489332-626c2786e1a0?auto=format&fit=crop&w=1000&q=80"
                alt="Fresh produce and supermarket vegetable and fruit display"
                fallbackLabel="VELAN COMMERCIALS Store & Supply"
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-brand-700">
              <LeafIcon className="h-3.5 w-3.5" />
              <span>About Us</span>
            </div>

            <h2 className="mt-3 text-xl font-bold tracking-tight text-ink-900 sm:text-[32px]">
              About VELAN COMMERCIALS
            </h2>

            <div className="mt-4 space-y-3 text-sm leading-[1.6] text-ink-600 sm:text-base">
              <p>
                <strong className="font-semibold text-ink-900">
                  VELAN COMMERCIALS
                </strong>{" "}
                is a supermarket and food-products supplier dedicated to offering
                essential fresh produce alongside dried and processed culinary
                ingredients.
              </p>
              {!compact && (
                <>
                  <p>
                    Our catalogue brings together everyday{" "}
                    <strong className="font-semibold text-ink-900">
                      vegetables, greens, fruits, and spices
                    </strong>
                    , as well as value-added{" "}
                    <strong className="font-semibold text-ink-900">
                      dried &amp; processed food products
                    </strong>{" "}
                    including Onion Flakes, Tomato Dry Powder, and Drumstick Dry
                    Powder.
                  </p>
                  <p>
                    This website serves as a clear product showcase so local
                    customers and buyers from other areas or states can browse
                    what we offer and connect with us directly for product and
                    supply enquiries.
                  </p>
                </>
              )}
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-2xl bg-brand-50 p-4">
                <PackageIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
                <div>
                  <p className="text-sm font-bold text-ink-900">
                    {CATEGORIES.length} Core Categories
                  </p>
                  <p className="mt-0.5 text-xs text-ink-600">
                    Fresh produce, spices, and dried &amp; processed powders.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl bg-sun-100 p-4">
                <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
                <div>
                  <p className="text-sm font-bold text-ink-900">
                    Enquiry-Focused Showcase
                  </p>
                  <p className="mt-0.5 text-xs text-ink-600">
                    Direct conversations for retail and supply requirements.
                  </p>
                </div>
              </div>
            </div>

            {compact && (
              <div className="mt-6">
                <Link
                  href="/about"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600"
                >
                  Read Our Story
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Why Choose Us */}
        {!compact && (
          <div className="mt-14">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-700">
                Why Choose Us
              </p>
              <h2 className="mt-2 text-xl font-bold tracking-tight text-ink-900 sm:text-[32px]">
                A Practical Approach to Food Supply
              </h2>
              <p className="mt-2.5 text-sm text-ink-600 sm:text-base">
                Focused on clear product presentation, variety across fresh and
                dried items, and responsive enquiry support.
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_CHOOSE_ITEMS.map((item, idx) => (
                <div
                  key={item.id}
                  className="flex flex-col rounded-2xl border border-[#E5EAE6] bg-white p-6 shadow-[0_4px_20px_rgb(20_40_25_/_0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-brand-500"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sun-400 text-xs font-extrabold text-ink-900">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 text-base font-bold text-ink-900 sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
