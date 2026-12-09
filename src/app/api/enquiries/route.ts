import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body || !body.fullName || !body.email || !body.message) {
      return NextResponse.json(
        { error: { message: "Please complete all required enquiry fields." } },
        { status: 400 }
      );
    }

    /* Backend Strapi enquiry submission commented out for standalone Frontend-only mode.
    const strapiUrl = getStrapiBaseUrl();
    const response = await fetch(`${strapiUrl}/api/enquiries/submit`, { ... });
    */

    return NextResponse.json(
      {
        data: {
          documentId: `SE-ENQ-${String(Date.now()).slice(-6)}`,
          createdAt: new Date().toISOString(),
          message: "Thank you. Your enquiry has been received.",
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: { message: "Unable to process enquiry right now." } },
      { status: 400 }
    );
  }
}
