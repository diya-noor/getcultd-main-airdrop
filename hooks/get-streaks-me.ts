import { useQuery } from "@tanstack/react-query";
import type { ApiResponse, StreakMeResponse } from "@/app/types";

async function fetchStreaksMe() {
  const url = new URL(`/api/streaks/me`, window.location.origin);

  const res = await fetch(url.toString(), { method: "GET" });

  if (!res.ok) {
    throw new Error(`Error fetching streak data: ${res.status}`);
  }

  return res.json() as Promise<ApiResponse<StreakMeResponse>>;
}

export function useGetStreaksMe(enabled = true) {
  return useQuery({
    queryKey: ["get-streaks-me"],
    queryFn: async () => fetchStreaksMe(),
    enabled,
  });
}
