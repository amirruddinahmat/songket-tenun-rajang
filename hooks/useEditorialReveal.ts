"use client";

import { useEffect, useRef } from "react";

let observer: IntersectionObserver | null = null;

function getObserver() {
  return (observer ??= new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute("data-reveal", "shown");
        observer?.unobserve(target);
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  ));
}

/**
 * Fades an element up once, when it first scrolls into view (styles: [data-reveal] in globals.css).
 * Content is visible in the server HTML and is only hidden here if it is still below the fold,
 * so nothing flashes and nothing depends on JavaScript to be read.
 */
export function useEditorialReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.setAttribute("data-reveal", "pending");
    getObserver().observe(el);
    return () => {
      observer?.unobserve(el);
      el.removeAttribute("data-reveal");
    };
  }, []);

  return ref;
}
