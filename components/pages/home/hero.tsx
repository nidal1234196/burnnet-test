"use client"

import { motion } from "framer-motion"

export default function Hero() {
    return (
        <div className="w-full h-screen flex items-center justify-center p-20 relative overflow-hidden">
            <div className="w-full h-full rounded-2xl bg-gray-200 bg-[url(/images/assets/hero.png)] bg-cover bg-center bg-no-repeat text-white flex items-end justify-start relative">
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/30 to-transparent rounded-2xl"></div>

                <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className="relative z-10 p-6 md:p-10 max-w-3xl"
                >
                    <div className="bg-black/40 backdrop-blur-xl rounded-xl p-6 md:p-8 shadow-lg">
                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                            className="text-sm md:text-base text-zinc-200 mb-4"
                        >
                            Instantly generate stunning designs tailored to your brand — from
                            concepts to polished visuals, powered by cutting-edge AI technology.
                        </motion.p>
                        <motion.h1
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.7 }}
                            className="text-2xl md:text-6xl font-semibold leading-snug"
                        >
                            Design Smarter with AI-Powered Creativity
                        </motion.h1>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}