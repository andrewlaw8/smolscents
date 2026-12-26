"use client";

import React, { useMemo, useState } from "react";
import { Plus, Search, X } from "lucide-react";
import { BRAND } from "@/config/brand";
import { useAtelier } from "@/context/AtelierContext";
import { ALL_SCENT_FAMILIES, formatPrice } from "@/lib/fragrance-utils";
import type { CatalogProduct, ScentFamily } from "@/types/fragrance";
import { BottlePreviewSvg } from "@/components/creator/BottlePreviewSvg";

interface CollectionGridProps {
  products: CatalogProduct[];
}

export function CollectionGrid({ products }: CollectionGridProps) {
  const { addCatalogProductToBag } = useAtelier();
  const [query, setQuery] = useState("");
  const [selectedFamily, setSelectedFamily] = useState<ScentFamily | "All">(
    "All"
  );

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((product) => {
      if (selectedFamily !== "All" && product.family !== selectedFamily) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        product.name,
        product.subtitle,
        product.family,
        product.description,
        ...product.topNotes,
        ...product.heartNotes,
        ...product.baseNotes,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [products, query, selectedFamily]);

  return (
    <div>
      {/* Search & Scent-Family Filter Bar */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="no-scrollbar -mx-4 flex items-center gap-1.5 overflow-x-auto whitespace-nowrap px-4 pb-1 sm:mx-0 sm:px-0 lg:pb-0"
          role="group"
          aria-label="Filter collection by scent family"
        >
          {(["All", ...ALL_SCENT_FAMILIES] as const).map((family) => {
            const isActive = selectedFamily === family;
            return (
              <button
                key={family}
                type="button"
                onClick={() => setSelectedFamily(family)}
                className={`min-h-[38px] shrink-0 rounded-[2px] border px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] transition-all duration-300 ease-out ${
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

        <div className="relative w-full lg:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone"
            strokeWidth={1.25}
          />
          <input
            type="text"
            id="collection-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search editions or notes..."
            className="min-h-[44px] w-full rounded-[2px] border border-travertine bg-washi py-2 pl-10 pr-10 text-[16px] text-sumi placeholder:text-stone/70 transition-colors duration-300 focus:border-champagne focus:outline-none sm:text-sm"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-1.5 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center text-stone hover:text-sumi"
            >
              <X className="h-4 w-4" strokeWidth={1.25} />
            </button>
          )}
        </div>
      </div>

      {/* Count Line */}
      <div className="mt-6 flex items-center justify-between border-b border-travertine pb-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-stone">
          {filteredProducts.length}{" "}
          {filteredProducts.length === 1 ? "Edition" : "Editions"}
        </p>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-stone">
          {BRAND.concentrationLabel} · 50ML
        </p>
      </div>

      {/* 3-Column Editorial Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-8 rounded-[2px] border border-travertine bg-linen/40 px-6 py-16 text-center">
          <p className="font-serif text-2xl text-sumi">
            No editions match your selection.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedFamily("All");
            }}
            className="mt-5 rounded-[2px] border border-sumi px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-sumi transition-colors hover:bg-sumi hover:text-washi"
          >
            View All Editions
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, index) => (
            <article
              key={product.id}
              className="group flex flex-col rounded-[2px] border border-travertine bg-washi transition-colors duration-300 ease-out hover:border-champagne/80"
            >
              {/* Minimalist Bottle Plinth */}
              <div className="relative flex flex-col items-center justify-center border-b border-travertine bg-linen/55 px-6 py-8 transition-colors duration-300 ease-out group-hover:bg-linen/80">
                <div className="flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                  <span>{product.family}</span>
                  <span>
                    {product.volumeMl}ML · {BRAND.concentrationLabel}
                  </span>
                </div>

                <div className="mt-3 transition-transform duration-300 ease-out group-hover:-translate-y-1">
                  <BottlePreviewSvg
                    shape={product.shape}
                    volumeMl={product.volumeMl}
                    customName={product.name}
                    dedicationLine={product.subtitle}
                    formulaCode={`ED-0${index + 1}`}
                    size="md"
                  />
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="font-serif text-2xl font-normal tracking-wide text-sumi">
                      {product.name}
                    </h2>
                    <span className="shrink-0 font-mono text-sm text-sumi">
                      {formatPrice(product.priceCents)}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                    {product.subtitle}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-stone">
                    {product.description}
                  </p>

                  {/* Top / Heart / Base Pyramid Preview */}
                  <dl className="mt-4 space-y-1.5 border-t border-travertine/80 pt-3.5 text-[11px]">
                    <div className="flex gap-2">
                      <dt className="w-11 shrink-0 font-mono uppercase tracking-wider text-stone">
                        Top
                      </dt>
                      <dd className="text-sumi/90">
                        {product.topNotes.join(" · ")}
                      </dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-11 shrink-0 font-mono uppercase tracking-wider text-stone">
                        Heart
                      </dt>
                      <dd className="text-sumi/90">
                        {product.heartNotes.join(" · ")}
                      </dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-11 shrink-0 font-mono uppercase tracking-wider text-stone">
                        Base
                      </dt>
                      <dd className="text-sumi/90">
                        {product.baseNotes.join(" · ")}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Quick Add to Bag */}
                <button
                  type="button"
                  id={`collection-add-${product.slug}`}
                  onClick={() => addCatalogProductToBag(product)}
                  className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[2px] border border-sumi bg-transparent px-4 py-2.5 text-xs uppercase tracking-[0.18em] text-sumi transition-all duration-300 ease-out hover:bg-sumi hover:text-washi"
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Add to Bag — {formatPrice(product.priceCents)}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
