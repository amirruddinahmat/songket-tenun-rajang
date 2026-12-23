import { asset } from "@/lib/asset";

export const CATEGORIES = [
  { slug: "sampin", name: "Sampin" },
  { slug: "kain-sarung", name: "Kain Sarung" },
  { slug: "selendang", name: "Selendang" },
  { slug: "bridal-bespoke", name: "Bridal & Bespoke" },
] as const;

export type Category = (typeof CATEGORIES)[number]["name"];
export type Availability = "Ready Stock" | "Made to Order";

/** Keys of the counted-thread drawings in lib/weave.ts */
export type WeavePattern =
  | "bunga-tabur"
  | "bunga-raya"
  | "pucuk-rebung"
  | "jong-sarat"
  | "tabur-penuh"
  | "jalur";

export interface ThreadOption {
  id: string;
  name: string;
  hex: string;
}

/** The three views every piece is shown in, in gallery order */
export type ProductView = "drape" | "macro" | "worn";
export const VIEWS: { id: ProductView; label: string }[] = [
  { id: "drape", label: "Full drape" },
  { id: "macro", label: "Macro weave" },
  { id: "worn", label: "Worn on figure" },
];

export type LookId = "baju-melayu" | "baju-kurung" | "kebaya-selendang";

/** A styling image for the "Worn on figure" view, shared by every piece in a category */
export interface Look {
  id: LookId;
  label: string;
  /** For the toggle on the picture */
  short: string;
  /** Built with asset() */
  src: string;
  alt: string;
}

export interface AttireSwatch {
  name: string;
  hex: string;
  /** Curator's recommendation, tagged "Atelier Pick" */
  pick?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  /** Whole Malaysian Ringgit */
  price: number;
  category: Category;
  motif: string;
  weaveTechnique: string;
  /** null = not yet confirmed by the workshop; the UI says so */
  dimensions: string | null;
  /** null = no weaving wait, the piece is in stock */
  leadTime: string | null;
  availability: Availability;
  description: string;
  /** True only where the weave is documented as dual-sided */
  reversible: boolean;
  /** First option is the default */
  threads: [ThreadOption, ...ThreadOption[]];
  placeholder: { pattern: WeavePattern; ground: string };
  /** First image must be the drape, second the macro */
  /** Fabric tones that pair well with the piece. The first, always tonal, is the default. */
  attire: [AttireSwatch, ...AttireSwatch[]];
  /** Photograph paths under /public. The woven illustration shows until the file exists. */
  media: Record<"drape" | "macro", string>;
}

const EMAS: ThreadOption = { id: "emas", name: "Emas (gold)", hex: "#C9A562" };
const PERAK: ThreadOption = { id: "perak", name: "Perak (silver)", hex: "#C6C8C4" };
const SUASA: ThreadOption = { id: "suasa", name: "Suasa (rose gold)", hex: "#C08A6A" };

const IVORY: AttireSwatch = { name: "Warm Ivory", hex: "#F4EFE6" };
const SAND: AttireSwatch = { name: "Champagne Sand", hex: "#E6DAC3" };
const TAUPE: AttireSwatch = { name: "Soft Taupe", hex: "#C8B9A6" };
const FOREST: AttireSwatch = { name: "Forest-Indigo", hex: "#1F2D2A", pick: true };
const MAROON: AttireSwatch = { name: "Royal Maroon", hex: "#5A1E24", pick: true };
const ESPRESSO: AttireSwatch = { name: "Espresso Charcoal", hex: "#2A2623", pick: true };
const CELADON: AttireSwatch = { name: "Sage Celadon", hex: "#7D8B7A", pick: true };

const media = (slug: string): Product["media"] => ({
  drape: `/images/products/${slug}-drape.webp`,
  macro: `/images/products/${slug}-macro.webp`,
});

