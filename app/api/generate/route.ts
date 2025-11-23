import { NextRequest, NextResponse } from "next/server";
import path from "path";
import { generateImageServer } from "@/AI/firework";
import fs from 'fs/promises'
import { combineBase64Images } from "@/lib/combineBase64Images";


export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();

        const frame = formData.get("frame") as string;
        const theme = formData.get("theme") as "Classic" | "Tarot Occult" | "Simple Lines" | "Art Nouveau";
        const detailLevel = Number(formData.get("detailLevel"));
        const symmetry = formData.get("symmetry") as string;

        const randomId = `${Math.random().toString(36).substring(7)}.png`;
        const filePath = path.join("public/images/generated/images", randomId);
        const mask = await fs.readFile(`public/${frame}`, 'base64');
        // prepend mime type if needed, e.g., "data:image/png;base64,..."
        const mimeType = path.extname(frame).toLowerCase() === ".jpg" || path.extname(frame).toLowerCase() === ".jpeg"
            ? "image/jpeg"
            : "image/png";
        const maskDataUrl = `data:${mimeType};base64,${mask}`;

        // const referanceImagesFilePath = path.join('public/images/referance', theme);
        // const paths = await fs.readdir(referanceImagesFilePath);
        // const files = paths.filter((item) => item.includes('.'))
        // // Convert reference images to base64
        // const referenceImages: string[] = [];
        // for (const file of files) {
        //     if (!file) continue;

        //     const fullFilePath = path.join(referanceImagesFilePath, file);
        //     const fileBuffer = await fs.readFile(fullFilePath);

        //     const ext = path.extname(file).toLowerCase().slice(1); // png, jpg, etc.
        //     const mime = `image/${ext === "jpg" ? "jpeg" : ext}`;

        //     const base64 = `data:${mime};base64,${fileBuffer.toString("base64")}`;

        //     referenceImages.push(base64);
        // }

        const promptText = `
Generate a black-and-white engraving pattern.
have flower designs inside of it
The design must strictly stay inside the provided mask.
The outside of the mask can be white
Learn and be inspired from the provided reference images.

Follow the specified theme: ${theme}, 
detail level: ${detailLevel}, 
and symmetry: ${symmetry}.

also the referance images are only for the designs you will do inside
`;
        // const imagePromptCombined = await combineBase64Images(referenceImages);

        const generatedPath = await generateImageServer({
            prompt: promptText,
            outputFile: filePath,
            mask: maskDataUrl,
            image_prompt: ''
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