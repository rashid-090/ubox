"use client";

import { motion } from "framer-motion";
import { FaTwitter, FaLinkedinIn, FaGithub, FaDiscord, FaArrowUp } from "react-icons/fa";
import logo from "@/app/pobox-logo.webp";
export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    { icon: FaTwitter, href: "#", name: "Twitter" },
    { icon: FaLinkedinIn, href: "#", name: "LinkedIn" },
    { icon: FaGithub, href: "#", name: "GitHub" },
    { icon: FaDiscord, href: "#", name: "Discord" },
  ];

  return (
    <footer className="relative border-t-2 border-black bg-white py-12 md:py-16 px-4 z-10 overflow-hidden bg-halftone">
      <div className="max-w-7xl mx-auto flex flex-col gap-10 bg-white p-8 border-2 border-black shadow-[4px_4px_0px_#000]">
        {/* Top bar: Brand & Socials */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 group interactive"
          >
            {/* <img src={logo.src || logo} alt="PO-Box Brand Logo" className="w-full h-14 object-cover" /> */}
            <h1 className="text-2xl font-bold font-body">U-Box</h1>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-3"
          >
            {socialLinks.map((social) => {
              const IconComponent = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="w-10 h-10 rounded-none bg-white border-2 border-black flex items-center justify-center text-black hover:text-white hover:bg-black transition-all duration-200 interactive group shadow-[2px_2px_0px_#000] hover:shadow-[2px_2px_0px_#dc2626]"
                >
                  <IconComponent className="group-hover:scale-110 transition-transform text-sm" />
                </a>
              );
            })}
          </motion.div>
        </div>

        {/* Divider line */}
        <div className="h-0.5 w-full bg-black" />

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-4 text-xs text-black font-bold tracking-wider uppercase">
          <p>© {new Date().getFullYear()} Aster Studio Deck. All structural imprints reserved.</p>

          <div className="flex flex-wrap items-center gap-6">
            <a href="#" className="hover:text-red-600 hover:underline transition-colors interactive">Privacy Deck</a>
            <a href="#" className="hover:text-red-600 hover:underline transition-colors interactive">Security Matrix</a>
            
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-black hover:text-red-600 transition-colors interactive py-1 font-black font-heading uppercase tracking-widest border-l-2 border-black pl-4"
            >
              <span>Back to Index</span>
              <FaArrowUp className="text-[10px]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
