import React from "react";
import Link from "next/link";
import { BRAND } from "@/config/brand";

export function Footer() {
  return (
    <footer className="border-t border-travertine bg-washi">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-lg tracking-[0.28em] text-sumi">
              {BRAND.name}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone">
              {BRAND.description}
            </p>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-stone">
              {`${BRAND.originLine} · ${BRAND.concentrationLabel}`}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="atelier-label text-stone">Atelier</p>
            <ul className="mt-4 space-y-2.5">
              {BRAND.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-sumi/80 transition-colors duration-300 ease-out hover:text-sumi"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="atelier-label text-stone">Compounding Standard</p>
            <p className="mt-4 text-sm leading-relaxed text-stone">
              Each bespoke flacon is blended to order at 20% Eau de Parfum
              concentration, macerated in cool darkness, and finished with a
              hand-printed washi apothecary label.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-travertine/80 pt-6 text-xs text-stone sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] tracking-wider">
            © {BRAND.copyrightYear} {BRAND.name}. ALL RIGHTS RESERVED.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em]">
            PHTHALATE-FREE · CRUELTY-FREE · SMALL BATCH
          </p>
        </div>
      </div>
    </footer>
  );
}
