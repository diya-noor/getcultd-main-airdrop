import { NextResponse } from "next/server";
import { fetchWithAuth } from "@/lib/session";

export async function GET(req: Request) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  if (!API_URL)
    return NextResponse.json({ error: "API_URL missing" }, { status: 500 });
  const { searchParams } = new URL(req.url);
  const name = searchParams.get("name");
  if (!name)
    return NextResponse.json({ error: "name required" }, { status: 400 });
  const res = await fetchWithAuth(
    `${API_URL}/api/campaign/name/${encodeURIComponent(name)}`,
    { method: "GET" },
  );
  const data = await res.json().catch(() => ({}));
  return NextResponse.json(data, { status: res.status });
}
