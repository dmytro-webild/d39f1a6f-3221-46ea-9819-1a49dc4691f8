import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Zap, Wifi, ShieldCheck, Layers, ArrowRight, Phone } from "lucide-react";
import { useFitWidth } from "@/components/kit/useFitWidth";
import CutoutPrinterImage from "@/components/ui/CutoutPrinterImage";

type Brother3DHeroProps = {
  tag?: string;
  title?: string;
  description?: string;
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  printerImageSrc?: string;
  ariaLabel?: string;
};

const DEFAULT_PRINTER_IMAGE =
  "https://storage.googleapis.com/webild/users/user_3N6ityH59tAiQdBbk7VS5AfVFb0/uploaded-1797100365318-o3wkift8.png";

const EASE = [0.19, 1, 0.22, 1] as const;

export default function Brother3DHero({
  tag = "Offizieller Brother Fachpartner in Gera",
  title = "Brother MFC-L8730CDW – Der Farblaser-Profi für Ihr Büro",
  description = "Das Büro Zentrum Gera (BZG) präsentiert das hochleistungsfähige 4-in-1 Farblaser-Multifunktionsgerät mit bis zu 31 S./Min., Duplexdruck & umfangreichem Vor-Ort-Service in der Region Gera.",
  primaryButton = { text: "Angebot in Gera anfragen", href: "#contact-dark-form-card" },
  secondaryButton = { text: "Telefon: 0365 28700", href: "tel:036528700" },
  printerImageSrc = DEFAULT_PRINTER_IMAGE,
  ariaLabel = "Brother MFC-L8730CDW 3D Presentation",
}: Brother3DHeroProps) {
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  useFitWidth(headingRef, rowRef, title);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotateX((-y / rect.height) * 16);
    setRotateY((x / rect.width) * 16);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <section
      aria-label={ariaLabel}
      className="relative isolate overflow-hidden bg-background pt-[clamp(6rem,9vw,9rem)] pb-[var(--section-space)] text-foreground flex flex-col justify-center min-h-[90vh]"
    >
      {/* Background Hero Dial Graphics (From Reference HeroWordmarkDial) */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 size-[min(85vw,650px)] opacity-20">
        <svg viewBox="0 0 700 700" fill="none" className="size-full">
          <circle cx="350" cy="350" r="345" stroke="currentColor" strokeOpacity="0.4" />
          <path d="M5 350 L695 350" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="4 4" />
          <path d="M350 5 L350 695" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="4 4" />
          <path d="M106 106 L594 594" stroke="currentColor" strokeOpacity="0.2" />
          <path d="M594 106 L106 594" stroke="currentColor" strokeOpacity="0.2" />
          <circle cx="350" cy="350" r="220" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
        </svg>
      </div>

      {/* Main Text Content */}
      <div className="relative mx-auto flex w-[var(--container)] flex-col items-center text-center z-10">
        {tag && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-card/60 px-4 py-1 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-foreground/80 backdrop-blur-md"
          >
            <ShieldCheck className="size-3.5 shrink-0" />
            <span>{tag}</span>
          </motion.div>
        )}

        <h1
          ref={headingRef}
          className="max-w-[20ch] text-[length:var(--text-display)] uppercase leading-[0.88] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] font-light"
        >
          <div ref={rowRef} className="inline-block">
            {title}
          </div>
        </h1>

        {description && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
            className="mt-6 max-w-[38rem] text-balance text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground"
          >
            {description}
          </motion.p>
        )}

        {(primaryButton || secondaryButton) && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            {primaryButton && (
              <a href={primaryButton.href} className="btn-primary btn-lg">
                <span className="btn-label uppercase tracking-wider">{primaryButton.text}</span>
                <ArrowRight className="size-4 ml-1" />
              </a>
            )}
            {secondaryButton && (
              <a href={secondaryButton.href} className="btn-secondary btn-lg">
                <Phone className="size-4 text-foreground/70" />
                <span className="btn-label">{secondaryButton.text}</span>
              </a>
            )}
          </motion.div>
        )}
      </div>

      {/* Central Interactive 3D Printer Stage */}
      <div className="relative mx-auto mt-[clamp(2.5rem,5vw,4.5rem)] w-[var(--container)] max-w-4xl z-20">
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative flex flex-col items-center justify-center cursor-grab"
          style={{ perspective: 1200 }}
        >
          {/* Subtle Ambient Radial Floor Base */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[320px] sm:size-[480px] rounded-full bg-accent/20 blur-[90px] pointer-events-none" />

          {/* 3D Perspective Card Container */}
          <motion.div
            animate={{
              rotateX: rotateX,
              rotateY: rotateY,
            }}
            transition={{
              type: "spring",
              stiffness: 160,
              damping: 24,
            }}
            style={{
              transformStyle: "preserve-3d",
            }}
            className="relative flex flex-col items-center justify-center rounded-[var(--radius-card)] bg-card/60 p-6 sm:p-12 border border-accent/30 backdrop-blur-md shadow-2xl"
          >
            {/* Hairline Corner Ticks with Schmuckfarbe Accent */}
            <div className="absolute top-2 left-2 size-3 border-t border-l border-accent/60 pointer-events-none" />
            <div className="absolute top-2 right-2 size-3 border-t border-r border-accent/60 pointer-events-none" />
            <div className="absolute bottom-2 left-2 size-b border-b border-l border-accent/60 pointer-events-none" />
            <div className="absolute bottom-2 right-2 size-b border-b border-r border-accent/60 pointer-events-none" />

            {/* Central Printer Image (Freigestellt / Isolated) */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              style={{ transform: "translateZ(30px)" }}
              className="relative z-10 flex justify-center items-center py-2"
            >
              <CutoutPrinterImage
                src={printerImageSrc}
                alt="Brother MFC-L8730CDW Farblaser-Multifunktionsgerät"
                className="h-auto max-h-[340px] sm:max-h-[420px] w-auto object-contain filter drop-shadow-[0_25px_35px_rgba(0,0,0,0.6)]"
              />
            </motion.div>

            {/* Floating 3D Spec Badges with Schmuckfarbe Accents */}
            <motion.div
              style={{ transform: "translateZ(50px)" }}
              className="absolute -top-4 left-4 sm:left-8 hidden sm:flex items-center gap-2 rounded-full border border-accent/40 bg-background/95 px-4 py-2 text-xs font-medium text-foreground shadow-lg backdrop-blur-md"
            >
              <Zap className="size-4 text-accent" />
              <span>31 S./Min. Tempo</span>
            </motion.div>

            <motion.div
              style={{ transform: "translateZ(50px)" }}
              className="absolute -top-4 right-4 sm:right-8 hidden sm:flex items-center gap-2 rounded-full border border-accent/40 bg-background/95 px-4 py-2 text-xs font-medium text-foreground shadow-lg backdrop-blur-md"
            >
              <Layers className="size-4 text-accent" />
              <span>4-in-1 ADF + Duplex</span>
            </motion.div>

            <motion.div
              style={{ transform: "translateZ(50px)" }}
              className="absolute -bottom-4 left-4 sm:left-8 hidden sm:flex items-center gap-2 rounded-full border border-accent/40 bg-background/95 px-4 py-2 text-xs font-medium text-foreground shadow-lg backdrop-blur-md"
            >
              <Wifi className="size-4 text-accent" />
              <span>WLAN, LAN & NFC</span>
            </motion.div>

            <motion.div
              style={{ transform: "translateZ(50px)" }}
              className="absolute -bottom-4 right-4 sm:right-8 hidden sm:flex items-center gap-2 rounded-full border border-accent/40 bg-background/95 px-4 py-2 text-xs font-medium text-foreground shadow-lg backdrop-blur-md"
            >
              <ShieldCheck className="size-4 text-accent" />
              <span>Fachpartner Gera</span>
            </motion.div>
          </motion.div>

          {/* Hairline Quick Specs Grid below 3D stage */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 w-full text-center">
            <div className="flex flex-col items-center border border-border/60 bg-card/40 p-3">
              <span className="font-mono font-bold text-foreground text-base">31 S./MIN.</span>
              <span className="text-[0.75rem] uppercase tracking-wider text-muted-foreground">Farbe & S/W</span>
            </div>
            <div className="flex flex-col items-center border border-border/60 bg-card/40 p-3">
              <span className="font-mono font-bold text-foreground text-base">4-IN-1</span>
              <span className="text-[0.75rem] uppercase tracking-wider text-muted-foreground">Druck, Scan, Kopie, Fax</span>
            </div>
            <div className="flex flex-col items-center border border-border/60 bg-card/40 p-3">
              <span className="font-mono font-bold text-foreground text-base">512 MB</span>
              <span className="text-[0.75rem] uppercase tracking-wider text-muted-foreground">Prozessor 1.2 GHz</span>
            </div>
            <div className="flex flex-col items-center border border-border/60 bg-card/40 p-3">
              <span className="font-mono font-bold text-foreground text-base">GERA REGION</span>
              <span className="text-[0.75rem] uppercase tracking-wider text-muted-foreground">Vor-Ort-Service BZG</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
