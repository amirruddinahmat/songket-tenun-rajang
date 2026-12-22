"use client";

import Link from "next/link";
import { useState } from "react";
import { getProduct, VIEWS } from "@/data/products";
import { useAttire } from "@/hooks/useAttire";
import { ProductGallery } from "./ProductGallery";

const WORN = VIEWS.findIndex((v) => v.id === "worn");
const piece = getProduct("kain-songket-rajang-bunga-raya-eksklusif")!;

/** Home page lookbook spread that opens on the worn view, with its look toggle and palette */
export function PairingFeature() {
  const [view, setView] = useState(WORN);
  const attire = useAttire(piece);
  return (
    <div className="grid items-center gap-12 lg:grid-cols-[2fr_3fr] lg:gap-24">
      <div className="max-lg:order-2">
        <h2 id="pairing" className="text-4xl leading-[1.08] sm:text-5xl">
          Begin with the cloth you will wear
        </h2>
        <p className="mt-6 max-w-md leading-relaxed text-taupe">
          Bring us the colour of your baju Melayu, baju kurung or kebaya. For every piece we suggest tonal ivory and sand first,
          then a few deeper shades picked for its thread.
        </p>
        <Link href={`/products/${piece.slug}`} className="link-line mt-8 text-sm">
          See the Bunga Raya Eksklusif
        </Link>
      </div>
      <div className="w-full max-w-[40rem] lg:justify-self-end">
        <ProductGallery
          product={piece}
          attire={attire}
          index={view}
          onIndexChange={setView}
          sizes="(min-width: 64rem) 40rem, 100vw"
          className="aspect-3/4"
        />
      </div>
    </div>
  );
}
