import React, { useState, useEffect, useCallback } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Loader2,
  Play,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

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
// Ordered so the initial 9 items showcase a balanced mix across Destaques, Esporte, and Política
const PORTFOLIO_VIDEOS: DriveVideoItem[] = [
  // --- Initial 9 Featured Showcase (3 Destaques + 3 Esporte + 3 Política) ---
  {
    id: "drive-agenda-aberta",
    fileId: "1uXUF_c0bqmnnuZiw9NkR6ZtkeOvNDHwR",
    title: "Agenda Aberta — Chamada Institucional",
    category: "Destaques",
    series: "Institucional",
    orientation: "vertical",
  },
  {
    id: "drive-trailer-pele",
    fileId: "1HS50EE13kgPdDtShQTfLIMM2nZ993ddR",
    title: "Trailer Pelé — Edição Esportiva",
    category: "Esporte",
    series: "Audiovisual Esportivo",
    orientation: "horizontal",
  },
  {
    id: "drive-juventude-novo-1",
    fileId: "1jykqmHZE7395d2Al8NH8KJR6vVedWNEg",
    title: "Juventude Novo — Campanha 01",
    category: "Política",
    series: "Novo Jovem CE",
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
    id: "drive-vc-1969",
    fileId: "1IAG1oHg0fbfRrFODUeYPXs3ZOUbX2RGp",
    title: "VC 1969 — Corte Especial",
    category: "Esporte",
    series: "Vozão Cast",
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
    id: "drive-dibrecho",
    fileId: "1t9FymJ3yj2zEBLFveyZOUUhgPbiaOUwh",
    title: "Dibrecho — Edição Dinâmica",
    category: "Destaques",
    series: "Social Media",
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
    id: "drive-filiacao-levy",
    fileId: "1HJ4P-vqmHvekHGdIYw9n_x16aYkZ9iRh",
    title: "Vídeo Filiação — Levy",
    category: "Política",
    series: "Campanha",
    orientation: "horizontal",
  },

  // --- Extended Full Catalog (remaining 16 productions) ---
  {
    id: "drive-temer-editorial",
    fileId: "1nMvI40vYfO_bCkuWfkZeqjhMB5dY9xU_",
    title: "Temer — Corte Editorial",
    category: "Destaques",
    series: "Edição de Vídeo",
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
    id: "drive-elmano-ny",
    fileId: "1A_sHv681Dbf1nJgwQNx7ktQDezP1UF__",
    title: "New York — Elmano",
    category: "Política",
    series: "Análise Política",
    orientation: "vertical",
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
    id: "drive-camila-inseguranca",
    fileId: "1owF1skDrP7c2z3-j2LvohMMDJO5jHKWO",
    title: "Camila Bessa — Insegurança",
    category: "Política",
    series: "Segurança Pública",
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

  const openVideoAt = useCallback((idx: number) => {
    setIframeLoaded(false);
    setActiveIndex(idx);
  }, []);

  const closeVideoModal = useCallback(() => {
    setActiveIndex(null);
    setIframeLoaded(false);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || filteredVideos.length === 0) return prev;
      setIframeLoaded(false);
      return (prev - 1 + filteredVideos.length) % filteredVideos.length;
    });
  }, [filteredVideos.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || filteredVideos.length === 0) return prev;
      setIframeLoaded(false);
      return (prev + 1) % filteredVideos.length;
    });
  }, [filteredVideos.length]);

  // Lock background scroll (including iOS Safari touch-scroll) & enable keyboard navigation in modal
  useEffect(() => {
    if (activeIndex === null) return;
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
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyStyle.overflow;
      document.body.style.position = prevBodyStyle.position;
      document.body.style.top = prevBodyStyle.top;
      document.body.style.left = prevBodyStyle.left;
      document.body.style.right = prevBodyStyle.right;
      document.body.style.width = prevBodyStyle.width;
      window.scrollTo(0, scrollY);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, closeVideoModal, goPrev, goNext]);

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
          FULLSCREEN DARK LIGHTBOX PLAYER MODAL (WITH PREV / NEXT)
         ============================================================ */}
      <AnimatePresence>
        {activeVideo && activeIndex !== null && (
          <motion.div
            key="portfolio-video-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeVideoModal}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md overscroll-none touch-none"
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-video-modal-title"
          >
            <motion.div
              key={activeVideo.id}
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full touch-auto ${
                activeVideo.orientation === "vertical" ? "max-w-xl" : "max-w-4xl"
              } rounded-3xl bg-neutral-950 border-2 border-white text-white shadow-[0_32px_90px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col max-h-[92dvh]`}
            >
              {/* Modal Header */}
              <div className="px-5 sm:px-6 py-4 border-b border-white/15 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[11px] font-mono text-neutral-400">
                    <span className="text-white font-bold tabular-nums">
                      {String(activeIndex + 1).padStart(2, "0")} /{" "}
                      {String(filteredVideos.length).padStart(2, "0")}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeVideo.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeVideo.series}</span>
                  </div>
                  <h4
                    id="portfolio-video-modal-title"
                    className="font-display font-bold text-base sm:text-lg text-white truncate mt-0.5"
                  >
                    {activeVideo.title}
                  </h4>
                </div>

                <button
                  type="button"
                  onClick={closeVideoModal}
                  aria-label="Fechar player de vídeo"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white hover:bg-neutral-200 text-black text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Fechar</span>
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Adaptive Player Stage */}
              <div className="relative bg-black flex items-center justify-center p-3 sm:p-5 overflow-hidden">
                <div
                  className={`relative w-full bg-neutral-950 rounded-xl overflow-hidden border border-white/10 ${
                    activeVideo.orientation === "vertical"
                      ? "aspect-[9/16] max-w-[360px] max-h-[66vh]"
                      : "aspect-video"
                  }`}
                >
                  {!iframeLoaded && (
                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 bg-neutral-950 text-neutral-300">
                      <Loader2 className="w-6 h-6 animate-spin text-white" />
                      <span className="font-mono text-xs text-neutral-400">
                        Carregando vídeo...
                      </span>
                    </div>
                  )}

                  <iframe
                    key={activeVideo.fileId}
                    src={`https://drive.google.com/file/d/${encodeURIComponent(
                      activeVideo.fileId
                    )}/preview`}
                    title={activeVideo.title}
                    allow="autoplay; fullscreen; encrypted-media"
                    allowFullScreen
                    onLoad={() => setIframeLoaded(true)}
                    className="w-full h-full border-0"
                  />
                </div>
              </div>

              {/* Modal Bottom Controls: Prev / Next Production */}
              <div className="px-5 sm:px-6 py-3.5 border-t border-white/15 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/25 hover:border-white hover:bg-white text-white hover:text-black text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Anterior</span>
                </button>

                <span className="hidden sm:inline font-mono text-[11px] text-neutral-400">
                  Use ← → para navegar · ESC para fechar
                </span>

                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/25 hover:border-white hover:bg-white text-white hover:text-black text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Próximo</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
