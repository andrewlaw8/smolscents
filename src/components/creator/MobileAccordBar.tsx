"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ChevronUp, FlaskConical, Share2, X } from "lucide-react";
import { BRAND } from "@/config/brand";
import { computeScentProfile, formatPrice } from "@/lib/fragrance-utils";
import type { BottleOption, Note, NoteTier } from "@/types/fragrance";
import { AccordSummaryContent } from "./AccordSummaryContent";

interface MobileAccordBarProps {
  bottle: BottleOption;
  customName: string;
  dedicationLine: string;
  topNotes: Note[];
  heartNotes: Note[];
  baseNotes: Note[];
  inspiredByLabel?: string | null;
  totalNotes: number;
  trioSlotCount: number;
  onRemoveNote: (noteId: string, tier: NoteTier) => void;
  onResetBlend: () => void;
  onAddToBag: () => void;
  onSaveToTrio: () => void;
  onOpenFormulaCard: () => void;
}

export function MobileAccordBar({
  bottle,
  customName,
  dedicationLine,
  topNotes,
  heartNotes,
  baseNotes,
  inspiredByLabel,
  totalNotes,
  trioSlotCount,
  onRemoveNote,
  onResetBlend,
  onAddToBag,
  onSaveToTrio,
  onOpenFormulaCard,
}: MobileAccordBarProps) {
  const [sheetOpen, setSheetOpen] = useState(false);

  const profile = useMemo(
    () => computeScentProfile([...topNotes, ...heartNotes, ...baseNotes]),
    [topNotes, heartNotes, baseNotes]
  );

  useEffect(() => {
    if (!sheetOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSheetOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [sheetOpen]);

  const canAdd = totalNotes > 0;
  const trioFull = trioSlotCount >= BRAND.discoveryTrioMaxSlots;

  return (
    <>
      {/* Fixed Sticky Bottom Accord Summary Bar (< lg only) */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-travertine bg-washi/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
        {profile.length > 0 && (
          <div
            className="flex h-[3px] w-full overflow-hidden bg-linen"
            aria-hidden="true"
          >
            {profile.map((segment) => (
              <div
                key={segment.family}
                style={{
                  width: `${segment.percentage}%`,
                  backgroundColor: segment.color,
                }}
                className="h-full shrink-0 transition-[width] duration-300 ease-out"
              />
            ))}
          </div>
        )}
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-3">
          {/* Left: Summary & View Accord Trigger */}
          <button
            type="button"
            id="mobile-view-accord-trigger"
            onClick={() => setSheetOpen(true)}
            className="flex min-h-[44px] min-w-0 flex-1 flex-col items-start justify-center rounded-[2px] pr-2 text-left"
          >
            <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-stone">
              <span>
                {totalNotes} {totalNotes === 1 ? "Note" : "Notes"} ·{" "}
                {bottle.volumeMl}ML
              </span>
              <span className="text-travertine">|</span>
              <span className="font-medium text-sumi">
                {formatPrice(bottle.priceCents)}
              </span>
            </div>
            <span className="mt-0.5 inline-flex items-center gap-1 text-xs uppercase tracking-[0.16em] text-sumi">
              <span className="underline decoration-champagne underline-offset-4">
                View Accord
              </span>
              <ChevronUp className="h-3.5 w-3.5 text-champagne" strokeWidth={1.5} />
            </span>
          </button>

          {/* Right: Primary Add to Bag CTA */}
          <button
            type="button"
            id="mobile-add-blend-cta"
            disabled={!canAdd}
            onClick={onAddToBag}
            className={`min-h-[44px] shrink-0 rounded-[2px] px-5 text-xs uppercase tracking-[0.16em] transition-all duration-300 ease-out ${
              canAdd
                ? "bg-sumi text-washi hover:bg-sumi/90"
                : "cursor-not-allowed border border-travertine bg-linen text-stone"
            }`}
          >
            Add to Bag
          </button>
        </div>
      </div>

      {/* Expandable Bottom Sheet (max-h-[85dvh]) */}
      {sheetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Your Accord Summary"
        >
          <div
            className="animate-fade-in fixed inset-0 bg-sumi/40 backdrop-blur-[2px]"
            onClick={() => setSheetOpen(false)}
          />

          <div className="animate-slide-in-up relative flex max-h-[85dvh] w-full flex-col rounded-t-[4px] border-t border-travertine bg-washi">
            {/* Sheet Sticky Header */}
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-travertine px-5">
              <p className="atelier-label text-sumi">Your Accord</p>
              <button
                type="button"
                id="mobile-sheet-close"
                onClick={() => setSheetOpen(false)}
                aria-label="Close Your Accord sheet"
                className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-[2px] text-sumi transition-colors hover:bg-linen"
              >
                <X className="h-5 w-5" strokeWidth={1.25} />
              </button>
            </div>

            {/* Scrollable Accord Content */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              <AccordSummaryContent
                bottle={bottle}
                customName={customName}
                dedicationLine={dedicationLine}
                topNotes={topNotes}
                heartNotes={heartNotes}
                baseNotes={baseNotes}
                inspiredByLabel={inspiredByLabel}
                onRemoveNote={onRemoveNote}
                onResetBlend={onResetBlend}
              />

              {/* Share / Formula Card Button */}
              <button
                type="button"
                id="mobile-share-formula-card"
                onClick={() => {
                  setSheetOpen(false);
                  onOpenFormulaCard();
                }}
                className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[2px] border border-travertine bg-washi px-4 text-xs uppercase tracking-[0.16em] text-sumi transition-colors hover:border-sumi"
              >
                <Share2 className="h-3.5 w-3.5 text-champagne" strokeWidth={1.25} />
                <span>Share / Formula Card</span>
              </button>
            </div>

            {/* Sticky Sheet CTA Footer */}
            <div className="shrink-0 space-y-2.5 border-t border-travertine bg-washi px-5 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
              <p className="text-center text-[11px] italic leading-snug text-stone">
                {BRAND.perfumerOversightLine}
              </p>

              <button
                type="button"
                disabled={!canAdd}
                onClick={() => {
                  onAddToBag();
                  setSheetOpen(false);
                }}
                className={`flex min-h-[48px] w-full items-center justify-center rounded-[2px] px-5 text-xs uppercase tracking-[0.18em] transition-all duration-300 ease-out ${
                  canAdd
                    ? "bg-sumi text-washi hover:bg-sumi/90"
                    : "cursor-not-allowed border border-travertine bg-linen text-stone"
                }`}
              >
                {canAdd
                  ? `Add Custom Blend to Bag — ${formatPrice(bottle.priceCents)}`
                  : "Select at Least 1 Note to Continue"}
              </button>

              <button
                type="button"
                id="mobile-save-trio-cta"
                disabled={!canAdd || trioFull}
                onClick={() => {
                  onSaveToTrio();
                  setSheetOpen(false);
                }}
                className={`flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[2px] border px-3 text-[11px] uppercase tracking-[0.12em] whitespace-nowrap transition-colors ${
                  canAdd && !trioFull
                    ? "border-champagne bg-washi text-sumi hover:bg-[#C5A059]/[0.10]"
                    : "cursor-not-allowed border-travertine bg-linen/50 text-stone"
                }`}
              >
                <FlaskConical className="h-3.5 w-3.5 shrink-0 text-champagne" strokeWidth={1.25} />
                <span>
                  {`Save to Trio · 3 × 5ml — ${formatPrice(
                    BRAND.discoveryTrioPriceCents
                  )}`}
                </span>
                <span className="shrink-0 font-mono text-[10px] text-stone">
                  {trioSlotCount}/{BRAND.discoveryTrioMaxSlots}
                </span>
              </button>
              <p className="text-center text-[10px] text-stone">
                Includes a {formatPrice(BRAND.discoveryTrioCreditCents)} credit
                toward your favorite full-size bottle.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
