import { GraduationCap, MapPin } from "lucide-react";
import { education, experience } from "@/lib/content";
import { Reveal } from "./reveal";
import { Accent, Section } from "./section";

export function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      label="Experience"
      title={
        <>
          Shipping for real users, <Accent>while still studying.</Accent>
        </>
      }
    >
      <div className="space-y-6">
        {experience.map((job) => (
          <Reveal key={job.company}>
            <article className="group relative overflow-hidden rounded-2xl border border-line bg-surface/70 transition-colors duration-500 hover:border-line-strong">
              <div className="grid md:grid-cols-[minmax(0,1fr)_220px]">
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <h3 className="text-xl font-medium tracking-tight text-fg sm:text-2xl">{job.company}</h3>
                    {job.current ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-2.5 py-0.5 text-xs text-emerald-300">
                        <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                        Current
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1.5 text-fg/80">{job.role}</p>
                  <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-subtle">
                    <span>{job.period}</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="size-3" aria-hidden="true" />
                      {job.location}
                    </span>
                  </p>

                  <p className="mt-6 max-w-2xl text-pretty leading-relaxed text-muted">{job.summary}</p>

                  <ul className="mt-6 space-y-3">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-3 text-[15px] leading-relaxed text-fg/85">
                        <span className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative flex flex-col justify-end border-t border-line p-6 sm:p-8 md:border-l md:border-t-0">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(120%_80%_at_100%_100%,rgb(139_116_255/0.12),transparent_60%)] opacity-60 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <p className="relative font-serif text-5xl italic tracking-tight text-fg sm:text-6xl">
                    {job.highlight.value}
                  </p>
                  <p className="relative mt-2 text-sm leading-snug text-muted">{job.highlight.label}</p>
                </div>
              </div>
            </article>
          </Reveal>
        ))}

        <Reveal delay={0.08}>
          <article className="flex flex-col gap-4 rounded-2xl border border-line p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-start gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-elevated text-muted">
                <GraduationCap className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="eyebrow">Education</p>
                <h3 className="mt-1.5 font-medium text-fg">{education.school}</h3>
                <p className="text-sm text-muted">{education.degree}</p>
              </div>
            </div>
            <div className="font-mono text-xs text-subtle sm:text-right">
              <p>{education.period}</p>
              <p className="mt-1 text-muted">{education.note}</p>
            </div>
          </article>
        </Reveal>
      </div>
    </Section>
  );
}
