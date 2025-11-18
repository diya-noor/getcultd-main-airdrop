import { NextResponse } from "next/server";
import { fetchWithAuth } from "@/lib/session";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const campaignId = searchParams.get("campaign_id");
  const twitterUserId = searchParams.get("twitter_user_id");
  const date = searchParams.get("date");
  const isReply = searchParams.get("is_reply");
  const page = searchParams.get("page");
  const pageSize = searchParams.get("pageSize");

  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  if (!API_URL)
    return NextResponse.json({ error: "API_URL missing" }, { status: 500 });

  const queryParams = new URLSearchParams();
  if (campaignId) queryParams.set("campaign_id", campaignId);
  if (twitterUserId) queryParams.set("twitter_user_id", twitterUserId);
  if (date) queryParams.set("date", date);
  if (isReply) queryParams.set("is_reply", isReply);
  if (page) queryParams.set("page", page);
  if (pageSize) queryParams.set("pageSize", pageSize);

  const queryString = queryParams.toString();
  const url = `${API_URL}/api/tweets${queryString ? `?${queryString}` : ""}`;

  const res = await fetchWithAuth(url, { method: "GET" });
  const data = await res.json().catch(() => ({}));
  return NextResponse.json(data, { status: res.status });
}
