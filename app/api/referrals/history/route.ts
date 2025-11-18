import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { fetchWithAuth } from "@/lib/session";

export async function GET(request: NextRequest) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  if (!API_URL)
    return NextResponse.json({ error: "API_URL missing" }, { status: 500 });

  const { searchParams } = new URL(request.url);
  const page = searchParams.get("page") || "1";
  const pageSize = searchParams.get("pageSize") || "20";

  const res = await fetchWithAuth(
    `${API_URL}/api/referrals/history?page=${page}&pageSize=${pageSize}`,
    {
      method: "GET",
    },
  );
  const data = await res.json().catch(() => ({}));
  return NextResponse.json(data, { status: res.status });
}
