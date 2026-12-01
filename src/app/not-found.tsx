import React from "react";
import Link from "next/link";
import { ArrowRightIcon, LeafIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-600">
        <LeafIcon className="h-8 w-8" />
      </div>
      <span className="mt-4 rounded-full bg-sun-100 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-ink-900">
        404 — Page Not Found
      </span>
      <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-2 text-sm text-ink-600 sm:text-base">
        The page or product you are looking for may have moved. Browse our
        fresh produce and dried powders or head back home.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-bold text-white hover:bg-brand-600"
        >
          Back to Home
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
        <Link
          href="/products"
          className="inline-flex min-h-[44px] items-center rounded-full border border-brand-500/30 bg-white px-6 py-3 text-sm font-bold text-brand-700 hover:bg-brand-50"
        >
          View Products
        </Link>
      </div>
    </div>
  );
}
