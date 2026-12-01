import React from "react";
import Link from "next/link";
import { CATEGORIES, NAV_LINKS } from "@/data/catalog";
import { LeafIcon } from "./Icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-600/30 bg-brand-700 text-brand-50 pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand-700 shadow-xs">
                <LeafIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-base font-extrabold tracking-tight text-white">
                  VELAN COMMERCIALS
                </p>
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-brand-100">
                  Supermarket &amp; Food Supplier
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-100/90">
              A product showcase for fresh vegetables, greens, fruits, spices,
              and dried &amp; processed food ingredients including Onion Flakes,
              Tomato Dry Powder, and Drumstick Dry Powder.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-sun-400">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-brand-50/90 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-sun-400">
              Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/products?category=${category.id}`}
                    className="text-brand-50/90 transition-colors hover:text-white"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-sun-400">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-2 text-xs leading-relaxed text-brand-50/90">
              <li>[Business Address Placeholder]</li>
              <li>[Phone Number Placeholder]</li>
              <li>[Email Address Placeholder]</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-brand-100/80 sm:flex-row sm:items-center">
          <p>&copy; {year} VELAN COMMERCIALS. All rights reserved.</p>
          <p>Product Showcase &amp; Business Enquiry Portal</p>
        </div>
      </div>
    </footer>
  );
}
