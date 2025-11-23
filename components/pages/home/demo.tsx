"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { server } from "@/config";
import GeneratedImageDisplay from "@/components/client/GeneratedImageDisplay";
import { toast } from "sonner";

export default function Demo() {
    const [selectedFrame, setSelectedFrame] = useState<string | null>(null);
    const [selectedTheme, setSelectedTheme] = useState<string | null>("frame-1");
    const [detailLevel, setDetailLevel] = useState<number>(5);
    const [symmetry, setSymmetry] = useState<string>("none");
    const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);

    const frameOptions = [
        { id: "frame-1", label: "Classic", src: "/images/frames/frame1.png" },
        { id: "frame-2", label: "Modern", src: "/images/frames/frame2.png" },
        { id: "frame-3", label: "Minimal", src: "/images/frames/frame3.png" },
        { id: "frame-4", label: "Minimal", src: "/images/frames/frame4.png" },
        { id: "frame-5", label: "Minimal", src: "/images/frames/frame5.png" },
    ];

    const themeOptions = [
        "Classic",
        "Tarot Occult",
        "Simple Lines",
        "Art Nouveau",
    ];

    const symmetryOptions = [
        { id: "none", label: "None" },
        { id: "partial", label: "Partial" },
        { id: "full", label: "Full" },
    ];

    const handleGenerate = async () => {
        if (!selectedFrame) {
            return toast.error("Please select a frame first.");
        }

        const formData = new FormData();
        const getFrame = frameOptions.find((i) => i.id === selectedFrame);

        formData.append("frame", getFrame?.src || "");
        formData.append("theme", selectedTheme || "");
        formData.append("detailLevel", String(detailLevel));
        formData.append("symmetry", symmetry);

        const loadingToast = toast.loading("Generating your design...");

        try {
            const res = await fetch(`${server}/api/generate`, {
                method: "POST",
                body: formData,
                cache: "no-store",
            });

            if (!res.ok) {
                throw new Error("Generation failed");
            }

            const result = await res.json();
            setGeneratedImageUrl(result.path);

            toast.success("Design generated successfully!", {
                id: loadingToast,
            });
        } catch (error: any) {
            console.error(error);

            toast.error("Failed to generate design. Try again.", {
                id: loadingToast,
            });
        }
    };

    return (
        <section className="w-full py-20 px-6 md:px-20 bg-gray-50">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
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
                        A simple four-step process — choose a plate, choose a theme, choose level of
                        detail, choose symmetry. Our AI handles the rest.
                    </motion.p>
                </div>

                {/* Interactive Panel */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-2xl p-6 md:p-8 shadow-md border border-gray-100"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Left controls */}
                        <div className="space-y-6">
                            {/* Frame */}
                            <div>
                                <div className="text-sm font-medium text-gray-800 mb-3">
                                    1) Select a Frame
                                </div>
                                <div className="flex gap-3 flex-wrap">
                                    {frameOptions.map((f) => (
                                        <button
                                            key={f.id}
                                            onClick={() => setSelectedFrame(f.id)}
                                            className={`flex flex-col items-center gap-2 p-2 rounded-xl border transition-shadow ${
                                                selectedFrame === f.id
                                                    ? "border-black shadow-lg"
                                                    : "border-gray-200 hover:shadow-sm"
                                            }`}
                                        >
                                            <div className="w-28 h-20 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center">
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

                            {/* Theme */}
                            <div>
                                <div className="text-sm font-medium text-gray-800 mb-3">
                                    2) Choose a Theme
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {themeOptions.map((theme) => {
                                        const active = selectedTheme === theme;
                                        return (
                                            <button
                                                key={theme}
                                                onClick={() =>
                                                    setSelectedTheme(active ? null : theme)
                                                }
                                                className={`text-sm px-3 py-1 rounded-full border transition-colors ${
                                                    active
                                                        ? "bg-black text-white border-black"
                                                        : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                                                }`}
                                            >
                                                {theme}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Right controls */}
                        <div className="flex flex-col justify-between">
                            {/* Detail */}
                            <div>
                                <div className="text-sm font-medium text-gray-800 mb-3">
                                    3) Choose Level of Detail ({detailLevel})
                                </div>
                                <input
                                    type="range"
                                    min="1"
                                    max="10"
                                    value={detailLevel}
                                    onChange={(e) => setDetailLevel(Number(e.target.value))}
                                    className="w-full accent-black"
                                />
                            </div>

                            {/* Symmetry */}
                            <div>
                                <div className="text-sm font-medium text-gray-800 mb-3">
                                    4) Choose Symmetry
                                </div>
                                <div className="flex gap-3">
                                    {symmetryOptions.map((s) => (
                                        <button
                                            key={s.id}
                                            onClick={() => setSymmetry(s.id)}
                                            className={`px-3 py-1 rounded-full border text-sm transition-colors ${
                                                symmetry === s.id
                                                    ? "bg-black text-white border-black"
                                                    : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                                            }`}
                                        >
                                            {s.label}
                                        </button>
                                    ))}
                                </div>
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

                    {/* Summary */}
                    <div className="mt-6 text-sm text-gray-600">
                        <strong>Summary:</strong>{" "}
                        {selectedFrame ? `Frame: ${selectedFrame}` : "No frame selected."} •{" "}
                        {selectedTheme ? `Theme: ${selectedTheme}` : "No theme selected."} • Detail Level:{" "}
                        {detailLevel} • Symmetry: {symmetry}
                    </div>
                </motion.div>
            </div>

            {generatedImageUrl && (
                <GeneratedImageDisplay imageUrl={generatedImageUrl} />
            )}
        </section>
    );
}
