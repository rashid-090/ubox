"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [cursorVariant, setCursorVariant] = useState("default");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const mouseMove = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
      if (!isVisible) setIsVisible(true);

      // Check if hovering interactive element
      const target = e.target;
      const isInteractive = target.closest("button, a, input, textarea, select, .interactive");
      if (isInteractive) {
        setCursorVariant("hover");
      } else {
        setCursorVariant("default");
      }
    };

    const mouseLeave = () => setIsVisible(false);
    const mouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", mouseMove);
    document.addEventListener("mouseleave", mouseLeave);
    document.addEventListener("mouseenter", mouseEnter);

    return () => {
      window.removeEventListener("mousemove", mouseMove);
      document.removeEventListener("mouseleave", mouseLeave);
      document.removeEventListener("mouseenter", mouseEnter);
    };
  }, [isVisible]);

  const variants = {
    default: {
      x: mousePosition.x - 8,
      y: mousePosition.y - 8,
      width: 16,
      height: 16,
      backgroundColor: "rgba(0, 0, 0, 0)",
      border: "2px solid rgba(0, 0, 0, 0.8)",
      transition: {
        type: "spring",
        mass: 0.1,
        stiffness: 800,
        damping: 35,
      },
    },
    hover: {
      x: mousePosition.x - 24,
      y: mousePosition.y - 24,
      width: 48,
      height: 48,
      backgroundColor: "rgba(220, 38, 38, 0.08)",
      border: "2px solid rgba(220, 38, 38, 0.9)",
      transition: {
        type: "spring",
        mass: 0.1,
        stiffness: 600,
        damping: 30,
      },
    },
  };

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      {/* Outer animated/trailing editorial outline circle */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[100] hidden md:block"
        variants={variants}
        animate={cursorVariant}
        style={{ opacity: isVisible ? 1 : 0 }}
      />
      {/* Inner precise dot */}
      <div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-red-600 pointer-events-none z-[100] transform -translate-x-1/2 -translate-y-1/2 hidden md:block transition-opacity duration-300"
        style={{
          left: mousePosition.x,
          top: mousePosition.y,
          opacity: isVisible && cursorVariant === "default" ? 1 : 0,
        }}
      />
    </>
  );
}