export const products: Product[] = [
  {
    id: "str-001",
    slug: "sampin-tenun-rajang-bunga-tabur-klasik",
    name: "Sampin Tenun Rajang Bunga Tabur Klasik",
    price: 1450,
    category: "Sampin",
    motif: "Bunga Tabur",
    weaveTechnique: "Teknik Tapuk (Reversible Dual-Sided)",
    dimensions: "92.5 cm × 2.3 m",
    leadTime: null,
    availability: "Ready Stock",
    description:
      "Scattered blossoms set at even intervals across a dark maroon ground. Teknik Tapuk finishes both faces, so the sampin can be folded and worn either way over baju Melayu.",
    reversible: true,
    threads: [EMAS, PERAK],
    placeholder: { pattern: "bunga-tabur", ground: "#43171F" },
    attire: [IVORY, SAND, MAROON, ESPRESSO, FOREST],
    media: media("sampin-tenun-rajang-bunga-tabur-klasik"),
  },
  {
    id: "str-002",
    slug: "kain-songket-rajang-bunga-raya-eksklusif",
    name: "Kain Songket Rajang Bunga Raya Eksklusif",
    price: 3800,
    category: "Kain Sarung",
    motif: "Bunga Raya Bumi Kenyalang",
    weaveTechnique: "30 Sifir Khas, Benang Emas Halus",
    dimensions: "92.5 cm × 2.3 m",
    leadTime: "4–6 Weeks",
    availability: "Made to Order",
    description:
      "The hibiscus, drawn for Bumi Kenyalang and counted out in 30 Sifir Khas. Fine gold thread keeps the petals crisp and the cloth supple enough to wrap and pleat.",
    reversible: false,
    threads: [EMAS, SUASA, PERAK],
    placeholder: { pattern: "bunga-raya", ground: "#1C2A44" },
    attire: [SAND, IVORY, FOREST, CELADON, ESPRESSO],
    media: media("kain-songket-rajang-bunga-raya-eksklusif"),
  },
  {
    id: "str-003",
    slug: "selendang-tenun-rajang-pucuk-rebung",
    name: "Selendang Tenun Rajang Pucuk Rebung",
    price: 1150,
    category: "Selendang",
    motif: "Pucuk Rebung & Jalur",
    weaveTechnique: "Teknik Tapuk (Reversible)",
    dimensions: null,
    leadTime: "3–4 Weeks",
    availability: "Ready Stock",
    description:
      "Rows of bamboo shoots rise between slender stripes. Both faces are finished, so the selendang falls cleanly from the shoulder whichever way it turns.",
    reversible: true,
    threads: [EMAS, PERAK, SUASA],
    placeholder: { pattern: "pucuk-rebung", ground: "#2C3D31" },
    attire: [IVORY, TAUPE, CELADON, FOREST, MAROON],
    media: media("selendang-tenun-rajang-pucuk-rebung"),
  },
  {
    id: "str-004",
    slug: "kain-songket-belatak-jong-sarat-istana",
    name: "Kain Songket Belatak (Jong Sarat) Istana",
    price: 6500,
    category: "Kain Sarung",
    motif: "Jong Sarat Penuh",
    weaveTechnique: "Sembunyi Benang (Siang & Malam)",
    dimensions: null,
    leadTime: "3–4 Months",
    availability: "Made to Order",
    description:
      "Jong Sarat carries its pattern across the whole cloth, leaving almost no plain ground. Sembunyi Benang hides the thread ends to give the kain its siang and malam: a day face and a night face.",
    reversible: true,
    threads: [EMAS, PERAK],
    placeholder: { pattern: "jong-sarat", ground: "#2B1B2B" },
    attire: [TAUPE, IVORY, MAROON, ESPRESSO, CELADON],
    media: media("kain-songket-belatak-jong-sarat-istana"),
  },
  {
    id: "str-005",
    slug: "set-pengantin-diraja-bunga-tabur-penuh",
    name: "Set Pengantin Diraja Bunga Tabur Penuh",
    price: 10800,
    category: "Bridal & Bespoke",
    motif: "Bunga Tabur Penuh (Full Gold Weft)",
    weaveTechnique: "Master Artisan 30 Sifir, 100% Handloom",
    dimensions: null,
    leadTime: "5–7 Months",
    availability: "Made to Order",
    description:
      "A wedding set woven entirely by hand by a master artisan, with a full gold weft running through every row of blossoms. Colours and measurements are settled with the couple before the loom is dressed.",
    reversible: false,
    threads: [
      { ...EMAS, hex: "#A67C38" },
      { ...SUASA, hex: "#A0674A" },
    ],
    placeholder: { pattern: "tabur-penuh", ground: "#EDE4D0" },
    attire: [SAND, IVORY, MAROON, FOREST, CELADON],
    media: media("set-pengantin-diraja-bunga-tabur-penuh"),
  },
  {
    id: "str-006",
    slug: "sampin-tenun-rajang-corak-jalur-melanau",
    name: "Sampin Tenun Rajang Corak Jalur Melanau",
    price: 950,
    category: "Sampin",
    motif: "Jalur Warisan",
    weaveTechnique: "Teknik Tapuk",
    dimensions: "92.5 cm × 2.3 m",
    leadTime: null,
    availability: "Ready Stock",
    description:
      "Heritage stripes in measured widths, with a fine chain of diamonds between them. The quietest sampin in the collection, and an easy first piece of Rajang weaving.",
    reversible: true,
    threads: [EMAS, PERAK],
    placeholder: { pattern: "jalur", ground: "#3A2B20" },
    attire: [SAND, IVORY, ESPRESSO, FOREST, CELADON],
    media: media("sampin-tenun-rajang-corak-jalur-melanau"),
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const getProductById = (id: string) => products.find((p) => p.id === id);

const BAJU_MELAYU: Look = {
  id: "baju-melayu",
  label: "Baju Melayu Cekak Musang",
  short: "Baju Melayu",
  src: asset("/images/products/model-baju-melayu.jpg.JPEG"),
  alt: "Ivory baju Melayu with a navy and gold songket sampin tied at the waist",
};
const BAJU_KURUNG: Look = {
  id: "baju-kurung",
  label: "Baju Kurung",
  short: "Kurung",
  src: asset("/images/products/model-baju-kurung.jpg.JPEG"),
  alt: "Champagne baju kurung over an ivory and gold songket kain sarung",
};
const KEBAYA_SELENDANG: Look = {
  id: "kebaya-selendang",
  label: "Baju Kebaya with Selendang",
  short: "Kebaya",
  src: asset("/images/products/model-kebaya-selendang.jpg.JPEG"),
  alt: "Lace-edged baju kebaya with a songket kain sarung and a songket selendang over one shoulder",
};

const LOOKS: Record<Category, [Look, ...Look[]]> = {
  Sampin: [BAJU_MELAYU],
  "Kain Sarung": [BAJU_KURUNG, KEBAYA_SELENDANG],
  Selendang: [KEBAYA_SELENDANG],
  "Bridal & Bespoke": [
    { ...BAJU_MELAYU, label: "Groom, Baju Melayu", short: "Groom" },
    { ...KEBAYA_SELENDANG, label: "Bride, Kebaya with Selendang", short: "Bride" },
  ],
};

/** The first look is the default */
export const looksFor = (p: Product) => LOOKS[p.category];

export function searchProducts(query: string, list: Product[] = products) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return list.filter((p) => {
    const text = `${p.name} ${p.category} ${p.motif} ${p.weaveTechnique} ${p.availability}`.toLowerCase();
    return words.every((w) => text.includes(w));
  });
}

export const leadTimeLabel = (p: Product) =>
  p.leadTime === null
    ? "Ready to dispatch"
    : p.availability === "Ready Stock"
      ? `In stock now. Further pieces: ${p.leadTime}`
      : p.leadTime;
