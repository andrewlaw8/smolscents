"use client";

import React, { useEffect, useState } from "react";
import { ChevronUp, X } from "lucide-react";
import { formatPrice } from "@/lib/fragrance-utils";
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
  onRemoveNote: (noteId: string, tier: NoteTier) => void;
  onResetBlend: () => void;
  onAddToBag: () => void;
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
  onRemoveNote,
  onResetBlend,
  onAddToBag,
}: MobileAccordBarProps) {
  const [sheetOpen, setSheetOpen] = useState(false);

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

  return (
    <>
      {/* Fixed Sticky Bottom Accord Summary Bar (< lg only) */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-travertine bg-washi/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] lg:hidden">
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
              <div>
                <p className="atelier-label text-sumi">Your Accord</p>
              </div>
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
            </div>

            {/* Sticky Sheet CTA Footer */}
            <div className="shrink-0 border-t border-travertine bg-washi px-5 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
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
            </div>
          </div>
        </div>
      )}
    </>
  );
}
