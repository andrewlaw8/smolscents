import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BRAND } from "@/config/brand";

export const metadata: Metadata = {
  title: "About",
  description:
    "How ATELIER S approaches restraint in perfumery, ingredient quality, and custom small-batch blending.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-24 pt-10 sm:px-6 lg:px-10 lg:pt-16">
      {/* Hero Opening */}
      <section className="grid grid-cols-1 gap-10 border-b border-travertine pb-14 lg:grid-cols-12 lg:items-end lg:pb-20">
        <div className="lg:col-span-8">
          <h1 className="font-serif text-4xl font-light leading-[1.12] tracking-tight text-sumi sm:text-6xl">
            <em className="italic">Quiet</em> PERFUMERY
          </h1>
        </div>
        <div className="lg:col-span-4">
          <p className="text-sm leading-relaxed text-stone">
            {BRAND.name} is built around a simple idea: fragrance should feel
            personal rather than loud—balanced, wearable, and blended to order.
          </p>
        </div>
      </section>

      {/* Block 01: Philosophy */}
      <section className="grid grid-cols-1 gap-10 border-b border-travertine py-14 lg:grid-cols-12 lg:gap-16 lg:py-20">
        <div className="lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
            01 · Philosophy
          </p>
          <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight text-sumi sm:text-4xl">
            Restraint &amp; <em className="italic">Balance</em>
          </h2>

          {/* Minimalist Geometric Balance Diagram */}
          <div className="mt-8 rounded-[2px] border border-travertine bg-linen/50 p-8">
            <svg
              viewBox="0 0 320 180"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full"
              role="img"
              aria-label="Minimalist diagram illustrating balance between presence and negative space"
            >
              <rect
                x="16"
                y="16"
                width="288"
                height="148"
                stroke="#E5DFD7"
                strokeWidth="1"
              />
              <circle
                cx="118"
                cy="90"
                r="48"
                stroke="#1C1B1A"
                strokeWidth="1"
              />
              <circle
                cx="202"
                cy="90"
                r="48"
                stroke="#C5A059"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <line
                x1="16"
                y1="90"
                x2="304"
                y2="90"
                stroke="#1C1B1A"
                strokeOpacity="0.2"
                strokeWidth="0.75"
              />
              <text
                x="118"
                y="93"
                textAnchor="middle"
                fill="#1C1B1A"
                fontSize="8"
                letterSpacing="2"
                style={{ fontFamily: "var(--font-ibm-mono), monospace" }}
              >
                STRUCTURE
              </text>
              <text
                x="202"
                y="93"
                textAnchor="middle"
                fill="#6E6A65"
                fontSize="8"
                letterSpacing="2"
                style={{ fontFamily: "var(--font-ibm-mono), monospace" }}
              >
                SPACE
              </text>
            </svg>
          </div>
        </div>

        <div className="flex flex-col justify-center space-y-5 lg:col-span-7 lg:pl-6">
          <p className="font-serif text-2xl font-light leading-snug text-sumi sm:text-3xl">
            Good fragrance relies as much on what you leave out as what you put
            in.
          </p>
          <p className="text-sm leading-relaxed text-stone">
            Crowding dozens of competing notes into a single bottle usually
            flattens the dry-down. In our custom creator, each tier—Top, Heart,
            and Base—is capped at three notes so every material stays legible as
            the scent develops over the day.
          </p>
          <p className="text-sm leading-relaxed text-stone">
            Before anything is poured, our perfumer reviews the proportions so
            even a bold or unexpected combination wears cleanly on skin.
          </p>
        </div>
      </section>

      {/* Block 02: Ingredients */}
      <section className="grid grid-cols-1 gap-10 border-b border-travertine py-14 lg:grid-cols-12 lg:gap-16 lg:py-20">
        <div className="order-2 flex flex-col justify-center space-y-6 lg:order-1 lg:col-span-7 lg:pr-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
            02 · Ingredients
          </p>
          <h2 className="font-serif text-3xl font-normal tracking-tight text-sumi sm:text-4xl">
            Curated <em className="italic">Raw Materials</em>
          </h2>
          <p className="text-sm leading-relaxed text-stone">
            Our library brings together thirty essential oils, botanical
            extracts, and clean modern aroma molecules—from roasted hojicha,
            white tea, and hinoki cypress to iris root, sandalwood, and skin
            musk.
          </p>

          <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
            <div className="rounded-[2px] border border-travertine bg-linen/45 p-4">
              <p className="font-mono text-lg text-sumi">20%</p>
              <p className="mt-1 atelier-label text-stone">EDP Concentration</p>
              <p className="mt-2 text-xs leading-relaxed text-stone">
                Formulated for steady, all-day wear without harsh projection.
              </p>
            </div>
            <div className="rounded-[2px] border border-travertine bg-linen/45 p-4">
              <p className="font-mono text-lg text-sumi">30</p>
              <p className="mt-1 atelier-label text-stone">Curated Notes</p>
              <p className="mt-2 text-xs leading-relaxed text-stone">
                Natural extracts paired with clean, modern musks and amber
                molecules.
              </p>
            </div>
            <div className="rounded-[2px] border border-travertine bg-linen/45 p-4">
              <p className="font-mono text-lg text-sumi">100%</p>
              <p className="mt-1 atelier-label text-stone">Clean Carrier</p>
              <p className="mt-2 text-xs leading-relaxed text-stone">
                Phthalate-free, dye-free, and cruelty-free in every formula.
              </p>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-5">
          {/* Clean Formula Structure Overview Card */}
          <div className="flex h-full flex-col justify-between rounded-[2px] border border-travertine bg-linen/55 p-6 sm:p-8">
            <p className="border-b border-travertine pb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
              How a Pyramid Unfolds
            </p>

            <div className="my-8 space-y-5">
              {[
                {
                  tier: "Top Notes",
                  timing: "0–15 min",
                  detail:
                    "Bright citrus, tea, and crisp spices that shape the first impression.",
                },
                {
                  tier: "Heart Notes",
                  timing: "15 min–4 hr",
                  detail:
                    "Woods, roasted teas, herbs, and soft florals that define the core character.",
                },
                {
                  tier: "Base Notes",
                  timing: "4–12 hr",
                  detail:
                    "Sandalwood, vetiver, suede, amber, and skin musk that anchor longevity.",
                },
              ].map((entry) => (
                <div
                  key={entry.tier}
                  className="border-b border-travertine/70 pb-4 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="font-serif text-lg text-sumi">{entry.tier}</p>
                    <p className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-stone">
                      {entry.timing}
                    </p>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-stone">
                    {entry.detail}
                  </p>
                </div>
              ))}
            </div>

            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
              IFRA COMPLIANT · SMALL-BATCH POURED
            </p>
          </div>
        </div>
      </section>

      {/* Block 03: The Custom Blending Process */}
      <section className="py-14 lg:py-20">
        <div className="max-w-xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
            03 · The Process
          </p>
          <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight text-sumi sm:text-4xl">
            From <em className="italic">Formula</em> to Bottle
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              num: "01",
              title: "Choose Your Notes",
              body: "Start from scratch, take our 30-second scent quiz, or remix the structure of a fragrance you already love.",
            },
            {
              num: "02",
              title: "Perfumer Review & Pour",
              body: "We review your note balance, weigh each concentrate by hand at 20% Eau de Parfum strength, and let the blend settle.",
            },
            {
              num: "03",
              title: "Bottle, Label & Archive",
              body: "Your fragrance is poured into your chosen glass vessel, finished with your custom label, and saved in the Formula Vault for refills.",
            },
          ].map((stage) => (
            <div
              key={stage.num}
              className="flex flex-col justify-between rounded-[2px] border border-travertine bg-washi p-6 sm:p-7"
            >
              <div>
                <span className="font-mono text-xs tracking-[0.18em] text-champagne">
                  {stage.num}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-normal text-sumi">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone">
                  {stage.body}
                </p>
              </div>
              <div className="mt-6 h-[1px] w-10 bg-travertine" />
            </div>
          ))}
        </div>

        {/* Closing CTA */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[2px] border border-travertine bg-linen/60 p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="font-serif text-2xl font-normal text-sumi sm:text-3xl">
              Ready to build your own <em className="italic">formula</em>?
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-sumi px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-washi transition-colors duration-300 ease-out hover:bg-sumi/90"
            >
              <span>Create a Blend</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-champagne" strokeWidth={1.5} />
            </Link>
            <Link
              href="/inspiration"
              className="inline-flex min-h-[44px] items-center rounded-[2px] border border-travertine bg-washi px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-sumi transition-colors duration-300 ease-out hover:border-sumi"
            >
              Reference Library
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
