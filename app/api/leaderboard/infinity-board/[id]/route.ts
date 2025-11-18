import { NextResponse } from "next/server";
import { fetchWithAuth } from "@/lib/session";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id?: string }> },
) {
  const { id } = await params;
  const search = new URL(req.url).search;
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  if (!API_URL)
    return NextResponse.json({ error: "API_URL missing" }, { status: 500 });
  const target = `${API_URL}/api/v2/leaderboard/infinity-board/${id ?? ""}${search}`;
  const res = await fetchWithAuth(target, { method: "GET" });
  const data = await res.json().catch(() => ({}));
  return NextResponse.json(data, { status: res.status });
}
