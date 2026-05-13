"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaArrowRight } from "react-icons/fa";

export default function Hero() {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const showcaseRef = useRef(null);
  const floatersRef = useRef([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Hero showcase frame scaling up from small to actual size on scroll
      if (showcaseRef.current) {
        gsap.fromTo(
          showcaseRef.current,
          { scale: 0.8 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // Hero Image subtle parallax scaling inside frame
      if (imageRef.current) {
        gsap.to(imageRef.current, {
          scale: 1.05,
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // Floating editorial badges subtle movement
      floatersRef.current.forEach((el, index) => {
        if (!el) return;
        gsap.to(el, {
          y: `${index % 2 === 0 ? "-" : "+"}=15`,
          x: `${index % 3 === 0 ? "+" : "-"}=10`,
          rotation: `${index % 2 === 0 ? 4 : -4}`,
          duration: 4 + index,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const addToFloaters = (el) => {
    if (el && !floatersRef.current.includes(el)) {
      floatersRef.current.push(el);
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-start pt-32 md:pt-40 pb-20 overflow-hidden"
    >
      {/* Floating Print Badges */}
      <div className="absolute inset-0 pointer-events-none z-10 max-w-7xl mx-auto hidden md:block">
        <div
          ref={addToFloaters}
          className="absolute top-1/4 left-[-1%] bg-white px-5 py-3 border-2 border-black shadow-[4px_4px_0px_#000] flex items-center gap-3"
        >
          <div className="w-2.5 h-2.5 bg-red-600 animate-pulse" />
          <span className="text-xs text-black font-bold tracking-widest uppercase">Editorial System</span>
        </div>

        <div
          ref={addToFloaters}
          className="absolute top-1/3 right-[3%] bg-white px-6 py-4 border-2 border-black shadow-[4px_4px_0px_#000] flex flex-col gap-1"
        >
          <span className="text-2xl font-black font-heading text-black leading-none">
            99.8%
          </span>
          <span className="text-[10px] text-red-600 font-bold uppercase tracking-widest">SLA Dispatch</span>
        </div>
      </div>

      {/* Hero Core Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 text-center flex flex-col items-center mt-4">
        {/* Subtitle Red Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-600 text-white border-2 border-black shadow-[3px_3px_0px_#000] mb-6 uppercase tracking-widest text-[10px] font-black"
        >
          <span className="w-1.5 h-1.5 bg-white animate-pulse block" />
          <span>Next-Gen Enterprise Engineering</span>
        </motion.div>

        {/* Main Headline mapped directly to PO-Box Sans */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-6xl lg:text-8xl font-heading font-black tracking-tight text-black max-w-5xl leading-none mb-6 uppercase"
        >
          We Build <span className="text-red-600 underline decoration-black decoration-4">Future-Ready</span> Solutions.
        </motion.h1>

        {/* Description mapped directly to Helvetica Extended */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs md:text-sm text-black max-w-2xl mb-10 leading-relaxed uppercase tracking-wider font-body"
        >
          Empowering enterprise pioneers with high-performance architectures, data-driven print layouts, and immersive visual strategies that outpace tomorrow.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-16"
        >
          <a
            href="#services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-black text-white font-black text-xs border-2 border-black shadow-[4px_4px_0px_#dc2626] hover:bg-red-600 hover:shadow-[4px_4px_0px_#000] transition-all group interactive uppercase tracking-widest"
          >
            <span>Explore Decks</span>
            <FaArrowRight className="transition-transform group-hover:translate-x-1" />
          </a>

          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-white text-black font-black text-xs border-2 border-black shadow-[4px_4px_0px_#000] hover:bg-black hover:text-white transition-all interactive uppercase tracking-widest"
          >
            Schedule Briefing
          </a>
        </motion.div>
      </div>

      {/* Embedded High-Contrast Half-Tone Showcase Image Container */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 w-full max-w-5xl mx-auto px-4"
      >
        <div ref={showcaseRef} className="relative aspect-[16/9] md:aspect-[21/9] rounded-none overflow-hidden p-2 bg-white border-2 border-black shadow-[8px_8px_0px_#000] group origin-center">
          <div className="relative w-full h-full overflow-hidden border-2 border-black bg-halftone">
            <img
              ref={imageRef}
              src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1600&auto=format&fit=crop"
              alt="Editorial Half-Tone Print Interface"
              className="w-full h-full object-cover object-center grayscale contrast-125 mix-blend-multiply"
            />
            {/* Overlay Grid Line / Dotted Matrix Overlay */}
            <div className="absolute inset-0 halftone-dots-dense opacity-20 mix-blend-color-burn pointer-events-none" />
            
            {/* Print interface notification tags inside image */}
            <div className="absolute bottom-6 left-6 flex items-center gap-3 z-10 bg-white p-3 border-2 border-black shadow-[2px_2px_0px_#dc2626]">
              <div className="w-3 h-3 bg-red-600 animate-pulse" />
              <div className="flex flex-col">
                <span className="text-black font-black text-[10px] md:text-xs uppercase tracking-widest">Half-Tone Pipeline</span>
                <span className="text-gray-600 text-[9px] uppercase tracking-wider">Matrix Output Active</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
