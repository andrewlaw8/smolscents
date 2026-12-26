import { BRAND } from "@/config/brand";

export type QuizAtmosphereId =
  | "rainy-kyoto"
  | "sunlit-amalfi"
  | "warm-cashmere"
  | "velvet-lounge";

export type QuizPresenceId = "intimate" | "balanced" | "bold";

export type QuizTwistId =
  | "hojicha-tea"
  | "white-florals"
  | "smoky-hinoki"
  | "fig-vanilla";

export interface QuizAnswers {
  atmosphere: QuizAtmosphereId;
  presence: QuizPresenceId;
  twist: QuizTwistId;
}

export interface QuizOption<T extends string> {
  id: T;
  label: string;
  descriptor: string;
  familyTag: string;
  swatchColor: string;
}

export interface QuizResult {
  profileName: string;
  subtitle: string;
  description: string;
  topNoteIds: string[];
  heartNoteIds: string[];
  baseNoteIds: string[];
}

export const QUIZ_ATMOSPHERE_OPTIONS: QuizOption<QuizAtmosphereId>[] = [
  {
    id: "rainy-kyoto",
    label: "Rainy Kyoto Temple",
    descriptor: "Wet cypress eaves, quiet moss, and cool morning mist.",
    familyTag: "Woody / Green",
    swatchColor: "#8D9A86",
  },
  {
    id: "sunlit-amalfi",
    label: "Sunlit Amalfi Coast",
    descriptor: "Crisp citrus rind, mineral sea spray, and linen breezes.",
    familyTag: "Citrus / Fresh",
    swatchColor: "#C9B26B",
  },
  {
    id: "warm-cashmere",
    label: "Warm Cashmere & Skin",
    descriptor: "Soft knit wool, luminous skin musk, and calm amber warmth.",
    familyTag: "Musk / Amber",
    swatchColor: "#D4C7B4",
  },
  {
    id: "velvet-lounge",
    label: "Velvet Evening Lounge",
    descriptor: "Crushed cardamom, burnished cedar, and hushed resinous smoke.",
    familyTag: "Spicy / Gourmand",
    swatchColor: "#B07B65",
  },
];

export const QUIZ_PRESENCE_OPTIONS: QuizOption<QuizPresenceId>[] = [
  {
    id: "intimate",
    label: "Intimate Skin Scent",
    descriptor: "Whisper-soft and personal—felt only at close distance.",
    familyTag: "Close Aura",
    swatchColor: "#B8B1A8",
  },
  {
    id: "balanced",
    label: "Balanced & Airy",
    descriptor: "Effortless daily presence with translucent breathing room.",
    familyTag: "Moderate Trail",
    swatchColor: "#D4C7B4",
  },
  {
    id: "bold",
    label: "Bold & Memorable",
    descriptor: "Sculptural projection and deep, enduring dry-down.",
    familyTag: "Rich Trail",
    swatchColor: "#8C6F58",
  },
];

export const QUIZ_TWIST_OPTIONS: QuizOption<QuizTwistId>[] = [
  {
    id: "hojicha-tea",
    label: "Roasted Hojicha & White Tea",
    descriptor: "Steamed silver needle buds meeting toasted Japanese tea leaves.",
    familyTag: "Tea Accord",
    swatchColor: "#8C6F58",
  },
  {
    id: "white-florals",
    label: "Soft White Florals",
    descriptor: "Cool Florentine iris powder with sheer magnolia and jasmine.",
    familyTag: "Floral Veil",
    swatchColor: "#C09B97",
  },
  {
    id: "smoky-hinoki",
    label: "Smoky Hinoki & Incense",
    descriptor: "Sacred temple timber ribboned with quiet kyara resin smoke.",
    familyTag: "Wood Smoke",
    swatchColor: "#8D9A86",
  },
  {
    id: "fig-vanilla",
    label: "Warm Fig & Vanilla",
    descriptor: "Crushed green fig stem mellowed over dry smoked vanilla pod.",
    familyTag: "Green Warmth",
    swatchColor: "#B8925A",
  },
];

const ATMOSPHERE_SEEDS: Record<
  QuizAtmosphereId,
  { name: string; top: string; heart: string; base: string; note: string }
