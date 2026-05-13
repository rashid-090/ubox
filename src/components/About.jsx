"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function About() {
  const sectionRef = useRef(null);
  const countersRef = useRef(null);

  // Counter States
  const [clientsCount, setClientsCount] = useState(0);
  const [projectsCount, setProjectsCount] = useState(0);
  const [growthCount, setGrowthCount] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const counterObj = { clients: 0, projects: 0, growth: 0 };

      gsap.to(counterObj, {
        clients: 250,
        projects: 420,
        growth: 350,
        duration: 2.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: countersRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
        onUpdate: () => {
          setClientsCount(Math.floor(counterObj.clients));
          setProjectsCount(Math.floor(counterObj.projects));
          setGrowthCount(Math.floor(counterObj.growth));
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 md:py-36 px-4 max-w-7xl mx-auto relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Side: Editorial Half-Tone Print Mockup container */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-[4/5] rounded-none overflow-hidden bg-white border-2 border-black shadow-[8px_8px_0px_#000] p-2 group"
        >
          <div className="relative w-full h-full overflow-hidden border-2 border-black bg-halftone">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop"
              alt="Aster Editorial Strategy Deck"
              className="w-full h-full object-cover object-center grayscale contrast-150 mix-blend-multiply group-hover:scale-105 transition-transform duration-700"
            />
            {/* Screen-printed texture overlay */}
            <div className="absolute inset-0 halftone-dots-dense opacity-25 mix-blend-color-burn pointer-events-none" />
            
            {/* Editorial pull deck overlay */}
            <div className="absolute bottom-6 left-6 right-6 bg-white p-4 border-2 border-black shadow-[4px_4px_0px_#dc2626]">
              <p className="text-xs text-red-600 font-black tracking-widest uppercase font-heading">Strategic Matrix</p>
              <p className="text-xs text-black mt-1 font-bold tracking-wider uppercase leading-snug">
                Re-architecting global mechanics into solid print systems.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Side: High-Contrast Text Decks */}
        <div className="flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-4"
          >
            <span className="h-1 w-10 bg-red-600" />
            <span className="text-xs uppercase tracking-widest text-black font-black font-heading">Manifesto Deck</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-black font-heading tracking-tight text-black leading-none mb-6 uppercase"
          >
            Pioneering structural integrity for market supremacy.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-black font-bold text-xs md:text-sm tracking-wider leading-relaxed mb-8 uppercase"
          >
            We align ambitious vision with hard physical print logic. Aster Studio integrates bold editorial half-tone patterns, robust operational matrices, and hyper-optimized engineering constraints to unlock absolute visual impact.
          </motion.p>

          {/* Counters Grid inside solid editorial framed boxes */}
          <div ref={countersRef} className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <div className="bg-white p-4 border-2 border-black shadow-[4px_4px_0px_#000] flex flex-col justify-between border-l-8 border-l-black">
              <span className="text-3xl md:text-4xl font-black font-heading text-black leading-none block">
                {clientsCount}+
              </span>
              <span className="text-[10px] text-red-600 font-bold uppercase tracking-widest mt-2 block">Global Accounts</span>
            </div>

            <div className="bg-white p-4 border-2 border-black shadow-[4px_4px_0px_#000] flex flex-col justify-between border-l-8 border-l-red-600">
              <span className="text-3xl md:text-4xl font-black font-heading text-black leading-none block">
                {projectsCount}+
              </span>
              <span className="text-[10px] text-black font-bold uppercase tracking-widest mt-2 block">Decks Published</span>
            </div>

            <div className="bg-white p-4 border-2 border-black shadow-[4px_4px_0px_#000] flex flex-col justify-between border-l-8 border-l-black">
              <span className="text-3xl md:text-4xl font-black font-heading text-black leading-none block">
                {growthCount}%
              </span>
              <span className="text-[10px] text-red-600 font-bold uppercase tracking-widest mt-2 block">Alpha Velocity</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
