"use client";

import { useId } from "react";
import type { Attire } from "@/hooks/useAttire";
import { silhouettesFor, type Product, type ThreadOption } from "@/data/products";
import { WornFigure } from "./WornFigure";

interface Props {
  product: Product;
  attire: Attire;
}

const focusRing = "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-forest";

/** Native colour input laid invisibly over a colour wheel, so a tap always opens the system picker */
function CustomTone({ attire }: { attire: Attire }) {
  const active = attire.tone === "Custom";
  return (
    <span
      className={`relative grid size-11 shrink-0 place-items-center border ${active ? "border-forest" : "border-transparent"} ${focusRing}`}
    >
      <span
        aria-hidden="true"
        className="grid size-8 place-items-center rounded-full"
        style={{
          background: "conic-gradient(#8f4a45, #a98a52, #7d8b5a, #4f7d73, #4a6289, #75577f, #8f4a45)",
        }}
      >
        <span className="size-4 rounded-full border border-silk" style={{ background: active ? attire.hex : "#FAF8F3" }} />
      </span>
      <input
        type="color"
        aria-label="Choose Custom Fabric Tone"
        value={attire.hex}
        onChange={(e) => attire.setHex(e.target.value)}
        className="absolute inset-0 size-full cursor-pointer opacity-0"
      />
    </span>
  );
}

function Silhouettes({ product, attire, inFrame = false }: Props & { inFrame?: boolean }) {
  const name = useId();
  const options = silhouettesFor(product);
  if (options.length < 2) return null;
  return (
    <fieldset className={inFrame ? "flex flex-col items-start" : "flex flex-wrap gap-x-6"}>
      <legend className="sr-only">Silhouette</legend>
      {options.map((s) => (
        <label
          key={s.id}
          className={`relative flex min-h-11 min-w-11 cursor-pointer items-center text-taupe has-checked:text-ink ${inFrame ? "text-xs" : "text-sm"} ${focusRing}`}
        >
          <input
            type="radio"
            name={name}
            className="absolute inset-0 cursor-pointer opacity-0"
            aria-label={s.label}
            checked={attire.silhouette === s.id}
            onChange={() => attire.setSilhouette(s.id)}
          />
          <span className={`border-b pb-0.5 ${attire.silhouette === s.id ? "border-gold" : "border-transparent"}`}>
            {inFrame ? s.short : s.label}
          </span>
        </label>
      ))}
    </fieldset>
  );
}

/** Compact controls inside the "Worn on figure" view */
export function AttireFrameControls({ product, attire }: Props) {
  const name = useId();
  return (
    <>
      <div className="absolute top-2 left-4">
        <Silhouettes product={product} attire={attire} inFrame />
      </div>
      <fieldset className="absolute inset-x-0 bottom-0 flex h-14 items-center justify-center border-t border-gold/30 bg-silk">
        <legend className="sr-only">Fabric tone</legend>
        {product.attire.map((s) => (
          <label
            key={s.hex}
            className={`relative grid size-11 cursor-pointer place-items-center border border-transparent has-checked:border-forest ${focusRing}`}
          >
            <input
              type="radio"
              name={name}
              className="absolute inset-0 cursor-pointer opacity-0"
              aria-label={`${s.name}${s.pick ? ", Atelier Pick" : ""}`}
              checked={attire.hex === s.hex}
              onChange={() => attire.setHex(s.hex)}
            />
            <span aria-hidden="true" className="size-7 border border-ink/15" style={{ background: s.hex }} />
          </label>
        ))}
        <CustomTone attire={attire} />
      </fieldset>
    </>
  );
}

/** The full Attire & Colour Pairing Studio, beside the purchase controls */
export function AttireStudio({ product, attire, thread }: Props & { thread: ThreadOption }) {
  const name = useId();
  return (
    <section aria-labelledby={`${name}h`} className="border-y border-gold/30 py-7">
      <div className="flex gap-6">
        <div className="min-w-0 flex-1">
          <h2 id={`${name}h`} className="text-2xl leading-tight">
            Attire &amp; Colour Pairing Studio
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-taupe">See the songket against the fabric you plan to wear.</p>
          <div className="mt-3">
            <Silhouettes product={product} attire={attire} />
          </div>
        </div>
        {/* on small screens the gallery is out of sight by this point */}
        <div className="worn-backdrop h-36 w-28 shrink-0 lg:hidden">
          <WornFigure product={product} thread={thread} silhouette={attire.silhouette} attire={attire.hex} className="size-full" />
        </div>
      </div>
      <fieldset className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-3">
        <legend className="sr-only">Fabric tone</legend>
        {product.attire.map((s) => (
          <label key={s.hex} className={`relative flex min-h-14 cursor-pointer items-center gap-3 text-sm leading-tight ${focusRing}`}>
            <input
              type="radio"
              name={name}
              className="peer absolute inset-0 cursor-pointer opacity-0"
              checked={attire.hex === s.hex}
              onChange={() => attire.setHex(s.hex)}
            />
            <span
              aria-hidden="true"
              className="size-9 shrink-0 border border-ink/15 outline-offset-3 outline-forest peer-checked:outline"
              style={{ background: s.hex }}
            />
            <span>
              {s.name}
              {s.pick && <span className="mt-0.5 block text-xs text-taupe italic">Atelier Pick</span>}
            </span>
          </label>
        ))}
        <div className="flex min-h-14 items-center gap-2 text-sm leading-tight">
          <span className="-ml-1">
            <CustomTone attire={attire} />
          </span>
          <span aria-hidden="true">
            Choose Custom Fabric Tone
            {attire.tone === "Custom" && <span className="mt-0.5 block text-xs text-taupe tabular-nums">{attire.hex}</span>}
          </span>
        </div>
      </fieldset>
    </section>
  );
}
