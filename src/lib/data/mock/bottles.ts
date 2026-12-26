import type { BottleOption, BottleShape } from "@/types/fragrance";

export interface BottleStyleMeta {
  shape: BottleShape;
  name: string;
  subtitle: string;
  description: string;
}

export const BOTTLE_STYLES: BottleStyleMeta[] = [
  {
    shape: "apothecary",
    name: "Cylindrical Apothecary",
    subtitle: "Weighted Round Flacon",
    description:
      "Hand-finished cylindrical glass with gentle rounded shoulders and a matte black magnetic cap.",
  },
  {
    shape: "architectural",
    name: "Architectural Square",
    subtitle: "Monolithic Heavy Base",
    description:
      "Crisp ninety-degree facets in thick optical flint glass—minimalist geometry inspired by Kyoto stone.",
  },
  {
    shape: "slender",
    name: "Slender Column",
    subtitle: "Tall Editorial Silhouette",
    description:
      "An elongated fluted-inspired silhouette engineered for balanced grip and refined vanity presence.",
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
    description: "Travel-ready 30mL weighted cylindrical apothecary flacon.",
  },
  {
    id: "bottle-apothecary-50",
    name: "Cylindrical Apothecary",
    shape: "apothecary",
    volumeMl: 50,
    priceCents: 16500,
    description: "Signature 50mL weighted cylindrical apothecary flacon.",
  },
  {
    id: "bottle-apothecary-100",
    name: "Cylindrical Apothecary",
    shape: "apothecary",
    volumeMl: 100,
    priceCents: 24500,
    description: "Atelier archive 100mL cylindrical apothecary flacon.",
  },

  // Architectural Square
  {
    id: "bottle-architectural-30",
    name: "Architectural Square",
    shape: "architectural",
    volumeMl: 30,
    priceCents: 12500,
    description: "Compact 30mL thick-walled monolithic square glass vessel.",
  },
  {
    id: "bottle-architectural-50",
    name: "Architectural Square",
    shape: "architectural",
    volumeMl: 50,
    priceCents: 17500,
    description: "Signature 50mL thick-walled monolithic square glass vessel.",
  },
  {
    id: "bottle-architectural-100",
    name: "Architectural Square",
    shape: "architectural",
    volumeMl: 100,
    priceCents: 26000,
    description: "Collector 100mL thick-walled monolithic square glass vessel.",
  },

  // Slender Column
  {
    id: "bottle-slender-30",
    name: "Slender Column",
    shape: "slender",
    volumeMl: 30,
    priceCents: 12000,
    description: "Elongated 30mL slender column vessel in pure optical glass.",
  },
  {
    id: "bottle-slender-50",
    name: "Slender Column",
    shape: "slender",
    volumeMl: 50,
    priceCents: 17000,
    description: "Signature 50mL slender column vessel in pure optical glass.",
  },
  {
    id: "bottle-slender-100",
    name: "Slender Column",
    shape: "slender",
    volumeMl: 100,
    priceCents: 25500,
    description: "Gallery-scale 100mL slender column vessel in pure optical glass.",
  },
];
