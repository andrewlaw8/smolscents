import type { VaultFormula } from "@/types/fragrance";

export const MOCK_VAULT_FORMULAS: VaultFormula[] = [
  {
    code: "ATELIER-0482",
    customName: "CEDAR RAIN",
    dedicationLine: "FOR SAM · 2026",
    bottleId: "bottle-apothecary-50",
    topNoteIds: ["top-yuzu", "top-white-tea"],
    heartNoteIds: ["heart-hinoki", "heart-hojicha"],
    baseNoteIds: ["base-sandalwood", "base-vetiver"],
    compoundedDate: "14 DEC 2026",
    compoundedAt: "Online Order",
    perfumerNotes:
      "Crisp yuzu and white tea balanced over hinoki cypress, roasted hojicha, and a grounded sandalwood-vetiver base.",
  },
  {
    code: "ATELIER-0104",
    customName: "SILENT CEDAR",
    bottleId: "bottle-architectural-100",
    topNoteIds: ["top-juniper-berry", "top-bergamot"],
    heartNoteIds: ["heart-hinoki", "heart-incense"],
    baseNoteIds: ["base-cedarwood", "base-oakmoss", "base-clean-skin-musk"],
    compoundedDate: "03 NOV 2026",
    compoundedAt: "Online Order",
    perfumerNotes:
      "Dry cypress and incense softened with clean skin musk so the woody base wears close and comfortable.",
  },
  {
    code: "ATELIER-0219",
    customName: "LINEN & FIG",
    bottleId: "bottle-slender-50",
    topNoteIds: ["top-fig-leaf", "top-sea-salt"],
    heartNoteIds: ["heart-matcha", "heart-orris-root"],
    baseNoteIds: ["base-clean-skin-musk", "base-cedarwood"],
    compoundedDate: "28 SEP 2026",
    compoundedAt: "Pop-Up Bar",
    perfumerNotes:
      "Green fig leaf and mineral sea salt rounded with powdery orris root and soft skin musk.",
  },
  {
    code: "ATELIER-0315",
    customName: "AMBER STUDY",
    bottleId: "bottle-apothecary-30",
    topNoteIds: ["top-cardamom", "top-pink-pepper"],
    heartNoteIds: ["heart-damask-rose", "heart-incense"],
    baseNoteIds: ["base-soft-suede", "base-smoked-vanilla", "base-golden-amber"],
    compoundedDate: "19 OCT 2026",
    compoundedAt: "Pop-Up Bar",
    perfumerNotes:
      "Warm amber and smoked vanilla lifted with green cardamom and pink pepper to keep the dry-down airy.",
  },
];
