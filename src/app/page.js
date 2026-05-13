"use client";

import { useState, useEffect } from "react";
import Lenis from "lenis";
import { AnimatePresence, motion } from "framer-motion";

// Import all sub-components
import Game from "@/components/Game";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [showGame, setShowGame] = useState(false);

  // Initialize Lenis Smooth Scrolling
  useEffect(() => {
    // Only initialize smooth scroll when main website is active to avoid scroll conflicts during full-screen game
    if (showGame) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // https://www.desmos.com/calculator/brs54l4xou
      direction: "vertical",
      gestureDirection: "vertical",
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [showGame]);

  return (
    <main className="flex flex-col flex-1 w-full relative">
      <AnimatePresence mode="wait">
        {showGame ? (
          <Game key="game-entry" onComplete={() => setShowGame(false)} />
        ) : (
          <motion.div
            key="main-website"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="flex flex-col flex-1 w-full relative"
          >
            <Navbar />
            <Hero />
            <About />
            <Services />
            <Portfolio />
            <Process />
            <Testimonials />
            <Contact />
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
