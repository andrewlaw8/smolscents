export type NoteTier = "top" | "heart" | "base";

export type ScentFamily =
  | "Woody"
  | "Floral"
  | "Citrus"
  | "Spicy"
  | "Musk"
  | "Gourmand"
  | "Green"
  | "Amber";

export type BottleShape = "apothecary" | "architectural" | "slender";

export type BottleVolumeMl = 30 | 50 | 100;

export interface Note {
  id: string;
  slug: string;
  name: string;
  tier: NoteTier;
  family: ScentFamily;
  description: string;
  intensity: 1 | 2 | 3 | 4 | 5;
  origin: string;
}

export interface BottleOption {
  id: string;
  name: string;
  shape: BottleShape;
  volumeMl: BottleVolumeMl;
  priceCents: number;
  description: string;
}

export interface ReferenceFragrance {
  id: string;
  brand: string;
  name: string;
  vibeTags: string[];
  description: string;
  topNoteIds: string[];
  heartNoteIds: string[];
  baseNoteIds: string[];
}

export interface CatalogProduct {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  priceCents: number;
  volumeMl: BottleVolumeMl;
  family: ScentFamily;
  shape: BottleShape;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  description: string;
}

export interface CustomBlend {
  id: string;
  customName: string;
  dedicationLine?: string;
  bottleId: string;
  topNoteIds: string[];
  heartNoteIds: string[];
  baseNoteIds: string[];
  createdAt: string;
}

export interface BlendDraft {
  customName: string;
  dedicationLine: string;
  bottleId: string;
  topNoteIds: string[];
  heartNoteIds: string[];
  baseNoteIds: string[];
  inspiredById?: string | null;
}

export type BagItem =
  | {
      kind: "custom";
      id: string;
      quantity: number;
      unitPriceCents: number;
      blend: CustomBlend;
      bottleName: string;
      bottleShape: BottleShape;
      volumeMl: BottleVolumeMl;
      noteNames: {
        top: string[];
        heart: string[];
        base: string[];
      };
    }
  | {
      kind: "catalog";
      id: string;
      quantity: number;
      unitPriceCents: number;
      product: CatalogProduct;
    };

export interface ScentProfileSegment {
  family: ScentFamily;
  count: number;
  percentage: number;
  color: string;
}
