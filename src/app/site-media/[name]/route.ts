import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";

const ALLOWED_FILES = new Set([
  "hero-renewable.jpg",
  "solar-vertical.jpg",
  "wind-vertical.jpg",
  "storage-tech.jpg",
  "scada-engineering.jpg",
  "sustainability-earth.jpg",
]);

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ name: string }> }
) {
  const { name } = await context.params;
  const safeName = path.basename(name);

  if (!ALLOWED_FILES.has(safeName)) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const candidates = [
    path.join(process.cwd(), "public", "images", safeName),
  ];

  for (const filePath of candidates) {
    try {
      const data = await fs.readFile(/*turbopackIgnore: true*/ filePath);
      return new NextResponse(data, {
        status: 200,
        headers: {
          "Content-Type": "image/jpeg",
          "Cache-Control": "public, max-age=31536000, immutable",
        },
      });
    } catch {
      // Try next candidate
    }
  }

  return new NextResponse("Not Found", { status: 404 });
}
