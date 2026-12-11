import React, { useState } from "react";
import { Film, Image as ImageIcon } from "lucide-react";
import { DriveVideoGallery } from "./DriveVideoGallery";
import { DriveImageGallery, PORTFOLIO_IMAGES_COUNT } from "./DriveImageGallery";

type PortfolioTab = "videos" | "imagens";

export const PortfolioHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PortfolioTab>("videos");

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Primary Portfolio Format Switcher: Vídeos vs Imagens & Artes */}
      <div className="flex justify-center mb-10">
        <div
          role="tablist"
          aria-label="Formato do portfólio"
          className="inline-flex items-center gap-1.5 p-1.5 bg-neutral-100 rounded-2xl border-2 border-black shadow-[4px_4px_0px_0px_#000000]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "videos"}
            onClick={() => setActiveTab("videos")}
            className={`inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "videos"
                ? "bg-black text-white shadow-sm"
                : "text-neutral-700 hover:text-black"
            }`}
          >
            <Film className="w-4 h-4" />
            <span>Vídeos</span>
            <span className="font-mono text-[11px] opacity-75 tabular-nums">(25)</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "imagens"}
            onClick={() => setActiveTab("imagens")}
            className={`inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "imagens"
                ? "bg-black text-white shadow-sm"
                : "text-neutral-700 hover:text-black"
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>Imagens & Artes</span>
            <span className="font-mono text-[11px] opacity-75 tabular-nums">
              ({PORTFOLIO_IMAGES_COUNT})
            </span>
          </button>
        </div>
      </div>

      {/* Active Gallery View */}
      {activeTab === "videos" ? <DriveVideoGallery /> : <DriveImageGallery />}
    </div>
  );
};
