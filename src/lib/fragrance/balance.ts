import type { Note } from "@/types/fragrance";

export type BalanceHintKind =
  | "balanced"
  | "no-base"
  | "only-base"
  | "warm-overload"
  | "missing-top"
  | "missing-heart";

export interface AccordBalanceHint {
  kind: BalanceHintKind;
  isBalanced: boolean;
  message: string;
}

const AIRY_BALANCER_SLUGS = new Set([
  "hinoki",
  "bergamot",
  "yuzu",
  "pink-pepper",
  "white-tea",
  "matcha",
  "fig-leaf",
  "juniper-berry",
  "sea-salt",
  "clary-sage",
]);

/**
 * Rule-based editorial guidance for composing balanced, wearable fragrances.
 * Uses calm, restrained copy designed for our brushed-gold left-accent card.
 */
export function evaluateAccordBalance(
  topNotes: Note[],
  heartNotes: Note[],
  baseNotes: Note[]
): AccordBalanceHint | null {
  const allNotes = [...topNotes, ...heartNotes, ...baseNotes];
  const total = allNotes.length;

  if (total === 0) {
    return null;
  }

  // 1. No Base Notes — longevity guidance
  if (baseNotes.length === 0) {
    return {
      kind: "no-base",
      isBalanced: false,
      message:
        "Longevity note: Top and heart notes evaporate quickly. Add a Base Note like Sandalwood, Vetiver, or White Musk to anchor your blend.",
    };
  }

  // 2. Only Base Notes — lift guidance
  if (topNotes.length === 0 && heartNotes.length === 0 && baseNotes.length > 0) {
    return {
      kind: "only-base",
      isBalanced: false,
      message:
        "Lift note: Your base is rich and grounded. Add a Citrus or Tea Top Note like Yuzu or White Tea for a crisp opening.",
    };
  }

  // 3. Heavy Sweet / Amber Overload without bright/airy lift
  const warmCount = allNotes.filter(
    (note) => note.family === "Amber" || note.family === "Gourmand"
  ).length;
  const hasAiryBalancer = allNotes.some(
    (note) =>
      note.family === "Citrus" ||
      note.family === "Green" ||
      AIRY_BALANCER_SLUGS.has(note.slug)
  );

  if (
    !hasAiryBalancer &&
    (warmCount >= 3 || (total >= 2 && warmCount / total >= 0.6))
  ) {
    return {
      kind: "warm-overload",
      isBalanced: false,
      message:
        "Balance note: A touch of Hinoki, Bergamot, or Pink Pepper will keep this warm blend airy and modern.",
    };
  }

  // 4. Complete pyramid — harmonious structure
  if (topNotes.length >= 1 && heartNotes.length >= 1 && baseNotes.length >= 1) {
    return {
      kind: "balanced",
      isBalanced: true,
      message: "Harmonious structure — balanced opening, core, and dry-down.",
    };
  }

  // 5. Partial pyramid missing only Top
  if (topNotes.length === 0) {
    return {
      kind: "missing-top",
      isBalanced: false,
      message:
        "Opening note: Add a Top Note like Yuzu, Calabrian Bergamot, or White Tea to introduce your accord.",
    };
  }

  // 6. Partial pyramid missing only Heart
  return {
    kind: "missing-heart",
    isBalanced: false,
    message:
      "Core note: Add a Heart Note like Hinoki Cypress, Hojicha, or Orris Root to bridge the opening and dry-down.",
  };
}
