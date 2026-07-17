"use client";

import Lenis from "lenis";
import { useEffect } from "react";

export default function LenisScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    let animationFrameId: number;
    function raf(time: number) {
      lenis.raf(time);
      if (!document.hidden) animationFrameId = requestAnimationFrame(raf);
    }
    const visibility = () => { if (!document.hidden) animationFrameId = requestAnimationFrame(raf); };
    animationFrameId = requestAnimationFrame(raf);
    document.addEventListener("visibilitychange", visibility);

    return () => {
      cancelAnimationFrame(animationFrameId);
      document.removeEventListener("visibilitychange", visibility);
      lenis.destroy();
    };
  }, []);
  return null;
}
