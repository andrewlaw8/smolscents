"use client";

import React, { useEffect } from "react";
import { BookOpen, X } from "lucide-react";
import type { Note, ReferenceFragrance } from "@/types/fragrance";
import { InspirationBrowser } from "./InspirationBrowser";

interface InspirationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  references: ReferenceFragrance[];
  notes: Note[];
}

export function InspirationDrawer({
  isOpen,
  onClose,
  references,
  notes,
}: InspirationDrawerProps) {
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

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Olfactory Inspiration Library"
    >
      <div
        className="animate-fade-in fixed inset-0 bg-sumi/35 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <aside className="animate-slide-in-right relative flex h-[100dvh] w-full flex-col border-l border-travertine bg-washi sm:max-w-lg">
        {/* Sticky Header */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-travertine px-5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-4 w-4 text-champagne" strokeWidth={1.25} />
            <h2 className="atelier-label text-sumi">
              Olfactory Reference Library
            </h2>
          </div>
          <button
            type="button"
            id="inspiration-drawer-close"
            onClick={onClose}
            aria-label="Close Olfactory Reference Library"
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-[2px] text-sumi transition-colors duration-300 hover:bg-linen"
          >
            <X className="h-5 w-5" strokeWidth={1.25} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:px-6">
          <p className="mb-5 text-xs leading-relaxed text-stone">
            Begin with the structural backbone of a modern classic, then refine
            individual Top, Heart, and Base notes to compose a signature
            entirely your own.
          </p>

          <InspirationBrowser
            references={references}
            notes={notes}
            mode="drawer"
            onSelectComplete={onClose}
          />
        </div>
      </aside>
    </div>
  );
}
