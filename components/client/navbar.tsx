"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const navlinks: { header: string; sublinks: { name: string; href: string }[] }[] = [
    {
        header: "Purchase",
        sublinks: [
            { name: "Customize Tuners", href: "/customize-tuners" },
            { name: "In Stock", href: "/in-stock" },
            { name: "Luthier & Retailer Discounts", href: "/luthier-retailer-discounts" },
        ],
    },
    {
        header: "Media",
        sublinks: [
            { name: "Hand Engraved Tuners", href: "/media?filter=hand-engraved-tuners" },
            { name: "Standard Tuners", href: "/media?filter=standard-tuners" },
            { name: "Videos", href: "/media?filter=videos" },
        ],
    },
    {
        header: "Product Info",
        sublinks: [
            { name: "Features", href: "/features" },
            { name: "Dimensions", href: "/dimensions" },
        ],
    },
];

export default function Navbar() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const [user, setUser] = useState(null);

    return (
        <nav className="w-full fixed top-0 left-0 z-50 border-b border-zinc-200 bg-white/70 backdrop-blur-md shadow-sm px-40 flex items-center justify-between">
            <div className="flex items-center justify-center px-6 py-4 gap-9">
                {/* Logo */}
                <a href="/">
                <img
                    src="/images/assets/logo.png"
                    alt="Logo"
                    className="h-8 w-auto object-contain"
                />
                </a>

                {/* Navigation Links */}
                <div className="flex items-center gap-8 relative">
                    {navlinks.map((nav, i) => (
                        <div
                            key={i}
                            className="relative"
                            onMouseEnter={() => setOpenIndex(i)}
                            onMouseLeave={() => setOpenIndex(null)}
                        >
                            {/* Header */}
                            <button
                                className={`text-sm font-medium transition-colors duration-200 ${openIndex === i ? "text-black" : "text-zinc-700 hover:text-black"
                                    }`}
                            >
                                {nav.header}
                            </button>

                            {/* Dropdown */}
                            <AnimatePresence>
                                {openIndex === i && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.2 }}
                                        className="absolute top-full left-1/2 -translate-x-1/2 mt-8 bg-white/90 backdrop-blur-md shadow-lg rounded-xl border border-zinc-200 py-3 px-4 min-w-[220px]"
                                    >
                                        <ul className="flex flex-col gap-2 text-sm text-zinc-700">
                                            {nav.sublinks.map((sublink, j) => (
                                                <li key={j}>
                                                    <a
                                                        href={sublink.href}
                                                        className="block px-2 py-1 rounded-md hover:bg-zinc-100 transition-colors"
                                                    >
                                                        {sublink.name}
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                    <Link
                        href="/contact"
                        className={`text-sm font-medium transition-all hover:underline duration-500`}
                    >
                        Contact
                    </Link>
                </div>
            </div>
            {user ? (<Link href="/dashboard" className="text-sm font-semibold px-3 py-1.5 rounded-md bg-black text-white hover:bg-zinc-800 transition-colors" > Dashboard </Link>) :
                (<Link href="/api/auth/signin" className="text-sm font-semibold px-3 py-1.5 rounded-md bg-zinc-900 text-white hover:bg-zinc-800 transition-colors" > Sign In </Link>)}
        </nav>
    );
}

