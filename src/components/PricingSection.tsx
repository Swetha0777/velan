"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRightIcon, CheckCircleIcon } from "./Icons";

interface SupplyPlan {
  id: string;
  name: string;
  subtitle: string;
  monthlyLabel: string;
  contractLabel: string;
  badge?: string;
  highlighted?: boolean;
  ctaLabel: string;
  topic: string;
  features: string[];
}

const SUPPLY_PLANS: SupplyPlan[] = [
  {
    id: "retail",
    name: "Retail & Household",
    subtitle: "Everyday fresh produce and kitchen packs",
    monthlyLabel: "Walk-in / On-Demand",
    contractLabel: "Weekly Basket",
    ctaLabel: "Enquire Retail Pack",
    topic: "Retail & Household Supply",
    features: [
      "Daily fresh vegetables, greens & seasonal fruits",
      "250g & 500g dried powder retail pouches",
      "Sorted and clean-handled produce",
      "Direct WhatsApp availability check",
    ],
  },
  {
    id: "horeca",
    name: "Kitchen & HoReCa",
    subtitle: "Restaurants, caterers & cloud kitchens",
    monthlyLabel: "Scheduled Dispatch",
    contractLabel: "Priority Contract (-15%)",
    badge: "Most Popular",
    highlighted: true,
    ctaLabel: "Start Kitchen Plan",
    topic: "Kitchen & HoReCa Supply Plan",
    features: [
      "Consistent daily or alternate-day fresh produce",
      "Bulk 1kg–5kg Onion Flakes & Dry Powders",
      "Dedicated morning sorting & crate packing",
      "Flexible multi-category basket enquiries",
      "Priority WhatsApp order confirmation",
    ],
  },
  {
    id: "wholesale",
    name: "Wholesale & Trade",
    subtitle: "Food manufacturers, spice blenders & inter-state buyers",
    monthlyLabel: "Custom Bulk Quote",
    contractLabel: "Annual Rate Lock",
    ctaLabel: "Request Trade Quote",
    topic: "Wholesale & Trade Supply",
    features: [
      "Commercial-grade Onion Flakes, Tomato & Drumstick Powders",
      "Custom sack & bulk carton packaging options",
      "Inter-state dispatch coordination",
      "Sample pack & specification sheet on request",
      "Direct account manager communication",
    ],
  },
];

export function PricingSection() {
  const [isContract, setIsContract] = useState(true);

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Toggle Header */}
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5EAE6] bg-white p-1.5 shadow-xs">
            <button
              type="button"
              onClick={() => setIsContract(false)}
              className={`min-h-[40px] rounded-full px-5 py-2 text-xs font-bold transition-colors sm:text-sm ${
                !isContract
                  ? "bg-brand-500 text-white shadow-xs"
                  : "text-ink-600 hover:text-ink-900"
              }`}
            >
              On-Demand Supply
            </button>
            <button
              type="button"
              onClick={() => setIsContract(true)}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-full px-5 py-2 text-xs font-bold transition-colors sm:text-sm ${
                isContract
                  ? "bg-brand-500 text-white shadow-xs"
                  : "text-ink-600 hover:text-ink-900"
              }`}
            >
              Scheduled Contract
              <span className="rounded-full bg-sun-400 px-2 py-0.5 text-[10px] font-extrabold text-ink-900">
                Priority
              </span>
            </button>
          </div>
          <p className="mt-3 text-xs text-ink-600">
            All plans are enquiry-based — no upfront payment required.
          </p>
        </div>

        {/* 3-Column Tier Grid */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {SUPPLY_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col rounded-[1.5rem] bg-white p-6 transition-all duration-300 hover:-translate-y-1 sm:p-8 ${
                plan.highlighted
                  ? "border-2 border-brand-500 shadow-[0_12px_40px_rgb(61_174_73_/_0.14)]"
                  : "border border-[#E5EAE6] shadow-[0_4px_20px_rgb(20_40_25_/_0.06)]"
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3.5 right-6 rounded-full bg-sun-400 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-ink-900 shadow-xs">
                  {plan.badge}
                </span>
              )}

              <div>
                <h2 className="text-xl font-extrabold text-ink-900">
                  {plan.name}
                </h2>
                <p className="mt-1 text-sm text-ink-600">{plan.subtitle}</p>
              </div>

              <div className="mt-6 rounded-2xl bg-page p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink-400">
                  Supply Mode
                </p>
                <p className="mt-1 text-lg font-extrabold text-brand-700">
                  {isContract ? plan.contractLabel : plan.monthlyLabel}
                </p>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-ink-600"
                  >
                    <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-4 border-t border-page">
                <Link
                  href={`/contact?topic=${encodeURIComponent(plan.topic)}`}
                  className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-colors ${
                    plan.highlighted
                      ? "bg-brand-500 text-white shadow-sm hover:bg-brand-600"
                      : "border border-brand-500/30 bg-brand-50 text-brand-700 hover:bg-brand-500 hover:text-white"
                  }`}
                >
                  {plan.ctaLabel}
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