> = {
  "rainy-kyoto": {
    name: "Quiet Hinoki",
    top: "top-yuzu",
    heart: "heart-hinoki",
    base: "base-vetiver",
    note: "Anchored in damp temple wood and crisp Kochi citrus.",
  },
  "sunlit-amalfi": {
    name: "Saline Bergamot",
    top: "top-bergamot",
    heart: "heart-clary-sage",
    base: "base-ambroxan",
    note: "Brightened with coastal salt air and sunlit Italian zest.",
  },
  "warm-cashmere": {
    name: "Silk & Skin",
    top: "top-white-tea",
    heart: "heart-ambrette",
    base: "base-clean-skin-musk",
    note: "Wrapped in translucent tea steam and intimate second-skin musk.",
  },
  "velvet-lounge": {
    name: "Amber Nocturne",
    top: "top-cardamom",
    heart: "heart-orris-root",
    base: "base-sandalwood",
    note: "Shaped by cool green spice, suede iris, and creamy heartwood.",
  },
};

const TWIST_ADDITIONS: Record<
  QuizTwistId,
  { suffix: string; top?: string; heart: string; base?: string }
> = {
  "hojicha-tea": {
    suffix: "Roasted Tea",
    top: "top-white-tea",
    heart: "heart-hojicha",
    base: "base-cedarwood",
  },
  "white-florals": {
    suffix: "Porcelain Iris",
    top: "top-neroli",
    heart: "heart-orris-root",
    base: "base-clean-skin-musk",
  },
  "smoky-hinoki": {
    suffix: "Temple Smoke",
    top: "top-pink-pepper",
    heart: "heart-incense",
    base: "base-oakmoss",
  },
  "fig-vanilla": {
    suffix: "Fig & Ember",
    top: "top-fig-leaf",
    heart: "heart-matcha",
    base: "base-smoked-vanilla",
  },
};

const PRESENCE_MODIFIERS: Record<
  QuizPresenceId,
  { label: string; topBoost?: string; baseBoost: string; maxTotal: number }
> = {
  intimate: {
    label: "Sheer Skin Veil",
    baseBoost: "base-clean-skin-musk",
    maxTotal: 4,
  },
  balanced: {
    label: "Tailored Airy Aura",
    topBoost: "top-sea-salt",
    baseBoost: "base-sandalwood",
    maxTotal: 5,
  },
  bold: {
    label: "Sculptural Statement",
    topBoost: "top-saffron",
    baseBoost: "base-golden-amber",
    maxTotal: 6,
  },
};

function pushUnique(list: string[], id?: string) {
  if (!id || list.includes(id) || list.length >= BRAND.maxNotesPerTier) return;
  list.push(id);
}

/**
 * Generates a curated 4–6 note starting accord guaranteed to contain at least
 * 1 Top, 1 Heart, and 1 Base note drawn exclusively from valid inventory IDs.
 */
export function generateQuizAccord(answers: QuizAnswers): QuizResult {
  const baseSeed = ATMOSPHERE_SEEDS[answers.atmosphere];
  const twist = TWIST_ADDITIONS[answers.twist];
  const presence = PRESENCE_MODIFIERS[answers.presence];

  const topNoteIds: string[] = [baseSeed.top];
  const heartNoteIds: string[] = [baseSeed.heart];
  const baseNoteIds: string[] = [baseSeed.base];

  // Always layer in the signature twist heart note
  pushUnique(heartNoteIds, twist.heart);

  const countTotal = () =>
    topNoteIds.length + heartNoteIds.length + baseNoteIds.length;

  // Add twist top or base according to target presence depth (4–6 notes)
  if (countTotal() < presence.maxTotal) {
    pushUnique(baseNoteIds, twist.base ?? presence.baseBoost);
  }
  if (countTotal() < presence.maxTotal) {
    pushUnique(topNoteIds, twist.top ?? presence.topBoost);
  }
  if (countTotal() < presence.maxTotal) {
    pushUnique(
      baseNoteIds,
      answers.presence === "bold" ? "base-golden-amber" : presence.baseBoost
    );
  }
  if (countTotal() < presence.maxTotal) {
    pushUnique(topNoteIds, presence.topBoost);
  }

  // Build refined profile title
  const profileName =
    answers.atmosphere === "rainy-kyoto" && answers.twist === "smoky-hinoki"
      ? "Quiet Hinoki"
      : `${baseSeed.name} · ${twist.suffix}`;

  return {
    profileName,
    subtitle: `${presence.label} · ${countTotal()} Notes`,
    description: `${baseSeed.note} Layered with ${twist.suffix.toLowerCase()} character for ${presence.label.toLowerCase()}.`,
    topNoteIds,
    heartNoteIds,
    baseNoteIds,
  };
}
