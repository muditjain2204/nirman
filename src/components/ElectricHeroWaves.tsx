"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface Point {
  x: number;
  y: number;
}

interface RibbonConfig {
  id: "top-right" | "bottom-left";
  strandCount: number;
  speed: number;
  pulseSpeed: number;
  /** Computes base centerline point at normalized progress t in [0, 1] */
  centerPoint: (t: number, width: number, height: number) => Point;
  /** Envelope opacity across t so tails fade smoothly without hard edges */
  alphaEnvelope: (t: number) => number;
  /** Controls ribbon fan thickness along t */
  fanWidth: (t: number, height: number) => number;
  /** Traveling wave amplitude perpendicular/vertical along t */
  waveAmplitude: (t: number, height: number) => number;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

const TOP_RIGHT_CONFIG: RibbonConfig = {
  id: "top-right",
  strandCount: 18,
  speed: 1.75,
  pulseSpeed: 0.34,
  centerPoint: (t, w, h) => {
    // Sweeps across upper-right above/right of STUDIO, arching near metadata and dipping cleanly toward right edge
    const x = w * (0.45 + t * 0.59);
    const y = h * (0.28 - 0.105 * Math.sin(t * Math.PI * 1.9 - 0.2));
    return { x, y };
  },
  alphaEnvelope: (t) => smoothstep(0.0, 0.26, t) * (1 - smoothstep(0.92, 1.0, t) * 0.2),
  fanWidth: (t, h) => {
    const pinch = 0.26 + 0.74 * Math.pow(Math.cos((t - 0.48) * Math.PI), 2);
    return h * 0.0075 * (0.35 + pinch);
  },
  waveAmplitude: (t, h) => h * 0.032 * (0.3 + 0.7 * Math.sin(t * Math.PI)),
};

const BOTTOM_LEFT_CONFIG: RibbonConfig = {
  id: "bottom-left",
  strandCount: 18,
  speed: 1.55,
  pulseSpeed: 0.31,
  centerPoint: (t, w, h) => {
    // Enters from left edge, crests in negative space, and flows seamlessly down into Studio Preview
    const x = w * (-0.03 + t * 0.68);
    const crest = Math.sin(t * Math.PI * 1.45 + 0.15) * (h * 0.095);
    const slope = t * (h * 0.36);
    const y = h * 0.72 - crest + slope;
    return { x, y };
  },
  alphaEnvelope: (t) => (1 - smoothstep(0.68, 1.0, t)) * (0.65 + 0.35 * smoothstep(0.0, 0.18, t)),
  fanWidth: (t, h) => {
    const pinch = 0.24 + 0.76 * Math.pow(Math.sin(t * Math.PI * 0.9 + 0.25), 2);
    return h * 0.0078 * (0.35 + pinch);
  },
  waveAmplitude: (t, h) => h * 0.034 * (0.35 + 0.65 * Math.sin(t * Math.PI)),
};

function drawPropagatingRibbon(
  ctx: CanvasRenderingContext2D,
  config: RibbonConfig,
  width: number,
  height: number,
  timeSec: number,
  isStatic: boolean
) {
  const segments = 68;
  const half = (config.strandCount - 1) / 2;
  const tTime = isStatic ? 0.6 : timeSec;

  const computeStrandPoints = (strandIdx: number): Point[] => {
    const spread = strandIdx - half;
    const pts: Point[] = new Array(segments + 1);

    for (let s = 0; s <= segments; s += 1) {
      const t = s / segments;
      const base = config.centerPoint(t, width, height);
      const amp = config.waveAmplitude(t, height);
      const fan = config.fanWidth(t, height);

      // True traveling wave propagation: k*t - w*time + slight per-strand phase offset
      const primaryWave =
        Math.sin(t * 10.5 - tTime * config.speed + spread * 0.12) * amp;
      const secondaryWave =
        Math.cos(t * 16.0 - tTime * (config.speed * 1.45) - spread * 0.09) *
        (amp * 0.38);

      // Dynamic ribbon breath synced with wave propagation
      const strandWave =
        spread * fan * (1 + 0.22 * Math.sin(t * 6.5 - tTime * 1.15));

      pts[s] = {
        x: base.x,
        y: base.y + primaryWave + secondaryWave + strandWave,
      };
    }
    return pts;
  };

  // Compute centerline spine (middle strand)
  const corePts = computeStrandPoints(half);

  // Build horizontal alpha gradient aligned to ribbon endpoints
  const startPt = corePts[0];
  const endPt = corePts[corePts.length - 1];
  const createRibbonGradient = (
    r: number,
    g: number,
    b: number,
    peakAlpha: number
  ): CanvasGradient => {
    const grad = ctx.createLinearGradient(startPt.x, startPt.y, endPt.x, endPt.y);
    const stops = 6;
    for (let k = 0; k <= stops; k += 1) {
      const stopT = k / stops;
      const alpha = peakAlpha * config.alphaEnvelope(stopT);
      grad.addColorStop(stopT, `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`);
    }
    return grad;
  };

  const traceSmoothCurve = (pts: Point[]) => {
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length - 1; i += 1) {
      const midX = (pts[i].x + pts[i + 1].x) * 0.5;
      const midY = (pts[i].y + pts[i + 1].y) * 0.5;
      ctx.quadraticCurveTo(pts[i].x, pts[i].y, midX, midY);
    }
    const last = pts[pts.length - 1];
    ctx.lineTo(last.x, last.y);
  };

  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // 1. Soft atmospheric outer electric-blue glow
  traceSmoothCurve(corePts);
  ctx.strokeStyle = createRibbonGradient(18, 128, 255, 0.14);
  ctx.lineWidth = Math.max(18, width * 0.02);
  ctx.stroke();

