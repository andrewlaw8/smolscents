"use client";

import React from "react";
import { Check } from "lucide-react";
import { BOTTLE_STYLES } from "@/lib/data/mock/bottles";
import { formatPrice } from "@/lib/fragrance-utils";
import type {
  BottleOption,
  BottleShape,
  BottleVolumeMl,
} from "@/types/fragrance";
import { BottlePreviewSvg } from "./BottlePreviewSvg";

interface VesselSelectorSectionProps {
  bottles: BottleOption[];
  selectedBottle: BottleOption;
  onSelectBottle: (bottleId: string) => void;
}

const VOLUMES: BottleVolumeMl[] = [30, 50, 100];

export function VesselSelectorSection({
  bottles,
  selectedBottle,
  onSelectBottle,
}: VesselSelectorSectionProps) {
  const handleSelectShape = (shape: BottleShape) => {
    const matching =
      bottles.find(
        (b) => b.shape === shape && b.volumeMl === selectedBottle.volumeMl
      ) ?? bottles.find((b) => b.shape === shape);
    if (matching) {
      onSelectBottle(matching.id);
    }
  };

  const handleSelectVolume = (volumeMl: BottleVolumeMl) => {
    const matching = bottles.find(
      (b) => b.shape === selectedBottle.shape && b.volumeMl === volumeMl
    );
    if (matching) {
      onSelectBottle(matching.id);
    }
  };

  return (
    <section
      aria-labelledby="step-vessel-heading"
      className="scroll-mt-24 border-t border-travertine pt-10 sm:pt-12"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne">
            Step 02
          </p>
          <h2
            id="step-vessel-heading"
            className="mt-1 font-serif text-3xl font-normal tracking-tight text-sumi"
          >
            Vessel &amp; <em className="italic">Volume</em>
          </h2>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-stone">
          Optical Flint Glass · Matte Sumi Cap
        </p>
      </div>

      {/* Bottle Silhouette Cards */}
      <div className="mt-6">
        <p className="atelier-label text-stone">Flacon Architecture</p>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {BOTTLE_STYLES.map((style) => {
            const isSelected = selectedBottle.shape === style.shape;
            return (
              <button
                key={style.shape}
                type="button"
                id={`vessel-shape-${style.shape}`}
                aria-pressed={isSelected}
                onClick={() => handleSelectShape(style.shape)}
                className={`group relative flex items-center gap-4 rounded-[2px] border p-4 text-left transition-all duration-300 ease-out sm:flex-col sm:items-center sm:p-5 sm:text-center ${
                  isSelected
                    ? "border-champagne bg-[#C5A059]/[0.07]"
                    : "border-travertine bg-washi hover:border-stone/50 hover:bg-linen/40"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute right-3 top-3 inline-flex h-5 w-5 items-center justify-center rounded-[2px] border transition-all duration-300 ${
                    isSelected
                      ? "border-champagne bg-champagne text-washi"
                      : "border-travertine text-transparent"
                  }`}
                >
                  <Check className="h-3 w-3" strokeWidth={2} />
                </span>

                <div className="flex shrink-0 items-center justify-center">
                  <BottlePreviewSvg
                    shape={style.shape}
                    volumeMl={selectedBottle.volumeMl}
                    size="sm"
                  />
                </div>

                <div className="min-w-0 pr-6 sm:pr-0">
                  <h3 className="font-serif text-lg font-medium text-sumi">
                    {style.name}
                  </h3>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                    {style.subtitle}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-stone">
                    {style.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Volume Selector */}
      <div className="mt-7">
        <p className="atelier-label text-stone">Volume</p>
        <div
          role="radiogroup"
          aria-label="Bottle volume"
          className="mt-3 grid grid-cols-3 gap-3"
        >
          {VOLUMES.map((volumeMl) => {
            const option = bottles.find(
              (b) => b.shape === selectedBottle.shape && b.volumeMl === volumeMl
            );
            if (!option) return null;

            const isSelected = selectedBottle.volumeMl === volumeMl;
            const labelSub =
              volumeMl === 30
                ? "Travel"
                : volumeMl === 50
                ? "Signature"
                : "Atelier";

            return (
              <button
                key={volumeMl}
                type="button"
                role="radio"
                id={`vessel-volume-${volumeMl}`}
                aria-checked={isSelected}
                onClick={() => handleSelectVolume(volumeMl)}
                className={`flex min-h-[76px] flex-col items-center justify-center rounded-[2px] border px-3 py-3.5 text-center transition-all duration-300 ease-out ${
                  isSelected
                    ? "border-champagne bg-[#C5A059]/[0.07]"
                    : "border-travertine bg-washi hover:border-stone/50 hover:bg-linen/40"
                }`}
              >
                <span className="font-mono text-sm font-medium tracking-[0.14em] text-sumi">
                  {volumeMl}ML
                </span>
                <span className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-stone">
                  {labelSub}
                </span>
                <span className="mt-1.5 font-mono text-xs text-sumi">
                  {formatPrice(option.priceCents)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
