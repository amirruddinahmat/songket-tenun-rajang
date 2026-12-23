"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

/**
 * Eases mouse-wheel scrolling of the page. Touch and keyboard scrolling stay native, dialogs scroll
 * natively, and Lenis turns its own smoothing off for prefers-reduced-motion.
 */
export function SmoothScroll() {
  return (
    <ReactLenis
      root
      options={{
        prevent: (node) => node.nodeName === "DIALOG",
        // without these two, a link clicked while the page is still gliding is pulled back to where the glide was going
        anchors: { immediate: true },
        stopInertiaOnNavigate: true,
      }}
    />
  );
}
