"use client";

import { useState } from "react";
import { silhouettesFor, type Product, type SilhouetteId } from "@/data/products";

export interface Attire {
  silhouette: SilhouetteId;
  hex: string;
  /** Swatch name, or "Custom" */
  tone: string;
  /** True once the buyer has made a choice of their own */
  chosen: boolean;
  setSilhouette: (id: SilhouetteId) => void;
  setHex: (hex: string) => void;
}

/** Outfit state for the pairing studio, shared by the gallery and the purchase controls */
export function useAttire(product: Product): Attire {
  const [silhouette, setSilhouette] = useState(silhouettesFor(product)[0].id);
  const [hex, setHex] = useState(product.attire[0].hex);
  const [chosen, setChosen] = useState(false);

  return {
    silhouette,
    hex,
    tone: product.attire.find((s) => s.hex === hex)?.name ?? "Custom",
    chosen,
    setSilhouette: (id) => {
      setSilhouette(id);
      setChosen(true);
    },
    setHex: (value) => {
      setHex(value.toUpperCase());
      setChosen(true);
    },
  };
}
