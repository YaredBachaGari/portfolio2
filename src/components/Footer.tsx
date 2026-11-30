import Link from "next/link";
import { socials } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="bg-ink text-fog">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-6 px-5 py-12">
        <div className="flex flex-col gap-1">
          <Link
            href="/"
            aria-label="Yared Gari — home"
            className="self-start font-display text-[22px] font-bold text-coral"
          >
            YG<span className="text-alice">.</span>
          </Link>
          <p className="text-[13px]">Designed &amp; built by Yared Gari · © 2026</p>
        </div>
        <ul className="flex flex-wrap gap-2" aria-label="Social profiles">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-full border border-alice/25 px-[18px] py-2.5 text-sm font-semibold text-alice transition-colors duration-200 hover:border-coral hover:bg-coral hover:text-ink"
              >
                {s.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
