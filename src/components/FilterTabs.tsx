"use client";

import { motion } from "framer-motion";
import { useId } from "react";

/**
 * Segmented filter control. Uses toggle-button semantics (aria-pressed)
 * because it filters one shared list rather than switching panels.
 */
export default function FilterTabs<T extends string>({
  label,
  options,
  value,
  onChange,
  className = "",
}: {
  label: string;
  options: readonly (readonly [T, string])[];
  value: T;
  onChange: (v: T) => void;
  className?: string;
}) {
  const uid = useId();
  return (
    <div role="group" aria-label={label} className={`flex flex-wrap gap-1 rounded-[28px] bg-white p-1.5 ${className}`}>
      {options.map(([id, text]) => {
        const on = id === value;
        return (
          <button
            key={id}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(id)}
            className={`relative min-h-11 cursor-pointer rounded-full px-5 py-2.5 text-[15px] font-bold transition-colors duration-300 ${
              on ? "text-alice" : "text-ink hover:bg-paper"
            }`}
          >
            {on && (
              <motion.span
                layoutId={`${uid}-pill`}
                className="absolute inset-0 rounded-full bg-ink"
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
              />
            )}
            <span className="relative">{text}</span>
          </button>
        );
      })}
    </div>
  );
}
