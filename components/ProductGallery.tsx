"use client";

import Link from "next/link";
import { useRef, useState, type PointerEvent } from "react";
import type { Attire } from "@/hooks/useAttire";
import { VIEWS, type Product, type ThreadOption } from "@/data/products";
import { LookToggle, PairingPalette } from "./AttireStudio";
import { ProductImage } from "./ProductImage";

interface Props {
  product: Product;
  thread?: ThreadOption;
  index: number;
  onIndexChange: (index: number) => void;
  /** Adds the look toggle to the worn view and the pairing palette beneath the picture */
  attire?: Attire;
  /** Makes the picture a link (product cards) and draws the other views only once needed */
  href?: string;
  sizes?: string;
  /** Sets the frame's height or aspect ratio */
  className?: string;
}

const LAST = VIEWS.length - 1;
const wrap = (i: number) => (i < 0 ? LAST : i > LAST ? 0 : i);

/**
 * Three views on a sliding track: arrows, touch swipe, and hairline progress.
 * The frame must be overflow-clip, not hidden: a hidden box can still be scrolled by focus,
 * which would slide the wrong view into place.
 */
export function ProductGallery({ product, thread, index, onIndexChange, attire, href, sizes, className = "" }: Props) {
  const [ready, setReady] = useState(!href);
  const [drag, setDrag] = useState<number | null>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);

  const onPointerDown = (e: PointerEvent) => {
    setReady(true);
    swiped.current = false;
    if (e.pointerType === "mouse" || !e.isPrimary) return;
    if ((e.target as Element).closest("button, label, input")) return;
    start.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerMove = (e: PointerEvent) => {
    if (!start.current) return;
    const dx = e.clientX - start.current.x;
    if (!swiped.current) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - start.current.y)) return;
      swiped.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    // a soft stop at either end
    const atEdge = (index === 0 && dx > 0) || (index === LAST && dx < 0);
    setDrag(atEdge ? dx * 0.25 : dx);
  };
  const onPointerEnd = (e: PointerEvent) => {
    if (start.current && swiped.current && e.type === "pointerup") {
      const dx = e.clientX - start.current.x;
      const next = index + (dx < 0 ? 1 : -1);
      if (Math.abs(dx) > 45 && next >= 0 && next <= LAST) onIndexChange(next);
    }
    start.current = null;
    setDrag(null);
  };

  const track = (
    <div
      className={`flex size-full ${drag === null ? "transition-transform duration-500 ease-atelier" : ""}`}
      style={{ transform: `translate3d(calc(${-index * 100}% + ${drag ?? 0}px), 0, 0)` }}
    >
      {VIEWS.map((view, i) => (
        <div
          key={view.id}
          inert={i !== index}
          // neighbours fade as they slide, but stay visible under a finger mid-swipe
          className={`relative size-full shrink-0 overflow-clip transition-opacity duration-500 ease-atelier ${
            i === index || drag !== null ? "" : "opacity-0"
          }`}
        >
          {(ready || i === index) && (
            <>
              <ProductImage
                product={product}
                view={view.id}
                thread={thread}
                look={attire?.look}
                tag
                sizes={sizes}
                className="transition-transform duration-800 ease-atelier group-hover/frame:scale-[1.03]"
              />
              {attire && view.id === "worn" && <LookToggle product={product} attire={attire} />}
            </>
          )}
        </div>
      ))}
    </div>
  );

  const arrow = (step: 1 | -1) => (
    <button
      type="button"
      aria-label={`${step < 0 ? "Previous" : "Next"} view of ${product.name}`}
      onClick={() => {
        setReady(true);
        onIndexChange(wrap(index + step));
      }}
      className={`group/arrow absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center transition-opacity duration-200 ease-atelier ${
        step < 0 ? "left-1.5" : "right-1.5"
      } ${
        href
          ? "[@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-focus-within/frame:opacity-100 [@media(hover:hover)]:group-hover/frame:opacity-100"
          : "[@media(hover:none)]:hidden"
      }`}
    >
      <span
        aria-hidden="true"
        className="grid size-9 place-items-center bg-silk/90 text-ink transition-[background-color,scale] duration-200 ease-atelier group-hover/arrow:bg-silk group-active/arrow:scale-95"
      >
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <path d={step < 0 ? "m14.5 5-7 7 7 7" : "m9.5 5 7 7-7 7"} />
      </svg>
      </span>
    </button>
  );

  return (
    <div role="group" aria-roledescription="carousel" aria-label={`Views of ${product.name}`}>
      <div
        className={`group/frame relative touch-pan-y overflow-clip bg-linen select-none ${className}`}
        onPointerEnter={() => setReady(true)}
        onFocus={() => setReady(true)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onClickCapture={(e) => {
          // a swipe that ends over the link is not a click
          if (swiped.current) e.preventDefault();
          swiped.current = false;
        }}
      >
        {href ? (
          <Link href={href} tabIndex={-1} aria-hidden="true" draggable={false} className="block size-full">
            {track}
          </Link>
        ) : (
          track
        )}
        {arrow(-1)}
        {arrow(1)}
      </div>

      {href ? (
        <div aria-hidden="true" className="mt-2 flex gap-1.5">
          {VIEWS.map((v, i) => (
            <span
              key={v.id}
              className={`h-px flex-1 transition-colors duration-300 ease-atelier ${i === index ? "bg-forest" : "bg-gold/35"}`}
            />
          ))}
        </div>
      ) : (
        <div className="mt-3 flex gap-3">
          {VIEWS.map((v, i) => (
            <button
              key={v.id}
              type="button"
              aria-pressed={i === index}
              onClick={() => onIndexChange(i)}
              className="min-h-11 flex-1 border-t border-gold/35 pt-2 text-left text-xs text-taupe transition-colors duration-200 ease-atelier hover:text-ink aria-pressed:border-forest aria-pressed:text-ink"
            >
              {v.label}
            </button>
          ))}
        </div>
      )}
      {attire && <PairingPalette product={product} attire={attire} />}
      <p aria-live="polite" className="sr-only">
        {ready && `View ${index + 1} of ${VIEWS.length}: ${VIEWS[index].label}`}
      </p>
    </div>
  );
}
