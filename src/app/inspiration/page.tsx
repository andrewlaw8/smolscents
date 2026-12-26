import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BRAND } from "@/config/brand";
import { getNotes, getReferenceFragrances } from "@/lib/data/repository";
import { InspirationBrowser } from "@/components/inspiration/InspirationBrowser";

export const metadata: Metadata = {
  title: "Olfactory Reference Library",
  description:
    "Explore the architectural pyramids of fifty modern perfumery icons across fifteen houses and remix their accords inside The Atelier.",
};

export default async function InspirationPage() {
  const [references, notes] = await Promise.all([
    getReferenceFragrances(),
    getNotes(),
  ]);

  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-20 pt-8 sm:px-6 lg:px-10 lg:pt-12">
      {/* Editorial Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-travertine pb-8 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne">
            Olfactory Archive · {BRAND.name}
          </p>
          <h1 className="mt-2 font-serif text-4xl font-light tracking-tight text-sumi sm:text-5xl">
            <em className="italic">Olfactory</em> REFERENCE LIBRARY
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-stone">
            Great compositions rest on quiet structural tensions—cool spice
            against warm timber, crisp tea over mineral skin. Browse fifty
            modern icons across fifteen houses, study their authentic note
            pyramids, and load a harmonious starting accord straight into The
            Atelier.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-[2px] border border-travertine px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-sumi transition-colors duration-300 ease-out hover:border-sumi md:self-end"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.25} />
          <span>Return to Atelier</span>
        </Link>
      </div>

      {/* Interactive Reference Browser */}
      <div className="mt-8">
        <InspirationBrowser
          references={references}
          notes={notes}
          mode="page"
        />
      </div>
    </div>
  );
}
