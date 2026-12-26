"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles, X } from "lucide-react";
import { computeScentProfile } from "@/lib/fragrance-utils";
import {
  generateQuizAccord,
  QUIZ_ATMOSPHERE_OPTIONS,
  QUIZ_PRESENCE_OPTIONS,
  QUIZ_TWIST_OPTIONS,
  type QuizAtmosphereId,
  type QuizPresenceId,
  type QuizResult,
  type QuizTwistId,
} from "@/lib/fragrance/quiz";
import type { Note } from "@/types/fragrance";

interface ScentQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  notes: Note[];
  onApplyAccord: (result: QuizResult) => void;
}

type QuizStep = 1 | 2 | 3 | 4;

export function ScentQuizModal({
  isOpen,
  onClose,
  notes,
  onApplyAccord,
}: ScentQuizModalProps) {
  const [step, setStep] = useState<QuizStep>(1);
  const [atmosphere, setAtmosphere] = useState<QuizAtmosphereId | null>(null);
  const [presence, setPresence] = useState<QuizPresenceId | null>(null);
  const [twist, setTwist] = useState<QuizTwistId | null>(null);

  const noteMap = useMemo(
    () => new Map(notes.map((n) => [n.id, n])),
    [notes]
  );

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

  const quizResult = useMemo(() => {
    if (!atmosphere || !presence || !twist) return null;
    return generateQuizAccord({ atmosphere, presence, twist });
  }, [atmosphere, presence, twist]);

  const resolvedNotes = useMemo(() => {
    if (!quizResult) return null;
    const pick = (ids: string[]) =>
      ids.map((id) => noteMap.get(id)).filter((n): n is Note => Boolean(n));
    const top = pick(quizResult.topNoteIds);
    const heart = pick(quizResult.heartNoteIds);
    const base = pick(quizResult.baseNoteIds);
    return {
      top,
      heart,
      base,
      profile: computeScentProfile([...top, ...heart, ...base]),
    };
  }, [quizResult, noteMap]);

  if (!isOpen) return null;

  const handleReset = () => {
    setAtmosphere(null);
    setPresence(null);
    setTwist(null);
    setStep(1);
  };

  const handleOpenInAtelier = () => {
    if (!quizResult) return;
    onApplyAccord(quizResult);
    handleReset();
    onClose();
  };

  const progressLabel =
    step <= 3 ? `0${step} / 03` : "RESULT";
  const progressPercent = step === 1 ? 33 : step === 2 ? 66 : 100;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="30-Second Scent Quiz"
    >
      <div
        className="animate-fade-in fixed inset-0 bg-sumi/40 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="animate-fade-in relative flex h-[100dvh] w-full flex-col bg-washi sm:h-auto sm:max-h-[90dvh] sm:max-w-2xl sm:rounded-[2px] sm:border sm:border-travertine">
        {/* Sticky Header */}
        <div className="shrink-0 border-b border-travertine">
          <div className="flex h-16 items-center justify-between px-5 sm:px-7">
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-champagne" strokeWidth={1.25} />
              <span className="atelier-label text-sumi">
                Find Your Vibe ·{" "}
                <span className="font-mono text-stone">{progressLabel}</span>
              </span>
            </div>
            <button
              type="button"
              id="quiz-close-button"
              onClick={onClose}
              aria-label="Close scent quiz"
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-[2px] text-sumi transition-colors hover:bg-linen"
            >
              <X className="h-5 w-5" strokeWidth={1.25} />
            </button>
          </div>
          {/* Hairline Progress Bar */}
          <div className="h-[2px] w-full bg-linen">
            <div
              className="h-full bg-champagne transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 py-7 sm:px-8 sm:py-9">
          {step === 1 && (
            <div key="quiz-step-1" className="animate-fade-in">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne">
                Question 01
              </p>
              <h2 className="mt-2 font-serif text-3xl font-light tracking-tight text-sumi sm:text-4xl">
                Choose your <em className="italic">atmosphere</em>
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-stone sm:text-sm">
                Which quiet setting feels most natural on your skin?
              </p>

              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {QUIZ_ATMOSPHERE_OPTIONS.map((option) => {
                  const isSelected = atmosphere === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      id={`quiz-atmosphere-${option.id}`}
                      onClick={() => {
                        setAtmosphere(option.id);
                        setStep(2);
                      }}
                      className={`group flex min-h-[112px] flex-col justify-between rounded-[2px] border p-4 text-left transition-all duration-300 ease-out sm:p-5 ${
                        isSelected
                          ? "border-champagne bg-[#C5A059]/[0.07]"
                          : "border-travertine bg-washi hover:border-champagne/80 hover:bg-linen/50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-stone">
                          <span
                            aria-hidden="true"
                            className="h-2.5 w-2.5 rounded-[1px]"
                            style={{ backgroundColor: option.swatchColor }}
                          />
                          {option.familyTag}
                        </span>
                        <ArrowRight
                          className="h-3.5 w-3.5 text-stone transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-champagne"
                          strokeWidth={1.25}
                        />
                      </div>
                      <div className="mt-3">
                        <h3 className="font-serif text-xl font-normal text-sumi">
                          {option.label}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-stone">
                          {option.descriptor}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div key="quiz-step-2" className="animate-fade-in">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne">
                Question 02
              </p>
              <h2 className="mt-2 font-serif text-3xl font-light tracking-tight text-sumi sm:text-4xl">
                Desired <em className="italic">presence</em>
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-stone sm:text-sm">
                How closely should your fragrance sit to the wearer?
              </p>

              <div className="mt-7 space-y-3">
                {QUIZ_PRESENCE_OPTIONS.map((option) => {
                  const isSelected = presence === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      id={`quiz-presence-${option.id}`}
                      onClick={() => {
                        setPresence(option.id);
                        setStep(3);
                      }}
                      className={`group flex min-h-[82px] w-full items-center justify-between gap-4 rounded-[2px] border px-5 py-4 text-left transition-all duration-300 ease-out ${
                        isSelected
                          ? "border-champagne bg-[#C5A059]/[0.07]"
                          : "border-travertine bg-washi hover:border-champagne/80 hover:bg-linen/50"
                      }`}
                    >
                      <div>
                        <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-stone">
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 rounded-[1px]"
                            style={{ backgroundColor: option.swatchColor }}
                          />
                          {option.familyTag}
                        </span>
                        <h3 className="mt-1 font-serif text-2xl font-normal text-sumi">
                          {option.label}
                        </h3>
                        <p className="mt-0.5 text-xs text-stone">
                          {option.descriptor}
                        </p>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-stone transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-champagne"
                        strokeWidth={1.25}
                      />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setStep(1)}
                className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-stone transition-colors hover:text-sumi"
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.25} />
                <span>Back</span>
              </button>
            </div>
          )}

          {step === 3 && (
            <div key="quiz-step-3" className="animate-fade-in">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne">
                Question 03
              </p>
              <h2 className="mt-2 font-serif text-3xl font-light tracking-tight text-sumi sm:text-4xl">
                Signature <em className="italic">twist</em>
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-stone sm:text-sm">
                Pick the distinctive accent you want people to remember.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {QUIZ_TWIST_OPTIONS.map((option) => {
                  const isSelected = twist === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      id={`quiz-twist-${option.id}`}
                      onClick={() => {
                        setTwist(option.id);
                        setStep(4);
                      }}
                      className={`group flex min-h-[112px] flex-col justify-between rounded-[2px] border p-4 text-left transition-all duration-300 ease-out sm:p-5 ${
                        isSelected
                          ? "border-champagne bg-[#C5A059]/[0.07]"
                          : "border-travertine bg-washi hover:border-champagne/80 hover:bg-linen/50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-stone">
                          <span
                            aria-hidden="true"
                            className="h-2.5 w-2.5 rounded-[1px]"
                            style={{ backgroundColor: option.swatchColor }}
                          />
                          {option.familyTag}
                        </span>
                        <ArrowRight
                          className="h-3.5 w-3.5 text-stone transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-champagne"
                          strokeWidth={1.25}
                        />
                      </div>
                      <div className="mt-3">
                        <h3 className="font-serif text-xl font-normal text-sumi">
                          {option.label}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-stone">
                          {option.descriptor}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-stone transition-colors hover:text-sumi"
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.25} />
                <span>Back</span>
              </button>
            </div>
          )}

          {step === 4 && quizResult && resolvedNotes && (
            <div key="quiz-result" className="animate-fade-in">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne">
                Curated Starting Accord
              </p>
              <h2 className="mt-2 font-serif text-3xl font-light tracking-tight text-sumi sm:text-4xl">
                Your Starting Accord:{" "}
                <em className="italic">{quizResult.profileName}</em>
              </h2>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-stone">
                {quizResult.subtitle}
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone">
                {quizResult.description}
              </p>

              {/* Result Note Pyramid */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-[2px] border border-travertine bg-linen/50 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                    Top Notes
                  </p>
                  <p className="mt-2 font-serif text-lg leading-snug text-sumi">
                    {resolvedNotes.top.map((n) => n.name).join(" · ")}
                  </p>
                </div>
                <div className="rounded-[2px] border border-travertine bg-linen/50 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                    Heart Notes
                  </p>
                  <p className="mt-2 font-serif text-lg leading-snug text-sumi">
                    {resolvedNotes.heart.map((n) => n.name).join(" · ")}
                  </p>
                </div>
                <div className="rounded-[2px] border border-travertine bg-linen/50 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                    Base Notes
                  </p>
                  <p className="mt-2 font-serif text-lg leading-snug text-sumi">
                    {resolvedNotes.base.map((n) => n.name).join(" · ")}
                  </p>
                </div>
              </div>

              {/* Scent Profile Bar */}
              <div className="mt-5">
                <div className="flex h-2 w-full overflow-hidden rounded-[2px] bg-linen">
                  {resolvedNotes.profile.map((seg) => (
                    <div
                      key={seg.family}
                      style={{
                        width: `${seg.percentage}%`,
                        backgroundColor: seg.color,
                      }}
                    />
                  ))}
                </div>
                <p className="mt-2 font-mono text-[11px] text-stone">
                  {resolvedNotes.profile
                    .map((seg) => `${seg.family} ${seg.percentage}%`)
                    .join(" · ")}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Footer on Result Step */}
        {step === 4 && quizResult && (
          <div className="flex shrink-0 flex-col gap-3 border-t border-travertine bg-linen/60 px-5 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[2px] border border-travertine bg-washi px-4 text-xs uppercase tracking-[0.16em] text-stone transition-colors hover:border-sumi hover:text-sumi"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.25} />
              <span>Retake Quiz</span>
            </button>

            <button
              type="button"
              id="quiz-open-in-atelier-cta"
              onClick={handleOpenInAtelier}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-[2px] bg-sumi px-6 text-xs uppercase tracking-[0.18em] text-washi transition-colors duration-300 ease-out hover:bg-sumi/90 sm:flex-initial"
            >
              <Sparkles className="h-3.5 w-3.5 text-champagne" strokeWidth={1.5} />
              <span>Open in Atelier &amp; Customize</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
