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

export interface ReferenceNoteLayers {
  top: string[];
  heart: string[];
  base: string[];
}

export interface ReferenceFragrance {
  id: string;
  brand: string;
  name: string;
  primaryFamily: ScentFamily;
  swatchColor: string;
  swatchName: string;
  vibeTags: string[];
  description: string;
  displayNotes: ReferenceNoteLayers;
  mappedNoteIds: ReferenceNoteLayers;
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

export interface DiscoveryTrioSlot {
  slotId: string;
  blend: CustomBlend;
  noteNames: ReferenceNoteLayers;
}

export interface DiscoveryTrio {
  id: string;
  slots: DiscoveryTrioSlot[];
  priceCents: number;
  creditValueCents: number;
}

export interface VaultFormula {
  code: string;
  customName: string;
  dedicationLine?: string;
  bottleId: string;
  topNoteIds: string[];
  heartNoteIds: string[];
  baseNoteIds: string[];
  compoundedDate: string;
  compoundedAt: string;
  perfumerNotes: string;
}

export interface GiftBoxItem {
  id: string;
  name: string;
  subtitle: string;
  recipientName?: string;
  giftNote?: string;
  voucherVolumeMl: BottleVolumeMl;
}

export type BagItem =
  | {
      kind: "custom";
      id: string;
      quantity: number;
      unitPriceCents: number;
      isRefill?: boolean;
      originalUnitPriceCents?: number;
      blend: CustomBlend;
      bottleName: string;
      bottleShape: BottleShape;
      volumeMl: BottleVolumeMl;
      noteNames: ReferenceNoteLayers;
    }
  | {
      kind: "catalog";
      id: string;
      quantity: number;
      unitPriceCents: number;
      product: CatalogProduct;
    }
  | {
      kind: "trio";
      id: string;
      quantity: number;
      unitPriceCents: number;
      trio: DiscoveryTrio;
    }
  | {
      kind: "gift";
      id: string;
      quantity: number;
      unitPriceCents: number;
      giftBox: GiftBoxItem;
    };

export interface ScentProfileSegment {
  family: ScentFamily;
  count: number;
  percentage: number;
  color: string;
}
