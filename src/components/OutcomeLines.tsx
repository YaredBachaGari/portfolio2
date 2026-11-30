import { isFilled } from "@/lib/content";
import type { Outcome } from "@/data/portfolio";

/**
 * "Who it helps → Problem → Result" lines for a project card.
 * Any line without a real value (empty or TODO) is left out.
 */
export default function OutcomeLines({ outcome, tone = "light" }: { outcome?: Outcome; tone?: "light" | "dark" }) {
  if (!outcome) return null;
  const rows = [
    ["Helps", outcome.helps],
    ["Problem", outcome.problem],
    ["Result", outcome.result],
  ].filter((r): r is [string, string] => isFilled(r[1]));
  if (!rows.length) return null;

  return (
    <dl className="flex flex-col gap-1.5 text-[14px] leading-snug">
      {rows.map(([label, value]) => (
        <div key={label} className="grid grid-cols-[72px_minmax(0,1fr)] gap-2">
          <dt
            className={`pt-px font-mono text-[11px] uppercase tracking-[0.06em] ${
              tone === "dark" ? "text-coral" : "text-coral-deep"
            }`}
          >
            {label}
          </dt>
          <dd className={tone === "dark" ? "text-alice" : "text-ink"}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
