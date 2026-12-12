import { useId } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactData = { name: string; email: string; company: string; message: string };

type ContactDarkFormCardProps = {
  title: string;
  formTitle?: string;
  fields?: Partial<{ name: string; email: string; company: string; message: string }>;
  placeholders?: Partial<{ name: string; email: string; company: string; message: string }>;
  submitText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  onSubmit?: (data: ContactData) => void;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const defaults = { name: "Name", email: "E-Mail-Adresse", company: "Firma / Organisation", message: "Ihre Nachricht" };
const hints = {
  name: "z. B. Michael Weber",
  email: "info@buerozentrum-gera.de",
  company: "Ihre Firma in Gera",
  message: "Wie können wir Ihnen bezüglich des Brother MFC-L8730CDW helfen?",
};

const EASE = [0.19, 1, 0.22, 1] as const;

export default function ContactDarkFormCard({
  title,
  formTitle = "Beratung & Angebot anfragen",
  fields,
  placeholders,
  submitText = "Angebot jetzt anfordern",
  successText = "Vielen Dank! Wir melden uns umgehend bei Ihnen.",
  sendingText = "Wird gesendet...",
  errorText = "Fehler beim Senden, bitte erneut versuchen",
  onSubmit,
  ariaLabel,
  className,
}: ContactDarkFormCardProps) {
  const uid = useId();
  const reduce = useReducedMotion();

  const form = useSiteForm((data) =>
    onSubmit?.({
      name: data.name ?? "",
      email: data.email ?? "",
      company: data.company ?? "",
      message: data.message ?? "",
    }),
  );

  const labels = { ...defaults, ...fields };
  const holders = { ...hints, ...placeholders };

  const inputStyle =
    "w-full border-0 border-b border-foreground/25 bg-transparent pb-3 pt-2 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-foreground/35 focus:border-foreground disabled:opacity-60";

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground bg-background", className)}
    >
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
        {/* Left Column: Title & Contact Details */}
        <div className="flex flex-col lg:col-span-5">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mb-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-foreground/40"
          >
            Kontakt & Angebot
          </motion.p>

          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.05 }}
            className="font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] uppercase leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] font-light text-foreground"
          >
            {title}
          </motion.h2>

          {/* Hairline Contact Info Items */}
          <div className="mt-10 flex flex-col gap-6 border-t border-foreground/15 pt-6">
            <div>
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-wider text-foreground/40 mb-1">
                Ansprechpartner Gera
              </p>
              <p className="font-mono text-[length:var(--text-body)] font-semibold text-foreground">
                Büro Zentrum Gera GmbH
              </p>
            </div>
            <div>
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-wider text-foreground/40 mb-1">
                Adresse
              </p>
              <p className="text-[length:var(--text-body)] text-foreground">
                Altenburger Str. 90, 07546 Gera
              </p>
            </div>
            <div>
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-wider text-foreground/40 mb-1">
                Telefon & Fax
              </p>
              <p className="font-mono text-[length:var(--text-body)] font-semibold text-foreground">
                <a href="tel:036528700" className="underline decoration-foreground/20 hover:decoration-foreground">
                  0365 28700
                </a>
              </p>
            </div>
            <div>
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-wider text-foreground/40 mb-1">
                E-Mail
              </p>
              <p className="text-[length:var(--text-body)] text-foreground">
                <a href="mailto:info@buerozentrum-gera.de" className="underline decoration-foreground/20 hover:decoration-foreground">
                  info@buerozentrum-gera.de
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Hairline Form Card */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
          className="border border-foreground/20 bg-card/40 p-6 sm:p-10 lg:col-span-7"
        >
          {formTitle && (
            <h3 className="mb-8 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase tracking-wide text-foreground">
              {formTitle}
            </h3>
          )}

          <form onSubmit={form.onSubmit} className="flex flex-col gap-6">
            {form.honeypot}

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="flex flex-col gap-1">
                <label htmlFor={`${uid}-name`} className="font-mono text-[length:var(--text-label)] uppercase tracking-wider text-foreground/60">
                  {labels.name}
                </label>
                <input
                  id={`${uid}-name`}
                  name="name"
                  required
                  autoComplete="name"
                  placeholder={holders.name}
                  disabled={form.sent}
                  className={inputStyle}
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor={`${uid}-email`} className="font-mono text-[length:var(--text-label)] uppercase tracking-wider text-foreground/60">
                  {labels.email}
                </label>
                <input
                  id={`${uid}-email`}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={holders.email}
                  disabled={form.sent}
                  className={inputStyle}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor={`${uid}-company`} className="font-mono text-[length:var(--text-label)] uppercase tracking-wider text-foreground/60">
                {labels.company}
              </label>
              <input
                id={`${uid}-company`}
                name="company"
                autoComplete="organization"
                placeholder={holders.company}
                disabled={form.sent}
                className={inputStyle}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor={`${uid}-message`} className="font-mono text-[length:var(--text-label)] uppercase tracking-wider text-foreground/60">
                {labels.message}
              </label>
              <textarea
                id={`${uid}-message`}
                name="message"
                required
                rows={4}
                placeholder={holders.message}
                disabled={form.sent}
                className={cn(inputStyle, "resize-none")}
              />
            </div>

            <div className="mt-4 flex flex-col gap-3">
              <button
                type="submit"
                disabled={form.sent || form.sending}
                aria-live="polite"
                className="btn-primary btn-lg w-full disabled:opacity-50"
              >
                <span className="btn-label uppercase tracking-wider">
                  {form.sending ? sendingText : form.failed ? errorText : submitText}
                </span>
              </button>

              <AnimatePresence>
                {form.sent && (
                  <motion.p
                    role="status"
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-2 text-center text-[length:var(--text-body)] text-muted-foreground"
                  >
                    {successText}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
