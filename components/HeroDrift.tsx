"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Lets the hero cloth lag slightly behind the page as it scrolls away. It starts once the hero reaches the top
 * of the window, so the gap it leaves above is always off screen. The parent must clip its overflow.
 */
export function HeroDrift({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  // same frame as Lenis, otherwise the cloth runs one frame late
  useLenis(() => ScrollTrigger.update());

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(ref.current, {
        yPercent: 10,
        ease: "none",
        scrollTrigger: { trigger: ref.current?.parentElement, start: "top top", end: "bottom top", scrub: true },
      });
    });
  });

  return (
    <div ref={ref} className="absolute inset-0">
      {children}
    </div>
  );
}