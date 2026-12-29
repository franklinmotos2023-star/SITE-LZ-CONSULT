import React, { useState, useEffect, useLayoutEffect, useCallback, useRef } from "react";
import {
  Film,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  RetroTvStaticOverlay,
  playTvStaticSound,
} from "./RetroTvStaticOverlay";

export type VideoOrientation = "horizontal" | "vertical";
export type VideoCategory = "Destaques" | "Esporte" | "Política";

export interface DriveVideoItem {
  id: string;
  fileId: string;
  title: string;
  category: VideoCategory;
  series: string;
  orientation: VideoOrientation;
}

// Complete catalog of 25 real productions sourced directly from the LZ Consult Google Drive portfolio
const PORTFOLIO_VIDEOS: DriveVideoItem[] = [
  // --- Initial 9 Featured Showcase (Exact Curated Sequence) ---
  {
    id: "drive-trailer-pele",
    fileId: "1HS50EE13kgPdDtShQTfLIMM2nZ993ddR",
    title: "Trailer Pelé — Edição Esportiva",
    category: "Esporte",
    series: "Audiovisual Esportivo",
    orientation: "horizontal",
  },
  {
    id: "drive-vc-1969",
    fileId: "1IAG1oHg0fbfRrFODUeYPXs3ZOUbX2RGp",
    title: "VC 1969 — Corte Especial",
    category: "Esporte",
    series: "Vozão Cast",
    orientation: "vertical",
  },
  {
    id: "drive-gta-franquia",
    fileId: "16k0Jhc-c1ipDwvzNA-rcej6sdoIRr8Zm",
    title: "GTA — A Maior Franquia de Todos os Tempos",
    category: "Destaques",
    series: "Entretenimento",
    orientation: "vertical",
  },
  {
    id: "drive-agenda-aberta",
    fileId: "1uXUF_c0bqmnnuZiw9NkR6ZtkeOvNDHwR",
    title: "Agenda Aberta — Chamada Institucional",
    category: "Destaques",
    series: "Institucional",
    orientation: "vertical",
  },
  {
    id: "drive-filiacao-levy",
    fileId: "1HJ4P-vqmHvekHGdIYw9n_x16aYkZ9iRh",
    title: "Vídeo Filiação — Levy",
    category: "Política",
    series: "Campanha",
    orientation: "horizontal",
  },
  {
    id: "drive-dibrecho",
    fileId: "1t9FymJ3yj2zEBLFveyZOUUhgPbiaOUwh",
    title: "Dibrecho — Edição Dinâmica",
    category: "Destaques",
    series: "Social Media",
    orientation: "vertical",
  },
  {
    id: "drive-temer-editorial",
    fileId: "1nMvI40vYfO_bCkuWfkZeqjhMB5dY9xU_",
    title: "Temer — Corte Editorial",
    category: "Destaques",
    series: "Edição de Vídeo",
    orientation: "horizontal",
  },
  {
    id: "drive-elmano-ny",
    fileId: "1A_sHv681Dbf1nJgwQNx7ktQDezP1UF__",
    title: "New York — Elmano",
    category: "Política",
    series: "Análise Política",
    orientation: "vertical",
  },
  {
    id: "drive-camila-inseguranca",
    fileId: "1owF1skDrP7c2z3-j2LvohMMDJO5jHKWO",
    title: "Camila Bessa — Insegurança",
    category: "Política",
    series: "Segurança Pública",
    orientation: "vertical",
  },

  // --- Extended Full Catalog (remaining 16 productions in original order) ---
  {
    id: "drive-juventude-novo-1",
    fileId: "1jykqmHZE7395d2Al8NH8KJR6vVedWNEg",
    title: "Juventude Novo — Campanha 01",
    category: "Política",
    series: "Novo Jovem CE",
    orientation: "vertical",
  },
  {
    id: "drive-camila-bessa-2",
    fileId: "1zZlj0vw34U_TKYd9KDJVy6QE_fx-6y5B",
    title: "Camila Bessa — Apresentação II",
    category: "Política",
    series: "Posicionamento",
    orientation: "vertical",
  },
  {
    id: "drive-pre-live-2025",
    fileId: "1DE9PyGzddxCraTTVU-vnzafb0pHPL_7I",
    title: "Pré-Live 2025 — Vinheta de Abertura",
    category: "Esporte",
    series: "Transmissão",
    orientation: "horizontal",
  },
  {
    id: "drive-pre-live-chamada",
    fileId: "1Np7inXKUwFr6iwMVUgmo8y9-0LNdx7Ai",
    title: "Pré-Live — Chamada Audiovisual",
    category: "Esporte",
    series: "Transmissão",
    orientation: "horizontal",
  },
  {
    id: "drive-camila-bessa-1",
    fileId: "1Bd4-zTH4SJ9EkXevKgMSe1NRmybwI-K_",
    title: "Camila Bessa — Apresentação I",
    category: "Política",
    series: "Posicionamento",
    orientation: "vertical",
  },
  {
    id: "drive-camila-impostos",
    fileId: "1Xg2ZefiKuD1tEAkiDjmgyqlT3KlH2jBB",
    title: "Camila Bessa — Impostos",
    category: "Política",
    series: "Pauta Econômica",
    orientation: "vertical",
  },
  {
    id: "drive-camila-oposicao",
    fileId: "1dpFJuqFfP-qUELo_YsILfYaVk3zkHmxF",
    title: "Camila Bessa — Oposição",
    category: "Política",
    series: "Posicionamento",
    orientation: "vertical",
  },
  {
    id: "drive-camila-girao",
    fileId: "1yM2rYstAe0sgCmnlMSYfRQdjWg9bsLuI",
    title: "Camila Bessa e Eduardo Girão",
    category: "Política",
    series: "Collab",
    orientation: "vertical",
  },
  {
    id: "drive-juventude-novo-2",
    fileId: "1RJvJcNyLMr_jkf65J9tLsJ6nrRdu8mGn",
    title: "Juventude Novo — Campanha 02",
    category: "Política",
    series: "Novo Jovem CE",
    orientation: "vertical",
  },
  {
    id: "drive-juventude-novo-3",
    fileId: "1iD33TX77MRkpsc8_-Lst-rYmWzqzf1AR",
    title: "Juventude Novo — Campanha 03",
    category: "Política",
    series: "Novo Jovem CE",
    orientation: "vertical",
  },
  {
    id: "drive-evento-novo",
    fileId: "1hSaRJq6zp9wd262zYRigFsgxIzcbcT8e",
    title: "Divulgação de Evento — Novo",
    category: "Política",
    series: "Agenda & Eventos",
    orientation: "vertical",
  },
  {
    id: "drive-carta-magna-2",
    fileId: "155jHdGZuissnehn158_VrKSbzCD3bm2c",
    title: "Carta Magna II",
    category: "Política",
    series: "Editorial",
    orientation: "vertical",
  },
  {
    id: "drive-caso-mantovani",
    fileId: "1fGEqjU0g_MxapX5QuCkjYry7Kk47xOXV",
    title: "Caso Mantovani II",
    category: "Política",
    series: "Documental",
    orientation: "vertical",
  },
  {
    id: "drive-dossie-ep1",
    fileId: "10nlp6E6hoVanygahlril1ruyveYvqCu7",
    title: "Ep. 1 — Dossiê da Esquerda",
    category: "Política",
    series: "Série Editorial",
    orientation: "vertical",
  },
  {
    id: "drive-lula-instituto",
    fileId: "1ZM-TNzhvuS7mXALwf-P06FDEro9-cOVB",
    title: "Instituto — Especial 15.04",
    category: "Política",
    series: "Análise Política",
    orientation: "vertical",
  },
  {
    id: "drive-regime-desagradavel",
    fileId: "1VUyDT8fG4X6iDoCcIxZTEcHPfjCWaDhq",
    title: "Regime Desagradável — Corte Editorial",
    category: "Política",
    series: "Opinião",
    orientation: "vertical",
  },
];

