"use client";

import { useState, type ReactNode } from "react";
import { useBag } from "@/context/BagContext";
import type { Product } from "@/data/products";
import { formatRM } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";
import { AvailabilityBadge } from "./AvailabilityBadge";
import { ProductImage } from "./ProductImage";
import { QuantityStepper, ThreadSelector } from "./ProductOptions";

/** Gallery and purchase controls share the chosen thread, so the cloth recolours with it. */
export function ProductDetail({ product, children }: { product: Product; children: ReactNode }) {
  const { addItem } = useBag();
  const [thread, setThread] = useState(product.threads[0]);
  const [quantity, setQuantity] = useState(1);
  const [active, setActive] = useState(0);
  const add = () => addItem(product.id, thread.id, quantity);

  return (
    <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      <section aria-label="Gallery" className="lg:sticky lg:top-28 lg:self-start">
        <div className="relative aspect-4/5 overflow-hidden bg-linen lg:aspect-auto lg:h-[min(44rem,calc(100dvh-20rem))]">
          <ProductImage
            product={product}
            image={product.images[active]}
            thread={thread}
            tag
            sizes="(min-width: 64rem) 55vw, 100vw"
          />
        </div>
        <div className="mt-4 flex items-start gap-4">
          {product.images.map((image, i) => (
            <button
              key={image.view}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className="group w-24 text-left text-xs leading-snug text-taupe aria-pressed:text-ink"
            >
              <span className="relative mb-2 block aspect-square overflow-hidden group-aria-pressed:outline group-aria-pressed:outline-offset-3 group-aria-pressed:outline-gold">
                <ProductImage product={product} image={image} thread={thread} sizes="6rem" />
              </span>
              {image.label}
            </button>
          ))}
        </div>
      </section>

      <div>
        <AvailabilityBadge availability={product.availability} />
        <h1 className="mt-4 text-4xl leading-[1.05] sm:text-5xl">{product.name}</h1>
        <p className="mt-3 text-taupe">{product.motif}</p>
        <p className="mt-5 text-2xl font-medium tabular-nums">{formatRM(product.price)}</p>
        <p className="mt-6 max-w-prose leading-relaxed text-taupe">{product.description}</p>

        <div className="mt-8 space-y-7">
          <ThreadSelector threads={product.threads} value={thread} onChange={setThread} />
          <div>
            <p className="mb-3 text-sm font-medium">Quantity</p>
            <QuantityStepper value={quantity} onChange={setQuantity} />
          </div>
          <div className="grid gap-3">
            {/* below lg this action lives in the fixed bar */}
            <button type="button" className="btn btn-primary hidden lg:inline-flex" onClick={add}>
              Add to Bag
            </button>
            <a
              className="btn btn-outline"
              href={whatsappUrl(product, thread, quantity)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Inquire via WhatsApp (Tempahan Khas)
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
        {children}
      </div>

      <div
        data-purchase-bar
        className="fixed inset-x-0 bottom-0 z-20 flex items-center gap-5 border-t border-gold/50 bg-silk px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
      >
        <p className="text-sm font-medium whitespace-nowrap tabular-nums">{formatRM(product.price * quantity)}</p>
        <button type="button" className="btn btn-primary flex-1" onClick={add}>
          Add to Bag
        </button>
      </div>
    </div>
  );
}
