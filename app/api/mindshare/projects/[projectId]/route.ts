import { NextResponse } from "next/server";
import { fetchWithAuth } from "@/lib/session";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const { projectId } = await params;
    const { searchParams } = new URL(request.url);
    const timeWindows = searchParams.get("timeWindows");

    const API_URL = process.env.NEXT_PUBLIC_API_URL;
    if (!API_URL)
      return NextResponse.json({ error: "API_URL missing" }, { status: 500 });

    const queryParams = new URLSearchParams();
    if (timeWindows) queryParams.set("timeWindows", timeWindows);

    const queryString = queryParams.toString();
    const url = `${API_URL}/api/mindshare/projects/${projectId}${
      queryString ? `?${queryString}` : ""
    }`;

    const res = await fetchWithAuth(url, {
      method: "GET",
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to fetch project details" },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
