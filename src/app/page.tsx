import type { Metadata } from "next";
import { BRAND } from "@/config/brand";
import {
  getBottleOptions,
  getNotes,
  getReferenceFragrances,
} from "@/lib/data/repository";
import { AtelierWorkspace } from "@/components/creator/AtelierWorkspace";

export const metadata: Metadata = {
  title: `The Atelier — Custom Perfume Creator | ${BRAND.name}`,
  description:
    "Compose your signature Eau de Parfum from 30 rare raw materials, select your glass flacon, and personalize your apothecary label.",
};

export default async function HomePage() {
  const [notes, bottles, references] = await Promise.all([
    getNotes(),
    getBottleOptions(),
    getReferenceFragrances(),
  ]);

  return (
    <AtelierWorkspace notes={notes} bottles={bottles} references={references} />
  );
}
