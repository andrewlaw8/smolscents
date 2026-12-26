"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, RefreshCw, Search, Sparkles } from "lucide-react";
import { BRAND } from "@/config/brand";
import { useAtelier } from "@/context/AtelierContext";
import { computeScentProfile, formatPrice } from "@/lib/fragrance-utils";
import type { BottleOption, Note, VaultFormula } from "@/types/fragrance";
import { BottlePreviewSvg } from "@/components/creator/BottlePreviewSvg";

interface VaultLookupProps {
  formulas: VaultFormula[];
  notes: Note[];
  bottles: BottleOption[];
}

export function VaultLookup({ formulas, notes, bottles }: VaultLookupProps) {
  const router = useRouter();
  const { loadCustomFormula, addVaultRefillToBag } = useAtelier();
  const [codeInput, setCodeInput] = useState("");
  const [activeCode, setActiveCode] = useState<string>(
    formulas[0]?.code ?? ""
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const noteMap = useMemo(
    () => new Map(notes.map((n) => [n.id, n])),
    [notes]
  );

  const matchedFormula = useMemo(() => {
    const normalized = activeCode.trim().toUpperCase();
    if (!normalized) return null;
    return (
      formulas.find((f) => f.code.toUpperCase() === normalized) ?? null
    );
  }, [activeCode, formulas]);

  const resolvedDetails = useMemo(() => {
    if (!matchedFormula) return null;
    const pick = (ids: string[]) =>
      ids.map((id) => noteMap.get(id)).filter((n): n is Note => Boolean(n));
    const top = pick(matchedFormula.topNoteIds);
    const heart = pick(matchedFormula.heartNoteIds);
    const base = pick(matchedFormula.baseNoteIds);
    const bottle =
      bottles.find((b) => b.id === matchedFormula.bottleId) ??
      bottles[1] ??
      bottles[0];
    const refillPriceCents = Math.round(
      bottle.priceCents * (1 - BRAND.refillDiscountRate)
    );
    return {
      top,
      heart,
      base,
      bottle,
      refillPriceCents,
      profile: computeScentProfile([...top, ...heart, ...base]),
    };
  }, [matchedFormula, noteMap, bottles]);

  const handleLookupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = codeInput.trim().toUpperCase();
    if (!cleaned) return;
    const found = formulas.find((f) => f.code.toUpperCase() === cleaned);
    if (!found) {
      setErrorMessage(
        `No archived formula found for "${cleaned}". Try one of the sample vault IDs below.`
      );
      setActiveCode("");
      return;
    }
    setErrorMessage(null);
    setActiveCode(found.code);
  };

  const handleSelectChip = (code: string) => {
    setCodeInput(code);
    setActiveCode(code);
    setErrorMessage(null);
  };

  const handleRefill = () => {
    if (!matchedFormula || !resolvedDetails) return;
    addVaultRefillToBag(matchedFormula, resolvedDetails.bottle, notes);
  };

  const handleTweakInAtelier = () => {
    if (!matchedFormula) return;
    loadCustomFormula(
      {
        topNoteIds: matchedFormula.topNoteIds,
        heartNoteIds: matchedFormula.heartNoteIds,
        baseNoteIds: matchedFormula.baseNoteIds,
        bottleId: matchedFormula.bottleId,
        customName: matchedFormula.customName,
        dedicationLine: matchedFormula.dedicationLine ?? "",
        inspiredById: null,
      },
      "Archived formula loaded — reorder or customize."
    );
    router.push("/");
  };

  return (
    <div className="space-y-10">
      {/* Formula Lookup Box */}
      <div className="rounded-[2px] border border-travertine bg-linen/50 p-5 sm:p-8">
        <form
          onSubmit={handleLookupSubmit}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone"
              strokeWidth={1.25}
            />
            <label htmlFor="vault-code-input" className="sr-only">
              Enter Formula ID
            </label>
            <input
              id="vault-code-input"
              type="text"
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              placeholder="Enter Formula ID (e.g. ATELIER-0482 or KYOTO-01)"
              className="min-h-[48px] w-full rounded-[2px] border border-travertine bg-washi py-2.5 pl-10 pr-4 font-mono text-[16px] uppercase tracking-[0.12em] text-sumi placeholder:normal-case placeholder:font-sans placeholder:tracking-normal placeholder:text-stone/70 transition-colors duration-300 focus:border-champagne focus:outline-none sm:text-sm"
            />
          </div>
          <button
            type="submit"
            id="vault-lookup-submit"
            className="min-h-[48px] shrink-0 rounded-[2px] bg-sumi px-7 text-xs uppercase tracking-[0.18em] text-washi transition-colors duration-300 ease-out hover:bg-sumi/90"
          >
            Retrieve Formula
          </button>
        </form>

        {/* Sample Codes for Demo */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
            Sample Vault IDs:
          </span>
          {formulas.map((item) => {
            const isActive = activeCode === item.code;
            return (
              <button
                key={item.code}
                type="button"
                id={`vault-chip-${item.code}`}
                onClick={() => handleSelectChip(item.code)}
                className={`min-h-[34px] rounded-[2px] border px-2.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-all duration-300 ease-out ${
                  isActive
                    ? "border-champagne bg-[#C5A059]/[0.10] text-sumi"
                    : "border-travertine bg-washi text-stone hover:border-stone/60 hover:text-sumi"
                }`}
              >
                {item.code}
              </button>
            );
          })}
        </div>

        {errorMessage && (
          <p
            role="status"
            className="mt-4 border-l-2 border-champagne bg-washi px-4 py-3 text-xs text-sumi"
          >
            {errorMessage}
          </p>
        )}
      </div>

      {/* Retrieved Formula Card */}
      {matchedFormula && resolvedDetails && (
        <article className="animate-fade-in grid grid-cols-1 gap-8 rounded-[2px] border border-travertine bg-washi p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left: Vessel Preview Plinth */}
          <div className="flex flex-col items-center justify-center rounded-[2px] border border-travertine bg-linen/55 px-6 py-8 lg:col-span-5">
            <div className="flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
              <span className="text-champagne">{matchedFormula.code}</span>
              <span>
                {resolvedDetails.bottle.volumeMl}ML ·{" "}
                {BRAND.concentrationLabel}
              </span>
            </div>

            <div className="my-3">
              <BottlePreviewSvg
                shape={resolvedDetails.bottle.shape}
                volumeMl={resolvedDetails.bottle.volumeMl}
                customName={matchedFormula.customName}
                dedicationLine={matchedFormula.dedicationLine}
                formulaCode={matchedFormula.code}
                size="lg"
              />
            </div>

            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-stone">
              {resolvedDetails.bottle.name}
            </p>
          </div>

          {/* Right: Formula Archive Details & Actions */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-travertine pb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne">
                  Archived Record · {matchedFormula.code}
                </p>
                <h2 className="mt-1.5 font-serif text-3xl font-normal tracking-wide text-sumi sm:text-4xl">
                  {matchedFormula.customName}
                </h2>
                {matchedFormula.dedicationLine && (
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-stone">
                    {matchedFormula.dedicationLine}
                  </p>
                )}
              </div>
              <div className="text-left font-mono text-[11px] text-stone sm:text-right">
                <p>{matchedFormula.compoundedDate}</p>
                <p className="mt-0.5 uppercase tracking-wider">
                  {matchedFormula.compoundedAt}
                </p>
              </div>
            </div>

            {/* Perfumer's Archive Note */}
            <div className="mt-5 border-l-2 border-champagne bg-linen/50 px-4 py-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                Perfumer&apos;s Ledger Note
              </p>
              <p className="mt-1 text-xs leading-relaxed text-sumi">
                {matchedFormula.perfumerNotes}
              </p>
            </div>

            {/* Note Pyramid */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-[2px] border border-travertine bg-linen/35 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                  Top Notes
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-sumi">
                  {resolvedDetails.top.map((n) => n.name).join(" · ")}
                </p>
              </div>
              <div className="rounded-[2px] border border-travertine bg-linen/35 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                  Heart Notes
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-sumi">
                  {resolvedDetails.heart.map((n) => n.name).join(" · ")}
                </p>
              </div>
              <div className="rounded-[2px] border border-travertine bg-linen/35 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                  Base Notes
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-sumi">
                  {resolvedDetails.base.map((n) => n.name).join(" · ")}
                </p>
              </div>
            </div>

            {/* Scent Profile Bar */}
            <div className="mt-5">
              <div className="flex h-2 w-full overflow-hidden rounded-[2px] bg-linen">
                {resolvedDetails.profile.map((seg) => (
                  <div
                    key={seg.family}
                    style={{
                      width: `${seg.percentage}%`,
                      backgroundColor: seg.color,
                    }}
                  />
                ))}
              </div>
              <p className="mt-2 font-mono text-[11px] text-stone">
                {resolvedDetails.profile
                  .map((seg) => `${seg.family} ${seg.percentage}%`)
                  .join(" · ")}
              </p>
            </div>

            {/* Action CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                id="vault-refill-cta"
                onClick={handleRefill}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-[2px] bg-sumi px-6 text-xs uppercase tracking-[0.18em] text-washi transition-colors duration-300 ease-out hover:bg-sumi/90"
              >
                <RefreshCw className="h-3.5 w-3.5 text-champagne" strokeWidth={1.5} />
                <span>
                  1-Click Refill (15% Off) —{" "}
                  {formatPrice(resolvedDetails.refillPriceCents)}
                </span>
              </button>

              <button
                type="button"
                id="vault-tweak-cta"
                onClick={handleTweakInAtelier}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[2px] border border-champagne bg-washi px-5 text-xs uppercase tracking-[0.18em] text-sumi transition-colors duration-300 ease-out hover:bg-[#C5A059]/[0.10]"
              >
                <Sparkles className="h-3.5 w-3.5 text-champagne" strokeWidth={1.25} />
                <span>Tweak in Atelier</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.25} />
              </button>
            </div>
            <p className="mt-2.5 text-[11px] text-stone">
              Refill privilege saves{" "}
              {formatPrice(
                resolvedDetails.bottle.priceCents -
                  resolvedDetails.refillPriceCents
              )}{" "}
              off the original {formatPrice(resolvedDetails.bottle.priceCents)}{" "}
              bottle price.
            </p>
          </div>
        </article>
      )}
    </div>
  );
}
