"use client";

import React, { useMemo } from "react";
import { computeScentProfile } from "@/lib/fragrance-utils";
import type { Note } from "@/types/fragrance";

interface ScentProfileBarProps {
  selectedNotes: Note[];
  variant?: "sticky" | "panel";
  id?: string;
}

export function ScentProfileBar({
  selectedNotes,
  variant = "panel",
  id,
}: ScentProfileBarProps) {
  const profile = useMemo(
    () => computeScentProfile(selectedNotes),
    [selectedNotes]
  );

  if (variant === "sticky") {
    return (
      <div
        id={id}
        className="border-t border-travertine/70 py-2.5"
        aria-live="polite"
      >
        {/* Horizontal Segmented Bar */}
        <div
          className="flex h-2 w-full overflow-hidden rounded-[2px] bg-linen"
          role="img"
          aria-label={
            profile.length > 0
              ? `Live scent composition: ${profile
                  .map((seg) => `${seg.family} ${seg.percentage}%`)
                  .join(", ")}`
              : "No notes selected yet"
          }
        >
          {profile.map((segment) => (
            <div
              key={segment.family}
              style={{
                width: `${segment.percentage}%`,
                backgroundColor: segment.color,
              }}
              className="h-full shrink-0 transition-[width] duration-300 ease-out"
              title={`${segment.family}: ${segment.percentage}%`}
            />
          ))}
        </div>

        {/* Dot-Separated Monospace Readout */}
        {profile.length === 0 ? (
          <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-stone/80">
            Select notes to reveal your live scent composition
          </p>
        ) : (
          <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-stone">
            {profile
              .map((seg) => `${seg.family} ${seg.percentage}%`)
              .join(" · ")}
          </p>
        )}
      </div>
    );
  }

  return (
    <div id={id} aria-live="polite">
      <div className="flex items-baseline justify-between">
        <h3 className="atelier-label text-sumi">Scent Profile</h3>
        <span className="font-mono text-[11px] text-stone">
          {selectedNotes.length}{" "}
          {selectedNotes.length === 1 ? "Note" : "Notes"}
        </span>
      </div>

      {profile.length === 0 ? (
        <div className="mt-3">
          <div className="h-2 w-full rounded-[2px] bg-linen" />
          <p className="mt-2 font-mono text-[11px] text-stone/80">
            Select notes to reveal your live scent composition
          </p>
        </div>
      ) : (
        <div className="mt-3">
          <div
            className="flex h-2 w-full overflow-hidden rounded-[2px] bg-linen"
            role="img"
            aria-label={`Scent profile composition: ${profile
              .map((seg) => `${seg.family} ${seg.percentage}%`)
              .join(", ")}`}
          >
            {profile.map((segment) => (
              <div
                key={segment.family}
                style={{
                  width: `${segment.percentage}%`,
                  backgroundColor: segment.color,
                }}
                className="h-full shrink-0 transition-[width] duration-300 ease-out"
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
  );
}
