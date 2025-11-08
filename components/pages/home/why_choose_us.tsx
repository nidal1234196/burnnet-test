"use client";

import { motion } from "framer-motion";
import { FaBolt, FaPalette, FaBrain, FaLayerGroup } from "react-icons/fa";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <FaBolt className="text-orange-500 text-3xl mb-3" />,
      title: "Lightning-Fast Design Generation",
      desc: "Get high-quality visuals in seconds with our optimized AI engine — saving hours of manual work.",
    },
    {
      icon: <FaPalette className="text-blue-500 text-3xl mb-3" />,
      title: "Tailored Creative Control",
      desc: "Choose from various design styles, tones, and color palettes to perfectly match your brand.",
    },
    {
      icon: <FaBrain className="text-purple-500 text-3xl mb-3" />,
      title: "Intelligent Refinement",
      desc: "Our AI learns from your feedback to produce more precise, detailed, and professional results over time.",
    },
    {
      icon: <FaLayerGroup className="text-green-500 text-3xl mb-3" />,
      title: "Ready for Any Platform",
      desc: "Export designs for web, print, and social media in multiple formats — all optimized automatically.",
    },
  ];

  return (
    <section className="w-full py-24 px-8 md:px-20 bg-gray-50 border-t border-gray-200">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-semibold mb-4 text-gray-900"
        >
          Why Choose Us
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-gray-600 max-w-2xl mx-auto mb-16"
        >
          We combine AI precision with creative flexibility to deliver designs that
          feel handcrafted, professional, and uniquely yours.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 p-8 text-center border border-gray-100"
            >
              <div className="flex flex-col items-center justify-center">
                {feature.icon}
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
