"use client";

import { useState } from "react";

interface GeneratedImageDisplayProps {
  imageUrl: string;
}

export default function GeneratedImageDisplay({ imageUrl }: GeneratedImageDisplayProps) {
  const [copied, setCopied] = useState(false);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = imageUrl.replace(/\\/g, "/").replace(/^public\//, "/");
    link.download = "generated-image.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "Check out my generated image!",
          text: "Generated with AI",
          url: imageUrl,
        });
      } else {
        await navigator.clipboard.writeText(imageUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch (err) {
      console.error("Sharing failed", err);
    }
  };

  return (
    <div className="mt-6 flex flex-col items-center gap-4">
      <div className="w-full max-w-md border rounded-xl overflow-hidden shadow-md">
        <img
          src={`api/file?path=${imageUrl}`}
          alt="Generated"
          className="w-full h-auto object-cover"
        />
      </div>
      <div className="flex gap-4">
        <button
          onClick={handleDownload}
          className="px-4 py-2 bg-black text-white rounded-full hover:bg-zinc-800 transition"
        >
          Download
        </button>
        <button
          onClick={handleShare}
          className="px-4 py-2 bg-gray-200 text-gray-800 rounded-full hover:bg-gray-300 transition"
        >
          {copied ? "Copied!" : "Share"}
        </button>
      </div>
    </div>
  );
}
