import sharp from "sharp";

export async function convertMaskTo16x9(maskBase64: string) {
  const buffer = Buffer.from(maskBase64.split(",")[1], "base64");

  // Target size (choose any resolution you want)
  const width = 1920;
  const height = 1080; // 16:9

  // Resize + pad to 16:9
  const outputBuffer = await sharp(buffer)
    .resize({
      width,
      height,
      fit: "contain",   // keeps proportions
      background: { r: 0, g: 0, b: 0, alpha: 0 } // transparent padding
    })
    .png()
    .toBuffer();

  return `data:image/png;base64,${outputBuffer.toString("base64")}`;
}
