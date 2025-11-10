"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
import { server } from "@/config";
import GeneratedImageDisplay from "@/components/client/GeneratedImageDisplay";

export default function Demo() {
    const [selectedFrame, setSelectedFrame] = useState<string | null>(null);
    const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
    const [detailLevel, setDetailLevel] = useState<number>(5);
    const [symmetry, setSymmetry] = useState<string>("none");
    const [files, setFiles] = useState<File[]>([]);
    const [previews, setPreviews] = useState<string[]>([]);
    const [instructions, setInstructions] = useState("");
    const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);

    useEffect(() => {
        const urls = files.map((f) => URL.createObjectURL(f));
        setPreviews(urls);
        return () => urls.forEach((u) => URL.revokeObjectURL(u));
    }, [files]);

    const onFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selected = e.target.files;
        if (!selected) return;
        setFiles(Array.from(selected).slice(0, 6));
    };




    const frameOptions = [
        { id: "frame-1", label: "Classic", src: "/images/frames/frame1.png" },
        { id: "frame-2", label: "Modern", src: "/images/frames/frame2.png" },
        { id: "frame-3", label: "Minimal", src: "/images/frames/frame3.png" },
        { id: "frame-4", label: "Minimal", src: "/images/frames/frame4.png" },
        { id: "frame-5", label: "Minimal", src: "/images/frames/frame5.png" },
    ];

    const themeOptions = [
        "Nature",
        "Futuristic",
        "Minimalist",
        "Fantasy",
        "Abstract",
        "Metallic",
    ];

    const symmetryOptions = [
        { id: "none", label: "None" },
        { id: "partial", label: "Partial" },
        { id: "full", label: "Full" },
    ];

    const handleGenerate = async () => {
        const formData = new FormData();

        const getFrame = frameOptions.find((i) => i.id === selectedFrame);

        formData.append("frame", getFrame?.src || "");
        formData.append("theme", selectedTheme || "");
        formData.append("detailLevel", String(detailLevel));
        formData.append("symmetry", symmetry || "");
        formData.append("instructions", instructions || "");

        // Append files (assuming files is an array of File objects)
        files.forEach((file, index) => {
            formData.append("files", file); // name "files" can repeat for multiple files
        });

        const res = await fetch(`${server}/api/generate`, {
            method: "POST",
            body: formData,
            cache: "no-store",
        });

        if (res.ok) {
            const result = await res.json();
            setGeneratedImageUrl(result.path)
            console.log("✅ Uploaded successfully!");
        } else {
            console.error("❌ Upload failed!");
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
                        detail, choose symmetry, upload references, and describe your vision. Our AI
                        handles the rest.
                    </motion.p>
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
                                            className={`flex flex-col items-center gap-2 p-2 rounded-xl border transition-shadow ${selectedFrame === f.id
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
                                                className={`text-sm px-3 py-1 rounded-full border transition-colors ${active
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

                            {/* Detail Level */}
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
                                <div className="flex justify-between text-xs text-gray-500">
                                    <span>Simple</span>
                                    <span>Detailed</span>
                                </div>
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
                                            className={`px-3 py-1 rounded-full border text-sm transition-colors ${symmetry === s.id
                                                ? "bg-black text-white border-black"
                                                : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                                                }`}
                                        >
                                            {s.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Reference images */}
                            <div>
                                <div className="text-sm font-medium text-gray-800 mb-3">
                                    5) Upload Reference Images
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
                                    <div className="text-sm text-gray-500">(up to 6 images)</div>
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
                                                <img
                                                    src={p}
                                                    alt={`preview-${idx}`}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Right controls */}
                        <div className="flex flex-col justify-between">
                            <div>
                                <div className="text-sm font-medium text-gray-800 mb-3">
                                    6) Describe your vision
                                </div>
                                <textarea
                                    value={instructions}
                                    onChange={(e) => setInstructions(e.target.value)}
                                    placeholder="Be specific: colors, materials, mood, focal points, text placement, etc."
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

                    {/* Summary */}
                    <div className="mt-6 text-sm text-gray-600">
                        <strong>Summary:</strong>{" "}
                        {selectedFrame ? `Frame: ${selectedFrame}` : "No frame selected."} •{" "}
                        {selectedTheme ? `Theme: ${selectedTheme}` : "No theme selected."} • Detail Level:{" "}
                        {detailLevel} • Symmetry: {symmetry} •{" "}
                        {files.length > 0
                            ? `${files.length} reference image(s).`
                            : "No reference images."}
                    </div>
                </motion.div>
            </div>
            {generatedImageUrl && (
                <GeneratedImageDisplay imageUrl={generatedImageUrl} />
            )}
        </section>
    );
}
