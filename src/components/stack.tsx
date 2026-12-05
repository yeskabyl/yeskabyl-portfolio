import { stack } from "@/lib/content";
import { Reveal } from "./reveal";
import { Accent, Section } from "./section";

const highlighted = new Set(["AI & Machine Learning", "AI Development Tools"]);

export function Stack() {
  return (
    <Section
      id="stack"
      index="04"
      label="Tech Stack"
      title={
        <>
          Tools I&apos;ve <Accent>actually used</Accent>.
        </>
      }
      intro="Grouped by what they're for. No skill bars — the projects are the better signal."
    >
      <dl className="divide-y divide-line border-y border-line">
        {stack.map((group, i) => (
          <Reveal key={group.category} delay={0.03 * i}>
            <div className="group grid gap-3 py-6 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-8">
              <dt className="flex items-center gap-2 text-sm text-muted transition-colors group-hover:text-fg">
                {highlighted.has(group.category) ? (
                  <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                ) : null}
                {group.category}
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className={highlighted.has(group.category) ? "chip chip-accent" : "chip"}>
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
