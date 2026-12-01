"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/data/catalog";
import { useEnquiry } from "@/context/EnquiryContext";
import { ArrowRightIcon, BasketIcon, LeafIcon } from "./Icons";

export function Navbar() {
  const pathname = usePathname();
  const { totalCount, setDrawerOpen } = useEnquiry();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full rounded-b-2xl border-b border-[#E5EAE6] bg-white/95 shadow-[0_2px_16px_rgb(20_40_25_/_0.04)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-18 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex min-h-[44px] items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-xl"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-white shadow-xs transition-transform duration-300 group-hover:scale-105">
            <LeafIcon className="h-5 w-5" />
          </span>
          <span className="flex flex-col">
            <span className="text-sm font-extrabold tracking-tight text-ink-900 sm:text-base">
              VELAN COMMERCIALS
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-700">
              Fresh &amp; Food Supplier
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {[
            ...NAV_LINKS,
            { label: "Plans", href: "/pricing" },
            { label: "Portal", href: "/dashboard" },
          ].map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3.5 py-2 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                  active
                    ? "bg-brand-50 text-brand-700"
                    : "text-ink-600 hover:bg-page hover:text-brand-700"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions: Enquiry Basket + Sign In + Enquire CTA */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label={`Open enquiry basket (${totalCount} items)`}
            className="relative inline-flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-full border border-[#E5EAE6] bg-page px-3.5 text-sm font-semibold text-ink-900 transition-colors hover:border-brand-500 hover:bg-brand-50 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <BasketIcon className="h-5 w-5 text-brand-700" />
            <span className="hidden sm:inline">Basket</span>
            {totalCount > 0 && (
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brand-500 px-1.5 text-[11px] font-bold text-white">
                {totalCount}
              </span>
            )}
          </button>

          <Link
            href="/login"
            className="hidden items-center rounded-full border border-[#E5EAE6] bg-white px-4 py-2.5 text-sm font-semibold text-ink-900 transition-colors hover:border-brand-500 hover:text-brand-700 lg:inline-flex"
          >
            Sign In
          </Link>

          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:bg-brand-600 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 md:inline-flex"
          >
            Enquire Now
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
