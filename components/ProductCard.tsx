"use client";

import Link from "next/link";
import { useState } from "react";
import { useBag } from "@/context/BagContext";
import type { Product } from "@/data/products";
import { formatRM } from "@/lib/format";
import { AvailabilityBadge } from "./AvailabilityBadge";
import { ProductImage } from "./ProductImage";
import { QuickView } from "./QuickView";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useBag();
  const [quickView, setQuickView] = useState(false);
  const href = `/products/${product.slug}`;

  return (
    <article className="flex h-full flex-col">
      <div className="group relative">
        <Link href={href} tabIndex={-1} aria-hidden="true" className="relative block aspect-4/5 overflow-hidden bg-linen">
          <ProductImage product={product} image={product.images[0]} tag />
          <ProductImage
            product={product}
            image={product.images[1]}
            className="opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        </Link>
        <div className="pointer-events-none absolute top-3 left-3">
          <AvailabilityBadge availability={product.availability} />
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <h3 className="text-2xl leading-tight">
          <Link href={href} className="hover:underline hover:decoration-gold hover:decoration-1 hover:underline-offset-4">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 text-sm text-taupe">{product.motif}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 pt-3">
          <p className="font-medium tabular-nums">{formatRM(product.price)}</p>
          <div className="flex gap-5 text-sm">
            <button
              type="button"
              className="link min-h-11"
              aria-haspopup="dialog"
              aria-label={`Quick view: ${product.name}`}
              onClick={() => setQuickView(true)}
            >
              Quick view
            </button>
            <button
              type="button"
              className="link min-h-11"
              aria-label={`Add to bag: ${product.name}`}
              onClick={() => addItem(product.id, product.threads[0].id)}
            >
              Add to bag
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
    <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p) => (
        <li key={p.id}>
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}
