import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useFitWidth } from "@/components/kit/useFitWidth";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FooterLink = { text: string; href: string };

type FooterColumn = { title: string; links: FooterLink[] };

type FooterTrayWordmarkProps = {
  brand: string;
  logoSrc?: string;
  wordmark?: string;
  columns?: FooterColumn[];
  copyright?: string;
  topText?: string;
  ariaLabel?: string;
  className?: string;
};

const EASE = [0.19, 1, 0.22, 1] as const;

export default function FooterTrayWordmark({
  brand,
  logoSrc,
  wordmark,
  columns = [],
  copyright = "© 2026 BZG - Büro Zentrum Gera GmbH",
  topText = "Nach oben",
  ariaLabel,
  className,
}: FooterTrayWordmarkProps) {
  const reduce = useReducedMotion();
  const wordmarkRef = useRef<HTMLHeadingElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  const displayMark = wordmark ?? brand;
  useFitWidth(wordmarkRef, rowRef, displayMark);

  return (
    <footer
      aria-label={ariaLabel ?? `${brand} Footer`}
      className={cn("relative bg-background pt-[var(--section-space)] pb-12 text-foreground overflow-hidden", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col">
        {/* Top Header Row with Brand / Logo and Back-to-top */}
        <div className="flex flex-wrap items-center justify-between gap-6 pb-8 border-b border-foreground/15">
          <a href="#" aria-label={brand} className="flex items-center">
            {logoSrc ? (
              <div className="flex items-center justify-center bg-white px-3 py-1.5 rounded border border-border/40 shadow-xs">
                <img src={logoSrc} alt={brand} loading="lazy" decoding="async" className="h-[2rem] w-auto max-w-[180px] object-contain" />
              </div>
            ) : (
              <span className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase tracking-[var(--heading-tracking)] text-foreground font-light">
                {brand}
              </span>
            )}
          </a>

          <a
            href="#"
            className="group inline-flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-wider text-foreground/70 transition-colors hover:text-foreground"
          >
            <span>{topText}</span>
            <span className="flex size-7 items-center justify-center rounded-full border border-foreground/20 text-xs transition-transform duration-300 group-hover:-translate-y-0.5">
              ↑
            </span>
          </a>
        </div>

        {/* Link Columns Grid with Hairline Borders */}
        {columns.length > 0 && (
          <nav aria-label="Footer Links" className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {columns.map((col, i) => (
              <motion.div
                key={`${i}-${col.title}`}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.05 }}
                className="flex flex-col gap-3 border-t border-foreground/15 pt-4"
              >
                <h3 className="font-mono text-[length:var(--text-label)] uppercase tracking-wider text-foreground/40">
                  {col.title}
                </h3>
                <ul className="flex flex-col gap-2">
                  {col.links.map((link, j) => (
                    <li key={`${j}-${link.text}`}>
                      <a
                        href={link.href}
                        className="text-[length:var(--text-small)] text-foreground/80 transition-colors duration-300 hover:text-foreground"
                      >
                        {link.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </nav>
        )}

        {/* Copyright */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-foreground/15 pt-6 text-[length:var(--text-small)] text-foreground/40 font-mono">
          <p>{copyright}</p>
        </div>

        {/* Giant Fitted Wordmark across bottom */}
        <div aria-hidden="true" className="mt-8 w-full overflow-hidden text-center select-none opacity-90">
          <h2
            ref={wordmarkRef}
            className="w-full whitespace-nowrap font-[family-name:var(--font-heading)] uppercase tracking-tighter leading-none text-foreground/15 font-light"
          >
            <div ref={rowRef} className="inline-block">
              {displayMark}
            </div>
          </h2>
        </div>
      </div>
    </footer>
  );
}
