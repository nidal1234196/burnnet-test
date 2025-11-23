import { fireWork_KEY } from "@/config";
import { convertMaskTo16x9 } from "@/lib/convertMaskTo16x9";
import fs from "fs";

interface GenerateImageOptions {
  prompt: string;
  outputFile: string;
  mask: string; // base64 of frame
  image_prompt: string; // base64
}

export async function generateImageServer({
  prompt,
  outputFile,
  mask,
}: GenerateImageOptions) {
  const API_KEY = fireWork_KEY;
  if (!API_KEY) throw new Error("Fireworks API key not set");
  
  const convertedMask = await convertMaskTo16x9(mask);
  
  const body = {
    prompt: prompt,
    input_image: convertedMask,
    output_format: "png",
    prompt_upsampling: true,
    safety_tolerance: 2,
    image_prompt_strength: 0.7,
    aspect_ratio: "16:9"
  };



  // Step 1: Submit generation request
  const response = await fetch(
    "https://api.fireworks.ai/inference/v1/workflows/accounts/fireworks/models/flux-kontext-max",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify(body),
    }
  );

  const result = await response.json();
  const requestId = result.request_id;
  if (!requestId) throw new Error("No request ID returned");

  // Step 2: Poll for result
  const resultEndpoint =
    "https://api.fireworks.ai/inference/v1/workflows/accounts/fireworks/models/flux-kontext-pro/get_result";

  let finalImage: string | null = null;

  for (let attempts = 0; attempts < 60; attempts++) {
    await new Promise((r) => setTimeout(r, 1000));

    const pollResponse = await fetch(resultEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({ id: requestId }),
    });

    const pollResult = await pollResponse.json();

    if (["Ready", "Complete", "Finished"].includes(pollResult.status)) {
      const imageData = pollResult.result?.sample;

      if (typeof imageData === "string") {
        if (imageData.startsWith("http")) {
          // Download from URL
          const imageResponse = await fetch(imageData);
          const buffer = await imageResponse.arrayBuffer();
          fs.writeFileSync(outputFile, Buffer.from(buffer));
        } else {
          // Base64
          const buffer = Buffer.from(imageData, "base64");
          fs.writeFileSync(outputFile, buffer);
        }
      }
      finalImage = outputFile;
      break;
    }

    if (["Failed", "Error"].includes(pollResult.status)) {
      throw new Error(pollResult.details || "Image generation failed");
    }
  }

  if (!finalImage) throw new Error("Image generation timed out");
  return finalImage;
}
