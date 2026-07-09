"use client";

import { AnimatePresence } from "framer-motion";
import { ReactNode, useEffect, useState } from "react";
import PremiumCinematicBackground from "./PremiumCinematicBackground";
import { CursorProvider } from "./CursorProvider";
import CustomCursor from "./CustomCursor";
import LenisScroll from "./LenisScroll";
import LoadingScreen from "./LoadingScreen";

export default function ClientProviders({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000); // Simulate loading
    return () => clearTimeout(timer);
  }, []);

  return (
    <CursorProvider>
      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>
      {!loading && (
        <>
          <CustomCursor />
          <PremiumCinematicBackground />
          <LenisScroll />
          {children}
        </>
      )}
    </CursorProvider>
  );
}