  traceSmoothCurve(corePts);
  ctx.strokeStyle = createRibbonGradient(50, 175, 255, 0.24);
  ctx.lineWidth = Math.max(7, width * 0.0075);
  ctx.stroke();

  // 2. Individual propagating contour filament strands
  for (let i = 0; i < config.strandCount; i += 1) {
    const dist = Math.abs(i - half);
    const isInner = dist <= 2.5;
    const pts = computeStrandPoints(i);
    traceSmoothCurve(pts);

    const baseAlpha = Math.max(0.14, 0.62 - dist * 0.055);
    ctx.strokeStyle = isInner
      ? createRibbonGradient(101, 200, 255, baseAlpha)
      : createRibbonGradient(38, 156, 255, baseAlpha * 0.85);
    ctx.lineWidth = isInner ? 1.3 : 0.85;
    ctx.stroke();
  }

  // 3. Bright luminous propagating electric core ridge
  traceSmoothCurve(corePts);
  ctx.strokeStyle = createRibbonGradient(184, 235, 255, 0.88);
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // 4. Traveling electric current pulse riding along the propagating core
  if (!isStatic) {
    const pulseCenter = ((tTime * config.pulseSpeed) % 1.35) - 0.15;
    const pulseGrad = ctx.createLinearGradient(
      startPt.x,
      startPt.y,
      endPt.x,
      endPt.y
    );

    const p0 = clamp01(pulseCenter - 0.14);
    const p1 = clamp01(pulseCenter);
    const p2 = clamp01(pulseCenter + 0.14);

    pulseGrad.addColorStop(0, "rgba(224, 248, 255, 0)");
    pulseGrad.addColorStop(p0, "rgba(101, 200, 255, 0)");
    pulseGrad.addColorStop(
      p1,
      `rgba(235, 250, 255, ${(0.95 * config.alphaEnvelope(p1)).toFixed(3)})`
    );
    pulseGrad.addColorStop(p2, "rgba(101, 200, 255, 0)");
    pulseGrad.addColorStop(1, "rgba(224, 248, 255, 0)");

    traceSmoothCurve(corePts);
    ctx.strokeStyle = pulseGrad;
    ctx.lineWidth = 3.4;
    ctx.stroke();
  }

  ctx.restore();
}

