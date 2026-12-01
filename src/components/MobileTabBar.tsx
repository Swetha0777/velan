"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  GridIcon,
  HomeIcon,
  ImageIcon,
  InfoIcon,
  MessageIcon,
} from "./Icons";

const TAB_ITEMS = [
  { label: "Home", href: "/", Icon: HomeIcon },
  { label: "Products", href: "/products", Icon: GridIcon },
  { label: "Gallery", href: "/gallery", Icon: ImageIcon },
  { label: "About", href: "/about", Icon: InfoIcon },
  { label: "Contact", href: "/contact", Icon: MessageIcon },
];

export function MobileTabBar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#E5EAE6] bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgb(20_40_25_/_0.06)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-5 px-1 py-1.5">
        {TAB_ITEMS.map(({ label, href, Icon }) => {
          const active = isActive(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                active
                  ? "text-brand-700"
                  : "text-ink-400 hover:text-ink-900"
              }`}
            >
              <span
                className={`flex h-7 w-10 items-center justify-center rounded-full transition-colors ${
                  active ? "bg-brand-50 text-brand-600" : ""
                }`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
