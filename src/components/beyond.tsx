import { beyond } from "@/lib/content";
import { Reveal } from "./reveal";
import { Accent, Section } from "./section";

export function Beyond() {
  return (
    <Section
      id="beyond"
      index="06"
      label="Beyond Code"
      title={
        <>
          The habits behind <Accent>the work</Accent>.
        </>
      }
    >
      <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
        {beyond.map((item, i) => (
          <li key={item.title}>
            <Reveal delay={0.05 * i} className="group">
              <div className="flex items-center gap-3">
                <span className="h-px w-6 bg-line-strong transition-all duration-500 group-hover:w-10 group-hover:bg-accent" aria-hidden="true" />
                <h3 className="font-medium text-fg">{item.title}</h3>
              </div>
              <p className="mt-3 max-w-md text-pretty leading-relaxed text-muted">{item.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
