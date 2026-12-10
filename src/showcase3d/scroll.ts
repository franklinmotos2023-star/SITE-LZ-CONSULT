import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ShowcaseSceneController } from "./scene";

gsap.registerPlugin(ScrollTrigger);

export interface ShowcaseScrollOptions {
  triggerEl: HTMLElement;
  scene: ShowcaseSceneController;
  spinPortion?: number;
  scrub?: number;
}

/**
 * Scroll orchestration layer (GSAP ScrollTrigger -> Scene setters ONLY).
 *
 * Rules enforced:
 * - Scroll only sends normalized progress values; the 3D scene performs all lerping.
 * - Three phases across scroll:
 *   1. Entrance: rises from peek to center, scale increases, ~1 half-turn.
 *   2. Spin (~72%): rotates 3 half-turns in the center (`halfTurns = entrance*1 + spin*3`).
 *   3. Exit (~28%): scale punch, rises, shrinks, and disappears.
 * - Main ScrollTrigger: start 'top top', end 'bottom top', scrub 0.35.
 * - RAF runs ONLY while the showcase section is active in the viewport.
 * - prefers-reduced-motion locks the 3D product into a static pose.
 */
export function createShowcaseScroll(options: ShowcaseScrollOptions): () => void {
  const {
    triggerEl,
    scene,
    spinPortion = 0.72,
    scrub = 0.35,
  } = options;

  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reducedMotion = mediaQuery.matches;
  let isSectionActive = false;

  scene.setReducedMotion(reducedMotion);

  const applyMainProgress = (p: number) => {
    if (p <= spinPortion) {
      scene.setSpin(p / spinPortion);
      scene.setExit(0);
    } else {
      scene.setSpin(1);
      scene.setExit((p - spinPortion) / (1 - spinPortion));
    }
  };

  // 1. Visibility ScrollTrigger: starts RAF on enter and stops RAF when out of play
  const visibilityTrigger = ScrollTrigger.create({
    trigger: triggerEl,
    start: "top bottom",
    end: "bottom top",
    onEnter: () => {
      isSectionActive = true;
      scene.setVisible(true);
    },
    onEnterBack: () => {
      isSectionActive = true;
      scene.setVisible(true);
    },
    onLeave: () => {
      isSectionActive = false;
      scene.setVisible(false);
    },
    onLeaveBack: () => {
      isSectionActive = false;
      scene.setVisible(false);
    },
  });

  // 2. Entrance ScrollTrigger: rises from peek into center with ~1 half-turn
  const entranceTrigger = ScrollTrigger.create({
    trigger: triggerEl,
    start: "top bottom",
    end: "top top",
    scrub,
    onUpdate: (self) => {
      if (reducedMotion) return;
      scene.setEntrance(self.progress);
    },
  });

  // 3. Main Spin (72%) + Exit (28%) ScrollTrigger: exact start/end/scrub spec
  const mainTrigger = ScrollTrigger.create({
    trigger: triggerEl,
    start: "top top",
    end: "bottom top",
    scrub,
    onUpdate: (self) => {
      if (reducedMotion) return;
      applyMainProgress(self.progress);
    },
  });

  // Subtle pointer tilt forwarded strictly via setTilt (disabled in reduced-motion or off-screen)
  const handlePointerMove = (e: PointerEvent) => {
    if (reducedMotion || !isSectionActive) return;
    const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
    scene.setTilt(nx, ny);
  };

  const handlePointerLeave = () => {
    scene.setTilt(0, 0);
  };

  const handleReducedMotionChange = (e: MediaQueryListEvent) => {
    reducedMotion = e.matches;
    scene.setReducedMotion(reducedMotion);
    if (!reducedMotion) {
      scene.setEntrance(entranceTrigger.progress);
      applyMainProgress(mainTrigger.progress);
    }
  };

  window.addEventListener("pointermove", handlePointerMove, { passive: true });
  window.addEventListener("pointerleave", handlePointerLeave, { passive: true });
  mediaQuery.addEventListener("change", handleReducedMotionChange);

  // Initial sync after layout settles
  ScrollTrigger.refresh();
  isSectionActive = visibilityTrigger.isActive;
  scene.setVisible(isSectionActive);
  if (!reducedMotion) {
    scene.setEntrance(entranceTrigger.progress);
    applyMainProgress(mainTrigger.progress);
  }

  return () => {
    window.removeEventListener("pointermove", handlePointerMove);
    window.removeEventListener("pointerleave", handlePointerLeave);
    mediaQuery.removeEventListener("change", handleReducedMotionChange);
    visibilityTrigger.kill();
    entranceTrigger.kill();
    mainTrigger.kill();
  };
}
