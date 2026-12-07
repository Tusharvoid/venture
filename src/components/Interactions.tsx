"use client";

import { useEffect, useRef } from "react";

/* Desktop-only layer: cursor ring with "View" label on [data-cursor] items, magnetic buttons. */
export function Interactions() {
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    const el = ring.current;
    const lab = label.current;
    if (!el || !lab) return;
    document.documentElement.classList.add("has-cursor");

    let x = -100, y = -100, cx = -100, cy = -100, raf = 0;
    let mag: HTMLElement | null = null;

    const loop = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    loop();

    const reset = () => {
      if (mag) {
        mag.style.removeProperty("--mx");
        mag.style.removeProperty("--my");
        mag = null;
      }
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const target = e.target as HTMLElement | null;
      const view = target?.closest<HTMLElement>("[data-cursor]");
      el.classList.toggle("is-view", !!view);
      lab.textContent = view?.dataset.cursor ?? "";
      el.classList.toggle("is-link", !view && !!target?.closest("a, button, input, select, textarea, label"));
      const b = target?.closest<HTMLElement>(".b");
      if (b !== mag) reset();
      if (b) {
        const r = b.getBoundingClientRect();
        b.style.setProperty("--mx", `${(e.clientX - (r.left + r.width / 2)) * 0.18}px`);
        b.style.setProperty("--my", `${(e.clientY - (r.top + r.height / 2)) * 0.28}px`);
        mag = b;
      }
    };
    const onLeave = () => {
      reset();
      el.classList.remove("is-view", "is-link");
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div className="cursor-ring" ref={ring} aria-hidden="true">
      <span ref={label} />
    </div>
  );
}