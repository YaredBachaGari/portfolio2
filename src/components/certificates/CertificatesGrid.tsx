"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import FilterTabs from "@/components/FilterTabs";
import { Close, Expand } from "@/components/icons";
import type { Certificate } from "@/data/portfolio";

type Filter = "all" | Certificate["type"];

const FILTERS = [
  ["all", "All"],
  ["web", "Web"],
  ["cloud", "Cloud"],
  ["data", "Data"],
  ["process", "Process"],
] as const;

const thumbTone: Record<Certificate["type"], string> = {
  web: "bg-alice",
  cloud: "bg-ink",
  data: "bg-blush",
  process: "bg-coral",
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function CertificatesGrid({ certificates }: { certificates: Certificate[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<Certificate | null>(null);
  const shown = certificates.filter((c) => filter === "all" || c.type === filter);

  return (
    <>
      <FilterTabs label="Filter certificates" options={FILTERS} value={filter} onChange={setFilter} className="self-start" />
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} certificates
      </p>

      <motion.ul layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((c) => (
            <motion.li
              key={c.name}
              layout
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="flex"
            >
              <article className="lift group/card flex w-full flex-col gap-4 rounded-[28px] bg-white p-3">
                <button
                  type="button"
                  onClick={() => setOpen(c)}
                  className={`relative block h-[190px] cursor-zoom-in overflow-hidden rounded-[20px] ${thumbTone[c.type]}`}
                  aria-label={`View ${c.name} certificate full size`}
                >
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                    className="object-contain p-3 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.04]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-ink/80 text-alice opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
                  >
                    <Expand size={16} />
                  </span>
                </button>
                <div className="flex flex-col gap-1.5 px-3 pb-3">
                  <span className="font-mono text-xs uppercase tracking-[0.06em] text-coral-deep">
                    {c.cat} · {c.date}
                  </span>
                  <h2 className="font-display text-lg font-semibold leading-[1.2] tracking-[-0.02em]">{c.name}</h2>
                  <span className="text-sm text-slate">{c.issuer}</span>
                </div>
              </article>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <Lightbox cert={open} onClose={() => setOpen(null)} />
    </>
  );
}

function Lightbox({ cert, onClose }: { cert: Certificate | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  // True only on the client, so the portal never renders during SSR.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const trap = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && dialogRef.current) {
        // Only one focusable control lives in the dialog: keep focus on it.
        e.preventDefault();
        closeRef.current?.focus();
      }
    },
    [onClose],
  );

  useEffect(() => {
    if (!cert) return;
    lastFocus.current = document.activeElement as HTMLElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", trap);
    requestAnimationFrame(() => closeRef.current?.focus());
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", trap);
      lastFocus.current?.focus();
    };
  }, [cert, trap]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {cert && (
        <motion.div
          key="backdrop"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            className="relative flex max-h-full w-full max-w-4xl flex-col gap-4 rounded-[28px] bg-white p-3 sm:p-4"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.4, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-2 pt-1">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.06em] text-coral-deep">
                  {cert.cat} · {cert.date}
                </span>
                <h2 id="lightbox-title" className="font-display text-lg font-semibold leading-tight tracking-[-0.02em] sm:text-xl">
                  {cert.name}
                </h2>
                <p className="text-sm text-slate">{cert.issuer}</p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close certificate"
                className="flex size-11 shrink-0 items-center justify-center rounded-full bg-ink text-alice transition-colors hover:bg-coral hover:text-ink"
              >
                <Close />
              </button>
            </div>
            <div className="relative aspect-[4/3] max-h-[70vh] w-full overflow-hidden rounded-[20px] bg-paper">
              <Image
                src={cert.image}
                alt={`${cert.name} certificate issued to Yared Gari by ${cert.issuer}`}
                fill
                sizes="(min-width: 896px) 860px, 100vw"
                className="object-contain"
                priority
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
