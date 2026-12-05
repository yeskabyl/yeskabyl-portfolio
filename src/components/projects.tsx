import { ArrowUpRight, CircleCheck, CircleDashed } from "lucide-react";
import { featuredProject as project, links } from "@/lib/content";
import { GitHubIcon } from "./icons";
import { RagPipeline } from "./rag-pipeline";
import { Reveal } from "./reveal";
import { Accent, Section } from "./section";
import { SpotlightCard } from "./spotlight-card";

export function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      label="Projects"
      title={
        <>
          AI that answers from <Accent>sources</Accent>, not from guesses.
        </>
      }
      intro="My featured project: a retrieval-augmented assistant for the questions students actually ask."
    >
      <Reveal>
        <SpotlightCard className="overflow-hidden rounded-3xl border border-line bg-surface">
          <article aria-labelledby="project-rag-title">
            <div className="grid gap-8 p-6 sm:p-10 md:grid-cols-[minmax(0,1fr)_auto]">
              <div className="min-w-0">
                <p className="eyebrow">Featured project</p>
                <h3 id="project-rag-title" className="mt-3 text-2xl font-medium tracking-tight text-fg sm:text-3xl">
                  {project.name}
                </h3>
                <p className="mt-2 text-lg text-fg/80">{project.tagline}</p>
                <p className="mt-5 max-w-2xl text-pretty leading-relaxed text-muted">{project.description}</p>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                  {project.tech.map((t) => (
                    <li key={t} className="chip font-mono text-xs">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:pt-1">
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-icon group"
                  aria-label={`${project.name} source code on GitHub (opens in a new tab)`}
                >
                  <GitHubIcon className="size-4" />
                  <span className="text-sm">Source</span>
                  <ArrowUpRight
                    className="size-3.5 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <div className="bg-dots border-y border-line px-6 py-8 sm:px-10 sm:py-10">
              <RagPipeline stages={project.pipeline} />
            </div>

            <div className="grid md:grid-cols-2">
              <div className="p-6 sm:p-10">
                <h4 className="flex items-center gap-2 text-sm font-medium text-fg">
                  <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  Implemented
                </h4>
                <ul className="mt-5 space-y-3.5">
                  {project.implemented.map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] leading-snug text-fg/85">
                      <CircleCheck className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-line p-6 sm:p-10 md:border-l md:border-t-0">
                <h4 className="flex items-center gap-2 text-sm font-medium text-fg">
                  <span className="size-1.5 rounded-full border border-subtle" aria-hidden="true" />
                  Planned
                  <span className="ml-1 rounded-full border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-subtle">
                    Not shipped yet
                  </span>
                </h4>
                <ul className="mt-5 space-y-3.5">
                  {project.planned.map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] leading-snug text-muted">
                      <CircleDashed className="mt-0.5 size-4 shrink-0 text-subtle" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </SpotlightCard>
      </Reveal>

      <Reveal delay={0.1}>
        <p className="mt-8 text-sm text-muted">
          Smaller experiments and work in progress live on{" "}
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="link">
            GitHub
          </a>
          .
        </p>
      </Reveal>
    </Section>
  );
}
