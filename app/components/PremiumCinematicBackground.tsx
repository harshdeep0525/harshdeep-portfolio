"use client";

import { motion, useAnimationFrame, useMotionTemplate, useMotionValue, useTransform } from "framer-motion";
import React, { useMemo } from "react";

// Layer 7: Premium film grain
const NoiseLayer = React.memo(() => (
  <svg
    className="pointer-events-none fixed -inset-[100%] h-[300%] w-[300%] opacity-[0.06]"
    xmlns="http://www.w3.org/2000/svg"
  >
    <filter id="premium_noise">
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.7"
        numOctaves="4"
        stitchTiles="stitch"
      />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#premium_noise)" />
  </svg>
));
NoiseLayer.displayName = "NoiseLayer";

// Layer 10: Luxury vignette
const VignetteLayer = React.memo(() => (
  <div className="pointer-events-none fixed inset-0 z-20 bg-[radial-gradient(ellipse_at_center,transparent_65%,black)]" />
));
VignetteLayer.displayName = "VignetteLayer";

// Layer 8: Mouse interaction
const MouseGlow = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const animatedGlow = useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(212, 175, 55, 0.08), transparent 80%)`;

  return (
    <motion.div
      className="pointer-events-none fixed -inset-px z-10"
      style={{ background: animatedGlow }}
    />
  );
};

// Layer 5: Floating luxury dust
interface DustParticlesProps {
  count?: number;
}

const DustParticles = React.memo(({ count = 100 }: DustParticlesProps) => {
  const particles = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => {
      const size = Math.random() * 1.5 + 0.5;
      const duration = Math.random() * 40 + 30; // 30-70 seconds
      return {
        id: i,
        width: size,
        height: size,
        initialX: `${Math.random() * 100}%`,
        initialY: `${Math.random() * 100}%`,
        duration,
      };
    });
  }, [count]);

  return (
    <div className="fixed inset-0 z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-amber-400/30"
          style={{
            width: p.width,
            height: p.height,
            top: p.initialY,
            left: p.initialX,
            boxShadow: "0 0 8px 0.5px #D4AF3730",
          }}
          animate={{
            x: [0, (Math.random() - 0.5) * 200, 0],
            y: [0, (Math.random() - 0.5) * 200, 0],
            opacity: [0, Math.random() * 0.4, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
});
DustParticles.displayName = "DustParticles";

// Layer 2 & 3: AuroraLayer
const AuroraLayer = React.memo(() => {
  const time = useMotionValue(0);
  useAnimationFrame((t) => time.set(t / 1000));

  const goldX = useTransform(time, (t) => Math.sin(t / 15) * 400 - 200);
  const goldY = useTransform(time, (t) => Math.cos(t / 25) * 400 - 200);
  const purpleX = useTransform(time, (t) => Math.cos(t / 18) * 400 + 200);
  const purpleY = useTransform(time, (t) => Math.sin(t / 28) * 400 + 200);

  return (
    <>
      {/* Gold */}
      <motion.div
        className="absolute -top-1/4 -left-1/4 h-[150vh] w-[150vw] opacity-[0.05] blur-[100px] will-change-transform"
        style={{
          x: goldX,
          y: goldY,
          background: "radial-gradient(ellipse at center, #D4AF37 0%, transparent 60%)",
        }}
        transition={{ type: "spring", stiffness: 10, damping: 10 }}
      />
      {/* Purple */}
      <motion.div
        className="absolute -bottom-1/4 -right-1/4 h-[150vh] w-[150vw] opacity-[0.06] blur-[100px] will-change-transform"
        style={{
          x: purpleX,
          y: purpleY,
          background: "radial-gradient(ellipse at center, #6B3FA0 0%, transparent 60%)",
        }}
        transition={{ type: "spring", stiffness: 10, damping: 10 }}
      />
    </>
  );
});
AuroraLayer.displayName = "AuroraLayer";

// Layer 4: RibbonLayer
interface RibbonProps {
  initialX: string;
  initialY: string;
  rotate: number;
  duration: number;
  gradient: string;
}

const Ribbon = ({ initialX, initialY, rotate, duration, gradient }: RibbonProps) => (
  <motion.div
    className="absolute h-[200vh] w-[30vw] opacity-[0.03] blur-3xl"
    style={{
      x: initialX,
      y: initialY,
      rotate,
      backgroundImage: gradient,
    }}
    animate={{
      x: [initialX, `calc(${initialX} + ${(Math.random() - 0.5) * 30}vw)`],
      y: [initialY, `calc(${initialY} + ${(Math.random() - 0.5) * 30}vh)`],
      rotate: [rotate, rotate + (Math.random() - 0.5) * 20],
    }}
    transition={{
      duration,
      repeat: Infinity,
      repeatType: "mirror",
      ease: "easeInOut",
    }}
  />
);

const RibbonLayer = React.memo(() => (
  <>
    <Ribbon
      initialX="-50vw"
      initialY="-50vh"
      rotate={-30}
      duration={120}
      gradient="linear-gradient(to right, #D4AF37, #C9A227)"
    />
    <Ribbon
      initialX="50vw"
      initialY="50vh"
      rotate={210}
      duration={100}
      gradient="linear-gradient(to right, #6B3FA0, #553080)"
    />
  </>
));
RibbonLayer.displayName = "RibbonLayer";

// Layer 6 & 9: AmbientGlowLayer (Cinematic Bloom)
interface GlowParticleProps {
  size: string;
  x: string;
  y: string;
  duration: number;
}

const GlowParticle = ({ size, x, y, duration }: GlowParticleProps) => (
  <motion.div
    className="absolute rounded-full"
    style={{
      width: size,
      height: size,
      background: "rgba(212, 175, 55, 0.1)",
      filter: "blur(50px)",
    }}
    initial={{ x, y, opacity: 0 }}
    animate={{
      x: [x, `calc(${x} + ${(Math.random() - 0.5) * 200}px)`],
      y: [y, `calc(${y} + ${(Math.random() - 0.5) * 200}px)`],
      opacity: [0, 1, 0],
    }}
    transition={{
      duration,
      repeat: Infinity,
      repeatType: "mirror",
      ease: "easeInOut",
    }}
  />
);

const AmbientGlowLayer = React.memo(() => {
  const glows = useMemo(
    () => [
      { size: "800px", x: "20vw", y: "30vh", duration: 75 },
      { size: "600px", x: "80vw", y: "70vh", duration: 90 },
      { size: "400px", x: "50vw", y: "50vh", duration: 60 },
    ],
    []
  );

  return (
    <>
      {glows.map((glow, i) => (
        <GlowParticle key={i} {...glow} />
      ))}
    </>
  );
});
AmbientGlowLayer.displayName = "AmbientGlowLayer";

export default function PremiumCinematicBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-b from-[#0A0A0A] via-[#080808] to-[#050505]">
      <AuroraLayer />
      <RibbonLayer />
      <AmbientGlowLayer />
      <DustParticles />
      <NoiseLayer />
      <VignetteLayer />
      <MouseGlow />
    </div>
  );
}
