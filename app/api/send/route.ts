import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");
  if (!baseUrl) {
    return NextResponse.json(
      { message: "API URL is not configured." },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const res = await fetch(`${baseUrl}/send`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await res.json().catch(() => ({}));
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    console.error("Contact proxy error:", error);
    return NextResponse.json(
      { message: "Failed to submit enquiry." },
      { status: 502 }
    );
  }
}
