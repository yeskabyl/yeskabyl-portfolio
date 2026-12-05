import { ArrowUp } from "lucide-react";
import { profile } from "@/lib/content";

export function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-5 pb-10 pt-6 sm:px-8">
      <div className="flex flex-col gap-6 border-t border-line pt-8 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="text-muted">
            {profile.name} · {profile.city}, {profile.location}
          </p>
          <p>Designed and built with Next.js, Tailwind CSS and Framer Motion, developed alongside Claude Code.</p>
        </div>
        <a href="#top" className="group inline-flex items-center gap-2 self-start rounded-full border border-line px-4 py-2 text-muted transition-colors hover:border-line-strong hover:text-fg sm:self-auto">
          Back to top
          <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
