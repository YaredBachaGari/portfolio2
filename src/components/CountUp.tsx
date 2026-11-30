"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/** Counts from 0 to `to` the first time it scrolls into view. */
export default function CountUp({ to, duration = 1.6 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {/*
        Real value for assistive tech, crawlers and copy/paste. The animated digits are
        drawn with CSS `content` so they never appear in the page text — otherwise
        scrapers read "20" + "0" as "200".
      */}
      <span className="sr-only">{to}</span>
      <span aria-hidden="true" data-value={reduce ? to : value} className="before:content-[attr(data-value)]" />
    </span>
  );
}
