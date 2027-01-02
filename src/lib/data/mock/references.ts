import type { ReferenceFragrance } from "@/types/fragrance";

const SWATCH = {
  sage: { swatchColor: "#8D9A86", swatchName: "Sage" },
  ochre: { swatchColor: "#B8925A", swatchName: "Warm Ochre" },
  sand: { swatchColor: "#D4C7B4", swatchName: "Pale Sand" },
  cedar: { swatchColor: "#8C6F58", swatchName: "Cedar" },
  terracotta: { swatchColor: "#B07B65", swatchName: "Soft Terracotta" },
  rose: { swatchColor: "#C09B97", swatchName: "Dusty Rose" },
  yuzu: { swatchColor: "#C9B26B", swatchName: "Muted Yuzu" },
  mist: { swatchColor: "#B8B1A8", swatchName: "Warm Mist" },
} as const;

/**
 * 50 Curated Olfactory Reference Icons spanning 15 designer and niche houses.
 * Each entry maintains authentic `displayNotes` alongside `mappedNoteIds`
 * mapped strictly to valid IDs in `src/lib/data/mock/notes.ts`.
 */
export const MOCK_REFERENCE_FRAGRANCES: ReferenceFragrance[] = [
  // ── Le Labo (5) ────────────────────────────────────────────────────────────
  {
    id: "ref-santal-33",
    brand: "Le Labo",
    name: "Santal 33",
    primaryFamily: "Woody",
    ...SWATCH.cedar,
    vibeTags: ["Dry Wood", "Suede", "Spiced"],
    description:
      "Cool green cardamom and powdery iris layered over dry sandalwood, cedar, and soft suede.",
    displayNotes: {
      top: ["Cardamom", "Violet Accord"],
      heart: ["Iris", "Ambrox", "Papyrus"],
      base: ["Sandalwood", "Cedarwood", "Leather"],
    },
    mappedNoteIds: {
      top: ["top-cardamom", "top-bergamot"],
      heart: ["heart-orris-root", "heart-hinoki"],
      base: ["base-sandalwood", "base-soft-suede", "base-cedarwood"],
    },
  },
  {
    id: "ref-another-13",
    brand: "Le Labo",
    name: "Another 13",
    primaryFamily: "Musk",
    ...SWATCH.mist,
    vibeTags: ["Skin Scent", "Clean", "Mineral"],
    description:
      "Radiant ambroxan, botanical ambrette seed, and sheer skin musk with a crisp, paper-clean finish.",
    displayNotes: {
      top: ["Pear", "Citrus", "Apple"],
      heart: ["Ambrette Seed", "Jasmine Petals", "Moss"],
      base: ["Iso E Super", "Ambroxan", "Musk"],
    },
    mappedNoteIds: {
      top: ["top-white-tea", "top-bergamot"],
      heart: ["heart-ambrette", "heart-jasmine"],
      base: ["base-ambroxan", "base-clean-skin-musk", "base-oakmoss"],
    },
  },
  {
    id: "ref-the-noir-29",
    brand: "Le Labo",
    name: "Thé Noir 29",
    primaryFamily: "Green",
    ...SWATCH.sage,
    vibeTags: ["Black Tea", "Fig", "Evening"],
    description:
      "Crisp bergamot and green fig leaves warming into dark roasted tea, dry cedar, and vetiver.",
    displayNotes: {
      top: ["Bergamot", "Fig", "Bay Leaf"],
      heart: ["Black Tea", "Cedarwood", "Vetiver"],
      base: ["Hay", "Tobacco", "Musk"],
    },
    mappedNoteIds: {
      top: ["top-fig-leaf", "top-bergamot"],
      heart: ["heart-hojicha", "heart-clary-sage"],
      base: ["base-vetiver", "base-cedarwood", "base-clean-skin-musk"],
    },
  },
  {
    id: "ref-the-matcha-26",
    brand: "Le Labo",
    name: "Thé Matcha 26",
    primaryFamily: "Green",
    ...SWATCH.sage,
    vibeTags: ["Matcha", "Soft Wood", "Intimate"],
    description:
      "Creamy green matcha tea and soft fig leaf resting over bitter citrus and smooth cedar.",
    displayNotes: {
      top: ["Bitter Orange", "Bergamot"],
      heart: ["Matcha Tea", "Creamy Fig"],
      base: ["Vetiver", "Cedarwood", "Musk"],
    },
    mappedNoteIds: {
      top: ["top-fig-leaf", "top-yuzu"],
      heart: ["heart-matcha", "heart-ambrette"],
      base: ["base-cedarwood", "base-vetiver", "base-clean-skin-musk"],
    },
  },
  {
    id: "ref-rose-31",
    brand: "Le Labo",
    name: "Rose 31",
    primaryFamily: "Floral",
    ...SWATCH.rose,
    vibeTags: ["Spiced Rose", "Dry Wood", "Smoky"],
    description:
      "Unsweetened rose petals dressed in cool spice, dry cedarwood, resinous smoke, and soft suede.",
    displayNotes: {
      top: ["Cumin", "Pepper"],
      heart: ["Centifolia Rose", "Cedar"],
      base: ["Olibanum", "Guaiac Wood", "Labdanum"],
    },
    mappedNoteIds: {
      top: ["top-pink-pepper", "top-cardamom"],
      heart: ["heart-damask-rose", "heart-incense"],
      base: ["base-cedarwood", "base-golden-amber", "base-soft-suede"],
    },
  },

  // ── Byredo (5) ─────────────────────────────────────────────────────────────
  {
    id: "ref-gypsy-water",
    brand: "Byredo",
    name: "Gypsy Water",
    primaryFamily: "Woody",
    ...SWATCH.sand,
    vibeTags: ["Citrus-Wood", "Incense", "Soft Vanilla"],
    description:
      "Bright juniper and bergamot opening into pine incense, creamy sandalwood, and dry vanilla.",
    displayNotes: {
      top: ["Bergamot", "Juniper Berries", "Pepper"],
      heart: ["Incense", "Pine Needles", "Orris"],
      base: ["Amber", "Vanilla", "Sandalwood"],
    },
    mappedNoteIds: {
      top: ["top-juniper-berry", "top-bergamot", "top-pink-pepper"],
      heart: ["heart-incense", "heart-hinoki", "heart-orris-root"],
      base: ["base-sandalwood", "base-smoked-vanilla", "base-golden-amber"],
    },
  },
  {
    id: "ref-mojave-ghost",
    brand: "Byredo",
    name: "Mojave Ghost",
    primaryFamily: "Floral",
    ...SWATCH.sand,
    vibeTags: ["Sheer Floral", "Powdery", "Clean"],
    description:
      "Light botanical ambrette, sheer magnolia, powdery iris, and creamy sandalwood close to skin.",
    displayNotes: {
      top: ["Ambrette", "Sapodilla"],
      heart: ["Violet", "Sandalwood", "Magnolia"],
      base: ["Ambergris", "Cedarwood", "Chantilly Musk"],
    },
    mappedNoteIds: {
      top: ["top-white-tea", "top-bergamot"],
      heart: ["heart-magnolia", "heart-ambrette", "heart-orris-root"],
      base: ["base-sandalwood", "base-cedarwood", "base-clean-skin-musk"],
    },
  },
  {
    id: "ref-bal-dafrique",
    brand: "Byredo",
    name: "Bal d'Afrique",
    primaryFamily: "Citrus",
    ...SWATCH.yuzu,
    vibeTags: ["Bright", "Vetiver", "Warm Citrus"],
    description:
      "Sparkling citrus and orange blossom floating over soft white florals and clean vetiver.",
    displayNotes: {
      top: ["Bergamot", "Lemon", "Neroli"],
      heart: ["Violet", "Jasmine", "Cyclamen"],
      base: ["Vetiver", "Cedarwood", "Amber"],
    },
    mappedNoteIds: {
      top: ["top-bergamot", "top-yuzu", "top-neroli"],
      heart: ["heart-jasmine", "heart-magnolia"],
      base: ["base-vetiver", "base-cedarwood", "base-golden-amber"],
    },
  },
  {
    id: "ref-blanche",
    brand: "Byredo",
    name: "Blanche",
    primaryFamily: "Musk",
    ...SWATCH.mist,
    vibeTags: ["Clean Linen", "Aldehydic", "Pure"],
    description:
      "Pressed white cotton with dry pink pepper, sheer rose petals, and soft clean musk.",
    displayNotes: {
      top: ["White Rose", "Pink Pepper", "Aldehydes"],
      heart: ["Violet", "Neroli", "Peony"],
      base: ["Blonde Woods", "Sandalwood", "Musk"],
    },
    mappedNoteIds: {
      top: ["top-pink-pepper", "top-neroli"],
      heart: ["heart-damask-rose", "heart-magnolia"],
      base: ["base-clean-skin-musk", "base-sandalwood"],
    },
  },
  {
    id: "ref-bibliotheque",
    brand: "Byredo",
    name: "Bibliothèque",
    primaryFamily: "Amber",
    ...SWATCH.terracotta,
    vibeTags: ["Old Paper", "Suede", "Warm"],
    description:
      "Leather-bound books and dry paper warmed by soft stone fruit, powdery iris, and smoked vanilla.",
    displayNotes: {
      top: ["Peach", "Plum"],
      heart: ["Peony", "Violet"],
      base: ["Leather", "Patchouli", "Vanilla"],
    },
    mappedNoteIds: {
      top: ["top-cardamom", "top-pink-pepper"],
      heart: ["heart-orris-root", "heart-damask-rose"],
      base: ["base-soft-suede", "base-smoked-vanilla", "base-sandalwood"],
    },
  },

  // ── Diptyque (5) ───────────────────────────────────────────────────────────
  {
    id: "ref-philosykos",
    brand: "Diptyque",
    name: "Philosykos",
    primaryFamily: "Green",
    ...SWATCH.sage,
    vibeTags: ["Green", "Fig Tree", "Woody"],
    description:
      "Snapped green fig leaves, creamy unripe fruit, and sun-warmed white cedar bark.",
    displayNotes: {
      top: ["Fig Leaf", "Fig"],
      heart: ["Green Notes", "Coconut Accord"],
      base: ["Fig Tree Wood", "White Cedar"],
    },
    mappedNoteIds: {
      top: ["top-fig-leaf", "top-bergamot"],
      heart: ["heart-matcha", "heart-clary-sage"],
      base: ["base-cedarwood", "base-clean-skin-musk"],
    },
  },
  {
    id: "ref-orpheon",
    brand: "Diptyque",
    name: "Orphéon",
    primaryFamily: "Woody",
    ...SWATCH.cedar,
    vibeTags: ["Powdery Wood", "Juniper", "Evening"],
    description:
      "Warm polished cedar cooled by crisp juniper berry and softened with jasmine and roasted tonka.",
    displayNotes: {
      top: ["Juniper Berry"],
      heart: ["Jasmine"],
      base: ["Powdery Notes", "Cedar", "Tonka Bean"],
    },
    mappedNoteIds: {
      top: ["top-juniper-berry", "top-pink-pepper"],
      heart: ["heart-jasmine", "heart-orris-root"],
      base: ["base-cedarwood", "base-tonka-bean", "base-clean-skin-musk"],
    },
  },
  {
    id: "ref-tam-dao",
    brand: "Diptyque",
    name: "Tam Dao",
    primaryFamily: "Woody",
    ...SWATCH.cedar,
    vibeTags: ["Sandalwood", "Cypress", "Calm"],
    description:
      "A direct, creamy sandalwood balanced with aromatic cypress and dry cedar.",
    displayNotes: {
      top: ["Cypress", "Myrtle", "Rose"],
      heart: ["Sandalwood", "Cedar"],
      base: ["Spices", "Amber", "White Musk"],
    },
    mappedNoteIds: {
      top: ["top-juniper-berry", "top-pink-pepper"],
      heart: ["heart-hinoki", "heart-hojicha"],
      base: ["base-sandalwood", "base-cedarwood", "base-clean-skin-musk"],
    },
  },
  {
    id: "ref-eau-duelle",
    brand: "Diptyque",
    name: "Eau Duelle",
    primaryFamily: "Gourmand",
    ...SWATCH.ochre,
    vibeTags: ["Dry Vanilla", "Incense", "Spiced"],
    description:
      "Unsweetened dark vanilla tempered with cool cardamom, juniper berry, and dry frankincense.",
    displayNotes: {
      top: ["Cardamom", "Juniper", "Pink Pepper"],
      heart: ["Frankincense", "Black Tea"],
      base: ["Vanilla", "Ambroxan", "Cypriol"],
    },
    mappedNoteIds: {
      top: ["top-cardamom", "top-juniper-berry", "top-pink-pepper"],
      heart: ["heart-incense", "heart-hojicha"],
      base: ["base-smoked-vanilla", "base-ambroxan"],
    },
  },
  {
    id: "ref-fleur-de-peau",
    brand: "Diptyque",
    name: "Fleur de Peau",
    primaryFamily: "Musk",
    ...SWATCH.rose,
    vibeTags: ["Second Skin", "Iris", "Soft"],
    description:
      "Cottony skin musk lifted with pink pepper, ambrette seed, and powdery iris root.",
    displayNotes: {
      top: ["Pink Pepper", "Bergamot", "Aldehydes"],
      heart: ["Iris", "Rose"],
      base: ["Ambrette", "Musk", "Sandalwood"],
    },
    mappedNoteIds: {
      top: ["top-pink-pepper", "top-bergamot"],
      heart: ["heart-orris-root", "heart-ambrette", "heart-damask-rose"],
      base: ["base-clean-skin-musk", "base-sandalwood"],
    },
  },

  // ── Aesop (4) ──────────────────────────────────────────────────────────────
  {
    id: "ref-hwyl",
    brand: "Aesop",
    name: "Hwyl",
    primaryFamily: "Woody",
    ...SWATCH.sage,
    vibeTags: ["Smoky Forest", "Mossy", "Earthy"],
    description:
      "Damp cypress timber, dry incense smoke, dark oakmoss, and earthy vetiver.",
    displayNotes: {
      top: ["Thyme", "Elemi", "Pink Pepper"],
      heart: ["Cypress", "Suede", "Geranium"],
      base: ["Vetiver", "Frankincense", "Moss"],
    },
    mappedNoteIds: {
      top: ["top-pink-pepper", "top-juniper-berry"],
      heart: ["heart-hinoki", "heart-incense"],
      base: ["base-vetiver", "base-oakmoss", "base-cedarwood"],
    },
  },
  {
    id: "ref-tacit",
    brand: "Aesop",
    name: "Tacit",
    primaryFamily: "Citrus",
    ...SWATCH.yuzu,
    vibeTags: ["Crisp Yuzu", "Herbal", "Bright"],
    description:
      "Tart yuzu peel brightened with crushed green herbs and grounded in dry vetiver.",
    displayNotes: {
      top: ["Yuzu", "Citrus Notes"],
      heart: ["Basil"],
      base: ["Vetiver", "Clove"],
    },
    mappedNoteIds: {
      top: ["top-yuzu", "top-bergamot"],
      heart: ["heart-clary-sage", "heart-matcha"],
      base: ["base-vetiver", "base-cedarwood"],
    },
  },
  {
    id: "ref-marrakech-intense",
    brand: "Aesop",
    name: "Marrakech Intense",
    primaryFamily: "Spicy",
    ...SWATCH.terracotta,
    vibeTags: ["Warm Spice", "Resinous", "Woody"],
    description:
      "Dry cardamom and clove spice balanced with fresh rose petals and smooth sandalwood.",
    displayNotes: {
      top: ["Bergamot", "Clove", "Cardamom"],
      heart: ["Neroli", "Jasmine", "Rose"],
      base: ["Sandalwood", "Cedar", "Patchouli"],
    },
    mappedNoteIds: {
      top: ["top-cardamom", "top-bergamot", "top-saffron"],
      heart: ["heart-damask-rose", "heart-jasmine"],
      base: ["base-sandalwood", "base-cedarwood"],
    },
  },
  {
    id: "ref-eidesis",
    brand: "Aesop",
    name: "Eidesis",
    primaryFamily: "Woody",
    ...SWATCH.cedar,
    vibeTags: ["Incense", "Dry Spice", "Cedar"],
    description:
      "Dry pepper and frankincense settling cleanly into warm sandalwood and cedar.",
    displayNotes: {
      top: ["Petitgrain", "Black Pepper", "Frankincense"],
      heart: ["Cumin", "Cedar", "Frankincense"],
      base: ["Sandalwood", "Cedar", "Vetiver"],
    },
    mappedNoteIds: {
      top: ["top-pink-pepper", "top-bergamot"],
      heart: ["heart-incense", "heart-hinoki"],
      base: ["base-sandalwood", "base-vetiver", "base-cedarwood"],
    },
  },

  // ── Jo Malone London (3) ───────────────────────────────────────────────────
  {
    id: "ref-wood-sage-sea-salt",
    brand: "Jo Malone London",
    name: "Wood Sage & Sea Salt",
    primaryFamily: "Green",
    ...SWATCH.mist,
    vibeTags: ["Coastal", "Mineral", "Airy"],
    description:
      "Crisp sea salt, dry clary sage, and clean driftwood musk without heavy sweetness.",
    displayNotes: {
      top: ["Ambrette Seeds"],
      heart: ["Sea Salt"],
      base: ["Sage", "Red Algae", "Grapefruit"],
    },
    mappedNoteIds: {
      top: ["top-sea-salt", "top-bergamot"],
      heart: ["heart-clary-sage", "heart-ambrette"],
      base: ["base-cedarwood", "base-clean-skin-musk"],
    },
  },
  {
    id: "ref-english-pear-freesia",
    brand: "Jo Malone London",
    name: "English Pear & Freesia",
    primaryFamily: "Floral",
    ...SWATCH.yuzu,
    vibeTags: ["Fresh Floral", "Orchard", "Light"],
    description:
      "Crisp fruit and sheer white florals drying down into soft musk and light amber.",
    displayNotes: {
      top: ["Pear", "Melon"],
      heart: ["Freesia", "Rose"],
      base: ["Musk", "Patchouli", "Amber"],
    },
    mappedNoteIds: {
      top: ["top-white-tea", "top-bergamot"],
      heart: ["heart-magnolia", "heart-damask-rose"],
      base: ["base-clean-skin-musk", "base-golden-amber"],
    },
  },
  {
    id: "ref-myrrh-tonka",
    brand: "Jo Malone London",
    name: "Myrrh & Tonka",
    primaryFamily: "Amber",
    ...SWATCH.ochre,
    vibeTags: ["Warm Resin", "Tonka", "Rich"],
    description:
      "Warm resinous amber softened with roasted tonka bean and dry smoked vanilla.",
    displayNotes: {
      top: ["Lavender"],
      heart: ["Myrrh"],
      base: ["Tonka Bean", "Vanilla", "Almond"],
    },
    mappedNoteIds: {
      top: ["top-cardamom", "top-bergamot"],
      heart: ["heart-incense", "heart-hojicha"],
      base: ["base-tonka-bean", "base-smoked-vanilla", "base-golden-amber"],
    },
  },

  // ── Maison Francis Kurkdjian (4) ───────────────────────────────────────────
  {
    id: "ref-baccarat-rouge-540",
    brand: "Maison Francis Kurkdjian",
    name: "Baccarat Rouge 540",
    primaryFamily: "Amber",
    ...SWATCH.terracotta,
    vibeTags: ["Mineral Amber", "Saffron", "Warm"],
    description:
      "Dry saffron and airy jasmine suspended over crystalline ambroxan and warm amberwood.",
    displayNotes: {
      top: ["Saffron", "Jasmine"],
      heart: ["Amberwood", "Ambergris"],
      base: ["Fir Resin", "Cedar"],
    },
    mappedNoteIds: {
      top: ["top-saffron", "top-neroli"],
      heart: ["heart-jasmine", "heart-hinoki"],
      base: ["base-ambroxan", "base-golden-amber", "base-cedarwood"],
    },
  },
  {
    id: "ref-gentle-fluidity-gold",
    brand: "Maison Francis Kurkdjian",
    name: "Gentle Fluidity Gold",
    primaryFamily: "Gourmand",
    ...SWATCH.sand,
    vibeTags: ["Vanilla Musk", "Juniper", "Smooth"],
    description:
      "Brisk juniper berry opening into warm vanilla, soft amber, and clean skin musk.",
    displayNotes: {
      top: ["Juniper Berry", "Nutmeg"],
      heart: ["Coriander Seed"],
      base: ["Vanilla", "Amber Woods", "Musk"],
    },
    mappedNoteIds: {
      top: ["top-juniper-berry", "top-pink-pepper"],
      heart: ["heart-orris-root", "heart-ambrette"],
      base: ["base-smoked-vanilla", "base-golden-amber", "base-clean-skin-musk"],
    },
  },
  {
    id: "ref-aqua-universalis",
    brand: "Maison Francis Kurkdjian",
    name: "Aqua Universalis",
    primaryFamily: "Citrus",
    ...SWATCH.mist,
    vibeTags: ["Crisp Citrus", "Clean", "Bright"],
    description:
      "Fresh bergamot and neroli over sheer white magnolia and light, clean skin musk.",
    displayNotes: {
      top: ["Bergamot", "Lemon"],
      heart: ["Lily of the Valley", "Mock Orange"],
      base: ["Musky Woods"],
    },
    mappedNoteIds: {
      top: ["top-bergamot", "top-yuzu", "top-neroli"],
      heart: ["heart-magnolia", "heart-clary-sage"],
      base: ["base-clean-skin-musk", "base-cedarwood"],
    },
  },
  {
    id: "ref-oud-satin-mood",
    brand: "Maison Francis Kurkdjian",
    name: "Oud Satin Mood",
    primaryFamily: "Amber",
    ...SWATCH.rose,
    vibeTags: ["Amber Rose", "Deep", "Evening"],
    description:
      "Rich Damask rose layered with smoky incense, warm amber, and dark vanilla.",
    displayNotes: {
      top: ["Violet", "Rose"],
      heart: ["Damask Rose", "Benzoin"],
      base: ["Oud", "Vanilla", "Amber"],
    },
    mappedNoteIds: {
      top: ["top-saffron", "top-pink-pepper"],
      heart: ["heart-damask-rose", "heart-incense"],
      base: ["base-golden-amber", "base-smoked-vanilla", "base-sandalwood"],
    },
  },

  // ── Tom Ford (4) ───────────────────────────────────────────────────────────
  {
    id: "ref-oud-wood",
    brand: "Tom Ford",
    name: "Oud Wood",
    primaryFamily: "Woody",
    ...SWATCH.cedar,
    vibeTags: ["Dark Wood", "Cardamom", "Smoky"],
    description:
      "Cool green cardamom and dry smoke anchored in sandalwood, vetiver, and roasted tonka.",
    displayNotes: {
      top: ["Rosewood", "Cardamom", "Pepper"],
      heart: ["Oud", "Sandalwood", "Vetiver"],
      base: ["Tonka Bean", "Amber", "Vanilla"],
    },
    mappedNoteIds: {
      top: ["top-cardamom", "top-pink-pepper"],
      heart: ["heart-hinoki", "heart-incense"],
      base: ["base-sandalwood", "base-vetiver", "base-tonka-bean"],
    },
  },
  {
    id: "ref-santal-blush",
    brand: "Tom Ford",
    name: "Santal Blush",
    primaryFamily: "Spicy",
    ...SWATCH.terracotta,
    vibeTags: ["Creamy Wood", "Warm Spice", "Soft"],
    description:
      "Creamy sandalwood infused with warm cardamom spice, jasmine, and brushed suede.",
    displayNotes: {
      top: ["Cinnamon", "Cardamom", "Fenugreek"],
      heart: ["Ylang-Ylang", "Jasmine", "Rose"],
      base: ["Sandalwood", "Benzoin", "Cedar"],
    },
    mappedNoteIds: {
      top: ["top-cardamom", "top-saffron"],
      heart: ["heart-jasmine", "heart-damask-rose"],
      base: ["base-sandalwood", "base-soft-suede", "base-golden-amber"],
    },
  },
  {
    id: "ref-neroli-portofino",
    brand: "Tom Ford",
    name: "Neroli Portofino",
    primaryFamily: "Citrus",
    ...SWATCH.yuzu,
    vibeTags: ["Citrus", "Neroli", "Fresh"],
    description:
      "Zesty citrus peel, bright neroli blossom, and clean white florals over light amber.",
    displayNotes: {
      top: ["Bergamot", "Mandarin", "Lemon"],
      heart: ["Orange Blossom", "Neroli", "Jasmine"],
      base: ["Amber", "Ambrette", "Angelica"],
    },
    mappedNoteIds: {
      top: ["top-neroli", "top-bergamot", "top-yuzu"],
      heart: ["heart-jasmine", "heart-ambrette"],
      base: ["base-golden-amber", "base-clean-skin-musk"],
    },
  },
  {
    id: "ref-tobacco-vanille",
    brand: "Tom Ford",
    name: "Tobacco Vanille",
    primaryFamily: "Gourmand",
    ...SWATCH.ochre,
    vibeTags: ["Rich Spice", "Vanilla", "Warm"],
    description:
      "Warm dry spices and roasted tea wood settling into tonka bean and dark vanilla.",
    displayNotes: {
      top: ["Tobacco Leaf", "Spicy Notes"],
      heart: ["Tonka Bean", "Tobacco Blossom", "Vanilla"],
      base: ["Dried Fruits", "Wood Sap"],
    },
    mappedNoteIds: {
      top: ["top-cardamom", "top-saffron"],
      heart: ["heart-hojicha", "heart-incense"],
      base: ["base-tonka-bean", "base-smoked-vanilla", "base-golden-amber"],
    },
  },

  // ── Chanel (3) ─────────────────────────────────────────────────────────────
  {
    id: "ref-sycomore",
    brand: "Chanel",
    name: "Sycomore",
    primaryFamily: "Woody",
    ...SWATCH.sage,
    vibeTags: ["Smoky Vetiver", "Cypress", "Dry"],
    description:
      "Dry smoky vetiver paired with crisp juniper, cypress wood, and forest oakmoss.",
    displayNotes: {
      top: ["Juniper", "Pink Pepper", "Aldehydes"],
      heart: ["Cypress", "Violet"],
      base: ["Vetiver", "Sandalwood", "Tobacco"],
    },
    mappedNoteIds: {
      top: ["top-juniper-berry", "top-pink-pepper"],
      heart: ["heart-hinoki", "heart-orris-root"],
      base: ["base-vetiver", "base-sandalwood", "base-oakmoss"],
    },
  },
  {
    id: "ref-coromandel",
    brand: "Chanel",
    name: "Coromandel",
    primaryFamily: "Amber",
    ...SWATCH.ochre,
    vibeTags: ["Resinous", "Warm Wood", "Iris"],
    description:
      "Warm amber resin layered over dry incense, powdery iris root, and smooth sandalwood.",
    displayNotes: {
      top: ["Bitter Orange", "Neroli"],
      heart: ["Iris", "Rose", "Patchouli"],
      base: ["Benzoin", "Incense", "White Chocolate"],
    },
    mappedNoteIds: {
      top: ["top-neroli", "top-bergamot"],
      heart: ["heart-orris-root", "heart-incense"],
      base: ["base-golden-amber", "base-smoked-vanilla", "base-sandalwood"],
    },
  },
  {
    id: "ref-bleu-de-chanel",
    brand: "Chanel",
    name: "Bleu de Chanel",
    primaryFamily: "Citrus",
    ...SWATCH.mist,
    vibeTags: ["Fresh Wood", "Clean", "Citrus"],
    description:
      "Crisp bergamot and pink pepper moving into dry incense, cedarwood, and smooth sandalwood.",
    displayNotes: {
      top: ["Grapefruit", "Lemon", "Pink Pepper"],
      heart: ["Ginger", "Nutmeg", "Jasmine"],
      base: ["Incense", "Vetiver", "Sandalwood"],
    },
    mappedNoteIds: {
      top: ["top-bergamot", "top-pink-pepper", "top-yuzu"],
      heart: ["heart-incense", "heart-clary-sage"],
      base: ["base-cedarwood", "base-vetiver", "base-sandalwood"],
    },
  },

  // ── Dior (3) ───────────────────────────────────────────────────────────────
  {
    id: "ref-gris-dior",
    brand: "Dior",
    name: "Gris Dior",
    primaryFamily: "Floral",
    ...SWATCH.rose,
    vibeTags: ["Chypre", "Cool Rose", "Mossy"],
    description:
      "Crisp bergamot over cool rose petals and iris, grounded in earthy oakmoss and sandalwood.",
    displayNotes: {
      top: ["Bergamot"],
      heart: ["Rose", "Jasmine"],
      base: ["Oakmoss", "Patchouli", "Sandalwood"],
    },
    mappedNoteIds: {
      top: ["top-bergamot", "top-pink-pepper"],
      heart: ["heart-damask-rose", "heart-orris-root"],
      base: ["base-oakmoss", "base-sandalwood", "base-cedarwood"],
    },
  },
  {
    id: "ref-bois-dargent",
    brand: "Dior",
    name: "Bois d'Argent",
    primaryFamily: "Musk",
    ...SWATCH.sand,
    vibeTags: ["Powdery Iris", "Incense", "Soft Suede"],
    description:
      "Powdery iris root wrapped in light frankincense smoke, pale suede, and warm amber.",
    displayNotes: {
      top: ["Cypress", "Juniper Berries", "Iris"],
      heart: ["Myrrh", "Patchouli"],
      base: ["Honey", "Leather", "Amber"],
    },
    mappedNoteIds: {
      top: ["top-juniper-berry", "top-white-tea"],
      heart: ["heart-orris-root", "heart-incense"],
      base: ["base-soft-suede", "base-golden-amber", "base-clean-skin-musk"],
    },
  },
  {
    id: "ref-ambre-nuit",
    brand: "Dior",
    name: "Ambre Nuit",
    primaryFamily: "Amber",
    ...SWATCH.terracotta,
    vibeTags: ["Amber Rose", "Spiced", "Evening"],
    description:
      "Bright bergamot and pink pepper balanced against soft Damask rose and warm ambergris.",
    displayNotes: {
      top: ["Bergamot", "Grapefruit"],
      heart: ["Damask Rose", "Pink Pepper"],
      base: ["Ambergris", "Guaiac Wood", "Cedar"],
    },
    mappedNoteIds: {
      top: ["top-bergamot", "top-pink-pepper"],
      heart: ["heart-damask-rose", "heart-incense"],
      base: ["base-ambroxan", "base-golden-amber", "base-cedarwood"],
    },
  },

  // ── YSL (3) ────────────────────────────────────────────────────────────────
  {
    id: "ref-tuxedo",
    brand: "YSL",
    name: "Tuxedo",
    primaryFamily: "Spicy",
    ...SWATCH.cedar,
    vibeTags: ["Amber Spice", "Evening", "Dry"],
    description:
      "Sparkling pepper and dry herbs warming into subtle rose, ambroxan, and dark vanilla.",
    displayNotes: {
      top: ["Violet Leaf", "Bergamot", "Coriander"],
      heart: ["Rose", "Black Pepper", "Lily of the Valley"],
      base: ["Ambergris", "Patchouli", "Vanilla"],
    },
    mappedNoteIds: {
      top: ["top-bergamot", "top-pink-pepper"],
      heart: ["heart-damask-rose", "heart-clary-sage"],
      base: ["base-ambroxan", "base-smoked-vanilla", "base-soft-suede"],
    },
  },
  {
    id: "ref-libre-edp",
    brand: "YSL",
    name: "Libre Eau de Parfum",
    primaryFamily: "Floral",
    ...SWATCH.ochre,
    vibeTags: ["Bright Floral", "Warm Vanilla", "Crisp"],
    description:
      "Orange blossom and aromatic herbs resting over jasmine and smooth vanilla-cedar.",
    displayNotes: {
      top: ["Lavender", "Mandarin", "Petitgrain"],
      heart: ["Orange Blossom", "Jasmine"],
      base: ["Vanilla", "Cedar", "Musk"],
    },
    mappedNoteIds: {
      top: ["top-neroli", "top-bergamot"],
      heart: ["heart-jasmine", "heart-clary-sage"],
      base: ["base-smoked-vanilla", "base-cedarwood", "base-clean-skin-musk"],
    },
  },
  {
    id: "ref-babycat",
    brand: "YSL",
    name: "Babycat",
    primaryFamily: "Gourmand",
    ...SWATCH.terracotta,
    vibeTags: ["Suede Vanilla", "Smoky", "Spiced"],
    description:
      "Dry pink pepper and saffron incense melting into soft suede and unsweetened dark vanilla.",
    displayNotes: {
      top: ["Pink Pepper", "Black Pepper", "Elemi"],
      heart: ["Olibanum", "Saffron"],
      base: ["Vanilla", "Suede", "Cedarwood"],
    },
    mappedNoteIds: {
      top: ["top-pink-pepper", "top-saffron"],
      heart: ["heart-incense"],
      base: ["base-soft-suede", "base-smoked-vanilla", "base-cedarwood"],
    },
  },

  // ── Glossier (2) ───────────────────────────────────────────────────────────
  {
    id: "ref-glossier-you",
    brand: "Glossier",
    name: "You",
    primaryFamily: "Musk",
    ...SWATCH.rose,
    vibeTags: ["Skin Scent", "Intimate", "Soft Pepper"],
    description:
      "Close-wearing skin musk lifted with pink pepper, powdery iris root, ambrette, and ambroxan.",
    displayNotes: {
      top: ["Pink Pepper"],
      heart: ["Iris", "Ambrette Seeds"],
      base: ["Ambrox", "Musk"],
    },
    mappedNoteIds: {
      top: ["top-pink-pepper"],
      heart: ["heart-orris-root", "heart-ambrette"],
      base: ["base-ambroxan", "base-clean-skin-musk"],
    },
  },
  {
    id: "ref-glossier-doux",
    brand: "Glossier",
    name: "You Doux",
    primaryFamily: "Woody",
    ...SWATCH.sand,
    vibeTags: ["Soft Wood", "Incense", "Cozy"],
    description:
      "Gentle woody skin scent pairing white tea and soft incense with creamy sandalwood.",
    displayNotes: {
      top: ["Sweet Violet"],
      heart: ["Palo Santo", "Frankincense", "Myrrh"],
      base: ["Ambrox", "Ambrette", "Sandalwood"],
    },
    mappedNoteIds: {
      top: ["top-white-tea", "top-pink-pepper"],
      heart: ["heart-incense", "heart-ambrette"],
      base: ["base-sandalwood", "base-ambroxan", "base-clean-skin-musk"],
    },
  },

  // ── Maison Margiela Replica (3) ────────────────────────────────────────────
  {
    id: "ref-lazy-sunday-morning",
    brand: "Maison Margiela Replica",
    name: "Lazy Sunday Morning",
    primaryFamily: "Musk",
    ...SWATCH.mist,
    vibeTags: ["Fresh Sheets", "Soft Floral", "Clean"],
    description:
      "Clean cotton linen with white tea, soft rose, powdery iris, and sheer skin musk.",
    displayNotes: {
      top: ["Aldehydes", "Lily of the Valley", "Pear"],
      heart: ["Rose", "Iris", "Orange Blossom"],
      base: ["White Musk", "Ambrette", "Patchouli"],
    },
    mappedNoteIds: {
      top: ["top-white-tea", "top-neroli"],
      heart: ["heart-orris-root", "heart-damask-rose", "heart-ambrette"],
      base: ["base-clean-skin-musk"],
    },
  },
  {
    id: "ref-by-the-fireplace",
    brand: "Maison Margiela Replica",
    name: "By the Fireplace",
    primaryFamily: "Gourmand",
    ...SWATCH.terracotta,
    vibeTags: ["Smoky", "Roasted", "Cozy"],
    description:
      "Toasted wood embers and roasted warmth softened with smoked vanilla and tonka bean.",
    displayNotes: {
      top: ["Cloves", "Pink Pepper", "Orange Blossom"],
      heart: ["Chestnut", "Guaiac Wood", "Juniper"],
      base: ["Vanilla", "Peru Balsam", "Cashmeran"],
    },
    mappedNoteIds: {
      top: ["top-pink-pepper", "top-juniper-berry"],
      heart: ["heart-hojicha", "heart-incense"],
      base: ["base-smoked-vanilla", "base-tonka-bean", "base-cedarwood"],
    },
  },
  {
    id: "ref-matcha-meditation",
    brand: "Maison Margiela Replica",
    name: "Matcha Meditation",
    primaryFamily: "Green",
    ...SWATCH.sage,
    vibeTags: ["Matcha", "Bright Tea", "Calm"],
    description:
      "Soft green matcha tea paired with bright bergamot, white jasmine, and subtle moss.",
    displayNotes: {
      top: ["Green Tea", "Bergamot", "Mandarin"],
      heart: ["Matcha Tea", "Jasmine", "Orange Blossom"],
      base: ["White Chocolate", "Moss", "Cedar"],
    },
    mappedNoteIds: {
      top: ["top-bergamot", "top-white-tea"],
      heart: ["heart-matcha", "heart-jasmine"],
      base: ["base-oakmoss", "base-cedarwood", "base-tonka-bean"],
    },
  },

  // ── Creed (2) ──────────────────────────────────────────────────────────────
  {
    id: "ref-silver-mountain-water",
    brand: "Creed",
    name: "Silver Mountain Water",
    primaryFamily: "Citrus",
    ...SWATCH.mist,
    vibeTags: ["Crisp", "Tea", "Fresh"],
    description:
      "Cold citrus and steamed green tea drying down into clean skin musk and soft sandalwood.",
    displayNotes: {
      top: ["Bergamot", "Mandarin"],
      heart: ["Green Tea", "Blackcurrant"],
      base: ["Musk", "Petitgrain", "Sandalwood"],
    },
    mappedNoteIds: {
      top: ["top-bergamot", "top-white-tea", "top-yuzu"],
      heart: ["heart-matcha", "heart-clary-sage"],
      base: ["base-clean-skin-musk", "base-sandalwood"],
    },
  },
  {
    id: "ref-green-irish-tweed",
    brand: "Creed",
    name: "Green Irish Tweed",
    primaryFamily: "Green",
    ...SWATCH.sage,
    vibeTags: ["Green", "Crisp", "Classic"],
    description:
      "Fresh crushed herbs and powdery iris root over mineral ambroxan and smooth sandalwood.",
    displayNotes: {
      top: ["Lemon Verbena", "Peppermint"],
      heart: ["Violet Leaf"],
      base: ["Iris", "Ambergris", "Sandalwood"],
    },
    mappedNoteIds: {
      top: ["top-bergamot", "top-juniper-berry"],
      heart: ["heart-orris-root", "heart-clary-sage"],
      base: ["base-sandalwood", "base-ambroxan", "base-oakmoss"],
    },
  },

  // ── Penhaligon's (2) ───────────────────────────────────────────────────────
  {
    id: "ref-halfeti",
    brand: "Penhaligon's",
    name: "Halfeti",
    primaryFamily: "Spicy",
    ...SWATCH.ochre,
    vibeTags: ["Dark Rose", "Spiced", "Suede"],
    description:
      "Warm saffron and green cardamom over Damask rose, soft suede, and rich amber.",
    displayNotes: {
      top: ["Bergamot", "Cypress", "Saffron", "Cardamom"],
      heart: ["Rose", "Jasmine", "Nutmeg"],
      base: ["Oud", "Leather", "Sandalwood", "Amber"],
    },
    mappedNoteIds: {
      top: ["top-saffron", "top-cardamom", "top-bergamot"],
      heart: ["heart-damask-rose", "heart-hinoki"],
      base: ["base-soft-suede", "base-sandalwood", "base-golden-amber"],
    },
  },
  {
    id: "ref-juniper-sling",
    brand: "Penhaligon's",
    name: "Juniper Sling",
    primaryFamily: "Citrus",
    ...SWATCH.sand,
    vibeTags: ["Brisk Gin", "Aromatic", "Dry"],
    description:
      "Crisp juniper berry and cardamom spice with dry suede and earthy vetiver.",
    displayNotes: {
      top: ["Juniper Berry", "Angelica", "Orange Brandy"],
      heart: ["Black Pepper", "Cardamom", "Leather"],
      base: ["Vetiver", "Brown Sugar", "Ambrox"],
    },
    mappedNoteIds: {
      top: ["top-juniper-berry", "top-cardamom", "top-pink-pepper"],
      heart: ["heart-orris-root"],
      base: ["base-vetiver", "base-soft-suede", "base-ambroxan"],
    },
  },

  // ── Kilian (2) ─────────────────────────────────────────────────────────────
  {
    id: "ref-angels-share",
    brand: "Kilian",
    name: "Angels' Share",
    primaryFamily: "Gourmand",
    ...SWATCH.ochre,
    vibeTags: ["Warm Spice", "Oak", "Rich"],
    description:
      "Warm toasted wood and dry spice over roasted tonka bean, sandalwood, and dark vanilla.",
    displayNotes: {
      top: ["Cognac"],
      heart: ["Cinnamon", "Tonka Bean", "Oak"],
      base: ["Praline", "Vanilla", "Sandalwood"],
    },
    mappedNoteIds: {
      top: ["top-cardamom", "top-saffron"],
      heart: ["heart-hojicha"],
      base: ["base-tonka-bean", "base-smoked-vanilla", "base-sandalwood"],
    },
  },
  {
    id: "ref-rolling-in-love",
    brand: "Kilian",
    name: "Rolling in Love",
    primaryFamily: "Musk",
    ...SWATCH.rose,
    vibeTags: ["Intimate", "Soft Musk", "Creamy"],
    description:
      "Soft botanical ambrette, powdery iris root, white magnolia, and warm roasted tonka.",
    displayNotes: {
      top: ["Almond Milk", "Ambrette"],
      heart: ["Iris", "Freesia"],
      base: ["Tuberose", "Vanilla", "Tonka Bean", "Musk"],
    },
    mappedNoteIds: {
      top: ["top-white-tea", "top-pink-pepper"],
      heart: ["heart-ambrette", "heart-orris-root", "heart-magnolia"],
      base: ["base-tonka-bean", "base-clean-skin-musk"],
    },
  },
];
