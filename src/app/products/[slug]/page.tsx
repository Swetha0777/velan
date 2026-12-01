import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS } from "@/data/catalog";
import { Badge } from "@/components/Badge";
import {
  ArrowLeftIcon,
  CheckCircleIcon,
  StarIcon,
} from "@/components/Icons";
import { PrototypeImage } from "@/components/PrototypeImage";
import { ProductCard } from "@/components/ProductCard";
import { ProductDetailClient } from "@/components/ProductDetailClient";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/products"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-brand-700 hover:text-brand-600"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          Back to Products
        </Link>

        <div className="mt-4 grid gap-8 rounded-[1.5rem] border border-[#E5EAE6] bg-white p-5 shadow-[0_4px_20px_rgb(20_40_25_/_0.06)] sm:p-8 lg:grid-cols-12 lg:gap-12">
          {/* Image */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-brand-50">
              <PrototypeImage
                src={product.imageUrl}
                alt={product.imageAlt}
                fallbackLabel={product.name}
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              {product.badge && (
                <div className="absolute left-4 top-4">
                  <Badge variant="yellow">{product.badge}</Badge>
                </div>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="green">{product.category}</Badge>
              <span className="text-xs font-semibold text-ink-400">
                {product.form}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-sun-100 px-2.5 py-0.5 text-xs font-bold text-ink-900">
                <StarIcon className="h-3.5 w-3.5 text-sun-500" />
                {product.rating.toFixed(1)}
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
              {product.name}
            </h1>

            <p className="mt-1.5 text-sm font-semibold text-brand-700">
              Pack / Unit: {product.unit}
            </p>

            <p className="mt-4 text-sm leading-[1.6] text-ink-600 sm:text-base">
              {product.detailDescription}
            </p>

            <div className="mt-6 rounded-2xl bg-page p-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-ink-900">
                Common Culinary &amp; Supply Uses
              </h2>
              <ul className="mt-3 space-y-2">
                {product.uses.map((use) => (
                  <li
                    key={use}
                    className="flex items-start gap-2.5 text-sm text-ink-600"
                  >
                    <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    <span>{use}</span>
                  </li>
                ))}
              </ul>
            </div>

            <ProductDetailClient product={product} />
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-12">
          <h2 className="text-xl font-bold tracking-tight text-ink-900 sm:text-2xl">
            More from VELAN COMMERCIALS
          </h2>
          <div className="mt-5 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
