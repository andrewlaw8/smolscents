import type {
  Note,
  NoteTier,
  ScentFamily,
  ScentProfileSegment,
} from "@/types/fragrance";

export const ALL_SCENT_FAMILIES: ScentFamily[] = [
  "Woody",
  "Floral",
  "Citrus",
  "Green",
  "Spicy",
  "Musk",
  "Amber",
  "Gourmand",
];

/**
 * Restrained Japandi mineral & earth tones for the Scent Profile Breakdown bar.
 */
export const SCENT_FAMILY_COLORS: Record<ScentFamily, string> = {
  Woody: "#7A6352",
  Floral: "#C2A19E",
  Citrus: "#C5A059",
  Green: "#6E7D69",
  Spicy: "#9E634D",
  Musk: "#B7B0A7",
  Amber: "#A87B4F",
  Gourmand: "#8A6D5E",
};

export const TIER_META: Record<
  NoteTier,
  { index: string; label: string; shortLabel: string; timing: string }
> = {
  top: {
    index: "01.",
    label: "Top Notes",
    shortLabel: "Top",
    timing: "First Impression · 0–15 min",
  },
  heart: {
    index: "02.",
    label: "Heart Notes",
    shortLabel: "Heart",
    timing: "Core Character · 15 min–4 hr",
  },
  base: {
    index: "03.",
    label: "Base Notes",
    shortLabel: "Base",
    timing: "Skin Dry-Down · 4–12 hr",
  },
};

export function formatPrice(priceCents: number): string {
  const dollars = priceCents / 100;
  return Number.isInteger(dollars)
    ? `$${dollars.toLocaleString("en-US")}`
    : `$${dollars.toFixed(2)}`;
}

export function computeScentProfile(selectedNotes: Note[]): ScentProfileSegment[] {
  if (selectedNotes.length === 0) return [];

  const counts = new Map<ScentFamily, number>();
  for (const note of selectedNotes) {
    counts.set(note.family, (counts.get(note.family) ?? 0) + 1);
  }

  const total = selectedNotes.length;
  const raw = Array.from(counts.entries())
    .map(([family, count]) => ({
      family,
      count,
      exact: (count / total) * 100,
      percentage: Math.floor((count / total) * 100),
      color: SCENT_FAMILY_COLORS[family],
    }))
    .sort((a, b) => b.count - a.count || a.family.localeCompare(b.family));

  // Distribute rounding remainder so percentages always sum cleanly to 100%
  let remainder = 100 - raw.reduce((acc, item) => acc + item.percentage, 0);
  const byFraction = [...raw].sort(
    (a, b) => b.exact - b.percentage - (a.exact - a.percentage)
  );
  for (let i = 0; i < byFraction.length && remainder > 0; i += 1) {
    byFraction[i].percentage += 1;
    remainder -= 1;
  }

  return raw.map(({ family, count, percentage, color }) => ({
    family,
    count,
    percentage,
    color,
  }));
}

export function generateFormulaCode(noteIds: string[]): string {
  if (noteIds.length === 0) return "AS-000";
  let hash = 0;
  const joined = noteIds.join("|");
  for (let i = 0; i < joined.length; i += 1) {
    hash = (hash * 31 + joined.charCodeAt(i)) % 900;
  }
  const num = String(100 + Math.abs(hash)).padStart(3, "0");
  return `AS-${num}`;
}
