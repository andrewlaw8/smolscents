"use client";

import React from "react";
import { X } from "lucide-react";
import { useAtelier } from "@/context/AtelierContext";

export function ToastNotification() {
  const { toastMessage, dismissToast } = useAtelier();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-fade-in fixed bottom-24 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 lg:bottom-8"
    >
      <div className="flex items-center justify-between gap-4 rounded-[2px] border border-champagne/40 bg-sumi px-4 py-3 text-washi shadow-sm">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-champagne"
          />
          <p className="text-xs tracking-wide text-washi/95">{toastMessage}</p>
        </div>
        <button
          type="button"
          onClick={dismissToast}
          aria-label="Dismiss notification"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[2px] text-washi/60 transition-colors duration-300 hover:text-washi"
        >
          <X className="h-3.5 w-3.5" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
