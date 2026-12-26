import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BRAND } from "@/config/brand";
import { GiftingExperience } from "@/components/gifting/GiftingExperience";

export const metadata: Metadata = {
  title: "Gifting & Private Events",
  description:
    "Gift-a-Blend Experience Boxes ($125), bespoke couple's wedding fragrances, and private blending bars by ATELIER S.",
};

export default function GiftingPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-24 pt-8 sm:px-6 lg:px-10 lg:pt-12">
      <div className="flex flex-col justify-between gap-6 border-b border-travertine pb-8 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne">
            Commissions · {BRAND.name}
          </p>
          <h1 className="mt-2 font-serif text-4xl font-light tracking-tight text-sumi sm:text-5xl">
            <em className="italic">Gifting</em> &amp; PRIVATE EVENTS
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-stone">
            Thoughtfully packaged olfactory experiences for loved ones,
            weddings, and intimate cultural gatherings.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-[2px] border border-champagne px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-sumi transition-colors duration-300 ease-out hover:bg-[#C5A059]/[0.10] md:self-end"
        >
          <span>Enter The Atelier</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-champagne" strokeWidth={1.25} />
        </Link>
      </div>

      <div className="mt-10">
        <GiftingExperience />
      </div>
    </div>
  );
}
