"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { getLenis, scrollToTarget, setLenis } from "@/lib/scroll";

/**
 * Lenis smooths the wheel; GSAP's ticker drives it so ScrollTrigger and the
 * smoothed position never disagree. Visitors who prefer reduced motion keep
 * the browser's own scrolling.
 */
export default function SmoothScroll({ locked }: { locked: boolean }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.95 });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    // Keep GSAP's lag smoothing: when a slow machine stalls for a moment, animations resume
    // where they were instead of skipping ahead to where the clock says they should be.
    gsap.ticker.lagSmoothing(500, 33);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // In-page links glide instead of jumping, pinned sections included.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href");
      if (!hash || hash === "#" || !document.querySelector(hash)) return;
      event.preventDefault();
      scrollToTarget(hash);
      history.replaceState(null, "", hash);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // The page holds still while the intro curtain is down.
  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", locked);
    if (locked) getLenis()?.stop();
    else getLenis()?.start();
    if (!locked) {
      const id = window.setTimeout(() => ScrollTrigger.refresh(), 400);
      return () => window.clearTimeout(id);
    }
  }, [locked]);

  // Late images and fonts change the page height; the triggers follow.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh).catch(() => undefined);
    return () => window.removeEventListener("load", refresh);
  }, []);

  return null;
}
