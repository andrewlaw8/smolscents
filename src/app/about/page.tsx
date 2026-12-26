import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BRAND } from "@/config/brand";

export const metadata: Metadata = {
  title: "About the Atelier",
  description:
    "Philosophy of Ma and scent, rare botanical sourcing, and the bespoke small-batch compounding process at ATELIER S.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-24 pt-10 sm:px-6 lg:px-10 lg:pt-16">
      {/* Hero Editorial Opening */}
      <section className="grid grid-cols-1 gap-10 border-b border-travertine pb-14 lg:grid-cols-12 lg:items-end lg:pb-20">
        <div className="lg:col-span-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne">
            Manifesto · {BRAND.originLine}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-light leading-[1.12] tracking-tight text-sumi sm:text-6xl">
            <em className="italic">The Quiet Architecture</em> of SCENT
          </h1>
        </div>
        <div className="lg:col-span-4">
          <p className="text-sm leading-relaxed text-stone">
            {BRAND.name} was founded on a simple conviction: fragrance should
            never announce itself before you enter a room. It should inhabit the
            quiet margin around the wearer—tactile, deliberate, and unmistakably
            personal.
          </p>
        </div>
      </section>

      {/* Block 01: Philosophy — Ma & Scent (Asymmetrical 5 / 7 split) */}
      <section className="grid grid-cols-1 gap-10 border-b border-travertine py-14 lg:grid-cols-12 lg:gap-16 lg:py-20">
        <div className="lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
            01 · Philosophy
          </p>
          <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight text-sumi sm:text-4xl">
            <em className="italic">Ma</em> &amp; Negative Space
          </h2>

          {/* Minimalist Japandi Geometric Line-Art Study */}
          <div className="mt-8 rounded-[2px] border border-travertine bg-linen/50 p-8">
            <svg
              viewBox="0 0 320 180"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full"
              role="img"
              aria-label="Geometric diagram illustrating spatial balance and olfactory negative space"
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
                PRESENCE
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
                STILLNESS
              </text>
            </svg>
          </div>
        </div>

        <div className="flex flex-col justify-center space-y-5 lg:col-span-7 lg:pl-6">
          <p className="font-serif text-2xl font-light leading-snug text-sumi sm:text-3xl">
            In Japanese aesthetics, <em className="italic">Ma</em> names the
            intentional interval between forms—the pause that gives sound its
            resonance and architecture its serenity.
          </p>
          <p className="text-sm leading-relaxed text-stone">
            Contemporary perfumery too often mistakes volume for character,
            crowding dozens of competing aromatics into a single bottle. At{" "}
            {BRAND.name}, we practice subtraction. By capping each tier of our
            bespoke creator at three notes, every material is afforded space to
            breathe, evolve on skin, and converse clearly with the next.
          </p>
          <p className="text-sm leading-relaxed text-stone">
            Whether you favor the bone-dry cedar of a quiet library or the
            luminous salinity of coastal mist, the restraint of the structure is
            what makes the scent linger in memory.
          </p>
        </div>
      </section>

      {/* Block 02: Craft & Ingredients (Asymmetrical 7 / 5 split) */}
      <section className="grid grid-cols-1 gap-10 border-b border-travertine py-14 lg:grid-cols-12 lg:gap-16 lg:py-20">
        <div className="order-2 flex flex-col justify-center space-y-6 lg:order-1 lg:col-span-7 lg:pr-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
            02 · Craft &amp; Ingredients
          </p>
          <h2 className="font-serif text-3xl font-normal tracking-tight text-sumi sm:text-4xl">
            Botanical <em className="italic">Provenance</em> &amp; Precision
          </h2>
          <p className="text-sm leading-relaxed text-stone">
            Our organ comprises thirty meticulously audited raw materials—cold-pressed
            Kochi yuzu, steam-distilled Kiso hinoki cypress, three-year aged
            Florentine orris butter, and clean molecular musks engineered in
            Grasse and Geneva.
          </p>

          <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
            <div className="rounded-[2px] border border-travertine bg-linen/45 p-4">
              <p className="font-mono text-lg text-sumi">20%</p>
              <p className="mt-1 atelier-label text-stone">EDP Concentration</p>
              <p className="mt-2 text-xs leading-relaxed text-stone">
                Formulated for eight-to-twelve hour skin intimacy without
                harshness.
              </p>
            </div>
            <div className="rounded-[2px] border border-travertine bg-linen/45 p-4">
              <p className="font-mono text-lg text-sumi">30</p>
              <p className="mt-1 atelier-label text-stone">Curated Extracts</p>
              <p className="mt-2 text-xs leading-relaxed text-stone">
                Traceable naturals paired with modern transparent molecules.
              </p>
            </div>
            <div className="rounded-[2px] border border-travertine bg-linen/45 p-4">
              <p className="font-mono text-lg text-sumi">100%</p>
              <p className="mt-1 atelier-label text-stone">Clean Carrier</p>
              <p className="mt-2 text-xs leading-relaxed text-stone">
                Organic sugarcane alcohol, completely phthalate- and dye-free.
              </p>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-5">
          {/* Editorial Botanical Spec Sheet Card */}
          <div className="flex h-full flex-col justify-between rounded-[2px] border border-travertine bg-linen/55 p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-travertine pb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
              <span>ARCHIVE SPEC · RAW ORGAN</span>
              <span>LOT 2026-A</span>
            </div>

            <div className="my-8 space-y-5">
              {[
                {
                  material: "Hinoki Cypress",
                  origin: "Kiso Valley, Japan",
                  method: "Heartwood Steam Distillation",
                },
                {
                  material: "Florentine Orris",
                  origin: "Tuscany, Italy",
                  method: "36-Month Rhizome Aging",
                },
                {
                  material: "Calabrian Bergamot",
                  origin: "Reggio Calabria, Italy",
                  method: "Cold-Pressed Rind Expression",
                },
                {
                  material: "Haitian Vetiver",
                  origin: "Les Cayes, Haiti",
                  method: "Root Hydro-Distillation",
                },
              ].map((entry) => (
                <div
                  key={entry.material}
                  className="flex items-baseline justify-between gap-4 border-b border-travertine/70 pb-3 last:border-b-0 last:pb-0"
                >
                  <div>
                    <p className="font-serif text-lg text-sumi">
                      {entry.material}
                    </p>
                    <p className="text-[11px] text-stone">{entry.method}</p>
                  </div>
                  <p className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-stone">
                    {entry.origin}
                  </p>
                </div>
              ))}
            </div>

            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
              IFRA COMPLIANT · CRUELTY-FREE · SMALL-BATCH COMPOUNDED
            </p>
          </div>
        </div>
      </section>

      {/* Block 03: The Custom Blending Process */}
      <section className="py-14 lg:py-20">
        <div className="max-w-xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone">
            03 · The Custom Blending Process
          </p>
          <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight text-sumi sm:text-4xl">
            From <em className="italic">Formula</em> to Flacon
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              num: "01",
              title: "Architecture",
              body: "Select up to three Top, Heart, and Base notes—either from a blank canvas or by adapting an iconic reference accord to suit your palate.",
            },
            {
              num: "02",
              title: "Compounding & Maceration",
              body: "Our atelier weighs each raw concentrate to the milligram, folds it into organic alcohol at 20% concentration, and rests the blend in chilled darkness.",
            },
            {
              num: "03",
              title: "Vessel & Editioning",
              body: "Filtered by hand into your chosen optical flint glass vessel, sealed with a matte sumi cap, and finished with your custom washi apothecary label.",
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

        {/* Closing Editorial CTA */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[2px] border border-travertine bg-linen/60 p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="atelier-label text-stone">Begin Your Study</p>
            <p className="mt-1.5 font-serif text-2xl font-normal text-sumi sm:text-3xl">
              Compose an accord that belongs solely to <em className="italic">you</em>.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-sumi px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-washi transition-colors duration-300 ease-out hover:bg-sumi/90"
            >
              <span>Enter The Atelier</span>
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
