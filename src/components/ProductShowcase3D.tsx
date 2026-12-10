import React, { useEffect, useRef } from "react";
import { mountShowcase3D } from "../showcase3d/main";

interface ProductShowcase3DProps {
  triggerRef: React.RefObject<HTMLElement | null>;
}

/**
 * Full-viewport transparent Three.js canvas layer for the scroll-driven 3D product showcase.
 * Zero <img> overlays on top of the canvas; mounts/cleans up via showcase3d/main.ts.
 */
export const ProductShowcase3D: React.FC<ProductShowcase3DProps> = ({ triggerRef }) => {
  const canvasContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvasContainer = canvasContainerRef.current;
    const triggerEl = triggerRef.current;
    if (!canvasContainer || !triggerEl) return;

    const cleanup = mountShowcase3D({
      canvasContainer,
      triggerEl,
      modelUrl: "/models/product.glb",
      frontTextureUrl: "/textures/front.webp",
      backTextureUrl: "/textures/back.webp",
    });

    return () => {
      cleanup();
    };
  }, [triggerRef]);

  return (
    <div
      ref={canvasContainerRef}
      aria-hidden="true"
      className="fixed inset-0 w-screen h-screen pointer-events-none z-20"
    />
  );
};
