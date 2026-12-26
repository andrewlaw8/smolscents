import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BRAND } from "@/config/brand";
import {
  getBottleOptions,
  getNotes,
  getVaultFormulas,
} from "@/lib/data/repository";
import { VaultLookup } from "@/components/vault/VaultLookup";

export const metadata: Metadata = {
  title: "Digital Formula Vault",
  description:
    "Retrieve your archived bespoke formula by Formula ID for 1-click bottle refills at 15% off or tweak it inside The Atelier.",
};

export default async function VaultPage() {
  const [formulas, notes, bottles] = await Promise.all([
    getVaultFormulas(),
    getNotes(),
    getBottleOptions(),
  ]);

  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-20 pt-8 sm:px-6 lg:px-10 lg:pt-12">
      <div className="flex flex-col justify-between gap-6 border-b border-travertine pb-8 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne">
            Formula Ledger · {BRAND.name}
          </p>
          <h1 className="mt-2 font-serif text-4xl font-light tracking-tight text-sumi sm:text-5xl">
            <em className="italic">Digital Formula</em> VAULT
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-stone">
            Every custom blend—online or poured at our pop-up studio—is
            permanently archived under its Formula ID. Enter your code below to
            reorder a bottle refill with 15% privilege savings or open your
            composition back inside The Atelier.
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

      <div className="mt-8">
        <VaultLookup formulas={formulas} notes={notes} bottles={bottles} />
      </div>
    </div>
  );
}
