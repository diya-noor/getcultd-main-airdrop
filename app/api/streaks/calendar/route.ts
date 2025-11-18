import { NextResponse } from "next/server";
import { fetchWithAuth } from "@/lib/session";

export async function GET(req: Request) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  if (!API_URL) {
    return NextResponse.json({ error: "API_URL missing" }, { status: 500 });
  }

  const { searchParams } = new URL(req.url);
  const month = searchParams.get("month");

  if (!month) {
    return NextResponse.json(
      { error: "Month parameter is required (YYYY-MM format)" },
      { status: 400 },
    );
  }

  const url = `${API_URL}/api/streaks/calendar?month=${month}`;
  const res = await fetchWithAuth(url, { method: "GET" });
  const data = await res.json().catch(() => ({}));

  return NextResponse.json(data, { status: res.status });
}
