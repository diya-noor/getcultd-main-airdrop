import { NextResponse } from "next/server";
import { fetchWithAuth } from "@/lib/session";

export async function POST() {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  if (!API_URL)
    return NextResponse.json({ error: "API_URL missing" }, { status: 500 });
  const res = await fetchWithAuth(
    `${API_URL}/api/auth/resend-participant-verification-email`,
    { method: "POST" },
  );
  const data = await res.json().catch(() => ({}));
  return NextResponse.json(data, { status: res.status });
}
