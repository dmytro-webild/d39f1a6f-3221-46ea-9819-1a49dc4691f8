"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import useMenuDialog from "@/components/kit/useMenuDialog";

type NavItem = { name: string; href: string };

interface NavbarFloatingPillProps {
  brand: string;
  logoSrc?: string;
  navItems: NavItem[];
  cta?: { text: string; href: string };
  menuText?: string;
  closeText?: string;
  introDelay?: number;
}

const EASE = [0.19, 1, 0.22, 1] as const;

export default function NavbarFloatingPill({
  brand,
  logoSrc,
  navItems,
  cta,
  menuText = "Menu",
  closeText = "Close",
  introDelay = 0,
}: NavbarFloatingPillProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  useMenuDialog(open, panelRef, () => setOpen(false));

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      setScrolled(window.scrollY > 20);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <motion.nav
      aria-label="Main"
      initial={reduce ? false : { opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: EASE, delay: introDelay }}
      className="fixed inset-x-0 top-0 z-[60] text-foreground transition-all duration-500"
    >
      <div
        className={`mx-auto flex h-[4.25rem] w-[var(--container)] items-center justify-between gap-4 border-b transition-colors duration-500 ${
          scrolled || open
            ? "border-foreground/20 bg-background/90 backdrop-blur-md"
            : "border-foreground/10 bg-transparent"
        }`}
      >
        {/* Brand / Logo */}
        <a href="#" aria-label={brand} className="flex min-w-0 items-center gap-3">
          {logoSrc ? (
            <div className="flex items-center justify-center bg-white px-2.5 py-1 rounded shadow-xs border border-border/40">
              <img src={logoSrc} alt={brand} loading="eager" decoding="async" className="h-[1.5rem] w-auto max-w-[140px] object-contain" />
            </div>
          ) : (
            <p className="truncate font-[family-name:var(--font-heading)] text-[length:var(--text-small)] uppercase leading-none tracking-[0.14em]">
              {brand}
            </p>
          )}
        </a>

        {/* Desktop Nav Items */}
        <div className="hidden min-w-0 items-center gap-[clamp(1.25rem,2.5vw,2.5rem)] lg:flex">
          {navItems.map((item, i) => (
            <a
              key={`${i}-${item.name}`}
              href={item.href}
              className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-foreground/70 transition-colors duration-300 hover:text-foreground"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          {cta && (
            <a href={cta.href} className="btn-link text-foreground">
              <span className="btn-label uppercase text-[length:var(--text-label)] tracking-[var(--label-tracking)]">
                {cta.text}
              </span>
            </a>
          )}

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? closeText : menuText}
            className="flex size-9 items-center justify-center rounded-full border border-foreground/20 text-foreground transition-colors hover:border-foreground lg:hidden"
          >
            <span className="text-[0.6875rem] font-mono uppercase">{open ? "×" : "+"}</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="mobile-panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={menuText}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="overflow-hidden border-b border-foreground/20 bg-background/95 text-foreground backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex w-[var(--container)] flex-col gap-4 py-6">
              {navItems.map((item, i) => (
                <a
                  key={`${i}-${item.name}`}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-foreground/10 pb-2 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase tracking-[var(--heading-tracking)] text-foreground transition-colors hover:text-foreground/70"
                >
                  {item.name}
                </a>
              ))}
              {cta && (
                <a href={cta.href} onClick={() => setOpen(false)} className="btn-primary mt-2 self-start">
                  <span className="btn-label">{cta.text}</span>
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
