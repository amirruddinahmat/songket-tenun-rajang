"use client";

import { useState, type ReactNode } from "react";
import { useBag } from "@/context/BagContext";
import { REGIONS, shippingFee } from "@/data/shipping";
import { formatRM } from "@/lib/format";

function Field({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <label className={`block text-sm ${className}`}>
      <span className="mb-1.5 block">{label}</span>
      {children}
    </label>
  );
}

/** Mock checkout: validates in the browser and sends nothing anywhere. */
export function CheckoutForm({ onBack, onComplete }: { onBack: () => void; onComplete: () => void }) {
  const { lines, subtotal } = useBag();
  const [state, setState] = useState("");
  const fee = shippingFee(subtotal, state);
  const madeToOrder = lines.filter((l) => l.product.availability === "Made to Order");

  return (
    <form
      className="flex min-h-0 flex-1 flex-col"
      onSubmit={(e) => {
        e.preventDefault();
        onComplete();
      }}
    >
      <div className="flex-1 overflow-y-auto px-6 py-5">
        <button type="button" className="link min-h-11 text-sm" onClick={onBack}>
          Back to bag
        </button>
        <h3 className="mt-3 text-xl">Delivery details</h3>
        <div className="mt-4 grid grid-cols-2 gap-4">
          <Field label="Full name" className="col-span-2">
            <input className="field" name="name" autoComplete="name" required />
          </Field>
          <Field label="Email" className="col-span-2">
            <input className="field" name="email" type="email" autoComplete="email" required />
          </Field>
          <Field label="Mobile number" className="col-span-2">
            <input
              className="field"
              name="phone"
              type="tel"
              autoComplete="tel"
              pattern="(\+?60|0)[0-9 \-]{8,12}"
              title="A Malaysian number, such as 012-345 6789"
              required
            />
          </Field>
          <Field label="Address" className="col-span-2">
            <input className="field" name="address" autoComplete="street-address" required />
          </Field>
          <Field label="Postcode">
            <input
              className="field tabular-nums"
              name="postcode"
              inputMode="numeric"
              autoComplete="postal-code"
              pattern="[0-9]{5}"
              title="Five digits"
              required
            />
          </Field>
          <Field label="Town or city">
            <input className="field" name="city" autoComplete="address-level2" required />
          </Field>
          <Field label="State" className="col-span-2">
            <select
              className="field"
              name="state"
              autoComplete="address-level1"
              value={state}
              onChange={(e) => setState(e.target.value)}
              required
            >
              <option value="">Choose a state</option>
              {REGIONS.map((region) => (
                <optgroup key={region.name} label={region.name}>
                  {region.states.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </Field>
        </div>

        <fieldset className="mt-7">
          <legend className="font-serif text-xl font-medium">Payment</legend>
          <div className="mt-3 divide-y divide-gold/30 border-y border-gold/30">
            {["FPX online banking", "Credit or debit card"].map((method, i) => (
              <label key={method} className="flex min-h-12 cursor-pointer items-center gap-3 text-sm">
                <input type="radio" name="payment" value={method} defaultChecked={i === 0} className="size-4 accent-forest" />
                {method}
              </label>
            ))}
          </div>
        </fieldset>

        {madeToOrder.length > 0 && (
          <div className="mt-6 text-sm leading-relaxed text-taupe">
            <p>Weaving time for your made-to-order pieces:</p>
            <ul>
              {madeToOrder.map((l) => (
                <li key={l.key}>
                  {l.product.name}: {l.product.leadTime}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <footer className="border-t border-gold/40 px-6 py-5">
        <dl className="grid grid-cols-[1fr_auto] gap-y-1.5 text-sm tabular-nums">
          <dt>Subtotal</dt>
          <dd className="text-right">{formatRM(subtotal)}</dd>
          <dt>Insured courier</dt>
          <dd className="text-right">{fee === null ? "Choose a state" : fee === 0 ? "Complimentary" : formatRM(fee)}</dd>
          <dt className="text-base font-medium">Total</dt>
          <dd className="text-right text-base font-medium">{formatRM(subtotal + (fee ?? 0))}</dd>
        </dl>
        <button type="submit" className="btn btn-primary mt-4 w-full">
          Place order
        </button>
        <p className="mt-3 text-center text-xs text-taupe">Preview checkout: no payment will be taken.</p>
      </footer>
    </form>
  );
}
