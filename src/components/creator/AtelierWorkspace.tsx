"use client";

import React, { useMemo, useState } from "react";
import { BookOpen, Sparkles } from "lucide-react";
import { BRAND } from "@/config/brand";
import { useAtelier } from "@/context/AtelierContext";
import { formatPrice, generateFormulaCode } from "@/lib/fragrance-utils";
import type {
  BottleOption,
  Note,
  ReferenceFragrance,
} from "@/types/fragrance";
import { InspirationDrawer } from "@/components/inspiration/InspirationDrawer";
import { AccordSummaryContent } from "./AccordSummaryContent";
import { MobileAccordBar } from "./MobileAccordBar";
import { NotePickerSection } from "./NotePickerSection";
import { PersonalizationSection } from "./PersonalizationSection";
import { VesselSelectorSection } from "./VesselSelectorSection";

interface AtelierWorkspaceProps {
  notes: Note[];
  bottles: BottleOption[];
  references: ReferenceFragrance[];
}

export function AtelierWorkspace({
  notes,
  bottles,
  references,
}: AtelierWorkspaceProps) {
  const {
    draft,
    toggleNote,
    removeNoteById,
    setBottleId,
    setCustomName,
    setDedicationLine,
    resetBlend,
    addCustomBlendToBag,
  } = useAtelier();

  const [inspirationOpen, setInspirationOpen] = useState(false);

  const noteMap = useMemo(
    () => new Map(notes.map((note) => [note.id, note])),
    [notes]
  );

  const selectedTopNotes = useMemo(
    () =>
      draft.topNoteIds
        .map((id) => noteMap.get(id))
        .filter((n): n is Note => Boolean(n)),
    [draft.topNoteIds, noteMap]
  );

  const selectedHeartNotes = useMemo(
    () =>
      draft.heartNoteIds
        .map((id) => noteMap.get(id))
        .filter((n): n is Note => Boolean(n)),
    [draft.heartNoteIds, noteMap]
  );

  const selectedBaseNotes = useMemo(
    () =>
      draft.baseNoteIds
        .map((id) => noteMap.get(id))
        .filter((n): n is Note => Boolean(n)),
    [draft.baseNoteIds, noteMap]
  );

  const totalNotes =
    selectedTopNotes.length +
    selectedHeartNotes.length +
    selectedBaseNotes.length;

  const selectedBottle = useMemo(
    () => bottles.find((b) => b.id === draft.bottleId) ?? bottles[1] ?? bottles[0],
    [bottles, draft.bottleId]
  );

  const inspiredByRef = useMemo(
    () =>
      draft.inspiredById
        ? references.find((r) => r.id === draft.inspiredById) ?? null
        : null,
    [draft.inspiredById, references]
  );

  const formulaCode = useMemo(
    () =>
      generateFormulaCode([
        ...draft.topNoteIds,
        ...draft.heartNoteIds,
        ...draft.baseNoteIds,
      ]),
    [draft.topNoteIds, draft.heartNoteIds, draft.baseNoteIds]
  );

  const handleAddToBag = () => {
    if (totalNotes === 0 || !selectedBottle) return;
    addCustomBlendToBag(selectedBottle, notes);
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-28 pt-8 sm:px-6 lg:px-10 lg:pb-20 lg:pt-12">
      {/* Editorial Atelier Top Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-travertine pb-8 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
            The Atelier · {BRAND.concentrationLabel} Bespoke Compounding
          </p>
          <h1 className="mt-2 font-serif text-4xl font-light tracking-tight text-sumi sm:text-5xl">
            <em className="italic">Craft Your</em> SIGNATURE
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone">
            Compose a quiet, personal fragrance by balancing Top, Heart, and
            Base raw materials—bottled to order in optical flint glass.
          </p>
        </div>

        {/* Start from an Icon Trigger */}
        <div className="flex flex-col items-start gap-2 md:items-end">
          <button
            type="button"
            id="start-from-icon-button"
            onClick={() => setInspirationOpen(true)}
            className="inline-flex min-h-[44px] items-center gap-2.5 rounded-[2px] border border-champagne bg-washi px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-sumi transition-all duration-300 ease-out hover:bg-[#C5A059]/[0.10]"
          >
            <BookOpen className="h-4 w-4 text-champagne" strokeWidth={1.25} />
            <span>Start from an Icon</span>
          </button>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
            10 Iconic Olfactory References
          </span>
        </div>
      </div>

      {/* Main Two-Column Split Atelier */}
      <div className="mt-8 lg:mt-10 lg:grid lg:grid-cols-12 lg:items-start lg:gap-12">
        {/* Left Column: Interactive Workspace */}
        <div className="space-y-12 lg:col-span-7 xl:col-span-8">
          <NotePickerSection
            notes={notes}
            selectedTopIds={draft.topNoteIds}
            selectedHeartIds={draft.heartNoteIds}
            selectedBaseIds={draft.baseNoteIds}
            onToggleNote={toggleNote}
          />

          <VesselSelectorSection
            bottles={bottles}
            selectedBottle={selectedBottle}
            onSelectBottle={setBottleId}
          />

          <PersonalizationSection
            bottle={selectedBottle}
            customName={draft.customName}
            dedicationLine={draft.dedicationLine}
            formulaCode={formulaCode}
            onChangeName={setCustomName}
            onChangeDedication={setDedicationLine}
          />
        </div>

        {/* Right Column: Sticky "Your Accord" Preview Panel (Desktop >= lg) */}
        <aside
          aria-label="Your Accord live preview"
          className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block xl:col-span-4"
        >
          <div className="rounded-[2px] border border-travertine bg-washi p-6">
            <div className="mb-5 flex items-baseline justify-between border-b border-travertine pb-4">
              <div className="flex items-center gap-2">
                <Sparkles
                  className="h-3.5 w-3.5 text-champagne"
                  strokeWidth={1.25}
                />
                <h2 className="atelier-label text-sumi">Your Accord</h2>
              </div>
              <span className="font-mono text-xs text-sumi">
                {formatPrice(selectedBottle.priceCents)}
              </span>
            </div>

            <AccordSummaryContent
              bottle={selectedBottle}
              customName={draft.customName}
              dedicationLine={draft.dedicationLine}
              topNotes={selectedTopNotes}
              heartNotes={selectedHeartNotes}
              baseNotes={selectedBaseNotes}
              inspiredByLabel={
                inspiredByRef
                  ? `${inspiredByRef.brand} ${inspiredByRef.name}`
                  : null
              }
              onRemoveNote={removeNoteById}
              onResetBlend={resetBlend}
            />

            {/* Primary CTA */}
            <div className="mt-6 border-t border-travertine pt-5">
              <button
                type="button"
                id="desktop-add-blend-cta"
                disabled={totalNotes === 0}
                onClick={handleAddToBag}
                className={`flex min-h-[48px] w-full items-center justify-center rounded-[2px] px-6 text-xs uppercase tracking-[0.18em] transition-all duration-300 ease-out ${
                  totalNotes > 0
                    ? "bg-sumi text-washi hover:bg-sumi/90"
                    : "cursor-not-allowed border border-travertine bg-linen text-stone"
                }`}
              >
                {`Add Custom Blend to Bag — ${formatPrice(selectedBottle.priceCents)}`}
              </button>
              <p className="mt-2.5 text-center text-[11px] text-stone">
                {totalNotes === 0
                  ? "Select at least 1 olfactory note to unlock compounding."
                  : "Hand-blended to order at 20% Eau de Parfum concentration."}
              </p>
            </div>
          </div>
        </aside>
      </div>

      {/* Mobile Sticky Bottom Bar + Slide-Up Sheet (< lg) */}
      <MobileAccordBar
        bottle={selectedBottle}
        customName={draft.customName}
        dedicationLine={draft.dedicationLine}
        topNotes={selectedTopNotes}
        heartNotes={selectedHeartNotes}
        baseNotes={selectedBaseNotes}
        inspiredByLabel={
          inspiredByRef
            ? `${inspiredByRef.brand} ${inspiredByRef.name}`
            : null
        }
        totalNotes={totalNotes}
        onRemoveNote={removeNoteById}
        onResetBlend={resetBlend}
        onAddToBag={handleAddToBag}
      />

      {/* Olfactory Inspiration Slide-Over Drawer */}
      <InspirationDrawer
        isOpen={inspirationOpen}
        onClose={() => setInspirationOpen(false)}
        references={references}
        notes={notes}
      />
    </div>
  );
}