type FilterTab = "Todos" | VideoCategory | "Widescreen";

const INITIAL_VISIBLE_COUNT = 9;

export const DriveVideoGallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterTab>("Todos");
  const [showAll, setShowAll] = useState<boolean>(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [iframeLoaded, setIframeLoaded] = useState<boolean>(false);
  const [thumbStage, setThumbStage] = useState<Record<string, "local" | "proxy" | "failed">>({});

  // Vintage CRT TV static & channel-switch states
  const [tvStaticActive, setTvStaticActive] = useState<boolean>(false);
  const [tvStaticChannel, setTvStaticChannel] = useState<number>(1);
  const [tvStaticLabel, setTvStaticLabel] = useState<string>("SINTONIZANDO...");
  const [showCornerOsd, setShowCornerOsd] = useState<boolean>(false);
  const [dialRotation, setDialRotation] = useState<number>(0);
  const [tvMuted, setTvMuted] = useState<boolean>(false);

  const switchTimerRef = useRef<number | null>(null);
  const minStaticTimerRef = useRef<number | null>(null);
  const maxStaticTimerRef = useRef<number | null>(null);
  const osdTimerRef = useRef<number | null>(null);
  const minStaticPassedRef = useRef<boolean>(false);
  const iframeReadyRef = useRef<boolean>(false);

  // Track exact inner CRT screen width so vertical Drive /preview iframes render in a clean 405x720 logical frame
  const screenViewportRef = useRef<HTMLDivElement | null>(null);
  const [screenWidth, setScreenWidth] = useState<number>(0);

  useLayoutEffect(() => {
    const el = screenViewportRef.current;
    if (!el || activeIndex === null) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0) setScreenWidth(rect.width);
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, [activeIndex]);

  const clearTvTimers = useCallback(() => {
    if (switchTimerRef.current !== null) {
      window.clearTimeout(switchTimerRef.current);
      switchTimerRef.current = null;
    }
    if (minStaticTimerRef.current !== null) {
      window.clearTimeout(minStaticTimerRef.current);
      minStaticTimerRef.current = null;
    }
    if (maxStaticTimerRef.current !== null) {
      window.clearTimeout(maxStaticTimerRef.current);
      maxStaticTimerRef.current = null;
    }
    if (osdTimerRef.current !== null) {
      window.clearTimeout(osdTimerRef.current);
      osdTimerRef.current = null;
    }
  }, []);

  const flashCornerChannelOsd = useCallback(() => {
    if (osdTimerRef.current !== null) {
      window.clearTimeout(osdTimerRef.current);
    }
    setShowCornerOsd(true);
    osdTimerRef.current = window.setTimeout(() => {
      setShowCornerOsd(false);
    }, 1800);
  }, []);

  const finishTuningIfReady = useCallback(() => {
    if (minStaticPassedRef.current && iframeReadyRef.current) {
      setTvStaticActive(false);
      if (maxStaticTimerRef.current !== null) {
        window.clearTimeout(maxStaticTimerRef.current);
        maxStaticTimerRef.current = null;
      }
      flashCornerChannelOsd();
    }
  }, [flashCornerChannelOsd]);

  const startTuningBurst = useCallback(
    (channelNum: number, label: string, minMs = 620, maxMs = 2400) => {
      minStaticPassedRef.current = false;
      iframeReadyRef.current = false;
      setTvStaticChannel(channelNum);
      setTvStaticLabel(label);
      setTvStaticActive(true);
      setShowCornerOsd(false);

      if (!tvMuted) {
        playTvStaticSound(380, 0.045);
      }

      if (minStaticTimerRef.current !== null) {
        window.clearTimeout(minStaticTimerRef.current);
      }
      minStaticTimerRef.current = window.setTimeout(() => {
        minStaticPassedRef.current = true;
        finishTuningIfReady();
      }, minMs);

      if (maxStaticTimerRef.current !== null) {
        window.clearTimeout(maxStaticTimerRef.current);
      }
      maxStaticTimerRef.current = window.setTimeout(() => {
        setTvStaticActive(false);
        flashCornerChannelOsd();
      }, maxMs);
    },
    [tvMuted, finishTuningIfReady, flashCornerChannelOsd]
  );

  useEffect(() => {
    return () => clearTvTimers();
  }, [clearTvTimers]);

  const filteredVideos = PORTFOLIO_VIDEOS.filter((v) => {
    if (activeFilter === "Todos") return true;
    if (activeFilter === "Widescreen") return v.orientation === "horizontal";
    return v.category === activeFilter;
  });

  const visibleVideos =
    activeFilter === "Todos" && !showAll
      ? filteredVideos.slice(0, INITIAL_VISIBLE_COUNT)
      : filteredVideos;

  const activeVideo =
    activeIndex !== null && filteredVideos[activeIndex]
      ? filteredVideos[activeIndex]
      : null;

  const openVideoAt = useCallback(
    (idx: number) => {
      clearTvTimers();
      setIframeLoaded(false);
      setActiveIndex(idx);
      setDialRotation((deg) => deg + 30);
      startTuningBurst(idx + 1, "SINTONIZANDO...", 680, 2500);
    },
    [clearTvTimers, startTuningBurst]
  );

  const closeVideoModal = useCallback(() => {
    clearTvTimers();
    setTvStaticActive(false);
    setShowCornerOsd(false);
    setActiveIndex(null);
    setIframeLoaded(false);
  }, [clearTvTimers]);

  const switchChannelBy = useCallback(
    (delta: number) => {
      if (activeIndex === null || filteredVideos.length === 0) return;
      const nextIdx =
        (activeIndex + delta + filteredVideos.length) % filteredVideos.length;

      clearTvTimers();
      setDialRotation((deg) => deg + (delta > 0 ? 30 : -30));
      // Immediately cover current channel with TV static before changing source
      startTuningBurst(nextIdx + 1, "MUDANDO CANAL...", 780, 2600);

      switchTimerRef.current = window.setTimeout(() => {
        setIframeLoaded(false);
        setActiveIndex(nextIdx);
      }, 280);
    },
    [activeIndex, filteredVideos.length, clearTvTimers, startTuningBurst]
  );

  const goPrev = useCallback(() => switchChannelBy(-1), [switchChannelBy]);
  const goNext = useCallback(() => switchChannelBy(1), [switchChannelBy]);

  const handleIframeLoad = useCallback(() => {
    setIframeLoaded(true);
    iframeReadyRef.current = true;
    finishTuningIfReady();
  }, [finishTuningIfReady]);

  const isModalOpen = activeIndex !== null;

  // Lock background scroll cleanly while TV modal is open (never re-runs on channel switch)
  useEffect(() => {
    if (!isModalOpen) return;
    const scrollY = window.scrollY;
    const prevBodyStyle = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      width: document.body.style.width,
    };
    const prevHtmlOverflow = document.documentElement.style.overflow;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyStyle.overflow;
      document.body.style.position = prevBodyStyle.position;
      document.body.style.top = prevBodyStyle.top;
      document.body.style.left = prevBodyStyle.left;
      document.body.style.right = prevBodyStyle.right;
      document.body.style.width = prevBodyStyle.width;
      window.scrollTo(0, scrollY);
    };
  }, [isModalOpen]);

  // Enable keyboard channel navigation while TV modal is open
  useEffect(() => {
    if (!isModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeVideoModal();
      } else if (e.key === "ArrowLeft") {
        goPrev();
      } else if (e.key === "ArrowRight") {
        goNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isModalOpen, closeVideoModal, goPrev, goNext]);

  const handleThumbError = (fileId: string) => {
    setThumbStage((prev) => {
      const current = prev[fileId] ?? "local";
      if (current === "local") {
        return { ...prev, [fileId]: "proxy" };
      }
      return { ...prev, [fileId]: "failed" };
    });
  };

  const filterTabs: Array<{ key: FilterTab; label: string; count: number }> = [
    { key: "Todos", label: "Todos", count: PORTFOLIO_VIDEOS.length },
    {
      key: "Destaques",
      label: "Destaques",
      count: PORTFOLIO_VIDEOS.filter((v) => v.category === "Destaques").length,
    },
    {
      key: "Esporte",
      label: "Esporte",
      count: PORTFOLIO_VIDEOS.filter((v) => v.category === "Esporte").length,
    },
    {
      key: "Política",
      label: "Política",
      count: PORTFOLIO_VIDEOS.filter((v) => v.category === "Política").length,
    },
    {
      key: "Widescreen",
      label: "Widescreen 16:9",
      count: PORTFOLIO_VIDEOS.filter((v) => v.orientation === "horizontal").length,
    },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Filter Controls Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-neutral-200">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-neutral-100 rounded-xl border border-neutral-200">
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setActiveFilter(tab.key);
                setActiveIndex(null);
              }}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                activeFilter === tab.key
                  ? "bg-black text-white shadow-sm"
                  : "text-neutral-600 hover:text-black"
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 tabular-nums">
          <span>
            Exibindo <strong className="text-black">{visibleVideos.length}</strong> de{" "}
            <strong className="text-black">{filteredVideos.length}</strong> produções
          </span>
        </div>
      </div>

      {/* Responsive 3-Column Editorial Media Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleVideos.map((video, idx) => {
          const stage = thumbStage[video.fileId] ?? "local";
          const displayIndex = String(idx + 1).padStart(2, "0");
          const isVertical = video.orientation === "vertical";

          return (
            <motion.div
              key={video.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => openVideoAt(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openVideoAt(idx);
                }
              }}
              aria-label={`Assistir ${video.title}`}
              className="group relative bg-white border-2 border-black rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:shadow-[8px_8px_0px_0px_#000000] hover:-translate-x-0.5 hover:-translate-y-0.5 cursor-pointer text-left"
            >
              {/* Crisp 4:3 Editorial Cover Frame with Face-Safe Framing */}
              <div className="relative aspect-[4/3] w-full bg-neutral-950 overflow-hidden">
                {stage !== "failed" ? (
                  <img
                    src={
                      stage === "local"
                        ? `/drive-thumbs/${encodeURIComponent(video.fileId)}.jpg`
                        : `/api/drive-thumbnail/${encodeURIComponent(video.fileId)}`
                    }
                    alt={video.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => handleThumbError(video.fileId)}
                    className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                      isVertical ? "object-[50%_22%]" : "object-center"
                    }`}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-neutral-900 via-neutral-950 to-black text-neutral-300 p-4 text-center">
                    <Film className="w-7 h-7 text-white/80" />
                    <span className="font-mono text-[11px] text-neutral-400">
                      {video.category} · {isVertical ? "9:16" : "16:9"}
                    </span>
                  </div>
                )}

                {/* Measured Contrast Scrim & Centered Play Trigger */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110">
                    <Play className="w-5 h-5 fill-black ml-0.5" />
                  </span>
                </div>

                {/* Unboxed Media Index & Aspect Metadata over Bottom Scrim */}
                <div className="absolute inset-x-0 bottom-0 px-4 py-2.5 flex items-center justify-between text-[11px] font-mono text-white/95">
                  <span className="tabular-nums font-bold">{displayIndex}</span>
                  <span>{isVertical ? "Vertical 9:16" : "Widescreen 16:9"}</span>
                </div>
              </div>

              {/* Clean Typographic Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-neutral-500">
                    <span className="text-black font-semibold">{video.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{video.series}</span>
                  </div>
                  <h3 className="mt-1.5 font-display font-bold text-base text-black leading-snug line-clamp-2">
                    {video.title}
                  </h3>
                </div>

                <div className="pt-3 border-t border-neutral-200 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-black group-hover:underline underline-offset-4">
                    <span>Assistir produção</span>
                    <Play className="w-3 h-3 fill-black" />
                  </span>
                  <span className="font-mono text-[11px] text-neutral-400 tabular-nums">
                    {isVertical ? "Reels" : "HD"}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Expand / Collapse Full 25-Video Catalog when on "Todos" */}
      {activeFilter === "Todos" && filteredVideos.length > INITIAL_VISIBLE_COUNT && (
        <div className="mt-10 flex items-center justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-black bg-white hover:bg-black text-black hover:text-white text-xs font-bold transition-all whitespace-nowrap cursor-pointer"
          >
            <span>
              {showAll
                ? "Mostrar apenas os 9 destaques"
                : `Ver acervo completo (${filteredVideos.length} produções)`}
            </span>
          </button>
        </div>
      )}

      {/* ============================================================
          VINTAGE CRT TELEVISION MODAL (WITH RABBIT-EAR ANTENNAS & STATIC)
         ============================================================ */}
      <AnimatePresence>
        {activeVideo && activeIndex !== null && (
          <motion.div
            key="portfolio-video-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeVideoModal}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md overscroll-none touch-none"
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-video-modal-title"
          >
            {/* Unified Vintage TV Assembly (Antennas + Cabinet + Feet) */}
            <motion.div
              key="retro-tv-shell"
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full touch-auto flex flex-col items-center max-h-[96dvh] ${
                activeVideo.orientation === "vertical"
                  ? "max-w-[390px] sm:max-w-[440px]"
                  : "max-w-[800px]"
              }`}
            >
              {/* Classic V-Shaped Telescoping Rabbit-Ear Antennas */}
              <div
                aria-hidden="true"
                className="relative w-36 sm:w-52 h-11 sm:h-16 shrink-0 -mb-1 pointer-events-none select-none z-0"
              >
                <svg
                  viewBox="0 0 220 72"
                  className="w-full h-full overflow-visible"
                  fill="none"
                >
                  <defs>
                    <linearGradient id="tvAntennaChrome" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#737373" />
                      <stop offset="45%" stopColor="#f5f5f5" />
                      <stop offset="100%" stopColor="#525252" />
                    </linearGradient>
                    <radialGradient id="tvAntennaBase" cx="50%" cy="35%" r="65%">
                      <stop offset="0%" stopColor="#525252" />
                      <stop offset="100%" stopColor="#171717" />
                    </radialGradient>
                  </defs>

                  {/* Left antenna telescoping rod */}
                  <line
                    x1="103"
                    y1="58"
                    x2="26"
                    y2="8"
                    stroke="url(#tvAntennaChrome)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <line
                    x1="103"
                    y1="58"
                    x2="66"
                    y2="34"
                    stroke="#a3a3a3"
                    strokeWidth="4.6"
                    strokeLinecap="round"
                  />
                  <circle cx="24" cy="7" r="4.5" fill="#e5e5e5" stroke="#262626" strokeWidth="1.2" />

                  {/* Right antenna telescoping rod */}
                  <line
                    x1="117"
                    y1="58"
                    x2="194"
                    y2="8"
                    stroke="url(#tvAntennaChrome)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <line
                    x1="117"
                    y1="58"
                    x2="154"
                    y2="34"
                    stroke="#a3a3a3"
                    strokeWidth="4.6"
                    strokeLinecap="round"
                  />
                  <circle cx="196" cy="7" r="4.5" fill="#e5e5e5" stroke="#262626" strokeWidth="1.2" />

                  {/* Central swivel turret dome */}
                  <ellipse cx="110" cy="67" rx="22" ry="7" fill="#0a0a0a" />
                  <path
                    d="M90 67 C90 54, 130 54, 130 67 Z"
                    fill="url(#tvAntennaBase)"
                    stroke="#525252"
                    strokeWidth="1.2"
                  />
                  <circle cx="110" cy="60" r="3" fill="#a3a3a3" />
                </svg>
              </div>

              {/* Vintage CRT Television Cabinet Body */}
              <div className="relative z-10 w-full flex flex-col overflow-hidden max-h-[calc(96dvh-3.5rem)] rounded-[24px] sm:rounded-[32px] bg-gradient-to-b from-neutral-800 via-neutral-900 to-neutral-950 border-[3px] border-neutral-500/80 p-3 sm:p-4 text-white shadow-[0_36px_90px_rgba(0,0,0,0.92),inset_0_2px_1px_rgba(255,255,255,0.22),inset_0_-6px_14px_rgba(0,0,0,0.75)]">
                {/* Brushed Metallic Corner Screws */}
                <span aria-hidden="true" className="hidden sm:block absolute top-3 left-3 w-2 h-2 rounded-full bg-neutral-700 border border-neutral-500/70 shadow-inner" />
                <span aria-hidden="true" className="hidden sm:block absolute top-3 right-3 w-2 h-2 rounded-full bg-neutral-700 border border-neutral-500/70 shadow-inner" />
                <span aria-hidden="true" className="hidden sm:block absolute bottom-3 left-3 w-2 h-2 rounded-full bg-neutral-700 border border-neutral-500/70 shadow-inner" />
                <span aria-hidden="true" className="hidden sm:block absolute bottom-3 right-3 w-2 h-2 rounded-full bg-neutral-700 border border-neutral-500/70 shadow-inner" />

                {/* Top Television Header Strip */}
                <div className="shrink-0 px-2 sm:px-3 pb-2.5 sm:pb-3 border-b border-white/10 flex items-center justify-between gap-2.5">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono text-neutral-400 truncate">
                      <span className="text-emerald-300 font-bold tabular-nums tracking-wider shrink-0">
                        CH {String(activeIndex + 1).padStart(2, "0")}/
                        {String(filteredVideos.length).padStart(2, "0")}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{activeVideo.category}</span>
                      <span aria-hidden="true" className="hidden sm:inline">·</span>
                      <span className="hidden sm:inline truncate">{activeVideo.series}</span>
                    </div>
                    <h4
                      id="portfolio-video-modal-title"
                      className="font-display font-bold text-sm sm:text-base text-white truncate mt-0.5"
                    >
                      {activeVideo.title}
                    </h4>
                  </div>

                  <button
                    type="button"
                    onClick={closeVideoModal}
                    aria-label="Desligar e fechar TV"
                    className="inline-flex items-center justify-center gap-1.5 w-9 h-9 sm:w-auto sm:h-auto sm:px-3.5 sm:py-1.5 rounded-lg bg-white hover:bg-neutral-200 text-black text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-sm"
                  >
                    <span className="hidden sm:inline">Fechar</span>
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Recessed Curved CRT Screen Well — Outer Bezel Separated from Pure Aspect Viewport */}
                <div className="flex-1 min-h-0 flex items-center justify-center py-2.5 sm:py-3.5 px-0.5 sm:px-2">
                  <div
                    className={`mx-auto max-w-full p-[5px] sm:p-[7px] rounded-[22px] sm:rounded-[28px] bg-neutral-950 ring-1 ring-white/15 shadow-[inset_0_4px_20px_rgba(0,0,0,0.95),0_2px_0_rgba(255,255,255,0.12)] ${
                      !tvStaticActive && iframeLoaded ? "crt-tune-in" : ""
                    }`}
                  >
                    <div
                      ref={screenViewportRef}
                      className={`relative max-w-full rounded-[17px] sm:rounded-[21px] bg-black overflow-hidden ${
                        activeVideo.orientation === "vertical"
                          ? "w-[min(calc(100vw-3.25rem),calc(56dvh*9/16))] sm:w-[min(360px,calc(62dvh*9/16))] aspect-[9/16]"
                          : "w-[min(calc(100vw-3.25rem),calc(56dvh*16/9))] sm:w-[min(740px,calc(62dvh*16/9))] aspect-video"
                      }`}
                    >
                      {/* Embedded Google Drive Video Player
                          Vertical videos ALWAYS use a stable 405x720 (exact 9:16) logical frame scaled to fit,
                          preventing Drive's narrow-player left offset and right-edge crop without remounting. */}
                      <div
                        className={
                          activeVideo.orientation === "vertical"
                            ? "absolute top-0 left-0 w-[405px] h-[720px] origin-top-left"
                            : "absolute inset-0 w-full h-full"
                        }
                        style={
                          activeVideo.orientation === "vertical"
                            ? {
                                transform: `scale(${
                                  screenWidth > 0 ? screenWidth / 405 : 1
                                })`,
                              }
                            : undefined
                        }
                      >
                        <iframe
                          key={activeVideo.fileId}
                          src={`https://drive.google.com/file/d/${encodeURIComponent(
                            activeVideo.fileId
                          )}/preview`}
                          title={activeVideo.title}
                          scrolling="no"
                          allow="autoplay; fullscreen; encrypted-media"
                          allowFullScreen
                          onLoad={handleIframeLoad}
                          className="block w-full h-full border-0 relative z-0"
                        />
                      </div>

                      {/* Ultra-subtle curved CRT glass scanlines & edge vignette (clicks pass through) */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-10 crt-vignette"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-10 crt-scanlines opacity-15"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-br from-white/[0.06] via-transparent to-transparent"
                      />

                      {/* Brief Retro Corner Channel Readout after tuning in */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute top-2.5 right-3 z-10 font-mono text-xs sm:text-sm font-black tracking-[0.18em] text-emerald-300 drop-shadow-[0_0_8px_rgba(110,231,183,0.9)] transition-opacity duration-500 ${
                          showCornerOsd && !tvStaticActive ? "opacity-95" : "opacity-0"
                        }`}
                      >
                        CH {String(activeIndex + 1).padStart(2, "0")}
                      </div>

                      {/* Real Animated CRT Static Snow Burst on Open & Channel Switch */}
                      <RetroTvStaticOverlay
                        active={tvStaticActive}
                        channelNumber={tvStaticChannel}
                        label={tvStaticLabel}
                      />
                    </div>
                  </div>
                </div>

                {/* Unified Lower Control Deck — Identical & Rock-Solid on Mobile, Vertical, and Horizontal */}
                <div className="shrink-0 pt-2.5 sm:pt-3 px-1 sm:px-3 border-t border-white/10 grid grid-cols-[auto_1fr_auto] items-center gap-3">
                  {/* Remote Control Previous Channel Icon Button */}
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Canal anterior"
                    title="Anterior"
                    className="w-11 h-11 rounded-xl border border-neutral-500/80 bg-neutral-900 hover:border-white hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors cursor-pointer shrink-0 shadow-[0_3px_8px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.16)] active:scale-95"
                  >
                    <SkipBack className="w-4 h-4 fill-current" />
                  </button>

                  {/* Center Authentic TV Hardware Controls (Fits cleanly even inside 320px mobile & vertical TV) */}
                  <div className="flex items-center justify-center gap-3 min-w-0">
                    <button
                      type="button"
                      onClick={() => setTvMuted((m) => !m)}
                      aria-label={tvMuted ? "Ativar som de chiado da TV" : "Silenciar som de chiado da TV"}
                      title={tvMuted ? "Ativar chiado" : "Silenciar chiado"}
                      className="w-9 h-9 rounded-full border border-neutral-700 bg-neutral-900 hover:border-white/70 text-neutral-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                    >
                      {tvMuted ? (
                        <VolumeX className="w-4 h-4" />
                      ) : (
                        <Volume2 className="w-4 h-4" />
                      )}
                    </button>

                    {/* Rotating Channel Dial Knob */}
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Girar seletor para próximo canal"
                      title="Trocar canal"
                      className="relative w-9 h-9 rounded-full bg-gradient-to-b from-neutral-600 to-neutral-950 border border-neutral-500 shadow-[0_3px_6px_rgba(0,0,0,0.7),inset_0_1px_1px_rgba(255,255,255,0.3)] flex items-center justify-center cursor-pointer transition-transform duration-300 ease-out shrink-0"
                      style={{ transform: `rotate(${dialRotation}deg)` }}
                    >
                      <span className="w-[2px] h-3 bg-white rounded-full -translate-y-1.5" />
                    </button>
                  </div>

                  {/* Remote Control Next Channel Icon Button */}
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Próximo canal"
                    title="Próximo"
                    className="w-11 h-11 rounded-xl border border-neutral-500/80 bg-neutral-900 hover:border-white hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors cursor-pointer shrink-0 shadow-[0_3px_8px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.16)] active:scale-95"
                  >
                    <SkipForward className="w-4 h-4 fill-current" />
                  </button>
                </div>
              </div>

              {/* Classic Stubby Vintage TV Feet */}
              <div
                aria-hidden="true"
                className="w-full px-12 sm:px-20 flex items-center justify-between -mt-0.5 pointer-events-none shrink-0"
              >
                <div className="w-10 sm:w-14 h-2 sm:h-3 rounded-b-lg bg-gradient-to-b from-neutral-900 to-black border-x border-b border-neutral-600/60 shadow-lg" />
                <div className="w-10 sm:w-14 h-2 sm:h-3 rounded-b-lg bg-gradient-to-b from-neutral-900 to-black border-x border-b border-neutral-600/60 shadow-lg" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
