import React, { useState, useEffect, useCallback } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Maximize2,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

export type ImageCategory = "Social Media" | "Thumbnails" | "Fut Cearense";
export type ImageFormat = "1:1" | "4:5" | "16:9" | "4:3";

export interface DriveImageItem {
  id: string;
  fileId: string;
  title: string;
  category: ImageCategory;
  series: string;
  format: ImageFormat;
  width: number;
  height: number;
}

// Complete catalog of 40 real graphic design pieces from the LZ Consult Google Drive image portfolio
// First 12 items curated for a balanced visual mix across Social Media, Thumbnails, and Fut Cearense
const PORTFOLIO_IMAGES: DriveImageItem[] = [
  // --- Initial 12 Curated Showcase ---
  {
    id: "img-magic-vina",
    fileId: "1UiDuI49ajOyQkSk-VKZ7OQrmOcg_sHMd",
    title: "Magic Vina — Arte Especial",
    category: "Social Media",
    series: "Direção Criativa",
    format: "1:1",
    width: 1080,
    height: 1080,
  },
  {
    id: "img-thumb-campeao",
    fileId: "1VPrvaBuL-0nUX8o_U2DbOtHJhZpGXWvn",
    title: "Campeão — Thumbnail Especial",
    category: "Thumbnails",
    series: "YouTube 16:9",
    format: "16:9",
    width: 1280,
    height: 720,
  },
  {
    id: "img-fut-saulo-mineiro",
    fileId: "18_lSqEP-Esx5KSrOItQrkdHOr957BXFd",
    title: "Saulo Mineiro — Artilheiro do Ceará",
    category: "Fut Cearense",
    series: "Colagem Editorial",
    format: "1:1",
    width: 1080,
    height: 1080,
  },
  {
    id: "img-caverna-sula",
    fileId: "1TSWJDcDhKXdrZskhO1zaqDrRt24UnrOU",
    title: "Caverna Sula — Sul-Americana",
    category: "Social Media",
    series: "Matchday",
    format: "4:5",
    width: 1400,
    height: 1750,
  },
  {
    id: "img-fut-tropa-dvd",
    fileId: "14x0QUFYPCVa5ltCj1as-eiv1D452cQ2V",
    title: "Tropa do DVD — David",
    category: "Fut Cearense",
    series: "Colagem Editorial",
    format: "1:1",
    width: 1080,
    height: 1080,
  },
  {
    id: "img-guia-brasileirao",
    fileId: "1TjJVd1hLb81QyuAsszqZMmiYpsds94Hc",
    title: "Guia do Brasileirão — Thumbnail",
    category: "Thumbnails",
    series: "YouTube 16:9",
    format: "16:9",
    width: 1280,
    height: 720,
  },
  {
    id: "img-house-of-castro",
    fileId: "1eMeZ-v8XM6M0-4sdYjS-zEALxR7whds4",
    title: "House of Castro — Poster Editorial",
    category: "Social Media",
    series: "Editorial",
    format: "1:1",
    width: 1080,
    height: 1080,
  },
  {
    id: "img-fut-107-anos",
    fileId: "1LUi57umWHHWFPbhGm_kHZj5VEr03JVsW",
    title: "Ceará SC — 107 Anos de História",
    category: "Fut Cearense",
    series: "Especial Histórico",
    format: "1:1",
    width: 1080,
    height: 1080,
  },
  {
    id: "img-thumb-cne-quartas",
    fileId: "13DGT4s7iOus2ZbqE_AGwgbZ6PhPCCkb0",
    title: "Copa do Nordeste — Quartas de Final",
    category: "Thumbnails",
    series: "YouTube 16:9",
    format: "16:9",
    width: 1280,
    height: 720,
  },
  {
    id: "img-escalacao-csc",
    fileId: "1XuaGicUTjYjPc7yXERvSQruossvTCjM4",
    title: "Escalação CSC — Conceito Editorial",
    category: "Social Media",
    series: "Matchday",
    format: "4:5",
    width: 1400,
    height: 1750,
  },
  {
    id: "img-fut-classico-pixel",
    fileId: "1CQ0YlaPvWdT5JUnMF9lVXeD9LKjttfyq",
    title: "Clássico-Rei — Copa do Brasil",
    category: "Fut Cearense",
    series: "Direção Criativa",
    format: "1:1",
    width: 1080,
    height: 1080,
  },
  {
    id: "img-lucho-thumb",
    fileId: "1b5kvxC6Ss036LW6Kz5rCrdScXgDV5BSO",
    title: "Lucho Anunciado — Thumbnail",
    category: "Thumbnails",
    series: "Vozão Cast",
    format: "16:9",
    width: 1280,
    height: 720,
  },

  // --- Extended Full Catalog (remaining 28 pieces) ---
  {
    id: "img-vina-craque",
    fileId: "1mnTNb-GZOAKlEomKlSU-sz163QD_mRaN",
    title: "Vina Craque — Destaque Individual",
    category: "Social Media",
    series: "Direção Criativa",
    format: "1:1",
    width: 1400,
    height: 1400,
  },
  {
    id: "img-sula-oitavas",
    fileId: "1t13remYPE-S7OOZQamnYbgTGzCwA2HQJ",
    title: "Sul-Americana — Oitavas de Final",
    category: "Social Media",
    series: "Matchday",
    format: "4:5",
    width: 1400,
    height: 1575,
  },
  {
    id: "img-fut-semifinal",
    fileId: "1LYuPtmQ2aSvGBkVzqkSWjrOmERqU7qUq",
    title: "Semifinal — Ferroviário x Ceará",
    category: "Fut Cearense",
    series: "Matchday",
    format: "1:1",
    width: 1080,
    height: 1080,
  },
  {
    id: "img-vc-na-copa-thumb",
    fileId: "10qHf3eruwEnT4lL2usJy1R7qflOopQ7P",
    title: "Vozão Cast na Copa — Thumbnail",
    category: "Thumbnails",
    series: "Vozão Cast",
    format: "16:9",
    width: 1280,
    height: 720,
  },
  {
    id: "img-lucho-gonzalez",
    fileId: "1Euqf2D6USETzeA7Qb0OOTsQmWRCfO5eS",
    title: "Lucho González — Anúncio Oficial",
    category: "Social Media",
    series: "Vozão Cast",
    format: "4:5",
    width: 1080,
    height: 1350,
  },
  {
    id: "img-fut-campeoes-linha",
    fileId: "1kGF35JBUdLW63Bkk_9JhmI9MQrANHXEp",
    title: "Campeões Cearenses — 1915 a 2021",
    category: "Fut Cearense",
    series: "Infográfico",
    format: "1:1",
    width: 750,
    height: 747,
  },
  {
    id: "img-despedida-vina",
    fileId: "1P7uO7zAeoizz1C1uH_7_JzmzGMC9BbdQ",
    title: "Despedida Vina — Homenagem",
    category: "Social Media",
    series: "Editorial",
    format: "4:5",
    width: 1400,
    height: 1726,
  },
  {
    id: "img-thumb-ceara-indep",
    fileId: "16xFBYNqSw3HZ9yrhc23qDloAcMJ-TqSH",
    title: "Ceará x Independiente — Thumbnail",
    category: "Thumbnails",
    series: "YouTube 16:9",
    format: "16:9",
    width: 1280,
    height: 720,
  },
  {
    id: "img-guilherme-castilho",
    fileId: "1FxWHduUD5h0lM8vpLTy3oAHBMDRJXp33",
    title: "Guilherme Castilho — Arte Individual",
    category: "Social Media",
    series: "Vozão Cast",
    format: "4:5",
    width: 1080,
    height: 1350,
  },
  {
    id: "img-retrospecto-pedro-raul",
    fileId: "17WllskJDfmcZNjj1tFEdCIQayy1KnvLJ",
    title: "Retrospecto Pedro Raul — Números",
    category: "Social Media",
    series: "Estatísticas",
    format: "4:5",
    width: 1080,
    height: 1350,
  },
  {
    id: "img-plantao-vc",
    fileId: "1OiI1MMbQhHceaw_eKsB-dDW91cmsnl2d",
    title: "Plantão Vozão Cast — Thumbnail",
    category: "Thumbnails",
    series: "Transmissão",
    format: "16:9",
    width: 1280,
    height: 720,
  },
  {
    id: "img-artilheiros-gringos",
    fileId: "1f4O0gf4R8IkwHzmMVBVuFWOGmgg1rfD5",
    title: "Artilheiros Gringos — Ceará Stats",
    category: "Social Media",
    series: "Estatísticas",
    format: "1:1",
    width: 1080,
    height: 1080,
  },
  {
    id: "img-contratado-lindoso",
    fileId: "1b57cM5EEUaCKup3aZZIjC3rFb9yW4HzE",
    title: "Rodrigo Lindoso — Contratação",
    category: "Social Media",
    series: "Mercado da Bola",
    format: "1:1",
    width: 1080,
    height: 1080,
  },
  {
    id: "img-eleicao-csc",
    fileId: "16Yq6qRKjhxhbsFJ4JAaTm597-odJsN8e",
    title: "Eleição CSC — Cobertura Ao Vivo",
    category: "Thumbnails",
    series: "Transmissão",
    format: "16:9",
    width: 1280,
    height: 720,
  },
  {
    id: "img-pre-jogo-classico",
    fileId: "1lCF2kOxjSPhCXpbNVfDtPvI1l6qpP55-",
    title: "Pré-Jogo — Clássico-Rei",
    category: "Social Media",
    series: "Matchday",
    format: "1:1",
    width: 1080,
    height: 1080,
  },
  {
    id: "img-calendario-maio",
    fileId: "1HC5Jn42ZbLHSjaRBokoPmWOWNfkpcYZa",
    title: "Calendário de Maio — Agenda de Jogos",
    category: "Social Media",
    series: "Agenda",
    format: "1:1",
    width: 1400,
    height: 1400,
  },
  {
    id: "img-thumb-pos2rodada",
    fileId: "18oWtVjuWuDSkVNcsTX16TGdLskYDOzBk",
    title: "Pós-Jogo 2ª Rodada — Thumbnail",
    category: "Thumbnails",
    series: "YouTube 16:9",
    format: "16:9",
    width: 1280,
    height: 720,
  },
  {
    id: "img-vc-noticia-2026",
    fileId: "1mCW1u7w50yVQcMpe68eM2c-CltDvqM8q",
    title: "Notícia 2026 — Cobertura Vozão Cast",
    category: "Social Media",
    series: "Vozão Cast",
    format: "4:5",
    width: 1080,
    height: 1350,
  },
  {
    id: "img-vc-noticia-jp",
    fileId: "18UUnqP10RqeEItDDstR75rA3q2C-iPV9",
    title: "Notícia Especial — Plantão VC",
    category: "Social Media",
    series: "Vozão Cast",
    format: "4:5",
    width: 1080,
    height: 1350,
  },
  {
    id: "img-thumb-posjogo-2110",
    fileId: "1WOdpBu7pazKEGSEu1OfLZSbV_14Q9-YG",
    title: "Pós-Jogo 21/10 — Thumbnail",
    category: "Thumbnails",
    series: "YouTube 16:9",
    format: "16:9",
    width: 1280,
    height: 720,
  },
  {
    id: "img-ph-vc",
    fileId: "1N3Xcu8MYpnHeMnzrzx1Eh9Llik3n9Zcd",
    title: "PH — Arte Especial Vozão Cast",
    category: "Social Media",
    series: "Vozão Cast",
    format: "4:5",
    width: 1080,
    height: 1350,
  },
  {
    id: "img-matheus-peixoto",
    fileId: "1TrEwI9-q29dhuWwS3qmUT5fiDG3FOGJR",
    title: "Matheus Peixoto — Vozão Cast",
    category: "Social Media",
    series: "Vozão Cast",
    format: "1:1",
    width: 1080,
    height: 1080,
  },
  {
    id: "img-desde-2001",
    fileId: "1_lbnuiOlwd_NG5p6C1SS_moxdFpr_ZAH",
    title: "Desde 2001 — Memória Alvinegra",
    category: "Social Media",
    series: "História",
    format: "4:3",
    width: 1400,
    height: 1050,
  },
  {
    id: "img-post-entrevista",
    fileId: "1K7zCIMVINyzVAhjZj2eJmcTMU3hrgxmZ",
    title: "Entrevista Especial — Post Feed",
    category: "Social Media",
    series: "Vozão Cast",
    format: "1:1",
    width: 1080,
    height: 1080,
  },
  {
    id: "img-vc-na-copa-post",
    fileId: "19Ov5L-iONEMlIRC-70IYSaAKlyTC2ACc",
    title: "Vozão Cast na Copa — Post Oficial",
    category: "Social Media",
    series: "Vozão Cast",
    format: "1:1",
    width: 1080,
    height: 1080,
  },
  {
    id: "img-vc-mercado",
    fileId: "1uoemsedcEinWAjqvr3xmiou3m2KZZU3_",
    title: "Mercado da Bola — Vozão Cast",
    category: "Social Media",
    series: "Vozão Cast",
    format: "1:1",
    width: 800,
    height: 800,
  },
  {
    id: "img-8-de-marco",
    fileId: "1etW3lZTq0HbbqNqB1Id56-U6HVSnUGWo",
    title: "8 de Março — Especial Dia da Mulher",
    category: "Social Media",
    series: "Vozão Cast",
    format: "1:1",
    width: 1080,
    height: 1080,
  },
  {
    id: "img-chat-exclusive",
    fileId: "1IHiTsixEgJbC3tkpavMXcj6_NTikcn_4",
    title: "Exclusive Chat — Identidade Visual",
    category: "Social Media",
    series: "Identidade Visual",
    format: "1:1",
    width: 800,
    height: 800,
  },
];

