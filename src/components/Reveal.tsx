"use client";

import { motion, type HTMLMotionProps, type Variants } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  /** Stagger direct <RevealItem> children instead of animating as one block. */
  stagger?: number;
  as?: "div" | "section" | "ul" | "ol" | "article" | "header";
};

/** Fades + lifts content into view once, the first time it scrolls on screen. */
export function Reveal({ delay = 0, stagger, as = "div", children, ...rest }: RevealProps) {
  const Comp = motion[as] as typeof motion.div;
  const variants: Variants = stagger
    ? { hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }
    : {
        hidden: fadeUp.hidden,
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE, delay } },
      };
  return (
    <Comp
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -60px 0px" }}
      variants={variants}
      {...rest}
    >
      {children}
    </Comp>
  );
}

type ItemProps = HTMLMotionProps<"div"> & { as?: "div" | "li" | "article" | "span" | "p" };

export function RevealItem({ as = "div", children, ...rest }: ItemProps) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp variants={fadeUp} {...rest}>
      {children}
    </Comp>
  );
}
