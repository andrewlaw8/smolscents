"use client";

import React, { useEffect, useState } from "react";
import { Check, Copy, X } from "lucide-react";
import { BRAND } from "@/config/brand";
import { computeScentProfile } from "@/lib/fragrance-utils";
import { buildShareableUrl, formatFormulaNumber } from "@/lib/fragrance/share";
import type { BlendDraft, BottleOption, Note } from "@/types/fragrance";

interface FormulaCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  draft: BlendDraft;
  bottle: BottleOption;
  topNotes: Note[];
  heartNotes: Note[];
  baseNotes: Note[];
  allNotes: Note[];
  onCopied?: (msg: string) => void;
}

function QrSealSvg() {
  // Architectural minimalist QR-inspired graphic seal for physical card aesthetic
  const cells = [
    [0, 0], [1, 0], [2, 0], [4, 0], [6, 0], [7, 0], [8, 0],
    [0, 1], [2, 1], [5, 1], [6, 1], [8, 1],
    [0, 2], [1, 2], [2, 2], [4, 2], [6, 2], [7, 2], [8, 2],
    [1, 4], [3, 4], [4, 4], [5, 4], [7, 4],
    [0, 5], [2, 5], [4, 5], [6, 5], [8, 5],
    [0, 6], [1, 6], [2, 6], [4, 6], [7, 6],
    [0, 7], [2, 7], [5, 7], [6, 7], [8, 7],
    [0, 8], [1, 8], [2, 8], [4, 8], [5, 8], [8, 8],
  ];
  return (
    <svg
      viewBox="0 0 36 36"
      className="h-14 w-14 shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Formula vault seal"
    >
      <rect
        x="0.5"
        y="0.5"
        width="35"
        height="35"
        fill="#FAF8F5"
        stroke="#E5DFD7"
        strokeWidth="1"
      />
      {cells.map(([cx, cy]) => (
        <rect
          key={`${cx}-${cy}`}
          x={4.5 + cx * 3}
          y={4.5 + cy * 3}
          width="2.4"
          height="2.4"
          fill="#1C1B1A"
        />
      ))}
    </svg>
  );
}

