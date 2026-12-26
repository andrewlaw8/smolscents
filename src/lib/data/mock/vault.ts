import type { VaultFormula } from "@/types/fragrance";

export const MOCK_VAULT_FORMULAS: VaultFormula[] = [
  {
    code: "ATELIER-0482",
    customName: "KYOTO RAIN",
    dedicationLine: "FOR SAM · DEC 2026",
    bottleId: "bottle-apothecary-50",
    topNoteIds: ["top-yuzu", "top-white-tea"],
    heartNoteIds: ["heart-hinoki", "heart-hojicha"],
    baseNoteIds: ["base-sandalwood", "base-vetiver"],
    compoundedDate: "14 DEC 2026",
    compoundedAt: "Kyoto Studio",
    perfumerNotes:
      "Micro-dosed yuzu rind over a 20% Kiso hinoki heartwood base; rested 21 days in chilled glass for crisp longevity.",
  },
  {
    code: "KYOTO-01",
    customName: "SILENT CEDAR",
    dedicationLine: "ARCHIVE EDITION · 01",
    bottleId: "bottle-architectural-100",
    topNoteIds: ["top-juniper-berry", "top-bergamot"],
    heartNoteIds: ["heart-hinoki", "heart-incense"],
    baseNoteIds: ["base-cedarwood", "base-oakmoss", "base-clean-skin-musk"],
    compoundedDate: "03 NOV 2026",
    compoundedAt: "Kyoto Studio",
    perfumerNotes:
      "Dry temple architecture tempered with sheer white skin musk so the incense lingers quietly close to linen.",
  },
  {
    code: "GRASSE-09",
    customName: "LINEN & FIG",
    dedicationLine: "SPRING STUDY · 2026",
    bottleId: "bottle-slender-50",
    topNoteIds: ["top-fig-leaf", "top-sea-salt"],
    heartNoteIds: ["heart-matcha", "heart-orris-root"],
    baseNoteIds: ["base-clean-skin-musk", "base-cedarwood"],
    compoundedDate: "28 SEP 2026",
    compoundedAt: "Grasse Atelier",
    perfumerNotes:
      "Green sap clarity opened with Brittany mineral salt and rounded smoothly by aged Florentine orris butter.",
  },
  {
    code: "STUDIO-118",
    customName: "AMBER STUDY",
    dedicationLine: "EVENING POP-UP · NYC",
    bottleId: "bottle-apothecary-30",
    topNoteIds: ["top-cardamom", "top-pink-pepper"],
    heartNoteIds: ["heart-damask-rose", "heart-incense"],
    baseNoteIds: ["base-soft-suede", "base-smoked-vanilla", "base-golden-amber"],
    compoundedDate: "19 OCT 2026",
    compoundedAt: "SoHo Pop-Up",
    perfumerNotes:
      "Lifted warm amber accord with brisk pink pepper and cardamom pods so the smoked vanilla stays sleek and modern.",
  },
];
