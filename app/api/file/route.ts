import fs from "fs";
import path from "path";
import { promisify } from "util";

const statAsync = promisify(fs.stat);

const MIME_BY_EXT: Record<string, string> = {
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".gif": "image/gif",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
    ".mp3": "audio/mpeg",
    ".wav": "audio/wav",
    ".m4a": "audio/mp4",
    ".ogg": "audio/ogg",
    ".aac": "audio/aac",
};

function getMimeType(filePath: string) {
    const ext = path.extname(filePath).toLowerCase();
    return MIME_BY_EXT[ext] ?? "application/octet-stream";
}

export async function GET(req: Request) {
    try {
        const url = new URL(req.url);
        const rawPath = url.searchParams.get("path");
        if (!rawPath) {
            return new Response("Missing `path` query parameter", { status: 400 });
        }

        let stats;
        try {
            stats = await statAsync(rawPath);
            if (!stats.isFile()) throw new Error("Not a file");
        } catch (err) {
            return new Response("File not found", { status: 404 });
        }

        const fileSize = stats.size;
        const rangeHeader = req.headers.get("range");
        const contentType = getMimeType(rawPath);

        if (rangeHeader) {
            const matches = rangeHeader.match(/bytes=(\d*)-(\d*)/);
            if (!matches) {
                return new Response("Malformed Range header", { status: 400 });
            }

            const start = matches[1] ? parseInt(matches[1], 10) : 0;
            const end = matches[2] ? parseInt(matches[2], 10) : fileSize - 1;

            if (Number.isNaN(start) || Number.isNaN(end) || start > end || start < 0 || end >= fileSize) {
                return new Response("Requested Range Not Satisfiable", { status: 416 });
            }

            const chunkSize = end - start + 1;
            const stream = fs.createReadStream(rawPath, { start, end });

            return new Response(stream as any, {
                status: 206,
                headers: {
                    "Content-Range": `bytes ${start}-${end}/${fileSize}`,
                    "Accept-Ranges": "bytes",
                    "Content-Length": String(chunkSize),
                    "Content-Type": contentType,
                },
            });
        }

        // No Range requested
        const stream = fs.createReadStream(rawPath);
        return new Response(stream as any, {
            status: 200,
            headers: {
                "Content-Length": String(fileSize),
                "Content-Type": contentType,
                "Accept-Ranges": "bytes",
            },
        });
    } catch (err) {
        console.error("media streaming error:", err);
        return new Response("Internal Server Error", { status: 500 });
    }
}
