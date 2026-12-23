"use client";

import { useId } from "react";
import type { Attire } from "@/hooks/useAttire";
import { looksFor, type Product, type ThreadOption } from "@/data/products";
import { WovenTexture } from "./WovenTexture";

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
      className={`relative grid size-11 shrink-0 place-items-center ${focusRing}`}
    >
      <span
        aria-hidden="true"
        className={`grid size-9 place-items-center border outline-offset-3 outline-forest ${
          active ? "border-ink/15 outline" : "border-dashed border-taupe/60 text-taupe"
        }`}
        style={active ? { background: attire.hex } : undefined}
      >
        {!active && (
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M12 6v12M6 12h12" />
          </svg>
        )}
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

/** Switches the styling image, where a category has more than one */
export function LookToggle({ product, attire }: Props) {
  const name = useId();
  const looks = looksFor(product);
  if (looks.length < 2) return null;
  return (
    <fieldset className="absolute top-0 left-0 flex bg-silk/85 px-1.5 text-xs">
      <legend className="sr-only">Styling image</legend>
      {looks.map((l) => (
        <label
          key={l.id}
          className={`relative flex min-h-11 min-w-11 cursor-pointer items-center justify-center px-2.5 text-taupe has-checked:text-ink ${focusRing}`}
        >
          <input
            type="radio"
            name={name}
            className="absolute inset-0 cursor-pointer opacity-0"
            aria-label={l.label}
            checked={attire.look === l.id}
            onChange={() => attire.setLook(l.id)}
          />
          <span
            className={`border-b pb-0.5 transition-colors duration-200 ease-atelier ${attire.look === l.id ? "border-gold" : "border-transparent"}`}
          >
            {l.short}
          </span>
        </label>
      ))}
    </fieldset>
  );
}

/** Fabric tones beneath the picture. They are a reference only: the images are never tinted. */
export function PairingPalette({ product, attire }: Props) {
  const name = useId();
  return (
    <fieldset className="mt-2 flex flex-wrap items-center">
      <legend className="sr-only">Fabric tones that pair well</legend>
      <span aria-hidden="true" className="mr-3 w-full text-xs text-taupe sm:w-auto">
        Pairs with <span className="text-ink">{attire.tone === "Custom" ? attire.hex : attire.tone}</span>
      </span>
      <span className="-ml-2 flex sm:ml-auto">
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
            <span aria-hidden="true" className="size-6 border border-ink/15" style={{ background: s.hex }} />
          </label>
        ))}
      </span>
    </fieldset>
  );
}

/**
 * The full Attire & Colour Pairing Studio, beside the purchase controls. The preview lays the
 * chosen fabric next to this piece's own weave and thread, which the styling images cannot show.
 */
export function AttireStudio({ product, attire, thread }: Props & { thread: ThreadOption }) {
  const name = useId();
  return (
    <section aria-labelledby={`${name}h`} className="border-y border-gold/30 py-7">
      <h2 id={`${name}h`} className="text-2xl leading-tight">
        Attire &amp; Colour Pairing Studio
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-taupe">
        Lay your fabric tone beside this songket. The styling images show how it is worn, in a different weave and colour.
      </p>
      <div
        role="img"
        aria-label={`${attire.tone === "Custom" ? `Custom tone ${attire.hex}` : attire.tone} fabric beside ${product.name} in ${thread.name}`}
        className="mt-5 grid h-28 grid-cols-2 overflow-clip border border-ink/10"
      >
        <span className="transition-colors duration-500 ease-atelier" style={{ background: attire.hex }} />
        <span className="relative overflow-clip">
          <WovenTexture {...product.placeholder} thread={thread.hex} span={90} className="absolute inset-0 size-full" />
        </span>
      </div>
      <fieldset className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-x-4 gap-y-1">
        <legend className="sr-only">Fabric tone</legend>
        {product.attire.map((s) => (
          <label
            key={s.hex}
            className={`relative flex min-h-14 cursor-pointer items-center gap-3 text-sm leading-tight ${focusRing}`}
          >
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
        <div className="flex min-h-14 items-center gap-1 text-sm leading-tight">
          <span className="-ml-1">
            <CustomTone attire={attire} />
          </span>
          <span aria-hidden="true">
            Your own tone
            {attire.tone === "Custom" && <span className="mt-0.5 block text-xs text-taupe tabular-nums">{attire.hex}</span>}
          </span>
        </div>
      </fieldset>
    </section>
  );
}
