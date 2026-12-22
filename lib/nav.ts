import { CATEGORIES } from "@/data/products";

export const CATEGORY_LINKS = CATEGORIES.map((c) => ({ href: `/shop?category=${c.slug}`, label: c.name as string }));

export const NAV_LINKS = [
  { href: "/shop", label: "Shop All" },
  ...CATEGORY_LINKS,
  { href: "/#warisan", label: "The Craft" },
];
