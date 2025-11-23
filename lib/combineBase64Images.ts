import { createCanvas, loadImage } from "canvas";
import sharp from "sharp";

function extractBase64(str: string) {
  return str.replace(/^data:image\/\w*;base64,/, "");
}

function isValidDataUrl(str: string) {
  return str.startsWith("data:image/") && str.includes("base64,") && str.length > 50;
}

export async function combineBase64Images(base64Images: string[]) {
  if (base64Images.length === 0) {
    throw new Error("No images provided");
  }

  const pngBase64Images: string[] = [];

  for (const img of base64Images) {
    try {
      // Skip invalid or empty images
      if (!isValidDataUrl(img)) {
        console.warn("⚠️ Skipping invalid image:", img.substring(0, 40));
        continue;
      }

      const rawBase64 = extractBase64(img);
      const buffer = Buffer.from(rawBase64, "base64");

      // Skip tiny buffers (<1KB = likely invalid)
      if (buffer.length < 1000) {
        console.warn("⚠️ Skipping tiny/incomplete image");
        continue;
      }

      const pngBuffer = await sharp(buffer)
        .png()
        .toBuffer();

      const pngBase64 = `data:image/png;base64,${pngBuffer.toString("base64")}`;
      pngBase64Images.push(pngBase64);

    } catch (err) {
      console.warn("⚠️ Skipping corrupted image:", img.substring(0, 40));
      continue;
    }
  }

  if (pngBase64Images.length === 0) {
    throw new Error("No valid reference images found");
  }

  // Load valid images
  const images = await Promise.all(
    pngBase64Images.map((img) => loadImage(img))
  );

  const cols = Math.ceil(Math.sqrt(images.length));
  const rows = Math.ceil(images.length / cols);

  const cellWidth = 512;
  const cellHeight = 512;

  const canvas = createCanvas(cols * cellWidth, rows * cellHeight);
  const ctx = canvas.getContext("2d");

  images.forEach((img, i) => {
    const x = (i % cols) * cellWidth;
    const y = Math.floor(i / cols) * cellHeight;
    ctx.drawImage(img, x, y, cellWidth, cellHeight);
  });

  return canvas.toDataURL("image/png");
}
