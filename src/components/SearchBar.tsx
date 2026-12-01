"use client";

import React from "react";
import { CloseIcon, SearchIcon } from "./Icons";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({
  value,
  onChange,
  placeholder = "Search vegetables, spices, onion flakes...",
}: SearchBarProps) {
  return (
    <div className="relative flex w-full items-center">
      <SearchIcon className="pointer-events-none absolute left-4 h-5 w-5 text-ink-400" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search products"
        className="h-12 w-full rounded-full border border-[#E5EAE6] bg-white pl-12 pr-11 text-sm text-ink-900 placeholder:text-ink-400 shadow-[0_2px_12px_rgb(20_40_25_/_0.04)] transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-3 inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-400 hover:bg-page hover:text-ink-900"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
