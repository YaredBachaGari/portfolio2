"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useRef, useState } from "react";
import { skillLayers } from "@/data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function SkillsTabs({ heading }: { heading: React.ReactNode }) {
  const [tab, setTab] = useState(skillLayers[0].id);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();
  const active = skillLayers.find((l) => l.id === tab)!;

  // Arrow-key navigation per the WAI-ARIA tabs pattern.
  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const n = skillLayers.length;
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % n;
    if (e.key === "ArrowLeft") next = (i - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    setTab(skillLayers[next].id);
    tabsRef.current[next]?.focus();
  };

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        {heading}
        <div role="tablist" aria-label="Skill layers" className="flex flex-wrap gap-1 rounded-[28px] bg-white p-1.5">
          {skillLayers.map((l, i) => {
            const on = l.id === tab;
            return (
              <button
                key={l.id}
                ref={(el) => {
                  tabsRef.current[i] = el;
                }}
                id={`${uid}-tab-${l.id}`}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls={`${uid}-panel`}
                tabIndex={on ? 0 : -1}
                onClick={() => setTab(l.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={`relative min-h-11 cursor-pointer rounded-full px-5 py-2.5 text-[15px] font-bold transition-colors duration-300 ${
                  on ? "text-alice" : "text-ink hover:bg-paper"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId={`${uid}-skill-pill`}
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
                <span className="relative">{l.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={`${uid}-panel`}
        role="tabpanel"
        aria-labelledby={`${uid}-tab-${tab}`}
        className="overflow-hidden rounded-[32px] bg-white p-[clamp(24px,4vw,48px)]"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="flex flex-col gap-10 md:flex-row"
          >
            <div className="flex min-w-0 flex-col gap-4 md:flex-[1_1_0%]">
              <h3 className="font-display text-[28px] font-semibold tracking-[-0.03em]">{active.label}</h3>
              <p className="text-[17px] text-slate">{active.blurb}</p>
            </div>
            <ul className="flex min-w-0 flex-wrap content-start gap-2.5 md:flex-[2_1_0%]">
              {active.items.map((s, i) => (
                <motion.li
                  key={s}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.02 * i, duration: 0.35, ease: EASE }}
                  className="rounded-full border-[1.5px] border-ink px-5 py-3 text-[15px] font-semibold transition-colors duration-200 hover:bg-ink hover:text-alice"
                >
                  {s}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
}
