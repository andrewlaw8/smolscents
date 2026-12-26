export const BRAND = {
  name: "ATELIER S",
  shortMark: "A·S",
  tagline: "Bespoke Olfactory Architecture",
  description:
    "Compose quiet, enduring fragrances from rare botanicals and molecular accords—compounded to order in small batches.",
  originLine: "KYOTO · GRASSE",
  copyrightYear: 2026,
  concentrationLabel: "EDP 20%",
  eauDeParfumLabel: "EAU DE PARFUM",
  maxNotesPerTier: 3,
  maxCustomNameLength: 24,
  maxDedicationLength: 32,
  defaultCustomName: "UNTITLED NO. 01",
  defaultDedication: "COMPOUNDED TO ORDER",
  navLinks: [
    { label: "Create", href: "/" },
    { label: "Inspiration", href: "/inspiration" },
    { label: "Collection", href: "/collection" },
    { label: "About", href: "/about" },
  ],
} as const;
