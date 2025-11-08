"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sophia Lee",
      role: "Brand Designer, FlowStudio",
      image: "/images/users/user1.png",
      quote:
        "This AI design tool completely changed how I work. I can create polished concepts in minutes — it feels like having a creative partner that never runs out of ideas.",
    },
    {
      name: "Liam Carter",
      role: "Creative Director, Nova Agency",
      image: "/images/users/user2.png",
      quote:
        "The balance between control and automation is amazing. I just describe my idea and the AI turns it into something visually stunning and on-brand every single time.",
    },
    {
      name: "Emma Rodriguez",
      role: "Freelance Illustrator",
      image: "/images/users/user3.png",
      quote:
        "I use it for my clients’ moodboards and final visuals. It’s intuitive, fun, and incredibly fast — easily one of my favorite creative tools right now.",
    },
  ];

  return (
    <section className="w-full py-24 px-8 md:px-20 bg-white border-t border-gray-200">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-semibold mb-4 text-gray-900"
        >
          What Our Users Say
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-gray-600 max-w-2xl mx-auto mb-16"
        >
          Designers, agencies, and creators around the world rely on our AI-powered
          platform to bring their ideas to life faster than ever.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 mb-4 relative rounded-full overflow-hidden">
                  <Image
                    src={t.image}
                    alt={t.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{t.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{t.role}</p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  “{t.quote}”
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
