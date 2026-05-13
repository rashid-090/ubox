"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaQuoteLeft, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const TESTIMONIALS_DATA = [
  {
    id: 1,
    quote: "Aster Studio screen-printed our monolithic engine into an ultra-fast distributed print. Our alpha throughput surged by 400% within two decks.",
    author: "Elena Rostova",
    role: "Chief Technology Imprint",
    company: "Vanguard Systems",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 2,
    quote: "Their predictive matrix layout gave us absolute validation on physical layer economics before deploying production. Elite print strategy.",
    author: "Marcus Chen",
    role: "Managing Imprint",
    company: "Aura Deck Partners",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 3,
    quote: "The physical operational layer they mapped out eliminated over 12,000 manual workflow passes. Aster operates at peak contrast intensity.",
    author: "Sarah Jenkins",
    role: "VP Layout Architecture",
    company: "Omni Matrix",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto sliding carousel logic
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const handlePrev = () => {
    setIsAutoPlaying(false);
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  const handleNext = () => {
    setIsAutoPlaying(false);
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const currentItem = TESTIMONIALS_DATA[activeIndex];

  return (
    <section id="testimonials" className="py-24 md:py-36 px-4 max-w-5xl mx-auto relative z-10">
      {/* Header */}
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-white border-2 border-black text-black text-xs font-black uppercase tracking-widest mb-3 shadow-[2px_2px_0px_#000]"
        >
          Executive Signatures
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-black font-heading tracking-tight text-black uppercase leading-none"
        >
          Endorsed by Editorial Pioneers.
        </motion.h2>
      </div>

      {/* Carousel Container */}
      <div
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
        className="relative bg-white p-8 md:p-14 rounded-none border-2 border-black shadow-[8px_8px_0px_#000] overflow-hidden bg-halftone"
      >
        {/* Quote watermark indicator */}
        <div className="absolute top-4 left-4 text-black opacity-5 pointer-events-none select-none">
          <FaQuoteLeft className="text-8xl md:text-9xl" />
        </div>

        {/* Inner Solid White Content Tray */}
        <div className="relative z-10 bg-white p-6 md:p-8 border-2 border-black shadow-[4px_4px_0px_#dc2626]">
          {/* Sliding Item */}
          <div className="min-h-[220px] md:min-h-[180px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentItem.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-xl md:text-3xl text-black font-black font-heading leading-tight mb-8 uppercase tracking-tight">
                  "{currentItem.quote}"
                </p>

                {/* Author metadata */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t-2 border-black">
                  <div className="flex items-center gap-4">
                    <img
                      src={currentItem.avatar}
                      alt={currentItem.author}
                      className="w-12 h-12 md:w-14 md:h-14 rounded-none object-cover border-2 border-black grayscale contrast-150 shadow-[2px_2px_0px_#000]"
                    />
                    <div>
                      <h4 className="text-sm md:text-base font-black font-heading text-black uppercase">
                        {currentItem.author}
                      </h4>
                      <p className="text-xs text-red-600 font-bold uppercase tracking-wider mt-0.5">
                        {currentItem.role}
                      </p>
                      <p className="text-[10px] text-black font-bold tracking-widest uppercase">
                        {currentItem.company}
                      </p>
                    </div>
                  </div>

                  {/* Stamp tag */}
                  <div className="hidden sm:block border-2 border-red-600 text-red-600 px-2 py-1 text-[9px] font-black font-heading uppercase tracking-widest transform rotate-[-4deg]">
                    VERIFIED IMPRINT
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom utility deck controls */}
        <div className="mt-8 flex items-center justify-between relative z-20">
          {/* Progress indicator bars */}
          <div className="flex items-center gap-2">
            {TESTIMONIALS_DATA.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setIsAutoPlaying(false);
                  setActiveIndex(idx);
                }}
                className={`h-2.5 rounded-none border-2 border-black transition-all duration-200 interactive ${
                  idx === activeIndex ? "w-8 bg-red-600 shadow-[2px_2px_0px_#000]" : "w-3 bg-white"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Carousel navigation actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-none bg-white border-2 border-black flex items-center justify-center text-black hover:bg-black hover:text-white transition-all interactive shadow-[2px_2px_0px_#000]"
              aria-label="Previous Imprint"
            >
              <FaChevronLeft className="text-xs" />
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-none bg-white border-2 border-black flex items-center justify-center text-black hover:bg-black hover:text-white transition-all interactive shadow-[2px_2px_0px_#000]"
              aria-label="Next Imprint"
            >
              <FaChevronRight className="text-xs" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
