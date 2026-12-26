"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  BookOpen,
  FlaskConical,
  Share2,
  Sparkles,
} from "lucide-react";
import { BRAND } from "@/config/brand";
import { useAtelier } from "@/context/AtelierContext";
import { formatPrice, generateFormulaCode } from "@/lib/fragrance-utils";
import { decodeBlendFromSearchParams } from "@/lib/fragrance/share";
import type { QuizResult } from "@/lib/fragrance/quiz";
import type {
  BottleOption,
  Note,
  ReferenceFragrance,
} from "@/types/fragrance";
import { InspirationDrawer } from "@/components/inspiration/InspirationDrawer";
import { ScentQuizModal } from "@/components/quiz/ScentQuizModal";
import { DiscoveryTrioTray } from "@/components/trio/DiscoveryTrioTray";
import { FormulaCardModal } from "@/components/vault/FormulaCardModal";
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

function UrlFormulaHydrator({
  notes,
  bottles,
}: {
  notes: Note[];
  bottles: BottleOption[];
}) {
  const searchParams = useSearchParams();
  const { loadCustomFormula } = useAtelier();
  const processedQueryRef = useRef<string | null>(null);

  useEffect(() => {
    const queryString = searchParams.toString();
    if (!queryString || processedQueryRef.current === queryString) return;

    const decoded = decodeBlendFromSearchParams(searchParams, notes, bottles);
    if (!decoded) return;

    processedQueryRef.current = queryString;
    loadCustomFormula(
      {
        topNoteIds: decoded.topNoteIds,
        heartNoteIds: decoded.heartNoteIds,
        baseNoteIds: decoded.baseNoteIds,
        bottleId: decoded.bottleId,
        customName: decoded.customName,
        dedicationLine: decoded.dedicationLine,
        inspiredById: null,
      },
      "Archived formula loaded — reorder or customize."
    );

    // Strip query string gently so subsequent edits never re-trigger hydration
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", "/");
    }
  }, [searchParams, notes, bottles, loadCustomFormula]);

  return null;
}

