import React, { useState, useEffect, useRef, useCallback } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { PortfolioHub } from "./components/PortfolioHub";
import { SuccessCases } from "./components/SuccessCases";

// Custom premium LZ brand logo
const LZLogo = ({
  className = "w-8 h-8",
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) => (
  <img
    src="https://i.imgur.com/peyGhBz.png"
    alt="LZ Logo"
    className={`${className} object-contain transition-all duration-500 ${
      inverted ? "brightness-0 invert" : ""
    }`}
    referrerPolicy="no-referrer"
  />
);

export default function App() {
  const [activeSection, setActiveSection] = useState<number>(0);

  const heroSectionRef = useRef<HTMLElement | null>(null);
  const linksSectionRef = useRef<HTMLElement | null>(null);
  const casesSectionRef = useRef<HTMLElement | null>(null);

  const canvaUrl =
    "https://www.canva.com/design/DAG2D7eJMPI/hAnK1EWaEXChO0EjhDrmvg/view?utlId=hae901ba460%231";
  const driveUrl =
    "https://drive.google.com/drive/u/1/folders/1OU6-hHnKodC33m1cKiYBYAvQbFkLypXT";

  const scrollToSection = useCallback((index: number) => {
    const targets = [
      heroSectionRef.current,
      linksSectionRef.current,
      casesSectionRef.current,
    ];
    const target = targets[index];
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  // Track active section smoothly during continuous vertical scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;

      const linksTop = linksSectionRef.current?.offsetTop ?? Number.POSITIVE_INFINITY;
      const casesTop = casesSectionRef.current?.offsetTop ?? Number.POSITIVE_INFINITY;
      const probe = scrollY + vh * 0.42;

      if (probe >= casesTop) {
        setActiveSection(2);
      } else if (probe >= linksTop) {
        setActiveSection(1);
      } else {
        setActiveSection(0);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const isDarkPalette = activeSection === 2;

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-700 ease-out ${
        isDarkPalette
          ? "bg-black text-white selection:bg-white selection:text-black"
          : "bg-white text-black selection:bg-black selection:text-white"
      }`}
    >
      {/*
        TOP BAR CONTRACT:
        [Zone 1: Brand title, single line] — [Zone 2: 1 single-line nav link: Apresentação & Drive] — [Zone 3: 1 primary action]
        Smoothly transitions palette from light to predominantly black + white when reaching Cases de Sucesso.
      */}
      <header
        className={`sticky top-0 z-40 border-b transition-colors duration-700 ease-out ${
          isDarkPalette
            ? "bg-black/95 border-white/15 backdrop-blur-md"
            : "bg-white/95 border-neutral-200 backdrop-blur-md"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single element brand wordmark */}
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection(0);
            }}
            className="flex items-center gap-2.5 shrink-0 whitespace-nowrap group"
          >
            <LZLogo
              inverted={isDarkPalette}
              className="w-8 h-8 group-hover:scale-105 transition-transform"
            />
            <span
              className={`font-display font-black text-sm tracking-widest uppercase transition-colors duration-500 ${
                isDarkPalette ? "text-white" : "text-black"
              }`}
            >
              LZ CONSULT
            </span>
          </a>

          {/* Zone 2: Aba Apresentação & Drive */}
          <nav className="flex items-center gap-6 text-xs font-bold uppercase tracking-wider">
            <a
              href="#apresentacao-drive"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(1);
              }}
              className={`border-b-2 pb-0.5 whitespace-nowrap shrink-0 hover:opacity-70 transition-all duration-500 ${
                isDarkPalette
                  ? "text-white border-white"
                  : "text-black border-black"
              }`}
            >
              Apresentação & Drive
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={canvaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all duration-500 whitespace-nowrap shrink-0 shadow-sm ${
                isDarkPalette
                  ? "bg-white hover:bg-neutral-200 text-black"
                  : "bg-black hover:bg-neutral-800 text-white"
              }`}
            >
              <span>Abrir no Canva</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Subtle Lateral Section Progress Dots (Left Side) */}
      <div className="fixed left-5 top-1/2 -translate-y-1/2 z-30 hidden sm:flex flex-col items-center gap-2.5">
        {[
          { idx: 0, label: "Início" },
          { idx: 1, label: "Apresentação & Drive" },
          { idx: 2, label: "Cases de Sucesso" },
        ].map((step) => (
          <button
            key={step.idx}
            onClick={() => scrollToSection(step.idx)}
            aria-label={step.label}
            title={step.label}
            className={`w-2.5 rounded-full transition-all duration-300 cursor-pointer ${
              activeSection === step.idx
                ? isDarkPalette
                  ? "h-8 bg-white"
                  : "h-8 bg-black"
                : isDarkPalette
                  ? "h-2.5 bg-white/30 hover:bg-white/60"
                  : "h-2.5 bg-neutral-300 hover:bg-neutral-500"
            }`}
          />
        ))}
      </div>

      {/* SEAMLESS INFINITE-FEEL CONTINUOUS VERTICAL FLOW ACROSS ALL 3 SUBSEQUENT SECTIONS */}
      <main className="relative w-full">
        {/* ============================================================
            SEÇÃO 1: PRINCIPAL — IDENTIDADE LZ CONSULT
           ============================================================ */}
        <section
          id="inicio"
          ref={heroSectionRef}
          className="relative w-full min-h-[calc(100vh-4rem)] bg-white text-black flex flex-col items-center justify-center px-4 sm:px-6 py-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl mx-auto w-full flex flex-col items-center text-center"
          >
            {/* Clean Iconic LZ Brand Emblem */}
            <div className="mb-8">
              <LZLogo className="w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44" />
            </div>

            {/* Geometric Monochrome Separator */}
            <div className="flex items-center justify-center mb-5">
              <div className="h-[2px] w-8 bg-black" />
              <div className="mx-3 h-2.5 w-2.5 border-2 border-black rotate-45 bg-black" />
              <div className="h-[2px] w-8 bg-black" />
            </div>

            {/* Brand Title & Subtitle */}
            <h1 className="font-display font-black text-4xl sm:text-6xl md:text-7xl tracking-tighter uppercase leading-none mb-3 text-black">
              LZ CONSULT
            </h1>

            <p className="text-xs sm:text-sm md:text-base tracking-[0.2em] sm:tracking-[0.28em] uppercase font-bold text-neutral-600">
              Consultoria de marketing para você.
            </p>

            {/* Unboxed Metadata */}
            <div className="mt-3 flex items-center justify-center gap-2 font-mono text-[11px] font-bold text-neutral-500 uppercase tracking-widest">
              <span>MARKETING STRATEGY</span>
              <span aria-hidden="true">·</span>
              <span>PORTFÓLIO 2026</span>
            </div>

            {/* Continuous Scroll Action */}
            <div className="mt-10 flex items-center justify-center gap-3">
              <button
                onClick={() => scrollToSection(1)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-neutral-300 hover:border-black bg-white hover:bg-black hover:text-white text-black text-xs font-bold transition-all whitespace-nowrap shrink-0 group cursor-pointer"
              >
                <span>Apresentação & Drive</span>
                <ArrowDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5" />
              </button>
              <button
                onClick={() => scrollToSection(2)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-bold transition-all whitespace-nowrap shrink-0 group cursor-pointer"
              >
                <span>Cases de Sucesso</span>
                <ArrowDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5" />
              </button>
            </div>
          </motion.div>
        </section>

        {/* ============================================================
            SEÇÃO 2: MEIO — LINKS CANVA E GOOGLE DRIVE
           ============================================================ */}
        <section
          id="apresentacao-drive"
          ref={linksSectionRef}
          className="relative w-full min-h-screen bg-white text-black border-t border-neutral-100 flex flex-col justify-center py-24 sm:py-28 px-4 sm:px-6 scroll-mt-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-6xl mx-auto w-full"
          >
            <div className="max-w-2xl mx-auto text-center mb-10 space-y-2">
              <div className="flex items-center justify-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-500 font-bold">
                <span>01</span>
                <span aria-hidden="true">·</span>
                <span>MATERIAIS ESTRATÉGICOS</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-black uppercase">
                Apresentação & Drive
              </h2>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Acesse a apresentação interativa desenvolvida no Canva ou navegue pelo repositório completo de projetos no Google Drive.
              </p>
            </div>

            <PortfolioHub />

            {/* Smooth Transition Cue into Dark Cases Section */}
            <div className="mt-12 flex items-center justify-center">
              <button
                onClick={() => scrollToSection(2)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-black hover:bg-neutral-800 text-white text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Ver Cases de Sucesso</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </section>

        {/* ============================================================
            SEÇÃO 3: FINAL — CASES DE SUCESSO (PALETA PREDOMINANTEMENTE PRETA + DETALHES BRANCOS)
           ============================================================ */}
        <section
          id="cases-sucesso"
          ref={casesSectionRef}
          className="relative w-full min-h-screen bg-black text-white pt-24 sm:pt-32 pb-12 px-4 sm:px-6 scroll-mt-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <SuccessCases />
          </motion.div>

          {/* PREDOMINANTLY BLACK MONOCHROME FOOTER WITH CRISP WHITE DETAILS */}
          <footer className="bg-black text-white border-t border-white/15 pt-8 mt-24">
            <div className="max-w-6xl mx-auto">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-5 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <LZLogo inverted className="w-7 h-7" />
                  <div>
                    <span className="font-display font-black text-xs tracking-tight text-white uppercase block">
                      LZ CONSULT
                    </span>
                    <span className="text-[11px] text-neutral-400 font-mono">
                      Consultoria de Marketing
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-neutral-400">
                  <a
                    href={canvaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors flex items-center gap-1 whitespace-nowrap shrink-0"
                  >
                    <span>Apresentação Canva</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors flex items-center gap-1 whitespace-nowrap shrink-0"
                  >
                    <span>Google Drive</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    onClick={() => scrollToSection(0)}
                    className="hover:text-white transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                    <span>Voltar ao topo</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-4 text-[11px] text-neutral-500 font-mono">
                <div>© 2026 LZ CONSULT. Todos os direitos reservados.</div>
                <div>MARKETING STRATEGY · PORTFÓLIO</div>
              </div>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
}
