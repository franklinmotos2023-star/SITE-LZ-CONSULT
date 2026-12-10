import { createShowcaseScene, type ShowcaseSceneOptions } from "./scene";
import { createShowcaseScroll } from "./scroll";

export interface MountShowcaseOptions {
  canvasContainer: HTMLElement;
  triggerEl: HTMLElement;
  baseColor?: number;
  modelUrl?: string;
  frontTextureUrl?: string;
  backTextureUrl?: string;
}

/**
 * Entry point: mounts the Three.js scene and binds GSAP ScrollTrigger,
 * returning a single deterministic cleanup function.
 */
export function mountShowcase3D(options: MountShowcaseOptions): () => void {
  const {
    canvasContainer,
    triggerEl,
    baseColor,
    modelUrl,
    frontTextureUrl,
    backTextureUrl,
  } = options;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const sceneOptions: ShowcaseSceneOptions = {
    container: canvasContainer,
    baseColor,
    modelUrl,
    frontTextureUrl,
    backTextureUrl,
    reducedMotion,
  };

  const scene = createShowcaseScene(sceneOptions);
  const cleanupScroll = createShowcaseScroll({
    triggerEl,
    scene,
    spinPortion: 0.72,
    scrub: 0.35,
  });

  const handleResize = () => {
    scene.resize();
  };
  window.addEventListener("resize", handleResize, { passive: true });

  return () => {
    window.removeEventListener("resize", handleResize);
    cleanupScroll();
    scene.dispose();
  };
}
