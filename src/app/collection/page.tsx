import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BRAND } from "@/config/brand";
import { getCatalogProducts } from "@/lib/data/repository";
import { CollectionGrid } from "@/components/collection/CollectionGrid";

export const metadata: Metadata = {
  title: "Signature Collection",
  description:
    "Discover eight house-composed Eau de Parfum editions crafted in small batches from rare botanicals and mineral accords.",
};

export default async function CollectionPage() {
  const products = await getCatalogProducts();

  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-20 pt-8 sm:px-6 lg:px-10 lg:pt-12">
      {/* Editorial Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-travertine pb-8 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne">
            House Editions · {BRAND.name}
          </p>
          <h1 className="mt-2 font-serif text-4xl font-light tracking-tight text-sumi sm:text-5xl">
            <em className="italic">Signature</em> COLLECTION
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-stone">
            Eight permanent studies formulated by our Kyoto and Grasse
            perfumers. Each edition is bottled at 20% Eau de Parfum
            concentration and finished with a tactile washi label.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-[2px] border border-champagne px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-sumi transition-colors duration-300 ease-out hover:bg-[#C5A059]/[0.10] md:self-end"
        >
          <span>Compose Bespoke</span>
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
