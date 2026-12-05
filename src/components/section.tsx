import type { ReactNode } from "react";
import { Reveal } from "./reveal";

type SectionProps = {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
};

/**
 * Editorial section shell: a sticky numbered label on the left,
 * heading and content on the right. Collapses to one column below `lg`.
 */
export function Section({ id, index, label, title, intro, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-8 border-t border-line pt-10 lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-16 lg:pt-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">
              <span className="text-accent">{index}</span>
              <span aria-hidden="true" className="mx-2 text-line-strong">
                /
              </span>
              {label}
            </p>
          </div>

          <div className="min-w-0">
            <Reveal>
              <h2
                id={`${id}-title`}
                className="max-w-3xl text-balance text-3xl font-medium tracking-[-0.03em] text-fg sm:text-[2.6rem] sm:leading-[1.1]"
              >
                {title}
              </h2>
            </Reveal>
            {intro ? (
              <Reveal delay={0.06}>
                <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
                  {intro}
                </p>
              </Reveal>
            ) : null}
            <div className="mt-12">{children}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Serif italic accent for headings. */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="font-serif font-normal italic tracking-[-0.01em] text-accent-soft">{children}</span>;
}
