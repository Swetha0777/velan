"use client";

import React from "react";
import { MinusIcon, PlusIcon } from "./Icons";

interface QuantityStepperProps {
  qty: number;
  onDecrement: () => void;
  onIncrement: () => void;
  size?: "sm" | "md";
}

export function QuantityStepper({
  qty,
  onDecrement,
  onIncrement,
  size = "sm",
}: QuantityStepperProps) {
  const btnSize =
    size === "md" ? "h-10 w-10" : "h-8 w-8";

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-brand-100 bg-brand-50 p-0.5">
      <button
        type="button"
        onClick={onDecrement}
        aria-label="Decrease quantity"
        className={`inline-flex ${btnSize} items-center justify-center rounded-full bg-white text-brand-700 shadow-2xs transition-colors hover:bg-brand-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500`}
      >
        <MinusIcon className="h-3.5 w-3.5" />
      </button>
      <span className="min-w-[24px] text-center text-xs font-bold text-ink-900">
        {qty}
      </span>
      <button
        type="button"
        onClick={onIncrement}
        aria-label="Increase quantity"
        className={`inline-flex ${btnSize} items-center justify-center rounded-full bg-brand-500 text-white shadow-2xs transition-colors hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500`}
      >
        <PlusIcon className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
