import { NextRequest, NextResponse } from "next/server";

const CMS_ENABLED = process.env.NEXT_PUBLIC_ENABLE_CMS === "true";

function getStrapiUrl(): string | null {
  const url = process.env.STRAPI_URL || process.env.NEXT_PUBLIC_STRAPI_URL;
  return url ? url.replace(/\/+$/, "") : null;
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const fullName = formData.get("fullName");
    const email = formData.get("email");
    const website = formData.get("website");

    if (!fullName || !email) {
      return NextResponse.json(
        { error: { message: "Please complete all required application fields." } },
        { status: 400 }
      );
    }

    if (website) {
      return NextResponse.json(
        { error: { message: "Invalid application submission." } },
        { status: 400 }
      );
    }

    const strapiUrl = getStrapiUrl();
    if (CMS_ENABLED && strapiUrl) {
      const response = await fetch(`${strapiUrl}/api/job-applications/submit`, {
        method: "POST",
        body: formData,
      });
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        return NextResponse.json(
          {
            error: {
              message: data?.error?.message || "Unable to submit application to backend.",
              details: data?.error?.details,
            },
          },
          { status: response.status }
        );
      }
      return NextResponse.json(data, { status: 201 });
    }

    return NextResponse.json(
      {
        configured: false,
        error: {
          code: "BACKEND_NOT_CONFIGURED",
          message:
            "Online career application upload is currently unavailable while our CMS backend is offline. Please send your CV directly via email to contact@sarveshenergy.in.",
        },
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      { error: { message: "Unable to process application right now." } },
      { status: 500 }
    );
  }
}
