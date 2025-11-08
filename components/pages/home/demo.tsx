"use client"

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";


export default function Demo() {
    // simple interactive state for the How It Works demo
    const [selectedFrame, setSelectedFrame] = useState<string | null>(null);
    const [selectedStyles, setSelectedStyles] = useState<string[]>([]);
    const [files, setFiles] = useState<File[]>([]);
    const [previews, setPreviews] = useState<string[]>([]);
    const [instructions, setInstructions] = useState("");

    useEffect(() => {
        // generate preview URLs when files change
        const urls = files.map((f) => URL.createObjectURL(f));
        setPreviews(urls);

        // revoke on cleanup
        return () => urls.forEach((u) => URL.revokeObjectURL(u));
    }, [files]);

    const toggleStyle = (style: string) => {
        setSelectedStyles((prev) =>
            prev.includes(style) ? prev.filter((s) => s !== style) : [...prev, style]
        );
    };

    const onFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selected = e.target.files;
        if (!selected) return;
        setFiles(Array.from(selected).slice(0, 6)); // limit previews to 6
    };

    const handleGenerate = () => {
        // Mock action — replace with API call to your AI generation endpoint
        console.log({
            selectedFrame,
            selectedStyles,
            files,
            instructions,
        });
        alert("Generate request prepared — connect this to your API.");
    };

    const frameOptions = [
        { id: "frame-1", label: "Classic", src: "/images/frames/frame1.png" },
        { id: "frame-2", label: "Modern", src: "/images/frames/frame2.png" },
        { id: "frame-3", label: "Minimal", src: "/images/frames/frame3.png" },
    ];

    const styleOptions = [
        "Minimalist",
        "Futuristic",
        "Retro",
        "High-Contrast",
        "Muted",
        "Illustrative",
    ];

    return (
        <section className="w-full py-20 px-6 md:px-20 bg-gray-50">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-10">
                    <motion.h3
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="text-xl md:text-2xl font-medium text-gray-800"
                    >
                        How it works
                    </motion.h3>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1, duration: 0.5 }}
                        viewport={{ once: true }}
                        className="text-gray-600 max-w-2xl mx-auto mt-2"
                    >
                        A simple four-step process — pick a frame, choose styles, upload
                        references, and describe your vision. Our AI handles the rest.
                    </motion.p>
                </div>

                {/* Steps */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                    {[
                        {
                            title: "1. Select a Design Frame",
                            desc: "Choose a base layout or frame that matches the structure you want (classic, modern, minimal).",
                        },
                        {
                            title: "2. Pick Design Styles",
                            desc: "Select one or more visual styles — Minimalist, Futuristic, Retro, etc. — to guide the look.",
                        },
                        {
                            title: "3. Upload Reference Images",
                            desc: "Provide photos, sketches, or inspiration images so the AI understands your visual direction.",
                        },
                        {
                            title: "4. Describe the Details",
                            desc: "Give clear instructions: colors, textures, mood, materials, focal points, and any constraints.",
                        },
                    ].map((s, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, delay: idx * 0.08 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
                        >
                            <div className="text-gray-800 font-semibold mb-2">{s.title}</div>
                            <div className="text-sm text-gray-600">{s.desc}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Interactive Demo Panel */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-2xl p-6 md:p-8 shadow-md border border-gray-100"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Left: Selection controls */}
                        <div className="space-y-6">
                            <div>
                                <div className="text-sm font-medium text-gray-800 mb-3">
                                    {"1) Select a frame"}
                                </div>

                                <div className="flex gap-3">
                                    {frameOptions.map((f) => (
                                        <button
                                            key={f.id}
                                            onClick={() => setSelectedFrame(f.id)}
                                            className={`flex flex-col items-center gap-2 p-2 rounded-xl border transition-shadow ${selectedFrame === f.id
                                                ? "border-black shadow-lg"
                                                : "border-gray-200 hover:shadow-sm"
                                                }`}
                                            aria-pressed={selectedFrame === f.id}
                                        >
                                            {/* if the images don't exist, show a simple placeholder */}
                                            <div className="w-28 h-20 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center">
                                                {/* use Image for static public images; fallback text if missing */}
                                                <Image
                                                    src={f.src}
                                                    alt={f.label}
                                                    width={112}
                                                    height={80}
                                                    className="object-cover"
                                                />
                                            </div>
                                            <div className="text-xs text-gray-700">{f.label}</div>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <div className="text-sm font-medium text-gray-800 mb-3">
                                    {"2) Choose styles"}
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {styleOptions.map((style) => {
                                        const active = selectedStyles.includes(style);
                                        return (
                                            <button
                                                key={style}
                                                onClick={() => toggleStyle(style)}
                                                className={`text-sm px-3 py-1 rounded-full border transition-colors ${active
                                                    ? "bg-black text-white border-black"
                                                    : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                                                    }`}
                                            >
                                                {style}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <div>
                                <div className="text-sm font-medium text-gray-800 mb-3">
                                    {"3) Upload reference images"}
                                </div>

                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input
                                        onChange={onFilesChange}
                                        type="file"
                                        multiple
                                        accept="image/*"
                                        className="hidden"
                                    />
                                    <div className="px-3 py-2 bg-black text-white rounded-md text-sm">
                                        Upload Images
                                    </div>
                                    <div className="text-sm text-gray-500">
                                        (up to 6 images)
                                    </div>
                                </label>

                                <div className="mt-3 flex gap-3 overflow-x-auto">
                                    {previews.length === 0 ? (
                                        <div className="text-sm text-gray-400">No images uploaded</div>
                                    ) : (
                                        previews.map((p, idx) => (
                                            <div
                                                key={p}
                                                className="w-24 h-16 rounded-md overflow-hidden border border-gray-200"
                                            >
                                                {/* use simple img for object URL previews */}
                                                <img src={p} alt={`preview-${idx}`} className="w-full h-full object-cover" />
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Right: Instruction & CTA */}
                        <div className="flex flex-col justify-between">
                            <div>
                                <div className="text-sm font-medium text-gray-800 mb-3">
                                    {"4) Describe your vision"}
                                </div>

                                <textarea
                                    value={instructions}
                                    onChange={(e) => setInstructions(e.target.value)}
                                    placeholder="Be specific: colors, materials, mood, focal points, text placement, size constraints, and anything else the AI should consider..."
                                    className="w-full min-h-[180px] p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black/10 resize-none"
                                />
                            </div>

                            <div className="mt-6 flex items-center justify-between gap-4">
                                <div className="text-sm text-gray-600">
                                    Ready to generate? We'll use your inputs as the AI prompt.
                                </div>

                                <button
                                    onClick={handleGenerate}
                                    className="gap-3 bg-black text-white px-5 py-2 rounded-full font-medium hover:bg-zinc-800 transition w-[200px] flex items-center justify-center"
                                >
                                    <h1>Generate Design</h1>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* small summary / preview row */}
                    <div className="mt-6 text-sm text-gray-600">
                        <strong>Summary:</strong>{" "}
                        {selectedFrame ? `Frame: ${selectedFrame}` : "No frame selected."}{" "}
                        {selectedStyles.length > 0 ? `• Styles: ${selectedStyles.join(", ")}` : "• No styles selected."}
                        {files.length > 0 ? ` • ${files.length} reference image(s).` : " • No reference images."}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}