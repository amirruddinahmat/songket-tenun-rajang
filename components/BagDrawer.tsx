"use client";

import Link from "next/link";
import { useState } from "react";
import { useBag } from "@/context/BagContext";
import { FREE_SHIPPING_THRESHOLD } from "@/data/shipping";
import { formatRM } from "@/lib/format";
import { CheckoutForm } from "./CheckoutForm";
import { ProductImage } from "./ProductImage";
import { QuantityStepper } from "./ProductOptions";
import { CloseButton, Sheet } from "./Sheet";

type Step = "bag" | "checkout" | "done";
const TITLES: Record<Step, string> = { bag: "Your bag", checkout: "Checkout", done: "Thank you" };

export function BagDrawer() {
  const { isOpen, closeBag } = useBag();
  return (
    <Sheet open={isOpen} onClose={closeBag} label="Shopping bag" side="right">
      <BagContents />
    </Sheet>
  );
}

/** Mounted only while the drawer is open, so it always reopens on the bag step. */
function BagContents() {
  const { lines, count, closeBag, clearBag } = useBag();
  const [step, setStep] = useState<Step>("bag");

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between border-b border-gold/30 px-6 py-3">
        <h2 className="text-2xl">
          {TITLES[step]}
          {step === "bag" && count > 0 && <span className="ml-2 font-sans text-sm text-taupe tabular-nums">({count})</span>}
        </h2>
        <CloseButton onClick={closeBag} label="Close bag" />
      </header>

      {step === "done" ? (
        <div role="status" className="px-6 py-10">
          <p className="font-serif text-3xl leading-tight">Your order request is complete.</p>
          <p className="mt-4 text-sm leading-relaxed text-taupe">
            This is a preview checkout. No payment has been taken and no order has been sent to the workshop.
          </p>
          <button type="button" className="btn btn-primary mt-8 w-full" onClick={closeBag}>
            Continue browsing
          </button>
        </div>
      ) : lines.length === 0 ? (
        <div className="px-6 py-10">
          <p className="font-serif text-3xl leading-tight">Your bag is empty.</p>
          <p className="mt-3 text-sm leading-relaxed text-taupe">Pieces you add will stay here between visits.</p>
          <Link href="/shop" className="btn btn-primary mt-8 w-full" onClick={closeBag}>
            Explore the Collection
          </Link>
        </div>
      ) : step === "checkout" ? (
        <CheckoutForm
          onBack={() => setStep("bag")}
          onComplete={() => {
            setStep("done");
            clearBag();
          }}
        />
      ) : (
        <Lines onCheckout={() => setStep("checkout")} />
      )}
    </div>
  );
}

function ShippingProgress({ subtotal }: { subtotal: number }) {
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
  return (
    <div className="bg-linen px-6 py-4">
      <p id="shipping-progress" className="text-sm tabular-nums">
        {remaining > 0
          ? `${formatRM(remaining)} away from complimentary insured courier`
          : "Your order qualifies for complimentary insured courier"}
      </p>
      <div
        role="progressbar"
        aria-labelledby="shipping-progress"
        aria-valuemin={0}
        aria-valuemax={FREE_SHIPPING_THRESHOLD}
        aria-valuenow={Math.min(subtotal, FREE_SHIPPING_THRESHOLD)}
        className="mt-3 h-0.5 bg-gold/30"
      >
        <div
          className="h-full origin-left bg-forest transition-transform duration-500 ease-atelier"
          style={{ transform: `scaleX(${Math.min(1, subtotal / FREE_SHIPPING_THRESHOLD)})` }}
        />
      </div>
    </div>
  );
}

function Lines({ onCheckout }: { onCheckout: () => void }) {
  const { lines, subtotal, setQuantity, removeItem, closeBag } = useBag();
  return (
    <>
      <ShippingProgress subtotal={subtotal} />
      <ul className="flex-1 divide-y divide-gold/30 overflow-y-auto px-6">
        {lines.map(({ key, product, thread, quantity }) => (
          <li key={key} className="flex gap-4 py-5">
            <div className="relative h-28 w-22 shrink-0 overflow-hidden bg-linen">
              <ProductImage product={product} view="drape" thread={thread} sizes="6rem" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-lg leading-tight">
                <Link href={`/products/${product.slug}`} onClick={closeBag}>
                  {product.name}
                </Link>
              </h3>
              <p className="mt-1 text-xs text-taupe">
                {thread.name}, {product.availability.toLowerCase()}
              </p>
              <div className="mt-3 flex items-center justify-between gap-2">
                <QuantityStepper
                  value={quantity}
                  onChange={(q) => setQuantity(key, q)}
                  label={`Quantity of ${product.name}`}
                />
                <p className="text-sm font-medium whitespace-nowrap tabular-nums">{formatRM(product.price * quantity)}</p>
              </div>
              <button
                type="button"
                className="link mt-1 min-h-9 text-xs text-taupe"
                aria-label={`Remove ${product.name}, ${thread.name}`}
                onClick={() => removeItem(key)}
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
      <footer className="border-t border-gold/30 px-6 py-5">
        <p className="flex justify-between font-medium">
          <span>Subtotal</span>
          <span className="tabular-nums">{formatRM(subtotal)}</span>
        </p>
        <button type="button" className="btn btn-primary mt-4 w-full" onClick={onCheckout}>
          Checkout
        </button>
      </footer>
    </>
  );
}
