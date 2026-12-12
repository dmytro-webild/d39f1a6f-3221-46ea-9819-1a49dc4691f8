import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FaqItem = { title: string; description: string };

type HelpCard = {
  label?: string;
  title: string;
  description?: string;
  cta: { text: string; href: string };
  imageSrc?: string;
  imageAlt?: string;
};

type FaqTrayAccordionProps = {
  tag?: string;
  title: string;
  highlight?: string;
  items: FaqItem[];
  help?: HelpCard;
  ariaLabel?: string;
  className?: string;
};

const EASE = [0.19, 1, 0.22, 1] as const;

export default function FaqTrayAccordion({
  tag,
  title,
  highlight,
  items,
  help,
  ariaLabel,
  className,
}: FaqTrayAccordionProps) {
  const reduce = useReducedMotion();
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(0);

  const fullTitle = [title, highlight].filter(Boolean).join(" ");

  return (
    <section
      aria-label={ariaLabel ?? fullTitle}
      className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground bg-background", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col">
        {/* Header Label / Counter */}
        {tag && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
            className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-foreground/40 font-mono mb-2"
          >
            {tag}
          </motion.p>
        )}

        {/* Uppercase Display Title */}
        <motion.h2
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.05 }}
          className="max-w-[20ch] font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] uppercase leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] font-light"
        >
          {fullTitle}
        </motion.h2>

        {/* Content Layout */}
        <div className={cn("mt-[clamp(2.5rem,5vw,4rem)] grid w-full grid-cols-1 gap-8", help && "lg:grid-cols-12")}>
          {/* FAQ Accordion List */}
          <ul className={cn("w-full border-b border-foreground/15", help ? "lg:col-span-8" : "lg:col-span-12")}>
            {items.map((item, index) => {
              const isOpen = open === index;
              const panelId = `${baseId}-panel-${index}`;
              const buttonId = `${baseId}-button-${index}`;

              return (
                <motion.li
                  key={`${index}-${item.title}`}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease: EASE, delay: Math.min(index, 4) * 0.05 }}
                  className="border-t border-foreground/15"
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : index)}
                      className="grid w-full cursor-pointer grid-cols-[2.25rem_1fr_auto] items-baseline gap-4 py-5 text-left transition-colors duration-300 hover:text-foreground/80"
                    >
                      <span className="font-mono text-[length:var(--text-label)] text-foreground/40">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase tracking-wide text-foreground leading-[1.3]">
                        {item.title}
                      </span>
                      <span className={cn("font-mono text-lg text-foreground/60 transition-transform duration-300", isOpen && "rotate-45 text-foreground")}>
                        +
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pl-13 pr-6 text-[length:var(--text-body)] leading-[1.65] text-muted-foreground">
                          {item.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            })}
          </ul>

          {/* Optional Help Sidebar Card */}
          {help && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
              className="flex flex-col justify-between border border-foreground/20 bg-card/40 p-6 lg:col-span-4 lg:self-start"
            >
              <div>
                {help.label && (
                  <p className="mb-2 font-mono text-[length:var(--text-label)] uppercase tracking-wider text-foreground/40">
                    {help.label}
                  </p>
                )}
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase tracking-wide text-foreground mb-3">
                  {help.title}
                </h3>
                {help.description && (
                  <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                    {help.description}
                  </p>
                )}
              </div>
              <a href={help.cta.href} className="btn-primary btn-lg mt-6 self-start">
                <span className="btn-label uppercase tracking-wider">{help.cta.text}</span>
              </a>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
