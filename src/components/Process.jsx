"use client";

import { motion } from "framer-motion";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Heuristic Audit",
    subtitle: "Mapping Current Architecture",
    description: "Deep dive into existing workflows, legacy codebase debt, unit economics, and target audience friction points to construct a predictive operational baseline.",
    deckTag: "STAGE I",
  },
  {
    step: "02",
    title: "Predictive Wireframing",
    subtitle: "Simulating Scalability Loops",
    description: "Engineering tailored system architectures and user interaction prototypes mapped directly against heuristic acceleration models and multi-layered performance goals.",
    deckTag: "STAGE II",
  },
  {
    step: "03",
    title: "High-Performance Build",
    subtitle: "Optimized Edge Engineering",
    description: "Executing pure component-based logic, sub-second API pipelines, zero-downtime serverless nodes, and highly resilient cloud-native security postures.",
    deckTag: "STAGE III",
  },
  {
    step: "04",
    title: "Autonomous Deployment",
    subtitle: "Continuous Market Dominance",
    description: "Launching rigorous edge-load tests, continuous integration webhooks, automated analytics tracing, and ongoing algorithmic advisory for sustained alpha returns.",
    deckTag: "STAGE IV",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 md:py-36 px-4 max-w-5xl mx-auto relative z-10">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-black text-white text-xs font-black uppercase tracking-widest mb-4 font-heading"
        >
          Execution Blueprint
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-black font-heading tracking-tight text-black uppercase leading-none"
        >
          Our 4-Phase Print & System Framework.
        </motion.h2>
      </div>

      {/* Sticky Stacking Cards Layout */}
      <div className="relative flex flex-col gap-12 md:gap-20 pb-20">
        {PROCESS_STEPS.map((item, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            key={item.step}
            className="sticky w-full z-10 transition-all duration-500"
            style={{ top: `calc(7rem + ${idx * 1.5}rem)` }}
          >
            {/* Inner Content Solid White Editorial Box to cleanly occlude lower cards */}
            <div className="bg-white p-8 md:p-12 rounded-none border-2 border-black shadow-[6px_6px_0px_#000] relative overflow-hidden group interactive">
              {/* Subtle top indicator line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-black" />

              {/* Dotted corner backdrop decor */}
              <div className="absolute -top-12 -right-12 w-32 h-32 halftone-dots-dense opacity-10 pointer-events-none" />

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                {/* Step Number Badge */}
                <div className="md:col-span-3 flex flex-row md:flex-col items-baseline md:items-start justify-between md:justify-start gap-2 border-b-2 md:border-b-0 md:border-r-2 border-black pb-4 md:pb-0 md:pr-4">
                  <span className="text-5xl md:text-7xl font-black font-heading text-black select-none leading-none">
                    {item.step}
                  </span>
                  <span className="text-[10px] font-black font-heading text-red-600 tracking-widest uppercase mt-1">
                    {item.deckTag}
                  </span>
                </div>

                {/* Main Content Narrative */}
                <div className="md:col-span-9 flex flex-col pt-1">
                  <span className="bg-black text-white px-2 py-0.5 text-[10px] font-black font-heading uppercase tracking-widest block w-max mb-3">
                    {item.subtitle}
                  </span>
                  
                  <h3 className="text-2xl md:text-3xl font-black font-heading text-black mb-4 uppercase leading-none group-hover:text-red-600 transition-colors">
                    {item.title}
                  </h3>
                  
                  <p className="text-black text-xs font-bold leading-relaxed uppercase tracking-wider">
                    {item.description}
                  </p>

                  {/* Bottom assurance layout trackers */}
                  <div className="mt-8 pt-4 border-t-2 border-black flex flex-wrap items-center gap-6 text-[10px] font-black font-heading uppercase tracking-widest text-black">
                    <span className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-600" />
                      Deterministic SLA
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-black" />
                      Physical Layer Integration
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
