"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PRODUCTS } from "@/data/catalog";
import { useEnquiry } from "@/context/EnquiryContext";
import {
  ArrowRightIcon,
  BasketIcon,
  BuildingIcon,
  ClockIcon,
  GridIcon,
  HomeIcon,
  LeafIcon,
  MessageIcon,
  PackageIcon,
} from "./Icons";
import { SupplyCharts } from "./SupplyCharts";

type TabId = "overview" | "basket" | "catalog";

export function DashboardView() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const { detailedItems, totalCount } = useEnquiry();

  const sidebarItems: { id: TabId; label: string; Icon: typeof HomeIcon }[] = [
    { id: "overview", label: "Overview", Icon: HomeIcon },
    { id: "basket", label: `Enquiry Basket (${totalCount})`, Icon: BasketIcon },
    { id: "catalog", label: "Product Lines", Icon: GridIcon },
  ];

  const kpis = [
    {
      label: "Basket Items",
      value: String(totalCount),
      badge: totalCount > 0 ? "Ready" : "Empty",
      Icon: BasketIcon,
    },
    {
      label: "Active Catalogue",
      value: `${PRODUCTS.length} Items`,
      badge: "5 Lines",
      Icon: PackageIcon,
    },
    {
      label: "Dispatch SLA",
      value: "< 24 hrs",
      badge: "Priority",
      Icon: ClockIcon,
    },
    {
      label: "Fulfillment Rate",
      value: "98.4%",
      badge: "+2.1%",
      Icon: BuildingIcon,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3">
          <div className="sticky top-24 rounded-[1.5rem] border border-[#E5EAE6] bg-white p-4 shadow-[0_4px_20px_rgb(20_40_25_/_0.06)]">
            <div className="flex items-center gap-3 rounded-2xl bg-brand-50 p-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-white">
                <LeafIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-extrabold text-ink-900">
                  Buyer Portal
                </p>
                <p className="text-[11px] font-semibold text-brand-700">
                  VELAN COMMERCIALS
                </p>
              </div>
            </div>

            <nav aria-label="Dashboard navigation" className="mt-4 space-y-1">
              {sidebarItems.map(({ id, label, Icon }) => {
                const active = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveTab(id)}
                    className={`flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-bold transition-colors ${
                      active
                        ? "bg-brand-500 text-white shadow-xs"
                        : "text-ink-600 hover:bg-page hover:text-ink-900"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-5 border-t border-page pt-4 space-y-1.5">
              <Link
                href="/pricing"
                className="flex min-h-[40px] items-center justify-between rounded-xl px-3 text-xs font-bold text-ink-600 hover:bg-page hover:text-brand-700"
              >
                <span>Supply Plans</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/contact"
                className="flex min-h-[40px] items-center justify-between rounded-xl px-3 text-xs font-bold text-ink-600 hover:bg-page hover:text-brand-700"
              >
                <span>Send WhatsApp Enquiry</span>
                <MessageIcon className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/login"
                className="flex min-h-[40px] items-center justify-between rounded-xl px-3 text-xs font-bold text-ink-600 hover:bg-page hover:text-brand-700"
              >
                <span>Account Sign In</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Dashboard Canvas */}
        <div className="space-y-6 lg:col-span-9">
          {/* Top Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[1.5rem] bg-gradient-to-r from-brand-700 via-brand-600 to-brand-500 p-6 text-white shadow-md">
            <div>
              <span className="rounded-full bg-sun-400 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-ink-900">
                Supply Workspace
              </span>
              <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Buyer &amp; Supply Dashboard
              </h1>
              <p className="mt-1 text-sm text-brand-50">
                Monitor enquiry trends, review your active basket, and manage
                product lines.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-brand-700 shadow-xs hover:bg-sun-100 hover:text-ink-900"
            >
              Submit Enquiry
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          {/* KPI Strip */}
          <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
            {kpis.map(({ label, value, badge, Icon }) => (
              <div
                key={label}
                className="rounded-2xl border border-[#E5EAE6] bg-white p-4 shadow-[0_4px_20px_rgb(20_40_25_/_0.06)] sm:p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="rounded-full bg-sun-100 px-2.5 py-0.5 text-[10px] font-extrabold text-ink-900">
                    {badge}
                  </span>
                </div>
                <p className="mt-3 text-xs font-semibold text-ink-400">
                  {label}
                </p>
                <p className="mt-0.5 text-xl font-extrabold text-ink-900">
                  {value}
                </p>
              </div>
            ))}
          </div>

          {activeTab === "overview" && <SupplyCharts />}

          {/* Active Basket / Catalog Table */}
          <div className="rounded-[1.25rem] border border-[#E5EAE6] bg-white p-5 shadow-[0_4px_20px_rgb(20_40_25_/_0.06)] sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold text-ink-900">
                  {activeTab === "catalog"
                    ? "All Available Product Lines"
                    : "Your Active Enquiry Basket"}
                </h2>
                <p className="text-xs text-ink-600">
                  {activeTab === "catalog"
                    ? "Fresh produce and dried powders ready for enquiry."
                    : "Items queued from the catalogue for WhatsApp submission."}
                </p>
              </div>
              <Link
                href="/products"
                className="text-xs font-bold text-brand-700 hover:underline"
              >
                Browse Catalogue →
              </Link>
            </div>

            {activeTab !== "catalog" && detailedItems.length === 0 ? (
              <div className="mt-5 rounded-2xl bg-page p-6 text-center">
                <p className="text-sm font-semibold text-ink-900">
                  No items in your enquiry basket yet.
                </p>
                <Link
                  href="/products"
                  className="mt-3 inline-flex min-h-[40px] items-center gap-2 rounded-full bg-brand-500 px-5 py-2 text-xs font-bold text-white hover:bg-brand-600"
                >
                  Add Products
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-page text-[11px] font-bold uppercase tracking-wider text-ink-400">
                      <th className="py-2.5 pr-4">Product</th>
                      <th className="py-2.5 pr-4">Category</th>
                      <th className="py-2.5 pr-4">Pack / Unit</th>
                      <th className="py-2.5 text-right">
                        {activeTab === "catalog" ? "Action" : "Qty"}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-page">
                    {(activeTab === "catalog"
                      ? PRODUCTS.map((product) => ({ product, qty: 1 }))
                      : detailedItems
                    ).map(({ product, qty }) => (
                      <tr key={product.id} className="hover:bg-page/60">
                        <td className="py-3 pr-4 font-bold text-ink-900">
                          <Link
                            href={`/products/${product.slug}`}
                            className="hover:text-brand-700"
                          >
                            {product.name}
                          </Link>
                        </td>
                        <td className="py-3 pr-4 text-xs text-ink-600">
                          {product.category}
                        </td>
                        <td className="py-3 pr-4 text-xs text-ink-400">
                          {product.unit}
                        </td>
                        <td className="py-3 text-right font-bold text-brand-700">
                          {activeTab === "catalog" ? (
                            <Link
                              href={`/contact?topic=${encodeURIComponent(
                                product.name
                              )}`}
                              className="text-xs hover:underline"
                            >
                              Enquire
                            </Link>
                          ) : (
                            `x${qty}`
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
