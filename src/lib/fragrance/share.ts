import { BRAND } from "@/config/brand";
import type {
  BlendDraft,
  BottleOption,
  Note,
  NoteTier,
} from "@/types/fragrance";

/**
 * URL Serialization for Shareable Formulas & QR Code Refills
 *
 * Format:
 *   /?t=yuzu,white-tea&h=hinoki&b=sandalwood&v=apothecary-50&n=KYOTO%20RAIN&s=DEC%202026
 *
 * TODO(supabase): For short, permanent bottle-engraved QR links, add a
 * dynamic route `/vault/[code]` that fetches the archived record via:
 *   const { data } = await supabase
 *     .from("formulas")
 *     .select("*")
 *     .eq("code", code)
 *     .maybeSingle();
 * and redirects or hydrates The Atelier from the persisted row.
 */

export interface DecodedFormulaPayload {
  topNoteIds: string[];
  heartNoteIds: string[];
  baseNoteIds: string[];
  bottleId?: string;
  customName?: string;
  dedicationLine?: string;
}

export function formatFormulaNumber(noteIds: string[]): string {
  if (noteIds.length === 0) return "NO. 0000";
  let hash = 482;
  const joined = [...noteIds].sort().join("|");
  for (let i = 0; i < joined.length; i += 1) {
    hash = (hash * 33 + joined.charCodeAt(i)) % 9000;
  }
  const num = String(100 + Math.abs(hash)).padStart(4, "0");
  return `NO. ${num}`;
}

export function encodeBlendToQueryParams(
  draft: Pick<
    BlendDraft,
    | "topNoteIds"
    | "heartNoteIds"
    | "baseNoteIds"
    | "bottleId"
    | "customName"
    | "dedicationLine"
  >,
  notes: Note[]
): string {
  const noteById = new Map(notes.map((n) => [n.id, n]));
  const params = new URLSearchParams();

  const mapSlugs = (ids: string[]) =>
    ids
      .map((id) => noteById.get(id)?.slug)
      .filter((s): s is string => Boolean(s));

  const topSlugs = mapSlugs(draft.topNoteIds);
  const heartSlugs = mapSlugs(draft.heartNoteIds);
  const baseSlugs = mapSlugs(draft.baseNoteIds);

  if (topSlugs.length > 0) params.set("t", topSlugs.join(","));
  if (heartSlugs.length > 0) params.set("h", heartSlugs.join(","));
  if (baseSlugs.length > 0) params.set("b", baseSlugs.join(","));

  if (draft.bottleId) {
    const shortBottle = draft.bottleId.startsWith("bottle-")
      ? draft.bottleId.slice("bottle-".length)
      : draft.bottleId;
    params.set("v", shortBottle);
  }

  const trimmedName = draft.customName.trim();
  if (trimmedName) {
    params.set("n", trimmedName.slice(0, BRAND.maxCustomNameLength).toUpperCase());
  }

  const trimmedSub = draft.dedicationLine.trim();
  if (trimmedSub) {
    params.set("s", trimmedSub.slice(0, BRAND.maxDedicationLength).toUpperCase());
  }

  return params.toString();
}

export function buildShareableUrl(
  draft: Pick<
    BlendDraft,
    | "topNoteIds"
    | "heartNoteIds"
    | "baseNoteIds"
    | "bottleId"
    | "customName"
    | "dedicationLine"
  >,
  notes: Note[],
  origin?: string
): string {
  const query = encodeBlendToQueryParams(draft, notes);
  const base =
    origin ??
    (typeof window !== "undefined" ? window.location.origin : "");
  return query ? `${base}/?${query}` : `${base}/`;
}

export function decodeBlendFromSearchParams(
  searchParams: { get(key: string): string | null },
  notes: Note[],
  bottles: BottleOption[]
): DecodedFormulaPayload | null {
  const matchTierNotes = (raw: string | null, tier: NoteTier): string[] => {
    if (!raw) return [];
    const tokens = raw
      .split(",")
      .map((token) => token.trim().toLowerCase())
      .filter(Boolean);

    const tierNotes = notes.filter((n) => n.tier === tier);
    const seen = new Set<string>();
    const resolved: string[] = [];

    for (const token of tokens) {
      const match = tierNotes.find(
        (n) => n.slug.toLowerCase() === token || n.id.toLowerCase() === token
      );
      if (match && !seen.has(match.id)) {
        seen.add(match.id);
        resolved.push(match.id);
      }
      if (resolved.length >= BRAND.maxNotesPerTier) break;
    }

    return resolved;
  };

  const topNoteIds = matchTierNotes(searchParams.get("t"), "top");
  const heartNoteIds = matchTierNotes(searchParams.get("h"), "heart");
  const baseNoteIds = matchTierNotes(searchParams.get("b"), "base");

  if (
    topNoteIds.length === 0 &&
    heartNoteIds.length === 0 &&
    baseNoteIds.length === 0
  ) {
    return null;
  }

  const rawBottle = searchParams.get("v")?.trim().toLowerCase();
  let bottleId: string | undefined;
  if (rawBottle) {
    const bottleMatch = bottles.find(
      (b) =>
        b.id.toLowerCase() === rawBottle ||
        b.id.toLowerCase() === `bottle-${rawBottle}`
    );
    if (bottleMatch) {
      bottleId = bottleMatch.id;
    }
  }

  const rawName = searchParams.get("n")?.trim();
  const customName = rawName
    ? rawName.slice(0, BRAND.maxCustomNameLength).toUpperCase()
    : undefined;

  const rawSub = searchParams.get("s")?.trim();
  const dedicationLine = rawSub
    ? rawSub.slice(0, BRAND.maxDedicationLength).toUpperCase()
    : undefined;

  return {
    topNoteIds,
    heartNoteIds,
    baseNoteIds,
    bottleId,
    customName,
    dedicationLine,
  };
}
