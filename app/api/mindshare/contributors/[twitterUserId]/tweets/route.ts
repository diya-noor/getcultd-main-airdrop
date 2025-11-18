import { NextResponse } from "next/server";
import { fetchWithAuth } from "@/lib/session";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ twitterUserId: string }> },
) {
  const { twitterUserId } = await params;
  const { searchParams } = new URL(request.url);

  const offset = searchParams.get("offset");
  const limit = searchParams.get("limit");
  const timeWindow = searchParams.get("timeWindow");

  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  if (!API_URL)
    return NextResponse.json({ error: "API_URL missing" }, { status: 500 });

  const queryParams = new URLSearchParams();
  if (offset) queryParams.set("offset", offset);
  if (limit) queryParams.set("limit", limit);
  if (timeWindow) queryParams.set("timeWindow", timeWindow);

  const queryString = queryParams.toString();
  const url = `${API_URL}/api/mindshare/contributors/${twitterUserId}/tweets${
    queryString ? `?${queryString}` : ""
  }`;

  const res = await fetchWithAuth(url, { method: "GET" });
  const data = await res.json().catch(() => ({}));
  return NextResponse.json(data, { status: res.status });
}
