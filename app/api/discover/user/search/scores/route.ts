import { NextRequest, NextResponse } from "next/server";
import { fetchWithAuth } from "@/lib/session";

export async function GET(request: NextRequest) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  if (!API_URL)
    return NextResponse.json({ error: "API_URL missing" }, { status: 500 });

  const { searchParams } = new URL(request.url);
  const usernames = searchParams.get("usernames");

  if (!usernames) {
    return NextResponse.json(
      { error: "usernames parameter is required" },
      { status: 400 },
    );
  }

  const url = new URL(`${API_URL}/api/discover/user/search/scores`);
  url.searchParams.set("usernames", usernames);

  const res = await fetchWithAuth(url.toString(), { method: "GET" });
  const data = await res.json().catch(() => ({}));
  return NextResponse.json(data, { status: res.status });
}
