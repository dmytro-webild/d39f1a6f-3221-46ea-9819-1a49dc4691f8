import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Zap, ShieldCheck, Layers, ArrowRight, Phone, Leaf, Recycle, Sprout } from "lucide-react";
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
  "https://storage.googleapis.com/webild/users/user_3N6ityH59tAiQdBbk7VS5AfVFb0/uploaded-1797104140498-y1i48x5a.png";

const EASE = [0.19, 1, 0.22, 1] as const;

function PlantFoliageLeft() {
  return (
    <svg viewBox="0 0 180 240" fill="none" className="size-full">
      <defs>
        <linearGradient id="leafGradLeft1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#10b981" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#047857" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="leafGradLeft2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#059669" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      {/* Main Curved Stem */}
      <path d="M160 230 C130 170 80 110 20 20" stroke="#047857" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
      
      {/* Top Main Leaf */}
      <path d="M20 20 C10 45 5 80 50 72 C95 64 45 32 20 20 Z" fill="url(#leafGradLeft2)" />
      <path d="M20 20 C30 42 38 58 50 72" stroke="#d1fae5" strokeWidth="1.5" opacity="0.8" />

      {/* Second Upper Leaf */}
      <path d="M65 95 C32 105 12 135 55 150 C98 165 88 112 65 95 Z" fill="url(#leafGradLeft1)" />
      <path d="M65 95 C60 118 57 135 55 150" stroke="#a7f3d0" strokeWidth="1.5" opacity="0.7" />

      {/* Third Lower Leaf */}
      <path d="M100 145 C135 135 168 150 140 188 C112 226 95 165 100 145 Z" fill="url(#leafGradLeft2)" />
      <path d="M100 145 C114 165 126 178 140 188" stroke="#d1fae5" strokeWidth="1.5" opacity="0.7" />

      {/* Small Accent Sprig */}
      <path d="M38 55 C8 60 -2 88 32 92 C62 96 50 64 38 55 Z" fill="url(#leafGradLeft1)" opacity="0.9" />
    </svg>
  );
}

