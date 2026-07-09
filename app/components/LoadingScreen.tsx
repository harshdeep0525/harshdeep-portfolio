"use client";

import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeOut" } }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#090909]"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1, transition: { duration: 0.8, delay: 0.2, ease: "easeOut" } }}
        className="relative text-2xl font-bold uppercase tracking-[0.3em] text-white"
      >
        HS
        <motion.div
          className="absolute -inset-4 rounded-full border-2 border-[#D4AF37] opacity-50"
          animate={{ scale: [1, 1.2], opacity: [0.5, 0], transition: { duration: 1.5, repeat: Infinity, ease: "easeOut" } }}
        />
      </motion.div>
    </motion.div>
  );
}