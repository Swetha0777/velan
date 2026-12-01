"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { useEnquiry } from "@/context/EnquiryContext";
import {
  ArrowRightIcon,
  BasketIcon,
  CheckCircleIcon,
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  TrashIcon,
} from "./Icons";
import { PrototypeImage } from "./PrototypeImage";
import { QuantityStepper } from "./QuantityStepper";

const ENQUIRY_OPTIONS = [
  "General Product Enquiry",
  "Business / Supply Enquiry",
  ...PRODUCTS.map((p) => p.name),
  ...CATEGORIES.map((c) => c.name),
];

export function ContactSection() {
  const searchParams = useSearchParams();
  const topicParam = searchParams.get("topic");
  const { detailedItems, totalCount, updateQty, removeItem, clearItems } =
    useEnquiry();

  const [userTopic, setUserTopic] = useState<string | null>(null);
  const selectedTopic = userTopic ?? topicParam ?? "General Product Enquiry";
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [phoneOrEmail, setPhoneOrEmail] = useState("");
  const [message, setMessage] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: selectedTopic,
          name,
          location,
          phoneOrEmail,
          message,
          companyWebsite,
          basketItems: detailedItems.map(({ product, qty }) => ({
            name: product.name,
            qty,
          })),
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setErrorMessage(
          data.error || "Could not send your enquiry. Please try again."
        );
        return;
      }

      clearItems();
      setSubmitted(true);
    } catch {
      setErrorMessage(
        "Network error while sending your enquiry. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setName("");
    setLocation("");
    setPhoneOrEmail("");
    setMessage("");
    setCompanyWebsite("");
    setErrorMessage(null);
    setSubmitted(false);
  };

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Enquiry Basket Summary + Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            {/* Enquiry Basket Summary */}
            <div className="rounded-[1.25rem] border border-[#E5EAE6] bg-white p-5 shadow-[0_4px_20px_rgb(20_40_25_/_0.06)] sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                    <BasketIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-base font-bold text-ink-900">
                      Selected Products
                    </h2>
                    <p className="text-xs text-ink-400">
                      {totalCount} {totalCount === 1 ? "item" : "items"} in your
                      enquiry
                    </p>
                  </div>
                </div>
                {detailedItems.length > 0 && (
                  <button
                    type="button"
                    onClick={clearItems}
                    className="text-xs font-semibold text-ink-400 hover:text-red-600"
                  >
                    Clear all
                  </button>
                )}
              </div>

              {detailedItems.length === 0 ? (
                <div className="mt-4 rounded-2xl bg-page p-4 text-center">
                  <p className="text-xs text-ink-600">
                    No products added to your basket yet. You can still send a
                    general enquiry, or add items from our catalogue.
                  </p>
                  <Link
                    href="/products"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-brand-700 hover:underline"
                  >
                    Browse Products
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <ul className="mt-4 space-y-2.5">
                  {detailedItems.map(({ product, qty }) => (
                    <li
                      key={product.id}
                      className="flex items-center gap-3 rounded-2xl bg-page p-2.5"
                    >
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-brand-50">
                        <PrototypeImage
                          src={product.imageUrl}
                          alt={product.imageAlt}
                          fallbackLabel={product.name}
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-bold text-ink-900 sm:text-sm">
                          {product.name}
                        </p>
                        <p className="text-[11px] text-ink-400">
                          {product.unit}
                        </p>
                      </div>
                      <QuantityStepper
                        qty={qty}
                        onDecrement={() => updateQty(product.id, qty - 1)}
                        onIncrement={() => updateQty(product.id, qty + 1)}
                      />
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-400 hover:bg-white hover:text-red-600"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Placeholder Contact Details */}
            <div className="rounded-[1.25rem] border border-[#E5EAE6] bg-white p-5 shadow-[0_4px_20px_rgb(20_40_25_/_0.06)] sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-bold text-ink-900">
                  Business Contact Details
                </h2>
                <span className="rounded-full bg-sun-100 px-2.5 py-1 text-[11px] font-bold text-ink-900">
                  Placeholders
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-600">
                Official store address, phone, WhatsApp, and email details will
                be updated here once finalized.
              </p>

              <dl className="mt-5 space-y-4">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                    <MapPinIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-ink-400">
                      Business Address
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-ink-900">
                      [Business Address Placeholder — To be updated]
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                    <PhoneIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-ink-400">
                      Phone / WhatsApp
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-ink-900">
                      [Phone Number Placeholder — To be updated]
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                    <MailIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-ink-400">
                      Email Address
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-ink-900">
                      [Email Address Placeholder — To be updated]
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                    <ClockIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-ink-400">
                      Business Hours
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-ink-900">
                      [Store / Enquiry Hours Placeholder]
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Column: Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[1.5rem] border border-[#E5EAE6] bg-white p-6 shadow-[0_4px_20px_rgb(20_40_25_/_0.06)] sm:p-8">
              <h2 className="text-xl font-bold text-ink-900 sm:text-2xl">
                Send an Enquiry
              </h2>
              <p className="mt-1.5 text-sm text-ink-600">
                Fill in your details below. Any products in your Enquiry Basket
                will be included automatically.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-2xl border border-brand-100 bg-brand-50 p-6 text-center sm:p-8">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-500 text-white">
                    <CheckCircleIcon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-ink-900">
                    Enquiry Draft Ready
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">
                    Thank you{name ? `, ${name}` : ""}. Your enquiry for{" "}
                    <strong className="text-brand-700">{selectedTopic}</strong>
                    {totalCount > 0
                      ? ` (${totalCount} basket ${
                          totalCount === 1 ? "item" : "items"
                        })`
                      : ""}{" "}
                    has been prepared.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-600"
                  >
                    Draft Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  {/* Honeypot field for bot protection */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="company-website">Company Website</label>
                    <input
                      id="company-website"
                      name="companyWebsite"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={companyWebsite}
                      onChange={(e) => setCompanyWebsite(e.target.value)}
                    />
                  </div>

                  {errorMessage && (
                    <div
                      role="alert"
                      className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
                    >
                      {errorMessage}
                    </div>
                  )}
                  <div>
                    <label
                      htmlFor="enquiry-topic"
                      className="block text-xs font-bold uppercase tracking-wider text-ink-600"
                    >
                      Enquiry Topic
                    </label>
                    <select
                      id="enquiry-topic"
                      value={selectedTopic}
                      onChange={(e) => setUserTopic(e.target.value)}
                      className="mt-1.5 h-12 w-full rounded-2xl border border-[#E5EAE6] bg-page px-4 text-sm font-medium text-ink-900 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                    >
                      {!ENQUIRY_OPTIONS.includes(selectedTopic) && (
                        <option value={selectedTopic}>{selectedTopic}</option>
                      )}
                      {ENQUIRY_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-xs font-bold uppercase tracking-wider text-ink-600"
                      >
                        Your Name
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        className="mt-1.5 h-12 w-full rounded-2xl border border-[#E5EAE6] bg-page px-4 text-sm text-ink-900 placeholder:text-ink-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-location"
                        className="block text-xs font-bold uppercase tracking-wider text-ink-600"
                      >
                        City / State
                      </label>
                      <input
                        id="enquiry-location"
                        type="text"
                        required
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g., Chennai, Tamil Nadu"
                        className="mt-1.5 h-12 w-full rounded-2xl border border-[#E5EAE6] bg-page px-4 text-sm text-ink-900 placeholder:text-ink-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-contact"
                      className="block text-xs font-bold uppercase tracking-wider text-ink-600"
                    >
                      Phone or Email
                    </label>
                    <input
                      id="enquiry-contact"
                      type="text"
                      required
                      value={phoneOrEmail}
                      onChange={(e) => setPhoneOrEmail(e.target.value)}
                      placeholder="How should we reach you?"
                      className="mt-1.5 h-12 w-full rounded-2xl border border-[#E5EAE6] bg-page px-4 text-sm text-ink-900 placeholder:text-ink-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-xs font-bold uppercase tracking-wider text-ink-600"
                    >
                      Requirement Details
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share quantity, pack size, or product questions..."
                      className="mt-1.5 w-full rounded-2xl border border-[#E5EAE6] bg-page p-4 text-sm text-ink-900 placeholder:text-ink-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                  >
                    {isSubmitting ? "Sending Enquiry..." : "Send Enquiry"}
                    <ArrowRightIcon className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
