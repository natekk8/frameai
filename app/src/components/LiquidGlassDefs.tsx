import { useEffect } from "react";

/**
 * Global GPU-accelerated pointer tracker for `[data-liquid]` Apple Liquid Glass surfaces.
 * Uses a single rAF-throttled listener updating CSS custom properties directly on hovered
 * liquid surfaces — zero React re-renders, 60-120fps fluid specular refraction.
 */
export function LiquidGlassBackdrop() {
  useEffect(() => {
    let rafId = 0;
    let lastEl: HTMLElement | null = null;
    let clientX = 0;
    let clientY = 0;
    let dirty = false;

    const update = () => {
      rafId = 0;
      if (!dirty) return;
      dirty = false;

      const target = document.elementFromPoint(clientX, clientY) as HTMLElement | null;
      const surface = target?.closest<HTMLElement>("[data-liquid]") ?? null;

      if (lastEl && lastEl !== surface) {
        lastEl.style.setProperty("--liquid-active", "0");
      }

      if (surface) {
        const rect = surface.getBoundingClientRect();
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        const nx = rect.width > 0 ? (x / rect.width) * 100 : 50;
        const ny = rect.height > 0 ? (y / rect.height) * 100 : 50;
        surface.style.setProperty("--lx", `${x.toFixed(1)}px`);
        surface.style.setProperty("--ly", `${y.toFixed(1)}px`);
        surface.style.setProperty("--lxp", `${nx.toFixed(1)}%`);
        surface.style.setProperty("--lyp", `${ny.toFixed(1)}%`);
        surface.style.setProperty("--liquid-active", "1");
      }

      lastEl = surface;
    };

    const onPointerMove = (e: PointerEvent) => {
      clientX = e.clientX;
      clientY = e.clientY;
      dirty = true;
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const onPointerLeave = () => {
      if (lastEl) {
        lastEl.style.setProperty("--liquid-active", "0");
        lastEl = null;
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Optical SVG liquid displacement definitions */}
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed size-0 overflow-hidden opacity-0"
      >
        <defs>
          <filter id="frame-liquid-refract" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.018"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="1.4" result="smoothNoise" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="smoothNoise"
              scale="6"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Slow drifting Sunset Drift fluid caustic pools for glass surfaces to refract */}
      <div
        aria-hidden="true"
        className="liquid-ambient-stage pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="liquid-blob liquid-blob-a" />
        <div className="liquid-blob liquid-blob-b" />
        <div className="liquid-blob liquid-blob-c" />
      </div>
    </>
  );
}
