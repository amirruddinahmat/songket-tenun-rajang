"use client";

import Link from "next/link";
import { useState } from "react";
import { useBag } from "@/context/BagContext";
import type { Product } from "@/data/products";
import { formatRM } from "@/lib/format";
import { AvailabilityBadge } from "./AvailabilityBadge";
import { ProductGallery } from "./ProductGallery";
import { QuickView } from "./QuickView";
import { Reveal } from "./Reveal";

export function ProductCard({ product, sizes }: { product: Product; sizes?: string }) {
  const { addItem } = useBag();
  const [view, setView] = useState(0);
  const [quickView, setQuickView] = useState(false);
  const href = `/products/${product.slug}`;

  return (
    <article className="flex h-full flex-col">
      <div className="relative">
        <ProductGallery product={product} index={view} onIndexChange={setView} href={href} sizes={sizes} className="aspect-4/5" />
        <div className="pointer-events-none absolute top-3 left-3">
          <AvailabilityBadge availability={product.availability} />
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <h3 className="text-2xl leading-tight">
          <Link href={href} className="link-quiet">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 text-sm text-taupe">{product.motif}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 pt-3">
          <p className="tabular-nums">{formatRM(product.price)}</p>
          <div className="flex gap-5 text-sm">
            <button
              type="button"
              className="min-h-11"
              aria-haspopup="dialog"
              aria-label={`Quick view: ${product.name}`}
              onClick={() => setQuickView(true)}
            >
              <span className="link">Quick view</span>
            </button>
            <button
              type="button"
              className="min-h-11"
              aria-label={`Add to bag: ${product.name}`}
              onClick={() => addItem(product.id, product.threads[0].id)}
            >
              <span className="link">Add to bag</span>
            </button>
          </div>
        </div>
      </div>
      <QuickView product={product} open={quickView} onClose={() => setQuickView(false)} />
    </article>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p, i) => (
        <li key={p.id}>
          <Reveal className="h-full" delay={(i % 3) * 90}>
            <ProductCard product={p} />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

/** Pairs of pieces set 60/40, the wide side alternating */
export function LookbookGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-5 lg:gap-x-16 lg:gap-y-28">
      {products.map((p, i) => {
        const wide = i % 4 === 0 || i % 4 === 3;
        return (
          <li key={p.id} className={wide ? "lg:col-span-3" : "lg:col-span-2 lg:self-end"}>
            <Reveal delay={(i % 2) * 120}>
              <ProductCard product={p} sizes={wide ? "(min-width: 64rem) 60vw, 100vw" : undefined} />
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
