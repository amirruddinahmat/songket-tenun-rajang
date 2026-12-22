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

export type ImageView = "drape" | "macro" | "reverse";

export interface ProductImage {
  view: ImageView;
  label: string;
  /** Path under /public. When set, the photograph replaces the woven placeholder. */
  src?: string;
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
  images: [ProductImage, ProductImage, ...ProductImage[]];
}

const EMAS: ThreadOption = { id: "emas", name: "Emas (gold)", hex: "#C9A562" };
const PERAK: ThreadOption = { id: "perak", name: "Perak (silver)", hex: "#C6C8C4" };
const SUASA: ThreadOption = { id: "suasa", name: "Suasa (rose gold)", hex: "#C08A6A" };

const drape: ProductImage = { view: "drape", label: "Full drape" };
const macro: ProductImage = { view: "macro", label: "Macro thread close-up" };
const reverse: ProductImage = { view: "reverse", label: "Reverse face" };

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
    images: [drape, macro, reverse],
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
    images: [drape, macro],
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
    images: [drape, macro, reverse],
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
    images: [drape, macro, { ...reverse, label: "Malam (night) face" }],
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
    images: [drape, macro],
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
    images: [drape, macro, reverse],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const getProductById = (id: string) => products.find((p) => p.id === id);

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
