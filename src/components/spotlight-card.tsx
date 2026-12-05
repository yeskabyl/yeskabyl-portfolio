"use client";

import { useRef, type ReactNode } from "react";

/**
 * A surface with a soft light that follows the pointer.
 * Updates CSS variables directly (no React re-render per mouse move).
 */
export function SpotlightCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  }

  return (
    <div ref={ref} onPointerMove={handleMove} className={`spotlight group/spot relative ${className}`}>
      {children}
    </div>
  );
}
