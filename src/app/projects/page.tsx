import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProjectsGrid from "@/components/projects/ProjectsGrid";
import { Reveal, RevealItem } from "@/components/Reveal";
import { ArrowRight, Doc } from "@/components/icons";
import { btn, nudge } from "@/lib/ui";
import { projects, research } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects",
  description: "AI products, automation pipelines and full-stack apps built by Yared Gari, plus published research.",
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto flex w-full max-w-[1240px] flex-col gap-10 px-4 pb-24 pt-12 sm:px-5 sm:pt-14">
      <ProjectsGrid projects={projects} />

      {/* Published research (from the original portfolio) */}
      <section aria-labelledby="research-title" className="mt-10 flex flex-col gap-8">
        <Reveal className="flex flex-col gap-4">
          <span className="eyebrow">Published research</span>
          <h2 id="research-title" className="h-section">
            Water, rivers &amp; <span className="text-coral-text">fair sharing.</span>
          </h2>
        </Reveal>
        <Reveal stagger={0.1} as="ul" className="grid gap-4 lg:grid-cols-2">
          {research.map((r) => (
            <RevealItem as="li" key={r.title} className="lift flex flex-col overflow-hidden rounded-[28px] bg-white sm:flex-row">
              <div className="relative h-48 shrink-0 sm:h-auto sm:w-[38%]">
                <Image src={r.image} alt="" fill sizes="(min-width: 640px) 240px, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-col gap-3 p-6">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.06em]">
                  <span className={`rounded-full px-3 py-1 ${r.status === "Published" ? "bg-coral text-ink" : "bg-paper"}`}>
                    {r.status}
                  </span>
                  <span className="text-coral-deep">{r.venue} · {r.date}</span>
                </div>
                <h3 className="font-display text-lg font-semibold leading-[1.25] tracking-[-0.02em]">{r.title}</h3>
                <p className="text-sm text-slate">{r.authors}</p>
                {r.link && (
                  <a
                    href={r.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-auto inline-flex min-h-11 items-center gap-2 self-start font-bold text-coral-deep transition-colors hover:text-ink"
                  >
                    <Doc size={16} /> Read article <span className={nudge} aria-hidden="true">↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </RevealItem>
          ))}
        </Reveal>
      </section>

      <Reveal className="flex flex-wrap items-center justify-between gap-6 rounded-[32px] bg-ink p-[clamp(28px,4vw,48px)] text-alice">
        <p className="max-w-[640px] font-display text-[clamp(22px,2.6vw,32px)] font-semibold tracking-[-0.03em]">
          Want something like this for your team?
        </p>
        <Link href="/contact" className={btn.coral}>
          Start a project <ArrowRight className={nudge} />
        </Link>
      </Reveal>
    </main>
  );
}
