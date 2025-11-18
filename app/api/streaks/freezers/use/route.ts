import { NextResponse } from "next/server";
import { fetchWithAuth } from "@/lib/session";

export async function POST(req: Request) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  if (!API_URL) {
    return NextResponse.json({ error: "API_URL missing" }, { status: 500 });
  }

  try {
    const body = await req.json();
    const { useOnDate } = body;

    if (!useOnDate) {
      return NextResponse.json(
        { error: "useOnDate is required (YYYY-MM-DD format)" },
        { status: 400 },
      );
    }

    const url = `${API_URL}/api/streaks/freezers/use`;
    const res = await fetchWithAuth(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ useOnDate }),
    });

    const data = await res.json().catch(() => ({}));
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to parse request body" },
      { status: 400 },
    );
  }
}
