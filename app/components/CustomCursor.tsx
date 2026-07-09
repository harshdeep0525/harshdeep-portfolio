"use client";

import { motion } from "framer-motion";
import { CSSProperties, useEffect, useState, useContext } from "react";
import { CursorContext } from "./CursorProvider";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const mouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", mouseMove);

    return () => {
      window.removeEventListener("mousemove", mouseMove);
    };
  }, []);

  const variants = {
    default: {
      x: mousePosition.x - 8,
      y: mousePosition.y - 8,
      height: 16,
      width: 16,
      backgroundColor: "#D4AF37",
      mixBlendMode: "difference" as CSSProperties["mixBlendMode"],
    },
    text: {
      height: 128,
      width: 128,
      x: mousePosition.x - 64,
      y: mousePosition.y - 64,
      backgroundColor: "#fff",
      mixBlendMode: "difference" as CSSProperties["mixBlendMode"],
    },
    button: {
      height: 64,
      width: 64,
      x: mousePosition.x - 32,
      y: mousePosition.y - 32,
      backgroundColor: "#D4AF37",
      mixBlendMode: "difference" as CSSProperties["mixBlendMode"],
    },
    card: {
      height: 200,
      width: 200,
      x: mousePosition.x - 100,
      y: mousePosition.y - 100,
      backgroundColor: "rgba(212, 175, 55, 0.1)",
      mixBlendMode: "normal" as CSSProperties["mixBlendMode"],
      filter: "blur(40px)",
    },
  };

  const cursorContext = useContext(CursorContext);
  const variant = cursorContext ? cursorContext.variant : "default";

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-50 rounded-full"
      variants={variants}
      animate={variant}
      transition={{
        type: "spring",
        stiffness: 500,
        damping: 30,
        mass: 0.5,
      }}
    />
  );
}