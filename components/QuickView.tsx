"use client";

import Link from "next/link";
import { useState } from "react";
import { useBag } from "@/context/BagContext";
import { leadTimeLabel, type Product } from "@/data/products";
import { useAttire } from "@/hooks/useAttire";
import { formatRM } from "@/lib/format";
import { ProductGallery } from "./ProductGallery";
import { ThreadSelector } from "./ProductOptions";
import { CloseButton, Sheet } from "./Sheet";

export function QuickView({ product, open, onClose }: { product: Product; open: boolean; onClose: () => void }) {
  const { addItem } = useBag();
  const [thread, setThread] = useState(product.threads[0]);
  const [view, setView] = useState(0);
  const attire = useAttire(product);

  return (
    <Sheet open={open} onClose={onClose} label={`Quick view: ${product.name}`} side="center">
      <div className="grid md:grid-cols-2">
        <div className="p-4 md:p-6 md:pr-0">
          <ProductGallery
            product={product}
            thread={thread}
            attire={attire}
            index={view}
            onIndexChange={setView}
            className="aspect-4/5"
          />
        </div>
        <div className="flex flex-col p-6 pt-3 sm:p-8 sm:pt-5">
          <div className="flex justify-end">
            <CloseButton onClick={onClose} label="Close quick view" />
          </div>
          <h2 className="text-3xl leading-tight">{product.name}</h2>
          <p className="mt-1.5 text-sm text-taupe">{product.motif}</p>
          <p className="mt-4 text-lg font-medium tabular-nums">{formatRM(product.price)}</p>
          <p className="mt-4 text-sm leading-relaxed text-taupe">{product.description}</p>
          <p className="mt-4 mb-6 text-sm">
            {product.availability === "Made to Order" ? "Made to order: " : ""}
            {leadTimeLabel(product)}
          </p>
          <ThreadSelector threads={product.threads} value={thread} onChange={setThread} />
          <button
            type="button"
            className="btn btn-primary mt-6"
            onClick={() => {
              onClose();
              addItem(product.id, thread.id);
            }}
          >
            Add to Bag
          </button>
          <Link href={`/products/${product.slug}`} className="link-line mt-5 self-start text-sm" onClick={onClose}>
            View full details
          </Link>
        </div>
      </div>
    </Sheet>
  );
}
