import { ArrowDown, ArrowUpRight } from "lucide-react";
import { experience, education, links, profile } from "@/lib/content";
import { HeroHeadline } from "./hero-headline";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { LocalTime } from "./local-time";
import { Reveal } from "./reveal";

export function Hero() {
  const job = experience[0];

  return (
    <section id="top" aria-label="Introduction" className="relative">
      <div className="mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-5 pb-16 pt-32 sm:px-8 sm:pt-36">
        <Reveal>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.03] py-1.5 pl-3 pr-4 text-[13px] text-muted backdrop-blur">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-50 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            {profile.status}
          </p>
        </Reveal>

        <HeroHeadline lead={profile.headline.lead} accent={profile.headline.accent} />

        <Reveal delay={0.35}>
          <p className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-muted sm:text-xl sm:leading-relaxed">
            {profile.intro}
          </p>
        </Reveal>

        <Reveal delay={0.45}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary group">
              View Projects
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
            <a href="#about" className="btn-ghost">
              About Me
            </a>
            <span aria-hidden="true" className="mx-1 hidden h-6 w-px bg-line-strong sm:block" />
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-icon group"
              aria-label="GitHub (opens in a new tab)"
            >
              <GitHubIcon className="size-4" />
              <span className="text-sm">GitHub</span>
              <ArrowUpRight className="size-3.5 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" aria-hidden="true" />
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-icon group"
              aria-label="LinkedIn (opens in a new tab)"
            >
              <LinkedInIcon className="size-4" />
              <span className="text-sm">LinkedIn</span>
              <ArrowUpRight className="size-3.5 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.6}>
          <dl className="mt-20 grid gap-6 border-t border-line pt-6 text-sm sm:grid-cols-3 sm:gap-8">
            <div>
              <dt className="eyebrow">Based in</dt>
              <dd className="mt-2 text-fg/90">
                {profile.city}, {profile.location}
                <span className="ml-2 font-mono text-xs text-subtle">
                  <LocalTime /> UTC+5
                </span>
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Studying</dt>
              <dd className="mt-2 text-fg/90">
                Software Engineering · {education.school}
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Working</dt>
              <dd className="mt-2 text-fg/90">
                {job.role} · {job.company}
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
