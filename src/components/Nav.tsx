"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { navLinks } from "@/data/portfolio";

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close the mobile menu after navigating.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 flex justify-center px-4 pt-3 sm:px-5 sm:pt-4">
      <motion.nav
        aria-label="Primary"
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`relative w-full max-w-[1240px] rounded-[28px] bg-ink py-2 pl-6 pr-2 transition-shadow duration-500 ${
          scrolled
            ? "shadow-[0_18px_44px_-18px_rgba(25,29,41,0.75)]"
            : "shadow-[0_16px_40px_-20px_rgba(25,29,41,0.6)]"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/"
            aria-label="Yared Gari — home"
            className="py-1.5 font-display text-xl font-bold tracking-[-0.02em] text-coral"
          >
            YG<span className="text-alice">.</span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 text-sm font-semibold md:flex">
            {navLinks.map((l) => {
              const active = isActive(l.href);
              return (
                <li key={l.href} className="relative">
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-[18px] py-3 transition-colors duration-200 ${
                      active ? "text-ink" : "text-mist hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-coral"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                    <span className="relative">{l.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Mobile toggle */}
          <button
            type="button"
            className="relative inline-flex size-11 items-center justify-center rounded-full text-alice hover:bg-white/10 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <motion.span
              className="absolute h-0.5 w-5 rounded bg-current"
              animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className="absolute h-0.5 w-5 rounded bg-current"
              animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
              transition={{ duration: 0.3 }}
            />
          </button>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.ul
              id="mobile-menu"
              key="menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden md:hidden"
            >
              <div className="flex flex-col gap-1 pb-2 pr-4 pt-3">
                {navLinks.map((l, i) => {
                  const active = isActive(l.href);
                  return (
                    <motion.li
                      key={l.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * i + 0.05, duration: 0.3 }}
                    >
                      <Link
                        href={l.href}
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-12 items-center rounded-2xl px-4 text-base font-semibold ${
                          active ? "bg-coral text-ink" : "text-mist hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {l.label}
                      </Link>
                    </motion.li>
                  );
                })}
              </div>
            </motion.ul>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
