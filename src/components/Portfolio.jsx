"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowUp } from "react-icons/fa";

const PORTFOLIO_PROJECTS = [
  {
    id: 1,
    title: "Apex Layer Ledger",
    category: "Fintech",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    metric: "320% Print Vol.",
  },
  {
    id: 2,
    title: "Omni Mind Layout",
    category: "AI Models",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
    metric: "12ms Screen Pass",
  },
  {
    id: 3,
    title: "Vanguard Core Deck",
    category: "Enterprise",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
    metric: "Zero Drop Rate",
  },
  {
    id: 4,
    title: "Ether Nexus Layout",
    category: "Web3",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=800&auto=format&fit=crop",
    metric: "$1.2B Base Value",
  },
  {
    id: 5,
    title: "Neuro Print Analytics",
    category: "AI Models",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
    metric: "99.4% Contrast",
  },
  {
    id: 6,
    title: "Aura Deck Systems",
    category: "Fintech",
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=800&auto=format&fit=crop",
    metric: "45M Blocks/sec",
  },
];

const CATEGORIES = ["All", "Fintech", "AI Models", "Enterprise", "Web3"];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = activeFilter === "All"
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter(p => p.category === activeFilter);

  return (
    <section id="works" className="py-24 md:py-36 px-4 max-w-7xl mx-auto relative z-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-3"
          >
            <span className="h-1 w-8 bg-black" />
            <span className="text-xs uppercase tracking-widest text-black font-black font-heading">Verified Imprints</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-black font-heading tracking-tight text-black uppercase leading-none"
          >
            Proof of Output.
          </motion.h2>
        </div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center gap-2 p-1 bg-white border-2 border-black shadow-[4px_4px_0px_#000]"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-none text-xs md:text-sm font-black transition-all duration-200 interactive uppercase tracking-wider ${
                activeFilter === cat
                  ? "bg-red-600 text-white border-2 border-black shadow-[2px_2px_0px_#000]"
                  : "text-black hover:bg-black hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>
      </div>

      {/* Grid Showcase */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ layout: { type: "spring", stiffness: 350, damping: 30 }, duration: 0.4 }}
              key={project.id}
              className="group relative aspect-[4/3] rounded-none overflow-hidden bg-white border-2 border-black shadow-[6px_6px_0px_#000] interactive cursor-none p-2"
            >
              {/* Image Matrix Container */}
              <div className="relative w-full h-full overflow-hidden border-2 border-black bg-halftone">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center grayscale contrast-150 mix-blend-multiply group-hover:scale-105 transition-transform duration-700"
                />

                {/* Halftone texture layer */}
                <div className="absolute inset-0 halftone-dots-dense opacity-20 mix-blend-color-burn pointer-events-none" />

                {/* Top tag */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-white border-2 border-black text-[10px] text-black font-black font-heading uppercase tracking-widest shadow-[2px_2px_0px_#000]">
                  {project.category}
                </div>

                {/* Bottom Content overlay */}
                <div className="absolute bottom-4 left-4 right-4 bg-white p-3 border-2 border-black shadow-[3px_3px_0px_#dc2626] flex items-end justify-between z-10">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black font-heading text-red-600 tracking-widest uppercase block">
                      {project.metric}
                    </span>
                    <h3 className="text-base md:text-lg font-black font-heading text-black uppercase mt-0.5 leading-none group-hover:underline">
                      {project.title}
                    </h3>
                  </div>

                  {/* Arrow block */}
                  <div className="w-8 h-8 rounded-none border-2 border-black bg-black flex items-center justify-center text-white group-hover:bg-red-600 transition-colors flex-shrink-0">
                    <FaArrowUp className="transform rotate-45 text-xs" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
