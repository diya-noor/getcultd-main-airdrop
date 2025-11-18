import { NextResponse } from "next/server";
import { fetchWithAuth } from "@/lib/session";

export async function GET(req: Request) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  if (!API_URL)
    return NextResponse.json({ error: "API_URL missing" }, { status: 500 });
  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status") || "";
  const res = await fetchWithAuth(
    `${API_URL}/api/participant/my-withdrawal-requests?status=${encodeURIComponent(status)}`,
    { method: "GET" },
  );
  const data = await res.json().catch(() => ({}));
  return NextResponse.json(data, { status: res.status });
}
