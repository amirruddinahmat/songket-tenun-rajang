"use client";

import { useLenis } from "lenis/react";
import { useRef, type ReactNode } from "react";

/**
 * Lets a full-bleed photograph glide 10% slower than the page. It hangs a little below its band because it is
 * pulled up while the band is still entering; any gap above is already off screen. The parent must clip its overflow.
 */
export function HeroDrift({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  // Lenis reports every scroll, touch included, in the frame it happens, so the photograph never runs a frame late
  useLenis(() => {
    const el = ref.current;
    const band = el?.parentElement?.getBoundingClientRect();
    if (!el || !band || band.bottom < 0 || band.top > window.innerHeight) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.style.transform = `translate3d(0, ${(band.top * -0.1).toFixed(1)}px, 0)`;
  });

  return (
    <div ref={ref} className="absolute inset-x-0 top-0 -bottom-[4svh] will-change-transform">
      {children}
    </div>
  );
}
