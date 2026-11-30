"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { SceneNode } from "./HeroScene";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <SceneFallback />,
});

/** Each planet is one industry the AI turbine powers; each event is what it does there. */
const NODES: (SceneNode & { event: string })[] = [
  { label: "Permits", event: "zoning code → rules engine → ADU go ✓" },
  { label: "Stormwater", event: "site sensors → predictive BMP alert sent" },
  { label: "Real estate", event: "property records → verified & scored" },
  { label: "Content", event: "topic → local LLM script → AI video" },
  { label: "Learning", event: "learner speech → AI tutor feedback" },
  { label: "Dev teams", event: "lead agent planned 4 tasks · hired 1 temp" },
];

function SceneFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
      <div className="relative size-28">
        <span className="absolute inset-0 animate-ping rounded-full bg-coral/30" />
        <span className="absolute inset-4 rounded-full bg-ink" />
        <span className="absolute inset-9 rounded-full bg-coral" />
      </div>
    </div>
  );
}

export default function HeroVisual() {
  const reduce = useReducedMotion() ?? false;
  const wrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);

  // Pause rendering when off-screen or in a background tab.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    const onVis = () => setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const running = inView && pageVisible;

  // Cycle through industries; hovering a node takes over.
  useEffect(() => {
    if (reduce || hovered !== null || !running) return;
    const id = setInterval(() => setActive((a) => (a + 1) % NODES.length), 2800);
    return () => clearInterval(id);
  }, [reduce, hovered, running]);

  const current = hovered ?? active;

  return (
    <div
      ref={wrap}
      role="img"
      aria-label="Animated 3D illustration: raw data flows through a pipe into a turbine with an AI core at its hub. The turbine spins the flow out as refined insight and sends energy to six businesses orbiting it — permits, stormwater, real estate, content, learning and dev teams."
      className="relative min-h-[380px] flex-1 overflow-hidden rounded-[32px] bg-blush md:min-h-[440px] lg:min-h-[380px]"
    >
      {/* Soft light pool behind the turbine + faint engineering grid. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 [background:radial-gradient(ellipse_70%_55%_at_50%_48%,rgba(255,240,236,0.9),rgba(245,192,192,0)_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-70 [background-image:radial-gradient(rgba(25,29,41,0.14)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
      />

      <div aria-hidden="true" className="absolute inset-0">
        <HeroScene
          nodes={NODES}
          active={current}
          still={reduce}
          running={running}
          onHover={setHovered}
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-6 z-20 flex justify-between font-mono text-xs text-ink"
      >
        <span>YARED GARI · SWE · AI</span>
        <span className="hidden [@media(hover:hover)]:inline">HOLD TO BOOST ⟳</span>
      </div>

      {/* Live event log synced with the highlighted node. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 bottom-4 z-20 flex items-center gap-3 rounded-2xl bg-ink/90 px-4 py-3 font-mono text-[11.5px] text-alice backdrop-blur-sm sm:inset-x-6 sm:bottom-6"
      >
        <span className="size-2 shrink-0 animate-pulse-dot rounded-full bg-coral" />
        <span className="shrink-0 text-coral">{NODES[current].label.toLowerCase()}</span>
        <span className="relative h-[1.5em] min-w-0 flex-1 overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={current}
              className="absolute inset-0 truncate"
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {NODES[current].event}
            </motion.span>
          </AnimatePresence>
        </span>
      </div>
    </div>
  );
}
