"use client";

import React from "react";
import { BRAND } from "@/config/brand";
import type { BottleOption } from "@/types/fragrance";
import { BottlePreviewSvg } from "./BottlePreviewSvg";

interface PersonalizationSectionProps {
  bottle: BottleOption;
  customName: string;
  dedicationLine: string;
  onChangeName: (value: string) => void;
  onChangeDedication: (value: string) => void;
}

export function PersonalizationSection({
  bottle,
  customName,
  dedicationLine,
  onChangeName,
  onChangeDedication,
}: PersonalizationSectionProps) {
  return (
    <section
      aria-labelledby="step-personalization-heading"
      className="scroll-mt-24 border-t border-travertine pt-10 sm:pt-12"
    >
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne">
          Step 03
        </p>
        <h2
          id="step-personalization-heading"
          className="mt-1 font-serif text-3xl font-normal tracking-tight text-sumi"
        >
          Label &amp; <em className="italic">Personalization</em>
        </h2>
      </div>

      {/* Mobile-Only Compact Inline Live Bottle Preview directly above inputs */}
      <div className="mt-6 flex flex-col items-center rounded-[2px] border border-travertine bg-linen/55 px-4 py-4 lg:hidden">
        <div className="flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
          <span>Label Preview</span>
          <span>
            {bottle.volumeMl}ML · {BRAND.concentrationLabel}
          </span>
        </div>
        <div className="my-1">
          <BottlePreviewSvg
            shape={bottle.shape}
            volumeMl={bottle.volumeMl}
            customName={customName}
            dedicationLine={dedicationLine}
            size="md"
          />
        </div>
      </div>

      {/* Label Personalization Inputs */}
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <div className="flex items-baseline justify-between">
            <label
              htmlFor="custom-fragrance-name"
              className="atelier-label text-sumi"
            >
              Fragrance Name
            </label>
            <span className="font-mono text-[11px] text-stone">
              {customName.length}/{BRAND.maxCustomNameLength}
            </span>
          </div>
          <input
            id="custom-fragrance-name"
            type="text"
            maxLength={BRAND.maxCustomNameLength}
            value={customName}
            onChange={(e) => onChangeName(e.target.value)}
            placeholder="e.g. CEDAR RAIN"
            className="mt-2 min-h-[48px] w-full rounded-[2px] border border-travertine bg-washi px-3.5 py-2.5 text-[16px] uppercase tracking-[0.12em] text-sumi placeholder:normal-case placeholder:tracking-normal placeholder:text-stone/65 transition-colors duration-300 focus:border-champagne focus:outline-none sm:text-sm"
          />
          <p className="mt-1.5 text-[11px] text-stone">
            Printed on the front bottle label.
          </p>
        </div>

        <div>
          <div className="flex items-baseline justify-between">
            <label
              htmlFor="custom-dedication-line"
              className="atelier-label text-sumi"
            >
              Subtitle / Date{" "}
              <span className="normal-case tracking-normal text-stone">
                (optional)
              </span>
            </label>
            <span className="font-mono text-[11px] text-stone">
              {dedicationLine.length}/{BRAND.maxDedicationLength}
            </span>
          </div>
          <input
            id="custom-dedication-line"
            type="text"
            maxLength={BRAND.maxDedicationLength}
            value={dedicationLine}
            onChange={(e) => onChangeDedication(e.target.value)}
            placeholder="e.g. FOR SAM · 2026"
            className="mt-2 min-h-[48px] w-full rounded-[2px] border border-travertine bg-washi px-3.5 py-2.5 text-[16px] uppercase tracking-[0.12em] text-sumi placeholder:normal-case placeholder:tracking-normal placeholder:text-stone/65 transition-colors duration-300 focus:border-champagne focus:outline-none sm:text-sm"
          />
          <p className="mt-1.5 text-[11px] text-stone">
            Optional dedication, initials, or date.
          </p>
        </div>
      </div>
    </section>
  );
}
