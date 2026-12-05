"use client";

import { AnimatePresence, m, useInView, useReducedMotion } from "framer-motion";
import {
  Binary,
  Database,
  FileText,
  MessageSquareQuote,
  Pause,
  Play,
  ScanSearch,
  type LucideIcon,
} from "lucide-react";
import { Fragment, useEffect, useRef, useState } from "react";
import type { PipelineStage } from "@/lib/content";

const stageIcons: Record<string, LucideIcon> = {
  documents: FileText,
  embeddings: Binary,
  qdrant: Database,
  retrieval: ScanSearch,
  answer: MessageSquareQuote,
};

const STEP_MS = 3200;

/**
 * Interactive diagram of the RAG pipeline.
 * Auto-advances while visible (pausable, off for reduced motion);
 * clicking, hovering or focusing a stage takes manual control.
 */
export function RagPipeline({ stages }: { stages: readonly PipelineStage[] }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { margin: "-15% 0px -15% 0px" });
  const reduceMotion = useReducedMotion();
  const autoplay = playing && inView && !reduceMotion;

  useEffect(() => {
    if (!autoplay) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % stages.length), STEP_MS);
    return () => window.clearInterval(id);
  }, [autoplay, stages.length, active]);

  function select(index: number) {
    setPlaying(false);
    setActive(index);
  }

  const current = stages[active];

  return (
    <div ref={containerRef}>
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="eyebrow">How it works</p>
        {!reduceMotion ? (
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-subtle transition-colors hover:border-line-strong hover:text-fg"
            aria-label={playing ? "Pause the walkthrough" : "Play the walkthrough"}
          >
            {playing ? <Pause className="size-3" aria-hidden="true" /> : <Play className="size-3" aria-hidden="true" />}
            {playing ? "Pause" : "Play"}
          </button>
        ) : null}
      </div>

      <ol className="flex flex-col md:flex-row md:items-stretch" aria-label="RAG pipeline stages">
        {stages.map((stage, i) => {
          const Icon = stageIcons[stage.id] ?? FileText;
          const isActive = i === active;
          const isDone = i < active;
          return (
            <Fragment key={stage.id}>
              <li className="md:min-w-0 md:flex-1">
                <button
                  type="button"
                  onClick={() => select(i)}
                  onFocus={() => select(i)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && select(i)}
                  aria-pressed={isActive}
                  aria-controls="rag-stage-detail"
                  className={`relative flex h-full w-full items-center gap-4 rounded-xl border px-4 py-3.5 text-left transition-all duration-500 md:flex-col md:items-start md:gap-3 md:px-3.5 md:py-4 ${
                    isActive
                      ? "border-accent/45 bg-accent/[0.08] shadow-[0_0_0_1px_rgb(165_148_255/0.08),0_10px_40px_-12px_rgb(139_116_255/0.45)]"
                      : "border-line bg-bg/40 hover:border-line-strong"
                  }`}
                >
                  <span
                    className={`grid size-9 shrink-0 place-items-center rounded-lg border transition-colors duration-500 ${
                      isActive
                        ? "border-accent/40 bg-accent/15 text-accent"
                        : isDone
                          ? "border-line-strong bg-elevated text-fg/80"
                          : "border-line bg-elevated text-subtle"
                    }`}
                  >
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] tracking-[0.16em] text-subtle">0{i + 1}</span>
                    <span className={`block text-sm font-medium transition-colors ${isActive ? "text-fg" : "text-fg/75"}`}>
                      {stage.label}
                    </span>
                    <span className="block text-xs leading-snug text-subtle">{stage.caption}</span>
                  </span>
                </button>
              </li>

              {i < stages.length - 1 ? (
                <li aria-hidden="true" className="relative mx-auto h-6 w-px md:mx-0 md:my-auto md:h-px md:w-6 md:shrink-0 lg:w-8">
                  <span className="absolute inset-0 bg-line-strong" />
                  <span
                    className={`absolute inset-0 origin-top bg-gradient-to-b from-accent to-accent-blue transition-transform duration-700 md:origin-left md:bg-gradient-to-r ${
                      i < active ? "scale-100" : "scale-y-0 md:scale-x-0 md:scale-y-100"
                    }`}
                  />
                  {i === active - 1 ? <span key={active} className="pipeline-packet" /> : null}
                </li>
              ) : null}
            </Fragment>
          );
        })}
      </ol>

      <div
        id="rag-stage-detail"
        aria-live={playing ? "off" : "polite"}
        className="relative mt-5 min-h-[124px] overflow-hidden rounded-xl border border-line bg-bg/50 p-5 sm:min-h-[104px]"
      >
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              Step 0{active + 1} · {current.label}
            </p>
            <p className="mt-2 max-w-2xl text-pretty text-[15px] leading-relaxed text-fg/85">{current.detail}</p>
          </m.div>
        </AnimatePresence>

        {autoplay ? (
          <span
            key={`progress-${active}`}
            aria-hidden="true"
            className="pipeline-progress absolute inset-x-0 bottom-0 h-px origin-left bg-accent/60"
            style={{ animationDuration: `${STEP_MS}ms` }}
          />
        ) : null}
      </div>
    </div>
  );
}
