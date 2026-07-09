"use client";

import { animate, motion, useMotionValue, useMotionValueEvent } from "framer-motion";
import { useEffect, useState } from "react";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  label: string;
}

export default function AnimatedCounter({ value, suffix = "", label }: AnimatedCounterProps) {
  const motionValue = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useMotionValueEvent(motionValue, "change", (latest) => {
    if (value % 1 !== 0) {
      setDisplay(parseFloat(latest.toFixed(1)));
    } else {
      setDisplay(Math.round(latest));
    }
  });

  useEffect(() => {
    const controls = animate(motionValue, value, {
      duration: 1.5,
      ease: [0.22, 1, 0.36, 1],
    });

    return () => controls.stop();
  }, [motionValue, value]);

  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_30px_80px_-50px_rgba(0,0,0,0.8)] backdrop-blur-xl">
      <p className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
        {display}
        <span className="text-[#D4AF37]">{suffix}</span>
      </p>
      <p className="mt-3 text-sm text-zinc-400">{label}</p>
    </div>
  );
}
