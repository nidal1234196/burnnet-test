"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export default function Products() {
    return(
        <section className="w-full py-24 px-8 md:px-20 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-semibold mb-4 text-gray-900"
          >
            Our Product Designs
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="text-gray-600 max-w-2xl mx-auto mb-12"
          >
            Explore a curated collection of our latest AI-generated product designs —
            crafted to inspire creativity, precision, and style across every industry.
          </motion.p>

          {/* Grid of product images */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "/images/products/design1.png",
              "/images/products/design2.png",
              "/images/products/design3.png",
              "/images/products/design4.png",
              "/images/products/design5.png",
              "/images/products/design6.png",
            ].map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: i * 0.1,
                  duration: 0.6,
                  ease: "easeOut",
                }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-300"
              >
                <Image
                  src={src}
                  alt={`Design ${i + 1}`}
                  width={500}
                  height={400}
                  className="object-cover w-full h-80 rounded-2xl group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors rounded-2xl flex items-center justify-center">
                  <span className="text-white text-lg opacity-0 group-hover:opacity-100 transition-opacity">
                    View Design
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    )
}