function PlantFoliageRight() {
  return (
    <svg viewBox="0 0 180 240" fill="none" className="size-full">
      <defs>
        <linearGradient id="leafGradRight1" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#059669" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#064e3b" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="leafGradRight2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      {/* Stem */}
      <path d="M20 230 C50 170 100 100 160 15" stroke="#047857" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />

      {/* Top Leaf */}
      <path d="M160 15 C170 38 175 72 130 68 C85 64 135 30 160 15 Z" fill="url(#leafGradRight2)" />
      <path d="M160 15 C150 36 142 53 130 68" stroke="#ecfdf5" strokeWidth="1.5" opacity="0.8" />

      {/* Middle Leaf */}
      <path d="M115 90 C148 100 168 130 125 145 C82 160 92 108 115 90 Z" fill="url(#leafGradRight1)" />
      <path d="M115 90 C120 112 123 130 125 145" stroke="#a7f3d0" strokeWidth="1.5" opacity="0.7" />

      {/* Lower Leaf */}
      <path d="M80 140 C45 130 12 145 40 185 C68 225 85 162 80 140 Z" fill="url(#leafGradRight2)" />

      {/* Small Accent Leaf */}
      <path d="M142 50 C172 55 182 82 148 88 C114 94 126 60 142 50 Z" fill="url(#leafGradRight1)" opacity="0.9" />
    </svg>
  );
}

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
      className="relative isolate overflow-hidden bg-background pt-[clamp(5rem,7vw,7rem)] pb-[var(--section-space)] text-foreground flex flex-col justify-center min-h-[85vh]"
    >
      {/* Background Hero Dial Graphics */}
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

      {/* Eco Sustainability Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 size-[360px] sm:size-[560px] rounded-full bg-emerald-500/15 blur-[110px]" />

      {/* Main Text Content */}
      <div className="relative mx-auto flex w-[var(--container)] flex-col items-center text-center z-10">
        {tag && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-950/40 px-4 py-1 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-emerald-300 backdrop-blur-md"
          >
            <Leaf className="size-3.5 shrink-0 text-emerald-400" />
            <span>{tag}</span>
          </motion.div>
        )}

        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
          className="max-w-[28ch] text-[length:var(--text-display)] uppercase leading-[1.05] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] font-light text-balance"
        >
          {title}
        </motion.h1>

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

      {/* Central Interactive 3D Printer Stage with Sustainability Plant Elements */}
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
            className="relative flex flex-col items-center justify-center rounded-[var(--radius-card)] bg-card/60 p-6 sm:p-12 border border-emerald-500/30 backdrop-blur-md shadow-2xl overflow-visible"
          >
            {/* Hairline Corner Ticks with Schmuckfarbe Accent */}
            <div className="absolute top-2 left-2 size-3 border-t border-l border-emerald-400/60 pointer-events-none z-30" />
            <div className="absolute top-2 right-2 size-3 border-t border-r border-emerald-400/60 pointer-events-none z-30" />
            <div className="absolute bottom-2 left-2 size-b border-b border-l border-emerald-400/60 pointer-events-none z-30" />
            <div className="absolute bottom-2 right-2 size-b border-b border-r border-emerald-400/60 pointer-events-none z-30" />

            {/* Botanical Plant Elements (Left Branch) */}
            <motion.div
              style={{ transform: "translateZ(45px)" }}
              animate={reduce ? false : { y: [0, -6, 0], rotate: [-2, 2, -2] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="absolute -top-10 -left-6 sm:-left-16 z-20 pointer-events-none w-28 sm:w-44 h-auto drop-shadow-[0_12px_24px_rgba(16,185,129,0.3)] opacity-95"
            >
              <PlantFoliageLeft />
            </motion.div>

            {/* Botanical Plant Elements (Right Branch) */}
            <motion.div
              style={{ transform: "translateZ(55px)" }}
              animate={reduce ? false : { y: [0, 8, 0], rotate: [2, -2, 2] }}
              transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 0.5 }}
              className="absolute -bottom-8 -right-6 sm:-right-16 z-20 pointer-events-none w-30 sm:w-48 h-auto drop-shadow-[0_12px_24px_rgba(16,185,129,0.3)] opacity-95"
            >
              <PlantFoliageRight />
            </motion.div>

            {/* Floating Leaf Particles Drifting in 3D */}
            <motion.div
              style={{ transform: "translateZ(70px)" }}
              animate={reduce ? false : { y: [-6, 6, -6], rotate: [0, 15, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
              className="absolute -top-6 right-16 z-30 pointer-events-none hidden sm:block"
            >
              <Leaf className="size-6 text-emerald-400/90 filter drop-shadow-[0_4px_10px_rgba(16,185,129,0.5)]" />
            </motion.div>

            <motion.div
              style={{ transform: "translateZ(60px)" }}
              animate={reduce ? false : { y: [8, -8, 8], rotate: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut", delay: 0.8 }}
              className="absolute bottom-6 left-12 z-30 pointer-events-none hidden sm:block"
            >
              <Sprout className="size-5 text-emerald-300/80 filter drop-shadow-[0_4px_10px_rgba(16,185,129,0.4)]" />
            </motion.div>

            {/* Central Printer Image */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              style={{ transform: "translateZ(30px)" }}
              className="relative z-10 flex justify-center items-center py-2"
            >
              <CutoutPrinterImage
                src={printerImageSrc}
                alt="Brother MFC-L8730CDW Farblaser-Multifunktionsgerät mit nachhaltigem Design"
                className="h-auto max-h-[340px] sm:max-h-[420px] w-auto object-contain filter drop-shadow-[0_25px_35px_rgba(0,0,0,0.6)]"
              />
            </motion.div>

            {/* Top Sustainability Badge */}
            <motion.div
              style={{ transform: "translateZ(65px)" }}
              className="absolute -top-5 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full border border-emerald-500/50 bg-emerald-950/90 px-4 py-1.5 text-xs font-semibold text-emerald-300 shadow-xl backdrop-blur-md z-30"
            >
              <Leaf className="size-4 text-emerald-400 shrink-0" />
              <span>Nachhaltig & Eco-Zertifiziert</span>
            </motion.div>

            {/* Floating 3D Spec & Eco Badges */}
            <motion.div
              style={{ transform: "translateZ(50px)" }}
              className="absolute top-4 left-4 sm:-left-4 hidden sm:flex items-center gap-2 rounded-full border border-accent/40 bg-background/95 px-4 py-2 text-xs font-medium text-foreground shadow-lg backdrop-blur-md z-30"
            >
              <Zap className="size-4 text-accent" />
              <span>31 S./Min. Tempo</span>
            </motion.div>

            <motion.div
              style={{ transform: "translateZ(50px)" }}
              className="absolute top-4 right-4 sm:-right-4 hidden sm:flex items-center gap-2 rounded-full border border-accent/40 bg-background/95 px-4 py-2 text-xs font-medium text-foreground shadow-lg backdrop-blur-md z-30"
            >
              <Layers className="size-4 text-accent" />
              <span>4-in-1 ADF + Duplex</span>
            </motion.div>

            <motion.div
              style={{ transform: "translateZ(50px)" }}
              className="absolute -bottom-4 left-4 sm:left-8 hidden sm:flex items-center gap-2 rounded-full border border-emerald-500/40 bg-background/95 px-4 py-2 text-xs font-medium text-foreground shadow-lg backdrop-blur-md z-30"
            >
              <Recycle className="size-4 text-emerald-400 shrink-0" />
              <span>Eco-Modus & Energiesparend</span>
            </motion.div>

            <motion.div
              style={{ transform: "translateZ(50px)" }}
              className="absolute -bottom-4 right-4 sm:right-8 hidden sm:flex items-center gap-2 rounded-full border border-accent/40 bg-background/95 px-4 py-2 text-xs font-medium text-foreground shadow-lg backdrop-blur-md z-30"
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
              <span className="font-mono font-bold text-foreground text-base">ECO MODE</span>
              <span className="text-[0.75rem] uppercase tracking-wider text-emerald-400/90 font-medium flex items-center gap-1 justify-center">
                <Leaf className="size-3 text-emerald-400" />
                Nachhaltiger Druck
              </span>
            </div>
            <div className="flex flex-col items-center border border-border/60 bg-card/40 p-3">
              <span className="font-mono font-bold text-foreground text-base">4-IN-1</span>
              <span className="text-[0.75rem] uppercase tracking-wider text-muted-foreground">Druck, Scan, Kopie, Fax</span>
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
