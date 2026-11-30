import type { Metadata } from "next";
import { Suspense } from "react";
import ContactForm from "@/components/contact/ContactForm";
import ContactFormFromQuery from "@/components/contact/ContactFormFromQuery";
import { Reveal, RevealItem } from "@/components/Reveal";
import { Bundle, Mail, Phone, Pin } from "@/components/icons";
import { profile, socials } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Yared Gari about free AI help for Seattle-area small businesses, AI agents, automation or full-stack products.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto flex w-full max-w-[1240px] flex-col gap-10 px-4 pb-24 pt-12 sm:px-5 sm:pt-14">
      <Reveal className="flex max-w-[860px] flex-col gap-4">
        <span className="eyebrow">Contact</span>
        <h1 className="h-page">
          I’d love to <span className="text-coral-text">hear from you.</span>
        </h1>
        <p className="max-w-[640px] text-lg text-slate">Free sessions for independently owned Seattle-area businesses.</p>
      </Reveal>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-stretch">
        {/* Info column */}
        <Reveal stagger={0.1} className="flex min-w-0 flex-col gap-4 lg:flex-[1_1_0%]">
          <RevealItem className="flex flex-1 flex-col gap-5 rounded-[32px] bg-ink p-8 text-alice sm:p-9">
            <Bundle size={36} className="text-coral" />
            <blockquote className="flex flex-col gap-3">
              <p className="font-display text-2xl font-medium leading-[1.25] tracking-[-0.02em] sm:text-[26px]">
                “Sticks in a bundle are unbreakable.”
              </p>
              <footer className="font-mono text-[13px] text-fog">— Ethiopian proverb</footer>
            </blockquote>
            <p className="text-[15px] text-fog">
              The best work happens together. Tell me what you’re building — an agent, an automation, or a
              product that needs an engineer who understands the domain.
            </p>
          </RevealItem>

          <RevealItem className="flex flex-col rounded-[32px] bg-white p-3">
            <a
              href={`mailto:${profile.email}`}
              className="flex min-h-11 items-center gap-4 rounded-[20px] px-5 py-4 text-ink transition-colors hover:bg-paper"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-blush">
                <Mail />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="font-mono text-xs text-slate">EMAIL</span>
                <span className="break-all font-bold">{profile.email}</span>
              </span>
            </a>
            <a
              href={`tel:${profile.phone}`}
              className="flex min-h-11 items-center gap-4 rounded-[20px] px-5 py-4 text-ink transition-colors hover:bg-paper"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-alice">
                <Phone />
              </span>
              <span className="flex flex-col">
                <span className="font-mono text-xs text-slate">PHONE</span>
                <span className="font-bold">{profile.phone}</span>
              </span>
            </a>
            <a
              href={profile.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center gap-4 rounded-[20px] px-5 py-4 text-ink transition-colors hover:bg-paper"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-coral">
                <Pin />
              </span>
              <span className="flex flex-col">
                <span className="font-mono text-xs text-slate">LOCATION</span>
                <span className="font-bold">
                  {profile.location}
                  <span className="sr-only"> (opens map in a new tab)</span>
                </span>
              </span>
            </a>
          </RevealItem>
        </Reveal>

        {/* Form column */}
        <Reveal delay={0.15} className="flex min-w-0 flex-col rounded-[32px] bg-white p-[clamp(24px,4vw,48px)] lg:flex-[1.4_1_0%]">
          {/* Static HTML ships the default form; the browser swaps in the ?topic= preselection. */}
          <Suspense fallback={<ContactForm />}>
            <ContactFormFromQuery />
          </Suspense>
        </Reveal>
      </div>

      <Reveal className="flex flex-wrap items-center justify-between gap-6 rounded-[32px] bg-coral p-[clamp(24px,4vw,40px)]">
        <h2 className="font-display text-[clamp(22px,2.6vw,32px)] font-semibold tracking-[-0.03em]">Find me online</h2>
        <ul className="flex flex-wrap gap-2">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center rounded-full bg-ink px-5 py-3 text-[15px] font-bold text-alice transition-colors duration-300 hover:bg-alice hover:text-ink"
              >
                {s.label} <span aria-hidden="true">&nbsp;↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </main>
  );
}
