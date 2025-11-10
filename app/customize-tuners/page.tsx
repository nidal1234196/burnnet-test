"use client";

import { useState } from "react";
import { Upload, ImagePlus } from "lucide-react";
import Navbar from "@/components/client/navbar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function DesignStudioPage() {
  const [detailLevel, setDetailLevel] = useState<number>(5);
  const [image, setImage] = useState<string | null>(null);
  const [style, setStyle] = useState<string>("");
  const [subcategory, setSubcategory] = useState<string>("standard"); // 👈 default first subcategory
  const [selectedOption, setSelectedOption] = useState<"plates" | "buttons" | "gearinlay">("plates");
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);

  const designOptions: Record<"plates" | "buttons" | "gearinlay", string[]> = {
    plates: ["/images/demoplates.png", "/images/demoplates.png", "/images/demoplates.png"],
    buttons: ["/images/demoplates.png", "/images/demoplates.png", "/images/demoplates.png"],
    gearinlay: ["/images/demoplates.png", "/images/demoplates.png", "/images/demoplates.png"],
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setImage(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-white min-h-screen w-full p-16 flex flex-col">
      <Navbar />

      {/* Header */}
      <div className="text-center text-black mt-14 mb-20">
        <h1 className="text-4xl font-bold">Customize Tuners</h1>
        <p className="text-sm text-gray-500 mt-2">
          From concept to creation — powered by intelligent design.
        </p>
      </div>

      {/* Main Layout */}
      <div className="flex justify-center text-black px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 w-full max-w-6xl">
          {/* -------- Preview Section -------- */}
          <div>
            <h2 className="text-lg text-black font-semibold mb-3">Preview</h2>
            <div className="bg-gray-50 border border-gray-300 rounded-xl p-4 flex items-center justify-center h-[400px]">
              {image ? (
                <img src={image} alt="Preview" className="w-full h-full object-contain rounded-lg" />
              ) : (
                <p className="text-gray-500 text-sm">No design uploaded yet</p>
              )}
            </div>
            <div className="flex text-white mt-6">
              <button className="bg-black transition-all items-center flex justify-center font-semibold rounded-full h-12 w-full">
                Download
              </button>
            </div>
          </div>

          {/* -------- Upload + Customize Section -------- */}
          <div className="space-y-8">

            {/* --- Design Studio Section --- */}
            <div>
              <h2 className="text-lg text-black font-semibold mb-3">Design Studio</h2>
              <div className="bg-gray-50 border border-gray-300 rounded-xl p-6 space-y-6">

                {/* Category */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Select a Category
                  </label>
                  <Select
                    value={selectedOption}
                    onValueChange={(value) =>
                      setSelectedOption(value as "plates" | "buttons" | "gearinlay")
                    }
                  >
                    <SelectTrigger className="w-full bg-white">
                      <SelectValue placeholder="Choose a category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="plates">Plates</SelectItem>
                      <SelectItem value="buttons">Buttons</SelectItem>
                      <SelectItem value="gearinlay">Gear Inlay</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Subcategory — default Standard */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Select Type
                  </label>
                  <Select value={subcategory} onValueChange={setSubcategory}>
                    <SelectTrigger className="w-full bg-white">
                      <SelectValue>{subcategory.charAt(0).toUpperCase() + subcategory.slice(1)}</SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="standard">Standard</SelectItem>
                      <SelectItem value="premium">Premium</SelectItem>
                      <SelectItem value="custom">Custom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Variant Circles + Upload Icon */}
                <div className="flex items-center gap-3 mt-4 flex-wrap">
                  {designOptions[selectedOption].map((src, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedVariant(src)}
                      className={`w-10 h-10 rounded-md border-2 overflow-hidden transition-all hover:scale-105 ${
                        selectedVariant === src ? "border-black" : "border-gray-400"
                      }`}
                    >
                      <img src={src} alt="variant" className="w-full h-full object-cover" />
                    </button>
                  ))}

                  {/* Smaller Image Add Icon */}
                  <div className="relative">
                    <label className="w-10 h-10 bg-black text-white flex items-center justify-center rounded-md cursor-pointer hover:bg-gray-800 transition-all">
                      <ImagePlus className="w-5 h-5" />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* --- Customize Pattern Section --- */}
            <div>
              <h2 className="text-lg text-black font-semibold mb-3">Customize Pattern</h2>
              <div className="bg-gray-50 border border-gray-300 rounded-xl p-6 space-y-6">
                {/* Style */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Select a Theme
                  </label>
                  <Select value={style} onValueChange={setStyle}>
                    <SelectTrigger className="w-full bg-white">
                      <SelectValue placeholder="Choose a style" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="minimalist">Minimalist</SelectItem>
                      <SelectItem value="futuristic">Futuristic</SelectItem>
                      <SelectItem value="retro">Retro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Detail Level */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Detail Level: {detailLevel}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    value={detailLevel}
                    onChange={(e) => setDetailLevel(Number(e.target.value))}
                    className="w-full accent-black cursor-pointer"
                  />
                </div>

                {/* Description + Send Button */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Enter Promt
                  </label>
                  <div className="flex gap-3">
                    <textarea
                      rows={3}
                      placeholder="Enter a custom prompt for your design"
                      className="w-full border rounded-md bg-white text-black p-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-400"
                    />
                    <button className="bg-black text-white rounded-md px-4 text-sm font-semibold hover:bg-gray-800 transition">
                      Send
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
