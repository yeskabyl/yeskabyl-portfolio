import { about } from "@/lib/content";
import { Reveal } from "./reveal";
import { Accent, Section } from "./section";

export function About() {
  const [first, ...rest] = about.paragraphs;

  return (
    <Section
      id="about"
      index="01"
      label="About"
      title={
        <>
          I learn software by <Accent>building</Accent> it.
        </>
      }
    >
      <div className="max-w-3xl space-y-6">
        <Reveal>
          <p className="text-pretty text-xl leading-relaxed text-fg/90 sm:text-[1.375rem] sm:leading-relaxed">{first}</p>
        </Reveal>
        {rest.map((p, i) => (
          <Reveal key={p} delay={0.05 * (i + 1)}>
            <p className="text-pretty text-base leading-relaxed text-muted sm:text-lg">{p}</p>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <figure className="mt-14 max-w-3xl border-l border-accent/50 pl-6 sm:pl-8">
          <figcaption className="eyebrow">{about.beliefTitle}</figcaption>
          <blockquote className="mt-4 text-pretty font-serif text-2xl leading-snug text-fg/90 sm:text-[1.75rem]">
            {about.belief}
          </blockquote>
        </figure>
      </Reveal>

      <ol className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
        {about.principles.map((p, i) => (
          <li key={p.title} className="bg-bg">
            <Reveal delay={0.06 * i} className="h-full p-6 transition-colors duration-300 hover:bg-surface">
              <span className="font-mono text-xs text-accent">0{i + 1}</span>
              <h3 className="mt-3 font-medium text-fg">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
