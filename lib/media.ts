import type { Product } from "@/data/products";
import { asset } from "./asset";

/** File names found in public/images/products by next.config.ts at build or dev start */
const PHOTOS = new Set((process.env.PRODUCT_PHOTOS ?? "").split(","));

/** The photograph for a view, or null while there is only the illustration */
export function photoFor(product: Product, view: keyof Product["media"]): string | null {
  const path = product.media[view];
  return PHOTOS.has(path.slice(path.lastIndexOf("/") + 1)) ? asset(path) : null;
}
