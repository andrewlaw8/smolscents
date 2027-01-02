import type { BottleOption, BottleShape } from "@/types/fragrance";

export interface BottleStyleMeta {
  shape: BottleShape;
  name: string;
  description: string;
}

export const BOTTLE_STYLES: BottleStyleMeta[] = [
  {
    shape: "apothecary",
    name: "Cylindrical Apothecary",
    description:
      "Round glass bottle with gentle shoulders and a matte black cap.",
  },
  {
    shape: "architectural",
    name: "Architectural Square",
    description:
      "Thick-base square glass bottle with crisp edges and a matte black cap.",
  },
  {
    shape: "slender",
    name: "Slender Column",
    description:
      "Tall, narrow glass bottle designed for a balanced grip and clean profile.",
  },
];

export const MOCK_BOTTLE_OPTIONS: BottleOption[] = [
  // Cylindrical Apothecary
  {
    id: "bottle-apothecary-30",
    name: "Cylindrical Apothecary",
    shape: "apothecary",
    volumeMl: 30,
    priceCents: 11500,
    description: "30mL round glass apothecary bottle.",
  },
  {
    id: "bottle-apothecary-50",
    name: "Cylindrical Apothecary",
    shape: "apothecary",
    volumeMl: 50,
    priceCents: 16500,
    description: "50mL round glass apothecary bottle.",
  },
  {
    id: "bottle-apothecary-100",
    name: "Cylindrical Apothecary",
    shape: "apothecary",
    volumeMl: 100,
    priceCents: 24500,
    description: "100mL round glass apothecary bottle.",
  },

  // Architectural Square
  {
    id: "bottle-architectural-30",
    name: "Architectural Square",
    shape: "architectural",
    volumeMl: 30,
    priceCents: 12500,
    description: "30mL heavy-base square glass bottle.",
  },
  {
    id: "bottle-architectural-50",
    name: "Architectural Square",
    shape: "architectural",
    volumeMl: 50,
    priceCents: 17500,
    description: "50mL heavy-base square glass bottle.",
  },
  {
    id: "bottle-architectural-100",
    name: "Architectural Square",
    shape: "architectural",
    volumeMl: 100,
    priceCents: 26000,
    description: "100mL heavy-base square glass bottle.",
  },

  // Slender Column
  {
    id: "bottle-slender-30",
    name: "Slender Column",
    shape: "slender",
    volumeMl: 30,
    priceCents: 12000,
    description: "30mL slender column glass bottle.",
  },
  {
    id: "bottle-slender-50",
    name: "Slender Column",
    shape: "slender",
    volumeMl: 50,
    priceCents: 17000,
    description: "50mL slender column glass bottle.",
  },
  {
    id: "bottle-slender-100",
    name: "Slender Column",
    shape: "slender",
    volumeMl: 100,
    priceCents: 25500,
    description: "100mL slender column glass bottle.",
  },
];
