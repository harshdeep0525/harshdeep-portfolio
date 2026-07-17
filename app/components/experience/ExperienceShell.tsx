"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sceneAt, scrollState } from "@/app/lib/scenes";

const GrowthCanvas = dynamic(() => import("./GrowthCanvas"), { ssr: false });

function getQuality() {
  if (typeof window === "undefined") return "low" as const;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
  const cores = navigator.hardwareConcurrency ?? 4;
  if (reduced || memory <= 2 || cores <= 2) return "low" as const;
  if (window.innerWidth < 900 || memory <= 4 || cores <= 4) return "medium" as const;
  return "high" as const;
}

export default function ExperienceShell() {
  const [quality, setQuality] = useState<"high" | "medium" | "low">("low");
  const [ready, setReady] = useState(false);
  const handleReady = useCallback(() => setReady(true), []);
  useEffect(() => {
    const qualityFrame = requestAnimationFrame(() => setQuality(getQuality()));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollState.reducedMotion = reducedMotion;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      ScrollTrigger.create({
        trigger: "#home-journey", start: "top top", end: "bottom bottom", scrub: 0.4,
        onUpdate: ({ progress }) => {
          const active = sceneAt(progress);
          scrollState.progress = reducedMotion ? (active.start + active.end) / 2 : progress;
          scrollState.activeScene = active.id;
          document.documentElement.dataset.scene = scrollState.activeScene;
        },
      });
    });
    const onVisibility = () => { scrollState.progress = Math.max(0, Math.min(1, window.scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight))); };
    document.addEventListener("visibilitychange", onVisibility);
    return () => { cancelAnimationFrame(qualityFrame); document.removeEventListener("visibilitychange", onVisibility); context.revert(); };
  }, []);
  return <div className="experience-layer" aria-hidden="true">
    {!ready && <div className="experience-loader"><div className="loader-core" /><span>Building the Experience<small>Loading digital systems…</small></span></div>}
    <GrowthCanvas quality={quality} onReady={handleReady} />
    <div className="canvas-vignette" />
  </div>;
}
