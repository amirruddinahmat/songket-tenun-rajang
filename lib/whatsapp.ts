import type { Product, ThreadOption } from "@/data/products";
import { formatRM } from "./format";

/**
 * Set NEXT_PUBLIC_WHATSAPP_NUMBER (digits only, e.g. 60XXXXXXXXX) to the workshop's line.
 * Without it, wa.me opens the message and lets the visitor pick a contact.
 */
export function whatsappUrl(product: Product, thread: ThreadOption, quantity: number, attire?: string) {
  const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
  const text = [
    "Salam, I would like to ask about a Tempahan Khas:",
    `${product.name} (${formatRM(product.price)})`,
    `Thread: ${thread.name}`,
    `Quantity: ${quantity}`,
    ...(attire ? [`To wear with: ${attire}`] : []),
  ].join("\n");
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
