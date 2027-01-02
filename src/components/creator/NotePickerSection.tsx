"use client";

import React, { useMemo, useState } from "react";
import { Check, Search, X } from "lucide-react";
import { BRAND } from "@/config/brand";
import { ALL_SCENT_FAMILIES, TIER_META } from "@/lib/fragrance-utils";
import type { Note, NoteTier, ScentFamily } from "@/types/fragrance";
import { ScentProfileBar } from "./ScentProfileBar";

interface NotePickerSectionProps {
  notes: Note[];
  selectedTopIds: string[];
  selectedHeartIds: string[];
  selectedBaseIds: string[];
  onToggleNote: (note: Note) => {
    added: boolean;
    limitReached: boolean;
    tier: NoteTier;
  };
}

export function NotePickerSection({
  notes,
  selectedTopIds,
  selectedHeartIds,
  selectedBaseIds,
  onToggleNote,
}: NotePickerSectionProps) {
  const [activeTier, setActiveTier] = useState<NoteTier>("top");
  const [selectedFamily, setSelectedFamily] = useState<ScentFamily | "All">(
    "All"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [limitNotice, setLimitNotice] = useState<string | null>(null);

  const tierCounts: Record<NoteTier, number> = {
    top: selectedTopIds.length,
    heart: selectedHeartIds.length,
    base: selectedBaseIds.length,
  };

  const selectedIdSet = useMemo(
    () => new Set([...selectedTopIds, ...selectedHeartIds, ...selectedBaseIds]),
    [selectedTopIds, selectedHeartIds, selectedBaseIds]
  );

  const selectedNotes = useMemo(
    () => notes.filter((note) => selectedIdSet.has(note.id)),
    [notes, selectedIdSet]
  );

  // Filter notes by active tier, family, and search query
  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return notes.filter((note) => {
      if (note.tier !== activeTier) return false;
      if (selectedFamily !== "All" && note.family !== selectedFamily) {
        return false;
      }
      if (!q) return true;
      return (
        note.name.toLowerCase().includes(q) ||
        note.family.toLowerCase().includes(q) ||
        note.description.toLowerCase().includes(q) ||
        note.origin.toLowerCase().includes(q)
      );
    });
  }, [notes, activeTier, selectedFamily, searchQuery]);

  const handleSelectTier = (tier: NoteTier) => {
    setActiveTier(tier);
    setLimitNotice(null);
  };

  const handleCardClick = (note: Note) => {
    const result = onToggleNote(note);
    if (result.limitReached) {
      setLimitNotice(
        `Up to ${BRAND.maxNotesPerTier} ${TIER_META[note.tier].shortLabel.toLowerCase()} notes keep the accord balanced. Deselect one to substitute ${note.name}.`
      );
    } else {
      setLimitNotice(null);
    }
  };

  return (
    <section aria-labelledby="step-notes-heading" className="scroll-mt-24">
      {/* Section Header */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne">
            Step 01
          </p>
          <h2
            id="step-notes-heading"
            className="mt-1 font-serif text-3xl font-normal tracking-tight text-sumi"
          >
            Olfactory <em className="italic">Notes</em>
          </h2>
        </div>
        <p className="font-mono text-[11px] text-stone">
          {TIER_META[activeTier].timing}
        </p>
      </div>

      {/* Sticky Tier Tabs & Live Composition Bar beneath Navbar */}
      <div className="sticky top-16 z-20 -mx-4 mt-5 border-y border-travertine bg-washi/95 px-4 backdrop-blur-md sm:-mx-6 sm:px-6 lg:mx-0 lg:mt-6 lg:bg-washi/95 lg:px-0">
        <div
          role="tablist"
          aria-label="Olfactory note tiers"
          className="grid grid-cols-3 divide-x divide-travertine/60 sm:divide-x-0"
        >
          {(["top", "heart", "base"] as NoteTier[]).map((tier) => {
            const isActive = activeTier === tier;
            const count = tierCounts[tier];

            return (
              <button
                key={tier}
                type="button"
                role="tab"
                id={`tier-tab-${tier}`}
                aria-selected={isActive}
                onClick={() => handleSelectTier(tier)}
                className={`relative flex min-h-[48px] items-center justify-center gap-1 px-1.5 py-3 text-[11px] uppercase tracking-[0.08em] transition-colors duration-300 ease-out sm:gap-2 sm:px-2 sm:text-xs sm:tracking-[0.18em] ${
                  isActive ? "text-sumi" : "text-stone hover:text-sumi"
                }`}
              >
                <span className="font-mono text-[10px] text-stone sm:text-[11px]">
                  {TIER_META[tier].index}
                </span>
                <span className="sm:hidden">{TIER_META[tier].shortLabel}</span>
                <span className="hidden sm:inline">
                  {TIER_META[tier].label}
                </span>
                <span
                  className={`rounded-[2px] px-1 py-0.5 font-mono text-[10px] sm:px-1.5 ${
                    count > 0
                      ? "bg-champagne/15 text-sumi"
                      : "bg-linen text-stone"
                  }`}
                >
                  {count}/{BRAND.maxNotesPerTier}
                </span>

                {/* Active Champagne Underline */}
                <span
                  className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-champagne transition-all duration-300 ease-out ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <ScentProfileBar
          id="creator-live-composition-bar"
          selectedNotes={selectedNotes}
          variant="sticky"
        />
      </div>

      {/* Scent-Family Filter Bar (Horizontally scrollable single row on mobile) & Search */}
      <div className="mt-5 space-y-3">
        <div
          className="no-scrollbar -mx-4 flex items-center gap-1.5 overflow-x-auto whitespace-nowrap px-4 pb-1 sm:mx-0 sm:px-0"
          role="group"
          aria-label="Filter by scent family"
        >
          {(["All", ...ALL_SCENT_FAMILIES] as const).map((family) => {
            const isActive = selectedFamily === family;
            return (
              <button
                key={family}
                type="button"
                onClick={() => setSelectedFamily(family)}
                className={`min-h-[36px] shrink-0 rounded-[2px] border px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] transition-all duration-300 ease-out ${
                  isActive
                    ? "border-sumi bg-sumi text-washi"
                    : "border-travertine bg-washi text-stone hover:border-stone/60 hover:text-sumi"
                }`}
              >
                {family}
              </button>
            );
          })}
        </div>

        {/* Instant Search Input */}
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone"
            strokeWidth={1.25}
          />
          <input
            type="text"
            id="note-search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search ${TIER_META[activeTier].label.toLowerCase()} by name or scent family...`}
            className="min-h-[44px] w-full rounded-[2px] border border-travertine bg-washi py-2.5 pl-10 pr-10 text-[16px] text-sumi placeholder:text-stone/70 transition-colors duration-300 focus:border-champagne focus:outline-none sm:text-sm"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear note search"
              className="absolute right-1.5 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center text-stone transition-colors hover:text-sumi"
            >
              <X className="h-4 w-4" strokeWidth={1.25} />
            </button>
          )}
        </div>
      </div>

      {/* Polite Soft-Cap Inline Notice */}
      {limitNotice && (
        <div
          role="status"
          className="animate-fade-in mt-4 flex items-center justify-between gap-3 rounded-[2px] border border-champagne/60 bg-[#C5A059]/[0.08] px-4 py-3"
        >
          <p className="text-xs leading-relaxed text-sumi">{limitNotice}</p>
          <button
            type="button"
            onClick={() => setLimitNotice(null)}
            aria-label="Dismiss message"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center text-stone hover:text-sumi"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>
      )}

      {/* Note Cards Grid: 2 cols mobile, 3 cols desktop */}
      {filteredNotes.length === 0 ? (
        <div className="mt-6 rounded-[2px] border border-travertine bg-linen/40 px-6 py-12 text-center">
          <p className="font-serif text-xl text-sumi">
            No {TIER_META[activeTier].label.toLowerCase()} match this filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedFamily("All");
              setSearchQuery("");
            }}
            className="mt-4 rounded-[2px] border border-travertine bg-washi px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-sumi transition-colors hover:border-sumi"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3.5">
          {filteredNotes.map((note) => {
            const isSelected = selectedIdSet.has(note.id);
            return (
              <button
                key={note.id}
                type="button"
                id={`note-card-${note.id}`}
                aria-pressed={isSelected}
                onClick={() => handleCardClick(note)}
                className={`group relative flex min-h-[148px] flex-col justify-between rounded-[2px] border p-3.5 text-left transition-all duration-300 ease-out sm:min-h-[164px] sm:p-4 ${
                  isSelected
                    ? "border-champagne bg-[#C5A059]/[0.07]"
                    : "border-travertine bg-washi hover:border-stone/50 hover:bg-linen/40"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                      {note.family}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] border transition-all duration-300 ease-out ${
                        isSelected
                          ? "border-champagne bg-champagne text-washi"
                          : "border-travertine bg-transparent text-transparent group-hover:border-stone/40"
                      }`}
                    >
                      <Check className="h-3 w-3" strokeWidth={2} />
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-lg font-medium leading-snug text-sumi sm:text-xl">
                    {note.name}
                  </h3>

                  <p className="mt-1.5 line-clamp-3 text-[11px] leading-relaxed text-stone sm:text-xs">
                    {note.description}
                  </p>
                </div>

                {/* Subtle Origin & Intensity Footer */}
                <div className="mt-3 flex items-center justify-between gap-2 border-t border-travertine/70 pt-2.5">
                  <span className="truncate font-mono text-[10px] text-stone">
                    {note.origin}
                  </span>
                  <span
                    className="flex shrink-0 items-center gap-0.5"
                    aria-label={`Intensity ${note.intensity} of 5`}
                    title={`Intensity ${note.intensity}/5`}
                  >
                    {[1, 2, 3, 4, 5].map((level) => (
                      <span
                        key={level}
                        className={`h-2 w-[2px] ${
                          level <= note.intensity
                            ? isSelected
                              ? "bg-champagne"
                              : "bg-sumi/65"
                            : "bg-travertine"
                        }`}
                      />
                    ))}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
