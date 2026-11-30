"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowRight, Check } from "@/components/icons";
import { nudge } from "@/lib/ui";
import { profile } from "@/data/portfolio";

export const TOPICS = [
  ["small-business", "Small business AI help"],
  ["agents", "AI agent build"],
  ["auto", "Automation"],
  ["web", "Full-stack product"],
  ["role", "Full-time role"],
] as const;

type Errors = Partial<Record<"first" | "email" | "message", string>>;

const EASE = [0.22, 1, 0.36, 1] as const;

const field =
  "min-h-[52px] w-full rounded-2xl border-[1.5px] border-ink/20 bg-paper px-[18px] text-base text-ink transition-[border-color,box-shadow] duration-200 placeholder:text-slate/70 focus:border-ink focus:shadow-[0_0_0_4px_rgba(236,89,64,0.35)] focus:outline-none aria-[invalid=true]:border-coral-deep";

export type TopicId = (typeof TOPICS)[number][0];

export default function ContactForm({ initialTopic = "agents" }: { initialTopic?: TopicId }) {
  const [picked, setPicked] = useState<Record<string, boolean>>({ [initialTopic]: true });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const next: Errors = {};
    if (!get("first")) next.first = "Please tell me your first name.";
    if (!/^\S+@\S+\.\S+$/.test(get("email"))) next.email = "Please enter a valid email address.";
    if (get("message").length < 10) next.message = "Please write a short message (10+ characters).";
    setErrors(next);
    if (Object.keys(next).length) {
      const firstBad = Object.keys(next)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus();
      return;
    }

    const topics = TOPICS.filter(([id]) => picked[id]).map(([, l]) => l);
    const name = `${get("first")} ${get("last")}`.trim();
    const body = [
      get("message"),
      "",
      "—",
      `Name: ${name}`,
      `Email: ${get("email")}`,
      get("phone") && `Phone: ${get("phone")}`,
      topics.length && `Interested in: ${topics.join(", ")}`,
    ]
      .filter(Boolean)
      .join("\n");
    const subject = `Portfolio inquiry from ${name}${topics.length ? ` — ${topics.join(", ")}` : ""}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <motion.p
        id={`${k}-error`}
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-sm font-semibold text-coral-deep"
      >
        {errors[k]}
      </motion.p>
    ) : null;

  return (
    <AnimatePresence mode="wait" initial={false}>
      {!sent ? (
        <motion.form
          key="form"
          ref={formRef}
          noValidate
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="flex flex-col gap-5"
        >
          <h2 className="font-display text-[28px] font-semibold tracking-[-0.03em]">Send a message</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="first" className="text-sm font-bold">
                First name <span className="text-coral-deep" aria-hidden="true">*</span>
              </label>
              <input
                id="first"
                name="first"
                type="text"
                autoComplete="given-name"
                required
                aria-invalid={!!errors.first}
                aria-describedby={errors.first ? "first-error" : undefined}
                className={field}
              />
              {err("first")}
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="last" className="text-sm font-bold">Last name</label>
              <input id="last" name="last" type="text" autoComplete="family-name" className={field} />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-bold">
                Email <span className="text-coral-deep" aria-hidden="true">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
                className={field}
              />
              {err("email")}
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="phone" className="text-sm font-bold">Phone number</label>
              <input id="phone" name="phone" type="tel" autoComplete="tel" className={field} />
            </div>
          </div>

          <fieldset className="flex flex-col gap-2.5">
            <legend className="mb-2.5 text-sm font-bold">I’m interested in</legend>
            <div className="flex flex-wrap gap-2">
              {TOPICS.map(([id, label]) => {
                const on = !!picked[id];
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setPicked((p) => ({ ...p, [id]: !on }))}
                    className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-[1.5px] px-[18px] text-sm font-bold transition-colors duration-200 ${
                      on
                        ? "border-ink bg-ink text-alice"
                        : "border-ink/30 bg-transparent text-ink hover:border-coral hover:bg-coral"
                    }`}
                  >
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.span
                          initial={{ width: 0, opacity: 0 }}
                          animate={{ width: "auto", opacity: 1 }}
                          exit={{ width: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <Check size={14} />
                        </motion.span>
                      )}
                    </AnimatePresence>
                    {label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-sm font-bold">
              Message <span className="text-coral-deep" aria-hidden="true">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "message-error" : undefined}
              className={`${field} resize-y py-4`}
            />
            {err("message")}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="group inline-flex min-h-14 cursor-pointer items-center gap-2.5 rounded-full bg-ink px-8 text-base font-bold text-alice transition-colors duration-300 hover:bg-coral hover:text-ink active:scale-[0.97]"
            >
              Send message <ArrowRight className={nudge} />
            </button>
            <span className="text-[13px] text-slate">Opens your email app with the message ready.</span>
          </div>
        </motion.form>
      ) : (
        <motion.div
          key="sent"
          role="status"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="flex min-h-[420px] flex-1 flex-col justify-center gap-4"
        >
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 380, damping: 18, delay: 0.1 }}
            className="flex size-16 items-center justify-center rounded-full bg-coral text-ink"
          >
            <Check size={28} />
          </motion.span>
          <h2 ref={headingRef} tabIndex={-1} className="font-display text-[32px] font-semibold tracking-[-0.03em] outline-none">
            Thanks — almost there.
          </h2>
          <p className="text-[17px] text-slate">
            Your email app should have opened with the message ready — just hit send. If it didn’t, write
            to me directly at{" "}
            <a href={`mailto:${profile.email}`} className="font-bold text-coral-deep underline underline-offset-4">
              {profile.email}
            </a>
            . In the meantime, take a look at <Link href="/projects" className="font-bold text-coral-deep underline underline-offset-4">what I’m building</Link>.
          </p>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="min-h-12 cursor-pointer self-start rounded-full border-[1.5px] border-ink bg-transparent px-6 text-[15px] font-bold text-ink transition-colors hover:bg-ink hover:text-alice"
          >
            Send another
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
