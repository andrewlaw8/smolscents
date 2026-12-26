import type { Note } from "@/types/fragrance";

export const MOCK_NOTES: Note[] = [
  // =========================================================================
  // TOP NOTES (10)
  // =========================================================================
  {
    id: "top-yuzu",
    slug: "japanese-yuzu",
    name: "Yuzu",
    tier: "top",
    family: "Citrus",
    description:
      "Crisp, aromatic Japanese citrus rind with a luminous, slightly tart vitality.",
    intensity: 4,
    origin: "Kochi, Japan",
  },
  {
    id: "top-bergamot",
    slug: "calabrian-bergamot",
    name: "Calabrian Bergamot",
    tier: "top",
    family: "Citrus",
    description:
      "Sun-warmed Italian citrus peel balancing bright zest with delicate floral bitterness.",
    intensity: 3,
    origin: "Calabria, Italy",
  },
  {
    id: "top-pink-pepper",
    slug: "pink-pepper",
    name: "Pink Pepper",
    tier: "top",
    family: "Spicy",
    description:
      "Effervescent rosy spice that lifts an opening with dry, crystalline warmth.",
    intensity: 3,
    origin: "Réunion Island",
  },
  {
    id: "top-cardamom",
    slug: "green-cardamom",
    name: "Green Cardamom",
    tier: "top",
    family: "Spicy",
    description:
      "Cool, resinous crushed pods offering an aristocratic aromatic chill.",
    intensity: 4,
    origin: "Alta Verapaz, Guatemala",
  },
  {
    id: "top-saffron",
    slug: "persian-saffron",
    name: "Saffron",
    tier: "top",
    family: "Spicy",
    description:
      "Luminous red stigma threads with a mineral, suede-like golden radiance.",
    intensity: 5,
    origin: "Khorasan, Iran",
  },
  {
    id: "top-fig-leaf",
    slug: "fig-leaf",
    name: "Fig Leaf",
    tier: "top",
    family: "Green",
    description:
      "Snapped Mediterranean foliage releasing cool, milky sap and sun-dappled shade.",
    intensity: 4,
    origin: "Peloponnese, Greece",
  },
  {
    id: "top-juniper-berry",
    slug: "juniper-berry",
    name: "Juniper Berry",
    tier: "top",
    family: "Green",
    description:
      "Brisk, pine-kissed mountain berries reminiscent of chilled gin and winter air.",
    intensity: 3,
    origin: "Tuscany, Italy",
  },
  {
    id: "top-sea-salt",
    slug: "mineral-sea-salt",
    name: "Sea Salt",
    tier: "top",
    family: "Green",
    description:
      "Saline coastal mist over wet granite, clean and windswept without sweetness.",
    intensity: 2,
    origin: "Brittany, France",
  },
  {
    id: "top-neroli",
    slug: "tunisian-neroli",
    name: "Neroli",
    tier: "top",
    family: "Floral",
    description:
      "Steam-distilled bitter orange blossom with honeyed transparency and green stem clarity.",
    intensity: 3,
    origin: "Nabeul, Tunisia",
  },
  {
    id: "top-crisp-pear",
    slug: "nashi-pear",
    name: "Nashi Pear",
    tier: "top",
    family: "Gourmand",
    description:
      "Translucent orchard fruit chilled by morning dew—subtle, crisp, and weightless.",
    intensity: 2,
    origin: "Nagano, Japan",
  },

  // =========================================================================
  // HEART NOTES (10)
  // =========================================================================
  {
    id: "heart-hinoki-cypress",
    slug: "hinoki-cypress",
    name: "Hinoki Cypress",
    tier: "heart",
    family: "Woody",
    description:
      "Sacred temple timber evoking warm cedar baths, damp moss, and quiet contemplation.",
    intensity: 4,
    origin: "Kiso Valley, Japan",
  },
  {
    id: "heart-guaiac-wood",
    slug: "guaiac-wood",
    name: "Guaiac Wood",
    tier: "heart",
    family: "Woody",
    description:
      "Dense, faintly smoky heartwood imparting velvety embers and sculptural depth.",
    intensity: 4,
    origin: "Gran Chaco, Paraguay",
  },
  {
    id: "heart-white-tea",
    slug: "silver-needle-white-tea",
    name: "White Tea",
    tier: "heart",
    family: "Green",
    description:
      "Delicate steamed tea buds with whisper-soft linen airiness and serene poise.",
    intensity: 2,
    origin: "Fujian, China",
  },
  {
    id: "heart-clary-sage",
    slug: "clary-sage",
    name: "Clary Sage",
    tier: "heart",
    family: "Green",
    description:
      "Silvery herbaceous leaves carrying dry tea-like warmth and understated calm.",
    intensity: 3,
    origin: "Provence, France",
  },
  {
    id: "heart-green-fig",
    slug: "wild-green-fig",
    name: "Green Fig",
    tier: "heart",
    family: "Green",
    description:
      "Unripe orchard pulp balanced between creamy lactonic softness and crisp bark.",
    intensity: 3,
    origin: "Apulia, Italy",
  },
  {
    id: "heart-orris-root",
    slug: "florentine-orris-root",
    name: "Orris Root",
    tier: "heart",
    family: "Floral",
    description:
      "Three-year aged iris rhizome yielding cool suede powder and aristocratic restraint.",
    intensity: 4,
    origin: "Florence, Italy",
  },
  {
    id: "heart-jasmine-sambac",
    slug: "jasmine-sambac",
    name: "Jasmine Sambac",
    tier: "heart",
    family: "Floral",
    description:
      "Night-harvested white petals steeped in luminous nectar and green tea facets.",
    intensity: 4,
    origin: "Tamil Nadu, India",
  },
  {
    id: "heart-magnolia",
    slug: "white-magnolia",
    name: "White Magnolia",
    tier: "heart",
    family: "Floral",
    description:
      "Porcelain petals with a creamy, lemon-tinted delicacy that floats close to skin.",
    intensity: 3,
    origin: "Yunnan, China",
  },
  {
    id: "heart-ambrette",
    slug: "ambrette-seed",
    name: "Ambrette Seed",
    tier: "heart",
    family: "Musk",
    description:
      "Botanical musk pressed from hibiscus seeds—intimate, pear-tinged, and softly radiant.",
    intensity: 3,
    origin: "Guayas, Ecuador",
  },
  {
    id: "heart-incense",
    slug: "kyara-incense",
    name: "Kyara Incense",
    tier: "heart",
    family: "Amber",
    description:
      "Meditative ribbon of temple frankincense and resinous smoke suspended in stillness.",
    intensity: 5,
    origin: "Dhofar, Oman",
  },

  // =========================================================================
  // BASE NOTES (10)
  // =========================================================================
  {
    id: "base-sandalwood",
    slug: "mysore-sandalwood",
    name: "Sandalwood",
    tier: "base",
    family: "Woody",
    description:
      "Creamy, meditative heartwood prized for its silky warmth and lingering serenity.",
    intensity: 4,
    origin: "Kununurra, Australia",
  },
  {
    id: "base-vetiver",
    slug: "haitian-vetiver",
    name: "Vetiver",
    tier: "base",
    family: "Woody",
    description:
      "Earthy, root-bound grass with crisp smoked timber and damp stone elegance.",
    intensity: 4,
    origin: "Les Cayes, Haiti",
  },
  {
    id: "base-cedarwood",
    slug: "atlas-cedarwood",
    name: "Atlas Cedarwood",
    tier: "base",
    family: "Woody",
    description:
      "Architectural dry shavings of mountain cedar lending clean, tailored structure.",
    intensity: 3,
    origin: "Atlas Mountains, Morocco",
  },
  {
    id: "base-oakmoss",
    slug: "wild-oakmoss",
    name: "Oakmoss",
    tier: "base",
    family: "Green",
    description:
      "Velvety forest floor lichen grounding bright openings in dark emerald stillness.",
    intensity: 4,
    origin: "Balkan Highlands",
  },
  {
    id: "base-ambroxan",
    slug: "mineral-ambroxan",
    name: "Ambroxan",
    tier: "base",
    family: "Amber",
    description:
      "Sculptural ambergris molecule radiating warm mineral skin, salt air, and longevity.",
    intensity: 4,
    origin: "Grasse, France",
  },
  {
    id: "base-golden-amber",
    slug: "labdanum-amber",
    name: "Golden Amber",
    tier: "base",
    family: "Amber",
    description:
      "Sun-cured rockrose resin glowing with balsamic honey, parchment, and quiet opulence.",
    intensity: 5,
    origin: "Andalusia, Spain",
  },
  {
    id: "base-white-musk",
    slug: "white-musk",
    name: "White Musk",
    tier: "base",
    family: "Musk",
    description:
      "Second-skin veil evoking pressed cotton, warm porcelain, and weightless intimacy.",
    intensity: 2,
    origin: "Geneva, Switzerland",
  },
  {
    id: "base-cashmeran",
    slug: "velvety-cashmeran",
    name: "Cashmeran",
    tier: "base",
    family: "Musk",
    description:
      "Tactile blonde wood and soft wool molecule wrapping the dry-down in hushed luxury.",
    intensity: 3,
    origin: "Grasse, France",
  },
  {
    id: "base-tonka-bean",
    slug: "roasted-tonka-bean",
    name: "Tonka Bean",
    tier: "base",
    family: "Gourmand",
    description:
      "Toasted Venezuelan seeds revealing subtle bitter almond, hay, and velvet spice.",
    intensity: 4,
    origin: "Caura Basin, Venezuela",
  },
  {
    id: "base-vanilla-bean",
    slug: "smoked-vanilla-bean",
    name: "Smoked Vanilla",
    tier: "base",
    family: "Gourmand",
    description:
      "Cured dark vanilla pod stripped of cloying sweetness—dry, woody, and softly balsamic.",
    intensity: 4,
    origin: "Sava, Madagascar",
  },
];
