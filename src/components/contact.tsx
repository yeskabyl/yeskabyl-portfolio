import { ArrowUpRight, Mail } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { links } from "@/lib/content";
import { GitHubIcon, LinkedInIcon, TelegramIcon } from "./icons";
import { Reveal } from "./reveal";
import { Accent, Section } from "./section";

type Channel = {
  label: string;
  /** Visible handle; empty string means "not provided yet". */
  value: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  external: boolean;
};

const channels: Channel[] = [
  {
    label: "GitHub",
    value: links.github.replace("https://", ""),
    href: links.github,
    icon: GitHubIcon,
    external: true,
  },
  {
    label: "LinkedIn",
    value: links.linkedin.replace("https://", ""),
    href: links.linkedin,
    icon: LinkedInIcon,
    external: true,
  },
  {
    label: "Email",
    value: links.email,
    href: links.email ? `mailto:${links.email}` : "",
    icon: Mail,
    external: false,
  },
  {
    label: "Telegram",
    value: links.telegram ? `@${links.telegram}` : "",
    href: links.telegram ? `https://t.me/${links.telegram}` : "",
    icon: TelegramIcon,
    external: true,
  },
];

export function Contact() {
  return (
    <Section
      id="contact"
      index="07"
      label="Contact"
      title={
        <>
          Let&apos;s build something <Accent>useful.</Accent>
        </>
      }
      intro="I'm looking for an AI developer internship where I can contribute to a real product, get honest feedback and learn from experienced engineers. If that sounds like your team, I'd love to talk."
    >
      <ul className="border-t border-line">
        {channels.map((channel, i) => {
          const Icon = channel.icon;
          const available = Boolean(channel.value);
          return (
            <li key={channel.label} className="border-b border-line">
              <Reveal delay={0.05 * i}>
                {available ? (
                  <a
                    href={channel.href}
                    {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 py-5 transition-colors sm:gap-6 sm:py-6"
                  >
                    <Icon className="size-5 shrink-0 text-subtle transition-colors group-hover:text-accent" aria-hidden="true" />
                    <span className="w-20 shrink-0 text-sm text-muted sm:w-28">{channel.label}</span>
                    <span className="min-w-0 flex-1 truncate text-lg text-fg/90 transition-transform duration-500 group-hover:translate-x-1 sm:text-2xl">
                      {channel.value}
                    </span>
                    <ArrowUpRight
                      className="size-5 shrink-0 text-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                      aria-hidden="true"
                    />
                    {channel.external ? <span className="sr-only">(opens in a new tab)</span> : null}
                  </a>
                ) : (
                  <div className="flex items-center gap-4 py-5 sm:gap-6 sm:py-6">
                    <Icon className="size-5 shrink-0 text-subtle/60" aria-hidden="true" />
                    <span className="w-20 shrink-0 text-sm text-subtle sm:w-28">{channel.label}</span>
                    <span className="min-w-0 flex-1 text-lg text-subtle sm:text-2xl">To be added</span>
                  </div>
                )}
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
