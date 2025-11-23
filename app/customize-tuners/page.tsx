"use client";

import { useState, useEffect } from "react";
import { ImagePlus } from "lucide-react";
import Navbar from "@/components/client/navbar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import GeneratedImageDisplay from "@/components/client/GeneratedImageDisplay";
import { server } from "@/config";

export default function DesignStudioPage() {
  const [detailLevel, setDetailLevel] = useState<number>(5);
  const [image, setImage] = useState<string | null>(null);
  const [style, setStyle] = useState<string>("ClassicStyle");
  const [symmetry, setSymmetry] = useState<string>("mirror");
  const [subcategory, setSubcategory] = useState<string>("");
  const [selectedOption, setSelectedOption] = useState<
    | "plates"
    | "buttons"
    | "gearinlay"
    | "pips"
    | "sleeves"
    | "gear"
    | "worm"
    | "bracket"
    | "rollers"
  >("plates");
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [instructions, setInstructions] = useState<string>("");

  const typeOptions: Record<string, string[]> = {
    plates: [
      "Landstorfer",
      "Trinity",
      "Simplicio",
      "Baker",
      "Square",
      "Individual 7 String",
      "Individual 8 String",
      "Individual 10 String",
    ],
    buttons: ["Large", "Small"],
    gearinlay: ["Classic", "Premium", "Custom", "Engraved"],
    pips: ["Standard", "Ivory", "Gold", "Black Nickel"],
    sleeves: ["Standard", "Hex", "Round", "Hollow"],
    gear: ["Brass", "Steel", "Titanium", "Carbon"],
    worm: ["Standard", "High Torque", "Micro Precision"],
    bracket: ["Fixed", "Adjustable", "Locking"],
    rollers: ["Smooth", "Grooved", "Ceramic", "Hybrid"],
  };

  const designOptions: Record<string, Record<string, string[]>> = {
    plates: {
      Landstorfer: ["/images/demoplates.png", "/images/demoplates.png"],
      Trinity: ["/images/plates/trinity1.png", "/images/plates/trinity2.png"],
      Simplicio: ["/images/plates/simplicio1.png", "/images/plates/simplicio2.png"],
      Baker: ["/images/plates/baker1.png", "/images/plates/baker2.png"],
      Square: ["/images/plates/square1.png", "/images/plates/square2.png"],
      "Individual 7 String": ["/images/plates/7string1.png", "/images/plates/7string2.png"],
      "Individual 8 String": ["/images/plates/8string1.png", "/images/plates/8string2.png"],
      "Individual 10 String": ["/images/plates/10string1.png", "/images/plates/10string2.png"],
    },
    buttons: {
      Large: ["/images/buttons/large1.png", "/images/buttons/large2.png"],
      Small: ["/images/buttons/small1.png", "/images/buttons/small2.png"],
    },
    gearinlay: {
      Classic: ["/images/gearinlay/classic1.png"],
      Premium: ["/images/gearinlay/premium1.png"],
      Custom: ["/images/gearinlay/custom1.png"],
      Engraved: ["/images/gearinlay/engraved1.png"],
    },
    pips: {
      Standard: ["/images/pips/standard1.png"],
      Ivory: ["/images/pips/ivory1.png"],
      Gold: ["/images/pips/gold1.png"],
      "Black Nickel": ["/images/pips/blacknickel1.png"],
    },
    sleeves: {
      Standard: ["/images/sleeves/standard1.png"],
      Hex: ["/images/sleeves/hex1.png"],
      Round: ["/images/sleeves/round1.png"],
      Hollow: ["/images/sleeves/hollow1.png"],
    },
    gear: {
      Brass: ["/images/gear/brass1.png"],
      Steel: ["/images/gear/steel1.png"],
      Titanium: ["/images/gear/titanium1.png"],
      Carbon: ["/images/gear/carbon1.png"],
    },
    worm: {
      Standard: ["/images/worm/standard1.png"],
      "High Torque": ["/images/worm/high1.png"],
      "Micro Precision": ["/images/worm/micro1.png"],
    },
    bracket: {
      Fixed: ["/images/bracket/fixed1.png"],
      Adjustable: ["/images/bracket/adjustable1.png"],
      Locking: ["/images/bracket/locking1.png"],
    },
    rollers: {
      Smooth: ["/images/rollers/smooth1.png"],
      Grooved: ["/images/rollers/grooved1.png"],
      Ceramic: ["/images/rollers/ceramic1.png"],
      Hybrid: ["/images/rollers/hybrid1.png"],
    },
  };

  useEffect(() => {
    setSubcategory(typeOptions[selectedOption][0]);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setFiles([file]);
  };

  const handleCategoryChange = (value: string) => {
    setSelectedOption(value as any);
    setSelectedVariant(null);
    setImage(null);
    setSubcategory(typeOptions[value][0]);
  };

  const handleGenerate = async () => {
    const formData = new FormData();
    formData.append("category", selectedOption);
    formData.append("type", subcategory);
    formData.append("theme", style);
    formData.append("symmetry", symmetry);
    formData.append("detailLevel", String(detailLevel));
    formData.append("instructions", instructions);

    if (selectedVariant) {
      const res = await fetch(selectedVariant);
      const blob = await res.blob();
      formData.append("files", blob, "variant.png");
    }

    files.forEach((file) => formData.append("files", file));

    const res = await fetch(`${server}/api/generate`, {
      method: "POST",
      body: formData,
      cache: "no-store",
    });

    if (res.ok) {
      const result = await res.json();
      setGeneratedImageUrl(result.path);
      console.log("✅ Generated successfully!");
    } else {
      console.error("❌ Generation failed!");
    }
  };

  const handleDownload = () => {
    if (!generatedImageUrl) return;
    const link = document.createElement("a");
    link.href = generatedImageUrl;
    link.download = "generated-design.png";
    link.click();
  };

  return (
    <div className="bg-white min-h-screen w-full p-16 flex flex-col">
      <Navbar />

      <div className="text-center text-black mt-14 mb-20">
        <h1 className="text-4xl font-bold">Customize Tuners</h1>
        <p className="text-sm text-gray-500 mt-2">
          From concept to creation — powered by intelligent design.
        </p>
      </div>

      <div className="flex justify-center text-black px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 w-full max-w-6xl">
          {/* Preview Section */}
          <div>
            <h2 className="text-lg text-black font-semibold mb-3">Preview</h2>
            <div className="bg-gray-50 border border-gray-300 rounded-xl p-4 flex items-center justify-center h-[400px]">
              {generatedImageUrl ? (
                <GeneratedImageDisplay imageUrl={generatedImageUrl} />
              ) : (
                <p className="text-gray-500 text-sm">No design generated yet</p>
              )}
            </div>

            <div className="flex text-white mt-6">
              <button
                onClick={handleDownload}
                className="bg-black transition-all items-center flex justify-center font-semibold rounded-full h-12 w-full"
              >
                Download
              </button>
            </div>
          </div>

          {/* Upload + Customize Section */}
          <div className="space-y-8">
            <div>
              <h2 className="text-lg text-black font-semibold mb-3">Design Studio</h2>
              <div className="bg-gray-50 border border-gray-300 rounded-xl p-6 space-y-6">
                {/* Category */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Select a Category
                  </label>
                  <Select value={selectedOption} onValueChange={handleCategoryChange}>
                    <SelectTrigger className="w-full bg-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.keys(typeOptions).map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Subcategory / Type */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Select Type
                  </label>
                  <Select value={subcategory} onValueChange={setSubcategory}>
                    <SelectTrigger className="w-full bg-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {typeOptions[selectedOption].map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Variant Images + Upload */}
                <div className="flex items-center gap-3 mt-4 flex-wrap">
                  {designOptions[selectedOption][subcategory]?.map((src, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedVariant(src)} // click still sets selectedVariant but preview doesn't show it
                      className={`w-10 h-10 rounded-md border-2 overflow-hidden transition-all hover:scale-105 ${selectedVariant === src ? "border-black" : "border-gray-400"
                        }`}
                    >
                      <img src={src} alt="variant" className="w-full h-full object-cover" />
                    </button>
                  ))}

                  {/* Upload button */}
                  <div className="relative flex items-center gap-2">
                    <label className="w-10 h-10 bg-black text-white flex items-center justify-center rounded-md cursor-pointer hover:bg-gray-800 transition-all">
                      <ImagePlus className="w-5 h-5" />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>

                    {files[0] && (
                      <div className="w-10 h-10 border rounded-md overflow-hidden">
                        <img
                          src={URL.createObjectURL(files[0])}
                          alt="uploaded preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Customize Pattern Section */}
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
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ClassicStyle">Classic Style</SelectItem>
                      <SelectItem value="SimpleLines">Simple Lines</SelectItem>
                      <SelectItem value="TarotOccult">Tarot Occult</SelectItem>
                      <SelectItem value="ArtNouveau">Art Nouveau</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Symmetry */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Select a Symmetry
                  </label>
                  <Select value={symmetry} onValueChange={setSymmetry}>
                    <SelectTrigger className="w-full bg-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mirror">Mirror</SelectItem>
                      <SelectItem value="radial">Radial</SelectItem>
                      <SelectItem value="asymmetric">Asymmetric</SelectItem>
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

                {/* Prompt Input + Generate */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Enter Prompt
                  </label>
                  <div className="flex gap-3">
                    <textarea
                      rows={3}
                      value={instructions}
                      onChange={(e) => setInstructions(e.target.value)}
                      placeholder="Enter a custom prompt for your design"
                      className="w-full border rounded-md bg-white text-black p-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-400"
                    />
                    <button
                      onClick={handleGenerate}
                      className="bg-black text-white rounded-md px-4 text-sm font-semibold hover:bg-gray-800 transition"
                    >
                      Generate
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
