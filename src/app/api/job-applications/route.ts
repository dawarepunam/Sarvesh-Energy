import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const fullName = formData.get("fullName");
    const email = formData.get("email");

    if (!fullName || !email) {
      return NextResponse.json(
        { error: { message: "Please complete all required application fields." } },
        { status: 400 }
      );
    }

    /* Backend Strapi job application forwarding commented out for Frontend-only mode.
    const response = await fetch(`${getStrapiBaseUrl()}/api/job-applications/submit`, { ... });
    */

    return NextResponse.json(
      {
        data: {
          documentId: `SE-APP-${String(Date.now()).slice(-6)}`,
          createdAt: new Date().toISOString(),
          message: "Your application has been received.",
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: { message: "Unable to process application right now." } },
      { status: 400 }
    );
  }
}
