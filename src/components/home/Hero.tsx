"use client";

import { Fragment } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import HeroVisual from "@/components/hero/HeroVisual";
import CountUp from "@/components/CountUp";
import { ArrowRight, ArrowUpRight, Download } from "@/components/icons";
import { btn, nudge } from "@/lib/ui";
import { featured, profile, stats } from "@/data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

const HEADLINE = [
  { text: "Hydraulic" },
  { text: "engineer" },
  { text: "turned" },
  { text: "AI", accent: true },
  { text: "builder.", accent: true },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};
const line: Variants = {
  hidden: { y: "105%" },
  show: { y: "0%", transition: { duration: 0.95, ease: EASE } },
};

export default function Hero() {
  return (
    <section className="mx-auto flex w-full max-w-[1240px] flex-col gap-4 px-4 pt-6 sm:px-5">
      <div className="flex flex-col gap-4 lg:flex-row">
        {/* Intro card */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="dots flex min-h-[520px] min-w-0 flex-col justify-between gap-10 rounded-[32px] bg-ink p-[clamp(28px,5vw,64px)] text-alice lg:min-h-[560px] lg:flex-[2_1_0%]"
        >
          <motion.div variants={rise} className="flex flex-col items-start gap-3">
            <p className="inline-flex items-center gap-2.5 rounded-full bg-alice/[0.08] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] sm:text-xs">
              <span className="size-2 shrink-0 animate-pulse-dot rounded-full bg-coral" aria-hidden="true" />
              Helping Seattle small businesses put AI to work
            </p>
            <p className="pl-1 text-sm text-fog sm:text-[15px]">Engineer, builder and former university instructor.</p>
          </motion.div>

          <div className="flex flex-col gap-6">
            <h1 className="font-display text-[clamp(36px,5.4vw,76px)] font-semibold leading-[1.04] tracking-[-0.04em]">
              {HEADLINE.map((w, i) => (
                <Fragment key={i}>
                  <span className="inline-block overflow-hidden pb-[0.08em] align-top">
                  <motion.span variants={line} className={`inline-block ${w.accent ? "text-coral" : ""}`}>
                    {w.text}
                  </motion.span>
                  </span>{" "}
                </Fragment>
              ))}
            </h1>
            <motion.p variants={rise} className="max-w-[560px] text-[17px] text-fog sm:text-lg">
              I’m Yared Gari — a full-stack engineer who designs agentic systems, LLM pipelines and
              automation for the industries I know from the inside: water, permitting and compliance.
            </motion.p>
          </div>

          <motion.div variants={rise} className="flex flex-wrap gap-3">
            <a href="#ai-work" className={btn.coral}>
              See my AI work
              <ArrowUpRight className={nudge} />
            </a>
            <Link href="/contact?topic=small-business" className={btn.outlineLight}>
              Book a free AI session
              <ArrowRight className={nudge} />
            </Link>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className={btn.outlineLight}>
              <Download />
              Résumé
              <span className="sr-only"> (PDF, opens in a new tab)</span>
            </a>
          </motion.div>
        </motion.div>

        {/* 3D visual + now building */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
          className="flex min-w-0 flex-col gap-4 lg:flex-[1_1_0%]"
        >
          <HeroVisual />
          <div className="flex items-center justify-between gap-4 rounded-3xl border border-ink/10 bg-alice px-6 py-5">
            <div className="flex flex-col">
              <span className="font-mono text-xs tracking-[0.08em] text-coral-deep">NOW BUILDING</span>
              <span className="font-display text-lg font-semibold">YACC · agent HQ</span>
            </div>
            <a
              href={featured.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open YACC on GitHub (opens in a new tab)"
              className="group flex size-12 shrink-0 items-center justify-center rounded-full bg-ink text-alice transition-colors duration-300 hover:bg-coral hover:text-ink"
            >
              <ArrowUpRight className={nudge} />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Stat tiles */}
      <motion.ul
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4"
      >
        {stats.map((s) => (
          <motion.li
            key={s.label}
            variants={rise}
            className={`flex flex-col gap-1.5 rounded-3xl p-6 ${"highlight" in s ? "bg-coral" : "bg-white"}`}
          >
            <span className="font-display text-[40px] font-semibold leading-tight tracking-[-0.03em]">
              <CountUp to={s.value} />
              {s.suffix}
              {s.accent && <span className="text-coral-text">{s.accent}</span>}
            </span>
            <span className={`text-sm ${"highlight" in s ? "text-ink" : "text-slate"}`}>{s.label}</span>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}