export function FormulaCardModal({
  isOpen,
  onClose,
  draft,
  bottle,
  topNotes,
  heartNotes,
  baseNotes,
  allNotes,
  onCopied,
}: FormulaCardModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const allSelectedNotes = [...topNotes, ...heartNotes, ...baseNotes];
  const formulaNumber = formatFormulaNumber(allSelectedNotes.map((n) => n.id));
  const profile = computeScentProfile(allSelectedNotes);
  const displayName = (
    draft.customName.trim() || BRAND.defaultCustomName
  ).toUpperCase();
  const displayDedication = (
    draft.dedicationLine.trim() || BRAND.defaultDedication
  ).toUpperCase();

  const handleCopyLink = async () => {
    const shareUrl = buildShareableUrl(draft, allNotes);
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      onCopied?.("Shareable formula link copied to clipboard.");
      setTimeout(() => setCopied(false), 2600);
    } catch {
      onCopied?.("Ready to share — copy the link from your browser.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Formula Card Preview"
    >
      <div
        className="animate-fade-in fixed inset-0 bg-sumi/45 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="animate-fade-in relative flex max-h-[90dvh] w-full max-w-lg flex-col rounded-[2px] border border-travertine bg-washi">
        {/* Header */}
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-travertine px-5">
          <span className="atelier-label text-sumi">
            Archival Formula Card
          </span>
          <button
            type="button"
            id="formula-card-close"
            onClick={onClose}
            aria-label="Close formula card preview"
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-[2px] text-sumi transition-colors hover:bg-linen"
          >
            <X className="h-5 w-5" strokeWidth={1.25} />
          </button>
        </div>

        {/* Scrollable Heavy-Paper Card Preview */}
        <div className="flex-1 overflow-y-auto bg-linen/70 p-5 sm:p-7">
          <article className="mx-auto rounded-[2px] border border-[#D4CCC0] bg-[#FAF8F5] p-3 shadow-sm">
            <div className="border border-travertine px-5 py-6 sm:px-7 sm:py-8">
              {/* Card Top Meta */}
              <div className="flex items-start justify-between gap-3 border-b border-travertine pb-4">
                <div>
                  <p className="font-serif text-sm tracking-[0.26em] text-sumi">
                    {BRAND.name}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                    {BRAND.originLine}
                  </p>
                </div>
                <div className="text-right font-mono text-[11px] uppercase tracking-[0.14em] text-sumi">
                  <p className="text-champagne">{formulaNumber}</p>
                  <p className="mt-0.5 text-[10px] text-stone">
                    {BRAND.concentrationLabel}
                  </p>
                </div>
              </div>

              {/* Fragrance Name & Dedication */}
              <div className="py-7 text-center">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone">
                  Bespoke Formulation
                </p>
                <h2 className="mt-2 font-serif text-3xl font-normal tracking-[0.06em] text-sumi sm:text-4xl">
                  {displayName}
                </h2>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-stone">
                  {displayDedication}
                </p>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-sumi/75">
                  {`${bottle.volumeMl}ML · ${BRAND.eauDeParfumLabel} · ${bottle.name.toUpperCase()}`}
                </p>
              </div>

              {/* Note Pyramid */}
              <div className="divide-y divide-travertine border-y border-travertine text-xs">
                <div className="flex gap-3 py-2.5">
                  <span className="w-12 shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                    Top
                  </span>
                  <span className="text-sumi">
                    {topNotes.length > 0
                      ? topNotes.map((n) => n.name).join(" · ")
                      : "—"}
                  </span>
                </div>
                <div className="flex gap-3 py-2.5">
                  <span className="w-12 shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                    Heart
                  </span>
                  <span className="text-sumi">
                    {heartNotes.length > 0
                      ? heartNotes.map((n) => n.name).join(" · ")
                      : "—"}
                  </span>
                </div>
                <div className="flex gap-3 py-2.5">
                  <span className="w-12 shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                    Base
                  </span>
                  <span className="text-sumi">
                    {baseNotes.length > 0
                      ? baseNotes.map((n) => n.name).join(" · ")
                      : "—"}
                  </span>
                </div>
              </div>

              {/* Profile Strip */}
              {profile.length > 0 && (
                <div className="mt-4">
                  <div className="flex h-1.5 w-full overflow-hidden rounded-[2px] bg-linen">
                    {profile.map((seg) => (
                      <div
                        key={seg.family}
                        style={{
                          width: `${seg.percentage}%`,
                          backgroundColor: seg.color,
                        }}
                      />
                    ))}
                  </div>
                  <p className="mt-2 font-mono text-[10px] text-stone">
                    {profile
                      .map((seg) => `${seg.family} ${seg.percentage}%`)
                      .join(" · ")}
                  </p>
                </div>
              )}

              {/* Card Bottom Seal */}
              <div className="mt-6 flex items-end justify-between gap-4 border-t border-travertine pt-5">
                <div>
                  <p className="font-serif text-sm italic text-sumi">
                    Hand-poured &amp; balanced by Atelier S
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                    Scan or use link to refill · 15% Vault Privilege
                  </p>
                </div>
                <QrSealSvg />
              </div>
            </div>
          </article>
        </div>

        {/* Sticky Footer */}
        <div className="flex shrink-0 flex-col gap-2.5 border-t border-travertine bg-washi px-5 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:flex-row">
          <button
            type="button"
            id="copy-share-link-button"
            onClick={handleCopyLink}
            className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-[2px] bg-sumi px-5 text-xs uppercase tracking-[0.18em] text-washi transition-colors duration-300 ease-out hover:bg-sumi/90"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-champagne" strokeWidth={1.75} />
                <span>Shareable Link Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-champagne" strokeWidth={1.5} />
                <span>Copy Shareable Link</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
