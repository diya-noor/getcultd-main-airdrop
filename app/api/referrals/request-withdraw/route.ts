import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { fetchWithAuth } from "@/lib/session";

export async function POST(request: NextRequest) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  if (!API_URL)
    return NextResponse.json({ error: "API_URL missing" }, { status: 500 });

  try {
    const body = await request.json();

    const res = await fetchWithAuth(
      `${API_URL}/api/referrals/request-withdraw`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      },
    );

    const data = await res.json().catch(() => ({}));
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 },
    );
  }
}
