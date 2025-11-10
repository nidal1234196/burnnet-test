import { NextRequest, NextResponse } from "next/server";
import path from "path";
import { generateImageServer } from "@/AI/firework";
import fs from 'fs/promises'

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();

        const frame = formData.get("frame") as string;
        const theme = formData.get("theme") as string;
        const detailLevel = Number(formData.get("detailLevel"));
        const symmetry = formData.get("symmetry") as string;
        const instructions = formData.get("instructions") as string;
        const files = formData.getAll("files") as File[];

        if (!instructions) {
            return NextResponse.json({ error: "Instructions are required." }, { status: 400 });
        }

        const randomId = `${Math.random().toString(36).substring(7)}.png`;
        const filePath = path.join("public/images/generated/images", randomId);
        const mask = await fs.readFile(`public/${frame}`, 'base64');
        // prepend mime type if needed, e.g., "data:image/png;base64,..."
        const mimeType = path.extname(frame).toLowerCase() === ".jpg" || path.extname(frame).toLowerCase() === ".jpeg"
            ? "image/jpeg"
            : "image/png";
        const maskDataUrl = `data:${mimeType};base64,${mask}`;

        // Convert reference images to base64
        const referenceImages: string[] = [];
        for (const file of files) {
            if (!file) continue;
            referenceImages.push(await fileToBase64(file));
        }

        const promptText = `
Generate a black-and-white engraving pattern.
The design must strictly stay inside the provided mask.
The outside of the mask can be white
Learn and be inspired from the provided reference images.
Follow the style of the reference images: ${referenceImages.join(", ")}.
Follow the specified theme: ${theme}, detail level: ${detailLevel}, and symmetry: ${symmetry}.
User instructions: ${instructions}
`;

        const generatedPath = await generateImageServer({
            prompt: promptText,
            outputFile: filePath,
            mask: maskDataUrl,
        });

        return NextResponse.json({ path: generatedPath });
    } catch (err: any) {
        console.error("Error generating image:", err);
        return NextResponse.json(
            { error: err.message || "Something went wrong while generating the image." },
            { status: 500 }
        );
    }
}

async function fileToBase64(file: Blob): Promise<string> {
    const arrayBuffer = await file.arrayBuffer(); // read file into ArrayBuffer
    const buffer = Buffer.from(arrayBuffer); // convert to Node Buffer
    // detect mime type if needed; assume image/png as default
    const mimeType = (file as any).type || "image/png";
    return `data:${mimeType};base64,${buffer.toString("base64")}`;
}
