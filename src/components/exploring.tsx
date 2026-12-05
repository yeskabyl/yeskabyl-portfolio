import { Sparkles } from "lucide-react";
import { exploring } from "@/lib/content";
import { Reveal } from "./reveal";
import { Accent, Section } from "./section";
import { SpotlightCard } from "./spotlight-card";

export function Exploring() {
  return (
    <Section
      id="exploring"
      index="05"
      label="Currently Exploring"
      title={
        <>
          What&apos;s <Accent>next</Accent>.
        </>
      }
      intro={exploring.lead}
    >
      <Reveal>
        <SpotlightCard className="gradient-border overflow-hidden rounded-2xl bg-surface">
          <div className="relative p-6 sm:p-8">
            <div className="flex items-center gap-2 text-accent">
              <Sparkles className="size-4" aria-hidden="true" />
              <p className="font-mono text-[11px] uppercase tracking-[0.16em]">Primary focus</p>
            </div>
            <h3 className="mt-4 text-2xl font-medium tracking-tight text-fg sm:text-3xl">{exploring.focus.title}</h3>
            <p className="mt-3 max-w-2xl text-pretty leading-relaxed text-muted">{exploring.focus.text}</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tools">
              {exploring.focus.tools.map((tool) => (
                <li key={tool} className="chip chip-accent">
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </SpotlightCard>
      </Reveal>

      <div className="mt-12 grid gap-12 sm:grid-cols-2 sm:gap-10">
        {exploring.groups.map((group, g) => (
          <Reveal key={group.title} delay={0.06 * g}>
            <h3 className="eyebrow">{group.title}</h3>
            <ul className="mt-4 divide-y divide-line border-t border-line">
              {group.items.map((item, i) => (
                <li key={item} className="group flex items-baseline gap-4 py-3.5">
                  <span className="font-mono text-[11px] text-subtle transition-colors group-hover:text-accent">
                    {String(g * group.items.length + i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[15px] text-fg/85 transition-transform duration-300 group-hover:translate-x-1">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <p className="mt-14 max-w-3xl text-pretty font-serif text-2xl leading-snug text-fg/90 sm:text-[1.75rem]">
          {exploring.approach}
        </p>
      </Reveal>
    </Section>
  );
}
