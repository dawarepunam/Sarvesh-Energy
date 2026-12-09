import { NextRequest, NextResponse } from "next/server";

const CMS_ENABLED = process.env.NEXT_PUBLIC_ENABLE_CMS === "true";

function getStrapiUrl(): string | null {
  const url = process.env.STRAPI_URL || process.env.NEXT_PUBLIC_STRAPI_URL;
  return url ? url.replace(/\/+$/, "") : null;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body || !body.fullName || !body.email || !body.message) {
      return NextResponse.json(
        { error: { message: "Please complete all required enquiry fields." } },
        { status: 400 }
      );
    }

    if (body.website) {
      return NextResponse.json(
        { error: { message: "Invalid enquiry submission." } },
        { status: 400 }
      );
    }

    const strapiUrl = getStrapiUrl();
    if (CMS_ENABLED && strapiUrl) {
      const response = await fetch(`${strapiUrl}/api/enquiries/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        return NextResponse.json(
          {
            error: {
              message: data?.error?.message || "Unable to deliver enquiry to backend.",
              details: data?.error?.details,
            },
          },
          { status: response.status }
        );
      }
      return NextResponse.json(data, { status: 201 });
    }

    // Future Resend / SMTP integration hook:
    // if (process.env.RESEND_API_KEY) { ... }

    return NextResponse.json(
      {
        configured: false,
        error: {
          code: "BACKEND_NOT_CONFIGURED",
          message:
            "Direct online enquiry delivery is currently offline while backend/email integration is not connected. Please send your validated enquiry using the pre-filled email button below or call +91 9552533333.",
        },
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      { error: { message: "Unable to process enquiry right now." } },
      { status: 500 }
    );
  }
}
