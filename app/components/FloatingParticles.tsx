"use client";

import { motion } from "framer-motion";

const particles = Array.from({ length: 50 }).map((_, i) => ({
  id: i,
  x: Math.random() * 100 + "%",
  y: Math.random() * 100 + "%",
  size: Math.random() * 3 + 1,
  delay: Math.random() * 10,
  duration: Math.random() * 20 + 10,
}));

export default function FloatingParticles() {
  return (
    <>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-amber-300/50"
          style={{ left: p.x, top: p.y, width: p.size, height: p.size }}
          animate={{
            y: [0, Math.random() * 50 - 25, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{ duration: p.duration, repeat: Infinity, ease: "linear", delay: p.delay }}
        />
      ))}
    </>
  );
}