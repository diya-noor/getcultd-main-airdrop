import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ campaignId: string }> },
) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  if (!API_URL) {
    return NextResponse.json({ error: "API_URL missing" }, { status: 500 });
  }

  const { campaignId } = await params;

  const url = `${API_URL}/api/v2/campaign/${campaignId}/ultimate-pool-stats`;
  const res = await fetch(url, { method: "GET" });
  const data = await res.json().catch(() => ({}));

  return NextResponse.json(data, { status: res.status });
}
