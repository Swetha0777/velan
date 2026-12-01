"use client";

import React, { useEffect } from "react";
import { GalleryItem } from "@/data/catalog";
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from "./Icons";
import { PrototypeImage } from "./PrototypeImage";

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight")
        onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === "ArrowLeft")
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null || !items[activeIndex]) return null;

  const current = items[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/85 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-ink-900 shadow-md hover:bg-brand-50"
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        <div className="relative aspect-[16/10] w-full bg-brand-50">
          <PrototypeImage
            src={current.imageUrl}
            alt={current.imageAlt}
            fallbackLabel={current.title}
            className="object-cover"
            sizes="100vw"
            priority
          />
        </div>

        <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
              {current.category}
            </p>
            <h3 className="text-base font-bold text-ink-900 sm:text-lg">
              {current.title}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                onChangeIndex((activeIndex - 1 + items.length) % items.length)
              }
              aria-label="Previous image"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5EAE6] bg-page text-ink-900 hover:border-brand-500 hover:bg-brand-50"
            >
              <ArrowLeftIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
              aria-label="Next image"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5EAE6] bg-page text-ink-900 hover:border-brand-500 hover:bg-brand-50"
            >
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
