"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, ChevronDown, Search, Sparkles, X } from "lucide-react";
import { useAtelier } from "@/context/AtelierContext";
import { ALL_SCENT_FAMILIES, computeScentProfile } from "@/lib/fragrance-utils";
import type {
  Note,
  ReferenceFragrance,
  ScentFamily,
} from "@/types/fragrance";

interface InspirationBrowserProps {
  references: ReferenceFragrance[];
  notes: Note[];
  mode: "drawer" | "page";
  onSelectComplete?: () => void;
}

export function InspirationBrowser({
  references,
  notes,
  mode,
  onSelectComplete,
}: InspirationBrowserProps) {
  const router = useRouter();
  const { loadReferenceAccord } = useAtelier();
  const [query, setQuery] = useState("");
  const [selectedFamily, setSelectedFamily] = useState<ScentFamily | "All">(
    "All"
  );
  const [selectedHouse, setSelectedHouse] = useState<string>("All");
  const [expandedId, setExpandedId] = useState<string | null>(
    mode === "page" ? references[0]?.id ?? null : null
  );

  const noteMap = useMemo(
    () => new Map(notes.map((note) => [note.id, note])),
    [notes]
  );

  const houses = useMemo(() => {
    const unique = Array.from(new Set(references.map((r) => r.brand)));
    return unique.sort((a, b) => a.localeCompare(b));
  }, [references]);

  const filteredReferences = useMemo(() => {
    const q = query.trim().toLowerCase();
    return references.filter((ref) => {
      if (selectedFamily !== "All" && ref.primaryFamily !== selectedFamily) {
        return false;
      }
      if (selectedHouse !== "All" && ref.brand !== selectedHouse) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        ref.brand,
        ref.name,
        ref.primaryFamily,
        ref.swatchName,
        ref.description,
        ...ref.vibeTags,
        ...ref.displayNotes.top,
        ...ref.displayNotes.heart,
        ...ref.displayNotes.base,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [references, query, selectedFamily, selectedHouse]);

  const handleRemix = (reference: ReferenceFragrance) => {
    loadReferenceAccord(reference);
    if (mode === "page") {
      router.push("/");
    } else if (onSelectComplete) {
      onSelectComplete();
    }
  };

  const resolveNotes = (ids: string[]): Note[] =>
    ids.map((id) => noteMap.get(id)).filter((n): n is Note => Boolean(n));

  const hasActiveFilters =
    query.trim().length > 0 ||
    selectedFamily !== "All" ||
    selectedHouse !== "All";

  return (
    <div className="flex flex-col">
      {/* Search Bar */}
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone"
          strokeWidth={1.25}
        />
        <input
          type="text"
          id={`inspiration-search-${mode}`}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search house, fragrance, note, or mood (e.g. Byredo, Matcha, Suede)..."
          className="min-h-[44px] w-full rounded-[2px] border border-travertine bg-washi py-2.5 pl-10 pr-10 text-[16px] text-sumi placeholder:text-stone/70 transition-colors duration-300 focus:border-champagne focus:outline-none sm:text-sm"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-1.5 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center text-stone transition-colors hover:text-sumi"
          >
            <X className="h-4 w-4" strokeWidth={1.25} />
          </button>
        )}
      </div>

      {/* Scent-Family Quick Filter Chips */}
      <div className="mt-3.5 space-y-2.5">
        <div
          className="no-scrollbar flex items-center gap-1.5 overflow-x-auto whitespace-nowrap pb-0.5"
          role="group"
          aria-label="Filter references by scent family"
        >
          {(["All", ...ALL_SCENT_FAMILIES] as const).map((family) => {
            const isActive = selectedFamily === family;
            return (
              <button
                key={family}
                type="button"
                onClick={() => setSelectedFamily(family)}
                className={`min-h-[34px] shrink-0 rounded-[2px] border px-3 py-1 text-[10px] uppercase tracking-[0.16em] transition-all duration-300 ease-out ${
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

        {/* House Quick Filter Chips */}
        <div
          className={`no-scrollbar flex items-center gap-1.5 overflow-x-auto whitespace-nowrap pb-0.5 ${
            mode === "page" ? "sm:flex-wrap sm:overflow-visible sm:whitespace-normal" : ""
          }`}
          role="group"
          aria-label="Filter references by house"
        >
          <button
            type="button"
            onClick={() => setSelectedHouse("All")}
            className={`min-h-[32px] shrink-0 rounded-[2px] border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-all duration-300 ease-out ${
              selectedHouse === "All"
                ? "border-champagne bg-[#C5A059]/[0.12] text-sumi"
                : "border-travertine/80 bg-linen/45 text-stone hover:border-stone/50 hover:text-sumi"
            }`}
          >
            All Houses
          </button>
          {houses.map((house) => {
            const isActive = selectedHouse === house;
            return (
              <button
                key={house}
                type="button"
                onClick={() => setSelectedHouse(house)}
                className={`min-h-[32px] shrink-0 rounded-[2px] border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-all duration-300 ease-out ${
                  isActive
                    ? "border-champagne bg-[#C5A059]/[0.12] text-sumi"
                    : "border-travertine/80 bg-linen/45 text-stone hover:border-stone/50 hover:text-sumi"
                }`}
              >
                {house}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-b border-travertine pb-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-stone">
          {filteredReferences.length}{" "}
          {filteredReferences.length === 1
            ? "Reference Study"
            : "Reference Studies"}
        </p>

        {hasActiveFilters ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedFamily("All");
              setSelectedHouse("All");
            }}
            className="font-mono text-[10px] uppercase tracking-[0.14em] text-sumi underline decoration-champagne underline-offset-4 hover:opacity-75"
          >
            Reset Filters
          </button>
        ) : (
          <p className="text-[11px] text-stone">
            Select an icon to inspect its pyramid
          </p>
        )}
      </div>

      {/* Reference List / Grid */}
      {filteredReferences.length === 0 ? (
        <div className="py-14 text-center">
          <p className="font-serif text-xl text-sumi">
            No olfactory studies match your filters
          </p>
          <p className="mt-2 text-xs text-stone">
            Try clearing a house or family filter, or searching for a note like
            Hinoki, Matcha, Rose, or Vanilla.
          </p>
        </div>
      ) : (
        <div
          className={
            mode === "page"
              ? "mt-6 grid grid-cols-1 items-start gap-5 md:grid-cols-2 xl:grid-cols-3"
              : "mt-4 space-y-3"
          }
        >
          {filteredReferences.map((ref) => {
            const isExpanded = expandedId === ref.id;
            const mappedTopNotes = resolveNotes(ref.mappedNoteIds.top);
            const mappedHeartNotes = resolveNotes(ref.mappedNoteIds.heart);
            const mappedBaseNotes = resolveNotes(ref.mappedNoteIds.base);
            const allMappedNotes = [
              ...mappedTopNotes,
              ...mappedHeartNotes,
              ...mappedBaseNotes,
            ];
            const profile = computeScentProfile(allMappedNotes);

            return (
              <article
                key={ref.id}
                className={`rounded-[2px] border transition-all duration-300 ease-out ${
                  isExpanded
                    ? "border-champagne bg-[#C5A059]/[0.04]"
                    : "border-travertine bg-washi hover:border-stone/50"
                }`}
              >
                <button
                  type="button"
                  id={`ref-card-${ref.id}`}
                  onClick={() =>
                    setExpandedId((prev) => (prev === ref.id ? null : ref.id))
                  }
                  aria-expanded={isExpanded}
                  className="flex w-full items-start justify-between gap-3.5 p-5 text-left"
                >
                  <div className="min-w-0 flex-1">
                    {/* Minimalist Scent-Family Swatch + House Label */}
                    <div className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="h-3 w-3 shrink-0 rounded-[1px] border border-sumi/10"
                        style={{ backgroundColor: ref.swatchColor }}
                        title={`${ref.swatchName} · ${ref.primaryFamily}`}
                      />
                      <p className="truncate font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                        {ref.brand}
                      </p>
                    </div>

                    <h3 className="mt-2 font-serif text-2xl font-normal leading-snug tracking-tight text-sumi">
                      {ref.name}
                    </h3>

                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-stone/85">
                      {ref.primaryFamily} · {ref.swatchName}
                    </p>

                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-stone">
                      {ref.description}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {ref.vibeTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-[2px] border border-travertine bg-linen/70 px-2 py-0.5 text-[10px] uppercase tracking-[0.13em] text-stone"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span
                    className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border border-travertine text-stone transition-transform duration-300 ease-out ${
                      isExpanded ? "rotate-180 border-champagne text-sumi" : ""
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" strokeWidth={1.25} />
                  </span>
                </button>

                {isExpanded && (
                  <div className="animate-fade-in border-t border-travertine/80 px-5 pb-5 pt-4">
                    {/* Authentic Display Note Pyramid */}
                    <div className="space-y-2.5">
                      <p className="atelier-label text-stone">
                        Reference Pyramid
                      </p>

                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                        <div className="rounded-[2px] border border-travertine/80 bg-washi p-2.5">
                          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-stone">
                            Top
                          </p>
                          <p className="mt-1 text-[11px] leading-relaxed text-sumi">
                            {ref.displayNotes.top.join(" · ")}
                          </p>
                        </div>

                        <div className="rounded-[2px] border border-travertine/80 bg-washi p-2.5">
                          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-stone">
                            Heart
                          </p>
                          <p className="mt-1 text-[11px] leading-relaxed text-sumi">
                            {ref.displayNotes.heart.join(" · ")}
                          </p>
                        </div>

                        <div className="rounded-[2px] border border-travertine/80 bg-washi p-2.5">
                          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-stone">
                            Base
                          </p>
                          <p className="mt-1 text-[11px] leading-relaxed text-sumi">
                            {ref.displayNotes.base.join(" · ")}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Scent Profile Bar (computed from Atelier mapped notes) */}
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
                              title={`${seg.family} ${seg.percentage}%`}
                            />
                          ))}
                        </div>
                        <p className="mt-1.5 font-mono text-[10px] text-stone">
                          {profile
                            .map((seg) => `${seg.family} ${seg.percentage}%`)
                            .join(" · ")}
                        </p>
                      </div>
                    )}

                    {/* Compact Atelier Mapping Preview */}
                    <p className="mt-3 border-l-2 border-champagne/60 pl-2.5 text-[11px] leading-snug text-stone">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-sumi">
                        Atelier Canvas:{" "}
                      </span>
                      {allMappedNotes.map((n) => n.name).join(" · ")}
                    </p>

                    {/* Remix CTA */}
                    <button
                      type="button"
                      onClick={() => handleRemix(ref)}
                      className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[2px] bg-sumi px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-washi transition-colors duration-300 ease-out hover:bg-sumi/90"
                    >
                      <Sparkles
                        className="h-3.5 w-3.5 text-champagne"
                        strokeWidth={1.5}
                      />
                      <span>Remix This Accord</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.25} />
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
