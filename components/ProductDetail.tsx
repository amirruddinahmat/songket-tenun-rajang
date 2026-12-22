"use client";

import { useState, type ReactNode } from "react";
import { useBag } from "@/context/BagContext";
import { silhouettesFor, VIEWS, type Product } from "@/data/products";
import { useAttire } from "@/hooks/useAttire";
import { formatRM } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";
import { AttireStudio } from "./AttireStudio";
import { AvailabilityBadge } from "./AvailabilityBadge";
import { ProductGallery } from "./ProductGallery";
import { QuantityStepper, ThreadSelector } from "./ProductOptions";

/** Gallery, studio and purchase controls share the chosen thread and outfit, so every view recolours together. */
export function ProductDetail({ product, children }: { product: Product; children: ReactNode }) {
  const { addItem } = useBag();
  const [thread, setThread] = useState(product.threads[0]);
  const [quantity, setQuantity] = useState(1);
  const [active, setActive] = useState(0);
  const attire = useAttire(product);
  // choosing an outfit beside the gallery brings the worn view forward
  const showWorn = <T,>(set: (value: T) => void) => (value: T) => {
    set(value);
    setActive(VIEWS.length - 1);
  };
  const outfit = attire.chosen
    ? `${silhouettesFor(product).find((s) => s.id === attire.silhouette)?.label}, ${attire.tone} (${attire.hex})`
    : undefined;
  const add = () => addItem(product.id, thread.id, quantity);

  return (
    <div className="grid gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
      <section aria-label="Gallery" className="lg:sticky lg:top-28 lg:self-start">
        <ProductGallery
          product={product}
          thread={thread}
          attire={attire}
          index={active}
          onIndexChange={setActive}
          sizes="(min-width: 64rem) 58vw, 100vw"
          className="aspect-4/5 lg:aspect-auto lg:h-[min(50rem,calc(100dvh-13rem))]"
        />
      </section>

      <div>
        <AvailabilityBadge availability={product.availability} />
        <h1 className="mt-4 text-4xl leading-[1.08]">{product.name}</h1>
        <p className="mt-3 text-taupe">{product.motif}</p>
        <p className="mt-5 text-xl tabular-nums">{formatRM(product.price)}</p>
        <p className="mt-6 max-w-prose leading-relaxed text-taupe">{product.description}</p>

        <div className="mt-8 space-y-7">
          <ThreadSelector threads={product.threads} value={thread} onChange={setThread} />
          <AttireStudio
            product={product}
            thread={thread}
            attire={{ ...attire, setHex: showWorn(attire.setHex), setSilhouette: showWorn(attire.setSilhouette) }}
          />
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
              href={whatsappUrl(product, thread, quantity, outfit)}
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