export function ElectricHeroWaves() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current ?? canvas?.parentElement ?? null;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const heroEl =
      container.parentElement?.querySelector<HTMLElement>('[aria-label="Hero"]') ?? null;

    let width = 0;
    let height = 0;
    let heroHeight = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let lastTimestamp = 0;
    let elapsedSec = 0;
    let isVisible = true;
    let hasSized = false;

    const renderFrame = (timeSec: number) => {
      if (width <= 0 || height <= 0) return;
      const effectiveHeroHeight = heroHeight > 0 ? heroHeight : height;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      drawPropagatingRibbon(
        ctx,
        TOP_RIGHT_CONFIG,
        width,
        effectiveHeroHeight,
        timeSec,
        Boolean(shouldReduceMotion)
      );
      drawPropagatingRibbon(
        ctx,
        BOTTOM_LEFT_CONFIG,
        width,
        effectiveHeroHeight,
        timeSec,
        Boolean(shouldReduceMotion)
      );
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTimestamp = 0;
    };

    const loop = (timestamp: number) => {
      if (!isVisible || document.hidden || shouldReduceMotion) {
        rafId = 0;
        lastTimestamp = 0;
        return;
      }
      if (lastTimestamp === 0) lastTimestamp = timestamp;
      const dt = Math.min(0.05, (timestamp - lastTimestamp) / 1000);
      lastTimestamp = timestamp;
      elapsedSec += dt;
      renderFrame(elapsedSec);
      rafId = window.requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (shouldReduceMotion || rafId !== 0 || !isVisible || document.hidden) return;
      lastTimestamp = 0;
      rafId = window.requestAnimationFrame(loop);
    };

    let initialReady = Boolean(shouldReduceMotion);
    let cancelScheduledStart: (() => void) | null = null;
    const scheduleInitialLoop = () => {
      if (shouldReduceMotion || document.hidden || !isVisible) return;
      const activate = () => {
        cancelScheduledStart = null;
        initialReady = true;
        startLoop();
      };
      if (typeof window.requestIdleCallback === "function") {
        const id = window.requestIdleCallback(activate, { timeout: 180 });
        cancelScheduledStart = () => window.cancelIdleCallback(id);
      } else {
        const id = window.setTimeout(activate, 80);
        cancelScheduledStart = () => window.clearTimeout(id);
      }
    };

    const resizeObserver = new ResizeObserver((entries) => {
      let sizeChanged = false;
      let heroChanged = false;

      for (const entry of entries) {
        if (entry.target === container) {
          const nextWidth = entry.contentRect.width;
          const nextHeight = entry.contentRect.height;
          if (nextWidth !== width || nextHeight !== height) {
            width = nextWidth;
            height = nextHeight;
            sizeChanged = true;
          }
        } else if (entry.target === heroEl) {
          const nextHeroHeight = entry.contentRect.height;
          if (nextHeroHeight !== heroHeight) {
            heroHeight = nextHeroHeight;
            heroChanged = true;
          }
        }
      }

      if (sizeChanged && width > 0 && height > 0) {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const targetWidth = Math.max(1, Math.floor(width * dpr));
        const targetHeight = Math.max(1, Math.floor(height * dpr));
        if (canvas.width !== targetWidth) canvas.width = targetWidth;
        if (canvas.height !== targetHeight) canvas.height = targetHeight;
        hasSized = true;
      }

      if (hasSized && (sizeChanged || heroChanged)) {
        renderFrame(shouldReduceMotion ? 0 : elapsedSec);
      }
    });

    resizeObserver.observe(container);
    if (heroEl) {
      resizeObserver.observe(heroEl);
    }

    const intersectionObserver = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      isVisible = entry.isIntersecting;
      if (isVisible && !document.hidden) {
        if (hasSized) {
          renderFrame(shouldReduceMotion ? 0 : elapsedSec);
        }
        if (initialReady) {
          startLoop();
        }
      } else {
        stopLoop();
      }
    });

    intersectionObserver.observe(container);

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else if (isVisible) {
        if (hasSized) {
          renderFrame(shouldReduceMotion ? 0 : elapsedSec);
        }
        startLoop();
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);

    if (!shouldReduceMotion && !document.hidden) {
      scheduleInitialLoop();
    }

    return () => {
      cancelScheduledStart?.();
      cancelScheduledStart = null;
      stopLoop();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
    };
  }, [shouldReduceMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[8] overflow-hidden mix-blend-screen"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
