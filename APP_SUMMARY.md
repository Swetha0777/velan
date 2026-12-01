# VELAN COMMERCIALS — Application Summary

## Overview
**VELAN COMMERCIALS** (`velan-commercials`, v0.1.0) is a Next.js single-page product showcase website for a supermarket and food-products supplier. It highlights fresh produce (vegetables, greens, fruits, spices) alongside dried and processed food products (such as onion flakes, tomato dry powder, and drumstick dry powder), and provides an interactive enquiry flow.

## Tech Stack
- **Framework**: Next.js `16.4.6` (App Router)
- **UI Library**: React `19.3.0` / React DOM `19.3.0`
- **Styling**: Tailwind CSS `4.3.3` with `@tailwindcss/turbopack` `4.3.3`
- **Language**: TypeScript (`^5`)
- **Fonts**: `Geist` and `Geist_Mono` via `next/font/google`
- **Linting**: ESLint `^9` with `eslint-config-next` `16.4.6`

## Project Structure
```text
e:\velan-main\velan-main\
├── package.json
├── next.config.ts
├── tsconfig.json
├── eslint.config.mjs
├── public/                     # Static SVG assets (file.svg, globe.svg, next.svg, vercel.svg, window.svg)
└── src/
    ├── app/
    │   ├── favicon.ico
    │   ├── globals.css
    │   ├── layout.tsx          # Root layout, Geist fonts, metadata, #faf9f5 background
    │   └── page.tsx            # Renders <HomeShowcase />
    ├── components/
    │   ├── HomeShowcase.tsx    # Client container managing enquiry topic & submission state
    │   ├── Navbar.tsx
    │   ├── HeroSection.tsx
    │   ├── CategoriesSection.tsx
    │   ├── FeaturedProductsSection.tsx
    │   ├── AboutAndWhySection.tsx
    │   ├── GallerySection.tsx
    │   ├── SupplyEnquirySection.tsx
    │   ├── CtaSection.tsx
    │   ├── ContactSection.tsx  # Interactive enquiry form bound to selectedTopic & submitted state
    │   ├── Footer.tsx
    │   ├── Icons.tsx
    │   └── PrototypeImage.tsx
    └── data/
        └── catalog.ts          # Typed catalog data (NAV_LINKS, HERO_IMAGE, CATEGORIES, etc.)
```

## Architecture & Key Features
- **Single-Page Showcase (`src/app/page.tsx` → `HomeShowcase.tsx`)**:
  - `HomeShowcase` is a `"use client"` component that coordinates state between sections (`selectedTopic`, defaulting to `"General Product Enquiry"`, and `enquirySubmitted`).
  - Clicking enquiry buttons in `Navbar`, `HeroSection`, `CategoriesSection`, `FeaturedProductsSection`, `SupplyEnquirySection`, or `CtaSection` updates `selectedTopic` and resets `enquirySubmitted`, pre-filling the enquiry context in `ContactSection`.
- **Typed Catalog (`src/data/catalog.ts`)**:
  - Defines interfaces `NavLink`, `ProductCategory`, `FeaturedProduct`, `WhyChooseItem`, and `GalleryItem`.
  - Exports `NAV_LINKS` (`Home`, `About`, `Products`, `Gallery`, `Contact`), `HERO_IMAGE`, and `CATEGORIES` (`Vegetables`, `Greens`, `Fruits`, `Spices`, plus additional entries), using Unsplash imagery.

## Available Scripts (`package.json`)
- `npm run dev` — Starts the Next.js development server (`next dev`)
- `npm run build` — Builds the production bundle (`next build`)
- `npm start` — Starts the production server (`next start`)
- `npm run lint` — Runs ESLint (`eslint`)
