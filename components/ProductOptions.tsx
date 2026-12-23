"use client";

import { useId } from "react";
import { MAX_QUANTITY } from "@/context/BagContext";
import type { ThreadOption } from "@/data/products";

export function ThreadSelector({
  threads,
  value,
  onChange,
}: {
  threads: ThreadOption[];
  value: ThreadOption;
  onChange: (thread: ThreadOption) => void;
}) {
  const name = useId();
  return (
    <fieldset>
      <legend className="text-sm font-medium">Thread colour</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {threads.map((t) => (
          <label
            key={t.id}
            className="press flex min-h-11 cursor-pointer items-center gap-2.5 border border-taupe/30 px-3.5 text-sm transition-[border-color,background-color,scale] duration-200 hover:border-forest has-checked:border-forest has-checked:bg-linen has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-forest"
          >
            <input
              type="radio"
              name={name}
              className="sr-only"
              checked={t.id === value.id}
              onChange={() => onChange(t)}
            />
            <span aria-hidden="true" className="size-4 rounded-full border border-ink/20" style={{ background: t.hex }} />
            {t.name}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function QuantityStepper({
  value,
  onChange,
  label = "Quantity",
}: {
  value: number;
  onChange: (quantity: number) => void;
  label?: string;
}) {
  const button = "press grid size-11 place-items-center text-lg transition-[background-color,scale] duration-200 hover:bg-linen disabled:text-taupe/40 disabled:hover:bg-transparent";
  return (
    <div role="group" aria-label={label} className="inline-flex items-center border border-taupe/30">
      <button type="button" className={button} aria-label="Decrease quantity" disabled={value <= 1} onClick={() => onChange(value - 1)}>
        −
      </button>
      <output aria-live="polite" className="w-9 text-center text-sm tabular-nums">
        {value}
      </output>
      <button type="button" className={button} aria-label="Increase quantity" disabled={value >= MAX_QUANTITY} onClick={() => onChange(value + 1)}>
        +
      </button>
    </div>
  );
}
