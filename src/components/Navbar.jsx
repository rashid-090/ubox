"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import logo from "@/app/pobox-logo.webp";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Works", href: "#works" },
    { name: "Process", href: "#process" },
    { name: "Testimonials", href: "#testimonials" },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 px-4 md:px-12 py-4 ${
        scrolled ? "bg-[#f8f8f6]/90 backdrop-blur-md border-b-2 border-black py-3 shadow-[4px_4px_0px_#000]" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo from app folder */}
        <a href="#" className="flex items-center gap-3 group interactive">
          {/* <div className=" h-20 rounded-none overflow-hidden border border-black bg-white shadow-[2px_2px_0px_#000] group-hover:shadow-[4px_4px_0px_#dc2626] transition-all">
            <img src={logo.src || logo} alt="PO-Box Brand Logo" className="w-full h-full object-cover" />
          </div> */}
          <h1 className="text-2xl font-bold font-body">U-Box</h1>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 glass-card px-8 py-2.5 rounded-none border-2 border-black bg-white shadow-[2px_2px_0px_#000]">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs md:text-sm font-bold text-black hover:text-red-600 transition-colors relative group interactive uppercase tracking-wider"
            >
              {link.name}
              <span className="absolute bottom-[-4px] left-0 w-0 h-0.5 bg-red-600 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </nav>

        {/* CTA button */}
        <div>
          <a
            href="#contact"
            className="relative group inline-flex items-center justify-center px-6 py-2.5 text-xs md:text-sm font-black text-white transition-all duration-300 rounded-none overflow-hidden bg-black border-2 border-black shadow-[3px_3px_0px_#dc2626] hover:bg-red-600 hover:shadow-[3px_3px_0px_#000] interactive uppercase tracking-wider"
          >
            <span className="relative z-10 flex items-center gap-2">
              Dispatch
              <span className="w-2 h-2 bg-white animate-pulse" />
            </span>
          </a>
        </div>
      </div>
    </motion.header>
  );
}
