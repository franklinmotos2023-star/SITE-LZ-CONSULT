import React, { useEffect, useRef } from "react";

interface RetroTvStaticOverlayProps {
  active: boolean;
  channelNumber: number;
  label?: string;
}

/**
 * Generates an authentic black-and-white CRT snow/static noise burst on a lightweight canvas.
 * Runs requestAnimationFrame ONLY while `active` is true so idle video playback uses zero CPU.
 */
export const RetroTvStaticOverlay: React.FC<RetroTvStaticOverlayProps> = ({
  active,
  channelNumber,
  label,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    // Low internal resolution stretched up gives crisp, unmistakable analog TV snow grain
    const width = 220;
    const height = 160;
    canvas.width = width;
    canvas.height = height;

    const imageData = ctx.createImageData(width, height);
    const pixels = new Uint32Array(imageData.data.buffer);

    let rafId = 0;
    let frame = 0;

    const drawNoise = () => {
      frame += 1;
      const len = pixels.length;

      // Subtle random brightness flicker per frame like an untuned analog tuner
      const bandY = (frame * 17) % height;
      const bandHeight = 10 + (frame % 14);

      for (let i = 0; i < len; i++) {
        const y = (i / width) | 0;
        const isSyncBand = y >= bandY && y < bandY + bandHeight;
        const v = Math.random();

        let lum: number;
        if (isSyncBand) {
          lum = v > 0.4 ? 220 + ((v * 35) | 0) : 60 + ((v * 80) | 0);
        } else if (v > 0.86) {
          lum = 235;
        } else if (v < 0.14) {
          lum = 12;
        } else {
          lum = (v * 205) | 0;
        }

        // Little-endian ABGR packed pixel (opaque monochrome)
        pixels[i] = (255 << 24) | (lum << 16) | (lum << 8) | lum;
      }

      ctx.putImageData(imageData, 0, 0);

      // Occasional horizontal static tear bar
      if (frame % 3 === 0) {
        const tearY = Math.random() * height;
        ctx.fillStyle = "rgba(255,255,255,0.38)";
        ctx.fillRect(0, tearY, width, 1 + Math.random() * 2.5);
      }

      rafId = window.requestAnimationFrame(drawNoise);
    };

    drawNoise();

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [active]);

  const formattedChannel = String(channelNumber).padStart(2, "0");

  return (
    <div
      aria-hidden={!active}
      className={`pointer-events-none absolute inset-0 z-20 overflow-hidden transition-opacity duration-300 ${
        active ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Real animated monochrome CRT snow */}
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover opacity-95 [image-rendering:pixelated]"
      />

      {/* Horizontal rolling analog hum bar */}
      {active && (
        <div className="crt-roll-bar absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-white/25 to-transparent" />
      )}

      {/* Subtle scanlines over the noise */}
      <div className="crt-scanlines absolute inset-0 opacity-60" />

      {/* Center crisp vintage tuning OSD */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
        <div className="px-4 py-2 rounded-md bg-black/80 border border-white/40 shadow-[0_0_24px_rgba(255,255,255,0.18)] text-center">
          <div className="font-mono text-lg sm:text-xl font-black tracking-[0.22em] text-emerald-300 drop-shadow-[0_0_8px_rgba(110,231,183,0.75)] tabular-nums">
            CH {formattedChannel}
          </div>
          {label && (
            <div className="mt-0.5 font-mono text-[10px] tracking-[0.2em] uppercase text-white/90">
              {label}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/**
 * Plays a brief, gentle analog TV static crackle using the Web Audio API.
 * Fails silently if audio is blocked or unavailable.
 */
export function playTvStaticSound(durationMs = 340, volume = 0.045): void {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const durationSec = durationMs / 1000;
    const bufferSize = Math.floor(ctx.sampleRate * durationSec);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Band-limited white noise with tiny analog channel-click transient at start
    for (let i = 0; i < bufferSize; i++) {
      const t = i / bufferSize;
      const env =
        t < 0.08
          ? t / 0.08
          : t > 0.72
            ? Math.max(0, (1 - t) / 0.28)
            : 0.85 + Math.random() * 0.15;
      data[i] = (Math.random() * 2 - 1) * env;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    // Shape harsh treble into cozy vintage CRT speaker hiss
    const bandpass = ctx.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.frequency.value = 1850;
    bandpass.Q.value = 0.75;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationSec);

    source.connect(bandpass);
    bandpass.connect(gain);
    gain.connect(ctx.destination);

    source.onended = () => {
      ctx.close().catch(() => {});
    };

    source.start();
  } catch {
    // Ignore audio errors on restricted devices
  }
}
