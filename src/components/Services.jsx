"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaBrain, FaChartLine, FaShieldAlt, FaCloudUploadAlt, FaCogs, FaUsers } from "react-icons/fa";

const SERVICES_DATA = [
  {
    icon: FaBrain,
    title: "Predictive Intelligence",
    description: "Harnessing machine learning logic and heuristic data matrices to map out absolute print trajectories.",
    deckCode: "DECK-01",
  },
  {
    icon: FaChartLine,
    title: "Venture Scalability",
    description: "Deep audit of unit economics and structural core layouts to remove bottlenecks and enforce exponential margins.",
    deckCode: "DECK-02",
  },
  {
    icon: FaShieldAlt,
    title: "Enterprise Resilience",
    description: "Fortifying infrastructure, multi-layered compliance layouts, and robust operational safeguards against systemic defaults.",
    deckCode: "DECK-03",
  },
  {
    icon: FaCloudUploadAlt,
    title: "Edge Re-Platforming",
    description: "Migrating legacy core applications into hyper-optimized distributed prints with automated dispatch triggers.",
    deckCode: "DECK-04",
  },
  {
    icon: FaCogs,
    title: "Autonomous Systems",
    description: "Mapping end-to-end operational matrices and integrating physical agent scripts to eliminate manual labor cycles.",
    deckCode: "DECK-05",
  },
  {
    icon: FaUsers,
    title: "Executive Advisory",
    description: "Direct board-level system integration, high-stakes layout verification, and premium engineering placement.",
    deckCode: "DECK-06",
  },
];

function ServiceCard({ service, index }) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    
    const centerX = box.width / 2;
    const centerY = box.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -8; // slight rigid tilt
    const rotateY = ((x - centerX) / centerX) * 8;

    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  const IconComponent = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ rotateX: rotate.x, rotateY: rotate.y }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className="bg-white p-8 rounded-none h-full flex flex-col justify-between relative group overflow-hidden border-2 border-black shadow-[4px_4px_0px_#000] hover:shadow-[8px_8px_0px_#dc2626] transition-all duration-300 interactive"
      >
        {/* Background Half-tone mesh subtle overlay on hover */}
        <div className="absolute inset-0 halftone-dots-dense opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none" />

        {/* Content */}
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div className="w-12 h-12 rounded-none border-2 border-black bg-white flex items-center justify-center text-xl text-black group-hover:bg-red-600 group-hover:text-white transition-all shadow-[2px_2px_0px_#000]">
              <IconComponent />
            </div>
            <span className="text-[10px] font-black font-heading bg-black text-white px-2 py-0.5 uppercase tracking-widest">
              {service.deckCode}
            </span>
          </div>

          <h3 className="text-xl font-black font-heading text-black mb-3 group-hover:text-red-600 transition-colors uppercase">
            {service.title}
          </h3>

          <p className="text-black font-bold text-xs leading-relaxed uppercase tracking-wider">
            {service.description}
          </p>
        </div>

        {/* Bottom decor line */}
        <div className="relative z-10 mt-8 pt-4 border-t-2 border-black flex items-center justify-between">
          <span className="text-[10px] font-black font-heading uppercase tracking-widest text-black group-hover:text-red-600 transition-colors">
            Inspect Blueprint
          </span>
          <span className="w-2 h-2 bg-black group-hover:bg-red-600 transition-colors" />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-36 px-4 max-w-7xl mx-auto relative z-10">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1 bg-white border-2 border-black text-black text-xs font-black uppercase tracking-widest mb-4 shadow-[2px_2px_0px_#000]"
        >
          Core Decks
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-black font-heading tracking-tight text-black leading-none uppercase"
        >
          Engineering architectures screen-printed for absolute leverage.
        </motion.h2>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {SERVICES_DATA.map((service, idx) => (
          <ServiceCard key={service.title} service={service} index={idx} />
        ))}
      </div>
    </section>
  );
}
