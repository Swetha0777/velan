"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRightIcon, CheckCircleIcon, LeafIcon } from "./Icons";

export function AuthCard() {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatusMessage(
      mode === "signin"
        ? "Signed in to Buyer Portal preview. Redirecting to dashboard..."
        : "Buyer account preview ready. Redirecting to dashboard..."
    );
    setTimeout(() => {
      router.push("/dashboard");
    }, 650);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="grid overflow-hidden rounded-[2rem] border border-[#E5EAE6] bg-white shadow-[0_12px_40px_rgb(20_40_25_/_0.08)] lg:grid-cols-12">
        {/* Left Brand Panel */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 p-8 text-white sm:p-10 lg:col-span-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -left-12 h-56 w-56 rounded-full bg-sun-400/20 blur-2xl"
          />

          <div className="relative">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand-700 shadow-xs">
                <LeafIcon className="h-5 w-5" />
              </span>
              <span className="text-base font-extrabold tracking-tight">
                VELAN COMMERCIALS
              </span>
            </Link>

            <span className="mt-8 inline-block rounded-full bg-sun-400 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-ink-900">
              Buyer Portal
            </span>

            <h1 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">
              Manage your supply enquiries in one place.
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-brand-50">
              Access your saved enquiry basket, track monthly produce &amp; dry
              powder demand, and request priority dispatch.
            </p>
          </div>

          <div className="relative mt-8 space-y-3 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-xs">
            <div className="flex items-center gap-2.5 text-xs font-semibold">
              <CheckCircleIcon className="h-4 w-4 shrink-0 text-sun-400" />
              <span>Instant WhatsApp enquiry forwarding</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-semibold">
              <CheckCircleIcon className="h-4 w-4 shrink-0 text-sun-400" />
              <span>Retail, HoReCa &amp; wholesale bulk tiers</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-semibold">
              <CheckCircleIcon className="h-4 w-4 shrink-0 text-sun-400" />
              <span>Fresh produce &amp; dehydrated powder lines</span>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="p-6 sm:p-10 lg:col-span-7 lg:p-12">
          {/* Mode Tabs */}
          <div className="inline-flex rounded-full border border-[#E5EAE6] bg-page p-1">
            <button
              type="button"
              onClick={() => {
                setMode("signin");
                setStatusMessage(null);
              }}
              className={`min-h-[40px] rounded-full px-5 py-2 text-xs font-bold transition-colors ${
                mode === "signin"
                  ? "bg-white text-ink-900 shadow-xs"
                  : "text-ink-600 hover:text-ink-900"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setStatusMessage(null);
              }}
              className={`min-h-[40px] rounded-full px-5 py-2 text-xs font-bold transition-colors ${
                mode === "signup"
                  ? "bg-white text-ink-900 shadow-xs"
                  : "text-ink-600 hover:text-ink-900"
              }`}
            >
              Create Account
            </button>
          </div>

          <h2 className="mt-6 text-2xl font-extrabold text-ink-900">
            {mode === "signin"
              ? "Welcome back to Velan Portal"
              : "Register as a Trade or Retail Buyer"}
          </h2>
          <p className="mt-1.5 text-sm text-ink-600">
            {mode === "signin"
              ? "Enter your email to open your Buyer Dashboard."
              : "Set up your buyer profile for faster supply enquiries."}
          </p>

          {statusMessage && (
            <div className="mt-5 rounded-2xl border border-brand-100 bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-700">
              {statusMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === "signup" && (
              <div>
                <label
                  htmlFor="auth-business"
                  className="block text-xs font-bold uppercase tracking-wider text-ink-600"
                >
                  Name / Business Name
                </label>
                <input
                  id="auth-business"
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g., Sri Murugan Foods"
                  className="mt-1.5 h-12 w-full rounded-2xl border border-[#E5EAE6] bg-page px-4 text-sm text-ink-900 placeholder:text-ink-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="block text-xs font-bold uppercase tracking-wider text-ink-600"
              >
                Email Address
              </label>
              <input
                id="auth-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="buyer@company.com"
                className="mt-1.5 h-12 w-full rounded-2xl border border-[#E5EAE6] bg-page px-4 text-sm text-ink-900 placeholder:text-ink-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              />
            </div>

            <div>
              <label
                htmlFor="auth-password"
                className="block text-xs font-bold uppercase tracking-wider text-ink-600"
              >
                Password
              </label>
              <input
                id="auth-password"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1.5 h-12 w-full rounded-2xl border border-[#E5EAE6] bg-page px-4 text-sm text-ink-900 placeholder:text-ink-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              />
            </div>

            <button
              type="submit"
              className="mt-2 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-600"
            >
              {mode === "signin" ? "Sign In to Portal" : "Create Buyer Account"}
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between border-t border-page pt-5 text-xs text-ink-600">
            <span>Just browsing?</span>
            <Link
              href="/dashboard"
              className="font-bold text-brand-700 hover:underline"
            >
              Open Dashboard Preview →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
