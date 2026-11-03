"use client";

import { useEffect } from "react";

/**
 * Page-wide pointer effects, attached once via event delegation (no per-card listeners):
 *  - [data-spotlight]     → sets --sx / --sy so a soft light follows the cursor inside the element
 *  - [data-parallax-root] → sets --px / --py (−1…1) so children with .parallax drift by their --depth
 * Only for fine pointers (mouse/trackpad) and users without reduced-motion.
 */
export function InteractionEffects() {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;

    let frame = 0;
    let last: PointerEvent | null = null;
    let activeRoot: HTMLElement | null = null;

    const apply = () => {
      frame = 0;
      const e = last;
      if (!e) return;
      const target = e.target as Element | null;

      const spot = target?.closest<HTMLElement>("[data-spotlight]");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--sx", `${e.clientX - r.left}px`);
        spot.style.setProperty("--sy", `${e.clientY - r.top}px`);
      }

      const root = target?.closest<HTMLElement>("[data-parallax-root]") ?? null;
      if (activeRoot && activeRoot !== root) {
        activeRoot.style.setProperty("--px", "0");
        activeRoot.style.setProperty("--py", "0");
      }
      activeRoot = root;
      if (root) {
        const r = root.getBoundingClientRect();
        const px = ((e.clientX - r.left) / r.width) * 2 - 1;
        const py = ((e.clientY - r.top) / r.height) * 2 - 1;
        root.style.setProperty("--px", px.toFixed(3));
        root.style.setProperty("--py", py.toFixed(3));
      }
    };

    const onMove = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      if (activeRoot) {
        activeRoot.style.setProperty("--px", "0");
        activeRoot.style.setProperty("--py", "0");
        activeRoot = null;
      }
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return null;
}
