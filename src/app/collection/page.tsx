import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getCatalogProducts } from "@/lib/data/repository";
import { CollectionGrid } from "@/components/collection/CollectionGrid";

export const metadata: Metadata = {
  title: "Signature Collection",
  description:
    "Eight house-blended Eau de Parfum fragrances crafted in small batches at 20% concentration.",
};

export default async function CollectionPage() {
  const products = await getCatalogProducts();

  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-20 pt-8 sm:px-6 lg:px-10 lg:pt-12">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-travertine pb-8 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <h1 className="font-serif text-4xl font-light tracking-tight text-sumi sm:text-5xl">
            <em className="italic">Signature</em> COLLECTION
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-stone">
            Eight ready-to-wear fragrances blended in-house at 20% Eau de
            Parfum concentration.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-[2px] border border-champagne px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-sumi transition-colors duration-300 ease-out hover:bg-[#C5A059]/[0.10] md:self-end"
        >
          <span>Create Custom Blend</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-champagne" strokeWidth={1.25} />
        </Link>
      </div>

      {/* Filterable Product Grid */}
      <div className="mt-8">
        <CollectionGrid products={products} />
      </div>
    </div>
  );
}
