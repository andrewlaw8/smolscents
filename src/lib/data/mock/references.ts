import type { ReferenceFragrance } from "@/types/fragrance";

export const MOCK_REFERENCE_FRAGRANCES: ReferenceFragrance[] = [
  {
    id: "ref-santal-33",
    brand: "Le Labo",
    name: "Santal 33",
    vibeTags: ["Dry Wood", "Suede", "Iconic", "Smoky"],
    description:
      "An unmistakable study in spiced cardamom, powdery Florentine iris, and dry Australian sandalwood softened over warm cedar.",
    topNoteIds: ["top-cardamom", "top-bergamot"],
    heartNoteIds: ["heart-orris-root", "heart-guaiac-wood"],
    baseNoteIds: ["base-sandalwood", "base-cedarwood", "base-white-musk"],
  },
  {
    id: "ref-wood-sage-sea-salt",
    brand: "Jo Malone London",
    name: "Wood Sage & Sea Salt",
    vibeTags: ["Coastal", "Mineral", "Effortless", "Airy"],
    description:
      "Windswept Atlantic cliffs captured through crystalline sea salt, herbaceous clary sage, and sun-bleached driftwood musk.",
    topNoteIds: ["top-sea-salt", "top-bergamot"],
    heartNoteIds: ["heart-clary-sage", "heart-ambrette"],
    baseNoteIds: ["base-cedarwood", "base-white-musk"],
  },
  {
    id: "ref-gypsy-water",
    brand: "Byredo",
    name: "Gypsy Water",
    vibeTags: ["Nomadic", "Citrus-Wood", "Incense", "Soft Vanilla"],
    description:
      "Sparkling juniper and bergamot give way to pine-scented cypress incense before settling into creamy sandalwood and smoked vanilla.",
    topNoteIds: ["top-juniper-berry", "top-bergamot", "top-pink-pepper"],
    heartNoteIds: ["heart-hinoki-cypress", "heart-orris-root", "heart-incense"],
    baseNoteIds: ["base-sandalwood", "base-vanilla-bean", "base-golden-amber"],
  },
  {
    id: "ref-philosykos",
    brand: "Diptyque",
    name: "Philosykos",
    vibeTags: ["Botanical", "Mediterranean", "Green", "Milky"],
    description:
      "An ode to the entire fig tree—crushed green foliage, cool milky pulp, and warm sun-baked white cedar.",
    topNoteIds: ["top-fig-leaf", "top-bergamot"],
    heartNoteIds: ["heart-green-fig", "heart-white-tea"],
    baseNoteIds: ["base-cedarwood", "base-white-musk"],
  },
  {
    id: "ref-hwyl",
    brand: "Aesop",
    name: "Hwyl",
    vibeTags: ["Temple Forest", "Meditative", "Smoky", "Mossy"],
    description:
      "Mist rising through an ancient Japanese cypress grove—resinous hinoki, quiet temple incense, dark oakmoss, and earthy vetiver.",
    topNoteIds: ["top-pink-pepper", "top-juniper-berry"],
    heartNoteIds: ["heart-hinoki-cypress", "heart-incense"],
    baseNoteIds: ["base-vetiver", "base-oakmoss", "base-cedarwood"],
  },
  {
    id: "ref-baccarat-rouge-540",
    brand: "Maison Francis Kurkdjian",
    name: "Baccarat Rouge 540",
    vibeTags: ["Luminous", "Mineral Amber", "Opulent", "Radiant"],
    description:
      "Alchemical clarity: radiant saffron and airy jasmine suspended over crystalline ambroxan and glowing resinous amber.",
    topNoteIds: ["top-saffron", "top-neroli"],
    heartNoteIds: ["heart-jasmine-sambac", "heart-hinoki-cypress"],
    baseNoteIds: ["base-ambroxan", "base-golden-amber", "base-cashmeran"],
  },
  {
    id: "ref-another-13",
    brand: "Le Labo",
    name: "Another 13",
    vibeTags: ["Skin Scent", "Editorial", "Clean", "Molecular"],
    description:
      "A hypnotic, glossy-magazine aura built around luminous ambroxan, botanical ambrette seed, and translucent chilled pear.",
    topNoteIds: ["top-crisp-pear", "top-bergamot"],
    heartNoteIds: ["heart-ambrette", "heart-jasmine-sambac"],
    baseNoteIds: ["base-ambroxan", "base-white-musk", "base-oakmoss"],
  },
  {
    id: "ref-mojave-ghost",
    brand: "Byredo",
    name: "Mojave Ghost",
    vibeTags: ["Sheer Floral", "Desert Air", "Second Skin", "Powdery"],
    description:
      "A delicate desert blossom unfolding through sheer nashi pear, porcelain white magnolia, and hushed sandalwood-cashmeran.",
    topNoteIds: ["top-crisp-pear", "top-yuzu"],
    heartNoteIds: ["heart-magnolia", "heart-ambrette", "heart-orris-root"],
    baseNoteIds: ["base-sandalwood", "base-cedarwood", "base-cashmeran"],
  },
  {
    id: "ref-orpheon",
    brand: "Diptyque",
    name: "Orphéon",
    vibeTags: ["Nocturnal", "Powdery Wood", "Parisian", "Tailored"],
    description:
      "The atmospheric memory of burnished wood, gin-bright juniper berry, velvet jasmine, and roasted tonka bean warmth.",
    topNoteIds: ["top-juniper-berry", "top-pink-pepper"],
    heartNoteIds: ["heart-jasmine-sambac", "heart-orris-root"],
    baseNoteIds: ["base-cedarwood", "base-tonka-bean", "base-white-musk"],
  },
  {
    id: "ref-bal-dafrique",
    brand: "Byredo",
    name: "Bal d'Afrique",
    vibeTags: ["Sunlit", "Crisp Vetiver", "Golden", "Uplifting"],
    description:
      "Effervescent Calabrian bergamot, yuzu, and neroli dancing over radiant florals and refined Haitian vetiver.",
    topNoteIds: ["top-bergamot", "top-yuzu", "top-neroli"],
    heartNoteIds: ["heart-jasmine-sambac", "heart-magnolia", "heart-white-tea"],
    baseNoteIds: ["base-vetiver", "base-cedarwood", "base-golden-amber"],
  },
];
