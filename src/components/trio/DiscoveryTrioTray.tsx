"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp, X } from "lucide-react";
import { BRAND } from "@/config/brand";
import { useAtelier } from "@/context/AtelierContext";
import { formatPrice } from "@/lib/fragrance-utils";

function MiniVialSvg({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 28 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-11 w-6 shrink-0"
      aria-hidden="true"
    >
      <rect
        x="9"
        y="3"
        width="10"
        height="8"
        rx="1"
        fill={filled ? "#1C1B1A" : "none"}
        stroke={filled ? "#1C1B1A" : "#C9C1B6"}
        strokeWidth="1"
        strokeDasharray={filled ? undefined : "2 2"}
      />
      <rect
        x="10.5"
        y="11"
        width="7"
        height="3"
        fill={filled ? "#EDE6DA" : "none"}
        stroke={filled ? "#C5A059" : "#D4CCC1"}
        strokeWidth="0.7"
      />
      <rect
        x="6"
        y="14"
        width="16"
        height="35"
        rx="1"
        fill={filled ? "#E6D8BE" : "none"}
        fillOpacity={filled ? 0.52 : 0}
        stroke={filled ? "#1C1B1A" : "#C9C1B6"}
        strokeWidth="1"
        strokeDasharray={filled ? undefined : "2 2"}
      />
      {filled && (
        <rect
          x="8"
          y="23"
          width="12"
          height="16"
          fill="#FAF8F5"
          stroke="#DDD5C9"
          strokeWidth="0.6"
        />
      )}
    </svg>
  );
}

export function DiscoveryTrioTray() {
  const { trioSlots, removeTrioSlot, addDiscoveryTrioToBag } = useAtelier();
  const [isExpanded, setIsExpanded] = useState(true);

  if (trioSlots.length === 0) return null;

  const maxSlots = BRAND.discoveryTrioMaxSlots;
  const isFull = trioSlots.length >= maxSlots;
  const slotIndices = [0, 1, 2];

  return (
    <section
      aria-label="Discovery Trio tray"
      className="animate-fade-in mt-6 rounded-[2px] border border-champagne/60 bg-linen/55"
    >
      {/* Header / Collapse Toggle */}
      <button
        type="button"
        id="trio-tray-toggle"
        onClick={() => setIsExpanded((prev) => !prev)}
        aria-expanded={isExpanded}
        className="flex min-h-[56px] w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors duration-300 hover:bg-linen/80 sm:px-6"
      >
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-sumi">
            Discovery Trio ({trioSlots.length}/{maxSlots})
          </span>
          <span className="text-xs text-stone">
            3 × 5mL Sample Set ·{" "}
            {formatPrice(BRAND.discoveryTrioPriceCents)}
          </span>
          <span className="hidden text-[11px] italic text-stone sm:inline">
            Includes {formatPrice(BRAND.discoveryTrioCreditCents)} full-bottle credit
          </span>
        </div>

        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border border-travertine bg-washi text-sumi">
          {isExpanded ? (
            <ChevronUp className="h-4 w-4" strokeWidth={1.25} />
          ) : (
            <ChevronDown className="h-4 w-4" strokeWidth={1.25} />
          )}
        </span>
      </button>

      {isExpanded && (
        <div className="animate-fade-in border-t border-travertine px-4 pb-5 pt-4 sm:px-6">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {slotIndices.map((idx) => {
              const slot = trioSlots[idx];
              if (!slot) {
                return (
                  <div
                    key={`empty-slot-${idx}`}
                    className="flex min-h-[92px] items-center gap-3.5 rounded-[2px] border border-dashed border-travertine bg-washi/60 px-4 py-3"
                  >
                    <MiniVialSvg filled={false} />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                        Vial 0{idx + 1} · Open
                      </p>
                      <p className="mt-1 font-serif text-sm italic text-stone/80">
                        Compose &amp; save another study
                      </p>
                    </div>
                  </div>
                );
              }

              const noteSummary = [
                ...slot.noteNames.top,
                ...slot.noteNames.heart,
                ...slot.noteNames.base,
              ];

              return (
                <div
                  key={slot.slotId}
                  className="relative flex min-h-[92px] items-center gap-3.5 rounded-[2px] border border-champagne/70 bg-washi px-4 py-3 pr-10"
                >
                  <MiniVialSvg filled />
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-champagne">
                      Vial 0{idx + 1} · 5ML
                    </p>
                    <h3 className="truncate font-serif text-lg font-medium tracking-wide text-sumi">
                      {slot.blend.customName}
                    </h3>
                    <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-stone">
                      {noteSummary.slice(0, 4).join(" · ")}
                      {noteSummary.length > 4
                        ? ` +${noteSummary.length - 4}`
                        : ""}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeTrioSlot(slot.slotId)}
                    aria-label={`Remove ${slot.blend.customName} from Discovery Trio`}
                    className="absolute right-1.5 top-1.5 inline-flex h-8 w-8 items-center justify-center rounded-[2px] text-stone transition-colors hover:bg-linen hover:text-sumi"
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex flex-col items-start justify-between gap-3 border-t border-travertine/80 pt-4 sm:flex-row sm:items-center">
            <p className="text-xs text-stone">
              {isFull
                ? `All 3 sample vials are ready. Includes a ${formatPrice(
                    BRAND.discoveryTrioCreditCents
                  )} credit toward your favorite full-size bottle.`
                : `Add ${maxSlots - trioSlots.length} more ${
                    maxSlots - trioSlots.length === 1 ? "formula" : "formulas"
                  } to unlock checkout. Includes a ${formatPrice(
                    BRAND.discoveryTrioCreditCents
                  )} bottle credit.`}
            </p>

            <button
              type="button"
              id="trio-add-to-bag-cta"
              disabled={!isFull}
              onClick={addDiscoveryTrioToBag}
              className={`min-h-[44px] w-full shrink-0 rounded-[2px] px-5 text-xs uppercase tracking-[0.18em] transition-all duration-300 ease-out sm:w-auto ${
                isFull
                  ? "bg-sumi text-washi hover:bg-sumi/90"
                  : "cursor-not-allowed border border-travertine bg-washi text-stone"
              }`}
            >
              {`Add Discovery Trio to Bag — ${formatPrice(
                BRAND.discoveryTrioPriceCents
              )}`}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
