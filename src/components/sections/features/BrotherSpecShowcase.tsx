import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Printer, Zap, Cpu, HardDrive, Wifi, ShieldCheck, Layers, FileText, CheckCircle2 } from "lucide-react";
import MakroTitle from "@/components/kit/MakroTitle";
import { MotionMedia } from "@/components/kit/Media";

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

const spring = { type: "spring" as const, bounce: 0.2, duration: 1 };

export default function BrotherSpecShowcase({
  tag = "Zentrales Highlight & Empfehlung",
  title = "Brother MFC-L8730CDW",
  subtitle = "Das professionelle 4-in-1 Farblaser-Multifunktionsgerät für Unternehmen in Gera und Region.",
  specDocImageSrc = "https://storage.googleapis.com/webild/users/user_3N6ityH59tAiQdBbk7VS5AfVFb0/uploaded-1797097015675-6ky1jjnl.jpg",
  productImageSrc = "https://img.b2bpic.net/free-photo/auto-mechanic-using-touchpad-desktop-pc-while-working-repair-shop_637285-11581.jpg",
  specs = [],
  highlights = [],
  primaryCta,
  secondaryCta,
  className,
}: BrotherSpecShowcaseProps) {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="brother-mfc"
      data-webild-section="BrotherSpecShowcase"
      data-section="brother-mfc"
      className={cn("relative isolate bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {tag && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={spring}
            className="mb-4 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1 text-[length:var(--text-label)] leading-[1.5] text-secondary-foreground tracking-[var(--label-tracking)] [text-transform:var(--label-case)]"
          >
            <Printer className="size-4 shrink-0" />
            <span>{tag}</span>
          </motion.div>
        )}

        <MakroTitle
          text={title}
          className="max-w-[22ch] text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
        />

        {subtitle && (
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ ...spring, delay: 0.1 }}
            className="mt-4 max-w-[40rem] text-pretty text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground"
          >
            {subtitle}
          </motion.p>
        )}
      </div>

      {/* Hero Product & Spec Overview */}
      <div className="mx-auto mt-[clamp(2.5rem,5vw,3.5rem)] grid w-[var(--container)] grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left column: Product Image & Spec Sheet Image */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={spring}
            className="group relative flex flex-col rounded-[var(--radius-card)] bg-card p-3 text-card-foreground shadow-[0_1.5rem_3rem_-1.25rem_color-mix(in_srgb,var(--deep)_40%,transparent)]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image)] bg-muted">
              <MotionMedia
                src={productImageSrc}
                alt="Brother MFC-L8730CDW Farblaser-Multifunktionsgerät"
                className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-3 left-3 rounded-full bg-black/75 backdrop-blur-md px-3 py-1 text-xs font-medium text-white">
                BROTHER MFC-L8730CDW
              </div>
            </div>
            <div className="mt-4 flex flex-col gap-1 p-2">
              <h3 className="font-semibold text-[length:var(--text-body-lg)] leading-[1.3] text-card-foreground">
                Brother MFC-L 8730 cdw
              </h3>
              <p className="text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">
                4-in-1 Farblaser-Multifunktionsgerät mit automatischem Vorlageneinzug (ADF) & Duplex
              </p>
            </div>
          </motion.div>

          {/* User's uploaded spec image reference card */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ ...spring, delay: 0.15 }}
            className="group relative flex flex-col rounded-[var(--radius-card)] bg-card p-3 text-card-foreground shadow-[0_1.5rem_3rem_-1.25rem_color-mix(in_srgb,var(--deep)_40%,transparent)]"
          >
            <div className="flex items-center justify-between mb-3 px-2 pt-1">
              <span className="text-[length:var(--text-small)] font-medium text-muted-foreground">
                Original Spezifikation
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent">
                <ShieldCheck className="size-3.5" /> BZG Gera Fachpartner
              </span>
            </div>
            <div className="aspect-[3/4] max-h-80 w-full overflow-hidden rounded-[var(--radius-image)] bg-muted">
              <MotionMedia
                src={specDocImageSrc}
                alt="Brother MFC-L8730CDW Spezifikationsblatt vom Hersteller"
                className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </motion.div>
        </div>

        {/* Right column: Detailed Specs Grid */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {specs.map((spec, i) => {
              const IconComp = ICONS[spec.icon] || Printer;
              return (
                <motion.div
                  key={i}
                  initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                  transition={{ ...spring, delay: i * 0.05 }}
                  className="flex flex-col gap-2 rounded-[var(--radius-card)] bg-card p-5 text-card-foreground transition-colors duration-300 hover:bg-card/90"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                      <IconComp className="size-4" />
                    </div>
                    <span className="text-[length:var(--text-small)] font-medium text-muted-foreground">
                      {spec.label}
                    </span>
                  </div>
                  <p className="font-[family-name:var(--font-heading)] font-semibold text-[length:var(--text-body-lg)] leading-[1.3] text-foreground">
                    {spec.value}
                  </p>
                  {spec.subtext && (
                    <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                      {spec.subtext}
                    </p>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Highlights checklist */}
          {highlights.length > 0 && (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ ...spring, delay: 0.3 }}
              className="mt-2 rounded-[var(--radius-card)] bg-deep p-6 text-deep-foreground"
            >
              <h4 className="font-semibold text-[length:var(--text-body-lg)] mb-4 flex items-center gap-2">
                <CheckCircle2 className="size-5 text-accent" />
                Vorteile für Ihr Unternehmen in Gera:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-[length:var(--text-body)]">
                    <span className="mt-1.5 size-1.5 rounded-full bg-accent shrink-0" />
                    <span className="leading-[1.5]">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Buttons */}
          {(primaryCta || secondaryCta) && (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ ...spring, delay: 0.35 }}
              className="mt-4 flex flex-wrap items-center gap-4"
            >
              {primaryCta && (
                <a href={primaryCta.href} className="btn-primary btn-lg">
                  {primaryCta.text}
                </a>
              )}
              {secondaryCta && (
                <a href={secondaryCta.href} className="btn-secondary btn-lg bg-card">
                  {secondaryCta.text}
                </a>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
