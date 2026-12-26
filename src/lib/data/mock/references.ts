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
 * 50 Curated Olfactory Reference Icons spanning 15 iconic designer and niche houses.
 * Each entry maintains authentic `displayNotes` for education alongside
 * `mappedNoteIds` mapped strictly to valid IDs in `src/lib/data/mock/notes.ts`.
 */
export const MOCK_REFERENCE_FRAGRANCES: ReferenceFragrance[] = [
  // ── Le Labo (5) ────────────────────────────────────────────────────────────
  {
    id: "ref-santal-33",
    brand: "Le Labo",
    name: "Santal 33",
    primaryFamily: "Woody",
    ...SWATCH.cedar,
    vibeTags: ["Dry Wood", "Suede", "Iconic"],
    description:
      "An unmistakable study in cool cardamom, powdery Florentine iris, and dry Australian sandalwood over soft blond suede.",
    displayNotes: {
      top: ["Cardamom", "Violet Accord"],
      heart: ["Iris", "Ambrox", "Papyrus"],
      base: ["Australian Sandalwood", "Cedarwood", "Leather"],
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
    vibeTags: ["Skin Scent", "Editorial", "Molecular"],
    description:
      "A hypnotic glossy-magazine aura built on radiant ambroxan, botanical ambrette seed, and whisper-soft skin musk.",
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
    vibeTags: ["Black Tea", "Fig", "Nocturnal"],
    description:
      "Crisp bergamot and green fig leaves melting into roasted tea warmth, dry cedar, and earthy vetiver.",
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
    vibeTags: ["Ceremonial", "Serene", "Creamy Wood"],
    description:
      "An intimate meditative blend of ceremonial matcha tea, soft fig leaf, bitter orange blossom, and creamy cedar.",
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
    vibeTags: ["Spiced Rose", "Tailored", "Dry Smoke"],
    description:
      "Centifolia rose stripped of sweetness—dressed in cool spice, dry cedarwood, amber smoke, and subtle suede.",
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
    vibeTags: ["Nomadic", "Incense", "Soft Vanilla"],
    description:
      "Sparkling juniper and bergamot opening onto temple pine incense before settling into sandalwood and smoked vanilla.",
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
    vibeTags: ["Sheer Floral", "Desert Air", "Powdery"],
    description:
      "A delicate desert flower rendered in botanical ambrette, porcelain magnolia, powdery iris, and creamy sandalwood.",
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
    vibeTags: ["Sunlit", "Crisp Vetiver", "Golden"],
    description:
      "Effervescent citrus and orange blossom floating gracefully over luminous petals and tailored Haitian vetiver.",
    displayNotes: {
      top: ["Bergamot", "Amalfi Lemon", "Neroli"],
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
      "The scent of crisp white cotton dried in mountain sunlight—rosy pink pepper, sheer damask rose, and porcelain musk.",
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
    vibeTags: ["Old Paper", "Suede", "Quiet Study"],
    description:
      "Leather-bound shelves and hushed parchment warmed by velvety peach, Florentine iris, and dry smoked vanilla.",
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
    vibeTags: ["Botanical", "Fig Tree", "Mediterranean"],
    description:
      "The entire fig grove captured in cool snapped leaves, creamy orchard shade, and sun-warmed white cedar.",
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
    vibeTags: ["Nocturnal", "Powdery Wood", "Parisian"],
    description:
      "Burnished jazz-club cedarwood cooled by gin-crisp juniper berry and softened with jasmine and roasted tonka.",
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
    vibeTags: ["Meditative", "Sandalwood", "Temple"],
    description:
      "A pure architectural homage to sacred sandalwood, Japanese cypress, and hushed dry cedar.",
    displayNotes: {
      top: ["Italian Cypress", "Myrtle", "Rose"],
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
      "Bourbon vanilla reimagined along the spice route—tempered by cool cardamom, juniper, and quiet frankincense.",
    displayNotes: {
      top: ["Cardamom", "Juniper", "Pink Pepper"],
      heart: ["Frankincense", "Black Tea"],
      base: ["Bourbon Vanilla", "Ambroxan", "Cypriol"],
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
    vibeTags: ["Second Skin", "Iris", "Velvety"],
    description:
      "Cottony skin musk lifted with sparkling pink pepper, pale ambrette seed, and three-year Florentine iris.",
    displayNotes: {
      top: ["Pink Pepper", "Bergamot", "Aldehydes"],
      heart: ["Iris", "Turkish Rose"],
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
    vibeTags: ["Temple Forest", "Mossy", "Meditative"],
    description:
      "Mist rising through ancient Kyoto cypress groves—resinous hinoki, quiet temple incense, oakmoss, and damp vetiver.",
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
    vibeTags: ["Crisp Yuzu", "Botanical", "Bright"],
    description:
      "Fresh Kochi yuzu peel energized by crushed herbs and grounded smoothly in Haitian vetiver.",
    displayNotes: {
      top: ["Yuzu", "Citrus Notes"],
      heart: ["Basil Grand Vert"],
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
    vibeTags: ["Warm Spice", "Resinous", "Raw"],
    description:
      "An untamed spice market framed in cool green cardamom, velvety rose, and deeply grounding sandalwood.",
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
    vibeTags: ["Reflective", "Incense", "Cedar"],
    description:
      "Still mirror water edged by dry black pepper, smoky frankincense, and meditative Australian sandalwood.",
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
    vibeTags: ["Coastal", "Mineral", "Effortless"],
    description:
      "Windswept granite cliffs translated into crisp sea salt, herbaceous clary sage, and clean driftwood musk.",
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
    vibeTags: ["Orchard", "Luminous", "Gentle"],
    description:
      "Autumn sunlight filtering through cool white blossoms, crisp citrus tea, and soft golden amber.",
    displayNotes: {
      top: ["King William Pear", "Melon"],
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
    vibeTags: ["Velvet Resin", "Warm", "Rich"],
    description:
      "Resinous desert amber softened with roasted Venezuelan tonka bean and dry smoked vanilla warmth.",
    displayNotes: {
      top: ["Lavender"],
      heart: ["Omumbiri Myrrh"],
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
    vibeTags: ["Luminous", "Mineral Amber", "Radiant"],
    description:
      "Radiant crimson saffron and airy jasmine suspended in crystalline ambroxan and glowing resinous amber.",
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
    vibeTags: ["Polished", "Vanilla Musk", "Golden"],
    description:
      "A luminous silken veil pairing brisk juniper berry with dry smoked vanilla, soft amber, and skin musk.",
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
    vibeTags: ["Crisp Shirt", "Bright", "Minimal"],
    description:
      "Calabrian bergamot and sunlit neroli draped cleanly over crisp white magnolia and weightless skin musk.",
    displayNotes: {
      top: ["Calabrian Bergamot", "Sicilian Lemon"],
      heart: ["Lily of the Valley", "Sweet Mock Orange"],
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
    vibeTags: ["Opulent", "Velvet Rose", "Nocturnal"],
    description:
      "A plush silk drape of Damask rose, deep temple incense, roasted amber, and smoked vanilla pod.",
    displayNotes: {
      top: ["Violet", "Turkish Rose"],
      heart: ["Bulgarian Rose", "Benzoin"],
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
    vibeTags: ["Tailored", "Dark Timber", "Smoky"],
    description:
      "Refined exotic woods cooled by green cardamom and anchored in dry vetiver, sandalwood, and roasted tonka.",
    displayNotes: {
      top: ["Rosewood", "Cardamom", "Chinese Pepper"],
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
    vibeTags: ["Cashmere Wood", "Warm Spice", "Sultry"],
    description:
      "Hypnotic creamy sandalwood infused with warm spice, night jasmine, and velvety suede elegance.",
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
    vibeTags: ["Riviera", "Sparkling", "Sunlit"],
    description:
      "Crisp Mediterranean citrus rind, luminous Tunisian neroli, and white blossoms over cool amber.",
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
    vibeTags: ["Club Lounge", "Rich Spice", "Velvet"],
    description:
      "Roasted spices and dry woody tea leaves settling into lush tonka bean and dark smoked vanilla.",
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
    vibeTags: ["Autumn Forest", "Smoked Root", "Aristocratic"],
    description:
      "An architectural masterpiece of Haitian vetiver, juniper chill, Japanese cypress, and quiet forest moss.",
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
    vibeTags: ["Lacquered Wood", "Opulent", "Resinous"],
    description:
      "Silky golden amber draped over temple incense, Florentine iris, and dry polished woods.",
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
    vibeTags: ["Architectural", "Fresh Wood", "Tailored"],
    description:
      "Brisk bergamot and pink pepper gliding cleanly into cool incense, atlas cedarwood, and velvety sandalwood.",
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
    vibeTags: ["Chypre", "Cool Rose", "Editorial"],
    description:
      "Tailored Parisian elegance—crisp bergamot, powdery rose and iris, anchored in dark oakmoss and sandalwood.",
    displayNotes: {
      top: ["Bergamot"],
      heart: ["Turkish Rose", "Jasmine"],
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
    vibeTags: ["Powdery Iris", "Quiet Luxury", "Incense"],
    description:
      "Three-year aged iris butter enveloped in silvery frankincense, soft suede warmth, and golden amber.",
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
    vibeTags: ["Chiaroscuro", "Amber Rose", "Velvet"],
    description:
      "A nocturnal contrast of bright citrus and pink pepper melting into velvety damask rose and ambergris warmth.",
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
    vibeTags: ["Sharp Tailored", "Evening", "Amber Spice"],
    description:
      "Satin lapels evoked through sparkling pepper, rose-tinted iris, warm amber, and dry smoked vanilla.",
    displayNotes: {
      top: ["Violet Leaf", "Bergamot", "Coriander"],
      heart: ["Rose", "Black Pepper", "Lily of the Valley"],
      base: ["Ambergris", "Patchouli", "Bourbon Vanilla"],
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
    vibeTags: ["Crisp Floral", "Warm Dry-Down", "Confident"],
    description:
      "Tunisian neroli and aromatic sage balanced gracefully against luminous jasmine and smooth tonka-vanilla.",
    displayNotes: {
      top: ["Lavender", "Mandarin", "Petitgrain"],
      heart: ["Orange Blossom", "Jasmine"],
      base: ["Madagascar Vanilla", "Cedar", "Musk"],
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
    vibeTags: ["Suede Vanilla", "Smoky", "Modern"],
    description:
      "Crystalline pink pepper and saffron incense unfurling into supple blond suede and unsweetened dark vanilla.",
    displayNotes: {
      top: ["Pink Pepper", "Black Pepper", "Elemi"],
      heart: ["Olibanum", "Saffron"],
      base: ["Bourbon Vanilla", "Suede", "Cedarwood"],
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
    vibeTags: ["Skin Enhancer", "Intimate", "Soft Pepper"],
    description:
      "A familiar, weightless skin veil built from sparkling pink pepper, powdery iris root, ambrette, and ambroxan.",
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
    vibeTags: ["Calm Wood", "Soft Incense", "Cozy"],
    description:
      "Quiet meditative softness combining white tea serenity, temple incense smoke, creamy sandalwood, and skin musk.",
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
    vibeTags: ["Fresh Sheets", "Soft Floral", "Morning"],
    description:
      "Cool linen sheets in soft Florence sunlight—white tea clarity, dewy rose, powdery iris, and clean skin musk.",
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
    vibeTags: ["Embers", "Roasted", "Winter"],
    description:
      "Crackling roasted wood and spiced warmth balanced with roasted hojicha bark, smoked vanilla, and tonka.",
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
    vibeTags: ["Zen Tea", "Luminous", "Tranquil"],
    description:
      "A sunlit Kyoto afternoon ritual—ceremonial matcha whisked over Calabrian bergamot, jasmine, and soft oakmoss.",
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
    vibeTags: ["Alpine Air", "Tea", "Crisp"],
    description:
      "Glacial mountain streams translated through crisp bergamot, steamed green tea, sandalwood, and clean musk.",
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
    vibeTags: ["Countryside", "Crisp", "Classic"],
    description:
      "Tailored green elegance—brisk mountain herbs, Florentine orris root, ambergris minerality, and Mysore sandalwood.",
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
    vibeTags: ["Dark Rose", "Opulent Spice", "Suede"],
    description:
      "An opulent velvet tapestry of saffron, cardamom, nocturnal Damask rose, suede, and warm golden amber.",
    displayNotes: {
      top: ["Bergamot", "Cypress", "Saffron", "Cardamom"],
      heart: ["Bulgarian Rose", "Jasmine", "Nutmeg"],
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
      "Chilled London dry gin lifted by crushed juniper berries, green cardamom, soft suede, and cool vetiver.",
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
    vibeTags: ["Oak Barrel", "Warm Spice", "Luxe"],
    description:
      "Warm cognac oak softened by dry spices, toasted tonka bean, creamy sandalwood, and dark vanilla.",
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
    vibeTags: ["Intimate", "Almond Milk", "Velvet"],
    description:
      "A sensual skin-hugging cloud of botanical ambrette, powdery iris root, white magnolia, and roasted tonka.",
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
