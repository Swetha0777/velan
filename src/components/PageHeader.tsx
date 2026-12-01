import React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "./Icons";

interface PageHeaderProps {
  title: string;
  description: string;
  breadcrumbLabel: string;
  badge?: string;
}

export function PageHeader({
  title,
  description,
  breadcrumbLabel,
  badge,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 py-10 text-white sm:py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-medium text-brand-100"
        >
          <Link href="/" className="hover:text-white hover:underline">
            Home
          </Link>
          <ArrowRightIcon className="h-3 w-3 opacity-75" />
          <span className="text-white font-semibold">{breadcrumbLabel}</span>
        </nav>

        <div className="mt-4 max-w-2xl">
          {badge && (
            <span className="inline-flex items-center rounded-full bg-sun-100 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-ink-900">
              {badge}
            </span>
          )}
          <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-brand-50 sm:text-base">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
