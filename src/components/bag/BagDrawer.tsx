"use client";

import React, { useEffect } from "react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { BRAND } from "@/config/brand";
import { useAtelier } from "@/context/AtelierContext";
import { formatPrice } from "@/lib/fragrance-utils";
import { BottlePreviewSvg } from "@/components/creator/BottlePreviewSvg";

function TrioIconSvg() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-14 w-14"
      aria-hidden="true"
    >
      {[12, 26, 40].map((x) => (
        <g key={x}>
          <rect x={x + 2} y="10" width="8" height="8" rx="1" fill="#1C1B1A" />
          <rect
            x={x + 3}
            y="18"
            width="6"
            height="3"
            fill="#EDE6DA"
            stroke="#C5A059"
            strokeWidth="0.7"
          />
          <rect
            x={x}
            y="21"
            width="12"
            height="33"
            rx="1"
            fill="#E6D8BE"
            fillOpacity="0.45"
            stroke="#1C1B1A"
            strokeWidth="1"
          />
          <rect
            x={x + 2}
            y="30"
            width="8"
            height="14"
            fill="#FAF8F5"
            stroke="#DDD5C9"
            strokeWidth="0.6"
          />
        </g>
      ))}
    </svg>
  );
}

function GiftBoxIconSvg() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-14 w-14"
      aria-hidden="true"
    >
      <rect
        x="10"
        y="22"
        width="44"
        height="30"
        rx="1"
        fill="#FAF8F5"
        stroke="#1C1B1A"
        strokeWidth="1.1"
      />
      <rect
        x="8"
        y="16"
        width="48"
        height="8"
        rx="1"
        fill="#F3EFEA"
        stroke="#1C1B1A"
        strokeWidth="1.1"
      />
      <line x1="32" y1="16" x2="32" y2="52" stroke="#C5A059" strokeWidth="1.3" />
      <rect
        x="24"
        y="31"
        width="16"
        height="11"
        fill="#FAF8F5"
        stroke="#C5A059"
        strokeWidth="0.8"
      />
    </svg>
  );
}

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
                Compose a bespoke accord in The Atelier, save a Discovery Trio,
                or select a signature edition from our collection.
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
                                {item.isRefill
                                  ? "VAULT REFILL · 15% OFF"
                                  : `BESPOKE ACCORD · ${allNotesCount} NOTES`}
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
                            <div className="shrink-0 text-right">
                              <p className="font-mono text-xs text-sumi">
                                {formatPrice(item.unitPriceCents * item.quantity)}
                              </p>
                              {item.isRefill && item.originalUnitPriceCents && (
                                <p className="font-mono text-[10px] text-stone line-through">
                                  {formatPrice(
                                    item.originalUnitPriceCents * item.quantity
                                  )}
                                </p>
                              )}
                            </div>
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

                if (item.kind === "trio") {
                  return (
                    <li key={item.id} className="py-5 first:pt-0">
                      <div className="flex gap-4">
                        <div className="flex h-24 w-20 shrink-0 items-center justify-center rounded-[2px] border border-travertine bg-linen/60">
                          <TrioIconSvg />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <span className="inline-block font-mono text-[10px] uppercase tracking-[0.14em] text-champagne">
                                CUSTOM DISCOVERY TRIO · 3 × 5ML
                              </span>
                              <h3 className="font-serif text-lg font-medium tracking-wide text-sumi">
                                Bespoke Sample Set
                              </h3>
                            </div>
                            <p className="shrink-0 font-mono text-xs text-sumi">
                              {formatPrice(item.unitPriceCents * item.quantity)}
                            </p>
                          </div>

                          <p className="mt-1 text-[11px] text-stone">
                            Includes{" "}
                            {formatPrice(item.trio.creditValueCents)} credit
                            toward a full-size bottle.
                          </p>

                          <div className="mt-2.5 space-y-1.5 border-l border-champagne/60 pl-2.5 text-[11px]">
                            {item.trio.slots.map((slot, idx) => {
                              const allNames = [
                                ...slot.noteNames.top,
                                ...slot.noteNames.heart,
                                ...slot.noteNames.base,
                              ];
                              return (
                                <div key={slot.slotId}>
                                  <p className="font-mono text-[10px] uppercase tracking-wider text-sumi">
                                    0{idx + 1}. {slot.blend.customName}
                                  </p>
                                  <p className="truncate text-stone">
                                    {allNames.slice(0, 4).join(" · ")}
                                    {allNames.length > 4
                                      ? ` +${allNames.length - 4}`
                                      : ""}
                                  </p>
                                </div>
                              );
                            })}
                          </div>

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
                              aria-label="Remove Discovery Trio"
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

                if (item.kind === "gift") {
                  return (
                    <li key={item.id} className="py-5 first:pt-0">
                      <div className="flex gap-4">
                        <div className="flex h-24 w-20 shrink-0 items-center justify-center rounded-[2px] border border-travertine bg-linen/60">
                          <GiftBoxIconSvg />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <span className="inline-block font-mono text-[10px] uppercase tracking-[0.14em] text-champagne">
                                GIFT VOUCHER · {item.giftBox.voucherVolumeMl}ML
                              </span>
                              <h3 className="font-serif text-lg font-medium tracking-wide text-sumi">
                                Gift-a-Blend Box
                              </h3>
                            </div>
                            <p className="shrink-0 font-mono text-xs text-sumi">
                              {formatPrice(item.unitPriceCents * item.quantity)}
                            </p>
                          </div>

                          <p className="mt-1 text-[11px] text-stone">
                            {item.giftBox.subtitle}
                          </p>

                          {(item.giftBox.recipientName ||
                            item.giftBox.giftNote) && (
                            <div className="mt-2.5 space-y-1 border-l border-champagne/60 pl-2.5 text-[11px] text-stone">
                              {item.giftBox.recipientName && (
                                <p>
                                  <span className="font-mono uppercase text-sumi/70">
                                    For:{" "}
                                  </span>
                                  {item.giftBox.recipientName}
                                </p>
                              )}
                              {item.giftBox.giftNote && (
                                <p className="italic">
                                  &ldquo;{item.giftBox.giftNote}&rdquo;
                                </p>
                              )}
                            </div>
                          )}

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
                              aria-label="Remove Gift-a-Blend Experience Box"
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
            Complimentary tracked courier &amp; bespoke gift boxing on every order.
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
