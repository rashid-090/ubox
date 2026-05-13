"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { FaCheckCircle } from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Signature identity required";
    if (!formData.email.trim()) {
      newErrors.email = "Dispatch route required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid address logic";
    }
    if (!formData.message.trim()) newErrors.message = "Manifesto parameters required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API submission sequence
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Trigger classic publication celebration
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#000000', '#dc2626', '#ffffff']
      });
    }, 1500);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <section id="contact" className="py-24 md:py-36 px-4 max-w-4xl mx-auto relative z-10">
      {/* Header */}
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-white border-2 border-black text-black text-xs font-black uppercase tracking-widest mb-3 shadow-[2px_2px_0px_#000]"
        >
          Dispatch Desk
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-black font-heading tracking-tight text-black uppercase leading-none"
        >
          Initialize Transmission.
        </motion.h2>
      </div>

      {/* Form Container */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-white p-8 md:p-12 rounded-none border-2 border-black shadow-[8px_8px_0px_#000] relative overflow-hidden bg-halftone"
      >
        {/* Internal solid form tray */}
        <div className="relative z-10 bg-white p-6 md:p-8 border-2 border-black shadow-[4px_4px_0px_#dc2626]">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="flex flex-col gap-1.5 relative">
                    <label className="text-[10px] font-black font-heading text-black tracking-widest uppercase">
                      Signature Identity *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Helena Vance"
                      className={`w-full px-4 py-3 rounded-none bg-white border-2 text-black text-xs md:text-sm font-bold outline-none transition-all interactive shadow-[2px_2px_0px_#000] ${
                        errors.name
                          ? "border-red-600 focus:shadow-[4px_4px_0px_#dc2626]"
                          : "border-black focus:shadow-[4px_4px_0px_#dc2626]"
                      }`}
                    />
                    {errors.name && (
                      <motion.span
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-[10px] text-red-600 font-black font-heading absolute -bottom-5 right-1 uppercase"
                      >
                        {errors.name}
                      </motion.span>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-1.5 relative">
                    <label className="text-[10px] font-black font-heading text-black tracking-widest uppercase">
                      Dispatch Address *
                    </label>
                    <input
                      type="text"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="helena@matrix.io"
                      className={`w-full px-4 py-3 rounded-none bg-white border-2 text-black text-xs md:text-sm font-bold outline-none transition-all interactive shadow-[2px_2px_0px_#000] ${
                        errors.email
                          ? "border-red-600 focus:shadow-[4px_4px_0px_#dc2626]"
                          : "border-black focus:shadow-[4px_4px_0px_#dc2626]"
                      }`}
                    />
                    {errors.email && (
                      <motion.span
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-[10px] text-red-600 font-black font-heading absolute -bottom-5 right-1 uppercase"
                      >
                        {errors.email}
                      </motion.span>
                    )}
                  </div>
                </div>

                {/* Company optional field */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-black font-heading text-black tracking-widest uppercase">
                    Entity / Bureau (Optional)
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Vanguard Core Group"
                    className="w-full px-4 py-3 rounded-none bg-white border-2 border-black text-black text-xs md:text-sm font-bold outline-none shadow-[2px_2px_0px_#000] focus:shadow-[4px_4px_0px_#dc2626] transition-all interactive"
                  />
                </div>

                {/* Message brief field */}
                <div className="flex flex-col gap-1.5 relative">
                  <label className="text-[10px] font-black font-heading text-black tracking-widest uppercase">
                    Manifesto Objectives *
                  </label>
                  <textarea
                    rows={4}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Specify target layout metrics, operational contrasts, or print parameters..."
                    className={`w-full px-4 py-3 rounded-none bg-white border-2 text-black text-xs md:text-sm font-bold outline-none resize-none transition-all interactive shadow-[2px_2px_0px_#000] ${
                      errors.message
                        ? "border-red-600 focus:shadow-[4px_4px_0px_#dc2626]"
                        : "border-black focus:shadow-[4px_4px_0px_#dc2626]"
                    }`}
                  />
                  {errors.message && (
                    <motion.span
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-[10px] text-red-600 font-black font-heading absolute -bottom-5 right-1 uppercase"
                    >
                      {errors.message}
                    </motion.span>
                  )}
                </div>

                {/* Submit trigger button */}
                <div className="mt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-none bg-black text-white font-black font-heading text-xs uppercase tracking-widest border-2 border-black shadow-[4px_4px_0px_#dc2626] hover:bg-red-600 hover:shadow-[4px_4px_0px_#000] transition-all duration-200 interactive disabled:opacity-70"
                  >
                    {isSubmitting ? "TRANSMITTING PROTOCOLS..." : "DISPATCH PROTOCOL IMPRINT"}
                  </button>
                </div>

                {/* Footnote stamp */}
                <p className="text-[9px] text-center text-black font-bold uppercase tracking-widest mt-2 border-t-2 border-black pt-3">
                  STRICT RECORDING CONFIDENTIALITY ENFORCED
                </p>
              </motion.form>
            ) : (
              /* Successful submission state */
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-10 gap-4"
              >
                <div className="w-16 h-16 border-2 border-black bg-red-600 text-white flex items-center justify-center shadow-[4px_4px_0px_#000]">
                  <FaCheckCircle className="text-3xl" />
                </div>

                <h3 className="text-2xl md:text-3xl font-black font-heading text-black uppercase mt-2">
                  Dispatch Documented.
                </h3>

                <p className="text-black text-xs font-bold max-w-md leading-relaxed uppercase tracking-wider">
                  Your manifesto parameters have been archived in Aster Studio's editorial deck. An engineer will cross-reference your logic models and respond within 4 hours.
                </p>

                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({ name: "", email: "", company: "", message: "" });
                  }}
                  className="mt-6 px-6 py-2 rounded-none bg-white text-black font-black font-heading text-xs uppercase tracking-widest border-2 border-black shadow-[2px_2px_0px_#000] hover:bg-black hover:text-white transition-all interactive"
                >
                  Log New Briefing
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