export const PORTFOLIO_IMAGES_COUNT = PORTFOLIO_IMAGES.length;

type ImageFilterTab = "Todos" | ImageCategory;

const INITIAL_VISIBLE_IMAGES = 12;

export const DriveImageGallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ImageFilterTab>("Todos");
  const [showAll, setShowAll] = useState<boolean>(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [imgStage, setImgStage] = useState<Record<string, "local" | "proxy" | "failed">>({});

  const filteredImages = PORTFOLIO_IMAGES.filter((item) => {
    if (activeFilter === "Todos") return true;
    return item.category === activeFilter;
  });

  const visibleImages =
    activeFilter === "Todos" && !showAll
      ? filteredImages.slice(0, INITIAL_VISIBLE_IMAGES)
      : filteredImages;

  const activeImage =
    activeIndex !== null && filteredImages[activeIndex]
      ? filteredImages[activeIndex]
      : null;

  const openLightboxAt = useCallback((idx: number) => {
    setActiveIndex(idx);
  }, []);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || filteredImages.length === 0) return prev;
      return (prev - 1 + filteredImages.length) % filteredImages.length;
    });
  }, [filteredImages.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || filteredImages.length === 0) return prev;
      return (prev + 1) % filteredImages.length;
    });
  }, [filteredImages.length]);

  // Lock background scroll cleanly on mobile (iOS Safari + Android Chrome) & bind keyboard navigation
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
        closeLightbox();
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
  }, [activeIndex, closeLightbox, goPrev, goNext]);

  const handleImageError = (fileId: string) => {
    setImgStage((prev) => {
      const current = prev[fileId] ?? "local";
      if (current === "local") {
        return { ...prev, [fileId]: "proxy" };
      }
      return { ...prev, [fileId]: "failed" };
    });
  };

  const getImageSrc = (fileId: string) => {
    const stage = imgStage[fileId] ?? "local";
    if (stage === "local") {
      return `/drive-images/${encodeURIComponent(fileId)}.jpg`;
    }
    return `/api/drive-thumbnail/${encodeURIComponent(fileId)}`;
  };

  const filterTabs: Array<{ key: ImageFilterTab; label: string; count: number }> = [
    { key: "Todos", label: "Todos", count: PORTFOLIO_IMAGES.length },
    {
      key: "Social Media",
      label: "Social Media",
      count: PORTFOLIO_IMAGES.filter((i) => i.category === "Social Media").length,
    },
    {
      key: "Thumbnails",
      label: "Thumbnails 16:9",
      count: PORTFOLIO_IMAGES.filter((i) => i.category === "Thumbnails").length,
    },
    {
      key: "Fut Cearense",
      label: "Fut Cearense",
      count: PORTFOLIO_IMAGES.filter((i) => i.category === "Fut Cearense").length,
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
            Exibindo <strong className="text-black">{visibleImages.length}</strong> de{" "}
            <strong className="text-black">{filteredImages.length}</strong> artes
          </span>
        </div>
      </div>

      {/* Editorial 3-Column Masonry Gallery — Preserves Native Aspect Ratios (1:1, 4:5, 16:9) Without Cropping */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {visibleImages.map((item, idx) => {
          const stage = imgStage[item.fileId] ?? "local";
          const displayIndex = String(idx + 1).padStart(2, "0");

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => openLightboxAt(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openLightboxAt(idx);
                }
              }}
              aria-label={`Ampliar arte ${item.title}`}
              className="break-inside-avoid group relative bg-white border-2 border-black rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:shadow-[8px_8px_0px_0px_#000000] hover:-translate-x-0.5 hover:-translate-y-0.5 cursor-pointer text-left"
            >
              {/* Natural Aspect Ratio Artwork Frame */}
              <div
                className={`relative w-full bg-neutral-950 overflow-hidden ${
                  item.format === "16:9"
                    ? "aspect-video"
                    : item.format === "4:5"
                      ? "aspect-[4/5]"
                      : item.format === "4:3"
                        ? "aspect-[4/3]"
                        : "aspect-square"
                }`}
              >
                {stage !== "failed" ? (
                  <img
                    src={getImageSrc(item.fileId)}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(item.fileId)}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-neutral-900 via-neutral-950 to-black text-neutral-300 p-4 text-center">
                    <ImageIcon className="w-7 h-7 text-white/80" />
                    <span className="font-mono text-[11px] text-neutral-400">
                      {item.category} · {item.format}
                    </span>
                  </div>
                )}

                {/* Subtle Hover Expand Cue */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-200 flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-200 w-11 h-11 rounded-full bg-white text-black flex items-center justify-center shadow-lg">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>

                {/* Unboxed Bottom Index & Format Scrim */}
                <div className="absolute inset-x-0 bottom-0 px-3.5 py-2 bg-gradient-to-t from-black/80 via-black/35 to-transparent flex items-center justify-between text-[11px] font-mono text-white/95">
                  <span className="tabular-nums font-bold">{displayIndex}</span>
                  <span>{item.format}</span>
                </div>
              </div>

              {/* Clean Editorial Card Footer */}
              <div className="p-4 flex flex-col gap-1.5 bg-white">
                <div className="flex items-center gap-2 text-[11px] font-mono text-neutral-500">
                  <span className="text-black font-semibold">{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.series}</span>
                </div>
                <h3 className="font-display font-bold text-sm sm:text-base text-black leading-snug line-clamp-2">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Expand / Collapse Full 40-Image Catalog when on "Todos" */}
      {activeFilter === "Todos" && filteredImages.length > INITIAL_VISIBLE_IMAGES && (
        <div className="mt-10 flex items-center justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-black bg-white hover:bg-black text-black hover:text-white text-xs font-bold transition-all whitespace-nowrap cursor-pointer"
          >
            <span>
              {showAll
                ? `Mostrar apenas os ${INITIAL_VISIBLE_IMAGES} destaques`
                : `Ver acervo completo (${filteredImages.length} artes)`}
            </span>
          </button>
        </div>
      )}

      {/* ============================================================
          FULLSCREEN DARK LIGHTBOX MODAL (WITH PREV / NEXT)
         ============================================================ */}
      <AnimatePresence>
        {activeImage && activeIndex !== null && (
          <motion.div
            key="portfolio-image-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md overscroll-none touch-none"
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-image-modal-title"
          >
            <motion.div
              key={activeImage.id}
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-3xl bg-neutral-950 border-2 border-white text-white shadow-[0_32px_90px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col max-h-[92dvh] touch-auto"
            >
              {/* Fixed Top Header Bar */}
              <div className="shrink-0 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-white/15 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[11px] font-mono text-neutral-400">
                    <span className="text-white font-bold tabular-nums">
                      {String(activeIndex + 1).padStart(2, "0")} /{" "}
                      {String(filteredImages.length).padStart(2, "0")}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeImage.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeImage.format}</span>
                  </div>
                  <h4
                    id="portfolio-image-modal-title"
                    className="font-display font-bold text-sm sm:text-lg text-white truncate mt-0.5"
                  >
                    {activeImage.title}
                  </h4>
                </div>

                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Fechar visualização da imagem"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-neutral-200 text-black text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Fechar</span>
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* High-Resolution Centered Artwork Stage */}
              <div className="flex-1 min-h-0 bg-black flex items-center justify-center p-3 sm:p-6 overflow-hidden">
                {(imgStage[activeImage.fileId] ?? "local") !== "failed" ? (
                  <img
                    src={getImageSrc(activeImage.fileId)}
                    alt={activeImage.title}
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(activeImage.fileId)}
                    className="max-w-full max-h-[68dvh] w-auto h-auto object-contain rounded-xl border border-white/10 shadow-2xl"
                  />
                ) : (
                  <div className="w-full max-w-md aspect-square flex flex-col items-center justify-center gap-3 bg-neutral-900 rounded-2xl border border-white/15 text-neutral-300 p-6 text-center">
                    <ImageIcon className="w-10 h-10 text-white/80" />
                    <span className="font-display font-bold text-base text-white">
                      {activeImage.title}
                    </span>
                    <span className="font-mono text-xs text-neutral-400">
                      {activeImage.category} · {activeImage.format}
                    </span>
                  </div>
                )}
              </div>

              {/* Fixed Bottom Navigation Controls */}
              <div className="shrink-0 px-4 sm:px-6 py-3.5 border-t border-white/15 flex items-center justify-between gap-3">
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
