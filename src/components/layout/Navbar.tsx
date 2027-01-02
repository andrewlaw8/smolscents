"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { BRAND } from "@/config/brand";
import { useAtelier } from "@/context/AtelierContext";

export function Navbar() {
  const pathname = usePathname();
  const { bagCount, openBag } = useAtelier();
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const mobileMenuOpen = openPathname === pathname;

  const openMobileMenu = () => setOpenPathname(pathname);
  const closeMobileMenu = () => setOpenPathname(null);

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 h-16 border-b border-travertine bg-washi/90 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Mobile Left: Hamburger Trigger */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              id="nav-mobile-menu-trigger"
              onClick={openMobileMenu}
              aria-label="Open navigation menu"
              className="-ml-2 inline-flex h-11 w-11 items-center justify-center rounded-[2px] text-sumi transition-colors duration-300 ease-out hover:bg-linen"
            >
              <Menu className="h-5 w-5" strokeWidth={1.25} />
            </button>
          </div>

          {/* Brand Wordmark (Centered on Mobile, Left on Desktop) */}
          <Link
            href="/"
            id="nav-brand-logo"
            className="text-center font-serif text-lg font-medium tracking-[0.28em] text-sumi transition-opacity duration-300 ease-out hover:opacity-75 sm:text-xl lg:text-left"
          >
            {BRAND.name}
          </Link>

          {/* Desktop Center Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {BRAND.navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 text-xs uppercase tracking-[0.18em] transition-colors duration-300 ease-out ${
                    isActive
                      ? "text-sumi"
                      : "text-stone hover:text-sumi"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[1px] bg-champagne transition-all duration-300 ease-out ${
                      isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right: Bag Trigger */}
          <div className="flex items-center justify-end">
            <button
              type="button"
              id="nav-bag-trigger"
              onClick={openBag}
              aria-label={`Open shopping bag (${bagCount} items)`}
              className="-mr-1 inline-flex min-h-[44px] items-center gap-2 rounded-[2px] px-2.5 text-xs uppercase tracking-[0.18em] text-sumi transition-colors duration-300 ease-out hover:bg-linen"
            >
              <ShoppingBag className="h-4 w-4 text-sumi" strokeWidth={1.25} />
              <span className="hidden sm:inline">Bag</span>
              <span className="font-mono text-[11px] text-stone">
                ({bagCount})
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Slide-Over Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="animate-fade-in fixed inset-0 bg-sumi/30 backdrop-blur-[2px]"
            onClick={closeMobileMenu}
          />
          <aside className="animate-slide-in-left relative flex h-[100dvh] w-full max-w-xs flex-col border-r border-travertine bg-washi">
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-travertine px-4">
              <span className="font-serif text-base font-medium tracking-[0.28em] text-sumi">
                {BRAND.name}
              </span>
              <button
                type="button"
                onClick={closeMobileMenu}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] text-sumi transition-colors duration-300 hover:bg-linen"
              >
                <X className="h-5 w-5" strokeWidth={1.25} />
              </button>
            </div>

            <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-6 py-8">
              <p className="mb-4 text-[11px] uppercase tracking-[0.18em] text-stone">
                Menu
              </p>
              {BRAND.navLinks.map((link, idx) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMobileMenu}
                    className={`flex min-h-[52px] items-center justify-between border-b border-travertine/70 py-3 transition-colors duration-300 ${
                      isActive ? "text-sumi" : "text-stone hover:text-sumi"
                    }`}
                  >
                    <span className="font-serif text-2xl font-normal tracking-wide">
                      {link.label}
                    </span>
                    <span className="font-mono text-[11px] text-stone">
                      {`0${idx + 1}`}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="shrink-0 border-t border-travertine bg-linen/60 px-6 py-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone">
                {`${BRAND.eauDeParfumLabel} · ${BRAND.concentrationLabel}`}
              </p>
              <p className="mt-1 text-xs text-stone">{BRAND.tagline}</p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
