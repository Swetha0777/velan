import React from "react";
import Link from "next/link";
import { ArrowRightIcon, BuildingIcon, CheckCircleIcon } from "./Icons";

export function SupplyEnquirySection() {
  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 p-6 text-white shadow-[0_12px_36px_rgb(36_124_47_/_0.2)] sm:rounded-[2rem] sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-3xl"
          />

          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-sun-400 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-ink-900">
                <BuildingIcon className="h-3.5 w-3.5" />
                <span>Supply &amp; Business Enquiries</span>
              </div>

              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                Enquiries Open for Buyers Across Areas &amp; States
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-brand-50 sm:text-base">
                Whether you are checking availability for everyday supermarket
                products or exploring commercial supply for dried &amp;
                processed powders like Onion Flakes, Tomato Dry Powder, and
                Drumstick Dry Powder, buyers from different locations are
                welcome to get in touch.
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                <li className="flex items-start gap-2.5 text-sm text-white">
                  <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-sun-400" />
                  <span>Discuss current product availability directly</span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-white">
                  <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-sun-400" />
                  <span>Enquire about fresh produce, spices, and dry powders</span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-white">
                  <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-sun-400" />
                  <span>Share your location and requirement details</span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-white">
                  <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-sun-400" />
                  <span>Suitable for retail and commercial buyer discussions</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/20 bg-white/12 p-6 backdrop-blur-xs sm:p-8">
                <h3 className="text-xl font-bold text-white">
                  Planning a Supply Enquiry?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-50">
                  Share the product categories or dried powders you are
                  interested in along with your area or state so we can review
                  your enquiry.
                </p>
                <div className="mt-6">
                  <Link
                    href="/contact?topic=Business%20%2F%20Supply%20Enquiry"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-brand-700 shadow-sm transition-colors hover:bg-sun-100 hover:text-ink-900"
                  >
                    Start a Business Enquiry
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
