"use client";

import type { ReactNode } from "react";
import { useEditorialReveal } from "@/hooks/useEditorialReveal";

/** Wraps server-rendered content in the editorial fade-up. `delay` (ms) staggers neighbours. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useEditorialReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={className} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}
