"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

/**
 * Ultra-lightweight top route progress bar giving instant frame-1 visual
 * feedback whenever any internal navigation link is clicked.
 */
export function NavigationProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const trickleRef = useRef<number | null>(null);
  const finishRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (trickleRef.current !== null) {
      window.clearInterval(trickleRef.current);
      trickleRef.current = null;
    }
    if (finishRef.current !== null) {
      window.clearTimeout(finishRef.current);
      finishRef.current = null;
    }
  };

  // Complete progress bar instantaneously when the route updates
  useEffect(() => {
    clearTimers();
    const rafId = window.requestAnimationFrame(() => {
      setProgress((prev) => (prev > 0 ? 100 : 0));
    });
    finishRef.current = window.setTimeout(() => {
      setVisible(false);
      setProgress(0);
    }, 180);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [pathname, searchParams]);

  // Start bar immediately in capture phase on internal link clicks
  useEffect(() => {
    const startBar = () => {
      clearTimers();
      setVisible(true);
      setProgress(24);
      trickleRef.current = window.setInterval(() => {
        setProgress((prev) => {
          if (prev >= 88) return prev;
          return prev + Math.max(2, (90 - prev) * 0.14);
        });
      }, 120);
      // Failsafe cleanup in case navigation is cancelled or stays on same route
      finishRef.current = window.setTimeout(() => {
        clearTimers();
        setVisible(false);
        setProgress(0);
      }, 8000);
    };

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        return;
      }

      let resolved: URL;
      try {
        resolved = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (resolved.origin !== window.location.origin) return;
      if (
        resolved.pathname === window.location.pathname &&
        resolved.search === window.location.search
      ) {
        return;
      }

      startBar();
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      clearTimers();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-[120] h-[2.5px] bg-transparent"
    >
      <div
        className="h-full bg-gradient-to-r from-[#f24e1e] via-[#ff633e] to-[#32AFFF] shadow-[0_0_12px_rgba(50,175,255,0.75)] transition-[width,opacity] duration-150 ease-out"
        style={{ width: `${progress}%`, opacity: progress >= 100 ? 0 : 1 }}
      />
    </div>
  );
}
