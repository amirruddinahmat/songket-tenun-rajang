"use client";

import { useState } from "react";
import { looksFor, type LookId, type Product } from "@/data/products";

export interface Attire {
  look: LookId;
  hex: string;
  /** Swatch name, or "Custom" */
  tone: string;
  /** True once the buyer has made a choice of their own */
  chosen: boolean;
  setLook: (id: LookId) => void;
  setHex: (hex: string) => void;
}

/** Look and fabric tone, shared by the gallery and the pairing studio */
export function useAttire(product: Product): Attire {
  const [look, setLook] = useState(looksFor(product)[0].id);
  const [hex, setHex] = useState(product.attire[0].hex);
  const [chosen, setChosen] = useState(false);

  return {
    look,
    hex,
    tone: product.attire.find((s) => s.hex === hex)?.name ?? "Custom",
    chosen,
    setLook: (id) => {
      setLook(id);
      setChosen(true);
    },
    setHex: (value) => {
      setHex(value.toUpperCase());
      setChosen(true);
    },
  };
}