export function AtelierWorkspace({
  notes,
  bottles,
  references,
}: AtelierWorkspaceProps) {
  const {
    draft,
    trioSlots,
    toggleNote,
    removeNoteById,
    setBottleId,
    setCustomName,
    setDedicationLine,
    loadCustomFormula,
    resetBlend,
    saveDraftToTrio,
    addCustomBlendToBag,
    showToast,
  } = useAtelier();

  const [inspirationOpen, setInspirationOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [formulaCardOpen, setFormulaCardOpen] = useState(false);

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
    () =>
      bottles.find((b) => b.id === draft.bottleId) ?? bottles[1] ?? bottles[0],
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

  const handleSaveToTrio = () => {
    saveDraftToTrio(notes);
  };

  const handleApplyQuizAccord = (result: QuizResult) => {
    loadCustomFormula(
      {
        topNoteIds: result.topNoteIds,
        heartNoteIds: result.heartNoteIds,
        baseNoteIds: result.baseNoteIds,
        customName: result.profileName.toUpperCase(),
        inspiredById: null,
      },
      `"${result.profileName}" loaded — customize to make it yours.`
    );
  };

  const trioFull = trioSlots.length >= BRAND.discoveryTrioMaxSlots;

  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-28 pt-8 sm:px-6 lg:px-10 lg:pb-20 lg:pt-12">
      {/* URL Query Param Hydrator wrapped in Suspense for Next.js 16 static prerendering */}
      <Suspense fallback={null}>
        <UrlFormulaHydrator notes={notes} bottles={bottles} />
      </Suspense>

      {/* Editorial Atelier Top Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-travertine pb-8 lg:flex-row lg:items-end">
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

        {/* Starting Pathways: Start from an Icon + 30-Second Scent Quiz */}
        <div className="flex flex-col items-start gap-2.5 lg:items-end">
          <div className="flex w-full flex-wrap items-center gap-2.5 lg:w-auto lg:justify-end">
            <button
              type="button"
              id="start-from-icon-button"
              onClick={() => setInspirationOpen(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-champagne bg-washi px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-sumi transition-all duration-300 ease-out hover:bg-[#C5A059]/[0.10] sm:px-5"
            >
              <BookOpen className="h-4 w-4 text-champagne" strokeWidth={1.25} />
              <span>Start from an Icon</span>
            </button>

            <button
              type="button"
              id="open-scent-quiz-button"
              onClick={() => setQuizOpen(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-travertine bg-linen/60 px-4 py-2.5 text-xs tracking-wide text-sumi transition-all duration-300 ease-out hover:border-champagne hover:bg-washi"
            >
              <Sparkles className="h-3.5 w-3.5 text-champagne" strokeWidth={1.25} />
              <span>Not sure where to start? Take the 30-Second Scent Quiz</span>
            </button>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
            50 Iconic Olfactory References · Guided 3-Step Starting Accord
          </span>
        </div>
      </div>

      {/* Collapsible Discovery Trio Tray (visible once 1+ slot is saved) */}
      <DiscoveryTrioTray />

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

            {/* Oversight Copy + Primary & Secondary CTAs */}
            <div className="mt-6 space-y-3 border-t border-travertine pt-5">
              <p className="text-center text-[11px] italic leading-relaxed text-stone">
                {BRAND.perfumerOversightLine}
              </p>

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
                {`Add Custom Blend to Bag — ${formatPrice(
                  selectedBottle.priceCents
                )}`}
              </button>

              <button
                type="button"
                id="desktop-save-trio-cta"
                disabled={totalNotes === 0 || trioFull}
                onClick={handleSaveToTrio}
                className={`flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[2px] border px-4 text-[11px] uppercase tracking-[0.13em] transition-all duration-300 ease-out ${
                  totalNotes > 0 && !trioFull
                    ? "border-champagne bg-washi text-sumi hover:bg-[#C5A059]/[0.10]"
                    : "cursor-not-allowed border-travertine bg-linen/50 text-stone"
                }`}
              >
                <FlaskConical
                  className="h-3.5 w-3.5 shrink-0 text-champagne"
                  strokeWidth={1.25}
                />
                <span className="truncate">
                  {`Save to Discovery Trio (3 × 5ml — ${formatPrice(
                    BRAND.discoveryTrioPriceCents
                  )})`}
                </span>
                <span className="shrink-0 font-mono text-[10px] text-stone">
                  {trioSlots.length}/{BRAND.discoveryTrioMaxSlots}
                </span>
              </button>

              <p className="text-center text-[10px] text-stone">
                Includes a {formatPrice(BRAND.discoveryTrioCreditCents)} credit
                toward your favorite full-size bottle.
              </p>

              <button
                type="button"
                id="desktop-share-formula-card"
                onClick={() => setFormulaCardOpen(true)}
                className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-[2px] border border-travertine bg-transparent px-4 text-[11px] uppercase tracking-[0.16em] text-stone transition-colors duration-300 hover:border-sumi hover:text-sumi"
              >
                <Share2 className="h-3.5 w-3.5 text-champagne" strokeWidth={1.25} />
                <span>Share / Formula Card</span>
              </button>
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
        trioSlotCount={trioSlots.length}
        onRemoveNote={removeNoteById}
        onResetBlend={resetBlend}
        onAddToBag={handleAddToBag}
        onSaveToTrio={handleSaveToTrio}
        onOpenFormulaCard={() => setFormulaCardOpen(true)}
      />

      {/* Olfactory Inspiration Slide-Over Drawer */}
      <InspirationDrawer
        isOpen={inspirationOpen}
        onClose={() => setInspirationOpen(false)}
        references={references}
        notes={notes}
      />

      {/* 30-Second Scent Quiz Modal */}
      <ScentQuizModal
        isOpen={quizOpen}
        onClose={() => setQuizOpen(false)}
        notes={notes}
        onApplyAccord={handleApplyQuizAccord}
      />

      {/* Tactile Formula Card & Share Modal */}
      <FormulaCardModal
        isOpen={formulaCardOpen}
        onClose={() => setFormulaCardOpen(false)}
        draft={draft}
        bottle={selectedBottle}
        topNotes={selectedTopNotes}
        heartNotes={selectedHeartNotes}
        baseNotes={selectedBaseNotes}
        allNotes={notes}
        onCopied={showToast}
      />
    </div>
  );
}
