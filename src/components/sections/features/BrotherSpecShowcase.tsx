import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Printer, Zap, Cpu, HardDrive, Wifi, ShieldCheck, Layers, FileText, CheckCircle2 } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type SpecDetail = {
  icon: keyof typeof ICONS;
  label: string;
  value: string;
  subtext?: string;
};

const ICONS = {
  printer: Printer,
  zap: Zap,
  cpu: Cpu,
  memory: HardDrive,
  wifi: Wifi,
  shield: ShieldCheck,
  layers: Layers,
  file: FileText,
};

type BrotherSpecShowcaseProps = {
  tag?: string;
  title: string;
  subtitle?: string;
  specDocImageSrc?: string;
  productImageSrc?: string;
  specs: SpecDetail[];
  highlights?: string[];
  primaryCta?: { text: string; href: string };
  secondaryCta?: { text: string; href: string };
  className?: string;
};

const EASE = [0.19, 1, 0.22, 1] as const;

export default function BrotherSpecShowcase({
  tag = "Technische Highlight-Spezifikation",
  title = "Brother MFC-L8730CDW im Detail",
  subtitle = "Maximale Effizienz, hervorragende Druckqualität und niedrige Betriebskosten für Unternehmen in Gera.",
  specs = [],
  highlights = [],
  primaryCta,
  secondaryCta,
  className,
}: BrotherSpecShowcaseProps) {
  const reduce = useReducedMotion();

  return (
    <section
      id="brother-mfc"
      data-webild-section="BrotherSpecShowcase"
      aria-label={title}
      className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground bg-background", className)}
    >
      {/* Header Section */}
      <div className="mx-auto flex w-[var(--container)] flex-col items-start">
        {tag && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mb-3 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-foreground/40 font-mono"
          >
            {tag}
          </motion.p>
        )}

        <motion.h2
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.05 }}
          className="max-w-[22ch] text-[length:var(--text-h1)] uppercase leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] font-light"
        >
          {title}
        </motion.h2>

        {subtitle && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
            className="mt-4 max-w-[38rem] text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground"
          >
            {subtitle}
          </motion.p>
        )}
      </div>

      {/* Parts & Spec Ledger Rows (Reference ProductPartsLedger layout) */}
      <div className="mx-auto mt-[clamp(2.5rem,5vw,4rem)] w-[var(--container)]">
        <ul className="border-b border-foreground/15">
          {specs.map((spec, index) => {
            const IconComp = ICONS[spec.icon] || Printer;
            return (
              <motion.li
                key={index}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: EASE, delay: index * 0.04 }}
                className="group border-t border-foreground/15 py-4 transition-colors duration-300 hover:bg-foreground/[0.03]"
              >
                <div className="grid grid-cols-1 items-baseline gap-3 sm:grid-cols-12 sm:gap-4">
                  {/* Row index counter */}
                  <div className="flex items-center gap-2 sm:col-span-2">
                    <span className="font-mono text-[length:var(--text-label)] text-foreground/40">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <IconComp className="size-4 text-foreground/60 transition-transform duration-300 group-hover:scale-110" />
                  </div>

                  {/* Spec Label */}
                  <div className="sm:col-span-4">
                    <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-body)] font-medium text-foreground uppercase tracking-wide">
                      {spec.label}
                    </h3>
                  </div>

                  {/* Spec Value */}
                  <div className="sm:col-span-3">
                    <p className="font-mono text-[length:var(--text-body)] font-semibold text-foreground">
                      {spec.value}
                    </p>
                  </div>

                  {/* Spec Subtext */}
                  {spec.subtext && (
                    <div className="sm:col-span-3">
                      <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                        {spec.subtext}
                      </p>
                    </div>
                  )}
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>

      {/* Highlights & Regional Guarantee Card (Hairline Grid) */}
      {highlights.length > 0 && (
        <div className="mx-auto mt-[clamp(2.5rem,5vw,4rem)] w-[var(--container)]">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EASE }}
            className="border border-foreground/20 bg-card/50 p-6 sm:p-8"
          >
            <h4 className="flex items-center gap-2 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase tracking-wide text-foreground mb-4">
              <CheckCircle2 className="size-5 text-foreground/80" />
              <span>Vorteile für Ihr Unternehmen in Gera & Region</span>
            </h4>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 border-t border-foreground/10 pt-3">
                  <span className="mt-1 size-1.5 rounded-full bg-foreground shrink-0" />
                  <span className="text-[length:var(--text-body)] text-foreground/90 leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}

      {/* Action Buttons */}
      {(primaryCta || secondaryCta) && (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
          className="mx-auto mt-8 flex w-[var(--container)] flex-wrap items-center gap-4"
        >
          {primaryCta && (
            <a href={primaryCta.href} className="btn-primary btn-lg">
              <span className="btn-label uppercase tracking-wider">{primaryCta.text}</span>
            </a>
          )}
          {secondaryCta && (
            <a href={secondaryCta.href} className="btn-secondary btn-lg">
              <span className="btn-label">{secondaryCta.text}</span>
            </a>
          )}
        </motion.div>
      )}
    </section>
  );
}
