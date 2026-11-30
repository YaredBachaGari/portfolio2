"use client";

import { motion } from "framer-motion";
import { useId, useRef, useState } from "react";
import { skillLayers } from "@/data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function SkillsTabs({ heading }: { heading: React.ReactNode }) {
  const [tab, setTabState] = useState(skillLayers[0].id);
  // Animate panel content only after the visitor switches tabs (not on first paint).
  const [switched, setSwitched] = useState(false);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();
  const setTab = (id: string) => {
    setTabState(id);
    setSwitched(true);
  };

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
                aria-controls={`${uid}-panel-${l.id}`}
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

      {/*
        Every layer is rendered (inactive ones are `hidden`) so all skills are in the
        page HTML for crawlers and no-JS readers — not only the selected tab.
      */}
      <div className="overflow-hidden rounded-[32px] bg-white p-[clamp(24px,4vw,48px)]">
        {skillLayers.map((l) => {
          const on = l.id === tab;
          const animate = switched && on;
          return (
            <div
              key={l.id}
              id={`${uid}-panel-${l.id}`}
              role="tabpanel"
              aria-labelledby={`${uid}-tab-${l.id}`}
              hidden={!on}
            >
              <motion.div
                key={String(on)}
                initial={animate ? { opacity: 0, y: 12 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="flex flex-col gap-10 md:flex-row"
              >
                <div className="flex min-w-0 flex-col gap-4 md:flex-[1_1_0%]">
                  <h3 className="font-display text-[28px] font-semibold tracking-[-0.03em]">{l.label}</h3>
                  <p className="text-[17px] text-slate">{l.blurb}</p>
                </div>
                <ul className="flex min-w-0 flex-wrap content-start gap-2.5 md:flex-[2_1_0%]">
                  {l.items.map((s, i) => (
                    <motion.li
                      key={s}
                      initial={animate ? { opacity: 0, scale: 0.92 } : false}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.02 * i, duration: 0.35, ease: EASE }}
                      className="rounded-full border-[1.5px] border-ink px-5 py-3 text-[15px] font-semibold transition-colors duration-200 hover:bg-ink hover:text-alice"
                    >
                      {s}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>
          );
        })}
      </div>
    </>
  );
}
