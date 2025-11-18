import { NextResponse } from "next/server";
import { fetchWithAuth } from "@/lib/session";

export async function POST(req: Request) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  if (!API_URL)
    return NextResponse.json({ error: "API_URL missing" }, { status: 500 });
  const body = await req.json().catch(() => ({}));
  const res = await fetchWithAuth(
    `${API_URL}/api/participant/request-token-withdraw`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    },
  );
  const data = await res.json().catch(() => ({}));
  return NextResponse.json(data, { status: res.status });
}
