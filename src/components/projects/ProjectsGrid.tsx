"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import FilterTabs from "@/components/FilterTabs";
import OutcomeLines from "@/components/OutcomeLines";
import { Reveal } from "@/components/Reveal";
import { GitHub } from "@/components/icons";
import { nudge } from "@/lib/ui";
import type { Project } from "@/data/portfolio";

type Filter = "all" | "ai" | "web";

const FILTERS = [
  ["all", "All"],
  ["ai", "AI & Automation"],
  ["web", "Full-stack"],
] as const;

const covers: Record<Project["type"], string[]> = {
  ai: ["bg-ink text-coral", "bg-coral text-ink", "bg-blush text-ink"],
  web: ["bg-alice text-ink", "bg-paper text-coral-deep", "bg-blush text-ink"],
};

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = projects.filter((p) => filter === "all" || p.type === filter);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-8">
        <Reveal className="flex max-w-[760px] flex-col gap-4">
          <span className="eyebrow">Projects · {shown.length} shown</span>
          <h1 className="h-page">
            Things I’ve <span className="text-coral-text">built.</span>
          </h1>
          <p className="max-w-[600px] text-lg text-slate">
            AI products and automation I lead today, plus the full-stack apps that got me here — from
            bootcamp hackathons to production-style clones.
          </p>
        </Reveal>
        <FilterTabs label="Filter projects" options={FILTERS} value={filter} onChange={setFilter} />
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {shown.length} projects
      </p>

      <motion.ul layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p) => {
            const index = projects.filter((q) => q.type === p.type).indexOf(p);
            const cover = covers[p.type][index % 3];
            return (
              <motion.li
                key={p.name}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex"
              >
                <article className="lift group/card flex w-full flex-col overflow-hidden rounded-[28px] bg-white">
                  <div className={`relative h-[200px] overflow-hidden ${cover}`}>
                    {p.image ? (
                      <>
                        <Image
                          src={p.image}
                          alt={`Screenshot of ${p.name}`}
                          fill
                          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                          className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.04]"
                        />
                        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-ink/55 to-transparent" aria-hidden="true" />
                      </>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-5 left-6 font-display text-[64px] font-bold leading-none tracking-[-0.06em] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:translate-x-1"
                      >
                        {p.mono}
                      </span>
                    )}
                    <div
                      aria-hidden="true"
                      className={`absolute inset-x-6 top-5 flex items-center justify-between font-mono text-xs uppercase ${p.image ? "text-white" : ""}`}
                    >
                      <span className="flex gap-1.5">
                        <span className="size-[9px] rounded-full border-[1.5px] border-current" />
                        <span className="size-[9px] rounded-full border-[1.5px] border-current" />
                        <span className="size-[9px] rounded-full border-[1.5px] border-current" />
                      </span>
                      <span>{p.cat}</span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col gap-3 px-6 pb-7 pt-6">
                    <h2 className="font-display text-[22px] font-semibold leading-[1.15] tracking-[-0.02em]">{p.name}</h2>
                    <OutcomeLines outcome={p.outcome} />
                    <p className="flex-1 text-[15px] text-slate">{p.desc}</p>
                    <ul className="flex flex-wrap gap-1.5" aria-label="Tech">
                      {p.tags.map((t) => (
                        <li key={t} className="rounded-full bg-paper px-3 py-1 font-mono text-xs">
                          {t}
                        </li>
                      ))}
                    </ul>
                    {p.link && (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group mt-1 inline-flex min-h-11 items-center gap-2 self-start font-bold text-coral-deep transition-colors hover:text-ink"
                      >
                        <GitHub size={16} />
                        View code <span className={nudge} aria-hidden="true">↗</span>
                        <span className="sr-only"> for {p.name} (opens in a new tab)</span>
                      </a>
                    )}
                  </div>
                </article>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
