"use client";

import React from "react";
import { Check, RotateCcw, X } from "lucide-react";
import { BRAND } from "@/config/brand";
import {
  computeScentProfile,
  generateFormulaCode,
  TIER_META,
} from "@/lib/fragrance-utils";
import { evaluateAccordBalance } from "@/lib/fragrance/balance";
import type { BottleOption, Note, NoteTier } from "@/types/fragrance";
import { BottlePreviewSvg } from "./BottlePreviewSvg";

interface AccordSummaryContentProps {
  bottle: BottleOption;
  customName: string;
  dedicationLine: string;
  topNotes: Note[];
  heartNotes: Note[];
  baseNotes: Note[];
  inspiredByLabel?: string | null;
  onRemoveNote: (noteId: string, tier: NoteTier) => void;
  onResetBlend: () => void;
}

export function AccordSummaryContent({
  bottle,
  customName,
  dedicationLine,
  topNotes,
  heartNotes,
  baseNotes,
  inspiredByLabel,
  onRemoveNote,
  onResetBlend,
}: AccordSummaryContentProps) {
  const allSelectedNotes = [...topNotes, ...heartNotes, ...baseNotes];
  const profile = computeScentProfile(allSelectedNotes);
  const formulaCode = generateFormulaCode(allSelectedNotes.map((n) => n.id));
  const balanceHint = evaluateAccordBalance(topNotes, heartNotes, baseNotes);

  const tiers: { tier: NoteTier; items: Note[] }[] = [
    { tier: "top", items: topNotes },
    { tier: "heart", items: heartNotes },
    { tier: "base", items: baseNotes },
  ];

  return (
    <div className="space-y-6">
      {/* Live SVG Bottle Preview Plinth */}
      <div className="relative flex flex-col items-center rounded-[2px] border border-travertine bg-linen/55 px-4 pb-5 pt-6">
        <div className="flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
          <span>{formulaCode}</span>
          <span>
            {bottle.volumeMl}ML · {BRAND.concentrationLabel}
          </span>
        </div>

        <div className="my-2">
          <BottlePreviewSvg
            shape={bottle.shape}
            volumeMl={bottle.volumeMl}
            customName={customName}
            dedicationLine={dedicationLine}
            formulaCode={formulaCode}
            size="lg"
          />
        </div>

        <p className="text-center font-mono text-[11px] uppercase tracking-[0.14em] text-stone">
          {bottle.name}
        </p>

        {inspiredByLabel && (
          <p className="mt-1.5 text-center text-[11px] italic text-stone">
            Remixed from {inspiredByLabel}
          </p>
        )}
      </div>

      {/* Live Scent Pyramid */}
      <div>
        <div className="flex items-center justify-between">
          <h3 className="atelier-label text-sumi">Scent Pyramid</h3>
          {allSelectedNotes.length > 0 && (
            <button
              type="button"
              onClick={onResetBlend}
              className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-stone transition-colors duration-300 hover:text-sumi"
            >
              <RotateCcw className="h-3 w-3" strokeWidth={1.25} />
              <span>Clear</span>
            </button>
          )}
        </div>

        <div className="mt-3 divide-y divide-travertine border-y border-travertine">
          {tiers.map(({ tier, items }) => (
            <div key={tier} className="py-3">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-stone">
                  {TIER_META[tier].label}
                </span>
                <span className="font-mono text-[10px] text-stone">
                  {items.length}/{BRAND.maxNotesPerTier}
                </span>
              </div>

              {items.length === 0 ? (
                <p className="mt-1.5 font-serif text-sm italic text-stone/75">
                  No {TIER_META[tier].shortLabel.toLowerCase()} notes selected
                </p>
              ) : (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {items.map((note) => (
                    <span
                      key={note.id}
                      className="inline-flex items-center gap-1.5 rounded-[2px] border border-travertine bg-washi py-1 pl-2.5 pr-1.5 text-xs text-sumi"
                    >
                      <span>{note.name}</span>
                      <button
                        type="button"
                        onClick={() => onRemoveNote(note.id, tier)}
                        aria-label={`Remove ${note.name}`}
                        className="inline-flex h-5 w-5 items-center justify-center rounded-[2px] text-stone transition-colors hover:bg-linen hover:text-sumi"
                      >
                        <X className="h-3 w-3" strokeWidth={1.5} />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Rule-Based Editorial Accord Balance Hint */}
      {balanceHint && (
        <div
          id="accord-balance-hint"
          role="status"
          aria-live="polite"
          className="animate-fade-in rounded-[2px] border-l-2 border-champagne bg-linen/60 px-3.5 py-2.5"
        >
          <div className="flex items-start gap-2">
            {balanceHint.isBalanced && (
              <Check
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            )}
            <p className="text-[11px] leading-relaxed text-sumi/90">
              {balanceHint.message}
            </p>
          </div>
        </div>
      )}

      {/* Scent Profile Breakdown */}
      <div>
        <div className="flex items-baseline justify-between">
          <h3 className="atelier-label text-sumi">Scent Profile</h3>
          <span className="font-mono text-[11px] text-stone">
            {allSelectedNotes.length}{" "}
            {allSelectedNotes.length === 1 ? "Note" : "Notes"}
          </span>
        </div>

        {profile.length === 0 ? (
          <div className="mt-3">
            <div className="h-2 w-full rounded-[2px] bg-linen" />
            <p className="mt-2 text-xs text-stone">
              Select notes to reveal your olfactory family balance.
            </p>
          </div>
        ) : (
          <div className="mt-3">
            <div className="flex h-2 w-full overflow-hidden rounded-[2px] bg-linen">
              {profile.map((segment) => (
                <div
                  key={segment.family}
                  style={{
                    width: `${segment.percentage}%`,
                    backgroundColor: segment.color,
                  }}
                  className="transition-all duration-300 ease-out"
                  title={`${segment.family}: ${segment.percentage}%`}
                />
              ))}
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
              {profile.map((segment) => (
                <span
                  key={segment.family}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] text-stone"
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-[1px]"
                    style={{ backgroundColor: segment.color }}
                  />
                  <span className="text-sumi">{segment.family}</span>
                  <span>{segment.percentage}%</span>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
