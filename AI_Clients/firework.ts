import { fireWork_KEY } from "@/config";
import fs from "fs";

async function generateImage(prompt: string, outputFile = "image.jpg") {

  const response = await fetch(
    "https://api.fireworks.ai/inference/v1/workflows/accounts/fireworks/models/flux-1-dev-fp8/text_to_image",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "image/jpeg",
        Authorization: `Bearer ${fireWork_KEY}`,
      },
      body: JSON.stringify({ prompt }),
    }
  );

  if (!response.ok) {
    const txt = await response.text().catch(() => "");
    throw new Error(`Fireworks API error: ${response.status} ${response.statusText} ${txt}`);
  }

  const buffer = await response.arrayBuffer();
  fs.writeFileSync(outputFile, Buffer.from(buffer));
  console.log(`✅ Finished downloading ${outputFile}`);
}

// Example usage:
generateImage("A beautiful sunset over the ocean", "sunset.jpg").catch(console.error);
