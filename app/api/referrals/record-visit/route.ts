import { NextRequest, NextResponse } from "next/server";
import { fetchWithAuth } from "@/lib/session";

export async function POST(request: NextRequest) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  if (!API_URL)
    return NextResponse.json({ error: "API_URL missing" }, { status: 500 });

  try {
    const body = await request.json().catch(() => ({}));
    const { referralCode, device, browser, fingerprint, url } = body;

    if (!referralCode) {
      return NextResponse.json(
        { error: "referralCode is required" },
        { status: 400 },
      );
    }

    const payload = {
      referralCode,
      device: device || "unknown",
      browser: browser || "unknown",
      fingerprint: fingerprint || "unknown",
      url: url || "unknown",
    };

    console.log("Recording referral visit:", payload);

    const res = await fetchWithAuth(`${API_URL}/api/referrals/record-visit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));

    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    console.error("Error recording referral visit:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
