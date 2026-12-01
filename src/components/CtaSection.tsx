import React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "./Icons";

export function CtaSection() {
  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[1.5rem] border border-brand-100 bg-gradient-to-r from-brand-50 via-white to-sun-100/60 p-6 shadow-[0_4px_20px_rgb(20_40_25_/_0.06)] sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-700">
              Get in Touch
            </p>
            <h2 className="mt-1.5 text-xl font-bold tracking-tight text-ink-900 sm:text-[32px]">
              Interested in Products from VELAN COMMERCIALS?
            </h2>
            <p className="mt-2 text-sm text-ink-600 sm:text-base">
              Reach out with your questions about vegetables, greens, fruits,
              spices, or our dried &amp; processed food powders.
            </p>
          </div>

          <div className="flex w-full flex-wrap gap-3 lg:w-auto">
            <Link
              href="/products"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full border border-brand-500/30 bg-white px-6 py-3 text-sm font-semibold text-brand-700 transition-colors hover:border-brand-500 hover:bg-brand-50 lg:flex-initial"
            >
              Browse Products
            </Link>
            <Link
              href="/contact?topic=General%20Product%20Enquiry"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-brand-600 lg:flex-initial"
            >
              Contact Us
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
