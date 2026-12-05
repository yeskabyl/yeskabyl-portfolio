"use client";

import { m } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

/** Two-line headline where each line rises out of a clipping mask. */
export function HeroHeadline({ lead, accent }: { lead: string; accent: string }) {
  return (
    <h1 className="mt-8 max-w-5xl text-[clamp(2.6rem,8.2vw,6.5rem)] font-medium leading-[0.98] tracking-[-0.045em] text-fg">
      <span className="block overflow-hidden pb-[0.06em]">
        <m.span
          data-reveal=""
          className="block"
          initial={{ y: "105%" }}
          animate={{ y: 0 }}
          transition={{ duration: 1, ease, delay: 0.1 }}
        >
          {lead}
        </m.span>
      </span>
      <span className="block overflow-hidden pb-[0.14em]">
        <m.span
          data-reveal=""
          className="text-gradient block font-serif font-normal italic tracking-[-0.025em]"
          initial={{ y: "105%" }}
          animate={{ y: 0 }}
          transition={{ duration: 1, ease, delay: 0.2 }}
        >
          {accent}
        </m.span>
      </span>
    </h1>
  );
}
