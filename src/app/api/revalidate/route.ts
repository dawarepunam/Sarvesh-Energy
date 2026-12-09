import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { CACHE_TAGS, STRAPI_MODEL_TO_TAGS } from "@/lib/cache";

export async function POST(request: NextRequest) {
  const secret = process.env.REVALIDATE_WEBHOOK_SECRET;
  const headerSecret = request.headers.get("x-revalidate-secret");

  if (!secret || headerSecret !== secret) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const payload = (await request.json().catch(() => ({}))) as {
      model?: string;
    };

    const tags = payload.model
      ? STRAPI_MODEL_TO_TAGS[payload.model] ?? Object.values(CACHE_TAGS)
      : Object.values(CACHE_TAGS);

    for (const tag of tags) {
      revalidateTag(tag, "max");
    }

    revalidatePath("/", "layout");

    return NextResponse.json({
      revalidated: true,
      tags,
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { message: "Failed to process revalidation webhook." },
      { status: 500 }
    );
  }
}
