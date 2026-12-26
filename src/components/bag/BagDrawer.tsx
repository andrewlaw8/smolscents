"use client";

import React, { useEffect } from "react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { BRAND } from "@/config/brand";
import { useAtelier } from "@/context/AtelierContext";
import { formatPrice } from "@/lib/fragrance-utils";
import { BottlePreviewSvg } from "@/components/creator/BottlePreviewSvg";

export function BagDrawer() {
  const {
    bagItems,
    bagCount,
    bagSubtotalCents,
    isBagOpen,
    closeBag,
    updateBagQuantity,
    removeBagItem,
  } = useAtelier();

  // Lock body scroll & support Escape key when open
  useEffect(() => {
    if (!isBagOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBag();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isBagOpen, closeBag]);

  if (!isBagOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      {/* Backdrop */}
      <div
        className="animate-fade-in fixed inset-0 bg-sumi/35 backdrop-blur-[2px]"
        onClick={closeBag}
      />

      {/* Drawer Panel */}
      <aside className="animate-slide-in-right relative flex h-[100dvh] w-full flex-col border-l border-travertine bg-washi sm:max-w-md">
        {/* Sticky Header */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-travertine px-5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-sumi" strokeWidth={1.25} />
            <h2 className="atelier-label text-sumi">
              Your Bag{" "}
              <span className="font-mono text-stone">({bagCount})</span>
            </h2>
          </div>
          <button
            type="button"
            id="bag-close-button"
            onClick={closeBag}
            aria-label="Close shopping bag"
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-[2px] text-sumi transition-colors duration-300 hover:bg-linen"
          >
            <X className="h-5 w-5" strokeWidth={1.25} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-6">
          {bagItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-[2px] border border-travertine bg-linen/70">
                <ShoppingBag className="h-5 w-5 text-stone" strokeWidth={1.25} />
              </div>
              <p className="mt-5 font-serif text-2xl font-normal text-sumi">
                Your bag is <em className="italic">empty</em>
              </p>
              <p className="mt-2 max-w-[260px] text-xs leading-relaxed text-stone">
                Compose a bespoke accord in The Atelier or select a signature
                edition from our collection.
              </p>
              <button
                type="button"
                onClick={closeBag}
                className="mt-7 rounded-[2px] border border-sumi px-6 py-3 text-xs uppercase tracking-[0.18em] text-sumi transition-colors duration-300 ease-out hover:bg-sumi hover:text-washi"
              >
                Return to Atelier
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-travertine">
              {bagItems.map((item) => {
                if (item.kind === "custom") {
                  const allNotesCount =
                    item.noteNames.top.length +
                    item.noteNames.heart.length +
                    item.noteNames.base.length;

                  return (
                    <li key={item.id} className="py-5 first:pt-0">
                      <div className="flex gap-4">
                        <div className="flex h-24 w-20 shrink-0 items-center justify-center rounded-[2px] border border-travertine bg-linen/60">
                          <BottlePreviewSvg
                            shape={item.bottleShape}
                            volumeMl={item.volumeMl}
                            size="icon"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <span className="inline-block font-mono text-[10px] uppercase tracking-[0.14em] text-champagne">
                                BESPOKE ACCORD · {allNotesCount} NOTES
                              </span>
                              <h3 className="truncate font-serif text-lg font-medium tracking-wide text-sumi">
                                {item.blend.customName}
                              </h3>
                              {item.blend.dedicationLine && (
                                <p className="truncate text-[11px] uppercase tracking-[0.12em] text-stone">
                                  {item.blend.dedicationLine}
                                </p>
                              )}
                            </div>
                            <p className="shrink-0 font-mono text-xs text-sumi">
                              {formatPrice(item.unitPriceCents * item.quantity)}
                            </p>
                          </div>

                          <p className="mt-1.5 font-mono text-[11px] text-stone">
                            {item.bottleName} · {item.volumeMl}ML ·{" "}
                            {BRAND.concentrationLabel}
                          </p>

                          {/* Compact Note Breakdown */}
                          <div className="mt-2.5 space-y-1 border-l border-travertine pl-2.5 text-[11px] leading-snug text-stone">
                            {item.noteNames.top.length > 0 && (
                              <p>
                                <span className="font-mono uppercase text-sumi/70">
                                  Top:{" "}
                                </span>
                                {item.noteNames.top.join(", ")}
                              </p>
                            )}
                            {item.noteNames.heart.length > 0 && (
                              <p>
                                <span className="font-mono uppercase text-sumi/70">
                                  Heart:{" "}
                                </span>
                                {item.noteNames.heart.join(", ")}
                              </p>
                            )}
                            {item.noteNames.base.length > 0 && (
                              <p>
                                <span className="font-mono uppercase text-sumi/70">
                                  Base:{" "}
                                </span>
                                {item.noteNames.base.join(", ")}
                              </p>
                            )}
                          </div>

                          {/* Quantity Controls & Remove */}
                          <div className="mt-3.5 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-[2px] border border-travertine">
                              <button
                                type="button"
                                onClick={() => updateBagQuantity(item.id, -1)}
                                aria-label="Decrease quantity"
                                className="inline-flex h-8 w-8 items-center justify-center text-sumi transition-colors hover:bg-linen"
                              >
                                <Minus className="h-3 w-3" strokeWidth={1.5} />
                              </button>
                              <span className="w-8 text-center font-mono text-xs text-sumi">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateBagQuantity(item.id, 1)}
                                aria-label="Increase quantity"
                                className="inline-flex h-8 w-8 items-center justify-center text-sumi transition-colors hover:bg-linen"
                              >
                                <Plus className="h-3 w-3" strokeWidth={1.5} />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeBagItem(item.id)}
                              aria-label={`Remove ${item.blend.customName}`}
                              className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-stone transition-colors hover:text-sumi"
                            >
                              <Trash2 className="h-3.5 w-3.5" strokeWidth={1.25} />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                }

                // Collection Product Item
                return (
                  <li key={item.id} className="py-5 first:pt-0">
                    <div className="flex gap-4">
                      <div className="flex h-24 w-20 shrink-0 items-center justify-center rounded-[2px] border border-travertine bg-linen/60">
                        <BottlePreviewSvg
                          shape={item.product.shape}
                          volumeMl={item.product.volumeMl}
                          size="icon"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <span className="inline-block font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                              SIGNATURE COLLECTION · {item.product.family}
                            </span>
                            <h3 className="truncate font-serif text-lg font-medium tracking-wide text-sumi">
                              {item.product.name}
                            </h3>
                          </div>
                          <p className="shrink-0 font-mono text-xs text-sumi">
                            {formatPrice(item.unitPriceCents * item.quantity)}
                          </p>
                        </div>

                        <p className="mt-1 font-mono text-[11px] text-stone">
                          {item.product.volumeMl}ML · {BRAND.concentrationLabel}
                        </p>

                        <div className="mt-3.5 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-[2px] border border-travertine">
                            <button
                              type="button"
                              onClick={() => updateBagQuantity(item.id, -1)}
                              aria-label="Decrease quantity"
                              className="inline-flex h-8 w-8 items-center justify-center text-sumi transition-colors hover:bg-linen"
                            >
                              <Minus className="h-3 w-3" strokeWidth={1.5} />
                            </button>
                            <span className="w-8 text-center font-mono text-xs text-sumi">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateBagQuantity(item.id, 1)}
                              aria-label="Increase quantity"
                              className="inline-flex h-8 w-8 items-center justify-center text-sumi transition-colors hover:bg-linen"
                            >
                              <Plus className="h-3 w-3" strokeWidth={1.5} />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeBagItem(item.id)}
                            aria-label={`Remove ${item.product.name}`}
                            className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-stone transition-colors hover:text-sumi"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.25} />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Sticky Footer */}
        <div className="shrink-0 border-t border-travertine bg-linen/70 px-5 py-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:px-6">
          <div className="flex items-baseline justify-between">
            <span className="atelier-label text-stone">Subtotal</span>
            <span className="font-mono text-base font-medium text-sumi">
              {formatPrice(bagSubtotalCents)}
            </span>
          </div>
          <p className="mt-1.5 text-[11px] text-stone">
            Complimentary tracked courier & bespoke gift boxing on every order.
          </p>

          <button
            type="button"
            disabled
            aria-disabled="true"
            className="mt-4 flex min-h-[48px] w-full cursor-not-allowed items-center justify-center rounded-[2px] border border-travertine bg-sumi/15 px-6 text-xs uppercase tracking-[0.18em] text-stone"
          >
            Proceed to Checkout — Preview Mode
          </button>
        </div>
      </aside>
    </div>
  );
}
