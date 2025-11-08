"use client";

import { motion } from "framer-motion";

export default function FinalCTA() {
  return (
    <section className="w-full py-24 px-8 md:px-20 bg-linear-to-r from-orange-500 via-pink-500 to-purple-500 text-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold mb-6"
        >
          Start Creating Stunning Designs Today
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-white/90 mb-8 text-lg md:text-xl"
        >
          Transform your ideas into professional-quality visuals in minutes with
          our AI-powered design platform. No experience needed — just your creativity.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <a
            href="/signup"
            className="bg-white text-gray-900 font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Get Started Free
          </a>
          <a
            href="/contact"
            className="border border-white text-white font-semibold px-8 py-4 rounded-xl hover:bg-white hover:text-gray-900 transition-all duration-300"
          >
            Contact Sales
          </a>
        </motion.div>
      </div>

      {/* Decorative abstract shapes */}
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/10 rounded-full filter blur-3xl animate-pulse"></div>
      <div className="absolute -top-16 -right-16 w-96 h-96 bg-white/5 rounded-full filter blur-2xl animate-pulse"></div>
    </section>
  );
}
